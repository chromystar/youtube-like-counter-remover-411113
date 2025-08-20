# Like Count Hider - Chrome Extension

A lightweight Chrome extension that hides YouTube like counts while preserving all button functionality and user experience.

## Features

- ✅ Hides like count numbers on YouTube videos
- ✅ Preserves like/dislike button functionality  
- ✅ Works on regular YouTube pages and YouTube Shorts
- ✅ Handles both desktop and mobile YouTube layouts
- ✅ Automatically adapts to YouTube's dynamic content loading
- ✅ Minimal performance impact using efficient DOM monitoring

## Installation

### Method 1: Developer Mode (Recommended)

1. **Download the extension files**
   - Download or clone this repository to your computer

2. **Open Chrome Extensions page**
   - Open Google Chrome
   - Navigate to `chrome://extensions/`
   - Or click the three dots menu → More tools → Extensions

3. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

4. **Load the extension**
   - Click "Load unpacked" button
   - Select the folder containing the extension files
   - The extension should appear in your extensions list

5. **Verify installation**
   - Look for the "Like Count Hider" extension icon in your toolbar
   - Visit any YouTube video page to see the effect

### Method 2: Chrome Web Store (Future)
*This extension is not yet published on the Chrome Web Store*

## Usage

1. **Automatic Operation**
   - The extension works automatically on all YouTube pages
   - No configuration needed - just install and browse YouTube

2. **What You'll See**
   - Like counts (numbers) will be hidden
   - Like and dislike buttons remain fully functional
   - All other YouTube features work normally

3. **Supported Pages**
   - Regular YouTube video pages (`youtube.com/watch?v=...`)
   - YouTube Shorts (`youtube.com/shorts/...`)
   - Both desktop and mobile YouTube layouts

## How It Works

The extension uses:
- **CSS Rules**: Hide like count text elements
- **JavaScript Content Script**: Monitor page changes and apply hiding logic
- **MutationObserver**: Efficiently watch for dynamic content updates
- **Debounced Updates**: Minimize performance impact

## Permissions

This extension requires minimal permissions:
- `activeTab`: Access the current YouTube tab
- `host_permissions`: Access to YouTube domains (youtube.com, m.youtube.com)

## Troubleshooting

### Like counts still visible?
- Try refreshing the YouTube page
- Check that the extension is enabled in `chrome://extensions/`
- YouTube may have updated their layout - report issues on GitHub

### Extension not working?
- Ensure you're on a YouTube page (youtube.com)
- Check browser console for any errors
- Try disabling other YouTube-related extensions temporarily

### Performance issues?
- The extension is designed to be lightweight
- If you experience issues, try disabling and re-enabling the extension

## Technical Details

- **Manifest Version**: 3 (latest Chrome extension standard)
- **File Size**: ~10KB total
- **Performance**: Minimal impact using efficient DOM monitoring
- **Compatibility**: Chrome 88+ (Manifest V3 support)

## Privacy

This extension:
- ✅ Runs only on YouTube pages
- ✅ Does not collect any user data
- ✅ Does not make external network requests
- ✅ All processing happens locally in your browser

## Contributing

Found a bug or want to suggest an improvement?
- Report issues on the project repository
- Include your Chrome version and steps to reproduce

## License

This project is open source and available under the MIT License.

---

**Version**: 1.0  
**Last Updated**: August 2025  
**Compatibility**: Chrome 88+