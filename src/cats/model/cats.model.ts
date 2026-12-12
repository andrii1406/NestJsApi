import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class CatsModel {
  @PrimaryGeneratedColumn()
  private id: number;

  @Column({ length: 30, unique: true })
  private name: string;

  @Column()
  private createdOn: Date;

  @Column()
  private fl: boolean;

  constructor(id: number, name: string, createdOn: Date, fl: boolean) {
    this.id = id;
    this.name = name;
    this.createdOn = createdOn;
    this.fl = fl;
  }
}
