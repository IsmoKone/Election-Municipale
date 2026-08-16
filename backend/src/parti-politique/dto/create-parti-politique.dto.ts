
import { IsNotEmpty, IsString } from 'class-validator';

export class CreatePartiPolitiqueDto {
  @IsString()
  @IsNotEmpty()
  libParti!: string;
}