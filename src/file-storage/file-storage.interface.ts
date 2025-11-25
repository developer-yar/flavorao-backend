import { Readable } from 'stream';

export interface UploadResult {
  url: string;
  key?: string;
}

export interface IFileStorageService {
  getFileUrlFor(folder: string, filename: string): string;
  getFileUrl(key: string): string;
  upload(
    stream: Readable,
    folderPrefix: string,
    originalFilename: string,
    mimetype: string,
  ): Promise<UploadResult>;
  delete(keyOrUrl: string): Promise<void>;
  generatePresignedUploadUrl?(
    filename: string,
    mimetype: string,
    expiresSeconds?: number,
  ): Promise<{ url: string; key: string; fields?: any }>;
}
