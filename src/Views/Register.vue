<template>
  <div class="h-32"></div>
  <div class="register-container flex items-center justify-center">
    <el-card class="w-full max-w-md p-8 shadow-lg rounded-lg bg-white">
      <h1 class="mb-4 font-medium">Register</h1>

      <el-form :model="form" :rules="rules" ref="registerForm">
        <el-form-item label="Username" prop="username">
          <el-input v-model="form.username" placeholder="Username" />
        </el-form-item>

        <el-form-item label="Password" prop="password">
          <el-input
            v-model="form.password"
            type="password"
            placeholder="Password"
          />
        </el-form-item>

        <el-form-item label="Nickname" prop="nickname">
          <el-input v-model="form.nickname" placeholder="Nickname" />
        </el-form-item>

        <el-form-item label="Gender" prop="gender">
          <el-select v-model="form.gender" placeholder="Select Gender">
            <el-option label="Male" :value="0" />
            <el-option label="Female" :value="1" />
            <el-option label="Other" :value="-1" />
          </el-select>
        </el-form-item>

        <el-form-item label="Email" prop="email">
          <el-input v-model="form.email" placeholder="Email" />
        </el-form-item>

        <el-form-item label="Phone" prop="phone">
          <el-input v-model="form.phone" placeholder="Phone" />
        </el-form-item>

        <el-form-item label="Avatar" prop="avatar">
          <el-upload
            action="http://localhost:8080/upload"
            name="file"
            :show-file-list="false"
            :on-success="(res:any) => (form.avatar = res.data)"
            list-type="picture-card"
          >
            <img v-if="form.avatar" :src="form.avatar" class="avatar" />
            <i v-else class="el-icon-plus"></i>
          </el-upload>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="onSubmit">Register</el-button>
        </el-form-item>
      </el-form>

      <div class="mt-4 text-center">
        <router-link to="/login">Already have an account? Login</router-link>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { ElMessage } from "element-plus";
import type { FormInstance } from "element-plus";
import type { RegisterRequest } from "../types/api";
import { userService } from "../Services/user";

const router = useRouter();
const registerForm = ref<FormInstance>();

const form = ref<RegisterRequest>({
  username: "",
  password: "",
  nickname: "",
  gender: -1,
  email: "",
  phone: "",
  avatar: "",
});

const rules = {
  username: [
    { required: true, message: "Please enter your username", trigger: "blur" },
  ],
  password: [
    { required: true, message: "Please enter your password", trigger: "blur" },
  ],
  nickname: [
    { required: false, message: "Please enter your nickname", trigger: "blur" },
  ],
  gender: [
    { required: false, message: "Please select your gender", trigger: "blur" },
  ],
  email: [
    { required: true, message: "Please enter your email", trigger: "blur" },
  ],
  phone: [
    {
      required: false,
      message: "Please enter your phone number",
      trigger: "blur",
    },
  ],
};

async function onSubmit() {
  try {
    // 1. Validate form
    await registerForm.value!.validate();

    // 2. Call register API (backend returns plain response)
    await userService.register(form.value);
    ElMessage.success("Registration successful!");

    // 3. Redirect to login page
    router.push({ name: "Login" });
  } catch (err: any) {
    // 409: Username already exists
    if (err.response?.status === 409) {
      ElMessage.error(err.response.data);
    } else {
      ElMessage.error(
        err.response?.data || err.message || "Registration failed"
      );
    }
  }
}
</script>

<style scoped>
.register-container {
  width: 1080px;
}
h1 {
  font-size: 36px;
}
body {
  background-color: aliceblue;
}
</style>
