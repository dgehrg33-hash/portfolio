export type TranslationDictionary = Record<string, string>;

/**
 * Authoritative source English dictionary.
 * Every visible user-facing string, aria-label, metadata title, project copy,
 * skill category, contact copy, and 404 string lives under a stable key.
 */
export const EN_DICTIONARY: TranslationDictionary = {
  'meta.title': 'Abdulobriy Gofurov — Creative Developer & Digital Experiences',
  'meta.description':
    'Portfolio of Abdulobriy Gofurov, Creative Developer & Digital Experience Creator from Andijan, Uzbekistan.',
  'brand.tagline': 'Beyond the Ordinary.',

  // Preloader
  'preloader.subtitle': 'Digital Experience Architecture',
  'preloader.skip': 'Skip Intro',
  'preloader.enter': 'Enter Experience',
  'preloader.loading': 'Preparing spatial environment',

  // Navigation & Controls
  'nav.home': 'Home',
  'nav.about': 'About',
  'nav.work': 'Work',
  'nav.skills': 'Skills',
  'nav.contact': 'Contact',
  'nav.menu': 'Menu',
  'nav.closeMenu': 'Close menu',
  'nav.openMenu': 'Open navigation menu',
  'nav.skipToMain': 'Skip to main content',
  'nav.soundOn': 'Ambient Sound On',
  'nav.soundOff': 'Ambient Sound Off',
  'nav.soundToggleAria': 'Toggle subtle ambient sound',

  // Language Selector
  'lang.selectLabel': 'Select Language',
  'lang.searchPlaceholder': 'Search 100 languages...',
  'lang.emptySearch': 'No matching language found.',
  'lang.translating': 'Translating entire experience...',
  'lang.error': 'Translation service unavailable. Showing previous language.',
  'lang.rtlBadge': 'RTL',

  // Chapters
  'chapter.01': '01 — Introduction',
  'chapter.02': '02 — About Me',
  'chapter.03': '03 — Selected Works',
  'chapter.04': '04 — Creative Capabilities',
  'chapter.05': '05 — Technology Universe',
  'chapter.06': '06 — Experience & Collaboration',
  'chapter.07': '07 — Let’s Connect',

  // Hero
  'hero.kicker': 'Beyond the Ordinary',
  'hero.role': 'Creative Developer · Digital Experience Creator',
  'hero.description':
    'Building digital experiences where creativity meets technology.',
  'hero.subnote':
    'Andijan, Uzbekistan — Crafting atmospheric interfaces, interactive WebGL worlds, and thoughtful full-stack systems.',
  'hero.ctaPrimary': 'Explore Selected Works',
  'hero.ctaSecondary': 'About My Journey',
  'hero.scrollHint': 'Scroll to explore',
  'hero.webglFallback': 'Interactive spatial canvas suspended for reduced motion or hardware limits.',

  // Profile & About
  'profile.location': 'Andijan, Uzbekistan',
  'profile.russianLevel': 'Fluent communication',
  'profile.englishLabel': 'English',
  'profile.russianLabel': 'Russian',
  'profile.grade8': 'Grade 8 Student',
  'about.heading': 'More Than Just Code.',
  'about.introQuote':
    'I’m Abdulobriy, a creative developer from Uzbekistan. I enjoy transforming ideas into meaningful digital experiences through technology, creativity, and thoughtful design. I believe a website should not simply display information — it should make people feel something.',
  'about.storyParagraph1':
    'My journey in software development began with curiosity about how digital spaces are sculpted from logic and light. Over three dedicated years of IT studies at Meta IT School in Andijan, I built a strong foundation spanning frontend craft, backend systems, and interactive graphics.',
  'about.storyParagraph2':
    'As a student developer, I thrive in collaborative environments—working alongside designers, engineers, and project teams. Across more than 1,000 real-world projects I have contributed to, explored, or collaborated on, I have learned how thoughtful motion, architectural clarity, and resilient engineering turn ideas into unforgettable experiences.',
  'about.statEducationLabel': 'IT Studies',
  'about.statEducationValue': '3 Years · Meta IT School',
  'about.statProjectsLabel': 'Project Exposure',
  'about.statProjectsValue': '1,000+ Real-World Projects',
  'about.statLanguagesLabel': 'Communication',
  'about.statLanguagesValue': 'English C1–C2 · Russian Fluent · Uzbek Native',
  'about.timelineHeading': 'Creative Trajectory',

  // Timeline (Editable)
  'timeline.2023.title': 'Foundation',
  'timeline.2023.description': 'Started my IT learning journey.',
  'timeline.2024.title': 'Craft & Structure',
  'timeline.2024.description':
    'Continued developing programming and web development skills.',
  'timeline.2025.title': 'Breadth & Collaboration',
  'timeline.2025.description':
    'Expanded my work across different digital projects.',
  'timeline.2026.title': 'Atmospheric Horizons',
  'timeline.2026.description':
    'Continuing to explore creative development, advanced frontend experiences, and new technologies.',

  // Capabilities (Chapter 04)
  'cap.heading': 'Creative Capabilities',
  'cap.subtitle':
    'A balanced discipline uniting atmospheric motion, interactive shaders, and structured engineering.',
  'cap.item1.title': 'Interactive WebGL & Shaders',
  'cap.item1.desc':
    'Custom GLSL atmospheres, particle constellations, and cursor-reactive spatial fields tuned for fluid 60 FPS performance.',
  'cap.item2.title': 'Editorial Motion Systems',
  'cap.item2.desc':
    'Scroll-linked storytelling, typographic choreography, and tactile micro-interactions that respect user pacing and accessibility.',
  'cap.item3.title': 'Full-Stack Web Architecture',
  'cap.item3.desc':
    'End-to-end applications built with modern frameworks, clean API boundaries, relational and document storage, and secure server logic.',
  'cap.item4.title': 'Global Multilingual Products',
  'cap.item4.desc':
    'Internationalization-first interfaces supporting left-to-right and right-to-left scripts with structured translation pipelines.',

  // Projects (Chapter 03)
  'projects.heading': 'Selected Works',
  'projects.subtitle':
    'A curated editorial index of interactive concepts, web platforms, and collaborative digital experiments.',
  'projects.viewProject': 'View Project',
  'projects.liveDemo': 'Live Demo',
  'projects.closeModal': 'Close project details',
  'projects.contributionHeading': 'Contribution & Context',
  'projects.editableNote':
    'Project descriptions and role notes are configured centrally and remain editable.',
  'projects.archiveToggleOpen': 'Show Additional Projects & Experiments',
  'projects.archiveToggleClose': 'Hide Additional Projects & Experiments',
  'projects.archiveTitle': 'Additional Projects & Experiments',
  'projects.archiveSubtitle':
    'Exploratory studies, educational concepts, and interface experiments.',
  'projects.openExternalAria': 'Open live demo in new tab',

  // Project Categories
  'projects.cat.architecture': 'Architectural Showcase',
  'projects.cat.education': 'Educational Platform',
  'projects.cat.interactiveAi': 'Interactive AI Experience',
  'projects.cat.culinary': 'Culinary Brand Experience',
  'projects.cat.interactive': 'Interactive Gaming Hub',
  'projects.cat.healthcare': 'Healthcare Commerce',
  'projects.cat.automotive': 'Automotive Showcase',
  'projects.cat.storytelling': 'Interactive Storytelling',
  'projects.cat.hospitality': 'Luxury Hospitality',
  'projects.cat.commerce': 'Seasonal E-Commerce',
  'projects.cat.cultural': 'Cultural Digital Pavilion',
  'projects.cat.editorialExp': 'Thematic Web Experience',
  'projects.cat.systems': 'Systems Architecture',
  'projects.cat.productStudy': 'Product Presentation Study',
  'projects.cat.experimental': 'Experimental Interface',

  // Project Descriptions & Editable Contributions
  'projects.allianz.desc':
    'An architectural web showcase inspired by iconic stadium geometry, blending atmospheric dark lighting with structured spatial navigation.',
  'projects.allianz.role':
    'Frontend presentation, visual layout direction, and interactive section pacing (editable contribution note).',
  'projects.school24.desc':
    'An official digital portal presenting academic identity, structured school information, and clear community navigation.',
  'projects.school24.role':
    'Collaborative web development and interface implementation created in a team context (authorship and collaboration details editable).',
  'projects.bandup.desc':
    'A contemporary interactive web concept exploring creative audio-visual workflows and modern studio aesthetics.',
  'projects.bandup.role':
    'Interactive interface design and frontend experience exploration (editable contribution note).',
  'projects.flame.desc':
    'A rich culinary showcase pairing warm gastronomic storytelling with crisp menu exploration and modern layout rhythm.',
  'projects.flame.role':
    'Visual direction, responsive layout engineering, and menu interaction design (editable contribution note).',
  'projects.nexus.desc':
    'An energetic interactive arena web experience built around high-contrast dark surfaces, responsive navigation, and kinetic visual cues.',
  'projects.nexus.role':
    'Interface architecture and motion-driven frontend presentation (editable contribution note).',
  'projects.curanova.desc':
    'A clean digital pharmacy platform designed for clarity, structured product discovery, and reassuring healthcare usability.',
  'projects.curanova.role':
    'UI structure, accessible typography, and responsive storefront layout (editable contribution note).',
  'projects.valmora.desc':
    'A high-precision automotive showcase highlighting sculpted forms, dramatic lighting, and minimalist luxury presentation.',
  'projects.valmora.role':
    'Art direction, scroll presentation, and interactive showcase layout (editable contribution note).',
  'projects.disney.desc':
    'A narrative-driven web showcase inspired by cinematic worlds, layered visual cards, and expressive atmospheric transitions.',
  'projects.disney.role':
    'Creative frontend study focusing on visual atmosphere and layout storytelling (editable contribution note).',
  'projects.panda.desc':
    'A serene hospitality showcase crafted around architectural villas, natural calm, and effortless browsing flow.',
  'projects.panda.role':
    'Editorial layout design and responsive visual presentation (editable contribution note).',
  'projects.newyear.desc':
    'A festive seasonal retail storefront designed with clear product curation, atmospheric contrast, and joyful browsing.',
  'projects.newyear.role':
    'Frontend storefront layout and interactive catalog presentation (editable contribution note).',
  'projects.uzbekistan.desc':
    'A cultural digital showcase celebrating Uzbekistan’s heritage, architectural beauty, and contemporary national identity.',
  'projects.uzbekistan.role':
    'Visual storytelling, bilingual-ready structure, and responsive presentation (editable contribution note).',
  'projects.potter.desc':
    'An atmospheric thematic web experience channeling mysterious dark tones, typographic drama, and interactive discovery.',
  'projects.potter.role':
    'Interactive visual study and atmospheric styling (editable contribution note).',
  'projects.kestrel.desc':
    'A sleek systems-focused web platform emphasizing precision engineering, dark technical clarity, and modular structure.',
  'projects.kestrel.role':
    'System interface design and modular frontend implementation (editable contribution note).',
  'projects.metaIt.desc':
    'An educational showcase reflecting modern IT learning culture, structured curriculum clarity, and student growth.',
  'projects.metaIt.role':
    'Collaborative educational web concept and layout work (editable contribution note).',
  'projects.apple.desc':
    'A minimalist hardware product presentation study centered on clean typographic hierarchy, negative space, and crisp motion.',
  'projects.apple.role':
    'Frontend layout craftsmanship and scroll presentation study (editable contribution note).',
  'projects.saber.desc':
    'An experimental creative interface exploring sharp geometric composition, contrast, and kinetic visual rhythm.',
  'projects.saber.role':
    'Experimental interface direction and frontend prototyping (editable contribution note).',

  // Skills Universe (Chapter 05)
  'skills.heading': 'Technology Universe',
  'skills.subtitle':
    'A complete, searchable inventory of languages, frameworks, infrastructure, and creative tools explored across real-world projects.',
  'skills.searchPlaceholder': 'Search technologies, frameworks, databases, or tools...',
  'skills.allCategories': 'All Domains',
  'skills.totalLabel': 'Technologies Indexed',
  'skills.matchingLabel': 'Matching Results',
  'skills.expandAll': 'Expand All',
  'skills.collapseAll': 'Collapse All',
  'skills.emptySearch': 'No technologies matched your search query.',
  'skills.clearSearch': 'Clear search',
  'skills.proficiencyPrefix': 'Level',
  'skills.prof.Exploring': 'Exploring',
  'skills.prof.Familiar': 'Familiar',
  'skills.prof.Intermediate': 'Intermediate',
  'skills.prof.Advanced': 'Advanced',
  'skills.prof.Expert': 'Expert',
  'skills.cat.languages': 'Programming Languages',
  'skills.cat.frontend': 'Frontend Development',
  'skills.cat.backend': 'Backend Development',
  'skills.cat.frameworks': 'Frameworks & Libraries',
  'skills.cat.design': 'UI/UX & Design',
  'skills.cat.motion': 'Animation & Motion Design',
  'skills.cat.webgl': '3D & WebGL Development',
  'skills.cat.databases': 'Databases',
  'skills.cat.apis': 'APIs & Integrations',
  'skills.cat.security': 'Cybersecurity & Authentication',
  'skills.cat.cloud': 'Cloud & Hosting',
  'skills.cat.devops': 'DevOps & Infrastructure',
  'skills.cat.testing': 'Testing & Quality Assurance',
  'skills.cat.tools': 'Development Tools',
  'skills.cat.architecture': 'Architecture & Design Patterns',
  'skills.cat.ai': 'AI & Machine Learning',
  'skills.cat.data': 'Data Processing',
  'skills.cat.performance': 'Performance Optimization',

  // Collaboration (Chapter 06)
  'collab.heading': 'Experience & Collaboration',
  'collab.lead':
    'Great digital work rarely happens in isolation. I enjoy collaborating with multidisciplinary teams, contributing across diverse real-world projects, and translating shared ambition into reliable interfaces.',
  'collab.pillar1.title': 'Team-First Mindset',
  'collab.pillar1.desc':
    'Comfortable joining active codebases, pairing with designers, and communicating clearly across Uzbek, Russian, and C1–C2 English.',
  'collab.pillar2.title': 'Broad Project Exposure',
  'collab.pillar2.desc':
    'Hands-on experience across more than 1,000 real-world projects—building adaptability across industries, architectures, and design languages.',
  'collab.pillar3.title': 'Intentional Craftsmanship',
  'collab.pillar3.desc':
    'Every pixel, shader uniform, and keyboard focus state is treated as part of a unified human experience.',

  // Contact & Footer (Chapter 07)
  'contact.heading': "Let's Connect.",
  'contact.secondaryHeading': "Have an idea? Let's make it real.",
  'contact.description':
    'Every great digital experience starts with a conversation. Whether you have an interesting idea, a creative project, or simply want to connect, feel free to reach out.',
  'contact.channel.instagram': 'Instagram',
  'contact.channel.instagramSub': 'Visual updates & creative snapshots',
  'contact.channel.telegramMain': 'Telegram — Main',
  'contact.channel.telegramMainSub': 'Direct conversation & collaborations',
  'contact.channel.telegramSecond': 'Telegram — Second',
  'contact.channel.telegramSecondSub': 'Alternative direct channel',
  'contact.channel.email': 'Email',
  'contact.channel.emailSub': 'Project inquiries & formal messages',
  'contact.openChannel': 'Open',
  'contact.copyEmail': 'Copy Email',
  'contact.copiedEmail': 'Copied to clipboard',
  'contact.copyError': 'Unable to copy automatically',
  'footer.role': 'Creative Developer',
  'footer.tagline': 'Beyond the Ordinary.',
  'footer.navigation': 'Navigation',
  'footer.channels': 'Direct Channels',
  'footer.backToTop': 'Back to Top',
  'footer.rights': 'All rights reserved.',

  // 404 Page
  'notFound.code': '404',
  'notFound.title': 'Coordinates Not Found',
  'notFound.description':
    'The space you are looking for has shifted or does not exist in this digital universe.',
  'notFound.returnHome': 'Return to Portfolio',
};

