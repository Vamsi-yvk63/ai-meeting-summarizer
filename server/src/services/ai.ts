import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function generateSummary(
  transcript: string,
  prompt: string
): Promise<string> {
  const chatCompletion = await groq.chat.completions.create({
    model: "llama3-70b-8192",
    messages: [
      {
        role: "system",
        content: "You are an assistant that summarizes meeting transcripts.",
      },
      {
        role: "user",
        content: `Instruction: ${prompt}\n\nTranscript:\n${transcript}`,
      },
    ],
    temperature: 0.2,
    max_tokens: null,
  });

  return chatCompletion.choices[0]?.message?.content?.trim() || "";
}
