import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { Role, BorrowStatus } from '@prisma/client';
import { IsIn, IsString } from 'class-validator';
import { BorrowRequestsService } from './borrow-requests.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { CurrentUser, AuthUser } from '../auth/current-user.decorator';

class CreateBorrowDto {
  @IsString()
  bookId: string;
}

class TransitionDto {
  @IsIn(['APPROVED', 'REJECTED', 'RETURNED'])
  status: BorrowStatus;
}

@UseGuards(JwtAuthGuard)
@Controller('borrow-requests')
export class BorrowRequestsController {
  constructor(private borrowService: BorrowRequestsService) {}

  @Post()
  request(@CurrentUser() user: AuthUser, @Body() dto: CreateBorrowDto) {
    return this.borrowService.request(user.id, dto.bookId);
  }

  @Get('mine')
  mine(@CurrentUser() user: AuthUser) {
    return this.borrowService.listForUser(user.id);
  }

  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  @Get()
  all() {
    return this.borrowService.listAll();
  }

  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  @Patch(':id/status')
  transition(@Param('id') id: string, @Body() dto: TransitionDto) {
    return this.borrowService.transition(id, dto.status);
  }
}
