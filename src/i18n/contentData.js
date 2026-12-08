export const MOODS_BY_LANG = {
  id: [
    {
      id: 'blooming',
      label: 'Mekar',
      score: 5,
      quote: 'Kamu memancarkan energi hangat hari ini! Nikmati setiap kemajuan kecilmu.',
    },
    {
      id: 'sunny',
      label: 'Cerah',
      score: 4,
      quote: 'Terasa stabil dan bersemangat. Waktu yang pas untuk menyiram kebiasaan baikmu.',
    },
    {
      id: 'cloudy',
      label: 'Berawan',
      score: 3,
      quote: 'Awan mendung juga membawa hujan yang menenangkan. Pelan-pelan saja hari ini.',
    },
    {
      id: 'rainy',
      label: 'Sendu',
      score: 2,
      quote: 'Tidak apa-apa merasa rapuh. Bloomy, keluarga, dan tenaga ahli siap menemanimu.',
    },
    {
      id: 'sleepy',
      label: 'Lelah',
      score: 2,
      quote: 'Baterai tubuhmu butuh istirahat. Tarik napas perlahan dan kurangi layar dulu ya.',
    },
  ],
  en: [
    {
      id: 'blooming',
      label: 'Bloom',
      score: 5,
      quote: 'You are radiating warm energy today! Celebrate every small step forward.',
    },
    {
      id: 'sunny',
      label: 'Sunny',
      score: 4,
      quote: 'Steady and uplifted today. A lovely moment to water your healthy habits.',
    },
    {
      id: 'cloudy',
      label: 'Cloudy',
      score: 3,
      quote: 'Even soft clouds bring gentle rain. Take things at your own calm pace today.',
    },
    {
      id: 'rainy',
      label: 'Rainy',
      score: 2,
      quote: "It's okay to feel tender. Bloomy, your family, and specialists are right beside you.",
    },
    {
      id: 'sleepy',
      label: 'Tired',
      score: 2,
      quote: 'Your energy battery needs gentle rest. Slow your breath and dim screens for a bit.',
    },
  ],
  ko: [
    {
      id: 'blooming',
      label: '활짝',
      score: 5,
      quote: '오늘 따뜻한 에너지가 빛나고 있어요! 작은 성장 하나하나를 마음껏 즐겨보세요.',
    },
    {
      id: 'sunny',
      label: '맑음',
      score: 4,
      quote: '안정적이고 기분 좋은 하루예요. 좋은 습관 새싹에 물 주기 딱 좋은 시간입니다.',
    },
    {
      id: 'cloudy',
      label: '흐림',
      score: 3,
      quote: '구름도 때로는 차분한 단비를 내려주죠. 오늘은 천천히 걸어가도 괜찮아요.',
    },
    {
      id: 'rainy',
      label: '우울',
      score: 2,
      quote: '마음이 여리게 느껴져도 괜찮아요. Bloomy와 가족, 전문가가 곁에 함께 있어요.',
    },
    {
      id: 'sleepy',
      label: '피곤',
      score: 2,
      quote: '몸과 마음의 배터리에 휴식이 필요해요. 숨을 고르고 잠시 화면을 멀리해 보세요.',
    },
  ],
};

export const PAT_AFFIRMATIONS_BY_LANG = {
  id: [
    'Kamu sudah berjuang hebat hari ini 🌸',
    'Bloomy kirim pelukan kelopak hangat! 💕',
    'Satu langkah kecil tetap sangat berarti 🌱',
    'Hati yang lembut juga menumbuhkan akar yang kuat ✨',
    'Jangan lupa lemaskan bahumu dan minum air putih 🍵',
  ],
  en: [
    "You've already done amazingly well today 🌸",
    'Bloomy sends a warm petal hug your way! 💕',
    'One tiny step still counts for so much 🌱',
    'A gentle heart grows deep, resilient roots ✨',
    'Remember to drop your shoulders and sip some water 🍵',
  ],
  ko: [
    '오늘도 정말 잘 버티고 해내셨어요 🌸',
    'Bloomy가 따뜻한 꽃잎 포옹을 보내요! 💕',
    '작은 한 걸음도 충분히 큰 의미가 있어요 🌱',
    '부드러운 마음에도 단단한 뿌리가 자랍니다 ✨',
    '어깨 힘을 빼고 물 한 잔 마시는 것도 잊지 마세요 🍵',
  ],
};

export const PLANT_LABELS_BY_LANG = {
  id: ['Tunas Kecil', 'Daun Segar', 'Kuncup Mekar', 'Mekar Sempurna!'],
  en: ['Tiny Sprout', 'Fresh Leaves', 'Blooming Bud', 'Full Bloom!'],
  ko: ['작은 새싹', '싱그러운 잎', '피어나는 꽃봉오리', '활짝 만개!'],
};

export const JOURNAL_PROMPTS_BY_LANG = {
  id: [
    'Satu kemenangan kecil hari ini:',
    'Hal yang bikin aku tersenyum:',
    'Pemicu perilaku yang kusadari hari ini:',
  ],
  en: [
    'One tiny win from today:',
    'Something that made me smile:',
    'A behavior trigger I noticed today:',
  ],
  ko: [
    '오늘의 작은 승리 하나:',
    '오늘 나를 미소 짓게 한 일:',
    '오늘 알아차린 행동 트리거:',
  ],
};

export const FOCUS_CHIPS_DATA = [
  {
    id: 'calm',
    legacyLabel: 'Pikiran Tenang',
    icon: '🫧',
    bg: 'bg-lavender-100 dark:bg-lavender-400/20',
    filter: 'Psikolog',
    labels: {
      id: 'Pikiran Tenang',
      en: 'Calm Mind',
      ko: '평온한 마음',
    },
  },
  {
    id: 'sleep',
    legacyLabel: 'Tidur Berkualitas',
    icon: '🌙',
    bg: 'bg-butter-100 dark:bg-butter-300/20',
    filter: 'Psikiater',
    labels: {
      id: 'Tidur Berkualitas',
      en: 'Restful Sleep',
      ko: '숙면 케어',
    },
  },
  {
    id: 'nutrition',
    legacyLabel: 'Gizi Isi Piringku',
    icon: '🥗',
    bg: 'bg-matcha-100 dark:bg-matcha-400/20',
    filter: 'Ahli Gizi',
    labels: {
      id: 'Gizi Isi Piringku',
      en: 'Isi Piringku Diet',
      ko: '균형 식단 영양',
    },
  },
  {
    id: 'checkup',
    legacyLabel: 'Cek Kesehatan',
    icon: '🩺',
    bg: 'bg-sky-100 dark:bg-sky-400/20',
    filter: 'Dokter Umum',
    labels: {
      id: 'Cek Kesehatan',
      en: 'Health Screening',
      ko: '기초 건강검진',
    },
  },
  {
    id: 'immunity',
    legacyLabel: 'Nutrisi & Imun',
    icon: '🧬',
    bg: 'bg-sakura-100 dark:bg-sakura-400/20',
    filter: 'Dokter Gizi',
    labels: {
      id: 'Nutrisi & Imun',
      en: 'Clinical Immunity',
      ko: '면역·임상영양',
    },
  },
];

export const SESSION_STYLES_DATA = [
  {
    fmt: 'Video',
    legacyLabel: 'Video Konsultasi',
    icon: '🫖',
    bg: 'bg-sakura-100 dark:bg-sakura-400/20',
    labels: {
      id: 'Video Konsultasi',
      en: 'Video Consultation',
      ko: '화상 상담',
    },
    shortLabels: {
      id: 'Video',
      en: 'Video',
      ko: '화상',
    },
    descs: {
      id: 'Tatap muka hangat lewat video santai',
      en: 'Warm face-to-face talk via cozy video',
      ko: '편안한 분위기의 1:1 화상 대화',
    },
  },
  {
    fmt: 'Audio',
    legacyLabel: 'Telepon Audio',
    icon: '🎧',
    bg: 'bg-matcha-100 dark:bg-matcha-400/20',
    labels: {
      id: 'Telepon Audio',
      en: 'Voice Call',
      ko: '음성 통화',
    },
    shortLabels: {
      id: 'Audio',
      en: 'Audio',
      ko: '음성',
    },
    descs: {
      id: 'Ngobrol nyaman lewat suara tanpa kamera',
      en: 'Comfortable voice chat with camera off',
      ko: '카메라 부담 없이 목소리로 편하게 상담',
    },
  },
  {
    fmt: 'Chat',
    legacyLabel: 'Chat Pribadi',
    icon: '💌',
    bg: 'bg-lavender-100 dark:bg-lavender-400/20',
    labels: {
      id: 'Chat Pribadi',
      en: 'Private Chat',
      ko: '프라이빗 채팅',
    },
    shortLabels: {
      id: 'Chat',
      en: 'Chat',
      ko: '채팅',
    },
    descs: {
      id: 'Pesan teks tenang sesuai ritme kamu',
      en: 'Quiet text messaging at your own pace',
      ko: '내 속도에 맞춰 주고받는 차분한 텍스트 상담',
    },
  },
];

