import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { GarnishTypesService } from './garnish-types.service';
import { GarnishType } from './entities/garnish-type.entity';
import { CreateGarnishTypeInput } from './dto/create-garnish-type.input';
import { UpdateGarnishTypeInput } from './dto/update-garnish-type.input';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';

@Resolver(() => GarnishType)
export class GarnishTypesResolver {
  constructor(private readonly garnishTypesService: GarnishTypesService) {}

  @Mutation(() => GarnishType)
  @UseGuards(JwtAuthGuard)
  createGarnishType(
    @Args('createGarnishTypeInput') createGarnishTypeInput: CreateGarnishTypeInput,
  ) {
    return this.garnishTypesService.create(createGarnishTypeInput);
  }

  @Query(() => [GarnishType], { name: 'garnishTypes' })
  findAll() {
    return this.garnishTypesService.findAll();
  }

  @Query(() => GarnishType, { name: 'garnishType' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.garnishTypesService.findById(id);
  }

  @Mutation(() => GarnishType)
  @UseGuards(JwtAuthGuard)
  updateGarnishType(
    @Args('updateGarnishTypeInput') updateGarnishTypeInput: UpdateGarnishTypeInput,
  ) {
    return this.garnishTypesService.update(updateGarnishTypeInput.id, updateGarnishTypeInput);
  }

  @Mutation(() => GarnishType)
  @UseGuards(JwtAuthGuard)
  removeGarnishType(@Args('id', { type: () => Int }) id: number) {
    return this.garnishTypesService.remove(id);
  }
}
