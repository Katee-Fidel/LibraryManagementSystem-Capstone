import { Test } from '@nestjs/testing';
import { BadRequestException, ConflictException } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { PrismaService } from '../prisma/prisma.service';

describe('BookingsService overlap prevention', () => {
  let service: BookingsService;
  let prisma: any;

  beforeEach(async () => {
    prisma = {
      space: { findUnique: jest.fn().mockResolvedValue({ id: 's1', name: 'Room A' }) },
      booking: { findFirst: jest.fn(), create: jest.fn().mockResolvedValue({ id: 'b1' }) },
    };
    const moduleRef = await Test.createTestingModule({
      providers: [BookingsService, { provide: PrismaService, useValue: prisma }],
    }).compile();
    service = moduleRef.get(BookingsService);
  });

  const dto = (start: string, end: string) => ({ spaceId: 's1', startTime: start, endTime: end });

  it('rejects when endTime is not after startTime', async () => {
    await expect(
      service.create('u1', dto('2026-02-01T10:00:00Z', '2026-02-01T10:00:00Z')),
    ).rejects.toThrow(BadRequestException);
  });

  it('rejects an overlapping booking', async () => {
    prisma.booking.findFirst.mockResolvedValue({ id: 'existing' });
    await expect(
      service.create('u1', dto('2026-02-01T10:00:00Z', '2026-02-01T11:00:00Z')),
    ).rejects.toThrow(ConflictException);
  });

  it('accepts an adjacent (non-overlapping) booking', async () => {
    prisma.booking.findFirst.mockResolvedValue(null);
    const result = await service.create('u1', dto('2026-02-01T11:00:00Z', '2026-02-01T12:00:00Z'));
    expect(result).toEqual({ id: 'b1' });
    const whereArg = prisma.booking.findFirst.mock.calls[0][0].where;
    expect(whereArg.startTime.lt).toBeInstanceOf(Date);
    expect(whereArg.endTime.gt).toBeInstanceOf(Date);
  });
});
