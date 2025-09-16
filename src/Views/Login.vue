<template>
  <div class="h-32"></div>
  <div
    class="login-container flex items-center justify-center bg-gradient-to-br"
  >
    <el-card class="w-full max-w-md p-8 shadow-lg rounded-lg bg-white">
      <h1 class="mb-4 font-medium">Login</h1>
      <div class="mt-4 mb-4 text-center">
        <span>Don’t have an account?</span>
        <router-link to="/register" class="text-blue-500 hover:underline ml-1">
          Register an Account
        </router-link>
      </div>

      <el-form :model="form" :rules="rules" ref="loginForm">
        <el-form-item prop="username">
          <el-input v-model="form.username" placeholder="Username"></el-input>
        </el-form-item>

        <el-form-item prop="password">
          <el-input
            v-model="form.password"
            type="password"
            placeholder="Password"
          ></el-input>
        </el-form-item>
        <el-checkbox>Remember your password</el-checkbox>
        <el-form-item>
          <el-button type="primary" @click="onSubmit">Login</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { ElMessage, ElCheckbox, ElCard } from "element-plus";
import type { FormInstance } from "element-plus";
import type { LoginRequest } from "../types/api";
import { useUserStore } from "../stores/user";

const router = useRouter();
const userStore = useUserStore();
const loginForm = ref<FormInstance>();

const form = ref<LoginRequest>({
  username: "",
  password: "",
});

const rules = {
  username: [
    { required: true, message: "Please enter your username", trigger: "blur" },
  ],
  password: [
    { required: true, message: "Please enter your password", trigger: "blur" },
  ],
};

async function onSubmit() {
  loginForm.value?.validate(async (valid) => {
    if (!valid) return;
    try {
      await userStore.login(form.value);
      const profile = userStore.profile;
      if (!profile) {
        ElMessage.error("Login failed");
        return;
      }
      if (profile.role.toUpperCase() === "ADMIN") {
        router.push({ name: "AdminUserList" });
      } else {
        console.log(profile.role);
        router.push({ name: "Profile" });
      }
    } catch (err: any) {
      ElMessage.error(err.response?.data?.message || "Login unsuccessful");
    }
  });
}
</script>
<style scoped>
.login-container {
  width: 1080px;
}
body {
  background-color: aliceblue;
}
</style>