/**
 * Native Uzbek (Latin) initial default experience — loads instantaneously with zero latency.
 */
export const UZ_DICTIONARY: TranslationDictionary = {
  'meta.title': 'Abdulobriy Gofurov — Kreativ Dasturchi va Raqamli Tajribalar',
  'meta.description':
    "O'zbekistonning Andijon shahridan kreativ dasturchi va raqamli tajribalar yaratuvchisi Abdulobriy Gofurovning portfoliosi.",
  'brand.tagline': 'Oddiylikdan tashqarida.',

  'preloader.subtitle': 'Raqamli Tajriba Arxitekturasi',
  'preloader.skip': "Kirishni o'tkazib yuborish",
  'preloader.enter': 'Tajribaga kirish',
  'preloader.loading': 'Fazoviy muhit tayyorlanmoqda',

  'nav.home': 'Bosh sahifa',
  'nav.about': 'Men haqimda',
  'nav.work': 'Loyihalar',
  'nav.skills': "Ko'nikmalar",
  'nav.contact': 'Aloqa',
  'nav.menu': 'Menyu',
  'nav.closeMenu': 'Menyuni yopish',
  'nav.openMenu': 'Navigatsiya menyusini ochish',
  'nav.skipToMain': "Asosiy kontentga o'tish",
  'nav.soundOn': 'Muhit ovozi yoqilgan',
  'nav.soundOff': "Muhit ovozi o'chirilgan",
  'nav.soundToggleAria': 'Mayin muhit ovozini yoqish yoki o‘chirish',

  'lang.selectLabel': 'Tilni tanlash',
  'lang.searchPlaceholder': '100 ta tildan qidirish...',
  'lang.emptySearch': 'Mos til topilmadi.',
  'lang.translating': "Butun sayt tarjima qilinmoqda...",
  'lang.error': "Tarjima xizmati vaqtincha mavjud emas. Avvalgi til saqlab qolindi.",
  'lang.rtlBadge': 'RTL',

  'chapter.01': '01 — Kirish',
  'chapter.02': '02 — Men haqimda',
  'chapter.03': '03 — Tanlangan loyihalar',
  'chapter.04': '04 — Kreativ imkoniyatlar',
  'chapter.05': '05 — Texnologiyalar olami',
  'chapter.06': '06 — Tajriba va hamkorlik',
  'chapter.07': "07 — Bog'lanaylik",

  'hero.kicker': 'Oddiylikdan tashqarida',
  'hero.role': 'Kreativ Dasturchi · Raqamli Tajribalar Yaratuvchisi',
  'hero.description':
    "Kreativlik va texnologiya tutashgan nuqtada raqamli tajribalar yarataman.",
  'hero.subnote':
    "Andijon, O'zbekiston — Atmosferik interfeyslar, interaktiv WebGL dunyolari va puxta full-stack tizimlar.",
  'hero.ctaPrimary': "Loyihalarni ko'rish",
  'hero.ctaSecondary': "Yo'lim haqida",
  'hero.scrollHint': "Kashf etish uchun aylantiring",
  'hero.webglFallback': "Kamaytirilgan harakat yoki qurilma cheklovi sababli fazoviy kanvas soddalashtirildi.",

  'profile.location': "Andijon, O'zbekiston",
  'profile.russianLevel': 'Erkin muloqot',
  'profile.englishLabel': 'Ingliz tili',
  'profile.russianLabel': 'Rus tili',
  'profile.grade8': "8-sinf o'quvchisi",
  'about.heading': 'Shunchaki koddan ko‘proq.',
  'about.introQuote':
    "Men Abdulobriyman, O'zbekistonlik kreativ dasturchiman. Texnologiya, ijodkorlik va puxta dizayn orqali g'oyalarni mazmunli raqamli tajribalarga aylantirishni yaxshi ko'raman. Ishonamanki, veb-sayt shunchaki ma'lumot ko'rsatmasligi — u insonlarga his-tuyg'u bera olishi kerak.",
  'about.storyParagraph1':
    "Dasturlashdagi yo'lim mantiq va yorug'lik uyg'unligidan qanday qilib raqamli makonlar yaralishiga bo'lgan qiziqishdan boshlandi. Andijondagi Meta IT School'dagi uch yillik izchil IT ta'limi davomida frontend mahorati, backend tizimlari va interaktiv grafikani qamrab oluvchi mustahkam poydevor yaratdim.",
  'about.storyParagraph2':
    "Talaba dasturchi sifatida jamoaviy muhitda — dizaynerlar, muhandislar va loyiha guruhlari bilan hamkorlikda ishlashdan zavq olaman. 1 000 dan ortiq real loyihalardagi ishtirokim, o'rganishlarim va hamkorlik tajribam davomida puxta harakat, arxitektura aniqligi va barqaror muhandislik g'oyalarni qanday unutilmas tajribaga aylantirishini o'rgandim.",
  'about.statEducationLabel': "IT Ta'lim",
  'about.statEducationValue': '3 yil · Meta IT School',
  'about.statProjectsLabel': 'Loyiha tajribasi',
  'about.statProjectsValue': '1 000+ Real loyihalar',
  'about.statLanguagesLabel': 'Muloqot tillari',
  'about.statLanguagesValue': "Ingliz C1–C2 · Rus erkin · O'zbek ona tili",
  'about.timelineHeading': "Ijodiy yo'nalish",

  'timeline.2023.title': 'Poydevor',
  'timeline.2023.description': "IT o'rganish yo'limni boshladim.",
  'timeline.2024.title': 'Mahorat va tuzilma',
  'timeline.2024.description':
    "Dasturlash va veb-ishlab chiqish ko'nikmalarini rivojlantirishda davom etdim.",
  'timeline.2025.title': 'Ko‘lam va hamkorlik',
  'timeline.2025.description':
    'Turli raqamli loyihalar doirasida faoliyatimni kengaytirdim.',
  'timeline.2026.title': 'Atmosferik ufqlar',
  'timeline.2026.description':
    "Kreativ dasturlash, ilg'or frontend tajribalari va yangi texnologiyalarni o'rganishda davom etmoqdaman.",

  'cap.heading': 'Kreativ Imkoniyatlar',
  'cap.subtitle':
    'Atmosferik harakat, interaktiv shaderlar va tizimli muhandislikni birlashtiruvchi muvozanatli yondashuv.',
  'cap.item1.title': 'Interaktiv WebGL va Shaderlar',
  'cap.item1.desc':
    '60 FPS ravon ishlashga moslashtirilgan maxsus GLSL muhitlari, zarracha yulduz turkumlari va kursorga javob beruvchi fazoviy maydonlar.',
  'cap.item2.title': 'Editorial Harakat Tizimlari',
  'cap.item2.desc':
    'Scroll bilan bog‘langan hikoyachilik, tipografik xoreografiya va foydalanuvchi qulayligini hurmat qiluvchi mikro-interaksiyalar.',
  'cap.item3.title': 'Full-Stack Veb Arxitekturasi',
  'cap.item3.desc':
    "Zamonaviy freymvorklar, toza API chegaralari, ma'lumotlar bazalari va xavfsiz server mantiqiga asoslangan yaxlit ilovalar.",
  'cap.item4.title': "Ko'p tilli Global Mahsulotlar",
  'cap.item4.desc':
    "Chapdan o'ngga va o'ngdan chapga yoziladigan tillarni qo'llab-quvvatlovchi tizimli xalqaro interfeyslar.",

  'projects.heading': 'Tanlangan Loyihalar',
  'projects.subtitle':
    'Interaktiv konsepsiyalar, veb-platformalar va hamkorlikdagi raqamli tajribalarning saralangan katalogi.',
  'projects.viewProject': "Loyihani ko'rish",
  'projects.liveDemo': 'Jonli Demo',
  'projects.closeModal': 'Loyiha tafsilotlarini yopish',
  'projects.contributionHeading': 'Hissa va Kontekst',
  'projects.editableNote':
    "Loyiha tavsiflari va rol ma'lumotlari markazlashtirilgan konfiguratsiya orqali tahrirlanadi.",
  'projects.archiveToggleOpen': "Qo'shimcha loyihalar va tajribalarni ko'rish",
  'projects.archiveToggleClose': "Qo'shimcha loyihalarni yashirish",
  'projects.archiveTitle': "Qo'shimcha Loyihalar va Tajribalar",
  'projects.archiveSubtitle':
    "Izlanish ishlari, ta'limiy konsepsiyalar va interfeys tajribalari.",
  'projects.openExternalAria': 'Jonli demoni yangi oynada ochish',

  'projects.cat.architecture': 'Arxitektura Namoyishi',
  'projects.cat.education': "Ta'lim Platformasi",
  'projects.cat.interactiveAi': 'Interaktiv AI Tajribasi',
  'projects.cat.culinary': 'Kulinariya Brend Tajribasi',
  'projects.cat.interactive': "Interaktiv O'yin Markazi",
  'projects.cat.healthcare': "Sog'liqni Saqlash Savdosi",
  'projects.cat.automotive': 'Avtomobil Namoyishi',
  'projects.cat.storytelling': 'Interaktiv Hikoyachilik',
  'projects.cat.hospitality': 'Hashamatli Mehmondo‘stlik',
  'projects.cat.commerce': 'Mavsumiy Elektron Tijorat',
  'projects.cat.cultural': 'Madaniy Raqamli Pavilon',
  'projects.cat.editorialExp': 'Tematik Veb Tajriba',
  'projects.cat.systems': 'Tizim Arxitekturasi',
  'projects.cat.productStudy': 'Mahsulot Taqdimoti Tadqiqi',
  'projects.cat.experimental': 'Eksperimental Interfeys',

  'projects.allianz.desc':
    "Afsonaviy stadion geometriyasidan ilhomlangan, qorong'u atmosferik yoritish va tuzilgan fazoviy navigatsiyani uyg'unlashtirgan arxitektura veb-namoyishi.",
  'projects.allianz.role':
    "Frontend taqdimoti, vizual joylashuv yo'nalishi va interaktiv bo'limlar ritmi (tahrirlanadigan eslatma).",
  'projects.school24.desc':
    "Maktabning rasmiy qiyofasi, tuzilgan ta'limiy ma'lumotlari va jamoa uchun qulay navigatsiyani taqdim etuvchi raqamli portal.",
  'projects.school24.role':
    "Jamoaviy muhitda yaratilgan hamkorlikdagi veb-ishlab chiqish va interfeys amalga oshirishi (mualliflik va hamkorlik tafsilotlari tahrirlanadi).",
  'projects.bandup.desc':
    "Zamonaviy studiya estetikasi va ijodiy audio-vizual ish jarayonlarini o'rganuvchi interaktiv veb-konsepsiya.",
  'projects.bandup.role':
    'Interaktiv interfeys dizayni va frontend tajriba tadqiqi (tahrirlanadigan eslatma).',
  'projects.flame.desc':
    'Issiq gastronomik hikoyachilikni aniq menyu ko‘rinishi va zamonaviy ritm bilan birlashtirgan kulinariya namoyishi.',
  'projects.flame.role':
    "Vizual yo'nalish, moslashuvchan joylashuv va menyu interaksiyasi dizayni (tahrirlanadigan eslatma).",
  'projects.nexus.desc':
    "Yuqori kontrastli qorong'u yuzalar, tezkor navigatsiya va dinamik vizual ishoralar asosida qurilgan interaktiv o'yin arenasi tajribasi.",
  'projects.nexus.role':
    'Interfeys arxitekturasi va harakatga asoslangan frontend taqdimoti (tahrirlanadigan eslatma).',
  'projects.curanova.desc':
    "Aniqlik, mahsulotlarni qulay topish va ishonchli tibbiy foydalanish qulayligi uchun yaratilgan raqamli dorixona platformasi.",
  'projects.curanova.role':
    "UI tuzilmasi, o'qishga qulay tipografiya va moslashuvchan do'kon sahifasi (tahrirlanadigan eslatma).",
  'projects.valmora.desc':
    'Haykaltarosh shakllar, dramatik yoritish va minimalistik hashamatni namoyish etuvchi yuqori aniqlikdagi avtomobil taqdimoti.',
  'projects.valmora.role':
    'Art-direkshn, scroll taqdimoti va interaktiv vitrina tuzilmasi (tahrirlanadigan eslatma).',
  'projects.disney.desc':
    "Kinematografik dunyolar, qatlamli vizual kartalar va ifodali atmosferik o'tishlardan ilhomlangan hikoyaviy veb-namoyish.",
  'projects.disney.role':
    'Vizual atmosfera va hikoyaviy joylashuvga qaratilgan kreativ frontend tadqiqi (tahrirlanadigan eslatma).',
  'projects.panda.desc':
    "Arxitektura villalari, tabiiy xotirjamlik va ravon ko'rish jarayoni atrofida yaratilgan mehmondo'stlik namoyishi.",
  'projects.panda.role':
    'Editorial maket dizayni va moslashuvchan vizual taqdimot (tahrirlanadigan eslatma).',
  'projects.newyear.desc':
    'Bayramona mahsulotlar saralamasi, atmosferik kontrast va qulay xarid muhiti bilan yaratilgan mavsumiy do‘kon.',
  'projects.newyear.role':
    'Frontend savdo interfeysi va interaktiv katalog taqdimoti (tahrirlanadigan eslatma).',
  'projects.uzbekistan.desc':
    "O'zbekistonning boy merosi, me'moriy go'zalligi va zamonaviy milliy qiyofasini tarannum etuvchi madaniy raqamli namoyish.",
  'projects.uzbekistan.role':
    "Vizual hikoyachilik, ko'p tilli tuzilma va moslashuvchan taqdimot (tahrirlanadigan eslatma).",
  'projects.potter.desc':
    "Sirli qorong'u ohanglar, dramatik tipografiya va interaktiv kashfiyotni mujassam etgan atmosferik tematik veb-tajriba.",
  'projects.potter.role':
    'Interaktiv vizual tadqiqot va atmosferik uslublash (tahrirlanadigan eslatma).',
  'projects.kestrel.desc':
    "Muhandislik aniqligi, texnik ravshanlik va modulli tuzilmaga urg'u beruvchi zamonaviy tizimli veb-platforma.",
  'projects.kestrel.role':
    'Tizim interfeysi dizayni va modulli frontend amalga oshirishi (tahrirlanadigan eslatma).',
  'projects.metaIt.desc':
    "Zamonaviy IT ta'lim madaniyati, aniq o'quv dasturi va o'quvchilar rivojini aks ettiruvchi ta'limiy namoyish.",
  'projects.metaIt.role':
    "Hamkorlikdagi ta'limiy veb-konsepsiya va maket ishlari (tahrirlanadigan eslatma).",
  'projects.apple.desc':
    "Toza tipografik iyerarxiya, bo'shliq muvozanati va aniq harakatga tayangan minimalistik qurilma taqdimoti tadqiqi.",
  'projects.apple.role':
    'Frontend maket mahorati va scroll taqdimoti tadqiqi (tahrirlanadigan eslatma).',
  'projects.saber.desc':
    'Keskin geometrik kompozitsiya, kontrast va kinetik vizual ritmni o‘rganuvchi eksperimental kreativ interfeys.',
  'projects.saber.role':
    "Eksperimental interfeys yo'nalishi va frontend prototiplash (tahrirlanadigan eslatma).",

  'skills.heading': 'Texnologiyalar Olami',
  'skills.subtitle':
    "Real loyihalar davomida o'rganilgan tillar, freymvorklar, infratuzilma va kreativ vositalarning to'liq qidiriladigan katalogi.",
  'skills.searchPlaceholder': 'Texnologiya, freymvork, baza yoki vositani qidiring...',
  'skills.allCategories': 'Barcha sohalar',
  'skills.totalLabel': 'Jami texnologiyalar',
  'skills.matchingLabel': 'Topilgan natijalar',
  'skills.expandAll': 'Barchasini ochish',
  'skills.collapseAll': 'Barchasini yig‘ish',
  'skills.emptySearch': "Qidiruv so'rovingiz bo'yicha texnologiya topilmadi.",
  'skills.clearSearch': 'Qidiruvni tozalash',
  'skills.proficiencyPrefix': 'Daraja',
  'skills.prof.Exploring': "O'rganilmoqda",
  'skills.prof.Familiar': 'Tanish',
  'skills.prof.Intermediate': "O'rta",
  'skills.prof.Advanced': 'Yuqori',
  'skills.prof.Expert': 'Ekspert',
  'skills.cat.languages': 'Dasturlash tillari',
  'skills.cat.frontend': 'Frontend dasturlash',
  'skills.cat.backend': 'Backend dasturlash',
  'skills.cat.frameworks': 'Freymvorklar va kutubxonalar',
  'skills.cat.design': 'UI/UX va Dizayn',
  'skills.cat.motion': 'Animatsiya va harakat dizayni',
  'skills.cat.webgl': '3D va WebGL dasturlash',
  'skills.cat.databases': "Ma'lumotlar bazalari",
  'skills.cat.apis': 'API va integratsiyalar',
  'skills.cat.security': 'Kiberxavfsizlik va autentifikatsiya',
  'skills.cat.cloud': 'Bulut va xosting',
  'skills.cat.devops': 'DevOps va infratuzilma',
  'skills.cat.testing': 'Testlash va sifat nazorati',
  'skills.cat.tools': 'Dasturlash vositalari',
  'skills.cat.architecture': 'Arxitektura va dizayn shablonlari',
  'skills.cat.ai': 'AI va mashinali o‘qitish',
  'skills.cat.data': "Ma'lumotlarni qayta ishlash",
  'skills.cat.performance': 'Samaradorlikni optimallashtirish',

  'collab.heading': 'Tajriba va Hamkorlik',
  'collab.lead':
    "Buyuk raqamli ishlar kamdan-kam hollarda yolg'iz yaratiladi. Men ko'p tarmoqli jamoalar bilan hamkorlik qilishni, turli real loyihalarda ishtirok etishni va umumiy maqsadlarni ishonchli interfeyslarga aylantirishni yoqtiraman.",
  'collab.pillar1.title': 'Jamoaviy fikrlash',
  'collab.pillar1.desc':
    "Faol kod bazalariga qo'shilish, dizaynerlar bilan hamkorlikda ishlash va o'zbek, rus hamda C1–C2 ingliz tillarida aniq muloqot qilish qobiliyati.",
  'collab.pillar2.title': 'Keng loyiha tajribasi',
  'collab.pillar2.desc':
    '1 000 dan ortiq real loyihalardagi amaliy tajriba — turli sohalar, arxitekturalar va dizayn uslublariga tez moslashish imkoniyati.',
  'collab.pillar3.title': 'Ongli mahorat',
  'collab.pillar3.desc':
    'Har bir piksel, shader parametri va klaviatura fokus holati yaxlit insoniy tajribaning bir qismi sifatida ishlanadi.',

  'contact.heading': "Bog'lanaylik.",
  'contact.secondaryHeading': "G'oyangiz bormi? Keling, uni haqiqatga aylantiramiz.",
  'contact.description':
    "Har bir ajoyib raqamli tajriba suhbatdan boshlanadi. Sizda qiziqarli g'oya, kreativ loyiha bo'lsa yoki shunchaki bog'lanmoqchi bo'lsangiz, bemalol murojaat qiling.",
  'contact.channel.instagram': 'Instagram',
  'contact.channel.instagramSub': 'Vizual yangiliklar va ijodiy lavhalar',
  'contact.channel.telegramMain': 'Telegram — Asosiy',
  'contact.channel.telegramMainSub': "To'g'ridan-to'g'ri muloqot va hamkorlik",
  'contact.channel.telegramSecond': 'Telegram — Ikkinchi',
  'contact.channel.telegramSecondSub': "Muqobil to'g'ridan-to'g'ri kanal",
  'contact.channel.email': 'Elektron pochta',
  'contact.channel.emailSub': "Loyiha takliflari va rasmiy xatlar",
  'contact.openChannel': 'Ochish',
  'contact.copyEmail': 'Emailni nusxalash',
  'contact.copiedEmail': 'Buferga nusxalandi',
  'contact.copyError': 'Avtomatik nusxalab bo‘lmadi',
  'footer.role': 'Kreativ Dasturchi',
  'footer.tagline': 'Oddiylikdan tashqarida.',
  'footer.navigation': 'Navigatsiya',
  'footer.channels': "To'g'ridan-to'g'ri kanallar",
  'footer.backToTop': 'Yuqoriga qaytish',
  'footer.rights': 'Barcha huquqlar himoyalangan.',

  'notFound.code': '404',
  'notFound.title': 'Koordinatalar topilmadi',
  'notFound.description':
    "Siz izlayotgan makon ko'chirilgan yoki ushbu raqamli olamda mavjud emas.",
  'notFound.returnHome': 'Portfolioga qaytish',
};

