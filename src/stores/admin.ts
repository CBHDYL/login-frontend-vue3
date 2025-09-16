import { defineStore } from "pinia";
import { adminService } from "../Services/admin";
import { PageResponse, ProfileDTO } from "@/types/api";
import { ref, watch } from "vue";

export const useAdminStore = defineStore("user", () => {
  const pageResponse = ref<PageResponse<ProfileDTO> | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);
  const page = ref<number>(1);
  const size = ref<number>(10);

  // Automatically refresh when page or size changes (could add debounce if needed)
  watch([page, size], () => {
    fetchUser();
  });

  async function fetchUser() {
    loading.value = true;
    error.value = null;
    try {
      const res = await adminService.listUsers(page.value, size.value);
      pageResponse.value = res;
    } catch (e: any) {
      error.value = e?.message || "Failed to fetch users";
    } finally {
      loading.value = false;
    }
  }

  async function statusUpdate(id: number, status: number) {
    error.value = null;
    try {
      await adminService.updateUserStatus(id, status);
      await fetchUser(); // refresh after update
    } catch (e: any) {
      error.value = e?.message || "Failed to update user status";
    }
  }

  async function editUser(id: number, profile: ProfileDTO) {
    error.value = null;
    try {
      await adminService.updateUser(id, profile);
      await fetchUser();
    } catch (e: any) {
      error.value = e?.message || "Failed to edit user";
    }
  }

  async function removeUser(id: number) {
    error.value = null;
    try {
      await adminService.deleteUser(id);
      await fetchUser();
    } catch (e: any) {
      error.value = e?.message || "Failed to delete user";
    }
  }

  return {
    // state
    pageResponse,
    loading,
    error,
    page,
    size,
    // actions
    fetchUser,
    statusUpdate,
    editUser,
    removeUser,
  };
});
