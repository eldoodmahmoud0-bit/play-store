import { LocalizedText } from '../types';

export interface MultiChoiceQuestion {
  id: string;
  tag?: LocalizedText;
  aisleCode?: string;
  prompt: LocalizedText;
  options: { id: string; label: LocalizedText }[];
  correctId: string;
  explanation: LocalizedText;
}

export const FIND_PRODUCT_QUESTIONS: MultiChoiceQuestion[] = [
  {
    id: 'fp1',
    tag: { ar: 'القسم 01 · الورقيات', en: 'Dept 01 · Paper Goods' },
    aisleCode: 'QR-G01-01',
    prompt: {
      ar: 'أين تجد المناديل الورقية ورولات المطبخ والحمام؟',
      en: 'Where do you find tissues, kitchen rolls, and paper supplies?',
    },
    options: [
      { id: 'paper', label: { ar: 'الورقيات', en: 'Paper Goods' } },
      { id: 'seafood', label: { ar: 'الأسماك', en: 'Seafood' } },
      { id: 'tech', label: { ar: 'الكمبيوتر', en: 'Computers & Tech' } },
      { id: 'apparel', label: { ar: 'الملابس', en: 'Apparel' } },
    ],
    correctId: 'paper',
    explanation: {
      ar: 'جميع منتجات المناديل والورقيات المنزلية تقع في قسم الورقيات (QR-G01-01).',
      en: 'Tissues and paper rolls are located in Paper Goods (QR-G01-01).',
    },
  },
  {
    id: 'fp2',
    tag: { ar: 'القسم 12 · المخبوزات', en: 'Dept 12 · Bakery' },
    aisleCode: 'QR-G12-01',
    prompt: {
      ar: 'تبحث عن خبز طازج ودافئ ومعجنات يومية. أي قسم تقصد؟',
      en: 'You are looking for fresh warm bread and daily pastries. Which department?',
    },
    options: [
      { id: 'produce', label: { ar: 'الخضروات والفاكهة', en: 'Fruits & Vegetables' } },
      { id: 'bakery', label: { ar: 'المخبوزات', en: 'Bakery' } },
      { id: 'frozen', label: { ar: 'المجمدات', en: 'Frozen Foods' } },
      { id: 'detergents', label: { ar: 'المنظفات', en: 'Detergents' } },
    ],
    correctId: 'bakery',
    explanation: {
      ar: 'المخبوزات اليومية تُعرض في قسم المخبوزات (QR-G12-01).',
      en: 'Fresh loaves and pastries are stocked in Bakery (QR-G12-01).',
    },
  },
  {
    id: 'fp3',
    tag: { ar: 'القسم 08 · العطارة', en: 'Dept 08 · Spices & Herbs' },
    aisleCode: 'QR-G08-01',
    prompt: {
      ar: 'أين يُعرض الكمون والفلفل الأسود والأعشاب المجففة؟',
      en: 'Where are cumin, black pepper, and dried herbs stocked?',
    },
    options: [
      { id: 'spices', label: { ar: 'العطارة', en: 'Spices & Herbs' } },
      { id: 'beauty', label: { ar: 'التجميل', en: 'Beauty & Care' } },
      { id: 'textiles', label: { ar: 'المفروشات', en: 'Home Textiles' } },
      { id: 'seafood', label: { ar: 'الأسماك', en: 'Seafood' } },
    ],
    correctId: 'spices',
    explanation: {
      ar: 'التوابل والأعشاب الطبيعية مرتبة داخل قسم العطارة (QR-G08-01).',
      en: 'Seasonings and natural herbs are located in Spices & Herbs (QR-G08-01).',
    },
  },
  {
    id: 'fp4',
    tag: { ar: 'القسم 13 · الخضروات والفاكهة', en: 'Dept 13 · Fruits & Vegetables' },
    aisleCode: 'QR-G13-01',
    prompt: {
      ar: 'منتج أخضر غني بالدهون الصحية ويُباع بجانب الليمون والطماطم:',
      en: 'A green fruit rich in healthy fats placed beside lemons and tomatoes:',
    },
    options: [
      { id: 'avocado', label: { ar: 'الأفوكادو (الخضروات والفاكهة)', en: 'Avocado (Fruits & Vegetables)' } },
      { id: 'canned', label: { ar: 'المعلبات', en: 'Canned Goods' } },
      { id: 'meat', label: { ar: 'الجزارة البلدي', en: 'Fresh Butchery' } },
      { id: 'household', label: { ar: 'المنزلية', en: 'Household' } },
    ],
    correctId: 'avocado',
    explanation: {
      ar: 'الأفوكادو يُعرض في قسم الخضروات والفاكهة (QR-G13-01).',
      en: 'Avocados are displayed in Fruits & Vegetables (QR-G13-01).',
    },
  },
];

