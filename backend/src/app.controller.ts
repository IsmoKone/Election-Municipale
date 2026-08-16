// import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
// src/app.controller.ts
import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello(): string {
    return '🚀 API Élections Municipales en cours d’exécution !';
  }
}