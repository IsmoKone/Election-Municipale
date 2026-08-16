import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  IsInt,
  IsBoolean,
  IsOptional,
} from 'class-validator';

export class CreateUtilisateurDto {
  @IsString()
  @IsNotEmpty()
  nom_util!: string; // <-- Le "!" règle l'erreur TypeScript

  @IsString()
  @IsNotEmpty()
  pre_util!: string;

  @IsString()
  @IsNotEmpty()
  tel_util!: string;

  @IsString()
  @IsOptional()
  role_desc?: string;

  @IsString()
  @IsNotEmpty()
  sexe!: string;

  @IsEmail({}, { message: 'L’adresse email n’est pas valide' })
  email!: string;

  @IsString()
  @MinLength(6, { message: 'Le mot de passe doit contenir au moins 6 caractères' })
  motDePasse!: string;

  @IsInt()
  IdRole!: number;

  @IsBoolean()
  @IsOptional()
  actif?: boolean;
}