
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsDateString,
} from 'class-validator';

import { TypePiece } from '@prisma/client';


export class CreatePieceDto {


  // Type de pièce obligatoire
  @IsEnum(TypePiece)
  type_piece!: TypePiece;



  // Conseiller concerné
  @IsInt()
  id_conseiller!: number;



  // Informations administratives de la pièce
  // (remplies dans le formulaire de saisie conseiller)

  @IsOptional()
  @IsDateString()
  date_piece?: string;



  @IsOptional()
  @IsString()
  lieu_delivrance?: string;



  // Informations utilisées uniquement
  // lors de la numérisation

  @IsOptional()
  @IsInt()
  id_agent_numerisation?: number;



  // Membre commission qui vérifie la pièce

  @IsOptional()
  @IsInt()
  id_membr_commission?: number;

}

