import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StoresModule } from './stores/stores.module';
import { FramesModule } from './frames/frames.module';
import { OrdersModule } from './orders/orders.module';
import { TransfersModule } from './transfers/transfers.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { AuthModule } from './auth/auth.module';
import { FrameEntity } from './frames/entities/frame.entity';
import { OrderEntity } from './orders/entities/order.entity';
import { TransferEntity } from './transfers/entities/transfer.entity';
import { UserEntity } from './auth/entities/user.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: (process.env.DB_TYPE as any) || 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306', 10),
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_DATABASE || 'glasses_db',
      entities: [FrameEntity, OrderEntity, TransferEntity, UserEntity],
      synchronize: true,
      retryAttempts: 1,
      retryDelay: 500,
    }),
    AuthModule,
    StoresModule,
    FramesModule,
    OrdersModule,
    TransfersModule,
    AnalyticsModule,
  ],
})
export class AppModule {}
