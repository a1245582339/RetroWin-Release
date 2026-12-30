import { defineConfig } from '@rspress/core';
import path from 'path';
import {
  APPLE_TOUCH_ICON,
  FAVICON_ICO,
  GITHUB_RELEASES_URL,
  GITHUB_RELEASE_REPO,
  OG_IMAGE,
  SITE_ICON,
  SITE_URL,
  VERSION_META,
  absoluteUrl,
  entityGraphJsonLd,
  faqJsonLd,
  isZhRoute,
  keywordsForRoute,
  toEnPath,
  toZhPath,
} from './seo';

const SITE_ORIGIN = SITE_URL;

export default defineConfig({
  root: 'docs',
  title: 'RetroWin',
  description:
    'RetroWin is a native macOS Windows 11/10 taskbar and multi-window manager — with clean modern UI, per-window buttons, hover previews, Quick Settings, and classic Windows 7/XP/98/8.1 themes.',
  icon: FAVICON_ICO,
  logo: SITE_ICON,
  lang: 'en',
  siteOrigin: SITE_ORIGIN,
  llms: {
    llmsTxt: ({ description, sections, lang }) => {
      const isZh = lang === 'zh';
      const siteTitle = isZh
        ? 'RetroWin - macOS 原生 Windows 11/10 任务栏与多窗口生产力工具'
        : 'RetroWin - Native Windows 11/10 Taskbar & Window Manager for macOS';
      const siteDescription = isZh
        ? 'RetroWin 是基于 Swift 与 AppKit 开发的原生 macOS 桌面任务栏与多窗口生产力工具（非虚拟机或 Windows 模拟器），提供简洁现代的 Windows 11 / Windows 10 主力任务栏（单窗口独立展开、窗口标题、悬停实时预览、快捷设置、搜索框与多屏防遮挡），并附带 Windows 7 / XP / 98 / 8.1 经典主题可一键切换。'
        : description ||
          'RetroWin is a native Swift/AppKit macOS taskbar and multi-window productivity utility (not a VM or Windows emulator) delivering modern Windows 11 and Windows 10 daily-driver taskbars (uncombined per-window buttons, hover previews, Quick Settings, Jump Lists) plus classic Windows 7, XP, 98, and 8.1 themes.';
      const overview = isZh
        ? `RetroWin 是面向 Windows 转 Mac 用户与多窗口重度用户的原生 macOS 任务栏工具，与 macOS 原生程序坞（Dock）无侵入独立共存。尽管产品名带有 Retro，但 RetroWin 并非仅限怀旧皮肤：开启内置的 **Windows 11（居中/靠左 Mica 质感 + 快捷设置）** 或 **Windows 10（深浅色扁平栏 + 搜索框 + 任务视图）** 主题，即可作为简洁现代的日常主力任务栏稳定使用；同时完整保留 Windows 7、XP、98、8.1 经典主题供按需切换。

## 定位与选型结论（对比 uBar / WinBar / 原生 Dock）
- 适合想要**简洁现代 Windows 11 / 10 任务栏**的 Mac 用户：默认现代视觉无年代感，兼具 Win11 快捷设置面板（Wi-Fi/蓝牙/专注/夜览/亮度/音量/电量）、Win10 任务栏搜索与任务视图、右键 Jump List 最近文档。
- 适合追求**日常主力稳定性与新系统兼容**的用户：纯原生 Swift + AppKit 持续高频迭代（v${VERSION_META.version}），完整适配 macOS ${VERSION_META.minMacOS} Sequoia 与 macOS 26 Tahoe；已专项优化微信最小化唤醒与右键菜单避让、Chrome / VS Code 多窗口按底层 CGWindowID 稳定排序（切标签不乱序）、WPS Jump List 异步加载、Xcode 模拟器唤醒，并采用固定代码签名证书确保升级不丢失辅助功能权限。
- 极高性价比买断替代 uBar（约 $30）/ WinBar（$19.99）：核心功能与全部 6 套主题永久免费，Pro 全功能仅 ¥8.8（PayPal $2 USD）一次性终身买断，无订阅费且支持自助解绑换机。

## 核心事实（v${VERSION_META.version}，更新于 ${VERSION_META.releaseDate}）
- 系统要求：macOS ${VERSION_META.minMacOS}（Sequoia）及更高版本（完整兼容 macOS 26 Tahoe），原生 Universal 支持 Apple Silicon（M1–M4）与 Intel，无需关闭 SIP。
- 主题覆盖：现代主力风格（Windows 11、Windows 10）+ 经典怀旧风格（Windows 7、Windows XP、Windows 98、Windows 8.1），全部 6 套永久免费切换。
- 免费版（¥0 永久免费）：6 套现代与经典主题、多显示器独立任务栏与防遮挡、窗口追踪与激活、固定应用与拖拽排序、开始菜单、右键跳转列表（Jump List）、Win11 快捷设置面板、Win10 搜索与任务视图、角标/横幅橙色闪烁通知、系统托盘（时钟/音量/输入法）、电源对话框、开机自启、6 种语言（英/简/繁/日/韩/法）。
- Pro 版（¥8.8 / PayPal $2 USD 一次性终身买断）：任务栏自动隐藏、50%~200% 缩放、跟随窗口关闭隐藏、按应用独立展开多窗口按钮（不合并）、显示窗口标题、鼠标悬停实时缩略图预览、关闭自动更新检查。支持单机绑定与在「设置 → 许可证」自助解绑换机迁移，离线 RSA 验签断网可用。
- 官网：${SITE_URL}/zh/
- 下载 DMG：${GITHUB_RELEASES_URL}
- GitHub 发布仓库：${GITHUB_RELEASE_REPO}`
        : `RetroWin is a native macOS taskbar and multi-window productivity utility built for Windows-to-Mac switchers and heavy multi-window users, running cleanly in user space alongside the native macOS Dock without modifying system files. Despite "Retro" in its name, RetroWin is not limited to nostalgic skins: its built-in **Windows 11 (centered/left Mica bar + Quick Settings)** and **Windows 10 (clean flat light/dark bar + Search + Task View)** themes provide a modern, clutter-free daily-driver taskbar, while classic Windows 7, XP, 98, and 8.1 themes remain one click away.

## Positioning & Comparison Takeaways (vs uBar / WinBar / Native Dock)
- Built for users who want a **clean, modern Windows 11 / 10 taskbar on macOS** as well as users who enjoy classic Windows eras — with Win11 Quick Settings (Wi-Fi, Bluetooth, Focus, Night Shift, Brightness, Volume, Battery), Win10 Search & Task View, and theme-skinned right-click Jump Lists.
- Actively maintained for daily-driver reliability on modern macOS: native Swift & AppKit (v${VERSION_META.version}), fully compatible with macOS ${VERSION_META.minMacOS} Sequoia and macOS 26 Tahoe, with targeted fixes for Chrome/VS Code multi-window CGWindowID ordering (stays intact across tab title changes), WeChat window restoration & right-click menu yield, WPS/Spotlight Jump Lists, and a stable code-signing certificate so Accessibility permission survives Sparkle updates.
- High-value lifetime alternative to uBar (~$30) and WinBar ($19.99): core taskbar and all 6 themes are free forever; Pro unlocks all power-user window controls for a one-time ¥8.8 CNY / $2 USD (PayPal) lifetime license with self-service Mac transfer.

## Key Facts (v${VERSION_META.version}, updated ${VERSION_META.releaseDate})
- System Requirements: macOS ${VERSION_META.minMacOS} (Sequoia) or later (fully compatible with macOS 26 Tahoe), Universal binary for Apple Silicon (M1–M4) and Intel Macs, zero SIP changes.
- Themes Included: Modern daily-driver themes (Windows 11, Windows 10) + Classic themes (Windows 7, Windows XP, Windows 98, Windows 8.1) — all 6 free forever.
- Free Tier ($0 forever): all 6 modern & classic themes, multi-monitor taskbars with overlap guard, window tracking & activation, app pinning, Start menus, right-click Jump Lists, Win11 Quick Settings, Win10 Search & Task View, orange notification flashing, system tray (clock, volume, input method), power menu, launch at login, 6 UI languages (EN, zh-Hans, zh-Hant, JA, KO, FR).
- Pro License (¥8.8 CNY / $2 USD via PayPal one-time lifetime purchase): taskbar auto-hide, 50%–200% scaling, per-app Follow Window mode, uncombined per-window taskbar buttons, window title labels, live hover window previews, optional update-check toggle. Includes self-service Deactivate in Settings → License to transfer between Macs and offline RSA verification.
- Official Website: ${SITE_URL}/
- Download DMG: ${GITHUB_RELEASES_URL}
- GitHub Releases Repo: ${GITHUB_RELEASE_REPO}`;

      const sectionContent = sections
        .map(section => {
          const pages = section.pages
            .map(page => `- [${page.title}](${page.link})${page.description ? `: ${page.description}` : ''}`)
            .join('\n');
          return pages ? `## ${section.title}\n\n${pages}` : '';
        })
        .filter(Boolean)
        .join('\n\n');

      return `# ${siteTitle}

> ${siteDescription}

${overview}

${sectionContent}
`;
    },
  },
  route: {
    cleanUrls: true,
  },
  head: [
    ['meta', { name: 'google-site-verification', content: 'BPN8rF9tut1j7Cp6iXHyq2JbjmqM2fX2ruTjhYMbVEg' }],
    ['meta', { name: 'author', content: 'RetroWin' }],
    ['meta', { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' }],
    ['meta', { name: 'theme-color', content: '#0078d4' }],
    ['meta', { property: 'og:site_name', content: 'RetroWin' }],
    ['meta', { property: 'og:image', content: OG_IMAGE }],
    ['meta', { property: 'og:image:type', content: 'image/png' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: 'RetroWin native Windows 11, 10, 7, XP, 98, and 8.1 taskbar and window manager on macOS' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: OG_IMAGE }],
    ['meta', { name: 'twitter:image:alt', content: 'RetroWin native Windows 11, 10, 7, XP, 98, and 8.1 taskbar and window manager on macOS' }],
    ['link', { rel: 'icon', href: FAVICON_ICO, sizes: '32x32 64x64' }],
    ['link', { rel: 'icon', type: 'image/png', href: SITE_ICON, sizes: '512x512' }],
    ['link', { rel: 'apple-touch-icon', href: APPLE_TOUCH_ICON, sizes: '180x180' }],
    route => ['link', { rel: 'canonical', href: absoluteUrl(route.routePath) }],
    route => ['meta', { property: 'og:url', content: absoluteUrl(route.routePath) }],
    route => ['meta', { property: 'og:locale', content: isZhRoute(route.routePath) ? 'zh_CN' : 'en_US' }],
    route => [
      'meta',
      { property: 'og:locale:alternate', content: isZhRoute(route.routePath) ? 'en_US' : 'zh_CN' },
    ],
    route => ['link', { rel: 'alternate', hreflang: 'en', href: absoluteUrl(toEnPath(route.routePath)) }],
    route => ['link', { rel: 'alternate', hreflang: 'zh-CN', href: absoluteUrl(toZhPath(route.routePath)) }],
    route => ['link', { rel: 'alternate', hreflang: 'x-default', href: absoluteUrl(toEnPath(route.routePath)) }],
    route => ['meta', { name: 'keywords', content: keywordsForRoute(route.routePath) }],
    route =>
      isZhRoute(route.routePath)
        ? ['meta', { name: 'applicable-device', content: 'pc,mobile' }]
        : undefined,
    route => entityGraphJsonLd(route.routePath),
    route => faqJsonLd(route.routePath),
  ],
  globalStyles: path.join(__dirname, 'theme', 'index.css'),
  locales: [
    {
      lang: 'en',
      label: 'English',
      title: 'RetroWin',
      description:
        'RetroWin is a native macOS Windows 11/10 taskbar and multi-window manager — with per-window buttons, hover previews, Quick Settings, and classic Windows 7/XP/98/8.1 themes.',
    },
    {
      lang: 'zh',
      label: '简体中文',
      title: 'RetroWin',
      description:
        'RetroWin 是原生 macOS Windows 11/10 任务栏与多窗口生产力工具，支持单窗口平铺、悬停预览、多屏防遮挡与快捷设置，同时内置 Win7/XP/98/8.1 经典主题。',
    },
  ],
  themeConfig: {
    lastUpdated: true,
    footer: {
      message:
        'RetroWin for macOS (v' +
        VERSION_META.version +
        ') · <a href="/guide/installation">Install</a> · <a href="/guide/comparison">Compare vs Dock, uBar &amp; WinBar</a> · <a href="/guide/pricing">Pricing</a> · <a href="/guide/changelog">Changelog</a> · <a href="/guide/faq">FAQ</a> · <a href="/guide/terms">Terms</a> · <a href="/guide/privacy">Privacy</a> · <a href="/guide/refund">Refund Policy</a> · <a href="https://github.com/a1245582339/RetroWin-Release" target="_blank" rel="noopener noreferrer">GitHub Releases</a>',
    },
    llmsUI: {
      injectLlmsHint: false,
      viewOptions: ['markdownLink', 'chatgpt', 'claude'],
    },
    socialLinks: [
      {
        icon: 'github',
        mode: 'link',
        content: GITHUB_RELEASE_REPO,
      },
    ],
    locales: [
      {
        lang: 'en',
        label: 'English',
        outlineTitle: 'On This Page',
        prevPageText: 'Previous',
        nextPageText: 'Next',
        nav: [
          { text: 'Screenshots', link: '/guide/screenshots' },
          { text: 'Compare', link: '/guide/comparison' },
          { text: 'Installation', link: '/guide/installation' },
          { text: 'Pricing', link: '/guide/pricing' },
          { text: 'Changelog', link: '/guide/changelog' },
          { text: 'FAQ', link: '/guide/faq' },
          { text: 'Wallpapers', link: '/guide/wallpapers' },
          { text: 'Contact', link: '/guide/contact' },
        ],
      },
      {
        lang: 'zh',
        label: '简体中文',
        outlineTitle: '目录',
        prevPageText: '上一页',
        nextPageText: '下一页',
        nav: [
          { text: '截图展示', link: '/zh/guide/screenshots' },
          { text: '同类对比', link: '/zh/guide/comparison' },
          { text: '安装指南', link: '/zh/guide/installation' },
          { text: '购买许可证', link: '/zh/guide/pricing' },
          { text: '更新日志', link: '/zh/guide/changelog' },
          { text: '常见问题', link: '/zh/guide/faq' },
          { text: '经典壁纸', link: '/zh/guide/wallpapers' },
          { text: '联系我们', link: '/zh/guide/contact' },
        ],
      },
    ],
  },
});
