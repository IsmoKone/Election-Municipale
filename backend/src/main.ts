import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
app.useStaticAssets(join(__dirname, '..', 'uploads'), {
  prefix: '/uploads/',
});
  // Active la validation automatique des DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Supprime les champs non déclarés dans les DTOs
      forbidNonWhitelisted: true, // Rejette les requêtes avec des champs non autorisés
      transform: true, // Transforme automatiquement les types
    }),
  );

  // Configuration CORS explicite pour autoriser votre frontend Next.js (port 3000)
  app.enableCors({
    origin: ['http://localhost:3000'],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  // Utilise le port 4000 pour éviter d'entrer en conflit avec le port 3000 de Next.js
  const PORT = process.env.PORT || 4000;
  await app.listen(PORT);

  
  console.log(`🚀 Serveur NestJS démarré sur http://localhost:${PORT}`);
}
bootstrap();