export const DEPARTMENT_EXPLORER_QUESTIONS: MultiChoiceQuestion[] = [
  {
    id: 'de1',
    tag: { ar: 'خريطة الفرع · 01', en: 'Store Map · 01' },
    prompt: {
      ar: 'لماذا يُوضع قسم الخضروات والفاكهة (QR-G13-01) غالباً في واجهة المتجر؟',
      en: 'Why is Fruits & Vegetables (QR-G13-01) usually near the entrance?',
    },
    options: [
      { id: 'fresh', label: { ar: 'لإبراز النضارة وسهولة الانتقاء', en: 'To highlight freshness and easy picking' } },
      { id: 'heavy', label: { ar: 'لأنها الأثقل وزناً على الإطلاق', en: 'Because it is always the heaviest aisle' } },
      { id: 'hidden', label: { ar: 'لإخفائها عن المتسوقين', en: 'To keep it tucked away' } },
    ],
    correctId: 'fresh',
    explanation: {
      ar: 'رؤية المنتجات الطازجة أولاً تمنح انطباعاً مريحاً وتساعد في تخطيط الوجبات.',
      en: 'Seeing vibrant produce first inspires fresh meal planning right away.',
    },
  },
  {
    id: 'de2',
    tag: { ar: 'خريطة الفرع · 02', en: 'Store Map · 02' },
    prompt: {
      ar: 'ما القسم الأنسب لشراء مسحوق الغسيل وسوائل التنظيف؟',
      en: 'Which department holds laundry detergent and surface cleaners?',
    },
    options: [
      { id: 'care', label: { ar: 'المنظفات (QR-G02-01)', en: 'Detergents (QR-G02-01)' } },
      { id: 'ready', label: { ar: 'الوجبات الجاهزة (QR-G15-01)', en: 'Ready Meals (QR-G15-01)' } },
      { id: 'bakery', label: { ar: 'المخبوزات (QR-G12-01)', en: 'Bakery (QR-G12-01)' } },
    ],
    correctId: 'care',
    explanation: {
      ar: 'تُفصل المنظفات بعيداً عن المواد الغذائية التزاماً بمعايير السلامة.',
      en: 'Detergents are kept separate from food departments for safety.',
    },
  },
  {
    id: 'de3',
    tag: { ar: 'خريطة الفرع · 03', en: 'Store Map · 03' },
    prompt: {
      ar: 'في نهاية رحلة التسوق، أي قسم يُنصح بالمرور عليه أخيراً؟',
      en: 'At the end of your shopping trip, which departments should you visit last?',
    },
    options: [
      { id: 'frozen', label: { ar: 'المجمدات والجزارة المجمدة (G07 / G10)', en: 'Frozen Foods & Frozen Meat (G07 / G10)' } },
      { id: 'canned', label: { ar: 'المعلبات والبقالة المعبأة (G03 / G05)', en: 'Canned & Packaged Grocery (G03 / G05)' } },
      { id: 'paper', label: { ar: 'الورقيات والمفروشات (G01 / G18)', en: 'Paper Goods & Textiles (G01 / G18)' } },
    ],
    correctId: 'frozen',
    explanation: {
      ar: 'أخذ المجمدات واللحوم أخيراً يحافظ على برودتها حتى وصولك للمنزل.',
      en: 'Picking frozen items last keeps them safely chilled until you reach home.',
    },
  },
  {
    id: 'de4',
    tag: { ar: 'خريطة الفرع · 04', en: 'Store Map · 04' },
    prompt: {
      ar: 'تحتاج فوط وملايات قطنية جديدة لمنزلك. أي قسم ستختار؟',
      en: 'You need new cotton towels and bed linens for your home. Which department?',
    },
    options: [
      { id: 'textiles', label: { ar: 'المفروشات (QR-G18-01)', en: 'Home Textiles (QR-G18-01)' } },
      { id: 'seafood', label: { ar: 'الأسماك (QR-G14-01)', en: 'Seafood (QR-G14-01)' } },
      { id: 'spices', label: { ar: 'العطارة (QR-G08-01)', en: 'Spices & Herbs (QR-G08-01)' } },
    ],
    correctId: 'textiles',
    explanation: {
      ar: 'الفوط والملايات والمفروشات توجد في قسم المفروشات (QR-G18-01).',
      en: 'Towels and linens are stocked in Home Textiles (QR-G18-01).',
    },
  },
];

