import { Resolver, Query, Args } from '@nestjs/graphql';
import { UsersService } from '../users.service';
import { User } from '../entities/user.entity';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';
import { CurrentUser } from '@common/decorators/current-user-decorator';
import { BloggerPage } from '../types/blogger-page.type';
import { GetAllBloggersDto } from '../dto/get-all-bloggers.dto';
import { Blogger } from '../types/blogger.type';

@Resolver(() => Blogger)
export class BloggersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Query(() => BloggerPage, { name: 'bloggers' })
  @UseGuards(JwtAuthGuard)
  getBloggers(
    @CurrentUser() user: User,
    @Args('filter', { nullable: true }) filter?: GetAllBloggersDto,
  ): Promise<BloggerPage> {
    return this.usersService.findBloggers(user.id, filter);
  }

  @Query(() => Blogger, { name: 'blogger' })
  @UseGuards(JwtAuthGuard)
  getBloggerByUsername(@Args('username') username: string): Promise<Blogger> {
    return this.usersService.findBlogger(username);
  }
}
