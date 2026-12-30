---
pageType: home
titleSuffix: Native Windows 11/10 Taskbar & Window Manager for macOS
description: RetroWin is a native macOS taskbar and multi-window productivity app offering clean, modern Windows 11 and Windows 10 daily-driver taskbars (uncombined per-window buttons, hover previews, Quick Settings, multi-monitor support) plus classic Windows 7, XP, 98, and 8.1 themes.
hero:
  badge:
    text: v1.4.23 · Native for macOS 15 Sequoia – macOS 26 Tahoe
    link: /guide/changelog
  name: RetroWin
  text: Modern Windows Taskbar & Window Manager for macOS
  tagline: A native Swift & AppKit taskbar built for daily productivity on Mac — start with clean, modern Windows 11 or Windows 10 taskbars (per-window buttons, live hover previews, Quick Settings, multi-monitor), or switch anytime to classic Windows 7, XP, 98, and 8.1 themes.
  actions:
    - theme: brand
      text: Download Free DMG
      link: https://github.com/a1245582339/RetroWin-Release/releases
    - theme: alt
      text: Installation Guide
      link: /guide/installation
    - theme: alt
      text: Compare vs Dock, uBar & WinBar
      link: /guide/comparison
  image:
    src: /icon-512.png
    alt: RetroWin - Native Windows 11 and 10 Taskbar and Window Manager for macOS
features:
  - title: Clean, Modern Windows 11 & 10 Themes
    details: Use centered or left-aligned Windows 11 Mica styling with Quick Settings (Wi-Fi, Bluetooth, Focus, Night Shift, Brightness, Battery) or flat light/dark Windows 10 with Search & Task View — sleek enough for everyday modern Mac setups.
    icon: 🪟
  - title: Per-App Multi-Window Productivity
    details: Configure uncombined per-window buttons, live window titles, and Follow Window per app; CGWindowID tracking keeps Chrome and VS Code drag order intact across tab switches, paired with live hover previews.
    icon: ⚡
  - title: Multi-Monitor Independent Taskbars
    details: Enable an independent taskbar on each display with automatic maximized-window boundary reservation so windows never slip behind the bar.
    icon: 🖥️
  - title: Built for Daily-Driver Reliability
    details: Native Swift & AppKit actively maintained for macOS 15 Sequoia and macOS 26 Tahoe — with WeChat menu-yield & restore fixes, WPS/Spotlight Jump Lists, and stable certificate signing so Accessibility permission survives updates.
    icon: 🛡️
  - title: Pinning & Right-Click Jump Lists
    details: Pin apps, drag to reorder, and right-click any button for theme-styled Jump Lists showing recent Spotlight documents and open windows.
    icon: 📌
  - title: Six Modern & Classic Themes Included
    details: Alongside modern Windows 11 and Windows 10, switch with one click to pixel-faithful Windows 7, Windows XP, Windows 98, and Windows 8.1 themes — all free forever.
    icon: 🎨
  - title: Notification Flashing Alerts
    details: Monitors macOS app badges and Notification Center banners to trigger subtle Win11 alert pulses or classic orange flashing so background messages never go unnoticed.
    icon: 🟠
  - title: System Tray & Power Controls
    details: Input method indicator, volume slider, clock, custom running-app tray icons, plus Sleep, Restart, Shut Down, Lock Screen, and Log Off controls.
    icon: 🔔
  - title: Auto-Hide & 50%–200% Scaling
    details: Edge-triggered auto-hide with a menu-bar manual hide toggle for fullscreen apps/games, plus crisp 50% to 200% UI scaling.
    icon: 📐
  - title: Non-Invasive & Safe
    details: Runs independently in user space alongside the native macOS Dock — never disables SIP or patches system files, and uninstalls cleanly in seconds.
    icon: 🔒
  - title: Sparkle Auto-Updates
    details: Built-in Sparkle update checking with a stable code-signing certificate so Accessibility permission persists across upgrades.
    icon: 🔄
  - title: Six Built-In Languages
    details: English, 简体中文, 繁體中文, 日本語, 한국어, and Français.
    icon: 🌍
---

# RetroWin: Native Windows 11/10 Taskbar & Window Manager for macOS

**RetroWin** is a lightweight, native **macOS desktop taskbar and multi-window productivity application** built with Swift, SwiftUI, and AppKit. Designed for **Windows-to-Mac switchers and heavy multi-window users**, it brings modern bottom-of-screen window switching to your Mac without replacing or modifying the native macOS Dock.

