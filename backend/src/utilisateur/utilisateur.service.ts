// src/utilisateurs/utilisateurs.service.ts
import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUtilisateurDto } from './dto/create-utilisateur.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UtilisateursService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateUtilisateurDto) {
    // Vérifier si l'email existe déjà
    const existingUser = await this.prisma.utilisateur.findUnique({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new ConflictException('Cet email est déjà utilisé.');
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(dto.motDePasse, 10);

    // Enregistrer l'utilisateur
    const user = await this.prisma.utilisateur.create({
      data: {
        nom_util: dto.nom_util || '',
        pre_util: dto.pre_util,
        email: dto.email,
        tel_util: dto.tel_util,
        sexe: dto.sexe,
        motDePasse: hashedPassword,
        role_desc: '',
        IdRole: dto.IdRole,
      },
      include: {
        role: true, // Renvoie aussi les informations du rôle
      },
    });

    // Exclure le mot de passe de la réponse
    const { motDePasse, ...result } = user;
    return result;
  }

  async findAll() {
    return this.prisma.utilisateur.findMany({
      select: {
        idUtil: true,
        nom_util: true,
        pre_util: true,
        email: true,
        tel_util: true,
        sexe: true,
        actif: true,
        role: true,
      },
    });
  }
}