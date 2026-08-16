import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateCirconscriptionDto {
  @IsString()
  @IsNotEmpty()
  lib_circon!: string;

  @IsInt()
  @IsNotEmpty()
  id_region!: number;

  @IsInt()
@IsNotEmpty()
quotaMax!: number;
}