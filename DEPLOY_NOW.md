# Quick Deployment Guide

Your code is committed locally. Follow these steps to deploy:

## Step 1: Push to GitHub (if not already pushed)

Run this command in your terminal:
```bash
cd "/Users/mota/Library/CloudStorage/OneDrive-HigherEducationCommission/cv updater"
git push origin main
```

If you get SSL errors, try:
```bash
git config --global http.sslVerify false
git push origin main
```

Or use SSH instead:
```bash
git remote set-url origin git@github.com:Asher-svg/cv-optimizer.git
git push origin main
```

## Step 2: Deploy to Vercel (Easiest Option) ⭐

### Option A: Via Vercel Website (Recommended)

1. **Go to [vercel.com](https://vercel.com)** and sign up/login with GitHub
2. **Click "Add New Project"**
3. **Import your repository**: `Asher-svg/cv-optimizer`
4. **Configure Project**:
   - Framework Preset: Other
   - Root Directory: `./` (default)
   - Build Command: Leave empty (or `npm install`)
   - Output Directory: Leave empty
   - Install Command: `npm install`
   - Development Command: Leave empty
5. **Add Environment Variable**:
   - Click "Environment Variables"
   - Add: `GEMINI_API_KEY` = `your_actual_api_key_here`
   - Make sure it's added for Production, Preview, and Development
6. **Click "Deploy"**
7. **Wait 2-3 minutes** for deployment
8. **Your app will be live at**: `https://cv-optimizer-xxxxx.vercel.app`

### Option B: Via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
cd "/Users/mota/Library/CloudStorage/OneDrive-HigherEducationCommission/cv updater"
vercel

# Add environment variable
vercel env add GEMINI_API_KEY

# Deploy to production
vercel --prod
```

---

## Step 3: Deploy to Render (Free Tier Available)

1. **Go to [render.com](https://render.com)** and sign up/login with GitHub
2. **Click "New +" → "Web Service"**
3. **Connect Repository**: Select `Asher-svg/cv-optimizer`
4. **Configure**:
   - Name: `cv-optimizer`
   - Environment: `Node`
   - Region: Choose closest to you
   - Branch: `main`
   - Root Directory: `./`
   - Build Command: `npm install`
   - Start Command: `npm start`
5. **Add Environment Variables**:
   - `GEMINI_API_KEY` = your API key
   - `NODE_ENV` = `production`
6. **Click "Create Web Service"**
7. **Wait for deployment** (5-10 minutes first time)
8. **Your app will be live at**: `https://cv-optimizer.onrender.com`

---

## Step 4: Deploy to Railway (Simple & Fast)

1. **Go to [railway.app](https://railway.app)** and sign up/login with GitHub
2. **Click "New Project"**
3. **Select "Deploy from GitHub repo"**
4. **Choose**: `Asher-svg/cv-optimizer`
5. **Add Environment Variable**:
   - Click on your project → Variables
   - Add: `GEMINI_API_KEY` = your API key
6. **Railway auto-detects and deploys** (usually 2-3 minutes)
7. **Your app will be live at**: `https://cv-optimizer-production.up.railway.app`

---

## Important: Get Your Gemini API Key

If you don't have one yet:
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and use it in your deployment platform's environment variables

---

## After Deployment

1. ✅ Test your app at the provided URL
2. ✅ Try the `/health` endpoint: `https://your-app.com/health`
3. ✅ Test CV optimization with sample data
4. ✅ Check logs if anything doesn't work

---

## Troubleshooting

**If deployment fails:**
- Check that `GEMINI_API_KEY` is set correctly
- Verify Node.js version (should be 14+)
- Check deployment logs for errors

**If app doesn't load:**
- Wait a few minutes (first deployment can take time)
- Check environment variables are set
- Verify the build completed successfully

**Need help?** Check the detailed [DEPLOYMENT.md](./DEPLOYMENT.md) file.

