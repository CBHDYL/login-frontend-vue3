import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import Login from "../Views/Login.vue";
import Profile from "../Views/Profile.vue";
import Register from "../Views/Register.vue";
import AdminUserList from "../Views/AdminUserList.vue";

const routes: RouteRecordRaw[] = [
  {
    path: "/login",
    name: "Login",
    component: Login,
  },
  {
    path: "/profile",
    name: "Profile",
    component: Profile,
    meta: { requiresAuth: true },
  },
  {
    path: "/register",
    name: "Register",
    component: Register,
  },
  {
    path: "/users",
    name: "AdminUserList",
    component: AdminUserList,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