export const PROFESSION_LABELS = {
  Semua: { id: 'Semua', en: 'All', ko: '전체' },
  Psikolog: { id: 'Psikolog', en: 'Psychologist', ko: '심리상담사' },
  Psikiater: { id: 'Psikiater', en: 'Psychiatrist', ko: '정신과 전문의' },
  'Dokter Umum': { id: 'Dokter Umum', en: 'General Doctor', ko: '일반의(GP)' },
  'Ahli Gizi': { id: 'Ahli Gizi', en: 'Dietitian (RD)', ko: '영양사(RD)' },
  'Dokter Gizi': { id: 'Dokter Gizi', en: 'Clinical Nutrition MD', ko: '임상영양전문의' },
  Tersimpan: { id: 'Tersimpan', en: 'Saved', ko: '저장됨' },
};

export const THERAPISTS_DATA = [
  {
    id: 't1',
    name: 'Rania Pratiwi, M.Psi., Psikolog',
    profession: 'Psikolog',
    rating: 5.0,
    reviews: 184,
    rate: 'Rp150.000',
    avatar: { bg: '#FFE4EC', hair: '#4A3548', skin: '#FFE3D3', sweater: '#6EC48A', glasses: true },
    byLang: {
      id: {
        credentials: 'Psikolog Klinis · SIPP HIMPSI · Jakarta',
        strStatus: 'STR & SIPP Aktif',
        specialties: ['Psikolog', 'Cemas & Stres', 'P3LP & Remaja'],
        languages: ['Bahasa Indonesia', 'Inggris'],
        nextAvailable: 'Hari ini, 16.30 WIB',
        bio: 'Psikolog klinis remaja & keluarga yang memadukan pendekatan P3LP Kemenkes RI, CBT lembut, dan latihan Behavioral Intelligence.',
        greeting:
          'Halo! Saya Kak Rania. Tarik napas pelan dulu ya—apa yang paling terasa mengganjal hari ini?',
      },
      en: {
        credentials: 'Clinical Psychologist · SIPP HIMPSI · Jakarta',
        strStatus: 'Active STR & SIPP',
        specialties: ['Psychologist', 'Anxiety & Stress', 'P3LP & Youth'],
        languages: ['Indonesian', 'English'],
        nextAvailable: 'Today, 16.30 WIB',
        bio: 'Adolescent & family clinical psychologist blending Indonesia Kemenkes P3LP, gentle CBT, and Behavioral Intelligence coaching.',
        greeting:
          'Hi! I’m Rania. Take one slow breath first—what feels heaviest on your mind today?',
      },
      ko: {
        credentials: '임상심리전문가 · SIPP HIMPSI · 자카르타',
        strStatus: 'STR & SIPP 공인 활성',
        specialties: ['심리상담사', '불안·스트레스', 'P3LP·청소년'],
        languages: ['인도네시아어', '영어'],
        nextAvailable: '오늘 16.30 WIB',
        bio: '인도네시아 보건부(Kemenkes) P3LP 심리응급처치와 부드러운 인지행동치료(CBT), 행동지능(Behavioral Intelligence)을 결합해 청소년과 가족을 돌봅니다.',
        greeting:
          '안녕하세요! 라니아(Rania) 상담사예요. 먼저 천천히 숨을 한 번 쉬어볼까요—오늘 마음을 가장 무겁게 하는 일은 무엇인가요?',
      },
    },
  },
  {
    id: 't2',
    name: 'dr. Dimas Mahendra, Sp.KJ',
    profession: 'Psikiater',
    rating: 4.9,
    reviews: 129,
    rate: 'Rp250.000',
    avatar: { bg: '#EFE8FD', hair: '#312233', skin: '#E9C1A7', sweater: '#A78BFA', glasses: false },
    byLang: {
      id: {
        credentials: 'Psikiater · PDSKJI · Bandung',
        strStatus: 'STR & SIP Aktif',
        specialties: ['Psikiater', 'Gangguan Cemas', 'Tidur & Mood'],
        languages: ['Bahasa Indonesia', 'Sunda', 'Inggris'],
        nextAvailable: 'Hari ini, 18.00 WIB',
        bio: 'Dokter spesialis kedokteran jiwa yang mendampingi evaluasi klinis mood, gangguan tidur remaja/dewasa, dan terapi suportif menyeluruh.',
        greeting:
          'Selamat datang di ruang aman. Saya dr. Dimas—ceritakan keluhan tidur atau suasana hatimu tanpa sungkan.',
      },
      en: {
        credentials: 'Psychiatrist · PDSKJI · Bandung',
        strStatus: 'Active STR & SIP',
        specialties: ['Psychiatrist', 'Anxiety Disorders', 'Sleep & Mood'],
        languages: ['Indonesian', 'Sundanese', 'English'],
        nextAvailable: 'Today, 18.00 WIB',
        bio: 'Board-certified Indonesian psychiatrist guiding clinical mood assessment, adolescent/adult sleep care, and holistic supportive therapy.',
        greeting:
          'Welcome to a safe space. I’m dr. Dimas—feel free to share any sleep or mood struggles openly.',
      },
      ko: {
        credentials: '정신건강의학과 전문의 · PDSKJI · 반둥',
        strStatus: 'STR & SIP 공인 활성',
        specialties: ['정신과 전문의', '불안 장애', '수면·기분'],
        languages: ['인도네시아어', '순다어', '영어'],
        nextAvailable: '오늘 18.00 WIB',
        bio: '임상 기분 평가, 청소년·성인 수면 장애 관리 및 포괄적 지지 치료를 전문으로 하는 인도네시아 정신과 전문의입니다.',
        greeting:
          '안전한 공간에 오신 걸 환영해요. 저는 디마스(Dimas) 전문의입니다—수면이나 기분 고민을 편하게 들려주세요.',
      },
    },
  },
  {
    id: 't3',
    name: 'dr. Nadya Kusuma',
    profession: 'Dokter Umum',
    rating: 4.9,
    reviews: 162,
    rate: 'Rp65.000',
    avatar: { bg: '#E0F2FE', hair: '#4A3548', skin: '#F4CEB4', sweater: '#60A5FA', glasses: true },
    byLang: {
      id: {
        credentials: 'Dokter Umum ILP · IDI · Surabaya',
        strStatus: 'STR & SIP Aktif',
        specialties: ['Dokter Umum', 'Skrining CKG', 'GERMAS & Psikosomatis'],
        languages: ['Bahasa Indonesia', 'Jawa'],
        nextAvailable: 'Hari ini, 15.00 WIB',
        bio: 'Dokter layanan primer berpengalaman dalam Integrasi Layanan Primer (ILP) Kemenkes, Cek Kesehatan Gratis (CKG), dan keluhan psikosomatis.',
        greeting:
          'Halo! Saya dr. Nadya. Ada keluhan fisik seperti pusing, maag, lemas, atau ingin diskusi hasil skrining kesehatan?',
      },
      en: {
        credentials: 'Primary Care GP (ILP) · IDI · Surabaya',
        strStatus: 'Active STR & SIP',
        specialties: ['General Doctor', 'CKG Screening', 'GERMAS & Mind-Body'],
        languages: ['Indonesian', 'Javanese'],
        nextAvailable: 'Today, 15.00 WIB',
        bio: 'Primary care doctor experienced in Indonesia’s ILP community clinics, Free Health Screening (CKG), and stress-linked physical symptoms.',
        greeting:
          'Hello! I’m dr. Nadya. Are you experiencing headaches, stomach discomfort, fatigue, or reviewing CKG health screening results?',
      },
      ko: {
        credentials: '1차 의료 일반의 (ILP) · IDI · 수라바야',
        strStatus: 'STR & SIP 공인 활성',
        specialties: ['일반의(GP)', 'CKG 무료검진', 'GERMAS·심신증상'],
        languages: ['인도네시아어', '자바어'],
        nextAvailable: '오늘 15.00 WIB',
        bio: '인도네시아 보건부 1차 의료 통합(ILP), 무료 건강검진(CKG) 및 스트레스성 신체 증상(두통·위장 불편 등)을 폭넓게 상담합니다.',
        greeting:
          '안녕하세요! 나디아(Nadya) 의사예요. 두통이나 위장 불편감, 피로감이 있거나 CKG 건강검진 결과를 함께 보고 싶으신가요?',
      },
    },
  },
  {
    id: 't4',
    name: 'Ayu Wulandari, S.Gz., Dietisien (RD)',
    profession: 'Ahli Gizi',
    rating: 5.0,
    reviews: 147,
    rate: 'Rp110.000',
    avatar: { bg: '#E0F5E6', hair: '#5C3A2E', skin: '#F2C9AC', sweater: '#6EC48A', glasses: false },
    byLang: {
      id: {
        credentials: 'Ahli Gizi / Dietisien · PERSAGI · Yogyakarta',
        strStatus: 'STR & RD Aktif',
        specialties: ['Ahli Gizi', 'Isi Piringku', 'Batas G4-G1-L5'],
        languages: ['Bahasa Indonesia', 'Jawa', 'Inggris'],
        nextAvailable: 'Besok, 10.00 WIB',
        bio: 'Dietisien terdaftar yang menyusun menu harian praktis berbasis panduan Isi Piringku Kemenkes, batas G4-G1-L5, dan pola makan ramah emosi.',
        greeting:
          'Hai! Saya Kak Ayu, Ahli Gizi kamu. Yuk ceritakan pola makan, camilan manis, atau target gizi harianmu!',
      },
      en: {
        credentials: 'Registered Dietitian · PERSAGI · Yogyakarta',
        strStatus: 'Active STR & RD',
        specialties: ['Dietitian (RD)', 'Isi Piringku', 'G4-G1-L5 Limits'],
        languages: ['Indonesian', 'Javanese', 'English'],
        nextAvailable: 'Tomorrow, 10.00 WIB',
        bio: 'Registered Indonesian dietitian crafting practical meals aligned with Kemenkes Isi Piringku, G4-G1-L5 sugar/salt/fat limits, and mindful eating.',
        greeting:
          'Hi! I’m Ayu, your Registered Dietitian. Tell me about your daily meals, sweet cravings, or nutrition goals!',
      },
      ko: {
        credentials: '공인 임상영양사(RD) · PERSAGI · 욕야카르타',
        strStatus: 'STR & RD 공인 활성',
        specialties: ['영양사(RD)', 'Isi Piringku 균형접시', '당·나트륨 G4-G1-L5'],
        languages: ['인도네시아어', '자바어', '영어'],
        nextAvailable: '내일 10.00 WIB',
        bio: 'Kemenkes RI ‘내 접시 채우기(Isi Piringku)’ 기준과 G4-G1-L5(설탕·소금·지방) 권장량에 맞춘 실생활 식단과 감정적 식습관 케어를 돕습니다.',
        greeting:
          '안녕하세요! 영양사 아유(Ayu)입니다. 평소 식단이나 단 음식 습관, 오늘의 영양 목표를 편하게 이야기해 주세요!',
      },
    },
  },
  {
    id: 't5',
    name: 'dr. Reza Pratama, Sp.GK',
    profession: 'Dokter Gizi',
    rating: 4.9,
    reviews: 112,
    rate: 'Rp220.000',
    avatar: { bg: '#FFF9D9', hair: '#3B2C38', skin: '#D4A184', sweater: '#FF8FAB', glasses: true },
    byLang: {
      id: {
        credentials: 'Dokter Spesialis Gizi Klinik · PDGKI · Jakarta',
        strStatus: 'STR & SIP Aktif',
        specialties: ['Dokter Gizi', 'Terapi Nutrisi', 'Anemia & Imunitas'],
        languages: ['Bahasa Indonesia', 'Inggris'],
        nextAvailable: 'Hari ini, 19.30 WIB',
        bio: 'Dokter spesialis gizi klinik untuk penanganan medis status gizi, anemia remaja, kelelahan kronis, serta sinergi nutrisi terhadap kesehatan otak.',
        greeting:
          'Salam sehat! Saya dr. Reza (Sp.GK). Mari kita lihat kebutuhan nutrisi klinis atau keluhan energi tubuhmu hari ini.',
      },
      en: {
        credentials: 'Clinical Nutrition MD · PDGKI · Jakarta',
        strStatus: 'Active STR & SIP',
        specialties: ['Clinical Nutrition MD', 'Medical Nutrition', 'Anemia & Immunity'],
        languages: ['Indonesian', 'English'],
        nextAvailable: 'Today, 19.30 WIB',
        bio: 'Medical clinical nutrition specialist supporting youth anemia, chronic fatigue recovery, and brain-gut nutritional synergy.',
        greeting:
          'Warm greetings! I’m dr. Reza (Sp.GK). Let’s look into your clinical nutrition needs or energy levels today.',
      },
      ko: {
        credentials: '임상영양의학 전문의 · PDGKI · 자카르타',
        strStatus: 'STR & SIP 공인 활성',
        specialties: ['임상영양전문의', '임상 영양 치료', '빈혈·면역력'],
        languages: ['인도네시아어', '영어'],
        nextAvailable: '오늘 19.30 WIB',
        bio: '청소년 빈혈, 만성 피로 회복, 뇌 건강과 장-영양 시너지를 의학적으로 진단·치료하는 인도네시아 임상영양 전문의입니다.',
        greeting:
          '건강한 인사 전해요! 임상영양의 레자(Reza, Sp.GK)입니다. 오늘 필요한 임상 영양이나 피로 회복 고민을 함께 살펴볼까요?',
      },
    },
  },
];

