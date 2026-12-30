/* =========================================================
   Healthalap — Content Data (Posts, Facebook Reels & Disease Guides)
   Tip: To add a new Facebook Reel in the future, append one object
   to window.HEALTHALAP_DATA.reels with its Facebook Reel URL.
   ========================================================= */
window.HEALTHALAP_DATA = (() => {
  const FB_PAGE_URL = 'https://www.facebook.com/people/HealthAlap/61597936297563/';
  const FB_REELS_URL = 'https://www.facebook.com/profile.php?id=61597936297563&sk=reels_tab';

  const getFbEmbedUrl = (fbUrl, width = 360) =>
    `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(fbUrl)}&show_text=false&width=${width}&t=0`;

  /* ---------- 5 Live Reels from HealthAlap Facebook Page ---------- */
  const reels = [
    {
      id: '1165876649691640',
      fbUrl: 'https://www.facebook.com/61597936297563/videos/1165876649691640/',
      titleBn: 'ব্যথার ওষুধ কিডনির কী ক্ষতি করে?',
      titleEn: 'How painkillers quietly harm your kidneys',
      summaryBn: 'চিকিৎসকের পরামর্শ ছাড়া নিয়মিত ব্যথার ওষুধ (NSAID) খেলে কিডনির রক্তপ্রবাহ কমে ধীরে ধীরে ক্ষতি হতে পারে।',
      category: 'kidney',
      categoryLabel: 'Kidney · কিডনি',
      duration: '0:53',
      views: '423',
      badge: 'Most Popular',
      poster: 'assets/reels/reel-5-1165876649691640.jpg',
      video: 'assets/reels/videos/reel-1165876649691640.mp4',
      aspect: '9/16',
      guide: 'kidney'
    },
    {
      id: '2394015058060741',
      fbUrl: 'https://www.facebook.com/61597936297563/videos/2394015058060741/',
      titleBn: 'মুখ বেঁকে গেছে, হাত অবশ? হতে পারে স্ট্রোক',
      titleEn: 'Face drooping, arm numb? It could be a stroke',
      summaryBn: 'স্ট্রোকের প্রথম লক্ষণগুলো (মুখ বেঁকে যাওয়া, হাত অবশ হওয়া, কথা জড়িয়ে যাওয়া) চিনে দ্রুত হাসপাতালে নেওয়াই প্রাণ বাঁচায়।',
      category: 'stroke',
      categoryLabel: 'Stroke · স্ট্রোক',
      duration: '1:09',
      views: '295',
      badge: 'Emergency',
      poster: 'assets/reels/reel-2-2394015058060741.jpg',
      video: 'assets/reels/videos/reel-2394015058060741.mp4',
      aspect: '4/5',
      guide: 'stroke'
    },
    {
      id: '1734982628181912',
      fbUrl: 'https://www.facebook.com/61597936297563/videos/1734982628181912/',
      titleBn: 'প্রস্রাবে ফেনা: কিডনির আগাম সংকেত?',
      titleEn: 'Foamy urine: an early kidney warning sign?',
      summaryBn: 'বারবার প্রস্রাবে অতিরিক্ত ফেনা থাকলে তা প্রোটিন লিকেজ বা কিডনি সমস্যার প্রাথমিক সংকেত হতে পারে — পরীক্ষা করান।',
      category: 'kidney',
      categoryLabel: 'Kidney · কিডনি',
      duration: '1:03',
      views: '241',
      badge: 'Early Sign',
      poster: 'assets/reels/reel-3-1734982628181912.jpg',
      video: 'assets/reels/videos/reel-1734982628181912.mp4',
      aspect: '4/5',
      guide: 'kidney'
    },
    {
      id: '2711978869231149',
      fbUrl: 'https://www.facebook.com/reel/2711978869231149/',
      titleBn: 'বুকে চাপ, সাথে ঘাম? গ্যাস নাও হতে পারে',
      titleEn: 'Chest pressure & sweating? It may not be gas',
      summaryBn: 'অনেকেই হার্ট অ্যাটাকের ব্যথাকে গ্যাস্ট্রিক ভেবে দেরি করেন। বুকে চাপ, ঘাম ও শ্বাসকষ্ট দেখলে দেরি না করে হাসপাতালে যান।',
      category: 'heart',
      categoryLabel: 'Heart · হৃদরোগ',
      duration: '1:12',
      views: '214',
      badge: 'New Reel',
      poster: 'assets/reels/reel-1-2711978869231149.jpg',
      video: 'assets/reels/videos/reel-2711978869231149.mp4',
      aspect: '4/5',
      guide: 'heart-attack'
    },
    {
      id: '1195519662981498',
      fbUrl: 'https://www.facebook.com/reel/1195519662981498/',
      titleBn: 'কাঁচা খেজুরের রসে প্রাণঘাতী ভাইরাস?',
      titleEn: 'Can raw date palm sap carry the Nipah virus?',
      summaryBn: 'শীতকালে বাদুড়ের সংস্পর্শে আসা কাঁচা খেজুরের রসে নিপাহ ভাইরাসের ঝুঁকি থাকে। কাঁচা রস এড়িয়ে চলুন, ফুটিয়ে খান।',
      category: 'safety',
      categoryLabel: 'Prevention · সতর্কতা',
      duration: '0:58',
      views: '164',
      badge: 'Seasonal Alert',
      poster: 'assets/reels/reel-4-1195519662981498.jpg',
      video: 'assets/reels/videos/reel-1195519662981498.mp4',
      aspect: '4/5',
      guide: null
    }
  ];

  /* ---------- 20 Healthalap Educational Infographic Posts ---------- */
  const posts = [
    {
      num: '01',
      slug: 'stroke',
      topic: 'Stroke',
      category: 'emergency',
      categoryLabel: 'Emergency · জরুরি',
      titleBn: 'হঠাৎ কথা জড়িয়ে গেলেও সতর্ক হোন।',
      caption: 'হঠাৎ কথা জড়িয়ে গেলেও সতর্ক হোন।\n\nমুখের এক পাশ বেঁকে যাওয়া স্ট্রোকের লক্ষণ হতে পারে।\nএক হাত হঠাৎ দুর্বল হয়ে গেলেও ঝুঁকি আছে।\nলক্ষণ সেরে গেলেও অপেক্ষা করবেন না।\n\nঅ্যাম্বুলেন্স ডাকুন। কখন লক্ষণ শুরু হয়েছে মনে রাখুন।\n\nপরিবারের সবাইকে লক্ষণগুলো চিনতে সাহায্য করতে পোস্টটি শেয়ার করুন।',
      sourceName: 'CDC',
      sourceUrl: 'https://www.cdc.gov/stroke/signs-symptoms/index.html',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#স্ট্রোক'],
      image: 'assets/posts/Healthalap-01-Stroke.webp',
      guide: 'stroke'
    },
    {
      num: '02',
      slug: 'dengue',
      topic: 'Dengue',
      category: 'emergency',
      categoryLabel: 'Emergency · জরুরি',
      titleBn: 'ডেঙ্গুতে জ্বর কমার পরও খেয়াল রাখুন।',
      caption: 'ডেঙ্গুতে জ্বর কমার পরও খেয়াল রাখুন।\n\nএ সময় গুরুতর ডেঙ্গুর লক্ষণ দেখা দিতে পারে।\nপেটে ব্যথা হতে পারে।\nনাক বা মাড়ি থেকেও রক্ত পড়তে পারে।\n\nএগুলোর কোনোটি দেখলে দ্রুত হাসপাতালের জরুরি বিভাগে যান।\n\nডেঙ্গু রোগীর যত্ন নিচ্ছেন এমন কারও সঙ্গে শেয়ার করুন।',
      sourceName: 'CDC',
      sourceUrl: 'https://www.cdc.gov/dengue/signs-symptoms/index.html',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#ডেঙ্গু'],
      image: 'assets/posts/Healthalap-02-Dengue.webp',
      guide: null
    },
    {
      num: '03',
      slug: 'foot',
      topic: 'Diabetic Foot',
      category: 'chronic',
      categoryLabel: 'Chronic · দীর্ঘমেয়াদি',
      titleBn: 'পায়ে ব্যথা নেই। তবু একবার দেখে নিন।',
      caption: 'পায়ে ব্যথা নেই। তবু একবার দেখে নিন।\n\nডায়াবেটিসে পায়ের স্নায়ু ক্ষতিগ্রস্ত হতে পারে।\nতখন পা কাটলে বা ফোসকা পড়লে টের না-ও পেতে পারেন।\nপায়ের তলা দেখতে অসুবিধা হলে আয়না ব্যবহার করুন।\n\nপ্রতিদিন পা দেখুন। ক্ষত দেখলে দ্রুত চিকিৎসকের সঙ্গে যোগাযোগ করুন।\n\nডায়াবেটিস আছে এমন প্রিয়জনকে পোস্টটি পাঠান।',
      sourceName: 'CDC',
      sourceUrl: 'https://www.cdc.gov/diabetes/diabetes-complications/diabetes-and-your-feet.html',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#ডায়াবেটিস'],
      image: 'assets/posts/Healthalap-03-Foot.webp',
      guide: 'diabetes'
    },
    {
      num: '04',
      slug: 'snakebite',
      topic: 'Snakebite',
      category: 'emergency',
      categoryLabel: 'Emergency · জরুরি',
      titleBn: 'সাপে কামড়ালে রোগীকে হাঁটিয়ে নিয়ে যাবেন না।',
      caption: 'সাপে কামড়ালে রোগীকে হাঁটিয়ে নিয়ে যাবেন না।\n\nরোগীকে শান্ত রাখুন।\nশরীরের নড়াচড়া যতটা সম্ভব কমান।\nসম্ভব হলে স্ট্রেচারে করে বহন করুন।\n\nদেরি না করে রোগীকে হাসপাতালে নিয়ে যান।\n\nজরুরি সময়ে কী করবেন, তা জানাতে শেয়ার করুন।',
      sourceName: 'WHO',
      sourceUrl: 'https://www.who.int/news-room/questions-and-answers/item/snakebite-envenoming',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#সাপেরকামড়'],
      image: 'assets/posts/Healthalap-04-Snakebite.webp',
      guide: null
    },
    {
      num: '05',
      slug: 'antibiotics',
      topic: 'Antibiotics',
      category: 'habits',
      categoryLabel: 'Daily Habits · দৈনন্দিন',
      titleBn: 'সাধারণ সর্দিতে অ্যান্টিবায়োটিক কেন কাজে আসে না?',
      caption: 'সাধারণ সর্দিতে অ্যান্টিবায়োটিক কেন কাজে আসে না?\n\nসাধারণ সর্দি ভাইরাসের কারণে হয়।\nঅ্যান্টিবায়োটিক কিছু ব্যাকটেরিয়ার সংক্রমণে কাজ করে।\nঅপ্রয়োজনে খেলে পার্শ্বপ্রতিক্রিয়া হতে পারে।\n\nআপনার কী চিকিৎসা দরকার, চিকিৎসকের কাছে জেনে নিন।\n\nপরিবার ও বন্ধুদের সঙ্গে শেয়ার করুন।',
      sourceName: 'CDC',
      sourceUrl: 'https://www.cdc.gov/antibiotic-use/about/index.html',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#অ্যান্টিবায়োটিক'],
      image: 'assets/posts/Healthalap-05-Antibiotics.webp',
      guide: null
    },
    {
      num: '06',
      slug: 'kidney',
      topic: 'Kidney Check',
      category: 'chronic',
      categoryLabel: 'Chronic · দীর্ঘমেয়াদি',
      titleBn: 'ডায়াবেটিস থাকলে কিডনির খোঁজ রাখুন।',
      caption: 'ডায়াবেটিস থাকলে কিডনির খোঁজ রাখুন।\n\nকিডনির সমস্যা শুরুতে বোঝা কঠিন হতে পারে।\nরক্ত পরীক্ষায় দেখা যায় কিডনি কতটা ভালোভাবে রক্ত ছাঁকছে।\nপ্রস্রাব পরীক্ষায় অ্যালবুমিন নামের প্রোটিন যাচ্ছে কি না জানা যায়।\n\nপ্রতি বছর কিডনি পরীক্ষার জন্য চিকিৎসকের সঙ্গে কথা বলুন।\n\nডায়াবেটিস আছে এমন কারও সঙ্গে শেয়ার করুন।',
      sourceName: 'NIDDK',
      sourceUrl: 'https://www.niddk.nih.gov/health-information/kidney-disease/chronic-kidney-disease-ckd/tests-diagnosis',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#কিডনি'],
      image: 'assets/posts/Healthalap-06-Kidney.webp',
      guide: 'kidney'
    },
    {
      num: '07',
      slug: 'heart',
      topic: 'Heart Attack',
      category: 'emergency',
      categoryLabel: 'Emergency · জরুরি',
      titleBn: 'বুকের চাপ কমে আবার ফিরে আসছে?',
      caption: 'বুকের চাপ কমে আবার ফিরে আসছে?\n\nহার্ট অ্যাটাকের সময় বুকে চাপ বা অস্বস্তি হতে পারে।\nহাত, কাঁধ বা চোয়ালেও ব্যথা হতে পারে।\nবুকে ব্যথা ছাড়াও শ্বাসকষ্ট হতে পারে।\n\nহার্ট অ্যাটাকের সন্দেহ হলে এখনই অ্যাম্বুলেন্স ডেকে হাসপাতালে যান।\n\nলক্ষণগুলো চিনতে পোস্টটি কাছের মানুষদের পাঠান।',
      sourceName: 'CDC',
      sourceUrl: 'https://www.cdc.gov/heart-disease/about/heart-attack.html',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#হার্টঅ্যাটাক'],
      image: 'assets/posts/Healthalap-07-Heart.webp',
      guide: 'heart-attack'
    },
    {
      num: '08',
      slug: 'hepatitis-b',
      topic: 'Hepatitis B',
      category: 'family',
      categoryLabel: 'Family · পরিবার',
      titleBn: 'নবজাতকের প্রথম হেপাটাইটিস বি টিকার সময় জানেন?',
      caption: 'নবজাতকের প্রথম হেপাটাইটিস বি টিকার সময় জানেন?\n\nহেপাটাইটিস বি লিভারে সংক্রমণ ঘটায়।\nটিকা এই সংক্রমণ প্রতিরোধে সাহায্য করে।\nবিশ্ব স্বাস্থ্য সংস্থা জন্মের পর যত দ্রুত সম্ভব, ২৪ ঘণ্টার মধ্যে প্রথম টিকা দেওয়ার পরামর্শ দেয়।\n\nপ্রসবের আগেই হাসপাতালের সঙ্গে টিকার ব্যবস্থা নিয়ে কথা বলুন।\n\nসন্তানের অপেক্ষায় আছেন এমন মা-বাবার সঙ্গে শেয়ার করুন।',
      sourceName: 'WHO',
      sourceUrl: 'https://www.who.int/news-room/fact-sheets/detail/hepatitis-b',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#হেপাটাইটিসবি'],
      image: 'assets/posts/Healthalap-08-Hepatitis-B.webp',
      guide: null
    },
    {
      num: '09',
      slug: 'salt',
      topic: 'Daily Salt',
      category: 'chronic',
      categoryLabel: 'Chronic · দীর্ঘমেয়াদি',
      titleBn: 'শুধু পাতে নেওয়া লবণটুকুই গুনছেন?',
      caption: 'শুধু পাতে নেওয়া লবণটুকুই গুনছেন?\n\nরান্নার লবণও দিনের হিসাবে পড়ে।\nপ্যাকেটজাত খাবারেও লবণ থাকতে পারে।\nবড়দের জন্য সব মিলিয়ে দিনে ৫ গ্রামের কম লবণ খাওয়ার পরামর্শ দেয় বিশ্ব স্বাস্থ্য সংস্থা।\n\nআজ থেকেই খাবার টেবিল থেকে লবণের পাত্র সরিয়ে রাখুন।\n\nযিনি বাড়িতে রান্না করেন, তাঁর সঙ্গে পোস্টটি শেয়ার করুন।',
      sourceName: 'WHO',
      sourceUrl: 'https://www.who.int/news-room/fact-sheets/detail/sodium-reduction',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#লবণ'],
      image: 'assets/posts/Healthalap-09-Salt.webp',
      guide: 'hypertension'
    },
    {
      num: '10',
      slug: 'bp',
      topic: 'Blood Pressure',
      category: 'chronic',
      categoryLabel: 'Chronic · দীর্ঘমেয়াদি',
      titleBn: 'শেষ কবে প্রেসার মেপেছেন?',
      caption: 'শেষ কবে প্রেসার মেপেছেন?\n\nউচ্চ রক্তচাপ অনেক সময় কোনো লক্ষণ ছাড়াই বাড়তে থাকে।\nপ্রেসার বেশি হলেও আপনি তা টের না-ও পেতে পারেন।\nনিয়মিত রক্তচাপ মাপাই এটি শনাক্ত করার একমাত্র নিশ্চিত উপায়।\n\nআজই প্রেসার মেপে দেখুন এবং চিকিৎসকের পরামর্শ মেনে চলুন।\n\nপরিবারের বড়দের সঙ্গে পোস্টটি শেয়ার করুন।',
      sourceName: 'WHO',
      sourceUrl: 'https://www.who.int/news-room/fact-sheets/detail/hypertension',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#উচ্চরক্তচাপ'],
      image: 'assets/posts/Healthalap-10-BP.webp',
      guide: 'hypertension'
    },
    {
      num: '11',
      slug: 'rabies',
      topic: 'Rabies',
      category: 'emergency',
      categoryLabel: 'Emergency · জরুরি',
      titleBn: 'কুকুর কামড়ালে ক্ষত ধোয়া শুরু করুন সঙ্গে সঙ্গেই।',
      caption: 'কুকুর কামড়ালে ক্ষত ধোয়া শুরু করুন সঙ্গে সঙ্গেই।\n\nপ্রচুর পানি ও সাবান দিয়ে অন্তত ১৫ মিনিট ক্ষত ধুয়ে নিন।\nজলাতঙ্কের ঝুঁকি থাকলে শুধু ক্ষত ধোয়াই যথেষ্ট নয়।\nকামড় বা আঁচড়ের ধরন দেখে চিকিৎসক টিকা ও অন্য চিকিৎসার প্রয়োজন ঠিক করবেন।\n\nদেরি না করে হাসপাতালে যান।\n\nকামড়ের পর কী করতে হয়, তা জানাতে শেয়ার করুন।',
      sourceName: 'WHO',
      sourceUrl: 'https://www.who.int/news-room/fact-sheets/detail/rabies',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#জলাতঙ্ক'],
      image: 'assets/posts/Healthalap-11-Rabies.webp',
      guide: null
    },
    {
      num: '12',
      slug: 'hearing',
      topic: 'Safe Listening',
      category: 'habits',
      categoryLabel: 'Daily Habits · দৈনন্দিন',
      titleBn: 'বাসের শব্দ ঢাকতে হেডফোনের ভলিউম বাড়াচ্ছেন?',
      caption: 'বাসের শব্দ ঢাকতে হেডফোনের ভলিউম বাড়াচ্ছেন?\n\nখুব জোরে বা দীর্ঘক্ষণ শুনলে শ্রবণশক্তির ক্ষতি হতে পারে।\nশুধু ভলিউম নয়, কতক্ষণ শুনছেন সেটাও গুরুত্বপূর্ণ।\nকোলাহলে ভালোভাবে ফিট করে এমন হেডফোন কাজে দেয়।\n\nডিভাইসের সর্বোচ্চ ভলিউমের ৬০ শতাংশের নিচে রাখুন। মাঝে মাঝে বিরতি নিন।\n\nযিনি নিয়মিত হেডফোন ব্যবহার করেন, তাঁকে পাঠান।',
      sourceName: 'WHO',
      sourceUrl: 'https://www.who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss-safe-listening',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#কানেরযত্ন'],
      image: 'assets/posts/Healthalap-12-Hearing.webp',
      guide: null
    },
    {
      num: '13',
      slug: 'kitchen',
      topic: 'Kitchen Safety',
      category: 'family',
      categoryLabel: 'Family · পরিবার',
      titleBn: 'মুরগি কাটার পর একই বোর্ডে শসা কাটছেন?',
      caption: 'মুরগি কাটার পর একই বোর্ডে শসা কাটছেন?\n\nকাঁচা মুরগিতে ক্ষতিকর জীবাণু থাকতে পারে।\nকাটার বোর্ড থেকে সেই জীবাণু সালাদে ছড়াতে পারে।\nকাঁচা মুরগি রাখা প্লেটেও রান্না করা খাবার রাখবেন না।\n\nকাঁচা মুরগির জন্য আলাদা বোর্ড রাখুন। ব্যবহারের পর বোর্ড ও ছুরি গরম পানি আর সাবান দিয়ে ধুয়ে নিন।\n\nযাঁরা বাড়িতে রান্না করেন, তাঁদের সঙ্গে শেয়ার করুন।',
      sourceName: 'CDC',
      sourceUrl: 'https://www.cdc.gov/food-safety/foods/chicken.html',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#নিরাপদখাবার'],
      image: 'assets/posts/Healthalap-13-Kitchen.webp',
      guide: null
    },
    {
      num: '14',
      slug: 'charcoal',
      topic: 'Carbon Monoxide',
      category: 'family',
      categoryLabel: 'Family · পরিবার',
      titleBn: 'গন্ধ না পেলেও ঘরে বিষাক্ত গ্যাস জমতে পারে।',
      caption: 'গন্ধ না পেলেও ঘরে বিষাক্ত গ্যাস জমতে পারে।\n\nকাঠকয়লা পুড়লে কার্বন মনোক্সাইড তৈরি হয়।\nএই গ্যাসের রং বা গন্ধ নেই।\nশ্বাসের সঙ্গে শরীরে ঢুকলে মারাত্মক অসুস্থতা হতে পারে।\n\nঘরের ভেতর কখনো কাঠকয়লা জ্বালাবেন না।\n\nশীতের এই সতর্কতাটি পরিবারকে জানাতে শেয়ার করুন।',
      sourceName: 'CDC',
      sourceUrl: 'https://www.cdc.gov/carbon-monoxide/about/index.html',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#কার্বনমনোক্সাইড'],
      image: 'assets/posts/Healthalap-14-Charcoal.webp',
      guide: null
    },
    {
      num: '15',
      slug: 'teeth',
      topic: 'Oral Health',
      category: 'habits',
      categoryLabel: 'Daily Habits · দৈনন্দিন',
      titleBn: 'টুথপেস্ট কেনার সময় কী দেখেন?',
      caption: 'টুথপেস্ট কেনার সময় কী দেখেন?\n\nদাঁতের ক্ষয় রোধে ফ্লুরাইড সাহায্য করে।\nপ্যাকেটের উপাদান তালিকায় ফ্লুরাইড আছে কি না দেখুন।\nবিশ্ব স্বাস্থ্য সংস্থা ফ্লুরাইডযুক্ত টুথপেস্ট দিয়ে দিনে দুবার ব্রাশ করার পরামর্শ দেয়।\n\nসকাল ও রাতে ব্রাশ করার অভ্যাস করুন।\n\nদাঁতের যত্নের কথা মনে করিয়ে দিতে শেয়ার করুন।',
      sourceName: 'WHO',
      sourceUrl: 'https://www.who.int/news-room/fact-sheets/detail/oral-health',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#দাঁতেরযত্ন'],
      image: 'assets/posts/Healthalap-15-Teeth.webp',
      guide: null
    },
    {
      num: '16',
      slug: 'handwashing',
      topic: 'Handwashing',
      category: 'habits',
      categoryLabel: 'Daily Habits · দৈনন্দিন',
      titleBn: 'হাত ধোয়ার সময় আঙুলের ফাঁক বাদ পড়ছে না তো?',
      caption: 'হাত ধোয়ার সময় আঙুলের ফাঁক বাদ পড়ছে না তো?\n\nপরিষ্কার পানিতে হাত ভিজিয়ে সাবান দিয়ে ফেনা করুন।\nহাতের পিঠ, আঙুলের ফাঁক ও নখের নিচেও ঘষুন।\nসাবান দিয়ে ঘষার সময়টা অন্তত ২০ সেকেন্ড হওয়া দরকার।\n\nএরপর পরিষ্কার প্রবাহমান পানিতে ধুয়ে হাত শুকিয়ে নিন।\n\nবাড়ির ছোটদের সঙ্গেও হাত ধোয়ার নিয়মটি শেয়ার করুন।',
      sourceName: 'CDC',
      sourceUrl: 'https://www.cdc.gov/clean-hands/about/index.html',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#হাতধোয়া'],
      image: 'assets/posts/Healthalap-16-Handwashing.webp',
      guide: null
    },
    {
      num: '17',
      slug: 'sleep',
      topic: 'Healthy Sleep',
      category: 'habits',
      categoryLabel: 'Daily Habits · দৈনন্দিন',
      titleBn: 'ঘুমের আগে শেষ আধঘণ্টা ফোনটা সরিয়ে রাখবেন?',
      caption: 'ঘুমের আগে শেষ আধঘণ্টা ফোনটা সরিয়ে রাখবেন?\n\nভালো ঘুমের জন্য প্রতিদিন একই সময়ে শোয়া ও ওঠার চেষ্টা করুন।\nশোবার ঘর শান্ত ও আরামদায়ক রাখুন।\nবিকেল বা সন্ধ্যায় ক্যাফেইন এড়িয়ে চলুন।\n\nঘুমের অন্তত ৩০ মিনিট আগে ফোন, টিভি ও অন্যান্য স্ক্রিন বন্ধ করুন।\n\nরাত জেগে ফোন দেখেন এমন বন্ধুকে পাঠান।',
      sourceName: 'CDC',
      sourceUrl: 'https://www.cdc.gov/sleep/about/index.html',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#ঘুম'],
      image: 'assets/posts/Healthalap-17-Sleep.webp',
      guide: null
    },
    {
      num: '18',
      slug: 'smoke',
      topic: 'Secondhand Smoke',
      category: 'family',
      categoryLabel: 'Family · পরিবার',
      titleBn: 'জানালা খুললেই কি ঘরের সবাই ধোঁয়া থেকে নিরাপদ?',
      caption: 'জানালা খুললেই কি ঘরের সবাই ধোঁয়া থেকে নিরাপদ?\n\nএকটি সিগারেটের ধোঁয়াও ঘরে কয়েক ঘণ্টা থাকতে পারে।\nজানালা খোলা বা ফ্যান চালানোয় সেই ধোঁয়া পুরোপুরি দূর হয় না।\nপাশের মানুষও শ্বাসের সঙ্গে সেই ধোঁয়া নেন।\n\nঘরে কাউকে ধূমপান করতে দেবেন না।\n\nপরিবারের সবার সঙ্গে পোস্টটি শেয়ার করুন।',
      sourceName: 'CDC',
      sourceUrl: 'https://www.cdc.gov/tobacco/secondhand-smoke/home.html',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#ধূমপানমুক্ত'],
      image: 'assets/posts/Healthalap-18-Smoke.webp',
      guide: null
    },
    {
      num: '19',
      slug: 'water',
      topic: 'Child Water Safety',
      category: 'family',
      categoryLabel: 'Family · পরিবার',
      titleBn: 'পুকুরপাড়ে শিশুর দিকে কে খেয়াল রাখছেন?',
      caption: 'পুকুরপাড়ে শিশুর দিকে কে খেয়াল রাখছেন?\n\nপানিতে ডুবে যাওয়ার ঘটনা দ্রুত ও নিঃশব্দে ঘটতে পারে।\nশিশু পানিতে বা পানির কাছে থাকলে একজন বড় মানুষ সারাক্ষণ কাছে থাকুন।\nএ সময় ফোন দেখা বা বই পড়া থেকে বিরত থাকুন।\n\nকে শিশুর দিকে নজর রাখবেন, আগেই ঠিক করে নিন।\n\nশিশুর দেখাশোনা করেন এমন কাউকে পাঠান।',
      sourceName: 'CDC',
      sourceUrl: 'https://www.cdc.gov/drowning/prevention/index.html',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#শিশুসুরক্ষা'],
      image: 'assets/posts/Healthalap-19-Water.webp',
      guide: null
    },
    {
      num: '20',
      slug: 'seizure',
      topic: 'Seizure First Aid',
      category: 'emergency',
      categoryLabel: 'Emergency · জরুরি',
      titleBn: 'খিঁচুনি হলে মুখে চামচ বা আঙুল দেবেন না।',
      caption: 'খিঁচুনি হলে মুখে চামচ বা আঙুল দেবেন না।\n\nআশপাশের শক্ত জিনিস সরিয়ে মাথার নিচে নরম কিছু দিন।\nআলতো করে এক পাশে কাত করে দিন। জোর করে চেপে ধরবেন না।\nকখন খিঁচুনি শুরু হয়েছে, সময় দেখুন।\n\nপ্রথমবার খিঁচুনি হলে, ৫ মিনিট পেরোলে, পরপর আবার হলে বা শ্বাস নিতে কিংবা জেগে উঠতে সমস্যা হলে এখনই জরুরি চিকিৎসা নিন। পানিতে খিঁচুনি হলে, আঘাত পেলে, গর্ভাবস্থায় বা ডায়াবেটিসের রোগী অচেতন হলেও জরুরি সাহায্য নিন।\n\nজরুরি সময়ে কাজে লাগবে। কাছের মানুষদের সঙ্গে শেয়ার করুন।',
      sourceName: 'CDC',
      sourceUrl: 'https://www.cdc.gov/epilepsy/first-aid-for-seizures/index.html',
      hashtags: ['#Healthalap', '#স্বাস্থ্যসচেতনতা', '#খিঁচুনি'],
      image: 'assets/posts/Healthalap-20-Seizure.webp',
      guide: null
    }
  ];

  /* ---------- 6 Comprehensive Disease Guides (HealthStory BD Structure) ---------- */
  const guides = {
    'heart-attack': {
      key: 'heart-attack',
      nameEn: 'Angina / Heart Attack',
      nameBn: 'হৃদরোগ ও হার্ট অ্যাটাক',
      badges: ['Urgent Care', 'Save a Life'],
      headline: 'Know the Signs. Act in Seconds.',
      lead: 'Understanding why a heart attack happens, recognizing warning symptoms early, and acting fast instead of blaming “gas” can mean the difference between life and death.',
      kpiValue: 'Golden Hour',
      kpiLabel: 'Every minute saves heart muscle',
      mechanismTitle: 'Why Heart Attacks Happen',
      mechanismIntro: 'A heart attack occurs when blood flow to the heart muscle is severely reduced or blocked, usually by a buildup of cholesterol plaque in coronary arteries.',
      mechanisms: [
        { title: 'Plaque Buildup', desc: 'Fatty deposits narrow the coronary arteries silently over years (atherosclerosis).' },
        { title: 'Plaque Rupture', desc: 'A fragile plaque breaks open and triggers a blood clot that blocks blood flow.' },
        { title: 'Oxygen Starvation', desc: 'Without oxygen-rich blood, heart muscle cells begin to suffer permanent damage within minutes.' }
      ],
      riskFactors: ['High Blood Pressure', 'High Cholesterol', 'Smoking & Tobacco', 'Diabetes', 'Obesity', 'Chronic Stress'],
      symptomsIntro: 'Don\'t wait for cinematic “crushing” pain. Symptoms vary — especially in women and people with diabetes.',
      symptoms: [
        { tag: 'Classic Sign', title: 'Chest Discomfort', desc: 'Pressure, tightness, squeezing, or fullness in the center of the chest — often mistaken for acidity.' },
        { tag: 'Radiating', title: 'Upper Body Pain', desc: 'Discomfort spreading to the left arm, both arms, shoulders, neck, jaw, back, or upper stomach.' },
        { tag: 'Sudden', title: 'Shortness of Breath', desc: 'Sudden breathlessness while resting — can happen even without strong chest pain.' },
        { tag: 'Silent Sign', title: 'Cold Sweat & Nausea', desc: 'Unexplained cold sweating, sudden dizziness, lightheadedness, or vomiting.' }
      ],
      actionTitle: 'Immediate Action & Treatment',
      actions: [
        { title: 'Call Emergency / Go Immediately', desc: 'Call 999 or head to the nearest cardiac emergency room right away. Never wait for antacids to work.' },
        { title: 'Keep Patient Calm & Seated', desc: 'Do not make the person walk or drive themselves. Loosen tight clothing and await medical evaluation.' },
        { title: 'Hospital Reperfusion Care', desc: 'Doctors perform an urgent ECG and restore artery blood flow via clot-busting therapy or angioplasty (stent).' }
      ],
      calloutTitle: 'Time is Muscle',
      calloutDesc: 'Every minute an artery stays blocked, heart tissue dies. Reaching the hospital in the first golden hour dramatically improves survival.',
      habitsTitle: 'Path to Recovery & Prevention',
      habits: [
        { title: 'Never Skip Prescribed Meds', desc: 'Take blood thinners, statins, or beta-blockers strictly as directed by your cardiologist.' },
        { title: 'Quit Tobacco Completely', desc: 'Smoking accelerates clot formation and doubles heart-attack risk even in your 30s.' },
        { title: 'Move 30 Min Daily', desc: 'Brisk walking strengthens the heart, lowers LDL cholesterol, and improves blood pressure.' },
        { title: 'Routine Lipid & BP Checks', desc: 'Monitor BP, blood sugar, and cholesterol yearly after age 30 — earlier with family history.' }
      ],
      faqs: [
        { q: 'What is the difference between a heart attack and cardiac arrest?', a: 'A heart attack is a circulation (“plumbing”) problem where an artery blocks blood flow. Cardiac arrest is an “electrical” emergency where the heart suddenly stops beating.' },
        { q: 'Are heart attack symptoms different for women or diabetics?', a: 'Yes. Women and people with diabetes more commonly experience shortness of breath, cold sweat, jaw/back pain, or sudden fatigue without intense chest pain.' },
        { q: 'Could chest discomfort after a meal really be my heart?', a: 'Yes. Many Bangladeshi patients lose critical hours treating cardiac chest pressure as “gas”. If discomfort comes with sweating, arm/jaw pain, or breathlessness, get an ECG immediately.' }
      ],
      reelIds: ['2711978869231149'],
      postNums: ['07', '09', '10']
    },
    'hypertension': {
      key: 'hypertension',
      nameEn: 'Hypertension',
      nameBn: 'উচ্চ রক্তচাপ',
      badges: ['Hypertension Awareness', 'Silent Killer'],
      headline: 'Lower the Pressure. Extend Your Life.',
      lead: 'High blood pressure usually has zero warning signs until it triggers a stroke, heart attack, or kidney failure. Knowing your numbers is the only way to stay safe.',
      kpiValue: '120 / 80',
      kpiLabel: 'Target healthy blood pressure (mmHg)',
      mechanismTitle: 'Why Blood Pressure Rises',
      mechanismIntro: 'Blood pressure is the force of blood pushing against artery walls. Persistently elevated pressure stiffens vessels and strains the heart, brain, and kidneys.',
      mechanisms: [
        { title: 'Primary Hypertension', desc: 'Develops gradually over years with no single cause (90–95% of adult cases), driven by age, diet, and genetics.' },
        { title: 'High Sodium Intake', desc: 'Excess salt causes the body to retain water, increasing blood volume and arterial pressure.' },
        { title: 'Secondary Causes', desc: 'Sometimes triggered by kidney disease, thyroid imbalance, sleep apnea, or frequent painkiller use.' }
      ],
      riskFactors: ['Extra Table Salt', 'Sedentary Lifestyle', 'Overweight', 'Family History', 'Chronic Stress', 'Tobacco & Smoking'],
      symptomsIntro: 'Most people with dangerous blood pressure feel completely normal. Severe spikes may cause warning signs.',
      symptoms: [
        { tag: 'Most Common', title: 'No Symptoms at All', desc: 'Hypertension silently damages arteries for years — only a BP cuff reveals it.' },
        { tag: 'Warning', title: 'Morning Headaches', desc: 'Persistent dull headaches at the back of the head when pressure spikes very high.' },
        { tag: 'Eye Strain', title: 'Blurred Vision', desc: 'High pressure can injure tiny blood vessels in the retina over time.' },
        { tag: 'Emergency', title: 'Chest Pain or Dizziness', desc: 'Seek immediate medical evaluation if high BP accompanies chest pain, numbness, or breathlessness.' }
      ],
      actionTitle: 'Diagnosis & Control Plan',
      actions: [
        { title: 'Measure Properly & Regularly', desc: 'Sit quietly for 5 minutes with back supported and arm at heart level. Keep a written BP log.' },
        { title: 'Cut Salt Below 5g / Day', desc: 'Remove raw table salt, cut salty snacks/pickles, and watch hidden sodium in packaged foods.' },
        { title: 'Stay Consistent with Medicine', desc: 'A normal reading means your medicine is working — never stop or halve doses on your own.' }
      ],
      calloutTitle: 'Check It, Don\'t Guess It',
      calloutDesc: 'WHO recommends adults keep total salt under 5 grams (less than one teaspoon) per day and check blood pressure routinely after age 30.',
      habitsTitle: 'Daily BP-Friendly Habits',
      habits: [
        { title: 'DASH-Style Bangladeshi Plate', desc: 'Load up on leafy greens, vegetables, dal, and potassium-rich fruits while cutting salty fried snacks.' },
        { title: '150 Min Weekly Movement', desc: '30 minutes of brisk walking 5 days a week can lower systolic BP by 5–8 mmHg.' },
        { title: 'Prioritize 7–8 Hours Sleep', desc: 'Short, fragmented sleep raises stress hormones that keep nighttime blood pressure high.' },
        { title: 'Manage Daily Stress', desc: 'Breathing breaks, reducing screen overload, and regular physical activity calm vascular tension.' }
      ],
      faqs: [
        { q: 'My BP is normal now — can I stop taking my medicine?', a: 'No. Your BP is normal because the medicine is doing its job. Stopping suddenly can trigger a dangerous rebound spike and stroke. Only your doctor should adjust doses.' },
        { q: 'Does stress cause high blood pressure?', a: 'Stress causes temporary pressure spikes and often drives poor sleep, overeating, and smoking — all of which raise long-term blood pressure.' },
        { q: 'How often should I check my BP if I feel healthy?', a: 'At least once a year after age 30, and more frequently if your readings exceed 130/80 or if hypertension runs in your family.' }
      ],
      reelIds: ['2711978869231149', '2394015058060741'],
      postNums: ['10', '09']
    },
    'diabetes': {
      key: 'diabetes',
      nameEn: 'Diabetes',
      nameBn: 'ডায়াবেটিস',
      badges: ['Metabolic Health', 'Preventable'],
      headline: 'Manage Your Levels. Protect Your Future.',
      lead: 'Diabetes develops quietly for years before harming eyes, kidneys, nerves, and the heart. Early testing, balanced portions, and steady habits protect your organs for life.',
      kpiValue: 'HbA1c',
      kpiLabel: '3-month blood sugar check (6.5%+ = diabetes)',
      mechanismTitle: 'Why Diabetes Happens',
      mechanismIntro: 'Diabetes occurs when your body cannot properly produce or respond to insulin — the hormone that moves glucose from blood into cells for energy.',
      mechanisms: [
        { title: 'Insulin Resistance (Type 2)', desc: 'Body cells stop responding efficiently to insulin, leaving excess sugar circulating in blood.' },
        { title: 'No Insulin Production (Type 1)', desc: 'The immune system attacks pancreas cells, stopping natural insulin production.' },
        { title: 'Genetics & Lifestyle', desc: 'South Asian genetics, abdominal weight, sugary drinks, and inactivity significantly raise Type 2 risk.' }
      ],
      riskFactors: ['Overweight / Belly Fat', 'High Blood Pressure', 'Physical Inactivity', 'Age 35+ (South Asians)', 'Refined Carbs & Sugar', 'Family History'],
      symptomsIntro: 'Type 2 diabetes often progresses silently. Watch for the classic “3 P\'s” and subtle signs.',
      symptoms: [
        { tag: 'Polyuria', title: 'Frequent Urination', desc: 'Kidneys work overtime to flush excess glucose, causing frequent trips to the bathroom, especially at night.' },
        { tag: 'Polydipsia', title: 'Extreme Thirst', desc: 'Fluid loss from frequent urination triggers persistent, unquenchable thirst.' },
        { tag: 'Warning', title: 'Blurred Vision', desc: 'Fluctuating blood sugar swells the eye lens, blurring focus and risking retinal damage.' },
        { tag: 'Nerve & Skin', title: 'Slow-Healing Wounds', desc: 'Cuts, blisters, or foot sores heal slowly due to impaired circulation and nerve damage.' }
      ],
      actionTitle: 'Diagnosis & Management Plan',
      actions: [
        { title: 'Get Tested (HbA1c & Fasting)', desc: 'A simple blood test reveals your 3-month average sugar. Catching prediabetes early lets you reverse course.' },
        { title: 'Follow Prescribed Therapy', desc: 'Take Metformin, other oral meds, or insulin consistently as advised — never skip or self-adjust.' },
        { title: 'Rebalance Your Plate', desc: 'Fill half the plate with vegetables, a quarter with protein (fish/dal/egg), and a quarter with rice/roti.' }
      ],
      calloutTitle: 'Complications are Preventable',
      calloutDesc: 'Keeping blood sugar, blood pressure, and annual kidney/eye/foot exams on track lets you live a full, healthy life with diabetes.',
      habitsTitle: 'Daily Habits Living With Diabetes',
      habits: [
        { title: 'Check Your Feet Every Day', desc: 'Nerve damage can hide painless cuts or blisters — inspect soles daily (use a mirror if needed).' },
        { title: 'Annual Kidney & Eye Exams', desc: 'Ask your doctor for yearly urine albumin (ACR), serum creatinine/eGFR, and dilated eye checks.' },
        { title: 'Walk After Meals', desc: 'Even a 15–20 minute post-meal walk noticeably flattens blood-sugar spikes.' },
        { title: '5–10% Weight Reduction', desc: 'Modest, steady weight loss sharply improves insulin sensitivity.' }
      ],
      faqs: [
        { q: 'Does diabetes only happen from eating sweets?', a: 'No. Excess refined carbs, sedentary habits, belly fat, poor sleep, stress, and family genetics all drive Type 2 diabetes — not sugar alone.' },
        { q: 'Can Type 2 diabetes go into remission?', a: 'While there is no instant cure, early Type 2 diabetes can often be well-controlled and sometimes put into remission through sustained weight loss, diet, and exercise under medical guidance.' },
        { q: 'Do I have to give up rice completely?', a: 'Not necessarily. Controlling portion size (a quarter plate of rice alongside plenty of vegetables and protein) matters far more than eliminating traditional food altogether.' }
      ],
      reelIds: ['1734982628181912'],
      postNums: ['03', '06']
    },
    'piles': {
      key: 'piles',
      nameEn: 'Piles (Hemorrhoids)',
      nameBn: 'পাইলস (অর্শ)',
      badges: ['Piles Awareness', 'Treatable'],
      headline: 'Stop Suffering in Silence.',
      lead: 'Piles are extremely common in Bangladesh yet widely ignored out of embarrassment — or mistreated by unqualified quacks. Early diet care and proper medical advice prevent surgery.',
      kpiValue: '< 10%',
      kpiLabel: 'Cases actually require surgery when treated early',
      mechanismTitle: 'Why Piles Occur',
      mechanismIntro: 'Hemorrhoids are swollen veins in the lower rectum or around the anus caused by repeated excessive pressure on the pelvic blood vessels.',
      mechanisms: [
        { title: 'Chronic Constipation', desc: 'Hard stools and straining during bowel movements are the #1 trigger of swollen rectal veins.' },
        { title: 'Prolonged Toilet Sitting', desc: 'Sitting on the toilet for 15–30 minutes (often scrolling on a phone) pools blood in anal veins.' },
        { title: 'Pregnancy & Genetics', desc: 'Increased pelvic pressure during pregnancy, obesity, or inherited weak vein walls increase risk.' }
      ],
      riskFactors: ['Low-Fiber Diet', 'Low Water Intake', 'Phone Use on Toilet', 'Chronic Constipation', 'Heavy Lifting', 'Sedentary Sitting'],
      symptomsIntro: 'Symptoms vary between internal and external piles. Never ignore rectal bleeding — always get evaluated by a qualified doctor.',
      symptoms: [
        { tag: 'Common', title: 'Painless Bright Red Bleeding', desc: 'Seeing bright red blood on tissue or in the toilet bowl during or right after bowel movements.' },
        { tag: 'Discomfort', title: 'Itching & Irritation', desc: 'Persistent anal itching or dampness caused by mucus discharge.' },
        { tag: 'External', title: 'Pain & Swelling', desc: 'Tenderness, discomfort while sitting, or a painful lump around the anal opening.' },
        { tag: 'Prolapse', title: 'Tissue Protrusion', desc: 'Internal hemorrhoids pushing outward during straining, requiring medical grading.' }
      ],
      actionTitle: 'Home Care & Medical Treatment',
      actions: [
        { title: 'Boost Fiber & Water', desc: 'Eat leafy greens, fruits, whole grains, isabgol (psyllium husk), and 6–8 glasses of water daily to soften stool.' },
        { title: 'Warm Sitz Baths', desc: 'Soak the anal area in plain warm water for 10–15 minutes, 2–3 times daily to soothe swelling and pain.' },
        { title: 'See a Qualified Surgeon (Avoid Quacks)', desc: 'Most cases resolve with medicine or painless clinic procedures (rubber band ligation). Avoid corrosive “herbal paste” treatments.' }
      ],
      calloutTitle: 'Hydration + Fiber First',
      calloutDesc: 'Never assume all rectal bleeding is “just piles” — fissures, polyps, or colorectal conditions need proper medical evaluation.',
      habitsTitle: 'Preventing Recurrence',
      habits: [
        { title: 'Leave Your Phone Outside', desc: 'Keep toilet visits under 5 minutes — prolonged sitting silently worsens hemorrhoids.' },
        { title: 'Don\'t Delay the Urge', desc: 'Holding stool dries it out and makes straining inevitable later.' },
        { title: 'Never Strain Hard', desc: 'Use a small footstool to elevate knees slightly, making bowel passage easier.' },
        { title: 'Stay Active Daily', desc: 'Regular walking stimulates healthy gut motility and relieves pelvic vein congestion.' }
      ],
      faqs: [
        { q: 'Is surgery always necessary for piles?', a: 'No. Fewer than 10% of piles patients need surgery. Early stages respond very well to diet, hydration, creams, and quick non-surgical procedures.' },
        { q: 'Is rectal bleeding always caused by piles?', a: 'No. While piles are common, bleeding can also signal anal fissures, polyps, or colorectal cancer. Always consult a registered doctor.' },
        { q: 'Are street-side “painless herbal paste” cures safe?', a: 'Absolutely not. Unregulated caustic pastes often cause severe tissue burns, strictures, and dangerous infections. See a registered physician or colorectal surgeon.' }
      ],
      reelIds: [],
      postNums: ['13', '16']
    },
    'stroke': {
      key: 'stroke',
      nameEn: 'Stroke',
      nameBn: 'স্ট্রোক',
      badges: ['Brain Emergency', 'BE FAST'],
      headline: 'Face Drooping? Act Now — Every Minute Counts.',
      lead: 'A stroke cuts blood supply to part of the brain. Recognizing sudden face droop, arm weakness, or slurred speech — even if it fades — and rushing to a stroke-ready hospital saves speech, movement, and life.',
      kpiValue: 'BE FAST',
      kpiLabel: 'Note the exact time symptoms started',
      mechanismTitle: 'Why Strokes Happen',
      mechanismIntro: 'Brain cells lose oxygen rapidly when an artery feeding the brain becomes blocked (ischemic stroke) or bursts (hemorrhagic stroke).',
      mechanisms: [
        { title: 'Blocked Artery (Ischemic)', desc: 'About 85% of strokes happen when a clot blocks blood flow to brain tissue.' },
        { title: 'Brain Bleed (Hemorrhagic)', desc: 'Uncontrolled high blood pressure can rupture a weakened brain blood vessel.' },
        { title: 'Mini-Stroke (TIA)', desc: 'Temporary symptoms that disappear within minutes are an urgent warning of a major stroke ahead.' }
      ],
      riskFactors: ['Uncontrolled High BP', 'Diabetes', 'Smoking', 'High Cholesterol', 'Heart Rhythm Issues', 'Physical Inactivity'],
      symptomsIntro: 'Stroke hits suddenly. Even ONE of these signs is a hospital emergency — do not wait to see if it improves.',
      symptoms: [
        { tag: 'F · Face', title: 'One Side Droops', desc: 'Ask the person to smile — does one side of the face droop or feel numb?' },
        { tag: 'A · Arms', title: 'Sudden Arm Weakness', desc: 'Ask them to raise both arms — does one arm drift downward or feel heavy?' },
        { tag: 'S · Speech', title: 'Slurred or Garbled Speech', desc: 'Sudden trouble speaking, slurring words, or difficulty understanding simple sentences.' },
        { tag: 'B & E', title: 'Balance or Sudden Vision Loss', desc: 'Sudden loss of balance, severe unexplained headache, or sudden trouble seeing in one or both eyes.' }
      ],
      actionTitle: 'Emergency Response Steps',
      actions: [
        { title: 'Note the Exact Start Time', desc: 'Doctors need to know when the patient was last seen normal to decide on clot-busting therapy.' },
        { title: 'Rush to a CT-Scan Hospital', desc: 'Call an ambulance immediately. Do not give food, water, or unprescribed pills while swallowing may be impaired.' },
        { title: 'Follow Stroke Rehab Early', desc: 'Physiotherapy, speech therapy, and strict BP/sugar control rebuild independence after stroke.' }
      ],
      calloutTitle: 'Even If Symptoms Disappear, Go',
      calloutDesc: 'A “mini-stroke” (TIA) resolves quickly but signals a very high risk of a full stroke within days. Immediate evaluation prevents catastrophe.',
      habitsTitle: 'Preventing a Stroke',
      habits: [
        { title: 'Control Blood Pressure First', desc: 'Hypertension is the single biggest preventable driver of stroke in Bangladesh.' },
        { title: 'Keep Diabetes & Lipids in Range', desc: 'Steady blood sugar and cholesterol prevent arterial plaque buildup.' },
        { title: 'Stop All Tobacco & Jorda', desc: 'Both smoked and smokeless tobacco damage blood vessel linings.' },
        { title: 'Teach Your Family the Signs', desc: 'A stroke patient often cannot call for help themselves — family awareness saves them.' }
      ],
      faqs: [
        { q: 'Should I give aspirin at home if I suspect a stroke?', a: 'No! Never give aspirin before a CT scan — if the stroke is caused by a brain bleed (hemorrhagic), aspirin can make the bleeding worse.' },
        { q: 'If slurred speech clears up after 10 minutes, is it safe to stay home?', a: 'No. That could be a TIA (mini-stroke), which is a red-alert warning of an impending major stroke. Go to the hospital the same day.' },
        { q: 'Why does the hospital ask for the exact time symptoms started?', a: 'Clot-busting medication for ischemic stroke is most effective within a strict early window (typically 4.5 hours from onset).' }
      ],
      reelIds: ['2394015058060741'],
      postNums: ['01', '10']
    },
    'kidney': {
      key: 'kidney',
      nameEn: 'Kidney Health',
      nameBn: 'কিডনি রোগ ও সুরক্ষা',
      badges: ['Silent Progression', 'Early Detection'],
      headline: 'Protect Your Filters Before Symptoms Appear.',
      lead: 'Chronic kidney disease rarely causes pain in its early stages. Uncontrolled diabetes, high blood pressure, and over-the-counter painkillers are the biggest silent threats in Bangladesh.',
      kpiValue: '2 Tests',
      kpiLabel: 'Simple yearly blood (eGFR) + urine (ACR) check',
      mechanismTitle: 'Why Kidneys Get Damaged',
      mechanismIntro: 'Millions of microscopic filters (nephrons) clean waste and balance fluid every minute. High pressure, excess sugar, and nephrotoxic drugs scar them permanently.',
      mechanisms: [
        { title: 'Diabetes & High BP', desc: 'Together they cause over two-thirds of chronic kidney disease by damaging delicate kidney vessels.' },
        { title: 'Frequent Painkillers (NSAIDs)', desc: 'Unprescribed painkillers constrict kidney blood flow and silently injure kidney tissue over time.' },
        { title: 'Late Discovery', desc: 'Kidneys can lose a large share of function before swelling or fatigue finally show up.' }
      ],
      riskFactors: ['Diabetes', 'High Blood Pressure', 'OTC Painkillers (NSAIDs)', 'Unverified Herbal Remedies', 'High-Salt Diet', 'Family History'],
      symptomsIntro: 'Early kidney disease is silent — testing is essential. Watch for these warning clues.',
      symptoms: [
        { tag: 'Early Clue', title: 'Persistent Foamy Urine', desc: 'Thick foam in urine that doesn\'t vanish quickly may indicate protein (albumin) leaking from kidneys.' },
        { tag: 'Fluid Retention', title: 'Swollen Feet or Puffy Eyes', desc: 'Puffiness around eyes in the morning or swelling in ankles and feet.' },
        { tag: 'Systemic', title: 'Unexplained Fatigue', desc: 'Buildup of waste products and anemia cause persistent tiredness and poor appetite.' },
        { tag: 'Urinary', title: 'Changes in Urination', desc: 'Waking often at night to urinate, blood-tinged urine, or reduced urine output.' }
      ],
      actionTitle: 'How to Catch & Slow Kidney Disease',
      actions: [
        { title: 'Get Annual Blood & Urine Tests', desc: 'If you have diabetes or high BP, ask your doctor yearly for serum creatinine (eGFR) and urine albumin (ACR).' },
        { title: 'Stop Unprescribed Painkillers', desc: 'Avoid taking over-the-counter painkillers repeatedly for joint or back aches without medical guidance.' },
        { title: 'Control BP, Sugar & Salt', desc: 'Keeping blood pressure and blood sugar on target dramatically slows kidney decline.' }
      ],
      calloutTitle: 'Two Simple Tests Save Kidneys',
      calloutDesc: 'A basic blood test shows how well kidneys filter, and a urine test spots protein leakage years before dialysis is ever needed.',
      habitsTitle: 'Everyday Kidney Protection',
      habits: [
        { title: 'Drink Clean Water Steadily', desc: 'Stay comfortably hydrated (unless a kidney/heart doctor gave you a fluid limit).' },
        { title: 'Avoid Unverified “Miracle” Herbs', desc: 'Unknown herbal powders and heavy-metal concoctions are a common cause of sudden kidney injury.' },
        { title: 'Watch Hidden Salt', desc: 'Lowering salt reduces blood pressure load on your kidneys immediately.' },
        { title: 'Review Medications Yearly', desc: 'Ask your doctor to check whether any regular pills affect kidney function.' }
      ],
      faqs: [
        { q: 'Does foamy urine always mean kidney disease?', a: 'Not always — fast urine flow or mild dehydration can cause bubbles. But persistent, thick foam warrants a simple, inexpensive urine routine/albumin test.' },
        { q: 'Which painkillers are risky for kidneys?', a: 'Frequent or high-dose NSAID painkillers (like ibuprofen, diclofenac, naproxen, ketorolac) taken without supervision can harm kidneys — especially in older adults, diabetics, or dehydrated people.' },
        { q: 'Can kidney damage be reversed?', a: 'Sudden (acute) kidney injury often recovers if treated promptly. Chronic scarring cannot be reversed, but early detection can protect remaining kidney function for decades.' }
      ],
      reelIds: ['1165876649691640', '1734982628181912'],
      postNums: ['06', '09', '10']
    }
  };

  return { FB_PAGE_URL, FB_REELS_URL, getFbEmbedUrl, reels, posts, guides };
})();
