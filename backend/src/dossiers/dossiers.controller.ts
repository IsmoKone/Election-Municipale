import { Controller, Get, Post, Body, Param, ParseIntPipe, Put, Query } from '@nestjs/common';
import { DossiersService } from './dossiers.service';
import { CreateDossierDto } from './dto/create-dossier.dto';
import { UpdateDossierDto } from './dto/update-dossier.dto';

@Controller('dossiers')
export class DossiersController {
  constructor(private readonly dossiersService: DossiersService) {}

  @Post()
  create(@Body() createDossierDto: CreateDossierDto) {
    return this.dossiersService.create(createDossierDto);
  }

  @Get('numero/:num_dossier')
findByNumero(
  @Param('num_dossier') num_dossier:string
){

  return this.dossiersService.findByNumero(
    num_dossier
  );

}

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.dossiersService.findOne(id);
  }

  @Get(':id/nombre-conseillers')
getNombreConseillers(
  @Param('id') id: string
) {

  return this.dossiersService.getNombreConseillers(
    Number(id)
  );

}

  // 🔴 AJOUT ICI : Route pour modifier / mettre à jour un dossier
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateDossierDto: UpdateDossierDto,
  ) {
    return this.dossiersService.update(id, updateDossierDto);
  }

  @Get('search')
search(
  @Query('q') q:string
){

 return this.dossiersService.search(q);

}

 @Get()
  findAll(

    @Query('page') page:string,

    @Query('limit') limit:string,

    @Query('search') search:string

  ){



    return this.dossiersService.findAll(

      Number(page) || 1,

      Number(limit) || 10,

      search

    );

}

}
