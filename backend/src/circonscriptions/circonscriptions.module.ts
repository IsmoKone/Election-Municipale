import { Module } from '@nestjs/common';
import { CirconscriptionsService } from './circonscriptions.service';
import { CirconscriptionsController } from './circonscriptions.controller';
import { PrismaModule } from '../prisma/prisma.module'; // 👈 Ajustez le chemin vers votre PrismaModule

@Module({
  imports: [PrismaModule], // 👈 Import de PrismaModule
  controllers: [CirconscriptionsController],
  providers: [CirconscriptionsService],
  exports: [CirconscriptionsService], // 👈 Export si vous en avez besoin dans DossiersModule par exemple
})
export class CirconscriptionsModule {}