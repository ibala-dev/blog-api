import { Controller, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './local-auth.guard';
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
  ) {}
@UseGuards(LocalAuthGuard)
  @Post('login')
    @UseGuards(LocalAuthGuard)
  @Post('login')
  login(@Req() req:any) {
    return this.authService.login(req.user);
  }
}
