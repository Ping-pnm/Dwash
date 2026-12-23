import { site, works } from '../site.js';
import { escapeHtml, tel } from './components.js';
import { structuredData } from '../seo.js';

const links = () => [
    ['/products', 'สินค้า'],
    ['/laundromat', 'เปิดร้านสะดวกซัก'],
    ...(works.length ? [['/works', 'ผลงาน']] : []),
    ['/about', 'เกี่ยวกับเรา'],
    ['/contact', 'ติดต่อเรา'],
];

const navItems = (path) => links().map(([href, label]) =>
    `<li><a class="nav-link" href="${href}"${href === path ? ' aria-current="page"' : ''}>${label}</a></li>`
).join('') + '<li><a class="nav-link nav-repair" href="/contact#repair">แจ้งซ่อม</a></li>';

export function layout({ path, title, description, body, noindex = false }) {
    const fullTitle = `${title} | ${site.thaiName.split(' ')[0]} Dwash`;
    const address = site.url && !noindex ? `${site.url}${path}` : '';
    return `<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(fullTitle)}</title>
    <meta name="description" content="${escapeHtml(description)}">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="th_TH">
    <meta property="og:site_name" content="${site.name}">
    <meta property="og:title" content="${escapeHtml(fullTitle)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    ${noindex ? '<meta name="robots" content="noindex">' : ''}
    ${address ? `<link rel="canonical" href="${address}">
    <meta property="og:url" content="${address}">
    <meta property="og:image" content="${site.url}/images/site/showroom.webp">` : ''}
    <script type="application/ld+json">${structuredData(path)}</script>
    <link rel="icon" href="/images/Dwash_logo.png">
    <link rel="stylesheet" href="/styles/app.css">
    <script src="/scripts/main.js" defer></script>
</head>
<body class="flex min-h-screen flex-col">
    <a class="skip-link" href="#main">ข้ามไปยังเนื้อหา</a>
    <header class="relative border-b border-slate-200 bg-white">
        <div class="wrap flex items-center justify-between gap-3 py-3">
            <a href="/" class="flex min-w-0 items-center gap-2 sm:gap-3"${path === '/' ? ' aria-current="page"' : ''}>
                <img src="/images/Dwash_logo.png" alt="" width="66" height="44" class="w-12 sm:w-16">
                <span class="leading-snug">
                    <span class="block font-bold text-brand-900">${site.name}</span>
                    <span class="block text-sm text-slate-600">${site.thaiName}</span>
                </span>
            </a>
            <nav aria-label="เมนูหลัก" class="hidden lg:block">
                <ul class="flex items-center gap-1">${navItems(path)}</ul>
            </nav>
            <details class="menu lg:hidden">
                <summary class="btn btn-outline">เมนู</summary>
                <nav aria-label="เมนูหลัก" class="menu-panel">
                    <ul class="wrap flex flex-col py-2">${navItems(path)}</ul>
                </nav>
            </details>
        </div>
    </header>
    <main id="main" tabindex="-1" class="flex-1">${body}</main>
    <footer class="bg-brand-950 text-white">
        <div class="wrap grid gap-6 py-10 text-sm sm:grid-cols-2">
            <div class="space-y-2">
                <p class="text-base font-bold">${site.thaiName}</p>
                <p class="max-w-md">${site.address}</p>
                <p>${site.hours}</p>
            </div>
            <div class="space-y-2 sm:text-end">
                <p>ฝ่ายขาย ${tel(site.salesPhone)}</p>
                <p>แจ้งซ่อม ${site.servicePhones.map((n) => tel(n)).join(' · ')}</p>
                <p><a class="link" href="mailto:${site.email}">${site.email}</a></p>
                <p><a class="link" href="${site.facebook}" target="_blank" rel="noopener noreferrer">Facebook: ${site.name}</a></p>
            </div>
        </div>
    </footer>
    <dialog id="line-dialog" aria-labelledby="line-dialog-title">
        <div class="flex items-start justify-between gap-4">
            <h2 id="line-dialog-title" class="h3">สแกนเพื่อคุยทาง LINE</h2>
            <form method="dialog"><button class="btn btn-outline" aria-label="ปิดหน้าต่าง LINE">ปิด</button></form>
        </div>
        <img src="/images/qr.png" alt="QR code LINE ของดีวอช" width="280" height="292" class="mx-auto my-4" loading="lazy">
        <p class="text-center">LINE ID: <strong>${site.lineId}</strong></p>
        <p class="mt-3 text-center text-sm text-slate-600">พิมพ์ข้อความนี้ในแชต: <span id="line-message" class="font-semibold text-slate-900"></span></p>
        <p class="mt-3 text-center"><a id="line-open" class="link-dark" target="_blank" rel="noopener noreferrer">เปิด LINE บนเครื่องนี้</a></p>
    </dialog>
</body>
</html>`;
}
