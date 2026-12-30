import { AdminConfig, GameMeta, LevelInfo, QrItem, ZoneMeta } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_market_aisle_1797680817323.jpg';
export const ZONE_QR_IMG = '/src/assets/images/branch_checkout_aisle_1797681606091.jpg';
export const ZONE_SMART_IMG = '/src/assets/images/branch_price_tags_1797681606171.jpg';
export const ZONE_HOME_IMG = '/src/assets/images/home_coffee_table_1797681607376.jpg';

export const BRANCH_AISLE_IMG = '/src/assets/images/branch_checkout_aisle_1797681606091.jpg';
export const BRANCH_PRICE_IMG = '/src/assets/images/branch_price_tags_1797681606171.jpg';
export const BRANCH_PRODUCE_IMG = '/src/assets/images/branch_produce_section_1797681607120.jpg';
export const HOME_LIVING_IMG = '/src/assets/images/home_coffee_table_1797681607376.jpg';
export const HOME_KITCHEN_IMG = '/src/assets/images/home_kitchen_counter_1797681608014.jpg';
export const HOME_DINING_IMG = '/src/assets/images/home_dining_play_1797681607493.jpg';

export const GAME_DAIRY_IMG = '/src/assets/images/game_dairy_shelf_1797681291337.jpg';
export const GAME_PRICE_IMG = '/src/assets/images/game_price_scale_1797681292257.jpg';
export const GAME_SHELF_IMG = '/src/assets/images/game_shelf_sort_1797681292606.jpg';
export const GAME_FRESH_IMG = '/src/assets/images/game_fresh_check_1797681292639.jpg';
export const GAME_MEMORY_IMG = '/src/assets/images/game_memory_cards_1797681292011.jpg';
export const GAME_BASKET_IMG = '/src/assets/images/game_meal_basket_1797681293805.jpg';
export const GAME_HOME_GRID_IMG = '/src/assets/images/zone_home_games_1797680818434.jpg';

// Exact Department Photos
export const DEPT_PAPER_IMG = '/src/assets/images/dept_paper_goods_1797683828303.jpg';
export const DEPT_DETERGENTS_IMG = '/src/assets/images/dept_detergents_1797683828849.jpg';
export const DEPT_CANNED_IMG = '/src/assets/images/dept_canned_goods_1797683829325.jpg';
export const DEPT_BULK_IMG = '/src/assets/images/dept_bulk_grocery_1797683829567.jpg';
export const DEPT_PACKAGED_IMG = '/src/assets/images/dept_packaged_grocery_1797683830101.jpg';
export const DEPT_SPICES_IMG = '/src/assets/images/dept_spices_herbs_1797683830481.jpg';
export const DEPT_FRESH_MEAT_IMG = '/src/assets/images/dept_fresh_butchery_1797684008169.jpg';
export const DEPT_FROZEN_MEAT_IMG = '/src/assets/images/dept_frozen_meat_1797684008159.jpg';
export const DEPT_APPAREL_IMG = '/src/assets/images/dept_apparel_1797684011685.jpg';
export const DEPT_FROZEN_FOODS_IMG = '/src/assets/images/dept_frozen_foods_1797684009343.jpg';
export const DEPT_BEAUTY_IMG = '/src/assets/images/dept_beauty_care_1797684010160.jpg';
export const DEPT_BAKERY_IMG = '/src/assets/images/dept_bakery_1797684009953.jpg';

export const LEVELS: LevelInfo[] = [
  {
    id: 'beginner',
    minPoints: 0,
    nextPoints: 40,
    enLabel: 'Beginner',
    title: { ar: 'مبتدئ', en: 'Beginner' },
  },
  {
    id: 'explorer',
    minPoints: 40,
    nextPoints: 80,
    enLabel: 'Explorer',
    title: { ar: 'مستكشف', en: 'Explorer' },
  },
  {
    id: 'smart-shopper',
    minPoints: 80,
    nextPoints: 130,
    enLabel: 'Smart Shopper',
    title: { ar: 'متسوق ذكي', en: 'Smart Shopper' },
  },
  {
    id: 'super-shopper',
    minPoints: 130,
    nextPoints: 200,
    enLabel: 'Super Shopper',
    title: { ar: 'متسوق خارق', en: 'Super Shopper' },
  },
  {
    id: 'champion',
    minPoints: 200,
    nextPoints: null,
    enLabel: 'PLAY STORE Champion',
    title: { ar: 'بطل PLAY STORE', en: 'PLAY STORE Champion' },
  },
];

