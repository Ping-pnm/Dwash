import express from 'express';
import { fileURLToPath } from 'node:url';
import { site, works } from './site.js';
import { layout } from './views/layout.js';
import { about, contact, home, laundromat, notFound, products, worksPage } from './views/pages.js';

const app = express();
const dir = (path) => fileURLToPath(new URL(path, import.meta.url));

app.use(express.static(dir('../public')));
app.use('/fonts', express.static(dir('../node_modules/@fontsource-variable/noto-sans-thai/files')));

const pages = [
    ['/', 'เครื่องซักผ้าหยอดเหรียญ พัทยา ชลบุรี', 'ผลิต จำหน่าย ติดตั้ง และซ่อมเครื่องซักผ้าหยอดเหรียญและตู้หยอดเหรียญในพัทยา ชลบุรี ระยอง ประสบการณ์กว่า 15 ปี', home],
    ['/products', 'เครื่องซักผ้าหยอดเหรียญและตู้น้ำ', 'เครื่องซักผ้าอบผ้าหยอดเหรียญ ตู้น้ำดื่ม เครื่องชาร์จ EV และอะไหล่ ในพัทยา ชลบุรี ขอใบเสนอราคาทาง LINE', products],
    ['/laundromat', 'เปิดร้านสะดวกซัก พัทยา ชลบุรี', 'อยากเปิดร้านสะดวกซักในพัทยาหรือชลบุรี ดีวอชให้คำปรึกษาและประเมินพื้นที่ฟรี ติดตั้งเครื่อง และดูแลหลังการขาย', laundromat],
    ['/about', 'เกี่ยวกับเรา', 'ความเป็นมาและแบรนด์ของดีวอช', about],
    ['/contact', 'ติดต่อเรา', 'ที่อยู่ เบอร์โทร LINE และแผนที่ร้านดีวอช', contact],
    ...(works.length ? [['/works', 'ผลงานของเรา', 'ผลงานติดตั้งของดีวอช', worksPage]] : []),
];

// Addresses of the old standalone pages, so existing links keep their ranking.
const moved = { aboutus: '/about', products: '/products', works: '/about', contact: '/contact' };
for (const [file, to] of Object.entries(moved)) {
    app.get(`/views/${file}.html`, (req, res) => res.redirect(301, to));
}

app.get('/robots.txt', (req, res) => {
    res.type('text/plain').send(`User-agent: *\nAllow: /\n${site.url ? `Sitemap: ${site.url}/sitemap.xml\n` : ''}`);
});

app.get('/sitemap.xml', (req, res, next) => {
    if (!site.url) return next();
    const urls = pages.map(([path]) => `<url><loc>${site.url}${path}</loc></url>`).join('');
    res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
});

for (const [path, title, description, view] of pages) {
    app.get(path, (req, res) => res.send(layout({ path, title, description, body: view() })));
}

app.use((req, res) => res.status(404).send(layout({
    path: req.path, title: 'ไม่พบหน้านี้', description: 'ไม่พบหน้านี้', body: notFound(), noindex: true,
})));

export default app;
