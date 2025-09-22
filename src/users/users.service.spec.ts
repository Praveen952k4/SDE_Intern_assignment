// 1️⃣ Mock bcrypt BEFORE importing the service
jest.mock('bcrypt', () => ({
  genSalt: jest.fn().mockResolvedValue('a-salt'),
  hash: jest.fn().mockResolvedValue('hashedPassword'),
}));

import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';

// 2️⃣ Mock TypeORM repository for User
type MockRepository<T = any> = Partial<Record<keyof Repository<T>, jest.Mock>>;

const createQueryBuilderMock = {
  where: jest.fn().mockReturnThis(),
  addSelect: jest.fn().mockReturnThis(),
  getOne: jest.fn(),
};

const createMockRepository = (): MockRepository<User> => ({
  create: jest.fn(),
  save: jest.fn(),
  createQueryBuilder: jest.fn(() => createQueryBuilderMock),
});

// 3️⃣ UsersService test suite
describe('UsersService', () => {
  let service: UsersService;
  let userRepository: MockRepository<User>;

  const mockUser: User = {
    id: 'user-uuid',
    email: 'test@example.com',
    password: 'hashedPassword',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: createMockRepository(),
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    userRepository = module.get<MockRepository<User>>(getRepositoryToken(User));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // 4️⃣ Test create() method
  describe('create()', () => {
    it('should create a user, hash the password, and return the user without the password', async () => {
      const createUserDto: CreateUserDto = {
        email: 'new@example.com',
        password: 'password123',
      };
      const { password, ...userResult } = mockUser; // Mimic the return value

      userRepository.create.mockReturnValue(mockUser);
      userRepository.save.mockResolvedValue(mockUser);

      const result = await service.create(createUserDto);

      expect(bcrypt.hash).toHaveBeenCalledWith(createUserDto.password, 'a-salt');
      expect(userRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({ email: createUserDto.email }),
      );
      expect(userRepository.save).toHaveBeenCalledWith(mockUser);
      expect(result).toEqual(userResult);
    });

    it('should throw a ConflictException if email already exists', async () => {
      const createUserDto: CreateUserDto = {
        email: 'test@example.com',
        password: 'password123',
      };
      userRepository.save.mockRejectedValue({ code: '23505' }); // Simulate unique constraint violation

      await expect(service.create(createUserDto)).rejects.toThrow(ConflictException);
    });
  });

  // 5️⃣ Test findOneByEmail() method
  describe('findOneByEmail()', () => {
    it('should find a user by email and return them with the password', async () => {
      const queryBuilder = userRepository.createQueryBuilder();
      (queryBuilder.getOne as jest.Mock).mockResolvedValue(mockUser);

      const result = await service.findOneByEmail(mockUser.email);

      expect(queryBuilder.where).toHaveBeenCalledWith(
        'user.email = :email',
        { email: mockUser.email },
      );
      expect(queryBuilder.addSelect).toHaveBeenCalledWith('user.password');
      expect(result).toEqual(mockUser);
    });
  });
});
