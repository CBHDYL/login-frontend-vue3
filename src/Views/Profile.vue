<template>
  <div class="profile-container">
    <el-card class="profile-card" shadow="hover">
      <h1 class="mb-4 font-medium">Profile</h1>
      <el-form :model="profile" label-width="100px" v-if="profile">
        <el-form-item label="User ID">
          <span>{{ profile.id }}</span>
        </el-form-item>
        <el-form-item label="Username">
          <span>{{ profile.username }}</span>
        </el-form-item>
        <el-form-item label="Nickname">
          <span>{{ profile.nickname }}</span>
        </el-form-item>
        <el-form-item label="Avatar">
          <img
            :src="profile.avatar || defaultAvatar"
            class="avatar-preview"
            alt="User Avatar"
          />
        </el-form-item>
        <el-form-item label="Gender">
          <span>{{
            profile.gender === 0
              ? "Male"
              : profile.gender === 1
              ? "Female"
              : "Other"
          }}</span>
        </el-form-item>
        <el-form-item label="Email">
          <span>{{ profile.email }}</span>
        </el-form-item>
        <el-form-item label="Phone">
          <span>{{ profile.phone }}</span>
        </el-form-item>
        <el-form-item label="Status">
          <el-tag :type="profile.status === 1 ? 'success' : 'info'">
            {{ profile.status === 1 ? "ON" : "OFF" }}
          </el-tag>
        </el-form-item>
      </el-form>

      <div v-else class="loading">
        <el-skeleton :rows="4" />
      </div>

      <div class="actions">
        <el-button type="primary" @click="onEdit">Edit</el-button>
        <el-button @click="onLogout">Logout</el-button>
      </div>
    </el-card>
  </div>
  <el-dialog v-model="dialogVisible" title="Edit Profile" width="500px">
    <el-form :model="editForm" label-width="100px">
      <el-form-item label="Nickname">
        <el-input v-model="editForm.nickname" />
      </el-form-item>
      <el-form-item label="Avatar" prop="avatar">
        <el-upload
          action="http://localhost:8080/upload"
          name="file"
          :show-file-list="false"
          :on-success="(res:any) => (editForm.avatar = res.data)"
          list-type="picture-card"
        >
          <img v-if="editForm.avatar" :src="editForm.avatar" class="avatar" />
          <i v-else class="el-icon-plus"></i>
        </el-upload>
      </el-form-item>
      <el-form-item label="Gender">
        <el-select v-model="editForm.gender" placeholder="Select Gender">
          <el-option label="Male" :value="0" />
          <el-option label="Female" :value="1" />
        </el-select>
      </el-form-item>
      <el-form-item label="Email">
        <el-input v-model="editForm.email" />
      </el-form-item>
      <el-form-item label="Phone">
        <el-input v-model="editForm.phone" />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="dialogVisible = false">Cancel</el-button>
      <el-button type="primary" @click="onSave">Save</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { ElMessage } from "element-plus";
import { useUserStore } from "../stores/user";
import type { ProfileDTO } from "../types/api";
import { userService } from "../Services/user";

const defaultAvatar = "";

const router = useRouter();
const userStore = useUserStore();
const profile = ref<ProfileDTO | null>(null);
const dialogVisible = ref(false); // control dialog visibility

const editForm = ref<ProfileDTO>({
  id: 0,
  username: "",
  nickname: "",
  avatar: "",
  gender: 0,
  email: "",
  phone: "",
  status: 1,
  role: "",
});

function onEdit() {
  if (profile.value) {
    editForm.value = { ...profile.value }; // copy profile data to form
    dialogVisible.value = true;
  }
}

async function onSave() {
  try {
    await userService.updateProfile(editForm.value);
    profile.value = { ...editForm.value }; // update UI data
    dialogVisible.value = false;
    ElMessage.success("Profile updated!");
  } catch (err) {
    ElMessage.error("Update failed");
  }
}

onMounted(async () => {
  try {
    await userStore.fetchProfile();
    profile.value = userStore.profile;
  } catch (err: any) {
    ElMessage.error("Failed to load profile, please login again");
    userStore.logout();
    router.replace({ name: "Login" });
  }
});

function onLogout() {
  userStore.logout();
  router.replace({ name: "Login" });
}
</script>

<style scoped>
.profile-container {
  width: 1080px;
}
.profile-card {
  max-width: 480px;
  height: 600px;
  margin: 40px auto;
}
.actions {
  margin-top: 20px;
  text-align: right;
}
.loading {
  padding: 20px 0;
  text-align: center;
}
h1 {
  font-size: 36px;
}
</style>
