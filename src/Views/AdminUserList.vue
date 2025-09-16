<template>
  <div class="p-4">
    <el-card>
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-medium">User Management</h2>
      </div>

      <el-alert
        v-if="store.error"
        :title="store.error"
        type="error"
        class="mb-4"
        show-icon
      />

      <el-table
        :data="store.pageResponse?.records || []"
        v-loading="store.loading"
        stripe
        style="width: 100%"
      >
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column prop="username" label="Username" />
        <el-table-column prop="nickname" label="Nickname" />
        <el-table-column prop="gender" label="Gender" />
        <el-table-column prop="email" label="Email" />
        <el-table-column label="Status" width="160">
          <template #default="{ row }">
            <el-switch
              :model-value="row.status === 1"
              active-text="Enabled"
              inactive-text="Disabled"
              @change="() => toggleStatus(row)"
            />
          </template>
        </el-table-column>
        <el-table-column prop="avatar" label="Avatar" />
        <el-table-column prop="role" label="Role" />
        <el-table-column label="Actions" width="240">
          <template #default="{ row }">
            <el-button size="small" @click="openEdit(row)">Edit</el-button>
            <el-popconfirm
              title="Delete this user?"
              confirm-button-text="Delete"
              cancel-button-text="Cancel"
              @confirm="() => remove(row.id)"
            >
              <el-button size="small" type="danger">Delete</el-button>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>

      <div class="mt-4 flex justify-end">
        <el-pagination
          :current-page="store.page"
          :page-size="store.size"
          :total="store.pageResponse?.total || 0"
          layout="prev, pager, next, sizes, jumper"
          :page-sizes="[10, 20, 50, 100]"
          @current-change="onPageChange"
          @size-change="onSizeChange"
        />
      </div>
    </el-card>

    <el-dialog :model-value="editDialog" title="Edit User" @close="resetEdit">
      <el-form :model="editForm" label-width="100px" ref="formRef">
        <el-form-item label="Nickname">
          <el-input v-model="editForm.nickname" />
        </el-form-item>
        <el-form-item label="Email">
          <el-input v-model="editForm.email" />
        </el-form-item>
        <el-form-item label="Phone">
          <el-input v-model="editForm.phone" />
        </el-form-item>
        <el-form-item label="Role">
          <el-select v-model="editForm.role">
            <el-option label="Admin" value="ADMIN" />
            <el-option label="User" value="USER" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="resetEdit">Cancel</el-button>
        <el-button type="primary" @click="submitEdit">Save</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from "vue";
import { useAdminStore } from "../stores/admin"; // adjust path if needed
import { ProfileDTO } from "@/types/api";
import { ElMessage } from "element-plus";

const store = useAdminStore();

const editDialog = ref(false);
const editForm = ref<Partial<ProfileDTO>>({});
const formRef = ref();

onMounted(() => {
  store.fetchUser();
});

// If the store doesn't already watch page/size, keep this:
watch([() => store.page, () => store.size], () => {
  store.fetchUser();
});

function onPageChange(p: number) {
  store.page = p;
}

function onSizeChange(s: number) {
  store.size = s;
}

async function toggleStatus(row: any) {
  const newStatus = row.status === 1 ? 0 : 1;
  try {
    await store.statusUpdate(row.id, newStatus);
    ElMessage.success("Status updated");
  } catch (e: any) {
    ElMessage.error("Update failed: " + (e?.message || ""));
  }
}

function openEdit(row: any) {
  editForm.value = {
    id: row.id,
    nickname: row.nickname,
    email: row.email,
    phone: row.phone,
    role: row.role,
  };
  editDialog.value = true;
}

function resetEdit() {
  editDialog.value = false;
  editForm.value = {};
}

async function submitEdit() {
  if (!editForm.value.id) return;
  try {
    await store.editUser(
      editForm.value.id as number,
      editForm.value as ProfileDTO
    );
    ElMessage.success("Saved");
    resetEdit();
  } catch (e: any) {
    ElMessage.error("Save failed: " + (e?.message || ""));
  }
}

async function remove(id: number) {
  try {
    await store.removeUser(id);
    ElMessage.success("Deleted");
  } catch (e: any) {
    ElMessage.error("Delete failed: " + (e?.message || ""));
  }
}
</script>

<style scoped></style>
