import { Module } from '@nestjs/common';
import { IngestionService } from './ingestion.service';
import { PdfExtractorService } from './pdf-extractor.service';
import { ChunkerService } from './chunker.service';
import { EmbeddingsModule } from '../embeddings/embeddings.module';
import { VectorStoreModule } from '../vector-store/vector-store.module';

@Module({
  imports: [EmbeddingsModule, VectorStoreModule],
  providers: [IngestionService, PdfExtractorService, ChunkerService],
  exports: [IngestionService], // documents module needs this
})
export class IngestionModule {}