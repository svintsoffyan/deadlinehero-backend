import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class DeadlineEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column()
  startDate: number;

  @Column()
  endDate: number;
}
