import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Product } from './Product';

@Entity()
export class Category {
  @PrimaryGeneratedColumn()
  CategoryID: number;

  @Column({ length: 100 })
  CategoryName: string;

  @OneToMany(() => Product, product => product.Category)
  Products: Product[];
}