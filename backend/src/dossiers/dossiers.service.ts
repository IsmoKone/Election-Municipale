import {
  Injectable,
  NotFoundException,
  BadRequestException,
  InternalServerErrorException
} from '@nestjs/common';

import { PrismaService } from 'src/prisma/prisma.service';
import { CreateDossierDto } from './dto/create-dossier.dto';
import { UpdateDossierDto } from './dto/update-dossier.dto';
import { StatutValidation, Prisma } from '@prisma/client';


@Injectable()
export class DossiersService {

  constructor(private readonly prisma: PrismaService) { }


  // ==========================
  // CREATION DOSSIER
  // ==========================
  // ==========================
  // CREATION DOSSIER
  // ==========================
  async create(dto: CreateDossierDto) {

    console.log('Données reçues (create) :', dto);

    try {
      const idCircon = Number(dto.id_circon);
      const idParti = Number(dto.id_parti);

      // 1. VÉRIFICATION DE LA CIRCONCRIPTION ET DU NOMBRE DE CONSEILLERS
      const circonscription = await this.prisma.circonscription.findUnique({
        where: { id_circon: idCircon },
      });

      if (!circonscription) {
        throw new NotFoundException("Circonscription introuvable.");
      }

      // Vérification du quota de conseillers
if (
  dto.nombreConseillersDeclare !== undefined &&
  Number(dto.nombreConseillersDeclare) !== Number(circonscription.quotaMax)
) {
  throw new BadRequestException(
    `La circonscription "${circonscription.lib_circon}" exige ${circonscription.quotaMax} conseillers (fourni : ${dto.nombreConseillersDeclare}).`
  );
}

      // 2. VÉRIFICATION SI LE PARTI A DÉJÀ DÉPOSÉ UN DOSSIER DANS CETTE CIRCONSCRIPTIONS
      const existingDossierParti = await this.prisma.dossier.findFirst({
        where: {
          id_circon: idCircon,
          id_parti: idParti
        }
      });
      if (existingDossierParti) {
        throw new BadRequestException("Ce parti politique a déjà enregistré un dossier dans cette circonscription.");
      }

      // 3. VÉRIFICATION DU QUOTA GLOBAL DE LISTES POUR LA CIRCONSCRIPTION
      // (Si votre table Circonscription possède un champ limitant le nombre de listes, ex: quotaMax ou nombreMaxListes)
      if (circonscription['quotaMax'] !== undefined) {
        const countDossiers = await this.prisma.dossier.count({
          where: { id_circon: idCircon }
        });

        if (countDossiers >= circonscription['quotaMax']) {
          throw new BadRequestException("Le quota limite de dossiers pour cette circonscription est atteint.");
        }
      }

      // ==========================================
      // 4. ENREGISTREMENT DU DOSSIER
      // ==========================================
      return await this.prisma.dossier.create({
       data: {
  num_dossier: dto.num_dossier,
  intituleDoss: dto.intituleDoss,
  sigle: dto.sigle ?? null,

  nomDuDeposant: dto.nomDuDeposant,
  contactDeposant: dto.contactDeposant,

  nombreConseillersDeclare: Number(dto.nombreConseillersDeclare),

  dateDepot: new Date(dto.dateDepot),
  heureDepot: dto.heureDepot,

  statut: dto.statut ?? StatutValidation.EN_ATTENTE,

  urlSymbol: dto.urlSymbol ?? null,

  idUtil: dto.idUtil ? Number(dto.idUtil) : null,
  id_box: dto.id_box ? Number(dto.id_box) : null,
  id_commission: dto.id_commission ? Number(dto.id_commission) : null,

  id_region: Number(dto.id_region),
  id_circon: idCircon,
  id_parti: idParti,

  couleur1: dto.couleur1
    ? JSON.parse(JSON.stringify(dto.couleur1))
    : Prisma.JsonNull,

  couleur2: dto.couleur2
    ? JSON.parse(JSON.stringify(dto.couleur2))
    : Prisma.JsonNull,

  couleur3: dto.couleur3
    ? JSON.parse(JSON.stringify(dto.couleur3))
    : Prisma.JsonNull,
},
      });

    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2003') {
          throw new BadRequestException(
            "Une relation renseignée n'existe pas dans la base."
          );
        }

        if (error.code === 'P2002') {
          throw new BadRequestException(
            `Le numéro de dossier ${dto.num_dossier} existe déjà.`
          );
        }
      }

