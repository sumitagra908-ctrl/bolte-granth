import type { Category, LocalizedText, Product } from '../types/store';

export const HERO_IMAGE =
  '/src/assets/images/hero_devotional_sanctuary_1797674461869.jpg';

export const CATEGORIES: Category[] = [
  {
    id: 'ramayan',
    name: {
      en: 'Akhand Ramayan Players',
      hi: 'अखंड रामायण प्लेयर',
    },
    subtitle: {
      en: 'Complete Sampoorna Ramcharitmanas & Sundarkand',
      hi: 'संपूर्ण रामचरितमानस व सुंदरकांड पाठ',
    },
    itemCountLabel: {
      en: 'Continuous 24-hr loop',
      hi: 'अखंड 24 घंटे पाठ',
    },
    imageUrl: '/src/assets/images/product_akhand_ramayan_1797674462006.jpg',
    imageAlt: 'Teakwood and brushed brass Akhand Ramayan audio player on cream marble',
  },
  {
    id: 'geeta',
    name: {
      en: 'Bhagwat Geeta Audio Players',
      hi: 'श्रीमद्भगवद्गीता ऑडियो प्लेयर',
    },
    subtitle: {
      en: 'All 18 chapters with clear Hindi meaning',
      hi: 'सरल हिंदी अर्थ सहित संपूर्ण 18 अध्याय',
    },
    itemCountLabel: {
      en: 'Shloka & narration',
      hi: 'श्लोक व सरल व्याख्या',
    },
    imageUrl: '/src/assets/images/product_bhagwat_geeta_1797674462457.jpg',
    imageAlt: 'Deep maroon lacquered Shrimad Bhagwat Geeta audio player with saffron cloth',
  },
  {
    id: 'mantra-bell',
    name: {
      en: 'Adhyatmik Mantra Bells',
      hi: 'आध्यात्मिक मंत्र घंटी',
    },
    subtitle: {
      en: '35-in-1 and 50-in-1 wall plug-in chime boxes',
      hi: '35-इन-1 एवं 50-इन-1 प्लग-इन मंत्र घंटी',
    },
    itemCountLabel: {
      en: 'Gayatri, Mahamrityunjay & Aarti',
      hi: 'गायत्री, महामृत्युंजय व आरती',
    },
    imageUrl: '/src/assets/images/product_mantra_bell_1797674462970.jpg',
    imageAlt: 'Compact cream ivory and gold Adhyatmik Mantra Bell plug-in chime box',
  },
  {
    id: 'gift-combo',
    name: {
      en: 'Temple & Festival Gift Combos',
      hi: 'मंदिर एवं उत्सव उपहार कॉम्बो',
    },
    subtitle: {
      en: 'Curated sets for Griha Pravesh, weddings & satsangs',
      hi: 'गृह प्रवेश, विवाह व सत्संग हेतु पावन भेंट',
    },
    itemCountLabel: {
      en: 'Keepsake gift packaging',
      hi: 'आकर्षक उपहार पैकेजिंग',
    },
    imageUrl: '/src/assets/images/product_gift_combo_1797674462185.jpg',
    imageAlt: 'Maroon and gold devotional gift combo box containing wooden player, bell and brass diyas',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'akhand-ramayan-sampoorna',
    category: 'ramayan',
    name: {
      en: 'Akhand Ramayan Sampoorna Player',
      hi: 'अखंड रामायण संपूर्ण प्लेयर',
    },
    shortDesc: {
      en: 'Complete 7-kand Ramcharitmanas in soothing traditional chaupai tone with large volume dial.',
      hi: 'बड़े वॉल्यूम डायल के साथ मधुर पारंपरिक चौपाई स्वर में संपूर्ण सात कांड रामचरितमानस।',
    },
    price: 1899,
    mrp: 2499,
    rating: 4.9,
    reviewCount: 284,
    features: {
      en: ['Plug & Play', 'Volume Control', '1-Year Warranty'],
      hi: ['प्लग-एंड-प्ले', 'वॉल्यूम कंट्रोल', '1 साल की वारंटी'],
    },
    tag: {
      en: 'Bestseller',
      hi: 'सर्वाधिक लोकप्रिय',
    },
    imageUrl: '/src/assets/images/product_akhand_ramayan_1797674462006.jpg',
    imageAlt: 'Handcrafted teakwood Akhand Ramayan Sampoorna Player with brass dial',
    audioSample: {
      title: {
        en: 'Mangalacharan & Bal Kand Chaupai Preview',
        hi: 'मंगलाचरण एवं बालकांड चौपाई नमूना',
      },
      durationSec: 42,
      baseFreqHz: 261.63,
      scaleOffsets: [0, 2, 4, 7, 9, 7, 4, 2],
      bellIntervalMs: 2400,
    },
  },
  {
    id: 'bhagwat-geeta-18-adhyay',
    category: 'geeta',
    name: {
      en: 'Shrimad Bhagwat Geeta 18-Adhyay Player',
      hi: 'श्रीमद्भगवद्गीता 18-अध्याय प्लेयर',
    },
    shortDesc: {
      en: 'Crystal-clear Sanskrit shlokas paired with peaceful Hindi bhavarth across all 18 chapters.',
      hi: 'सभी 18 अध्यायों के स्पष्ट संस्कृत श्लोक एवं शांत हिंदी भावार्थ सहित।',
    },
    price: 1699,
    mrp: 2299,
    rating: 4.9,
    reviewCount: 196,
    features: {
      en: ['Auto-Resume Memory', 'Large Keys', '1-Year Warranty'],
      hi: ['ऑटो-रिज्यूम मेमोरी', 'बड़े आसान बटन', '1 साल की वारंटी'],
    },
    tag: {
      en: 'Most Gifted',
      hi: 'पसंदीदा भेंट',
    },
    imageUrl: '/src/assets/images/product_bhagwat_geeta_1797674462457.jpg',
    imageAlt: 'Deep maroon and antique gold Shrimad Bhagwat Geeta 18-Adhyay Audio Player',
    audioSample: {
      title: {
        en: 'Adhyay 2: Karmayoga Shloka Chime Preview',
        hi: 'अध्याय 2: कर्मयोग श्लोक धुन नमूना',
      },
      durationSec: 38,
      baseFreqHz: 293.66,
      scaleOffsets: [0, 3, 5, 7, 10, 7, 5, 0],
      bellIntervalMs: 2800,
    },
  },
  {
    id: 'mantra-bell-35-in-1',
    category: 'mantra-bell',
    name: {
      en: '35-in-1 Adhyatmik Mantra Bell',
      hi: '35-इन-1 आध्यात्मिक मंत्र घंटी',
    },
    shortDesc: {
      en: 'Direct wall plug-in chime box with Gayatri Mantra, Om Namah Shivay, and temple aarti.',
      hi: 'गायत्री मंत्र, ॐ नमः शिवाय और मंदिर आरती सहित सीधी प्लग-इन मंत्र घंटी।',
    },
    price: 699,
    mrp: 999,
    rating: 4.8,
    reviewCount: 342,
    features: {
      en: ['No Wires Needed', 'Volume Control', '1-Year Warranty'],
      hi: ['बिना तार सीधी प्लग-इन', 'वॉल्यूम कंट्रोल', '1 साल की वारंटी'],
    },
    imageUrl: '/src/assets/images/product_mantra_bell_1797674462970.jpg',
    imageAlt: 'Cream ivory and gold 35-in-1 Adhyatmik Mantra Bell chime box',
    audioSample: {
      title: {
        en: 'Gayatri Mantra Morning Bell Preview',
        hi: 'गायत्री मंत्र प्रातः घंटी नमूना',
      },
      durationSec: 35,
      baseFreqHz: 329.63,
      scaleOffsets: [0, 4, 7, 12, 7, 4],
      bellIntervalMs: 2100,
    },
  },
  {
    id: 'hanuman-sundarkand-player',
    category: 'ramayan',
    name: {
      en: 'Sampoorna Sundarkand & Chalisa Player',
      hi: 'संपूर्ण सुंदरकांड व हनुमान चालीसा प्लेयर',
    },
    shortDesc: {
      en: 'Portable saffron player with easy-grip handle featuring Sundarkand, Bajrang Baan, and Aarti.',
      hi: 'आसान हैंडल वाला पोर्टेबल केसरिया प्लेयर — सुंदरकांड, बजरंग बाण और आरती सहित।',
    },
    price: 1299,
    mrp: 1799,
    rating: 4.8,
    reviewCount: 168,
    features: {
      en: ['Rechargeable Backup', 'Senior-Friendly', '1-Year Warranty'],
      hi: ['बैटरी बैकअप', 'बुजुर्गों हेतु सरल', '1 साल की वारंटी'],
    },
    imageUrl: '/src/assets/images/product_satsang_speaker_1797674464119.jpg',
    imageAlt: 'Portable matte saffron and brass Sundarkand and Hanuman Chalisa player',
    audioSample: {
      title: {
        en: 'Hanuman Chalisa & Temple Sankh Preview',
        hi: 'हनुमान चालीसा एवं शंख नाद नमूना',
      },
      durationSec: 40,
      baseFreqHz: 246.94,
      scaleOffsets: [0, 2, 5, 7, 5, 2, 0],
      bellIntervalMs: 2200,
    },
  },
  {
    id: 'griha-pravesh-gift-combo',
    category: 'gift-combo',
    name: {
      en: 'Griha Pravesh Bhakti Gift Combo',
      hi: 'गृह प्रवेश भक्ति उपहार कॉम्बो',
    },
    shortDesc: {
      en: 'Teakwood devotional player, ivory mantra bell, and twin brass diyas in a gold-foil box.',
      hi: 'टीकवुड ऑडियो प्लेयर, मंत्र घंटी और दो पीतल के दीयों का पावन स्वर्ण-फ़ॉइल उपहार बॉक्स।',
    },
    price: 2799,
    mrp: 3599,
    rating: 5.0,
    reviewCount: 119,
    features: {
      en: ['Festive Gift Box', '2 Brass Diyas Included', '1-Year Warranty'],
      hi: ['आकर्षक उपहार बॉक्स', '2 पीतल दीपक सहित', '1 साल की वारंटी'],
    },
    tag: {
      en: 'Gift Ready',
      hi: 'शुभ उपहार',
    },
    imageUrl: '/src/assets/images/product_gift_combo_1797674462185.jpg',
    imageAlt: 'Griha Pravesh Bhakti Gift Combo box with wooden player, mantra bell and brass diyas',
    audioSample: {
      title: {
        en: 'Ganesh Vandana & Aarti Sangrah Preview',
        hi: 'गणेश वंदना एवं आरती संग्रह नमूना',
      },
      durationSec: 45,
      baseFreqHz: 277.18,
      scaleOffsets: [0, 4, 5, 7, 9, 12, 7],
      bellIntervalMs: 2600,
    },
  },
  {
    id: 'temple-bell-50-in-1-console',
    category: 'mantra-bell',
    name: {
      en: '50-in-1 Deluxe Temple Mantra Bell',
      hi: '50-इन-1 डीलक्स मंदिर मंत्र घंटी',
    },
    shortDesc: {
      en: 'High-clarity dual-speaker console for homes, mandirs, and morning-evening continuous satsang.',
      hi: 'घर, मंदिर व सुबह-शाम के निरंतर सत्संग हेतु स्पष्ट ध्वनि वाला 50-इन-1 मंत्र कंसोल।',
    },
    price: 999,
    mrp: 1399,
    rating: 4.9,
    reviewCount: 215,
    features: {
      en: ['50 Sacred Chants', 'Repeat Mode', '1-Year Warranty'],
      hi: ['50 पावन मंत्र', 'रिपीट मोड', '1 साल की वारंटी'],
    },
    customArtwork: 'deluxe-bell-console',
    imageAlt: 'Illustration of the 50-in-1 Deluxe Temple Mantra Bell Console in maroon and gold',
    audioSample: {
      title: {
        en: 'Mahamrityunjay & Evening Temple Aarti',
        hi: 'महामृत्युंजय एवं संध्या मंदिर आरती',
      },
      durationSec: 44,
      baseFreqHz: 220.0,
      scaleOffsets: [0, 3, 7, 10, 12, 7, 3],
      bellIntervalMs: 3000,
    },
  },
];

