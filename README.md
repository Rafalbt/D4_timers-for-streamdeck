# Diablo 4 Tracker – Stream Deck Plugin

Displays **World Boss** and **Helltide** timers directly on Stream Deck buttons.

## Buttons

### 🐉 World Boss
- Shows the next boss (Ashava / Avarice / Wandering Death / Azmodan)
- Counts down to spawn or shows remaining time when active
- Schedule fetched from helltides.com/api/schedule (cached 20 min)
- **Press**: refreshes data from API and shows spawn time (Warsaw time)

### 🔥 Helltide
- Shows the active zone or countdown to the next one
- Counts down remaining duration when active
- **Press**: shows details with time in Warsaw timezone

## Setup

### Requirements
- Node.js 20+
- Stream Deck 6.0+

### Installation

```bash
# Install dependencies
npm install

# Register the plugin with Stream Deck (once)
npm run link

# Build
npm run build
```

Open the Stream Deck app — two new buttons will appear under the **Gaming** category.

### Development

```bash
npm run watch   # rebuilds on every file change
npm run dev     # enables Stream Deck hot-reload mode
```

## Project structure

```
d4-streamdeck/
├── package.json
└── com.d4tracker.plugin.sdPlugin/
    ├── manifest.json
    ├── bin/
    │   ├── plugin.js        # esbuild bundle (generated)
    │   └── launcher.bat     # entry point called by Stream Deck
    └── src/
        ├── plugin.js        # registers actions, connects to Stream Deck
        ├── worldBoss.js     # fetches boss schedule from helltides.com API
        ├── helltide.js      # local helltide timer calculation
        ├── renderer.js      # canvas-based button image rendering
        └── actions/
            ├── worldBossAction.js
            └── helltideAction.js
```
