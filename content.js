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
    title: 'Hızlı, duyarlı ve temiz ön yüzler',
    body: 'HTML5, CSS3 ve modern JavaScript ile her ekranda tutarlı çalışan, yüksek performanslı web arayüzleri ve ürün vitrinleri geliştiriyorum.',
  },
  {
    tag: '02 / E-TİCARET & API ENTEGRASYONLARI',
    title: 'Gerçek mağaza ve stok otomasyonu',
    body: 'StokÇek başta olmak üzere QukaSoft REST API v2 ve platform bağımsız e-ticaret/ERP bağlantıları, pasif kilitli ürün aktarımı ve canlı satıcı panelleri kuruyorum.',
  },
  {
    tag: '03 / MOBİL & NFC ÇÖZÜMLER',
    title: 'Saha uygulamaları ve NFC kartvizitler',
    body: 'Tekstil depoları için Android 15 APK paketleri, LED flaş/galeri/video destekli kamera akışları ve tek dokunuşla açılan NFC dijital kartvizitler hazırlıyorum.',
  },
  {
    tag: '04 / BULUT & MEDYA AKIŞLARI',
    title: 'Node.js, Firestore ve video streaming',
    body: 'İmzalı HTTPS fotoğraf/video köprüleri, HTTP Range destekli ürün videosu akışı ve Firestore güvenlik kurallarıyla uçtan uca bulut servisleri yayına alıyorum.',
  },
];

export const SKILLS = [
  {
    num: '01',
    group: 'Web Arayüzleri ve Ön Yüz',
    items: 'Semantik HTML5, modern CSS3 (Flexbox, Grid, Responsive), Vanilla JavaScript / TypeScript ve yüksek dönüşümlü işletme arayüzleri.',
  },
  {
    num: '02',
    group: 'E-Ticaret API, Kamera & Video',
    items: 'Node.js / Express REST API, QukaSoft v2 ve çoklu e-ticaret/ERP entegrasyonları, getUserMedia LED flaşlı kamera, MediaRecorder ürün videosu ve HTTP Range streaming.',
  },
  {
    num: '03',
    group: 'Bulut, Veritabanı & Android Paketleme',
    items: 'Firestore güvenlik kuralları, Cloud Run & GitHub/Cloudflare Pages yayınlama, sertleştirilmiş Android 15 (API 35) APK paketleme ve NFC sistemleri.',
  },
];
