-- DropForeignKey
ALTER TABLE "ConseillerAudit" DROP CONSTRAINT "ConseillerAudit_id_conseiller_fkey";

-- DropForeignKey
ALTER TABLE "HistoriAction" DROP CONSTRAINT "HistoriAction_idUtil_fkey";

-- AlterTable
ALTER TABLE "ConseillerAudit" ALTER COLUMN "id_conseiller" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Dossier" ALTER COLUMN "sigle" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "ConseillerAudit" ADD CONSTRAINT "ConseillerAudit_id_conseiller_fkey" FOREIGN KEY ("id_conseiller") REFERENCES "Conseiller"("id_conseiller") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoriAction" ADD CONSTRAINT "HistoriAction_idUtil_fkey" FOREIGN KEY ("idUtil") REFERENCES "Utilisateur"("idUtil") ON DELETE RESTRICT ON UPDATE CASCADE;