export const QUICK_CHIPS_BY_PROFESSION = {
  nutrition: {
    id: [
      'Tanya porsi Isi Piringku 🥗',
      'Sering lemas & kurang fokus 🧬',
      'Cara kurangi gula G4-G1-L5 🍵',
    ],
    en: [
      'Ask about Isi Piringku portions 🥗',
      'Often tired & low focus 🧬',
      'How to cut G4-G1-L5 sugar 🍵',
    ],
    ko: [
      'Isi Piringku 식단 비율 질문 🥗',
      '자주 피곤하고 집중이 안 돼요 🧬',
      'G4-G1-L5 당·나트륨 줄이는 법 🍵',
    ],
  },
  gp: {
    id: [
      'Sering pusing & maag saat stres 🩺',
      'Info Cek Kesehatan Gratis (CKG) 🏥',
      'Badan mudah capek akhir-akhir ini 🌙',
    ],
    en: [
      'Headaches & stomach upset under stress 🩺',
      'Free Health Screening (CKG) info 🏥',
      'Feeling unusually tired lately 🌙',
    ],
    ko: [
      '스트레스 받으면 두통·속쓰림이 와요 🩺',
      'Kemenkes 무료건강검진(CKG) 문의 🏥',
      '요즘 몸이 쉽게 피로해요 🌙',
    ],
  },
  psychiatrist: {
    id: [
      'Sulit tidur & gelisah malam hari 🌙',
      'Jantung berdebar tiba-tiba 🫧',
      'Ingin evaluasi mood 7 hari 📊',
    ],
    en: [
      'Trouble sleeping & nighttime restlessness 🌙',
      'Sudden racing heartbeat 🫧',
      'Review my 7-day mood rhythm 📊',
    ],
    ko: [
      '밤에 잠이 안 오고 초조해요 🌙',
      '갑자기 심장이 두근거려요 🫧',
      '7일간 기분 변화를 점검하고 싶어요 📊',
    ],
  },
  psychologist: {
    id: [
      'Lagi merasa cemas hari ini 🫧',
      'Capek banget & susah tidur 🌙',
      'Ada kemenangan kecil hari ini! 🌸',
    ],
    en: [
      'Feeling anxious today 🫧',
      'Exhausted & hard to rest 🌙',
      'Had a small win today! 🌸',
    ],
    ko: [
      '오늘 마음이 불안해요 🫧',
      '너무 지치고 쉬기가 어려워요 🌙',
      '오늘 작은 성취가 있었어요! 🌸',
    ],
  },
};

export const BEHAVIORAL_INTRO_BY_LANG = {
  id: {
    title: 'Apa itu Behavioral Intelligence?',
    subtitle:
      'Kemampuan memahami pola pikir, emosi, pemicu kebiasaan, dan memilih respons sadar daripada reaksi impulsif.',
    pillars: [
      {
        icon: '🔍',
        label: 'Sadari Pemicu',
        desc: 'Kenali situasi yang memicu stres atau kebiasaan kurang sehat',
      },
      {
        icon: '⏸️',
        label: 'Jeda 6 Detik',
        desc: 'Beri ruang sebelum merespons saat emosi terasa tinggi',
      },
      {
        icon: '🌱',
        label: 'Kebiasaan Kecil',
        desc: 'Ubah langkah besar menjadi aksi <2 menit yang konsisten',
      },
    ],
  },
  en: {
    title: 'What is Behavioral Intelligence?',
    subtitle:
      'The skill of understanding thought patterns, emotions, and habit triggers—choosing mindful responses instead of impulsive reactions.',
    pillars: [
      {
        icon: '🔍',
        label: 'Spot Triggers',
        desc: 'Notice situations that spark stress or unhelpful loops',
      },
      {
        icon: '⏸️',
        label: '6-Sec Pause',
        desc: 'Create calm breathing space before reacting strongly',
      },
      {
        icon: '🌱',
        label: 'Micro-Habits',
        desc: 'Turn big goals into consistent under-2-minute actions',
      },
    ],
  },
  ko: {
    title: '행동지능(Behavioral Intelligence)이란?',
    subtitle:
      '자신의 생각 패턴과 감정, 습관 트리거를 이해하고 충동적 반응 대신 의식적이고 건강한 반응을 선택하는 능력입니다.',
    pillars: [
      {
        icon: '🔍',
        label: '트리거 인식',
        desc: '스트레스나 해로운 습관을 유발하는 상황 파악하기',
      },
      {
        icon: '⏸️',
        label: '6초 마음 멈춤',
        desc: '감정이 고조될 때 반응 전 여유 공간 만들기',
      },
      {
        icon: '🌱',
        label: '2분 미세습관',
        desc: '큰 목표를 2분 이내의 꾸준한 행동으로 바꾸기',
      },
    ],
  },
};

