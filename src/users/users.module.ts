    import { Module } from '@nestjs/common';
    import { TypeOrmModule } from '@nestjs/typeorm';
    import { UsersService } from './users.service';
    import { User } from './entities/user.entity';
    // We don't need a controller for the /users endpoint directly

    @Module({
      imports: [TypeOrmModule.forFeature([User])],
      providers: [UsersService],
      exports: [UsersService],
       // Export UsersService to be used in the AuthModule
    })
    export class UsersModule {}