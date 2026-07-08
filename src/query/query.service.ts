import { Injectable } from '@nestjs/common';
import { JinaEmbeddingsService } from '../embeddings/jina-embeddings.service';
import { PineconeService } from '../vector-store/pinecone-service';
import { GeminiService } from '../llm/gemini.service';

@Injectable()
export class QueryService {
  constructor(
    private readonly embeddings: JinaEmbeddingsService,
    private readonly vectorStore: PineconeService,
    private readonly gemini: GeminiService,
  ) {}

  async ask(question: string, docId?: string) {
    const [queryVector] = await this.embeddings.embed([question]);
    const matches = await this.vectorStore.query(queryVector, 5, docId);
    const context = matches.map((m) => m.metadata?.text).join('\n\n');
    const answer = await this.gemini.generate(question, context);
    return {
      answer,
      sources: matches.map((m) => ({ id: m.id, score: m.score })),
    };
  }
}