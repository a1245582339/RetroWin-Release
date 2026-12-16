import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

interface VersionMeta {
  version: string;
  releaseDate: string;
  minMacOS: string;
}

function loadVersionMeta(): VersionMeta {
  try {
    const raw = fs.readFileSync(path.join(__dirname, 'version.json'), 'utf8');
    const parsed = JSON.parse(raw) as Partial<VersionMeta>;
    return {
      version: parsed.version || '1.4.23',
      releaseDate: parsed.releaseDate || '2026-12-16',
      minMacOS: parsed.minMacOS || '15.0',
    };
  } catch {
    return {
      version: '1.4.23',
      releaseDate: '2026-12-16',
      minMacOS: '15.0',
    };
  }
}

export const VERSION_META = loadVersionMeta();
export const SITE_URL = 'https://retrowin.de5.net';
export const FAVICON_ICO = `${SITE_URL}/favicon.ico`;
export const APPLE_TOUCH_ICON = `${SITE_URL}/apple-touch-icon.png`;
export const SITE_ICON = `${SITE_URL}/icon-512.png`;
export const OG_IMAGE = `${SITE_URL}/og-card.png`;
export const GITHUB_RELEASE_REPO = 'https://github.com/a1245582339/RetroWin-Release';
export const GITHUB_RELEASES_URL = `${GITHUB_RELEASE_REPO}/releases`;

export const EN_KEYWORDS =
  'RetroWin, Windows taskbar for macOS, macOS Windows taskbar, Mac Dock alternative, Windows 98 taskbar Mac, Windows XP taskbar Mac, Windows 7 taskbar Mac, Windows 10 taskbar Mac, Windows 11 taskbar Mac, Mac Start menu, uncombine windows macOS, window hover preview Mac, uBar alternative, macOS Sequoia taskbar, macOS Tahoe taskbar';

export const ZH_KEYWORDS =
  'RetroWin, Mac 任务栏, macOS 任务栏, Mac Windows 风格任务栏, macOS Dock 替代, Windows 转 Mac 任务栏, Mac 开始菜单, Mac 窗口悬浮预览, Mac 窗口不合并, 复古任务栏, macOS 桌面美化, Windows 98 任务栏, Windows XP 任务栏, Windows 7 任务栏, Windows 10 任务栏, Windows 11 任务栏, uBar 替代';

const EN_PAGE_KEYWORDS: Record<string, string> = {
  '/': EN_KEYWORDS,
  '/guide/':
    'RetroWin documentation, macOS Windows taskbar guide, install RetroWin, Mac taskbar comparison, RetroWin Pro license, RetroWin changelog',
  '/guide/comparison':
    'macOS Windows taskbar comparison, RetroWin vs macOS Dock, RetroWin vs uBar, RetroWin vs Taskbar macOS, RetroWin vs Winstripe, OpenTaskbar alternative, Mac Dock replacement',
  '/guide/screenshots':
    'RetroWin screenshots, Windows 98 taskbar on Mac, Windows XP Start menu on Mac, Windows 7 Aero taskbar macOS, Windows 10 search taskbar Mac, Windows 11 centered taskbar macOS',
  '/guide/wallpapers':
    'classic Windows wallpapers for Mac, Windows XP Bliss wallpaper, Windows 98 Clouds wallpaper, Windows 7 Aero wallpaper, Windows 11 Bloom wallpaper',
  '/guide/installation':
    'download RetroWin DMG, install RetroWin macOS 15 Sequoia, macOS Tahoe taskbar, Gatekeeper Open Anyway, macOS Accessibility permission taskbar, uninstall RetroWin',
  '/guide/pricing':
    'RetroWin pricing, RetroWin Pro license, lifetime Mac taskbar app, WeChat Pay, Alipay, PayPal Mac utility, transfer license Mac',
  '/guide/changelog':
    'RetroWin changelog, RetroWin release notes, RetroWin latest version, Sparkle updates macOS taskbar',
  '/guide/faq':
    'RetroWin FAQ, Mac app damaged Gatekeeper xattr, macOS Accessibility permission, taskbar auto-hide Mac, multiple monitors taskbar macOS, transfer RetroWin license',
  '/guide/contact':
    'RetroWin support, RetroWin contact email, license key activation help, GitHub Issues RetroWin',
};

