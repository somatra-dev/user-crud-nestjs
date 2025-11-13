import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { User } from './user/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5444,
      username: 'nestuser',
      password: '123',
      database: 'user_db',
      entities: [User],
      synchronize: true,
    }),
    UserModule
  ]
})
export class AppModule {}