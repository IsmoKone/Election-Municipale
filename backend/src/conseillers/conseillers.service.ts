import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  ActionAudit,
  StatutValidation,
  TypePiece,
} from '@prisma/client';
import { CreateConseillerDto } from './dto/create-conseiller.dto';
import { UpdateConseillerDto } from './dto/update-conseiller.dto';

@Injectable()
export class ConseillerService {
  constructor(private prisma: PrismaService) {}

  // ==========================================
  // 1. CRÉATION
  // ==========================================

// ==========================================
// 1. CRÉATION DU CONSEILLER + PIÈCES
// ==========================================
async create(dto: CreateConseillerDto) {

  // ============================================================
  // 1. PRÉPARATION DES PIÈCES
  // ============================================================

  const piecesAFournir = (dto.pieces || []).map((piece) => {

    const typePieceMap: Record<string, TypePiece> = {

      EXTRAIT_NAISSANCE:
        TypePiece.EXTRAIT_NAISSANCE,

      CERTIFICAT_NATIONALITE:
        TypePiece.CERTIFICAT_NATIONALITE,

      CASIER_JUDICIAIRE:
        TypePiece.CASIER_JUDICIAIRE,

      ATTESTATION_FISCALE:
        TypePiece.ATTESTATION_FISCALE,

      ATTESTATION_RESIDENCE:
        TypePiece.ATTESTATION_RESIDENCE,

      DECLARATION_CANDIDATURE:
        TypePiece.DECLARATION_CANDIDATURE,

      LETTRE_INVESTITURE:
        TypePiece.LETTRE_INVESTITURE,

      RECU_CAUTIONNEMENT:
        TypePiece.RECU_CAUTIONNEMENT,
    };

    const typePiece =
      typePieceMap[piece.type_piece];

    if (!typePiece) {
      throw new BadRequestException(
        `Type de pièce invalide : "${piece.type_piece}"`
      );
    }

    return {
      type_piece: typePiece,

      date_piece:
        piece.date_piece
          ? new Date(piece.date_piece)
          : null,

      lieu_delivrance:
        piece.lieu_delivrance?.trim() || null,

      statut:
        StatutValidation.EN_ATTENTE,
    };
  });


  // ============================================================
  // 2. VÉRIFICATIONS DE SÉCURITÉ
  // ============================================================

  if (!dto.id_dossier) {
    throw new BadRequestException(
      "Le dossier est obligatoire."
    );
  }

  if (!dto.idUtil) {
    throw new BadRequestException(
      "L'agent de saisie est obligatoire."
    );
  }

  if (!dto.num_ordre) {
    throw new BadRequestException(
      "Le numéro d'ordre du conseiller est obligatoire."
    );
  }


  // ============================================================
  // 3. CRÉATION
  // ============================================================

  try {

    const conseiller =
      await this.prisma.conseiller.create({

        data: {

          // ------------------------------------------------------
          // IDENTITÉ
          // ------------------------------------------------------

          num_ordre:
            String(dto.num_ordre),

          nom_conseiller:
            dto.nom_conseiller.trim(),

          pre_conseiller:
            dto.pre_conseiller.trim(),

          sexe:
            dto.sexe.trim(),

          date_naissance:
            new Date(dto.date_naissance),

          lieu_naissance:
            dto.lieu_naissance.trim(),

          profession:
            dto.profession.trim(),

          domicile:
            dto.domicile.trim(),

          resid:
            dto.resid.trim(),


          // ------------------------------------------------------
          // IDENTIFICATION
          // ------------------------------------------------------

          num_cni:
            dto.num_cni.trim(),

          num_electeur:
            dto.num_electeur.trim(),

          resideCirconscription:
            dto.resideCirconscription,


          // ------------------------------------------------------
          // NATIONALITÉ
          // ------------------------------------------------------

          nationalite:
            dto.nationalite?.trim() || "Ivoirienne",


          // ------------------------------------------------------
          // CONTACTS
          // ------------------------------------------------------

          telOrange:
            dto.telOrange?.trim() || null,

          telMtn:
            dto.telMtn?.trim() || null,

          telMoov:
            dto.telMoov?.trim() || null,

          adress_postale:
            dto.adress_postale?.trim() || null,


          // ------------------------------------------------------
          // NATURALISATION
          // ------------------------------------------------------

          NumDecretNatur:
            dto.NumDecretNatur?.trim() || null,

          DatDecretNatur:
            dto.DatDecretNatur
              ? new Date(dto.DatDecretNatur)
              : null,


          // ------------------------------------------------------
          // PÈRE
          // ------------------------------------------------------

          nomPere:
            dto.nomPere.trim(),

          prePere:
            dto.prePere.trim(),

          datNaissPere:
            dto.datNaissPere
              ? new Date(dto.datNaissPere)
              : null,

          lieuNaissPere:
            dto.lieuNaissPere.trim(),

          nationPere:
            dto.nationPere.trim(),


          // ------------------------------------------------------
          // MÈRE
          // ------------------------------------------------------

          nomMere:
            dto.nomMere.trim(),

          preMere:
            dto.preMere.trim(),

          datNaissMere:
            dto.datNaissMere
              ? new Date(dto.datNaissMere)
              : null,

          lieuNaissMere:
            dto.lieuNaissMere.trim(),

          nationMere:
            dto.nationMere.trim(),


          // ------------------------------------------------------
          // RELATIONS
          // ------------------------------------------------------

          id_dossier:
            Number(dto.id_dossier),

          idUtil:
            Number(dto.idUtil),

          id_parti:
            dto.id_parti
              ? Number(dto.id_parti)
              : null,


          // ------------------------------------------------------
          // STATUT
          // ------------------------------------------------------

          statut:
            dto.statut ??
            StatutValidation.EN_ATTENTE,


          // ------------------------------------------------------
          // PIÈCES
          // ------------------------------------------------------

          ...(piecesAFournir.length > 0 && {

            pieces: {
              create: piecesAFournir,
            },

          }),
        },

        include: {

          pieces: true,

          dossier: true,

          partiPolitique: true,
        },
      });


    // ==========================================================
    // 4. RETOUR DU CONSEILLER ENREGISTRÉ
    // ==========================================================

    return {
      success: true,

      message:
        `Conseiller N°${conseiller.num_ordre} bien enregistré.`,

      conseiller,
    };


  } catch (error: any) {

    // ==========================================================
    // 5. GESTION DES DOUBLONS
    // ==========================================================

    if (error?.code === 'P2002') {

      const target =
        error.meta?.target
          ? ` (${error.meta.target.join(', ')})`
          : '';

      throw new BadRequestException(
        `Un conseiller avec ces informations uniques existe déjà${target}.`
      );
    }


    // ==========================================================
    // 6. AUTRES ERREURS
    // ==========================================================

    console.error(
      "Erreur création conseiller :",
      error
    );

    throw error;
  }
}



