import { Module } from '@nestjs/common';
import { ConseillerService } from './conseillers.service';
import { ConseillerController } from './conseillers.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [ConseillerController],
  providers: [ConseillerService],
  exports: [ConseillerService],
})
export class ConseillerModule {}