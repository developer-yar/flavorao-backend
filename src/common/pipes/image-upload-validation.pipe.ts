import { FileUpload } from '@common/types/graphql-upload';
import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class ImageUploadValidationPipe implements PipeTransform {
  private readonly ALLOWED_MIME_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];

  async transform(value: Promise<FileUpload> | FileUpload) {
    const file: FileUpload = value instanceof Promise ? await value : value;

    if (!file || typeof file.createReadStream !== 'function') {
      return value;
    }

    const { mimetype, filename } = file;

    const cleanMime = mimetype?.split(';')[0]?.trim().toLowerCase();

    if (!cleanMime || !this.ALLOWED_MIME_TYPES.includes(cleanMime)) {
      const ext = filename?.toLowerCase().split('.').pop();

      if (ext && ['jpg', 'jpeg', 'png', 'webp'].includes(ext)) {
        return file;
      }

      throw new BadRequestException(
        `Неподдерживаемый тип файла: "${cleanMime || 'unknown'}". Разрешены только PNG, JPEG, WebP`,
      );
    }

    return file;
  }
}
