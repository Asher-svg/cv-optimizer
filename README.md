# AI CV Optimizer & Level Assessor

A full-stack web application that uses the Gemini API to analyze CVs against job descriptions, assess fit scores, and provide optimized CV rewrites.

## Features

- **ATS-Oriented Analysis**: Evaluate CVs against job descriptions with a senior recruiter + ATS compliance mandate
- **Fit Score & Leveling**: Receive a 1–100 suitability score and level estimate (Junior → Staff)
- **CAR/STAR Bullet Rewrites**: Every experience bullet is rewritten with quantified accomplishments
- **Tone & Domain Control**: Guide optimization with industry context and a selectable professional tone
- **Transparent Rationale**: Understand why the score was assigned and what was changed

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

1. Paste your CV/resume content in the **Your CV / Resume** textarea (plain text recommended)
2. Paste the target job posting in the **Job Description** textarea
3. Enter the **Industry / Domain Context** (e.g., Fintech, B2B SaaS, Healthcare IT)
4. Select the **Desired Tone** for the professional summary
5. Click **Analyze & Optimize CV**
6. Review the structured results:
   - **Fit Score** (1–100) and **Level Assessment**
   - **Analysis Summary** describing rationale and strategy
   - **Optimized CV**: a single-column, ATS-compliant rewrite ready for export

## Technology Stack

- **Backend**: Node.js with Express
- **Frontend**: Vanilla JavaScript with Tailwind CSS
- **AI Model**: Google Gemini 2.5 Flash Preview
- **API**: Google Generative AI SDK with Structured Output

## Project Structure

```
cv updater/
├── package.json          # Project dependencies
├── .env                  # Environment variables (create this file)
├── server.js             # Express server and API endpoints
├── index.html            # Frontend UI
└── README.md             # This file
```

## API Endpoints

- `POST /api/optimize` - Analyzes CV against JD and returns optimized results
- `GET /health` - Health check endpoint

## Notes

- Ensure your `.env` file stays private (`.gitignore` already excludes it)
- The server runs on port 3000 by default
- The Gemini prompt architecture enforces a four-phase chain-of-thought workflow (semantic extraction → critique → transformation → compliance check)
- All optimized bullets are required to include measurable results; review any low-confidence metrics before sending your CV

