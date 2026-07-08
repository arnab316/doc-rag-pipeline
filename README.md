1. POST /documents/upload
       ↓
2. DocumentsController → DocumentsService
       ↓ (save file record in Postgres, get docId)
3. IngestionService
       ├─ PdfExtractorService.extract(file)
       ├─ ChunkerService.chunk(text)
       ├─ JinaEmbeddingsService.embed(chunks)
       └─ PineconeService.upsert(docId, chunks, embeddings)
       ↓
4. Postgres row updated: status = 'indexed'

---

5. POST /query
       ↓
6. QueryController → QueryService
       ├─ JinaEmbeddingsService.embed([question])
       ├─ PineconeService.query(vector, topK, filter: docId)
       ├─ build context from matches
       └─ GeminiService.generate(question, context)
       ↓
7. return { answer, sources }



PDF Upload → Text Extraction → Chunking → Embedding (Jina) → Store (Pinecone)
                                                                      ↓
Query → Embed Query (Jina) → Similarity Search (Pinecone) → Context → Gemini → Answer