const ZH_PAGE_KEYWORDS: Record<string, string> = {
  '/zh/': ZH_KEYWORDS,
  '/zh/guide/':
    'RetroWin 使用指南, Mac Windows 任务栏教程, RetroWin 安装, Mac Dock 替代对比, RetroWin 价格, RetroWin 更新日志',
  '/zh/guide/comparison':
    'macOS Windows 风格任务栏对比, RetroWin 对比原生 Dock, RetroWin 对比 uBar, Taskbar macOS 对比, Winstripe 对比, Windows 转 Mac 必装工具, Mac 多窗口平铺切换',
  '/zh/guide/screenshots':
    'RetroWin 截图, Mac Windows 任务栏效果, Windows 98 任务栏 Mac, Windows XP 双栏开始菜单 Mac, Windows 7 任务栏 macOS, Windows 11 居中任务栏与快捷设置',
  '/zh/guide/wallpapers':
    'Windows 经典壁纸下载, Windows XP Bliss 蓝天白云壁纸, Windows 98 白云壁纸, Windows 7 默认壁纸, Windows 11 Bloom 壁纸, Mac 复古桌面壁纸',
  '/zh/guide/installation':
    'RetroWin 下载, RetroWin DMG 安装, macOS 15 Sequoia 任务栏, macOS 26 Tahoe 兼容, Gatekeeper 已损坏仍要打开, macOS 辅助功能权限, RetroWin 卸载方法',
  '/zh/guide/pricing':
    'RetroWin 价格, RetroWin Pro 许可证, ¥8.8 买断 Mac 软件, 换电脑解绑迁移许可证, 微信支付, 支付宝, PayPal',
  '/zh/guide/changelog':
    'RetroWin 更新日志, RetroWin 最新版本, RetroWin 发布记录, Sparkle 自动更新',
  '/zh/guide/faq':
    'RetroWin 常见问题, Mac 提示应用已损坏 xattr, 辅助功能权限开启, 任务栏自动隐藏, 多显示器独立任务栏, 许可证换机解绑',
  '/zh/guide/contact':
    'RetroWin 联系我们, RetroWin 客服微信, 许可证密钥激活支持, GitHub Issues 反馈',
};

export function keywordsForRoute(routePath: string): string {
  const normalized = normalizeRoutePath(routePath);
  if (isZhRoute(normalized)) {
    return ZH_PAGE_KEYWORDS[normalized] ?? ZH_KEYWORDS;
  }
  return EN_PAGE_KEYWORDS[normalized] ?? EN_KEYWORDS;
}

export function normalizeRoutePath(routePath: string): string {
  if (!routePath || routePath === '/' || routePath === '/index') {
    return '/';
  }

  let clean = routePath.replace(/\.html$/, '');
  if (clean.endsWith('/index')) {
    clean = clean.slice(0, -'/index'.length) || '/';
  }
  if (!clean.startsWith('/')) {
    clean = `/${clean}`;
  }
  if (clean === '/zh') {
    return '/zh/';
  }
  if (clean === '/guide') {
    return '/guide/';
  }
  if (clean === '/zh/guide') {
    return '/zh/guide/';
  }
  return clean;
}

export function isZhRoute(routePath: string): boolean {
  const clean = normalizeRoutePath(routePath);
  return clean === '/zh/' || clean.startsWith('/zh/');
}

export function toEnPath(routePath: string): string {
  const clean = normalizeRoutePath(routePath);
  if (!isZhRoute(clean)) {
    return clean;
  }
  if (clean === '/zh/') {
    return '/';
  }
  return clean.replace(/^\/zh/, '') || '/';
}

export function toZhPath(routePath: string): string {
  const clean = normalizeRoutePath(routePath);
  if (isZhRoute(clean)) {
    return clean;
  }
  if (clean === '/') {
    return '/zh/';
  }
  return `/zh${clean}`;
}

export function absoluteUrl(routePath: string): string {
  const clean = normalizeRoutePath(routePath);
  return clean === '/' ? `${SITE_URL}/` : `${SITE_URL}${clean}`;
}

