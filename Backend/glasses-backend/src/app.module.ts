import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StoresModule } from './modules/stores/stores.module';
import { FramesModule } from './modules/frames/frames.module';
import { OrdersModule } from './modules/orders/orders.module';
import { TransfersModule } from './modules/transfers/transfers.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { AuthModule } from './modules/auth/auth.module';
import { LensesModule } from './modules/lenses/lenses.module';
import { LensEntity } from './modules/lenses/entities/lens.entity';
import { FrameEntity } from './modules/frames/entities/frame.entity';
import { OrderEntity } from './modules/orders/entities/order.entity';
import { TransferEntity } from './modules/transfers/entities/transfer.entity';
import { AdminEntity } from './modules/auth/entities/admin.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: (process.env.DB_TYPE as any) || 'mysql',
      host: process.env.DB_HOST || '127.0.0.1',
      port: parseInt(process.env.DB_PORT || '3306', 10),
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_DATABASE || 'glasses_db',
      entities: [FrameEntity, LensEntity, OrderEntity, TransferEntity, AdminEntity],
      synchronize: true,
      retryAttempts: 1,
      retryDelay: 500,
    }),
    AuthModule,
    StoresModule,
    FramesModule,
    LensesModule,
    OrdersModule,
    TransfersModule,
    AnalyticsModule,
  ],
})
export class AppModule { }
