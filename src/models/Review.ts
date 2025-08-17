import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from './User';
import { Product } from './Product';

@Entity()
export class Review {
  @PrimaryGeneratedColumn()
  ReviewID: number;

  @Column('text')
  Content: string;

  @Column('int')
  Rating: number;

  @ManyToOne(() => User, user => user.Reviews)
  User: User;

  @ManyToOne(() => Product, product => product.Reviews)
  Product: Product;

  @CreateDateColumn()
  ReviewDate: Date;
}