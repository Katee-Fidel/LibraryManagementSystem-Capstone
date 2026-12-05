import { IsInt, IsOptional, IsString, Min, MinLength } from 'class-validator';

export class CreateBookDto {
  @IsString()
  @MinLength(1)
  title: string;

  @IsString()
  @MinLength(1)
  author: string;

  @IsString()
  @MinLength(1)
  isbn: string;

  @IsString()
  genreId: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  coverUrl?: string;

  @IsInt()
  @Min(1)
  totalCopies: number;
}
