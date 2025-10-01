import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import {InjectRepository} from "@nestjs/typeorm";
import {User} from "./entities/user.entity";
import {Repository} from "typeorm";
import {Connection} from 'typeorm';
import { Balance } from './entities/balance.entity';

@Injectable()
export class UserService {
  constructor(
      @InjectRepository(User)
      private readonly userRepository: Repository<User>,
      @InjectRepository(Balance)
      private readonly balanceRepository: Repository<Balance>,
      private readonly connection: Connection,
) {
  }
  // async create(createUserDto: CreateUserDto) {
  //   const user = new User();
  //   return await this.userRepository.save(user)
  // }

  async findAll() {
    return await this.userRepository.find();
    // return `This action returns all notes`;
  }

  async findOne(id: number) {
      return await this.userRepository.findOneBy({id});
  }

  async update(id: number, updateNoteDto: UpdateUserDto) {

    const queryRunner = this.connection.createQueryRunner()
    await queryRunner.startTransaction()
    try {
      const note = await this.userRepository.findOneBy({id});
      const updated= await this.userRepository.save(
          Object.assign(note, updateNoteDto),
      );
      this.balanceRepository.create({user: updated, balanceOld:note.balance, balanceNew:updated.balance })
      return updated;
    } 
    catch (err) {
      await queryRunner.rollbackTransaction()
  } finally {
      await queryRunner.release()
  }

      
  }

 async remove(id: number) {
    return await this.userRepository.delete(id);
    //return `This action removes a #${id} note`;
  }
}
