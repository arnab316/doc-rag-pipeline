// ingestion/chunker.service.ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class ChunkerService {
  chunk(text: string, chunkSize = 1000, overlap = 200): string[] {
    const chunks: string[] = [];
    let start = 0;
    while (start < text.length) {
      const end = start + chunkSize;
      chunks.push(text.slice(start, end));
      start = end - overlap;
    }
    return chunks;
  }
}