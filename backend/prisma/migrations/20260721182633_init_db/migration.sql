/*
  Warnings:

  - You are about to drop the column `nom_perso_box` on the `Box` table. All the data in the column will be lost.
  - You are about to drop the column `pre_perso_box` on the `Box` table. All the data in the column will be lost.
  - You are about to drop the column `nom_circon` on the `Circonscription` table. All the data in the column will be lost.
  - You are about to drop the column `nom_region` on the `Region` table. All the data in the column will be lost.
  - Added the required column `id_parti` to the `Dossier` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Box" DROP COLUMN "nom_perso_box",
DROP COLUMN "pre_perso_box";

-- AlterTable
ALTER TABLE "Circonscription" DROP COLUMN "nom_circon";

-- AlterTable
ALTER TABLE "Dossier" ADD COLUMN     "id_parti" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Region" DROP COLUMN "nom_region";

-- AddForeignKey
ALTER TABLE "Dossier" ADD CONSTRAINT "Dossier_id_parti_fkey" FOREIGN KEY ("id_parti") REFERENCES "PartiPolitique"("id_parti") ON DELETE RESTRICT ON UPDATE CASCADE;
