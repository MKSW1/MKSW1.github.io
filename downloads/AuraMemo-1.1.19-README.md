# AuraMemo · 声迹

AuraMemo 是一个“情绪音乐手账”Web App，并同时提供同源 Android WebView 壳与 Electron 桌面端。当前发布版本为 **1.1.19**。

## 当前产物

```text
BuildApp/output/AuraMemo-1.1.19.apk     Android
install_package/AuraMemo-Setup-1.1.19.exe   Windows 安装包
dist/AuraMemo-1.1.19-x64.exe            Windows 便携版
```

### Android APK

- 包名：`com.auramemo.app`
- 应用名：声迹 AuraMemo
- versionCode 40 / versionName 1.1.19
- 大小：10,783,128 字节（10.28 MB）
- SHA-256：`0864E4F40C7741793A1F11886232CB6C131B41655B2609D69B40081AD446CEC4`
- minSdk 24 / targetSdk 34
- 签名：`BuildApp/keystore/auramemo-release.jks`，alias `auramemo`；与 1.1.15 使用同一签名，可覆盖升级
- 启动地址：`https://media.hc833a1c8.nyat.app:14791/`

### Windows 桌面端

- 安装器：`install_package/AuraMemo-Setup-1.1.19.exe`，121,992,770 字节（116.34 MB），SHA-256 `B99AED569AAE8738FDF99A5EEA727417FB70FF1712E1B49871F907CA69F428E9`
- 便携版：`dist/AuraMemo-1.1.19-x64.exe`，110,855,184 字节（105.72 MB），SHA-256 `3C14969F5E10BD95B9FE277CF80327E3FBE648BD522622A96140C0FB48555F58`
- AppID `com.auramemo.desktop`，productName `AuraMemo`，无边框液态玻璃窗口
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

图标沿用 2026-11-25 定稿的水墨笔触 A 字标（白纸底 + 淡墨圆环 + 细线外框），1.1.19 未做设计改动。

| 用途 | 文件 | 规格 |
| --- | --- | --- |
| 图标主稿 | `BuildApp/icon-source/aura-icon-ink.png` | 1460×1291 原稿，构图基准 |
| Android 启动图标 | `BuildApp/app/src/main/res/mipmap-*/ic_launcher.png` | mdpi 48 / hdpi 72 / xhdpi 96 / xxhdpi 144 / xxxhdpi 192，主稿居中方形裁切后缩放 |
| Android 自适应前景 | `BuildApp/app/src/main/res/drawable-nodpi/ic_launcher_foreground.png` | 1024×1024，墨迹主体透明底 |
| Android 自适应背景 | `res/values/colors.xml` → `icon_bg` | `#F7F5F1` 纸白 |
| Windows 图标 | `Buildexe/build/icon.ico`、`Buildexe/build/icon.png` | ICO 16/24/32/48/64/128/256，PNG 1024 |
| 网页 favicon / 手账默认封面 | `assets/media/aura-mark.svg` | 纯 SVG 矢量字标，11 个页面共用 |

- 导出规则：主稿取 `min(宽,高)=1291` 居中方形裁切，再按目标尺寸 LANCZOS 缩放；这样 48–192 五档与历史图标逐字节一致。
- 换图标流程：替换主稿 → 重新导出五档 mipmap、自适应前景、`icon.ico` / `icon.png` 与 `aura-mark.svg` → 提升 `sw.js` 的 `VERSION`，避免旧图标命中缓存。


## 目录结构

| 路径 | 用途 | 说明 |
| --- | --- | --- |
| `index.html` | 星核首页、WebGL 舞台、播放器中枢 | 源码 |
| `liquid.html` | 液态声场页面 | 源码 |
| `pages/` | 发现、社区、手账、收藏、歌单、个人、登录、播放器、管理页 | 源码 |
| `assets/` | 全站 CSS / JS / SVG / 媒体、Three.js 本地依赖 | 源码 |
| `server/` | Node 服务端、SQLite、SMTP、QQ 登录桥 | 源码 |
| `database/` | `auramemo.db`、内置音频、背景视频、QQ 浏览器登录态 | 数据，勿删 |
| `QQMusicApi/` | QQ 音乐接口桥及依赖 | 源码/依赖 |
| `node_modules/` | 根项目 `nodemailer` 依赖 | 依赖 |
| `BuildApp/` | Android 壳工程、图标主稿、签名、构建脚本与产物 | 构建目录 |
| `BuildApp/output/` | 1.1.x 发布线 APK | 产物归档 |
| `Buildexe/` | Electron 桌面端工程与打包配置 | 构建目录 |
| `install_package/` | 最新 Windows 安装包（仅保留当前版本） | 产物归档 |
| `dist/` | Electron 构建输出（当前版本便携版） | 产物归档 |
| `docs/` | 清理清单与浅色巡检报告 | 文档 |
| `CHANGELOG.md` | 1.0.0 → 1.1.19 完整更新日志 | 文档 |

