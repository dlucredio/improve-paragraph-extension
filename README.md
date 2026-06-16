# Improve Paragraph Extension

A simple Visual Studio Code extension that improves selected text using the OpenAI API.

## Features

- Select any text in the editor
- Run command via keyboard shortcut
- Sends text to OpenAI API for correction
- Replaces selection with improved version
- Keeps original meaning (focused on error correction)

## Usage

1. Select a paragraph in the editor
2. Press:

```
Ctrl + Alt + I
```

3. The text will be corrected and replaced automatically

You can also run it via Command Palette:

```
Improve Paragraph: Improve Text
```

## Requirements

- Visual Studio Code
- Node.js (for development)
- OpenAI API key

## Setup (Development)

### 1. Install dependencies

```bash
npm install
```

### 2. Set environment variable

#### Windows (PowerShell)

```powershell
setx OPENAI_API_KEY "your-api-key"
```

Restart VS Code after setting it.

### 3. Run extension in development mode

Press `F5` inside VS Code.

## Build

```bash
npm run compile
```

## Package extension (.vsix)

Install vsce:

```bash
npm install -g @vscode/vsce
```

Then package:

```bash
vsce package
```

## Install locally

```bash
code --install-extension improve-paragraph-extension-0.0.1.vsix
```

## Configuration

The extension uses the environment variable:

```
OPENAI_API_KEY
```

Make sure it is available in your system environment.

## Notes

- The extension only modifies selected text
- It does not store or log your content
- Requires internet connection for API calls

## License

For personal use.
