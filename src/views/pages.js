import { site, works } from '../site.js';
import { categories } from '../products.js';
import { faq } from '../faq.js';
import { closing, image, lineButton, pageTitle, productCard, proof, tel, escapeHtml } from './components.js';

const general = 'สนใจสอบถามสินค้าดีวอช';
const shop = 'สนใจเปิดร้านสะดวกซัก ขอคำปรึกษาและประเมินพื้นที่';

const grid = (items) => `<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">${items.map(productCard).join('')}</div>`;

export const home = () => `
<section class="wrap grid items-center gap-8 py-10 lg:grid-cols-2 lg:py-16">
    <div>
        <h1 class="h1">เครื่อง<span class="whitespace-nowrap">หยอดเหรียญ</span> <span class="whitespace-nowrap">ครบ จบที่ดีวอช</span></h1>
        <p class="lead mt-4">ผลิต จำหน่าย ติดตั้ง และซ่อมเครื่องซักผ้าหยอดเหรียญ ในพัทยา ชลบุรี ระยอง กรุงเทพฯ และปริมณฑล</p>
        <div class="mt-6 flex flex-wrap gap-3">
            ${lineButton('ปรึกษาฟรีทาง LINE', general)}
            <a class="btn btn-outline" href="/products">ดูสินค้า</a>
        </div>
    </div>
    ${image('showroom', 'โชว์รูมดีวอช มีโต๊ะให้คำปรึกษาและเครื่องซักผ้าหยอดเหรียญ', 'photo w-full', true)}
</section>
<section class="wrap pb-14" aria-labelledby="products-heading">
    <h2 id="products-heading" class="h2 mb-6">สินค้าของเรา</h2>
    ${grid(categories)}
</section>
<section class="bg-brand-50"><div class="wrap py-10">${proof()}</div></section>
<section class="wrap flex flex-col items-start gap-4 py-14">
    <h2 class="h2">อยากเปิดร้านสะดวกซักในพัทยา?</h2>
    <p class="lead">ไม่มีประสบการณ์ก็เริ่มได้ เราให้คำปรึกษาและประเมินพื้นที่ฟรี</p>
    <a class="btn btn-primary" href="/laundromat">ดูขั้นตอนเปิดร้าน</a>
</section>`;

