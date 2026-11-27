import confetti from 'canvas-confetti';
import { apiUrl } from '../apiConfig.js';

export class CrealityShop {
  constructor(mountElement, options = {}) {
    this.mount = typeof mountElement === 'string' ? document.querySelector(mountElement) : mountElement;
    this.currency = options.currency || 'UZS';
    this.isAdmin = this.checkAdminAuth();
    this.currentCategory = 'all';
    this.searchQuery = '';
    this.products = [];
    this.activeProductForEdit = null;
    this.activeProductForOrder = null;
    this.onViewChange = options.onViewChange || null;

    this.init();
  }

  checkAdminAuth() {
    const sessionAuth = sessionStorage.getItem('any3d_admin_auth');
    if (sessionAuth === '083010' || sessionAuth === 'any3DCubicc') {
      return true;
    }
    const params = new URLSearchParams(window.location.search);
    const pin = params.get('pin') || params.get('admin');
    if (pin === '083010' || pin === 'any3dcubicc') {
      sessionStorage.setItem('any3d_admin_auth', '083010');
      return true;
    }
    const tgUser = window.Telegram?.WebApp?.initDataUnsafe?.user;
    if (tgUser && (tgUser.id === 8929216064 || (tgUser.username || '').toLowerCase() === 'any3dcubicc')) {
      sessionStorage.setItem('any3d_admin_auth', '083010');
      return true;
    }
    return false;
  }

  setCurrency(curr) {
    this.currency = curr;
    this.render();
  }

  formatPrice(uzs, usd) {
    if (this.currency === 'USD') {
      const val = usd || Math.round(uzs / 12700);
      return `$${Number(val).toLocaleString('en-US')}`;
    }
    return `${Number(uzs).toLocaleString('uz-UZ').replace(/,/g, ' ')} so‘m`;
  }

  async init() {
    await this.fetchProducts();
    this.render();
  }

  async fetchProducts() {
    try {
      const res = await fetch(apiUrl('/api/products'));
      if (res.ok) {
        const data = await res.json();
        if (data.ok && Array.isArray(data.products) && data.products.length > 0) {
          this.products = data.products;
          localStorage.setItem('cached_models_v5', JSON.stringify(this.products));
          return;
        }
      }
    } catch (e) {
      console.warn('API orqali modellarni olishda ogohlantirish, keshdan tekshirilmoqda...');
    }

    // LocalStorage fallback
    try {
      const cached = JSON.parse(localStorage.getItem('cached_models_v5') || '[]');
      if (cached.length > 0) {
        this.products = cached;
        return;
      }
    } catch (e) {}

    // Agar kesh bo'sh bo'lsa default Creality modellari
    this.products = this.getDefaultModels();
    localStorage.setItem('cached_models_v5', JSON.stringify(this.products));
  }

