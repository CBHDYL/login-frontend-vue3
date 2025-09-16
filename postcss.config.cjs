// postcss.config.cjs
module.exports = {
  plugins: {
    // 用新的包名来加载 Tailwind 的 PostCSS 插件
    "@tailwindcss/postcss": {},
    // 保留 Autoprefixer
    autoprefixer: {},
  },
};
