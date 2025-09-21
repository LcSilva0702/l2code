import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import 'dotenv/config'


@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const apiKey = request.headers['x-api-key'];
    if (apiKey && apiKey === process.env.API_KEY) {
      return true;
    }
    throw new UnauthorizedException('Chave API inválida');
  }
}
