import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from './User';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  OrderID: number;

  @ManyToOne(() => User, user => user.Orders)
  User: User;

  @CreateDateColumn()
  OrderDate: Date;

  @Column('decimal', { precision: 10, scale: 2 })
  TotalAmount: number;
}