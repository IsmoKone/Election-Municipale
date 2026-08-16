/*
  Warnings:

  - You are about to drop the column `nombreConseillers` on the `Circonscription` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Circonscription" DROP COLUMN "nombreConseillers";

-- AlterTable
ALTER TABLE "Dossier" ADD COLUMN     "nombreConseillersDeclare" INTEGER NOT NULL DEFAULT 0;
