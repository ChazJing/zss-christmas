# Merry Christmas · 944

好友专属圣诞树，独立的纯静态项目；仅供非商业分享。

## 素材

已配置 24 张固定照片和 9 句固定的圣诞祝福。照片按原文件名顺序编号，统一保存为 WebP（最长边不超过 1200 像素、保留原始比例、不含原始 EXIF 数据），位于 `content/media/photos/photo-01.webp` 至 `photo-24.webp`，背景音乐复用原 christmas-tree 仓库的固定音频。照片和音乐的路径在 `content/config.json` 中维护。访客无上传、分享链接、祝福编辑、删除及换歌入口。

更换背景音乐：用新的 M4A 音频直接替换 `content/media/music.m4a`（保持文件名与格式），提交后 Pages 工作流会自动验证并部署，不需要改动其他代码。

## 构建

使用 Node.js 22+ 与 Git。运行 npm run build、npm test、npm run dev；原始渲染器固定在 Octy-10/xmas 的 88eda728a331e36deafcd5948e81aeb0ee06e4bd，生成 public/ 静态文件。所有资源采用相对路径。

GitHub Pages：Settings → Pages → Source 选择 GitHub Actions；首次启用后，推送 main 分支自动验证并部署，也可以从 Actions 手动运行部署工作流。预期地址 https://web.chazjing.icu/zss-christmas/，以实际 Pages 配置为准。

## 致谢

- [Octy-10/xmas](https://github.com/Octy-10/xmas)：WebGL 渲染器、卡片及互动（MIT）。
- [VvCrsi/christmas](https://github.com/VvCrsi/christmas)：13 层树枝粒子分布（MIT）。
- [ChazJing/christmas-tree](https://github.com/ChazJing/christmas-tree)：原静态改造、装饰及庆典光标。
- React Bits Celebration Cursor：彩纸光标设计灵感，独立代码实现。
- MediaPipe、Long Cang、Pinyon Script、Archivo、Noto Sans SC，保留原许可。
- HOYO-MiX《华灯星聚 Myriad of Lights》：音乐版权归权利人所有，沿用原 christmas-tree 仓库的 AAC/M4A 音频。
- 感谢71老师。

许可详情见 licenses/README.md。正式素材必须具有公开使用权限。
