# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install          # Install dependencies
npm run build        # Bundle plugin with esbuild (outputs to sdPlugin/bin/)
npm run watch        # esbuild watch mode — rebuilds dist/plugin.js on file changes
npm run dev          # Stream Deck CLI dev mode (hot-reload)
npm run link         # Register the plugin with the local Stream Deck app
```

> There are no tests or linting configured in this project.

To change the log level during development, edit `plugin.js` and set `LogLevel.DEBUG` instead of `LogLevel.INFO`.

## Architecture

This is an [Elgato Stream Deck](https://developer.elgato.com/documentation/stream-deck/) plugin (SDK v2) for Diablo 4 timers. The plugin lives entirely in `com.d4tracker.plugin.sdPlugin/src/`.

**Data flow:**

```
Stream Deck app
    └── plugin.js          # Entry point: registers actions, calls streamDeck.connect()
         ├── actions/worldBossAction.js   # SingletonAction — owns a 10s setInterval
         └── actions/helltideAction.js    # SingletonAction — owns a 10s setInterval
              │
              ├── worldBoss.js / helltide.js   # Pure timer math, no network calls
              └── renderer.js                  # canvas → base64 PNG for setImage()
```

**Key design decisions:**

- **No external API calls.** All timer calculations are done locally using a fixed UTC epoch anchor (`worldBoss.js` uses 2023-06-06, `helltide.js` uses 2024-05-14 Season 4). Times are derived by computing `(now - epoch) % cycleLength`.
- **Canvas rendering.** Button images (144×144 px) are drawn with the `canvas` npm package and sent as base64 PNG via `action.setImage()`. Text, colors, and layout are all defined in `renderer.js`.
- **Singleton actions.** Each action class uses `SingletonAction` from the SDK, meaning only one instance exists. The interval is started in `onWillAppear` and cleared in `onWillDisappear`.
- **Button press behavior.** Pressing a button temporarily replaces the canvas image with a text title (via `setTitle()`), then reverts to the canvas image after 5 seconds.
- **Locale.** All UI strings are in Polish; spawn times are formatted in `Europe/Warsaw` timezone.

**Timer cycles:**
- World Boss: 3h 30min total cycle, 15-minute active window; 3 rotating bosses (Ashava, Avarice, Wandering Death)
- Helltide: 60-minute cycle (55 min active + 5 min inactive); 5 rotating zones
