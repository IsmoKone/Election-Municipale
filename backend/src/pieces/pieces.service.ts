
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePieceDto } from './dto/create-piece.dto';

@Injectable()
export class PiecesService {

  constructor(
    private prisma: PrismaService,
  ) {}

  async create(
    createPieceDto: CreatePieceDto,
    fichier: Express.Multer.File,
  ) {

    const piece = await this.prisma.piece.create({
      data: {

        // Informations pièce
        type_piece: createPieceDto.type_piece,
        date_piece: createPieceDto.date_piece 
          ? new Date(createPieceDto.date_piece) 
          : null,

        lieu_delivrance: createPieceDto.lieu_delivrance,

        // Informations fichier
        url_photo: fichier
          ? `/uploads/pieces/${fichier.filename}`
          : null,

        nom_fichier: fichier?.originalname,
        type_fichier: fichier?.mimetype,
        taille_fichier: fichier?.size,

        // Numérisation
        est_numerise: true,
        date_numerisation: new Date(),

        // Relations
        id_conseiller: createPieceDto.id_conseiller,

        id_agent_numerisation:
          createPieceDto.id_agent_numerisation,

        id_membr_commission:
          createPieceDto.id_membr_commission,
      },

    });

    return piece;
  }


  async findAll() {

    return this.prisma.piece.findMany({
      include: {
        conseiller: true,
        agentNumerisation: true,
        verificateur: true,
      },
      orderBy: {
        created_at: 'desc',
      },
    });

  }


  async findOne(id: number) {

    return this.prisma.piece.findUnique({
      where: {
        id_piece: id,
      },
      include: {
        conseiller: true,
        agentNumerisation: true,
        verificateur: true,
      },
    });

  }
  // ==========================================
// Recherche des pièces d'un conseiller
// ==========================================
async findByConseiller(id_conseiller: number) {

  return this.prisma.piece.findMany({

    where: {
      id_conseiller,
    },

    include: {
      conseiller: true,
      agentNumerisation: true,
      verificateur: true,
    },

    orderBy: {
      created_at: 'desc',
    },

  });

}

}

