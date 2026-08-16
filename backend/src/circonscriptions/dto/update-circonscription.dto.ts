import { PartialType } from '@nestjs/mapped-types';
import { CreateCirconscriptionDto } from './create-circonscription.dto';

export class UpdateCirconscriptionDto extends PartialType(
  CreateCirconscriptionDto
) {}