export const CURRICULUM_MODULES_DATA = [
  {
    id: 'p3lp-kemenkes',
    track: 'kemenkes',
    icon: '🩹',
    dailyActionIcon: '🫶',
    correctIdx: 0,
    byLang: {
      id: {
        trackLabel: 'Kurikulum Kemenkes RI',
        badge: '🏥 Kemenkes RI',
        duration: '4 mnt',
        title: 'P3LP: Pertolongan Pertama Luka Psikologis',
        source: 'Direktorat Kesehatan Jiwa · Kemenkes RI',
        summary:
          'Panduan resmi Kemenkes RI untuk merespons tekanan batin pada diri sendiri maupun teman dengan prinsip Lihat, Dengar, dan Hubungkan (3L).',
        keyPoints: [
          'Lihat: amati perubahan perilaku, keluhan fisik berulang, atau tanda kewalahan tanpa menghakimi.',
          'Dengar: dengarkan dengan penuh empati tanpa terburu-buru menasihati atau membandingkan masalah.',
          'Hubungkan: arahkan ke orang tua terpercaya, Psikolog/Psikiater, atau layanan gratis Kemenkes Healing119.id (119 ext. 8).',
        ],
        dailyActionLabel: 'Tarik 3 napas tenang & cek perasaan teman/diri sendiri',
        quiz: {
          question: 'Apa 3 langkah inti P3LP menurut Kemenkes RI?',
          options: [
            'Lihat, Dengar, Hubungkan',
            'Abaikan, Tunggu, Lupakan',
            'Kritik, Bandingkan, Hukum',
          ],
          explanation:
            'Tepat! Prinsip P3LP Kemenkes adalah Lihat tanda distress, Dengar dengan empati, lalu Hubungkan ke dukungan keluarga atau tenaga ahli/Healing119.id.',
        },
      },
      en: {
        trackLabel: 'Kemenkes RI Curriculum',
        badge: '🏥 Kemenkes RI',
        duration: '4 min',
        title: 'P3LP: Psychological First Aid (Look, Listen, Link)',
        source: 'Mental Health Directorate · Kemenkes RI',
        summary:
          'Official Indonesia Ministry of Health guide for responding safely to emotional distress in yourself or friends using Look, Listen, and Link.',
        keyPoints: [
          'Look: notice sudden behavior shifts, recurring physical tension, or signs of overwhelm without judging.',
          'Listen: listen with patient empathy without rushing to lecture or compare pain.',
          'Link: connect to a trusted parent, Psychologist/Psychiatrist, or free Kemenkes Healing119.id (119 ext. 8).',
        ],
        dailyActionLabel: 'Take 3 slow breaths & gently check in on yourself or a friend',
        quiz: {
          question: 'What are the 3 core steps of P3LP by Kemenkes RI?',
          options: [
            'Look, Listen, Link',
            'Ignore, Wait, Forget',
            'Criticize, Compare, Punish',
          ],
          explanation:
            'Spot on! Kemenkes P3LP stands for Look for signs of distress, Listen with empathy, and Link to family, specialists, or Healing119.id.',
        },
      },
      ko: {
        trackLabel: 'Kemenkes RI 커리큘럼',
        badge: '🏥 Kemenkes RI',
        duration: '4분',
        title: 'P3LP: 심리적 응급처치 (살피기·듣기·연결하기)',
        source: '인도네시아 보건부 정신건강국 · Kemenkes RI',
        summary:
          '자신이나 친구가 심리적 압박감을 겪을 때 ‘살피기(Lihat)·듣기(Dengar)·연결하기(Hubungkan)’ 3원칙으로 안전하게 대응하는 공식 가이드입니다.',
        keyPoints: [
          '살피기(Look): 판단 없이 행동 변화, 반복되는 신체 불편감, 압도되는 신호를 알아차립니다.',
          '듣기(Listen): 성급히 조언하거나 문제를 비교하지 않고 공감하며 경청합니다.',
          '연결하기(Link): 신뢰하는 부모님, 심리상담사/전문의, 또는 보건부 무료 Healing119.id (119 ext. 8)로 연결합니다.',
        ],
        dailyActionLabel: '편안히 심호흡 3번 하고 나와 친구의 마음 안부 살피기',
        quiz: {
          question: 'Kemenkes RI가 권장하는 P3LP의 3가지 핵심 단계는 무엇인가요?',
          options: [
            '살피기(Lihat), 듣기(Dengar), 연결하기(Hubungkan)',
            '무시하기, 기다리기, 잊어버리기',
            '비판하기, 비교하기, 질책하기',
          ],
          explanation:
            '정답입니다! Kemenkes P3LP는 고통의 신호를 살피고, 공감으로 들은 뒤, 가족·전문가 또는 Healing119.id 지원으로 연결하는 것이 핵심입니다.',
        },
      },
    },
  },
  {
    id: 'isi-piringku-ggl',
    track: 'kemenkes',
    icon: '🍽️',
    dailyActionIcon: '🥗',
    correctIdx: 1,
    byLang: {
      id: {
        trackLabel: 'Kurikulum Kemenkes RI',
        badge: '🥗 Kemenkes RI',
        duration: '5 mnt',
        title: 'Isi Piringku & Batas G4-G1-L5 Kemenkes',
        source: 'Ayo Sehat · Pedoman Gizi Seimbang Kemenkes RI',
        summary:
          'Gula darah stabil dan asupan serat/protein memengaruhi fokus belajar dan kestabilan suasana hati sepanjang hari.',
        keyPoints: [
          'Isi Piringku: 1/2 piring sayur dan buah, 1/4 makanan pokok (nasi/ubi/jagung), dan 1/4 lauk berprotein (ikan, telur, tempe, ayam).',
          'Batas G4-G1-L5 harian: maksimal Gula 4 sdm (50g), Garam 1 sdt (5g), dan Lemak 5 sdm (67g).',
          'Minum 8 gelas air putih per hari agar terhindar dari dehidrasi ringan yang memicu rasa lelah & mudah cemas.',
        ],
        dailyActionLabel: 'Terapkan ½ piring sayur & buah saat makan utama',
        quiz: {
          question: 'Dalam panduan Isi Piringku Kemenkes RI, berapa porsi sayur dan buah dalam sekali makan?',
          options: [
            'Seperempat (1/4) bagian piring',
            'Setengah (1/2) bagian piring',
            'Hanya sebagai hiasan jika sempat',
          ],
          explanation:
            'Benar! Setengah (1/2) piring adalah sayur dan buah, sementara setengah lainnya dibagi rata untuk makanan pokok dan lauk berprotein.',
        },
      },
      en: {
        trackLabel: 'Kemenkes RI Curriculum',
        badge: '🥗 Kemenkes RI',
        duration: '5 min',
        title: 'Isi Piringku Plate & G4-G1-L5 Daily Limits',
        source: 'Ayo Sehat · Kemenkes RI Balanced Nutrition',
        summary:
          'Steady blood sugar, dietary fiber, and quality protein directly fuel study focus and emotional stability throughout the day.',
        keyPoints: [
          'Isi Piringku: 1/2 plate vegetables & fruit, 1/4 staple carbs (rice/sweet potato/corn), and 1/4 protein dishes (fish, egg, tempeh, chicken).',
          'Daily G4-G1-L5 cap: max 4 tbsp Sugar (50g), 1 tsp Salt (5g), and 5 tbsp Fat/Oil (67g).',
          'Drink 8 glasses of plain water daily to prevent mild dehydration that worsens fatigue and anxiety.',
        ],
        dailyActionLabel: 'Fill ½ plate with veggies & fruit at your main meal',
        quiz: {
          question: 'Under Indonesia’s Isi Piringku guideline, how much of a meal plate should be vegetables and fruit?',
          options: [
            'One quarter (1/4) of the plate',
            'One half (1/2) of the plate',
            'Only optional garnish when convenient',
          ],
          explanation:
            'Correct! Half (1/2) the plate is vegetables and fruit, while the other half is split evenly between staple carbs and protein.',
        },
      },
      ko: {
        trackLabel: 'Kemenkes RI 커리큘럼',
        badge: '🥗 Kemenkes RI',
        duration: '5분',
        title: '내 접시 채우기(Isi Piringku) & G4-G1-L5 기준',
        source: 'Ayo Sehat · 인도네시아 보건부 균형 영양 지침',
        summary:
          '안정적인 혈당과 식이섬유·단백질 섭취는 하루 종일 학습 집중력과 정서적 안정에 큰 영향을 줍니다.',
        keyPoints: [
          'Isi Piringku: 접시의 1/2은 채소와 과일, 1/4은 주식(밥·고구마·옥수수), 1/4은 단백질 반찬(생선·달걀·템페·닭고기)으로 구성합니다.',
          '하루 G4-G1-L5 상한: 설탕 최대 4큰술(50g), 소금 1작은술(5g), 지방 5큰술(67g) 이하.',
          '피로감과 불안을 키우는 경미한 탈수를 막기 위해 하루 물 8잔을 꾸준히 마십니다.',
        ],
        dailyActionLabel: '식사 때 접시의 절반(½)을 채소와 과일로 채우기',
        quiz: {
          question: 'Kemenkes RI ‘Isi Piringku(내 접시 채우기)’ 기준에서 한 끼 채소와 과일의 권장 비율은?',
          options: [
            '접시의 1/4',
            '접시의 절반(1/2)',
            '여유 있을 때만 고명 정도로 조금',
          ],
          explanation:
            '맞아요! 접시의 절반(1/2)을 채소·과일로 채우고, 나머지 절반을 주식(1/4)과 단백질(1/4)로 고르게 나눕니다.',
        },
      },
    },
  },
  {
    id: 'germas-ckg',
    track: 'kemenkes',
    icon: '🩺',
    dailyActionIcon: '🏃',
    correctIdx: 0,
    byLang: {
      id: {
        trackLabel: 'Kurikulum Kemenkes RI',
        badge: '🏃 Kemenkes RI',
        duration: '4 mnt',
        title: 'GERMAS, Tidur Sehat & Cek Kesehatan Gratis (CKG)',
        source: 'GERMAS & Integrasi Layanan Primer · Kemenkes RI',
        summary:
          'Kesehatan fisik dan kesehatan jiwa saling terkait erat. Skrining rutin membantu deteksi dini sebelum keluhan memberat.',
        keyPoints: [
          'Aktivitas fisik minimal 30 menit per hari (jalan cepat, bersepeda, peregangan) melepaskan endorfin pereda stres.',
          'Jaga higienitas tidur 8–9 jam (remaja) atau 7–8 jam (dewasa) dengan mematikan notifikasi gawai 30 menit sebelum tidur.',
          'Manfaatkan program Cek Kesehatan Gratis (CKG) di Puskesmas termasuk skrining kesehatan jiwa & konsultasi Dokter Umum.',
        ],
        dailyActionLabel: 'Gerak aktif 15–30 menit & jauhkan gawai sebelum tidur',
        quiz: {
          question: 'Di layanan primer Indonesia (ILP Kemenkes), siapa profesional awal yang melakukan skrining CKG & rujukan?',
          options: [
            'Dokter Umum di layanan primer / Puskesmas',
            'Tidak perlu tenaga kesehatan',
            'Menunggu sampai gejala sangat parah',
          ],
          explanation:
            'Betul! Dokter Umum di Integrasi Layanan Primer (ILP) / Puskesmas membantu skrining fisik & jiwa awal serta merujuk ke Psikolog, Psikiater, atau Dokter Gizi bila diperlukan.',
        },
      },
      en: {
        trackLabel: 'Kemenkes RI Curriculum',
        badge: '🏃 Kemenkes RI',
        duration: '4 min',
        title: 'GERMAS, Healthy Sleep & Free Health Screening (CKG)',
        source: 'GERMAS & Primary Care Integration (ILP) · Kemenkes RI',
        summary:
          'Physical and mental health work hand in hand. Routine primary checkups help spot early signs before stress deepens.',
        keyPoints: [
          'Move at least 30 minutes daily (brisk walk, cycling, stretching) to release natural stress-relieving endorphins.',
          'Protect sleep hygiene—8–9 hours for teens or 7–8 for adults—by silencing phone notifications 30 minutes before bed.',
          'Use Indonesia’s Free Health Screening (CKG) at Puskesmas clinics, including mental health screening with a General Doctor.',
        ],
        dailyActionLabel: 'Move actively 15–30 min & silence screens before bedtime',
        quiz: {
          question: 'In Indonesia’s ILP primary care network, who handles initial CKG screening and specialist referrals?',
          options: [
            'A General Doctor (Dokter Umum) at primary care / Puskesmas',
            'No healthcare professional needed',
            'Wait until symptoms become severe',
          ],
          explanation:
            'Correct! General Doctors in Indonesia’s ILP / Puskesmas clinics run initial physical & mental screenings and refer to Psychologists, Psychiatrists, or Clinical Nutritionists when needed.',
        },
      },
      ko: {
        trackLabel: 'Kemenkes RI 커리큘럼',
        badge: '🏃 Kemenkes RI',
        duration: '4분',
        title: 'GERMAS 건강생활, 숙면 & 무료건강검진(CKG)',
        source: 'GERMAS & 1차 의료 통합(ILP) · Kemenkes RI',
        summary:
          '신체 건강과 정신 건강은 긴밀히 연결되어 있습니다. 정기 검진(CKG)으로 증상이 심해지기 전에 조기 발견할 수 있습니다.',
        keyPoints: [
          '하루 최소 30분 신체 활동(빠르게 걷기, 자전거, 스트레칭)은 스트레스를 완화하는 엔도르핀을 분비합니다.',
          '취침 30분 전 기기 알림을 끄고 청소년 8~9시간, 성인 7~8시간의 건강한 수면 위생을 지킵니다.',
          '지역 보건소(Puskesmas)의 무료건강검진(CKG) 프로그램을 통해 일반의(Dokter Umum) 정신건강·신체 스크리닝을 활용해 보세요.',
        ],
        dailyActionLabel: '15~30분 가볍게 몸 움직이고 취침 전 화면 멀리하기',
        quiz: {
          question: '인도네시아 ILP 1차 의료에서 초기 CKG 검진과 전문의 의뢰를 담당하는 의료인은?',
          options: [
            '1차 의료기관 / Puskesmas의 일반의(Dokter Umum)',
            '의료진이 필요 없음',
            '증상이 매우 심해질 때까지 기다림',
          ],
          explanation:
            '정답입니다! ILP/보건소 일반의가 기초 신체·정신 스크리닝을 수행하고 필요시 심리학자, 정신과 전문의 또는 임상영양전문의로 연계합니다.',
        },
      },
    },
  },
  {
    id: 'bi-habit-loop',
    track: 'behavioral',
    icon: '🔄',
    dailyActionIcon: '🔄',
    correctIdx: 1,
    byLang: {
      id: {
        trackLabel: 'Behavioral Intelligence',
        badge: '🧠 Behavioral IQ',
        duration: '4 mnt',
        title: 'Behavioral Intelligence: Memahami Lingkar Kebiasaan',
        source: 'Bloomy Academy · Ilmu Perilaku Terapan',
        summary:
          'Setiap kebiasaan bekerja lewat 4 tahap: Pemicu (Cue) → Dorongan → Perilaku → Imbalan (Reward). Mengubah perilaku paling mudah dimulai dari mengenali pemicunya.',
        keyPoints: [
          'Alih-alih menyalahkan diri karena "malas" atau "impulsif", petakan dulu pemicu waktu, tempat, atau emosi bosan/lelah.',
          'Pertahankan pemicu dan imbalannya (rasa lega/nyaman), lalu ganti perilakunya (misalnya dari doomscrolling ke latihan napas 60 detik).',
          'Catat pemicu harian di Jurnal Bloomy untuk melatih kesadaran diri (metacognition).',
        ],
        dailyActionLabel: 'Catat 1 pemicu kebiasaan & ganti dengan 1 aksi sehat',
        quiz: {
          question: 'Apa cara paling efektif dalam Behavioral Intelligence untuk menghentikan kebiasaan doomscrolling malam hari?',
          options: [
            'Memarahi diri sendiri setiap kali gagal',
            'Mengenali pemicunya dan mengganti respons dengan ritual nyaman yang sehat',
            'Menghapus semua jam di kamar',
          ],
          explanation:
            'Tepat! Dengan mengganti respons sambil tetap memberi rasa lega yang sehat (misal musik tenang/napas Bloomy), otak lebih mudah membentuk kebiasaan baru.',
        },
      },
      en: {
        trackLabel: 'Behavioral Intelligence',
        badge: '🧠 Behavioral IQ',
        duration: '4 min',
        title: 'Behavioral Intelligence: Cracking the Habit Loop',
        source: 'Bloomy Academy · Applied Behavioral Science',
        summary:
          'Every habit follows 4 stages: Cue → Craving → Response → Reward. Sustainable change starts by mapping the cue instead of self-blame.',
        keyPoints: [
          'Rather than labeling yourself "lazy" or "impulsive", map out the time, location, or bored/tired emotion triggering the loop.',
          'Keep the cue and healthy reward (calm relief), then swap the routine—such as replacing late-night doomscrolling with 60s Bloomy breathing.',
          'Log one daily trigger in your Bloomy Journal to strengthen metacognitive self-awareness.',
        ],
        dailyActionLabel: 'Spot 1 habit trigger & swap it with 1 calming healthy action',
        quiz: {
          question: 'In Behavioral Intelligence, what is the most effective way to break late-night doomscrolling?',
          options: [
            'Scolding yourself every time you slip up',
            'Spotting the trigger and swapping in a healthier soothing ritual',
            'Removing all clocks from the bedroom',
          ],
          explanation:
            'Exactly! Swapping the routine while preserving healthy soothing relief lets your brain wire a sustainable habit effortlessly.',
        },
      },
      ko: {
        trackLabel: '행동지능 (BI)',
        badge: '🧠 Behavioral IQ',
        duration: '4분',
        title: '행동지능: 습관 루프(신호-열망-행동-보상) 이해하기',
        source: 'Bloomy 아카데미 · 응용 행동과학',
        summary:
          '모든 습관은 신호(Cue) → 열망 → 행동 → 보상(Reward)의 4단계로 작동합니다. 변화의 가장 쉬운 시작점은 자책이 아니라 신호(트리거)를 파악하는 것입니다.',
        keyPoints: [
          '“게으르다”거나 “충동적이다”라고 자책하기보다 시간, 장소, 지루함·피로 같은 촉발 요인을 먼저 기록해 보세요.',
          '신호와 보상(안도감·편안함)은 유지한 채 행동만 바꿉니다(예: 밤늦은 스마트폰 대신 60초 마음 호흡).',
          'Bloomy 성찰 일기에 하루 한 번 트리거를 적어 자기 인식(메타인지)을 키워보세요.',
        ],
        dailyActionLabel: '습관 트리거 1가지 알아차리고 건강한 행동 1개로 바꾸기',
        quiz: {
          question: '행동지능 관점에서 밤늦게 스마트폰을 계속 보는 습관(둠스크롤링)을 바꾸는 가장 효과적인 방법은?',
          options: [
            '실패할 때마다 스스로를 심하게 혼내기',
            '유발 신호를 파악하고 건강한 휴식 루틴으로 행동을 교체하기',
            '방 안의 모든 시계를 치워버리기',
          ],
          explanation:
            '정답입니다! 편안함이라는 보상은 지키면서 행동만 건강한 루틴(잔잔한 음악·Bloomy 호흡)으로 바꾸면 뇌가 새 습관을 훨씬 쉽게 받아들입니다.',
        },
      },
    },
  },
  {
    id: 'bi-jeda-6-detik',
    track: 'behavioral',
    icon: '⏸️',
    dailyActionIcon: '⏸️',
    correctIdx: 0,
    byLang: {
      id: {
        trackLabel: 'Behavioral Intelligence',
        badge: '🧠 Behavioral IQ',
        duration: '3 mnt',
        title: 'Jeda 6 Detik & Teknik STOP Regulasi Emosi',
        source: 'Bloomy Academy · Regulasi Emosi Berbasis Bukti',
        summary:
          'Gelombang emosi memuncak cepat di amigdala, namun memberi jeda 6 detik mengaktifkan korteks prefrontal agar keputusan tetap bijak.',
        keyPoints: [
          'S — Stop: hentikan sejenak aktivitas atau ketikan saat dada berdebar.',
          'T — Tarik napas perlahan: panjangkan embusan napas (misal pola 4-7-8) selama minimal 6 detik.',
          'O & P — Observasi sensasi tubuh, lalu Pilih respons paling sehat (bicara jujur, minum air, atau tekan SOS jika butuh bantuan).',
        ],
        dailyActionLabel: 'Praktikkan jeda 6 detik + napas STOP saat merasa tegang',
        quiz: {
          question: 'Mengapa jeda 6 detik sangat membantu saat emosi sedang memuncak?',
          options: [
            'Memberi waktu otak rasional aktif sebelum bereaksi impulsif',
            'Membuat kita melupakan semua tanggung jawab',
            'Agar orang lain menebak isi pikiran kita',
          ],
          explanation:
            'Benar! Jeda singkat menurunkan reaktivitas impulsif sehingga kita bisa memilih respons yang aman dan konstruktif.',
        },
      },
      en: {
        trackLabel: 'Behavioral Intelligence',
        badge: '🧠 Behavioral IQ',
        duration: '3 min',
        title: 'The 6-Second Pause & STOP Emotion Regulation',
        source: 'Bloomy Academy · Evidence-Based Emotional Regulation',
        summary:
          'Emotional waves peak quickly in the amygdala; taking just a 6-second pause gives the prefrontal cortex time to choose wisely.',
        keyPoints: [
          'S — Stop: pause typing, talking, or pacing as soon as your chest feels tight.',
          'T — Take a slow breath: lengthen your exhale (e.g., 4-7-8) for at least 6 calm seconds.',
          'O & P — Observe body sensations, then Proceed with the safest response (talk honestly, drink water, or tap SOS if needed).',
        ],
        dailyActionLabel: 'Practice the 6-second STOP pause whenever tension rises',
        quiz: {
          question: 'Why does a 6-second pause help so much when emotions suddenly spike?',
          options: [
            'It gives the rational brain time to engage before an impulsive reaction',
            'It makes us forget all responsibilities completely',
            'So others have to guess what we are thinking',
          ],
          explanation:
            'Yes! A brief deliberate pause lowers impulsive reactivity so you can choose a safe, constructive response.',
        },
      },
      ko: {
        trackLabel: '행동지능 (BI)',
        badge: '🧠 Behavioral IQ',
        duration: '3분',
        title: '6초 마음 멈춤 & STOP 감정 조절 기법',
        source: 'Bloomy 아카데미 · 근거 기반 감정 조절',
        summary:
          '감정의 파도는 편도체에서 빠르게 치솟지만, 단 6초만 멈추어도 전전두엽이 활성화되어 지혜로운 선택을 할 수 있습니다.',
        keyPoints: [
          'S — Stop(멈춤): 가슴이 두근거리면 하던 행동이나 입력을 잠시 멈춥니다.',
          'T — Take a breath(호흡): 4-7-8 호흡처럼 내쉬는 숨을 6초 이상 길게 가져갑니다.',
          'O & P — Observe & Proceed(관찰·선택): 몸의 감각을 살핀 뒤 가장 건강한 행동(솔직한 대화, 물 마시기, 필요시 SOS)을 선택합니다.',
        ],
        dailyActionLabel: '긴장될 때 6초 멈춤 + STOP 호흡 실천하기',
        quiz: {
          question: '감정이 순간적으로 치솟을 때 ‘6초 멈춤’이 큰 도움이 되는 이유는 무엇인가요?',
          options: [
            '충동적으로 반응하기 전에 이성적인 뇌가 작동할 시간을 주기 때문',
            '모든 책임을 완전히 잊어버리게 해 주기 때문',
            '다른 사람이 내 마음을 스스로 짐작하게 하기 위해',
          ],
          explanation:
            '정답입니다! 짧은 멈춤은 충동적 반사를 가라앉히고 안전하고 건설적인 대응을 고를 수 있게 해줍니다.',
        },
      },
    },
  },
  {
    id: 'bi-micro-habits',
    track: 'behavioral',
    icon: '🧩',
    dailyActionIcon: '🧩',
    correctIdx: 0,
    byLang: {
      id: {
        trackLabel: 'Behavioral Intelligence',
        badge: '🧠 Behavioral IQ',
        duration: '4 mnt',
        title: 'Micro-Habits & Habit Stacking Bersama Keluarga',
        source: 'Bloomy Academy · Dukungan Perilaku Keluarga',
        summary:
          'Perubahan jangka panjang lahir dari aksi super kecil (<2 menit) yang ditempelkan pada rutinitas yang sudah ada dan didukung apresiasi proses.',
        keyPoints: [
          'Habit Stacking: "Setelah sikat gigi pagi, aku minum 1 gelas air putih" atau "Setelah makan siang, aku tulis 1 hal yang disyukuri".',
          'Orang tua disarankan memakai Pujian Proses (Process Praise): memuji usaha dan konsistensi, bukan sekadar nilai akhir.',
          'Jika sehari terlewat, aturan Behavioral Intelligence adalah "jangan putus 2 hari berturut-turut"—lanjutkan saja tanpa rasa bersalah.',
        ],
        dailyActionLabel: 'Tempelkan 1 kebiasaan 2 menit setelah rutinitas makan/tidur',
        quiz: {
          question: 'Contoh dukungan orang tua yang sesuai prinsip Behavioral Intelligence adalah...',
          options: [
            'Memuji usaha kecil dan konsistensi harian anak (Process Praise)',
            'Hanya memuji jika hasil sempurna 100%',
            'Membandingkan grafik mood anak dengan orang lain',
          ],
          explanation:
            'Mantap! Pujian proses membangun motivasi intrinsik dan rasa aman anak untuk terus berlatih mengelola perilaku.',
        },
      },
      en: {
        trackLabel: 'Behavioral Intelligence',
        badge: '🧠 Behavioral IQ',
        duration: '4 min',
        title: 'Micro-Habits & Family Habit Stacking',
        source: 'Bloomy Academy · Family Behavioral Support',
        summary:
          'Lasting growth grows from tiny (<2 minute) actions anchored onto existing daily routines and reinforced with process praise.',
        keyPoints: [
          'Habit Stacking: "Right after brushing my teeth, I drink 1 glass of water" or "Right after lunch, I log 1 gratitude note."',
          'Parents thrive by using Process Praise—celebrating effort and steady consistency rather than perfection.',
          'If a day is missed, the Behavioral Intelligence rule is "never miss twice in a row"—simply restart guilt-free.',
        ],
        dailyActionLabel: 'Anchor one 2-minute micro-habit right after a meal or routine',
        quiz: {
          question: 'Which parent response matches Behavioral Intelligence best practices?',
          options: [
            'Praising small daily efforts and consistency (Process Praise)',
            'Only praising when results are 100% perfect',
            'Comparing mood charts against other children',
          ],
          explanation:
            'Spot on! Process praise nurtures intrinsic motivation and emotional safety so kids keep practicing healthy habits.',
        },
      },
      ko: {
        trackLabel: '행동지능 (BI)',
        badge: '🧠 Behavioral IQ',
        duration: '4분',
        title: '2분 미세습관 & 가족 습관 쌓기(Habit Stacking)',
        source: 'Bloomy 아카데미 · 가족 행동 지원 가이드',
        summary:
          '오래가는 변화는 기존 일상에 붙인 2분 이내의 아주 작은 실천과 가족의 ‘과정 칭찬(Process Praise)’에서 시작됩니다.',
        keyPoints: [
          '습관 쌓기: “아침 양치 직후 물 1잔 마시기” 또는 “점심 식사 후 감사한 일 1가지 적기”.',
          '부모님은 완벽한 결과보다 매일의 노력과 꾸준함을 인정하는 과정 칭찬(Process Praise)이 가장 효과적입니다.',
          '하루 빠지더라도 자책하지 말고 ‘이틀 연속 거르지 않기’ 원칙으로 가볍게 이어가세요.',
        ],
        dailyActionLabel: '식사나 양치 루틴 뒤에 2분 미세습관 1가지 연결하기',
        quiz: {
          question: '행동지능 원칙에 가장 잘 맞는 부모님의 응원 방식은 무엇인가요?',
          options: [
            '자녀의 작은 노력과 꾸준한 과정을 칭찬하기 (과정 칭찬)',
            '100% 완벽한 결과를 낼 때만 칭찬하기',
            '자녀의 기분 그래프를 다른 아이와 비교하기',
          ],
          explanation:
            '정답입니다! 과정 칭찬은 자녀의 내적 동기와 심리적 안전감을 키워 꾸준히 좋은 습관을 연습하게 돕습니다.',
        },
      },
    },
  },
];

