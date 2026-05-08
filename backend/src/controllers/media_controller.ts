import { Response } from 'express';
import { AuthenticatedRequest } from '../types/express';
import { saveUploadedMedia } from '../services/media_service';
import { success } from '../utils/response';
import { AppError } from '../utils/app_error';

export async function uploadMediaController(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (!req.user) {
    throw new AppError(401, 401, '未授权');
  }

  res.status(201).json(success(await saveUploadedMedia(req.user.userId, req.file), '上传成功', 201));
}
