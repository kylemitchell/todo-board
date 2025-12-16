# Todo Board

A minimal, standalone todo board application. Available as a web app (single HTML file) or as a Progressive Web App (PWA) that can be installed on your device.

## Features

- Four columns: **Today**, **Soon**, **Later**, and **Done**
- Drag and drop items between columns and reorder within columns
- Add todos with optional URLs
- Edit todos by double-clicking
- Delete todos via overflow menu
- Hashtag tags with colored badges
- Hide/show the Done column
- Automatic timestamps (created, completed)
- Data persists in browser localStorage
- **PWA Support**: Installable, works offline

## Quick Start

### Web App (Standalone HTML)

Simply open `index.html` in your web browser. That's it!

- **Double-click** `index.html` in your file manager
- Or **drag and drop** the file into your browser
- Or **right-click** → Open With → Your Browser

### PWA (Progressive Web App)

**Important**: PWAs must be served over HTTP(S), not `file://`. Always use a local server.

1. **Create Icons** (first time only):
   - Open `create-icons.html` in your browser
   - Click "Download Both Icons" to generate `icon-192.png` and `icon-512.png`
   - Place the downloaded files in the project root

2. **Start Local Server**:
   ```bash
   python3 -m http.server 8000
   ```
   Or with Node.js:
   ```bash
   npx http-server -p 8000
   ```

3. **Open in Browser**: http://localhost:8000

4. **Install the App**:
   - The "Install App" button will appear in the header when installable
   - Or use browser's install prompt (desktop: address bar icon, mobile: "Add to Home Screen")

## Usage

- **Add todos**: Click "add" button in any column header
- **Edit todos**: Double-click any todo item
- **Move todos**: Drag and drop between columns or reorder within columns
- **Delete todos**: Click the three-dot menu (appears on hover) → Delete
- **Add tags**: Include hashtags in your todo (e.g., `#work #urgent`)
- **Drag columns**: Drag column headers to reorder columns

## PWA Features

✅ **Offline support**: Service worker caches the app shell  
✅ **Installable**: Can be installed on device home screen  
✅ **Standalone mode**: Runs in its own window (no browser UI)  
✅ **Local-first**: All data stored in localStorage (works offline)

## Data Storage

All todo data is stored in browser localStorage under the key `todo-board-data`. This means:
- Data persists between sessions
- Data is stored locally on your machine
- No data is sent to any server
- Each browser/app instance has its own separate data

### Exporting/Importing Data

1. Open browser Developer Tools (F12)
2. Go to the Console tab
3. Export: `copy(localStorage.getItem('todo-board-data'))`
4. Import: `localStorage.setItem('todo-board-data', 'PASTE_YOUR_JSON_HERE')`

## Testing Offline (PWA)

1. Load the app in your browser via local server
2. Open DevTools → Application → Service Workers
3. Check "Offline" checkbox
4. Refresh - the app should still work!

## Project Structure

```
todo-board/
├── index.html              # Main application (standalone + PWA)
├── manifest.webmanifest    # PWA manifest configuration
├── sw.js                   # Service worker for offline functionality
├── create-icons.html       # Icon generator tool
├── icon-192.png           # App icon (192x192) - generate using create-icons.html
├── icon-512.png           # App icon (512x512) - generate using create-icons.html
└── README.md              # This file
```

## Development

This is a vanilla HTML/CSS/JavaScript application with no build step required. All code is in a single `index.html` file.

### Optional: Desktop App (Electron)

If you want to build a desktop app, see the Electron files (`main.js`, `preload.js`, `package.json`). Run:
```bash
npm install
npm start  # Development
npm run build  # Build for production
```

## License

Free to use and modify.
