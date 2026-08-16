import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePartiPolitiqueDto } from './dto/create-parti-politique.dto';

@Injectable()
export class PartiPolitiqueService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePartiPolitiqueDto) {
    return this.prisma.partiPolitique.create({
      data: dto,
    });
  }

  async findAll() {
    return this.prisma.partiPolitique.findMany();
  }
}