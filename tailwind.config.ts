import type { Config } from "tailwindcss";

const config: Config = {
  // 扫描路径：告诉 Tailwind 哪些文件可能出现类名
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // 示例：把 primary 映射到 Element Plus 的主色
        primary: "var(--el-color-primary)",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [
    // 如需插件，在这里直接导入
    // require('@tailwindcss/forms'),
  ],
};

export default config;