export function getLevelInfo(points: number): LevelInfo {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (points >= LEVELS[i].minPoints) {
      return LEVELS[i];
    }
  }
  return LEVELS[0];
}

export function getLevelProgressPct(points: number): number {
  const lvl = getLevelInfo(points);
  if (lvl.nextPoints === null) return 100;
  const span = lvl.nextPoints - lvl.minPoints;
  return Math.min(100, Math.max(0, Math.round(((points - lvl.minPoints) / span) * 100)));
}

export const QR_ITEMS: QrItem[] = [
  {
    code: 'QR-G01-01',
    aisle: '01',
    title: { ar: 'الورقيات', en: 'Paper Goods' },
    department: { ar: 'الورقيات', en: 'Paper Goods' },
    points: 15,
    clue: { ar: 'قسم المناديل الورقية ورولات المطبخ والحمام', en: 'Tissues, kitchen rolls, and paper supplies' },
    imagePath: DEPT_PAPER_IMG,
    active: true,
  },
  {
    code: 'QR-G02-01',
    aisle: '02',
    title: { ar: 'المنظفات', en: 'Detergents' },
    department: { ar: 'المنظفات', en: 'Detergents' },
    points: 15,
    clue: { ar: 'قسم مساحيق الغسيل ومطهرات الأرضيات والصحون', en: 'Laundry detergents, surface cleaners, and dish soap' },
    imagePath: DEPT_DETERGENTS_IMG,
    active: true,
  },
  {
    code: 'QR-G03-01',
    aisle: '03',
    title: { ar: 'المعلبات', en: 'Canned Goods' },
    department: { ar: 'المعلبات', en: 'Canned Goods' },
    points: 15,
    clue: { ar: 'قسم الفول والتونة والصلصة والخضروات المعلبة', en: 'Canned beans, tuna, sauces, and pantry jars' },
    imagePath: DEPT_CANNED_IMG,
    active: true,
  },
  {
    code: 'QR-G04-01',
    aisle: '04',
    title: { ar: 'البقالة بالوزن', en: 'Bulk Grocery' },
    department: { ar: 'البقالة بالوزن', en: 'Bulk Grocery' },
    points: 20,
    clue: { ar: 'ركن الحبوب والبقوليات والأجبان والزيتون بالوزن', en: 'Loose grains, legumes, cheese, and deli items by weight' },
    imagePath: DEPT_BULK_IMG,
    active: true,
  },
  {
    code: 'QR-G05-01',
    aisle: '05',
    title: { ar: 'البقالة المعبأة', en: 'Packaged Grocery' },
    department: { ar: 'البقالة المعبأة', en: 'Packaged Grocery' },
    points: 15,
    clue: { ar: 'قسم الأرز والمكرونة والزيت والسكر المعبأ', en: 'Packaged rice, pasta, cooking oils, and sugar' },
    imagePath: DEPT_PACKAGED_IMG,
    active: true,
  },
  {
    code: 'QR-G06-01',
    aisle: '06',
    title: { ar: 'الجزارة البلدي', en: 'Fresh Butchery' },
    department: { ar: 'الجزارة البلدي', en: 'Fresh Butchery' },
    points: 20,
    clue: { ar: 'ثلاجة اللحوم الطازجة البلدية المبردة', en: 'Fresh local meat counter and chilled cuts' },
    imagePath: DEPT_FRESH_MEAT_IMG,
    active: true,
  },
  {
    code: 'QR-G07-01',
    aisle: '07',
    title: { ar: 'الجزارة المجمدة', en: 'Frozen Meat' },
    department: { ar: 'الجزارة المجمدة', en: 'Frozen Meat' },
    points: 20,
    clue: { ar: 'قسم اللحوم والدواجن المجمدة والمحفوظة', en: 'Frozen meat and poultry freezers' },
    imagePath: DEPT_FROZEN_MEAT_IMG,
    active: true,
  },
  {
    code: 'QR-G08-01',
    aisle: '08',
    title: { ar: 'العطارة', en: 'Spices & Herbs' },
    department: { ar: 'العطارة', en: 'Spices & Herbs' },
    points: 15,
    clue: { ar: 'ركن البهارات والتوابل والأعشاب الطبيعية', en: 'Spices, seasonings, and natural dried herbs' },
    imagePath: DEPT_SPICES_IMG,
    active: true,
  },
  {
    code: 'QR-G09-01',
    aisle: '09',
    title: { ar: 'الملابس', en: 'Apparel' },
    department: { ar: 'الملابس', en: 'Apparel' },
    points: 15,
    clue: { ar: 'قسم الملابس القطنية والكاجوال للأسرة', en: 'Casual clothing and essentials for the family' },
    imagePath: DEPT_APPAREL_IMG,
    active: true,
  },
  {
    code: 'QR-G10-01',
    aisle: '10',
    title: { ar: 'المجمدات', en: 'Frozen Foods' },
    department: { ar: 'المجمدات', en: 'Frozen Foods' },
    points: 15,
    clue: { ar: 'ثلاجات الخضروات المجمدة والبطاطس والمعجنات', en: 'Frozen vegetables, fries, and ready-to-bake items' },
    imagePath: DEPT_FROZEN_FOODS_IMG,
    active: true,
  },
  {
    code: 'QR-G11-01',
    aisle: '11',
    title: { ar: 'التجميل', en: 'Beauty & Care' },
    department: { ar: 'التجميل', en: 'Beauty & Care' },
    points: 15,
    clue: { ar: 'قسم العناية بالبشرة والشعر ومستحضرات التجميل', en: 'Skincare, haircare, and personal beauty products' },
    imagePath: DEPT_BEAUTY_IMG,
    active: true,
  },
  {
    code: 'QR-G12-01',
    aisle: '12',
    title: { ar: 'المخبوزات', en: 'Bakery' },
    department: { ar: 'المخبوزات', en: 'Bakery' },
    points: 15,
    clue: { ar: 'ركن الخبز الطازج والمعجنات والحلويات اليومية', en: 'Fresh daily bread, pastries, and baked goods' },
    imagePath: DEPT_BAKERY_IMG,
    active: true,
  },
  {
    code: 'QR-G13-01',
    aisle: '13',
    title: { ar: 'الخضروات والفاكهة', en: 'Fruits & Vegetables' },
    department: { ar: 'الخضروات والفاكهة', en: 'Fruits & Vegetables' },
    points: 20,
    clue: { ar: 'صناديق الخضروات والفاكهة الطازجة اليومية', en: 'Fresh daily crates of fruits and vegetables' },
    imagePath: BRANCH_PRODUCE_IMG,
    active: true,
  },
  {
    code: 'QR-G14-01',
    aisle: '14',
    title: { ar: 'الأسماك', en: 'Seafood' },
    department: { ar: 'الأسماك', en: 'Seafood' },
    points: 20,
    clue: { ar: 'ركن الأسماك الطازجة والمأكولات البحرية', en: 'Fresh fish and seafood counter' },
    active: true,
  },
  {
    code: 'QR-G15-01',
    aisle: '15',
    title: { ar: 'الوجبات الجاهزة', en: 'Ready Meals' },
    department: { ar: 'الوجبات الجاهزة', en: 'Ready Meals' },
    points: 15,
    clue: { ar: 'ركن الوجبات الساخنة والسلطات الجاهزة للأكل', en: 'Hot ready-to-eat meals and fresh prepared salads' },
    active: true,
  },
  {
    code: 'QR-G16-01',
    aisle: '16',
    title: { ar: 'الكمبيوتر', en: 'Computers & Tech' },
    department: { ar: 'الكمبيوتر', en: 'Computers & Tech' },
    points: 20,
    clue: { ar: 'قسم مستلزمات الكمبيوتر والشاشات والإكسسوارات', en: 'Computers, peripherals, and tech accessories' },
    active: true,
  },
  {
    code: 'QR-G17-01',
    aisle: '17',
    title: { ar: 'المنزلية', en: 'Household' },
    department: { ar: 'المنزلية', en: 'Household' },
    points: 15,
    clue: { ar: 'قسم الأدوات المنزلية وأواني المطبخ والتخزين', en: 'Kitchenware, cookware, and home storage tools' },
    active: true,
  },
  {
    code: 'QR-G18-01',
    aisle: '18',
    title: { ar: 'المفروشات', en: 'Home Textiles' },
    department: { ar: 'المفروشات', en: 'Home Textiles' },
    points: 15,
    clue: { ar: 'قسم الملايات والفوط والمفروشات المنزلية', en: 'Bed linens, towels, and home fabrics' },
    active: true,
  },
];