  // ==========================================
  // 2. LECTURE (Avec tri sur N° d'ordre)
  // ==========================================
  async findAll() {
    return this.prisma.conseiller.findMany({
      include: { pieces: true, dossier: true, partiPolitique: true },
      orderBy: { id_conseiller: 'desc' },
    });
  }

  async findByDossier(id_dossier: number) {
  return this.prisma.conseiller.findMany({
    where: {
      id_dossier,
    },
    include: {
      pieces: true,

      dossier: {
        include: {
          region: true,
          circonscription: true,
          partiPolitique: true,
          commission: true,
          box: true,
          utilisateur: true,
        },
      },

      partiPolitique: true,
    },
    orderBy: {
      num_ordre: 'asc',
    },
  });
}

  async findByDossierAndOrdre(
  id_dossier: number,
  ordre: number,
) {
  return this.prisma.conseiller.findFirst({
    where: {
      id_dossier,
      num_ordre: ordre.toString(),
    },
    include: {
      pieces: true,
      dossier: true,
      partiPolitique: true,
    },
  });
}

  async findOne(id_conseiller: number) {
    const conseiller = await this.prisma.conseiller.findUnique({
      where: { id_conseiller },
      include: { pieces: true, dossier: true, partiPolitique: true },
    });

    if (!conseiller) {
      throw new NotFoundException(`Conseiller avec l'ID ${id_conseiller} introuvable.`);
    }
    return conseiller;
  }

  // ==========================================
  // 3. MODIFICATION AVEC AUDIT
  // ==========================================
  async update(id_conseiller: number, dto: UpdateConseillerDto) {
    const conseillerExistant = await this.findOne(id_conseiller);
    const { idUtilModif, pieces, ...dataToUpdate } = dto;

    return this.prisma.$transaction(async (tx) => {
      // 1. Création de l'audit
      await tx.conseillerAudit.create({
        data: {
          id_conseiller,
          action: ActionAudit.UPDATE,
          anciennes_donnees: conseillerExistant as any,
          idUtil: idUtilModif ?? dto.idUtil ?? null,
        },
      });

      // 2. Mise à jour propre des champs scalaires et des dates
      return tx.conseiller.update({
        where: { id_conseiller },
        data: {
          ...dataToUpdate,
          ...(dto.date_naissance && { date_naissance: new Date(dto.date_naissance) }),
          ...(dto.datNaissPere && { datNaissPere: new Date(dto.datNaissPere) }),
          ...(dto.datNaissMere && { datNaissMere: new Date(dto.datNaissMere) }),
          ...(dto.DatDecretNatur && { DatDecretNatur: new Date(dto.DatDecretNatur) }),
        },
        include: { pieces: true },
      });
    });
  }

  // ==========================================
  // 4. SUPPRESSION AVEC AUDIT
  // ==========================================
  async remove(id_conseiller: number, idUtil?: number) {
    const conseillerExistant = await this.findOne(id_conseiller);

    return this.prisma.$transaction(async (tx) => {
      await tx.conseillerAudit.create({
        data: {
          id_conseiller,
          action: ActionAudit.DELETE,
          anciennes_donnees: conseillerExistant as any,
          idUtil: idUtil ?? null,
        },
      });

      return tx.conseiller.delete({
        where: { id_conseiller },
      });
    });
  }

  // ==========================================
  // 5. HISTORIQUE D'AUDIT
  // ==========================================
  async getHistorique(id_conseiller: number) {
    return this.prisma.conseillerAudit.findMany({
      where: { id_conseiller },
      include: { utilisateur: true },
      orderBy: { cree_le: 'desc' },
    });
  }
}