# AI Demo Chrome Extension

A modern Chrome extension built with Manifest V3, featuring a clean UI and robust functionality.

## Features

- **Modern Manifest V3**: Uses the latest Chrome extension standards
- **Beautiful UI**: Gradient design with glassmorphism effects
- **Interactive Popup**: Clean interface with status indicators and action buttons
- **Content Script Integration**: Seamless page interaction capabilities
- **Background Service Worker**: Efficient background processing
- **Storage Management**: Persistent settings and data storage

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

## Usage

1. Click the extension icon in the toolbar to open the popup
2. Use "Execute Action" to highlight interactive elements on the page
3. Toggle extension state with the Settings button
4. Monitor extension status through the indicator

## Permissions

- `activeTab` - Access to the currently active tab
- `storage` - Persistent data storage

## Browser Compatibility

- Chrome 88+
- Chromium-based browsers (Edge, Opera, etc.)

## License

MIT License - see package.json for details