export const ZONES: ZoneMeta[] = [
  {
    id: 'qr',
    title: { ar: 'مربعات الفرع — QR', en: 'In-Store — QR' },
    subtitle: {
      ar: 'استكشف ممرات المتجر، امسح الباركود، وانتقل للقسم التالي.',
      en: 'Explore store aisles, scan barcodes, and advance to the next section.',
    },
    bgHex: '#E0F5F1',
    imagePath: ZONE_QR_IMG,
    imageAlt: { ar: 'سلة تسوق مع تفاح أخضر وزجاجة حليب وبطاقة رف', en: 'Market basket with green apples, milk bottle, and ceramic shelf tag' },
    accentColor: '#0A8378',
  },
  {
    id: 'smart',
    title: { ar: 'مربعات الفرع — ذكاء التسوق', en: 'In-Store — Smart Shopping' },
    subtitle: {
      ar: 'درّب مهارات المقارنة السعرية، التنظيم، وفحص الصلاحية.',
      en: 'Sharpen unit-pricing, shelf sorting, freshness checks, and budgeting.',
    },
    bgHex: '#FEF4DA',
    imagePath: ZONE_SMART_IMG,
    imageAlt: { ar: 'خبز طازج وبرتقال وزيت زيتون وعسل وحقيبة ورقية', en: 'Fresh bread, oranges, olive oil, honey jar, and kraft shopping bag' },
    accentColor: '#9A6324',
  },
  {
    id: 'home',
    title: { ar: 'مربعات المنزل', en: 'Home Zone' },
    subtitle: {
      ar: 'ألعاب ذاكرة، ألغاز كلمات، واختبارات سريعة من بيتك.',
      en: 'Memory cards, word scrambles, quick quizzes, and meal-list puzzles.',
    },
    bgHex: '#E6F2FE',
    imagePath: ZONE_HOME_IMG,
    imageAlt: { ar: 'خضروات ملونة ومكرونة وبيض ومفكرة قائمة تسوق', en: 'Fresh vegetables, pasta jar, eggs carton, and grid checklist cards' },
    accentColor: '#3B5978',
  },
];