export const SUBSCRIPTION_PLANS_DATA = [
  {
    id: 'free',
    monthlyPrice: 'Rp0',
    yearlyPrice: 'Rp0',
    color: 'matcha',
    limits: {
      weeklySessions: 1,
      weeklyChatMessages: 15,
      weeklySosAlerts: 2,
      weeklyReportExports: 1,
      maxGuardians: 1,
      maxCustomQuests: 3,
      therapistSosEscalation: false,
      multiGuardianAlert: false,
      weeklyArchiveAccess: false,
      lowMoodRiskAlerts: false,
      autoSundayDigest: 'basic',
    },
    byLang: {
      id: {
        name: 'Tunas Gratis',
        badge: '🌱 Gratis',
        period: '/bln',
        tagline: 'Kebiasaan harian Kemenkes & akses bantuan darurat dasar',
        highlights: [
          '1 sesi ahli & 15 pesan chat / minggu',
          '2 alert SOS ke orang tua (+ hotline 119 gratis 24 jam)',
          '1 wali terhubung & ringkasan mingguan dasar',
          'Akses penuh seluruh modul Kemenkes & Behavioral IQ',
        ],
      },
      en: {
        name: 'Sprout Free',
        badge: '🌱 Free',
        period: '/mo',
        tagline: 'Kemenkes daily habits & essential emergency SOS protection',
        highlights: [
          '1 specialist session & 15 chat messages / week',
          '2 guardian SOS alerts (+ free 24/7 ID 119 hotlines)',
          '1 linked guardian & basic weekly summary',
          'Full access to all Kemenkes & Behavioral IQ modules',
        ],
      },
      ko: {
        name: '새싹 무료',
        badge: '🌱 무료',
        period: '/월',
        tagline: 'Kemenkes 데일리 습관 관리 & 기본 SOS 긴급 알림',
        highlights: [
          '주간 전문가 상담 1회 & 채팅 15건',
          '보호자 SOS 알림 2회 (+ 24시간 인도네시아 119 무료 핫라인)',
          '보호자 1명 연결 & 기본 주간 요약 리포트',
          'Kemenkes · 행동지능 전체 교육 모듈 무료 이용',
        ],
      },
    },
  },
  {
    id: 'plus',
    monthlyPrice: 'Rp79.000',
    yearlyPrice: 'Rp63.000',
    popular: true,
    color: 'sakura',
    limits: {
      weeklySessions: 3,
      weeklyChatMessages: 100,
      weeklySosAlerts: 5,
      weeklyReportExports: 4,
      maxGuardians: 1,
      maxCustomQuests: 10,
      therapistSosEscalation: true,
      multiGuardianAlert: false,
      weeklyArchiveAccess: true,
      lowMoodRiskAlerts: true,
      autoSundayDigest: 'full',
    },
    byLang: {
      id: {
        name: 'Bloomy Plus',
        badge: '🌸 Plus',
        period: '/bln',
        tagline: 'Laporan mingguan lengkap, eskalasi Psikolog & pemantauan proaktif',
        highlights: [
          '3 sesi (Psikolog/Psikiater/Dokter/Gizi) & 100 pesan / mg',
          '5 SOS prioritas + eskalasi langsung Psikolog on-call',
          'Laporan lengkap, alert mood 2 hari turun & arsip 4 minggu',
          'Maksimal 10 quest kustom harian',
        ],
      },
      en: {
        name: 'Bloomy Plus',
        badge: '🌸 Plus',
        period: '/mo',
        tagline: 'Full weekly digests, Psychologist SOS escalation & proactive care',
        highlights: [
          '3 sessions (Psych/MD/Dietitian) & 100 chat msgs / wk',
          '5 priority SOS alerts + instant Psychologist escalation',
          'Full reports, 2-day low-mood alerts & 4-week archive',
          'Up to 10 custom daily quests',
        ],
      },
      ko: {
        name: 'Bloomy 플러스',
        badge: '🌸 플러스',
        period: '/월',
        tagline: '상세 주간 리포트, 대기 심리상담사 SOS 연계 & 선제 케어',
        highlights: [
          '주간 상담 3회(심리·의사·영양) & 채팅 100건',
          '우선 SOS 5회 + 대기 심리상담사 즉시 연결',
          '전체 리포트, 2일 연속 우울 알림 & 4주 보관함',
          '맞춤 데일리 퀘스트 최대 10개',
        ],
      },
    },
  },
  {
    id: 'family',
    monthlyPrice: 'Rp149.000',
    yearlyPrice: 'Rp119.000',
    color: 'lavender',
    limits: {
      weeklySessions: null,
      weeklyChatMessages: null,
      weeklySosAlerts: null,
      weeklyReportExports: null,
      maxGuardians: 2,
      maxCustomQuests: null,
      therapistSosEscalation: true,
      multiGuardianAlert: true,
      weeklyArchiveAccess: true,
      lowMoodRiskAlerts: true,
      autoSundayDigest: 'multi',
    },
    byLang: {
      id: {
        name: 'Keluarga Peduli',
        badge: '🏡 Keluarga',
        period: '/bln',
        tagline: 'Kuota tanpa batas untuk anak, Ibu & Ayah sekaligus',
        highlights: [
          'Konsultasi 5 profesi, chat & quest kustom tanpa batas',
          'SOS prioritas tanpa batas ke 2 wali (Ibu & Ayah) sekaligus',
          'Ekspor laporan mingguan tanpa batas & arsip penuh',
          'Integrasi catatan semangat keluarga & edukasi BI',
        ],
      },
      en: {
        name: 'Family Care',
        badge: '🏡 Family',
        period: '/mo',
        tagline: 'Unlimited care quotas for child, Mom & Dad together',
        highlights: [
          'Unlimited 5-profession visits, chat & custom quests',
          'Unlimited SOS dispatched to 2 guardians (Mom & Dad) at once',
          'Unlimited weekly report exports & full history archive',
          'Integrated family encouragement notes & BI modules',
        ],
      },
      ko: {
        name: '가족 케어',
        badge: '🏡 가족',
        period: '/월',
        tagline: '자녀·엄마·아빠 모두를 위한 무제한 통합 케어',
        highlights: [
          '5개 직군 상담, 채팅, 맞춤 퀘스트 무제한 이용',
          '보호자 2명(엄마 & 아빠) 동시 무제한 우선 SOS 알림',
          '주간 리포트 무제한 내보내기 & 전체 히스토리 열람',
          '가족 응원 메시지 & 행동지능 커리큘럼 통합 연동',
        ],
      },
    },
  },
];

