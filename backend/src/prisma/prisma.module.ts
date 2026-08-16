import { Module, Global } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // Rend ce module accessible partout sans devoir le ré-importer à chaque fois
@Module({
  providers: [PrismaService],
  exports: [PrismaService], // Indispensable pour que les autres services y aient accès
})
export class PrismaModule {}