# Prompt Optimizer - VS Code Extension

A specialized AI chat participant that helps you optimize and refine prompts for better AI interactions.

## Features

- **Analyze Prompts**: Identify ambiguity, missing context, and unclear instructions
- **Optimize for AI Models**: Enhance prompts for specific AI models (GPT, Claude, Copilot, etc.)
- **Improve Structure**: Add logical organization and clear sections
- **Maintain Intent**: Preserve your original goals while improving clarity

## Usage

In VS Code Chat, invoke the Prompt Optimizer using `@promptOptimizer`:

### Basic Usage
```
@promptOptimizer Can you improve this prompt: "write a function to sort data"
```

### Available Commands

- **Analyze**: `@promptOptimizer /analyze [your prompt]`
  - Get detailed analysis of issues and improvement areas
  
- **Optimize**: `@promptOptimizer /optimize [your prompt]`
  - Get an optimized version with explanations
  
- **Format**: `@promptOptimizer /format [your prompt]`
  - Restructure your prompt with better formatting

### Examples

**Simple Optimization:**
```
@promptOptimizer improve: "make a button"
```

**Model-Specific Optimization:**
```
@promptOptimizer optimize this for Claude: "analyze my code and find bugs"
```

**Detailed Analysis:**
```
@promptOptimizer /analyze I need a component that shows user data
```

## How It Works

1. **Analyzes** your prompt for clarity issues
2. **Researches** best practices for the target AI model
3. **Enhances** structure and adds missing details
4. **Provides** an optimized version with explanations

## Installation

### From Source
1. Clone the repository
2. Navigate to `vsc_extensions/prompt-optimizer`
3. Run `npm install`
4. Run `npm run compile`
5. Press F5 to open Extension Development Host

### From VSIX
1. Download the `.vsix` file
2. In VS Code: Extensions → ... → Install from VSIX

## Requirements

- VS Code 1.90.0 or higher
- GitHub Copilot subscription (for Language Model API access)

## Extension Settings

This extension contributes the following settings:

* `promptOptimizer.defaultModel`: Default AI model to optimize for (default: "Claude")
* `promptOptimizer.verboseMode`: Show detailed analysis in responses (default: true)

## Release Notes

### 1.0.0

Initial release of Prompt Optimizer:
- Chat participant for interactive prompt optimization
- Support for multiple AI model formats
- Analysis, optimization, and formatting commands

## Contributing

Contributions are welcome! Please see the [Contributing Guide](../../docs/CONTRIBUTING.md).

## License

MIT

---

**Enjoy optimizing your prompts!** 🚀
