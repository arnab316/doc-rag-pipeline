// query/query.controller.ts
import { Body, Controller, Post } from '@nestjs/common';
import { QueryService } from './query.service';
import { QueryDto } from './dto/query.dto';

@Controller('query')
export class QueryController {
  constructor(private readonly queryService: QueryService) {}

  @Post()
  async query(@Body() dto: QueryDto) {
    return this.queryService.ask(dto.question, dto.docId);
  }
}