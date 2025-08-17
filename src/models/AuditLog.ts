import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class AuditLog {
  @PrimaryGeneratedColumn()
  AuditLogID: number;

  @Column({ length: 100 })
  Action: string;

  @Column('text')
  Details: string;

  @CreateDateColumn()
  Timestamp: Date;

  @Column({ length: 100 })
  UserEmail: string;
}