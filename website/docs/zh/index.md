---
pageType: home
titleSuffix: macOS 原生 Windows 11/10 任务栏与多窗口管理工具
description: RetroWin 是一款面向 Windows 转 Mac 用户的原生 macOS 任务栏与多窗口生产力工具，提供简洁现代的 Windows 11 / 10 主力任务栏（单窗口平铺、悬停预览、快捷设置、多屏防遮挡），并内置 Windows 7 / XP / 98 / 8.1 经典主题，与原生 Dock 无侵入共存。
hero:
  badge:
    text: v1.4.23 · 原生适配 macOS 15 Sequoia – macOS 26 Tahoe
    link: /zh/guide/changelog
  name: RetroWin
  text: macOS 上的现代 Windows 任务栏与窗口管理
  tagline: 基于 Swift 与 AppKit 原生打造的高效 Mac 任务栏：开箱即享简洁现代的 Windows 11 / Windows 10 主力工作流（单窗口平铺、悬停预览、快捷设置、多屏独立），并可一键切换 Win7 / XP / 98 / 8.1 经典主题。
  actions:
    - theme: brand
      text: 免费下载 DMG
      link: https://github.com/a1245582339/RetroWin-Release/releases
    - theme: alt
      text: 安装指南
      link: /zh/guide/installation
    - theme: alt
      text: 与 Dock / uBar / WinBar 对比
      link: /zh/guide/comparison
  image:
    src: /icon-512.png
    alt: RetroWin - macOS 原生 Windows 11/10 任务栏与多窗口管理应用
features:
  - title: 现代 Windows 11 / 10 主力任务栏
    details: 支持 Win11 居中/靠左 Mica 云母栏与快捷设置面板（Wi-Fi、蓝牙、专注、夜览、亮度、电量），以及 Win10 深浅色扁平栏、搜索框与任务视图，日常办公清爽无年代感。
    icon: 🪟
  - title: 高效多窗口平铺与实时悬停预览
    details: 按应用独立开关「不合并窗口」「显示窗口标题」与「跟随窗口」；底层按 CGWindowID 追踪，Chrome / VS Code 切标签也不乱序，悬停即看实时缩略图预览。
    icon: ⚡
  - title: 多显示器独立任务栏与防遮挡
    details: 每个屏幕可独立开关任务栏，自动为最大化窗口留出安全边界，避免被底部任务栏遮挡。
    icon: 🖥️
  - title: 面向日常主力的稳定性与兼容优化
    details: 纯原生 Swift + AppKit 持续高频更新，完整适配 macOS 15–26 Tahoe；专项处理微信唤醒与右键避让、WPS Jump List，固定签名证书升级不丢辅助功能权限。
    icon: 🛡️
  - title: 固定应用与主题风 Jump List
    details: 常用软件固定到任务栏并自由拖拽排序；右键弹出跳转列表，直达 Spotlight 最近打开文档、当前窗口列表与快捷控制。
    icon: 📌
  - title: 现代 + 经典六代主题自由切换
    details: 除了主力推荐的 Windows 11 / 10 现代风格，还内置像素级还原的 Windows 7、Windows XP、Windows 98、Windows 8.1 主题及对应开始菜单，全部免费切换。
    icon: 🎨
  - title: 橙色闪烁通知提醒
    details: 实时检测 macOS 应用角标变化与通知中心横幅，在任务栏对应按钮触发柔和脉冲或经典橙色闪烁提示，不再漏消息。
    icon: 🟠
  - title: 系统托盘与电源对话框
    details: 集成输入法指示器、音量滑块、时钟、自定义运行应用托盘图标，以及睡眠、重启、关机、锁屏、注销快捷入口。
    icon: 🔔
  - title: 自动隐藏与 50%–200% 缩放
    details: 支持贴边自动隐藏与顶部菜单栏手动隐藏兜底（适配全屏游戏/视频），支持 50% 到 200% 无级缩放。
    icon: 📐
  - title: 无侵入与原生 Dock 共存
    details: 独立用户态进程运行，无需关闭 SIP，不修改或注入任何 macOS 系统文件，随时干净卸载。
    icon: 🔒
  - title: Sparkle 自动更新
    details: 内置后台与手动更新检查，配合固定代码签名证书，跨版本升级无需重复授予辅助功能权限。
    icon: 🔄
  - title: 内置 6 种界面语言
    details: 支持简体中文、繁體中文、English、日本語、한국어、Français。
    icon: 🌍
---

# RetroWin：macOS 上的现代 Windows 11/10 任务栏与多窗口生产力工具

**RetroWin** 是一款使用 Swift、SwiftUI 与 AppKit 原生开发的轻量级 **macOS 桌面任务栏与多窗口管理软件**。它专为**从 Windows 转到 Mac、希望在底部高效平铺切换多窗口**的日常办公用户打造，与 macOS 原生程序坞（Dock）无侵入独立共存。

