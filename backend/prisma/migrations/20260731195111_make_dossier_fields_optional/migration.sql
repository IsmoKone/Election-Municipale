-- DropForeignKey
ALTER TABLE "BordereauTransmission" DROP CONSTRAINT "BordereauTransmission_idUtil_fkey";

-- DropForeignKey
ALTER TABLE "Conseiller" DROP CONSTRAINT "Conseiller_idUtil_fkey";

-- DropForeignKey
ALTER TABLE "Dossier" DROP CONSTRAINT "Dossier_idUtil_fkey";

-- DropForeignKey
ALTER TABLE "Dossier" DROP CONSTRAINT "Dossier_id_box_fkey";

-- DropForeignKey
ALTER TABLE "Dossier" DROP CONSTRAINT "Dossier_id_commission_fkey";

-- DropForeignKey
ALTER TABLE "HistoriAction" DROP CONSTRAINT "HistoriAction_idUtil_fkey";

-- AlterTable
ALTER TABLE "BordereauTransmission" ALTER COLUMN "idUtil" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Conseiller" ALTER COLUMN "idUtil" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Dossier" ALTER COLUMN "idUtil" DROP NOT NULL,
ALTER COLUMN "id_box" DROP NOT NULL,
ALTER COLUMN "id_commission" DROP NOT NULL;

-- AlterTable
ALTER TABLE "HistoriAction" ALTER COLUMN "idUtil" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Dossier" ADD CONSTRAINT "Dossier_idUtil_fkey" FOREIGN KEY ("idUtil") REFERENCES "Utilisateur"("idUtil") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Dossier" ADD CONSTRAINT "Dossier_id_box_fkey" FOREIGN KEY ("id_box") REFERENCES "Box"("id_box") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Dossier" ADD CONSTRAINT "Dossier_id_commission_fkey" FOREIGN KEY ("id_commission") REFERENCES "Commission"("id_commission") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BordereauTransmission" ADD CONSTRAINT "BordereauTransmission_idUtil_fkey" FOREIGN KEY ("idUtil") REFERENCES "Utilisateur"("idUtil") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Conseiller" ADD CONSTRAINT "Conseiller_idUtil_fkey" FOREIGN KEY ("idUtil") REFERENCES "Utilisateur"("idUtil") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoriAction" ADD CONSTRAINT "HistoriAction_idUtil_fkey" FOREIGN KEY ("idUtil") REFERENCES "Utilisateur"("idUtil") ON DELETE SET NULL ON UPDATE CASCADE;
