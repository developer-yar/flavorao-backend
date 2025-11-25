import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { MeatTypesService } from './meat-types.service';
import { MeatType } from './entities/meat-type.entity';
import { CreateMeatTypeInput } from './dto/create-meat-type.input';
import { UpdateMeatTypeInput } from './dto/update-meat-type.input';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';

@Resolver(() => MeatType)
export class MeatTypesResolver {
  constructor(private readonly meatTypesService: MeatTypesService) {}

  @Mutation(() => MeatType)
  @UseGuards(JwtAuthGuard)
  createMeatType(@Args('createMeatTypeInput') createMeatTypeInput: CreateMeatTypeInput) {
    return this.meatTypesService.create(createMeatTypeInput);
  }

  @Query(() => [MeatType], { name: 'meatTypes' })
  findAll() {
    return this.meatTypesService.findAll();
  }

  @Query(() => MeatType, { name: 'meatType' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.meatTypesService.findById(id);
  }

  @Mutation(() => MeatType)
  @UseGuards(JwtAuthGuard)
  updateMeatType(@Args('updateMeatTypeInput') updateMeatTypeInput: UpdateMeatTypeInput) {
    return this.meatTypesService.update(updateMeatTypeInput.id, updateMeatTypeInput);
  }

  @Mutation(() => MeatType)
  @UseGuards(JwtAuthGuard)
  removeMeatType(@Args('id', { type: () => Int }) id: number) {
    return this.meatTypesService.remove(id);
  }
}
