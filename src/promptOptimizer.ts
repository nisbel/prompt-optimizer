import * as vscode from 'vscode';

/**
 * Result of prompt optimization
 */
export interface OptimizationResult {
    optimizedPrompt: string;
    improvements: string[];
}

/**
 * Optimizes prompts using AI Language Models
 */
export class PromptOptimizer {
    /**
     * Optimize a prompt using the Language Model API
     */
    async optimize(
        prompt: string,
        targetModel?: string,
        token?: vscode.CancellationToken
    ): Promise<OptimizationResult> {
        try {
            // Get available language models
            const models = await vscode.lm.selectChatModels({
                vendor: 'copilot',
                family: 'gpt-4o'
            });

            if (models.length === 0) {
                throw new Error('No language models available. Please ensure GitHub Copilot is enabled.');
            }

            // Use the first available model
            const model = models[0];

            // Create optimization prompt based on target model
            const systemPrompt = this.createSystemPrompt(targetModel);
            const userPrompt = this.createUserPrompt(prompt, targetModel);

            // Create chat messages
            const messages = [
                vscode.LanguageModelChatMessage.User(systemPrompt),
                vscode.LanguageModelChatMessage.User(userPrompt)
            ];

            // Send request to language model
            const response = await model.sendRequest(messages, {}, token);

            // Collect the response
            let optimizedText = '';
            for await (const fragment of response.text) {
                optimizedText += fragment;
            }

            // Parse the response
            const result = this.parseOptimizationResponse(optimizedText, prompt);
            return result;

        } catch (error) {
            console.error('Error optimizing prompt:', error);
            
            // Fallback to rule-based optimization if AI fails
            return this.fallbackOptimize(prompt, targetModel);
        }
    }

    /**
     * Format a prompt with better structure
     */
    format(prompt: string): string {
        // Check if prompt is already well-structured
        if (prompt.includes('\n\n') || prompt.includes('##')) {
            return prompt;
        }

        // Extract intent and details
        const sentences = prompt.split(/[.!?]+/).filter(s => s.trim());
        
        if (sentences.length === 1) {
            // Simple prompt - add basic structure
            return `Task: ${prompt.trim()}\n\nRequirements:\n- Clear and concise implementation\n- Follow best practices`;
        }

        // Multi-sentence prompt - create sections
        let formatted = `## Objective\n${sentences[0].trim()}.\n\n`;
        
        if (sentences.length > 1) {
            formatted += `## Details\n`;
            for (let i = 1; i < sentences.length; i++) {
                formatted += `- ${sentences[i].trim()}\n`;
            }
        }

        return formatted;
    }

    /**
     * Create system prompt for the AI
     */
    private createSystemPrompt(targetModel?: string): string {
        return `You are a prompt optimization expert. Your task is to improve user prompts for clarity, specificity, and effectiveness.

Guidelines:
- Preserve the original intent and tone
- Add necessary context and details
- Use clear, precise language
- Eliminate ambiguity
- Make implicit requirements explicit
${targetModel ? `- Optimize specifically for ${targetModel}` : ''}

Response format:
OPTIMIZED: [optimized prompt here]
IMPROVEMENTS:
1. [first improvement]
2. [second improvement]
...`;
    }

    /**
     * Create user prompt for optimization
     */
    private createUserPrompt(prompt: string, targetModel?: string): string {
        let userPrompt = `Please optimize this prompt:\n\n"${prompt}"`;
        
        if (targetModel) {
            userPrompt += `\n\nTarget AI model: ${targetModel}`;
            userPrompt += `\nConsider best practices for ${targetModel} when optimizing.`;
        }

        return userPrompt;
    }

    /**
     * Parse the AI response into structured result
     */
    private parseOptimizationResponse(response: string, originalPrompt: string): OptimizationResult {
        const lines = response.split('\n');
        let optimizedPrompt = '';
        const improvements: string[] = [];
        
        let inOptimized = false;
        let inImprovements = false;

        for (const line of lines) {
            const trimmed = line.trim();
            
            if (trimmed.startsWith('OPTIMIZED:')) {
                inOptimized = true;
                inImprovements = false;
                optimizedPrompt = trimmed.replace('OPTIMIZED:', '').trim();
            } else if (trimmed.startsWith('IMPROVEMENTS:')) {
                inOptimized = false;
                inImprovements = true;
            } else if (inOptimized && trimmed) {
                optimizedPrompt += (optimizedPrompt ? '\n' : '') + trimmed;
            } else if (inImprovements && trimmed) {
                // Remove numbering if present
                const improvement = trimmed.replace(/^\d+\.\s*/, '').replace(/^-\s*/, '');
                if (improvement) {
                    improvements.push(improvement);
                }
            }
        }

        // Clean up optimized prompt (remove quotes if present)
        optimizedPrompt = optimizedPrompt.replace(/^["']|["']$/g, '').trim();

        // If parsing failed, use the entire response as optimized prompt
        if (!optimizedPrompt) {
            optimizedPrompt = response.trim();
        }

        // Ensure we have at least one improvement
        if (improvements.length === 0) {
            improvements.push('Enhanced clarity and specificity');
        }

        return { optimizedPrompt, improvements };
    }

    /**
     * Fallback rule-based optimization when AI is unavailable
     */
    private fallbackOptimize(prompt: string, targetModel?: string): OptimizationResult {
        let optimizedPrompt = prompt.trim();
        const improvements: string[] = [];

        // Add action verb if missing
        if (!/^(create|build|make|write|implement|analyze|explain)/i.test(optimizedPrompt)) {
            optimizedPrompt = `Create ${optimizedPrompt}`;
            improvements.push('Added clear action verb');
        }

        // Add context if very short
        if (optimizedPrompt.split(' ').length < 5) {
            optimizedPrompt += ' with clear documentation and following best practices';
            improvements.push('Added context and requirements');
        }

        // Add model-specific guidance
        if (targetModel === 'Claude') {
            optimizedPrompt += '\n\nPlease think step-by-step and explain your reasoning.';
            improvements.push('Added thinking prompt for Claude');
        } else if (targetModel === 'GPT') {
            optimizedPrompt = `Task: ${optimizedPrompt}\n\nFormat: Provide a detailed response with examples.`;
            improvements.push('Added structured format for GPT');
        }

        if (improvements.length === 0) {
            improvements.push('Applied basic optimization rules');
        }

        return { optimizedPrompt, improvements };
    }
}
