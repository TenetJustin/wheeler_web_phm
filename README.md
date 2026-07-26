# Wheeler Universe

Wheeler Universe 是一个以“海洋科学 → 人工智能 → 未来探索”为主线的沉浸式个人叙事网站。它把个人介绍、项目经历与探索者视角组织成一段三幕式的深空航行：访客不是在浏览一份静态简历，而是在观测站、飞船和未知星球之间逐步认识 Wheeler。

## 体验路线

- `/`：Scene 01 · 宇宙观测站
  - 中文主视觉与深空观测 HUD
  - NORMAL / PETROV-LINE 双模式切换
  - 观测站、飞船、行星和电影式出发转场
- `/vessel`：Scene 02 · Explorer Vessel
  - Rocky 引导的身份、使命、工具、经历、教育、项目和技能叙事
  - 自动轮播与底部阶段控制
  - Experjectory 与 OriginSphere 项目外链
  - 全站背景音乐与暂停控制
- `/tau-ceti-e`：Scene 03 · TAU CETI-E
  - Wheeler Mission Log
  - Ocean Science → Artificial Intelligence 的个人叙事
  - NORMAL 到 PETROV-LINE 的红色终幕转换

## 设计方向

网站采用黑金深空、电影感光影和克制的航天界面语言。页面中的场景 plate 负责保留概念图的构图与材质细节，CSS 视差、模式切换、转场和叙事动画负责让静态画面具有可探索感。

首页的构图基准包括左侧巨型金属观测站、右下小型飞船、右上巨大行星、中央中文标题、顶部导航和底部 HUD。PETROV-LINE 模式使用红色轨迹、红色行星和警戒色仪表建立明确的状态差异。

## 技术栈

- Next.js 16 · React 19 · TypeScript
- Tailwind CSS 4
- React Three Fiber · Three.js
- GSAP · Framer Motion
- ESLint · npm lockfile

项目保留了 Three.js / R3F 的可扩展组件，同时使用高细节场景 plate 完成当前版本的视觉落地，便于在不牺牲概念构图的前提下继续加入真实 3D 元素。

## 本地运行

需要 Node.js LTS 或更高版本：

```bash
npm ci
npm run dev
```

打开：

- http://localhost:3000/
- http://localhost:3000/vessel
- http://localhost:3000/tau-ceti-e

## 验证

```bash
npm run lint
npm run build
```

## 项目结构

```text
src/app/                         页面路由与全局元数据
src/components/scenes/           三幕场景体验
src/components/three/             可复用 Three.js 元素
src/components/ui/                导航、转场、音乐控制等界面组件
src/config/                       主题、相机与动画参数
src/assets/references/            用户确认的概念图与视觉验收基准
public/                           场景 plate、分享封面与公开媒体资源
```

## 个人定位

Wheeler Li（椰子）是一名 AI native generalist 与 Vibe Coding 爱好者，从海洋科学出发，探索 AI 产品、现实问题与快速构建之间的交叉点。当前项目实践包括 Experjectory、OriginSphere、入境旅行服务需求验证，以及海洋与气象数据分析。

## 项目状态

当前版本是一个可运行、可交互的视觉原型。下一阶段重点是完成三页在桌面、平板和手机上的视觉验收，继续细化 Rocky 的独立角色表现，并完成稳定的线上部署与分享链接验证。

## 许可与素材说明

本仓库包含个人项目代码、生成的场景图和个人叙事内容。公开仓库前，请确认音乐、视频、图片和字体均具有可公开使用的授权；不要提交 `.env`、API key、密码或其他私密凭证。
