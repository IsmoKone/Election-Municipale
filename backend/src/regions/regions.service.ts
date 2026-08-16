import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRegionDto } from './dto/create-region.dto';

@Injectable()
export class RegionsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateRegionDto) {
    return this.prisma.region.create({
      data: dto,
    });
  }

  async findAll() {
    return this.prisma.region.findMany({
      include: {
        circonscriptions: true, // Inclut les circonscriptions rattachées
      },
    });
  }

  async findOne(id_region: number) {
    const region = await this.prisma.region.findUnique({
      where: { id_region },
      include: { circonscriptions: true },
    });

    if (!region) {
      throw new NotFoundException(`Région avec l'ID ${id_region} introuvable.`);
    }

    return region;
  }
}