import { site } from './site.js';
import { faq } from './faq.js';

const phone = (number) => `+66${number.replaceAll('-', '').slice(1)}`;

const business = () => ({
    '@type': 'LocalBusiness',
    ...(site.url && { '@id': `${site.url}/#business`, url: `${site.url}/`, image: `${site.url}/images/site/showroom.webp`, logo: `${site.url}/images/Dwash_logo.png` }),
    name: site.name,
    alternateName: [site.thaiName, 'ดีวอช'],
    description: 'ผลิต จำหน่าย ติดตั้ง และซ่อมเครื่องซักผ้าหยอดเหรียญและเครื่องหยอดเหรียญ ให้คำปรึกษาเปิดร้านสะดวกซัก',
    telephone: phone(site.salesPhone),
    email: site.email,
    address: {
        '@type': 'PostalAddress',
        streetAddress: '104/15 หมู่ 5 ซอยนาเกลือ10 ถนนพัทยา-นาเกลือ ตำบลนาเกลือ',
        addressLocality: 'บางละมุง',
        addressRegion: 'ชลบุรี',
        postalCode: '20150',
        addressCountry: 'TH',
    },
    geo: { '@type': 'GeoCoordinates', ...site.geo },
    openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '18:00',
    },
    areaServed: site.areas,
    sameAs: [site.facebook, site.listing],
});

export function structuredData(path) {
    const graph = [business()];
    if (path === '/laundromat') {
        graph.push({
            '@type': 'FAQPage',
            mainEntity: faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
        });
    }
    // Escaping "<" stops any value from closing the script element early.
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
}
