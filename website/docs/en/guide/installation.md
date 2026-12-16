---
title: "Install on macOS – DMG Download, Permissions & Uninstall"
description: Download the RetroWin DMG for macOS 15 Sequoia or macOS 26 Tahoe (Apple Silicon & Intel), approve Gatekeeper, enable Accessibility, or uninstall cleanly.
---

# Install RetroWin on macOS

Get RetroWin running on your Mac in under two minutes. RetroWin is a native Universal macOS application distributed directly as a `.dmg` installer — no App Store account, Homebrew setup, or System Integrity Protection (SIP) changes required.

## System Requirements

- **macOS 15.0 (Sequoia) or later** (including **macOS 26 Tahoe**)
- **Apple Silicon (M1 / M2 / M3 / M4)** and **Intel** Macs supported natively

## Step 1: Download & Install the DMG

1. Visit the official [RetroWin GitHub Releases page](https://github.com/a1245582339/RetroWin-Release/releases).
2. Download the latest `RetroWin-<version>.dmg` file (currently `v1.4.23`).
3. Open the `.dmg` disk image and drag **RetroWin** into your **Applications** folder.
4. Launch **RetroWin** from Applications. Because RetroWin is signed with a standalone self-signed certificate rather than distributed via the Mac App Store, macOS Gatekeeper will pause the first launch:
   - Open **System Settings → Privacy & Security**, scroll down to the Security section, and click **Open Anyway** next to the RetroWin prompt.
   - Or clear the quarantine attribute in Terminal:
     ```bash
     xattr -cr /Applications/RetroWin.app
     ```

## Step 2: Grant Accessibility Permission

RetroWin uses the standard macOS **Accessibility API** to detect open app windows, read window titles, restore minimized windows, and prevent maximized windows from overlapping the taskbar.

1. Open **System Settings → Privacy & Security → Accessibility**.
2. Toggle **RetroWin** ON.
3. Because current builds use a stable code-signing certificate, this one-time permission persists across future Sparkle app updates.

## How to Uninstall Cleanly

RetroWin runs entirely in user space and **never modifies macOS system files, Finder, or the native Dock**:

1. Click the RetroWin icon in the macOS top menu bar (or right-click the Start button) and quit RetroWin.
2. Drag `/Applications/RetroWin.app` to the **Trash**.
3. *(Optional)* Remove saved preferences if you want a complete reset:
   ```bash
   defaults delete com.retro.winbar.RetroWin
   ```

Need troubleshooting tips? Check the **[FAQ](/guide/faq)** or **[Contact Support](/guide/contact)**.
