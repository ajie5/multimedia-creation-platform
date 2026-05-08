export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: number,
    message: string
  ) {
    super(message);
  }
}
