/*
  Warnings:

  - Added the required column `contactDeposant` to the `Dossier` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nomDuDeposant` to the `Dossier` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Dossier" ADD COLUMN     "contactDeposant" TEXT NOT NULL,
ADD COLUMN     "nomDuDeposant" TEXT NOT NULL;