export const SOS_REASONS_BY_LANG = {
  id: [
    {
      id: 'overwhelmed',
      icon: '🫧',
      label: 'Panik / Kewalahan',
      severity: 'high',
      description: 'Jantung berdebar, sesak, atau pikiran terasa penuh',
    },
    {
      id: 'distress',
      icon: '💔',
      label: 'Tekanan Emosi Berat',
      severity: 'high',
      description: 'Merasa sangat sedih, takut, atau tidak aman',
    },
    {
      id: 'sleepless',
      icon: '🌙',
      label: 'Gelisah / Sulit Tidur',
      severity: 'medium',
      description: 'Sulit menenangkan diri saat malam hari',
    },
    {
      id: 'call_now',
      icon: '🆘',
      label: 'Butuh Telepon Orang Tua',
      severity: 'urgent',
      description: 'Minta Ibu atau Ayah segera menelepon',
    },
  ],
  en: [
    {
      id: 'overwhelmed',
      icon: '🫧',
      label: 'Panic / Overwhelmed',
      severity: 'high',
      description: 'Racing heart, tight chest, or spiraling thoughts',
    },
    {
      id: 'distress',
      icon: '💔',
      label: 'Heavy Emotional Distress',
      severity: 'high',
      description: 'Feeling deeply sad, frightened, or unsafe',
    },
    {
      id: 'sleepless',
      icon: '🌙',
      label: 'Anxious / Can’t Sleep',
      severity: 'medium',
      description: 'Struggling to settle down at night',
    },
    {
      id: 'call_now',
      icon: '🆘',
      label: 'Need Parent Call Now',
      severity: 'urgent',
      description: 'Ask Mom or Dad to call right away',
    },
  ],
  ko: [
    {
      id: 'overwhelmed',
      icon: '🫧',
      label: '공황 / 감당 안 됨',
      severity: 'high',
      description: '심장이 두근거리거나 숨이 막히고 생각이 복잡할 때',
    },
    {
      id: 'distress',
      icon: '💔',
      label: '심한 정서적 고통',
      severity: 'high',
      description: '매우 슬프거나 두렵고 안전하지 않게 느껴질 때',
    },
    {
      id: 'sleepless',
      icon: '🌙',
      label: '불안 / 수면 어려움',
      severity: 'medium',
      description: '밤에 혼자 마음을 진정시키기 어려울 때',
    },
    {
      id: 'call_now',
      icon: '🆘',
      label: '부모님 통화 요청',
      severity: 'urgent',
      description: '엄마 또는 아빠에게 지금 전화 달라고 요청하기',
    },
  ],
};

