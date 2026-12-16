---
title: "安装与卸载指南 – macOS DMG 下载与权限配置"
description: 下载 RetroWin DMG 安装包，在 macOS 15 Sequoia 或 macOS 26 Tahoe（Apple Silicon 与 Intel）上两分钟完成安装、Gatekeeper 放行、辅助功能授权，或了解无残留卸载方式。
---

# 安装 RetroWin

只需两分钟即可在你的 Mac 上运行 RetroWin。RetroWin 是原生 Universal macOS 应用，直接通过 `.dmg` 镜像分发——无需登录 App Store，也**绝不需要关闭系统完整性保护（SIP）**。

## 系统要求

- **macOS 15.0（Sequoia）或更高版本**（已兼容 **macOS 26 Tahoe**）
- 原生支持 **Apple Silicon（M1 / M2 / M3 / M4）** 和 **Intel** 芯片的 Mac

## 第一步：下载并安装 DMG

1. 前往官方 [RetroWin GitHub Releases 页面](https://github.com/a1245582339/RetroWin-Release/releases)。
2. 下载最新版本的 `RetroWin-<版本号>.dmg` 文件（当前最新版为 `v1.4.23`）。
3. 双击打开 `.dmg`，将 **RetroWin** 拖入 **「应用程序」（Applications）** 文件夹。
4. 首次打开时，由于未走 Mac App Store 分发，macOS Gatekeeper 会弹出安全提示：
   - 前往 **系统设置 → 隐私与安全性**，滑到底部安全性区域，在 RetroWin 提示旁点击 **仍要打开**。
   - 或者在终端执行一行命令清除隔离属性后直接打开：
     ```bash
     xattr -cr /Applications/RetroWin.app
     ```

## 第二步：开启辅助功能权限

RetroWin 通过标准 macOS **辅助功能（Accessibility）API** 追踪打开的窗口、读取窗口标题、唤醒最小化到程序坞的窗口，并防止最大化窗口被底部任务栏遮挡：

1. 前往 **系统设置 → 隐私与安全性 → 辅助功能**。
2. 找到 **RetroWin** 并将开关打开。
3. 当前版本均采用固定代码签名证书打包，授权一次后，后续通过 Sparkle 升级新版本通常无需重复授权。

## 如何彻底、干净地卸载？

RetroWin 完全在普通用户态独立运行，**不会修改或替换任何 macOS 系统文件、访达（Finder）或原生程序坞（Dock）**：

1. 点击 macOS 顶部菜单栏的 RetroWin 图标（或右键开始按钮）退出 RetroWin。
2. 将「应用程序」文件夹中的 `RetroWin.app` 拖入**废纸篓**即可完成卸载。
3. *（可选）* 如需一并清除本地偏好设置，可在终端执行：
   ```bash
   defaults delete com.retro.winbar.RetroWin
   ```

需要更多排查帮助？请查看 **[常见问题](/zh/guide/faq)** 或 **[联系我们](/zh/guide/contact)**。
