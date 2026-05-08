import rateLimit from 'express-rate-limit';

export const loginRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    code: 1009,
    message: '频率限制，请稍后重试',
    data: {},
    timestamp: Date.now()
  }
});
