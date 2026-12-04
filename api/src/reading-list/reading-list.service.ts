import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReadingListService {
  constructor(private prisma: PrismaService) {}

  list(userId: string) {
    return this.prisma.readingListItem.findMany({
      where: { userId },
      include: { book: { include: { genre: true } } },
      orderBy: { addedAt: 'desc' },
    });
  }

  async add(userId: string, bookId: string) {
    return this.prisma.readingListItem.upsert({
      where: { userId_bookId: { userId, bookId } },
      create: { userId, bookId },
      update: {},
      include: { book: true },
    });
  }

  async remove(userId: string, bookId: string) {
    await this.prisma.readingListItem.deleteMany({ where: { userId, bookId } });
    return { removed: true };
  }
}
