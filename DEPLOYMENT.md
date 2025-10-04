# 🚀 Netlify Deployment Guide for Vyper

## Auto-Deploy from GitHub

This guide will help you set up automatic deployments from GitHub to Netlify.

---

## 📋 Prerequisites

- GitHub account
- Netlify account (free at https://netlify.com)
- Git installed on your computer

---

## 🔧 Step 1: Prepare Your Project

The project already includes `netlify.toml` configuration file. This tells Netlify how to build your app.

### Verify netlify.toml exists:
```bash
# Should show the netlify.toml file
ls netlify.toml
```

---

## 📤 Step 2: Push to GitHub

### Initialize Git Repository (if not already done)

```bash
# Navigate to your project
cd Vyper

# Initialize git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit - Vyper Snake Game"
```

### Create GitHub Repository

1. Go to https://github.com
2. Click the **"+"** icon → **"New repository"**
3. Name it: `vyper-snake-game` (or any name you prefer)
4. **Don't** initialize with README (we already have one)
5. Click **"Create repository"**

### Push to GitHub

```bash
# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/vyper-snake-game.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## 🌐 Step 3: Connect to Netlify

### Option A: Through Netlify Website (Recommended)

1. **Login to Netlify**: Go to https://app.netlify.com
2. Click **"Add new site"** → **"Import an existing project"**
3. Click **"Deploy with GitHub"**
4. **Authorize Netlify** to access your GitHub account
5. **Select your repository**: `vyper-snake-game`
6. **Configure build settings** (should auto-detect from netlify.toml):
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: 18
7. Click **"Deploy site"**

### Option B: Using Netlify CLI

```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize Netlify site
netlify init

# Follow prompts:
# - Create & configure a new site
# - Choose your team
# - Site name: vyper-snake-game (or custom)
# - Build command: npm run build
# - Publish directory: dist

# Deploy
netlify deploy --prod
```

---

## ✅ Step 4: Verify Deployment

After deployment completes:

1. Netlify will provide a URL like: `https://vyper-snake-game.netlify.app`
2. Click the URL to visit your live game
3. Test all features:
   - [ ] Game plays correctly
   - [ ] All three modes work
   - [ ] Themes switch properly
   - [ ] Mobile controls function
   - [ ] Stats page loads
   - [ ] Scores save to localStorage

---

## 🔄 Automatic Deployments

Now every time you push to GitHub, Netlify will automatically:

1. **Detect the push**
2. **Run** `npm install`
3. **Build** using `npm run build`
4. **Deploy** the `dist` folder
5. **Update** your live site

### Make Changes and Deploy

```bash
# Make your changes to the code
# ...

# Stage changes
git add .

# Commit changes
git commit -m "Add new feature"

# Push to GitHub (triggers auto-deploy)
git push
```

### Monitor Deployment

1. Go to https://app.netlify.com
2. Select your site
3. Click **"Deploys"** tab
4. Watch the build progress in real-time

---

## 🎨 Step 5: Custom Domain (Optional)

### Using Netlify Subdomain

Your site is already live at: `https://[site-name].netlify.app`

### Using Custom Domain

1. In Netlify dashboard, go to **"Domain settings"**
2. Click **"Add custom domain"**
3. Enter your domain: `yourdomain.com`
4. Follow DNS configuration instructions
5. Netlify provides free SSL certificate

---

## ⚙️ Configuration Details

### netlify.toml Explained

```toml
[build]
  publish = "dist"           # Folder with built files
  command = "npm run build"  # Build command

[[redirects]]
  from = "/*"                # All routes
  to = "/index.html"         # Go to index.html
  status = 200               # Success status (SPA routing)

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"              # Security
    X-XSS-Protection = "1; mode=block"    # XSS protection
    Cache-Control = "public, max-age=..."  # Cache settings
```

---

## 🔍 Environment Variables (if needed)

If you add API keys or environment variables later:

1. Go to Netlify dashboard
2. **Site settings** → **Build & deploy** → **Environment**
3. Click **"Edit variables"**
4. Add your variables:
   - Key: `VITE_API_KEY`
   - Value: `your-api-key`

Access in code:
```javascript
const apiKey = import.meta.env.VITE_API_KEY;
```

---

## 🐛 Troubleshooting

### Build Fails

**Check build logs:**
1. Go to Netlify dashboard
2. Click on failed deploy
3. Read error messages

**Common fixes:**
```bash
# Locally test the build
npm run build

# If it fails locally, fix errors first
# Then commit and push
```

### Site Shows 404

**Fix:** Ensure `netlify.toml` has redirect rules (already included)

### Assets Not Loading

**Check paths:** All paths should be relative, not absolute
- ✅ Good: `./assets/image.png`
- ❌ Bad: `/assets/image.png`

### Build Command Not Found

**Solution:** Verify `package.json` has:
```json
"scripts": {
  "build": "vite build"
}
```

---

## 📊 Deploy Status Badge

Add to your README.md:

```markdown
[![Netlify Status](https://api.netlify.com/api/v1/badges/YOUR-SITE-ID/deploy-status)](https://app.netlify.com/sites/YOUR-SITE-NAME/deploys)
```

Get your site ID from Netlify dashboard → Site settings → General

---

## 🚀 Deploy Previews

Netlify automatically creates preview deployments for:

- **Pull Requests**: Each PR gets its own preview URL
- **Branch Deploys**: Each branch can have its own URL

### Configure in Netlify:
1. **Build & deploy** → **Continuous deployment**
2. Enable **Deploy previews**
3. Choose: "Any pull request against your production branch"

---

## 📱 Deploy Notifications

Get notified when deployments complete:

1. **Site settings** → **Build & deploy** → **Deploy notifications**
2. Add notifications for:
   - Slack
   - Email
   - GitHub commit status
   - Webhooks

---

## 🔒 Security Headers

Already configured in `netlify.toml`:

- **X-Frame-Options**: Prevents clickjacking
- **X-XSS-Protection**: XSS attack protection
- **X-Content-Type-Options**: MIME type sniffing protection
- **Referrer-Policy**: Controls referrer information

---

## ⚡ Performance Optimization

### Already Configured

- **Asset Caching**: Static assets cached for 1 year
- **Gzip Compression**: Enabled by default
- **CDN**: Global content delivery network

### Additional Tips

```toml
# Add to netlify.toml for even better performance
[[headers]]
  for = "/*.js"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*.css"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

---

## 🎯 Deployment Checklist

Before going live, verify:

- [ ] `netlify.toml` exists in project root
- [ ] Project builds successfully locally (`npm run build`)
- [ ] All features work in production build
- [ ] GitHub repository is public or Netlify has access
- [ ] Build command is correct: `npm run build`
- [ ] Publish directory is correct: `dist`
- [ ] Site URL works and loads quickly
- [ ] Mobile responsiveness is good
- [ ] All game modes function
- [ ] Stats persist correctly
- [ ] Themes switch properly

---

## 📈 Post-Deployment

### Monitor Your Site

1. **Analytics**: Enable Netlify Analytics (paid)
2. **Forms**: Can add form handling
3. **Functions**: Can add serverless functions later
4. **Split Testing**: A/B test different versions

### Update DNS (Custom Domain)

Add these records to your domain provider:

```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: [your-site].netlify.app
```

---

## 🆘 Quick Commands Reference

```bash
# Local development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Git commands
git add .
git commit -m "Your message"
git push

# Netlify CLI
netlify login
netlify init
netlify deploy --prod
netlify open
```

---

## 🌟 Deployment Summary

| Step | Command/Action |
|------|----------------|
| 1. Init Git | `git init` |
| 2. Commit | `git add . && git commit -m "Initial"` |
| 3. Create GitHub repo | Via GitHub website |
| 4. Push | `git push -u origin main` |
| 5. Connect Netlify | Via Netlify dashboard |
| 6. Auto-deploy | Happens automatically on push |

---

## 🎉 You're Live!

Once deployed, your Vyper Snake Game will be:

- ✅ **Live** on the internet
- ✅ **Accessible** worldwide via CDN
- ✅ **Secure** with HTTPS
- ✅ **Fast** with optimized caching
- ✅ **Auto-deploying** on every push

Share your game URL with friends! 🐍🎮

---

## 📝 Example Deployment Flow

```bash
# 1. Make changes
vim src/components/Game.jsx

# 2. Test locally
npm run dev

# 3. Build and test
npm run build
npm run preview

# 4. Commit changes
git add .
git commit -m "Improve snake speed"

# 5. Push to GitHub (triggers auto-deploy)
git push

# 6. Wait ~1-2 minutes
# 7. Visit your live site!
```

---

**Need Help?**
- Netlify Docs: https://docs.netlify.com
- Netlify Support: https://answers.netlify.com
- GitHub Docs: https://docs.github.com

**Happy Deploying! 🚀**
