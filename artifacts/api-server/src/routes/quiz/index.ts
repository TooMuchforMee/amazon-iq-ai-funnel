import { Router } from "express";
import { openrouter } from "@workspace/integrations-openrouter-ai";
import { AnalyzeQuizBody } from "@workspace/api-zod";

const quizRouter = Router();

quizRouter.post("/quiz/analyze", async (req, res) => {
  const parsed = AnalyzeQuizBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const { answers } = parsed.data;

  const answersText = answers
    .map((a, i) => `Q${i + 1}: ${a.questionText}\nAnswer: ${a.answer}`)
    .join("\n\n");

  const prompt = `You are an AI recommendation engine for Amazon services.

Analyze the following quiz responses and determine:
1. User personality type (be creative and specific, e.g. "Entertainment-Driven Digital Explorer", "Cloud-Powered Business Architect", "Smart Home Pioneer")
2. Shopping behavior summary
3. Entertainment interests summary
4. Productivity level description
5. Technology adoption level description

Quiz Responses:
${answersText}

Based on these responses, recommend the top 3 Amazon services/products that best fit this user.

For each recommendation provide:
- serviceName: the exact Amazon service name (e.g. "Amazon Prime", "Amazon Kindle Unlimited", "AWS", "Amazon Audible", "Amazon Alexa", "Amazon Music Unlimited", "Amazon Fresh", "Amazon Business")
- matchPercentage: a number between 65-98 representing how well it matches
- whyItMatches: a 1-sentence explanation of why it matches (no emojis)
- personalizedExplanation: a 2-3 sentence personalized explanation referencing their specific answers (no emojis)
- icon: one of these exact strings based on the service: "prime", "kindle", "aws", "audible", "alexa", "music", "fresh", "business"

Also provide:
- amazonIQScore: a number between 70-100 representing their Amazon ecosystem sophistication
- personalityType: their Amazon user personality type (creative, specific label)
- summary: a 2-3 sentence overall summary of their digital profile (no emojis)

Return ONLY valid JSON in this exact format, no markdown, no code blocks:
{
  "personalityType": "string",
  "amazonIQScore": number,
  "summary": "string",
  "shoppingBehavior": "string",
  "entertainmentInterests": "string",
  "productivityLevel": "string",
  "technologyAdoption": "string",
  "recommendations": [
    {
      "serviceName": "string",
      "matchPercentage": number,
      "whyItMatches": "string",
      "personalizedExplanation": "string",
      "icon": "string"
    }
  ]
}`;

  try {
    const completion = await openrouter.chat.completions.create({
      model: "meta-llama/llama-3.3-70b-instruct",
      max_tokens: 8192,
      messages: [
        {
          role: "system",
          content:
            "You are an expert AI recommendation engine. Always respond with valid JSON only, no markdown formatting, no code blocks, just raw JSON.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      req.log.error("No content in AI response");
      res.status(500).json({ error: "No response from AI" });
      return;
    }

    let result;
    try {
      const cleaned = content.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      result = JSON.parse(cleaned);
    } catch {
      req.log.error({ content }, "Failed to parse AI JSON response");
      res.status(500).json({ error: "Failed to parse AI response" });
      return;
    }

    if (
      !result.personalityType ||
      !result.amazonIQScore ||
      !result.summary ||
      !Array.isArray(result.recommendations)
    ) {
      req.log.error({ result }, "Invalid AI response structure");
      res.status(500).json({ error: "Invalid AI response structure" });
      return;
    }

    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Error calling AI API");
    res.status(500).json({ error: "Failed to analyze quiz responses" });
  }
});

export default quizRouter;
