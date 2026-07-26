# Wheeler Universe · 当前项目交接

## 项目定位

Wheeler Universe 是 Wheeler Li（椰子）的沉浸式个人叙事网站。项目以海洋科学、人工智能和未来探索为叙事主线，通过三个连续场景呈现个人背景、工作方式、经历与项目实践。

## 页面状态

### Scene 01 · `/`

深空观测站首页。包含中文主标题、NORMAL / PETROV-LINE 模式、观测 HUD、CTA 和电影式转场。首页构图以 `src/assets/references/scene01-normal.png` 与 `scene01-petrov.png` 为视觉基准。

### Scene 02 · `/vessel`

Explorer Vessel 航行中的个人档案。Rocky 作为引导信号，叙事阶段包括：

- AI native generalist / Vibe Coding 爱好者
- AI 工作方式与常用工具
- 现场推进、团队协作与跨学科实践
- 上海海洋大学、物理海洋、CET-6 与 IELTS 7.0
- Experjectory 与 OriginSphere 项目
- Python、MATLAB、NetCDF、ERA5、React、Node.js、Supabase 等技能

Experjectory 与 OriginSphere 已配置为新标签页外链。页面使用自动轮播与底部阶段控制，背景音乐带有播放 / 暂停按钮。

### Scene 03 · `/tau-ceti-e`

TAU CETI-E 轨道档案与 Wheeler Mission Log。支持自动日志切换、手动控制、NORMAL / PETROV-LINE 转换及红色终幕效果。

## 技术结构

- `src/app/`：Next.js App Router 页面
- `src/components/scenes/`：三幕场景体验与叙事状态
- `src/components/ui/`：导航、转场、背景音乐控制
- `src/components/three/`：Three.js / React Three Fiber 可复用元素
- `src/config/`：主题、相机和动画配置
- `src/assets/references/`：概念图和视觉验收基准
- `public/`：场景 plate、Open Graph 封面和公开媒体资源

## 开发与验证

```bash
npm ci
npm run lint
npm run build
npm run dev
```

至少检查：

- `http://localhost:3000/`
- `http://localhost:3000/vessel`
- `http://localhost:3000/tau-ceti-e`

## 后续优先级

1. 在桌面、平板和手机视口完成三页视觉验收。
2. 继续优化 Scene 02 中 Rocky 的独立运动表现；现有 Rocky 属于场景 plate，参考视频仅用于动作设计，不直接嵌入网页。
3. 优化移动端导航、中文标题、项目外链和音乐控制的可用性。
4. 连接 GitHub 与 Vercel，完成正式 HTTPS 发布并验证三条线上路由。

## 安全与素材

不要提交 `.env`、API key、密码、登录凭证或未授权的音乐、图片和视频。公开仓库前应确认所有个人信息、第三方素材和项目链接都适合公开展示。
