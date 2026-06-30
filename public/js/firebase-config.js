/* Firebase Configuration — ABE Website */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCq-aJtG-7Ld5EGJSYEbNRAoQuCOUn03T0",
  authDomain: "vpn-phudien.firebaseapp.com",
  projectId: "vpn-phudien",
  storageBucket: "vpn-phudien.firebasestorage.app",
  messagingSenderId: "782163639599",
  appId: "1:782163639599:web:b192026eb8123f0102b5da"
};

// Vietnamese slug generator
function toSlug(str) {
  const map = {
    'à':'a','á':'a','ả':'a','ã':'a','ạ':'a','ă':'a','ắ':'a','ặ':'a','ằ':'a','ẳ':'a','ẵ':'a',
    'â':'a','ấ':'a','ầ':'a','ẩ':'a','ẫ':'a','ậ':'a','đ':'d','è':'e','é':'e','ẹ':'e','ẻ':'e',
    'ẽ':'e','ê':'e','ế':'e','ề':'e','ệ':'e','ể':'e','ễ':'e','ì':'i','í':'i','ị':'i','ỉ':'i',
    'ĩ':'i','ò':'o','ó':'o','ọ':'o','ỏ':'o','õ':'o','ô':'o','ố':'o','ồ':'o','ộ':'o','ổ':'o',
    'ỗ':'o','ơ':'o','ớ':'o','ờ':'o','ợ':'o','ở':'o','ỡ':'o','ù':'u','ú':'u','ụ':'u','ủ':'u',
    'ũ':'u','ư':'u','ứ':'u','ừ':'u','ự':'u','ử':'u','ữ':'u','ỳ':'y','ý':'y','ỵ':'y','ỷ':'y',
    'ỹ':'y','À':'a','Á':'a','Ả':'a','Ã':'a','Ạ':'a','Ă':'a','Ắ':'a','Ặ':'a','Ằ':'a','Ẳ':'a',
    'Ẵ':'a','Â':'a','Ấ':'a','Ầ':'a','Ẩ':'a','Ẫ':'a','Ậ':'a','Đ':'d','È':'e','É':'e','Ẹ':'e',
    'Ẻ':'e','Ẽ':'e','Ê':'e','Ế':'e','Ề':'e','Ệ':'e','Ể':'e','Ễ':'e','Ì':'i','Í':'i','Ị':'i',
    'Ỉ':'i','Ĩ':'i','Ò':'o','Ó':'o','Ọ':'o','Ỏ':'o','Õ':'o','Ô':'o','Ố':'o','Ồ':'o','Ộ':'o',
    'Ổ':'o','Ỗ':'o','Ơ':'o','Ớ':'o','Ờ':'o','Ợ':'o','Ở':'o','Ỡ':'o','Ù':'u','Ú':'u','Ụ':'u',
    'Ủ':'u','Ũ':'u','Ư':'u','Ứ':'u','Ừ':'u','Ự':'u','Ử':'u','Ữ':'u','Ỳ':'y','Ý':'y','Ỵ':'y',
    'Ỷ':'y','Ỹ':'y'
  };
  return str.split('').map(c => map[c] || c).join('')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Format date
function formatDate(ts) {
  if (!ts) return '';
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

// Post category colors
const CATEGORY_COLORS = {
  'Kiến thức': '#0A2342',
  'Kỹ thuật': '#1A4A8A',
  'Kinh nghiệm': '#FF6A1A',
  'Hướng dẫn': '#22c55e',
  'Tin tức ABE': '#7C3AED',
};

// Project categories
const PROJECT_CATEGORIES = [
  'Khu đô thị',
  'Nhà ở cao tầng',
  'Hạ tầng giao thông',
  'Khu công nghiệp',
  'Thương mại dịch vụ',
  'Năng lượng tái tạo',
  'Năng lượng mặt trời',
  'Công trình công cộng',
  'Nông nghiệp công nghệ cao',
];

// Project category → gradient
const PROJECT_GRADIENTS = {
  'Khu đô thị':              'linear-gradient(135deg,#1A1535 0%,#3D2A7A 100%)',
  'Nhà ở cao tầng':          'linear-gradient(135deg,#0D3535 0%,#1A7070 100%)',
  'Hạ tầng giao thông':      'linear-gradient(135deg,#1A3A2E 0%,#2E6B4E 100%)',
  'Khu công nghiệp':         'linear-gradient(135deg,#3A1A0A 0%,#8A4020 100%)',
  'Thương mại dịch vụ':      'linear-gradient(135deg,#2E2510 0%,#7A6020 100%)',
  'Năng lượng tái tạo':      'linear-gradient(135deg,#071929 0%,#0A2342 100%)',
  'Năng lượng mặt trời':     'linear-gradient(135deg,#0A2342 0%,#154070 100%)',
  'Công trình công cộng':    'linear-gradient(135deg,#3A0A20 0%,#8A2050 100%)',
  'Nông nghiệp công nghệ cao':'linear-gradient(135deg,#1A350A 0%,#3A7020 100%)',
  'default':                 'linear-gradient(135deg,#0A2342 0%,#154070 100%)',
};

// Project category → FA icon
const PROJECT_ICONS = {
  'Khu đô thị':              'fa-city',
  'Nhà ở cao tầng':          'fa-building',
  'Hạ tầng giao thông':      'fa-road',
  'Khu công nghiệp':         'fa-industry',
  'Thương mại dịch vụ':      'fa-warehouse',
  'Năng lượng tái tạo':      'fa-wind',
  'Năng lượng mặt trời':     'fa-solar-panel',
  'Công trình công cộng':    'fa-hospital',
  'Nông nghiệp công nghệ cao':'fa-seedling',
  'default':                 'fa-hard-hat',
};
