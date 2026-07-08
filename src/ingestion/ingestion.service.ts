import { Injectable, Logger } from '@nestjs/common';
import { PdfExtractorService } from './pdf-extractor.service';
import { ChunkerService } from './chunker.service';
import { JinaEmbeddingsService } from '../embeddings/jina-embeddings.service';
import { PineconeService } from '../vector-store/pinecone-service';

@Injectable()
export class IngestionService {
  private readonly logger = new Logger(IngestionService.name);

  constructor(
    private readonly pdfExtractor: PdfExtractorService,
    private readonly chunker: ChunkerService,
    private readonly embeddings: JinaEmbeddingsService,
    private readonly vectorStore: PineconeService,
  ) {}

async ingest(file: Express.Multer.File, docId: string): Promise<number> {
  const text = await this.pdfExtractor.extract(file.buffer);
  this.logger.log(`Extracted text length: ${text.length}`);

  const chunks = this.chunker.chunk(text);
  this.logger.log(`Chunk count: ${chunks.length}`);

  const vectors = await this.embeddings.embed(chunks);
  this.logger.log(`Vector count: ${vectors.length}`);

  await this.vectorStore.upsert(docId, chunks, vectors);
  this.logger.log(`Indexed ${chunks.length} chunks for doc ${docId}`);
  return chunks.length;
}
}