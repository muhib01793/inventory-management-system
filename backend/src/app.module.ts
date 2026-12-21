import { Module } from '@nestjs/common';

import { HealthController } from './health.controller';
import { PrismaModule } from './prisma/prisma.module';
import { ProductsModule } from './modules/products/products.module';
import { CategoriesModule } from './modules/categories/categories.module';

@Module({
  imports: [
    PrismaModule,
    ProductsModule,
    CategoriesModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}