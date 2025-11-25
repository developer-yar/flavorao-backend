import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { StepsService } from './steps.service';
import { Step } from './entities/step.entity';
import { CreateStepInput } from './dto/create-step.input';
import { UpdateStepInput } from './dto/update-step.input';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@common/guards/jwt-auth.guard';

@Resolver(() => Step)
export class StepsResolver {
  constructor(private readonly stepsService: StepsService) {}

  @Mutation(() => Step)
  @UseGuards(JwtAuthGuard)
  createStep(@Args('createStepInput') createStepInput: CreateStepInput) {
    return this.stepsService.create(createStepInput);
  }

  @Query(() => [Step], { name: 'steps' })
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.stepsService.findAll();
  }

  @Query(() => Step, { name: 'step' })
  @UseGuards(JwtAuthGuard)
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.stepsService.findById(id);
  }

  @Mutation(() => Step)
  @UseGuards(JwtAuthGuard)
  updateStep(@Args('updateStepInput') updateStepInput: UpdateStepInput) {
    return this.stepsService.update(updateStepInput.id, updateStepInput);
  }

  @Mutation(() => Step)
  @UseGuards(JwtAuthGuard)
  removeStep(@Args('id', { type: () => Int }) id: number) {
    return this.stepsService.remove(id);
  }
}
