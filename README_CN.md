<div align="center">

<img src="https://retrowin.de5.net/icon-512.png" alt="RetroWin - macOS 原生 Windows 11/10 任务栏与多窗口管理工具" width="128" />

# RetroWin

**macOS 上的现代 Windows 11/10 任务栏与多窗口生产力工具（内置 Win7 / XP / 98 / 8.1 经典主题）。**

基于 Swift 与 AppKit 原生开发的 Mac 桌面任务栏与窗口管理软件，开箱即享简洁现代的 **Windows 11 / Windows 10** 主力任务栏（单窗口平铺、窗口标题、悬停实时预览、快捷设置、搜索框、多屏防遮挡），同时完整内置 **Windows 7、Windows XP、Windows 98、Windows 8.1** 经典主题可一键切换，与 macOS 原生程序坞（Dock）无侵入独立共存。

[![官方网站](https://img.shields.io/badge/%E5%AE%98%E7%BD%91-retrowin.de5.net-0078d4)](https://retrowin.de5.net/zh/)
[![GitHub release](https://img.shields.io/github/v/release/a1245582339/RetroWin-Release)](https://github.com/a1245582339/RetroWin-Release/releases)
[![macOS](https://img.shields.io/badge/macOS-15.0%2B%20(Apple%20Silicon%20%26%20Intel)-black)](https://retrowin.de5.net/zh/guide/installation)

**[中文官网](https://retrowin.de5.net/zh/)** · **[与 Dock / uBar / WinBar 对比](https://retrowin.de5.net/zh/guide/comparison)** · **[安装指南](https://retrowin.de5.net/zh/guide/installation)** · **[价格与许可证](https://retrowin.de5.net/zh/guide/pricing)** · **[更新日志](https://retrowin.de5.net/zh/guide/changelog)** · **[常见问题](https://retrowin.de5.net/zh/guide/faq)**

[English](./README.md) | 简体中文

</div>

> **说明：** 尽管名字带有 `Retro`，RetroWin **并非只面向复古皮肤**——直接使用内置的 Windows 11 / 10 主题即可作为清爽现代的日常主力任务栏稳定使用。RetroWin 是管理 Mac 原生应用窗口的桌面工具（不是 Windows 虚拟机、Wine 容器或 `.exe` 模拟器）。

## 实机截图

### Windows 11 主题（现代简洁主力推荐）

![RetroWin Windows 11 居中圆角现代任务栏 - macOS](https://github.com/a1245582339/picx-images-hosting/raw/master/11bar.webp)

![RetroWin Windows 11 居中圆角开始菜单与搜索 - Mac](https://github.com/a1245582339/picx-images-hosting/raw/master/11menu.webp)

### Windows 10 主题（现代高效办公）

![RetroWin Windows 10 现代任务栏与底部搜索框 - macOS 多窗口管理](https://github.com/a1245582339/picx-images-hosting/raw/master/ScreenShot_2026-02-24_144429_819.5q7ybtkxz9.webp)

![RetroWin Windows 10 磁贴开始菜单 - Mac 上的现代 Windows 体验](https://github.com/a1245582339/picx-images-hosting/raw/master/ScreenShot_2026-02-24_144447_291.6f17vu8gzq.webp)

### Windows 7 主题（Aero 毛玻璃经典）

![RetroWin Windows 7 Aero 毛玻璃任务栏 - macOS](https://github.com/a1245582339/picx-images-hosting/raw/master/7bar.2vf9w2v1aj.webp)

![RetroWin Windows 7 Aero 开始菜单与即时搜索 - Mac](https://github.com/a1245582339/picx-images-hosting/raw/master/7menu.5j4q6fo2mk.webp)

### Windows XP 主题（Luna 经典蓝绿）

![RetroWin Windows XP Luna 经典蓝任务栏与绿色开始按钮 - macOS](https://github.com/a1245582339/picx-images-hosting/raw/master/xpbar.99tvrocxu7.webp)

![RetroWin Windows XP 经典双栏开始菜单 - Mac UI 还原](https://github.com/a1245582339/picx-images-hosting/raw/master/xp-menu.2yyvtso40f.webp)

### Windows 98 主题（复古 3D 立体边框）

![RetroWin Windows 98 风格任务栏 - macOS 3D 凹凸按钮](https://github.com/a1245582339/picx-images-hosting/raw/master/98bar.lw9claato.webp)

![RetroWin Windows 98 经典单栏开始菜单 - Mac](https://github.com/a1245582339/picx-images-hosting/raw/master/98menu.4n88qzee6k.webp)

### Windows 8.1 主题（Metro 扁平磁贴屏）

![RetroWin Windows 8.1 扁平深色任务栏 - macOS 桌面](https://github.com/a1245582339/picx-images-hosting/raw/master/81bar.eeb244f.webp)

![RetroWin Windows 8.1 磁贴开始屏幕 - Mac](https://github.com/a1245582339/picx-images-hosting/raw/master/81menu.webp)

## 功能特性

- **现代主力 + 经典六代主题** — 默认可用清爽现代的 **Windows 11（居中/靠左 Mica 云母栏）** 与 **Windows 10（深浅色扁平栏）**，同时免费附带 **Windows 7、XP、98、8.1** 经典主题一键切换
- **Windows 式多窗口生产力** — 实时窗口追踪、单击当前窗口隐藏/恢复、按应用独立开启多窗口平铺展开（不合并）与显示窗口标题（底层 `CGWindowID` 追踪，Chrome/VS Code 切标签不乱序）、跟随窗口关闭隐藏、鼠标悬停窗口实时缩略图预览
- **面向日常主力的稳定性与兼容优化** — 纯原生 Swift & AppKit 持续高频迭代，完整适配 **macOS 15 Sequoia 与 macOS 26 Tahoe**；专项优化微信最小化唤醒与右键菜单避让、WPS/Spotlight Jump List，不关 SIP、零系统侵入
- **多显示器独立支持** — 每个显示器可独立开启/关闭任务栏，并自动留出安全边界防止最大化窗口被任务栏遮挡
- **系统托盘与 Win11 快捷设置** — 输入法指示器、音量控制、时钟、自定义运行应用托盘图标，以及完整的 Windows 11 快捷设置飞出面板（Wi-Fi、蓝牙、专注模式、夜览、亮度、音量与实时充电电量）
- **任务栏固定与 Jump List** — 将常用软件固定到任务栏并拖拽排序；右键弹出随主题换皮的跳转列表（最近使用文档、当前打开窗口列表与快捷控制）
- **现代与经典开始菜单** — Win11 居中/靠左搜索菜单、Win10 任务栏搜索框/任务视图（联动调度中心）、Win7 搜索菜单、WinXP 经典双栏、Win98 单栏级联与 Win8.1 磁贴屏幕
- **通知闪烁提醒** — 实时检测应用角标变化与通知中心横幅，在任务栏触发 Win11 柔和脉冲或经典橙色闪烁提示
- **电源菜单** — 睡眠、重启、关机、锁屏、注销，匹配对应主题风格的对话框
- **自动隐藏与无级缩放** — 支持贴边自动隐藏（`设置 → 通用`）、顶部菜单栏手动显示/隐藏兜底，以及 50% 到 200% 任务栏缩放
- **Sparkle 自动更新** — 内置后台与手动更新检查，采用固定代码签名证书，升级版本无需重复开启辅助功能权限
- **6 种界面语言** — 简体中文、繁體中文、English、日本語、한국어、Français

![RetroWin 通用设置 - 显示器选择、自动隐藏与任务栏缩放](https://github.com/a1245582339/picx-images-hosting/raw/master/General-settings1.8s3u33bk99.webp)
![RetroWin 通用设置 - 窗口悬浮预览、Sparkle 自动更新与开机自启](https://github.com/a1245582339/picx-images-hosting/raw/master/General-settings2.58hwda8uh9.webp)
![RetroWin 主题设置 - 一键切换 Windows 11/10 至 Win7/XP/98/8.1 六代主题](https://github.com/a1245582339/picx-images-hosting/raw/master/Theme-settings-all.webp)
![RetroWin 任务栏设置 - 按应用独立配置跟随窗口、合并窗口与标题显示](https://github.com/a1245582339/picx-images-hosting/raw/master/Taskbar-settings.6f17lvxr2l.webp)
![RetroWin 系统托盘设置 - 内置托盘组件与第三方应用托盘图标开关](https://github.com/a1245582339/picx-images-hosting/raw/master/Tray-settings.6t7ncr61xq.webp)

## 安装步骤

1. 前往 [Releases 页面](https://github.com/a1245582339/RetroWin-Release/releases)（或查看完整[安装与卸载指南](https://retrowin.de5.net/zh/guide/installation)）
2. 下载最新的 `.dmg` 文件
3. 打开 DMG，将 **RetroWin** 拖入 **「应用程序」** 文件夹
4. 首次启动时，前往 **系统设置 → 隐私与安全性** 点击 **仍要打开**（或在终端执行 `xattr -cr /Applications/RetroWin.app`）
5. 前往 **系统设置 → 隐私与安全性 → 辅助功能** 开启 **RetroWin** 权限

支持 **macOS 15.0（Sequoia）或更高版本**（兼容 **macOS 26 Tahoe**），原生支持 **Apple Silicon（M1–M4）** 和 **Intel** Mac。

## 常见问题

<!-- FAQ_ZH_START -->
**Q： 我只想要简洁现代的 Windows 11 / 10 任务栏，不喜欢复古皮肤，RetroWin 合适吗？**

A： 非常适合。尽管名字带有 `Retro`，RetroWin **并不是只做复古皮肤的工具**。你可以直接使用内置的 **Windows 11**（居中或靠左对齐、清爽 Mica 云母质感、带 Wi-Fi/蓝牙/专注/夜览/亮度/音量/实时电量的快捷设置面板）或 **Windows 10**（深浅色扁平栏、任务栏搜索框与任务视图按钮）主题，日常视觉完全现代简洁、没有年代感；同时还能享受按应用独立展开窗口、窗口标题、悬停缩略图预览与右键 Jump List 等生产力功能。Windows 7 / XP / 98 / 8.1 只是额外免费附带的可选主题。

**Q： 相比 uBar / WinBar，RetroWin 作为日常主力工具稳定吗？兼容新 macOS 和微信、VS Code 吗？**

A： RetroWin 采用纯原生 Swift 与 AppKit 开发，截至 `v1.4.23` 持续高频迭代，已完整适配 **macOS 15 Sequoia 与 macOS 26 Tahoe**（原生支持 Apple Silicon M1–M4 与 Intel）。针对真实高频办公场景做了大量边界优化：

- **Chrome / VS Code 多窗口稳定不乱序：** 展开模式按底层 `CGWindowID` 追踪窗口，网页切标签或标题变化后手动拖拽的顺序依然稳固。
- **微信等特殊应用专项适配：** 内置多级窗口激活唤醒链路，并自动处理微信等桌面应用右键菜单向下延伸到底部时的礼让避让。
- **跨版本升级不掉权限：** 采用固定代码签名证书配合 Sparkle 自动更新，授予一次辅助功能权限后升级版本自动保留。
- **零系统侵入与极高性价比：** 独立用户态运行，无需关闭 SIP；核心功能与全部 6 套主题永久免费，Pro 终身买断仅 ¥8.8（对比 uBar 约 $30 / WinBar $19.99）。

**Q： RetroWin 无法检测到某些应用的窗口？**

A： RetroWin 需要 macOS 辅助功能权限才能追踪窗口、读取窗口标题并唤醒最小化窗口。请前往 **系统设置 → 隐私与安全性 → 辅助功能**，确保 **RetroWin** 已开启。

**Q： macOS 提示应用已损坏或无法打开？**

A： 由于 RetroWin 直接以 DMG 分发而未上架 Mac App Store，首次启动时 macOS Gatekeeper 可能会拦截。请前往 **系统设置 → 隐私与安全性**，找到 RetroWin 的拦截提示并点击 **仍要打开**。也可以在终端运行以下命令一键放行：

```bash
xattr -cr /Applications/RetroWin.app
```

**Q： RetroWin 可以和 macOS 原生 Dock 同时使用吗？**

A： 可以。RetroWin 作为独立应用运行，不会替换或修改原生程序坞（Dock）。你可以同时保留两者，也可以前往 **系统设置 → 桌面与程序坞 → 自动隐藏和显示程序坞** 将原生 Dock 隐藏。

**Q： RetroWin 是 Windows 虚拟机或模拟器吗？**

A： 不是。RetroWin 是基于 Swift 与 AppKit 原生开发的 macOS 桌面任务栏与多窗口管理工具，用于以现代 Windows 11/10（以及经典 Win7/XP/98/8.1）任务栏、开始菜单和系统托盘来高效管理你的 Mac 原生应用，不会模拟运行 Windows 系统或 `.exe` 程序。

**Q： RetroWin 会影响系统性能或耗电吗？**

A： RetroWin 非常轻量，CPU 和内存占用极低。窗口状态每秒轻量轮询一次，对日常续航与系统流畅度几乎没有影响。

**Q： 如何切换主题？**

A： 右键点击开始按钮选择 **设置**，或在开始菜单中点击 **设置**，进入 **主题** 标签页即可在现代风格（Windows 11、Windows 10）与经典风格（Windows 7、Windows XP、Windows 98、Windows 8.1）之间即时切换。

**Q： 支持多显示器吗？**

A： 支持。你可以在 **设置 → 通用** 中为每个显示器独立开启或关闭任务栏，且 RetroWin 会自动留出任务栏边界，避免应用窗口最大化时被遮挡。

**Q： 如何将应用固定到任务栏？**

A： 右键点击任务栏上正在运行的应用按钮，选择 **固定到任务栏**。固定的应用在关闭后仍会保留在任务栏上，支持拖拽排序，并可通过右键 Jump List 快速打开该应用最近使用过的文档。

**Q： 任务栏可以自动隐藏吗？**

A： 可以。在 **设置 → 通用** 中开启 **自动隐藏**，任务栏会自动滑出屏幕边缘，当鼠标移到屏幕底边时重新弹出。

也可以点击 macOS 顶部菜单栏的 RetroWin 图标，手动切换 **显示任务栏** / **隐藏任务栏**。

**Q： 进入全屏后任务栏没有自动隐藏，怎么办？**

A： 大多数 macOS 原生全屏空间都会被自动识别并避让；但部分应用（尤其是 Chrome、Electron 应用或无边框近全屏窗口）可能无法稳定触发自动隐藏。

临时解决办法：点击 macOS 顶部菜单栏的 RetroWin 图标，选择 **隐藏任务栏**。在手动隐藏期间，即使鼠标移到屏幕底边也不会误触唤出，直到你再次点击菜单栏选择 **显示任务栏**。

**Q： 为什么关掉了应用窗口，任务栏上还显示着？**

A： 这是 macOS 的系统特性——点击窗口左上角红色关闭按钮（×）通常只关闭当前窗口，应用进程仍在后台运行，因此任务栏上依然保留。如果你希望关掉最后一个窗口后应用自动从任务栏消失，有两种方式：

- 前往 **RetroWin 设置 → 任务栏**，为该应用开启 **跟随窗口** 模式。
- 右键点击任务栏上的应用按钮，选择 **关闭** 彻底退出该应用。

**Q： 每次更新版本后都需要重新授权辅助功能吗？**

A： 早期旧版本使用临时（ad-hoc）签名，导致 macOS 把每次更新识别为新应用。**当前正式版已统一采用固定自签名代码证书，授权一次后跨版本升级会自动保留辅助功能权限**，无需每次重开。

如果极少数情况下升级后发现窗口合并、标题显示或激活失灵（即便系统设置里开关仍显示开启）：

1. 前往 **系统设置 → 隐私与安全性 → 辅助功能**
2. 选中列表中的 **RetroWin**，点击底部 **"−"** 按钮将其移除
3. 重新启动 **RetroWin**
4. 在弹出的系统授权提示中点击 **允许** 即可恢复

**Q： 一个 Pro 许可证支持几台电脑？换新 Mac 怎么迁移？**

A： 每个 Pro 许可证为**一次性买断、终身有效**，同一时间可激活绑定 **1 台 Mac**。换电脑时可自助迁移：在旧电脑打开 **RetroWin → 设置 → 许可证** 点击 **取消激活** 释放绑定，即可在新 Mac 上粘贴密钥或拖入许可证文件重新激活。激活后密钥通过钥匙串与本地 RSA 验签保存，离线断网也可正常使用 Pro 功能。

**Q： RetroWin 会修改系统文件吗？如何干净卸载？**

A： 不会。RetroWin 无需关闭 SIP，不注入任何系统进程，也不会改动原生程序坞或访达。卸载时只需从顶部菜单栏退出 RetroWin，再将 `/Applications/RetroWin.app` 拖入废纸篓即可。

**Q： 支持哪些 macOS 版本？**

A： RetroWin 需要 **macOS 15.0（Sequoia）或更高版本**（支持 **macOS 26 Tahoe**），原生兼容 **Apple Silicon（M1–M4）** 和 **Intel** 芯片的 Mac。

<!-- FAQ_ZH_END -->

## 联系我们与相关链接

- **官方网站与使用文档**：[https://retrowin.de5.net/zh/](https://retrowin.de5.net/zh/)
- **免费版对比与 Pro 许可证（¥8.8 买断）**：[https://retrowin.de5.net/zh/guide/pricing](https://retrowin.de5.net/zh/guide/pricing)
- **GitHub Issues**：[提交问题反馈](https://github.com/a1245582339/RetroWin-Release/issues)
- **邮箱**：`zhipeng.0216@qq.com`

<table>
  <tr>
    <td align="center">
      <img src="https://github.com/a1245582339/picx-images-hosting/raw/master/wechat-qrcode.et1h9a0ox.webp" alt="RetroWin 客服微信二维码" width="200" /><br/>
      <b>客服微信</b>
    </td>
  </tr>
</table>

## 许可证

本软件为专有软件。核心任务栏功能与全部 6 套 Windows 主题永久免费；高级多窗口定制特性可通过一次性购买 [RetroWin Pro 终身许可证](https://retrowin.de5.net/zh/guide/pricing) 解锁。保留所有权利。

---

<div align="center">

**如果你喜欢这个项目，请给一个 ⭐**

</div>