export const EMERGENCY_HOTLINES_BY_LANG = {
  id: [
    {
      id: 'healing119',
      name: 'Healing119.id · Kemenkes RI',
      number: '119 ext. 8',
      tel: '119',
      region: 'Gratis 24 Jam · Konseling Jiwa Kemenkes',
    },
    {
      id: 'darurat112',
      name: 'Darurat Nasional Indonesia',
      number: '112',
      tel: '112',
      region: 'Bebas Pulsa 24 Jam · Seluruh Indonesia',
    },
    {
      id: 'sapa129',
      name: 'SAPA 129 · KemenPPPA',
      number: '129',
      tel: '129',
      region: 'Layanan Perlindungan Anak & Keluarga',
    },
    {
      id: 'psc119',
      name: 'PSC 119 · Kegawatdaruratan Medis',
      number: '119',
      tel: '119',
      region: 'Ambulans & Respons Cepat Kemenkes RI',
    },
  ],
  en: [
    {
      id: 'healing119',
      name: 'Healing119.id · Kemenkes RI',
      number: '119 ext. 8',
      tel: '119',
      region: 'Free 24/7 · Indonesia Mental Health Hotline',
    },
    {
      id: 'darurat112',
      name: 'Indonesia National Emergency',
      number: '112',
      tel: '112',
      region: 'Toll-Free 24/7 · Nationwide Indonesia',
    },
    {
      id: 'sapa129',
      name: 'SAPA 129 · KemenPPPA',
      number: '129',
      tel: '129',
      region: 'Child & Family Protection Line (ID)',
    },
    {
      id: 'psc119',
      name: 'PSC 119 · Medical Emergency',
      number: '119',
      tel: '119',
      region: 'Ambulance & Rapid Medical Response (ID)',
    },
  ],
  ko: [
    {
      id: 'healing119',
      name: 'Healing119.id · 인도네시아 보건부',
      number: '119 ext. 8',
      tel: '119',
      region: '24시간 무료 · Kemenkes 정신건강 상담',
    },
    {
      id: 'darurat112',
      name: '인도네시아 국가 긴급전화',
      number: '112',
      tel: '112',
      region: '24시간 무료 · 인도네시아 전국 통합 구조',
    },
    {
      id: 'sapa129',
      name: 'SAPA 129 · 여성·아동보호부',
      number: '129',
      tel: '129',
      region: '아동·청소년 및 가족 보호 핫라인 (ID)',
    },
    {
      id: 'psc119',
      name: 'PSC 119 · 응급 의료 출동',
      number: '119',
      tel: '119',
      region: 'Kemenkes 응급 구급차·의료 지원 (ID)',
    },
  ],
};

