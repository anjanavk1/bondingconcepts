import { services } from './src/data/services.js';

console.log('Services length:', services.length);
const s11 = services.find(s => s.slug === 'installation-maintenance');
if (s11) {
    console.log('Found service:', s11.title);
    console.log('Slug:', s11.slug);
    console.log('SubServices:', s11.subServices ? s11.subServices.length : 'None');
} else {
    console.log('Service NOT found');
}
