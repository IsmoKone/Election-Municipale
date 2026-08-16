import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UtilisateursModule } from './utilisateur/utilisateur.module';
import { RegionsModule } from './regions/regions.module';
import { CirconscriptionsModule } from './circonscriptions/circonscriptions.module';
import { PartiPolitiqueModule } from './parti-politique/parti-politique.module';
import { DossiersModule } from './dossiers/dossiers.module';

// 1. Correction de l'importation (au singulier si c'est "ConseillerModule" qui est exporté)
import { ConseillerModule } from './conseillers/conseillers.module'; 
import { PiecesModule } from './pieces/pieces.module';

@Module({
  imports: [
    PrismaModule, 
    AuthModule, 
    UtilisateursModule, 
    RegionsModule, 
    CirconscriptionsModule, 
    PartiPolitiqueModule, 
    DossiersModule, 
    ConseillerModule, PiecesModule, // 2. Utilisation de ConseillerModule au singulier
  ],
  controllers: [
    AppController, // Seul AppController doit être ici, ConseillerController est déjà géré par ConseillerModule
  ], 
  providers: [AppService],
})
export class AppModule {}