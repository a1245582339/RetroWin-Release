---
pageType: home
titleSuffix: 在 macOS 上重现经典 Windows 任务栏与多窗口管理
description: RetroWin 是一款原生 macOS Windows 风格任务栏应用，在 Mac 上像素级还原 Windows 98、XP、7、8.1、10、11 任务栏、开始菜单、单窗口标签切换、鼠标悬停预览与系统托盘，与原生程序坞 Dock 无侵入共存。
hero:
  badge:
    text: v1.4.23 · 支持 macOS 15+（Apple Silicon & Intel）
    link: /zh/guide/changelog
  name: RetroWin
  text: 在 macOS 上重现经典 Windows 任务栏
  tagline: 基于 Swift 与 AppKit 原生开发的 Mac 桌面任务栏与窗口管理工具，像素级还原 Windows 98、XP、7、8.1、10、11 经典外观与高效多窗口切换体验。
  actions:
    - theme: brand
      text: 免费下载 DMG
      link: https://github.com/a1245582339/RetroWin-Release/releases
    - theme: alt
      text: 安装指南
      link: /zh/guide/installation
    - theme: alt
      text: 与 Dock / uBar 对比
      link: /zh/guide/comparison
  image:
    src: /icon-512.png
    alt: RetroWin - macOS 经典 Windows 任务栏与窗口管理应用
features:
  - title: 六代经典 UI 主题
    details: 像素级还原 Windows 98、Windows XP、Windows 7、Windows 8.1、Windows 10、Windows 11 任务栏、菜单与弹窗。
    icon: 🎨
  - title: 多显示器独立任务栏
    details: 每个屏幕可独立开关任务栏，并自动留出安全边界，防止最大化窗口被底部任务栏遮挡。
    icon: 🖥️
  - title: Windows 式多窗口切换
    details: 支持按窗口独立展开按钮（不合并）、显示窗口标题、点击当前窗口隐藏/恢复，以及鼠标悬停实时缩略图预览。
    icon: 🪟
  - title: 固定应用与跳转列表
    details: 将常用软件固定到任务栏并拖拽排序；右键弹出主题风 Jump List（最近使用文档、当前窗口列表与快捷操作）。
    icon: 📌
  - title: 时代专属开始菜单
    details: Win98 单栏级联、WinXP 经典双栏、Win7 即时搜索、Win8.1 开始屏幕、Win10 磁贴搜索与 Win11 居中布局。
    icon: 🚀
  - title: 系统托盘与快捷设置
    details: 内置输入法指示器、音量滑块、时钟、自定义应用托盘图标，以及完整的 Win11 快捷设置面板（Wi-Fi、蓝牙、专注、亮度、电池）。
    icon: 🔔
  - title: 橙色闪烁通知提醒
    details: 实时检测 macOS 应用角标变化与通知中心横幅，在任务栏对应按钮触发经典橙色闪烁提示。
    icon: 🟠
  - title: 经典电源对话框
    details: 支持睡眠、重启、关机、锁屏、注销，匹配对应 Windows 年代风格的确认对话框。
    icon: ⚡
  - title: 自动隐藏与 50%–200% 缩放
    details: 支持贴边自动隐藏与顶部菜单栏手动隐藏兜底（适配全屏游戏/视频），支持 50% 到 200% 无级缩放。
    icon: 📐
  - title: 无侵入与原生 Dock 共存
    details: 独立用户态进程运行，无需关闭 SIP，不修改或注入任何 macOS 系统文件，随时干净卸载。
    icon: 🛡️
  - title: Sparkle 自动更新
    details: 内置 Sparkle 更新检查，采用固定代码签名证书，升级版本无需每次重新开启辅助功能权限。
    icon: 🔄
  - title: 内置 6 种界面语言
    details: 支持简体中文、繁體中文、English、日本語、한국어、Français。
    icon: 🌍
---

# RetroWin：macOS 上的经典 Windows 任务栏、开始菜单与窗口管理工具

**RetroWin** 是一款使用 Swift、SwiftUI 与 AppKit 原生开发的轻量级 **macOS 桌面任务栏与窗口管理软件**。它既能为复古桌面爱好者像素级还原 **Windows 98、Windows XP、Windows 7、Windows 8.1、Windows 10 和 Windows 11** 的视觉质感，也能帮**从 Windows 转到 Mac、不习惯原生程序坞（Dock）窗口切换方式**的用户找回直观的底部多窗口平铺体验。

