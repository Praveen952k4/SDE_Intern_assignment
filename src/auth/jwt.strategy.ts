    import { ExtractJwt, Strategy } from 'passport-jwt';
    import { PassportStrategy } from '@nestjs/passport';
    import { Injectable } from '@nestjs/common';
    import { ConfigService } from '@nestjs/config';

    @Injectable()
    export class JwtStrategy extends PassportStrategy(Strategy) {
      constructor(private configService: ConfigService) {
        super({
          jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
          ignoreExpiration: false,
          secretOrKey: configService.get<string>('JWT_SECRET') || 'default_secret',
        });
      }

      // Passport automatically verifies the token signature and expiration for us.
      // This method is called only if the token is valid.
      // It decodes the token and passes the payload to us.
      async validate(payload: any) {
        // The payload is what we put into the token in auth.service.ts
        return { id: payload.sub, email: payload.email };
      }
    }