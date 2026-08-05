# Seelyn 官网项目记忆

## 技术栈
- Next.js 16 (App Router) + React 19 + Tailwind v4 + shadcn 风格组件（@base-ui/react）
- 页面源码在 `src/`，官网文案在 `网站文案.md`；首页由 Navbar/Hero/Problems/Features/Workflow/WhySeelyn/Audience/CTA/Footer 等 section 组件组成。
- 开发预览：`npm run dev` → http://localhost:3000

## 部署约定（GitHub Pages）
- 仓库：`AX1202/seelyn`（公开，项目页），线上 https://ax1202.github.io/seelyn/
- 仅部署构建产物：先 `npm run build` 静态导出到 `out/`，再把 `out/` 推到该仓库 main 分支；**源码不进 GitHub**。
- `next.config.ts` 需 `output:'export'`、`images.unoptimized`、`basePath:'/seelyn'`、`trailingSlash:true`，并手动补 `out/.nojekyll`（否则 Jekyll 忽略 `_next`）。
- 后续更新：`npm run build` → `cd out && git add -A && git commit && git push`（out/ 已 git init 并连远程）。
