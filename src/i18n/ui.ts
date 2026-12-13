export const languages = {
  ar: { name: 'العربية', dir: 'rtl' },
  fr: { name: 'Français', dir: 'ltr' },
  en: { name: 'English', dir: 'ltr' },
} as const;

export const defaultLang = 'ar';

export const ui = {
  ar: {
    //card
    "card.lang": "{\"hello\":\"السلام عليكم 👋\",\"orderTitle\":\"🛍️ *طلب جديد*\",\"orderNumber\":\"رقم الطلب\",\"product\":\"المنتج\",\"quantity\":\"الكمية\",\"unitPrice\":\"ثمن الوحدة\",\"subtotal\":\"المجموع الفرعي\",\"shipping\":\"التوصيل\",\"free\":\"مجاني\",\"total\":\"المجموع الإجمالي\",\"customerDetails\":\"👤 *معلومات الزبون*\",\"customerName\":\"الاسم\",\"phone\":\"الهاتف\",\"address\":\"العنوان\",\"thankYou\":\"شكراً على طلبكم ❤️\"}",
    
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.shop': 'المتجر',
    'nav.categories': 'الفئات',
    'nav.contact': 'تواصل معنا',
    'nav.wishlist': 'قائمة الرغبات',
    'nav.cart': 'سلة التسوق',
    'nav.toggleTheme': 'تبديل المظهر',
    'nav.openMenu': 'فتح القائمة',
    'nav.closeMenu': 'إغلاق القائمة',
    'nav.language': 'اللغة',

    // Common
    'common.sale': 'تخفيض',
    'common.addToCart': 'أضف إلى السلة',
    'common.addedToCart': 'تمت الإضافة ✓',
    'common.outOfStock': 'غير متوفر',
    'common.inStock': 'متوفر',
    'common.reviews': 'تقييمات',
    'common.products': 'منتجات',
    'common.addToWishlist': 'أضف {name} إلى قائمة الرغبات',
    'common.remove': 'إزالة {name}',

    // Home
    'home.heroEyebrow': 'تشكيلة جديدة',
    'home.heroTitle': 'مصمّمة لحياتك اليومية.',
    'home.heroDesc':
      'اكتشف كاميرات مراقبة وأجهزة ذكية وملحقات مختارة بعناية تجمع بين الجودة والموثوقية والأناقة العصرية.',
    'home.shopNow': 'تسوّق الآن',
    'home.explore': 'استكشف التشكيلة',
    'home.shipTitle': 'توصيل مجاني',
    'home.shipDesc': 'للطلبات فوق $50',
    'home.returnsTitle': 'إرجاع سهل',
    'home.returnsDesc': 'استرجاع خلال 30 يوماً',
    'home.paymentTitle': 'دفع آمن',
    'home.paymentDesc': 'إتمام شراء آمن 100%',
    'home.supportTitle': 'دعم العملاء',
    'home.supportDesc': 'نحن هنا لمساعدتك',
    'home.collEyebrow': 'تشكيلتنا',
    'home.collTitle': 'منتجات مميزة',
    'home.collDesc': 'استكشف بعضاً من أكثر منتجاتنا رواجاً.',
    'home.viewAll': 'عرض كل المنتجات',
    'home.bannerEyebrow': 'أساسيات يومية',
    'home.bannerTitle': 'منتجات ذكية. حياة أفضل.',
    'home.bannerDesc':
      'من كاميرات المراقبة الموثوقة إلى الملحقات العملية، اكتشف منتجات مختارة لتندمج بسلاسة في حياتك اليومية.',
    'home.browse': 'تصفّح المنتجات',

    // Shop
    'shop.eyebrow': 'المتجر',
    'shop.title': 'كل المنتجات',
    'shop.desc': 'اكتشف منتجاتنا واعثر على ما تحتاجه بالضبط.',
    'shop.searchPlaceholder': 'ابحث عن منتجات...',
    'shop.searchLabel': 'البحث عن منتجات',
    'shop.clearSearch': 'مسح البحث',
    'shop.sortBy': 'ترتيب حسب',
    'shop.sortFeatured': 'المميزة',
    'shop.sortNewest': 'الأحدث',
    'shop.sortPriceAsc': 'السعر: من الأقل إلى الأعلى',
    'shop.sortPriceDesc': 'السعر: من الأعلى إلى الأقل',
    'shop.sortNameAsc': 'الاسم: أ ← ي',
    'shop.sortNameDesc': 'الاسم: ي ← أ',
    'shop.filters': 'الفلاتر',
    'shop.showing': 'عرض {count} منتج',
    'shop.productsCount': '{count} منتج',
    'shop.clearFilters': 'مسح الفلاتر',
    'shop.categories': 'الفئات',
    'shop.allCategories': 'الكل',
    'shop.price': 'السعر',
    'shop.allPrices': 'كل الأسعار',
    'shop.priceUnder500': 'أقل من $500',
    'shop.price500to1000': '$500 - $1,000',
    'shop.price1000plus': 'أكثر من $1,000',
    'shop.availability': 'التوفر',
    'shop.inStockOnly': 'متوفر',
    'shop.noResults': 'لا توجد منتجات',
    'shop.noResultsHint': 'جرّب تغيير البحث أو الفلاتر.',
    'shop.prevPage': 'الصفحة السابقة',
    'shop.nextPage': 'الصفحة التالية',
    'shop.filtersLabel': 'فلاتر المنتجات',
    'shop.paginationLabel': 'صفحات المنتجات',

    // Product
    'product.bcHome': 'الرئيسية',
    'product.bcShop': 'المتجر',
    'product.description': 'الوصف',
    'product.features': 'المميزات',
    'product.inStockAvail': 'متوفر · {count} متاح',
    'product.outOfStock': 'غير متوفر',
    'product.colors': 'الألوان',
    'product.quantity': 'الكمية',
    'product.increase': 'زيادة الكمية',
    'product.decrease': 'تقليل الكمية',
    'product.wishlist': 'أضف إلى قائمة الرغبات',
    'product.whatCustomersSay': 'ماذا يقول العملاء',
    'product.reviewsCount': '{count} تقييم',
    'product.reviewsLoading': 'جارٍ تحميل التقييمات…',
    'product.reviewsLoadError': 'تعذّر تحميل التقييمات.',
    'product.noReviews': 'لا توجد تقييمات بعد لهذا المنتج. كن أول من يقيّمه!',
    'product.loginPrompt': 'يرجى تسجيل الدخول بحساب Google لتتمكن من إضافة تقييمك بأمان:',
    'product.rateLabel': 'قيّم',
    'product.reviewPlaceholder': 'أخبرنا برأيك حول هذا المنتج...',
    'product.reviewSuccess': 'شكراً لك! تم إرسال تقييمك.',
    'product.reviewError': 'حدث خطأ أثناء إرسال التقييم. حاول مرة أخرى.',

    // Wishlist
    'wishlist.eyebrow': 'قائمتك',
    'wishlist.title': 'قائمة الرغبات',
    'wishlist.emptyTitle': 'قائمة رغباتك فارغة',
    'wishlist.emptyDesc': 'لم تُضف أي منتج إلى قائمة الرغبات بعد.',
    'wishlist.addToCart': 'أضف إلى السلة',
    'wishlist.addedToWishlist': 'أُضيف إلى قائمة الرغبات',
    'wishlist.remove': 'إزالة من قائمة الرغبات',

    // Cart
    'cart.eyebrow': 'سلتك',
    'cart.color': 'اللون',
    'cart.title': 'سلة التسوق',
    'cart.emptyTitle': 'سلتك فارغة',
    'cart.emptyDesc': 'يبدو أنك لم تُضف أي شيء إلى سلتك بعد.',
    'cart.continueShopping': 'مواصلة التسوق',
    'cart.summaryTitle': 'ملخص الطلب',
    'cart.subtotal': 'المجموع الفرعي',
    'cart.shipping': 'الشحن',
    'cart.total': 'الإجمالي',
    'cart.free': 'مجاني',
    'cart.commander': 'اطلب الآن',
    'cart.contactTitle': 'بيانات التواصل',
    'cart.name': 'الاسم',
    'cart.phone': 'الهاتف',
    'cart.address': 'العنوان',
    'cart.send': 'إرسال الطلب',
    'cart.freeShippingNote': 'توصيل مجاني للطلبات فوق $50.',
    'cart.sending': 'جارٍ إرسال طلبك…',
    'cart.orderSubmitted': 'تم إرسال الطلب.',
    'cart.orderError': 'تعذّر إرسال الطلب. تحقق من اتصالك وحاول مرة أخرى.',
    'cart.emptyMsg': 'سلتك فارغة.',
    'cart.removedFromCart': 'تمت الإضافة',

    // Contact
    'contact.title': 'تواصل معنا',
    'contact.name': 'الاسم الكامل',
    'contact.email': 'البريد الإلكتروني',
    'contact.subject': 'الموضوع',
    'contact.message': 'الرسالة',
    'contact.namePh': 'الاسم الكامل',
    'contact.emailPh': 'name@example.com',
    'contact.subjectPh': 'كيف يمكننا مساعدتك؟',
    'contact.messagePh': 'اكتب رسالتك هنا...',
    'contact.send': 'إرسال الرسالة',

    // Footer
    'footer.brandDesc': 'اكتشف منتجات عالية الجودة مصممة لحياتك اليومية. بسيطة وعصرية وصُنعت من أجلك.',
    'footer.shopTitle': 'المتجر',
    'footer.allProducts': 'كل المنتجات',
    'footer.helpTitle': 'المساعدة',
    'footer.contactUs': 'تواصل معنا',
    'footer.shippingDelivery': 'الشحن والتوصيل',
    'footer.returnsRefunds': 'الإرجاع والاسترداد',
    'footer.faq': 'الأسئلة الشائعة',
    'footer.companyTitle': 'الشركة',
    'footer.aboutUs': 'من نحن',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.terms': 'الشروط والأحكام',
    'footer.cookies': 'سياسة الكوكيز',
    'footer.newsletterTitle': 'اشترك في نشرتنا',
    'footer.newsletterDesc': 'احصل على تحديثات حول المنتجات الجديدة والعروض الخاصة.',
    'footer.emailLabel': 'البريد الإلكتروني',
    'footer.emailPlaceholder': 'بريدك الإلكتروني',
    'footer.subscribe': 'اشترك',
    'footer.rights': 'جميع الحقوق محفوظة.',
    'footer.securePayments': 'مدفوعات آمنة',

    // SEO
    'seo.homeTitle': 'كاميرات مراقبة وأجهزة ذكية',
    'seo.homeDesc': 'متجر كاميرات المراقبة والأجهزة الذكية في المغرب. كاميرات IMOU وDahua ومنتجات مختارة بأسعار الجملة.',
    'seo.shopTitle': 'كل المنتجات',
    'seo.shopDesc': 'تصفّح جميع منتجاتنا: كاميرات مراقبة، أجهزة تخزين، حواسيب وملحقات.',
    'seo.shopsTitle': 'المتجر',
    'seo.shopsDesc': 'كل المنتجات في مكان واحد.',
    'seo.cartTitle': 'سلة التسوق',
    'seo.cartDesc': 'راجع المنتجات في سلة التسوق قبل إتمام الطلب.',
    'seo.contactTitle': 'تواصل معنا',
    'seo.contactDesc': 'تواصل مع فريقنا.',
    'seo.wishlistTitle': 'قائمة الرغبات',
    'seo.wishlistDesc': 'المنتجات التي حفظتها في قائمة الرغبات.',

    // Not Found
    'notFound.code': '404',
    'notFound.title': 'الصفحة غير موجودة',
    'notFound.desc': 'عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها.',
    'notFound.goHome': 'العودة إلى الرئيسية',
    'notFound.goShop': 'تصفّح المنتجات',
  },

  en: {
    //card
    "card.lang": `{\"hello\":\"Hello 👋\",\"orderTitle\":\"🛍️ *NEW ORDER*\",\"orderNumber\":\"Order\",\"product\":\"Product\",\"quantity\":\"Qty\",\"unitPrice\":\"Unit price\",\"subtotal\":\"Subtotal\",\"shipping\":\"Shipping\",\"free\":\"FREE\",\"total\":\"TOTAL\",\"customerDetails\":\"👤 *CUSTOMER DETAILS*\",\"customerName\":\"Name\",\"phone\":\"Phone\",\"address\":\"Address\",\"thankYou\":\"Thank you for your order! ❤️\"}`,

    // Navigation
    'nav.home': 'Home',
    'nav.shop': 'Shop',
    'nav.categories': 'Categories',
    'nav.contact': 'Contact',
    'nav.wishlist': 'Wishlist',
    'nav.cart': 'Shopping cart',
    'nav.toggleTheme': 'Toggle theme',
    'nav.openMenu': 'Open menu',
    'nav.closeMenu': 'Close menu',
    'nav.language': 'Language',

    // Common
    'common.sale': 'Sale',
    'common.addToCart': 'Add to cart',
    'common.addedToCart': 'Added ✓',
    'common.outOfStock': 'Out of stock',
    'common.inStock': 'In stock',
    'common.reviews': 'reviews',
    'common.products': 'products',
    'common.addToWishlist': 'Add {name} to wishlist',
    'common.remove': 'Remove {name}',

    // Home
    'home.heroEyebrow': 'New Collection',
    'home.heroTitle': 'Designed for everyday life.',
    'home.heroDesc':
      'Discover carefully selected security cameras, smart devices and accessories designed to combine quality, reliability and modern style.',
    'home.shopNow': 'Shop now',
    'home.explore': 'Explore collection',
    'home.shipTitle': 'Free Shipping',
    'home.shipDesc': 'On orders over $50',
    'home.returnsTitle': 'Easy Returns',
    'home.returnsDesc': '30 days return',
    'home.paymentTitle': 'Secure Payment',
    'home.paymentDesc': '100% secure checkout',
    'home.supportTitle': 'Customer Support',
    'home.supportDesc': "We're here to help",
    'home.collEyebrow': 'Our collection',
    'home.collTitle': 'Featured products',
    'home.collDesc': 'Explore some of our most popular products.',
    'home.viewAll': 'View all products',
    'home.bannerEyebrow': 'Everyday essentials',
    'home.bannerTitle': 'Smart products. Better everyday.',
    'home.bannerDesc':
      'From reliable security cameras to practical accessories, discover products selected to fit naturally into your everyday life.',
    'home.browse': 'Browse products',

    // Shop
    'shop.eyebrow': 'Shop',
    'shop.title': 'All Products',
    'shop.desc': 'Discover our products and find exactly what you need.',
    'shop.searchPlaceholder': 'Search products...',
    'shop.searchLabel': 'Search products',
    'shop.clearSearch': 'Clear search',
    'shop.sortBy': 'Sort by',
    'shop.sortFeatured': 'Featured',
    'shop.sortNewest': 'Newest',
    'shop.sortPriceAsc': 'Price: Low to High',
    'shop.sortPriceDesc': 'Price: High to Low',
    'shop.sortNameAsc': 'Name: A → Z',
    'shop.sortNameDesc': 'Name: Z → A',
    'shop.filters': 'Filters',
    'shop.showing': 'Showing {count} products',
    'shop.productsCount': '{count} products',
    'shop.clearFilters': 'Clear filters',
    'shop.categories': 'Categories',
    'shop.allCategories': 'All',
    'shop.price': 'Price',
    'shop.allPrices': 'All prices',
    'shop.priceUnder500': 'Under $500',
    'shop.price500to1000': '$500 - $1,000',
    'shop.price1000plus': '$1,000+',
    'shop.availability': 'Availability',
    'shop.inStockOnly': 'In stock',
    'shop.noResults': 'No products found',
    'shop.noResultsHint': 'Try changing your search or filters.',
    'shop.prevPage': 'Previous page',
    'shop.nextPage': 'Next page',
    'shop.filtersLabel': 'Product filters',
    'shop.paginationLabel': 'Product pagination',

    // Product
    'product.bcHome': 'Home',
    'product.bcShop': 'Shop',
    'product.description': 'Description',
    'product.features': 'Features',
    'product.inStockAvail': 'In stock · {count} available',
    'product.outOfStock': 'Out of stock',
    'product.colors': 'Colors',
    'product.quantity': 'Quantity',
    'product.increase': 'Increase quantity',
    'product.decrease': 'Decrease quantity',
    'product.wishlist': 'Add to wishlist',
    'product.whatCustomersSay': 'What customers say',
    'product.reviewsCount': '{count} reviews',
    'product.reviewsLoading': 'Loading reviews…',
    'product.reviewsLoadError': 'Failed to load reviews.',
    'product.noReviews': 'No reviews yet for this product. Be the first to leave one!',
    'product.loginPrompt': 'Please sign in with Google to add your review securely:',
    'product.rateLabel': 'Rate',
    'product.reviewPlaceholder': 'Tell us what you think about this product...',
    'product.reviewSuccess': 'Thank you! Your review has been submitted.',
    'product.reviewError': 'Error sending review. Please try again.',

    // Wishlist
    'wishlist.eyebrow': 'Your list',
    'wishlist.title': 'Wishlist',
    'wishlist.emptyTitle': 'Your wishlist is empty',
    'wishlist.emptyDesc': "You haven't saved any products to your wishlist yet.",
    'wishlist.addToCart': 'Add to cart',
    'wishlist.addedToWishlist': 'Added to wishlist',
    'wishlist.remove': 'Remove from wishlist',

    // Cart
    'cart.eyebrow': 'Your cart',
    'cart.color': 'Color',
    'cart.title': 'Shopping Cart',
    'cart.emptyTitle': 'Your cart is empty',
    'cart.emptyDesc': "Looks like you haven't added anything to your cart yet.",
    'cart.continueShopping': 'Continue shopping',
    'cart.summaryTitle': 'Order Summary',
    'cart.subtotal': 'Subtotal',
    'cart.shipping': 'Shipping',
    'cart.total': 'Total',
    'cart.free': 'Free',
    'cart.commander': 'Order now',
    'cart.contactTitle': 'Your contact details',
    'cart.name': 'Name',
    'cart.phone': 'Phone',
    'cart.address': 'Address',
    'cart.send': 'Send order',
    'cart.freeShippingNote': 'Free shipping on orders over $50.',
    'cart.sending': 'Sending your order…',
    'cart.orderSubmitted': 'Order submitted.',
    'cart.orderError': 'Could not submit the order. Please check your connection and try again.',
    'cart.emptyMsg': 'Your cart is empty.',
    'cart.removedFromCart': 'Added',

    // Contact
    'contact.title': 'Contact Us',
    'contact.name': 'Full name',
    'contact.email': 'E-mail',
    'contact.subject': 'Subject',
    'contact.message': 'Message',
    'contact.namePh': 'John Doe',
    'contact.emailPh': 'john@example.com',
    'contact.subjectPh': 'How can we help?',
    'contact.messagePh': 'Write your message here...',
    'contact.send': 'Send message',

    // Footer
    'footer.brandDesc': 'Discover quality products designed for everyday life. Simple, modern and made with you in mind.',
    'footer.shopTitle': 'Shop',
    'footer.allProducts': 'All Products',
    'footer.helpTitle': 'Help',
    'footer.contactUs': 'Contact Us',
    'footer.shippingDelivery': 'Shipping & Delivery',
    'footer.returnsRefunds': 'Returns & Refunds',
    'footer.faq': 'FAQ',
    'footer.companyTitle': 'Company',
    'footer.aboutUs': 'About Us',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms & Conditions',
    'footer.cookies': 'Cookie Policy',
    'footer.newsletterTitle': 'Subscribe to our newsletter',
    'footer.newsletterDesc': 'Get updates about new products and special offers.',
    'footer.emailLabel': 'Email address',
    'footer.emailPlaceholder': 'Your email address',
    'footer.subscribe': 'Subscribe',
    'footer.rights': 'All rights reserved.',
    'footer.securePayments': 'Secure payments',

    // SEO
    'seo.homeTitle': 'Security cameras & smart devices',
    'seo.homeDesc': 'Shop security cameras and smart devices in Morocco. IMOU and Dahua cameras and curated products at wholesale prices.',
    'seo.shopTitle': 'All Products',
    'seo.shopDesc': 'Browse all our products: security cameras, storage drives, computers and accessories.',
    'seo.shopsTitle': 'Shop',
    'seo.shopsDesc': 'All products in one place.',
    'seo.cartTitle': 'Shopping Cart',
    'seo.cartDesc': 'Review the products in your shopping cart before checkout.',
    'seo.contactTitle': 'Contact Us',
    'seo.contactDesc': 'Get in touch with our team.',
    'seo.wishlistTitle': 'Wishlist',
    'seo.wishlistDesc': 'The products you saved to your wishlist.',

    // Not Found
    'notFound.code': '404',
    'notFound.title': 'Page not found',
    'notFound.desc': "Sorry, the page you're looking for doesn't exist or has been moved.",
    'notFound.goHome': 'Back to home',
    'notFound.goShop': 'Browse products',
  },

  fr: {
    //card
    "card.lang": `{\"hello\":\"Bonjour 👋\",\"orderTitle\":\"🛒 *Nouvelle commande*\",\"orderNumber\":\"Commande\",\"product\":\"Produit\",\"quantity\":\"Qt\",\"unitPrice\":\"Prix unitaire\",\"subtotal\":\"Sous-total\",\"shipping\":\"Livraison\",\"free\":\"Gratuit\",\"total\":\"Total\",\"customerDetails\":\"👤 *Détails de la commande*\",\"customerName\":\"Nom\",\"phone\":\"Téléphone\",\"address\":\"Adresse\",\"thankYou\":\"Merci de votre commande! ❤️\"}`,

    // Navigation
    'nav.home': 'Accueil',
    'nav.shop': 'Boutique',
    'nav.categories': 'Catégories',
    'nav.contact': 'Contact',
    'nav.wishlist': 'Liste de souhaits',
    'nav.cart': 'Panier',
    'nav.toggleTheme': 'Changer de thème',
    'nav.openMenu': 'Ouvrir le menu',
    'nav.closeMenu': 'Fermer le menu',
    'nav.language': 'Langue',

    // Common
    'common.sale': 'Promo',
    'common.addToCart': 'Ajouter au panier',
    'common.addedToCart': 'Ajouté ✓',
    'common.outOfStock': 'Rupture de stock',
    'common.inStock': 'En stock',
    'common.reviews': 'avis',
    'common.products': 'produits',
    'common.addToWishlist': 'Ajouter {name} à la liste de souhaits',
    'common.remove': 'Retirer {name}',

    // Home
    'home.heroEyebrow': 'Nouvelle collection',
    'home.heroTitle': 'Conçue pour le quotidien.',
    'home.heroDesc':
      'Découvrez une sélection de caméras de surveillance, d’appareils intelligents et d’accessoires alliant qualité, fiabilité et style moderne.',
    'home.shopNow': 'Acheter maintenant',
    'home.explore': 'Explorer la collection',
    'home.shipTitle': 'Livraison gratuite',
    'home.shipDesc': 'Pour les commandes de plus de $50',
    'home.returnsTitle': 'Retours faciles',
    'home.returnsDesc': 'Retour sous 30 jours',
    'home.paymentTitle': 'Paiement sécurisé',
    'home.paymentDesc': 'Paiement 100% sécurisé',
    'home.supportTitle': 'Service client',
    'home.supportDesc': 'Nous sommes là pour vous aider',
    'home.collEyebrow': 'Notre collection',
    'home.collTitle': 'Produits en vedette',
    'home.collDesc': 'Découvrez quelques-uns de nos produits les plus populaires.',
    'home.viewAll': 'Voir tous les produits',
    'home.bannerEyebrow': 'Essentiels du quotidien',
    'home.bannerTitle': 'Des produits intelligents. Un quotidien meilleur.',
    'home.bannerDesc':
      'Des caméras de surveillance fiables aux accessoires pratiques, découvrez des produits sélectionnés pour s’intégrer naturellement à votre quotidien.',
    'home.browse': 'Parcourir les produits',

    // Shop
    'shop.eyebrow': 'Boutique',
    'shop.title': 'Tous les produits',
    'shop.desc': 'Découvrez nos produits et trouvez exactement ce qu’il vous faut.',
    'shop.searchPlaceholder': 'Rechercher des produits...',
    'shop.searchLabel': 'Rechercher des produits',
    'shop.clearSearch': 'Effacer la recherche',
    'shop.sortBy': 'Trier par',
    'shop.sortFeatured': 'En vedette',
    'shop.sortNewest': 'Nouveautés',
    'shop.sortPriceAsc': 'Prix : croissant',
    'shop.sortPriceDesc': 'Prix : décroissant',
    'shop.sortNameAsc': 'Nom : A → Z',
    'shop.sortNameDesc': 'Nom : Z → A',
    'shop.filters': 'Filtres',
    'shop.showing': '{count} produits affichés',
    'shop.productsCount': '{count} produits',
    'shop.clearFilters': 'Effacer les filtres',
    'shop.categories': 'Catégories',
    'shop.allCategories': 'Tout',
    'shop.price': 'Prix',
    'shop.allPrices': 'Tous les prix',
    'shop.priceUnder500': 'Moins de $500',
    'shop.price500to1000': '$500 - $1,000',
    'shop.price1000plus': 'Plus de $1,000',
    'shop.availability': 'Disponibilité',
    'shop.inStockOnly': 'En stock',
    'shop.noResults': 'Aucun produit trouvé',
    'shop.noResultsHint': 'Essayez de modifier votre recherche ou vos filtres.',
    'shop.prevPage': 'Page précédente',
    'shop.nextPage': 'Page suivante',
    'shop.filtersLabel': 'Filtres des produits',
    'shop.paginationLabel': 'Pagination des produits',

    // Product
    'product.bcHome': 'Accueil',
    'product.bcShop': 'Boutique',
    'product.description': 'Description',
    'product.features': 'Caractéristiques',
    'product.inStockAvail': 'En stock · {count} disponible(s)',
    'product.outOfStock': 'Rupture de stock',
    'product.colors': 'Couleurs',
    'product.quantity': 'Quantité',
    'product.increase': 'Augmenter la quantité',
    'product.decrease': 'Diminuer la quantité',
    'product.wishlist': 'Ajouter à la liste de souhaits',
    'product.whatCustomersSay': 'Ce que disent les clients',
    'product.reviewsCount': '{count} avis',
    'product.reviewsLoading': 'Chargement des avis…',
    'product.reviewsLoadError': 'Échec du chargement des avis.',
    'product.noReviews': 'Aucun avis pour ce produit. Soyez le premier à en laisser un !',
    'product.loginPrompt': 'Veuillez vous connecter avec Google pour ajouter votre avis en toute sécurité :',
    'product.rateLabel': 'Noter',
    'product.reviewPlaceholder': 'Dites-nous ce que vous pensez de ce produit...',
    'product.reviewSuccess': 'Merci ! Votre avis a été envoyé.',
    'product.reviewError': 'Erreur lors de l’envoi de l’avis. Veuillez réessayer.',

    // Wishlist
    'wishlist.eyebrow': 'Votre liste',
    'wishlist.title': 'Liste de souhaits',
    'wishlist.emptyTitle': 'Votre liste de souhaits est vide',
    'wishlist.emptyDesc': "Vous n'avez encore enregistré aucun produit.",
    'wishlist.addToCart': 'Ajouter au panier',
    'wishlist.addedToWishlist': 'Ajouté à la liste de souhaits',
    'wishlist.remove': 'Retirer de la liste de souhaits',

    // Cart
    'cart.eyebrow': 'Votre panier',
    'cart.color': 'Couleur',
    'cart.title': 'Panier',
    'cart.emptyTitle': 'Votre panier est vide',
    'cart.emptyDesc': 'Il semble que vous n’ayez encore rien ajouté à votre panier.',
    'cart.continueShopping': 'Continuer les achats',
    'cart.summaryTitle': 'Récapitulatif',
    'cart.subtotal': 'Sous-total',
    'cart.shipping': 'Livraison',
    'cart.total': 'Total',
    'cart.free': 'Gratuit',
    'cart.commander': 'Commander',
    'cart.contactTitle': 'Vos coordonnées',
    'cart.name': 'Nom',
    'cart.phone': 'Téléphone',
    'cart.address': 'Adresse',
    'cart.send': 'Envoyer la commande',
    'cart.freeShippingNote': 'Livraison gratuite pour les commandes de plus de $50.',
    'cart.sending': 'Envoi de votre commande…',
    'cart.orderSubmitted': 'Commande envoyée. Ouverture de WhatsApp…',
    'cart.orderError': 'Impossible d’envoyer la commande. Vérifiez votre connexion et réessayez.',
    'cart.emptyMsg': 'Votre panier est vide.',
    'cart.removedFromCart': 'Ajouté',

    // Contact
    'contact.title': 'Contactez-nous',
    'contact.name': 'Nom complet',
    'contact.email': 'E-mail',
    'contact.subject': 'Sujet',
    'contact.message': 'Message',
    'contact.namePh': 'John Doe',
    'contact.emailPh': 'john@example.com',
    'contact.subjectPh': 'Comment pouvons-nous vous aider ?',
    'contact.messagePh': 'Écrivez votre message ici...',
    'contact.send': 'Envoyer le message',

    // Footer
    'footer.brandDesc': 'Découvrez des produits de qualité conçus pour le quotidien. Simples, modernes et pensés pour vous.',
    'footer.shopTitle': 'Boutique',
    'footer.allProducts': 'Tous les produits',
    'footer.helpTitle': 'Aide',
    'footer.contactUs': 'Contactez-nous',
    'footer.shippingDelivery': 'Livraison',
    'footer.returnsRefunds': 'Retours et remboursements',
    'footer.faq': 'FAQ',
    'footer.companyTitle': 'Entreprise',
    'footer.aboutUs': 'À propos',
    'footer.privacy': 'Politique de confidentialité',
    'footer.terms': 'Conditions générales',
    'footer.cookies': 'Politique de cookies',
    'footer.newsletterTitle': 'Abonnez-vous à notre newsletter',
    'footer.newsletterDesc': 'Recevez des mises à jour sur les nouveaux produits et les offres spéciales.',
    'footer.emailLabel': 'Adresse e-mail',
    'footer.emailPlaceholder': 'Votre adresse e-mail',
    'footer.subscribe': 'S’abonner',
    'footer.rights': 'Tous droits réservés.',
    'footer.securePayments': 'Paiements sécurisés',

    // SEO
    'seo.homeTitle': 'Caméras de surveillance et appareils intelligents',
    'seo.homeDesc': 'Boutique de caméras de surveillance et d’appareils intelligents au Maroc. Caméras IMOU et Dahua et produits sélectionnés à prix de gros.',
    'seo.shopTitle': 'Tous les produits',
    'seo.shopDesc': 'Parcourez tous nos produits : caméras de surveillance, disques de stockage, ordinateurs et accessoires.',
    'seo.shopsTitle': 'Boutique',
    'seo.shopsDesc': 'Tous les produits au même endroit.',
    'seo.cartTitle': 'Panier',
    'seo.cartDesc': 'Vérifiez les produits de votre panier avant de commander.',
    'seo.contactTitle': 'Contactez-nous',
    'seo.contactDesc': 'Contactez notre équipe.',
    'seo.wishlistTitle': 'Liste de souhaits',
    'seo.wishlistDesc': 'Les produits que vous avez enregistrés dans votre liste de souhaits.',

    // Not Found
    'notFound.code': '404',
    'notFound.title': 'Page introuvable',
    'notFound.desc': "Désolé, la page que vous recherchez n'existe pas ou a été déplacée.",
    'notFound.goHome': 'Retour à l’accueil',
    'notFound.goShop': 'Parcourir les produits',
  },
} as const;

