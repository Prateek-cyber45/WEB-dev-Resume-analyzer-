// Anthropic API integration for Resume Analysis
const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';

export async function analyzeResume(resumeText, jobDescription, apiKey) {
  const hasJob = jobDescription && jobDescription.trim().length > 0;

  const prompt = hasJob
    ? `You are a professional resume reviewer and HR expert. Analyze the following resume against the job description provided.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Analyze the resume thoroughly and respond ONLY with a valid JSON object (no markdown, no extra text) with this exact structure:
{
  "overallScore": <number 0-100>,
  "matchScore": <number 0-100, how well resume matches job>,
  "sections": {
    "contact": <number 0-100>,
    "summary": <number 0-100>,
    "experience": <number 0-100>,
    "education": <number 0-100>,
    "skills": <number 0-100>,
    "formatting": <number 0-100>
  },
  "strengths": [<string>, <string>, <string>],
  "weaknesses": [<string>, <string>, <string>],
  "missingKeywords": [<string>, <string>, <string>, <string>],
  "matchedKeywords": [<string>, <string>, <string>],
  "suggestions": [
    {"priority": "high", "text": "<string>"},
    {"priority": "high", "text": "<string>"},
    {"priority": "medium", "text": "<string>"},
    {"priority": "medium", "text": "<string>"},
    {"priority": "low", "text": "<string>"}
  ],
  "atsScore": <number 0-100>,
  "readabilityScore": <number 0-100>,
  "experienceLevel": "<entry|junior|mid|senior|lead>",
  "topSkills": [<string>, <string>, <string>, <string>, <string>],
  "verdict": "<one sentence overall verdict>",
  "candidateName": "<extracted name or Unknown>"
}`
    : `You are a professional resume reviewer and HR expert. Analyze the following resume.

RESUME:
${resumeText}

Analyze the resume thoroughly and respond ONLY with a valid JSON object (no markdown, no extra text) with this exact structure:
{
  "overallScore": <number 0-100>,
  "matchScore": null,
  "sections": {
    "contact": <number 0-100>,
    "summary": <number 0-100>,
    "experience": <number 0-100>,
    "education": <number 0-100>,
    "skills": <number 0-100>,
    "formatting": <number 0-100>
  },
  "strengths": [<string>, <string>, <string>],
  "weaknesses": [<string>, <string>, <string>],
  "missingKeywords": [],
  "matchedKeywords": [],
  "suggestions": [
    {"priority": "high", "text": "<string>"},
    {"priority": "high", "text": "<string>"},
    {"priority": "medium", "text": "<string>"},
    {"priority": "medium", "text": "<string>"},
    {"priority": "low", "text": "<string>"}
  ],
  "atsScore": <number 0-100>,
  "readabilityScore": <number 0-100>,
  "experienceLevel": "<entry|junior|mid|senior|lead>",
  "topSkills": [<string>, <string>, <string>, <string>, <string>],
  "verdict": "<one sentence overall verdict>",
  "candidateName": "<extracted name or Unknown>"
}`;

  const response = await fetch(ANTHROPIC_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2000,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error?.message || `API Error: ${response.status}`);
  }

  const data = await response.json();
  const rawText = data.content?.[0]?.text || '';

  // Clean and parse JSON
  const cleaned = rawText.replace(/```json|```/g, '').trim();
  const parsed = JSON.parse(cleaned);
  return parsed;
}
