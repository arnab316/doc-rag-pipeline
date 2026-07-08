// query/dto/query.dto.ts
import { IsString, IsOptional, IsUUID } from 'class-validator';

export class QueryDto {
  @IsString()
  question: string;

  @IsOptional()
  @IsUUID()
  docId?: string;
}