export const TESTIMONIALS: Array<{
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  quote: LocalizedText;
  product: LocalizedText;
}> = [
  {
    id: 't1',
    name: { en: 'Rajeshwari & Mahesh Agrawal', hi: 'राजेश्वरी व महेश अग्रवाल' },
    role: { en: 'Civil Lines, Agra', hi: 'सिविल लाइन्स, आगरा' },
    quote: {
      en: 'We gifted the Akhand Ramayan player to our parents. Because the buttons are large and require no phone or Bluetooth, my 76-year-old father starts his morning path himself every single day.',
      hi: 'हमने अपने माता-पिता को अखंड रामायण प्लेयर भेंट किया। बड़े बटन होने और बिना मोबाइल/ब्लूटूथ चलने के कारण मेरे 76 वर्षीय पिताजी प्रतिदिन स्वयं सुबह पाठ शुरू कर लेते हैं।',
    },
    product: { en: 'Akhand Ramayan Sampoorna Player', hi: 'अखंड रामायण संपूर्ण प्लेयर' },
  },
  {
    id: 't2',
    name: { en: 'Pt. Hariom Sharma', hi: 'पं. हरिओम शर्मा' },
    role: { en: 'Secretary, Shri Radha Krishna Mandir Samiti, Mathura', hi: 'मंत्री, श्री राधा कृष्ण मंदिर समिति, मथुरा' },
    quote: {
      en: 'We ordered 20 Mantra Bells and 6 Geeta players for our annual temple utsava. Every unit arrived safely packed with crystal-clear sound suitable even for a large courtyard.',
      hi: 'हमने वार्षिक मंदिर उत्सव हेतु 20 मंत्र घंटियाँ और 6 गीता प्लेयर मंगवाए थे। सभी उपकरण सुरक्षित पैकिंग में पहुँचे और ध्वनि बड़े आंगन में भी अत्यंत स्पष्ट है।',
    },
    product: { en: 'Bulk Temple Order (26 Units)', hi: 'मंदिर थोक ऑर्डर (26 उपकरण)' },
  },
  {
    id: 't3',
    name: { en: 'Sunita & Vikram Kulkarni', hi: 'सुनीता व विक्रम कुलकर्णी' },
    role: { en: 'Kothrud, Pune', hi: 'कोथरुड, पुणे' },
    quote: {
      en: 'Ordering directly on WhatsApp felt reassuring and personal. Our Griha Pravesh combo arrived via COD within five days, and the brass diyas and wooden finish look genuinely auspicious.',
      hi: 'सीधे व्हाट्सएप पर ऑर्डर करना बेहद सहज और विश्वसनीय रहा। हमारा गृह प्रवेश कॉम्बो पाँच दिनों में COD से मिल गया और पीतल के दीये व लकड़ी की फिनिश बहुत शुभ लगी।',
    },
    product: { en: 'Griha Pravesh Bhakti Gift Combo', hi: 'गृह प्रवेश भक्ति उपहार कॉम्बो' },
  },
];

