import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  Index,
  JoinColumn,
  ManyToOne
} from 'typeorm';
import { User } from './user.entity';

@Entity()
export class Balance {
  @PrimaryGeneratedColumn()
  id: number;
  @JoinColumn() // This creates a 'categoryId' foreign key column

  @Column()
  balanceOld!: number;

  @Column()
  balanceNew!: number;

  @ManyToOne(() => User, (user) => user.id)
  user: User
}