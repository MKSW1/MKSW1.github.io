# AuraMemo · 声迹

<p>
  <a href="https://github.com/MKSW1/AuraMemo/releases/latest"><img src="https://img.shields.io/badge/Release-1.1.23-F26522?style=for-the-badge&logo=github&logoColor=white" alt="Release"></a>
  <a href="https://github.com/MKSW1/AuraMemo/releases/latest"><img src="https://img.shields.io/badge/Android-1.1.23-3DDC84?style=for-the-badge&logo=android&logoColor=white" alt="Android"></a>
  <a href="https://github.com/MKSW1/AuraMemo/releases/latest"><img src="https://img.shields.io/badge/Windows-1.1.20-0078D4?style=for-the-badge&logo=windows11&logoColor=white" alt="Windows"></a>
  <a href="https://github.com/MKSW1/AuraMemo"><img src="https://img.shields.io/badge/Web-HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="Web"></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Node.js-%E2%89%A522.5-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node">
  <img src="https://img.shields.io/badge/SQLite-node%3Asqlite-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite">
  <img src="https://img.shields.io/badge/Electron-45-47848F?style=for-the-badge&logo=electron&logoColor=white" alt="Electron">
  <img src="https://img.shields.io/badge/QQ%E9%9F%B3%E4%B9%90-API-31C27C?style=for-the-badge&logo=tencentqq&logoColor=white" alt="QQ Music">
</p>

<p>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-2EA44F?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License"></a>
  <a href="https://github.com/MKSW1/AuraMemo/stargazers"><img src="https://img.shields.io/github/stars/MKSW1/AuraMemo?style=for-the-badge&logo=github&color=181717" alt="Stars"></a>
  <a href="https://github.com/MKSW1/AuraMemo/releases"><img src="https://img.shields.io/github/downloads/MKSW1/AuraMemo/total?style=for-the-badge&logo=github&color=FF6A00" alt="Downloads"></a>
  <a href="https://github.com/MKSW1/AuraMemo/commits/main"><img src="https://img.shields.io/github/last-commit/MKSW1/AuraMemo?style=for-the-badge&logo=git&color=8B5CF6" alt="Last commit"></a>
</p>

AuraMemo 是一个“情绪音乐手账”Web App，并同时提供同源 Android WebView 壳与 Electron 桌面端。当前 Android 发布版本为 **1.1.23**；桌面端现有安装包仍为 1.1.20，但运行时加载线上资源，首页推荐播放与歌单/收藏修复会随线上 v185 生效。

相关源码已开源在https://github.com/MKSW1/AuraMemo

### Android APK

- 包名：`com.auramemo.app`
- 应用名：声迹 AuraMemo
- versionCode 44 / versionName 1.1.23
- 大小：10,865,233 字节（10.36 MB）
- SHA-256：`5F7E0C7F57B9563DAB8575A9D397A49EF7778D7BB22E3FF05A79003A3F6EC602`
- minSdk 24 / targetSdk 34
- 签名：`BuildApp/keystore/auramemo-release.jks`，alias `auramemo`；与 1.1.15 使用同一签名，可覆盖升级
- 启动地址：`https://media.hc833a1c8.nyat.app:14791/`
- 1.1.23 首页播放修复：推荐卡片把完整曲目交给播放器；`findTrack` 补齐最近播放与歌单快照；播放器页复用完整查找链；修复“打开播放器但不播放”
- 1.1.22 歌单/收藏修复：旧快照不再直接使用过期临时地址；每次播放按 `qqMid` 或“歌名 + 歌手”用当前 Cookie 重新解析，有 mid 先走 mid，缺 mid 自动搜索
- 1.1.21 音频修复：安卓端先解析 MP3、同源 `/api/audio/qq` 代理 QQ 音频并透传 Range；不再显示“错误码 4”或双重超时提示

### Windows 桌面端

- 安装器：`install_package/AuraMemo-Setup-1.1.20.exe`，121,976,163 字节（116.32 MB），SHA-256 `E511CD3A0955A5377D736CD9AA06A4F91AA323EE3C0980643F3753F862A9A025`
- 便携版：`dist/AuraMemo-1.1.20-x64.exe`，110,850,203 字节（105.72 MB），SHA-256 `76B6059F6B1CA07F61A64593EFC4853DA45C6D339FAC2704C5BD58E32AFA195E`
- AppID `com.auramemo.desktop`，productName `AuraMemo`，无边框液态玻璃窗口
- 安装器默认安装目录为 **`C:\Program Files\AuraMemo`**（每机器安装，需管理员/UAC），安装向导仍保留“选择安装位置”页，可改到其他盘符或目录
- 无代码签名证书，首次运行会有 SmartScreen 提示

## 功能概览

- **星核首页**：视频背景 + WebGL 万花筒舞台，支持播放/搜索/曲库三键胶囊、播放模式与全库搜索。
- **播放器**：全屏万花筒唱片、频谱、歌词、循环/随机、队列与歌单；1.1.15 重做底部控制与暖金进度条。
- **桌面体验**：无边框液态玻璃窗口，不透明窗口底，内页独立滚动；换页使用 AURA MEMO 品牌闪屏，回退与减少动效时不闪屏、不透视桌面。
- **手账与社区**：情绪手账（文字/照片/歌曲）、社区动态与点赞、收藏与歌单。
- **账号与云端**：邮箱注册/激活、SQLite 持久化、跨设备恢复收藏/歌单/手账/播放进度/主题。
- **曲库**：内置 `We Never · SugarPro`，支持 QQ 云端搜索、每日推荐与第三方歌单导入。
- **双端壳**：Android 同源 WebView（前台播放服务、MediaSession、通知栏控制、高刷分档）；Windows Electron 壳（无边框窗口、离线兜底页）。

## 图标与品牌资源

1.1.20 起，图标外轮廓由直角方形改为 **squircle 连续圆角**：以指数 4.2 的超椭圆生成 1024×1024 蒙版，4 倍超采样后 LANCZOS 下采样，四角是连续过渡的圆弧而不是简单 `border-radius`。水墨 A 字标本身不变，仍保留纸白底与淡墨笔触。