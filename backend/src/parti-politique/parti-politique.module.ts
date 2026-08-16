import { Module } from '@nestjs/common';
import { PartiPolitiqueService } from './parti-politique.service';
import { PartiPolitiqueController } from './parti-politique.controller';

@Module({
  providers: [PartiPolitiqueService],
  controllers: [PartiPolitiqueController]
})
export class PartiPolitiqueModule {}
