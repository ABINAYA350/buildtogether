import Anthropic from "@anthropic-ai/sdk";

const CLAUDE_MODEL = process.env.CLAUDE_MODEL || "claude-3-5-sonnet-20240620";

function getClient() {
  const apiKey = process.env.CLAUDE_API_KEY;
  if (!apiKey) {
    throw new Error("CLAUDE_API_KEY is not set in environment variables");
  }
  return new Anthropic({ apiKey });
}

function buildPrompt(project) {
  const {
    projectTitle,
    location,
    sector,
    problemDescription,
    targetBeneficiaries,
    budget,
    timeline,
    requiredExpertise,
    expectedImpact,
    constraints,
  } = project;

  return `
You are an expert in designing multi-stakeholder coalitions for development sector projects (climate change, rural development, public health, disaster management, etc.).

Design a clear, concise coalition for the following project and return ONLY valid JSON. Do not include markdown.

Project details:
- Title: ${projectTitle}
- Location: ${location}
- Sector: ${sector}
- Problem Description: ${problemDescription}
- Target Beneficiaries: ${targetBeneficiaries}
- Budget: ${budget}
- Timeline: ${timeline}
- Required Expertise: ${requiredExpertise}
- Expected Impact: ${expectedImpact}
- Constraints: ${constraints}

Return JSON in this exact structure:
{
  "projectNeedsAnalysis": "2-4 paragraphs summarising the core needs and context.",
  "partnerCategories": [
    {
      "category": "Funder",
      "examples": ["Example funder A", "Example funder B"],
      "role": "Short description of what this category contributes."
    },
    {
      "category": "Lead NGO",
      "examples": ["Example NGO A"],
      "role": "Role description"
    }
  ],
  "coalitionStructure": {
    "overview": "Narrative description of how the coalition is organised.",
    "governanceModel": "Description of coordination and decision-making.",
    "coordinationMechanisms": ["Steering committee", "Technical working groups"]
  },
  "risksAndMitigation": [
    {
      "risk": "Short risk statement",
      "likelihood": "Low/Medium/High",
      "impact": "Low/Medium/High",
      "mitigation": "Concrete mitigation strategy"
    }
  ],
  "implementationWorkflow": {
    "phases": [
      {
        "name": "Phase name",
        "duration": "Indicative duration",
        "description": "What happens in this phase",
        "leadActors": ["Lead NGO", "Technical Partner"]
      }
    ],
    "keyMilestones": [
      "Milestone 1",
      "Milestone 2"
    ]
  }
}

Ensure the JSON is strictly valid and parseable by JSON.parse with no trailing commas.
`.trim();
}

export async function analyzeProject(projectData) {
  const client = getClient();
  const prompt = buildPrompt(projectData);

  const response = await client.messages.create({
    model: CLAUDE_MODEL,
    max_tokens: 1200,
    temperature: 0.4,
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  const text = response.content?.[0]?.text || "";

  if (!text) {
    throw new Error("Empty response from Claude");
  }

  try {
    const parsed = JSON.parse(text);
    return parsed;
  } catch (err) {
    // Try to extract JSON substring if there is extra text
    const firstBrace = text.indexOf("{");
    const lastBrace = text.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      const candidate = text.slice(firstBrace, lastBrace + 1);
      try {
        return JSON.parse(candidate);
      } catch (innerErr) {
        console.error("Failed to parse Claude JSON candidate:", innerErr);
      }
    }
    console.error("Raw Claude response text:", text);
    throw new Error("Failed to parse Claude response as JSON");
  }
}

