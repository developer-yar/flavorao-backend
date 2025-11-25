import { ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { GqlExecutionContext } from '@nestjs/graphql';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  getRequest(context: ExecutionContext) {
    const ctx = GqlExecutionContext.create(context);
    return ctx.getContext().req;
  }

  handleRequest(err: Error, user, _: unknown, context: ExecutionContext) {
    if (err || !user) {
      throw new UnauthorizedException({
        message: 'Access token is invalid or expired',
        meta: { errorKey: 'TOKEN_EXPIRED' },
      });
    }
    return user;
  }
}
