# Wheeler Universe 项目说明

本文件用于帮助新的协作者快速理解并继续开发 Wheeler Universe。项目已经是一个独立的 Next.js 网站，不再需要按照“Windows → macOS 迁移接管”流程处理。

## 快速开始

在项目根目录执行：

```bash
npm ci
npm run lint
npm run build
npm run dev
```

然后访问 `/`、`/vessel` 和 `/tau-ceti-e` 三条路由。

## 产品叙事

Wheeler Universe 通过三幕深空场景介绍 Wheeler：

1. 宇宙观测站：展示个人入口、NORMAL / PETROV-LINE 双模式与探索邀请。
2. Explorer Vessel：由 Rocky 引导访客了解身份、使命、AI 工作方式、经历、教育、项目和技能。
3. TAU CETI-E：通过 Mission Log 完成从 Ocean Science 到 Artificial Intelligence 的个人自述。

## 当前开发重点

- 保持首页与 `src/assets/references/scene01-normal.png`、`scene01-petrov.png` 的构图一致。
- 确保首页标题、导航、CTA、HUD 在不同屏幕尺寸下不裁切或重叠。
- 继续优化 Scene 02 的 Rocky 行走表现；现有背景中的 Rocky 属于场景 plate，视频素材仅作为动作参考，不直接嵌入页面。
- 保持 Experjectory 与 OriginSphere 外链可点击，并让第二页项目介绍与个人资料保持一致。
- 验证背景音乐、模式切换、自动叙事、电影式转场和 reduced-motion 行为。

## 视觉验收基准

首页必须保留：左侧金黑色巨型观测站、右下小型飞船、右上巨大行星、中央中文主标题、顶部导航、NORMAL / PETROV-LINE 开关和底部 HUD。PETROV-LINE 需要使用红色轨迹、红色行星与警戒色仪表形成状态差异。

## 发布前检查

- `npm run lint` 成功。
- `npm run build` 成功。
- 三条路由在桌面、平板和手机视口可读。
- 中文文案没有乱码、裁切或溢出。
- 不提交 `.env`、API key、密码和未授权素材。
- 线上部署后重新检查三条路由、音频控制、外链、Open Graph 封面和移动端表现。
