import { Test } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma/prisma.service';

describe('AuthService', () => {
  let service: AuthService;
  let prisma: { user: { findUnique: jest.Mock; create: jest.Mock } };

  beforeEach(async () => {
    prisma = { user: { findUnique: jest.fn(), create: jest.fn() } };
    const moduleRef = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: prisma },
        { provide: JwtService, useValue: { sign: () => 'signed-token' } },
      ],
    }).compile();
    service = moduleRef.get(AuthService);
  });

  describe('register', () => {
    it('rejects a duplicate email', async () => {
      prisma.user.findUnique.mockResolvedValue({ id: '1', email: 'a@b.com' });
      await expect(
        service.register({ email: 'a@b.com', password: 'password1', name: 'A' }),
      ).rejects.toThrow(ConflictException);
    });

    it('hashes the password and returns a token', async () => {
      prisma.user.findUnique.mockResolvedValue(null);
      prisma.user.create.mockResolvedValue({
        id: '1', email: 'a@b.com', role: 'PATRON', name: 'A', passwordHash: 'x',
      });
      const result = await service.register({ email: 'a@b.com', password: 'password1', name: 'A' });
      expect(result.accessToken).toBe('signed-token');
      const createArg = prisma.user.create.mock.calls[0][0].data;
      expect(createArg.passwordHash).not.toBe('password1');
    });
  });

  describe('login', () => {
    it('rejects an unknown user', async () => {
      prisma.user.findUnique.mockResolvedValue(null);
      await expect(
        service.login({ email: 'x@y.com', password: 'password1' }),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('rejects a wrong password', async () => {
      const hash = await bcrypt.hash('correct-password', 10);
      prisma.user.findUnique.mockResolvedValue({
        id: '1', email: 'a@b.com', role: 'PATRON', name: 'A', passwordHash: hash,
      });
      await expect(
        service.login({ email: 'a@b.com', password: 'wrong-password' }),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('accepts a correct password', async () => {
      const hash = await bcrypt.hash('correct-password', 10);
      prisma.user.findUnique.mockResolvedValue({
        id: '1', email: 'a@b.com', role: 'PATRON', name: 'A', passwordHash: hash,
      });
      const result = await service.login({ email: 'a@b.com', password: 'correct-password' });
      expect(result.user.email).toBe('a@b.com');
    });
  });
});
