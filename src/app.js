import express from 'express';
import { fileURLToPath } from 'node:url';
import { works } from './site.js';
import { layout } from './views/layout.js';
import { about, contact, home, laundromat, notFound, products, worksPage } from './views/pages.js';

const app = express();
const dir = (path) => fileURLToPath(new URL(path, import.meta.url));

app.use(express.static(dir('../public')));
app.use('/fonts', express.static(dir('../node_modules/@fontsource-variable/noto-sans-thai/files')));

const pages = [
    ['/', 'หน้าแรก', 'ผลิต จำหน่าย ติดตั้ง และซ่อมเครื่องหยอดเหรียญ ชลบุรี พัทยา ระยอง', home],
    ['/products', 'สินค้า', 'เครื่องซักผ้า ตู้น้ำดื่ม เครื่องชาร์จ EV และอะไหล่ ขอใบเสนอราคาทาง LINE', products],
    ['/laundromat', 'เปิดร้านสะดวกซัก', 'ปรึกษาและประเมินพื้นที่ฟรีสำหรับผู้ที่ต้องการเปิดร้านสะดวกซัก', laundromat],
    ['/about', 'เกี่ยวกับเรา', 'ความเป็นมาและแบรนด์ของดีวอช', about],
    ['/contact', 'ติดต่อเรา', 'ที่อยู่ เบอร์โทร LINE และแผนที่ร้านดีวอช', contact],
    ...(works.length ? [['/works', 'ผลงานของเรา', 'ผลงานติดตั้งของดีวอช', worksPage]] : []),
];

for (const [path, title, description, view] of pages) {
    app.get(path, (req, res) => res.send(layout({ path, title, description, body: view() })));
}

app.use((req, res) => res.status(404).send(layout({
    path: req.path, title: 'ไม่พบหน้านี้', description: 'ไม่พบหน้านี้', body: notFound(),
})));

export default app;
