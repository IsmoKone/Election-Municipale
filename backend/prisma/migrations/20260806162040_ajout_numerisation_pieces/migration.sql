/*
  Warnings:

  - Made the column `type_piece` on table `Piece` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterEnum
ALTER TYPE "ActionAudit" ADD VALUE 'CREATE';

-- AlterEnum
ALTER TYPE "TypePiece" ADD VALUE 'RECU_CAUTIONNEMENT';

-- AlterTable
ALTER TABLE "Conseiller" ADD COLUMN     "cni_valide" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "date_delivrance_cni" TIMESTAMP(3),
ADD COLUMN     "date_expiration_cni" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "Piece" ADD COLUMN     "date_numerisation" TIMESTAMP(3),
ADD COLUMN     "est_numerise" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "id_agent_numerisation" INTEGER,
ADD COLUMN     "nom_fichier" TEXT,
ADD COLUMN     "taille_fichier" INTEGER,
ADD COLUMN     "type_fichier" TEXT,
ALTER COLUMN "type_piece" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "Piece" ADD CONSTRAINT "Piece_id_agent_numerisation_fkey" FOREIGN KEY ("id_agent_numerisation") REFERENCES "Utilisateur"("idUtil") ON DELETE SET NULL ON UPDATE CASCADE;