> `BuildApp/build/`、`BuildApp/app/src/main/assets/www/`、`dist/win-unpacked/` 都是可再生的中间目录，已从工作区清空，下次构建自动重建。

## 本地运行

要求 Node.js **≥22.5**（服务端使用 `node:sqlite`）。

```powershell
Set-Location C:\Users\28917\Desktop\AuraMemo
npm install
npm start
```

默认地址：

```text
http://127.0.0.1:8765/
```

也可以直接启动服务端：

```powershell
node server\server.mjs
```

可选环境变量：

- `PORT`：服务端口，默认 `8765`
- `AURAMEMO_DB`：SQLite 路径，默认 `database/auramemo.db`

QQ 音乐桥用于导入歌单、云端搜索与 QQ 登录态；没有启动桥时，内置曲库、收藏、自建歌单和本地账号功能仍可用。

## Android 构建

在 `BuildApp` 目录执行：

```powershell
$env:PATH='C:\Program Files\Java\jdk-17\bin;C:\Windows\System32;C:\Windows;'+$env:PATH
& '.\build.ps1'
```

构建脚本依次完成：

1. 复制 `index.html`、`liquid.html`、`pages/`、`assets/`、`sw.js`、背景视频与内置音频到 `BuildApp/app/src/main/assets/www`；
2. `aapt2 compile` 编译资源（含 mipmap 五档与自适应图标）；
3. `aapt2 link` 生成 `R.java` 与基础 APK；
4. `javac` 编译 Java（Java 8 字节码）；
5. `d8` 生成 `classes.dex`；
6. 把 `classes.dex` 与 `assets/www/**` 写入 APK；
7. `zipalign` 做 4 字节对齐；
8. `apksigner` 签名并校验。

**不要删除** `BuildApp/keystore/auramemo-release.jks`；丢失后新 APK 无法覆盖安装旧版本。

## Windows 桌面端构建

```powershell
Set-Location C:\Users\28917\Desktop\AuraMemo\Buildexe
npm install
npm run dist
```

- 配置写在 `Buildexe/package.json` 的 `build` 字段，产物输出到根目录 `dist/`（`directories.output` 为 `../dist`）。
- `nsis` 目标生成 `AuraMemo-Setup-<版本>.exe`，`portable` 目标生成 `AuraMemo-<版本>-x64.exe`；窗口与安装器图标都取 `build/icon.ico`。
- 打包完成后把 `AuraMemo-Setup-*.exe` 与 `.blockmap` 移到 `install_package/`，并清掉 `dist/win-unpacked/`、`*.nsis.7z` 与上一版安装包。

## 数据与持久化

- SQLite：`database/auramemo.db`，表 `libraries(owner_key,user_id,payload,updated_at)`。
- API：`GET /api/library?owner=&device=`、`PUT /api/library`，payload 包含 `favorites`、`favoriteTracks`、`playlists`，单份上限 10MB。
- 恢复顺序：启动先 `A.auth.hydrate()`，再拉取数据库快照；云端更新时间更新时回填，本地更新更晚时上传本地。
- 登录账号同时写一份带 `user_id` 的设备镜像；WebView Cookie 丢失后，同一设备仍可按 `ANDROID_ID` 找回。
- `database/qq-browser-profile/` 是 Chromium 的 QQ 登录配置目录，里面的 `LOG.old`、`000003.log` 等是 LevelDB 数据文件，**不是运行日志，不要手动删除**，否则可能丢失 QQ 登录态。

## 更新日志（1.0.0 → 1.1.19）

完整逐版本说明见 [`CHANGELOG.md`](CHANGELOG.md)。摘要：

