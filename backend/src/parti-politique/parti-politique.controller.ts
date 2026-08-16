import { Controller, Get, Post, Body } from '@nestjs/common';
import { PartiPolitiqueService } from './parti-politique.service';
import { CreatePartiPolitiqueDto } from './dto/create-parti-politique.dto';

@Controller('parti-politique')
export class PartiPolitiqueController {
  constructor(private readonly partiPolitiqueService: PartiPolitiqueService) {}

  @Post()
  create(@Body() dto: CreatePartiPolitiqueDto) {
    return this.partiPolitiqueService.create(dto);
  }

  @Get()
  findAll() {
    return this.partiPolitiqueService.findAll();
  }
}