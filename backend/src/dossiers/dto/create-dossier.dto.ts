import { 
  IsString, 
  IsNotEmpty, 
  IsOptional, 
  IsNumber, 
  ValidateNested, 
  IsEnum, 
  IsDateString 
} from 'class-validator';
import { Type } from 'class-transformer';
import { StatutValidation } from '@prisma/client';

export class CmjnColorDto {
  @IsString()
  @IsOptional()
  libelle?: string;

  @IsString()
  @IsOptional()
  C?: string;

  @IsString()
  @IsOptional()
  M?: string;

  @IsString()
  @IsOptional()
  J?: string;

  @IsString()
  @IsOptional()
  N?: string;

  @IsString()
  @IsOptional()
  previewHex?: string;
}

export class CreateDossierDto {
  @IsString()
  @IsNotEmpty()
  num_dossier!: string;

  @IsString()
  @IsNotEmpty()
  intituleDoss!: string;

  @IsString()
  @IsOptional()
  sigle?: string;

  @IsString()
  @IsNotEmpty()
  nomDuDeposant!: string;
 @Type(() => Number)
@IsNumber()
@IsNotEmpty()
nombreConseillersDeclare!: number;

  @IsString()
  @IsNotEmpty()
  contactDeposant!: string;

  @IsDateString()
  @IsNotEmpty()
  dateDepot!: string;

  @IsString()
  @IsNotEmpty()
  heureDepot!: string;

  @IsEnum(StatutValidation)
  @IsOptional()
  statut?: StatutValidation;

  @IsString()
  @IsOptional()
  urlSymbol?: string;

  // --- Champs Optionnels (Ajout de @IsOptional et @Type) ---
  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  idUtil?: number;

  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  id_box?: number;

  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  id_commission?: number;

  // --- Champs Obligatoires ---
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  id_region!: number;

  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  id_circon!: number;

  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  id_parti!: number;

  // --- Couleurs (Optionnelles) ---
  @IsOptional()
  @ValidateNested()
  @Type(() => CmjnColorDto)
  couleur1?: CmjnColorDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => CmjnColorDto)
  couleur2?: CmjnColorDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => CmjnColorDto)
  couleur3?: CmjnColorDto;
}