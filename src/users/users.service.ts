    import { Injectable, ConflictException } from '@nestjs/common';
    import { InjectRepository } from '@nestjs/typeorm';
    import { Repository } from 'typeorm';
    import * as bcrypt from 'bcrypt';
    import { User } from './entities/user.entity';
    import { CreateUserDto } from './dto/create-user.dto';

    @Injectable()
    export class UsersService {
      constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
      ) {}

      /**
       * Creates a new user and hashes their password.
       * @param createUserDto - The data for the new user.
       * @returns The newly created user object (without password).
       * @throws ConflictException if the email is already in use.
       */
      async create(createUserDto: CreateUserDto): Promise<Omit<User, 'password'>> {
        const { email, password } = createUserDto;

        // Hash the password
        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = this.userRepository.create({
          email,
          password: hashedPassword,
        });

        try {
          const savedUser = await this.userRepository.save(user);
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { password, ...result } = savedUser; // Exclude password from the returned object
          return result;
        } catch (error) {
          // Catch potential unique constraint violation
          if (error.code === '23505') {
            throw new ConflictException('Email already exists');
          }
          throw error;
        }
      }

      async findOneByEmail(email: string): Promise<User | null> {
  return this.userRepository
    .createQueryBuilder('user')
    .where('user.email = :email', { email })
    .addSelect('user.password') // include password explicitly
    .getOne();
}

    }
    