export const MATCH_CATEGORY_QUESTIONS: MultiChoiceQuestion[] = [
  {
    id: 'mc1',
    tag: { ar: 'المنتج: شوفان كامل', en: 'Product: Rolled Oats' },
    prompt: { ar: 'إلى أي قسم ينتمي الشوفان الكامل؟', en: 'Which category does Rolled Oats belong to?' },
    options: [
      { id: 'pantry', label: { ar: 'الحبوب والإفطار', en: 'Grains & Breakfast' } },
      { id: 'dairy', label: { ar: 'الألبان', en: 'Dairy' } },
      { id: 'cleaning', label: { ar: 'المنظفات', en: 'Cleaning' } },
    ],
    correctId: 'pantry',
    explanation: { ar: 'الشوفان من الحبوب الكاملة الجافة.', en: 'Oats are a dry whole-grain breakfast staple.' },
  },
  {
    id: 'mc2',
    tag: { ar: 'المنتج: جبن أبيض طازج', en: 'Product: Fresh White Cheese' },
    prompt: { ar: 'إلى أي قسم ينتمي الجبن الأبيض الطازج؟', en: 'Which category does Fresh White Cheese belong to?' },
    options: [
      { id: 'dairy', label: { ar: 'الألبان والمبردات', en: 'Dairy & Chilled' } },
      { id: 'produce', label: { ar: 'الخضار والفاكهة', en: 'Produce' } },
      { id: 'bakery', label: { ar: 'المخبوزات', en: 'Bakery' } },
    ],
    correctId: 'dairy',
    explanation: { ar: 'يُحفظ الجبن الطازج دائماً في ثلاجات الألبان.', en: 'Fresh cheese must stay refrigerated in Dairy.' },
  },
  {
    id: 'mc3',
    tag: { ar: 'المنتج: تفاح أخضر', en: 'Product: Green Apples' },
    prompt: { ar: 'إلى أي قسم ينتمي التفاح الأخضر؟', en: 'Which category does Green Apples belong to?' },
    options: [
      { id: 'produce', label: { ar: 'الخضار والفاكهة', en: 'Fresh Produce' } },
      { id: 'pantry', label: { ar: 'المعلبات', en: 'Canned Goods' } },
      { id: 'cleaning', label: { ar: 'المنظفات', en: 'Household' } },
    ],
    correctId: 'produce',
    explanation: { ar: 'الفواكه الطازجة تُعرض يومياً في قسم الخضار والفاكهة.', en: 'Fresh fruit is stocked daily in Fresh Produce.' },
  },
  {
    id: 'mc4',
    tag: { ar: 'المنتج: صابون يدين لطيف', en: 'Product: Gentle Hand Soap' },
    prompt: { ar: 'إلى أي قسم ينتمي صابون اليدين؟', en: 'Which category does Gentle Hand Soap belong to?' },
    options: [
      { id: 'care', label: { ar: 'العناية والنظافة', en: 'Care & Household' } },
      { id: 'bakery', label: { ar: 'المخبوزات', en: 'Bakery' } },
      { id: 'dairy', label: { ar: 'الألبان', en: 'Dairy' } },
    ],
    correctId: 'care',
    explanation: { ar: 'منتجات النظافة الشخصية والمنزلية في ممر العناية.', en: 'Soaps belong in the Care & Household aisle.' },
  },
  {
    id: 'mc5',
    tag: { ar: 'المنتج: عسل نحل طبيعي', en: 'Product: Raw Honey' },
    prompt: { ar: 'إلى أي قسم ينتمي عسل النحل؟', en: 'Which category does Raw Honey belong to?' },
    options: [
      { id: 'pantry', label: { ar: 'أساسيات المطبخ والإفطار', en: 'Pantry & Breakfast' } },
      { id: 'frozen', label: { ar: 'المجمدات', en: 'Frozen' } },
      { id: 'cleaning', label: { ar: 'المنظفات', en: 'Cleaning' } },
    ],
    correctId: 'pantry',
    explanation: { ar: 'العسل يُحفظ في درجة حرارة الغرفة مع مستلزمات الإفطار.', en: 'Honey keeps at room temperature in Pantry & Breakfast.' },
  },
];

