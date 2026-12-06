import { CanActivate,ExecutionContext,Injectable,UnauthorizedException } from "@nestjs/common";
@Injectable()
export class AuthenticateGuard implements CanActivate {
async canActivate(context: ExecutionContext) {
        const request = context.switchToHttp().getRequest()
        const header = request.headers.authorization;
        if (!header) {
        throw new UnauthorizedException('Authorization header missing');
         }
         const [type, token] = header.split(' ');
        if (type !== 'Bearer' || !token) {
        throw new UnauthorizedException('Invalid authorization header')
}
        return request.isAuthenticated();
}
}