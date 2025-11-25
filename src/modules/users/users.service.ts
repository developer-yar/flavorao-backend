import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { User } from './entities/user.entity';
import { FILE_STORAGE } from '@file-storage/file-storage.module';
import { UserPreview } from './types/user-preview.type';
import { UserProfile } from './types/user-profile.type';
import { CACHE_KEYS } from '@common/consts/cache-keys';
import { BloggerPage } from './types/blogger-page.type';
import { Blogger } from './types/blogger.type';
import { BLOGGERS_TYPE, GetAllBloggersDto } from './dto/get-all-bloggers.dto';
import { Follower } from '@modules/followers/entities/follower.entity';
import { IFileStorageService } from '@file-storage/file-storage.interface';
import { UploadedAvatar } from './types/uploaded-avatar.type';
import { FileUpload } from '@common/types/graphql-upload';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { RecipesService } from '@modules/recipes/recipes.service';
import { RecipeDraftsService } from '@modules/recipe-drafts/recipe-drafts.service';
import { NotesService } from '@modules/notes/notes.service';
import { FollowersService } from '@modules/followers/followers.service';
import { LikesService } from '@modules/likes/likes.service';
import { BookmarksService } from '@modules/bookmarks/bookmarks.service';
import { getPageArray } from '@common/helpers/get-page-array';
import { UserProfileStats } from './types/user-profile-stats.type';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly recipesService: RecipesService,
    private readonly recipeDraftsService: RecipeDraftsService,
    private readonly notesService: NotesService,
    private readonly followersService: FollowersService,
    private readonly bookmarksService: BookmarksService,
    private readonly likesService: LikesService,

    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
    @Inject(FILE_STORAGE) private readonly fileStorageService: IFileStorageService,
  ) {}

  async create(input: CreateUserDto) {
    const user = this.userRepository.create({
      surname: input.surname,
      name: input.name,
      avatarUrl: input.avatarUrl,
      userAuth: {
        email: input.email,
        username: input.username,
        passwordHash: input.passwordHash,
      },
    });
    const savedUser = await this.userRepository.save(user);

    return savedUser;
  }

  async findAll(): Promise<User[]> {
    const cacheKey = CACHE_KEYS.USERS;
    let users = await this.cacheManager.get<User[]>(cacheKey);
    if (!users) {
      users = await this.userRepository.find({ relations: ['userAuth'] });
      await this.cacheManager.set(cacheKey, users, 300);
    }
    return users;
  }

  async findById(id: number): Promise<User> {
    const cacheKey = `${CACHE_KEYS.USER_PREVIEW}${id}`;
    let user = await this.cacheManager.get<User>(cacheKey);
    if (!user) {
      user = await this.userRepository.findOne({ where: { id }, relations: ['userAuth'] });
      await this.cacheManager.set(cacheKey, user, 300);
    }
    return user;
  }

  async findBloggers(userId: number, input: GetAllBloggersDto): Promise<BloggerPage> {
    const { limit = 10, page = 1, bloggersType = BLOGGERS_TYPE.ALL } = input;
    const skip = (page - 1) * limit;

    const qb = this.userRepository
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.userAuth', 'auth')
      .leftJoinAndSelect('user.recipes', 'recipes')
      .leftJoinAndSelect('user.notes', 'notes')
      .leftJoinAndSelect('user.followers', 'followers')
      .leftJoinAndSelect('user.bookmarks', 'bookmarks');

    if (bloggersType === BLOGGERS_TYPE.FOLLOWED) {
      qb.where('followers.followerId = :userId', { userId });
    } else if (bloggersType === BLOGGERS_TYPE.UNFOLLOWED) {
      const subQuery = qb
        .subQuery()
        .select('follower.followeeId')
        .from(Follower, 'follower')
        .where('follower.followerId = :userId', { userId })
        .getQuery();

      qb.where(`user.id NOT IN ${subQuery}`);
    }

    const totalCount = await qb.getCount();
    const users = await qb.skip(skip).take(limit).getMany();

    const bloggers: Blogger[] = users.map((user) => ({
      id: user.id,
      fullName: `${user.name} ${user.surname}`,
      username: user.userAuth.username,
      avatarUrl: user.avatarUrl,
      isUserFollowing: user.followers.some((f) => f.followerId === userId),
      latestNote: user.notes.at(0)?.text ?? null,
      notes: user.notes,
      followersCount: user.followers.length,
      bookmarksCount: user.bookmarks.length,
      newRecipesCount: user.recipes.length,
    }));

    return getPageArray(bloggers, totalCount, page, limit);
  }

  async findBlogger(username: string): Promise<Blogger> {
    const user = await this.userRepository.findOne({
      where: { userAuth: { username } },
      relations: ['userAuth', 'recipes', 'notes', 'followers', 'bookmarks'],
    });

    if (!user) throw new NotFoundException('Blogger not found');

    const blogger: Blogger = {
      id: user.id,
      fullName: `${user.name} ${user.surname}`,
      username: user.userAuth.username,
      avatarUrl: user.avatarUrl,
      isUserFollowing: user.followers.some((follower) => follower.followerId === user.id),
      notes: user.notes,
      recipes: user.recipes,
      followersCount: user.followers.length,
      bookmarksCount: user.bookmarks.length,
      newRecipesCount: user.recipes.length,
    };

    return blogger;
  }

  async findUserProfileById(id: number): Promise<UserProfile> {
    const cacheKey = `${CACHE_KEYS.USER_PROFILE}${id}`;
    let user = await this.cacheManager.get<User>(cacheKey);
    if (!user) {
      user = await this.userRepository.findOne({
        where: { id },
        relations: ['userAuth'],
      });
      await this.cacheManager.set(cacheKey, user, 300);
    }

    const [
      recipeDraftsCount,
      recipesCount,
      notesCount,
      followersCount,
      bookmarksCount,
      likesCount,
    ] = await Promise.all([
      await this.recipeDraftsService.getRecipeDraftsCountByUserId(id),
      await this.recipesService.getRecipesCountByUserId(id),
      await this.notesService.getNotesCountByUserId(id),
      await this.followersService.getFollowersCountByUserId(id),
      await this.bookmarksService.getBookmarksCountByUserId(id),
      await this.likesService.getLikesCountByUserId(id),
    ]);

    const userProfile: UserProfile = {
      id: user.id,
      fullName: `${user.name} ${user.surname}`,
      username: user.userAuth.username,
      avatarUrl: user.avatarUrl,
      surname: user.surname,
      name: user.name,
      email: user.userAuth.email,
      stats: {
        recipeDraftsCount,
        recipesCount,
        notesCount,
        followersCount,
        bookmarksCount,
        likesCount,
      },
    };
    return userProfile;
  }

  async findUserPreviewById(id: number): Promise<UserPreview> {
    const cacheKey = `user_${id}`;
    let user = await this.cacheManager.get<User>(cacheKey);
    if (!user) {
      user = await this.userRepository.findOne({ where: { id }, relations: ['userAuth'] });
      await this.cacheManager.set(cacheKey, user, 300);
    }

    const userPreview: UserPreview = {
      id: user.id,
      fullName: `${user.name} ${user.surname}`,
      username: user.userAuth.username,
      avatarUrl: user.avatarUrl,
    };
    return userPreview;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { userAuth: { email } },
      relations: ['userAuth'],
    });
  }

  async findByUsername(username: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { userAuth: { username } },
      relations: ['userAuth'],
    });
  }

  async findByEmailOrUsername(login: string): Promise<User | null> {
    const user = (await this.findByEmail(login)) ?? (await this.findByUsername(login));
    return user;
  }

  async update(updateUserDto: UpdateUserDto) {
    const { id } = updateUserDto;
    await this.userRepository.update(id, updateUserDto);
    this.cacheManager.del(`user_${id}`);
    return this.findById(id);
  }

  async remove(id: number) {
    const user = await this.findById(id);
    await this.userRepository.delete(id);
    this.cacheManager.del(`user_${id}`);
    return user;
  }

  async getAvatarUrl(imageName: string): Promise<string> {
    if (!imageName) return null;
    return this.fileStorageService.getFileUrlFor('images/avatars', imageName);
  }

  async getFullName(name: string, surname: string): Promise<string> {
    return `${name} ${surname}`;
  }

  async uploadAvatar(userId: number, file: FileUpload): Promise<UploadedAvatar> {
    const { createReadStream, filename, mimetype } = file;

    const stream = createReadStream();

    const result = await this.fileStorageService.upload(
      stream,
      'images/avatars',
      filename,
      mimetype,
    );

    const { url, key } = result;

    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) throw new Error('User not found');

    if (user.avatarUrl) {
      try {
        await this.fileStorageService.delete(user.avatarUrl);
      } catch {}
    }

    await this.userRepository.update(userId, { avatarUrl: key });
    await this.cacheManager.del(`user_${userId}`);
    await this.cacheManager.del('users_all');

    return { key, url: await this.getAvatarUrl(key) };
  }
}
