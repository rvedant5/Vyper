# Vyper 🐍

A modern, feature-rich Snake game built with React, Vite, and Tailwind CSS.

## Features

### 🎮 Game Modes
- **Normal Mode**: Classic Snake gameplay where hitting walls or yourself ends the game
- **Infinity Mode**: Snake wraps around screen edges for continuous gameplay
- **Reverse Mode**: Head and tail swap positions each time you eat food

### ✨ Gameplay Features
- Progressive difficulty with increasing snake speed
- Custom grid size selection (15x15 to 30x30)
- Pause/Resume functionality (Spacebar)
- High score tracking per game mode
- Sound effects for eating and game over

### 📊 Statistics Tracking
- Total games played per mode
- High scores for each game mode
- Average score calculation
- Last 5 scores display
- Persistent storage using localStorage

### 🎨 Themes
- **Dark Theme**: Modern dark mode interface
- **Light Theme**: Clean light mode interface
- **Retro Theme**: Nostalgic pixel-style with glowing effects

### 📱 Mobile Support
- Touch controls with swipe gestures
- On-screen directional buttons
- Responsive design for all screen sizes

## Installation

1. Clone or download the project
2. Navigate to the project directory:
```bash
cd Vyper
```

3. Install dependencies:
```bash
npm install
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and visit the URL shown in the terminal (typically `http://localhost:5173`)

## Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Deployment

### Deploy to Netlify (Recommended)

This project includes `netlify.toml` for automatic deployments from GitHub.

**Quick Deploy:**
1. Push your code to GitHub
2. Connect your repository to Netlify
3. Netlify will automatically build and deploy

**Detailed Instructions:** See [DEPLOYMENT.md](DEPLOYMENT.md) for complete step-by-step guide.

### Deploy to Other Platforms

**Vercel:**
```bash
npm run build
# Deploy the 'dist' folder
```

**GitHub Pages:**
1. Update `vite.config.js` with your repo name as base
2. Build and deploy the `dist` folder to `gh-pages` branch

## How to Play

### Desktop Controls
- **Arrow Keys**: Move the snake (Up, Down, Left, Right)
- **Spacebar**: Pause/Resume the game

### Mobile Controls
- **Swipe**: Swipe on the game board in any direction
- **Buttons**: Use the on-screen directional buttons

### Game Objective
- Eat the red food to grow longer and increase your score
- Avoid hitting walls (in Normal mode) or yourself
- Try to beat your high score!

## Project Structure

```
Vyper/
├── public/
│   └── snake-icon.svg
├── src/
│   ├── components/
│   │   ├── Game.jsx
│   │   ├── GameBoard.jsx
│   │   ├── GameControls.jsx
│   │   ├── MobileControls.jsx
│   │   └── Stats.jsx
│   ├── hooks/
│   │   └── useSwipeControls.js
│   ├── utils/
│   │   └── storage.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Technologies Used

- **React 18**: UI library
- **Vite**: Build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **Lucide React**: Icon library

## Features Breakdown

### Stage 1 - Core Gameplay ✅
- Snake movement with arrow keys
- Random food generation
- Collision detection
- Score and high score display
- localStorage persistence
- Restart functionality
- Progressive speed increase

### Stage 2 - Game Modes & Enhancements ✅
- Three game modes (Normal, Infinity, Reverse)
- Theme switcher (Light, Dark, Retro)
- Pause/Resume with spacebar
- Custom grid size selection

### Stage 3 - Mobile & Stats ✅
- Touch controls with swipe detection
- On-screen mobile buttons
- Comprehensive statistics page
- Sound effects
- All data persisted in localStorage

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT License - Feel free to use and modify as you wish!

## Credits

Created with ❤️ using React, Vite, and Tailwind CSS
