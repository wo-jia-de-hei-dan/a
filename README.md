# NNEZ2427 · 原版生存服务器官网

一个纯静态、零依赖、加载极快、暗色电影感的 Minecraft 服务器宣传网站。
完全使用原生 HTML / CSS / JavaScript 编写，无任何外部框架或 CDN，开箱即用。

## ✨ 特性

- **暗色现代电影感** UI，融入 Minecraft 草方块绿色调
- **Lenis 平滑滚动**：阻尼惯性滚动，所有交互丝滑流畅
- **GSAP ScrollTrigger**：scroll-driven 动画系统，section 进场 clip-path 裁切揭示
- **Split Text 逐行逐词动画**：标题文字被拆分后逐行/逐词浮现
- **丰富动画**：Canvas 粒子背景、磁性按钮、卡片光效、双向跑马灯、数字递增、Hero 视差
- **实时运行计时器**：自 2026-01-01 起精确到秒的天/时/分/秒跳动
- **完全响应式** + **触摸屏适配**（手机 / 平板 / 桌面）
- **一键复制**服务器地址、备用 IPv6 与 QQ 群号
- **零依赖打包**（Lenis/GSAP 从 CDN 加载，本地仅 ~50KB），尊重 `prefers-reduced-motion`
- 内置 GitHub Pages 自动部署工作流

## 📁 目录结构

```
.
├── index.html              # 页面结构
├── css/style.css           # 样式与动画
├── js/main.js              # 交互逻辑（粒子/滚动/复制/计时等）
├── assets/
│   ├── favicon.ico         # 浏览器标签图标（草方块）
│   └── grass-icon.png      # Apple Touch 图标
├── .nojekyll               # 关闭 Jekyll 处理
└── .github/workflows/deploy.yml  # GitHub Pages 自动部署
```

## 🚀 部署到 GitHub Pages

1. 新建一个 GitHub 仓库，把本目录所有文件推上去：
   ```bash
   git init
   git add .
   git commit -m "init: NNEZ2427 site"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/<仓库名>.git
   git push -u origin main
   ```
2. 打开仓库 **Settings → Pages**，在 **Build and deployment** 处把 **Source** 选为 **GitHub Actions**。
3. 推送后会自动构建部署，几分钟后即可通过 `https://<你的用户名>.github.io/<仓库名>/` 访问。

> 也可以直接把 Source 设为 `Deploy from a branch → main / root`，因为本站是纯静态文件，同样可用（已附 `.nojekyll`）。

## 🖥️ 本地预览

直接用浏览器打开 `index.html` 即可；或启动本地服务器：

```bash
# Python
python -m http.server 8080
# 然后访问 http://localhost:8080
```

## 📌 服务器信息

| 项目 | 地址 / 内容 |
| --- | --- |
| 生存服 | `110.42.33.89`（原版困难 · 无传送） |
| 生存服备用 | `240E:F7:A020:203::9:1a7`（IPv6 备用地址） |
| 网盘 | `110.42.111.49:2427`（资源 / 地图存档） |
| QQ 群 | `902944189`（进群申请白名单） |
| 服务器 CPU | Intel Core i9-14900KF |
| 托管平台 | 雨云 RainYun |
| 计时起始 | 2026-01-01（页面实时跳动） |

---

本站与 Mojang / Microsoft 无官方关联，仅为 NNEZ2427 公益服务器宣传用途。
