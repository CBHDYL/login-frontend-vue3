export interface LoginRequest {
  username: string;
  password: string;
}

export interface ApiResult<T> {
  code: number;
  msg: string;
  data: T;
}

export interface LoginResponse {
  token: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  nickname: string;
  gender: number;
  email: string;
  phone: string;
  avatar: string;
}

export interface ProfileDTO {
  id: number;
  username: string;
  nickname: string;
  status: number;
  gender: number;
  email: string;
  phone: string;
  avatar: string;
  role: string;
}

export interface PageRequest {
  page: number;
  size: number;
}
export interface PageResponse<T> {
  page: number;
  size: number;
  total: number;
  records: T[];
}
