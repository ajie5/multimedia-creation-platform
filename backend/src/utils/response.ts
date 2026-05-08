export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
  timestamp: number;
}

export function success<T>(data: T, message = 'success', code = 200): ApiResponse<T> {
  return {
    code,
    message,
    data,
    timestamp: Date.now()
  };
}
