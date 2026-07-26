# Wheeler Universe · 验证记录

这个文件保留为项目验证记录，名称沿用了早期交接包，但内容不再描述平台迁移。

## 当前验证方式

```bash
npm run lint
npm run build
```

构建应成功生成以下路由：

- `/`
- `/vessel`
- `/tau-ceti-e`

## 当前验收重点

- 中文文案显示正常，没有乱码或标题裁切。
- 首页 NORMAL / PETROV-LINE 构图和状态切换正常。
- 第二页七个叙事阶段可以自动轮播和手动切换。
- Experjectory 与 OriginSphere 外链可以打开。
- 背景音乐可以在用户首次交互后播放、暂停并循环。
- 三页的鼠标视差、电影式转场和 reduced-motion 行为可用。
- 不包含 `.env`、密钥、密码和未授权素材。

## 发布前补充

正式上线前应在真实 HTTPS 域名下检查 Open Graph 分享封面、外链、音频加载、移动端布局和浏览器控制台错误。
