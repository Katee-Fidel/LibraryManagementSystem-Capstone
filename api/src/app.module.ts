import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { BookingsModule } from './bookings/bookings.module';
import { RecommendationsModule } from './recommendations/recommendations.module';
import { SpacesModule } from './spaces/spaces.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    SpacesModule,
    BookingsModule,
    RecommendationsModule,
  ],
})
export class AppModule {}
