import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

// Requires a reachable DATABASE_URL (use a disposable test database).
describe('Booking conflict (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let token: string;
  let spaceId: string;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
    prisma = app.get(PrismaService);

    const email = `booker-${Date.now()}@library.test`;
    const reg = await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email, password: 'password123', name: 'Booker' });
    token = reg.body.accessToken;

    const space = await prisma.space.create({
      data: { name: `Room-${Date.now()}`, capacity: 2 },
    });
    spaceId = space.id;
  });

  afterAll(async () => {
    await app.close();
  });

  it('accepts the first booking and rejects an overlapping one', async () => {
    const first = {
      spaceId,
      startTime: '2027-01-01T10:00:00.000Z',
      endTime: '2027-01-01T11:00:00.000Z',
    };
    await request(app.getHttpServer())
      .post('/bookings')
      .set('Authorization', `Bearer ${token}`)
      .send(first)
      .expect(201);

    const overlapping = {
      spaceId,
      startTime: '2027-01-01T10:30:00.000Z',
      endTime: '2027-01-01T11:30:00.000Z',
    };
    await request(app.getHttpServer())
      .post('/bookings')
      .set('Authorization', `Bearer ${token}`)
      .send(overlapping)
      .expect(409);
  });

  it('accepts an adjacent booking', async () => {
    const adjacent = {
      spaceId,
      startTime: '2027-01-01T11:00:00.000Z',
      endTime: '2027-01-01T12:00:00.000Z',
    };
    await request(app.getHttpServer())
      .post('/bookings')
      .set('Authorization', `Bearer ${token}`)
      .send(adjacent)
      .expect(201);
  });
});
