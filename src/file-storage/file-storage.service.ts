import { Injectable, Logger } from '@nestjs/common';
import { IFileStorageService, UploadResult } from './file-storage.interface';
import { Readable } from 'stream';
import { createWriteStream, existsSync, mkdirSync } from 'fs';
import { promises as fsPromises } from 'fs';
import { join, extname, resolve, relative } from 'path';
import { v4 as uuidv4 } from 'uuid';
import { ConfigService } from '@nestjs/config';
import { pipeline } from 'stream/promises';
import { dirname } from 'path';

const logger = new Logger('FileStorageService');

@Injectable()
export class FileStorageService implements IFileStorageService {
  private readonly backendUrl: string;
  private readonly uploadPath: string;
  private readonly localUploadPath: string;
  private readonly fileBaseUrl: string;

  constructor(private readonly configService: ConfigService) {
    this.backendUrl = this.configService.getOrThrow<string>('backend_url');
    this.uploadPath = this.configService.getOrThrow<string>('files.path');
    this.fileBaseUrl = this.configService.getOrThrow<string>('files.prefix') || '';

    this.localUploadPath = resolve(process.cwd(), this.uploadPath);

    if (!existsSync(this.localUploadPath)) {
      mkdirSync(this.localUploadPath, { recursive: true });
    }
  }

  getFileUrl(key: string): string {
    if (!key) return '';

    const safeKey = this.normalizeKey(key);

    const base = this.backendUrl.replace(/\/+$/, '');
    const prefix = (this.fileBaseUrl || '').replace(/^\/+|\/+$/g, '');

    const encoded = safeKey
      .split('/')
      .map((seg) => encodeURIComponent(seg))
      .join('/');

    if (prefix) {
      return `${base}/${prefix}/${encoded}`;
    } else {
      return `${base}/${encoded}`;
    }
  }

  async delete(keyOrUrl: string): Promise<void> {
    if (!keyOrUrl) return;

    const key = this.extractKeyFromUrlOrKey(keyOrUrl);
    if (!key) return;

    const filepath = resolve(this.localUploadPath, key);
    const relativePath = relative(this.localUploadPath, filepath);
    if (relativePath.startsWith('..') || resolve('/', relativePath) === filepath) {
      logger.warn(`Attempt to delete file outside upload dir: ${keyOrUrl}`);
      return;
    }

    try {
      await fsPromises.unlink(filepath);
      logger.verbose(`File deleted: ${filepath}`);
    } catch (err: any) {
      if (err.code === 'ENOENT') {
        logger.verbose(`File not found during delete (ignored): ${filepath}`);
        return;
      }
      logger.error(`Failed to delete file ${filepath}: ${err?.message ?? err}`);
      throw err;
    }
  }

  async upload(
    stream: Readable,
    folderPrefix: string,
    originalFilename: string,
    mimetype: string,
  ): Promise<UploadResult> {
    const ext = extname(originalFilename);
    const uniqueName = `${uuidv4()}${ext}`;

    const cleanPrefix = folderPrefix.replace(/^\/+|\/+$/g, '');
    const key = cleanPrefix ? `${cleanPrefix}/${uniqueName}` : uniqueName;

    const filepath = resolve(this.localUploadPath, key);

    await fsPromises.mkdir(dirname(filepath), { recursive: true });

    await pipeline(stream, createWriteStream(filepath));

    const url = this.getFileUrl(key);
    return { url, key };
  }

  private normalizeKey(raw: string): string {
    if (!raw) return raw;
    let key = raw.replace(/^\/+/, '');

    key = key
      .split('/')
      .filter((seg) => seg !== '..')
      .join('/');
    return key;
  }

  private extractKeyFromUrlOrKey(raw: string): string | null {
    if (!raw) return null;

    try {
      const maybeUrl = new URL(raw);
      const base = this.backendUrl.replace(/\/+$/, '');

      const backendOrigin = new URL(base).origin;
      if (maybeUrl.origin === backendOrigin) {
        let pathname = maybeUrl.pathname.replace(/^\/+/, '');
        const prefix = (this.fileBaseUrl || '').replace(/^\/+|\/+$/g, '');
        if (prefix && pathname.startsWith(prefix)) {
          pathname = pathname.slice(prefix.length).replace(/^\/+/, '');
        }
        return this.normalizeKey(pathname);
      }
    } catch {}

    return this.normalizeKey(raw);
  }

  getFileUrlFor(folder: string, filename: string): string {
    if (!filename) return '';

    const safeFolder = (folder || '').replace(/^\/+|\/+$/g, '');

    const safeFilename =
      filename
        .replace(/^\/+|\/+$/g, '')
        .split('/')
        .filter(Boolean)
        .pop() ?? '';

    const FILE_NAME_RE = /^[a-zA-Z0-9._-]+$/;
    if (!FILE_NAME_RE.test(safeFilename)) {
      throw new Error('Invalid file name');
    }

    const key = safeFolder ? `${safeFolder}/${safeFilename}` : safeFilename;
    return this.getFileUrl(key);
  }
}
