import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  ProfileDTO,
  ApiResult,
} from "../types/api";
import { api } from "../utils/http";

export const userService = {
  // Register a new user (backend returns Result<void>)
  register: (p: RegisterRequest) =>
    api.post<ApiResult<void>>("/api/users/register", p).then(() => {}),

  // User login (backend returns Result<LoginResponse>)
  login: (p: LoginRequest) =>
    api
      .post<ApiResult<LoginResponse>>("/api/users/login", p)
      .then((res) => res.data.data.token),

  // Get current user profile (backend returns Result<ProfileDTO>)
  getProfile: () =>
    api
      .get<ApiResult<ProfileDTO>>("/api/users/profile")
      .then((res) => res.data.data),

  // Logout user (backend returns Result<void>)
  logout: () => api.post<ApiResult<void>>("/api/users/logout"),

  // Update current user profile
  updateProfile: (profile: ProfileDTO) =>
    api.post<ApiResult<void>>("/api/users/profile", profile).then(() => {}),
};
