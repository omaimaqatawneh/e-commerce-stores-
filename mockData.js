export const categories = [
  { id: 1, name: 'إلكترونيات' },
  { id: 2, name: 'ملابس' },
  { id: 3, name: 'أحذية' },
  { id: 4, name: 'إكسسوارات' },
  { id: 5, name: 'منزل ومطبخ' }
];

export const mockUsers = [
  { id: 1, email: 'admin@store.com', password: '123', role: 'admin', name: 'مدير المتجر' },
  { id: 2, email: 'customer@store.com', password: '123', role: 'customer', name: 'أحمد محمد' }
];

export const productsData = [
  { id: 1, name: 'سماعات رأس لاسلكية', description: 'سماعات عالية الجودة مع عزل ضوضاء', price: 35, stockQuantity: 12, category: 'إلكترونيات', image: '/images/headphones.jpg', isActive: true },
  { id: 2, name: 'هاتف ذكي حديث', description: 'شاشة OLED وسعة تخزين عالية', price: 250, stockQuantity: 0, category: 'إلكترونيات', image: '/images/phone.jpg', isActive: true }, // غير متوفر
  { id: 3, name: 'قميص رجالي أنيق', description: 'قطن طبيعي 100% مناسب لجميع الأوقات', price: 25, stockQuantity: 15, category: 'ملابس', image: '/images/shirt.jpg', isActive: true },
  { id: 4, name: 'حذاء رياضي مريح', description: 'خفيف الوزن ومناسب للجري', price: 45, stockQuantity: 8, category: 'أحذية', image: '/images/shoes.jpg', isActive: true },
  { id: 5, name: 'ساعة يد كلاسيكية', description: 'تصميم أنيق مقاوم للماء', price: 60, stockQuantity: 0, category: 'إكسسوارات', image: '/images/watch.jpg', isActive: true }, // غير متوفر
  { id: 6, name: 'خلاط كهربائي للمطبخ', description: 'قوة عالية لتحضير العصائر بسهولة', price: 40, stockQuantity: 5, category: 'منزل ومطبخ', image: '/images/blender.jpg', isActive: true },
  { id: 7, name: 'لابتوب للألعاب', description: 'معالج قوي وكارت شاشة متطور', price: 750, stockQuantity: 3, category: 'إلكترونيات', image: '/images/laptop.jpg', isActive: true },
  { id: 8, name: 'بنطال جينز عصري', description: 'تصميم مريح وعصري للشباب', price: 30, stockQuantity: 20, category: 'ملابس', image: '/images/jeans.jpg', isActive: true },
  { id: 9, name: 'حذاء كلاسيكي رجالي', description: 'مصنوع من الجلد الطبيعي الفاخر', price: 70, stockQuantity: 6, category: 'أحذية', image: '/images/formal-shoes.jpg', isActive: true },
  { id: 10, name: 'نظارة شمسية', description: 'حماية كاملة من الأشعة فوق البنفسجية', price: 20, stockQuantity: 25, category: 'إكسسوارات', image: '/images/sunglasses.jpg', isActive: true },
  { id: 11, name: 'محضرة قهوة', description: 'لتحضير قهوة إسبريسو غنية ورائعة', price: 90, stockQuantity: 4, category: 'منزل ومطبخ', image: '/images/coffee-maker.jpg', isActive: true },
  { id: 12, name: 'لوحة مفاتيح ميكانيكية', description: 'إضاءة خلفية RGB وأزرار سريعة الاستجابة', price: 55, stockQuantity: 10, category: 'إلكترونيات', image: '/images/keyboard.jpg', isActive: true },
  { id: 13, name: 'جاكيت شتوي دافئ', description: 'مقاوم للرياح والأمطار', price: 80, stockQuantity: 7, category: 'ملابس', image: '/images/jacket.jpg', isActive: true },
  { id: 14, name: 'حذاء رياضي نسائي', description: 'مريح جداً للتمارين اليومية', price: 40, stockQuantity: 12, category: 'أحذية', image: '/images/womens-shoes.jpg', isActive: true },
  { id: 15, name: 'حقيبة ظهر للكمبيوتر', description: 'مقاومة للماء وتتسع لجميع الأغراض', price: 35, stockQuantity: 14, category: 'إكسسوارات', image: '/images/backpack.jpg', isActive: true },
  { id: 16, name: 'موقد طهي كهربائي', description: 'سريع التسخين وآمن للاستخدام', price: 110, stockQuantity: 5, category: 'منزل ومطبخ', image: '/images/cooker.jpg', isActive: true },
  { id: 17, name: 'كاميرا احترافية', description: 'لتصوير فيديو وفوتوغرافيا بدقة عالية', price: 500, stockQuantity: 2, category: 'إلكترونيات', image: '/images/camera.jpg', isActive: true },
  { id: 18, name: 'تيشيرت صيفي قطني', description: 'خفيف ومناسب لأيام الصيف', price: 15, stockQuantity: 30, category: 'ملابس', image: '/images/tshirt.jpg', isActive: true },
  { id: 19, name: 'محفظة جلدية', description: 'تصميم رفيع مع فتحات متعددة للبطاقات', price: 18, stockQuantity: 18, category: 'إكسسوارات', image: '/images/wallet.jpg', isActive: true },
  { id: 20, name: 'طقم أواني طهي', description: 'مكون من 10 قطع غير مانعة للالتصاق', price: 130, stockQuantity: 4, category: 'منزل ومطبخ', image: '/images/pots.jpg', isActive: true }
];

export const mockOrders = [
  { id: 101, customerName: 'أحمد محمد', total: 45, status: 'قيد المعالجة', date: '2026-08-20' },
  { id: 102, customerName: 'سارة خالد', total: 120, status: 'تم الشحن', date: '2026-08-22' },
  { id: 103, customerName: 'خالد عمر', total: 75, status: 'تم التسليم', date: '2026-08-23' },
  { id: 104, customerName: 'مريم علي', total: 250, status: 'قيد المعالجة', date: '2026-08-25' },
  { id: 105, customerName: 'عمر حسن', total: 60, status: 'ملغي', date: '2026-08-26' }
];