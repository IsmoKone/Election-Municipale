/*
  Warnings:

  - You are about to drop the column `telOrang` on the `Conseiller` table. All the data in the column will be lost.
  - The `statut` column on the `Conseiller` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `statut` column on the `Dossier` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `type_piece` column on the `Piece` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `statut` column on the `Piece` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - A unique constraint covering the columns `[num_cni]` on the table `Conseiller` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `num_cni` to the `Conseiller` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "TypePiece" AS ENUM ('EXTRAIT_NAISSANCE', 'CERTIFICAT_NATIONALITE', 'CASIER_JUDICIAIRE', 'ATTESTATION_FISCALE', 'ATTESTATION_RESIDENCE', 'DECLARATION_CANDIDATURE', 'LETTRE_INVESTITURE');

-- CreateEnum
CREATE TYPE "StatutValidation" AS ENUM ('EN_ATTENTE', 'VALIDE', 'REJETE');

-- DropForeignKey
ALTER TABLE "Piece" DROP CONSTRAINT "Piece_id_conseiller_fkey";

-- AlterTable
ALTER TABLE "Conseiller" DROP COLUMN "telOrang",
ADD COLUMN     "num_cni" TEXT NOT NULL,
ADD COLUMN     "resideCirconscription" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "telOrange" TEXT,
ALTER COLUMN "DatDecretNatur" DROP NOT NULL,
ALTER COLUMN "NumDecretNatur" DROP NOT NULL,
DROP COLUMN "statut",
ADD COLUMN     "statut" "StatutValidation" NOT NULL DEFAULT 'EN_ATTENTE',
ALTER COLUMN "nationalite" SET DEFAULT 'Ivoirienne';

-- AlterTable
ALTER TABLE "Dossier" DROP COLUMN "statut",
ADD COLUMN     "statut" "StatutValidation" NOT NULL DEFAULT 'EN_ATTENTE';

-- AlterTable
ALTER TABLE "Piece" ADD COLUMN     "date_piece" TIMESTAMP(3),
ADD COLUMN     "lieu_delivrance" TEXT,
DROP COLUMN "type_piece",
ADD COLUMN     "type_piece" "TypePiece",
DROP COLUMN "statut",
ADD COLUMN     "statut" "StatutValidation" NOT NULL DEFAULT 'EN_ATTENTE';

-- CreateIndex
CREATE UNIQUE INDEX "Conseiller_num_cni_key" ON "Conseiller"("num_cni");

-- AddForeignKey
ALTER TABLE "Piece" ADD CONSTRAINT "Piece_id_conseiller_fkey" FOREIGN KEY ("id_conseiller") REFERENCES "Conseiller"("id_conseiller") ON DELETE CASCADE ON UPDATE CASCADE;
