/*
  Warnings:

  - Made the column `DatDecretNatur` on table `Conseiller` required. This step will fail if there are existing NULL values in that column.
  - Made the column `NumDecretNatur` on table `Conseiller` required. This step will fail if there are existing NULL values in that column.
  - Made the column `lieuNaissPere` on table `Conseiller` required. This step will fail if there are existing NULL values in that column.
  - Made the column `lieuNaissMere` on table `Conseiller` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Conseiller" ALTER COLUMN "DatDecretNatur" SET NOT NULL,
ALTER COLUMN "NumDecretNatur" SET NOT NULL,
ALTER COLUMN "lieuNaissPere" SET NOT NULL,
ALTER COLUMN "lieuNaissMere" SET NOT NULL;
