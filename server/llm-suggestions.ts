import { invokeLLM } from "./_core/llm";
import { getUserWeakAreas } from "./db";
import type { WeakArea } from "../drizzle/schema";

export async function generatePersonalizedSuggestions(userId: number): Promise<string> {
  try {
    const weakAreas = await getUserWeakAreas(userId);

    if (weakAreas.length === 0) {
      return "You're doing great! Keep practicing to improve your skills further.";
    }

    const weakAreasList = weakAreas
      .slice(0, 5)
      .map((area) => `- Vocabulary ID: ${area.vocabularyId}, Incorrect attempts: ${area.incorrectCount}`)
      .join("\n");

    const response = await invokeLLM({
      messages: [
        {
          role: "system",
          content: `You are an English learning coach specializing in programming vocabulary. 
Your task is to analyze a student's weak areas and provide personalized, encouraging suggestions 
to help them improve. Be concise, practical, and motivating.`,
        },
        {
          role: "user",
          content: `Based on these weak areas in programming English vocabulary:
${weakAreasList}

Please provide:
1. A brief analysis of the patterns you see
2. 2-3 specific, actionable tips to improve
3. An encouraging message

Keep the response concise and practical.`,
        },
      ],
    });

    const content = response.choices?.[0]?.message?.content;
    return typeof content === "string" ? content : "Keep practicing and you'll improve!";
  } catch (error) {
    console.error("Error generating suggestions:", error);
    return "Keep practicing consistently to improve your programming English skills!";
  }
}

export async function analyzeWeakAreas(userId: number): Promise<{
  summary: string;
  recommendations: string[];
  focusAreas: string[];
}> {
  try {
    const weakAreas = await getUserWeakAreas(userId);

    if (weakAreas.length === 0) {
      return {
        summary: "Excellent progress! You're mastering the vocabulary well.",
        recommendations: [
          "Continue practicing regularly",
          "Challenge yourself with advanced vocabulary",
          "Try timed practice sessions",
        ],
        focusAreas: [],
      };
    }

    const weakAreasList = weakAreas
      .slice(0, 10)
      .map((area) => `Vocabulary ${area.vocabularyId}: ${area.incorrectCount} incorrect attempts`)
      .join(", ");

    const response = await invokeLLM({
      messages: [
        {
          role: "system",
          content: `You are an expert in analyzing language learning patterns. 
Analyze the provided weak areas and return a JSON response with:
- summary: A brief analysis
- recommendations: Array of 3-4 specific improvement tips
- focusAreas: Array of 2-3 main focus areas

Return only valid JSON.`,
        },
        {
          role: "user",
          content: `Analyze these weak areas in programming English vocabulary: ${weakAreasList}`,
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "analysis_result",
          strict: true,
          schema: {
            type: "object",
            properties: {
              summary: { type: "string" },
              recommendations: {
                type: "array",
                items: { type: "string" },
              },
              focusAreas: {
                type: "array",
                items: { type: "string" },
              },
            },
            required: ["summary", "recommendations", "focusAreas"],
            additionalProperties: false,
          },
        },
      },
    });

    try {
      const content = response.choices?.[0]?.message?.content;
      if (typeof content === "string") {
        const parsed = JSON.parse(content);
        return {
          summary: parsed.summary || "Keep practicing to improve.",
          recommendations: Array.isArray(parsed.recommendations) ? parsed.recommendations : [],
          focusAreas: Array.isArray(parsed.focusAreas) ? parsed.focusAreas : [],
        };
      }
    } catch (parseError) {
      console.error("Error parsing LLM response:", parseError);
    }

    return {
      summary: "Focus on consistent practice to improve your weak areas.",
      recommendations: [
        "Practice weak vocabulary daily",
        "Use spaced repetition technique",
        "Review mistakes regularly",
      ],
      focusAreas: ["Consistency", "Accuracy", "Speed"],
    };
  } catch (error) {
    console.error("Error analyzing weak areas:", error);
    return {
      summary: "Keep practicing to improve.",
      recommendations: ["Practice regularly", "Focus on accuracy", "Build speed gradually"],
      focusAreas: ["Fundamentals", "Consistency"],
    };
  }
}
