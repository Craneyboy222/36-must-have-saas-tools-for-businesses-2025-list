import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from './User';

@Entity()
export class Notification {
  @PrimaryGeneratedColumn()
  NotificationID: number;

  @Column('text')
  Message: string;

  @ManyToOne(() => User, user => user.Notifications)
  User: User;

  @CreateDateColumn()
  CreatedAt: Date;

  @Column('boolean', { default: false })
  IsRead: boolean;
}