export const QUICK_QUIZ_QUESTIONS: MultiChoiceQuestion[] = [
  {
    id: 'qq1',
    tag: { ar: 'تغذية', en: 'Nutrition' },
    prompt: {
      ar: 'ما أول عنصر يُكتب في قائمة مكونات المنتج الغذائي؟',
      en: 'Which ingredient is listed first on a packaged food label?',
    },
    options: [
      { id: 'most', label: { ar: 'المكون الأكبر وزناً', en: 'The ingredient present in the largest amount' } },
      { id: 'least', label: { ar: 'المكون الأقل وزناً', en: 'The smallest ingredient' } },
      { id: 'alpha', label: { ar: 'الترتيب الأبجدي', en: 'Alphabetical order' } },
    ],
    correctId: 'most',
    explanation: {
      ar: 'تُرتب المكونات تنازلياً حسب الوزن من الأكثر إلى الأقل.',
      en: 'Ingredients are always listed in descending order by weight.',
    },
  },
  {
    id: 'qq2',
    tag: { ar: 'توفير', en: 'Saving' },
    prompt: {
      ar: 'ما الطريقة الأدق لمقارنة سعر عبوتين مختلفتي الحجم؟',
      en: 'What is the smartest way to compare two different package sizes?',
    },
    options: [
      { id: 'unit', label: { ar: 'مقارنة سعر الكيلو أو اللتر', en: 'Compare price per kg or liter' } },
      { id: 'box', label: { ar: 'اختيار العبوة ذات اللون الأجمل', en: 'Pick the brighter box' } },
      { id: 'total', label: { ar: 'النظر للسعر الإجمالي فقط', en: 'Look only at the total tag' } },
    ],
    correctId: 'unit',
    explanation: {
      ar: 'سعر الوحدة يكشف القيمة الحقيقية بعيداً عن حجم العبوة الخارجي.',
      en: 'Unit pricing reveals the true value regardless of packaging size.',
    },
  },
  {
    id: 'qq3',
    tag: { ar: 'حفظ الطعام', en: 'Food Storage' },
    prompt: {
      ar: 'أين يُفضّل حفظ الخبز الطازج إذا لم يُستهلك خلال يومين؟',
      en: 'Where should you store fresh bread if you will not eat it in two days?',
    },
    options: [
      { id: 'freeze', label: { ar: 'تقطيعه وحفظه في الفريزر', en: 'Slice and freeze it' } },
      { id: 'sun', label: { ar: 'تعريضه لأشعة الشمس', en: 'Leave it in direct sunlight' } },
      { id: 'wet', label: { ar: 'داخل كيس مبلل', en: 'Inside a damp bag' } },
    ],
    correctId: 'freeze',
    explanation: {
      ar: 'التجميد يحافظ على طراوة الخبز لأسبوعين على عكس الثلاجة التي تجففه.',
      en: 'Freezing keeps bread soft, whereas the fridge makes it go stale faster.',
    },
  },
  {
    id: 'qq4',
    tag: { ar: 'استدامة', en: 'Sustainability' },
    prompt: {
      ar: 'أي عادة تسوق تقلل هدر الطعام والميزانية معاً؟',
      en: 'Which shopping habit reduces both food waste and spending?',
    },
    options: [
      { id: 'list', label: { ar: 'كتابة قائمة مسبقة بعد فحص المطبخ', en: 'Making a list after checking your pantry' } },
      { id: 'hungry', label: { ar: 'التسوق عند الشعور بالجوع الشديد', en: 'Shopping while very hungry' } },
      { id: 'no-date', label: { ar: 'تجاهل تواريخ الصلاحية', en: 'Ignoring expiry dates' } },
    ],
    correctId: 'list',
    explanation: {
      ar: 'القائمة المسبقة تمنع شراء منتجات مكررة وتبقي الميزانية متزنة.',
      en: 'A pantry check and list prevent duplicate buys and impulse waste.',
    },
  },
  {
    id: 'qq5',
    tag: { ar: 'مبردات', en: 'Chilled' },
    prompt: {
      ar: 'أين يُفضل وضع الحليب الطازج داخل الثلاجة المنزلية؟',
      en: 'Where inside your fridge should fresh milk be kept?',
    },
    options: [
      { id: 'shelf', label: { ar: 'الرف الداخلي البارد', en: 'On a cooler inner shelf' } },
      { id: 'door', label: { ar: 'رف الباب الدافئ', en: 'On the warm door rack' } },
      { id: 'top', label: { ar: 'فوق الثلاجة من الخارج', en: 'On top of the fridge' } },
    ],
    correctId: 'shelf',
    explanation: {
      ar: 'الرف الداخلي يحافظ على برودة ثابتة بعكس باب الثلاجة المتكرر الفتح.',
      en: 'Inner shelves hold a steadier temperature than the frequently opened door.',
    },
  },
];

// Smart Shopper budget game
export interface SmartShopperItem {
  id: string;
  name: LocalizedText;
  price: number;
  healthScore: number; // 1 to 10
  essential: boolean;
  note: LocalizedText;
}

export const SMART_SHOPPER_BUDGET = 120;
export const SMART_SHOPPER_TARGET_COUNT = 5;
export const SMART_SHOPPER_ITEMS: SmartShopperItem[] = [
  { id: 'milk', name: { ar: 'حليب طازج 1 لتر', en: 'Fresh Milk 1L' }, price: 22, healthScore: 9, essential: true, note: { ar: 'أساسي · بروتين وكالسيوم', en: 'Essential · Protein & calcium' } },
  { id: 'eggs', name: { ar: 'بيض طازج (12 بيضة)', en: 'Eggs (12 pack)' }, price: 28, healthScore: 10, essential: true, note: { ar: 'أساسي · وجبات متعددة', en: 'Essential · Versatile protein' } },
  { id: 'oats', name: { ar: 'شوفان كامل 500 جم', en: 'Rolled Oats 500g' }, price: 20, healthScore: 9, essential: true, note: { ar: 'قيمة عالية · ألياف', en: 'High value · Whole grains' } },
  { id: 'apples', name: { ar: 'تفاح أخضر 1 كجم', en: 'Green Apples 1kg' }, price: 24, healthScore: 10, essential: true, note: { ar: 'طازج · فيتامينات', en: 'Fresh · Daily vitamins' } },
  { id: 'bread', name: { ar: 'خبز أسمر طازج', en: 'Whole-Wheat Bread' }, price: 14, healthScore: 8, essential: true, note: { ar: 'أساسي · طاقة متوازنة', en: 'Essential · Steady energy' } },
  { id: 'tomatoes', name: { ar: 'طماطم طازجة 1 كجم', en: 'Tomatoes 1kg' }, price: 12, healthScore: 9, essential: true, note: { ar: 'اقتصادي · للسلطة والطبخ', en: 'Budget friendly · Cooking' } },
  { id: 'soda', name: { ar: 'مشروب غازي 2 لتر', en: 'Sugary Soda 2L' }, price: 32, healthScore: 2, essential: false, note: { ar: 'سكر مرتفع · غير أساسي', en: 'High sugar · Non-essential' } },
  { id: 'chips', name: { ar: 'رقائق مقلية حجم كبير', en: 'Jumbo Fried Chips' }, price: 38, healthScore: 2, essential: false, note: { ar: 'تكلفة عالية · قيمة أقل', en: 'Pricey · Low nutrition' } },
  { id: 'candy', name: { ar: 'علبة حلوى مستوردة', en: 'Imported Candy Box' }, price: 48, healthScore: 1, essential: false, note: { ar: 'يستنزف الميزانية بسرعة', en: 'Drains budget fast' } },
];