const models = (category) => `
<section id="${category.id}" class="wrap py-8" aria-labelledby="${category.id}-heading">
    <h2 id="${category.id}-heading" class="h2 mb-6">${category.name}</h2>
    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        ${category.models.map((model) => `
        <article class="card flex flex-col gap-3 p-5">
            <img src="${escapeHtml(model.image)}" alt="${escapeHtml(model.name)}" class="h-48 w-full object-contain" loading="lazy">
            <h3 class="h3">${escapeHtml(model.name)}</h3>
            <ul class="list-disc ps-5 text-slate-600">${model.specs.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
            ${lineButton('ขอใบเสนอราคา', `สนใจขอใบเสนอราคา: ${model.name}`, 'mt-auto')}
        </article>`).join('')}
    </div>
</section>`;

export const products = () => {
    const withModels = categories.filter((c) => c.models.length);
    const without = categories.filter((c) => !c.models.length);
    return `
${pageTitle('สินค้า', 'เลือกสินค้าที่สนใจ แล้วขอใบเสนอราคาทาง LINE')}
${withModels.map(models).join('')}
${without.length ? `<div class="wrap py-8">
    <h2 class="sr-only">หมวดสินค้า</h2>
    ${grid(without)}
</div>` : ''}
<section class="wrap pb-14" aria-labelledby="service-heading">
    <h2 id="service-heading" class="h2 mb-3">บริการหลังการขาย</h2>
    <ul class="list-disc space-y-1 ps-5">
        <li>รับประกันสินค้า 1–2 ปี</li>
        <li>มีอะไหล่และทีมช่างดูแล</li>
        <li>ให้คำปรึกษาก่อนและหลังการขาย</li>
    </ul>
    <p class="mt-4">แจ้งซ่อม ${site.servicePhones.map((n) => tel(n, 'link-dark')).join(' · ')}</p>
</section>`;
};

export const laundromat = () => `
${pageTitle('เปิดร้านสะดวกซักในพัทยาและชลบุรี', 'ดีวอชช่วยคุณเปิดร้าน ตั้งแต่ประเมินพื้นที่ ติดตั้งเครื่องซักผ้าหยอดเหรียญ จนถึงดูแลหลังการขาย')}
<div class="wrap py-8">
    ${lineButton('ปรึกษาและประเมินพื้นที่ฟรี', shop)}
</div>
<section class="wrap grid gap-8 pb-12 lg:grid-cols-2">
    <div>
        <h2 class="h2 mb-4">เหมาะกับใคร</h2>
        <ul class="flex flex-wrap gap-2">
            ${['ร้านขายของชำ', 'มินิมาร์ท', 'อพาร์ทเมนต์', 'หอพัก', 'คอนโด', 'โรงแรม', 'ย่านชุมชน']
                .map((t) => `<li class="rounded-full bg-brand-50 px-4 py-2">${t}</li>`).join('')}
        </ul>
    </div>
    ${image('showroom', 'โชว์รูมดีวอช มีโต๊ะให้คำปรึกษาและเครื่องซักผ้าหยอดเหรียญ', 'photo w-full', true)}
</section>
<section class="bg-brand-50">
    <div class="wrap py-12">
        <h2 class="h2 mb-6">4 ขั้นตอน</h2>
        <ol class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            ${[
                ['ปรึกษา', 'เล่าเรื่องพื้นที่และงบของคุณ ฟรี'],
                ['ประเมินพื้นที่', 'ดูความเหมาะสมของทำเล ฟรี'],
                ['ติดตั้ง', 'เลือกเครื่องและติดตั้งให้พร้อมใช้งาน'],
                ['ดูแลหลังการขาย', 'มีอะไหล่และทีมช่างคอยช่วย'],
            ].map(([name, text], i) => `
            <li class="card p-5">
                <span class="step" aria-hidden="true">${i + 1}</span>
                <h3 class="h3 mt-3">${name}</h3>
                <p class="mt-1 text-slate-600">${text}</p>
            </li>`).join('')}
        </ol>
    </div>
</section>
<section class="wrap py-12" aria-labelledby="faq-heading">
    <h2 id="faq-heading" class="h2 mb-6">คำถามที่พบบ่อย</h2>
    <dl class="max-w-3xl divide-y divide-slate-200">
        ${faq.map(([question, answer]) => `
        <div class="py-4">
            <dt class="h3">${question}</dt>
            <dd class="mt-1 text-slate-600">${answer}</dd>
        </div>`).join('')}
    </dl>
</section>
${closing('พร้อมเริ่มแล้ว? คุยกับเราได้เลย', shop)}`;

export const about = () => `
${pageTitle('เกี่ยวกับเรา', 'ผลิต จำหน่าย และบริการเครื่องใช้ไฟฟ้าหยอดเหรียญ พร้อมบริการหลังการขาย')}
<div class="wrap py-10">${proof()}</div>
<section class="wrap pb-14" aria-labelledby="history-heading">
    <h2 id="history-heading" class="h2 mb-6">ความเป็นมาของบริษัท</h2>
    <ol class="grid gap-6 md:grid-cols-3">
        ${[
            ['ปี 2000', 'history-2000', 'เครื่องซักผ้าหยอดเหรียญในร้านยุคเริ่มต้น', 'คุณดาวกระจาย มงคลวิทยากุล เริ่มลงทุนเครื่องซักผ้าหยอดเหรียญตามหอพัก อพาร์ทเมนต์ และโรงแรมในพัทยา เพื่อเป็นรายได้เสริม'],
            ['ปี 2000 – ปัจจุบัน', 'history-shop', 'หน้าร้านดีวอชพร้อมตู้น้ำดื่ม', 'เปิดกิจการในนามดีวอช เมื่อเจ้าของโรงแรม คอนโด และอพาร์ทเมนต์ต้องการลงทุน จึงเริ่มผลิต จำหน่าย และให้บริการ รวมถึงระบบกรองน้ำครบวงจร'],
            ['ปี 2023', null, '', 'เปิดบริษัท ดี.กรุ๊ป อิเล็กทรอนิกส์แอนด์เซอร์วิส จำกัด เพื่อขยายธุรกิจและฐานลูกค้าไปทั่วประเทศไทย'],
        ].map(([year, photo, alt, text]) => `
        <li class="card overflow-hidden">
            ${photo
                ? image(photo, alt, 'aspect-square w-full object-cover')
                : '<div class="flex aspect-square items-center justify-center bg-brand-50 text-5xl font-bold text-brand-700" aria-hidden="true">2023</div>'}
            <div class="p-5">
                <h3 class="h3">${year}</h3>
                <p class="mt-2 text-slate-600">${text}</p>
            </div>
        </li>`).join('')}
    </ol>
</section>
<section class="wrap pb-14" aria-labelledby="brands-heading">
    <h2 id="brands-heading" class="h2 mb-6">แบรนด์ของเรา</h2>
    <ul class="grid grid-cols-2 gap-5 sm:grid-cols-3">
        ${[['dwash', 'D.Wash'], ['dwater', 'D.Water'], ['mwater', 'M.Water'], ['express', 'D Wash Express'], ['charger', 'D.Charger'], ['kajai', 'D.Kajai']]
            .map(([file, name]) => `<li class="card flex h-32 items-center justify-center p-4">${image(`brand-${file}`, name, 'max-h-full w-auto')}</li>`).join('')}
    </ul>
</section>
${closing('มีคำถามเรื่องสินค้า?', general)}`;

export const contact = () => `
${pageTitle('ติดต่อเรา')}
<div class="wrap grid gap-10 py-8 lg:grid-cols-2">
    <div>
        <div class="flex flex-wrap gap-3">
            ${lineButton('ส่งข้อความทาง LINE', general)}
            <a class="btn btn-primary" href="tel:${site.salesPhone.replaceAll('-', '')}">โทรฝ่ายขาย</a>
            <a class="btn btn-outline" href="${site.directions}" target="_blank" rel="noopener noreferrer">นำทาง</a>
        </div>
        <section id="repair" class="mt-8 rounded-2xl bg-brand-50 p-5">
            <h2 class="h3">แจ้งซ่อม</h2>
            <p class="mt-2 text-xl font-bold">${site.servicePhones.map((n) => tel(n, 'link-dark')).join(' · ')}</p>
            <p class="text-slate-600">${site.hours}</p>
        </section>
        <dl class="facts mt-8">
            <dt>ฝ่ายขาย</dt><dd>${tel(site.salesPhone, 'link-dark')}</dd>
            <dt>เวลาทำการ</dt><dd>${site.hours}</dd>
            <dt>ที่อยู่</dt><dd>${site.address}</dd>
            <dt>อีเมล</dt><dd><a class="link-dark" href="mailto:${site.email}">${site.email}</a></dd>
            <dt>แฟกซ์</dt><dd>${site.fax}</dd>
            <dt>Facebook</dt><dd><a class="link-dark" href="${site.facebook}" target="_blank" rel="noopener noreferrer">${site.name}</a></dd>
            <dt>เว็บไซต์</dt><dd><a class="link-dark break-all" href="${site.listing}" target="_blank" rel="noopener noreferrer">${site.listing}</a></dd>
        </dl>
    </div>
    <iframe title="แผนที่ร้านดีวอช" src="${site.mapEmbed}" class="h-96 w-full rounded-2xl border-0 bg-brand-50 lg:h-full" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
</div>`;

export const worksPage = () => `
${pageTitle('ผลงานของเรา')}
<ul class="wrap grid gap-5 py-8 sm:grid-cols-2 lg:grid-cols-3">
    ${works.map((w) => `
    <li class="card overflow-hidden">
        <img src="${escapeHtml(w.image)}" alt="${escapeHtml(`${w.machines} ที่${w.place}`)}" class="aspect-video w-full object-cover" loading="lazy">
        <div class="p-4"><h2 class="h3">${escapeHtml(w.place)}</h2><p>${escapeHtml(w.machines)}</p></div>
    </li>`).join('')}
</ul>`;

export const notFound = () => `
${pageTitle('ไม่พบหน้านี้', 'ลองดูสินค้าของเรา หรือกลับไปหน้าแรก')}
<div class="wrap flex gap-3 py-8"><a class="btn btn-primary" href="/products">ดูสินค้า</a><a class="btn btn-outline" href="/">หน้าแรก</a></div>`;
