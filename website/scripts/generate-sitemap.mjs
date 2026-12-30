import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEBSITE_DIR = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(WEBSITE_DIR, '..');

const SITE_URL = 'https://retrowin.de5.net';

/**
 * Canonical route pairs (enPath, zhPath) with their backing source files for authentic git lastmod.
 */
const ROUTE_PAIRS = [
  {
    enPath: '/',
    zhPath: '/zh/',
    enSource: 'website/docs/en/index.md',
    zhSource: 'website/docs/zh/index.md',
    changefreq: 'weekly',
    priority: '1.0',
    images: [
      {
        loc: `${SITE_URL}/og-card.png`,
        titleEn: 'RetroWin modern Windows 11, 10 and classic 7, XP, 98, 8.1 taskbar on macOS',
        titleZh: 'RetroWin macOS 现代 Windows 11/10 任务栏与多窗口管理工具（内置 Win7/XP/98/8.1）',
      },
    ],
  },
  {
    enPath: '/guide/',
    zhPath: '/zh/guide/',
    enSource: 'website/docs/en/guide/index.md',
    zhSource: 'website/docs/zh/guide/index.md',
    changefreq: 'weekly',
    priority: '0.85',
  },
  {
    enPath: '/guide/comparison',
    zhPath: '/zh/guide/comparison',
    enSource: 'website/docs/en/guide/comparison.md',
    zhSource: 'website/docs/zh/guide/comparison.md',
    changefreq: 'monthly',
    priority: '0.9',
  },
  {
    enPath: '/guide/screenshots',
    zhPath: '/zh/guide/screenshots',
    enSource: 'website/docs/en/guide/screenshots.md',
    zhSource: 'website/docs/zh/guide/screenshots.md',
    changefreq: 'monthly',
    priority: '0.85',
    images: [
      {
        loc: 'https://github.com/a1245582339/picx-images-hosting/raw/master/11bar.webp',
        titleEn: 'RetroWin Windows 11 centered modern taskbar on macOS',
        titleZh: 'RetroWin Windows 11 居中现代任务栏（macOS）',
      },
      {
        loc: 'https://github.com/a1245582339/picx-images-hosting/raw/master/ScreenShot_2026-02-24_144429_819.5q7ybtkxz9.webp',
        titleEn: 'RetroWin Windows 10 modern taskbar with search box on macOS',
        titleZh: 'RetroWin Windows 10 现代任务栏与搜索框（macOS）',
      },
      {
        loc: 'https://github.com/a1245582339/picx-images-hosting/raw/master/7bar.2vf9w2v1aj.webp',
        titleEn: 'RetroWin Windows 7 Aero taskbar on macOS',
        titleZh: 'RetroWin Windows 7 Aero 任务栏（macOS）',
      },
      {
        loc: 'https://github.com/a1245582339/picx-images-hosting/raw/master/xpbar.99tvrocxu7.webp',
        titleEn: 'RetroWin Windows XP Luna taskbar on macOS',
        titleZh: 'RetroWin Windows XP 经典任务栏（macOS）',
      },
      {
        loc: 'https://github.com/a1245582339/picx-images-hosting/raw/master/98bar.lw9claato.webp',
        titleEn: 'RetroWin Windows 98 style taskbar on macOS',
        titleZh: 'RetroWin Windows 98 风格任务栏（macOS）',
      },
      {
        loc: 'https://github.com/a1245582339/picx-images-hosting/raw/master/81bar.eeb244f.webp',
        titleEn: 'RetroWin Windows 8.1 taskbar on macOS',
        titleZh: 'RetroWin Windows 8.1 风格任务栏（macOS）',
      },
    ],
  },
  {
    enPath: '/guide/installation',
    zhPath: '/zh/guide/installation',
    enSource: 'website/docs/en/guide/installation.md',
    zhSource: 'website/docs/zh/guide/installation.md',
    changefreq: 'monthly',
    priority: '0.9',
  },
  {
    enPath: '/guide/pricing',
    zhPath: '/zh/guide/pricing',
    enSource: 'website/docs/en/guide/pricing.md',
    zhSource: 'website/docs/zh/guide/pricing.md',
    changefreq: 'monthly',
    priority: '0.9',
  },
  {
    enPath: '/guide/changelog',
    zhPath: '/zh/guide/changelog',
    enSource: 'website/docs/en/guide/changelog.md',
    zhSource: 'website/docs/zh/guide/changelog.md',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    enPath: '/guide/faq',
    zhPath: '/zh/guide/faq',
    enSource: 'website/docs/en/guide/_faq.mdx',
    zhSource: 'website/docs/zh/guide/_faq.mdx',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    enPath: '/guide/wallpapers',
    zhPath: '/zh/guide/wallpapers',
    enSource: 'website/docs/en/guide/wallpapers.md',
    zhSource: 'website/docs/zh/guide/wallpapers.md',
    changefreq: 'monthly',
    priority: '0.6',
  },
  {
    enPath: '/guide/contact',
    zhPath: '/zh/guide/contact',
    enSource: 'website/docs/en/guide/contact.md',
    zhSource: 'website/docs/zh/guide/contact.md',
    changefreq: 'monthly',
    priority: '0.5',
  },
  {
    enPath: '/guide/terms',
    zhPath: '/zh/guide/terms',
    enSource: 'website/docs/en/guide/terms.md',
    zhSource: 'website/docs/zh/guide/terms.md',
    changefreq: 'yearly',
    priority: '0.3',
  },
  {
    enPath: '/guide/privacy',
    zhPath: '/zh/guide/privacy',
    enSource: 'website/docs/en/guide/privacy.md',
    zhSource: 'website/docs/zh/guide/privacy.md',
    changefreq: 'yearly',
    priority: '0.3',
  },
  {
    enPath: '/guide/refund',
    zhPath: '/zh/guide/refund',
    enSource: 'website/docs/en/guide/refund.md',
    zhSource: 'website/docs/zh/guide/refund.md',
    changefreq: 'yearly',
    priority: '0.3',
  },
];

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getLastMod(relFilePath) {
  const fullPath = path.join(REPO_ROOT, relFilePath);
  const today = new Date().toISOString().slice(0, 10);
  if (!fs.existsSync(fullPath)) {
    return today;
  }
  try {
    // If file has local uncommitted modifications or is untracked, use file mtime date.
    const status = execFileSync('git', ['status', '--porcelain', '--', relFilePath], {
      cwd: REPO_ROOT,
      encoding: 'utf8',
    }).trim();
    if (status) {
      const mtime = fs.statSync(fullPath).mtime;
      return mtime.toISOString().slice(0, 10);
    }
    const gitDate = execFileSync('git', ['log', '-1', '--format=%cs', '--', relFilePath], {
      cwd: REPO_ROOT,
      encoding: 'utf8',
    }).trim();
    return gitDate || today;
  } catch {
    return today;
  }
}

