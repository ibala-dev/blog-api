import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

   async verifyToken(token: string) {
    try {
      const payload = await this.jwtService.verifyAsync(token);

      return payload;
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
  async validateUser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials').errorCode;
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials').errorCode;
    }
    const { password: _, ...result } = user;

    return result;
  }
  async login(user: any): Promise<{ access_token: string }> {
    const payload = {
      sub: user.id,
      name: user.name,
      email:user.email
    };

    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
