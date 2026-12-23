// Add models to a category to list them on its page section:
// { name: 'ชื่อรุ่น', image: '/images/models/x.webp', specs: ['ความจุ 10 กก.', 'เหรียญ 10 บาท'] }
// A category with no models shows as a single card with a quote button.
export const categories = [
    { id: 'washers', name: 'เครื่องซักผ้าและอบผ้า', summary: 'เครื่องซักผ้าและเครื่องอบผ้าแบบหยอดเหรียญ', image: 'washers', models: [] },
    { id: 'water', name: 'ตู้น้ำดื่ม', summary: 'ตู้น้ำดื่มหยอดเหรียญ ระบบกรอง RO', image: 'water', models: [] },
    { id: 'ev', name: 'เครื่องชาร์จรถยนต์ไฟฟ้า', summary: 'สถานีชาร์จ EV สำหรับหน้าร้านและที่พัก', image: 'ev', models: [] },
    { id: 'vending', name: 'ตู้จำหน่ายสินค้า', summary: 'ขายสินค้าอัตโนมัติได้ตลอดวัน', image: 'vending', models: [] },
    { id: 'exchange', name: 'ตู้แลกเหรียญ', summary: 'ให้ลูกค้าแลกเหรียญได้เอง', image: 'exchange', models: [] },
    { id: 'carcare', name: 'ตู้คาร์แคร์หยอดเหรียญ', summary: 'บริการล้างรถและมอเตอร์ไซค์ด้วยตัวเอง', image: 'carcare', models: [] },
    { id: 'coinbox', name: 'ชุดหยอดเหรียญ', summary: 'ชุดรับเหรียญสำหรับติดตั้งกับเครื่อง', image: 'coinbox', models: [] },
    { id: 'parts', name: 'อะไหล่และไส้กรอง', summary: 'อะไหล่เครื่องหยอดเหรียญและไส้กรองน้ำ', image: 'parts', models: [] },
];
