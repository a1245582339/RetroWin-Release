<div align="center">

<img src="https://retrowin.de5.net/icon-512.png" alt="RetroWin - Native Windows 11 and 10 Taskbar and Window Manager for macOS" width="128" />

# RetroWin

**Modern Windows 11/10 taskbar and multi-window productivity manager for macOS (with classic Win7 / XP / 98 / 8.1 themes included).**

A native Swift & AppKit taskbar utility for macOS built for everyday multi-window switching — featuring clean, modern **Windows 11 and Windows 10** daily-driver taskbars (uncombined per-window buttons, window titles, live hover previews, Quick Settings, Search, and multi-monitor support) alongside optional classic **Windows 7, Windows XP, Windows 98, and Windows 8.1** themes. Runs cleanly alongside the native macOS Dock without modifying system files.

[![Website](https://img.shields.io/badge/Website-retrowin.de5.net-0078d4)](https://retrowin.de5.net/)
[![GitHub release](https://img.shields.io/github/v/release/a1245582339/RetroWin-Release)](https://github.com/a1245582339/RetroWin-Release/releases)
[![macOS](https://img.shields.io/badge/macOS-15.0%2B%20(Apple%20Silicon%20%26%20Intel)-black)](https://retrowin.de5.net/guide/installation)

**[Official Website](https://retrowin.de5.net/)** · **[Compare vs Dock, uBar & WinBar](https://retrowin.de5.net/guide/comparison)** · **[Installation](https://retrowin.de5.net/guide/installation)** · **[Pricing & Pro](https://retrowin.de5.net/guide/pricing)** · **[Changelog](https://retrowin.de5.net/guide/changelog)** · **[FAQ](https://retrowin.de5.net/guide/faq)**

English | [简体中文](./README_CN.md)

</div>

> **Note:** Despite "Retro" in the name, RetroWin is **not limited to retro skins** — use the built-in Windows 11 or Windows 10 theme for a sleek, modern daily-driver macOS taskbar. RetroWin manages native Mac apps and is not a Windows virtual machine, Wine wrapper, or `.exe` emulator.

## Screenshots

### Windows 11 Theme (Recommended Modern Daily Driver)

![RetroWin Windows 11 centered modern mica taskbar on macOS](https://github.com/a1245582339/picx-images-hosting/raw/master/11bar.webp)

![RetroWin Windows 11 centered Start menu with search on Mac](https://github.com/a1245582339/picx-images-hosting/raw/master/11menu.webp)

### Windows 10 Theme (Modern Productivity)

![RetroWin Windows 10 modern taskbar with search box and Task View on macOS](https://github.com/a1245582339/picx-images-hosting/raw/master/ScreenShot_2026-02-24_144429_819.5q7ybtkxz9.webp)

![RetroWin Windows 10 Start menu with pinned tiles on Mac](https://github.com/a1245582339/picx-images-hosting/raw/master/ScreenShot_2026-02-24_144447_291.6f17vu8gzq.webp)

### Windows 7 Theme (Aero Glass Classic)

![RetroWin Windows 7 Aero glass taskbar on macOS](https://github.com/a1245582339/picx-images-hosting/raw/master/7bar.2vf9w2v1aj.webp)

![RetroWin Windows 7 Aero Start menu with instant search on Mac](https://github.com/a1245582339/picx-images-hosting/raw/master/7menu.5j4q6fo2mk.webp)

### Windows XP Theme (Classic Luna)

![RetroWin Windows XP Luna blue taskbar and green Start button on macOS](https://github.com/a1245582339/picx-images-hosting/raw/master/xpbar.99tvrocxu7.webp)

![RetroWin Windows XP two-column Start menu on Mac](https://github.com/a1245582339/picx-images-hosting/raw/master/xp-menu.2yyvtso40f.webp)

### Windows 98 Theme (Classic 3D Beveled Chrome)

![RetroWin Windows 98 style taskbar with 3D beveled buttons on macOS](https://github.com/a1245582339/picx-images-hosting/raw/master/98bar.lw9claato.webp)

![RetroWin Windows 98 classic single-column Start menu on Mac](https://github.com/a1245582339/picx-images-hosting/raw/master/98menu.4n88qzee6k.webp)

### Windows 8.1 Theme (Flat Metro Start Screen)

![RetroWin Windows 8.1 flat dark taskbar on macOS](https://github.com/a1245582339/picx-images-hosting/raw/master/81bar.eeb244f.webp)

![RetroWin Windows 8.1 tile Start screen on Mac](https://github.com/a1245582339/picx-images-hosting/raw/master/81menu.webp)

## Features

- **Modern Daily-Driver + Classic Themes** — Clean, contemporary **Windows 11 (centered/left Mica bar)** and **Windows 10 (flat light/dark bar)** themes for everyday Mac work, plus faithful **Windows 7, XP, 98, and 8.1** themes included free
- **Windows-Style Multi-Window Productivity** — Real-time window tracking, click-to-hide/restore, per-app uncombined window buttons with live window titles (`CGWindowID`-stable drag ordering across Chrome/VS Code tab changes), Follow Window mode, and live thumbnail previews on hover
- **Production-Grade macOS Reliability** — Native Swift & AppKit actively maintained for **macOS 15 Sequoia and macOS 26 Tahoe**; handles stubborn app restoration (such as WeChat), automatic bottom-edge right-click menu yield, Spotlight/WPS Jump Lists, and runs cleanly without disabling SIP
- **Multi-Monitor Support** — Independent taskbar on each display with automatic window boundary reservation so maximized windows do not hide behind the taskbar
- **System Tray & Win11 Quick Settings** — Input method indicator, volume control, clock, custom running-app tray icons, plus a full Windows 11 Quick Settings flyout (Wi-Fi, Bluetooth, Focus, Night Shift, Brightness, Volume, and live Battery level)
- **Taskbar Pinning & Jump Lists** — Pin apps, drag to reorder, and right-click any button for theme-skinned Jump Lists showing recent Spotlight documents and open windows
- **Modern & Era-Specific Start Menus** — Win11 centered/left search menu, Win10 search flyout & Task View, Win7 search menu, two-column XP Luna menu, single-column Win98 cascade, and Win8.1 Start screen
- **Notification Alerts** — App badge and Notification Center banner detection with Win11 pulse or classic orange flashing taskbar indicators
- **Power Menu** — Sleep, Restart, Shut Down, Lock Screen, and Log Off with theme-matching dialogs
- **Auto-Hide & Scaling** — Edge-triggered auto-hide (`Settings → General`), menu-bar manual Show/Hide Taskbar toggle for fullscreen apps, and 50% to 200% scaling
- **Auto-Update** — Built-in Sparkle update checking signed with a stable certificate so Accessibility permissions survive upgrades
- **Multi-Language** — English, 简体中文, 繁體中文, 日本語, 한국어, Français

![RetroWin General Settings - display selection, auto-hide, and taskbar scaling](https://github.com/a1245582339/picx-images-hosting/raw/master/General-settings1.8s3u33bk99.webp)
![RetroWin General Settings - window hover preview, Sparkle updates, and launch at login](https://github.com/a1245582339/picx-images-hosting/raw/master/General-settings2.58hwda8uh9.webp)
![RetroWin Theme Settings - switch between Windows 11, 10, 7, XP, 98, and 8.1](https://github.com/a1245582339/picx-images-hosting/raw/master/Theme-settings-all.webp)
![RetroWin Taskbar Settings - per-app Follow Window, Merge/Expand, and Title Display](https://github.com/a1245582339/picx-images-hosting/raw/master/Taskbar-settings.6f17lvxr2l.webp)
![RetroWin System Tray Settings - built-in tray controls and custom app tray icons](https://github.com/a1245582339/picx-images-hosting/raw/master/Tray-settings.6t7ncr61xq.webp)

## Installation

1. Go to the [Releases page](https://github.com/a1245582339/RetroWin-Release/releases) (or read the full [Installation Guide](https://retrowin.de5.net/guide/installation))
2. Download the latest `.dmg` file
3. Open the DMG and drag **RetroWin** to **Applications**
4. On first launch, go to **System Settings → Privacy & Security** and click **Open Anyway** (or run `xattr -cr /Applications/RetroWin.app`)
5. Enable **RetroWin** in **System Settings → Privacy & Security → Accessibility**

Requires **macOS 15.0 (Sequoia) or later** (compatible with **macOS 26 Tahoe**), Universal for **Apple Silicon (M1–M4)** and **Intel** Macs.

## FAQ

<!-- FAQ_EN_START -->
**Q: I want a clean, modern Windows 11 / 10 taskbar rather than retro skins. Is RetroWin a good fit?**

A: Yes. Despite having "Retro" in its name, RetroWin is **not limited to nostalgic or retro-only skins**. You can use the built-in **Windows 11** theme (centered or left-aligned Mica taskbar with a full Wi-Fi, Bluetooth, Focus, Night Shift, Brightness, Volume, and Battery Quick Settings flyout) or **Windows 10** theme (clean light/dark flat bar with Search box and Mission Control Task View) for a sleek, modern daily-driver desktop — backed by per-app uncombined window buttons, window titles, live hover previews, and right-click Jump Lists. Windows 7, XP, 98, and 8.1 are simply included as optional free themes.

**Q: Is RetroWin stable enough as a daily driver compared to uBar or WinBar on the latest macOS?**

A: Yes. RetroWin is written natively in Swift and AppKit and actively maintained (`v1.4.23`), with full compatibility for **macOS 15 Sequoia and macOS 26 Tahoe** on Apple Silicon (M1–M4) and Intel Macs. It includes real-world edge-case engineering for everyday productivity:

- **Stable Chrome / VS Code multi-window ordering:** Expanded window buttons track underlying `CGWindowID`s so your manual drag order stays intact even as browser tab titles change.
- **Stubborn app & menu compatibility:** Uses a multi-step restore chain for apps like WeChat, yields automatically when third-party context menus extend toward the bottom edge, and supports Spotlight/WPS right-click Jump Lists.
- **Persistent permissions across updates:** Signed with a stable certificate alongside Sparkle auto-updates, so one Accessibility grant survives upgrades.
- **Non-invasive & high value:** Runs cleanly in user space with zero SIP changes; core features and all 6 themes are free forever, and Pro is a one-time ¥8.8 CNY / $2 USD (PayPal) lifetime license compared to uBar (~$30) or WinBar ($19.99).

**Q: Why can't RetroWin detect some app windows?**

A: RetroWin needs macOS Accessibility permission to track windows, read window titles, and restore minimized apps. Go to **System Settings → Privacy & Security → Accessibility** and make sure **RetroWin** is enabled.

**Q: macOS says the app is damaged or can't be opened.**

A: Since RetroWin is distributed directly as a DMG outside the Mac App Store, macOS Gatekeeper may block first launch. Go to **System Settings → Privacy & Security**, find the RetroWin prompt, and click **Open Anyway**. Alternatively, run the following command in Terminal:

```bash
xattr -cr /Applications/RetroWin.app
```

**Q: Can I use RetroWin alongside the native macOS Dock?**

A: Yes. RetroWin runs independently in user space and does not replace or modify the native Dock. You can use both at the same time, or auto-hide the native Dock via **System Settings → Desktop & Dock → Automatically hide and show the Dock**.

**Q: Is RetroWin a Windows emulator or virtual machine?**

A: No. RetroWin is a native macOS desktop taskbar and multi-window manager written in Swift and AppKit. It manages your native Mac apps with modern Windows 11/10 (plus classic Win7/XP/98/8.1) taskbars, Start menus, and system tray controls — it does not emulate Windows or run `.exe` programs.

**Q: Does RetroWin affect system performance?**

A: RetroWin is lightweight and uses minimal CPU and memory. Window tracking polls once per second and has negligible impact on battery life or system responsiveness.

**Q: How do I switch themes?**

A: Right-click the Start button and select **Settings**, or click **Settings** in the Start Menu. Open the **Theme** tab to switch instantly between modern themes (Windows 11, Windows 10) and classic themes (Windows 7, Windows XP, Windows 98, Windows 8.1).

**Q: Does it support multiple monitors?**

A: Yes. You can enable or disable an independent taskbar on each display in **Settings → General**, and RetroWin automatically prevents maximized windows from overlapping visible taskbars.

**Q: How do I pin an app to the taskbar?**

A: Right-click on any running app's taskbar button and select **Pin to Taskbar**. Pinned apps remain on the taskbar even when closed, support drag-and-drop reordering, and offer right-click Jump Lists for recent documents.

**Q: Can I make the taskbar auto-hide?**

A: Yes. Enable **Auto-Hide** in **Settings → General**. The taskbar slides off-screen and reappears when you move your pointer to the bottom edge of the display.

You can also manually toggle **Show Taskbar** / **Hide Taskbar** from the RetroWin icon in the macOS top menu bar.

**Q: The taskbar doesn't auto-hide in fullscreen. What can I do?**

A: Most native macOS fullscreen spaces are detected automatically, but some apps (especially Chrome, Electron apps, or borderless near-fullscreen windows) may not trigger fullscreen detection reliably.

As an immediate workaround, click the RetroWin icon in the macOS menu bar and choose **Hide Taskbar**. The taskbar stays hidden until you choose **Show Taskbar** again — bottom-edge hover will not bring it back while manually hidden.

**Q: Why does an app still appear on the taskbar after I closed its window?**

A: On macOS, clicking the red close button (×) closes the window without quitting the application process, so the running app still appears on the taskbar. If you prefer apps to disappear when their windows close, you have two options:

- Go to **RetroWin Settings → Taskbar** and enable **Follow Window** for that specific app.
- Right-click the app on the taskbar and select **Close** to quit it completely.

**Q: Do I need to re-grant Accessibility permission after every update?**

A: Older builds used an ad-hoc signature, which caused macOS to treat each update as a new app. Current releases are signed with a **stable self-signed certificate**, so **one Accessibility grant persists across updates**.

If window merging, title display, or activation ever stops responding after an upgrade (even while System Settings still shows RetroWin toggled on):

1. Open **System Settings → Privacy & Security → Accessibility**
2. Select **RetroWin** and click the **"−"** button to remove the stale entry
3. Relaunch **RetroWin**
4. Click **Allow** when prompted to refresh the permission

**Q: How many Macs can use one Pro license, and can I transfer it to a new Mac?**

A: Each Pro license activates **one Mac at a time** and never expires. To move your license to another Mac, open **RetroWin → Settings → License** on your current Mac and click **Deactivate** to release the device binding immediately, then activate on your new Mac (supports both pasting the key and dragging a license file). Once activated, Pro verifies locally via RSA signature in your Keychain so it continues working offline.

**Q: Does RetroWin modify macOS system files, and how do I uninstall it?**

A: RetroWin never modifies macOS system files, Finder, or SIP settings. To uninstall, simply quit RetroWin from the top menu bar and drag `/Applications/RetroWin.app` to the Trash.

**Q: Which macOS versions are supported?**

A: RetroWin requires **macOS 15.0 (Sequoia) or later** (including **macOS 26 Tahoe**), and runs natively on both **Apple Silicon (M1–M4)** and **Intel** Macs.

<!-- FAQ_EN_END -->

## Contact & Links

- **Official Website & Docs**: [https://retrowin.de5.net](https://retrowin.de5.net/)
- **Pricing & Pro License**: [https://retrowin.de5.net/guide/pricing](https://retrowin.de5.net/guide/pricing)
- **GitHub Issues**: [Submit feedback](https://github.com/a1245582339/RetroWin-Release/issues)
- **Email**: `zhipeng.0216@qq.com`

<table>
  <tr>
    <td align="center">
      <img src="https://github.com/a1245582339/picx-images-hosting/raw/master/wechat-qrcode.et1h9a0ox.webp" alt="RetroWin WeChat customer support QR code" width="200" /><br/>
      <b>WeChat</b>
    </td>
  </tr>
</table>

## License

This software is proprietary. Core features and all 6 Windows themes are free forever; advanced window customization features can be unlocked with a one-time [RetroWin Pro license](https://retrowin.de5.net/guide/pricing). All rights reserved.

---

<div align="center">

**If you like this project, give it a ⭐**

</div>