> **关于命名与定位：** 尽管名字带有 `Retro`，但 RetroWin **并非只面向复古怀旧皮肤**——你可以直接使用简洁现代的 **Windows 11（居中/靠左 Mica 云母栏 + 快捷设置）** 或 **Windows 10（深浅色扁平栏 + 搜索框 + 任务视图）** 作为日常主力任务栏，完全没有视觉年代感；需要怀旧时，也内置了 **Windows 7、XP、98、8.1** 经典主题随时一键切换。同时，RetroWin 是管理 Mac 原生应用窗口的桌面工具，**不是** Windows 虚拟机、Wine 容器或 `.exe` 模拟器（如 `retrowin32`）。

## 核心规格速览

| 项目 | 详细说明 |
| :--- | :--- |
| **当前最新版本** | `v1.4.23`（2026 年 12 月持续活跃更新 — [查看更新日志](/zh/guide/changelog)） |
| **支持系统版本** | **macOS 15.0 (Sequoia) 及更高版本**（原生完整兼容 **macOS 26 Tahoe**） |
| **处理器架构** | 原生 Universal 通用二进制，支持 **Apple Silicon（M1 / M2 / M3 / M4）** 与 **Intel** Mac |
| **内置风格主题** | **现代主力：** Windows 11、Windows 10 ｜ **经典风格：** Windows 7、Windows XP、Windows 98、Windows 8.1 |
| **稳定性与兼容性** | Swift/AppKit 原生低占用；已专项适配微信唤醒与右键避让、Chrome/VS Code `CGWindowID` 稳定排序、固定证书升级不丢权限 |
| **安全性与共存** | 基于标准 macOS 辅助功能（Accessibility）API，无需关闭 SIP，不篡改原生 Dock |
| **价格与授权** | 核心功能与全部 6 套主题**永久免费**；**Pro 版 ¥8.8 一次性终身买断**（对比 uBar 约 $30 / WinBar $19.99，支持自助解绑换机） |
| **安装包下载** | 通过 [GitHub Releases](https://github.com/a1245582339/RetroWin-Release/releases) 直接下载 `.dmg` |

## 为什么 Windows 转 Mac 用户选择 RetroWin 作为日常主力任务栏？

macOS 默认程序坞（Dock）以“应用图标”为单位折叠所有窗口——同一个浏览器、编辑器或终端开了四五个窗口时，既看不到窗口标题，也没法鼠标悬停预览缩略图或单击图标最小化。RetroWin 把现代 Windows 最高效的桌面交互完整带到了 Mac 上：

- **现代简洁的 Windows 11 / 10 主力体验：** 想要清爽现代的任务栏，直接选用 **Windows 11**（支持居中/靠左对齐、微凸云母按钮、右键 `Win + X` 菜单与完整的 Wi-Fi/蓝牙/专注/夜览/亮度/音量/实时电量快捷设置面板）或 **Windows 10**（支持深浅色模式、搜索框与联动调度中心的任务视图按钮）。
- **精细到“每个应用”的多窗口效率：** 可按应用单独开启「展开窗口（不合并）」「显示窗口标题」和「跟随窗口关闭隐藏」——让 Chrome、VS Code、终端在底部一眼直达任意窗口，且底层按 `CGWindowID` 追踪，切换网页标签页改标题后手动拖拽的排序依然稳固；同时让微信、音乐保持紧凑单图标。
- **经真实高频场景打磨的稳定性：** 针对 macOS 上容易出边界问题的应用做了专门适配，包括微信最小化多级唤醒与右键菜单底部自动避让、WPS/原生应用右键 **Jump List 最近文档**、全屏应用顶部菜单栏手动隐藏兜底，以及固定代码签名证书保证 Sparkle 自动更新后无需反复重开辅助功能权限。
- **无痛上手与极高性价比：** 六代现代与经典主题、开始菜单、Jump List、Win11 快捷设置、多显示器、应用固定和通知闪烁**全部永久免费**；解锁自动隐藏、无级缩放、单窗口展开、窗口标题与悬停实时预览的 Pro 版仅需 **¥8.8 一次性买断**。

## 快速导航与深度指南

- **[与原生 Dock / uBar / WinBar / Taskbar 横向对比](/zh/guide/comparison)** — 一张表看懂 RetroWin 与 macOS 原生程序坞、uBar、WinBar、Taskbar (lawand.io)、Winstripe、OpenTaskbar 的现代体验、稳定性与价格差异。
- **[实机截图展示（从现代 Win11/10 到经典 Win7/XP/98）](/zh/guide/screenshots)** — 直观预览现代 Windows 11/10 任务栏、快捷设置面板、经典主题及设置界面。
- **[下载安装、权限配置与干净卸载](/zh/guide/installation)** — 两分钟完成 DMG 安装、Gatekeeper 放行与辅助功能授权。
- **[免费版 vs Pro 版价格与换机解绑](/zh/guide/pricing)** — 查看完整功能对比表、微信/支付宝/PayPal 购买流程及换电脑自助迁移说明。
- **[版本更新日志（Changelog）](/zh/guide/changelog)** — 查看 `v1.4.23` 及历次版本的功能迭代与边界问题修复。
- **[常见问题排查（FAQ）](/zh/guide/faq)** — 解答现代风格适配、稳定性对比、首次打开拦截、全屏自动隐藏与多显示器配置。
