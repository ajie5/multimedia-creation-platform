import { AppError } from '../utils/app_error';
import { createMedia } from '../repositories/media_repository';
import { mediaTypeFromMime, generateRemoteFilename } from '../middlewares/upload_middleware';
import { uploadToOSS } from '../utils/oss_client';

export async function saveUploadedMedia(userId: number, file?: Express.Multer.File) {
  if (!file) {
    throw new AppError(400, 1004, '请选择上传文件');
  }

  const type = mediaTypeFromMime(file.mimetype);
  const maxSize = type === 'image' ? 10 * 1024 * 1024 : 100 * 1024 * 1024;

  if (file.size > maxSize) {
    throw new AppError(400, 1006, type === 'image' ? '图片不能超过 10MB' : '视频不能超过 100MB');
  }

  const subDir = type === 'video' ? 'videos' : 'images';
  const remoteFilename = generateRemoteFilename(file.originalname);
  const remotePath = `/${subDir}/${remoteFilename}`;

  const url = await uploadToOSS(remotePath, file.buffer);

  return createMedia({
    userId,
    url,
    ossPath: remotePath,
    filename: file.originalname,
    mimeType: file.mimetype,
    size: file.size,
    type
  });
}
