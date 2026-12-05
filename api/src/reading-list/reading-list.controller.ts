import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { IsString } from 'class-validator';
import { ReadingListService } from './reading-list.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser, AuthUser } from '../auth/current-user.decorator';

class AddItemDto {
  @IsString()
  bookId: string;
}

@UseGuards(JwtAuthGuard)
@Controller('reading-list')
export class ReadingListController {
  constructor(private readingListService: ReadingListService) {}

  @Get()
  list(@CurrentUser() user: AuthUser) {
    return this.readingListService.list(user.id);
  }

  @Post()
  add(@CurrentUser() user: AuthUser, @Body() dto: AddItemDto) {
    return this.readingListService.add(user.id, dto.bookId);
  }

  @Delete(':bookId')
  remove(@CurrentUser() user: AuthUser, @Param('bookId') bookId: string) {
    return this.readingListService.remove(user.id, bookId);
  }
}
