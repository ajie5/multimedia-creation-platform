import { Request } from 'express';
import multer from 'multer';
import { AppError } from '../utils/app_error';

const storage = multer.memoryStorage();

function getMediaType(mimeType: string): 'image' | 'video' {
  if (mimeType.startsWith('image/')) {
    return 'image';
  }

  if (mimeType.startsWith('video/')) {
    return 'video';
  }

  throw new AppError(400, 1005, '仅支持图片或视频文件');
}

function fileFilter(_req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback): void {
  try {
    getMediaType(file.mimetype);
    cb(null, true);
  } catch (error) {
    cb(error as Error);
  }
}

export function mediaTypeFromMime(mimeType: string): 'image' | 'video' {
  return getMediaType(mimeType);
}

export function generateRemoteFilename(originalname: string): string {
  const extension = originalname.split('.').pop()?.toLowerCase() ?? 'bin';
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}.${extension}`;
}

export const uploadMiddleware = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 100 * 1024 * 1024
  }
});
