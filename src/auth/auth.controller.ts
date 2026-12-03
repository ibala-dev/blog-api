import { Controller,Post,Body } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authservice:AuthService){}
    @Post()
    login(@Body() loginbody: LoginDto){
        this.authservice.login(loginbody.email,loginbody.password)
    }
}
