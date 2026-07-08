import { Module } from '@nestjs/common';
import { EmbeddingsService } from './embeddings.service';
import { EmbeddingsController } from './embeddings.controller';
import { JinaEmbeddingsService } from './jina-embeddings.service';

@Module({
  providers: [EmbeddingsService,JinaEmbeddingsService],
  controllers: [EmbeddingsController],
    exports: [JinaEmbeddingsService], // ingestion + query both need this

})
export class EmbeddingsModule {}
