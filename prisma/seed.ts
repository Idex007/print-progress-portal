import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('changeme', 10);

  const u1 = await prisma.user.upsert({
    where: { email: 'olena@example.com' },
    update: {},
    create: { name: 'Olena', email: 'olena@example.com', hashedPassword: password, role: 'ADMIN' as Role }
  });
  const u2 = await prisma.user.upsert({
    where: { email: 'andriy@example.com' },
    update: {},
    create: { name: 'Andriy', email: 'andriy@example.com', hashedPassword: password }
  });
  const u3 = await prisma.user.upsert({
    where: { email: 'taras@example.com' },
    update: {},
    create: { name: 'Taras', email: 'taras@example.com', hashedPassword: password }
  });

  const o1 = await prisma.order.create({
    data: {
      number: "ORD-001",
      title: "Комплект кріплень для FPV",
      description: "Друк кріплень для камер та антен, матеріал PETG.",
      destination: "Львів, ХАБ 'Пташка'",
      ownerId: u1.id,
      parts: {
        create: [
          { partName: "Кріплення камери v1", qtyRequired: 30, qtyPrinting: 6, qtyDone: 12 },
          { partName: "Тримач антени SMA", qtyRequired: 20, qtyPrinting: 2, qtyDone: 9 }
        ]
      }
    }
  });

  const o2 = await prisma.order.create({
    data: {
      number: "ORD-002",
      title: "Чохли для димових шашок",
      description: "Гнучкий TPU, запит від батальйону 'Азов'.",
      destination: "Київ, вул. Хрещатик 10",
      ownerId: u2.id,
      parts: {
        create: [
          { partName: "Чохол TPU 37мм", qtyRequired: 50, qtyPrinting: 10, qtyDone: 20 },
          { partName: "Кріплення ремінця", qtyRequired: 50, qtyPrinting: 5, qtyDone: 10 }
        ]
      }
    }
  });

  console.log("Seeded users and orders:");
  console.log({ u1, u2, u3, o1, o2 });
}

main().catch(e => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
