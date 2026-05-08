export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
  timestamp: number;
}

export interface PageData<T> {
  total: number;
  page: number;
  page_size?: number;
  items: T[];
}

export interface QueryParams {
  page?: number;
  limit?: number;
  keyword?: string;
  category_id?: number;
  year?: number;
}