export const UI_COPY: Record<
  string,
  LocalizedText
> = {
  announcement: {
    en: 'Pan-India Delivery | Cash on Delivery (COD) Available | Order on WhatsApp: +91 86306 64530',
    hi: 'संपूर्ण भारत में डिलीवरी | कैश ऑन डिलीवरी (COD) उपलब्ध | व्हाट्सएप ऑर्डर: +91 86306 64530',
  },
  brandName: {
    en: 'Bolte Granth Sadhna Sansthan',
    hi: 'बोलते ग्रंथ साधना संस्थान',
  },
  navHome: { en: 'Home', hi: 'होम' },
  navProducts: { en: 'Products', hi: 'उत्पाद' },
  navAudio: { en: 'Audio Samples', hi: 'ऑडियो नमूने' },
  navBulk: { en: 'Bulk / Temple Orders', hi: 'थोक / मंदिर ऑर्डर' },
  navAbout: { en: 'About Us', hi: 'हमारे बारे में' },
  navContact: { en: 'Contact', hi: 'संपर्क' },
  cartLabel: { en: 'Cart', hi: 'कार्ट' },
  heroKicker: {
    en: 'Agra, India · Plug-and-Play Devotional Audio',
    hi: 'आगरा, भारत · प्लग-एंड-प्ले आध्यात्मिक ऑडियो',
  },
  heroTitle: {
    en: 'Bring Sacred Chants & Continuous Bhakti Home',
    hi: 'अपने घर लाएं पावन मंत्र और अखंड भक्ति का वास',
  },
  heroSubtitle: {
    en: 'Authentic, senior-friendly spiritual audio players pre-loaded with Akhand Ramayan, Shrimad Bhagwat Geeta, and temple mantras. Simply switch on and immerse your home in peace.',
    hi: 'अखंड रामायण, श्रीमद्भगवद्गीता और पावन मंदिर मंत्रों से पूर्व-लोडेड विश्वसनीय आध्यात्मिक ऑडियो उपकरण। बस स्विच ऑन करें और घर को शांति व भक्ति से भर दें।',
  },
  heroExploreBtn: {
    en: 'Explore Products',
    hi: 'उत्पाद देखें',
  },
  heroWhatsAppBtn: {
    en: 'Order on WhatsApp',
    hi: 'व्हाट्सएप पर ऑर्डर करें',
  },
  heroTrustNote: {
    en: 'No internet or phone pairing required · Cash on Delivery across India',
    hi: 'इंटरनेट या मोबाइल पेयरिंग की आवश्यकता नहीं · पूरे भारत में COD उपलब्ध',
  },
  categoriesHeading: {
    en: 'Sacred Audio Collections',
    hi: 'पावन ऑडियो श्रेणियाँ',
  },
  categoriesSubheading: {
    en: 'Thoughtfully crafted devices for daily morning sadhna, home temples, and auspicious gifting.',
    hi: 'दैनिक प्रातः साधना, घर के मंदिर और शुभ उपहारों के लिए प्रेम से निर्मित उपकरण।',
  },
  viewCollection: {
    en: 'View collection',
    hi: 'संग्रह देखें',
  },
  productsHeading: {
    en: 'Bestselling Spiritual Audio Devices',
    hi: 'लोकप्रिय आध्यात्मिक ऑडियो उपकरण',
  },
  productsSubheading: {
    en: 'Pre-loaded with authentic recitations. Test a gentle audio preview before adding to cart or ordering directly on WhatsApp.',
    hi: 'प्रामाणिक पाठों से पूर्व-लोडेड। कार्ट में जोड़ने या व्हाट्सएप पर ऑर्डर करने से पहले ऑडियो नमूना सुनें।',
  },
  filterAll: { en: 'All Products', hi: 'सभी उत्पाद' },
  listenSample: { en: 'Listen to Audio Sample', hi: 'ऑडियो नमूना सुनें' },
  pauseSample: { en: 'Pause Audio Sample', hi: 'ऑडियो रोकें' },
  addToCart: { en: 'Add to Cart', hi: 'कार्ट में जोड़ें' },
  addedFeedback: { en: 'Added to Cart', hi: 'कार्ट में जोड़ा गया' },
  orderWhatsApp: { en: 'Order on WhatsApp', hi: 'व्हाट्सएप ऑर्डर' },
  audioPreviewTitle: {
    en: 'Audio Sample Preview Bar',
    hi: 'ऑडियो नमूना प्लेयर',
  },
  audioPreviewIdle: {
    en: 'Select "Listen to Audio Sample" on any device below to hear a peaceful chime & tanpura sample preview.',
    hi: 'शांत घंटी व तानपुरा धुन का नमूना सुनने के लिए किसी भी उत्पाद पर "ऑडियो नमूना सुनें" दबाएं।',
  },
  audioNote: {
    en: 'Simulated serene tone preview · Actual devices contain full crisp human-recited granths & mantras',
    hi: 'शांत धुन नमूना · वास्तविक उपकरणों में संपूर्ण स्पष्ट स्वर में ग्रंथ पाठ व मंत्र संग्रहित हैं',
  },
  whyHeading: {
    en: 'Why Families & Temples Trust Us',
    hi: 'परिवार और मंदिर हम पर क्यों विश्वास करते हैं',
  },
  testimonialsHeading: {
    en: 'Blessings From Indian Households',
    hi: 'भारतीय परिवारों एवं मंदिर समितियों के अनुभव',
  },
  bulkHeading: {
    en: 'Bulk & Temple Orders',
    hi: 'थोक एवं मंदिर ऑर्डर पूछताछ',
  },
  bulkSubheading: {
    en: 'Planning a Griha Pravesh, wedding, satsang, or temple distribution? Request special bulk pricing and gift packaging directly on WhatsApp.',
    hi: 'गृह प्रवेश, विवाह, सत्संग या मंदिर वितरण की योजना है? विशेष थोक मूल्य और उपहार पैकिंग के लिए सीधे व्हाट्सएप पर संपर्क करें।',
  },
  formName: { en: 'Full Name', hi: 'पूरा नाम' },
  formCity: { en: 'City / Town', hi: 'शहर / नगर' },
  formProduct: { en: 'Product Interest', hi: 'उत्पाद श्रेणी' },
  formQuantity: { en: 'Quantity (units)', hi: 'मात्रा (संख्या)' },
  formOccasion: { en: 'Occasion (Optional)', hi: 'अवसर (वैकल्पिक)' },
  formSubmitBulk: {
    en: 'Send Enquiry on WhatsApp',
    hi: 'व्हाट्सएप पर पूछताछ भेजें',
  },
  aboutHeading: {
    en: 'About Bolte Granth Sadhna Sansthan',
    hi: 'बोलते ग्रंथ साधना संस्थान के विषय में',
  },
  cartTitle: { en: 'Your Bhakti Cart', hi: 'आपका भक्ति कार्ट' },
  cartEmpty: {
    en: 'Your cart is currently empty. Add a spiritual audio device to begin your order.',
    hi: 'आपका कार्ट अभी खाली है। ऑर्डर शुरू करने के लिए कोई आध्यात्मिक ऑडियो उपकरण जोड़ें।',
  },
  cartContinue: { en: 'Browse Products', hi: 'उत्पाद देखें' },
  cartSubtotal: { en: 'Total Amount', hi: 'कुल राशि' },
  cartShipping: { en: 'Pan-India Shipping', hi: 'अखिल भारतीय डिलीवरी' },
  cartFree: { en: 'Free', hi: 'निःशुल्क' },
  cartCheckoutBtn: {
    en: 'Complete Order on WhatsApp',
    hi: 'व्हाट्सएप पर ऑर्डर पूरा करें',
  },
  cartOptionalDetails: {
    en: 'Delivery details (optional — included in WhatsApp message)',
    hi: 'डिलीवरी विवरण (वैकल्पिक — व्हाट्सएप संदेश में शामिल होगा)',
  },
  footerTagline: {
    en: 'Dedicated to bringing authentic, effortless daily sadhna into every Indian household from Agra.',
    hi: 'आगरा से हर भारतीय घर में सरल व प्रामाणिक दैनिक साधना पहुँचाने के लिए समर्पित।',
  },
  whatsappChatLabel: {
    en: 'Chat on WhatsApp',
    hi: 'व्हाट्सएप चैट',
  },
};

