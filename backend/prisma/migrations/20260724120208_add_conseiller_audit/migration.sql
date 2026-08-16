-- CreateEnum
CREATE TYPE "ActionAudit" AS ENUM ('UPDATE', 'DELETE');

-- CreateTable
CREATE TABLE "ConseillerAudit" (
    "id_audit" SERIAL NOT NULL,
    "id_conseiller" INTEGER NOT NULL,
    "action" "ActionAudit" NOT NULL,
    "anciennes_donnees" JSONB NOT NULL,
    "id_utilisateur" INTEGER,
    "cree_le" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ConseillerAudit_pkey" PRIMARY KEY ("id_audit")
);

-- AddForeignKey
ALTER TABLE "ConseillerAudit" ADD CONSTRAINT "ConseillerAudit_id_conseiller_fkey" FOREIGN KEY ("id_conseiller") REFERENCES "Conseiller"("id_conseiller") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConseillerAudit" ADD CONSTRAINT "ConseillerAudit_id_utilisateur_fkey" FOREIGN KEY ("id_utilisateur") REFERENCES "Utilisateur"("idUtil") ON DELETE SET NULL ON UPDATE CASCADE;
