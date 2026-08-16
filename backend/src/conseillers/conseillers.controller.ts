import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ConseillerService } from './conseillers.service';
import { CreateConseillerDto } from './dto/create-conseiller.dto';
import { UpdateConseillerDto } from './dto/update-conseiller.dto';

@Controller('conseillers')
export class ConseillerController {
  constructor(private readonly conseillerService: ConseillerService) {}

  // 1. CRÉATION D'UN CONSEILLER
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createConseillerDto: CreateConseillerDto) {
    return this.conseillerService.create(createConseillerDto);
  }

  // 2. RÉCUPÉRATION DE TOUS LES CONSEILLERS
  @Get()
  async findAll() {
    return this.conseillerService.findAll();
  }

  // 3. RÉCUPÉRATION DE TOUS LES CONSEILLERS D'UN DOSSIER
// Exemple: GET /conseillers/dossier/18
@Get('dossier/:id_dossier')
async findByDossier(
  @Param('id_dossier', ParseIntPipe) id_dossier: number,
) {
  return this.conseillerService.findByDossier(id_dossier);
}

  // 3. RÉCUPÉRATION DES CONSEILLERS D'UN DOSSIER SPÉCIFIQUE
  // Exemple: GET /conseillers/dossier/12
 @Get('dossier/:id_dossier/ordre/:ordre')
async findByDossierAndOrdre(
  @Param('id_dossier', ParseIntPipe) id_dossier: number,
  @Param('ordre', ParseIntPipe) ordre: number,
) {
  return this.conseillerService.findByDossierAndOrdre(
    id_dossier,
    ordre,
  );
}


 // 4. OBTENIR L'HISTORIQUE D'AUDIT D'UN CONSEILLER
  // Exemple: GET /conseillers/12/historique
  @Get(':id/historique')
  async getHistorique(@Param('id', ParseIntPipe) id: number) {
    return this.conseillerService.getHistorique(id);
  }
  
  // 5. RÉCUPÉRATION D'UN CONSEILLER PAR SON ID
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.conseillerService.findOne(id);
  }

 
  // 6. MISE À JOUR D'UN CONSEILLER AVEC AUDIT
  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateConseillerDto: UpdateConseillerDto,
  ) {
    return this.conseillerService.update(id, updateConseillerDto);
  }

  // 7. SUPPRESSION D'UN CONSEILLER AVEC AUDIT
  // Exemple: DELETE /conseillers/12?idUtil=5
  @Delete(':id')
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @Query('idUtil', new ParseIntPipe({ optional: true })) idUtil?: number,
  ) {
    return this.conseillerService.remove(id, idUtil);
  }
}