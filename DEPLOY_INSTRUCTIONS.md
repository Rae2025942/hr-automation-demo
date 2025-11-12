# Quick Deployment Instructions

## 🚀 Deploy to Vercel in 3 Steps

### Step 1: Create GitHub Repository (2 minutes)

1. Go to https://github.com/new
2. Repository name: `hr-automation-demo`
3. Make it **Public** (required for free Vercel deployment)
4. **Don't** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

### Step 2: Push to GitHub (1 minute)

Run these commands in your terminal:

```bash
cd /Users/rachel/hr-automation-demo
git remote add origin https://github.com/YOUR_USERNAME/hr-automation-demo.git
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME` with your GitHub username.**

If prompted for authentication:
- Use a Personal Access Token (Settings → Developer settings → Personal access tokens)
- Or use GitHub CLI: `gh auth login`

### Step 3: Deploy to Vercel (1 minute)

1. Go to https://vercel.com/new
2. Click **"Import Git Repository"**
3. Find and select `hr-automation-demo`
4. Click **"Import"**
5. Vercel will auto-detect settings:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click **"Deploy"**

### ✅ Done!

Your site will be live at:
- **https://hr-automation-demo.vercel.app** (or similar)

All pages will work:
- `/` - Landing Page
- `/ai-assistant` - AI Assistant
- `/whatsapp` - WhatsApp Automation
- `/alerts` - Smart Alerts
- `/dashboard` - HR Dashboard

## 🔄 Future Updates

After making changes:
```bash
git add .
git commit -m "Your update message"
git push
```

Vercel will automatically deploy your changes!

## 📝 Alternative: Deploy via CLI

If you prefer CLI:

1. **Login to Vercel:**
   ```bash
   npx vercel login
   ```

2. **Deploy:**
   ```bash
   npx vercel --prod
   ```

3. **Follow the prompts** to link your project and deploy.

---

**Need help?** Check the full deployment guide in `DEPLOYMENT.md`

