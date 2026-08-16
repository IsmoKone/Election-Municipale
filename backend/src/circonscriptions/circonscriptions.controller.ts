import { Controller, Get, Post, Body, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { CirconscriptionsService } from './circonscriptions.service';
import { CreateCirconscriptionDto } from './dto/create-circonscription.dto';
import { AuthGuard } from '@nestjs/passport';

// @UseGuards(AuthGuard('jwt'))
@Controller('circonscriptions')
export class CirconscriptionsController {
  constructor(private readonly circonscriptionsService: CirconscriptionsService) {}

  @Post()
  create(@Body() dto: CreateCirconscriptionDto) {
    return this.circonscriptionsService.create(dto);
  }

  @Get()
  findAll() {
    return this.circonscriptionsService.findAll();
  }

  @Get('region/:id_region')
  findByRegion(@Param('id_region', ParseIntPipe) id_region: number) {
    return this.circonscriptionsService.findByRegion(id_region);
  }
}