export const GAMES: GameMeta[] = [
  // Zone 1: Branch QR — Exact Matching Department Photos
  {
    id: 'find-the-product',
    zoneId: 'qr',
    titleEn: 'Find the Product',
    titleAr: 'ابحث عن المنتج',
    shortDesc: { ar: 'طابق الوصف مع المنتج والرف الصحيح داخل الفرع', en: 'Match clues to the right aisle product' },
    maxPoints: 30,
    durationMin: 2,
    iconKey: 'search',
    imagePath: DEPT_PAPER_IMG,
    linkedQrCode: 'QR-G01-01',
  },
  {
    id: 'department-explorer',
    zoneId: 'qr',
    titleEn: 'Department Explorer',
    titleAr: 'مستكشف الأقسام',
    shortDesc: { ar: 'حدّد القسم الصحيح لكل منتج وانتقل عبر الممرات', en: 'Navigate store departments and sections' },
    maxPoints: 30,
    durationMin: 2,
    iconKey: 'compass',
    imagePath: DEPT_DETERGENTS_IMG,
    linkedQrCode: 'QR-G02-01',
  },
  // Zone 2: Smart Shopping (In-Store) — Exact Matching Department Photos
  {
    id: 'match-the-category',
    zoneId: 'smart',
    titleEn: 'Match the Category',
    titleAr: 'طابق القسم',
    shortDesc: { ar: 'اختبار سرعة لربط المنتجات اليومية بأقسامها', en: 'Connect groceries to their categories fast' },
    maxPoints: 25,
    durationMin: 2,
    iconKey: 'layers',
    imagePath: DEPT_CANNED_IMG,
    linkedQrCode: 'QR-G03-01',
  },
  {
    id: 'smart-shopper',
    zoneId: 'smart',
    titleEn: 'Smart Shopper',
    titleAr: 'المتسوق الذكي',
    shortDesc: { ar: 'املأ سلتك بأفضل قيمة صحية ضمن الميزانية', en: 'Fill a balanced basket under your budget' },
    maxPoints: 35,
    durationMin: 3,
    iconKey: 'shopping-cart',
    imagePath: DEPT_BULK_IMG,
    linkedQrCode: 'QR-G04-01',
  },
  {
    id: 'price-detective',
    zoneId: 'smart',
    titleEn: 'Price Detective',
    titleAr: 'محقق الأسعار',
    shortDesc: { ar: 'اكتشف العرض الأوفر حسب سعر الكيلو أو اللتر', en: 'Spot the best unit-price offer every round' },
    maxPoints: 30,
    durationMin: 2,
    iconKey: 'tag',
    imagePath: DEPT_PACKAGED_IMG,
    linkedQrCode: 'QR-G05-01',
  },
  {
    id: 'shelf-organizer',
    zoneId: 'smart',
    titleEn: 'Shelf Organizer',
    titleAr: 'منظم الأرفف',
    shortDesc: { ar: 'وزّع المنتجات على مناطق التخزين المناسبة', en: 'Sort groceries into the right shelf zones' },
    maxPoints: 30,
    durationMin: 3,
    iconKey: 'grid',
    imagePath: DEPT_SPICES_IMG,
    linkedQrCode: 'QR-G08-01',
  },
  {
    id: 'expiry-date-challenge',
    zoneId: 'smart',
    titleEn: 'Expiry Date Challenge',
    titleAr: 'تحدي تاريخ الصلاحية',
    shortDesc: { ar: 'اختر العبوة الأحدث والأكثر أماناً للاستهلاك', en: 'Pick the freshest valid expiry date tag' },
    maxPoints: 25,
    durationMin: 2,
    iconKey: 'calendar',
    imagePath: BRANCH_PRODUCE_IMG,
    linkedQrCode: 'QR-G13-01',
  },
  // Zone 3: Home Zone — 100% Cozy Home Interior & Kitchen Photos
  {
    id: 'grocery-memory',
    zoneId: 'home',
    titleEn: 'Grocery Memory',
    titleAr: 'ذاكرة البقالة',
    shortDesc: { ar: 'طابق أزواج البطاقات المتشابهة بأقل عدد محاولات', en: 'Flip and match all 6 grocery card pairs' },
    maxPoints: 35,
    durationMin: 3,
    iconKey: 'sparkles',
    imagePath: HOME_LIVING_IMG,
  },
  {
    id: 'quick-quiz',
    zoneId: 'home',
    titleEn: 'Quick Quiz',
    titleAr: 'اختبار سريع',
    shortDesc: { ar: 'خمس أسئلة متنوعة في التغذية والتسوق اليومي', en: 'Five crisp rounds of shopping trivia' },
    maxPoints: 25,
    durationMin: 2,
    iconKey: 'help',
    imagePath: HOME_DINING_IMG,
  },
  {
    id: 'word-scramble',
    zoneId: 'home',
    titleEn: 'Word Scramble',
    titleAr: 'ترتيب الحروف',
    shortDesc: { ar: 'رتّب الحروف لاكتشاف اسم المنتج المخفي', en: 'Unscramble letters to reveal grocery words' },
    maxPoints: 30,
    durationMin: 3,
    iconKey: 'type',
    imagePath: GAME_MEMORY_IMG,
  },
  {
    id: 'true-or-false',
    zoneId: 'home',
    titleEn: 'True or False',
    titleAr: 'صح أم خطأ',
    shortDesc: { ar: 'تحقق من حقائق حفظ الطعام والتسوق الذكي', en: 'Test food storage myths and facts' },
    maxPoints: 25,
    durationMin: 2,
    iconKey: 'check-circle',
    imagePath: GAME_HOME_GRID_IMG,
  },
  {
    id: 'shopping-puzzle',
    zoneId: 'home',
    titleEn: 'Shopping Puzzle',
    titleAr: 'لغز التسوق',
    shortDesc: { ar: 'اقرأ الأدلة واستنتج الحل الصحيح لكل موقف', en: 'Solve deduction clues across the aisles' },
    maxPoints: 35,
    durationMin: 3,
    iconKey: 'puzzle',
    imagePath: GAME_BASKET_IMG,
  },
  {
    id: 'build-your-shopping-list',
    zoneId: 'home',
    titleEn: 'Build Your Shopping List',
    titleAr: 'كوّن قائمة التسوق',
    shortDesc: { ar: 'اجمع مكونات الوصفة المطلوبة بدقة ودون هدر', en: 'Pick exact recipe items within budget' },
    maxPoints: 35,
    durationMin: 3,
    iconKey: 'list-checks',
    imagePath: HOME_KITCHEN_IMG,
  },
];

