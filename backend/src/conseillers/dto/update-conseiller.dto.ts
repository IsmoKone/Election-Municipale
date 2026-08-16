// src/conseillers/dto/update-conseiller.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateConseillerDto } from './create-conseiller.dto';
import { IsInt, IsOptional } from 'class-validator';

export class UpdateConseillerDto extends PartialType(CreateConseillerDto) {
  @IsInt()
  @IsOptional()
  idUtilModif?: number; // 👈 Champ ajouté pour identifier l'utilisateur effectuant la modification (Audit)
}