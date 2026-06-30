/**
 * Seed initial project data into Firestore.
 * Run: node /Volumes/SevenData/Code/abelasweb/scripts/seed-projects.js
 * Requires Firebase Auth to be enabled first.
 */
const admin = require('firebase-admin');
const serviceAccount = require('../vpn-phudien-firebase-adminsdk-fbsvc-5c9e793250.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  projectId: 'vpn-phudien',
});

const db = admin.firestore();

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
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

const IMG = 'https://thinghiemabe.com/thumbs/380x260x1/upload/news/';

const PROJECTS = [
  {
    name: 'Dự Án Điện Gió Ia Pet – Đak Đoa',
    category: 'Năng lượng tái tạo',
    location: 'Gia Lai',
    year: 2023,
    featured: true,
    order: 1,
    excerpt: 'Thực hiện thí nghiệm PDA cho toàn bộ 120 cọc khoan nhồi tại dự án điện gió lớn nhất Tây Nguyên với công suất 100 MW.',
    coverImage: IMG + 'z7636211140861e7a248796b10f3e5ce3c48e5f9ce74d0-1774582319.jpg.webp',
    images: [{ url: IMG + 'z7636211140861e7a248796b10f3e5ce3c48e5f9ce74d0-1774582319.jpg.webp', path: '' }],
    description: `<h2>Tổng quan dự án</h2><p>Dự án Điện Gió Ia Pet – Đak Đoa là một trong những trang trại gió lớn nhất tại khu vực Tây Nguyên với tổng công suất 100 MW. ABE được chỉ định thực hiện toàn bộ công tác thí nghiệm cọc và kiểm định chất lượng móng cho 50 trụ turbine gió.</p><h2>Phạm vi công việc</h2><ul><li>Thí nghiệm động biến dạng lớn (PDA) cho 120 cọc khoan nhồi đường kính D800-D1000</li><li>Thí nghiệm toàn vẹn cọc (PIT) cho toàn bộ cọc trong dự án</li><li>Kiểm tra chất lượng bê tông cọc bằng phương pháp siêu âm</li><li>Thí nghiệm thử tải tĩnh cho 3 cọc điển hình</li></ul><h2>Kết quả đạt được</h2><p>Toàn bộ 120 cọc đạt sức chịu tải theo thiết kế. Dự án hoàn thành đúng tiến độ, đáp ứng yêu cầu kỹ thuật của chủ đầu tư và đơn vị giám sát độc lập.</p>`,
  },
  {
    name: 'Dự Án Trang Trại Phong Điện HBRE Chư Prông',
    category: 'Năng lượng tái tạo',
    location: 'Gia Lai',
    year: 2023,
    featured: true,
    order: 2,
    excerpt: 'Kiểm định hệ cọc và móng cho trang trại phong điện HBRE tại cao nguyên Chư Prông, tỉnh Gia Lai.',
    coverImage: IMG + 'picture9-1774335656.png.webp',
    images: [{ url: IMG + 'picture9-1774335656.png.webp', path: '' }],
    description: `<h2>Tổng quan dự án</h2><p>Trang trại Phong Điện HBRE Chư Prông là dự án năng lượng tái tạo quy mô lớn tại cao nguyên Gia Lai. ABE chịu trách nhiệm kiểm định toàn bộ hệ thống móng cọc phục vụ các turbine gió.</p><h2>Phạm vi công việc</h2><ul><li>Thí nghiệm PDA cho cọc khoan nhồi đường kính lớn</li><li>Kiểm tra độ toàn vẹn cọc bằng phương pháp PIT</li><li>Kiểm định bê tông đài cọc và thân móng</li></ul>`,
  },
  {
    name: 'Dự Án Điện Gió Ia Pet – Đak Đoa 1&2',
    category: 'Năng lượng tái tạo',
    location: 'Gia Lai',
    year: 2022,
    featured: false,
    order: 3,
    excerpt: 'Giai đoạn mở rộng dự án điện gió Ia Pet với thêm 30 turbine và 90 cọc khoan nhồi cần kiểm định.',
    coverImage: IMG + 'picture5-1774335501.png.webp',
    images: [{ url: IMG + 'picture5-1774335501.png.webp', path: '' }],
    description: `<h2>Tổng quan dự án</h2><p>Giai đoạn mở rộng dự án Điện Gió Ia Pet – Đak Đoa, bổ sung thêm 30 turbine gió với tổng công suất tăng thêm 60 MW. ABE tiếp tục được chỉ định thực hiện công tác kiểm định móng cọc cho toàn bộ giai đoạn 1 và 2.</p><h2>Phạm vi công việc</h2><ul><li>Thí nghiệm PDA cho 90 cọc khoan nhồi giai đoạn mở rộng</li><li>Kiểm tra chất lượng bê tông cọc bằng siêu âm</li><li>Lập báo cáo tổng hợp cho toàn dự án</li></ul>`,
  },
  {
    name: 'Nhà Máy Điện Mặt Trời Phan Lâm',
    category: 'Năng lượng mặt trời',
    location: 'Bình Thuận',
    year: 2022,
    featured: true,
    order: 4,
    excerpt: 'Thí nghiệm đóng cọc và kiểm định kết cấu cho 50.000+ tấm pin mặt trời tại vùng năng lượng mặt trời lớn nhất Việt Nam.',
    coverImage: IMG + 'picture1-1774335313.png.webp',
    images: [{ url: IMG + 'picture1-1774335313.png.webp', path: '' }],
    description: `<h2>Tổng quan dự án</h2><p>Nhà máy Điện Mặt Trời Phan Lâm là một trong những dự án năng lượng mặt trời quy mô lớn tại Bình Thuận – vùng có bức xạ mặt trời cao nhất Việt Nam. ABE thực hiện kiểm định hệ thống cọc đơn và kết cấu thép đỡ tấm pin.</p><h2>Phạm vi công việc</h2><ul><li>Thí nghiệm đóng cọc thép cho hệ thống đỡ pin (Single Pile System)</li><li>Kiểm định mối hàn kết cấu thép theo TCVN</li><li>Kiểm tra lớp phủ chống ăn mòn cho cọc và thanh thép</li><li>Thí nghiệm đất nền tại khu vực lắp đặt</li></ul>`,
  },
  {
    name: 'Dự Án Cầu Cà Mau',
    category: 'Hạ tầng giao thông',
    location: 'Cà Mau',
    year: 2022,
    featured: true,
    order: 5,
    excerpt: 'Kiểm định móng cầu và thử nghiệm vật liệu cho cầu vượt sông trong điều kiện địa chất yếu đặc trưng vùng ĐBSCL.',
    coverImage: IMG + 'z7636202056482bf5bc4a7d230448c108ac41f9034de0e-1774582031.jpg.webp',
    images: [{ url: IMG + 'z7636202056482bf5bc4a7d230448c108ac41f9034de0e-1774582031.jpg.webp', path: '' }],
    description: `<h2>Tổng quan dự án</h2><p>Dự án Cầu Cà Mau là công trình giao thông trọng điểm tại vùng Đồng bằng sông Cửu Long, nơi có địa chất đặc biệt với tầng đất yếu dày, ảnh hưởng lớn đến thiết kế và thi công móng cầu. ABE được chỉ định thực hiện toàn bộ công tác thí nghiệm và kiểm định.</p><h2>Phạm vi công việc</h2><ul><li>Thí nghiệm khảo sát địa chất công trình (SPT, CPT)</li><li>Thí nghiệm PDA cho cọc ống bê tông cốt thép D400-D500</li><li>Kiểm định chất lượng bê tông mố cầu và trụ cầu</li><li>Thí nghiệm vật liệu: thép, bê tông, cốt thép theo TCVN</li><li>Kiểm tra độ lún và ổn định nền đường đầu cầu</li></ul>`,
  },
  {
    name: 'Dự Án Đường Trường Sa',
    category: 'Hạ tầng giao thông',
    location: 'TP. Hồ Chí Minh',
    year: 2022,
    featured: false,
    order: 6,
    excerpt: 'Kiểm định chất lượng nền đường và vật liệu thi công cho dự án mở rộng đường Trường Sa tại TP.HCM.',
    coverImage: IMG + 'z7636200600285aa7cd391e08bf3d027a7138c9450b7ff-1774774240.jpg.webp',
    images: [{ url: IMG + 'z7636200600285aa7cd391e08bf3d027a7138c9450b7ff-1774774240.jpg.webp', path: '' }],
    description: `<h2>Tổng quan dự án</h2><p>Dự án mở rộng đường Trường Sa là một trong những công trình hạ tầng giao thông quan trọng tại TP.HCM, kết nối các quận trung tâm với khu vực phát triển phía Tây thành phố.</p><h2>Phạm vi công việc</h2><ul><li>Kiểm định chất lượng nền đường và lớp base</li><li>Thí nghiệm nhựa đường và hỗn hợp bê tông nhựa</li><li>Kiểm tra độ đầm chặt K theo TCVN</li><li>Kiểm định kết cấu mặt đường và hệ thống thoát nước</li></ul>`,
  },
  {
    name: 'Dự Án Bàu Bàng – Bình Dương',
    category: 'Khu công nghiệp',
    location: 'Bình Dương',
    year: 2022,
    featured: true,
    order: 7,
    excerpt: 'Thí nghiệm nền móng và kiểm định chất lượng vật liệu cho toàn bộ hệ thống kết cấu khu công nghiệp Bàu Bàng.',
    coverImage: IMG + 'z7636182165914022048e611b222bfa9e6655fa927f8be-1774581865.jpg.webp',
    images: [{ url: IMG + 'z7636182165914022048e611b222bfa9e6655fa927f8be-1774581865.jpg.webp', path: '' }],
    description: `<h2>Tổng quan dự án</h2><p>Khu công nghiệp Bàu Bàng là một trong những khu công nghiệp lớn nhất tỉnh Bình Dương với diện tích hàng trăm hecta. ABE thực hiện công tác kiểm định chất lượng cho toàn bộ hạng mục hạ tầng và nhà xưởng trong khu.</p><h2>Phạm vi công việc</h2><ul><li>Thí nghiệm địa kỹ thuật: SPT, CBR, Proctor</li><li>Kiểm định cọc ép và cọc khoan nhồi cho nhà xưởng</li><li>Thí nghiệm bê tông nền xưởng và sàn công nghiệp</li><li>Kiểm định kết cấu thép mái nhà xưởng</li><li>Kiểm tra vật liệu: gạch, đá, cát, xi măng theo TCVN</li></ul>`,
  },
  {
    name: 'Vinhomes Grand Park',
    category: 'Khu đô thị',
    location: 'TP. Hồ Chí Minh',
    year: 2021,
    featured: true,
    order: 8,
    excerpt: 'Kiểm định chất lượng cọc và bê tông cho hàng nghìn căn hộ trong khu đô thị quy mô lớn nhất TP.HCM.',
    coverImage: IMG + 'picture14-1774513801.png.webp',
    images: [{ url: IMG + 'picture14-1774513801.png.webp', path: '' }],
    description: `<h2>Tổng quan dự án</h2><p>Vinhomes Grand Park là khu đô thị tích hợp quy mô lớn nhất TP.HCM tại quận 9, với hàng chục tòa cao tầng và hàng nghìn căn hộ. ABE được chỉ định làm đơn vị kiểm định độc lập cho toàn bộ dự án từ giai đoạn móng đến hoàn thiện.</p><h2>Phạm vi công việc</h2><ul><li>Thí nghiệm PDA và PIT cho hàng nghìn cọc khoan nhồi</li><li>Kiểm định chất lượng bê tông tươi và bê tông đã đổ</li><li>Kiểm tra cốt thép: uốn, kéo đứt theo TCVN 1651</li><li>Kiểm định hàn kết cấu thép, bu lông cường độ cao</li><li>Giám sát chất lượng trong suốt quá trình thi công</li></ul>`,
  },
  {
    name: 'Dự Án An Phú',
    category: 'Nhà ở cao tầng',
    location: 'TP. Hồ Chí Minh',
    year: 2021,
    featured: false,
    order: 9,
    excerpt: 'Thí nghiệm PIT và PDA cho hệ cọc khoan nhồi tại dự án nhà ở cao tầng khu Đông TP.HCM.',
    coverImage: IMG + 'z7636200620894aed37875289d0058e39c26ad1a8e68f0-1774581827.jpg.webp',
    images: [{ url: IMG + 'z7636200620894aed37875289d0058e39c26ad1a8e68f0-1774581827.jpg.webp', path: '' }],
    description: `<h2>Tổng quan dự án</h2><p>Dự án An Phú là khu phức hợp nhà ở cao tầng tại khu Đông TP.HCM, gồm nhiều tòa chung cư từ 20-35 tầng. ABE thực hiện công tác kiểm định móng cọc và vật liệu trong suốt quá trình thi công.</p><h2>Phạm vi công việc</h2><ul><li>Thí nghiệm biến dạng nhỏ (PIT) cho kiểm tra toàn vẹn cọc</li><li>Thí nghiệm PDA cho cọc đại diện và cọc nghi ngờ</li><li>Kiểm định bê tông đài cọc, giằng móng, cột, dầm, sàn</li><li>Kiểm tra vật liệu thép theo các lô hàng nhập công trường</li></ul>`,
  },
  {
    name: 'Dự Án Quận 9',
    category: 'Nhà ở cao tầng',
    location: 'TP. Hồ Chí Minh',
    year: 2021,
    featured: false,
    order: 10,
    excerpt: 'Kiểm định chất lượng kết cấu và móng cọc cho dự án nhà ở cao tầng tại khu vực phát triển Quận 9.',
    coverImage: IMG + 'z76362036164274c8187b26f35dfecff79424641c1f879-1774581647.jpg.webp',
    images: [{ url: IMG + 'z76362036164274c8187b26f35dfecff79424641c1f879-1774581647.jpg.webp', path: '' }],
    description: `<h2>Tổng quan dự án</h2><p>Dự án nhà ở cao tầng tại Quận 9, TP.HCM là một trong những dự án bất động sản trọng điểm trong khu vực đang phát triển mạnh phía Đông thành phố. ABE thực hiện giám sát và kiểm định chất lượng từ giai đoạn thi công móng.</p><h2>Phạm vi công việc</h2><ul><li>Kiểm định cọc ép PHC và cọc khoan nhồi</li><li>Thí nghiệm bê tông tươi: độ sụt, hàm lượng khí, phân tích cốt liệu</li><li>Kiểm tra cường độ bê tông đã đổ bằng súng bật nảy và khoan lấy mẫu</li></ul>`,
  },
  {
    name: 'Dự Án Thủ Dầu Một',
    category: 'Thương mại dịch vụ',
    location: 'Bình Dương',
    year: 2020,
    featured: false,
    order: 11,
    excerpt: 'Kiểm định toàn bộ hạng mục kết cấu, vật liệu cho trung tâm thương mại dịch vụ quy mô lớn tại Thủ Dầu Một.',
    coverImage: IMG + 'z7636200692139fd7a097242e5a291f0fb3de9df5e2481-1774581585.jpg.webp',
    images: [{ url: IMG + 'z7636200692139fd7a097242e5a291f0fb3de9df5e2481-1774581585.jpg.webp', path: '' }],
    description: `<h2>Tổng quan dự án</h2><p>Dự án Thương mại Dịch vụ Thủ Dầu Một là trung tâm mua sắm và dịch vụ quy mô lớn tại trung tâm tỉnh Bình Dương, phục vụ nhu cầu của hàng trăm nghìn người dân trong khu vực.</p><h2>Phạm vi công việc</h2><ul><li>Thí nghiệm cọc ép và kiểm định nền móng</li><li>Kiểm định kết cấu bê tông cốt thép: sàn, cột, dầm, vách</li><li>Thí nghiệm kết cấu thép mái và kính curtain wall</li><li>Kiểm tra chống thấm tầng hầm và tầng mái</li><li>Kiểm định hệ thống PCCC và kỹ thuật công trình</li></ul>`,
  },
];

async function seedProjects() {
  console.log('Bắt đầu seed 11 dự án vào Firestore...\n');
  const batch = db.batch();

  for (const p of PROJECTS) {
    const ref = db.collection('projects').doc();
    batch.set(ref, {
      ...p,
      slug: toSlug(p.name),
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    console.log(`  ✓ ${p.name}`);
  }

  await batch.commit();
  console.log('\n✅ Seed hoàn thành! 11 dự án đã được tạo trong Firestore.');
  process.exit(0);
}

seedProjects().catch(e => {
  console.error('❌ Lỗi:', e.message);
  process.exit(1);
});
