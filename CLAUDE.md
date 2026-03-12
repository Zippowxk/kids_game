# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a collection of educational mini-games for young children (ages 3-6). Each game is a self-contained static web application. The games cover math, English vocabulary, drawing/tracing, and an endless runner.

## Repository Structure

```
/
├── index.html              # Landing page with game selection cards
├── vercel.json             # Vercel deployment config (trailingSlash: true)
├── baby-run/               # 3D endless runner (Three.js, single-file architecture)
├── bubble-pop/             # (Empty - placeholder)
├── kawaii-math/            # (Empty - placeholder)
├── magic-sketch/           # Drawing game with snap-to-shape physics
├── magic-word/             # Vocabulary game - find objects in scenes
├── monster-math/           # Subtraction game (1-5) - feed cookies to monster
├── rocket-math/            # Addition game (up to 10) - fuel the rocket
├── skater-math/            # 3D skateboarding math game (Three.js + TypeScript + Vite)
└── starry-trace/           # Letter tracing game with star-following mechanic
```

## Game Architecture Patterns

### Simple Games (monster-math, rocket-math, magic-sketch, magic-word, starry-trace)

Each game follows this structure:
- `index.html` - Single HTML file containing markup, inline SVGs, and UI
- `style.css` - Game-specific styles
- `game.js` - All game logic in one file

Common patterns across these games:
- **AudioSystem**: Uses Web Audio API (AudioContext) for synthesized sound effects. See `AudioController` or `AudioSystem` classes.
- **ConfettiSystem**: Canvas-based particle effects for success celebrations
- **Mobile-first**: All games use `touch-action: none` and `user-scalable=no`
- **Font**: "M PLUS Rounded 1c" from Google Fonts (Chinese-friendly, rounded style)

### 3D Games (baby-run, skater-math)

#### baby-run
- Single-file architecture: all HTML, CSS, and Three.js code in `index.html`
- Uses Three.js from CDN (no build step)
- Features: endless runner with lane switching, quiz gates, theme rotation

#### skater-math
- **Build tool**: Vite (TypeScript project)
- **Key dependencies**: three, @types/three, rapier3d-compat (physics)
- To develop:
  ```bash
  cd skater-math
  npm install
  npx vite
  ```
- Currently a work-in-progress (no src/ directory yet)

## Development Commands

### For simple games (no build step)
No build process needed. Serve with any static file server:
```bash
# Using Python
python -m http.server 8080

# Using Node.js
npx serve .
```

### For skater-math (Vite project)
```bash
cd skater-math
npm install        # Install dependencies
npx vite           # Start dev server
npx vite build     # Build for production
```

## Deployment

- Platform: **Vercel**
- `vercel.json` config: `trailingSlash: true` ensures subdirectories route correctly
- Each game is accessible at `/<game-name>/`
- Landing page at root `/`

## Game Design Conventions

1. **Target audience**: 3-6 year olds
2. **No failure penalties**: Wrong answers show correct answer, then continue
3. **Visual feedback**: Large UI elements, bright colors, smooth animations
4. **Audio**: All synthesized (no external audio files) using Web Audio API
5. **Mobile optimized**: Touch controls, responsive design
6. **Chinese language**: UI and instructions are in Chinese (zh-CN)

## Color Palette (Common)

- Primary green: `#88D498` / `#55A665`
- Primary pink: `#FF6B9D`
- Accent teal: `#4ECDC4`
- Accent yellow: `#FFE66D`
- Background gradient: `linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)`
