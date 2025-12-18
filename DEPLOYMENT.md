# Deployment Guide

This guide covers deploying the CV Optimizer application to various platforms.

## Prerequisites

- A Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))
- A Git repository (GitHub, GitLab, or Bitbucket)
- Node.js 14+ installed locally (for testing)

## Environment Variables

Create a `.env` file in the root directory with:

```
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
NODE_ENV=production
```

**Important:** Never commit your `.env` file to version control. It's already in `.gitignore`.

## Deployment Options

### Option 1: Vercel (Recommended for Easy Deployment)

1. **Install Vercel CLI** (optional):
   ```bash
   npm i -g vercel
   ```

2. **Deploy via Vercel Dashboard**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your Git repository
   - Add environment variable: `GEMINI_API_KEY` = your API key
   - Click "Deploy"

3. **Deploy via CLI**:
   ```bash
   vercel
   vercel --prod
   ```

4. **Configure Environment Variables**:
   - In Vercel dashboard → Project Settings → Environment Variables
   - Add `GEMINI_API_KEY` with your API key value

**Note:** The `vercel.json` file is already configured for this project.

---

### Option 2: Render

1. **Sign up/Login** at [render.com](https://render.com)

2. **Create New Web Service**:
   - Click "New +" → "Web Service"
   - Connect your Git repository
   - Select the repository and branch

3. **Configure Settings**:
   - **Name:** cv-optimizer (or your preferred name)
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free or Paid

4. **Add Environment Variables**:
   - Scroll to "Environment Variables"
   - Add:
     - `GEMINI_API_KEY` = your API key
     - `NODE_ENV` = `production`
     - `PORT` = `10000` (Render sets this automatically, but you can specify)

5. **Deploy**:
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Your app will be live at `https://your-app-name.onrender.com`

**Note:** The `render.yaml` file is already configured for this project.

---

### Option 3: Railway

1. **Sign up/Login** at [railway.app](https://railway.app)

2. **Create New Project**:
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Configure Environment Variables**:
   - Go to "Variables" tab
   - Add `GEMINI_API_KEY` = your API key
   - Add `NODE_ENV` = `production` (optional)

4. **Deploy**:
   - Railway will automatically detect Node.js and deploy
   - Your app will be live at `https://your-app-name.up.railway.app`

**Note:** The `railway.json` file is already configured for this project.

---

### Option 4: Heroku

1. **Install Heroku CLI**:
   ```bash
   npm install -g heroku
   ```

2. **Login**:
   ```bash
   heroku login
   ```

3. **Create App**:
   ```bash
   heroku create your-app-name
   ```

4. **Set Environment Variables**:
   ```bash
   heroku config:set GEMINI_API_KEY=your_api_key_here
   heroku config:set NODE_ENV=production
   ```

5. **Deploy**:
   ```bash
   git push heroku main
   ```

**Note:** The `Procfile` is already configured for this project.

---

### Option 5: DigitalOcean App Platform

1. **Sign up** at [digitalocean.com](https://www.digitalocean.com)

2. **Create App**:
   - Go to App Platform
   - Click "Create App"
   - Connect your Git repository

3. **Configure**:
   - Select Node.js environment
   - Build command: `npm install`
   - Run command: `npm start`

4. **Add Environment Variables**:
   - Add `GEMINI_API_KEY` = your API key
   - Add `NODE_ENV` = `production`

5. **Deploy**:
   - Click "Create Resources"
   - Wait for deployment

---

## Post-Deployment Checklist

- [ ] Verify the app loads at your deployment URL
- [ ] Test the `/health` endpoint: `https://your-app.com/health`
- [ ] Test the CV optimization feature with sample data
- [ ] Check that environment variables are set correctly
- [ ] Monitor logs for any errors

## Troubleshooting

### Common Issues

1. **"GEMINI_API_KEY is not set"**
   - Ensure environment variable is set in your platform's dashboard
   - Restart the application after adding variables

2. **"Cannot GET /"**
   - Check that static files are being served correctly
   - Verify the `public` folder exists and contains `index.html`

3. **CORS Errors**
   - The server already includes CORS middleware
   - If issues persist, check your platform's CORS settings

4. **Port Issues**
   - Most platforms set `PORT` automatically
   - For Render, use port 10000
   - For others, use the platform's default or set `PORT` env var

## Local Testing Before Deployment

```bash
# Install dependencies
npm install

# Create .env file with your API key
echo "GEMINI_API_KEY=your_key_here" > .env

# Start server
npm start

# Test locally at http://localhost:3000
```

## Support

For issues specific to deployment platforms, refer to their documentation:
- [Vercel Docs](https://vercel.com/docs)
- [Render Docs](https://render.com/docs)
- [Railway Docs](https://docs.railway.app)
- [Heroku Docs](https://devcenter.heroku.com)

