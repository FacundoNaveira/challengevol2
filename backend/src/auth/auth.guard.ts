import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const token = request.cookies?.['auth_token'];

    if (!token) {
      throw new UnauthorizedException('No has iniciado sesión');
    }

    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: 'super-secret-key-challenge',
      });
      // Assign payload to request
      (request as any).user = payload;
    } catch {
      throw new UnauthorizedException('Sesión expirada o inválida');
    }

    return true;
  }
}