// Price Detective
export interface PriceDeal {
  id: string;
  product: LocalizedText;
  optionA: { label: LocalizedText; price: number; amount: number; unit: LocalizedText };
  optionB: { label: LocalizedText; price: number; amount: number; unit: LocalizedText };
  explanation: LocalizedText;
}

export const PRICE_DEALS: PriceDeal[] = [
  {
    id: 'pd1',
    product: { ar: 'زيت زيتون بكر ممتاز', en: 'Extra Virgin Olive Oil' },
    optionA: { label: { ar: 'زجاجة 500 مل', en: '500 ml bottle' }, price: 110, amount: 0.5, unit: { ar: 'لتر', en: 'L' } },
    optionB: { label: { ar: 'زجاجة 750 مل', en: '750 ml bottle' }, price: 150, amount: 0.75, unit: { ar: 'لتر', en: 'L' } },
    explanation: {
      ar: 'العبوة 750 مل سعر اللتر فيها 200 مقارنة بـ 220 في العبوة الأصغر.',
      en: 'The 750 ml bottle costs 200/L versus 220/L for the 500 ml bottle.',
    },
  },
  {
    id: 'pd2',
    product: { ar: 'أرز بسمتي', en: 'Basmati Rice' },
    optionA: { label: { ar: 'كيس 1 كجم', en: '1 kg bag' }, price: 42, amount: 1, unit: { ar: 'كجم', en: 'kg' } },
    optionB: { label: { ar: 'كيس 2 كجم', en: '2 kg bag' }, price: 90, amount: 2, unit: { ar: 'كجم', en: 'kg' } },
    explanation: {
      ar: 'احذر من فخ الحجم الكبير! الكيس 1 كجم هنا بـ 42 للكيلو مقارنة بـ 45.',
      en: 'Watch out for the big-bag trap! Here 1 kg is 42/kg versus 45/kg.',
    },
  },
  {
    id: 'pd3',
    product: { ar: 'عسل نحل طبيعي', en: 'Natural Honey' },
    optionA: { label: { ar: 'برطمان 250 جم', en: '250 g jar' }, price: 65, amount: 0.25, unit: { ar: 'كجم', en: 'kg' } },
    optionB: { label: { ar: 'برطمان 500 جم', en: '500 g jar' }, price: 120, amount: 0.5, unit: { ar: 'كجم', en: 'kg' } },
    explanation: {
      ar: 'البرطمان 500 جم يوفّر 20 لكل كيلو مقارنة بالبرطمان الصغير.',
      en: 'The 500 g jar saves 20 per kg (240/kg vs 260/kg).',
    },
  },
  {
    id: 'pd4',
    product: { ar: 'مكرونة قمح كامل', en: 'Whole-Wheat Pasta' },
    optionA: { label: { ar: 'عبوة 400 جم', en: '400 g pack' }, price: 24, amount: 0.4, unit: { ar: 'كجم', en: 'kg' } },
    optionB: { label: { ar: 'عبوة 500 جم', en: '500 g pack' }, price: 27.5, amount: 0.5, unit: { ar: 'كجم', en: 'kg' } },
    explanation: {
      ar: 'عبوة 500 جم سعر الكيلو فيها 55 مقابل 60 في عبوة 400 جم.',
      en: 'The 500 g pack works out to 55/kg versus 60/kg for the 400 g pack.',
    },
  },
];

// Shelf Organizer
export type ShelfZone = 'chilled' | 'pantry' | 'produce' | 'household';
export const SHELF_ZONES: { id: ShelfZone; label: LocalizedText; hint: LocalizedText }[] = [
  { id: 'chilled', label: { ar: 'الألبان والمبردات', en: 'Dairy & Chilled' }, hint: { ar: '4°م', en: '4°C' } },
  { id: 'pantry', label: { ar: 'الرفوف الجافة', en: 'Dry Pantry' }, hint: { ar: 'جاف', en: 'Ambient' } },
  { id: 'produce', label: { ar: 'الخضار والفاكهة', en: 'Fresh Produce' }, hint: { ar: 'طازج', en: 'Fresh' } },
  { id: 'household', label: { ar: 'العناية بالمنزل', en: 'Household' }, hint: { ar: 'منفصل', en: 'Separate' } },
];