export const DAY_LABELS = {
  id: {
    Min: 'Min',
    Sen: 'Sen',
    Sel: 'Sel',
    Rab: 'Rab',
    Kam: 'Kam',
    Jum: 'Jum',
    Sab: 'Sab',
    'Hari ini': 'Hari ini',
  },
  en: {
    Min: 'Sun',
    Sen: 'Mon',
    Sel: 'Tue',
    Rab: 'Wed',
    Kam: 'Thu',
    Jum: 'Fri',
    Sab: 'Sat',
    'Hari ini': 'Today',
  },
  ko: {
    Min: '일',
    Sen: '월',
    Sel: '화',
    Rab: '수',
    Kam: '목',
    Jum: '금',
    Sab: '토',
    'Hari ini': '오늘',
  },
};

export const MONTH_NAMES = {
  id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  ko: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
};

export const LAST_WEEK_ARCHIVE_TEXT = {
  id: {
    label: 'Minggu Lalu (30 Nov – 6 Des)',
    highlightNote:
      'Hidrasi sore konsisten, menyelesaikan 1 modul Kemenkes, dan nol kejadian SOS minggu lalu.',
  },
  en: {
    label: 'Last Week (30 Nov – 6 Dec)',
    highlightNote:
      'Consistent afternoon hydration, completed 1 Kemenkes module, and zero SOS incidents last week.',
  },
  ko: {
    label: '지난주 (11월 30일 – 12월 6일)',
    highlightNote:
      '오후 수분 섭취를 꾸준히 지켰고 Kemenkes 모듈 1개를 완료했으며 지난주 SOS 알림은 0건이었습니다.',
  },
};

export const SEEDED_TEXTS = {
  quests: {
    q1: {
      id: 'Minum air putih (target 8 gelas)',
      en: 'Drink plain water (8 glasses goal)',
      ko: '생수 마시기 (목표 8잔)',
    },
    q2: {
      id: 'Porsi sayur & buah Isi Piringku',
      en: 'Isi Piringku veggies & fruit portion',
      ko: 'Isi Piringku 채소·과일 절반 채우기',
    },
    q3: {
      id: 'Napas sadar 3x & gerak 15 menit',
      en: '3x mindful breaths & 15m movement',
      ko: '마음 호흡 3회 & 15분 가벼운 운동',
    },
  },
  ecoHabits: {
    e1: {
      id: 'Pakai botol minum isi ulang',
      en: 'Use a reusable water bottle',
      ko: '다회용 물병(텀블러) 사용하기',
    },
    e2: {
      id: 'Jalan kaki atau bersepeda 15 mnt',
      en: 'Walk or cycle for 15 minutes',
      ko: '15분 걷기 또는 자전거 타기',
    },
    e3: {
      id: 'Makan sayur & buah lokal tanpa sisa',
      en: 'Finish local veggies & fruit waste-free',
      ko: '로컬 채소·과일 남김없이 먹기',
    },
  },
  journalEntries: {
    j1: {
      id: {
        date: 'Hari ini · 09.15 WIB',
        text: 'Sarapan pakai telur, tempe, dan pepaya sesuai Isi Piringku, lalu tarik napas tenang 5 menit sebelum belajar.',
      },
      en: {
        date: 'Today · 09.15 WIB',
        text: 'Had eggs, tempeh, and papaya following Isi Piringku for breakfast, then practiced 5 minutes of calm breathing before studying.',
      },
      ko: {
        date: '오늘 · 09.15 WIB',
        text: 'Isi Piringku 기준에 맞춰 달걀, 템페, 파파야로 아침을 먹고 공부 전 5분간 차분히 호흡했어요.',
      },
    },
    j2: {
      id: {
        date: 'Kemarin · 20.40 WIB',
        text: 'Menyadari pemicu doomscrolling saat capek, lalu pakai teknik jeda 6 detik dan langsung tidur lebih cepat.',
      },
      en: {
        date: 'Yesterday · 20.40 WIB',
        text: 'Spotted my tiredness doomscrolling trigger, used the 6-second pause, and went to sleep earlier.',
      },
      ko: {
        date: '어제 · 20.40 WIB',
        text: '피곤할 때 스마트폰을 오래 보게 되는 트리거를 알아차리고 6초 멈춤 기법으로 일찍 잠자리에 들었어요.',
      },
    },
  },
  sosEvents: {
    'sos-seed-1': {
      id: {
        timestamp: 'Kam · 21.20 WIB',
        resolvedAt: 'Kam · 21.42 WIB',
        note: 'Cemas menjelang ujian matematika; mempraktikkan jeda 6 detik & napas 4-7-8 sambil ditelepon Ibu.',
      },
      en: {
        timestamp: 'Thu · 21.20 WIB',
        resolvedAt: 'Thu · 21.42 WIB',
        note: 'Anxious before math exam; practiced 6-second pause & 4-7-8 breathing while Mom called.',
      },
      ko: {
        timestamp: '목 · 21.20 WIB',
        resolvedAt: '목 · 21.42 WIB',
        note: '수학 시험 전 불안감으로 SOS 호출; 엄마와 통화하며 6초 멈춤과 4-7-8 호흡을 함께 실천했어요.',
      },
    },
  },
  encouragementNotes: {
    'pn-1': {
      id: {
        text: 'Bangga dengan streak 7 harimu, Nak! Jangan lupa minum air & tekan SOS kapan pun terasa berat 🌷',
        timestamp: 'Hari ini · 08.10 WIB',
      },
      en: {
        text: 'So proud of your 7-day streak, sweetie! Remember to drink water & tap SOS anytime things feel heavy 🌷',
        timestamp: 'Today · 08.10 WIB',
      },
      ko: {
        text: '7일 연속 실천 정말 자랑스러워요! 물 마시는 거 잊지 말고 마음이 힘들 땐 언제든 SOS를 누르렴 🌷',
        timestamp: '오늘 · 08.10 WIB',
      },
    },
  },
  sentReports: {
    'rep-seed-1': {
      id: {
        sentAt: 'Minggu Lalu · 19.00 WIB',
        period: '30 Nov – 6 Des',
      },
      en: {
        sentAt: 'Last Sun · 19.00 WIB',
        period: '30 Nov – 6 Dec',
      },
      ko: {
        sentAt: '지난 일요일 · 19.00 WIB',
        period: '11월 30일 – 12월 6일',
      },
    },
  },
  relations: {
    Ibu: { id: 'Ibu', en: 'Mom', ko: '엄마' },
    Ayah: { id: 'Ayah', en: 'Dad', ko: '아빠' },
  },
};
