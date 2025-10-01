import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import {User} from "./entities/user.entity";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Balance } from './entities/balance.entity';

@Module({
  imports:[TypeOrmModule.forFeature([User]),TypeOrmModule.forFeature([Balance])],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export class UsersModule {}