export const SHELF_ITEMS: { id: string; name: LocalizedText; zone: ShelfZone }[] = [
  { id: 's1', name: { ar: 'زبادي طبيعي', en: 'Plain Yogurt' }, zone: 'chilled' },
  { id: 's2', name: { ar: 'مكرونة جافة', en: 'Dry Pasta' }, zone: 'pantry' },
  { id: 's3', name: { ar: 'خيار وطماطم', en: 'Cucumbers & Tomatoes' }, zone: 'produce' },
  { id: 's4', name: { ar: 'سائل غسيل الصحون', en: 'Dishwashing Liquid' }, zone: 'household' },
  { id: 's5', name: { ar: 'جبن شيدر', en: 'Cheddar Cheese' }, zone: 'chilled' },
  { id: 's6', name: { ar: 'فول معلب', en: 'Canned Beans' }, zone: 'pantry' },
  { id: 's7', name: { ar: 'برتقال طازج', en: 'Fresh Oranges' }, zone: 'produce' },
  { id: 's8', name: { ar: 'مناديل ورقية', en: 'Paper Towels' }, zone: 'household' },
];

// Expiry Date Challenge (relative to reference date 2026-12-19)
export const EXPIRY_REF_DATE = '2026-12-19';
export interface ExpiryRound {
  id: string;
  product: LocalizedText;
  options: { id: string; lot: string; date: string; note?: LocalizedText }[];
  freshestId: string;
  explanation: LocalizedText;
}

export const EXPIRY_ROUNDS: ExpiryRound[] = [
  {
    id: 'ex1',
    product: { ar: 'حليب طازج كامل الدسم', en: 'Fresh Whole Milk' },
    options: [
      { id: 'a', lot: 'L-204', date: '2026-12-15' },
      { id: 'b', lot: 'L-209', date: '2026-12-22' },
      { id: 'c', lot: 'L-215', date: '2026-12-29' },
    ],
    freshestId: 'c',
    explanation: {
      ar: 'العبوة L-215 تمنحك 10 أيام صلاحية إضافية، بينما L-204 منتهية الصلاحية.',
      en: 'Lot L-215 stays fresh 10 more days; L-204 is already expired.',
    },
  },
  {
    id: 'ex2',
    product: { ar: 'زبادي يوناني', en: 'Greek Yogurt' },
    options: [
      { id: 'a', lot: 'Y-112', date: '2026-12-20' },
      { id: 'b', lot: 'Y-118', date: '2027-01-04' },
      { id: 'c', lot: 'Y-110', date: '2026-12-17' },
    ],
    freshestId: 'b',
    explanation: {
      ar: 'العبوة Y-118 هي الأبعد تاريخاً وتضمن طراوة أطول بعد الشراء.',
      en: 'Lot Y-118 has the longest valid shelf life (Jan 4, 2027).',
    },
  },
  {
    id: 'ex3',
    product: { ar: 'عصير برتقال طبيعي', en: 'Fresh Orange Juice' },
    options: [
      { id: 'a', lot: 'J-088', date: '2026-12-28' },
      { id: 'b', lot: 'J-081', date: '2026-12-21' },
      { id: 'c', lot: 'J-076', date: '2026-12-18' },
    ],
    freshestId: 'a',
    explanation: {
      ar: 'تأكد دائماً من قراءة التاريخ من الخلف في الرف المبرد للحصول على الأحدث.',
      en: 'Lot J-088 is freshest — chilled shelves often keep newer dates behind older ones.',
    },
  },
  {
    id: 'ex4',
    product: { ar: 'جبن أبيض طازج', en: 'Fresh White Cheese' },
    options: [
      { id: 'a', lot: 'C-301', date: '2026-12-23' },
      { id: 'b', lot: 'C-304', date: '2026-12-16' },
      { id: 'c', lot: 'C-312', date: '2027-01-12' },
    ],
    freshestId: 'c',
    explanation: {
      ar: 'العبوة C-312 صالحة حتى 12 يناير 2027 وتتفوق على باقي العبوات.',
      en: 'Lot C-312 remains valid until Jan 12, 2027.',
    },
  },
];

// Grocery Memory Pairs
export interface MemoryPair {
  id: string;
  label: LocalizedText;
  iconKey: 'milk' | 'apple' | 'croissant' | 'egg' | 'carrot' | 'coffee';
  tint: string;
}