function renderUrlEntry({ loc, lastmod, changefreq, priority, enUrl, zhUrl, images, isZh }) {
  const imageXml = (images || [])
    .map(
      img => `    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>
      <image:title>${escapeXml(isZh ? img.titleZh : img.titleEn)}</image:title>
    </image:image>`
    )
    .join('\n');

  return [
    '  <url>',
    `    <loc>${escapeXml(loc)}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(enUrl)}" />`,
    `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${escapeXml(zhUrl)}" />`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(enUrl)}" />`,
    ...(imageXml ? [imageXml] : []),
    '  </url>',
  ].join('\n');
}

const entries = [];
for (const pair of ROUTE_PAIRS) {
  const enUrl = `${SITE_URL}${pair.enPath}`;
  const zhUrl = `${SITE_URL}${pair.zhPath}`;
  entries.push(
    renderUrlEntry({
      loc: enUrl,
      lastmod: getLastMod(pair.enSource),
      changefreq: pair.changefreq,
      priority: pair.priority,
      enUrl,
      zhUrl,
      images: pair.images,
      isZh: false,
    })
  );
  entries.push(
    renderUrlEntry({
      loc: zhUrl,
      lastmod: getLastMod(pair.zhSource),
      changefreq: pair.changefreq,
      priority: pair.priority,
      enUrl,
      zhUrl,
      images: pair.images,
      isZh: true,
    })
  );
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join('\n')}
</urlset>
`;

const publicOut = path.join(WEBSITE_DIR, 'docs/public/sitemap.xml');
fs.writeFileSync(publicOut, xml, 'utf8');

const buildDir = path.join(WEBSITE_DIR, 'doc_build');
if (fs.existsSync(buildDir)) {
  fs.writeFileSync(path.join(buildDir, 'sitemap.xml'), xml, 'utf8');
}

console.log(`Generated sitemap.xml with ${entries.length} canonical URLs under ${SITE_URL}`);
