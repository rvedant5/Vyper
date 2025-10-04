# 🔧 VYPER TROUBLESHOOTING GUIDE

## Common Issues & Solutions

---

## 🚨 Installation Issues

### Problem: `npm install` fails

**Solution 1: Clear npm cache**
```bash
npm cache clean --force
npm install
```

**Solution 2: Delete and reinstall**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Solution 3: Use specific npm version**
```bash
npm install --legacy-peer-deps
```

---

### Problem: Port 5173 already in use

**Solution: Use different port**
```bash
npm run dev -- --port 3000
```

Or edit `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000
  }
})
```

---

## 🎮 Gameplay Issues

### Problem: Controls not responding

**Solutions:**
- Click on the game board to focus
- Refresh the browser page
- Check browser console for errors
- Ensure JavaScript is enabled

---

### Problem: Game running too fast/slow

**Solutions:**
- Adjust grid size (smaller = faster)
- Check browser performance
- Close other tabs/applications
- Try different browser

---

### Problem: Swipe controls not working on mobile

**Solutions:**
- Swipe directly on the game board
- Use on-screen control buttons instead
- Ensure touch events are enabled
- Try landscape orientation

---

## 💾 Storage Issues

### Problem: High scores not saving

**Solutions:**
- Check if localStorage is enabled
- Don't use incognito/private browsing
- Clear browser cache and try again
- Check browser storage quota

**Check localStorage in browser console:**
```javascript
console.log(localStorage.getItem('vyper-highScore-normal'));
```

---

### Problem: Stats not updating

**Solutions:**
- Complete at least one full game
- Refresh the stats page
- Check browser console for errors
- Clear stats and start fresh

**Manually clear stats in console:**
```javascript
localStorage.clear();
location.reload();
```

---

## 🎨 Display Issues

### Problem: Game board not visible

**Solutions:**
- Check browser zoom level (use 100%)
- Resize browser window
- Try different theme
- Check browser compatibility

---

### Problem: Themes not switching

**Solutions:**
- Refresh the page
- Clear browser cache
- Check localStorage permissions
- Try different browser

---

## 📱 Mobile Issues

### Problem: Game too small on mobile

**Solutions:**
- Use landscape orientation
- Zoom in on game board
- Adjust grid size setting
- Use device with larger screen

---

### Problem: Touch buttons overlapping

**Solutions:**
- Scroll page to center game
- Use portrait orientation
- Adjust browser zoom
- Use swipe gestures instead

---

## 🔊 Sound Issues

### Problem: No sound effects

**Solutions:**
- Check device volume
- Unmute browser tab
- Check browser audio permissions
- Try different browser

**Note:** Some browsers block autoplay audio. User interaction (button click) may be required first.

---

## 🌐 Browser Compatibility

### Supported Browsers ✅
- Chrome 90+ 
- Firefox 88+
- Safari 14+
- Edge 90+

### Known Issues ⚠️
- IE 11: Not supported
- Old mobile browsers: May have issues

---

## 🛠️ Development Issues

### Problem: Hot reload not working

**Solutions:**
```bash
# Restart dev server
npm run dev

# Or clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

---

### Problem: Build fails

**Solutions:**
```bash
# Clean install
rm -rf node_modules dist
npm install
npm run build
```

---

### Problem: Styles not applying

**Solutions:**
- Check Tailwind configuration
- Restart dev server
- Clear browser cache
- Verify CSS file imports

---

## 🐛 Debugging Tips

### Open Browser Developer Tools
- **Chrome/Edge**: Press `F12` or `Ctrl+Shift+I`
- **Firefox**: Press `F12` or `Ctrl+Shift+K`
- **Safari**: Enable Developer menu, then press `Cmd+Option+I`

### Check Console for Errors
Look for red error messages in the Console tab

### Inspect LocalStorage
1. Open DevTools
2. Go to Application/Storage tab
3. Click LocalStorage
4. Check for `vyper-*` keys

### Monitor Network
Check Network tab for failed requests

---

## 🔄 Reset Everything

### Complete Reset Process

1. **Clear all game data:**
```javascript
// In browser console
localStorage.clear();
```

2. **Delete and reinstall:**
```bash
rm -rf node_modules package-lock.json dist
npm install
```

3. **Restart development server:**
```bash
npm run dev
```

4. **Hard refresh browser:**
- **Windows/Linux**: `Ctrl + Shift + R`
- **Mac**: `Cmd + Shift + R`

---

## 📊 Performance Optimization

### If game is laggy:

1. **Reduce grid size** (use 15x15 instead of 30x30)
2. **Close background tabs**
3. **Use hardware acceleration** (Chrome settings)
4. **Try different browser**
5. **Update graphics drivers**

---

## 🆘 Still Having Issues?

### Collect Debug Information

Run in browser console:
```javascript
console.log({
  browser: navigator.userAgent,
  viewport: `${window.innerWidth}x${window.innerHeight}`,
  localStorage: localStorage.length,
  theme: localStorage.getItem('vyper-theme'),
  gridSize: localStorage.getItem('vyper-gridSize')
});
```

### Quick Health Check
```javascript
// Test localStorage
try {
  localStorage.setItem('test', 'test');
  localStorage.removeItem('test');
  console.log('✅ localStorage working');
} catch(e) {
  console.log('❌ localStorage blocked');
}

// Test audio
try {
  const ctx = new AudioContext();
  console.log('✅ Audio context working');
} catch(e) {
  console.log('❌ Audio blocked');
}
```

---

## 📝 Reporting Issues

If you find a bug, note:
- Browser and version
- Device type (desktop/mobile)
- Steps to reproduce
- Console error messages
- Expected vs actual behavior

---

## ✅ Quick Fixes Summary

| Issue | Quick Fix |
|-------|-----------|
| Won't install | `npm cache clean --force` |
| Port in use | `npm run dev -- --port 3000` |
| Controls not working | Click game board |
| Scores not saving | Disable incognito mode |
| Game too fast | Reduce grid size |
| No sound | Check volume/permissions |
| Mobile issues | Use landscape mode |
| Theme not working | Refresh page |
| Build fails | Delete node_modules, reinstall |
| Styles broken | Restart dev server |

---

**Most issues can be resolved by:**
1. Refreshing the browser
2. Clearing cache
3. Restarting dev server
4. Checking browser console

---

**Still stuck? Try the nuclear option:**
```bash
# Complete clean slate
rm -rf node_modules package-lock.json dist .vite
npm cache clean --force
npm install
npm run dev
```

Good luck! 🍀