export const MEMORY_PAIRS: MemoryPair[] = [
  { id: 'milk', label: { ar: 'حليب', en: 'Milk' }, iconKey: 'milk', tint: '#E0F5F1' },
  { id: 'apple', label: { ar: 'تفاح', en: 'Apple' }, iconKey: 'apple', tint: '#FEE2E2' },
  { id: 'croissant', label: { ar: 'خبز', en: 'Bakery' }, iconKey: 'croissant', tint: '#FEF4DA' },
  { id: 'egg', label: { ar: 'بيض', en: 'Eggs' }, iconKey: 'egg', tint: '#FEF3C7' },
  { id: 'carrot', label: { ar: 'جزر', en: 'Carrot' }, iconKey: 'carrot', tint: '#FFEDD5' },
  { id: 'coffee', label: { ar: 'قهوة', en: 'Coffee' }, iconKey: 'coffee', tint: '#E6F2FE' },
];

// Word Scramble
export interface ScrambleWord {
  id: string;
  word: LocalizedText;
  hint: LocalizedText;
}

export const SCRAMBLE_WORDS: ScrambleWord[] = [
  { id: 'w1', word: { ar: 'حليب', en: 'MILK' }, hint: { ar: 'مشروب أبيض مبرد غني بالكالسيوم', en: 'Cold dairy drink rich in calcium' } },
  { id: 'w2', word: { ar: 'تفاح', en: 'APPLE' }, hint: { ar: 'فاكهة مقرمشة من قسم الخضار والفاكهة', en: 'Crisp fruit from the produce aisle' } },
  { id: 'w3', word: { ar: 'شوفان', en: 'OATS' }, hint: { ar: 'حبوب كاملة مثالية للإفطار', en: 'Whole grain popular for breakfast' } },
  { id: 'w4', word: { ar: 'زيتون', en: 'OLIVE' }, hint: { ar: 'يُعصر لإنتاج زيت الطهي الصحي', en: 'Pressed to make golden cooking oil' } },
  { id: 'w5', word: { ar: 'ليمون', en: 'LEMON' }, hint: { ar: 'فاكهة حمضية صفراء اللون', en: 'Bright yellow citrus fruit' } },
];

// True or False
export interface TrueFalseQuestion {
  id: string;
  statement: LocalizedText;
  answer: boolean;
  explanation: LocalizedText;
}

export const TRUE_FALSE_QUESTIONS: TrueFalseQuestion[] = [
  {
    id: 'tf1',
    statement: {
      ar: 'وضع المنتجات المبردة والمجمدة في السلة في نهاية التسوق يحافظ على سلامتها.',
      en: 'Placing chilled and frozen goods in your basket last keeps them safer.',
    },
    answer: true,
    explanation: { ar: 'صحيح! هذا يقلل تعرضها لحرارة الجو قبل الوصول للمنزل.', en: 'True! Less time outside the fridge keeps them at safe temperatures.' },
  },
  {
    id: 'tf2',
    statement: {
      ar: 'العبوة الأكبر حجماً تكون دائماً أقل سعراً لكل كيلو.',
      en: 'The biggest package size is always cheaper per kilogram.',
    },
    answer: false,
    explanation: { ar: 'خطأ! أحياناً تكون العبوة الوسطى أو عرض التخفيض على العبوة الصغيرة أوفر.', en: 'False! Always verify unit price — smaller promo packs can win.' },
  },
  {
    id: 'tf3',
    statement: {
      ar: 'يجب فصل المنظفات المنزلية عن المواد الغذائية في كيس مستقل عند الدفع.',
      en: 'Household cleaners should be bagged separately from food at checkout.',
    },
    answer: true,
    explanation: { ar: 'صحيح! الفصل يمنع أي تسرب أو تلوث للمواد الغذائية.', en: 'True! Separation prevents leaks or chemical contamination.' },
  },
  {
    id: 'tf4',
    statement: {
      ar: 'حفظ الطماطم في أبرد رف بالفريزر هو الأفضل للحفاظ على نكهتها.',
      en: 'Storing fresh tomatoes inside the freezer gives the best flavor.',
    },
    answer: false,
    explanation: { ar: 'خطأ! البرودة الشديدة تفسد قوام الطماطم الطازجة وتفقدها طعمها.', en: 'False! Extreme cold dulls flavor and ruins fresh tomato texture.' },
  },
  {
    id: 'tf5',
    statement: {
      ar: 'كتابة قائمة التسوق قبل الخروج تقلل المشتريات العشوائية.',
      en: 'Writing a shopping list before going helps cut impulse purchases.',
    },
    answer: true,
    explanation: { ar: 'صحيح! القائمة تساعدك على الالتزام بالميزانية والوقت.', en: 'True! Lists keep both your budget and time focused.' },
  },
];

// Shopping Puzzle (logic deduction)
export interface ShoppingPuzzle {
  id: string;
  title: LocalizedText;
  clues: LocalizedText[];
  question: LocalizedText;
  options: { id: string; label: LocalizedText }[];
  correctId: string;
  explanation: LocalizedText;
}

