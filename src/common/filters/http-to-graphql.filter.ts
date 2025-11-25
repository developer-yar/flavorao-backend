import { Catch, HttpException, HttpStatus } from '@nestjs/common';
import { GqlExceptionFilter } from '@nestjs/graphql';
import { GraphQLError } from 'graphql';

type Response = {
  message: string;
  meta?: Meta;
};

type Meta = Partial<{
  errorKey: string;
  field: string;
  details: string;
}>;

@Catch(HttpException)
export class HttpToGqlFilter implements GqlExceptionFilter {
  catch(exception: HttpException) {
    const res = exception.getResponse() as Response;

    const payload = typeof res === 'string' ? { message: res } : res;

    const codeMap: Record<number, string> = {
      [HttpStatus.BAD_REQUEST]: 'BAD_USER_INPUT',
      [HttpStatus.UNAUTHORIZED]: 'UNAUTHENTICATED',
      [HttpStatus.FORBIDDEN]: 'FORBIDDEN',
      [HttpStatus.NOT_FOUND]: 'NOT_FOUND',
      [HttpStatus.CONFLICT]: 'CONFLICT',
      [HttpStatus.INTERNAL_SERVER_ERROR]: 'INTERNAL_SERVER_ERROR',
    };

    return new GraphQLError(payload.message ?? exception.message, {
      extensions: {
        code: codeMap[exception.getStatus()] ?? 'INTERNAL_SERVER_ERROR',
        status: exception.getStatus(),
        ...(payload.meta && Object.keys(payload.meta).length ? { meta: payload.meta } : {}),
      },
    });
  }
}
