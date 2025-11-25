import { User } from '@modules/users/entities/user.entity';
import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

export const CurrentUser = createParamDecorator((_, context: ExecutionContext): User => {
  const ctx = GqlExecutionContext.create(context);
  const request = ctx.getContext().req;
  return request.user;
});
