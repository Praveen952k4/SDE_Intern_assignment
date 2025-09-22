import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';

const mockUser = {
  id: 'user-uuid',
  email: 'test@example.com',
  password: 'hashedPassword',
};

// Mock UsersService
const mockUsersService = {
  findOneByEmail: jest.fn().mockResolvedValue(mockUser),
};

// Mock JwtService
const mockJwtService = {
  sign: jest.fn().mockReturnValue('mock-jwt-token'),
};

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
        {
          provide: JwtService,
          useValue: mockJwtService,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('login()', () => {
    it('should return an access token', async () => {
      const userPayload = { id: mockUser.id, email: mockUser.email };
      const expectedResult = { access_token: 'mock-jwt-token' };

      const result = await service.login(userPayload);

      expect(mockJwtService.sign).toHaveBeenCalledWith({ sub: userPayload.id, email: userPayload.email });
      expect(result).toEqual(expectedResult);
    });
  });
});