export const GAME_MUSIC_URL = './assets/aistudio/Powerful-Trap-_chosic.com__fdd1bc10.mp3';

export const DEFAULT_ADMIN_CONFIG: AdminConfig = {
  appName: 'PLAY STORE',
  logoDataUrl: null,
  welcomeMessage: {
    ar: 'حوّل تسوقك اليومي إلى تجربة لعب وتعلم ومكافآت',
    en: 'Turn everyday grocery shopping into play, learning, and rewards',
  },
  requireBarcodeInBranch: true,
  autoPlayMusic: true,
  tracks: [
    {
      id: 'default-powerful-trap',
      title: 'Powerful Trap (موسيقى الألعاب)',
      sourceType: 'url',
      src: GAME_MUSIC_URL,
      gameId: 'all',
      volume: 0.45,
      loop: true,
      enabled: true,
    },
    {
      id: 'default-market-breeze',
      title: 'نغمة التسوق الهادئة (مدمجة)',
      sourceType: 'synth',
      src: 'market-breeze',
      gameId: 'all',
      volume: 0.45,
      loop: true,
      enabled: false,
    },
  ],
  gameOverrides: {},
  qrItems: QR_ITEMS,
};

export function resolveGameMeta(game: GameMeta, config: AdminConfig): GameMeta & { enabled: boolean } {
  const ov = config.gameOverrides[game.id];
  if (!ov) return { ...game, enabled: true };
  return {
    ...game,
    titleAr: ov.titleAr || game.titleAr,
    titleEn: ov.titleEn || game.titleEn,
    maxPoints: ov.maxPoints > 0 ? ov.maxPoints : game.maxPoints,
    enabled: ov.enabled,
  };
}