export const WHY_CHOOSE_US: Array<{
  id: string;
  icon: 'sound' | 'scroll' | 'users' | 'shield';
  title: LocalizedText;
  description: LocalizedText;
}> = [
  {
    id: 'sound',
    icon: 'sound',
    title: {
      en: 'Crystal-Clear Sound',
      hi: 'अत्यंत स्पष्ट व मधुर ध्वनि',
    },
    description: {
      en: 'Tuned acoustic speakers deliver warm, distortion-free recitation loud enough for courtyards yet soothing for quiet bedrooms.',
      hi: 'आंगन में दूर तक सुनाई देने वाली और शांत कमरे में भी सुमधुर, बिना खड़खड़ाहट की उच्च गुणवत्ता वाली ध्वनि।',
    },
  },
  {
    id: 'authentic',
    icon: 'scroll',
    title: {
      en: 'Authentic Pre-Loaded Recitations',
      hi: 'प्रामाणिक पूर्व-लोडेड पाठ',
    },
    description: {
      en: 'Verified complete texts including Sampoorna Ramcharitmanas, 18-chapter Geeta, Sundarkand, and Vedic mantras without ads.',
      hi: 'संपूर्ण रामचरितमानस, 18-अध्याय गीता, सुंदरकांड और वैदिक मंत्र — बिना किसी विज्ञापन या रुकावट के।',
    },
  },
  {
    id: 'senior',
    icon: 'users',
    title: {
      en: 'Senior-Friendly Plug-and-Play',
      hi: 'बुजुर्गों हेतु सरल प्लग-एंड-प्ले',
    },
    description: {
      en: 'Zero apps, Wi-Fi, or Bluetooth pairing. Large tactile buttons and a clear volume dial make daily worship effortless for elders.',
      hi: 'न कोई ऐप, न वाई-फाई, न ब्लूटूथ। बड़े स्पष्ट बटन और वॉल्यूम डायल से बुजुर्ग भी आसानी से उपयोग कर सकते हैं।',
    },
  },
  {
    id: 'warranty',
    icon: 'shield',
    title: {
      en: '1-Year Replacement Warranty',
      hi: '1 साल की रिप्लेसमेंट वारंटी',
    },
    description: {
      en: 'Every unit is tested individually at our Agra centre and backed by a straightforward 1-year warranty with WhatsApp support.',
      hi: 'प्रत्येक उपकरण आगरा केंद्र पर जाँचा जाता है और व्हाट्सएप सहायता सहित 1 वर्ष की सरल वारंटी के साथ आता है।',
    },
  },
];

