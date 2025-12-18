# AI CV Optimizer & Level Assessor

A full-stack web application that uses the Gemini API to analyze CVs against job descriptions, assess fit scores, and provide optimized CV rewrites.

## Features

- **ATS-Oriented Analysis**: Evaluate CVs against job descriptions with a senior recruiter + ATS compliance mandate
- **Fit Score & Leveling**: Receive a 1–100 suitability score and level estimate (Junior → Staff)
- **CAR/STAR Bullet Rewrites**: Every experience bullet is rewritten with quantified accomplishments
- **Tone & Domain Control**: Guide optimization with industry context and a selectable professional tone
- **Transparent Rationale**: Understand why the score was assigned and what was changed
- **File Upload Support**: Upload CV and job description files directly
- **Modern UI/UX**: Beautiful, responsive interface with animations and smooth interactions
- **Download & Copy**: Easily copy or download your optimized CV
- **Production Ready**: Configured for deployment on Vercel, Render, Railway, Heroku, and more

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure API Key**
   - Create a `.env` file in the root directory
   - Add your Gemini API key:
     ```
     GEMINI_API_KEY=your_actual_api_key_here
     ```
   - You can get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

3. **Start the Server**
   ```bash
   npm start
   ```

4. **Access the Application**
   - Open your browser and navigate to `http://localhost:3000`
   - The `index.html` file will be served automatically

## Usage

1. **Input Your CV**: Paste your CV/resume content in the textarea or upload a file (plain text recommended)
2. **Input Job Description**: Paste the target job posting or upload a file
3. **Set Industry Context**: Enter the **Industry / Domain Context** (e.g., Fintech, B2B SaaS, Healthcare IT)
4. **Choose Tone**: Select the **Desired Tone** for the professional summary
5. **Analyze**: Click **Analyze & Optimize CV** (or press Ctrl/Cmd + Enter)
6. **Review Results**:
   - **Fit Score** (1–100) with visual progress bar
   - **Level Assessment** (Junior, Mid-Level, Senior, Staff)
   - **Analysis Summary** describing rationale and strategy
   - **Optimized CV**: ATS-compliant rewrite ready for copy or download

## Technology Stack

- **Backend**: Node.js with Express
- **Frontend**: Vanilla JavaScript with Tailwind CSS
- **AI Model**: Google Gemini 2.5 Flash Preview
- **API**: Google Generative AI SDK with Structured Output

## Project Structure

```
cv updater/
├── package.json          # Project dependencies and scripts
├── server.js             # Express server and API endpoints
├── public/
│   └── index.html        # Frontend UI
├── .env                  # Environment variables (create this file)
├── .gitignore           # Git ignore rules
├── vercel.json          # Vercel deployment config
├── render.yaml          # Render deployment config
├── railway.json         # Railway deployment config
├── Procfile             # Heroku deployment config
├── README.md            # This file
└── DEPLOYMENT.md        # Detailed deployment guide
```

## API Endpoints

- `POST /api/optimize` - Analyzes CV against JD and returns optimized results
- `GET /health` - Health check endpoint

## Deployment

This application is ready to deploy to various platforms. See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

**Quick Deploy Options:**
- **Vercel**: Connect your GitHub repo and deploy in minutes
- **Render**: Free tier available, easy Git integration
- **Railway**: Simple deployment with automatic HTTPS
- **Heroku**: Classic platform with CLI support

All deployment configurations are included in the repository.

## Notes

- Ensure your `.env` file stays private (`.gitignore` already excludes it)
- The server runs on port 3000 by default (or `PORT` environment variable)
- The Gemini prompt architecture enforces a four-phase chain-of-thought workflow (semantic extraction → critique → transformation → compliance check)
- All optimized bullets are required to include measurable results; review any low-confidence metrics before sending your CV
- The frontend automatically detects the API URL, so it works in both localhost and production environments

## Recent Updates

- ✨ Enhanced UI with modern design, animations, and better UX
- 📁 Added file upload support for CV and job descriptions
- 🚀 Production-ready deployment configurations
- 📊 Visual progress bars and improved feedback
- 💾 Download and copy functionality for optimized CVs
- 🔧 Improved error handling and loading states