export const UI_COPY = {
  brand: 'PLAY STORE',
  tagline: 'SHOP • PLAY • LEARN • EARN',
  reviewNotice: {
    ar: 'تم مراجعة التطبيق من قبل مختصين في مجال البرمجة',
    en: 'Reviewed by software specialists',
  },
  footerCopyright: {
    ar: '© شركة Smartek / Mahmoud 2027 — بالتعاون مع شركة البنك الأهلي — جميع الحقوق محفوظة',
    en: '© Smartek / Mahmoud 2027 — In collaboration with National Bank — All rights reserved',
  },
  nav: {
    homeEntry: { ar: 'البداية', en: 'Start' },
    games: { ar: 'الألعاب', en: 'Games' },
    points: { ar: 'النقاط', en: 'Points' },
    admin: { ar: 'إدارة التطبيق', en: 'App Admin' },
  },
  auth: {
    heading: { ar: 'أدخل اسمك واختر طريقة اللعب', en: 'Enter your name and choose how to play' },
    sub: {
      ar: 'اختر ألعاب الفرع (مع باركود كل قسم) أو ألعاب المنزل المباشرة.',
      en: 'Choose In-Store (with aisle barcode steps) or direct Home games.',
    },
    namePlaceholder: { ar: 'اكتب اسمك هنا (مثال: أحمد)', en: 'Enter your name (e.g. Alex)' },
    nameLabel: { ar: 'اسم العميل', en: 'Customer name' },
    modeLabel: { ar: 'اختر مكان اللعب', en: 'Choose play mode' },
    branchOption: { ar: 'ألعاب من الفرع (QR / باركود)', en: 'In-Store Games (Barcode / QR)' },
    branchShortDesc: {
      ar: 'يظهر لك باركود القسم أولاً، وبعد المسح تفتح اللعبة ثم ينقلك للقسم التالي.',
      en: 'Each section starts with its barcode scan, unlocks the game, then guides you to the next aisle.',
    },
    homeOption: { ar: 'ألعاب من المنزل', en: 'Home Games' },
    homeShortDesc: {
      ar: 'العب مباشرة من البيت بدون باركود: ذاكرة، ألغاز، كلمات، وقائمة التسوق.',
      en: 'Play directly from home without barcodes: memory, puzzles, word scramble, and meal lists.',
    },
    notifLabel: { ar: 'إشعار ترحيب عند الدخول', en: 'Welcome notification on entry' },
    enterBtn: { ar: 'ابدأ اللعب الآن', en: 'Start Playing' },
    guestDefault: { ar: 'ضيف', en: 'Guest' },
  },
  hud: {
    player: { ar: 'اللاعب', en: 'Player' },
    mode: { ar: 'الوضع', en: 'Mode' },
    branchShort: { ar: 'من الفرع', en: 'In-Store' },
    homeShort: { ar: 'من المنزل', en: 'Home' },
    points: { ar: 'النقاط', en: 'Points' },
    level: { ar: 'المستوى', en: 'Level' },
    nextLevel: { ar: 'المستوى التالي', en: 'Next tier' },
    maxLevel: { ar: 'أعلى مستوى', en: 'Top tier' },
    gamesDone: { ar: 'مكتمل', en: 'Completed' },
    qrDone: { ar: 'باركود QR', en: 'Barcodes' },
    changeMode: { ar: 'تغيير الاسم / الوضع', en: 'Switch Name / Mode' },
    reset: { ar: 'تصفير', en: 'Reset' },
    confirmReset: { ar: 'تأكيد؟', en: 'Confirm?' },
    cancel: { ar: 'إلغاء', en: 'Cancel' },
    soundOn: { ar: 'الصوت مفعّل', en: 'Sound on' },
    soundOff: { ar: 'الصوت مكتوم', en: 'Muted' },
  },
  qr: {
    heading: { ar: 'أقسام الفرع وباركود QR (18 قسماً)', en: 'Store Departments & QR Barcodes (18)' },
    desc: {
      ar: 'أدخل أو امسح باركود أي قسم من الأقسام الـ 18 لتحصل على +15 أو +20 نقطة.',
      en: 'Enter or scan any of the 18 department barcodes to earn +15 or +20 points.',
    },
    placeholder: 'QR-G01-01',
    verifyBtn: { ar: 'تحقق من الباركود', en: 'Verify Code' },
    invalid: { ar: 'رمز غير صالح أو غير مفعّل', en: 'Invalid or inactive barcode' },
    duplicate: { ar: 'تم مسح هذا الباركود مسبقاً', en: 'This barcode was already scanned' },
    claimed: { ar: 'تم المسح', en: 'Scanned' },
    available: { ar: 'متاح', en: 'Available' },
    showDirectory: { ar: 'عرض الأقسام الـ 18 والباركودات', en: 'Show all 18 departments & barcodes' },
    hideDirectory: { ar: 'إخفاء الأقسام', en: 'Hide departments' },
  },
  game: {
    play: { ar: 'العب', en: 'Play' },
    scanAndPlay: { ar: 'امسح الباركود والعب', en: 'Scan Barcode & Play' },
    playAgain: { ar: 'إعادة اللعب', en: 'Play again' },
    nextSection: { ar: 'الانتقال للقسم التالي', en: 'Next Section' },
    backToHub: { ar: 'العودة لقائمة الألعاب', en: 'Back to Games' },
    completed: { ar: 'مكتمل', en: 'Completed' },
    ptsLabel: { ar: 'نقطة', en: 'pts' },
    minLabel: { ar: 'دقائق', en: 'min' },
    next: { ar: 'التالي', en: 'Next' },
    finish: { ar: 'إنهاء الجولة', en: 'Finish round' },
    round: { ar: 'السؤال', en: 'Round' },
    scoreEarned: { ar: 'النقاط المكتسبة', en: 'Points earned' },
    correct: { ar: 'إجابة صحيحة', en: 'Correct' },
    wrong: { ar: 'حاول في السؤال القادم', en: 'Not quite — good try' },
    hint: { ar: 'تلميح', en: 'Hint' },
  },
  bot: {
    label: 'PLAY Bot',
    title: { ar: 'مساعد PLAY Bot', en: 'PLAY Bot Assistant' },
    subtitle: { ar: 'توجيهات سريعة لجمع النقاط واستكشاف الأقسام', en: 'Quick guidance for points, barcodes, and games' },
    close: { ar: 'إغلاق', en: 'Close' },
  },
};
