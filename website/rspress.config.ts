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
    'RetroWin brings the classic Windows 98, XP, 7, 8.1, 10, and 11 taskbar, Start menu, hover window previews, and system tray to macOS.',
  icon: FAVICON_ICO,
  logo: SITE_ICON,
  lang: 'en',
  siteOrigin: SITE_ORIGIN,
  llms: {
    llmsTxt: ({ description, sections, lang }) => {
      const isZh = lang === 'zh';
      const siteTitle = isZh
        ? 'RetroWin - 在 macOS 上重现经典 Windows 任务栏与窗口管理'
        : 'RetroWin - Classic Windows Taskbar & Window Manager for macOS';
      const siteDescription = isZh
        ? 'RetroWin 是基于 Swift 与 AppKit 开发的原生 macOS 桌面任务栏应用（非虚拟机或 Windows 模拟器），在 Mac 上还原 Windows 98/XP/7/8.1/10/11 任务栏、开始菜单、跳转列表、单窗口独立按钮与悬浮预览。'
        : description ||
          'RetroWin is a native Swift/AppKit macOS taskbar utility (not a VM or Windows emulator) that recreates the Windows 98, XP, 7, 8.1, 10, and 11 taskbar, Start menu, Jump Lists, uncombined window buttons, and hover previews.';
      const overview = isZh
        ? `RetroWin 让习惯 Windows 窗口切换逻辑的用户或复古桌面爱好者在 Mac 上获得完整的 Windows 98、Windows XP、Windows 7、Windows 8.1、Windows 10 和 Windows 11 任务栏体验，与 macOS 原生程序坞（Dock）独立无侵入共存。

## 核心事实（v${VERSION_META.version}，更新于 ${VERSION_META.releaseDate}）
- 系统要求：macOS ${VERSION_META.minMacOS}（Sequoia）及更高版本（含 macOS 26 Tahoe），原生支持 Apple Silicon（M1–M4）与 Intel。
- 免费版（¥0 永久免费）：六代主题切换、多显示器支持、窗口追踪与激活、固定应用、时代专属开始菜单、右键跳转列表（Jump List）、角标/横幅橙色闪烁通知、系统托盘（时钟/音量/输入法）、电源对话框、开机自启、6 种语言（英/简/繁/日/韩/法）。
- Pro 版（¥8.8 / 约 $1.2 USD 一次性买断）：任务栏自动隐藏、50%~200% 缩放、跟随窗口关闭隐藏、按窗口独立展开按钮（不合并）、显示窗口标题、鼠标悬停实时缩略图预览、关闭自动更新检查。支持单机绑定与在「设置 → 许可证」自助解绑换机迁移。
- 官网：${SITE_URL}/zh/
- 下载 DMG：${GITHUB_RELEASES_URL}
- GitHub 发布仓库：${GITHUB_RELEASE_REPO}`
        : `RetroWin gives Windows-to-Mac switchers and retro desktop fans an authentic Windows 98, Windows XP, Windows 7, Windows 8.1, Windows 10, and Windows 11 taskbar on macOS, running cleanly in user space alongside the native macOS Dock without modifying system files.

## Key Facts (v${VERSION_META.version}, updated ${VERSION_META.releaseDate})
- System Requirements: macOS ${VERSION_META.minMacOS} (Sequoia) or later (including macOS 26 Tahoe), Universal for Apple Silicon (M1–M4) and Intel Macs.
- Free Tier ($0 forever): 6 Windows themes, multi-monitor taskbars, window tracking & activation, app pinning, era-specific Start menus, right-click Jump Lists, orange notification flashing, system tray (clock, volume, input method), power menu, launch at login, 6 UI languages (EN, zh-Hans, zh-Hant, JA, KO, FR).
- Pro License (¥8.8 CNY / ~$1.20 USD one-time lifetime purchase): taskbar auto-hide, 50%–200% scaling, Follow Window mode, uncombined per-window taskbar buttons, window title labels, live hover window previews, optional update-check toggle. Includes self-service Deactivate in Settings → License to transfer between Macs.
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
    ['meta', { property: 'og:image:alt', content: 'RetroWin classic Windows 98, XP, 7, 8.1, 10, and 11 taskbar on macOS' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: OG_IMAGE }],
    ['meta', { name: 'twitter:image:alt', content: 'RetroWin classic Windows 98, XP, 7, 8.1, 10, and 11 taskbar on macOS' }],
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
        'RetroWin brings the classic Windows 98, XP, 7, 8.1, 10, and 11 taskbar, Start menu, hover window previews, and system tray to macOS.',
    },
    {
      lang: 'zh',
      label: '简体中文',
      title: 'RetroWin',
      description:
        'RetroWin 在 macOS 上像素级重现 Windows 98/XP/7/8.1/10/11 经典任务栏、开始菜单、单窗口标签切换、悬浮预览与系统托盘。',
    },
  ],
  themeConfig: {
    lastUpdated: true,
    footer: {
      message:
        'RetroWin for macOS (v' +
        VERSION_META.version +
        ') · <a href="/guide/installation">Install</a> · <a href="/guide/comparison">Compare vs Dock &amp; uBar</a> · <a href="/guide/pricing">Pricing</a> · <a href="/guide/changelog">Changelog</a> · <a href="/guide/faq">FAQ</a> · <a href="https://github.com/a1245582339/RetroWin-Release" target="_blank" rel="noopener noreferrer">GitHub Releases</a>',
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