/**
 * Pre-seeded Russian dictionary for instant zero-latency switching.
 */
export const RU_DICTIONARY: TranslationDictionary = {
  ...EN_DICTIONARY,
  'meta.title': 'Abdulobriy Gofurov — Креативный разработчик и цифровые впечатления',
  'meta.description':
    'Портфолио Абдулобрия Гофурова, креативного разработчика и создателя цифровых впечатлений из Андижана, Узбекистан.',
  'brand.tagline': 'За гранью обычного.',
  'preloader.subtitle': 'Архитектура цифровых впечатлений',
  'preloader.skip': 'Пропустить',
  'preloader.enter': 'Войти в проект',
  'preloader.loading': 'Подготовка пространственной среды',
  'nav.home': 'Главная',
  'nav.about': 'Обо мне',
  'nav.work': 'Проекты',
  'nav.skills': 'Навыки',
  'nav.contact': 'Контакты',
  'nav.menu': 'Меню',
  'nav.closeMenu': 'Закрыть меню',
  'nav.openMenu': 'Открыть меню навигации',
  'nav.skipToMain': 'Перейти к основному содержанию',
  'nav.soundOn': 'Фоновый звук вкл.',
  'nav.soundOff': 'Фоновый звук выкл.',
  'lang.selectLabel': 'Выбор языка',
  'lang.searchPlaceholder': 'Поиск среди 100 языков...',
  'lang.emptySearch': 'Подходящий язык не найден.',
  'lang.translating': 'Перевод всего сайта...',
  'lang.error': 'Сервис перевода недоступен. Сохранен предыдущий язык.',
  'chapter.01': '01 — Введение',
  'chapter.02': '02 — Обо мне',
  'chapter.03': '03 — Избранные работы',
  'chapter.04': '04 — Креативные возможности',
  'chapter.05': '05 — Вселенная технологий',
  'chapter.06': '06 — Опыт и сотрудничество',
  'chapter.07': '07 — Связаться',
  'hero.kicker': 'За гранью обычного',
  'hero.role': 'Креативный разработчик · Создатель цифровых впечатлений',
  'hero.description': 'Создаю цифровые впечатления на стыке творчества и технологий.',
  'hero.ctaPrimary': 'Смотреть проекты',
  'hero.ctaSecondary': 'О моем пути',
  'hero.scrollHint': 'Прокрутите для изучения',
  'profile.location': 'Андижан, Узбекистан',
  'profile.russianLevel': 'Свободное владение',
  'about.heading': 'Больше, чем просто код.',
  'about.introQuote':
    'Я Абдулобрий, креативный разработчик из Узбекистана. Мне нравится превращать идеи в осмысленные цифровые впечатления с помощью технологий, творчества и продуманного дизайна. Я верю, что сайт не должен просто показывать информацию — он должен вызывать эмоции.',
  'about.timelineHeading': 'Творческий путь',
  'timeline.2023.title': 'Основа',
  'timeline.2023.description': 'Начал свой путь изучения IT.',
  'timeline.2024.title': 'Мастерство и структура',
  'timeline.2024.description': 'Продолжил развивать навыки программирования и веб-разработки.',
  'timeline.2025.title': 'Масштаб и команда',
  'timeline.2025.description': 'Расширил работу над различными цифровыми проектами.',
  'timeline.2026.title': 'Новые горизонты',
  'timeline.2026.description': 'Продолжаю изучать креативную разработку, продвинутый фронтенд и новые технологии.',
  'projects.heading': 'Избранные работы',
  'projects.viewProject': 'Смотреть проект',
  'projects.liveDemo': 'Открыть сайт',
  'projects.archiveToggleOpen': 'Показать дополнительные проекты',
  'projects.archiveToggleClose': 'Скрыть дополнительные проекты',
  'skills.heading': 'Вселенная технологий',
  'skills.searchPlaceholder': 'Поиск технологий, фреймворков, баз данных...',
  'skills.allCategories': 'Все категории',
  'skills.expandAll': 'Развернуть все',
  'skills.collapseAll': 'Свернуть все',
  'collab.heading': 'Опыт и сотрудничество',
  'contact.heading': 'Давайте свяжемся.',
  'contact.secondaryHeading': 'Есть идея? Воплотим её в реальность.',
  'contact.description':
    'Каждое великое цифровое впечатление начинается с диалога. Если у вас есть интересная идея, творческий проект или вы просто хотите пообщаться — смело пишите.',
  'contact.openChannel': 'Открыть',
  'contact.copyEmail': 'Копировать Email',
  'contact.copiedEmail': 'Скопировано в буфер',
  'footer.role': 'Креативный разработчик',
  'footer.tagline': 'За гранью обычного.',
  'footer.backToTop': 'Наверх',
  'footer.rights': 'Все права защищены.',
};

export const STATIC_DICTIONARIES: Record<string, TranslationDictionary> = {
  en: EN_DICTIONARY,
  uz: UZ_DICTIONARY,
  ru: RU_DICTIONARY,
};