      console.error(error);

      if (error instanceof BadRequestException || error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException(
        "Erreur lors de la création du dossier."
      );
    }
  }


  // ==========================
  // LISTE DES DOSSIERS
  // ==========================


  // ==========================
  // DETAIL DOSSIER
  // ==========================
  async findOne(id: number) {

    const dossier = await this.prisma.dossier.findUnique({

      where: {
        id_dossier: Number(id)
      },

      include: {

        utilisateur: true,

        region: true,

        circonscription: true,

        partiPolitique: true,

        box: true,

        commission: true,

        bordereaux: true,

        conseillers: {

          include: {
            pieces: true
          }

        }

      }

    });


    if (!dossier) {

      throw new NotFoundException(
        `Dossier #${id} introuvable`
      );

    }


    return {

      ...dossier,

      nombreConseillers: dossier.conseillers.length

    };

  }

  // ==========================
  // RECHERCHE DYNAMIQUE DOSSIER
  // ==========================
  // ==========================
  // LISTE DOSSIERS AVEC PAGINATION
  // ==========================
  async findAll(
    page: number = 1,
    limit: number = 10,
    search?: string
  ) {


    const skip = (page - 1) * limit;


    const where: Prisma.DossierWhereInput = search
      ? {
        OR: [

          {
            num_dossier: {
              contains: search,
              mode: 'insensitive'
            }
          },


          {
            intituleDoss: {
              contains: search,
              mode: 'insensitive'
            }
          },


          {
            nomDuDeposant: {
              contains: search,
              mode: 'insensitive'
            }
          },


          {
            contactDeposant: {
              contains: search,
              mode: 'insensitive'
            }
          },


          {
            partiPolitique: {
              is: {
                libParti: {
                  contains: search,
                  mode: 'insensitive'
                }
              }
            }
          },


          {
            region: {
              is: {
                lib_reg: {
                  contains: search,
                  mode: 'insensitive'
                }
              }
            }
          },


        ]

      }
      : {};



    const [
      dossiers,
      total
    ] = await Promise.all([


      this.prisma.dossier.findMany({

        where,

        skip,

        take: limit,


        include: {

          utilisateur: true,

          region: true,

          circonscription: true,

          partiPolitique: true,

          box: true,

          commission: true,

          conseillers: true

        },


        orderBy: {
          id_dossier: 'desc'
        }

      }),



      this.prisma.dossier.count({
        where
      })


    ]);



    return {


      data: dossiers.map(dossier => ({

        ...dossier,

        nombreConseillers:
          dossier.conseillers.length

      })),


      total,


      page,


      limit,


      totalPages:
        Math.ceil(total / limit)


    };


  }


  // ==========================
  // NOMBRE DE CONSEILLERS D'UN DOSSIER
  // ==========================
  async getNombreConseillers(id: number) {


    const dossier = await this.prisma.dossier.findUnique({

      where: {

        id_dossier: Number(id)

      },


      include: {

        conseillers: true

      }

    });



    if (!dossier) {

      throw new NotFoundException(
        `Dossier #${id} introuvable`
      );

    }



    return {

      id_dossier: dossier.id_dossier,

      num_dossier: dossier.num_dossier,

      nombreConseillers: dossier.conseillers.length

    };


  }






  // ==========================
  // MODIFICATION DOSSIER
  // ==========================
  async update(id: number, dto: UpdateDossierDto) {


    await this.findOne(id);



    const dataToUpdate: Prisma.DossierUncheckedUpdateInput = {};



    if (dto.num_dossier !== undefined)
      dataToUpdate.num_dossier = dto.num_dossier;



    if (dto.intituleDoss !== undefined)
      dataToUpdate.intituleDoss = dto.intituleDoss;



    if (dto.sigle !== undefined)
      dataToUpdate.sigle = dto.sigle;



    if (dto.nomDuDeposant !== undefined)
      dataToUpdate.nomDuDeposant = dto.nomDuDeposant;



    if (dto.contactDeposant !== undefined)
      dataToUpdate.contactDeposant = dto.contactDeposant;



    if (dto.dateDepot !== undefined)
      dataToUpdate.dateDepot = new Date(dto.dateDepot);



    if (dto.heureDepot !== undefined)
      dataToUpdate.heureDepot = dto.heureDepot;



    if (dto.statut !== undefined)
      dataToUpdate.statut = dto.statut;



    if (dto.urlSymbol !== undefined)
      dataToUpdate.urlSymbol = dto.urlSymbol;




    if (dto.idUtil !== undefined)
      dataToUpdate.idUtil =
        dto.idUtil ? Number(dto.idUtil) : null;



    if (dto.id_box !== undefined)
      dataToUpdate.id_box =
        dto.id_box ? Number(dto.id_box) : null;



    if (dto.id_commission !== undefined)
      dataToUpdate.id_commission =
        dto.id_commission ? Number(dto.id_commission) : null;




    if (dto.id_region !== undefined)
      dataToUpdate.id_region = Number(dto.id_region);



    if (dto.id_circon !== undefined)
      dataToUpdate.id_circon = Number(dto.id_circon);



    if (dto.id_parti !== undefined)
      dataToUpdate.id_parti = Number(dto.id_parti);





    // Correction JSON couleurs

    if (dto.couleur1 !== undefined) {

      dataToUpdate.couleur1 =
        dto.couleur1
          ? JSON.parse(JSON.stringify(dto.couleur1))
          : Prisma.JsonNull;

    }



    if (dto.couleur2 !== undefined) {

      dataToUpdate.couleur2 =
        dto.couleur2
          ? JSON.parse(JSON.stringify(dto.couleur2))
          : Prisma.JsonNull;

    }



    if (dto.couleur3 !== undefined) {

      dataToUpdate.couleur3 =
        dto.couleur3
          ? JSON.parse(JSON.stringify(dto.couleur3))
          : Prisma.JsonNull;

    }




    try {


      return await this.prisma.dossier.update({

        where: {

          id_dossier: Number(id)

        },


        data: dataToUpdate

      });



    } catch (error) {


      console.error(error);


      throw new InternalServerErrorException(
        "Erreur lors de la modification du dossier."
      );


    }


  }






  // ==========================
  // SUPPRESSION DOSSIER
  // ==========================
  async remove(id: number) {


    await this.findOne(id);



    return this.prisma.dossier.delete({

      where: {

        id_dossier: Number(id)

      }

    });


  }

  // ==========================
  // RECHERCHE DOSSIER
  // ==========================
  async search(search: string) {


    const dossiers = await this.prisma.dossier.findMany({

      where: {

        OR: [

          {
            num_dossier: {
              contains: search,
              mode: 'insensitive'
            }
          },


          {
            intituleDoss: {
              contains: search,
              mode: 'insensitive'
            }
          },


          {
            sigle: {
              contains: search,
              mode: 'insensitive'
            }
          },


          {
            nomDuDeposant: {
              contains: search,
              mode: 'insensitive'
            }
          },


          {
            contactDeposant: {
              contains: search,
              mode: 'insensitive'
            }
          },


          {
            partiPolitique: {
              is: {
                libParti: {
                  contains: search,
                  mode: 'insensitive'
                }
              }
            }
          },


          {
            region: {
              is: {
                lib_reg: {
                  contains: search,
                  mode: 'insensitive'
                }
              }
            }
          },


          {
            circonscription: {
              is: {
                lib_circon: {
                  contains: search,
                  mode: 'insensitive'
                }
              }
            }
          },


          {
            heureDepot: {
              contains: search,
              mode: 'insensitive'
            }
          }

        ]

      },


      include: {

        utilisateur: true,

        region: true,

        circonscription: true,

        partiPolitique: true,

        box: true,

        commission: true,

        conseillers: true

      },


      orderBy: {
        id_dossier: 'desc'
      }


    });



    return dossiers.map(dossier => ({

      ...dossier,

      nombreConseillers:
        dossier.conseillers.length

    }));

  }
  async findByNumero(num_dossier: string) {

    const dossier = await this.prisma.dossier.findUnique({

      where: {
        num_dossier
      },

      include: {

        region: true,
        circonscription: true,
        partiPolitique: true,
        utilisateur: true,
        box: true,
        commission: true,
        conseillers: true

      }

    });


    if (!dossier) {

      throw new NotFoundException(
        `Le dossier ${num_dossier} n'existe pas`
      );

    }


    return dossier;

  }


}