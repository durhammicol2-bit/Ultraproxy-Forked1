# Arcade Galaxy (Standalone Environment)

This folder is a standalone HTML/CSS/JS game portal environment that can run independently from the existing proxy app.

## Run locally

```bash
cd new-game-environment
python3 -m http.server 4173
```

Then open: `http://localhost:4173`

## Notes

- Games are organized into genres (Shooter, Adventure, Racing, Puzzle, Sports, Strategy/Simulation).
- To replace this catalog with your Google Doc list, edit `games.js` and update each genre's game array.
