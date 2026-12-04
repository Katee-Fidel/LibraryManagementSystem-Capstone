import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const adminHash = await bcrypt.hash('admin1234', 10);
  const patronHash = await bcrypt.hash('patron1234', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@library.test' },
    update: {},
    create: { email: 'admin@library.test', name: 'Library Admin', passwordHash: adminHash, role: 'ADMIN' },
  });

  await prisma.user.upsert({
    where: { email: 'patron@library.test' },
    update: {},
    create: { email: 'patron@library.test', name: 'Jane Patron', passwordHash: patronHash, role: 'PATRON' },
  });

  const fiction = await prisma.genre.upsert({ where: { name: 'Fiction' }, update: {}, create: { name: 'Fiction' } });
  const science = await prisma.genre.upsert({ where: { name: 'Science' }, update: {}, create: { name: 'Science' } });
  const history = await prisma.genre.upsert({ where: { name: 'History' }, update: {}, create: { name: 'History' } });

  const books = [
    { title: 'The Midnight Library', author: 'Matt Haig', isbn: '9780525559474', genreId: fiction.id },
    { title: 'Project Hail Mary', author: 'Andy Weir', isbn: '9780593135204', genreId: science.id },
    { title: 'Sapiens', author: 'Yuval Noah Harari', isbn: '9780062316097', genreId: history.id },
    { title: 'A Brief History of Time', author: 'Stephen Hawking', isbn: '9780553380163', genreId: science.id },
    { title: 'The Name of the Wind', author: 'Patrick Rothfuss', isbn: '9780756404741', genreId: fiction.id },
  ];

  for (const b of books) {
    await prisma.book.upsert({
      where: { isbn: b.isbn },
      update: {},
      create: { ...b, totalCopies: 3, availableCopies: 3 },
    });
  }

  await prisma.space.upsert({ where: { name: 'Study Room A' }, update: {}, create: { name: 'Study Room A', capacity: 4 } });
  await prisma.space.upsert({ where: { name: 'Study Room B' }, update: {}, create: { name: 'Study Room B', capacity: 6 } });

  console.log('Seed complete. Admin:', admin.email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
