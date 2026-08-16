
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsBoolean,
  IsDateString,
  IsEnum,
  ValidateNested,
  IsArray,
} from 'class-validator';

import { Type } from 'class-transformer';
import { StatutValidation, TypePiece } from '@prisma/client';


// ============================================================
// DTO DES PIÈCES JUSTIFICATIVES
// ============================================================

export class PieceDto {

  @IsEnum(TypePiece)
  type_piece!: TypePiece;

  @IsOptional()
  @IsDateString()
  date_piece?: string | null;

  @IsOptional()
  @IsString()
  lieu_delivrance?: string | null;
}


// ============================================================
// DTO CRÉATION CONSEILLER
// ============================================================

export class CreateConseillerDto {

  // ----------------------------------------------------------
  // IDENTIFICATION
  // ----------------------------------------------------------

  @IsString()
  @IsNotEmpty()
  num_ordre!: string;

  @IsString()
  @IsNotEmpty()
  nom_conseiller!: string;

  @IsString()
  @IsNotEmpty()
  pre_conseiller!: string;

  @IsString()
  @IsNotEmpty()
  sexe!: string;


  // ----------------------------------------------------------
  // ÉTAT CIVIL
  // ----------------------------------------------------------

  @IsDateString()
  date_naissance!: string;

  @IsString()
  @IsNotEmpty()
  lieu_naissance!: string;

  @IsString()
  @IsNotEmpty()
  profession!: string;

  @IsString()
  @IsNotEmpty()
  domicile!: string;

  @IsString()
  @IsNotEmpty()
  resid!: string;


  // ----------------------------------------------------------
  // DOCUMENTS D'IDENTITÉ
  // ----------------------------------------------------------

  @IsString()
  @IsNotEmpty()
  num_cni!: string;

  @IsString()
  @IsNotEmpty()
  num_electeur!: string;

  @IsBoolean()
  resideCirconscription!: boolean;


  // ----------------------------------------------------------
  // NATIONALITÉ
  // ----------------------------------------------------------

  @IsOptional()
  @IsString()
  nationalite?: string;


  // ----------------------------------------------------------
  // CONTACTS
  // ----------------------------------------------------------

  @IsOptional()
  @IsString()
  telOrange?: string;

  @IsOptional()
  @IsString()
  telMtn?: string;

  @IsOptional()
  @IsString()
  telMoov?: string;

  @IsOptional()
  @IsString()
  adress_postale?: string;


  // ----------------------------------------------------------
  // NATURALISATION
  // ----------------------------------------------------------

  @IsOptional()
  @IsString()
  NumDecretNatur?: string;

  @IsOptional()
  @IsDateString()
  DatDecretNatur?: string;


  // ----------------------------------------------------------
  // FILIATION - PÈRE
  // ----------------------------------------------------------

  @IsString()
  @IsNotEmpty()
  nomPere!: string;

  @IsString()
  @IsNotEmpty()
  prePere!: string;

  @IsOptional()
  @IsDateString()
  datNaissPere?: string;

  @IsString()
  @IsNotEmpty()
  lieuNaissPere!: string;

  @IsString()
  @IsNotEmpty()
  nationPere!: string;


  // ----------------------------------------------------------
  // FILIATION - MÈRE
  // ----------------------------------------------------------

  @IsString()
  @IsNotEmpty()
  nomMere!: string;

  @IsString()
  @IsNotEmpty()
  preMere!: string;

  @IsOptional()
  @IsDateString()
  datNaissMere?: string;

  @IsString()
  @IsNotEmpty()
  lieuNaissMere!: string;

  @IsString()
  @IsNotEmpty()
  nationMere!: string;


  // ----------------------------------------------------------
  // RELATIONS
  // ----------------------------------------------------------

  @IsNumber()
  id_dossier!: number;

  @IsNumber()
  idUtil!: number;

  @IsOptional()
  @IsNumber()
  id_parti?: number;


  // ----------------------------------------------------------
  // STATUT
  // ----------------------------------------------------------

  @IsOptional()
  @IsEnum(StatutValidation)
  statut?: StatutValidation;


  // ----------------------------------------------------------
  // PIÈCES JUSTIFICATIVES
  // ----------------------------------------------------------

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PieceDto)
  pieces?: PieceDto[];
}

