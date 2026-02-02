import { Entity, ObjectIdColumn, ObjectId, Column } from 'typeorm';

@Entity('urls')
export class Url {
  @ObjectIdColumn()
  _id: ObjectId;

  @Column()
  originalUrl: string;

  @Column({ unique: true })
  shortCode: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}