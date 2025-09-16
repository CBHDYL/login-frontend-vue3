import { createApp } from "vue";
import "./style.css";
import elementPlus from "element-plus";
import "element-plus/dist/index.css";
import * as ElementPlusIconsVue from "@element-plus/icons-vue";
import router from "./router";
import App from "./App.vue";
import { createPinia } from "pinia";
import "./index.css";
import { api } from "./utils/http";
import { useUserStore } from "./stores/user";

const app = createApp(App);
const pinia = createPinia();

app.use(elementPlus);
app.use(pinia);
app.use(router);

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}

// main.ts
const token = localStorage.getItem("token");
if (token) {
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  const userStore = useUserStore();
  try {
    await userStore.fetchProfile();
  } catch {
    userStore.token = "";
    router.replace({ name: "Login" });
  }
}

// router.ts
router.beforeEach((to, from, next) => {
  const userStore = useUserStore();
  if (to.meta.requiresAuth && !userStore.token) {
    return next({ name: "Login" });
  }
  next();
});
app.mount("#app");
