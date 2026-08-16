import { Module } from '@nestjs/common';
import { DossiersService } from './dossiers.service';
import { DossiersController } from './dossiers.controller';
@Module({
  providers: [DossiersService],
  controllers: [DossiersController]

  
})
export class DossiersModule {}
