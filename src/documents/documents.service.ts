import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { randomUUID } from 'crypto';
import type { Multer } from 'multer';
import { IngestionService } from '../ingestion/ingestion.service';

@Injectable()
export class DocumentsService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly ingestionService: IngestionService,
  ) {}

  async uploadAndIngest(file: Express.Multer.File) {
    const docId = randomUUID();

    await this.dataSource.query(
      `INSERT INTO t_documents (s_doc_id, s_filename, s_status, dt_created)
       VALUES ($1, $2, $3, NOW())`,
      [docId, file.originalname, 'processing'],
    );

    this.ingestionService.ingest(file, docId).then(async (chunkCount) => {
      await this.dataSource.query(
        `UPDATE t_documents SET s_status = $1, n_chunk_count = $2 WHERE s_doc_id = $3`,
        ['indexed', chunkCount, docId],
      );
      
    });

  

    return { docId, status: 'processing' };
  }

  async getStatus(docId: string) {
    const [row] = await this.dataSource.query(
      `SELECT s_status, n_chunk_count FROM t_documents WHERE s_doc_id = $1`,
      [docId],
    );
    return row;
  }
}