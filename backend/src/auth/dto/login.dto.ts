import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Veuillez fournir une adresse email valide' })
    @IsNotEmpty()
    email!: string;

  @IsString()
    @IsNotEmpty()
    motDePasse!: string;
}