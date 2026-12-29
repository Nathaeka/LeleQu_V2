import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

// Assisted-by: Antigravity:Gemini 4 Hydrogen (2026-12-08)
const prisma = new PrismaClient();

const initialProducts = [
  {
    name: 'Ikan Lele Konsumsi (8–10 ekor/kg)',
    slug: 'ikan-lele-konsumsi-8-10',
    description:
      'Ikan lele segar pilihan dengan rasio 8–10 ekor per kilogram. Dipanen langsung dari kolam pengelolaan bersih dan sehat. Daging tebal, gurih, padat, dan bebas bau lumpur karena telah melalui proses pembersihan dan karantina air mengalir sebelum ditimbang.',
    category: 'Konsumsi (8–10 ekor/kg)',
    price: 25000,
    image: '/assets/foto/Ikan_lele_segar_5b6a360e.jpg',
    minOrder: '3 kg',
    characteristics: [
      'Ukuran seragam 8-10 ekor/kg',
      'Daging padat & kenyal',
      'Bebas bau lumpur',
      'Dipanen langsung saat order',
    ],
    isAvailable: true,
    createdAt: new Date('2026-10-20T08:00:00Z'),
  },
  {
    name: 'Ikan Lele Super / Besar (6–8 ekor/kg)',
    slug: 'ikan-lele-super-besar-6-8',
    description:
      'Ikan lele ukuran jumbo dengan bobot 6–8 ekor per kilogram. Rendemen daging sangat tebal, cocok untuk olahan lele bakar madu, lele asap, mangut lele, atau di-fillet tanpa duri untuk masakan keluarga.',
    category: 'Super / Besar (6–8 ekor/kg)',
    price: 24000,
    image: '/assets/foto/Ikan_lele_segar_5b6a360e.jpg',
    minOrder: '3 kg',
    characteristics: [
      'Ukuran jumbo 6-8 ekor/kg',
      'Daging tebal memuaskan',
      'Kadar lemak seimbang',
      'Kondisi ikan bugar & sehat',
    ],
    isAvailable: true,
    createdAt: new Date('2026-10-25T08:00:00Z'),
  },
  {
    name: 'Ikan Lele Frozen Siap Masak',
    slug: 'ikan-lele-frozen-vacuum',
    description:
      'Ikan lele segar yang telah disiangi bersih (dibuang isi perut dan insang), dicuci higienis, lalu dibekukan cepat (air blast frozen) dan dikemas rapat kedap udara (vacuum pack). Siap langsung dibumbui atau digoreng kapan saja tanpa repot membersihkan ikan.',
    category: 'Frozen Siap Masak (Pack 1 kg)',
    price: 28000,
    image: '/assets/foto/lele_frozen_577f6962.jpg',
    minOrder: '2 kg (2 pack)',
    characteristics: [
      'Sudah disiangi & bersih',
      'Kemasan vacuum pack higienis',
      'Tahan lama dalam freezer',
      'Praktis tanpa repot',
    ],
    isAvailable: true,
    createdAt: new Date('2026-10-28T08:00:00Z'),
  },
  {
    name: 'Fillet Daging Ikan Lele (Boneless / Tanpa Duri)',
    slug: 'fillet-ikan-lele-boneless',
    description:
      'Potongan daging murni ikan lele tanpa tulang/duri dan kulit. Diproses dari lele ukuran super segar berbobot tinggi. Sangat higienis, bergizi tinggi untuk anak-anak, nugget ikan, fish & chips, atau masakan diet sehat.',
    category: 'Fillet Daging Murni (Pack 500 gr)',
    price: 45000,
    image: '/assets/foto/lele_fillet_ab2007db.jpg',
    minOrder: '1 kg',
    characteristics: [
      '100% daging murni tanpa duri',
      'Bebas pengawet kimiawi',
      'Kemasan food grade vacuum',
      'Tinggi protein berkualitas',
    ],
    isAvailable: true,
    createdAt: new Date('2026-10-29T08:00:00Z'),
  },
  {
    name: 'Rolade Ikan Lele Siap Masak',
    slug: 'rolade-ikan-lele',
    description:
      'Produk olahan ikan lele pilihan yang dicincang lembut bersama bumbu rempah alami lalu digulung dengan lapisan telur dadar lezat. Gurih, bergizi, cocok untuk lauk harian keluarga, bekal anak, dan katering.',
    category: 'Olahan Lele (Roll)',
    price: 35000,
    image: '/assets/foto/Rolade_lele_1c433422.jpg',
    minOrder: '2 roll',
    characteristics: [
      'Olahan daging lele asli',
      'Kaya rempah nusantara',
      'Tinggal iris & goreng/kukus',
      'Disukai anak & dewasa',
    ],
    isAvailable: true,
    createdAt: new Date('2026-10-30T08:00:00Z'),
  },
];

async function main() {
  for (const product of initialProducts) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }
  console.log(`Seeded ${initialProducts.length} products.`);

  // Assisted-by: Antigravity:Gemini 4 Neon (2026-12-15)
  const adminPasswordHash = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@lelequ.com' },
    update: {},
    create: {
      name: 'Administrator LeleQu',
      email: 'admin@lelequ.com',
      password: adminPasswordHash,
    },
  });
  console.log('Seeded default admin user (admin@lelequ.com).');
}

main()
  .catch((error) => {
    console.error('Error seeding database:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
