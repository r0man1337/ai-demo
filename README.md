# AI Demo Chrome Extension

A modern Chrome extension built with Manifest V3, featuring DeepSeek AI integration, beautiful UI, and powerful text analysis capabilities.

**[🇷🇺 Читать на русском языке](README_RU.md)**

## Features

- **🤖 DeepSeek AI Integration**: Analyze selected text using DeepSeek's powerful language model
- **⚡ Modern Manifest V3**: Uses the latest Chrome extension standards
- **🎨 Beautiful UI**: Gradient design with glassmorphism effects
- **🔧 Custom Prompts**: Configure personalized AI prompts for different use cases
- **⌨️ Keyboard Shortcuts**: Quick access via backtick key combinations
- **📱 Interactive Modal**: Beautiful loading states and response display
- **🔒 Secure Storage**: Encrypted API key storage with Chrome sync
- **🎯 Content Script Integration**: Seamless page interaction capabilities
- **⚙️ Background Service Worker**: Efficient background processing

## Installation

### Development Mode

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select the extension directory
5. The extension should now appear in your browser toolbar

### Production Build

1. Run `npm run zip` to create a distribution package
2. Upload the generated zip file to the Chrome Web Store

## Project Structure

```
ai-demo/
├── manifest.json          # Extension configuration
├── popup.html            # Extension popup interface
├── popup.css             # Popup styling
├── popup.js              # Popup functionality
├── background.js         # Service worker
├── content.js            # Content script
├── icons/                # Extension icons
│   ├── icon.svg          # Base SVG icon
│   └── README.md         # Icon guidelines
├── package.json          # Development dependencies
└── README.md             # This file
```

## Development

### Prerequisites

- Node.js 16+ (for development tools)
- Chrome browser

### Setup

```bash
npm install
```

### Available Scripts

- `npm run lint` - Check code quality
- `npm run format` - Format code with Prettier
- `npm run zip` - Create distribution package

## Quick Start

### 1. Setup DeepSeek API
1. Get your API key from [DeepSeek Platform](https://platform.deepseek.com/)
2. Click the extension icon in your browser toolbar
3. Enter your DeepSeek API key in the configuration section
4. Click "Save" to store your key securely

### 2. Configure Custom Prompt (Optional)
1. In the popup, find the "Custom Prompt" section
2. Enter your desired prompt (e.g., "Translate to Russian:", "Summarize:", "Explain simply:")
3. Click "Save Prompt" to store your custom prompt

### 3. Use AI Analysis
- **Select text** on any webpage
- **Press `` ` ``** (backtick) to send text to DeepSeek AI with beautiful modal
- **Press `Ctrl/Cmd + ` `** for simple text alert (quick preview)

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `` ` `` | Send selected text to DeepSeek AI (modal with loading/response) |
| `Ctrl/Cmd + ` ` | Show selected text in simple alert |

## UI Features

### DeepSeek Integration
- **Loading Modal**: Beautiful spinner with "Sending request to DeepSeek..." message
- **Response Display**: Clean modal showing AI analysis results
- **Error Handling**: User-friendly error messages with helpful guidance
- **Custom Prompts**: Personalize AI requests with your own instructions

### Extension Controls
- **Execute Action**: Highlight interactive elements on the current page
- **Settings**: Toggle extension on/off
- **Status Indicator**: Visual feedback of extension state
- **Current Tab Display**: Shows the hostname of the active tab

## API Integration

### DeepSeek API
- **Endpoint**: `https://api.deepseek.com/v1/chat/completions`
- **Model**: `deepseek-chat`
- **Parameters**: 500 max tokens, temperature 0.7
- **Authentication**: Bearer token with your API key

### Request Format
```json
{
  "model": "deepseek-chat",
  "messages": [
    {
      "role": "user", 
      "content": "[Your Custom Prompt] \"[Selected Text]\""
    }
  ],
  "max_tokens": 500,
  "temperature": 0.7
}
```

## Permissions

- `activeTab` - Access to the currently active tab for text selection
- `storage` - Persistent storage for API keys and custom prompts
- `host_permissions` - Access to DeepSeek API (https://api.deepseek.com/*)

## Use Cases

### 📚 Text Analysis
- **Summarization**: "Summarize this article:"
- **Translation**: "Translate to [language]:"
- **Explanation**: "Explain this in simple terms:"

### 💼 Professional
- **Code Review**: "Review this code for issues:"
- **Email Polish**: "Make this email more professional:"
- **Meeting Notes**: "Extract key points from:"

### 🎓 Educational
- **Concept Explanation**: "Explain this concept:"
- **Problem Solving**: "Help me understand this problem:"
- **Research**: "Analyze this information:"

### 🌐 Language Learning
- **Grammar Check**: "Check grammar in:"
- **Vocabulary**: "Define difficult words in:"
- **Practice**: "Create questions about:"

## Troubleshooting

### Common Issues

**Extension not working:**
- Ensure extension is enabled in `chrome://extensions/`
- Check that you're on a supported webpage (not chrome:// pages)
- Reload the extension if needed

**API Key Issues:**
- Verify your DeepSeek API key is correct
- Check that your key starts with `sk-`
- Ensure you have API credits remaining

**No Response from AI:**
- Check your internet connection
- Verify DeepSeek service status
- Try with shorter text selections

**Modal not appearing:**
- Ensure text is selected before pressing backtick
- Check browser console for JavaScript errors
- Try refreshing the page

## Development

### Prerequisites
- Node.js 16+ (for development tools)
- Chrome browser
- DeepSeek API key for testing

### Setup
```bash
# Install dependencies
npm install

# Development commands
npm run lint        # Check code quality
npm run format      # Format code with Prettier
npm run zip         # Create distribution package
```

### File Structure
```
ai-demo/
├── manifest.json          # Extension configuration (Manifest V3)
├── popup.html             # Extension popup interface
├── popup.css              # Popup styling with glassmorphism
├── popup.js               # Popup functionality and API key management
├── background.js          # Service worker for background processing
├── content.js             # Content script with DeepSeek integration
├── icons/                 # Extension icons and assets
│   ├── icon.svg          # Base SVG icon design
│   └── README.md         # Icon guidelines and requirements
├── package.json          # Development dependencies and scripts
└── README.md             # This documentation
```

## Browser Compatibility

- **Chrome 88+** (Manifest V3 support required)
- **Microsoft Edge 88+** (Chromium-based)
- **Opera 74+** (Chromium-based)
- **Brave Browser** (Chromium-based)

## Privacy & Security

- **API Keys**: Stored securely in Chrome's sync storage, encrypted
- **Text Data**: Only selected text is sent to DeepSeek API
- **No Tracking**: Extension doesn't collect or store user activity
- **Local Processing**: All UI interactions happen locally

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly with the extension loaded
5. Submit a pull request

## License

MIT License - see package.json for details

---

**Made with ❤️ for enhanced web browsing with AI assistance**
