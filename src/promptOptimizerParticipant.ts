import * as vscode from 'vscode';
import { PromptAnalyzer } from './promptAnalyzer';
import { PromptOptimizer } from './promptOptimizer';

/**
 * Chat participant handler for prompt optimization
 */
export class PromptOptimizerParticipant {
    private analyzer: PromptAnalyzer;
    private optimizer: PromptOptimizer;

    constructor(private context: vscode.ExtensionContext) {
        this.analyzer = new PromptAnalyzer();
        this.optimizer = new PromptOptimizer();
    }

    /**
     * Handle chat requests from users
     */
    async handleRequest(
        request: vscode.ChatRequest,
        context: vscode.ChatContext,
        stream: vscode.ChatResponseStream,
        token: vscode.CancellationToken
    ): Promise<void> {
        try {
            // Handle different commands
            if (request.command === 'analyze') {
                await this.handleAnalyze(request, stream, token);
            } else if (request.command === 'optimize') {
                await this.handleOptimize(request, stream, token);
            } else if (request.command === 'format') {
                await this.handleFormat(request, stream, token);
            } else {
                // Default: optimize the prompt
                await this.handleOptimize(request, stream, token);
            }
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
            stream.markdown(`❌ **Error**: ${errorMessage}\n\n`);
            stream.markdown('Please try again or rephrase your request.');
        }
    }

    /**
     * Handle /analyze command - detailed analysis of the prompt
     */
    private async handleAnalyze(
        request: vscode.ChatRequest,
        stream: vscode.ChatResponseStream,
        token: vscode.CancellationToken
    ): Promise<void> {
        const prompt = request.prompt.trim();
        
        if (!prompt) {
            stream.markdown('Please provide a prompt to analyze.\n\n');
            stream.markdown('**Example:** `@promptOptimizer /analyze write a function to sort data`');
            return;
        }

        stream.progress('Analyzing your prompt...');

        // Analyze the prompt
        const analysis = this.analyzer.analyze(prompt);

        // Display results
        stream.markdown('## 📊 Prompt Analysis\n\n');
        stream.markdown(`**Original Prompt:**\n> ${prompt}\n\n`);
        
        stream.markdown('### Issues Identified:\n\n');
        if (analysis.issues.length > 0) {
            analysis.issues.forEach((issue, idx) => {
                stream.markdown(`${idx + 1}. **${issue.type}**: ${issue.description}\n`);
            });
        } else {
            stream.markdown('✅ No major issues found!\n');
        }

        stream.markdown('\n### Recommendations:\n\n');
        analysis.recommendations.forEach((rec, idx) => {
            stream.markdown(`${idx + 1}. ${rec}\n`);
        });

        stream.markdown('\n💡 *Use `/optimize` to get an improved version of your prompt.*');
    }

    /**
     * Handle /optimize command - optimize the prompt
     */
    private async handleOptimize(
        request: vscode.ChatRequest,
        stream: vscode.ChatResponseStream,
        token: vscode.CancellationToken
    ): Promise<void> {
        const prompt = request.prompt.trim();
        
        if (!prompt) {
            stream.markdown('Please provide a prompt to optimize.\n\n');
            stream.markdown('**Examples:**\n');
            stream.markdown('- `@promptOptimizer write a function`\n');
            stream.markdown('- `@promptOptimizer optimize for Claude: analyze my code`\n');
            return;
        }

        stream.progress('Optimizing your prompt...');

        // Detect target model if mentioned
        const targetModel = this.detectTargetModel(prompt);

        // Use Language Model API for optimization
        const optimized = await this.optimizer.optimize(prompt, targetModel, token);

        // Display results
        stream.markdown('## ✨ Optimized Prompt\n\n');
        
        if (targetModel) {
            stream.markdown(`*Optimized for: **${targetModel}***\n\n`);
        }

        stream.markdown('### Original:\n');
        stream.markdown(`> ${prompt}\n\n`);
        
        stream.markdown('### Improved Version:\n\n');
        stream.markdown('```\n');
        stream.markdown(optimized.optimizedPrompt);
        stream.markdown('\n```\n\n');
        
        stream.markdown('### Key Improvements:\n\n');
        optimized.improvements.forEach((improvement, idx) => {
            stream.markdown(`${idx + 1}. ${improvement}\n`);
        });

        // Add button to copy optimized prompt
        stream.button({
            command: 'promptOptimizer.copyOptimizedPrompt',
            title: '📋 Copy Optimized Prompt',
            arguments: [optimized.optimizedPrompt]
        });
    }

    /**
     * Handle /format command - restructure the prompt
     */
    private async handleFormat(
        request: vscode.ChatRequest,
        stream: vscode.ChatResponseStream,
        token: vscode.CancellationToken
    ): Promise<void> {
        const prompt = request.prompt.trim();
        
        if (!prompt) {
            stream.markdown('Please provide a prompt to format.\n\n');
            stream.markdown('**Example:** `@promptOptimizer /format create a user dashboard`');
            return;
        }

        stream.progress('Formatting your prompt...');

        const formatted = this.optimizer.format(prompt);

        stream.markdown('## 📝 Formatted Prompt\n\n');
        stream.markdown('```\n');
        stream.markdown(formatted);
        stream.markdown('\n```\n\n');
        
        stream.markdown('*This structured format makes it easier for AI models to understand and process your request.*');
    }

    /**
     * Detect if a specific AI model is mentioned in the prompt
     */
    private detectTargetModel(prompt: string): string | undefined {
        const lowerPrompt = prompt.toLowerCase();
        
        if (lowerPrompt.includes('claude')) {
            return 'Claude';
        }
        if (lowerPrompt.includes('gpt') || lowerPrompt.includes('chatgpt') || lowerPrompt.includes('openai')) {
            return 'GPT';
        }
        if (lowerPrompt.includes('copilot')) {
            return 'GitHub Copilot';
        }
        if (lowerPrompt.includes('gemini') || lowerPrompt.includes('bard')) {
            return 'Gemini';
        }
        
        return undefined;
    }
}