export const TRUST_STRIP: Array<{
  id: string;
  icon: 'upi' | 'cod' | 'shipping' | 'authentic';
  title: LocalizedText;
  detail: LocalizedText;
}> = [
  {
    id: 'upi',
    icon: 'upi',
    title: { en: 'UPI / PhonePe / GPay Accepted', hi: 'UPI / PhonePe / GPay स्वीकार्य' },
    detail: { en: 'Safe digital payment via WhatsApp', hi: 'सुरक्षित डिजिटल भुगतान' },
  },
  {
    id: 'cod',
    icon: 'cod',
    title: { en: 'Cash on Delivery (COD)', hi: 'कैश ऑन डिलीवरी (COD)' },
    detail: { en: 'Pay when parcel reaches home', hi: 'घर पहुँचने पर भुगतान करें' },
  },
  {
    id: 'shipping',
    icon: 'shipping',
    title: { en: 'Pan-India Shipping', hi: 'संपूर्ण भारत में डिलीवरी' },
    detail: { en: 'Dispatched safely from Agra', hi: 'आगरा से सुरक्षित डिस्पैच' },
  },
  {
    id: 'authentic',
    icon: 'authentic',
    title: { en: '100% Authentic', hi: '100% प्रामाणिक उपकरण' },
    detail: { en: 'Quality-tested before dispatch', hi: 'जाँच उपरांत प्रेषण' },
  },
];

export const BULK_PRODUCT_OPTIONS: Array<{ value: string; label: LocalizedText }> = [
  {
    value: 'ramayan',
    label: { en: 'Akhand Ramayan Players', hi: 'अखंड रामायण प्लेयर' },
  },
  {
    value: 'geeta',
    label: { en: 'Shrimad Bhagwat Geeta Players', hi: 'श्रीमद्भगवद्गीता प्लेयर' },
  },
  {
    value: 'mantra-bell',
    label: { en: 'Adhyatmik Mantra Bells (35-in-1 / 50-in-1)', hi: 'आध्यात्मिक मंत्र घंटी (35-इन-1 / 50-इन-1)' },
  },
  {
    value: 'gift-combo',
    label: { en: 'Temple & Festival Gift Combos', hi: 'मंदिर व उत्सव उपहार कॉम्बो' },
  },
  {
    value: 'mixed',
    label: { en: 'Mixed Assortment for Temple / Satsang', hi: 'मंदिर / सत्संग हेतु मिश्रित ऑर्डर' },
  },
];
