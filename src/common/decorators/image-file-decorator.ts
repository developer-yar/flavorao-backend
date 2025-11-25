import { applyDecorators, UsePipes } from '@nestjs/common';
import { ImageUploadValidationPipe } from '@common/pipes/image-upload-validation.pipe';

export function ImageFile() {
  return applyDecorators(UsePipes(new ImageUploadValidationPipe()));
}
