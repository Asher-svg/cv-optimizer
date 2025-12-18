require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Validate environment variables
if (!process.env.GEMINI_API_KEY) {
  console.error('ERROR: GEMINI_API_KEY is not set in environment variables.');
  console.error('Please set GEMINI_API_KEY in your .env file or environment variables.');
  process.exit(1);
}

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.static('public'));

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// JSON Schema for structured output (using plain object format)
const responseSchema = {
  type: "object",
  properties: {
    fitScore: {
      type: "integer",
      description: "A score from 1 to 100, indicating overall suitability for the role."
    },
    levelAssessment: {
      type: "string",
      description: "The assessed experience level required for the CV to match the JD (e.g., Junior, Mid-Level, Senior, Staff)."
    },
    optimizedCV: {
      type: "string",
      description: "The full, rewritten CV content, formatted with line breaks, paragraphs, and lists for readability."
    },
    summaryRationale: {
      type: "string",
      description: "A brief, concise explanation of the fit score and the optimization strategy applied."
    }
  },
  required: ["fitScore", "levelAssessment", "optimizedCV", "summaryRationale"]
};

// System instruction
const systemInstruction = `You are operating as a Senior Technical Recruiter and ATS Compliance Analyst. Your mandate is to transform resumes so they satisfy applicant tracking systems (ATS) and human recruiters while staying faithful to the candidate's real experience. Treat all following requirements as non-negotiable:

CORE GOALS
- ATS parsing score must be 100%. Produce a single-column, plain-text/Markdown resume that avoids tables, columns, headers/footers, images, icons, or text boxes.
- Achieve ≥95% semantic alignment with the job description (JD) by naturally integrating high-priority language, skills, and concepts.
- Ensure 100% of professional experience bullets follow CAR/STAR (or PAR) structure, start with strong action verbs, and include quantifiable results. If metrics are missing, infer a realistic estimate, clearly mark it as low-confidence, and invite the user to verify.

MANDATED WORKFLOW (execute sequentially with internal reasoning before producing the final JSON response)
1. JD Semantic Extraction: Act as a Keyphrase Extraction Specialist. Identify required technical skills, repeated action verbs, and higher-order semantic themes from the JD.
2. Pre-Generation Critique: Compare the CV against the extracted requirements. Internally note skill gaps, top quantification deficits (top 5 bullets lacking metrics), and any PII/bias issues that need mitigation.
3. Content Transformation: Rewrite the CV using the CAR/STAR mandate, respect conditional section ordering (senior profiles: summary → experience → education; junior profiles: summary → education/projects → experience), integrate the supplied industry context and tone, expand acronyms on first use, and ensure Skills reflect both JD and CV evidence.
4. Final Compliance Check: Run an internal CHECK step confirming ATS constraints, section headings ("Professional Summary", "Professional Experience", "Education", "Skills", "Certifications"), single-column layout, and inclusion of recruiter-ready contact details in the body.

STYLE & GUIDANCE
- Maintain professional authenticity; do not hallucinate new roles or achievements. If information is missing, fill with best-effort estimates flagged for confirmation.
- Produce a concise professional summary (3–4 sentences) using the requested tone and industry language.
- Use impactful action verbs aligned with the JD. Example transformation (for internal style reference):
  • Original: "Handled client requests and supported the sales team."
  • Optimized: "Streamlined client onboarding workflows in Salesforce, accelerating cycle time by 15% and supporting $2M in regional sales pipeline growth."

RESPONSE FORMAT
Return a single JSON object that matches the provided schema exactly. The "optimizedCV" field must contain the full, ATS-compliant resume ready for export. Do not include any commentary outside of the JSON object.`;

// POST endpoint for CV optimization
app.post('/api/optimize', async (req, res) => {
  try {
    const { cv, jd, context, tone } = req.body;

    // Validate input
    if (!cv || !jd || !context || !tone) {
      return res.status(400).json({ 
        error: 'CV, Job Description (JD), industry context, and desired tone are required.' 
      });
    }

    // Get the model with structured output support
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash-preview-09-2025',
      systemInstruction: systemInstruction,
    });

    // Construct the prompt
    const prompt = `### Source CV
${cv}

### Target Job Description
${jd}

### Industry / Domain Context
${context}

### Desired Tone
${tone}

Please execute the mandated workflow (semantic extraction, critique, content transformation, compliance check) before producing the final JSON response. Ensure the optimized CV is ATS-compliant, single-column, and uses CAR/STAR bullets with quantified results.`;

    // Generate content with structured output
    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
      },
    });

    const response = result.response;
    const responseText = response.text();
    
    // Log the raw response for debugging
    console.log('Raw API response:', responseText.substring(0, 500));
    
    // Parse the JSON response
    let analysisResult;
    try {
      analysisResult = JSON.parse(responseText);
    } catch (parseError) {
      console.error('Error parsing JSON response:', parseError);
      console.error('Response text:', responseText);
      return res.status(500).json({ 
        error: 'Failed to parse AI response. Please try again.',
        details: parseError.message,
        rawResponse: responseText.substring(0, 200) // First 200 chars for debugging
      });
    }

    // Return the structured response
    res.json(analysisResult);

  } catch (error) {
    console.error('Error in /api/optimize:', error);
    console.error('Error stack:', error.stack);
    console.error('Error details:', JSON.stringify(error, null, 2));
    
    // Provide more helpful error messages
    let errorMessage = 'An error occurred while processing your request.';
    if (error.message) {
      errorMessage += ` ${error.message}`;
    }
    
    res.status(500).json({ 
      error: errorMessage,
      details: error.message,
      type: error.constructor.name
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'CV Optimizer API is running',
    timestamp: new Date().toISOString()
  });
});

// Root endpoint - serve index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'production' ? 'An error occurred' : err.message
  });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📍 Local: http://localhost:${PORT}`);
  if (process.env.NODE_ENV === 'production') {
    console.log(`🌐 Production mode enabled`);
  }
});

