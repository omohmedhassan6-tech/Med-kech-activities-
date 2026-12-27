export type LanguageCode = 'ar' | 'fr' | 'en' | 'es' | 'de';

export type ActivityCategory = 'all' | 'quad' | 'buggy' | 'camel';

export interface ActivityItem {
  id: string;
  title: string;
  priceEur: number;
  category: Exclude<ActivityCategory, 'all'>;
  image: string;
  featured?: boolean;
  capacityKey: 'cap_1_rider' | 'cap_2_riders' | 'cap_2_seats';
  terrainKey: 'terrain_palmeraie' | 'terrain_agafay' | 'terrain_canyon';
  indexLabel: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_desert_expedition_1796316446684.jpg';

export const AGENCY_CONTACT = {
  heroUrl: HERO_IMAGE,
  whatsappNumber: '212764465459',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61596848266136',
  instagramUrl: 'https://www.instagram.com/med_kech_activites?knvt=MWJ6OW1oZzV1cW5h',
};

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'buggy-1000cc',
    title: 'Buggy 1000cc',
    priceEur: 75,
    category: 'buggy',
    image: '/src/assets/images/activity_buggy_1000_1796316448644.jpg',
    featured: true,
    capacityKey: 'cap_2_seats',
    terrainKey: 'terrain_agafay',
    indexLabel: '01',
  },
  {
    id: 'buggy-550cc',
    title: 'Buggy 550cc',
    priceEur: 50,
    category: 'buggy',
    image: '/src/assets/images/activity_buggy_550_1796316448752.jpg',
    featured: true,
    capacityKey: 'cap_2_seats',
    terrainKey: 'terrain_canyon',
    indexLabel: '02',
  },
  {
    id: 'quad-simple',
    title: 'Quad simple',
    priceEur: 20,
    category: 'quad',
    image: '/src/assets/images/activity_quad_simple_1796316447183.jpg',
    capacityKey: 'cap_1_rider',
    terrainKey: 'terrain_palmeraie',
    indexLabel: '03',
  },
  {
    id: 'quad-double',
    title: 'Quad double',
    priceEur: 25,
    category: 'quad',
    image: '/src/assets/images/activity_quad_double_1796316446682.jpg',
    capacityKey: 'cap_2_riders',
    terrainKey: 'terrain_palmeraie',
    indexLabel: '04',
  },
  {
    id: 'dromadaire',
    title: 'Dromadaire',
    priceEur: 10,
    category: 'camel',
    image: '/src/assets/images/activity_dromadaire_1796316447090.jpg',
    capacityKey: 'cap_1_rider',
    terrainKey: 'terrain_agafay',
    indexLabel: '05',
  },
];

