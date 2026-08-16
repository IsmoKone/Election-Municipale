import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Début du remplissage de la base de données (Seeding)...');

  // 1. Création des rôles
  const roles = [
    'Box',
    'Saisie',
    'Numérisation',
    'Vérification',
    'Analyse',
    'Administrateur',
    'Super Administrateur',
  ];

  for (const libRole of roles) {
    const existing = await prisma.role.findFirst({ where: { libRole } });
    if (!existing) {
      await prisma.role.create({ data: { libRole } });
    }
  }

  // 2. Récupérer le rôle Super Administrateur
  const adminRole = await prisma.role.findFirst({
    where: { libRole: 'Super Administrateur' },
  });

  let adminUser: any = null;

  if (adminRole) {
    const hashedPassword = await bcrypt.hash('Admin1234!', 10);

    adminUser = await prisma.utilisateur.findUnique({
      where: { email: 'admin@election.ci' },
    });

    if (!adminUser) {
      adminUser = await prisma.utilisateur.create({
        data: {
          nom_util: 'ADMIN',
          pre_util: 'Super',
          tel_util: '+2250700000000',
          role_desc: 'Gestionnaire principal de la plateforme',
          sexe: 'M',
          email: 'admin@election.ci',
          motDePasse: hashedPassword,
          actif: true,
          IdRole: adminRole.IdRole,
        } as any,
      });
      console.log('👤 Utilisateur Super Administrateur créé avec succès !');
    }
  }

  // 3. Données de référence
  if (adminUser) {
    // Région
    let region: any = await prisma.region.findFirst();
    if (!region) {
      region = await prisma.region.create({
        data: {
          lib_reg: 'Région des Lagunes',
        } as any,
      });
      console.log('📍 Région créée');
    }

    // Circonscription
    let circonscription: any = await prisma.circonscription.findFirst();
    if (!circonscription) {
      circonscription = await prisma.circonscription.create({
        data: {
          lib_circon: 'Circonscription Abidjan Sud',
          id_region: region.id_region,
        } as any,
      });
      console.log('🗺️ Circonscription créée');
    }

    // Parti Politique
    let parti: any = await prisma.partiPolitique.findFirst();
    if (!parti) {
      parti = await prisma.partiPolitique.create({
        data: {
          libParti: 'Rassemblement Démocratique',
        } as any,
      });
      console.log('🏛️ Parti Politique créé');
    }

    // Box
    let box: any = await prisma.box.findFirst();
    if (!box) {
      box = await prisma.box.create({
        data: {
          lib_box: 'Box N°1',
          contact: '+22501020304',
          idUtil: adminUser.idUtil,
        } as any,
      });
      console.log('📦 Box créé');
    }

    // Commission
    let commission: any = await prisma.commission.findFirst();
    if (!commission) {
      commission = await prisma.commission.create({
        data: {
          libelle: 'Commission Électorale Indépendante N°1',
          decision: 'EN_ATTENTE',
          nom: 'CEI Local 1',
        } as any,
      });
      console.log('🏢 Commission créée');
    }
  }

  console.log('✅ Seed terminé avec succès !');
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seed :', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });