import { Injectable } from '@nestjs/common';

@Injectable()
export class JinaEmbeddingsService {
  private readonly apiKey = process.env.JINA_API_KEY || '';

  async embed(chunks: string[]): Promise<number[][]> {
    const res = await fetch('https://api.jina.ai/v1/embeddings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: 'jina-embeddings-v3',
        input: chunks,
      }),
    });

    if (!res.ok) {
      throw new Error(`Jina embedding request failed: ${res.status}`);
    }

    const data = await res.json();
    return data.data.map((item: any) => item.embedding);
  }
}