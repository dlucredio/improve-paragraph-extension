// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';
import OpenAI from 'openai';

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

    // Use the console to output diagnostic information (console.log) and errors (console.error)
    // This line of code will only be executed once when your extension is activated
    console.log('Congratulations, your extension "improve-paragraph-extension" is now active!');

    const disposable = vscode.commands.registerCommand('improve-paragraph-extension.improveText', async () => {

        const editor = vscode.window.activeTextEditor;

        if (!editor) {
            return;
        }

        const selection = editor.selection;
        const text = editor.document.getText(selection);

        if (!text) {
            vscode.window.showInformationMessage('Selecione um texto.');
            return;
        }

        try {
            console.log("API KEY:", process.env.OPENAI_API_KEY);
            const client = new OpenAI({
                apiKey: process.env.OPENAI_API_KEY
            });

            const response = await client.responses.create({
                model: "gpt-4.1-mini",
                input: `Can you help me review a text? Please correct only errors. Keep all the content unchanged, preserving the original language.:\n\n${text}`
            });

            const improved = response.output_text;

            await editor.edit(editBuilder => {
                editBuilder.replace(selection, improved);
            });

        } catch (err: any) {
            vscode.window.showErrorMessage("Erro ao chamar API: " + err.message);
        }
    });
    context.subscriptions.push(disposable);
}

// This method is called when your extension is deactivated
export function deactivate() { }
