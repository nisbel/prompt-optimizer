# Welcome to Prompt Optimizer Extension Development

## What's in the folder

* `package.json` - Extension manifest defining the chat participant and commands
* `src/extension.ts` - Extension entry point that registers the chat participant
* `src/promptOptimizerParticipant.ts` - Main chat participant handler
* `src/promptAnalyzer.ts` - Prompt analysis logic
* `src/promptOptimizer.ts` - Prompt optimization using Language Model API
* `tsconfig.json` - TypeScript configuration

## Get up and running

* Install dependencies: `npm install`
* Compile the extension: `npm run compile`
* Press `F5` to open a new window with the extension loaded
* In the chat panel, type `@promptOptimizer` to interact with the extension

## Make changes

* You can recompile the extension with `npm run compile`
* You can relaunch the extension from the debug toolbar after making changes
* You can also reload (`Ctrl+R` or `Cmd+R` on Mac) the VS Code window to load changes

## Explore the API

* Open `src/extension.ts` to see the main extension code
* The chat participant uses the `vscode.chat` API
* Language Model optimization uses `vscode.lm` API
* Check out the [VS Code Chat API documentation](https://code.visualstudio.com/api/extension-guides/chat)

## Run tests

* Open the debug viewlet (`Ctrl+Shift+D` or `Cmd+Shift+D` on Mac)
* Select `Extension Tests` from the launch configuration dropdown
* Press `F5` to run tests

## Package the extension

* Run `npm run package` to create a `.vsix` file
* Install the extension with `code --install-extension prompt-optimizer-1.0.0.vsix`

## Publish

* Update the publisher in `package.json`
* Get a Personal Access Token from https://dev.azure.com/
* Run `vsce login <publisher>`
* Run `vsce publish` to publish to the marketplace

## Learn more

* [VS Code Chat API](https://code.visualstudio.com/api/extension-guides/chat)
* [Language Model API](https://code.visualstudio.com/api/extension-guides/language-model)
* [Extension Guidelines](https://code.visualstudio.com/api/references/extension-guidelines)
* [Publishing Extensions](https://code.visualstudio.com/api/working-with-extensions/publishing-extension)
