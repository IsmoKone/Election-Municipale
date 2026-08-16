import { Injectable, NotFoundException } from '@nestjs/common';
// import { PrismaService } from '../prisma/prisma.service';
// import { CreateCirconscriptionDto } from './dto/create-circonscription.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCirconscriptionDto } from './dto/create-circonscription.dto';

@Injectable()
export class CirconscriptionsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateCirconscriptionDto) {
   return this.prisma.circonscription.create({
  data: {
    lib_circon: dto.lib_circon,
    quotaMax: dto.quotaMax,
    id_region: dto.id_region,
  },
});
  }

  async findAll() {
    return this.prisma.circonscription.findMany({
      include: {
        region: true,
      },
    });
  }

  async findOne(id: number) {
    const circonscription = await this.prisma.circonscription.findUnique({
      where: {
        id_circon: id,
      },
      include: {
        region: true,
      },
    });

    if (!circonscription) {
      throw new NotFoundException(
        `Circonscription avec l'id ${id} introuvable`,
      );
    }

    return circonscription;
  }

  async findByRegion(id_region: number) {
    return this.prisma.circonscription.findMany({
      where: {
        id_region,
      },
      include: {
        region: true,
      },
    });
  }

 async getNombreConseillers(id: number) {
  const circonscription = await this.prisma.circonscription.findUnique({
    where: {
      id_circon: id,
    },
  });

  if (!circonscription) {
    throw new NotFoundException(
      `Circonscription avec l'id ${id} introuvable`,
    );
  }

  return {
    quotaMax: circonscription.quotaMax,
  };
}
}