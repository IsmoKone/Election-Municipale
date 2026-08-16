import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(dto: LoginDto) {
    // 1. Rechercher l'utilisateur par son email
    const user = await this.prisma.utilisateur.findUnique({
      where: { email: dto.email },
      include: { role: true },
    });

    if (!user) {
      throw new UnauthorizedException('Identifiants incorrects.');
    }

    if (!user.actif) {
      throw new UnauthorizedException('Votre compte a été désactivé.');
    }

    // 2. Vérifier le mot de passe
    const passwordMatch = await bcrypt.compare(dto.motDePasse, user.motDePasse);
    if (!passwordMatch) {
      throw new UnauthorizedException('Identifiants incorrects.');
    }

    // 3. Générer le payload du JWT
    const payload = {
      sub: user.idUtil,
      email: user.email,
      role: user.role.libRole,
    };

    // 4. Retourner le Token et les infos de l'utilisateur
    const { motDePasse, ...userWithoutPassword } = user;
    return {
      access_token: this.jwtService.sign(payload),
      user: userWithoutPassword,
    };
  }
}