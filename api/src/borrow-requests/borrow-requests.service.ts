import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { calculateDueDate, calculateFine } from './fine.util';

const ALLOWED_TRANSITIONS: Record<BorrowStatus, BorrowStatus[]> = {
  REQUESTED: ['APPROVED', 'REJECTED'],
  APPROVED: ['RETURNED'],
  REJECTED: [],
  RETURNED: [],
};

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async request(userId: string, bookId: string) {
    const book = await this.prisma.book.findUnique({ where: { id: bookId } });
    if (!book) {
      throw new NotFoundException('Book not found');
    }
    if (book.availableCopies < 1) {
      throw new ConflictException('No copies available');
    }
    return this.prisma.borrowRequest.create({
      data: { userId, bookId, status: 'REQUESTED' },
    });
  }

  listForUser(userId: string) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      include: { book: true },
      orderBy: { requestedAt: 'desc' },
    });
  }

  listAll() {
    return this.prisma.borrowRequest.findMany({
      include: { book: true, user: { select: { id: true, name: true, email: true } } },
      orderBy: { requestedAt: 'desc' },
    });
  }

  async transition(id: string, next: BorrowStatus) {
    const current = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!current) {
      throw new NotFoundException('Borrow request not found');
    }
    if (!ALLOWED_TRANSITIONS[current.status].includes(next)) {
      throw new BadRequestException(
        `Cannot transition from ${current.status} to ${next}`,
      );
    }

    if (next === 'APPROVED') {
      const dueAt = calculateDueDate(new Date());
      await this.prisma.book.update({
        where: { id: current.bookId },
        data: { availableCopies: { decrement: 1 } },
      });
      return this.prisma.borrowRequest.update({
        where: { id },
        data: { status: 'APPROVED', dueAt },
      });
    }

    if (next === 'RETURNED') {
      const returnedAt = new Date();
      const fineAmount = current.dueAt ? calculateFine(current.dueAt, returnedAt) : 0;
      await this.prisma.book.update({
        where: { id: current.bookId },
        data: { availableCopies: { increment: 1 } },
      });
      return this.prisma.borrowRequest.update({
        where: { id },
        data: { status: 'RETURNED', returnedAt, fineAmount },
      });
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: { status: next },
    });
  }
}