> **定位说明：** RetroWin 是管理 Mac 原生应用窗口的桌面任务栏增强/替代工具，与 macOS 原生程序坞（Dock）独立共存；它**不是** Windows 虚拟机、Wine 容器或 `.exe` 模拟器（如 `retrowin32`）。

## 核心规格速览

| 项目 | 详细说明 |
| :--- | :--- |
| **当前最新版本** | `v1.4.23`（2026 年 12 月更新 — [查看更新日志](/zh/guide/changelog)） |
| **支持系统版本** | **macOS 15.0 (Sequoia) 及更高版本**（完整兼容 **macOS 26 Tahoe**） |
| **处理器架构** | 原生 Universal 通用二进制，支持 **Apple Silicon（M1 / M2 / M3 / M4）** 与 **Intel** Mac |
| **内置主题年代** | Windows 98、Windows XP、Windows 7、Windows 8.1、Windows 10、Windows 11 |
| **安全性与共存** | 基于标准 macOS 辅助功能（Accessibility）API，无需关闭 SIP，不篡改原生 Dock |
| **价格与授权** | 核心功能与 6 套主题**永久免费**；**Pro 版 ¥8.8 一次性买断**（支持自助解绑换机迁移） |
| **安装包下载** | 通过 [GitHub Releases](https://github.com/a1245582339/RetroWin-Release/releases) 直接下载 `.dmg` |

## 为什么 Windows 转 Mac 用户与美化玩家选择 RetroWin？

macOS 默认程序坞（Dock）以“应用图标”为单位折叠所有窗口——同一个浏览器或编辑器开了四五个窗口时，既看不到窗口标题，也没法鼠标悬停预览缩略图或单击图标最小化。RetroWin 直接补齐了这套高频桌面交互：

- **同应用多窗口平铺切换（不合并窗口）：** 可按应用单独开启展开模式与窗口标题显示，像在 Windows 上一样一眼分辨并直达任意 Chrome、VS Code 或终端窗口，手动拖拽排序在网页切标签改标题后依然保持稳定。
- **单击显隐与悬停缩略图实时预览：** 合并模式下点击当前激活窗口即可快速隐藏，再次点击自动唤醒最小化窗口；鼠标悬停在任务栏按钮上即可查看实时窗口画面预览。
- **不止换皮，连各代标志性功能也一并还原：** 右键任意应用弹出对应主题风格的 **Jump List（最近打开的文档与窗口列表）**；Windows 10 主题可选**任务栏搜索框与任务视图按钮**（联动调度中心 Mission Control）；Windows 11 主题支持**居中/靠左对齐**与**快捷设置飞出面板**（Wi-Fi、蓝牙、专注模式、夜览、屏幕亮度、音量与实时充电电量）。
- **关闭窗口不残留：** 开启单应用「跟随窗口」模式后，点红色关闭按钮（`×`）关掉最后一个窗口即可让该应用从任务栏清爽隐退。

## 快速导航与深度指南

- **[与原生 Dock / uBar / Taskbar 横向对比](/zh/guide/comparison)** — 一张表看懂 RetroWin 与 macOS 原生程序坞、uBar、Taskbar (lawand.io)、Winstripe、OpenTaskbar 的功能与价格差异。
- **[六代主题实机截图与交互细节](/zh/guide/screenshots)** — 浏览从 Windows 98 到 Windows 11 的任务栏、开始菜单及设置面板实拍。
- **[下载安装、权限配置与干净卸载](/zh/guide/installation)** — 两分钟完成 DMG 安装、Gatekeeper 放行与辅助功能授权。
- **[免费版 vs Pro 版价格与换机解绑](/zh/guide/pricing)** — 查看完整功能对比表、微信/支付宝/PayPal 购买流程及换电脑自助迁移说明。
- **[版本更新日志（Changelog）](/zh/guide/changelog)** — 查看 `v1.4.23` 及历次版本的功能迭代与问题修复。
- **[常见问题排查（FAQ）](/zh/guide/faq)** — 解决首次打开拦截、全屏自动隐藏、多显示器配置与升级权限疑问。
