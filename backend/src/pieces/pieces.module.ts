import { Module } from '@nestjs/common';
import { PiecesController } from './pieces.controller';
import { PiecesService } from './pieces.service';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [PiecesController],
  providers: [
    PiecesService,
    PrismaService,
  ],
})
export class PiecesModule {}