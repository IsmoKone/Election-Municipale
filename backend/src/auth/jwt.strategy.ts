import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private prisma: PrismaService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'SecretKeySuperSecurisee2026',
    });
  }

  async validate(payload: { sub: number; email: string }) {
    const user = await this.prisma.utilisateur.findUnique({
      where: { idUtil: payload.sub },
      include: { role: true },
    });

    if (!user || !user.actif) {
      throw new UnauthorizedException('Compte inactif ou inexistant.');
    }

    const { motDePasse, ...result } = user;
    return result; // Injecté automatiquement dans req.user
  }
}