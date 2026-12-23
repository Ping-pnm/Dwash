import { site } from '../site.js';

export const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const tel = (number, className = 'link') =>
    `<a class="${className} whitespace-nowrap" href="tel:${number.replaceAll('-', '')}">${number}</a>`;

export function lineHref(message) {
    return `https://line.me/R/oaMessage/${encodeURIComponent(site.lineId)}/?${encodeURIComponent(message)}`;
}

export function lineButton(label, message, extra = '') {
    return `<a class="btn btn-line ${extra}" href="${escapeHtml(lineHref(message))}" data-line="${escapeHtml(message)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}

export const image = (name, alt, className = '', eager = false) =>
    `<img src="/images/site/${name}.webp" alt="${escapeHtml(alt)}" class="${className}"${name === 'showroom' ? ' width="1200" height="900"' : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;

export const pageTitle = (title, lead) => `
<div class="wrap pt-10 sm:pt-14">
    <h1 class="h1">${title}</h1>
    ${lead ? `<p class="lead mt-3">${lead}</p>` : ''}
</div>`;

export const proof = () => `
<dl class="grid gap-6 sm:grid-cols-3">
    ${[
        ['15+ ปี', 'ประสบการณ์ธุรกิจหยอดเหรียญ'],
        ['4,000+', 'ลูกค้าปัจจุบัน'],
        ['1–2 ปี', 'รับประกันสินค้า'],
    ].map(([figure, label]) => `
    <div class="flex flex-col-reverse">
        <dt class="text-slate-600">${label}</dt>
        <dd class="text-4xl font-bold text-brand-900">${figure}</dd>
    </div>`).join('')}
</dl>`;

export const productCard = (category) => `
<article class="card flex flex-col">
    <div class="flex h-48 items-center justify-center bg-brand-50 p-4">
        ${image(category.image, category.name, 'max-h-full w-auto object-contain')}
    </div>
    <div class="flex flex-1 flex-col gap-2 p-5">
        <h3 class="h3">${category.name}</h3>
        <p class="text-slate-600">${category.summary}</p>
        <div class="mt-auto pt-3">
            ${lineButton('ขอใบเสนอราคา', `สนใจขอใบเสนอราคา: ${category.name}`, 'w-full')}
        </div>
    </div>
</article>`;

export const closing = (heading, message) => `
<section class="bg-brand-900 text-white">
    <div class="wrap flex flex-col items-start gap-4 py-12 sm:flex-row sm:items-center sm:justify-between">
        <h2 class="text-2xl font-bold text-balance">${heading}</h2>
        ${lineButton('ปรึกษาฟรีทาง LINE', message)}
    </div>
</section>`;
