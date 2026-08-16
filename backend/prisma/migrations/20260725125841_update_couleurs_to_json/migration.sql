/*
  Warnings:

  - The `couleur1` column on the `Dossier` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `couleur2` column on the `Dossier` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `couleur3` column on the `Dossier` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Dossier" DROP COLUMN "couleur1",
ADD COLUMN     "couleur1" JSONB,
DROP COLUMN "couleur2",
ADD COLUMN     "couleur2" JSONB,
DROP COLUMN "couleur3",
ADD COLUMN     "couleur3" JSONB;
