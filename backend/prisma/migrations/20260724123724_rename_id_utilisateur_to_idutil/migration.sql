/*
  Warnings:

  - You are about to drop the column `id_utilisateur` on the `ConseillerAudit` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "ConseillerAudit" DROP CONSTRAINT "ConseillerAudit_id_utilisateur_fkey";

-- AlterTable
ALTER TABLE "ConseillerAudit" DROP COLUMN "id_utilisateur",
ADD COLUMN     "idUtil" INTEGER;

-- AddForeignKey
ALTER TABLE "ConseillerAudit" ADD CONSTRAINT "ConseillerAudit_idUtil_fkey" FOREIGN KEY ("idUtil") REFERENCES "Utilisateur"("idUtil") ON DELETE SET NULL ON UPDATE CASCADE;
