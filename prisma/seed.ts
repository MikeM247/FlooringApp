import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const customerPassword = await bcrypt.hash('password123', 10);
  const adminPassword = await bcrypt.hash('admin12345', 10);

  await prisma.user.upsert({
    where: { email: 'customer@example.com' },
    update: {},
    create: {
      email: 'customer@example.com',
      passwordHash: customerPassword,
      role: 'customer',
    },
  });

  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      passwordHash: adminPassword,
      role: 'admin',
    },
  });

  const materials = [
    {
      name: 'Oak Natural',
      textureUrl:
        'https://images.unsplash.com/photo-1582582494705-f8ce0b0c24f9?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Walnut Classic',
      textureUrl:
        'https://images.unsplash.com/photo-1602524810365-a1514b66a5a9?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Stone Gray',
      textureUrl:
        'https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=800&q=80',
    },
  ];

  for (const material of materials) {
    await prisma.material.upsert({
      where: { name: material.name },
      update: material,
      create: material,
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
