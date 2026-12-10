# Pocket Playhouse

A brand-new, static, mobile-first arcade and photobooth project. It does not use or modify the previous Little Universe project.

## Run it
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Start a local server (recommended: VS Code Live Server).
4. Open the local URL in a modern browser.

Camera access generally requires `https://` or `localhost`; opening `index.html` directly may not allow camera access. The service worker/PWA offline cache also requires a local server or HTTPS. Visit once while online to cache the app, then test offline.

## Included in this first build
- Responsive home page with Arcade, Party Table and Photobooth.
- Tetris, Pac-Man-inspired maze chase, Snake, Memory Match, Chicken Crossing, Reaction Rush, Brick Breaker and 2048.
- Snakes & Ladders, a simplified Ludo starter, and a chessboard starter.
- The Little Universe V9 Photobooth implementation: 2/3/4/6 shots, countdown, front/rear camera, live filter preview before capture, nine filters, 4:3 / 1:1 / 3:4 ratios, three layouts, seven frame colours, four textures, caption, JPEG save and device share. Photos remain in temporary browser memory and are never uploaded.
- Service-worker offline shell.

## Important prototype notes
This is a first playable foundation, not a finished commercial game collection. Some multiplayer titles are intentionally marked as simplified starters in-game:
- Ludo currently has a simplified token-race loop, not the complete official rule set.
- Chess currently supports selecting and moving pieces but does not yet validate legal moves, check, checkmate, castling, en passant or promotion.
- Chicken Crossing is a pass-and-play score challenge rather than simultaneous multiplayer.
- The Pac-Man-inspired game uses an original simple maze and basic ghost movement.
- No photos are uploaded; captured photos remain in browser memory until the page is closed or the user downloads/shares the strip.

## Project structure
- `index.html`: app shell and sections
- `css/style.css`: layout and visual theme
- `js/app.js`: navigation and game catalogue
- `js/games.js`: local game logic
- `js/photobooth.js`: camera and strip editor
- `service-worker.js`: offline caching