function jsonLdScript(data: Record<string, unknown>): string {
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

function stripMarkdownToPlainText(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, match => {
      const inner = match.replace(/^```[^\n]*\n?/, '').replace(/\n?```$/, '').trim();
      return inner ? ` (${inner}) ` : ' ';
    })
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^\s*[-*]\s+/gm, '• ')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/\n{2,}/g, ' ')
    .replace(/\n/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function loadFaqFromMdx(relPath: string): { question: string; answer: string }[] {
  const fullPath = path.join(__dirname, relPath);
  if (!fs.existsSync(fullPath)) {
    return [];
  }
  const lines = fs.readFileSync(fullPath, 'utf8').split(/\r?\n/);
  const items: { question: string; answer: string }[] = [];
  let currentQ: string | null = null;
  let answerLines: string[] = [];

  const flush = () => {
    if (currentQ) {
      const plainAnswer = stripMarkdownToPlainText(answerLines.join('\n'));
      if (plainAnswer) {
        items.push({ question: currentQ.trim(), answer: plainAnswer });
      }
    }
  };

  for (const line of lines) {
    if (line.startsWith('## ')) {
      flush();
      currentQ = line.slice(3);
      answerLines = [];
    } else if (currentQ !== null) {
      answerLines.push(line);
    }
  }
  flush();
  return items;
}

const BREADCRUMB_LABELS_EN: Record<string, string> = {
  '/guide/': 'Guide',
  '/guide/comparison': 'Comparison',
  '/guide/screenshots': 'Screenshots',
  '/guide/wallpapers': 'Wallpapers',
  '/guide/installation': 'Installation',
  '/guide/pricing': 'Pricing',
  '/guide/changelog': 'Changelog',
  '/guide/faq': 'FAQ',
  '/guide/contact': 'Contact',
};

const BREADCRUMB_LABELS_ZH: Record<string, string> = {
  '/zh/guide/': '指南',
  '/zh/guide/comparison': '功能与同类对比',
  '/zh/guide/screenshots': '截图展示',
  '/zh/guide/wallpapers': '经典壁纸',
  '/zh/guide/installation': '安装指南',
  '/zh/guide/pricing': '购买许可证',
  '/zh/guide/changelog': '更新日志',
  '/zh/guide/faq': '常见问题',
  '/zh/guide/contact': '联系我们',
};

const PRODUCT_INTENT_EN_PATHS = new Set([
  '/',
  '/guide/',
  '/guide/comparison',
  '/guide/screenshots',
  '/guide/installation',
  '/guide/pricing',
  '/guide/changelog',
]);

function buildOrganizationNode(): Record<string, unknown> {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'RetroWin',
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: SITE_ICON,
      width: 512,
      height: 512,
    },
    email: 'zhipeng.0216@qq.com',
    sameAs: [GITHUB_RELEASE_REPO],
  };
}

function buildWebsiteNode(isZh: boolean): Record<string, unknown> {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'RetroWin',
    alternateName: isZh
      ? 'RetroWin macOS 经典 Windows 任务栏'
      : 'RetroWin Windows Taskbar for macOS',
    url: `${SITE_URL}/`,
    inLanguage: ['en', 'zh-CN'],
    publisher: { '@id': `${SITE_URL}/#organization` },
    description: isZh
      ? 'RetroWin 官方网站：在 macOS 上像素级重现 Windows 98/XP/7/8.1/10/11 任务栏、开始菜单、窗口预览与系统托盘的原生效能工具。'
      : 'Official site for RetroWin, a native macOS desktop utility that recreates the Windows 98, XP, 7, 8.1, 10, and 11 taskbar, Start menu, window previews, and system tray.',
  };
}

