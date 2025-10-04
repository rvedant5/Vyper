# 🚀 Quick Start Guide - Vyper Snake Game

## Getting Started in 3 Steps

### Step 1: Install Dependencies
Open your terminal in the Vyper folder and run:
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Play!
Open your browser and go to the URL shown (usually http://localhost:5173)

---

## 🎮 Game Controls

### Desktop
- **↑ ↓ ← →**: Move snake
- **SPACE**: Pause/Resume

### Mobile
- **Swipe** on game board OR use on-screen buttons

---

## 🎯 Quick Tips

1. **Choose Your Mode** before starting:
   - Normal: Classic gameplay
   - Infinity: Wrap around edges
   - Reverse: Head/tail swap on eating

2. **Adjust Grid Size** (15-30) for different difficulty

3. **Check Stats** page to track your progress

4. **Switch Themes** (Dark/Light/Retro) in the top menu

---

## 🏆 Game Modes Explained

### Normal Mode 🎮
- Classic Snake rules
- Hit walls = Game Over
- Hit yourself = Game Over

### Infinity Mode ♾️
- Snake wraps around screen edges
- No wall deaths
- Only self-collision ends game

### Reverse Mode 🔄
- Like Infinity Mode BUT...
- Head and tail swap positions when you eat food!
- Adds strategic challenge

---

## 📊 Statistics

Visit the **Stats** page to see:
- Total games played per mode
- High scores
- Average scores
- Last 5 game scores

All stats are saved automatically in your browser!

---

## 🎨 Themes

- **Dark**: Modern dark interface
- **Light**: Clean bright interface  
- **Retro**: Classic green-on-black with glow effects

---

## 🐛 Troubleshooting

**Game not starting?**
- Make sure you've run `npm install`
- Check that port 5173 is available

**Controls not working?**
- Click on the game board to focus
- On mobile, try refreshing the page

**Stats not saving?**
- Ensure browser localStorage is enabled
- Don't use incognito/private mode

---

## 📝 Build for Production

To create optimized production files:
```bash
npm run build
```

Files will be in the `dist` folder. Deploy these to any static hosting service!

---

Enjoy playing Vyper! 🐍
