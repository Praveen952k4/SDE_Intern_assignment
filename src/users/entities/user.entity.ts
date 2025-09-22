    import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Unique } from 'typeorm';

    @Entity()
    @Unique(['email']) // Ensure email addresses are unique
    export class User {
      @PrimaryGeneratedColumn('uuid')
      id: string;

      @Column({ type: 'varchar', length: 255, nullable: false })
      email: string;

      @Column({ type: 'varchar', nullable: false, select: false }) 
      password: string;

      @CreateDateColumn()
      createdAt: Date;

      @UpdateDateColumn()
      updatedAt: Date;
    }