import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';

// Mock AuthService
const mockAuthService = {
  login: jest.fn().mockResolvedValue({ access_token: 'mock-token' }),
};

// Mock UsersService
const mockUsersService = {
  create: jest.fn().mockResolvedValue({ id: 'a-uuid', email: 'test@example.com' }),
};

describe('AuthController', () => {
  let controller: AuthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: mockAuthService,
        },
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('register', () => {
    it('should call usersService.create and return a new user', async () => {
      const createUserDto = { email: 'test@example.com', password: 'password123' };
      await controller.register(createUserDto);
      expect(mockUsersService.create).toHaveBeenCalledWith(createUserDto);
    });
  });

  describe('login', () => {
    it('should call authService.login and return an access token', async () => {
      const req = { user: { id: 'a-uuid', email: 'test@example.com' } };
      await controller.login(req);
      expect(mockAuthService.login).toHaveBeenCalledWith(req.user);
    });
  });
});
