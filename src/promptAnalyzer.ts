/**
 * Issue found in a prompt
 */
export interface PromptIssue {
    type: 'Ambiguity' | 'Missing Context' | 'Unclear Objective' | 'Vague Terms' | 'Structure';
    description: string;
    severity: 'low' | 'medium' | 'high';
}

/**
 * Analysis result
 */
export interface AnalysisResult {
    issues: PromptIssue[];
    recommendations: string[];
    score: number; // 0-100
}

/**
 * Analyzes prompts for clarity and effectiveness
 */
export class PromptAnalyzer {
    /**
     * Analyze a prompt and identify issues
     */
    analyze(prompt: string): AnalysisResult {
        const issues: PromptIssue[] = [];
        const recommendations: string[] = [];

        // Check for vague terms
        const vagueTerms = this.findVagueTerms(prompt);
        if (vagueTerms.length > 0) {
            issues.push({
                type: 'Vague Terms',
                description: `Contains vague terms: ${vagueTerms.join(', ')}`,
                severity: 'medium'
            });
            recommendations.push('Replace vague terms with specific descriptions');
        }

        // Check for missing context
        if (this.isMissingContext(prompt)) {
            issues.push({
                type: 'Missing Context',
                description: 'Lacks sufficient context or background information',
                severity: 'high'
            });
            recommendations.push('Add context about the domain, constraints, or use case');
        }

        // Check for unclear objectives
        if (!this.hasClrarObjective(prompt)) {
            issues.push({
                type: 'Unclear Objective',
                description: 'The goal or desired outcome is not clearly stated',
                severity: 'high'
            });
            recommendations.push('Clearly state what you want to achieve');
        }

        // Check for structure
        if (this.needsStructure(prompt)) {
            issues.push({
                type: 'Structure',
                description: 'Could benefit from better organization',
                severity: 'low'
            });
            recommendations.push('Consider using sections or bullet points for complex requests');
        }

        // Calculate score (100 - penalty for each issue)
        const score = Math.max(0, 100 - (issues.length * 15));

        return { issues, recommendations, score };
    }

    /**
     * Find vague or ambiguous terms
     */
    private findVagueTerms(prompt: string): string[] {
        const vagueWords = [
            'thing', 'stuff', 'something', 'anything',
            'good', 'bad', 'nice', 'better',
            'some', 'many', 'few', 'several',
            'quickly', 'slowly', 'efficiently'
        ];

        const found: string[] = [];
        const lowerPrompt = prompt.toLowerCase();

        for (const word of vagueWords) {
            if (lowerPrompt.includes(word)) {
                found.push(word);
            }
        }

        return found;
    }

    /**
     * Check if prompt is missing important context
     */
    private isMissingContext(prompt: string): boolean {
        // Very short prompts likely lack context
        if (prompt.split(' ').length < 5) {
            return true;
        }

        // Check for common context indicators
        const hasContextIndicators = /\b(for|in|using|with|about|to)\b/i.test(prompt);
        
        return !hasContextIndicators && prompt.split(' ').length < 10;
    }

    /**
     * Check if the objective is clear
     */
    private hasClrarObjective(prompt: string): boolean {
        // Look for action verbs or clear intent
        const actionVerbs = [
            'create', 'build', 'make', 'generate', 'write',
            'analyze', 'explain', 'describe', 'compare',
            'implement', 'fix', 'debug', 'refactor',
            'optimize', 'improve', 'enhance'
        ];

        const lowerPrompt = prompt.toLowerCase();
        return actionVerbs.some(verb => lowerPrompt.includes(verb));
    }

    /**
     * Check if prompt would benefit from structure
     */
    private needsStructure(prompt: string): boolean {
        // Long prompts without structure
        const wordCount = prompt.split(' ').length;
        const hasStructure = prompt.includes('\n') || prompt.includes('-') || prompt.includes('1.');
        
        return wordCount > 20 && !hasStructure;
    }
}
