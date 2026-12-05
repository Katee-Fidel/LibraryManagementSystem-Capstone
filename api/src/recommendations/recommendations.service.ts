import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { buildGenreAffinity, rankCandidates } from './recommendations.util';

@Injectable()
export class RecommendationsService {
  constructor(private prisma: PrismaService) {}

  async forUser(userId: string, limit = 8) {
    const [readingList, borrows] = await Promise.all([
      this.prisma.readingListItem.findMany({
        where: { userId },
        include: { book: { select: { id: true, genreId: true } } },
      }),
      this.prisma.borrowRequest.findMany({
        where: { userId },
        include: { book: { select: { id: true, genreId: true } } },
      }),
    ]);

    const affinity = buildGenreAffinity(
      readingList.map((r) => r.book.genreId),
      borrows.map((b) => b.book.genreId),
    );

    const seenBookIds = new Set<string>([
      ...readingList.map((r) => r.book.id),
      ...borrows.map((b) => b.book.id),
    ]);

    if (affinity.size === 0) {
      // Cold start: return newest books.
      return this.prisma.book.findMany({
        where: { availableCopies: { gt: 0 } },
        include: { genre: true },
        orderBy: { createdAt: 'desc' },
        take: limit,
      });
    }

    const candidates = await this.prisma.book.findMany({
      where: {
        genreId: { in: Array.from(affinity.keys()) },
        id: { notIn: Array.from(seenBookIds) },
      },
      select: { id: true, genreId: true },
    });

    const ranked = rankCandidates(candidates, affinity, limit);
    if (ranked.length === 0) return [];

    const books = await this.prisma.book.findMany({
      where: { id: { in: ranked.map((r) => r.bookId) } },
      include: { genre: true },
    });

    const order = new Map(ranked.map((r, i) => [r.bookId, i]));
    return books.sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
  }
}
