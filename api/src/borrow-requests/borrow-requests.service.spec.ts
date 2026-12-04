import { Test } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { BorrowRequestsService } from './borrow-requests.service';
import { PrismaService } from '../prisma/prisma.service';

describe('BorrowRequestsService transitions', () => {
  let service: BorrowRequestsService;
  let prisma: any;

  beforeEach(async () => {
    prisma = {
      borrowRequest: { findUnique: jest.fn(), update: jest.fn().mockResolvedValue({}) },
      book: { update: jest.fn().mockResolvedValue({}) },
    };
    const moduleRef = await Test.createTestingModule({
      providers: [
        BorrowRequestsService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();
    service = moduleRef.get(BorrowRequestsService);
  });

  it('rejects an invalid transition (REQUESTED -> RETURNED)', async () => {
    prisma.borrowRequest.findUnique.mockResolvedValue({ id: '1', status: 'REQUESTED', bookId: 'b' });
    await expect(service.transition('1', 'RETURNED')).rejects.toThrow(BadRequestException);
  });

  it('allows REQUESTED -> APPROVED and sets a due date', async () => {
    prisma.borrowRequest.findUnique.mockResolvedValue({ id: '1', status: 'REQUESTED', bookId: 'b' });
    await service.transition('1', 'APPROVED');
    const updateArg = prisma.borrowRequest.update.mock.calls[0][0].data;
    expect(updateArg.status).toBe('APPROVED');
    expect(updateArg.dueAt).toBeInstanceOf(Date);
    expect(prisma.book.update).toHaveBeenCalled();
  });

  it('allows APPROVED -> RETURNED and computes a fine', async () => {
    const dueAt = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);
    prisma.borrowRequest.findUnique.mockResolvedValue({ id: '1', status: 'APPROVED', bookId: 'b', dueAt });
    await service.transition('1', 'RETURNED');
    const updateArg = prisma.borrowRequest.update.mock.calls[0][0].data;
    expect(updateArg.status).toBe('RETURNED');
    expect(updateArg.fineAmount).toBeGreaterThan(0);
  });

  it('blocks any transition out of RETURNED', async () => {
    prisma.borrowRequest.findUnique.mockResolvedValue({ id: '1', status: 'RETURNED', bookId: 'b' });
    await expect(service.transition('1', 'APPROVED')).rejects.toThrow(BadRequestException);
  });
});
