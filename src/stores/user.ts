import { defineStore } from "pinia";
import { userService } from "../Services/user";
import { LoginRequest, ProfileDTO } from "@/types/api";
import { ref } from "vue";

export const useUserStore = defineStore("user", () => {
  const token = ref<string>(localStorage.getItem("token") || "");
  const profile = ref<ProfileDTO | null>(null);

  async function login(payload: LoginRequest) {
    const newToken = await userService.login(payload);

    token.value = newToken;
    localStorage.setItem("token", newToken);
    await fetchProfile();
  }

  async function fetchProfile() {
    profile.value = await userService.getProfile();
  }

  async function logout() {
    token.value = "";
    profile.value = null;
    localStorage.removeItem("token");
  }

  return { token, profile, login, fetchProfile, logout };
});
