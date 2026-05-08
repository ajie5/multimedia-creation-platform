import { Request, Response, NextFunction } from 'express';
import { success } from '../utils/response';
import { submitContact, getContactMessages, markAsRead, deleteMessage } from '../services/contact_service';

export async function submitContactController(req: Request, res: Response, next: NextFunction) {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      res.status(400).json({ code: 400, message: '所有字段必填', data: {} });
      return;
    }

    const result = await submitContact({ name, email, message });
    res.status(201).json(success(result, '留言已发送'));
  } catch (error) {
    next(error);
  }
}

export async function listContactMessagesController(req: Request, res: Response, next: NextFunction) {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const result = await getContactMessages(page, limit);
    res.json(success(result));
  } catch (error) {
    next(error);
  }
}

export async function markMessageReadController(req: Request, res: Response, next: NextFunction) {
  try {
    await markAsRead(Number(req.params.id));
    res.json(success(null, '已标记为已读'));
  } catch (error) {
    next(error);
  }
}

export async function deleteMessageController(req: Request, res: Response, next: NextFunction) {
  try {
    await deleteMessage(Number(req.params.id));
    res.json(success(null, '留言已删除'));
  } catch (error) {
    next(error);
  }
}
