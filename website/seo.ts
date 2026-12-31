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
      version: parsed.version || '1.4.24',
      releaseDate: parsed.releaseDate || '2026-12-31',
      minMacOS: parsed.minMacOS || '15.0',
    };
  } catch {
    return {
      version: '1.4.24',
      releaseDate: '2026-12-31',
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
  'RetroWin, Windows 11 taskbar for macOS, Windows 10 taskbar for macOS, Windows taskbar for macOS, Mac Dock alternative, uBar alternative, WinBar alternative, macOS window manager, uncombine windows macOS, window hover preview Mac, Mac Start menu, macOS Sequoia taskbar, macOS Tahoe taskbar, Windows 7 taskbar Mac, Windows XP taskbar Mac, Windows 98 taskbar Mac';

export const ZH_KEYWORDS =
  'RetroWin, Mac 任务栏, macOS 任务栏, Mac Windows 11 任务栏, Mac Windows 10 任务栏, macOS Dock 替代, uBar 替代, WinBar 替代, Windows 转 Mac 任务栏, Mac 多窗口平铺切换, Mac 窗口不合并, Mac 窗口悬浮预览, Mac 开始菜单, macOS 桌面效率工具, Windows 7 任务栏, Windows XP 任务栏, Windows 98 任务栏';

const EN_PAGE_KEYWORDS: Record<string, string> = {
  '/': EN_KEYWORDS,
  '/guide/':
    'RetroWin documentation, macOS Windows 11 taskbar guide, install RetroWin, Mac taskbar comparison, uBar WinBar alternative, RetroWin Pro license, RetroWin changelog',
  '/guide/comparison':
    'macOS Windows taskbar comparison, RetroWin vs uBar, RetroWin vs WinBar, RetroWin vs macOS Dock, RetroWin vs Taskbar macOS, RetroWin vs Winstripe, OpenTaskbar alternative, Mac Dock replacement',
  '/guide/screenshots':
    'RetroWin screenshots, Windows 11 centered taskbar macOS, Windows 10 search taskbar Mac, Windows 7 Aero taskbar macOS, Windows XP Start menu on Mac, Windows 98 taskbar on Mac',
  '/guide/wallpapers':
    'Windows 11 Bloom wallpaper, Windows 10 wallpaper, Windows 7 Aero wallpaper, Windows XP Bliss wallpaper, Windows 98 Clouds wallpaper, Windows wallpapers for Mac',
  '/guide/installation':
    'download RetroWin DMG, install RetroWin macOS 15 Sequoia, macOS Tahoe taskbar, Gatekeeper Open Anyway, macOS Accessibility permission taskbar, uninstall RetroWin',
  '/guide/pricing':
    'RetroWin pricing, RetroWin Pro license, lifetime Mac taskbar app, cheaper than uBar WinBar, WeChat Pay, Alipay, PayPal Mac utility, transfer license Mac',
  '/guide/changelog':
    'RetroWin changelog, RetroWin release notes, RetroWin latest version, macOS Tahoe compatibility, Sparkle updates macOS taskbar',
  '/guide/faq':
    'RetroWin FAQ, modern Windows 11 taskbar macOS, RetroWin vs uBar WinBar stability, Mac app damaged Gatekeeper xattr, macOS Accessibility permission, taskbar auto-hide Mac, multiple monitors taskbar macOS, transfer RetroWin license',
  '/guide/contact':
    'RetroWin support, RetroWin contact email, license key activation help, GitHub Issues RetroWin',
  '/guide/terms':
    'RetroWin Terms of Service, RetroWin Pro license terms, macOS software EULA, device transfer',
  '/guide/privacy':
    'RetroWin Privacy Policy, macOS Accessibility privacy, zero telemetry Mac taskbar, offline RSA license',
  '/guide/refund':
    'RetroWin Refund Policy, RetroWin Pro 14-day refund, license refund macOS software',
};

const ZH_PAGE_KEYWORDS: Record<string, string> = {
  '/zh/': ZH_KEYWORDS,
  '/zh/guide/':
    'RetroWin 使用指南, Mac Windows 11 任务栏教程, RetroWin 安装, uBar WinBar 替代对比, RetroWin 价格, RetroWin 更新日志',
  '/zh/guide/comparison':
    'macOS Windows 风格任务栏对比, RetroWin 对比 uBar, RetroWin 对比 WinBar, RetroWin 对比原生 Dock, Taskbar macOS 对比, Winstripe 对比, Windows 转 Mac 必装工具, Mac 多窗口平铺切换',
  '/zh/guide/screenshots':
    'RetroWin 截图, Windows 11 居中任务栏与快捷设置, Windows 10 搜索任务栏 Mac, Windows 7 任务栏 macOS, Windows XP 双栏开始菜单 Mac, Windows 98 任务栏 Mac',
  '/zh/guide/wallpapers':
    'Windows 11 Bloom 壁纸, Windows 10 壁纸, Windows 7 默认壁纸, Windows XP Bliss 蓝天白云壁纸, Windows 98 白云壁纸, Windows 原版壁纸下载',
  '/zh/guide/installation':
    'RetroWin 下载, RetroWin DMG 安装, macOS 15 Sequoia 任务栏, macOS 26 Tahoe 兼容, Gatekeeper 已损坏仍要打开, macOS 辅助功能权限, RetroWin 卸载方法',
  '/zh/guide/pricing':
    'RetroWin 价格, RetroWin Pro 许可证, ¥8.8 买断 Mac 软件, uBar WinBar 平替, 换电脑解绑迁移许可证, 微信支付, 支付宝, PayPal',
  '/zh/guide/changelog':
    'RetroWin 更新日志, RetroWin 最新版本, macOS 26 Tahoe 适配, RetroWin 发布记录, Sparkle 自动更新',
  '/zh/guide/faq':
    'RetroWin 常见问题, Mac 现代 Win11 任务栏, RetroWin 对比 uBar WinBar 稳定性, Mac 提示应用已损坏 xattr, 辅助功能权限开启, 任务栏自动隐藏, 多显示器独立任务栏, 许可证换机解绑',
  '/zh/guide/contact':
    'RetroWin 联系我们, RetroWin 客服微信, 许可证密钥激活支持, GitHub Issues 反馈',
  '/zh/guide/terms':
    'RetroWin 服务条款, RetroWin Pro 授权协议, 一次性买断许可证条款',
  '/zh/guide/privacy':
    'RetroWin 隐私政策, macOS 辅助功能隐私, 本地运行零遥测, 离线许可证验签',
  '/zh/guide/refund':
    'RetroWin 退款政策, RetroWin Pro 14天退款, 软件许可证退款说明',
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
  '/guide/terms': 'Terms of Service',
  '/guide/privacy': 'Privacy Policy',
  '/guide/refund': 'Refund Policy',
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
  '/zh/guide/terms': '服务条款',
  '/zh/guide/privacy': '隐私政策',
  '/zh/guide/refund': '退款政策',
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
      ? 'RetroWin macOS Windows 11/10 任务栏与多窗口管理工具'
      : 'RetroWin Windows 11/10 Taskbar & Window Manager for macOS',
    url: `${SITE_URL}/`,
    inLanguage: ['en', 'zh-CN'],
    publisher: { '@id': `${SITE_URL}/#organization` },
    description: isZh
      ? 'RetroWin 官方网站：面向 Windows 转 Mac 用户的原生 macOS 任务栏与多窗口生产力工具，内置简洁现代的 Windows 11/10 任务栏（快捷设置、搜索框、单窗口平铺、悬停预览、多屏防遮挡），并支持一键切换 Win7/XP/98/8.1 经典主题。'
      : 'Official site for RetroWin, a native macOS taskbar and multi-window productivity utility offering clean modern Windows 11 and Windows 10 taskbars (Quick Settings, Search, uncombined per-window buttons, hover previews, multi-monitor support) plus classic Windows 7, XP, 98, and 8.1 themes.',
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
      'https://github.com/a1245582339/picx-images-hosting/raw/master/11bar.webp',
      'https://github.com/a1245582339/picx-images-hosting/raw/master/ScreenShot_2026-02-24_144429_819.5q7ybtkxz9.webp',
      'https://github.com/a1245582339/picx-images-hosting/raw/master/7bar.2vf9w2v1aj.webp',
      'https://github.com/a1245582339/picx-images-hosting/raw/master/xpbar.99tvrocxu7.webp',
      'https://github.com/a1245582339/picx-images-hosting/raw/master/98bar.lw9claato.webp',
    ],
    description: isZh
      ? '基于 Swift 与 AppKit 开发的原生 macOS 桌面任务栏与多窗口生产力工具（非虚拟机或 Windows 模拟器）。开箱即提供简洁现代的 Windows 11（居中/靠左 Mica 质感与快捷设置）与 Windows 10（深浅色扁平栏、搜索框与任务视图）主力任务栏，同时内置 Win7、XP、98、8.1 经典主题可自由切换；支持单窗口独立展开、窗口标题、悬停实时预览、右键跳转列表、多显示器防遮挡及微信/Chrome/VS Code 专项兼容，与原生 Dock 无侵入共存。'
      : 'Native Swift and AppKit macOS taskbar and multi-window productivity utility (not a VM or Windows emulator). Delivers clean, modern Windows 11 (centered/left Mica bar & Quick Settings) and Windows 10 (flat light/dark bar, Search & Task View) daily-driver taskbars alongside optional classic Windows 7, XP, 98, and 8.1 themes — with uncombined per-window buttons, window titles, live hover previews, Jump Lists, multi-monitor support, and active macOS 15–26 Tahoe compatibility.',
    featureList: isZh
      ? [
          '现代与经典六代主题自由切换：主力推荐简洁现代的 Windows 11 / Windows 10，同时完整内置 Windows 7、XP、98、8.1',
          '高效 Windows 式多窗口切换：按应用独立开启多窗口平铺展开（不合并）、显示窗口标题、底层 CGWindowID 稳定排序不乱序、点击显隐与鼠标悬停实时缩略图预览',
          '完整现代系统交互：Windows 11 快捷设置面板（Wi-Fi/蓝牙/专注/夜览/亮度/音量/实时电量）、Windows 10 搜索框与任务视图（联动调度中心）及随主题换皮的右键 Jump List',
          '多显示器独立任务栏与自动留白防遮挡，支持贴边自动隐藏与 50%–200% 无级缩放',
          '面向日常主力的稳定性与兼容性：纯原生 Swift/AppKit、完整适配 macOS 15 Sequoia 与 macOS 26 Tahoe、专项优化微信右键避让与最小化唤醒、固定签名证书跨版本升级保留辅助功能权限',
          '应用角标与通知中心横幅橙色闪烁提醒，与 macOS 原生程序坞（Dock）无侵入共存，无需关闭 SIP',
        ]
      : [
          'Modern daily-driver & classic themes: clean Windows 11 (centered/left Mica) and Windows 10 (flat light/dark) plus classic Windows 7, XP, 98, and 8.1',
          'Per-app multi-window productivity: uncombined per-window buttons, live window titles, CGWindowID-stable drag ordering across tab switches, click-to-toggle, and live hover thumbnail previews',
          'Full modern desktop controls: Windows 11 Quick Settings flyout (Wi-Fi, Bluetooth, Focus, Night Shift, Brightness, Volume, Battery), Windows 10 Search box & Task View, and right-click Jump Lists',
          'Independent multi-monitor taskbars with automatic maximized-window overlap guard, edge auto-hide, and 50%–200% scaling',
          'Production-grade macOS reliability: native Swift/AppKit, actively updated for macOS 15 Sequoia and macOS 26 Tahoe, WeChat/VS Code/Chrome edge-case fixes, and stable certificate signing so Accessibility permissions persist across updates',
          'Orange notification flashing for app badges and Notification Center banners; runs cleanly in user space alongside the native macOS Dock without disabling SIP',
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
        name: isZh ? 'Pro 版（一次性买断终身许可证）' : 'Pro (One-time lifetime license, ¥8.8 CNY / $2 USD via PayPal)',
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
