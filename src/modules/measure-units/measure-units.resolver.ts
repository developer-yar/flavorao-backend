import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { MeasureUnitsService } from './measure-units.service';
import { MeasureUnit } from './entities/measure-unit.entity';
import { CreateMeasureUnitInput } from './dto/create-measure-unit.input';
import { UpdateMeasureUnitInput } from './dto/update-measure-unit.input';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';

@Resolver(() => MeasureUnit)
export class MeasureUnitsResolver {
  constructor(private readonly measureUnitsService: MeasureUnitsService) {}

  @Mutation(() => MeasureUnit)
  @UseGuards(JwtAuthGuard)
  createMeasureUnit(
    @Args('createMeasureUnitInput') createMeasureUnitInput: CreateMeasureUnitInput,
  ) {
    return this.measureUnitsService.create(createMeasureUnitInput);
  }

  @Query(() => [MeasureUnit], { name: 'measureUnits' })
  findAll() {
    return this.measureUnitsService.findAll();
  }

  @Query(() => MeasureUnit, { name: 'measureUnit' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.measureUnitsService.findById(id);
  }

  @Mutation(() => MeasureUnit)
  @UseGuards(JwtAuthGuard)
  updateMeasureUnit(
    @Args('updateMeasureUnitInput') updateMeasureUnitInput: UpdateMeasureUnitInput,
  ) {
    return this.measureUnitsService.update(updateMeasureUnitInput.id, updateMeasureUnitInput);
  }

  @Mutation(() => MeasureUnit)
  @UseGuards(JwtAuthGuard)
  removeMeasureUnit(@Args('id', { type: () => Int }) id: number) {
    return this.measureUnitsService.remove(id);
  }
}
