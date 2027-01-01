export const CONTACT_EMAIL = 'eymenakengin@gmail.com';
export const GITHUB_URL = 'https://github.com/eymenakengin-sketch';

export const PROJECTS = [
  {
    id: 'stokcek',
    tag: 'FULL-STACK ÜRÜN · KAPALI KAYNAK',
    title: 'StokÇek — Tekstil Seri Fotoğraf, Video & Stok Sistemi',
    year: '2026–2027',
    desc: 'Şeffaf Ön · Yan · Arka kamera kılavuzu, LED flaş, galeriden çoklu foto/video, canlı satıcı paneli ve pasif kilitli gerçek e-ticaret REST API aktarımı.',
    note: 'Kapalı kaynak ticari ürün · Bulut Web/API & Android 15 APK',
    stack: ['Node.js / REST API', 'Firestore', 'Android 15', 'Kamera & Video'],
    image: './proje-stokcek.png',
    alt: 'StokÇek mobil kamera vizörü, model klasörleri ve API aktarım önizlemesi',
    liveUrl: './stokcek.html',
    liveLabel: 'Ürünü incele',
    secondaryUrl: './stokcek.html#demo',
    secondaryLabel: 'Demo iste',
    repoUrl: null,
  },
  {
    id: 'pasa-oto-yikama',
    tag: 'İŞLETME ARAYÜZÜ',
    title: 'Paşa Oto Yıkama & Otopark',
    year: '2026',
    desc: 'Hizmet panosu, 7/24 otopark alanı, Google yorumları, WhatsApp sıra akışı ve karanlık/aydınlık tema desteği sunan işletme arayüzü.',
    note: 'Canlı işletme demosu',
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: './proje-pasa.png',
    alt: 'Paşa Oto Yıkama web sitesi önizlemesi',
    liveUrl: 'https://pasaotoyikama.pages.dev/',
    liveLabel: 'Siteyi aç',
    repoUrl: 'https://github.com/eymenakengin-sketch/pasa-oto-yikama',
  },
  {
    id: 'avukat-sablon',
    tag: 'HUKUK & DANIŞMANLIK',
    title: 'Avukat & Hukuk Bürosu Şablonu',
    year: '2026',
    desc: 'TBB reklam yasağına uyumlu, tek yapılandırma dosyasından Bireysel Avukat veya Hukuk Bürosu moduna geçebilen, Gündüz/Gece temalı tanıtım şablonu.',
    note: 'Canlı şablon demosu',
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: './proje-avukat.png',
    alt: 'Avukat ve Hukuk Bürosu şablonu önizlemesi',
    liveUrl: 'https://nexis-avukat.pages.dev/',
    liveLabel: 'Siteyi aç',
    repoUrl: 'https://github.com/eymenakengin-sketch/nexis-avukat',
  },
];

export const PROCESS_STEPS = [
  {
    tag: '01 / WEB ARAYÜZLERİ',
    title: 'Modern ve duyarlı ön yüzler',
    body: 'HTML, CSS ve JavaScript ile her ekran boyutunda tutarlı çalışan, hızlı yüklenen ve okunaklı web arayüzleri geliştiriyorum.',
  },
  {
    tag: '02 / İŞLETME ÇÖZÜMLERİ',
    title: 'Yerel işletmeler için web siteleri',
    body: 'Hizmet paketleri, konum yönlendirmesi, WhatsApp bağlantısı ve müşteri yorumlarını sade bir tek sayfa akışında bir araya getiriyorum.',
  },
  {
    tag: '03 / MOBİL & NFC ÇÖZÜMLER',
    title: 'Saha uygulamaları ve NFC kartvizitler',
    body: 'Tekstil stok otomasyonu için çevrimdışı Android uygulamaları ve tek dokunuşla açılan NFC dijital kartvizit sistemleri hazırlıyorum.',
  },
  {
    tag: '04 / DİNAMİK YAPI',
    title: 'Etkileşimli JavaScript ve API akışları',
    body: 'Canlı kamera vizörü, IndexedDB yerel depolama, e-ticaret API/CSV aktarımı ve kaydırmaya duyarlı arayüz hareketleri geliştiriyorum.',
  },
];

export const SKILLS = [
  {
    num: '01',
    group: 'Web Temelleri ve Arayüz',
    items: 'Semantik HTML5, CSS3 (Flexbox, Grid, mobil uyumlu düzenler), Bootstrap 5 bileşenleri ve modern tarayıcı geliştirici araçları.',
  },
  {
    num: '02',
    group: 'JavaScript, Kamera ve Depolama',
    items: 'DOM manipülasyonu, getUserMedia canlı kamera akışı, IndexedDB çevrimdışı veri yönetimi, REST API / CSV entegrasyonları ve kaydırmaya duyarlı arayüz hareketleri.',
  },
  {
    num: '03',
    group: 'Mobil Paketleme, Bulut ve Araçlar',
    items: 'Android 15 (API 35) sertleştirilmiş APK paketleme, Git/GitHub Pages & Cloud Run yayınlama, Linux ortamı ve NFC kart/etiket programlama.',
  },
];
