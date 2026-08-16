import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CmjnColorDto {
  @IsString()
  @IsOptional()
  libelle!: string;

  @IsString()
  @IsOptional()
  C!: string;

  @IsString()
  @IsOptional()
  M!: string;

  @IsString()
  @IsOptional()
  J!: string;

  @IsString()
  @IsOptional()
  N!: string;

  @IsOptional()
  @IsString()
  previewHex?: string | null;
}