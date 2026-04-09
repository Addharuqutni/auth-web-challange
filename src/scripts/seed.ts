import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const email = 'admin@example.com';
  const passwordHash = await bcrypt.hash('password123', 10);

  const existingUser = await prisma.user.findUnique({ where: { email } });
  
  if (!existingUser) {
    await prisma.user.create({
      data: {
        email,
        password: passwordHash,
      },
    });
    console.log('Test user created: admin@example.com / password123');
  } else {
    console.log('User already exists, skipping seed.');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