function buildSoftwareNode(isZh: boolean): Record<string, unknown> {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/#software`,
    name: 'RetroWin',
    applicationCategory: 'DesktopEnhancementApplication',
    applicationSubCategory: isZh ? 'macOS 任务栏与窗口管理工具' : 'macOS Taskbar & Window Manager',
    operatingSystem: `macOS ${VERSION_META.minMacOS} (Sequoia) or later (Apple Silicon & Intel)`,
    softwareVersion: VERSION_META.version,
    dateModified: VERSION_META.releaseDate,
    inLanguage: ['en', 'zh-Hans', 'zh-Hant', 'ja', 'ko', 'fr'],
    url: isZh ? `${SITE_URL}/zh/` : `${SITE_URL}/`,
    downloadUrl: GITHUB_RELEASES_URL,
    releaseNotes: isZh ? `${SITE_URL}/zh/guide/changelog` : `${SITE_URL}/guide/changelog`,
    image: SITE_ICON,
    screenshot: [
      'https://github.com/a1245582339/picx-images-hosting/raw/master/98bar.lw9claato.webp',
      'https://github.com/a1245582339/picx-images-hosting/raw/master/xpbar.99tvrocxu7.webp',
      'https://github.com/a1245582339/picx-images-hosting/raw/master/7bar.2vf9w2v1aj.webp',
      'https://github.com/a1245582339/picx-images-hosting/raw/master/11bar.webp',
    ],
    description: isZh
      ? '基于 Swift 与 AppKit 开发的原生 macOS 桌面任务栏应用（非虚拟机或 Windows 模拟器）。在 Mac 上还原 Windows 98、XP、7、8.1、10、11 任务栏、开始菜单、跳转列表、单窗口平铺标签、悬浮预览与系统托盘，与原生 Dock 独立共存。'
      : 'Native Swift and AppKit macOS taskbar utility (not a virtual machine or Windows emulator). Recreates the Windows 98, XP, 7, 8.1, 10, and 11 taskbar, Start menu, Jump Lists, uncombined window buttons, hover previews, and system tray alongside the native macOS Dock.',
    featureList: isZh
      ? [
          '六代经典主题：Windows 98、Windows XP、Windows 7、Windows 8.1、Windows 10、Windows 11',
          '独立开始菜单、右键跳转列表（Jump List）、Win10 搜索框/任务视图、Win11 快捷设置面板',
          '多显示器独立任务栏配置与自动留白防遮挡',
          '按窗口独立展开按钮、显示窗口标题、点击激活/隐藏、鼠标悬停窗口实时缩略图预览',
          '应用角标与通知中心横幅橙色闪烁提醒',
          '与 macOS 原生程序坞（Dock）无侵入共存，不修改系统文件',
        ]
      : [
          'Six era-accurate themes: Windows 98, Windows XP, Windows 7, Windows 8.1, Windows 10, and Windows 11',
          'Era-specific Start menus, right-click Jump Lists, Win10 Search box & Task View, and Win11 Quick Settings flyout',
          'Independent multi-monitor taskbars with automatic window overlap protection',
          'Uncombined per-window taskbar buttons, window titles, click-to-toggle visibility, and live hover window previews',
          'Orange taskbar flashing alerts for macOS app badges and Notification Center banners',
          'Runs cleanly in user space alongside the native macOS Dock without modifying system files',
        ],
    author: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    sameAs: [GITHUB_RELEASE_REPO],
    offers: [
      {
        '@type': 'Offer',
        name: isZh ? '免费版（核心功能永久免费）' : 'Free (Core features free forever)',
        price: '0',
        priceCurrency: 'CNY',
        availability: 'https://schema.org/InStock',
        url: GITHUB_RELEASES_URL,
      },
      {
        '@type': 'Offer',
        name: isZh ? 'Pro 版（一次性买断终身许可证）' : 'Pro (One-time lifetime license, ~1.20 USD)',
        price: '8.8',
        priceCurrency: 'CNY',
        availability: 'https://schema.org/InStock',
        url: isZh ? `${SITE_URL}/zh/guide/pricing` : `${SITE_URL}/guide/pricing`,
      },
    ],
  };
}

function buildBreadcrumbNode(cleanPath: string, isZh: boolean): Record<string, unknown> | null {
  const labels = isZh ? BREADCRUMB_LABELS_ZH : BREADCRUMB_LABELS_EN;
  const label = labels[cleanPath];
  if (!label) {
    return null;
  }

  const homeItem = {
    '@type': 'ListItem',
    position: 1,
    name: 'RetroWin',
    item: isZh ? `${SITE_URL}/zh/` : `${SITE_URL}/`,
  };
  const guideRoot = isZh ? '/zh/guide/' : '/guide/';

  if (cleanPath === guideRoot) {
    return {
      '@type': 'BreadcrumbList',
      itemListElement: [
        homeItem,
        {
          '@type': 'ListItem',
          position: 2,
          name: label,
          item: absoluteUrl(cleanPath),
        },
      ],
    };
  }

  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      homeItem,
      {
        '@type': 'ListItem',
        position: 2,
        name: labels[guideRoot],
        item: absoluteUrl(guideRoot),
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: label,
        item: absoluteUrl(cleanPath),
      },
    ],
  };
}

export function entityGraphJsonLd(routePath: string): string {
  const clean = normalizeRoutePath(routePath);
  const isZh = isZhRoute(clean);
  const enEquivalent = toEnPath(clean);

  const graph: Record<string, unknown>[] = [
    buildOrganizationNode(),
    buildWebsiteNode(isZh),
  ];

  if (PRODUCT_INTENT_EN_PATHS.has(enEquivalent)) {
    graph.push(buildSoftwareNode(isZh));
  }

  const breadcrumb = buildBreadcrumbNode(clean, isZh);
  if (breadcrumb) {
    graph.push(breadcrumb);
  }

  return jsonLdScript({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}

export function faqJsonLd(routePath: string): string | undefined {
  const clean = normalizeRoutePath(routePath);
  let items: { question: string; answer: string }[] = [];
  if (clean === '/guide/faq') {
    items = loadFaqFromMdx('docs/en/guide/_faq.mdx');
  } else if (clean === '/zh/guide/faq') {
    items = loadFaqFromMdx('docs/zh/guide/_faq.mdx');
  }
  if (items.length === 0) {
    return undefined;
  }
  return jsonLdScript({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  });
}