// ---
// import { getLangFromUrl, useTranslations, getDirection } from '../i18n/utils';
// import { languages } from '../i18n/ui';

// interface Props {
//   title: string;
// }

// const { title } = Astro.props;
// const currentLang = getLangFromUrl(Astro.url);
// const t = useTranslations(currentLang);
// const dir = getDirection(currentLang);
// ---

// <!doctype html>
// <html lang={currentLang} dir={dir}>
//   <head>
//     <meta charset="UTF-8" />
//     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//     <title>{title}</title>
//     <style>
//       body { font-family: system-ui, sans-serif; padding: 2rem; max-width: 800px; margin: 0 auto; }
//       nav { display: flex; gap: 1rem; margin-bottom: 2rem; align-items: center; }
//       .switcher { margin-inline-start: auto; display: flex; gap: 0.5rem; }
//     </style>
//   </head>
//   <body>
//     <header>
//       <nav>
//         <a href={currentLang === 'ar' ? '/' : `/${currentLang}/`}>{t('nav.home')}</a>
//         <a href={currentLang === 'ar' ? '/about' : `/${currentLang}/about`}>{t('nav.about')}</a>

//         <!-- مبدّل اللغات Switcher -->
//         <div class="switcher">
//           {Object.entries(languages).map(([lang, { name }]) => (
//             <a href={lang === 'ar' ? '/' : `/${lang}/`}>[{name}]</a>
//           ))}
//         </div>
//       </nav>
//     </header>

//     <main>
//       <slot />
//     </main>
//   </body>
// </html>