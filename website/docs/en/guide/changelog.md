---
title: "Changelog & Release Notes"
description: Official RetroWin release history and changelog for macOS — track new features, theme refinements, window tracking fixes, and Sparkle updates.
---

# Changelog & Release Notes

RetroWin ships regular updates via built-in **Sparkle** automatic update checks and direct `.dmg` / `.zip` downloads on [GitHub Releases](https://github.com/a1245582339/RetroWin-Release/releases). Releases are signed with a stable self-signed certificate so your macOS Accessibility permission carries across upgrades.

## v1.4.24 — December 31, 2026 (Latest)

- **Accurate window hover previews:** Filter out auxiliary child overlays, scrims, and non-standard layer-0 panels (such as Gemini top overlays, Android Emulator side toolbars, and Chrome GPU helpers) using Accessibility window metadata with a non-AX containment fallback, preventing single-window apps from showing duplicate blurry preview cards.
- **More reliable window matching & titles:** Fill empty preview titles from Accessibility `AXTitle`, exclude transparent `alpha=0` windows from visible counts, and match expanded-mode previews as well as preview click/close actions by `CGWindowID` first.

## v1.4.23 — December 16, 2026

- **Hover highlight cleanup on scroll:** Fixed stale multi-row hover highlights when scrolling Start menu and search result lists while the mouse cursor remains stationary across all six themes.
- **Finder in Start menu & search:** Included macOS **Finder** in the scanned All Apps catalog and Start menu search results so you can pin or launch Finder directly like Windows Explorer.

## v1.4.22 — December 14, 2026

- **Hover preview & context menu coordination:** Force-closes any active window hover preview and suppresses new previews while a taskbar right-click Jump List or context menu is open.

## v1.4.21 — December 11, 2026

- **Persistent manual order for expanded windows:** Expanded per-window taskbar buttons (such as multiple Chrome or VS Code windows) are now tracked by `CGWindowID`, preserving your custom drag-and-drop order even when active browser tabs or window titles change.

## v1.4.20 — November 14, 2026

- **Accurate charging battery level:** System tray and Windows 11 Quick Settings battery indicators now display the real charge percentage immediately when a charger is connected, rather than jumping to a full icon.

## v1.4.19 — October 12, 2026

- **Canonical domain migration:** Updated all in-app documentation links and primary license activation endpoints to `https://retrowin.de5.net` with automatic fallback to backup activation servers.

## v1.4.17 — October 8, 2026

- **XP Start menu & Jump List stability:** Windows XP "All Programs" submenu now fills the full column width cleanly, and taskbar right-click Jump Lists stay anchored after asynchronous recent-document loading completes (including WPS Office).

## v1.4.16 — September 30, 2026

- **Popup yield for third-party menus:** Context menus from WeChat and other desktop apps remain visible above the taskbar when they extend into the bottom edge of the screen.

## v1.4.15 — September 30, 2026

- **Windows 11 button & alert polish:** Windows 11 taskbar buttons now render a subtle raised backplate with a light top border and soft shadow; apps requesting attention pulse a soft alert backplate with a persistent indicator pill until focused.

## v1.4.14 — September 30, 2026

- **Xcode Device Hub support:** Clicking simulator items on the taskbar reliably brings Xcode Device Hub iOS Simulator windows to the front.

---

Looking for older releases or direct installers? Visit the **[RetroWin GitHub Releases archive](https://github.com/a1245582339/RetroWin-Release/releases)**.
