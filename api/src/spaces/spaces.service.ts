import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SpacesService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.space.findMany({ orderBy: { name: 'asc' } });
  }

  create(name: string, capacity: number) {
    return this.prisma.space.create({ data: { name, capacity } });
  }

  async availability(spaceId: string, date: string) {
    const dayStart = new Date(`${date}T00:00:00.000Z`);
    const dayEnd = new Date(`${date}T23:59:59.999Z`);
    return this.prisma.booking.findMany({
      where: {
        spaceId,
        status: 'CONFIRMED',
        startTime: { gte: dayStart },
        endTime: { lte: dayEnd },
      },
      orderBy: { startTime: 'asc' },
    });
  }
}
