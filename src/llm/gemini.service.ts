import { Injectable } from '@nestjs/common';

@Injectable()
export class GeminiService {
  private readonly apiKey = process.env.GEMINI_API_KEY || '';

  async generate(question: string, context: string): Promise<string> {
     const systemPrompt = `You are a helpful document assistant. 
Use the provided context to answer the user's question in a clear, detailed, and human-readable way.
If the context contains relevant details, include them in your answer.
If the context doesn't contain enough information to answer fully, say so.
Do not make up information that isn't in the context.`;
    const maxRetries = 3;

    for (let attempt = 0; attempt < maxRetries; attempt++) {
      const res = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${this.apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  { text: `${systemPrompt}\n\n--- CONTEXT ---\n${context}\n--- END CONTEXT ---\n\nQuestion: ${question}\n\nProvide a detailed, well-structured answer:`,
 },
                ],
              },
            ],
          }),
        },
      );

      if (res.status === 429 && attempt < maxRetries - 1) {
        const waitMs = (attempt + 1) * 2000; // 2s, 4s, 6s
        await new Promise((r) => setTimeout(r, waitMs));
        continue;
      }

     if (!res.ok) {
  const errorBody = await res.text();
  console.log('Gemini error status:', res.status);
  console.log('Gemini error body:', errorBody);
  throw new Error(`Gemini request failed: ${res.status} - ${errorBody}`);
}
      const data = await res.json();
      return data.candidates[0].content.parts[0].text;
    }

    throw new Error('Gemini rate limit exceeded after retries');
  }
}