export interface TranslationDictionary {
  langLabel: string;
  navActivities: string;
  navExperience: string;
  navBooking: string;
  heroLocation: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  statToursCount: string;
  statToursLabel: string;
  statPriceRange: string;
  statPriceLabel: string;
  statSchedule: string;
  statScheduleLabel: string;
  sectionActivitiesKicker: string;
  sectionActivitiesTitle: string;
  sectionActivitiesDesc: string;
  filterAll: string;
  filterQuad: string;
  filterBuggy: string;
  filterCamel: string;
  cap_1_rider: string;
  cap_2_riders: string;
  cap_2_seats: string;
  terrain_palmeraie: string;
  terrain_agafay: string;
  terrain_canyon: string;
  unitPriceLabel: string;
  selectActivityBtn: string;
  selectedActivityBtn: string;
  descriptions: Record<string, string>;
  includedShort: Record<string, string>;
  sectionExpKicker: string;
  sectionExpTitle: string;
  expItems: Array<{ num: string; title: string; body: string }>;
  sectionBookingKicker: string;
  sectionBookingTitle: string;
  sectionBookingDesc: string;
  formTitle: string;
  formSubtitle: string;
  labelName: string;
  placeholderName: string;
  labelActivity: string;
  labelDate: string;
  labelGuests: string;
  labelNotes: string;
  placeholderNotes: string;
  selectedRateSummary: string;
  submitFormBtn: string;
  validationNameError: string;
  validationDateError: string;
  readyPanelTitle: string;
  readyPanelDesc: string;
  openWhatsappBtn: string;
  copyDetailsBtn: string;
  copiedLabel: string;
  editFormBtn: string;
  socialTitle: string;
  socialSubtitle: string;
  waTitle: string;
  waSubtitle: string;
  fbTitle: string;
  fbSubtitle: string;
  igTitle: string;
  igSubtitle: string;
  hoursTitle: string;
  hoursValue: string;
  locationTitle: string;
  locationValue: string;
  footerTagline: string;
  footerRights: string;
  waMessageHeader: string;
  waFieldName: string;
  waFieldActivity: string;
  waFieldDate: string;
  waFieldGuests: string;
  waFieldNotes: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  ar: {
    langLabel: 'العربية',
    navActivities: 'الأنشطة والأسعار',
    navExperience: 'مميزات الرحلة',
    navBooking: 'الحجز',
    heroLocation: 'مراكش · صحراء أكفاي والنخيل',
    heroTitle: 'مغامرات الصحراء في مراكش مع Med kech activités',
    heroSubtitle:
      'جولات منتظمة بالدراجات الرباعية، سيارات البوغي القوية، وركوب الجمال عبر المسارات الطبيعية بأثمنة رمزية واضحة ومعدات سلامة متكاملة.',
    heroCtaPrimary: 'استكشف الأنشطة والأسعار',
    heroCtaSecondary: 'احجز مكانك الآن',
    statToursCount: '05',
    statToursLabel: 'أنشطة سياحية يومية',
    statPriceRange: '10€ – 75€',
    statPriceLabel: 'أثمنة رمزية وشفافة',
    statSchedule: '08:30 – 19:30',
    statScheduleLabel: 'انطلاقات يومية مرنة',
    sectionActivitiesKicker: 'البرامج والأسعار',
    sectionActivitiesTitle: 'اختر مغامرتك في قلب الطبيعة',
    sectionActivitiesDesc:
      'خمس تجارب مختارة بعناية تناسب الأفراد والأزواج والعائلات، تشمل الخوذة والنظارات الواقية ومرافقة مرشدين محترفين.',
    filterAll: 'جميع الأنشطة',
    filterQuad: 'دراجات كواد',
    filterBuggy: 'سيارات بوغي',
    filterCamel: 'ركوب الجمال',
    cap_1_rider: 'سائق واحد',
    cap_2_riders: 'شخصان',
    cap_2_seats: 'مقعدان',
    terrain_palmeraie: 'واحة النخيل والمسارات الرملية',
    terrain_agafay: 'هضاب صحراء أكفاي',
    terrain_canyon: 'المسالك الصخرية والأودية',
    unitPriceLabel: 'الثمن الرمزي',
    selectActivityBtn: 'اختيار وحجز',
    selectedActivityBtn: 'محدد للحجز',
    descriptions: {
      'buggy-1000cc':
        'أعلى مستويات القوة والثبات على متن سيارة بوغي 1000cc المخصصة للمسارات الصحراوية الواسعة وعشاق السرعة.',
      'buggy-550cc':
        'قيادة سلسة ومريحة بسيارة بوغي 550cc بمقعدين، مثالية لاستكشاف المسالك الجبلية والصحراوية بأمان تام.',
      'quad-simple':
        'جولة فردية حماسية على دراجة رباعية الدفع عبر مسارات واحة النخيل والتلال الرملية برفقة مرشد محلي.',
      'quad-double':
        'شارك متعة القيادة لشخصين على نفس الدراجة الرباعية في جولة ممتعة وسط المناظر الطبيعية الخلابة.',
      dromadaire:
        'تجربة هادئة وأصيلة لركوب الجمال عبر الكثبان والهضاب الصحراوية مع وقفات للتصوير والاستمتاع بالغروب.',
    },
    includedShort: {
      'buggy-1000cc': 'خوذة · نظارات · مرشد مرافق · توقف للشاي',
      'buggy-550cc': 'خوذة · نظارات · مرشد مرافق · حزام أمان',
      'quad-simple': 'خوذة · نظارات · شرح القيادة · مرشد',
      'quad-double': 'خوذتان · نظارات · مرشد مرافق',
      dromadaire: 'مرافقة مرشد · لباس تقليدي · وقفة تصوير',
    },
    sectionExpKicker: 'معايير التنظيم',
    sectionExpTitle: 'جولات منظمة بعناية من الانطلاق حتى العودة',
    expItems: [
      {
        num: '01.',
        title: 'تجهيزات السلامة والجاهزية',
        body: 'يخضع كل كواد وبوغي لفحص ميكانيكي دوري، مع توفير خوذات ونظارات واقية وتوجيه عملي قبل بداية المسار.',
      },
      {
        num: '02.',
        title: 'مرشدون محليون بخبرة ميدانية',
        body: 'يرافقكم فريق متمرس يعرف خبايا مسارات مراكش وأكفاي لضمان وتيرة قيادة آمنة وممتعة لجميع المستويات.',
      },
      {
        num: '03.',
        title: 'حجز مباشر بدون تعقيدات',
        body: 'أثمنة رمزية محددة مسبقاً وتواصل فوري عبر واتساب أو فيسبوك أو إنستغرام لتأكيد موعد الانطلاق.',
      },
    ],
    sectionBookingKicker: 'الحجز والتواصل',
    sectionBookingTitle: 'احجز نشاطك مباشرة',
    sectionBookingDesc:
      'جهّز تفاصيل حجزك لإرسالها مباشرة عبر واتساب، أو تواصل معنا فوراً عبر صفحاتنا الرسمية على فيسبوك وإنستغرام.',
    formTitle: 'تفاصيل طلب الحجز',
    formSubtitle: 'املأ المعلومات التالية وسنُعد لك رسالة حجز جاهزة للإرسال عبر واتساب.',
    labelName: 'الاسم الكامل',
    placeholderName: 'مثال: محمد العلمي',
    labelActivity: 'النشاط المطلوب',
    labelDate: 'تاريخ النشاط',
    labelGuests: 'عدد الأشخاص',
    labelNotes: 'ملاحظات إضافية (اختياري)',
    placeholderNotes: 'اسم الفندق أو الرياض، أو التوقيت المفضل (صباحاً / مساءً)',
    selectedRateSummary: 'التعريفة الرمزية للنشاط المحدد',
    submitFormBtn: 'تجهيز طلب الحجز عبر واتساب',
    validationNameError: 'يرجى إدخال الاسم الكامل للمتابعة.',
    validationDateError: 'يرجى اختيار تاريخ صحيح للجولة.',
    readyPanelTitle: 'طلبك جاهز للإرسال عبر واتساب',
    readyPanelDesc: 'اضغط على الزر أدناه لفتح المحادثة وإرسال تفاصيل حجزك مباشرة لفريقنا:',
    openWhatsappBtn: 'فتح واتساب وإرسال الحجز',
    copyDetailsBtn: 'نسخ نص الحجز',
    copiedLabel: 'تم النسخ',
    editFormBtn: 'تعديل البيانات',
    socialTitle: 'الحجز عبر منصات التواصل',
    socialSubtitle: 'اختر الوسيلة الأنسب لك للاستفسار أو تأكيد الحجز مباشرة:',
    waTitle: 'واتساب (WhatsApp)',
    waSubtitle: 'رد سريع وتأكيد فوري لموعد الجولة',
    fbTitle: 'فيسبوك (Facebook)',
    fbSubtitle: 'راسلنا مباشرة عبر صفحتنا على فيسبوك',
    igTitle: 'إنستغرام (Instagram)',
    igSubtitle: 'شاهد صور الجولات واحجز عبر الرسائل',
    hoursTitle: 'أوقات العمل',
    hoursValue: 'يومياً من 08:30 إلى 19:30',
    locationTitle: 'نقطة الانطلاق',
    locationValue: 'مراكش، المغرب · واحة النخيل وصحراء أكفاي',
    footerTagline: 'أنشطة ومغامرات سياحية في مراكش بأثمنة رمزية.',
    footerRights: '© 2026 Med kech activités. جميع الحقوق محفوظة.',
    waMessageHeader: 'مرحباً Med kech activités، أرغب في حجز نشاط:',
    waFieldName: 'الاسم',
    waFieldActivity: 'النشاط',
    waFieldDate: 'التاريخ',
    waFieldGuests: 'عدد الأشخاص',
    waFieldNotes: 'ملاحظات',
  },
  fr: {
    langLabel: 'Français',
    navActivities: 'Activités & Tarifs',
    navExperience: 'Organisation',
    navBooking: 'Réservation',
    heroLocation: 'Marrakech · Désert d’Agafay & Palmeraie',
    heroTitle: 'Excursions dans le désert de Marrakech avec Med kech activités',
    heroSubtitle:
      'Des sorties encadrées en Quad, Buggy et Dromadaire à travers les pistes de Marrakech à des tarifs accessibles, avec équipement de sécurité inclus.',
    heroCtaPrimary: 'Voir les activités & tarifs',
    heroCtaSecondary: 'Réserver maintenant',
    statToursCount: '05',
    statToursLabel: 'Activités quotidiennes',
    statPriceRange: '10€ – 75€',
    statPriceLabel: 'Tarifs clairs & accessibles',
    statSchedule: '08:30 – 19:30',
    statScheduleLabel: 'Départs flexibles chaque jour',
    sectionActivitiesKicker: 'Activités & Tarifs',
    sectionActivitiesTitle: 'Choisissez votre sortie en plein air',
    sectionActivitiesDesc:
      'Cinq formules adaptées aux voyageurs solo, couples et familles, incluant casques, lunettes et accompagnement par un guide local.',
    filterAll: 'Toutes',
    filterQuad: 'Quads',
    filterBuggy: 'Buggies',
    filterCamel: 'Dromadaire',
    cap_1_rider: '1 personne',
    cap_2_riders: '2 personnes',
    cap_2_seats: '2 places',
    terrain_palmeraie: 'Palmeraie & pistes sableuses',
    terrain_agafay: 'Dunes et reliefs d’Agafay',
    terrain_canyon: 'Pistes rocheuses & canyons',
    unitPriceLabel: 'Tarif symbolique',
    selectActivityBtn: 'Sélectionner',
    selectedActivityBtn: 'Sélectionné',
    descriptions: {
      'buggy-1000cc':
        'Puissance maximale et tenue de route sportive à bord du Buggy 1000cc sur les grandes pistes désertiques.',
      'buggy-550cc':
        'Conduite souple et sécurisée en Buggy 550cc biplace, idéal pour explorer les reliefs et oueds autour de Marrakech.',
      'quad-simple':
        'Parcours individuel en quad à travers la Palmeraie et les sentiers désertiques avec briefing et guide dédié.',
      'quad-double':
        'Partagez l’aventure à deux sur le même quad lors d’une sortie conviviale au cœur des paysages marocains.',
      dromadaire:
        'Balade calme et authentique à dos de dromadaire avec pauses photos face aux collines au lever ou coucher du soleil.',
    },
    includedShort: {
      'buggy-1000cc': 'Casque · Lunettes · Guide · Pause thé',
      'buggy-550cc': 'Casque · Lunettes · Guide · Harnais',
      'quad-simple': 'Casque · Lunettes · Briefing · Guide',
      'quad-double': '2 Casques · Lunettes · Guide',
      dromadaire: 'Guide local · Tenue traditionnelle · Arrêt photo',
    },
    sectionExpKicker: 'Qualité & Sécurité',
    sectionExpTitle: 'Chaque sortie est préparée avec soin',
    expItems: [
      {
        num: '01.',
        title: 'Flotte entretenue & équipement complet',
        body: 'Chaque quad et buggy est vérifié avant le départ. Casques, charlottes et lunettes sont fournis avec prise en main guidée.',
      },
      {
        num: '02.',
        title: 'Guides locaux expérimentés',
        body: 'Nos guides connaissent parfaitement les pistes de la Palmeraie et d’Agafay pour adapter le rythme à votre niveau.',
      },
      {
        num: '03.',
        title: 'Réservation directe sans intermédiaire',
        body: 'Tarifs transparents annoncés à l’avance et confirmation rapide via WhatsApp, Facebook ou Instagram.',
      },
    ],
    sectionBookingKicker: 'Réservation Directe',
    sectionBookingTitle: 'Réservez votre activité',
    sectionBookingDesc:
      'Préparez votre demande de réservation pour l’envoyer sur WhatsApp, ou contactez-nous directement sur Facebook et Instagram.',
    formTitle: 'Détails de votre réservation',
    formSubtitle: 'Renseignez vos choix pour générer votre message de confirmation WhatsApp.',
    labelName: 'Nom complet',
    placeholderName: 'Ex : Karim Bennani',
    labelActivity: 'Activité souhaitée',
    labelDate: 'Date de la sortie',
    labelGuests: 'Nombre de participants',
    labelNotes: 'Précisions complémentaires (optionnel)',
    placeholderNotes: 'Nom de votre hôtel/riad ou créneau préféré (matin / après-midi)',
    selectedRateSummary: 'Tarif de l’activité choisie',
    submitFormBtn: 'Préparer la réservation WhatsApp',
    validationNameError: 'Veuillez saisir votre nom complet.',
    validationDateError: 'Veuillez choisir une date valide.',
    readyPanelTitle: 'Votre message WhatsApp est prêt',
    readyPanelDesc: 'Cliquez ci-dessous pour ouvrir WhatsApp et envoyer directement votre réservation :',
    openWhatsappBtn: 'Ouvrir WhatsApp et envoyer',
    copyDetailsBtn: 'Copier le message',
    copiedLabel: 'Copié',
    editFormBtn: 'Modifier les détails',
    socialTitle: 'Réseaux & Contact Direct',
    socialSubtitle: 'Réservez ou posez vos questions sur la plateforme de votre choix :',
    waTitle: 'WhatsApp',
    waSubtitle: 'Réponse directe et confirmation rapide',
    fbTitle: 'Facebook',
    fbSubtitle: 'Écrivez-nous via notre page Facebook',
    igTitle: 'Instagram',
    igSubtitle: 'Découvrez nos sorties et réservez par DM',
    hoursTitle: 'Horaires',
    hoursValue: 'Tous les jours · 08:30 – 19:30',
    locationTitle: 'Zone d’activité',
    locationValue: 'Marrakech, Maroc · Palmeraie & Agafay',
    footerTagline: 'Activités et excursions touristiques à Marrakech à prix accessibles.',
    footerRights: '© 2026 Med kech activités. Tous droits réservés.',
    waMessageHeader: 'Bonjour Med kech activités, je souhaite réserver une activité :',
    waFieldName: 'Nom',
    waFieldActivity: 'Activité',
    waFieldDate: 'Date',
    waFieldGuests: 'Participants',
    waFieldNotes: 'Notes',
  },
  en: {
    langLabel: 'English',
    navActivities: 'Activities & Rates',
    navExperience: 'How It Works',
    navBooking: 'Book Now',
    heroLocation: 'Marrakech · Agafay Desert & Palmeraie',
    heroTitle: 'Marrakech Desert Adventures with Med kech activités',
    heroSubtitle:
      'Guided Quad, Buggy, and Camel excursions across Marrakech desert trails at clear, affordable rates with full safety gear included.',
    heroCtaPrimary: 'View Activities & Rates',
    heroCtaSecondary: 'Book Your Spot',
    statToursCount: '05',
    statToursLabel: 'Curated Daily Tours',
    statPriceRange: '10€ – 75€',
    statPriceLabel: 'Clear Symbolic Rates',
    statSchedule: '08:30 – 19:30',
    statScheduleLabel: 'Flexible Daily Departures',
    sectionActivitiesKicker: 'Tours & Pricing',
    sectionActivitiesTitle: 'Choose Your Outdoor Excursion',
    sectionActivitiesDesc:
      'Five carefully organized tours for solo riders, couples, and families—complete with helmets, goggles, and an experienced local guide.',
    filterAll: 'All Tours',
    filterQuad: 'Quads',
    filterBuggy: 'Buggies',
    filterCamel: 'Camel Ride',
    cap_1_rider: '1 Rider',
    cap_2_riders: '2 Riders',
    cap_2_seats: '2 Seats',
    terrain_palmeraie: 'Palmeraie & sandy tracks',
    terrain_agafay: 'Agafay desert ridges',
    terrain_canyon: 'Rocky canyon trails',
    unitPriceLabel: 'Symbolic Rate',
    selectActivityBtn: 'Select & Book',
    selectedActivityBtn: 'Selected',
    descriptions: {
      'buggy-1000cc':
        'High-output 1000cc sport buggy built for wide desert plains, fast acceleration, and thrilling off-road handling.',
      'buggy-550cc':
        'Smooth, stable two-seat 550cc buggy experience tailored for exploring rocky valleys and desert plateaus safely.',
      'quad-simple':
        'Exciting solo ATV quad ride through palm oases and scenic dirt tracks with a dedicated local guide.',
      'quad-double':
        'Share a two-rider touring quad across Marrakech’s desert trails and scenic viewpoints.',
      dromadaire:
        'A calm, traditional dromedary camel trek across sunlit ridges with photo stops at morning or sunset.',
    },
    includedShort: {
      'buggy-1000cc': 'Helmet · Goggles · Local Guide · Tea Stop',
      'buggy-550cc': 'Helmet · Goggles · Local Guide · Harness',
      'quad-simple': 'Helmet · Goggles · Safety Briefing · Guide',
      'quad-double': '2 Helmets · Goggles · Local Guide',
      dromadaire: 'Local Guide · Traditional Scarf · Photo Stop',
    },
    sectionExpKicker: 'Tour Standards',
    sectionExpTitle: 'Organized from Briefing to Return',
    expItems: [
      {
        num: '01.',
        title: 'Inspected Fleet & Safety Gear',
        body: 'Every quad and buggy undergoes regular mechanical checks. Helmets, goggles, and a clear pre-ride briefing are always included.',
      },
      {
        num: '02.',
        title: 'Experienced Local Guides',
        body: 'Our guides know the Palmeraie and Agafay routes intimately and adjust the pace to match beginners and seasoned riders alike.',
      },
      {
        num: '03.',
        title: 'Direct Booking, Zero Middlemen',
        body: 'Transparent rates listed upfront and instant communication via WhatsApp, Facebook, or Instagram.',
      },
    ],
    sectionBookingKicker: 'Reservations',
    sectionBookingTitle: 'Reserve Your Excursion',
    sectionBookingDesc:
      'Prepare your booking details to send directly via WhatsApp, or message us anytime on Facebook or Instagram.',
    formTitle: 'Reservation Request',
    formSubtitle: 'Fill in your trip details to generate a ready-to-send WhatsApp booking message.',
    labelName: 'Full Name',
    placeholderName: 'e.g. Sarah Martin',
    labelActivity: 'Select Activity',
    labelDate: 'Preferred Date',
    labelGuests: 'Number of Guests',
    labelNotes: 'Additional Notes (Optional)',
    placeholderNotes: 'Hotel or riad name, or preferred departure time (morning / sunset)',
    selectedRateSummary: 'Selected Activity Rate',
    submitFormBtn: 'Prepare WhatsApp Booking',
    validationNameError: 'Please enter your full name.',
    validationDateError: 'Please choose a valid tour date.',
    readyPanelTitle: 'Your WhatsApp Booking Is Ready',
    readyPanelDesc: 'Click below to open WhatsApp with your pre-filled reservation details:',
    openWhatsappBtn: 'Open WhatsApp & Send',
    copyDetailsBtn: 'Copy Message',
    copiedLabel: 'Copied',
    editFormBtn: 'Edit Details',
    socialTitle: 'Direct Social Channels',
    socialSubtitle: 'Message us directly on your preferred platform to confirm availability:',
    waTitle: 'WhatsApp',
    waSubtitle: 'Direct chat and fast confirmation',
    fbTitle: 'Facebook',
    fbSubtitle: 'Message us on our Facebook page',
    igTitle: 'Instagram',
    igSubtitle: 'Browse our tours and book via DM',
    hoursTitle: 'Operating Hours',
    hoursValue: 'Daily · 08:30 – 19:30',
    locationTitle: 'Departure Area',
    locationValue: 'Marrakech, Morocco · Palmeraie & Agafay',
    footerTagline: 'Marrakech desert tours and outdoor excursions at accessible rates.',
    footerRights: '© 2026 Med kech activités. All rights reserved.',
    waMessageHeader: 'Hello Med kech activités, I would like to book an excursion:',
    waFieldName: 'Name',
    waFieldActivity: 'Activity',
    waFieldDate: 'Date',
    waFieldGuests: 'Guests',
    waFieldNotes: 'Notes',
  },
  es: {
    langLabel: 'Español',
    navActivities: 'Actividades y Precios',
    navExperience: 'Organización',
    navBooking: 'Reservar',
    heroLocation: 'Marrakech · Desierto de Agafay y Palmeral',
    heroTitle: 'Aventuras en el desierto de Marrakech con Med kech activités',
    heroSubtitle:
      'Excursiones guiadas en Quad, Buggy y Dromedario por las pistas de Marrakech a precios simbólicos y con equipo de seguridad completo.',
    heroCtaPrimary: 'Ver actividades y precios',
    heroCtaSecondary: 'Reservar ahora',
    statToursCount: '05',
    statToursLabel: 'Actividades diarias',
    statPriceRange: '10€ – 75€',
    statPriceLabel: 'Tarifas claras y accesibles',
    statSchedule: '08:30 – 19:30',
    statScheduleLabel: 'Salidas flexibles cada día',
    sectionActivitiesKicker: 'Rutas y Tarifas',
    sectionActivitiesTitle: 'Elige tu aventura al aire libre',
    sectionActivitiesDesc:
      'Cinco experiencias diseñadas para viajeros individuales, parejas y familias, con casco, gafas protectoras y guía local incluidos.',
    filterAll: 'Todas',
    filterQuad: 'Quads',
    filterBuggy: 'Buggies',
    filterCamel: 'Dromedario',
    cap_1_rider: '1 persona',
    cap_2_riders: '2 personas',
    cap_2_seats: '2 plazas',
    terrain_palmeraie: 'Palmeral y pistas de arena',
    terrain_agafay: 'Colinas del desierto de Agafay',
    terrain_canyon: 'Cañones y pistas rocosas',
    unitPriceLabel: 'Precio simbólico',
    selectActivityBtn: 'Seleccionar',
    selectedActivityBtn: 'Seleccionado',
    descriptions: {
      'buggy-1000cc':
        'Máxima potencia y rendimiento deportivo en el Buggy 1000cc para recorrer amplias llanuras desérticas.',
      'buggy-550cc':
        'Conducción cómoda y estable en Buggy 550cc biplaza, ideal para descubrir los cañones y senderos cercanos a Marrakech.',
      'quad-simple':
        'Ruta individual en quad por los senderos del Palmeral y caminos de tierra acompañado por un guía experto.',
      'quad-double':
        'Comparte el recorrido para dos personas en un mismo quad disfrutando del paisaje natural.',
      dromadaire:
        'Paseo tranquilo y tradicional en dromedario con paradas panorámicas para fotografiar el atardecer o la mañana.',
    },
    includedShort: {
      'buggy-1000cc': 'Casco · Gafas · Guía · Pausa té',
      'buggy-550cc': 'Casco · Gafas · Guía · Arnés',
      'quad-simple': 'Casco · Gafas · Briefing · Guía',
      'quad-double': '2 Cascos · Gafas · Guía',
      dromadaire: 'Guía local · Pañuelo tradicional · Parada foto',
    },
    sectionExpKicker: 'Estándares de Ruta',
    sectionExpTitle: 'Excursiones cuidadas de principio a fin',
    expItems: [
      {
        num: '01.',
        title: 'Flota revisada y equipamiento completo',
        body: 'Cada quad y buggy pasa controles mecánicos periódicos. Incluimos casco, gafas e instrucciones previas a la salida.',
      },
      {
        num: '02.',
        title: 'Guías locales con experiencia',
        body: 'Nuestros guías conocen cada pista del Palmeral y Agafay y adaptan el ritmo tanto a principiantes como a expertos.',
      },
      {
        num: '03.',
        title: 'Reserva directa sin intermediarios',
        body: 'Precios transparentes desde el inicio y confirmación rápida por WhatsApp, Facebook o Instagram.',
      },
    ],
    sectionBookingKicker: 'Reservas',
    sectionBookingTitle: 'Reserva tu plaza ahora',
    sectionBookingDesc:
      'Prepara los datos de tu excursión para enviarlos por WhatsApp o escríbenos directamente en Facebook e Instagram.',
    formTitle: 'Solicitud de reserva',
    formSubtitle: 'Completa estos datos para generar tu mensaje de reserva listo para WhatsApp.',
    labelName: 'Nombre completo',
    placeholderName: 'Ej. Carlos López',
    labelActivity: 'Elige la actividad',
    labelDate: 'Fecha preferida',
    labelGuests: 'Número de personas',
    labelNotes: 'Notas adicionales (opcional)',
    placeholderNotes: 'Nombre del hotel/riad u horario preferido (mañana / atardecer)',
    selectedRateSummary: 'Tarifa de la actividad elegida',
    submitFormBtn: 'Preparar reserva en WhatsApp',
    validationNameError: 'Por favor, introduce tu nombre completo.',
    validationDateError: 'Por favor, selecciona una fecha válida.',
    readyPanelTitle: 'Tu reserva de WhatsApp está lista',
    readyPanelDesc: 'Pulsa el botón para abrir WhatsApp con todos los detalles rellenados:',
    openWhatsappBtn: 'Abrir WhatsApp y enviar',
    copyDetailsBtn: 'Copiar mensaje',
    copiedLabel: 'Copiado',
    editFormBtn: 'Editar datos',
    socialTitle: 'Canales de Reserva Directa',
    socialSubtitle: 'Contáctanos en tu red social favorita para consultar disponibilidad:',
    waTitle: 'WhatsApp',
    waSubtitle: 'Chat directo y confirmación rápida',
    fbTitle: 'Facebook',
    fbSubtitle: 'Escríbenos a través de nuestra página',
    igTitle: 'Instagram',
    igSubtitle: 'Descubre nuestras rutas y reserva por DM',
    hoursTitle: 'Horario',
    hoursValue: 'Todos los días · 08:30 – 19:30',
    locationTitle: 'Zona de salida',
    locationValue: 'Marrakech, Marruecos · Palmeral y Agafay',
    footerTagline: 'Actividades y excursiones turísticas en Marrakech a precios simbólicos.',
    footerRights: '© 2026 Med kech activités. Todos los derechos reservados.',
    waMessageHeader: 'Hola Med kech activités, me gustaría reservar una actividad:',
    waFieldName: 'Nombre',
    waFieldActivity: 'Actividad',
    waFieldDate: 'Fecha',
    waFieldGuests: 'Personas',
    waFieldNotes: 'Notas',
  },
  de: {
    langLabel: 'Deutsch',
    navActivities: 'Aktivitäten & Preise',
    navExperience: 'Ablauf',
    navBooking: 'Buchen',
    heroLocation: 'Marrakesch · Agafay-Wüste & Palmeraie',
    heroTitle: 'Wüstenabenteuer in Marrakesch mit Med kech activités',
    heroSubtitle:
      'Geführte Quad-, Buggy- und Kameltouren durch die Landschaften rund um Marrakesch zu klaren, fairen Preisen inklusive Sicherheitsausrüstung.',
    heroCtaPrimary: 'Aktivitäten & Preise ansehen',
    heroCtaSecondary: 'Jetzt reservieren',
    statToursCount: '05',
    statToursLabel: 'Tägliche Touren',
    statPriceRange: '10€ – 75€',
    statPriceLabel: 'Transparente Preise',
    statSchedule: '08:30 – 19:30',
    statScheduleLabel: 'Tägliche Abfahrtszeiten',
    sectionActivitiesKicker: 'Touren & Preise',
    sectionActivitiesTitle: 'Wählen Sie Ihr Outdoor-Erlebnis',
    sectionActivitiesDesc:
      'Fünf ausgewählte Touren für Alleinfahrer, Paare und Familien – inklusive Helm, Schutzbrille und ortskundigem Guide.',
    filterAll: 'Alle',
    filterQuad: 'Quads',
    filterBuggy: 'Buggys',
    filterCamel: 'Kamelritt',
    cap_1_rider: '1 Fahrer',
    cap_2_riders: '2 Personen',
    cap_2_seats: '2 Sitze',
    terrain_palmeraie: 'Palmeraie & Sandpisten',
    terrain_agafay: 'Agafay-Wüstenhügel',
    terrain_canyon: 'Felsige Canyon-Pfade',
    unitPriceLabel: 'Aktionspreis',
    selectActivityBtn: 'Auswählen',
    selectedActivityBtn: 'Ausgewählt',
    descriptions: {
      'buggy-1000cc':
        'Maximale Leistung und sportliche Dynamik im 1000cc-Buggy über weite Wüstenebenen.',
      'buggy-550cc':
        'Komfortable und sichere Fahrt im Zweisitzer-Buggy 550cc durch felsige Täler und Wüstenpfade.',
      'quad-simple':
        'Abwechslungsreiche Solo-Quad-Tour durch die Palmeraie und Staubpisten mit persönlichem Guide.',
      'quad-double':
        'Erleben Sie die Tour zu zweit auf einem Quad und entdecken Sie gemeinsam die Natur rund um Marrakesch.',
      dromadaire:
        'Ruhiger, traditioneller Kamelritt über sonnige Höhenzüge mit Fotostopps am Morgen oder bei Sonnenuntergang.',
    },
    includedShort: {
      'buggy-1000cc': 'Helm · Schutzbrille · Guide · Teepause',
      'buggy-550cc': 'Helm · Schutzbrille · Guide · Gurte',
      'quad-simple': 'Helm · Schutzbrille · Einweisung · Guide',
      'quad-double': '2 Helme · Schutzbrille · Guide',
      dromadaire: 'Guide · Traditionelles Tuch · Fotostopp',
    },
    sectionExpKicker: 'Unser Standard',
    sectionExpTitle: 'Sorgfältig organisiert von Anfang bis Ende',
    expItems: [
      {
        num: '01.',
        title: 'Geprüfte Fahrzeuge & Schutzausrüstung',
        body: 'Jedes Quad und jeder Buggy wird regelmäßig gewartet. Helme, Brillen und eine kurze Fahreinweisung sind immer dabei.',
      },
      {
        num: '02.',
        title: 'Ortskundige Tourguides',
        body: 'Unsere Guides kennen die Routen in der Palmeraie und in Agafay genau und passen das Tempo Ihrem Können an.',
      },
      {
        num: '03.',
        title: 'Direktbuchung ohne Umwege',
        body: 'Klare Preise vorab und schnelle Rückmeldung über WhatsApp, Facebook oder Instagram.',
      },
    ],
    sectionBookingKicker: 'Buchung',
    sectionBookingTitle: 'Platz direkt reservieren',
    sectionBookingDesc:
      'Stellen Sie Ihre Buchungsanfrage für WhatsApp zusammen oder kontaktieren Sie uns direkt über Facebook und Instagram.',
    formTitle: 'Buchungsanfrage',
    formSubtitle: 'Geben Sie Ihre Daten ein, um eine fertige WhatsApp-Nachricht zu erstellen.',
    labelName: 'Vollständiger Name',
    placeholderName: 'z. B. Lukas Weber',
    labelActivity: 'Aktivität wählen',
    labelDate: 'Wunschdatum',
    labelGuests: 'Personenanzahl',
    labelNotes: 'Zusätzliche Hinweise (optional)',
    placeholderNotes: 'Hotel-/Riad-Name oder gewünschte Uhrzeit (Vormittag / Sonnenuntergang)',
    selectedRateSummary: 'Preis der gewählten Aktivität',
    submitFormBtn: 'WhatsApp-Anfrage erstellen',
    validationNameError: 'Bitte geben Sie Ihren vollständigen Namen ein.',
    validationDateError: 'Bitte wählen Sie ein gültiges Datum.',
    readyPanelTitle: 'Ihre WhatsApp-Buchung ist bereit',
    readyPanelDesc: 'Klicken Sie unten, um WhatsApp mit Ihrer ausgefüllten Anfrage zu öffnen:',
    openWhatsappBtn: 'WhatsApp öffnen & senden',
    copyDetailsBtn: 'Nachricht kopieren',
    copiedLabel: 'Kopiert',
    editFormBtn: 'Angaben ändern',
    socialTitle: 'Direkte Kontaktkanäle',
    socialSubtitle: 'Schreiben Sie uns über Ihre bevorzugte Plattform zur direkten Terminbestätigung:',
    waTitle: 'WhatsApp',
    waSubtitle: 'Direkter Chat & schnelle Bestätigung',
    fbTitle: 'Facebook',
    fbSubtitle: 'Nachricht über unsere Facebook-Seite',
    igTitle: 'Instagram',
    igSubtitle: 'Touren ansehen & per DM buchen',
    hoursTitle: 'Öffnungszeiten',
    hoursValue: 'Täglich · 08:30 – 19:30',
    locationTitle: 'Startgebiet',
    locationValue: 'Marrakesch, Marokko · Palmeraie & Agafay',
    footerTagline: 'Touristenaktivitäten und Wüstentouren in Marrakesch zu fairen Preisen.',
    footerRights: '© 2026 Med kech activités. Alle Rechte vorbehalten.',
    waMessageHeader: 'Hallo Med kech activités, ich möchte folgende Aktivität buchen:',
    waFieldName: 'Name',
    waFieldActivity: 'Aktivität',
    waFieldDate: 'Datum',
    waFieldGuests: 'Personen',
    waFieldNotes: 'Hinweise',
  },
};
