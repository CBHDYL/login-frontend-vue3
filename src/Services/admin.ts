import { ProfileDTO, ApiResult, PageResponse } from "../types/api";
import { api } from "../utils/http";

export const adminService = {
  // Update user status (e.g., activate/deactivate)
  updateUserStatus: (id: number, status: number) =>
    api
      .patch<ApiResult<null>>(
        `/api/admin/users/${id}/status`,
        null, // body is empty
        { params: { status } } // send status via query param
      )
      .then((res) => res.data), // returns { code, msg, data: null }

  // Get paginated list of users
  listUsers: (page: number, size: number) =>
    api
      .get<ApiResult<PageResponse<ProfileDTO>>>("/api/admin/users", {
        params: { page, size },
      })
      .then((res) => res.data.data), // unwrap PageResponse from Result

  // Update user info
  updateUser: (id: number, profile: ProfileDTO) =>
    api
      .put<ApiResult<ProfileDTO>>(`/api/admin/users/${id}`, profile)
      .then((res) => res.data.data), // returns updated ProfileDTO

  // Delete user by ID
  deleteUser: (id: number) =>
    api
      .delete<ApiResult<void>>(`/api/admin/users/${id}`)
      .then((res) => res.data), // returns { code, msg, data: void }
};
