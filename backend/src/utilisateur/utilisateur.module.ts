import { Module } from '@nestjs/common';
import { UtilisateursController } from './utilisateur.controller';
import { UtilisateursService } from './utilisateur.service';
// import { UtilisateursController } from './utilisateurs.controller';

@Module({
  controllers: [UtilisateursController],
  // Note: UtilisateursService import removed because the file was not found.
  // Add the service back to providers/exports once the service file exists at './utilisateurs.service'.
 providers: [UtilisateursService], // <--- C'est CETTE LIGNE qui manque !
  exports: [],
})
export class UtilisateursModule {}