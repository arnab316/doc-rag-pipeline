import { Injectable } from '@nestjs/common';
import { Pinecone } from '@pinecone-database/pinecone';

@Injectable()
export class PineconeService {
  private readonly pinecone: Pinecone;
  private readonly index;

  constructor() {
    this.pinecone = new Pinecone({
      apiKey: process.env.PINE_CONE_API_KEY || '',
    });
    this.index = this.pinecone.index({ name: 'doc-rag-pipeline' });
  }

  async upsert(docId: string, chunks: string[], vectors: number[][]) {
    const records = chunks.map((chunk, i) => ({
      id: `${docId}-${i}`,
      values: vectors[i],
      metadata: { text: chunk, docId },
    }));
    await this.index.upsert({ records });
  }

  async query(vector: number[], topK: number, docId?: string) {
    const res = await this.index.query({
      vector,
      topK,
      filter: docId ? { docId } : undefined,
      includeMetadata: true,
    });
    return res.matches;
  }
}