// src/utilisateur/utilisateur.controller.ts
import { Controller, Post, Get, Body } from '@nestjs/common';
import { CreateUtilisateurDto } from './dto/create-utilisateur.dto';
import { UtilisateursService } from './utilisateur.service';

@Controller('utilisateurs')
export class UtilisateursController {
  constructor(private readonly utilisateursService: UtilisateursService) {} 

  @Post()
  create(@Body() dto: CreateUtilisateurDto) {
    return this.utilisateursService.create(dto);
  }

  @Get()
  findAll() {
    return this.utilisateursService.findAll();
  }
}