import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class VerificationsCodeEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  code: number;
}