> **Name & Scope Note:** Despite having "Retro" in its name, RetroWin is **not a retro-only novelty skin**. You can run clean, modern **Windows 11 (centered or left-aligned Mica bar + Quick Settings)** or **Windows 10 (flat light/dark bar + Search + Task View)** as your everyday productivity taskbar with zero visual clutter — while also getting faithful **Windows 7, XP, 98, and 8.1** themes whenever you want them. RetroWin manages native Mac apps and is **not** a Windows virtual machine, Wine wrapper, or `.exe` emulator (such as `retrowin32`).

## Technical Specifications at a Glance

| Property | Details |
| :--- | :--- |
| **Latest Version** | `v1.4.23` (Actively updated December 2026 — [view Changelog](/guide/changelog)) |
| **Operating System** | **macOS 15.0 (Sequoia) or later** (natively compatible with **macOS 26 Tahoe**) |
| **Processor Architecture** | Universal binary for **Apple Silicon (M1 / M2 / M3 / M4)** and **Intel** Macs |
| **Included Themes** | **Modern daily-driver:** Windows 11, Windows 10 ｜ **Classic:** Windows 7, Windows XP, Windows 98, Windows 8.1 |
| **Reliability & App Fixes** | Native Swift/AppKit; `CGWindowID`-stable Chrome/VS Code drag ordering, WeChat restore & menu yield, stable signing across Sparkle updates |
| **System Safety** | User-space app via macOS Accessibility API; works alongside native Dock; zero SIP modification |
| **Pricing** | **Free forever** core taskbar & all 6 themes; **Pro ¥8.8 CNY / \$2 USD (PayPal)** one-time lifetime license (vs uBar ~\$30 / WinBar \$19.99) |
| **Download** | Direct `.dmg` installer from [GitHub Releases](https://github.com/a1245582339/RetroWin-Release/releases) |

## Built for Everyday Multi-Window Productivity on macOS

The default macOS Dock groups windows by application icon, hides multi-window titles behind `Cmd + ~`, and offers no built-in live window thumbnails. RetroWin closes that workflow gap with modern Windows ergonomics and real-world macOS polish:

- **Modern Windows 11 & 10 out of the box:** Prefer a clean, contemporary look? Pick **Windows 11** (centered or left-aligned bar, subtle Mica buttons, right-click `Win + X` power menu, and a full Quick Settings flyout for Wi-Fi, Bluetooth, Focus, Night Shift, Brightness, Volume, and live Battery percentage) or **Windows 10** (light/dark acrylic bar with Search box and Mission Control Task View button).
- **Granular per-application window controls:** Configure **Expand Windows (uncombined)**, **Show Window Title**, and **Follow Window** per app — keep Chrome, VS Code, and Terminal expanded with readable titles while keeping chat or music apps compact. Expanded buttons track underlying `CGWindowID`s so manual drag order stays stable even when browser tab titles change.
- **Battle-tested macOS edge-case handling:** Engineered for daily use on current macOS releases (Sequoia & Tahoe), with multi-step restoration for stubborn minimized apps (like WeChat), automatic bottom-edge right-click menu yield, Spotlight/WPS right-click **Jump Lists**, and a stable code-signing certificate so Accessibility permission persists across updates.
- **Accessible lifetime pricing:** All 6 modern & classic themes, Start menus, Jump Lists, Win11 Quick Settings, multi-monitor support, pinning, and notification alerts are **free forever**. Pro unlocks auto-hide, scaling, uncombined per-window buttons, window titles, and live hover previews for a one-time **¥8.8 CNY / \$2 USD (PayPal)** lifetime license.

## Explore the Documentation

- **[Compare vs macOS Dock, uBar, WinBar & Taskbar](/guide/comparison)** — Factual comparison of modern UI, stability, macOS Tahoe compatibility, features, and pricing.
- **[Screenshots (Modern Win11/10 & Classic Win7/XP/98)](/guide/screenshots)** — Inspect the modern Windows 11/10 taskbars, Quick Settings flyout, classic themes, and settings panels.
- **[Installation, Permissions & Clean Uninstall](/guide/installation)** — Set up the DMG, approve Gatekeeper & Accessibility in 2 minutes, or uninstall cleanly.
- **[Free vs Pro Pricing & License Transfer](/guide/pricing)** — Full feature matrix, WeChat Pay / Alipay / PayPal checkout, and self-service Mac-to-Mac license deactivation.
- **[Changelog & Release Notes](/guide/changelog)** — Track recent stability fixes and feature updates up to `v1.4.23`.
- **[Frequently Asked Questions](/guide/faq)** — Modern UI fit, daily-driver stability vs uBar/WinBar, Accessibility permissions, fullscreen auto-hide, and licensing.
