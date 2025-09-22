    import { Controller, Post, Body, UseGuards, Request, HttpCode, HttpStatus } from '@nestjs/common';
    import { AuthService } from './auth.service';
    import { UsersService } from '../users/users.service';
    import { CreateUserDto } from '../users/dto/create-user.dto';
    import { LocalAuthGuard } from './local-auth.guard';

    @Controller('auth')
    export class AuthController {
      constructor(
        private readonly authService: AuthService,
        private readonly usersService: UsersService,
      ) {}

      @Post('register')
      async register(@Body() createUserDto: CreateUserDto) {
        return this.usersService.create(createUserDto);
      }

      @UseGuards(LocalAuthGuard) // This guard triggers the LocalStrategy
      @Post('login')
      @HttpCode(HttpStatus.OK)
      async login(@Request() req) {
        // req.user is populated by the LocalStrategy's validate() method
        return this.authService.login(req.user);
      }
    }