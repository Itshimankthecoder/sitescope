import Groq from 'groq-sdk';
import { getAudit, updateAudit } from '../../lib/store';

export const config = {
  maxDuration: 60,
};

const SYSTEM_PROMPT = `You are SiteScope, an expert AI website auditor. Analyze the provided website HTML and URL. Return ONLY valid JSON, no markdown, no explanation.

JSON structure:
{
  "overall_score": number (0-100),
  "grade": "A"|"B"|"C"|"D"|"F",
  "verdict": string (5-10 words),
  "summary": string (2-3 sentences, specific to this site),
  "scores": { "ux": number, "performance": number, "accessibility": number, "seo": number, "security": number, "content": number },
  "sections": [
    {
      "id": string,
      "title": string,
      "icon": string (emoji),
      "score": number,
      "findings": [
        {
          "severity": "critical"|"warning"|"info"|"pass",
          "title": string,
          "description": string (specific, mention actual elements found),
          "fix": string or null
        }
      ]
    }
  ],
  "top_priorities": [
    { "title": string, "impact": string }
  ]
}

Rules:
- 6 sections: ux, performance, accessibility, seo, security, content
- Each section: 4-6 findings minimum
- Be brutally specific — mention actual HTML elements, class names, missing tags found in the HTML
- top_priorities: exactly 5 items
- Scores must show real variation — do not cluster around 80s
- If HTML is empty, analyze based on URL/domain type and give realistic findings`;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { id } = req.body;
  if (!id) return res.status(400).json({ error: 'Audit ID is required' });

  const audit = getAudit(id);
  if (!audit) return res.status(404).json({ error: 'Audit not found' });

  try {
    const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

    const userMessage = `Analyze this website:
URL: ${audit.url}

HTML snapshot (first 8000 chars):
${audit.html_snapshot || '(No HTML available — analyze based on URL/domain type)'}`;

    const message = await client.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      max_tokens: 4096,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userMessage },
      ],
    });

    const responseText = message.choices[0].message.content;
    let parsed;
    try {
      parsed = JSON.parse(responseText);
    } catch {
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Failed to parse LLM response as JSON');
      }
    }

    updateAudit(id, {
      status: 'done',
      overall_score: parsed.overall_score,
      grade: parsed.grade,
      verdict: parsed.verdict,
      summary: parsed.summary,
      scores: parsed.scores,
      sections: parsed.sections,
      top_priorities: parsed.top_priorities,
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Audit processing error:', err);

    updateAudit(id, {
      status: 'done',
      overall_score: 0,
      grade: 'F',
      verdict: 'Audit failed',
      summary: 'The audit could not be completed. Please try again.',
      scores: { ux: 0, performance: 0, accessibility: 0, seo: 0, security: 0, content: 0 },
      sections: [],
      top_priorities: [],
    });

    return res.status(500).json({ error: 'Audit processing failed' });
  }
}