  getDefaultModels() {
    return [
      {
            "id": "model-crystal-dragon",
            "category": "articulated",
            "categoryTitle": "Bo‘g‘inli & Flexi",
            "name": "Crystal Dragon (Print-in-Place)",
            "subtitle": "Bo‘g‘inli harakatlanuvchi billur ajdaho (Yig‘ish talab etilmaydi)",
            "priceUZS": 75000,
            "priceUSD": 6,
            "oldPriceUZS": 95000,
            "badge": "🔥 Dunyo Bo‘yicha #1 Trend",
            "icon": "🐉",
            "image": "models/crystal-dragon.jpg",
            "crealityUrl": "https://www.crealitycloud.com/ru/model-category/popular",
            "inStock": true,
            "stockStatus": "Ustaxonada tayyor (Toshkent)",
            "specs": [
                  "Texnologiya: Print-in-Place (Yig'ish talab etilmaydi)",
                  "Vazni: ~110 gramm | Uzunligi: 45 sm",
                  "Bo'g'inlar soni: 28 ta harakatlanuvchi segment",
                  "Qatlam aniqligi: 0.16 mm (Silliq yuza)",
                  "Material: Ipaksimon Silk PLA",
                  "Chop etish vaqti: ~5.5 soat"
            ],
            "description": "Creality Cloud platformasidagi eng mashhur 3D model. Butun tanasi bo‘g‘inli, qo‘lda o‘ynash uchun mukammal antistress ajdaho.",
            "updatedAt": "2026-11-16T07:40:38.788Z",
            "dimensions": "45 × 8 × 6 sm",
            "printTime": "5.5 soat",
            "difficulty": "O'rta",
            "materials": [
                  "Silk PLA (Kamalak)",
                  "Silk PLA (Oltin)",
                  "PLA+ (Qora)",
                  "PETG (Shaffof ko'k)"
            ],
            "useCases": [
                  "Antistress o'yinchoq",
                  "Ish stoli bezagi",
                  "Sovg'a"
            ],
            "images": [
                  "models/crystal-dragon.jpg",
                  "models/crystal-dragon-2.jpg",
                  "models/crystal-dragon-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-collapsible-katana",
            "category": "articulated",
            "categoryTitle": "Bo‘g‘inli & Flexi",
            "name": "Teleskopik Yig‘iluvchan Katana Qilichi",
            "subtitle": "Siltaganda 90 sm ga ochiluvchi teleskopik qilich",
            "priceUZS": 85000,
            "priceUSD": 7,
            "oldPriceUZS": 110000,
            "badge": "⚔️ Viral Trend",
            "icon": "🗡️",
            "image": "models/katana.jpg",
            "crealityUrl": "https://www.crealitycloud.com/ru/model-category/popular",
            "inStock": true,
            "stockStatus": "Ustaxonada tayyor",
            "specs": [
                  "Uzunligi: Yig'ilganda 24 sm, ochilganda 92 sm",
                  "Qavatlar soni: 5 bo'g'inli teleskopik pichoq",
                  "Material: Qattiq PETG yoki Hyper PLA",
                  "Dastasi: Sirpanmaydigan teksturali qoplama",
                  "Mustahkamlik: 3 devorli (Wall Loops) chop etish",
                  "Chop etish vaqti: ~6.5 soat"
            ],
            "description": "Bir siltash bilan ochiluvchi zamonaviy samuray qilichi. Bolalar va kattalar uchun eng qiziqarli interaktiv 3D model.",
            "dimensions": "24 sm (yig'ilgan) / 92 sm (ochilgan)",
            "printTime": "6.5 soat",
            "difficulty": "O'rta",
            "materials": [
                  "PETG (Qora/Qizil)",
                  "Hyper PLA (Kumush)",
                  "PLA+ (Oq/Oltin)"
            ],
            "useCases": [
                  "Kospley",
                  "Kolleksiya",
                  "Sovg'a"
            ],
            "images": [
                  "models/katana.jpg",
                  "models/katana-2.jpg",
                  "models/katana-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-ironman-bust",
            "category": "characters",
            "categoryTitle": "Figuralar & Anime",
            "name": "Iron Man Mark 85 Kolleksion Büst",
            "subtitle": "Ichki yoritgich (LED) o‘rnatish imkoni bilan",
            "priceUZS": 140000,
            "priceUSD": 11,
            "oldPriceUZS": 180000,
            "badge": "🦸 Marvel Original",
            "icon": "🤖",
            "image": "models/ironman.jpg",
            "crealityUrl": "https://www.crealitycloud.com/ru/model-category/character",
            "inStock": true,
            "stockStatus": "Buyurtmaga (24 soat)",
            "specs": [
                  "Balandligi: 18 sm | Og'irligi: ~180 gramm",
                  "Detalizatsiya: 0.12 mm Ultra-aniq qatlam",
                  "Ichki ko'z qismlari shaffof PETG (LED o'rnatishga mos)",
                  "Bo'yash: Qo'lda akril yoki ikki rangli chop etish",
                  "Taglik: Maxsus Stark Industries stendi bilan",
                  "Chop etish vaqti: ~8 soat"
            ],
            "description": "Marvel koinotining eng sevimli qahramoni b银sti. Ish stoli, javon va sovg‘a uchun juda nufuzli ko‘rinishga ega.",
            "dimensions": "18 × 14 × 12 sm",
            "printTime": "8 soat",
            "difficulty": "Murakkab",
            "materials": [
                  "PLA+ (Qizil/Oltin)",
                  "PETG (Shaffof ko'zlar)",
                  "Resin (Yuqori detal)"
            ],
            "useCases": [
                  "Kolleksiya",
                  "LED tungi chiroq",
                  "Geymer xonasi bezagi"
            ],
            "images": [
                  "models/ironman.jpg",
                  "models/ironman-2.jpg",
                  "models/ironman-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-cyberpunk-samurai",
            "category": "characters",
            "categoryTitle": "Figuralar & Anime",
            "name": "Kiberpank Mecha Samuray Figuralari",
            "subtitle": "Futuristik qurollangan robot-jangchi haykali",
            "priceUZS": 125000,
            "priceUSD": 10,
            "oldPriceUZS": 160000,
            "badge": "⚡ Kiber Dizayn",
            "icon": "🦾",
            "image": "models/samurai.jpg",
            "crealityUrl": "https://www.crealitycloud.com/ru/model-category/character",
            "inStock": true,
            "stockStatus": "Tayyorlanish: 24 soat",
            "specs": [
                  "Balandligi: 16 sm | Vazni: ~140 gramm",
                  "Modulli yig'ish: Qilich va orqa qanotlar ajraladi",
                  "Material: Mat qora PLA Pro + Neon ranglar",
                  "Detalizatsiya: 0.12 mm yuqori aniqlik",
                  "Taglik: Kiberpank uslubidagi maxsus platforma",
                  "Chop etish vaqti: ~7 soat"
            ],
            "description": "Kiberpank uslubidagi robot-samuray. Kompyuter stoli va geymerlar xonasi uchun ajoyib aksessuar.",
            "dimensions": "16 × 10 × 9 sm",
            "printTime": "7 soat",
            "difficulty": "Murakkab",
            "materials": [
                  "PLA+ (Mat qora)",
                  "Neon PLA (Pushti/Ko'k)",
                  "PETG"
            ],
            "useCases": [
                  "Geymer stoli bezagi",
                  "Kolleksiya",
                  "Sovg'a"
            ],
            "images": [
                  "models/samurai.jpg",
                  "models/samurai-2.jpg",
                  "models/samurai-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-planetary-gearbox",
            "category": "mechanical",
            "categoryTitle": "Muhandislik & Avto",
            "name": "Planetar Reduktor & Tishli G‘ildirak Mexanizmi",
            "subtitle": "Aylanuvchi sun'iy yo‘ldosh shesternalar tizimi (Ta'lim & Stress)",
            "priceUZS": 65000,
            "priceUSD": 5,
            "oldPriceUZS": 85000,
            "badge": "⚙️ Muhandislik",
            "icon": "⚙️",
            "image": "models/gearbox.jpg",
            "crealityUrl": "https://www.crealitycloud.com/ru/model-category/tools",
            "inStock": true,
            "stockStatus": "Ustaxonada tayyor",
            "specs": [
                  "Uzatish nisbati: 1:5 (Yuqori moment)",
                  "Tishli g'ildiraklar: Vintsimon (Helical) tishlar",
                  "Material: Ishqalanishga chidamli PETG/ABS",
                  "Aniqlik: 0.15 mm (Silliq aylanish)",
                  "Yig'ish: Podshipniksiz, to'g'ridan-to'g'ri ishlaydi",
                  "Chop etish vaqti: ~4.5 soat"
            ],
            "description": "Avtomobil va stanoklardagi tishli uzatmalar qanday ishlashini amalda ko‘rsatuvchi ajoyib mexanik model.",
            "dimensions": "12 × 12 × 6 sm",
            "printTime": "4.5 soat",
            "difficulty": "O'rta",
            "materials": [
                  "PETG (Mustahkam)",
                  "ABS (Issiqqa chidamli)",
                  "PLA+"
            ],
            "useCases": [
                  "Ta'lim va STEM",
                  "Mexanika namoyishi",
                  "Stol o'yinchog'i"
            ],
            "images": [
                  "models/gearbox.jpg",
                  "models/gearbox-2.jpg",
                  "models/gearbox-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-fpv-drone-frame",
            "category": "mechanical",
            "categoryTitle": "Muhandislik & Avto",
            "name": "5 Dyuymli FPV Dron Romi & Motor Himoyasi",
            "subtitle": "Yengil va zarbaga o‘ta chidamli aerodinamik karkas",
            "priceUZS": 95000,
            "priceUSD": 7.5,
            "oldPriceUZS": 130000,
            "badge": "🚁 Dronlar",
            "icon": "🛸",
            "image": "models/drone.jpg",
            "crealityUrl": "https://www.crealitycloud.com/ru/model-category/tools",
            "inStock": true,
            "stockStatus": "Buyurtmaga (24 soat)",
            "specs": [
                  "O'lcham: 5 dyuymli (220 mm) parraklar uchun",
                  "Material: Karbon tolali Neylon (PA-CF) / PETG-CF",
                  "Vazni: ~85 gramm (Yengil va zarbaga chidamli)",
                  "To'ldirish (Infill): 60-80% Giroid struktura",
                  "Moslik: Standart 30.5×30.5 mm FC/ESC steklar",
                  "Chop etish vaqti: ~5 soat"
            ],
            "description": "Dron ixlosmandlari uchun zarbaga bardoshli maxsus konstruksiya. Yiqilganda sinmaydigan elastik komponentlar bilan.",
            "dimensions": "22 × 22 × 4 sm",
            "printTime": "5 soat",
            "difficulty": "Murakkab",
            "materials": [
                  "PA-CF (Karbonli Neylon)",
                  "PETG-CF",
                  "TPU (Himoya qismlari)"
            ],
            "useCases": [
                  "FPV Dron yig'ish",
                  "Sport uchishlari",
                  "Ta'mirlash"
            ],
            "images": [
                  "models/drone.jpg",
                  "models/drone-2.jpg",
                  "models/drone-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-voronoi-moon-lamp",
            "category": "decor",
            "categoryTitle": "Uy Bezagi & Lampalar",
            "name": "Oy Shaklidagi Tungi Lampa (3D Moon Lamp)",
            "subtitle": "Oy kraterlari aniq relyefi va yog‘och taglik stendi bilan",
            "priceUZS": 110000,
            "priceUSD": 9,
            "oldPriceUZS": 145000,
            "badge": "🌕 Top Sovg‘a",
            "icon": "🏮",
            "image": "models/moon-lamp.jpg",
            "crealityUrl": "https://www.crealitycloud.com/ru/model-category/hobby",
            "inStock": true,
            "stockStatus": "Omborda mavjud",
            "specs": [
                  "Diametri: 15 sm | Og'irligi: ~160 gramm",
                  "Yorug'lik: E14 yoki USB LED chiroqqa mos",
                  "Struktura: Voronoi to'rsimon dizayn",
                  "Taglik: Yog'och effektli yoki qora stend",
                  "Xavfsizlik: Qizib ketmaydigan LED uchun mos",
                  "Chop etish vaqti: ~9 soat"
            ],
            "description": "Kechasi xonada yoqilganda xuddi haqiqiy to‘lin oydek mayin nur sochadi. Yaqinlar uchun eng nafis sovg‘a.",
            "dimensions": "15 × 15 × 15 sm",
            "printTime": "9 soat",
            "difficulty": "O'rta",
            "materials": [
                  "PLA (Oq mat)",
                  "Silk PLA (Issiq oq)",
                  "PETG"
            ],
            "useCases": [
                  "Yotoqxona chirog'i",
                  "Romantik sovg'a",
                  "Interyer bezagi"
            ],
            "images": [
                  "models/moon-lamp.jpg",
                  "models/moon-lamp-2.jpg",
                  "models/moon-lamp-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-controller-stand",
            "category": "decor",
            "categoryTitle": "Uy Bezagi & Lampalar",
            "name": "PlayStation / Xbox Geympad va Naushnik Stendi",
            "subtitle": "Kibersport va stolda tartib o‘rnatuvchi universal taglik",
            "priceUZS": 70000,
            "priceUSD": 5.5,
            "oldPriceUZS": 90000,
            "badge": "🎮 Geymerlar Uchun",
            "icon": "🎧",
            "image": "models/stand.jpg",
            "crealityUrl": "https://www.crealitycloud.com/ru/model-category/hobby",
            "inStock": true,
            "stockStatus": "Omborda mavjud",
            "specs": [
                  "Moslik: PS5, PS4, Xbox Series X/S va quloqchinlar",
                  "Material: Qattiq PLA+ (40% to'ldirish)",
                  "Kabel yo'li: Orqa tomonda zaryadlash teshigi",
                  "Barqarorlik: Og'irlashtirilgan keng taglik",
                  "Qatlam: 0.20 mm mustahkam qatlam",
                  "Chop etish vaqti: ~4 soat"
            ],
            "description": "Geympad va naushniklaringiz stol ustida sochilib yotmaydi. Tartibli va zamonaviy ko‘rinish bag‘ishlaydi.",
            "dimensions": "14 × 11 × 18 sm",
            "printTime": "4 soat",
            "difficulty": "Oson",
            "materials": [
                  "PLA+ (Qora/Oq)",
                  "PETG (Kuchaytirilgan)",
                  "Silk PLA"
            ],
            "useCases": [
                  "PS5 / Xbox geympad",
                  "Quloqchin ushlagich",
                  "Geymer stoli"
            ],
            "images": [
                  "models/stand.jpg",
                  "models/stand-2.jpg",
                  "models/stand-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-tashkent-tv-tower",
            "category": "architecture",
            "categoryTitle": "Arxitektura Maketlari",
            "name": "Toshkent Teleminorasi Arxitektura Maketi",
            "subtitle": "375 metrli mashhur teleminoraning 1:1000 masshtabdagi nusxasi",
            "priceUZS": 95000,
            "priceUSD": 7.5,
            "oldPriceUZS": 125000,
            "badge": "🇺🇿 Toshkent Belgisi",
            "icon": "🗼",
            "image": "models/tv-tower.jpg",
            "crealityUrl": "https://www.crealitycloud.com/ru/model-category/architecture",
            "inStock": true,
            "stockStatus": "Tayyorlanish: 24 soat",
            "specs": [
                  "Balandligi: 32 sm | Taglik: 10×10 sm",
                  "Aniqlik: 0.12 mm (Barcha balkon va antennalar aniq)",
                  "Material: Kumushrang Silk PLA",
                  "Yig'ish: 2 qismli mustahkam birikma",
                  "Baza: 'Tashkent' yozuvli maxsus taglik",
                  "Chop etish vaqti: ~6 soat"
            ],
            "description": "Markaziy Osiyodagi eng baland inshootlardan birining aniq arxitekturaviy nusxasi. Poytaxtimiz ramzi.",
            "dimensions": "10 × 10 × 32 sm",
            "printTime": "6 soat",
            "difficulty": "O'rta",
            "materials": [
                  "Silk PLA (Kumush/Oq)",
                  "PLA+ (Oltin)",
                  "Resin"
            ],
            "useCases": [
                  "Milliy suvenir",
                  "Ofis bezagi",
                  "Mehmonlarga sovg'a"
            ],
            "images": [
                  "models/tv-tower.jpg",
                  "models/tv-tower-2.jpg",
                  "models/tv-tower-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-modern-villa-cad",
            "category": "architecture",
            "categoryTitle": "Arxitektura Maketlari",
            "name": "Zamonaviy Hay-Tek Villa Maketi (Ichki reja bilan)",
            "subtitle": "Qavatma-qavat ochiluvchi 3D xonadon interyeri va hovli",
            "priceUZS": 160000,
            "priceUSD": 13,
            "oldPriceUZS": 220000,
            "badge": "🏛️ Arxitektor Tanlovi",
            "icon": "🏡",
            "image": "models/villa.jpg",
            "crealityUrl": "https://www.crealitycloud.com/ru/model-category/architecture",
            "inStock": true,
            "stockStatus": "Buyurtmaga (24-48 soat)",
            "specs": [
                  "Masshtab: 1:50 yoki 1:100 (Buyurtmaga qarab)",
                  "Material: Mat oq me'moriy PLA+",
                  "Detallar: Oynalar, basseyn, hovli va daraxtlar",
                  "Aniqlik: 0.16 mm toza devorlar",
                  "Fayl: Mijozning CAD/Revit/SketchUp chizmasidan",
                  "Chop etish vaqti: ~12 soat"
            ],
            "description": "Qurilish kompaniyalari, me'morlar va dizaynerlar uchun loyihani mijozga real ko‘rsatish vositasi.",
            "dimensions": "25 × 20 × 12 sm",
            "printTime": "12 soat",
            "difficulty": "Murakkab",
            "materials": [
                  "PLA+ (Oq me'moriy)",
                  "PLA (Kulrang/Yog'och)",
                  "PETG"
            ],
            "useCases": [
                  "Arxitektura taqdimoti",
                  "Qurilish loyihasi",
                  "Interyer maketi"
            ],
            "images": [
                  "models/villa.jpg",
                  "models/villa-2.jpg",
                  "models/villa-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-spiral-voronoi-vase",
            "category": "decor",
            "categoryTitle": "Uy Bezagi & Lampalar",
            "name": "Spiral Voronoi Geometrik Gultuvak & Vaza",
            "subtitle": "Parametrik dizayndagi zamonaviy guldon",
            "priceUZS": 55000,
            "priceUSD": 4.5,
            "oldPriceUZS": 75000,
            "badge": "🌿 Eko Dizayn",
            "icon": "🏺",
            "image": "models/vase.jpg",
            "crealityUrl": "https://www.crealitycloud.com/ru/model-category/hobby",
            "inStock": true,
            "stockStatus": "Omborda mavjud",
            "specs": [
                  "Balandligi: 22 sm | Diametri: 12 sm",
                  "Material: Suvga chidamli PETG yoki Silk PLA",
                  "Dizayn: Spiral burama va Voronoi teshiklari",
                  "Qatlam: 0.20 mm silliq spiral rejim",
                  "Vazni: ~130 gramm",
                  "Chop etish vaqti: ~5 soat"
            ],
            "description": "Matematik Voronoi algoritmlari bilan yaratilgan nafis gultuvak. Har qanday xonaga zamonaviy interyer bag‘ishlaydi.",
            "dimensions": "12 × 12 × 22 sm",
            "printTime": "5 soat",
            "difficulty": "Oson",
            "materials": [
                  "Silk PLA (Oltin/Zumrad)",
                  "PETG (Suv o'tkazmaydigan)",
                  "Marble PLA"
            ],
            "useCases": [
                  "Guldon",
                  "Zamonaviy uy bezagi",
                  "Sovg'a"
            ],
            "images": [
                  "models/vase.jpg",
                  "models/vase-2.jpg",
                  "models/vase-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-flexi-rex",
            "category": "articulated",
            "categoryTitle": "Bo‘g‘inli & Flexi",
            "name": "Flexi-Rex (Harakatlanuvchi Tiranozavr)",
            "subtitle": "Butun tanasi erkin tebranuvchi mashhur dinozavr",
            "priceUZS": 35000,
            "priceUSD": 3,
            "oldPriceUZS": 50000,
            "badge": "🦖 Klassik Flexi",
            "icon": "🦖",
            "image": "models/flexi-rex.jpg",
            "crealityUrl": "https://www.crealitycloud.com/ru/model-category/popular",
            "inStock": true,
            "stockStatus": "Ustaxonada ko‘p miqdorda tayyor",
            "specs": [
                  "Uzunligi: 18 sm | Vazni: ~55 gramm",
                  "Texnologiya: Print-in-Place (Bir marta chop etiladi)",
                  "Xavfsizlik: O'tkir qirralarsiz, ekologik toza PLA",
                  "Mustahkamlik: Bolalar o'ynashi uchun chidamli",
                  "Harakat: Bo'yni, tanasi va dumi egiladi",
                  "Chop etish vaqti: ~2.5 soat"
            ],
            "description": "3D bosma olamining eng qadimiy va eng mashhur ramzi. Stolda turishi va o‘ynash uchun ajoyib qulaylik.",
            "dimensions": "18 × 6 × 9 sm",
            "printTime": "2.5 soat",
            "difficulty": "Oson",
            "materials": [
                  "PLA+ (Yashil/To'q sariq)",
                  "Silk PLA (Ikki rangli)",
                  "PETG"
            ],
            "useCases": [
                  "Bolalar o'yinchog'i",
                  "Kalit ilgich (kichik)",
                  "Antistress"
            ],
            "images": [
                  "models/flexi-rex.jpg",
                  "models/flexi-rex-2.jpg",
                  "models/flexi-rex-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-gojo-satoru",
            "category": "characters",
            "categoryTitle": "Figuralar & Anime",
            "name": "Gojo Satoru (Jujutsu Kaisen) Byust",
            "subtitle": "Anime muxlislari uchun yuqori detallashgan kolleksiya haykali",
            "priceUZS": 135000,
            "priceUSD": 11,
            "oldPriceUZS": 170000,
            "badge": "⚡ Anime Hit",
            "icon": "🤞",
            "image": "models/gojo-satoru.jpg",
            "inStock": false,
            "stockStatus": "Buyurtmaga (24 soat)",
            "dimensions": "19 × 12 × 11 sm",
            "printTime": "7.5 soat",
            "difficulty": "Murakkab",
            "materials": [
                  "PLA+ (Oq/Qora)",
                  "Resin (Ultra detal)",
                  "Silk PLA"
            ],
            "useCases": [
                  "Anime kolleksiyasi",
                  "Xona bezagi",
                  "Sovg'a"
            ],
            "specs": [
                  "Balandligi: 19 sm | Vazni: ~190 gramm",
                  "Detalizatsiya: 0.12 mm yuz va soch teksturalari",
                  "Material: Yuqori sifatli PLA+ yoki Fotopolimer",
                  "Taglik: Maxsus 'Domain Expansion' stendi",
                  "Holati: Silliqlangan va gruntlangan",
                  "Chop etish vaqti: ~7.5 soat"
            ],
            "description": "Jujutsu Kaisen animesining eng mashhur qahramoni Gojo Satoruning 3D byusti. Soch tolalari va kiyim burmalari 0.12 mm aniqlikda chop etiladi.",
            "images": [
                  "models/gojo-satoru.jpg",
                  "models/gojo-satoru-2.jpg",
                  "models/gojo-satoru-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-batman-bust",
            "category": "characters",
            "categoryTitle": "Figuralar & Anime",
            "name": "Batman Dark Knight Byust",
            "subtitle": "Gotem qahramonining mat qora kolleksiya haykali",
            "priceUZS": 145000,
            "priceUSD": 11,
            "oldPriceUZS": 185000,
            "badge": "🦇 DC Kolleksiya",
            "icon": "🦇",
            "image": "models/batman-bust.jpg",
            "inStock": true,
            "stockStatus": "Ustaxonada tayyor",
            "dimensions": "20 × 15 × 12 sm",
            "printTime": "8.5 soat",
            "difficulty": "Murakkab",
            "materials": [
                  "Mat Qora PLA+",
                  "PETG (Grafit)",
                  "Resin"
            ],
            "useCases": [
                  "Ofis stoli bezagi",
                  "DC muxlislari uchun",
                  "Sovg'a"
            ],
            "specs": [
                  "Balandligi: 20 sm | Vazni: ~210 gramm",
                  "Material: Mat qora PLA+ (Qatlamlar deyarli ko'rinmaydi)",
                  "Aniqlik: 0.12 mm yuqori detallashgan",
                  "Taglik: Ko'rshapalak logotipli baza",
                  "To'ldirish: 20% mustahkam struktura",
                  "Chop etish vaqti: ~8.5 soat"
            ],
            "description": "Kristofer Nolanning 'Dark Knight' uslubidagi Batman byusti. Mat qora plastikda chop etilganda xuddi quyma haykaldek ko'rinadi.",
            "images": [
                  "models/batman-bust.jpg",
                  "models/batman-bust-2.jpg",
                  "models/batman-bust-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-mandalorian-helmet",
            "category": "characters",
            "categoryTitle": "Figuralar & Anime",
            "name": "Mandalorian Dubulg'asi (Mini / 1:1)",
            "subtitle": "Star Wars Beskar po'lati effektli kolleksiya dubulg'asi",
            "priceUZS": 160000,
            "priceUSD": 13,
            "oldPriceUZS": 200000,
            "badge": "🚀 Star Wars",
            "icon": "🪖",
            "image": "models/mandalorian-helmet.jpg",
            "inStock": false,
            "stockStatus": "Buyurtmaga (24 soat)",
            "dimensions": "16 × 14 × 15 sm (Stol varianti)",
            "printTime": "9 soat",
            "difficulty": "Murakkab",
            "materials": [
                  "Silk PLA (Kumush Beskar)",
                  "PETG",
                  "PLA+"
            ],
            "useCases": [
                  "Kolleksiya",
                  "Kospley (1:1 buyurtma)",
                  "Sovg'a"
            ],
            "specs": [
                  "O'lcham: 16 sm (Stol stendi bilan)",
                  "Material: Kumushrang metall effektli Silk PLA",
                  "Vizor: Qora yaltiroq akril yoki qora PETG",
                  "Aniqlik: 0.16 mm silliq yuza",
                  "Izoh: 1:1 kiyiladigan o'lchamda ham buyurtma berish mumkin",
                  "Chop etish vaqti: ~9 soat"
            ],
            "description": "Mashhur Mandalorian serialidagi Beskar dubulg'asi. Metallik kumush Silk PLA da chop etilgani uchun haqiqiy po'latdek jilvalanadi.",
            "images": [
                  "models/mandalorian-helmet.jpg",
                  "models/mandalorian-helmet-2.jpg",
                  "models/mandalorian-helmet-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-phone-stand",
            "category": "decor",
            "categoryTitle": "Uy Bezagi & Lampalar",
            "name": "Burchagi Sozlanadigan Telefon Ushlagich",
            "subtitle": "45° va 90° burchakli buklanadigan cho'ntak stendi",
            "priceUZS": 35000,
            "priceUSD": 3,
            "oldPriceUZS": 50000,
            "badge": "📱 Kundalik Qulaylik",
            "icon": "📱",
            "image": "models/phone-stand.jpg",
            "inStock": true,
            "stockStatus": "Ustaxonada tayyor",
            "dimensions": "10 × 7 × 1.5 sm (yig'ilgan)",
            "printTime": "1.5 soat",
            "difficulty": "Oson",
            "materials": [
                  "PLA+ (Qora/Oq/Ko'k)",
                  "PETG (Mustahkam)"
            ],
            "useCases": [
                  "Video qo'ng'iroqlar",
                  "Kino ko'rish",
                  "Ofis stoli"
            ],
            "specs": [
                  "Moslik: Barcha iPhone, Samsung va planshetlar",
                  "Mexanizm: 6 bosqichli burchak sozlagich",
                  "Material: Qattiq PETG (Og'ir telefonlarni ham ko'taradi)",
                  "Zaryadlash: Kabel o'tkazish uchun maxsus tirqish",
                  "Vazni: ~45 gramm (Cho'ntakka sig'adi)",
                  "Chop etish vaqti: ~1.5 soat"
            ],
            "description": "Ish stolida yoki safarda telefonni qulay joylashtirish uchun yig'iladigan mustahkam 3D stend.",
            "images": [
                  "models/phone-stand.jpg",
                  "models/phone-stand-2.jpg",
                  "models/phone-stand-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-mini-chess",
            "category": "decor",
            "categoryTitle": "Uy Bezagi & Lampalar",
            "name": "Modernist Shaxmat To'plami (32 dona)",
            "subtitle": "Minimalistik geometrik uslubdagi to'liq shaxmat figuralari",
            "priceUZS": 115000,
            "priceUSD": 9,
            "oldPriceUZS": 150000,
            "badge": "♟️ Intellektual Sovg'a",
            "icon": "♟️",
            "image": "models/mini-chess.jpg",
            "inStock": true,
            "stockStatus": "Ustaxonada tayyor",
            "dimensions": "Shoh balandligi: 7.5 sm",
            "printTime": "7 soat",
            "difficulty": "O'rta",
            "materials": [
                  "Marble PLA (Marmar) + Qora PLA+",
                  "Silk Oltin + Kumush"
            ],
            "useCases": [
                  "Shaxmat o'ynash",
                  "Mehmonxona bezagi",
                  "VIP Sovg'a"
            ],
            "specs": [
                  "To'plam: 16 ta oq/marmar + 16 ta qora/oltin figura",
                  "Shoh balandligi: 7.5 sm",
                  "Material: Marmar effektli PLA va Mat qora PLA+",
                  "Taglik: Og'irlashtirilgan barqaror baza",
                  "Dizayn: Zamonaviy Bauhaus geometriyasi",
                  "Chop etish vaqti: ~7 soat"
            ],
            "description": "Klassik shaxmatning zamonaviy geometrik talqini. Marmar va mat qora ranglar uyg'unligi har qanday interyerga ko'rk beradi.",
            "images": [
                  "models/mini-chess.jpg",
                  "models/mini-chess-2.jpg",
                  "models/mini-chess-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-hex-planter",
            "category": "decor",
            "categoryTitle": "Uy Bezagi & Lampalar",
            "name": "Olti Burchakli Modulli Gultuvak",
            "subtitle": "Kaktus va sukkulentlar uchun suv to'plovchi taglikli tuvak",
            "priceUZS": 45000,
            "priceUSD": 4,
            "oldPriceUZS": 60000,
            "badge": "🌵 Eko Dekor",
            "icon": "🪴",
            "image": "models/hex-planter.jpg",
            "inStock": true,
            "stockStatus": "Ustaxonada tayyor",
            "dimensions": "11 × 11 × 9 sm",
            "printTime": "3.5 soat",
            "difficulty": "Oson",
            "materials": [
                  "Marble PLA",
                  "Wood PLA (Yog'och)",
                  "PETG (Suvga chidamli)"
            ],
            "useCases": [
                  "Kaktus va sukkulentlar",
                  "Ofis stoli",
                  "Oshxona bezagi"
            ],
            "specs": [
                  "O'lcham: 11 × 11 × 9 sm",
                  "Drenaj: Ortiqcha suv oqib chiqadigan teshik va taglik",
                  "Material: Suvga chidamli PETG yoki Marmar PLA",
                  "Modulli: Bir nechta tuvakni yonma-yon ulash mumkin",
                  "Vazni: ~95 gramm",
                  "Chop etish vaqti: ~3.5 soat"
            ],
            "description": "Sukkulent va kaktuslar uchun maxsus drenaj tizimiga ega zamonaviy olti burchakli gultuvak.",
            "images": [
                  "models/hex-planter.jpg",
                  "models/hex-planter-2.jpg",
                  "models/hex-planter-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-cable-organizer",
            "category": "mechanical",
            "categoryTitle": "Muhandislik & Avto",
            "name": "Stol Osti Kabel va USB Tartiblagich",
            "subtitle": "Simlarni chigallashishdan saqlovchi magnitli va qisqichli tizim",
            "priceUZS": 40000,
            "priceUSD": 3,
            "oldPriceUZS": 55000,
            "badge": "🔌 Ish Stoli Tartibi",
            "icon": "🔌",
            "image": "models/cable-organizer.jpg",
            "inStock": true,
            "stockStatus": "Ustaxonada tayyor",
            "dimensions": "15 × 4 × 3 sm (5 ta kanal)",
            "printTime": "2 soat",
            "difficulty": "Oson",
            "materials": [
                  "PETG (Mustahkam)",
                  "PLA+ (Qora/Kulrang)"
            ],
            "useCases": [
                  "Kompyuter stoli",
                  "Zaryadlash stansiyasi",
                  "Avtomobil"
            ],
            "specs": [
                  "Kanallar soni: 5 ta (USB-C, Lightning, HDMI mos)",
                  "O'rnatish: Ikki tomonlama skotch yoki vint bilan",
                  "Material: Elastik va mustahkam PETG",
                  "Qo'shimcha: 4 ta SD karta va fleshka uyasi",
                  "Vazni: ~60 gramm",
                  "Chop etish vaqti: ~2 soat"
            ],
            "description": "Ish stolingizdagi barcha zaryadlovchi va kompyuter simlarini tartibga soluvchi amaliy 3D organayzer.",
            "images": [
                  "models/cable-organizer.jpg",
                  "models/cable-organizer-2.jpg",
                  "models/cable-organizer-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-mini-turbine",
            "category": "mechanical",
            "categoryTitle": "Muhandislik & Avto",
            "name": "Reaktiv Dvigatel (Jet Turbine) Maketi",
            "subtitle": "Aylanuvchi parrakli aviatsiya dvigatelining o'quv modeli",
            "priceUZS": 130000,
            "priceUSD": 10,
            "oldPriceUZS": 165000,
            "badge": "✈️ Aviatsiya Muhandisligi",
            "icon": "⚙️",
            "image": "models/mini-turbine.jpg",
            "inStock": false,
            "stockStatus": "Buyurtmaga (24 soat)",
            "dimensions": "20 × 13 × 14 sm",
            "printTime": "10 soat",
            "difficulty": "Murakkab",
            "materials": [
                  "Silk PLA (Kumush/Qora)",
                  "PETG (Qizil/Ko'k)"
            ],
            "useCases": [
                  "Muhandislik talabalari",
                  "Ofis suveniri",
                  "Mexanika"
            ],
            "specs": [
                  "Uzunligi: 20 sm | Qismlar soni: 18 ta",
                  "Funksiyasi: Qo'lda aylantirganda barcha parraklar aylanadi",
                  "Kesim: Ichki kompressor ko'rinadigan ochiq korpus",
                  "Material: Kumush Silk PLA + Qora PETG",
                  "Taglik: Aviatsiya stendi bilan",
                  "Chop etish vaqti: ~10 soat"
            ],
            "description": "Haqiqiy reaktiv dvigatelning kichraytirilgan va ishlaydigan mexanik modeli. Muhandislar va aviatsiya ishqibozlari uchun ajoyib sovg'a.",
            "images": [
                  "models/mini-turbine.jpg",
                  "models/mini-turbine-2.jpg",
                  "models/mini-turbine-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-fidget-spinner",
            "category": "mechanical",
            "categoryTitle": "Muhandislik & Avto",
            "name": "Tishli G'ildirakli Antistress Spinner",
            "subtitle": "Barmoqlar uchun planetar tishli mexanik o'yinchoq",
            "priceUZS": 30000,
            "priceUSD": 2.5,
            "oldPriceUZS": 45000,
            "badge": "🌀 Antistress",
            "icon": "🌀",
            "image": "models/fidget-spinner.jpg",
            "inStock": true,
            "stockStatus": "Ustaxonada tayyor",
            "dimensions": "7 × 7 × 1.2 sm",
            "printTime": "1.2 soat",
            "difficulty": "Oson",
            "materials": [
                  "Silk PLA (Oltin/Kamalak)",
                  "PETG (Neon)"
            ],
            "useCases": [
                  "Stressni kamaytirish",
                  "Diqqatni jamlash",
                  "Sovg'a"
            ],
            "specs": [
                  "Diametri: 7 sm | Vazni: ~35 gramm",
                  "Texnologiya: Print-in-Place (Podshipniksiz aylanadi)",
                  "Mexanizm: 6 ta ichki tishli g'ildirak",
                  "Material: Silliq Silk PLA",
                  "Qatlam: 0.16 mm aniq tolerans",
                  "Chop etish vaqti: ~1.2 soat"
            ],
            "description": "Bir qo'lda aylantiriladigan planetar tishli g'ildirakli antistress. Ish va o'qish paytida diqqatni jamlashga yordam beradi.",
            "images": [
                  "models/fidget-spinner.jpg",
                  "models/fidget-spinner-2.jpg",
                  "models/fidget-spinner-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-flexi-octopus",
            "category": "articulated",
            "categoryTitle": "Bo‘g‘inli & Flexi",
            "name": "Harakatlanuvchi Bo'g'inli Sakkizoyoq",
            "subtitle": "8 ta egiluvchan paypaslagichli mashhur Flexi o'yinchoq",
            "priceUZS": 55000,
            "priceUSD": 4.5,
            "oldPriceUZS": 75000,
            "badge": "🐙 Mashhur Flexi",
            "icon": "🐙",
            "image": "models/flexi-octopus.jpg",
            "inStock": true,
            "stockStatus": "Ustaxonada tayyor",
            "dimensions": "16 × 16 × 5 sm",
            "printTime": "3.5 soat",
            "difficulty": "Oson",
            "materials": [
                  "Silk PLA (Kamalak/Binafsha)",
                  "PLA+ (To'q sariq)"
            ],
            "useCases": [
                  "Bolalar o'yinchog'i",
                  "Stol bezagi",
                  "Antistress"
            ],
            "specs": [
                  "O'lcham: 16 sm | Vazni: ~70 gramm",
                  "Texnologiya: Print-in-Place (Bir bo'lakda chop etiladi)",
                  "Paypaslagichlar: 8 ta to'liq egiluvchan bo'g'in",
                  "Material: Xavfsiz ekologik PLA / Silk PLA",
                  "Qatlam: 0.16 mm silliq yuza",
                  "Chop etish vaqti: ~3.5 soat"
            ],
            "description": "Dunyodagi eng mashhur Print-in-Place modellardan biri. Barcha 8 ta oyog'i erkin harakatlanadi va qo'lda yoqimli o'ynaladi.",
            "images": [
                  "models/flexi-octopus.jpg",
                  "models/flexi-octopus-2.jpg",
                  "models/flexi-octopus-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-lithophane-lamp",
            "category": "decor",
            "categoryTitle": "Uy Bezagi & Lampalar",
            "name": "Shaxsiy Suratli Litofan Fotolampa",
            "subtitle": "Sizning suratingiz tushirilgan 3D yoritgich (Chiroq yoqilganda ko'rinadi)",
            "priceUZS": 110000,
            "priceUSD": 9,
            "oldPriceUZS": 140000,
            "badge": "📸 Maxsus Buyurtma",
            "icon": "🖼️",
            "image": "models/lithophane-lamp.jpg",
            "inStock": false,
            "stockStatus": "Buyurtmaga (24 soat)",
            "dimensions": "14 × 14 × 16 sm",
            "printTime": "11 soat",
            "difficulty": "Murakkab",
            "materials": [
                  "Oq Litofan PLA+",
                  "Issiq oq LED baza"
            ],
            "useCases": [
                  "Tug'ilgan kun sovg'asi",
                  "To'y/Yubiley",
                  "Oila surati"
            ],
            "specs": [
                  "O'lcham: 14 × 16 sm (Silindr yoki kub shaklida)",
                  "Suratlar: 1 dan 4 tagacha shaxsiy rasm joylash mumkin",
                  "Aniqlik: 0.12 mm HD foto-relef",
                  "Yoritish: USB orqali ishlaydigan issiq oq LED",
                  "Material: Yorug'likni ideal o'tkazuvchi oq PLA",
                  "Chop etish vaqti: ~11 soat"
            ],
            "description": "Oddiy holatda oq silindrdek ko'rinadi, lekin chiroq yoqilganda sizning suratingiz haqiqiy oq-qora fotosuratdek jonlanadi!",
            "images": [
                  "models/lithophane-lamp.jpg",
                  "models/lithophane-lamp-2.jpg",
                  "models/lithophane-lamp-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      },
      {
            "id": "model-registan-maket",
            "category": "architecture",
            "categoryTitle": "Arxitektura & Maket",
            "name": "Samarqand Registon Maydoni Mini Maketi",
            "subtitle": "3 ta madrasa majmuasining batafsil me'moriy 3D suveniri",
            "priceUZS": 150000,
            "priceUSD": 12,
            "oldPriceUZS": 195000,
            "badge": "🕌 Milliy Meros",
            "icon": "🕌",
            "image": "models/registan-maket.jpg",
            "inStock": false,
            "stockStatus": "Buyurtmaga (24 soat)",
            "dimensions": "22 × 18 × 8 sm",
            "printTime": "10 soat",
            "difficulty": "Murakkab",
            "materials": [
                  "Marble PLA (Marmar)",
                  "Silk PLA (Oltin/Firuza)",
                  "PLA+ (Oq)"
            ],
            "useCases": [
                  "Xorijiy mehmonlarga sovg'a",
                  "Ofis bezagi",
                  "Kolleksiya"
            ],
            "specs": [
                  "O'lcham: 22 × 18 × 8 sm",
                  "Tarkibi: Ulug'bek, Sherdor va Tillakori madrasalari",
                  "Aniqlik: 0.12 mm (Gumbaz va minoralar aniq)",
                  "Material: Marmar effektli PLA yoki Oq/Oltin PLA",
                  "Taglik: 'Samarkand - Registan' yozuvli baza",
                  "Chop etish vaqti: ~10 soat"
            ],
            "description": "O'zbekistonning faxri — Samarqand Registon majmuasining 3D bosma mini maketi. Mehmonlar va rahbarlar uchun eng munosib milliy sovg'a.",
            "images": [
                  "models/registan-maket.jpg",
                  "models/registan-maket-2.jpg",
                  "models/registan-maket-3.jpg"
            ],
            "imageCaptions": [
                  "🖨️ 3D Chop etilgan asosiy namuna",
                  "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
                  "⚙️ Ishlatish / interyer / rang varianti"
            ]
      }
];
  }

  getFilteredProducts() {
    return this.products.filter(p => {
      if (this.currentCategory !== 'all' && p.category !== this.currentCategory) {
        return false;
      }
      if (this.searchQuery.trim()) {
        const q = this.searchQuery.toLowerCase();
        const str = `${p.name} ${p.subtitle || ''} ${p.categoryTitle || ''} ${p.badge || ''}`.toLowerCase();
        if (!str.includes(q)) return false;
      }
      return true;
    });
  }

  render() {
    const filtered = this.getFilteredProducts();

    this.mount.innerHTML = `
      <div class="creality-shop-container">
        <!-- Creality Cloud Hero Banner -->
        <div class="shop-hero-banner">
          <div class="shop-hero-glow"></div>
          <div class="shop-hero-content">
            <div class="shop-brand-row">
              <span class="shop-creality-badge">CREALITY CLOUD • TOP 3D MODELLAR</span>
              <div class="shop-admin-indicator">
                ${this.isAdmin ? `
                  <span class="admin-unlocked-badge">👑 Admin Rejimi (PIN: 083010)</span>
                  <button type="button" class="btn-shop-add-prod" id="btn-add-product">➕ Yangi Model Qo‘shish</button>
                ` : `
                  <button type="button" class="btn-shop-admin-login" id="btn-shop-pin-login">
                    🔐 Narxlarni Boshqarish (Admin PIN)
                  </button>
                `}
              </div>
            </div>

            <h1 class="shop-title">Creality Cloud 3D Modellar & STL Katalogi</h1>
            <p class="shop-desc">
              Dunyoga mashhur <b>Creality Cloud</b> (<a href="https://www.crealitycloud.com/ru" target="_blank" class="creality-link">www.crealitycloud.com/ru</a>) platformasidagi eng mashhur 3D modellar, harakatlanuvchi Flexi o‘yinchoqlar, qahramonlar, muhandislik detallari va uy bezaklari. 
              <b>Istalgan modelni tanlang — Toshkent ustaxonamizda professional 3D printerda sifatli chiqarib beramiz!</b>
            </p>

            <div class="shop-stats-strip">
              <div class="s-stat"><span class="s-val">500+</span><span class="s-lbl">Mashhur Modellar</span></div>
              <div class="s-stat"><span class="s-val">0.12 mm</span><span class="s-lbl">Ultra-Aniq Qatlam</span></div>
              <div class="s-stat"><span class="s-val">24 Soat</span><span class="s-lbl">Tayyor Bo‘lish Vaqti</span></div>
              <div class="s-stat"><span class="s-val">Toshkent</span><span class="s-lbl">Tezkor Yetkazish</span></div>
            </div>
          </div>
        </div>

        <!-- Filterlar va Qidiruv Paneli -->
        <div class="shop-toolbar">
          <div class="shop-categories-pills">
            <button type="button" class="cat-pill ${this.currentCategory === 'all' ? 'active' : ''}" data-cat="all">
              🌐 Barcha Modellar (${this.products.length})
            </button>
            <button type="button" class="cat-pill ${this.currentCategory === 'articulated' ? 'active' : ''}" data-cat="articulated">
              🐉 Bo‘g‘inli & Flexi (${this.products.filter(p => p.category === 'articulated').length})
            </button>
            <button type="button" class="cat-pill ${this.currentCategory === 'characters' ? 'active' : ''}" data-cat="characters">
              🦸 Figuralar & Anime (${this.products.filter(p => p.category === 'characters').length})
            </button>
            <button type="button" class="cat-pill ${this.currentCategory === 'mechanical' ? 'active' : ''}" data-cat="mechanical">
              ⚙️ Muhandislik & Avto (${this.products.filter(p => p.category === 'mechanical').length})
            </button>
            <button type="button" class="cat-pill ${this.currentCategory === 'decor' ? 'active' : ''}" data-cat="decor">
              🏠 Uy Bezagi & Lampalar (${this.products.filter(p => p.category === 'decor').length})
            </button>
            <button type="button" class="cat-pill ${this.currentCategory === 'architecture' ? 'active' : ''}" data-cat="architecture">
              🏛️ Arxitektura Maketlari (${this.products.filter(p => p.category === 'architecture').length})
            </button>
          </div>

          <div class="shop-search-box">
            <span class="search-icon">🔍</span>
            <input type="text" id="shop-search-input" placeholder="Model qidirish (Ajdaho, Katana, Iron Man, Reduktor, Lampa...)" value="${this.searchQuery}">
            ${this.searchQuery ? '<button type="button" class="btn-clear-search" id="btn-clear-search">✕</button>' : ''}
          </div>
        </div>

        <!-- Modellar Ro'yxati (Grid) -->
        <div class="shop-products-grid">
          ${filtered.length === 0 ? `
            <div class="shop-empty-state">
              <div class="empty-icon">🔍</div>
              <h3>Model topilmadi</h3>
              <p>Qidiruv so‘rovingizni o‘zgartiring yoki boshqa toifani tanlang.</p>
              <button type="button" class="btn-reset-filters" id="btn-reset-filters">Barcha Modellarni Ko‘rsatish</button>
            </div>
          ` : filtered.map(p => `
            <div class="product-card ${p.category}" data-product-id="${p.id}">
              <div class="product-card-top">
                <span class="product-badge">${p.badge || 'Creality Model'}</span>
                <span class="stock-pill ${p.inStock ? 'in-stock' : 'pre-order'}">
                  ${p.inStock ? '🟢 Ustaxonada tayyor' : '⏱️ 24 Soatda tayyor'}
                </span>
              </div>

              <!-- Model Vizual Qutisi -->
              <div class="product-visual-box" data-detail-trigger="${p.id}" title="Rasmlarni va to‘liq ma'lumotni ko‘rish uchun bosing">
                ${p.image ? `
                  <img src="${p.image}" alt="${p.name}" class="product-img" loading="lazy" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';" />
                  <div class="product-icon-frame" style="display: none;">${p.icon || '💎'}</div>
                ` : `
                  <div class="product-icon-frame">${p.icon || '💎'}</div>
                `}
                <div class="card-gallery-pill">📸 ${(p.images || [p.image]).length} ta rasm</div>
                <div class="product-category-tag">${p.categoryTitle || 'Creality 3D'}</div>
              </div>

              <div class="product-info-body">
                <h3 class="product-name">${p.name}</h3>
                <p class="product-subtitle">${p.subtitle || ''}</p>

                <!-- Qisqa Texnik Ma'lumotlar -->
                <div class="product-meta-pills">
                  ${p.dimensions ? `<span class="meta-pill" title="O'lchami">📐 ${p.dimensions}</span>` : ''}
                  ${p.printTime ? `<span class="meta-pill" title="Chop etish vaqti">⏱️ ${p.printTime}</span>` : ''}
                  ${p.difficulty ? `<span class="meta-pill" title="Murakkablik">⚙️ ${p.difficulty}</span>` : ''}
                </div>

                <!-- Texnik xususiyatlar ro'yxati -->
                <ul class="product-specs-list">
                  ${(p.specs || []).slice(0, 4).map(s => `<li>• ${s}</li>`).join('')}
                </ul>

                ${p.materials && p.materials.length > 0 ? `
                  <div class="product-materials-row">
                    ${p.materials.slice(0, 3).map(m => `<span class="material-chip">${m}</span>`).join('')}
                  </div>
                ` : ''}

                <!-- Narxlar Maydoni -->
                <div class="product-pricing-box">
                  <div class="price-main">
                    <span class="price-val">${this.formatPrice(p.priceUZS, p.priceUSD)}</span>
                    ${p.oldPriceUZS ? `<span class="price-old">${this.formatPrice(p.oldPriceUZS, Math.round(p.oldPriceUZS / 12700))}</span>` : ''}
                  </div>
                  <span class="stock-status-text">🖨️ ${p.stockStatus || '3D chop etish narxi'}</span>
                </div>

                <!-- Harakat Tugmalari -->
                <div class="product-card-actions">
                  <button type="button" class="btn-detail-product" data-detail-id="${p.id}">
                    ℹ️ Batafsil
                  </button>
                  <button type="button" class="btn-order-product" data-order-id="${p.id}">
                    🖨️ Buyurtma
                  </button>
                </div>

                ${this.isAdmin ? `
                  <div class="admin-card-controls">
                    <button type="button" class="btn-admin-edit-price" data-edit-id="${p.id}">
                      ✏️ Narxni O‘zgartirish (Admin)
                    </button>
                  </div>
                ` : ''}
              </div>
            </div>
          `).join('')}
        </div>

        <!-- 🔒 ADMIN NARXNI O'ZGARTIRISH MODALI -->
        <div class="shop-modal-backdrop" id="price-edit-modal" style="display: none;">
          <div class="shop-modal-card">
            <div class="shop-modal-header">
              <div class="s-modal-title">
                <span class="s-m-icon">✏️</span>
                <div>
                  <h3 id="edit-prod-title">Model Narxini Tahrirlash</h3>
                  <small id="edit-prod-sub">Faqat bosh administrator uchun (PIN: 083010)</small>
                </div>
              </div>
              <button type="button" class="shop-modal-close" id="btn-close-edit">✕</button>
            </div>

            <form class="edit-price-form" id="edit-price-form" onsubmit="return false;">
              <input type="hidden" id="edit-prod-id" value="">
              
              <div class="form-field">
                <label>Model Nomi:</label>
                <input type="text" id="edit-input-name" required>
              </div>

              <div class="form-row-dual">
                <div class="form-field">
                  <label>Chop Etish Narxi (SO‘M da) *</label>
                  <input type="number" id="edit-input-uzs" placeholder="75000" required>
                </div>
                <div class="form-field">
                  <label>Narxi (USD da) *</label>
                  <input type="number" id="edit-input-usd" placeholder="6" required>
                </div>
              </div>

              <div class="form-row-dual">
                <div class="form-field">
                  <label>Maxsus Nishon (Badge):</label>
                  <input type="text" id="edit-input-badge" placeholder="🔥 #1 Trend">
                </div>
                <div class="form-field">
                  <label>Holati:</label>
                  <select id="edit-select-stock">
                    <option value="true">🟢 Ustaxonada tayyor</option>
                    <option value="false">⏱️ 24 Soatda tayyor</option>
                  </select>
                </div>
              </div>

              <div class="form-field">
                <label>Holat Matni:</label>
                <input type="text" id="edit-input-stock-status" placeholder="Ustaxonada tayyor (Toshkent)">
              </div>

              <div class="shop-modal-actions">
                <button type="submit" class="btn-save-price" id="btn-save-price">
                  💾 Yangi Narxni Saqlash
                </button>
                <button type="button" class="btn-cancel-edit" id="btn-cancel-edit">
                  Bekor Qilish
                </button>
              </div>
            </form>
          </div>
        </div>

        <!-- 🛒 CHOP ETISHGA BUYURTMA BERISH MODALI -->
        <div class="shop-modal-backdrop" id="shop-order-modal" style="display: none;">
          <div class="shop-modal-card">
            <div class="shop-modal-header">
              <div class="s-modal-title">
                <span class="s-m-icon">🖨️</span>
                <div>
                  <h3 id="order-modal-prod-name">Modelni Chop Etishga Buyurtma</h3>
                  <small id="order-modal-prod-price">Toshkent 3D Ustaxonasi</small>
                </div>
              </div>
              <button type="button" class="shop-modal-close" id="btn-close-order">✕</button>
            </div>

            <form class="shop-order-form" id="shop-order-form" onsubmit="return false;">
              <input type="hidden" id="order-hidden-prod-id" value="">
              
              <div class="form-row-dual">
                <div class="form-field">
                  <label>Ism va Familiyangiz *</label>
                  <input type="text" id="shop-cust-name" placeholder="Ismingizni kiriting" required>
                </div>
                <div class="form-field">
                  <label>Telefon Raqamingiz *</label>
                  <input type="tel" id="shop-cust-phone" placeholder="+998 90 123 45 67" required>
                </div>
              </div>

              <div class="form-row-dual">
                <div class="form-field">
                  <label>Telegram Username (Ixtiyoriy):</label>
                  <input type="text" id="shop-cust-tg" placeholder="@username">
                </div>
                <div class="form-field">
                  <label>Yetkazib Berish Manzili:</label>
                  <input type="text" id="shop-cust-addr" placeholder="Toshkent bo‘ylab yoki Ustaxonadan olib ketish">
                </div>
              </div>

              <div class="form-field">
                <label>Rang yoki Qayta Ishlash Istagi (Ixtiyoriy):</label>
                <textarea id="shop-cust-notes" rows="2" placeholder="Masalan: Ipaksimon oltin rangda yoki qora mat PLA da chiqarib bering"></textarea>
              </div>

              <div class="order-summary-box">
                <div class="order-summary-model-preview" id="order-modal-img-preview" style="display: none; margin-bottom: 0.75rem; text-align: center;">
                  <img id="summary-prod-img" src="" alt="3D Model" style="max-height: 120px; border-radius: 8px; object-fit: cover; border: 1px solid rgba(255,255,255,0.1);" />
                </div>
                <div class="o-sum-row">
                  <span>Tanlangan Model:</span>
                  <strong id="summary-prod-name">-</strong>
                </div>
                <div class="o-sum-row total">
                  <span>Chop Etish To‘lovi:</span>
                  <strong id="summary-prod-price" style="color: #00d26a;">-</strong>
                </div>
              </div>

              <div class="shop-modal-actions">
                <button type="submit" class="btn-submit-shop-order" id="btn-submit-shop-order">
                  🚀 Chop Etishga Tasdiqlash
                </button>
                <button type="button" class="btn-cancel-edit" id="btn-cancel-shop-order">
                  Bekor Qilish
                </button>
              </div>
            </form>

            <div class="shop-order-success" id="shop-order-success" style="display: none;">
              <div class="s-succ-icon">🎉</div>
              <h3>Buyurtmangiz Qabul Qilindi!</h3>
              <p id="shop-succ-num" class="succ-order-code">#SHOP-5452</p>
              <p class="succ-desc">
                Model Toshkent 3D Ustaxonasi navbatiga qo‘yildi va bosh administratorga (<b>@any3DCubicc</b>) yetkazildi. Tez orada dastgohda chop etish boshlanadi!
              </p>
              <div class="succ-btns">
                <a href="https://t.me/Any3dCubic_bot" target="_blank" class="btn-succ-bot">
                  🤖 Botda Holatni Ko‘rish (@Any3dCubic_bot)
                </a>
                <button type="button" class="btn-succ-close" id="btn-succ-close">
                  Modellar Katalogiga Qaytish
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- ℹ️ MAHSULOT BATAFSIL MODALI -->
        <div class="shop-modal-backdrop" id="product-detail-modal" style="display: none;">
          <div class="shop-modal-card detail-modal-card">
            <div class="shop-modal-header">
              <div class="s-modal-title">
                <span class="s-m-icon" id="detail-modal-icon">📦</span>
                <div>
                  <h3 id="detail-modal-name">Model nomi</h3>
                  <small id="detail-modal-category">Kategoriya</small>
                </div>
              </div>
              <button type="button" class="shop-modal-close" id="btn-close-detail">✕</button>
            </div>

            <div class="detail-modal-body">
              <div class="detail-gallery-container">
                <div class="detail-main-img-box">
                  <img id="detail-modal-img" src="" alt="3D Model" />
                  <div id="detail-img-badge" class="detail-img-badge">1 / 3</div>
                  <button type="button" class="gallery-nav-btn prev" id="btn-gallery-prev" title="Oldingi rasm">‹</button>
                  <button type="button" class="gallery-nav-btn next" id="btn-gallery-next" title="Keyingi rasm">›</button>
                </div>
                <div id="detail-img-caption" class="detail-img-caption">
                  🖨️ 3D Chop etilgan asosiy namuna
                </div>
                <div id="detail-modal-thumbs" class="detail-thumbs-row"></div>
                <div class="detail-quality-notice">
                  💡 <b>Haqiqiy 3D bosma:</b> Rasmlarda modelning tuzilishi, harakatlanuvchi bo‘g‘inlari va Toshkent ustaxonamizda chiqadigan real sifati ko‘rsatilgan.
                </div>
              </div>

              <div class="detail-info-wrap">
                <p id="detail-modal-desc" class="detail-desc-text"></p>

                <div class="detail-meta-grid">
                  <div class="detail-meta-item">
                    <span class="dm-label">📐 O'lchami</span>
                    <strong id="detail-modal-dim">-</strong>
                  </div>
                  <div class="detail-meta-item">
                    <span class="dm-label">⏱️ Chop vaqti</span>
                    <strong id="detail-modal-time">-</strong>
                  </div>
                  <div class="detail-meta-item">
                    <span class="dm-label">⚙️ Murakkablik</span>
                    <strong id="detail-modal-diff">-</strong>
                  </div>
                  <div class="detail-meta-item">
                    <span class="dm-label">💰 Narxi</span>
                    <strong id="detail-modal-price" style="color: #00d26a;">-</strong>
                  </div>
                </div>

                <div class="detail-section">
                  <h4>🔧 Texnik Xususiyatlar</h4>
                  <ul id="detail-modal-specs" class="detail-specs-list"></ul>
                </div>

                <div class="detail-section">
                  <h4>🧵 Mavjud Materiallar</h4>
                  <div id="detail-modal-materials" class="product-materials-row"></div>
                </div>

                <div class="detail-section">
                  <h4>🎯 Qo'llanilish Sohalari</h4>
                  <div id="detail-modal-usecases" class="product-materials-row"></div>
                </div>

                <div class="shop-modal-actions" style="margin-top: 1rem;">
                  <button type="button" class="btn-submit-shop-order" id="btn-detail-order-now">
                    🖨️ Chop Etishga Buyurtma Berish
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 🔐 ADMIN PIN MODAL -->
        <div class="shop-modal-backdrop" id="shop-pin-modal" style="display: none;">
          <div class="shop-modal-card pin-card">
            <div class="pin-badge">👑 NARX BOSHQARUVI</div>
            <h3>Admin PIN Kodini Kiriting</h3>
            <p>Model narxlarini tahrirlash huquqi faqat maxfiy PIN kodga ega bosh administratorga berilgan.</p>
            
            <form class="shop-pin-form" id="shop-pin-form" onsubmit="return false;">
              <input type="password" id="shop-pin-input" placeholder="6 xonali PIN" maxlength="10" autofocus>
              <div class="pin-error" id="shop-pin-error" style="display: none;">
                🚫 Noto‘g‘ri PIN kod!
              </div>
              <div class="pin-actions">
                <button type="submit" class="btn-submit-pin">🔓 Kirish</button>
                <button type="button" class="btn-cancel-pin" id="btn-cancel-shop-pin">Bekor Qilish</button>
              </div>
            </form>
          </div>
        </div>

      </div>
    `;

    this.attachEventListeners();
  }

  attachEventListeners() {
    // 1. Kategoriyalarni almashtirish
    const catPills = this.mount.querySelectorAll('.cat-pill');
    catPills.forEach(pill => {
      pill.addEventListener('click', () => {
        this.currentCategory = pill.getAttribute('data-cat') || 'all';
        this.render();
      });
    });

    // 2. Qidiruv inputi
    const searchInput = this.mount.querySelector('#shop-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        this.render();
        const freshInput = this.mount.querySelector('#shop-search-input');
        if (freshInput) {
          freshInput.focus();
          freshInput.selectionStart = freshInput.selectionEnd = freshInput.value.length;
        }
      });
    }

    const clearSearchBtn = this.mount.querySelector('#btn-clear-search');
    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', () => {
        this.searchQuery = '';
        this.render();
      });
    }

    const resetFilterBtn = this.mount.querySelector('#btn-reset-filters');
    if (resetFilterBtn) {
      resetFilterBtn.addEventListener('click', () => {
        this.searchQuery = '';
        this.currentCategory = 'all';
        this.render();
      });
    }

    // 3. Admin PIN orqali kirish (083010)
    const btnPinLogin = this.mount.querySelector('#btn-shop-pin-login');
    const pinModal = this.mount.querySelector('#shop-pin-modal');
    const pinForm = this.mount.querySelector('#shop-pin-form');
    const pinInput = this.mount.querySelector('#shop-pin-input');
    const pinError = this.mount.querySelector('#shop-pin-error');
    const btnCancelPin = this.mount.querySelector('#btn-cancel-shop-pin');

    if (btnPinLogin && pinModal) {
      btnPinLogin.addEventListener('click', () => {
        pinModal.style.display = 'flex';
        if (pinInput) {
          pinInput.value = '';
          pinInput.focus();
        }
        if (pinError) pinError.style.display = 'none';
      });
    }

    if (pinForm && pinInput) {
      pinForm.addEventListener('submit', () => {
        const val = pinInput.value.trim().replace(/\s+/g, '');
        if (val === '083010' || val.toLowerCase() === 'any3dcubicc') {
          sessionStorage.setItem('any3d_admin_auth', '083010');
          this.isAdmin = true;
          if (pinModal) pinModal.style.display = 'none';
          this.render();
        } else {
          if (pinError) {
            pinError.style.display = 'block';
            pinError.textContent = '🚫 Noto‘g‘ri PIN kod! Iltimos, to‘g‘ri kodni kiriting.';
          }
          pinInput.focus();
          pinInput.select();
        }
      });
    }

    if (btnCancelPin && pinModal) {
      btnCancelPin.addEventListener('click', () => {
        pinModal.style.display = 'none';
      });
    }

    // 4. Narxni tahrirlash (Edit Price) modalini ochish
    const editBtns = this.mount.querySelectorAll('[data-edit-id]');
    const editModal = this.mount.querySelector('#price-edit-modal');
    const editForm = this.mount.querySelector('#edit-price-form');
    const btnCloseEdit = this.mount.querySelector('#btn-close-edit');
    const btnCancelEdit = this.mount.querySelector('#btn-cancel-edit');

    editBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const prodId = btn.getAttribute('data-edit-id');
        const prod = this.products.find(p => p.id === prodId);
        if (prod && editModal) {
          this.activeProductForEdit = prod;
          this.mount.querySelector('#edit-prod-id').value = prod.id;
          this.mount.querySelector('#edit-prod-title').textContent = `Narxni Tahrirlash: ${prod.name}`;
          this.mount.querySelector('#edit-input-name').value = prod.name;
          this.mount.querySelector('#edit-input-uzs').value = prod.priceUZS;
          this.mount.querySelector('#edit-input-usd').value = prod.priceUSD || Math.round(prod.priceUZS / 12700);
          this.mount.querySelector('#edit-input-badge').value = prod.badge || '';
          this.mount.querySelector('#edit-select-stock').value = prod.inStock ? 'true' : 'false';
          this.mount.querySelector('#edit-input-stock-status').value = prod.stockStatus || (prod.inStock ? 'Ustaxonada tayyor' : 'Tayyorlanish: 24 soat');
          editModal.style.display = 'flex';
        }
      });
    });

    if (editForm) {
      editForm.addEventListener('submit', async () => {
        const prodId = this.mount.querySelector('#edit-prod-id').value;
        const newName = this.mount.querySelector('#edit-input-name').value;
        const newUzs = Number(this.mount.querySelector('#edit-input-uzs').value);
        const newUsd = Number(this.mount.querySelector('#edit-input-usd').value);
        const newBadge = this.mount.querySelector('#edit-input-badge').value;
        const newInStock = this.mount.querySelector('#edit-select-stock').value === 'true';
        const newStockStatus = this.mount.querySelector('#edit-input-stock-status').value;

        const prodIdx = this.products.findIndex(p => p.id === prodId);
        if (prodIdx !== -1) {
          this.products[prodIdx] = {
            ...this.products[prodIdx],
            name: newName,
            priceUZS: newUzs,
            priceUSD: newUsd,
            badge: newBadge,
            inStock: newInStock,
            stockStatus: newStockStatus
          };
          localStorage.setItem('cached_models_v5', JSON.stringify(this.products));
        }

        // Serverga saqlash
        const adminPin = (import.meta.env && import.meta.env.VITE_ADMIN_PIN_CODE) || '083010';
        try {
          await fetch(apiUrl('/api/update-product'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              pin: adminPin,
              productId: prodId,
              name: newName,
              priceUZS: newUzs,
              priceUSD: newUsd,
              badge: newBadge,
              inStock: newInStock,
              stockStatus: newStockStatus
            })
          });
        } catch (err) {
          console.warn('Serverga narx saqlashda ogohlantirish:', err.message);
        }

        if (editModal) editModal.style.display = 'none';
        this.render();
      });
    }

    if (btnCloseEdit && editModal) {
      btnCloseEdit.addEventListener('click', () => {
        editModal.style.display = 'none';
      });
    }
    if (btnCancelEdit && editModal) {
      btnCancelEdit.addEventListener('click', () => {
        editModal.style.display = 'none';
      });
    }

    // 4.5. Mahsulot batafsil modali (Interaktiv 3-Rasmli Galereya)
    const detailModal = this.mount.querySelector('#product-detail-modal');
    const btnCloseDetail = this.mount.querySelector('#btn-close-detail');
    const btnDetailOrderNow = this.mount.querySelector('#btn-detail-order-now');
    const btnGalleryPrev = this.mount.querySelector('#btn-gallery-prev');
    const btnGalleryNext = this.mount.querySelector('#btn-gallery-next');
    const mainImgEl = this.mount.querySelector('#detail-modal-img');
    const imgBadgeEl = this.mount.querySelector('#detail-img-badge');
    const imgCaptionEl = this.mount.querySelector('#detail-img-caption');
    const thumbsContainer = this.mount.querySelector('#detail-modal-thumbs');

    let currentDetailProd = null;
    let currentGalleryImages = [];
    let currentGalleryCaptions = [];
    let currentImgIdx = 0;

    const updateGalleryView = () => {
      if (!currentGalleryImages.length || !mainImgEl) return;
      mainImgEl.src = currentGalleryImages[currentImgIdx];
      if (imgBadgeEl) {
        imgBadgeEl.textContent = `${currentImgIdx + 1} / ${currentGalleryImages.length}`;
      }
      if (imgCaptionEl) {
        imgCaptionEl.textContent = currentGalleryCaptions[currentImgIdx] || `Rasm ${currentImgIdx + 1}`;
      }
      if (thumbsContainer) {
        const thumbs = thumbsContainer.querySelectorAll('.detail-thumb');
        thumbs.forEach((th, i) => {
          if (i === currentImgIdx) th.classList.add('active');
          else th.classList.remove('active');
        });
      }
    };

    const openProductDetail = (prodId) => {
      const prod = this.products.find(p => p.id === prodId);
      if (prod && detailModal) {
        currentDetailProd = prod;
        currentGalleryImages = prod.images && prod.images.length > 0 ? prod.images : [prod.image];
        currentGalleryCaptions = prod.imageCaptions || [
          "🖨️ 3D Chop etilgan asosiy namuna",
          "📐 O‘lchami va bo‘g‘inlari (Yaqindan ko‘rinishi)",
          "⚙️ Ishlatish / interyer / rang varianti"
        ];
        currentImgIdx = 0;

        this.mount.querySelector('#detail-modal-icon').textContent = prod.icon || '📦';
        this.mount.querySelector('#detail-modal-name').textContent = prod.name;
        this.mount.querySelector('#detail-modal-category').textContent = prod.categoryTitle || '3D Model';
        this.mount.querySelector('#detail-modal-desc').textContent = prod.description || prod.subtitle || '';
        this.mount.querySelector('#detail-modal-dim').textContent = prod.dimensions || 'Standart';
        this.mount.querySelector('#detail-modal-time').textContent = prod.printTime || '4-6 soat';
        this.mount.querySelector('#detail-modal-diff').textContent = prod.difficulty || "O'rta";
        this.mount.querySelector('#detail-modal-price').textContent = this.formatPrice(prod.priceUZS, prod.priceUSD);

        const specsEl = this.mount.querySelector('#detail-modal-specs');
        if (specsEl) {
          specsEl.innerHTML = (prod.specs || []).map(s => `<li>• ${s}</li>`).join('');
        }
        const matEl = this.mount.querySelector('#detail-modal-materials');
        if (matEl) {
          matEl.innerHTML = (prod.materials || ['PLA+', 'PETG']).map(m => `<span class="material-chip">${m}</span>`).join('');
        }
        const useEl = this.mount.querySelector('#detail-modal-usecases');
        if (useEl) {
          useEl.innerHTML = (prod.useCases || ["Sovg'a", 'Dekor']).map(u => `<span class="material-chip usecase-chip">${u}</span>`).join('');
        }

        // Render thumbnails
        if (thumbsContainer) {
          thumbsContainer.innerHTML = currentGalleryImages.map((imgSrc, idx) => `
            <div class="detail-thumb ${idx === 0 ? 'active' : ''}" data-thumb-idx="${idx}">
              <img src="${imgSrc}" alt="Thumbnail ${idx + 1}" />
            </div>
          `).join('');

          thumbsContainer.querySelectorAll('.detail-thumb').forEach(th => {
            th.addEventListener('click', () => {
              currentImgIdx = parseInt(th.getAttribute('data-thumb-idx'), 10) || 0;
              updateGalleryView();
            });
          });
        }

        updateGalleryView();
        detailModal.style.display = 'flex';
      }
    };

    // Trigger on "Batafsil" button and on product image click
    this.mount.querySelectorAll('[data-detail-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openProductDetail(btn.getAttribute('data-detail-id'));
      });
    });

    this.mount.querySelectorAll('[data-detail-trigger]').forEach(box => {
      box.addEventListener('click', () => {
        openProductDetail(box.getAttribute('data-detail-trigger'));
      });
    });

    if (btnGalleryPrev) {
      btnGalleryPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImgIdx = (currentImgIdx - 1 + currentGalleryImages.length) % currentGalleryImages.length;
        updateGalleryView();
      });
    }

    if (btnGalleryNext) {
      btnGalleryNext.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImgIdx = (currentImgIdx + 1) % currentGalleryImages.length;
        updateGalleryView();
      });
    }

    if (btnCloseDetail && detailModal) {
      btnCloseDetail.addEventListener('click', () => {
        detailModal.style.display = 'none';
      });
    }

    if (btnDetailOrderNow && detailModal) {
      btnDetailOrderNow.addEventListener('click', () => {
        detailModal.style.display = 'none';
        if (currentDetailProd) {
          const orderBtn = this.mount.querySelector(`[data-order-id="${currentDetailProd.id}"]`);
          if (orderBtn) orderBtn.click();
        }
      });
    }

    // 5. Chop etishga buyurtma berish (Checkout)
    const orderBtns = this.mount.querySelectorAll('[data-order-id]');
    const orderModal = this.mount.querySelector('#shop-order-modal');
    const orderForm = this.mount.querySelector('#shop-order-form');
    const orderSuccess = this.mount.querySelector('#shop-order-success');
    const btnCloseOrder = this.mount.querySelector('#btn-close-order');
    const btnCancelOrder = this.mount.querySelector('#btn-cancel-shop-order');
    const btnSuccClose = this.mount.querySelector('#btn-succ-close');

    orderBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const prodId = btn.getAttribute('data-order-id');
        const prod = this.products.find(p => p.id === prodId);
        if (prod && orderModal) {
          this.activeProductForOrder = prod;
          this.mount.querySelector('#order-hidden-prod-id').value = prod.id;
          this.mount.querySelector('#order-modal-prod-name').textContent = prod.name;
          this.mount.querySelector('#order-modal-prod-price').textContent = `Chop etish narxi: ${this.formatPrice(prod.priceUZS, prod.priceUSD)}`;
          this.mount.querySelector('#summary-prod-name').textContent = prod.name;
          this.mount.querySelector('#summary-prod-price').textContent = this.formatPrice(prod.priceUZS, prod.priceUSD);
          
          const imgPreview = this.mount.querySelector('#order-modal-img-preview');
          const summaryImg = this.mount.querySelector('#summary-prod-img');
          if (prod.image && summaryImg && imgPreview) {
            summaryImg.src = prod.image;
            imgPreview.style.display = 'block';
          } else if (imgPreview) {
            imgPreview.style.display = 'none';
          }
          
          if (orderForm) orderForm.style.display = 'block';
          if (orderSuccess) orderSuccess.style.display = 'none';
          orderModal.style.display = 'flex';
        }
      });
    });

    if (orderForm) {
      orderForm.addEventListener('submit', async (e) => {
        if (e && e.preventDefault) e.preventDefault();
        const prod = this.activeProductForOrder;
        if (!prod) return;

        const custName = (this.mount.querySelector('#shop-cust-name')?.value || '').trim() || 'Mijoz';
        const custPhone = (this.mount.querySelector('#shop-cust-phone')?.value || '').trim();
        const cleanDigits = custPhone.replace(/\D/g, '');
        if (cleanDigits.length < 9) {
          alert('Iltimos, telefon raqamingizni to‘liq kiriting (masalan: +998 90 123 45 67).');
          return;
        }

        const submitBtn = orderForm.querySelector('button[type="submit"]');
        if (submitBtn && submitBtn.disabled) return;
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = '⏳ Buyurtma qabul qilinmoqda...';
        }

        const custTg = this.mount.querySelector('#shop-cust-tg')?.value || '';
        const custAddr = this.mount.querySelector('#shop-cust-addr')?.value || '';
        const custNotes = this.mount.querySelector('#shop-cust-notes')?.value || '';

        const orderCode = '#3D-' + Math.floor(1000 + Math.random() * 9000);

        const orderPayload = {
          orderId: orderCode,
          productId: prod.id,
          productName: prod.name,
          priceUZS: prod.priceUZS,
          priceUSD: prod.priceUSD,
          customerName: custName,
          customerPhone: custPhone,
          customerTelegram: custTg,
          deliveryAddress: custAddr,
          orderNotes: custNotes
        };

        // 1. Serverga yuborish
        let sentOk = false;
        try {
          const res = await fetch(apiUrl('/api/shop-order'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderPayload)
          });
          if (res.ok) sentOk = true;
        } catch (e) {
          console.warn('Shop-order API error:', e.message);
        }

        // 2. Agar server bo'lmasa to'g'ridan-to'g'ri Telegram Bot API orqali @any3DCubicc ga yuborish
        if (!sentOk) {
          const botToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
          const adminId = '8929216064';
          if (botToken) {
            const cleanPhone = custPhone.replace(/[^0-9+]/g, '');
            const tgMsg = `
💎 <b>CREALITY 3D MODELINI CHOP ETISHGA BUYURTMA!</b>

🆔 <b>Buyurtma ID:</b> <code>${orderCode}</code>
📦 <b>Model:</b> ${prod.name}
💰 <b>Chop etish narxi:</b> <b>${this.formatPrice(prod.priceUZS, prod.priceUSD)}</b>
👤 <b>Mijoz:</b> ${custName}
📞 <b>Telefon:</b> <a href="tel:${cleanPhone}">${custPhone}</a>
${custTg ? `💬 <b>Telegram:</b> ${custTg}\n` : ''}${custAddr ? `📍 <b>Manzil:</b> ${custAddr}\n` : ''}${custNotes ? `📝 <b>Izoh / Rang:</b> <i>"${custNotes}"</i>\n` : ''}
⚡ <i>Holat: 🟡 Yangi model buyurtmasi — dastgohni tayyorlang!</i>
            `.trim();

            const tgUrl = custTg ? `https://t.me/${custTg.replace(/[@\s]/g, '')}` : (cleanPhone ? `https://t.me/+${cleanPhone.replace('+', '')}` : 'https://t.me/Any3dCubic_bot');
            const actionKeyboard = {
              inline_keyboard: [
                [
                  { text: '💬 Mijoz Telegrami', url: tgUrl }
                ]
              ]
            };

            await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                chat_id: adminId,
                text: tgMsg,
                parse_mode: 'HTML',
                reply_markup: actionKeyboard
              })
            }).catch(() => {});
          }
        }

        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 }
        });

        if (orderForm) orderForm.style.display = 'none';
        if (orderSuccess) {
          this.mount.querySelector('#shop-succ-num').textContent = orderCode;
          orderSuccess.style.display = 'block';
        }
      });
    }

    if (btnCloseOrder && orderModal) {
      btnCloseOrder.addEventListener('click', () => {
        orderModal.style.display = 'none';
      });
    }
    if (btnCancelOrder && orderModal) {
      btnCancelOrder.addEventListener('click', () => {
        orderModal.style.display = 'none';
      });
    }
    if (btnSuccClose && orderModal) {
      btnSuccClose.addEventListener('click', () => {
        orderModal.style.display = 'none';
      });
    }

    // 6. Yangi model qo'shish
    const btnAddProd = this.mount.querySelector('#btn-add-product');
    if (btnAddProd && editModal) {
      btnAddProd.addEventListener('click', () => {
        const newId = 'custom-model-' + Date.now();
        this.mount.querySelector('#edit-prod-id').value = newId;
        this.mount.querySelector('#edit-prod-title').textContent = 'Yangi 3D Model Qo‘shish';
        this.mount.querySelector('#edit-input-name').value = '';
        this.mount.querySelector('#edit-input-uzs').value = '50000';
        this.mount.querySelector('#edit-input-usd').value = '4';
        this.mount.querySelector('#edit-input-badge').value = 'Yangi Model';
        this.mount.querySelector('#edit-select-stock').value = 'true';
        this.mount.querySelector('#edit-input-stock-status').value = 'Ustaxonada tayyor';
        editModal.style.display = 'flex';
      });
    }
  }
}
