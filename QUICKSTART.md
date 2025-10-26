# Prompt Optimizer - Quick Start Guide

## Installation

### Option 1: Development Mode (Testing)
1. Open VS Code
2. Navigate to `vsc_extensions/prompt-optimizer`
3. Run `npm install`
4. Run `npm run compile`
5. Press `F5` to launch Extension Development Host

### Option 2: Install from VSIX (Production)
1. Package the extension: `npm run package`
2. Install: `code --install-extension prompt-optimizer-1.0.0.vsix`
3. Reload VS Code

## Usage

### Open Chat Panel
- **Windows/Linux**: `Ctrl + Alt + I`
- **Mac**: `Cmd + Option + I`

### Invoke Prompt Optimizer
Type `@promptOptimizer` followed by your request:

```
@promptOptimizer Can you improve this prompt: "write a function"
```

## Commands

### 1. Default (Optimize)
```
@promptOptimizer [your prompt here]
```
Analyzes and optimizes your prompt with AI-powered suggestions.

### 2. Analyze
```
@promptOptimizer /analyze [your prompt]
```
Provides detailed analysis without optimization.

**Example:**
```
@promptOptimizer /analyze make a user dashboard
```

**Output:**
- Issues identified (vague terms, missing context)
- Severity ratings
- Specific recommendations

### 3. Optimize
```
@promptOptimizer /optimize [your prompt]
```
Same as default command - provides optimized version.

**Example:**
```
@promptOptimizer /optimize for Claude: analyze my code
```

**Features:**
- Detects target AI model from prompt
- Applies model-specific best practices
- Shows before/after comparison
- Lists key improvements

### 4. Format
```
@promptOptimizer /format [your prompt]
```
Restructures prompt with better organization.

**Example:**
```
@promptOptimizer /format Create a React component that displays user profiles with photos, names, and bios
```

**Output:**
```
## Objective
Create a React component that displays user profiles

## Details
- Include photos
- Show names
- Display bios
```

## Model-Specific Optimization

### For Claude
```
@promptOptimizer optimize for Claude: debug my authentication flow
```
Adds:
- Step-by-step thinking prompts
- Reasoning explanations
- Structured analysis format

### For GPT/ChatGPT
```
@promptOptimizer optimize for GPT: create a pricing calculator
```
Adds:
- Task structure
- Format specifications
- Example requests

### For GitHub Copilot
```
@promptOptimizer optimize for Copilot: implement sorting algorithm
```
Adds:
- Code-specific hints
- Technology stack context
- Best practices references

## Examples

### Example 1: Vague Prompt
**Input:**
```
@promptOptimizer make something to track tasks
```

**Output:**
```
✨ Optimized Prompt

Original:
> make something to track tasks

Improved Version:
Create a task tracking application with the following features:
- Add, edit, and delete tasks
- Mark tasks as complete
- Filter by status (pending/completed)
- Persist data locally
- Clean, responsive UI

Technology: [Specify: React, Vue, vanilla JS, etc.]
Storage: [Specify: LocalStorage, IndexedDB, etc.]

Key Improvements:
1. Added specific feature requirements
2. Included data persistence requirement
3. Specified UI expectations
4. Prompted for technology choices
```

### Example 2: Analysis Request
**Input:**
```
@promptOptimizer /analyze write code to handle user login
```

**Output:**
```
📊 Prompt Analysis

Original Prompt:
> write code to handle user login

Issues Identified:
1. Missing Context: No framework or technology specified
2. Unclear Objective: Login flow details not defined
3. Missing Requirements: Security, validation not mentioned

Recommendations:
1. Specify backend framework (Express, Django, etc.)
2. Define authentication method (JWT, sessions, OAuth)
3. Include security requirements (hashing, HTTPS, etc.)
4. Specify error handling approach
5. Clarify whether registration is included

💡 Use /optimize to get an improved version of your prompt.
```

### Example 3: Model-Specific
**Input:**
```
@promptOptimizer optimize for Claude: refactor this legacy code
```

**Output:**
```
✨ Optimized Prompt
*Optimized for: Claude*

Original:
> refactor this legacy code

Improved Version:
Please refactor the legacy code following these steps:

1. Analysis Phase:
   - Examine the current code structure
   - Identify code smells and anti-patterns
   - Note dependencies and side effects

2. Planning Phase:
   - Propose refactoring strategy
   - Highlight potential risks
   - Suggest incremental changes

3. Implementation:
   - Apply modern best practices
   - Improve readability and maintainability
   - Preserve existing functionality
   - Add tests for critical paths

4. Documentation:
   - Explain key changes
   - Document any breaking changes
   - Provide migration guide if needed

Please think through each step and explain your reasoning.

Key Improvements:
1. Added step-by-step structure (Claude excels at this)
2. Included reasoning prompt for Claude
3. Specified preservation of functionality
4. Added testing requirement
```

## Tips for Best Results

### 1. Be Specific About Context
❌ Bad: `@promptOptimizer create a form`
✅ Good: `@promptOptimizer optimize: create a React form for user registration`

### 2. Mention the Target AI Model
❌ Generic: `@promptOptimizer improve this prompt`
✅ Specific: `@promptOptimizer optimize for GPT: improve this prompt`

### 3. Use Analysis First for Complex Prompts
```
# Step 1: Analyze
@promptOptimizer /analyze build a social media app

# Step 2: Optimize based on feedback
@promptOptimizer optimize for Copilot: build a Twitter-like app with posts, likes, and comments
```

### 4. Iterate on Results
The chat interface allows you to refine:
```
User: @promptOptimizer improve: create a dashboard
[receives optimized version]

User: Can you make it more specific for data visualization?
[receives updated version]
```

## Keyboard Shortcuts

- **Open Chat**: `Ctrl+Alt+I` (Windows/Linux) / `Cmd+Option+I` (Mac)
- **Copy Code Block**: Click the copy button on optimized prompts
- **Clear Chat**: Click trash icon in chat panel

## Troubleshooting

### "No language models available"
**Solution:** Ensure GitHub Copilot is enabled
1. Check Copilot subscription status
2. Sign in to GitHub in VS Code
3. Enable Copilot in settings

### Extension not appearing
**Solution:** 
1. Reload VS Code window (`Ctrl+R`)
2. Check if extension is enabled in Extensions panel
3. Verify VS Code version >= 1.90.0

### Responses are generic
**Solution:** Extension using fallback mode (AI unavailable)
- Check Copilot connection
- Specify target model explicitly
- Provide more context in your prompt

## Advanced Usage

### Using in VS Code Tasks
Create a task that uses optimized prompts:
```json
{
    "label": "Generate Code from Optimized Prompt",
    "type": "shell",
    "command": "echo '${input:optimizedPrompt}' | copilot"
}
```

### Integration with Copilot Instructions
Use optimized prompts in `.github/copilot-instructions.md`:
1. Optimize your instruction prompt
2. Copy the improved version
3. Add to your copilot instructions file

## Performance Notes

- **Analysis**: Instant (rule-based)
- **Optimization with AI**: 2-5 seconds
- **Fallback Mode**: Instant (rule-based)

## Privacy & Security

- Prompts are sent to GitHub Copilot API (if using AI optimization)
- No prompts are stored or logged by the extension
- Follows GitHub Copilot's privacy policies
- All processing respects VS Code's telemetry settings

## Need Help?

- **Issues**: [GitHub Issues](https://github.com/nisbel/dcms_ui/issues)
- **Documentation**: See `MIGRATION.md` for technical details
- **VS Code Chat API**: [Official Docs](https://code.visualstudio.com/api/extension-guides/chat)

---

**Happy optimizing!** 🚀✨
