export const site = {
    // The public address, such as https://www.example.com. Canonical links and the
    // sitemap are left out until this is set, so no wrong address gets indexed.
    url: (process.env.SITE_URL || '').replace(/\/+$/, ''),
    geo: { latitude: 12.9689838, longitude: 100.9008093 },
    areas: ['พัทยา', 'ชลบุรี', 'ระยอง', 'กรุงเทพฯ และปริมณฑล'],
    name: 'Dwash Vending Center',
    thaiName: 'ดีวอช ศูนย์รวมหยอดเหรียญ',
    address: '104/15 หมู่ 5 ซอยนาเกลือ10 ถนนพัทยา-นาเกลือ ตำบลนาเกลือ อำเภอบางละมุง ชลบุรี 20150',
    hours: 'จันทร์ – เสาร์ 08:00–18:00 น.',
    email: 'dwash-pt@hotmail.com',
    fax: '038-225-857',
    salesPhone: '081-570-3077',
    servicePhones: ['038-225-887', '038-415-646'],
    lineId: '@849rqszb',
    facebook: 'https://www.facebook.com/DwashVendingCenter',
    listing: 'https://dwashvending.yellowpages.co.th',
    directions: 'https://www.google.com/maps/dir/?api=1&destination=12.9689838,100.9008093',
    mapEmbed: 'https://www.google.com/maps?q=12.9689838,100.9008093&hl=th&z=17&output=embed',
};

// The ผลงาน page and its menu item appear once this list has entries:
// { image: '/images/works/shop-1.webp', place: 'พัทยาเหนือ', machines: 'เครื่องซักผ้า 6 เครื่อง' }
export const works = [];