export const SHOPPING_PUZZLES: ShoppingPuzzle[] = [
  {
    id: 'sp1',
    title: { ar: 'لغز ترتيب الممرات', en: 'Aisle Order Puzzle' },
    clues: [
      { ar: 'لديك 3 منتجات: خبز (جاف)، حليب (مبرد)، سائل تنظيف (ثقيل).', en: 'You have 3 items: Bread (delicate), Milk (chilled), Cleaner (heavy).' },
      { ar: 'لا تريد هرس الخبز أو إذابة برودة الحليب قبل الدفع.', en: 'You must avoid crushing bread or warming milk before checkout.' },
    ],
    question: { ar: 'ما الترتيب الأذكى لوضعها داخل السلة؟', en: 'Which order should they go into your cart?' },
    options: [
      { id: 'a', label: { ar: 'المنظف أولاً → الحليب → الخبز بالأعلى', en: 'Cleaner first → Milk → Bread on top' } },
      { id: 'b', label: { ar: 'الخبز أولاً → الحليب → المنظف فوقهما', en: 'Bread first → Milk → Cleaner on top' } },
      { id: 'c', label: { ar: 'الحليب أولاً → الخبز → المنظف بالمنتصف', en: 'Milk first → Bread → Cleaner in middle' } },
    ],
    correctId: 'a',
    explanation: {
      ar: 'الثقيل بالأسفل، ثم المبرد معزولاً، وأخيراً الخبز الخفيف في الأعلى دون ضغط.',
      en: 'Heavy items go on the bottom, chilled next, and delicate bread safely on top.',
    },
  },
  {
    id: 'sp2',
    title: { ar: 'لغز المتسوقين الثلاثة', en: 'Three Shoppers Riddle' },
    clues: [
      { ar: 'عمر لم يشترِ فواكه ولا منظفات.', en: 'Omar bought neither fruit nor cleaners.' },
      { ar: 'سلمى اشترت شيئاً من قسم الخضروات والفاكهة (QR-G13-01).', en: 'Salma picked something from Fruits & Vegetables (QR-G13-01).' },
      { ar: 'المنتجات الثلاثة: تفاح، حليب، صابون.', en: 'The three items are: Apples, Milk, and Soap.' },
    ],
    question: { ar: 'ماذا اشترى عمر؟', en: 'What did Omar buy?' },
    options: [
      { id: 'milk', label: { ar: 'الحليب', en: 'Milk' } },
      { id: 'apples', label: { ar: 'التفاح', en: 'Apples' } },
      { id: 'soap', label: { ar: 'الصابون', en: 'Soap' } },
    ],
    correctId: 'milk',
    explanation: {
      ar: 'سلمى اشترت التفاح، وعمر لم يشترِ منظفات أو فواكه، إذاً اشترى الحليب.',
      en: 'Salma took apples and Omar skipped soap and fruit — so Omar bought milk.',
    },
  },
  {
    id: 'sp3',
    title: { ar: 'لغز الميزانية السريع', en: 'Quick Budget Puzzle' },
    clues: [
      { ar: 'معك 100 عملة فقط لتجهيز وجبة فطور.', en: 'You have exactly 100 to prepare breakfast.' },
      { ar: 'سعر البيض 30، الخبز 15، الجبن 35، والعصير 25.', en: 'Eggs = 30, Bread = 15, Cheese = 35, Juice = 25.' },
    ],
    question: { ar: 'أي مجموعة لا تتجاوز الميزانية؟', en: 'Which bundle stays within 100?' },
    options: [
      { id: 'a', label: { ar: 'بيض + خبز + جبن (80)', en: 'Eggs + Bread + Cheese (80)' } },
      { id: 'b', label: { ar: 'بيض + جبن + عصير + خبز (105)', en: 'Eggs + Cheese + Juice + Bread (105)' } },
    ],
    correctId: 'a',
    explanation: {
      ar: 'مجموع البيض والخبز والجبن يساوي 80 ويبقي معك 20 للادخار.',
      en: 'Eggs + Bread + Cheese totals 80, keeping 20 safely under budget.',
    },
  },
];

// Build Your Shopping List (recipe builder)
export interface ListItemOption {
  id: string;
  name: LocalizedText;
  price: number;
  required: boolean;
}

export const LIST_MISSION = {
  title: { ar: 'وجبة باستا خضار طازجة', en: 'Fresh Veggie Pasta Dinner' },
  budget: 95,
  items: [
    { id: 'pasta', name: { ar: 'مكرونة 500 جم', en: 'Pasta 500g' }, price: 22, required: true },
    { id: 'tomato', name: { ar: 'طماطم كرزية', en: 'Cherry Tomatoes' }, price: 18, required: true },
    { id: 'oil', name: { ar: 'زيت زيتون صغير', en: 'Olive Oil Bottle' }, price: 30, required: true },
    { id: 'pepper', name: { ar: 'فلفل ألوان', en: 'Bell Peppers' }, price: 15, required: true },
    { id: 'soap', name: { ar: 'معطر أرضيات', en: 'Floor Cleaner' }, price: 28, required: false },
    { id: 'soda', name: { ar: 'مشروب غازي', en: 'Soda Can' }, price: 14, required: false },
    { id: 'chips', name: { ar: 'بطاطس مقلية', en: 'Potato Chips' }, price: 20, required: false },
  ] as ListItemOption[],
};