| 版本 | 主要变化 |
| --- | --- |
| 1.0.0 | 首次正式发布：黑色液态玻璃、9 个页面、共享播放器、星核首页、SQLite/SMTP、云端曲库、Android 壳与签名 APK。1.0.0 是发布前的总装阶段，经过多轮迭代后以 versionCode 10 交付；更早的 1.2.x 实验构建也并入此版本。 |
| 1.0.1 | 收藏页/歌单页、每日推荐、动效开关修复、转场与高刷、新图标、云端换一批、第三方导入完善。 |
| 1.0.2 | 收藏/歌单云端库快照；QQ 直链过期按 `qqMid` 重取。 |
| 1.0.3 | 收藏/歌单写入 SQLite、设备镜像恢复、首屏本地/云端并集合并、手账空封面修复。 |
| 1.0.5 | 同文档路由与切页音频连续；星核三键胶囊、播放模式、全库搜索；个性化推荐、个人主页、双主题、默认减少动效。 |
| 1.0.6 | 全站滚动恢复、浅色液态玻璃与视频背景、浅色星核重排、按钮单行、星核运行时异常修复。 |
| 1.0.7 | 新增浅色精修层；播放页 2026 样式重构；全站滚动/路由布局、浅色星核、主题切换漂移修复。 |
| 1.0.8 | 播放页按参考继续收口；歌单加歌与发现页换一组修复；页面布局与浅色细节。 |
| 1.0.9 | 主题初始化/浅色/玻璃/液态/首页/播放器样式统一；全面屏安全区；巡检与打包。 |
| 1.1.0 | 内置声景底噪与卡顿修复；首次播放进度修复；随包音频与背景视频回归；媒体岛适配。 |
| 1.1.1 | 头像选择器按页面 accept 匹配图片/文件类型，修复安卓端看不到图片。 |
| 1.1.2 | 曲库收敛为 `We Never` 单曲；流媒体去 AudioContext；跨根页音频连续；星核按需渲染；APK 降到 9.72 MB。 |
| 1.1.3 | 云端音乐 m4a code 4 修复（128k MP3 重试 + HTTPS + 去强制 CORS）；激活 token 复用。 |
| 1.1.4 | 歌单选择器接入 QQ 云端搜索，补加载/空态/竞态保护。 |
| 1.1.5 | 个人页滚动与遮挡修复；头像独立持久化；听歌时长/历史持久化。 |
| 1.1.6 | Vivo/国产 ROM 播放即暂停修复；原生播放服务不再抢音频焦点。 |
| 1.1.7 | 全量账号数据云端持久化；账号隔离 409；星核首帧稳定；Liquid 封面旋转；播放器星芒视觉。 |
| 1.1.8 | 播放页歌词/进度/播放键同步修复，缺字段不再中断渲染。 |
| 1.1.9 | 进度 tick 跨页保活，播放器往返后进度条与歌词不再停住。 |
| 1.1.10 | 浅色顶栏闪字修复；个人页横向溢出；手账移动端布局与浅色占位符。 |
| 1.1.11 | 手账/个人页顶部割裂与顶栏对齐修复。 |
| 1.1.12 | 手账/个人页隐藏侧边滚动条。 |
| 1.1.13 | 发现/社区深色顶部遮挡；登录页移动端重排；进入遮罩对比度；默认深色。 |
| 1.1.14 | 浅色云端货架可读性；登录页白边与输入框暖奶油化。 |
| 1.1.15 | 后台单曲循环续播；音量缓存；播放器底栏重做；动效增强；统计卡防闪烁；累计听歌长数字适配。 |
| 1.1.16 / 1.1.17 | 只产出桌面安装包，未留下逐条记录。 |
| 1.1.18 | 版本号与 SW 缓存统一到 1.1.18 / v175；仓库瘦身 1.53 GB；图标维持原水墨 A 不变。 |
| 1.1.19 | 修复更新后自建歌单被启动迁移误删；保留空歌单与旧曲目歌单；资源 v176、versionCode 40。 |

## 2026-12-01 仓库整理

本次清理只删除可再生的构建产物、旧版本包与测试截图，不动源码、生产数据库、签名与当前发布包：

- 删除 `BuildApp/output/AuraMemo-1.0.*.apk` 9 个，**488.7 MB**；发布线只保留 1.1.x。
- 删除 `dist/win-unpacked/`（357.5 MB）、`dist` 内旧便携版与旧安装包（327.6 MB）、`install_package` 内旧安装包（232.8 MB）。
- 删除 `Buildexe/_test/shots/` 截图存档 **92.0 MB**、`BuildApp/build/`（20.9 MB）与 `BuildApp/app/src/main/assets/www/`（11.9 MB）。
- 重新构建 1.1.18 后再次清掉 `dist/win-unpacked/`、`*.nsis.7z` 与 1.1.17 旧包（695.8 MB）。
- 项目目录从 **2.73 GB 降到 1.20 GB**，净减少约 **1.53 GB**。
- 保留 `BuildApp/output/` 中 1.1.0–1.1.18 的 APK、`BuildApp/keystore/`、`database/`、`docs/`、`install_package/` 最新安装包与全部源码。

清理清单与保留策略见 [`docs/cleanup-2026-12-01.md`](docs/cleanup-2026-12-01.md)。

## 2026-11-30 仓库整理

上一轮清理删除可再生的测试产物、构建中间目录与不在发布线上的实验包，合计释放约 **542 MB**：根目录 `qa-*` / `final-*` 385 个文件（172.4 MB）、QA 残留数据库与脚本、`BuildApp/output/AuraMemo-1.2.*` 与 `.idsig`、`BuildApp/build`、`assets/www`。详情见 [`docs/cleanup-2026-11-30.md`](docs/cleanup-2026-11-30.md)。

## 注意

- 首次打开和登录需要服务端在线；APK 内置静态壳，离线时也能先显示界面。
- 首次安装需允许“安装未知来源应用”。
- 当前开发环境没有连接 Android 真机/模拟器，已完成 APK 构建、签名校验、包内图标核对与 `assets/www` 路径核对，未做真机安装截图。
- 重新打包前请确认 `BuildApp/app/src/main/AndroidManifest.xml` 的 versionCode/versionName 与 `build.ps1` 的 `$apkName` 一致，并与 `package.json`、`Buildexe/package.json` 的版本号保持同步。
