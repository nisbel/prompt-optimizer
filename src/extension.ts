import * as vscode from 'vscode';
import { PromptOptimizerParticipant } from './promptOptimizerParticipant';

/**
 * Extension activation entry point
 */
export function activate(context: vscode.ExtensionContext) {
    console.log('Prompt Optimizer extension is now active');

    // Create and register the chat participant
    const participant = new PromptOptimizerParticipant(context);
    
    // Register the chat participant
    const chatParticipant = vscode.chat.createChatParticipant(
        'promptOptimizer',
        participant.handleRequest.bind(participant)
    );

    // Set participant metadata
    chatParticipant.iconPath = vscode.Uri.joinPath(context.extensionUri, 'icon.png');
    
    // Register command to copy optimized prompt
    const copyCommand = vscode.commands.registerCommand(
        'promptOptimizer.copyOptimizedPrompt',
        async (text: string) => {
            await vscode.env.clipboard.writeText(text);
            vscode.window.showInformationMessage('Optimized prompt copied to clipboard!');
        }
    );
    
    // Add to subscriptions for cleanup
    context.subscriptions.push(chatParticipant, copyCommand);

    console.log('Prompt Optimizer chat participant registered');
}

/**
 * Extension deactivation cleanup
 */
export function deactivate() {
    console.log('Prompt Optimizer extension deactivated');
}
