import React, { useEffect, useMemo, useRef, useState } from "react";
import gifshot from "gifshot";
import "./App.css";

const STORAGE_KEYS = {
  cards: "cardly-my-cards",
  favoriteTemplates: "cardly_favorite_templates_v1",
  favoriteCards: "cardly_favorite_cards_v1",
  lang: "cardly_lang_v1",
  theme: "cardly_theme_v1",
  activity: "cardly_activity_log_v1",
};

const ANIMATION_PRESETS = [
  "none",
  "fadeIn",
  "slideUp",
  "zoomIn",
  "floating",
  "glow",
  "sparkles",
  "confetti",
  "typewriter",
  "gradientFlow",
  "heartbeat",
];

const TEXT_ANIMATIONS = [
  "none",
  "fadeIn",
  "slideUp",
  "zoomIn",
  "floating",
  "glow",
  "typewriter",
  "heartbeat",
];

const BG_ANIMATIONS = ["none", "gradientFlow", "sparkles", "confetti", "floating"];

const ANIMATION_SPEEDS = ["slow", "normal", "fast"];

const DEFAULT_ANIMATION = {
  enabled: true,
  preset: "fadeIn",
  textEffect: "slideUp",
  bgEffect: "gradientFlow",
  speed: "normal",
};

const BACKGROUND_PRESETS = [
  {
    id: "bg-obsidian-violet",
    label: { KZ: "Обсидиан & Виолет", RU: "Обсидиан и фиолет", EN: "Obsidian Violet" },
    palette: "birthday",
    css: "linear-gradient(135deg, #120b24 0%, #3d1d6b 52%, #090a12 100%)",
    gradient: { type: "linear", angle: 135, from: "#120b24", via: "#3d1d6b", to: "#090a12" },
    texture: "none",
  },
  {
    id: "bg-neon-rose",
    label: { KZ: "Неон раушан", RU: "Неоновый розовый", EN: "Neon Rose" },
    palette: "love",
    css: "linear-gradient(140deg, #270d24 0%, #831858 55%, #170d1f 100%)",
    gradient: { type: "linear", angle: 140, from: "#270d24", via: "#831858", to: "#170d1f" },
    texture: "none",
  },
  {
    id: "bg-cyber-cobalt",
    label: { KZ: "Кибер кобальт", RU: "Кибер кобальт", EN: "Cyber Cobalt" },
    palette: "celebrate",
    css: "linear-gradient(130deg, #081329 0%, #1d4ed8 55%, #0c1733 100%)",
    gradient: { type: "linear", angle: 130, from: "#081329", via: "#1d4ed8", to: "#0c1733" },
    texture: "none",
  },
  {
    id: "bg-emerald-silk",
    label: { KZ: "Зүмірет жібек", RU: "Изумрудный шёлк", EN: "Emerald Silk" },
    palette: "friends",
    css: "linear-gradient(145deg, #071e1c 0%, #0f766e 56%, #09171b 100%)",
    gradient: { type: "linear", angle: 145, from: "#071e1c", via: "#0f766e", to: "#09171b" },
    texture: "none",
  },
  {
    id: "bg-amber-velvet",
    label: { KZ: "Кәріптас барқыт", RU: "Янтарный бархат", EN: "Amber Velvet" },
    palette: "dream",
    css: "linear-gradient(135deg, #23140d 0%, #9a3412 54%, #1b1218 100%)",
    gradient: { type: "linear", angle: 135, from: "#23140d", via: "#9a3412", to: "#1b1218" },
    texture: "none",
  },
  {
    id: "bg-aurora-mesh",
    label: { KZ: "Аврора торы", RU: "Аврора сетка", EN: "Aurora Mesh" },
    palette: "vibes",
    css: "radial-gradient(circle at 20% 20%, #a855f7 0%, transparent 45%), radial-gradient(circle at 82% 78%, #06b6d4 0%, transparent 48%), linear-gradient(160deg, #0c0d1b, #1a1230)",
    gradient: { type: "radial", angle: 160, from: "#a855f7", via: "#06b6d4", to: "#0c0d1b" },
    texture: "none",
  },
];

const BACKGROUND_TEXTURES = ["none", "grid", "dots", "noise", "diagonal"];

const THEME_PRESETS = {
  dark: {
    id: "dark",
    mode: "dark",
    label: { KZ: "Dark Mode", RU: "Dark Mode", EN: "Dark Mode" },
    colors: {
      primary: "#8950ed",
      secondary: "#777bff",
      accent: "#d49aff",
      background: "#090a12",
      surface: "#111220",
      text: "#f5f3ff",
      button: "#a36cff",
    },
  },
  light: {
    id: "light",
    mode: "light",
    label: { KZ: "Light Mode", RU: "Light Mode", EN: "Light Mode" },
    colors: {
      primary: "#6d3be0",
      secondary: "#4f68f5",
      accent: "#9b4dff",
      background: "#f6f5fc",
      surface: "#ffffff",
      text: "#151326",
      button: "#6d3be0",
    },
  },
  violetDream: {
    id: "violetDream",
    mode: "dark",
    label: { KZ: "Violet Dream", RU: "Violet Dream", EN: "Violet Dream" },
    colors: {
      primary: "#a855f7",
      secondary: "#c084fc",
      accent: "#f0abfc",
      background: "#0d0718",
      surface: "#19102c",
      text: "#faf5ff",
      button: "#a855f7",
    },
  },
  oceanBlue: {
    id: "oceanBlue",
    mode: "dark",
    label: { KZ: "Ocean Blue", RU: "Ocean Blue", EN: "Ocean Blue" },
    colors: {
      primary: "#0284c7",
      secondary: "#06b6d4",
      accent: "#67e8f9",
      background: "#06101a",
      surface: "#0d1d2d",
      text: "#ecfeff",
      button: "#0ea5e9",
    },
  },
  emerald: {
    id: "emerald",
    mode: "dark",
    label: { KZ: "Emerald", RU: "Emerald", EN: "Emerald" },
    colors: {
      primary: "#059669",
      secondary: "#10b981",
      accent: "#6ee7b7",
      background: "#061310",
      surface: "#0d221c",
      text: "#ecfdf5",
      button: "#10b981",
    },
  },
  sunset: {
    id: "sunset",
    mode: "dark",
    label: { KZ: "Sunset", RU: "Sunset", EN: "Sunset" },
    colors: {
      primary: "#f97316",
      secondary: "#ec4899",
      accent: "#fda4af",
      background: "#150b10",
      surface: "#24131c",
      text: "#fff7ed",
      button: "#f97316",
    },
  },
  roseGold: {
    id: "roseGold",
    mode: "dark",
    label: { KZ: "Rose Gold", RU: "Rose Gold", EN: "Rose Gold" },
    colors: {
      primary: "#e11d74",
      secondary: "#eab308",
      accent: "#fde68a",
      background: "#160c13",
      surface: "#261521",
      text: "#fff5f9",
      button: "#e11d74",
    },
  },
  midnight: {
    id: "midnight",
    mode: "dark",
    label: { KZ: "Midnight", RU: "Midnight", EN: "Midnight" },
    colors: {
      primary: "#2563eb",
      secondary: "#3b82f6",
      accent: "#93c5fd",
      background: "#050914",
      surface: "#0c152b",
      text: "#eff6ff",
      button: "#3b82f6",
    },
  },
  monochrome: {
    id: "monochrome",
    mode: "dark",
    label: { KZ: "Monochrome", RU: "Monochrome", EN: "Monochrome" },
    colors: {
      primary: "#d4d4d8",
      secondary: "#a1a1aa",
      accent: "#ffffff",
      background: "#09090b",
      surface: "#18181b",
      text: "#fafafa",
      button: "#e4e4e7",
    },
  },
};

const PRESET_ORDER = [
  "dark",
  "light",
  "violetDream",
  "oceanBlue",
  "emerald",
  "sunset",
  "roseGold",
  "midnight",
  "monochrome",
];

const TEMPLATES = [
  {
    id: "tpl-01",
    number: "01",
    category: "birthday",
    tag: "BIRTHDAY",
    symbol: "✦",
    title: { KZ: "Туған күн шуағы", RU: "Сияние дня рождения", EN: "Birthday Glow" },
    subtitle: { KZ: "Жылы тілектер мен неон кеш", RU: "Тёплые слова и неоновый вечер", EN: "Warm wishes & neon evening" },
    greeting: { KZ: "Туған күніңмен!", RU: "С днём рождения!", EN: "Happy Birthday!" },
    message: { KZ: "Әр күнің жаңа шабыт пен қуанышқа толсын.", RU: "Пусть каждый день приносит вдохновение и радость.", EN: "May every day bring fresh inspiration and joy." },
    font: "editorial",
    palette: "birthday",
  },
  {
    id: "tpl-02",
    number: "02",
    category: "love",
    tag: "LOVE",
    symbol: "♡",
    title: { KZ: "Жүрек үні", RU: "Голос сердца", EN: "Heart Note" },
    subtitle: { KZ: "Нәзік сезімдерге арналған", RU: "Для самых нежных чувств", EN: "Crafted for tender feelings" },
    greeting: { KZ: "Сені жақсы көремін", RU: "Я тебя люблю", EN: "Always With You" },
    message: { KZ: "Бірге өткен әр сәт — ең қымбат естелік.", RU: "Каждый миг рядом — самое ценное воспоминание.", EN: "Every moment together is a lasting treasure." },
    font: "script",
    palette: "love",
  },
  {
    id: "tpl-03",
    number: "03",
    category: "celebrate",
    tag: "CELEBRATE",
    symbol: "◈",
    title: { KZ: "Үлкен жеңіс", RU: "Большой триумф", EN: "Grand Milestone" },
    subtitle: { KZ: "Жетістік пен жаңа белес", RU: "Успех и новый рубеж", EN: "Achievement & new horizon" },
    greeting: { KZ: "Құттықтаймын!", RU: "Поздравляю!", EN: "Cheers to You!" },
    message: { KZ: "Еңбегіңнің жемісі еселеніп қайтсын.", RU: "Пусть усилия возвращаются сторицей.", EN: "Here is to everything you have built." },
    font: "modern",
    palette: "celebrate",
  },
  {
    id: "tpl-04",
    number: "04",
    category: "friends",
    tag: "FRIENDS",
    symbol: "✺",
    title: { KZ: "Адал орта", RU: "Свой круг", EN: "Inner Circle" },
    subtitle: { KZ: "Достық пен шынайы күлкі", RU: "Дружба и искренний смех", EN: "Friendship & honest laughs" },
    greeting: { KZ: "Рақмет, досым", RU: "Спасибо, друг", EN: "Grateful for You" },
    message: { KZ: "Қиын сәтте де, қуанышта да қасымда болғаның үшін.", RU: "За поддержку в трудные дни и яркие встречи.", EN: "For showing up through every season." },
    font: "editorial",
    palette: "friends",
  },
  {
    id: "tpl-05",
    number: "05",
    category: "dream",
    tag: "DREAM",
    symbol: "☾",
    title: { KZ: "Түнгі арман", RU: "Ночная мечта", EN: "Velvet Dream" },
    subtitle: { KZ: "Тыныштық пен батыл жоспар", RU: "Тишина и смелые планы", EN: "Calm focus & bold plans" },
    greeting: { KZ: "Алға ұмтыл", RU: "К новым высотам", EN: "Dream Loudly" },
    message: { KZ: "Ең батыл армандарың орындалатын уақыт келді.", RU: "Пришло время для самых смелых идей.", EN: "Your boldest chapter is ready to begin." },
    font: "script",
    palette: "dream",
  },
  {
    id: "tpl-06",
    number: "06",
    category: "vibes",
    tag: "VIBES",
    symbol: "✳",
    title: { KZ: "Dark Luxury", RU: "Dark Luxury", EN: "Dark Luxury" },
    subtitle: { KZ: "Минимализм және күлгін сәуле", RU: "Минимализм и фиолетовый свет", EN: "Minimalism & violet glow" },
    greeting: { KZ: "Ерекше сәт", RU: "Особый момент", EN: "Rare Moment" },
    message: { KZ: "Кейде бір ауыз жылы сөз бүкіл күннің реңін өзгертеді.", RU: "Иногда одно тёплое слово меняет весь день.", EN: "One thoughtful note can shift the whole day." },
    font: "modern",
    palette: "vibes",
  },
];

const PALETTES = ["birthday", "love", "celebrate", "friends", "dream", "vibes"];
const FONTS = ["editorial", "script", "modern"];
const SIZES = ["sm", "md", "lg"];
const ALIGNMENTS = ["left", "center", "right"];
const DEFAULT_POSITION = { x: 50, y: 68 };

const DEFAULT_BG_CONFIG = {
  mode: "preset", // "preset" | "solid" | "gradient" | "image"
  presetId: "bg-obsidian-violet",
  solidColor: "#141026",
  gradient: {
    type: "linear",
    angle: 135,
    from: "#120b24",
    via: "#3d1d6b",
    to: "#090a12",
  },
  texture: "none",
  image: null,
};

const I18N = {
  KZ: {
    navGallery: "Галерея",
    navDashboard: "Dashboard",
    navAbout: "Платформа туралы",
    navMyCards: "Менің карталарым",
    themeStudioBtn: "Theme Studio",
    createCta: "Ашықхат жасау",
    heroBadge: "СЕНІҢ ЖЕКЕ ҚҰТТЫҚТАУ СТУДИЯҢ",
    heroTitleTop: "Әр сәтті",
    heroTitleGradient: "ерекше ет.",
    heroDesc: "Әрбір ерекше сәтке арналған цифрлық ашықхаттар. Өз сезіміңді дизайн арқылы жеткіз.",
    learnMore: "Толығырақ",
    statTemplates: "ШАБЛОНДАР",
    statLangs: "ТІЛДЕР",
    statInfinite: "ШЕКСІЗДІК",
    floatingCaption: "СЕНІҢ СӘТІҢ. СЕНІҢ ДИЗАЙНЫҢ.",
    dashLabel: "CREATOR DASHBOARD",
    dashTitle: "Шығармашылық",
    dashTitleAccent: "аналитикасы",
    dashSub: "Карталар статистикасы, соңғы белсенділік және жақында жасалған жұмыстар.",
    dashTabOverview: "Шолу",
    dashTabActivity: "Белсенділік",
    dashTabRecent: "Соңғы карталар",
    kpiCreated: "Жасалған карталар",
    kpiSaved: "Сақталған карталар",
    kpiFavTemplates: "Таңдаулы шаблондар",
    kpiFavCards: "Таңдаулы карталар",
    chartPalettes: "Палитралар бойынша бөлініс",
    chartAnimations: "Анимация белсенділігі",
    recentActivityTitle: "Соңғы әрекеттер",
    recentCardsTitle: "Соңғы карталар",
    activityEmpty: "Әзірге белсенділік тарихы бос.",
    actSaved: "Карта сақталды",
    actPng: "PNG экспортталды",
    actGif: "GIF экспортталды",
    actDeleted: "Карта жойылды",
    galleryLabel: "КОЛЛЕКЦИЯ",
    galleryTitle: "Дайын",
    galleryTitleAccent: "шаблондар",
    gallerySub: "Кез келген шаблонды таңдап, мәтіні мен стилін өзгертіңіз.",
    filterAll: "Барлығы",
    filterFavorites: "Таңдаулылар ♥",
    resultsCount: (n) => `${n} шаблон`,
    favAdd: "Таңдаулыларға қосу",
    favRemove: "Таңдаулылардан алу",
    useTemplate: "Өңдеу",
    emptyFavTitle: "Таңдаулы шаблондар әлі жоқ",
    emptyFavDesc: "Кез келген шаблонның бұрышындағы ♥ батырмасын басып, осында сақтаңыз.",
    emptyFavCta: "Барлық шаблондарды көру",
    editorLabel: "LIVE PREVIEW PRO",
    editorTitle: "Ашықхатты баптау",
    undo: "Болдырмау",
    redo: "Қайталау",
    previewDesktop: "Desktop",
    previewMobile: "Mobile",
    zoomOut: "−",
    zoomIn: "+",
    centerText: "Ортаға",
    dragHint: "Мәтінді сүйреп орналастырыңыз",
    posLabel: (x, y) => `X: ${Math.round(x)}% · Y: ${Math.round(y)}%`,
    fieldRecipient: "Кімге (аты)",
    fieldGreeting: "Құттықтау",
    fieldMessage: "Мәтін",
    fieldSender: "Кімнен",
    fieldFont: "Қаріп",
    fieldSize: "Өлшем",
    fieldAlignment: "Туралау",
    fieldPalette: "Түс палитрасы",
    fieldBackground: "Арнайы фон (Custom Background)",
    uploadBg: "Сурет жүктеу",
    removeBg: "Фонды алып тастау",
    bgError: "Суретті оқу кезінде қате шықты",
    bgStudioLabel: "BACKGROUND STUDIO",
    bgStudioTitle: "Фон студиясы",
    bgModePresets: "Пресеттер",
    bgModeSolid: "Біртүсті",
    bgModeGradient: "Градиент",
    bgModeImage: "Сурет",
    bgTextureLabel: "Текстура / Өрнек",
    bgGradientType: "Түрі",
    bgGradientAngle: "Бұрыш",
    bgResetBtn: "Фонды қалпына келтіру",
    bgResetToast: "Фон баптаулары қалпына келтірілді",
    saveCard: "Картаны сақтау",
    downloadPng: "PNG жүктеу",
    downloadGif: "GIF жүктеу",
    exportingGif: (pct) => `GIF дайындалуда... ${pct}%`,
    shareCard: "Бөлісу",
    copiedToast: "Сілтеме алмасу буферіне көшірілді",
    savedToast: "Ашықхат «Менің карталарым» бөліміне сақталды",
    downloadedToast: "PNG файл жүктелді",
    gifDownloadedToast: "GIF файл жүктелді",
    gifErrorToast: "GIF экспорттау кезінде қате шықты",
    myCardsLabel: "ЖЕКЕ МҰРАҒАТ",
    myCardsTitle: "Менің карталарым",
    myCardsFilterAll: "Барлығы",
    myCardsFilterFav: "Таңдаулылар ♥",
    myCardsEmpty: "Әзірге сақталған ашықхаттар жоқ. Редакторда жасап, сақтаңыз.",
    myCardsFavEmpty: "Таңдаулы сақталған ашықхаттар табылмады.",
    openInEditor: "Өңдеу",
    deleteCard: "Жою",
    aboutTitle: "Платформа туралы",
    aboutDesc: "CARDLY — қара сәнді эстетикадағы цифрлық құттықтау студиясы. Шаблондар мен жеке карталарды сақтап, бөлісе аласыз.",
    animStudioLabel: "ANIMATED CARDS PRO",
    animStudioTitle: "Animation Studio",
    animEnabled: "Анимацияларды қосу",
    animPreset: "Анимация пресеті",
    animTextEffect: "Мәтін эффекті",
    animBgEffect: "Фон эффекті",
    animSpeed: "Жылдамдық",
    animReplay: "Қайта ойнату",
    animReset: "Қалпына келтіру",
    animResetToast: "Анимация баптаулары қалпына келтірілді",
    speedLabels: { slow: "Баяу", normal: "Қалыпты", fast: "Жылдам" },
    presetLabels: {
      none: "Жоқ",
      fadeIn: "Fade In",
      slideUp: "Slide Up",
      zoomIn: "Zoom In",
      floating: "Floating",
      glow: "Glow",
      sparkles: "Sparkles",
      confetti: "Confetti",
      typewriter: "Typewriter",
      gradientFlow: "Gradient Flow",
      heartbeat: "Heartbeat",
    },
    textureLabels: {
      none: "Жоқ",
      grid: "Тор",
      dots: "Нүктелер",
      noise: "Дән",
      diagonal: "Диагональ",
    },
    themeStudioTitle: "Custom Theme Studio",
    themeStudioSubtitle: "Палитраны таңдаңыз немесе әр түсті қолмен баптаңыз",
    activeThemeLabel: "Белсенді тема",
    presetsLabel: "Дайын темалар",
    customColorsLabel: "Жеке түс редакторы",
    colorPrimary: "Primary",
    colorSecondary: "Secondary",
    colorAccent: "Accent",
    colorBackground: "Background",
    colorSurface: "Card / Surface",
    colorText: "Text",
    colorButton: "Button",
    livePalettePreview: "Палитраның жанды көрінісі",
    resetTheme: "Әдепкі күйге қайтару",
    closeStudio: "Жабу",
    themeResetToast: "Тема әдепкі күйге қайтарылды",
  },
  RU: {
    navGallery: "Галерея",
    navDashboard: "Dashboard",
    navAbout: "О платформе",
    navMyCards: "Мои открытки",
    themeStudioBtn: "Theme Studio",
    createCta: "Создать открытку",
    heroBadge: "ТВОЯ СТУДИЯ ПОЗДРАВЛЕНИЙ",
    heroTitleTop: "Сделай момент",
    heroTitleGradient: "особенным.",
    heroDesc: "Цифровые открытки для важных событий. Передайте эмоции через дизайн.",
    learnMore: "Подробнее",
    statTemplates: "ШАБЛОНОВ",
    statLangs: "ЯЗЫКА",
    statInfinite: "БЕЗ ГРАНИЦ",
    floatingCaption: "ТВОЙ МОМЕНТ. ТВОЙ ДИЗАЙН.",
    dashLabel: "CREATOR DASHBOARD",
    dashTitle: "Аналитика",
    dashTitleAccent: "студии",
    dashSub: "Статистика карточек, недавняя активность и последние сохранённые работы.",
    dashTabOverview: "Обзор",
    dashTabActivity: "Активность",
    dashTabRecent: "Недавние",
    kpiCreated: "Создано карточек",
    kpiSaved: "Сохранено карточек",
    kpiFavTemplates: "Избранные шаблоны",
    kpiFavCards: "Избранные карточки",
    chartPalettes: "Распределение по палитрам",
    chartAnimations: "Активность анимаций",
    recentActivityTitle: "Последняя активность",
    recentCardsTitle: "Недавние карточки",
    activityEmpty: "История активности пока пуста.",
    actSaved: "Карточка сохранена",
    actPng: "Экспортирован PNG",
    actGif: "Экспортирован GIF",
    actDeleted: "Карточка удалена",
    galleryLabel: "КОЛЛЕКЦИЯ",
    galleryTitle: "Готовые",
    galleryTitleAccent: "шаблоны",
    gallerySub: "Выберите шаблон и настройте текст, шрифт и палитру.",
    filterAll: "Все",
    filterFavorites: "Избранное ♥",
    resultsCount: (n) => `${n} шаблонов`,
    favAdd: "Добавить в избранное",
    favRemove: "Убрать из избранного",
    useTemplate: "Редактировать",
    emptyFavTitle: "Избранных шаблонов пока нет",
    emptyFavDesc: "Нажмите ♥ в углу любого шаблона, чтобы сохранить его здесь.",
    emptyFavCta: "Показать все шаблоны",
    editorLabel: "LIVE PREVIEW PRO",
    editorTitle: "Настройка открытки",
    undo: "Отменить",
    redo: "Повторить",
    previewDesktop: "Desktop",
    previewMobile: "Mobile",
    zoomOut: "−",
    zoomIn: "+",
    centerText: "По центру",
    dragHint: "Перетащите текст мышью или пальцем",
    posLabel: (x, y) => `X: ${Math.round(x)}% · Y: ${Math.round(y)}%`,
    fieldRecipient: "Кому (имя)",
    fieldGreeting: "Приветствие",
    fieldMessage: "Текст",
    fieldSender: "От кого",
    fieldFont: "Шрифт",
    fieldSize: "Размер",
    fieldAlignment: "Выравнивание",
    fieldPalette: "Палитра",
    fieldBackground: "Свой фон (Custom Background)",
    uploadBg: "Загрузить фото",
    removeBg: "Убрать фон",
    bgError: "Не удалось загрузить изображение",
    bgStudioLabel: "BACKGROUND STUDIO",
    bgStudioTitle: "Студия фона",
    bgModePresets: "Пресеты",
    bgModeSolid: "Однотонный",
    bgModeGradient: "Градиент",
    bgModeImage: "Изображение",
    bgTextureLabel: "Текстура / Паттерн",
    bgGradientType: "Тип",
    bgGradientAngle: "Угол",
    bgResetBtn: "Сбросить фон",
    bgResetToast: "Настройки фона сброшены",
    saveCard: "Сохранить открытку",
    downloadPng: "Скачать PNG",
    downloadGif: "Скачать GIF",
    exportingGif: (pct) => `Рендер GIF... ${pct}%`,
    shareCard: "Поделиться",
    copiedToast: "Ссылка скопирована в буфер обмена",
    savedToast: "Открытка сохранена в «Мои открытки»",
    downloadedToast: "PNG-файл скачан",
    gifDownloadedToast: "GIF-файл скачан",
    gifErrorToast: "Ошибка при экспорте GIF",
    myCardsLabel: "ЛИЧНЫЙ АРХИВ",
    myCardsTitle: "Мои открытки",
    myCardsFilterAll: "Все",
    myCardsFilterFav: "Избранное ♥",
    myCardsEmpty: "Сохранённых открыток пока нет. Создайте первую в редакторе.",
    myCardsFavEmpty: "Нет сохранённых открыток в избранном.",
    openInEditor: "Изменить",
    deleteCard: "Удалить",
    aboutTitle: "О платформе",
    aboutDesc: "CARDLY — студия цифровых открыток в эстетике dark luxury с сохранением шаблонов и личных карточек.",
    animStudioLabel: "ANIMATED CARDS PRO",
    animStudioTitle: "Animation Studio",
    animEnabled: "Включить анимации",
    animPreset: "Пресет анимации",
    animTextEffect: "Эффект текста",
    animBgEffect: "Эффект фона",
    animSpeed: "Скорость",
    animReplay: "Повторить",
    animReset: "Сбросить",
    animResetToast: "Настройки анимации сброшены",
    speedLabels: { slow: "Медленно", normal: "Обычно", fast: "Быстро" },
    presetLabels: {
      none: "Нет",
      fadeIn: "Fade In",
      slideUp: "Slide Up",
      zoomIn: "Zoom In",
      floating: "Floating",
      glow: "Glow",
      sparkles: "Sparkles",
      confetti: "Confetti",
      typewriter: "Typewriter",
      gradientFlow: "Gradient Flow",
      heartbeat: "Heartbeat",
    },
    textureLabels: {
      none: "Нет",
      grid: "Сетка",
      dots: "Точки",
      noise: "Зерно",
      diagonal: "Диагональ",
    },
    themeStudioTitle: "Custom Theme Studio",
    themeStudioSubtitle: "Выберите пресет или настройте каждый цвет вручную",
    activeThemeLabel: "Активная тема",
    presetsLabel: "Пресеты тем",
    customColorsLabel: "Редактор цветов",
    colorPrimary: "Primary",
    colorSecondary: "Secondary",
    colorAccent: "Accent",
    colorBackground: "Background",
    colorSurface: "Card / Surface",
    colorText: "Text",
    colorButton: "Button",
    livePalettePreview: "Живое превью палитры",
    resetTheme: "Сбросить по умолчанию",
    closeStudio: "Закрыть",
    themeResetToast: "Тема сброшена по умолчанию",
  },
  EN: {
    navGallery: "Gallery",
    navDashboard: "Dashboard",
    navAbout: "About",
    navMyCards: "My Cards",
    themeStudioBtn: "Theme Studio",
    createCta: "Create Card",
    heroBadge: "YOUR PERSONAL GREETING STUDIO",
    heroTitleTop: "Make every",
    heroTitleGradient: "moment rare.",
    heroDesc: "Digital greeting cards crafted for meaningful occasions. Express feelings through design.",
    learnMore: "Learn more",
    statTemplates: "TEMPLATES",
    statLangs: "LANGUAGES",
    statInfinite: "ENDLESS",
    floatingCaption: "YOUR MOMENT. YOUR DESIGN.",
    dashLabel: "CREATOR DASHBOARD",
    dashTitle: "Creator",
    dashTitleAccent: "insights",
    dashSub: "Card counts, recent activity log, and latest saved designs.",
    dashTabOverview: "Overview",
    dashTabActivity: "Activity",
    dashTabRecent: "Recent Cards",
    kpiCreated: "Created Cards",
    kpiSaved: "Saved Cards",
    kpiFavTemplates: "Favorite Templates",
    kpiFavCards: "Favorite Cards",
    chartPalettes: "Palette Distribution",
    chartAnimations: "Animation Adoption",
    recentActivityTitle: "Recent Activity",
    recentCardsTitle: "Recently Created Cards",
    activityEmpty: "No activity recorded yet.",
    actSaved: "Saved card",
    actPng: "Exported PNG",
    actGif: "Exported GIF",
    actDeleted: "Deleted card",
    galleryLabel: "COLLECTION",
    galleryTitle: "Curated",
    galleryTitleAccent: "templates",
    gallerySub: "Pick any template and customize its copy, typography, and glow.",
    filterAll: "All",
    filterFavorites: "Favorites ♥",
    resultsCount: (n) => `${n} templates`,
    favAdd: "Add to favorites",
    favRemove: "Remove from favorites",
    useTemplate: "Customize",
    emptyFavTitle: "No favorite templates yet",
    emptyFavDesc: "Tap ♥ on any template card to keep your top picks here.",
    emptyFavCta: "Browse all templates",
    editorLabel: "LIVE PREVIEW PRO",
    editorTitle: "Customize Card",
    undo: "Undo",
    redo: "Redo",
    previewDesktop: "Desktop",
    previewMobile: "Mobile",
    zoomOut: "−",
    zoomIn: "+",
    centerText: "Center",
    dragHint: "Drag text with mouse or touch",
    posLabel: (x, y) => `X: ${Math.round(x)}% · Y: ${Math.round(y)}%`,
    fieldRecipient: "To (name)",
    fieldGreeting: "Greeting",
    fieldMessage: "Message",
    fieldSender: "From",
    fieldFont: "Font",
    fieldSize: "Size",
    fieldAlignment: "Alignment",
    fieldPalette: "Palette",
    fieldBackground: "Custom Background",
    uploadBg: "Upload image",
    removeBg: "Remove background",
    bgError: "Failed to load image",
    bgStudioLabel: "BACKGROUND STUDIO",
    bgStudioTitle: "Background Studio",
    bgModePresets: "Presets",
    bgModeSolid: "Solid",
    bgModeGradient: "Gradient",
    bgModeImage: "Image",
    bgTextureLabel: "Texture / Pattern",
    bgGradientType: "Type",
    bgGradientAngle: "Angle",
    bgResetBtn: "Reset Background",
    bgResetToast: "Background reset to default",
    saveCard: "Save Card",
    downloadPng: "Download PNG",
    downloadGif: "Download GIF",
    exportingGif: (pct) => `Rendering GIF... ${pct}%`,
    shareCard: "Share",
    copiedToast: "Share link copied to clipboard",
    savedToast: "Card saved to My Cards",
    downloadedToast: "PNG downloaded",
    gifDownloadedToast: "GIF downloaded",
    gifErrorToast: "GIF export failed",
    myCardsLabel: "PERSONAL ARCHIVE",
    myCardsTitle: "My Cards",
    myCardsFilterAll: "All",
    myCardsFilterFav: "Favorites ♥",
    myCardsEmpty: "No saved cards yet. Create one in the studio above.",
    myCardsFavEmpty: "No saved cards in favorites yet.",
    openInEditor: "Edit",
    deleteCard: "Delete",
    aboutTitle: "About Platform",
    aboutDesc: "CARDLY is a dark luxury greeting studio with persistent favorites for both templates and custom cards.",
    animStudioLabel: "ANIMATED CARDS PRO",
    animStudioTitle: "Animation Studio",
    animEnabled: "Enable Animations",
    animPreset: "Animation Preset",
    animTextEffect: "Text Effect",
    animBgEffect: "Background Effect",
    animSpeed: "Speed",
    animReplay: "Replay",
    animReset: "Reset",
    animResetToast: "Animation settings reset",
    speedLabels: { slow: "Slow", normal: "Normal", fast: "Fast" },
    presetLabels: {
      none: "None",
      fadeIn: "Fade In",
      slideUp: "Slide Up",
      zoomIn: "Zoom In",
      floating: "Floating",
      glow: "Glow",
      sparkles: "Sparkles",
      confetti: "Confetti",
      typewriter: "Typewriter",
      gradientFlow: "Gradient Flow",
      heartbeat: "Heartbeat",
    },
    textureLabels: {
      none: "None",
      grid: "Grid",
      dots: "Dots",
      noise: "Noise",
      diagonal: "Diagonal",
    },
    themeStudioTitle: "Custom Theme Studio",
    themeStudioSubtitle: "Choose a preset or fine-tune every color token",
    activeThemeLabel: "Active theme",
    presetsLabel: "Theme Presets",
    customColorsLabel: "Custom Color Editor",
    colorPrimary: "Primary",
    colorSecondary: "Secondary",
    colorAccent: "Accent",
    colorBackground: "Background",
    colorSurface: "Card / Surface",
    colorText: "Text",
    colorButton: "Button",
    livePalettePreview: "Live Palette Preview",
    resetTheme: "Reset to Default",
    closeStudio: "Close",
    themeResetToast: "Theme reset to default",
  },
};

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function isValidHex(value) {
  return /^#[0-9a-fA-F]{6}$/.test(value.trim());
}

function hexToRgba(hex, alpha) {
  if (!isValidHex(hex)) return `rgba(163, 108, 255, ${alpha})`;
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function readStorageArray(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readStorageLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    return saved && I18N[saved] ? saved : "KZ";
  } catch {
    return "KZ";
  }
}

function readStorageTheme() {
  const fallback = {
    presetId: "dark",
    isCustom: false,
    colors: { ...THEME_PRESETS.dark.colors },
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.theme);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const preset = THEME_PRESETS[parsed?.presetId] || THEME_PRESETS.dark;
    const colors = { ...preset.colors };
    if (parsed?.colors && typeof parsed.colors === "object") {
      for (const key of Object.keys(colors)) {
        if (typeof parsed.colors[key] === "string" && isValidHex(parsed.colors[key])) {
          colors[key] = parsed.colors[key];
        }
      }
    }
    return {
      presetId: preset.id,
      isCustom: Boolean(parsed?.isCustom),
      colors,
    };
  } catch {
    return fallback;
  }
}

function getCardId(card, index) {
  return String(card?.id ?? card?.cardId ?? `legacy-${index}`);
}

function getCardGreeting(card) {
  return card?.greeting ?? card?.title ?? card?.heading ?? "CARDLY";
}

function getCardMessage(card) {
  return card?.message ?? card?.text ?? card?.body ?? "";
}

function getCardRecipient(card) {
  return card?.recipient ?? card?.name ?? card?.to ?? "";
}

function getCardSender(card) {
  return card?.sender ?? card?.from ?? card?.author ?? "";
}

function getCardPalette(card) {
  const palette = card?.palette ?? card?.theme ?? card?.color ?? "birthday";
  return PALETTES.includes(palette) ? palette : "birthday";
}

function getCardFont(card) {
  const font = card?.font ?? card?.typography ?? "editorial";
  return FONTS.includes(font) ? font : "editorial";
}

function getCardSize(card) {
  const size = card?.size ?? "md";
  return SIZES.includes(size) ? size : "md";
}

function getCardAlignment(card) {
  const alignment = card?.alignment ?? "left";
  return ALIGNMENTS.includes(alignment) ? alignment : "left";
}

function getCardBackground(card) {
  return card?.background ?? card?.customBackground ?? null;
}

function getCardBgConfig(card) {
  const cfg = card?.bgConfig;
  if (!cfg || typeof cfg !== "object") {
    const legacyBg = getCardBackground(card);
    return {
      ...DEFAULT_BG_CONFIG,
      mode: legacyBg ? "image" : "preset",
      image: legacyBg || null,
    };
  }
  return {
    mode: ["preset", "solid", "gradient", "image"].includes(cfg.mode) ? cfg.mode : "preset",
    presetId: BACKGROUND_PRESETS.some((p) => p.id === cfg.presetId)
      ? cfg.presetId
      : DEFAULT_BG_CONFIG.presetId,
    solidColor: isValidHex(cfg.solidColor || "") ? cfg.solidColor : DEFAULT_BG_CONFIG.solidColor,
    gradient: {
      type: cfg.gradient?.type === "radial" ? "radial" : "linear",
      angle: typeof cfg.gradient?.angle === "number" ? clamp(cfg.gradient.angle, 0, 360) : 135,
      from: isValidHex(cfg.gradient?.from || "") ? cfg.gradient.from : DEFAULT_BG_CONFIG.gradient.from,
      via: isValidHex(cfg.gradient?.via || "") ? cfg.gradient.via : DEFAULT_BG_CONFIG.gradient.via,
      to: isValidHex(cfg.gradient?.to || "") ? cfg.gradient.to : DEFAULT_BG_CONFIG.gradient.to,
    },
    texture: BACKGROUND_TEXTURES.includes(cfg.texture) ? cfg.texture : "none",
    image: cfg.image ?? getCardBackground(card) ?? null,
  };
}

function buildBackgroundCss(bgConfig, backgroundImage) {
  const cfg = getCardBgConfig({ bgConfig, background: backgroundImage });
  if (cfg.mode === "image" && cfg.image) {
    return {
      backgroundImage: `linear-gradient(180deg, rgba(9,10,18,0.44), rgba(9,10,18,0.8)), url("${cfg.image}")`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    };
  }
  if (cfg.mode === "solid") {
    return {
      background: cfg.solidColor,
    };
  }
  if (cfg.mode === "gradient") {
    const { type, angle, from, via, to } = cfg.gradient;
    return {
      background:
        type === "radial"
          ? `radial-gradient(circle at 28% 22%, ${from}, ${via} 55%, ${to} 100%)`
          : `linear-gradient(${angle}deg, ${from} 0%, ${via} 52%, ${to} 100%)`,
    };
  }
  const preset = BACKGROUND_PRESETS.find((p) => p.id === cfg.presetId) || BACKGROUND_PRESETS[0];
  return {
    background: preset.css,
  };
}

function getCardPosition(card) {
  const pos = card?.position ?? card?.textPosition;
  return {
    x: typeof pos?.x === "number" ? clamp(pos.x, 12, 88) : DEFAULT_POSITION.x,
    y: typeof pos?.y === "number" ? clamp(pos.y, 24, 86) : DEFAULT_POSITION.y,
  };
}

function getCardAnimation(card) {
  const anim = card?.animation;
  if (!anim || typeof anim !== "object") return { ...DEFAULT_ANIMATION };
  return {
    enabled: typeof anim.enabled === "boolean" ? anim.enabled : true,
    preset: ANIMATION_PRESETS.includes(anim.preset) ? anim.preset : DEFAULT_ANIMATION.preset,
    textEffect: TEXT_ANIMATIONS.includes(anim.textEffect) ? anim.textEffect : DEFAULT_ANIMATION.textEffect,
    bgEffect: BG_ANIMATIONS.includes(anim.bgEffect) ? anim.bgEffect : DEFAULT_ANIMATION.bgEffect,
    speed: ANIMATION_SPEEDS.includes(anim.speed) ? anim.speed : DEFAULT_ANIMATION.speed,
  };
}

function readLegacyMyCards() {
  const primary = readStorageArray(STORAGE_KEYS.cards);
  if (primary.length > 0) return primary;

  const fallbackKeys = ["cardly_saved_cards_v1", "cardly-cards", "cardly_cards"];
  for (const key of fallbackKeys) {
    const list = readStorageArray(key);
    if (list.length > 0) {
      try {
        localStorage.setItem(STORAGE_KEYS.cards, JSON.stringify(list));
      } catch {
        // ignore
      }
      return list;
    }
  }
  return [];
}

function buildDesignSnapshot(source) {
  const pos = getCardPosition(source);
  const anim = getCardAnimation(source);
  const bgConfig = getCardBgConfig(source);
  return {
    name: source.name ?? source.recipient ?? "",
    message: source.message ?? "",
    sender: source.sender ?? "",
    palette: PALETTES.includes(source.palette) ? source.palette : "birthday",
    font: FONTS.includes(source.font) ? source.font : "editorial",
    size: SIZES.includes(source.size) ? source.size : "md",
    alignment: ALIGNMENTS.includes(source.alignment) ? source.alignment : "left",
    background: source.background ?? null,
    bgConfig,
    position: { x: pos.x, y: pos.y },
    animation: { ...anim },
  };
}

export default function App() {
  const [lang, setLang] = useState(readStorageLang);
  const [themeState, setThemeState] = useState(readStorageTheme);
  const [themeDraftHex, setThemeDraftHex] = useState(() => ({ ...readStorageTheme().colors }));
  const [isThemeStudioOpen, setIsThemeStudioOpen] = useState(false);

  const [dashboardTab, setDashboardTab] = useState("overview");
  const [activityLog, setActivityLog] = useState(() => readStorageArray(STORAGE_KEYS.activity));

  const [galleryFilter, setGalleryFilter] = useState("all");
  const [myCardsFilter, setMyCardsFilter] = useState("all");

  const [favoriteTemplateIds, setFavoriteTemplateIds] = useState(() =>
    readStorageArray(STORAGE_KEYS.favoriteTemplates).map(String)
  );
  const [favoriteCardIds, setFavoriteCardIds] = useState(() =>
    readStorageArray(STORAGE_KEYS.favoriteCards).map(String)
  );
  const [savedCards, setSavedCards] = useState(readLegacyMyCards);

  const [activeTemplateId, setActiveTemplateId] = useState(TEMPLATES[0].id);
  const [draft, setDraft] = useState(() => {
    const first = TEMPLATES[0];
    return {
      id: null,
      name: "",
      greeting: first.greeting.KZ,
      message: first.message.KZ,
      sender: "",
      font: first.font,
      size: "md",
      alignment: "left",
      palette: first.palette,
      background: null,
      bgConfig: { ...DEFAULT_BG_CONFIG, gradient: { ...DEFAULT_BG_CONFIG.gradient } },
      position: { ...DEFAULT_POSITION },
      animation: { ...DEFAULT_ANIMATION },
      tag: first.tag,
      symbol: first.symbol,
    };
  });

  const [history, setHistory] = useState(() => ({
    past: [],
    future: [],
  }));

  const [previewDevice, setPreviewDevice] = useState("desktop");
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [gifProgress, setGifProgress] = useState(null);

  const [toast, setToast] = useState("");
  const fileInputRef = useRef(null);
  const previewCanvasRef = useRef(null);
  const dragStartRef = useRef(null);
  const toastTimerRef = useRef(null);

  const t = I18N[lang];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(themeState));
    } catch {
      // ignore
    }
  }, [themeState]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favoriteTemplates, JSON.stringify(favoriteTemplateIds));
    } catch {
      // ignore
    }
  }, [favoriteTemplateIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favoriteCards, JSON.stringify(favoriteCardIds));
    } catch {
      // ignore
    }
  }, [favoriteCardIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cards, JSON.stringify(savedCards));
    } catch {
      // ignore
    }
  }, [savedCards]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.activity, JSON.stringify(activityLog));
    } catch {
      // ignore
    }
  }, [activityLog]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(""), 2800);
  };

  const pushActivity = (type, title) => {
    const entry = {
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type,
      title: title || "CARDLY",
      timestamp: new Date().toISOString(),
    };
    setActivityLog((prev) => [entry, ...prev].slice(0, 20));
  };

  const activePreset = THEME_PRESETS[themeState.presetId] || THEME_PRESETS.dark;
  const isLightTheme = useMemo(() => {
    if (themeState.presetId === "light" && !themeState.isCustom) return true;
    const hex = themeState.colors.background;
    if (!isValidHex(hex)) return false;
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.62;
  }, [themeState]);

  const themeCssVars = useMemo(() => {
    const c = themeState.colors;
    return {
      "--bg-app": c.background,
      "--bg-section": isLightTheme ? "#efedf8" : hexToRgba(c.surface, 0.72),
      "--bg-surface": c.surface,
      "--bg-surface-alpha": hexToRgba(c.surface, isLightTheme ? 0.92 : 0.8),
      "--text-primary": c.text,
      "--text-muted": isLightTheme ? "#4b4761" : hexToRgba(c.text, 0.68),
      "--primary": c.primary,
      "--secondary": c.secondary,
      "--accent": c.accent,
      "--button-bg": c.button,
      "--button-glow": hexToRgba(c.button, 0.38),
      "--border-subtle": isLightTheme ? "rgba(21, 19, 38, 0.12)" : "rgba(255, 255, 255, 0.11)",
      "--glow-primary": hexToRgba(c.primary, 0.18),
      "--glow-secondary": hexToRgba(c.secondary, 0.14),
    };
  }, [themeState.colors, isLightTheme]);

  const dashboardMetrics = useMemo(() => {
    const paletteCounts = Object.fromEntries(PALETTES.map((p) => [p, 0]));
    let animatedCount = 0;

    for (const card of savedCards) {
      const p = getCardPalette(card);
      paletteCounts[p] = (paletteCounts[p] || 0) + 1;
      if (getCardAnimation(card).enabled) animatedCount += 1;
    }

    const totalSaved = savedCards.length;
    const totalCreated = Math.max(totalSaved, activityLog.filter((a) => a.type === "saved").length);
    const maxPaletteCount = Math.max(1, ...Object.values(paletteCounts));

    return {
      totalCreated,
      totalSaved,
      favoriteTemplatesCount: favoriteTemplateIds.length,
      favoriteCardsCount: favoriteCardIds.length,
      animatedCount,
      animatedPct: totalSaved > 0 ? Math.round((animatedCount / totalSaved) * 100) : 0,
      paletteCounts,
      maxPaletteCount,
      recentCards: savedCards.slice(0, 3),
    };
  }, [savedCards, activityLog, favoriteTemplateIds.length, favoriteCardIds.length]);

  const applyThemePreset = (presetId) => {
    const preset = THEME_PRESETS[presetId];
    if (!preset) return;
    const nextColors = { ...preset.colors };
    setThemeState({
      presetId: preset.id,
      isCustom: false,
      colors: nextColors,
    });
    setThemeDraftHex(nextColors);
  };

  const updateCustomColor = (key, rawValue) => {
    setThemeDraftHex((prev) => ({ ...prev, [key]: rawValue }));
    const normalized = rawValue.startsWith("#") ? rawValue : `#${rawValue}`;
    if (isValidHex(normalized)) {
      setThemeState((prev) => ({
        ...prev,
        isCustom: true,
        colors: { ...prev.colors, [key]: normalized },
      }));
    }
  };

  const resetThemeToDefault = () => {
    const defaultColors = { ...THEME_PRESETS.dark.colors };
    setThemeState({
      presetId: "dark",
      isCustom: false,
      colors: defaultColors,
    });
    setThemeDraftHex(defaultColors);
    showToast(t.themeResetToast);
  };

  const commitDraftChange = (updater, recordHistory = true) => {
    setDraft((prevDraft) => {
      const nextDraft = typeof updater === "function" ? updater(prevDraft) : { ...prevDraft, ...updater };
      if (recordHistory) {
        const prevSnap = buildDesignSnapshot(prevDraft);
        const nextSnap = buildDesignSnapshot(nextDraft);
        if (JSON.stringify(prevSnap) !== JSON.stringify(nextSnap)) {
          setHistory((h) => ({
            past: [...h.past.slice(-49), prevSnap],
            future: [],
          }));
        }
      }
      return nextDraft;
    });
  };

  const updateBgConfig = (patch) => {
    commitDraftChange((prev) => {
      const current = getCardBgConfig(prev);
      const nextCfg = {
        ...current,
        ...patch,
        gradient: patch.gradient ? { ...current.gradient, ...patch.gradient } : current.gradient,
      };
      return {
        ...prev,
        background: nextCfg.mode === "image" ? nextCfg.image : null,
        bgConfig: nextCfg,
      };
    });
  };

  const applyBackgroundPreset = (preset) => {
    commitDraftChange((prev) => ({
      ...prev,
      palette: preset.palette,
      background: null,
      bgConfig: {
        ...getCardBgConfig(prev),
        mode: "preset",
        presetId: preset.id,
        gradient: { ...preset.gradient },
        image: null,
      },
    }));
  };

  const resetBackgroundStudio = () => {
    commitDraftChange((prev) => ({
      ...prev,
      background: null,
      bgConfig: { ...DEFAULT_BG_CONFIG, gradient: { ...DEFAULT_BG_CONFIG.gradient } },
    }));
    showToast(t.bgResetToast);
  };

  const updateAnimation = (patch) => {
    commitDraftChange((prev) => ({
      ...prev,
      animation: { ...prev.animation, ...patch },
    }));
    setReplayKey((k) => k + 1);
  };

  const selectAnimationPreset = (preset) => {
    const isBgPreset = BG_ANIMATIONS.includes(preset);
    const isTextPreset = TEXT_ANIMATIONS.includes(preset);
    commitDraftChange((prev) => ({
      ...prev,
      animation: {
        ...prev.animation,
        enabled: true,
        preset,
        textEffect: isTextPreset ? preset : prev.animation.textEffect,
        bgEffect: isBgPreset ? preset : prev.animation.bgEffect,
      },
    }));
    setReplayKey((k) => k + 1);
  };

  const resetAnimationSettings = () => {
    commitDraftChange((prev) => ({
      ...prev,
      animation: { ...DEFAULT_ANIMATION },
    }));
    setReplayKey((k) => k + 1);
    showToast(t.animResetToast);
  };

  const handleUndo = () => {
    setHistory((h) => {
      if (h.past.length === 0) return h;
      const previousSnap = h.past[h.past.length - 1];
      const currentSnap = buildDesignSnapshot(draft);
      setDraft((prev) => ({
        ...prev,
        ...previousSnap,
        position: { ...previousSnap.position },
        animation: { ...previousSnap.animation },
        bgConfig: getCardBgConfig(previousSnap),
      }));
      return {
        past: h.past.slice(0, -1),
        future: [currentSnap, ...h.future],
      };
    });
  };

  const handleRedo = () => {
    setHistory((h) => {
      if (h.future.length === 0) return h;
      const nextSnap = h.future[0];
      const currentSnap = buildDesignSnapshot(draft);
      setDraft((prev) => ({
        ...prev,
        ...nextSnap,
        position: { ...nextSnap.position },
        animation: { ...nextSnap.animation },
        bgConfig: getCardBgConfig(nextSnap),
      }));
      return {
        past: [...h.past, currentSnap],
        future: h.future.slice(1),
      };
    });
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && isThemeStudioOpen) {
        setIsThemeStudioOpen(false);
        return;
      }
      const isMod = e.ctrlKey || e.metaKey;
      if (!isMod) return;
      const key = e.key.toLowerCase();
      if (key === "z" && !e.shiftKey) {
        e.preventDefault();
        handleUndo();
      } else if (key === "y" || (key === "z" && e.shiftKey)) {
        e.preventDefault();
        handleRedo();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const handleDragPointerDown = (e) => {
    const box = previewCanvasRef.current;
    if (!box) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const rect = box.getBoundingClientRect();
    dragStartRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: draft.position.x,
      originY: draft.position.y,
      rectW: rect.width || 1,
      rectH: rect.height || 1,
      beforeDragSnap: buildDesignSnapshot(draft),
    };
    setIsDragging(true);
  };

  const handleDragPointerMove = (e) => {
    const drag = dragStartRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const dxPct = ((e.clientX - drag.startX) / drag.rectW) * 100;
    const dyPct = ((e.clientY - drag.startY) / drag.rectH) * 100;
    const nextX = clamp(drag.originX + dxPct, 12, 88);
    const nextY = clamp(drag.originY + dyPct, 24, 86);
    setDraft((prev) => ({ ...prev, position: { x: nextX, y: nextY } }));
  };

  const handleDragPointerUp = (e) => {
    const drag = dragStartRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    dragStartRef.current = null;
    setIsDragging(false);
    const afterSnap = buildDesignSnapshot(draft);
    if (JSON.stringify(drag.beforeDragSnap) !== JSON.stringify(afterSnap)) {
      setHistory((h) => ({
        past: [...h.past.slice(-49), drag.beforeDragSnap],
        future: [],
      }));
    }
  };

  const handleCenterPosition = () => {
    commitDraftChange({ position: { ...DEFAULT_POSITION } });
  };

  const handleBackgroundUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        commitDraftChange((prev) => ({
          ...prev,
          background: reader.result,
          bgConfig: {
            ...getCardBgConfig(prev),
            mode: "image",
            image: reader.result,
          },
        }));
      }
    };
    reader.onerror = () => showToast(t.bgError);
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleRemoveBackground = () => {
    commitDraftChange((prev) => ({
      ...prev,
      background: null,
      bgConfig: {
        ...getCardBgConfig(prev),
        mode: "preset",
        image: null,
      },
    }));
  };

  const toggleTemplateFavorite = (templateId, e) => {
    if (e) e.stopPropagation();
    const id = String(templateId);
    setFavoriteTemplateIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleCardFavorite = (cardId, e) => {
    if (e) e.stopPropagation();
    const id = String(cardId);
    setFavoriteCardIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const visibleTemplates = useMemo(() => {
    if (galleryFilter === "favorites") {
      return TEMPLATES.filter((tpl) => favoriteTemplateIds.includes(String(tpl.id)));
    }
    return TEMPLATES;
  }, [galleryFilter, favoriteTemplateIds]);

  const visibleSavedCards = useMemo(() => {
    const normalized = savedCards.map((card, index) => ({
      raw: card,
      id: getCardId(card, index),
    }));
    if (myCardsFilter === "favorites") {
      return normalized.filter((item) => favoriteCardIds.includes(item.id));
    }
    return normalized;
  }, [myCardsFilter, savedCards, favoriteCardIds]);

  const applyTemplateToEditor = (tpl) => {
    setActiveTemplateId(tpl.id);
    commitDraftChange((prev) => ({
      ...prev,
      id: null,
      greeting: tpl.greeting[lang] || tpl.greeting.KZ,
      message: tpl.message[lang] || tpl.message.KZ,
      font: tpl.font,
      palette: tpl.palette,
      position: { ...DEFAULT_POSITION },
      tag: tpl.tag,
      symbol: tpl.symbol,
    }));
    setReplayKey((k) => k + 1);
    document.getElementById("editor")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSaveCard = () => {
    const cardId = draft.id || `card-${Date.now()}`;
    const existingIndex = savedCards.findIndex((item, i) => getCardId(item, i) === String(cardId));
    const existingCard = existingIndex >= 0 ? savedCards[existingIndex] : null;
    const bgConfig = getCardBgConfig(draft);

    const record = {
      ...(existingCard || {}),
      id: cardId,
      recipient: draft.name.trim(),
      name: draft.name.trim(),
      greeting: draft.greeting.trim() || t.heroTitleTop,
      message: draft.message.trim() || t.heroDesc,
      sender: draft.sender.trim(),
      font: draft.font,
      size: draft.size,
      alignment: draft.alignment,
      palette: draft.palette,
      background: bgConfig.mode === "image" ? bgConfig.image : null,
      bgConfig,
      position: { x: draft.position.x, y: draft.position.y },
      animation: { ...draft.animation },
      tag: draft.tag || existingCard?.tag || "CUSTOM",
      symbol: draft.symbol || existingCard?.symbol || "✦",
      updatedAt: new Date().toISOString(),
    };

    setSavedCards((prev) => {
      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = record;
        return next;
      }
      return [record, ...prev];
    });
    setDraft((prev) => ({ ...prev, id: cardId }));
    pushActivity("saved", record.greeting);
    showToast(t.savedToast);
  };

  const handleOpenSavedCard = (card, index) => {
    const nextDraft = {
      id: getCardId(card, index),
      name: getCardRecipient(card),
      greeting: getCardGreeting(card),
      message: getCardMessage(card),
      sender: getCardSender(card),
      font: getCardFont(card),
      size: getCardSize(card),
      alignment: getCardAlignment(card),
      palette: getCardPalette(card),
      background: getCardBackground(card),
      bgConfig: getCardBgConfig(card),
      position: getCardPosition(card),
      animation: getCardAnimation(card),
      tag: card?.tag || "CUSTOM",
      symbol: card?.symbol || "✦",
    };
    setDraft(nextDraft);
    setHistory({ past: [], future: [] });
    setReplayKey((k) => k + 1);
    document.getElementById("editor")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleDeleteSavedCard = (cardId) => {
    const targetId = String(cardId);
    const target = savedCards.find((item, i) => getCardId(item, i) === targetId);
    setSavedCards((prev) => prev.filter((item, i) => getCardId(item, i) !== targetId));
    setFavoriteCardIds((prev) => prev.filter((id) => String(id) !== targetId));
    if (draft.id && String(draft.id) === targetId) {
      setDraft((prev) => ({ ...prev, id: null }));
    }
    pushActivity("deleted", target ? getCardGreeting(target) : targetId);
  };

  const drawRoundedRect = (ctx, x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };

  const renderCardFrame = (canvas, bgImage, phase) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const anim = draft.animation || DEFAULT_ANIMATION;
    const isAnim = anim.enabled;
    const bgConfig = getCardBgConfig(draft);

    const paletteGradients = {
      birthday: ["#48265e", "#17152c"],
      love: ["#542442", "#211328"],
      celebrate: ["#273e71", "#151a37"],
      friends: ["#24544e", "#132c30"],
      dream: ["#644c39", "#2b2029"],
      vibes: ["#383b73", "#19172f"],
    };
    const [c1, c2] = paletteGradients[draft.palette] || paletteGradients.birthday;

    const shift = isAnim && anim.bgEffect === "gradientFlow" ? Math.sin(phase * Math.PI * 2) * 140 : 0;

    if (bgConfig.mode === "solid" && isValidHex(bgConfig.solidColor)) {
      ctx.fillStyle = bgConfig.solidColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else if (bgConfig.mode === "gradient") {
      const grad = ctx.createLinearGradient(shift, 0, canvas.width - shift, canvas.height);
      grad.addColorStop(0, bgConfig.gradient.from);
      grad.addColorStop(0.5, bgConfig.gradient.via);
      grad.addColorStop(1, bgConfig.gradient.to);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else {
      const preset = BACKGROUND_PRESETS.find((p) => p.id === bgConfig.presetId);
      const startColor = preset?.gradient?.from || c1;
      const endColor = preset?.gradient?.to || c2;
      const grad = ctx.createLinearGradient(shift, 0, canvas.width - shift, canvas.height);
      grad.addColorStop(0, startColor);
      grad.addColorStop(1, endColor);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    if (bgImage && bgConfig.mode === "image") {
      const imgRatio = bgImage.width / bgImage.height;
      const canvasRatio = canvas.width / canvas.height;
      let drawW = canvas.width;
      let drawH = canvas.height;
      let offsetX = 0;
      let offsetY = 0;

      if (imgRatio > canvasRatio) {
        drawW = canvas.height * imgRatio;
        offsetX = (canvas.width - drawW) / 2;
      } else {
        drawH = canvas.width / imgRatio;
        offsetY = (canvas.height - drawH) / 2;
      }
      ctx.drawImage(bgImage, offsetX, offsetY, drawW, drawH);

      const overlay = ctx.createLinearGradient(0, 0, 0, canvas.height);
      overlay.addColorStop(0, "rgba(9, 10, 18, 0.45)");
      overlay.addColorStop(1, "rgba(9, 10, 18, 0.78)");
      ctx.fillStyle = overlay;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else if (bgConfig.mode === "preset") {
      ctx.fillStyle = hexToRgba(themeState.colors.accent, 0.22);
      ctx.beginPath();
      ctx.arc(880, 260, 280, 0, Math.PI * 2);
      ctx.fill();
    }

    if (isAnim && anim.bgEffect === "sparkles") {
      const dots = [
        [180, 280, 5],
        [820, 360, 6],
        [440, 880, 4],
        [920, 1020, 5],
        [260, 1140, 4],
      ];
      for (let i = 0; i < dots.length; i += 1) {
        const [dx, dy, r] = dots[i];
        const alpha = 0.35 + 0.6 * Math.abs(Math.sin(phase * Math.PI * 2 + i));
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(dx, dy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (isAnim && anim.bgEffect === "confetti") {
      const colors = ["#ff79c6", "#67e8f9", "#fde047", "#c084fc"];
      for (let i = 0; i < 18; i += 1) {
        const cx = ((i * 137) % (canvas.width - 140)) + 70;
        const cy = ((i * 193 + phase * 320) % (canvas.height - 140)) + 70;
        ctx.fillStyle = colors[i % colors.length];
        ctx.fillRect(cx, cy, 18, 8);
      }
    }

    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, 56, 56, canvas.width - 112, canvas.height - 112, 24);
    ctx.stroke();

    const align = draft.alignment || "left";
    const anchorX = clamp((draft.position.x / 100) * canvas.width, 120, canvas.width - 120);
    const floatOffset =
      isAnim && (anim.textEffect === "floating" || anim.bgEffect === "floating")
        ? Math.sin(phase * Math.PI * 2) * 18
        : 0;
    const anchorY = clamp((draft.position.y / 100) * canvas.height + floatOffset, 260, canvas.height - 260);

    const sizeMap = {
      sm: { title: 62, body: 32 },
      md: { title: 76, body: 38 },
      lg: { title: 94, body: 44 },
    };
    const sizes = sizeMap[draft.size] || sizeMap.md;

    let scaleFactor = 1;
    if (isAnim && anim.textEffect === "heartbeat") {
      scaleFactor = 1 + Math.sin(phase * Math.PI * 2) * 0.04;
    } else if (isAnim && anim.textEffect === "zoomIn") {
      scaleFactor = 0.92 + Math.min(1, phase * 1.4) * 0.08;
    }

    const fadeAlpha =
      isAnim && (anim.textEffect === "fadeIn" || anim.textEffect === "slideUp")
        ? Math.min(1, 0.35 + phase * 1.2)
        : 1;

    ctx.textAlign = "left";
    ctx.fillStyle = "#f5f3ff";
    ctx.font = "700 28px Inter, sans-serif";
    ctx.fillText(`CARDLY · ${draft.tag || "STUDIO"}`, 110, 145);

    ctx.save();
    ctx.translate(anchorX, anchorY);
    ctx.scale(scaleFactor, scaleFactor);
    ctx.globalAlpha = fadeAlpha;
    ctx.textAlign = align;

    let cursorY = 0;

    if (draft.name) {
      ctx.font = "500 30px Inter, sans-serif";
      ctx.fillText(`${t.fieldRecipient}: ${draft.name}`, 0, -120);
    }

    const fullGreeting = draft.greeting || t.heroTitleTop;
    const visibleGreeting =
      isAnim && anim.textEffect === "typewriter"
        ? fullGreeting.slice(0, Math.max(1, Math.ceil(fullGreeting.length * Math.min(1, phase * 1.35))))
        : fullGreeting;

    if (isAnim && anim.textEffect === "glow") {
      ctx.shadowColor = themeState.colors.accent;
      ctx.shadowBlur = 18 + Math.sin(phase * Math.PI * 2) * 14;
    }

    ctx.font =
      draft.font === "script"
        ? `italic ${sizes.title}px Georgia, serif`
        : draft.font === "modern"
          ? `700 ${sizes.title}px Inter, sans-serif`
          : `${sizes.title}px Georgia, serif`;
    ctx.fillText(visibleGreeting, 0, cursorY);
    ctx.shadowBlur = 0;

    ctx.fillStyle = "rgba(245,243,255,0.92)";
    ctx.font = `400 ${sizes.body}px Inter, sans-serif`;
    const words = (draft.message || "").split(" ");
    let line = "";
    cursorY += sizes.title * 0.9;
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > 820) {
        ctx.fillText(line, 0, cursorY);
        line = word;
        cursorY += sizes.body * 1.45;
      } else {
        line = test;
      }
    }
    if (line) {
      ctx.fillText(line, 0, cursorY);
      cursorY += sizes.body * 1.45;
    }

    if (draft.sender) {
      ctx.fillStyle = "#f5f3ff";
      ctx.font = "500 30px Inter, sans-serif";
      ctx.fillText(`${t.fieldSender}: ${draft.sender}`, 0, cursorY + 18);
    }

    ctx.restore();
  };

  const renderCanvasExport = (bgImage) => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    renderCardFrame(canvas, bgImage, 1);

    const link = document.createElement("a");
    link.download = `cardly-${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    pushActivity("png", draft.greeting || "CARDLY");
    showToast(t.downloadedToast);
  };

  const activeBgConfig = getCardBgConfig(draft);

  const handleDownloadPng = () => {
    const imgSrc = activeBgConfig.mode === "image" ? activeBgConfig.image : draft.background;
    if (!imgSrc) {
      renderCanvasExport(null);
      return;
    }
    const img = new Image();
    img.onload = () => renderCanvasExport(img);
    img.onerror = () => renderCanvasExport(null);
    img.src = imgSrc;
  };

  const exportAnimatedGif = (bgImage) => {
    if (gifProgress !== null) return;
    const frameCount = 12;
    const frames = [];
    const canvas = document.createElement("canvas");
    canvas.width = 540;
    canvas.height = 675;

    for (let i = 0; i < frameCount; i += 1) {
      const phase = i / frameCount;
      renderCardFrame(canvas, bgImage, phase);
      frames.push(canvas.toDataURL("image/png"));
    }

    const speedIntervalMap = { slow: 0.22, normal: 0.14, fast: 0.08 };
    const interval = speedIntervalMap[draft.animation?.speed] || 0.14;

    setGifProgress(15);
    showToast(t.exportingGif(15));

    gifshot.createGIF(
      {
        images: frames,
        gifWidth: 540,
        gifHeight: 675,
        interval,
        numWorkers: 2,
        progressCallback: (captureProgress) => {
          const pct = Math.min(99, Math.max(20, Math.round(captureProgress * 100)));
          setGifProgress(pct);
        },
      },
      (obj) => {
        if (obj?.error || !obj?.image) {
          setGifProgress(null);
          showToast(t.gifErrorToast);
          return;
        }
        const link = document.createElement("a");
        link.download = `cardly-${Date.now()}.gif`;
        link.href = obj.image;
        link.click();
        setGifProgress(null);
        pushActivity("gif", draft.greeting || "CARDLY");
        showToast(t.gifDownloadedToast);
      }
    );
  };

  const handleDownloadGif = () => {
    if (gifProgress !== null) return;
    const imgSrc = activeBgConfig.mode === "image" ? activeBgConfig.image : draft.background;
    if (!imgSrc) {
      exportAnimatedGif(null);
      return;
    }
    const img = new Image();
    img.onload = () => exportAnimatedGif(img);
    img.onerror = () => exportAnimatedGif(null);
    img.src = imgSrc;
  };

  const handleShareCard = async () => {
    const payload = btoa(
      unescape(
        encodeURIComponent(
          JSON.stringify({
            g: draft.greeting,
            m: draft.message,
            r: draft.name,
            s: draft.sender,
            p: draft.palette,
            f: draft.font,
            z: draft.size,
            a: draft.alignment,
            x: Math.round(draft.position.x),
            y: Math.round(draft.position.y),
            anim: draft.animation,
          })
        )
      )
    );
    const shareUrl = `${window.location.origin}${window.location.pathname}#card=${payload}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
      showToast(t.copiedToast);
    } catch {
      showToast(shareUrl);
    }
  };

  const activeTemplate = TEMPLATES.find((item) => item.id === activeTemplateId) || TEMPLATES[0];
  const draftAnim = draft.animation || DEFAULT_ANIMATION;

  const previewStyle = {
    transform: `scale(${zoom})`,
    transformOrigin: "top center",
    ...buildBackgroundCss(activeBgConfig, draft.background),
  };

  const draggableTextStyle = {
    left: `${draft.position.x}%`,
    top: `${draft.position.y}%`,
    transform: "translate(-50%, -50%)",
  };

  const colorFields = [
    { key: "primary", label: t.colorPrimary },
    { key: "secondary", label: t.colorSecondary },
    { key: "accent", label: t.colorAccent },
    { key: "background", label: t.colorBackground },
    { key: "surface", label: t.colorSurface },
    { key: "text", label: t.colorText },
    { key: "button", label: t.colorButton },
  ];

  const previewAnimClass = draftAnim.enabled
    ? `anim-enabled anim-speed-${draftAnim.speed} anim-bg-${draftAnim.bgEffect} anim-preset-${draftAnim.preset}`
    : "anim-disabled";

  const previewTextAnimClass = draftAnim.enabled
    ? `anim-text-${draftAnim.textEffect}`
    : "";

  const activityLabelMap = {
    saved: t.actSaved,
    png: t.actPng,
    gif: t.actGif,
    deleted: t.actDeleted,
  };

  return (
    <div
      style={themeCssVars}
      className={`app ${isLightTheme ? "theme-light" : "theme-dark"}`}
    >
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="navbar">
        <a href="#top" className="logo">
          <span className="logo-icon">✳</span>
          <span>CARDLY</span>
          <span className="logo-dot">.</span>
        </a>

        <nav className="nav-links">
          <a href="#dashboard">{t.navDashboard}</a>
          <a href="#gallery">{t.navGallery}</a>
          <a href="#my-cards">{t.navMyCards}</a>
          <a href="#about">{t.navAbout}</a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-studio-trigger"
            onClick={() => setIsThemeStudioOpen(true)}
          >
            <span
              className="theme-dot"
              style={{ background: themeState.colors.accent }}
            />
            <span>{t.themeStudioBtn}</span>
          </button>
          <select value={lang} onChange={(e) => setLang(e.target.value)} aria-label="Language">
            <option value="KZ">KZ</option>
            <option value="RU">RU</option>
            <option value="EN">EN</option>
          </select>
          <a href="#editor" className="nav-create">
            {t.createCta} <span>↗</span>
          </a>
        </div>
      </header>

      {isThemeStudioOpen && (
        <div
          className="theme-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={t.themeStudioTitle}
          onClick={() => setIsThemeStudioOpen(false)}
        >
          <aside className="theme-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="theme-drawer-header">
              <div>
                <div className="section-label">{t.activeThemeLabel}</div>
                <h3>{t.themeStudioTitle}</h3>
                <p>{t.themeStudioSubtitle}</p>
              </div>
              <button
                type="button"
                className="ghost-btn small"
                onClick={() => setIsThemeStudioOpen(false)}
              >
                {t.closeStudio} ✕
              </button>
            </div>

            <div className="theme-active-banner">
              <span>{t.activeThemeLabel}:</span>
              <strong>
                {activePreset.label[lang] || activePreset.label.EN}
                {themeState.isCustom ? " · Custom" : ""}
              </strong>
            </div>

            <div className="theme-block">
              <div className="theme-block-title">{t.presetsLabel}</div>
              <div className="theme-preset-grid">
                {PRESET_ORDER.map((presetId) => {
                  const preset = THEME_PRESETS[presetId];
                  const isSelected = themeState.presetId === presetId && !themeState.isCustom;
                  return (
                    <button
                      key={presetId}
                      type="button"
                      className={`theme-preset-card ${isSelected ? "active" : ""}`}
                      onClick={() => applyThemePreset(presetId)}
                    >
                      <div
                        className="theme-swatch"
                        style={{
                          background: `linear-gradient(135deg, ${preset.colors.background}, ${preset.colors.primary}, ${preset.colors.accent})`,
                        }}
                      />
                      <span>{preset.label[lang] || preset.label.EN}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="theme-block">
              <div className="theme-block-title">{t.customColorsLabel}</div>
              <div className="color-editor-list">
                {colorFields.map(({ key, label }) => {
                  const activeHex = themeState.colors[key];
                  const draftHex = themeDraftHex[key] ?? activeHex;
                  return (
                    <div key={key} className="color-editor-row">
                      <span>{label}</span>
                      <div className="color-inputs">
                        <input
                          type="color"
                          value={isValidHex(activeHex) ? activeHex : "#8950ed"}
                          aria-label={`${label} color picker`}
                          onChange={(e) => updateCustomColor(key, e.target.value)}
                        />
                        <input
                          type="text"
                          value={draftHex}
                          maxLength={7}
                          aria-label={`${label} HEX`}
                          onChange={(e) => updateCustomColor(key, e.target.value)}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="theme-block">
              <div className="theme-block-title">{t.livePalettePreview}</div>
              <div
                className="theme-live-preview"
                style={{
                  background: `linear-gradient(135deg, ${themeState.colors.background}, ${themeState.colors.surface})`,
                  color: themeState.colors.text,
                  borderColor: themeState.colors.primary,
                }}
              >
                <div className="preview-swatches">
                  {colorFields.map(({ key }) => (
                    <span
                      key={key}
                      className="preview-chip"
                      style={{ background: themeState.colors[key] }}
                      title={key}
                    />
                  ))}
                </div>
                <div className="preview-sample-row">
                  <strong style={{ color: themeState.colors.accent }}>CARDLY STUDIO</strong>
                  <span
                    className="preview-sample-btn"
                    style={{
                      background: `linear-gradient(110deg, ${themeState.colors.primary}, ${themeState.colors.button})`,
                      color: "#ffffff",
                    }}
                  >
                    {t.createCta}
                  </span>
                </div>
              </div>
            </div>

            <div className="theme-drawer-footer">
              <button
                type="button"
                className="ghost-btn"
                onClick={resetThemeToDefault}
              >
                {t.resetTheme}
              </button>
              <button
                type="button"
                className="primary-button"
                onClick={() => setIsThemeStudioOpen(false)}
              >
                {t.closeStudio}
              </button>
            </div>
          </aside>
        </div>
      )}

      <main id="top">
        <section className="hero">
          <div className="hero-content">
            <div className="hero-label">
              <span className="live-dot" />
              <span>{t.heroBadge}</span>
            </div>

            <h1>
              {t.heroTitleTop} <span className="gradient-text">{t.heroTitleGradient}</span>
            </h1>

            <p>{t.heroDesc}</p>

            <div className="hero-buttons">
              <a href="#editor" className="primary-button">
                {t.createCta} <span>↗</span>
              </a>
              <a href="#gallery" className="secondary-button">
                {t.learnMore} ↓
              </a>
            </div>

            <div className="hero-bottom">
              <div className="hero-stat">
                <strong>
                  50<span>+</span>
                </strong>
                <small>{t.statTemplates}</small>
              </div>
              <div className="stat-divider" />
              <div className="hero-stat">
                <strong>03</strong>
                <small>{t.statLangs}</small>
              </div>
              <div className="stat-divider" />
              <div className="hero-stat">
                <strong>∞</strong>
                <small>{t.statInfinite}</small>
              </div>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-glow" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="floating-note note-back">
              <span>CARDLY</span>
              <div>✳</div>
              <span>STUDIO</span>
            </div>
            <div className="floating-note note-front">
              <div className="note-top">
                <span>CARDLY STUDIO</span>
                <span>NO. 001</span>
              </div>
              <div className="note-center">
                <div className="note-star">✳</div>
                <small>A LITTLE MESSAGE</small>
                <h2>
                  Make someone <i>happy.</i>
                </h2>
                <div className="note-heart">♡</div>
              </div>
              <div className="note-bottom">
                <span>DESIGNED WITH FEELING</span>
              </div>
            </div>
            <div className="floating-caption">{t.floatingCaption}</div>
          </div>
        </section>

        <section id="dashboard" className="dashboard-section">
          <div className="section-top">
            <div>
              <div className="section-label">{t.dashLabel}</div>
              <h2>
                {t.dashTitle} <span>{t.dashTitleAccent}</span>
              </h2>
              <p>{t.dashSub}</p>
            </div>

            <div className="category-list" role="tablist">
              <button
                type="button"
                className={`category ${dashboardTab === "overview" ? "active" : ""}`}
                onClick={() => setDashboardTab("overview")}
              >
                {t.dashTabOverview}
              </button>
              <button
                type="button"
                className={`category ${dashboardTab === "activity" ? "active" : ""}`}
                onClick={() => setDashboardTab("activity")}
              >
                {t.dashTabActivity} ({activityLog.length})
              </button>
              <button
                type="button"
                className={`category ${dashboardTab === "recent" ? "active" : ""}`}
                onClick={() => setDashboardTab("recent")}
              >
                {t.dashTabRecent} ({dashboardMetrics.recentCards.length})
              </button>
            </div>
          </div>

          <div className="dashboard-kpis">
            <div className="kpi-card">
              <span>{t.kpiCreated}</span>
              <strong>{dashboardMetrics.totalCreated}</strong>
            </div>
            <div className="kpi-card">
              <span>{t.kpiSaved}</span>
              <strong>{dashboardMetrics.totalSaved}</strong>
            </div>
            <div className="kpi-card">
              <span>{t.kpiFavTemplates}</span>
              <strong>{dashboardMetrics.favoriteTemplatesCount}</strong>
            </div>
            <div className="kpi-card">
              <span>{t.kpiFavCards}</span>
              <strong>{dashboardMetrics.favoriteCardsCount}</strong>
            </div>
          </div>

          {dashboardTab === "overview" && (
            <div className="dashboard-grid">
              <div className="dashboard-panel">
                <div className="dashboard-panel-head">
                  <h3>{t.chartPalettes}</h3>
                  <span>{dashboardMetrics.totalSaved}</span>
                </div>
                <div className="chart-bars">
                  {PALETTES.map((palette) => {
                    const count = dashboardMetrics.paletteCounts[palette] || 0;
                    const pct = Math.round((count / dashboardMetrics.maxPaletteCount) * 100);
                    return (
                      <div key={palette} className="chart-bar-row">
                        <span className="chart-bar-label">{palette}</span>
                        <div className="chart-bar-track">
                          <div
                            className="chart-bar-fill"
                            style={{ width: `${count === 0 ? 6 : Math.max(12, pct)}%` }}
                          />
                        </div>
                        <span className="chart-bar-val">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="dashboard-panel">
                <div className="dashboard-panel-head">
                  <h3>{t.chartAnimations}</h3>
                  <span>{dashboardMetrics.animatedPct}%</span>
                </div>
                <div className="ring-summary">
                  <div
                    className="ring-gauge"
                    style={{
                      background: `conic-gradient(var(--accent) ${dashboardMetrics.animatedPct * 3.6}deg, var(--border-subtle) 0deg)`,
                    }}
                  >
                    <div className="ring-inner">
                      <strong>{dashboardMetrics.animatedPct}%</strong>
                      <small>{dashboardMetrics.animatedCount}/{dashboardMetrics.totalSaved}</small>
                    </div>
                  </div>
                  <div className="dashboard-recent-mini">
                    <h4>{t.recentCardsTitle}</h4>
                    {dashboardMetrics.recentCards.length === 0 ? (
                      <p className="muted-copy">{t.myCardsEmpty}</p>
                    ) : (
                      dashboardMetrics.recentCards.map((card, idx) => (
                        <div key={getCardId(card, idx)} className="recent-mini-row">
                          <span>{getCardGreeting(card)}</span>
                          <button
                            type="button"
                            className="ghost-btn small"
                            onClick={() => handleOpenSavedCard(card, idx)}
                          >
                            {t.openInEditor}
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {dashboardTab === "activity" && (
            <div className="dashboard-panel">
              <h3>{t.recentActivityTitle}</h3>
              {activityLog.length === 0 ? (
                <p className="muted-copy">{t.activityEmpty}</p>
              ) : (
                <ul className="activity-list">
                  {activityLog.map((item) => (
                    <li key={item.id} className="activity-item">
                      <span className="activity-badge">{activityLabelMap[item.type] || item.type}</span>
                      <strong>{item.title}</strong>
                      <time>{new Date(item.timestamp).toLocaleTimeString()}</time>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {dashboardTab === "recent" && (
            <div className="cards-grid">
              {dashboardMetrics.recentCards.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-heart">♡</div>
                  <p>{t.myCardsEmpty}</p>
                </div>
              ) : (
                dashboardMetrics.recentCards.map((card, idx) => {
                  const cfg = getCardBgConfig(card);
                  return (
                    <article key={getCardId(card, idx)} className="template-card">
                      <div
                        style={buildBackgroundCss(cfg, getCardBackground(card))}
                        className={`template-art ${getCardPalette(card)}`}
                      >
                        <div className="art-top">
                          <span className="art-tag">{card?.tag || "RECENT"}</span>
                        </div>
                        <div className="art-content">
                          <small>{getCardSender(card) || "CARDLY"}</small>
                          <h3>{getCardGreeting(card)}</h3>
                          <p>{getCardMessage(card)}</p>
                        </div>
                      </div>
                      <div className="template-info">
                        <div>
                          <h3>{getCardGreeting(card)}</h3>
                          <p>{getCardPalette(card)}</p>
                        </div>
                        <button
                          type="button"
                          className="use-template-btn"
                          onClick={() => handleOpenSavedCard(card, idx)}
                          title={t.openInEditor}
                        >
                          ↗
                        </button>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          )}
        </section>

        <section id="gallery" className="gallery-section">
          <div className="section-top">
            <div>
              <div className="section-label">{t.galleryLabel}</div>
              <h2>
                {t.galleryTitle} <span>{t.galleryTitleAccent}</span>
              </h2>
              <p>{t.gallerySub}</p>
            </div>
            <div className="collection-count">
              ♥ {favoriteTemplateIds.length} / {TEMPLATES.length}
            </div>
          </div>

          <div className="category-bar">
            <div className="category-list" role="tablist">
              <button
                type="button"
                className={`category ${galleryFilter === "all" ? "active" : ""}`}
                onClick={() => setGalleryFilter("all")}
              >
                {t.filterAll}
              </button>
              <button
                type="button"
                className={`category ${galleryFilter === "favorites" ? "active" : ""}`}
                onClick={() => setGalleryFilter("favorites")}
              >
                {t.filterFavorites} ({favoriteTemplateIds.length})
              </button>
            </div>
            <div className="results-count">{t.resultsCount(visibleTemplates.length)}</div>
          </div>

          {visibleTemplates.length === 0 ? (
            <div className="empty-state">
              <div className="empty-heart">♡</div>
              <h3>{t.emptyFavTitle}</h3>
              <p>{t.emptyFavDesc}</p>
              <button
                type="button"
                className="primary-button"
                onClick={() => setGalleryFilter("all")}
              >
                {t.emptyFavCta}
              </button>
            </div>
          ) : (
            <div className="cards-grid">
              {visibleTemplates.map((tpl) => {
                const isFav = favoriteTemplateIds.includes(String(tpl.id));
                return (
                  <article
                    key={tpl.id}
                    className={`template-card ${isFav ? "is-favorite" : ""}`}
                  >
                    <div className={`template-art ${tpl.palette}`}>
                      <button
                        type="button"
                        className={`fav-btn fav-btn-corner ${isFav ? "active" : ""}`}
                        aria-pressed={isFav}
                        aria-label={isFav ? t.favRemove : t.favAdd}
                        title={isFav ? t.favRemove : t.favAdd}
                        onClick={(e) => toggleTemplateFavorite(tpl.id, e)}
                      >
                        {isFav ? "♥" : "♡"}
                      </button>

                      <div className="art-top">
                        <span className="art-tag">{tpl.tag}</span>
                      </div>

                      <div className="art-decoration">{tpl.symbol}</div>

                      <div className="art-content">
                        <small>CARDLY · {tpl.number}</small>
                        <h3>{tpl.greeting[lang] || tpl.greeting.KZ}</h3>
                        <p>{tpl.message[lang] || tpl.message.KZ}</p>
                      </div>
                    </div>

                    <div className="template-info">
                      <div>
                        <span className="template-number">NO. {tpl.number}</span>
                        <h3>{tpl.title[lang] || tpl.title.KZ}</h3>
                        <p>{tpl.subtitle[lang] || tpl.subtitle.KZ}</p>
                      </div>
                      <button
                        type="button"
                        className="use-template-btn"
                        onClick={() => applyTemplateToEditor(tpl)}
                        title={t.useTemplate}
                      >
                        ↗
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section id="editor" className="editor-section">
          <div className="section-top">
            <div>
              <div className="section-label">{t.editorLabel}</div>
              <h2>{t.editorTitle}</h2>
            </div>

            <div className="history-toolbar">
              <button
                type="button"
                className="ghost-btn small"
                onClick={handleUndo}
                disabled={history.past.length === 0}
                title="Ctrl + Z"
              >
                ↶ {t.undo}
              </button>
              <button
                type="button"
                className="ghost-btn small"
                onClick={handleRedo}
                disabled={history.future.length === 0}
                title="Ctrl + Y"
              >
                ↷ {t.redo}
              </button>
            </div>
          </div>

          <div className="editor-grid">
            <div className="editor-controls">
              <label>
                {t.fieldRecipient}
                <input
                  type="text"
                  value={draft.name}
                  onChange={(e) => commitDraftChange({ name: e.target.value })}
                />
              </label>

              <label>
                {t.fieldGreeting}
                <input
                  type="text"
                  value={draft.greeting}
                  onChange={(e) => commitDraftChange({ greeting: e.target.value }, false)}
                />
              </label>

              <label>
                {t.fieldMessage}
                <textarea
                  rows={4}
                  value={draft.message}
                  onChange={(e) => commitDraftChange({ message: e.target.value })}
                />
              </label>

              <label>
                {t.fieldSender}
                <input
                  type="text"
                  value={draft.sender}
                  onChange={(e) => commitDraftChange({ sender: e.target.value })}
                />
              </label>

              <div className="control-row">
                <span>{t.fieldFont}</span>
                <div className="chip-group">
                  {FONTS.map((font) => (
                    <button
                      key={font}
                      type="button"
                      className={`chip ${draft.font === font ? "active" : ""}`}
                      onClick={() => commitDraftChange({ font })}
                    >
                      {font}
                    </button>
                  ))}
                </div>
              </div>

              <div className="control-row">
                <span>{t.fieldSize}</span>
                <div className="chip-group">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`chip ${draft.size === size ? "active" : ""}`}
                      onClick={() => commitDraftChange({ size })}
                    >
                      {size.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="control-row">
                <span>{t.fieldAlignment}</span>
                <div className="chip-group">
                  {ALIGNMENTS.map((alignment) => (
                    <button
                      key={alignment}
                      type="button"
                      className={`chip ${draft.alignment === alignment ? "active" : ""}`}
                      onClick={() => commitDraftChange({ alignment })}
                    >
                      {alignment}
                    </button>
                  ))}
                </div>
              </div>

              <div className="control-row">
                <span>{t.fieldPalette}</span>
                <div className="chip-group">
                  {PALETTES.map((palette) => (
                    <button
                      key={palette}
                      type="button"
                      className={`chip ${draft.palette === palette ? "active" : ""}`}
                      onClick={() => commitDraftChange({ palette })}
                    >
                      {palette}
                    </button>
                  ))}
                </div>
              </div>

              <div className="background-studio-panel">
                <div className="anim-panel-header">
                  <div>
                    <div className="section-label">{t.bgStudioLabel}</div>
                    <h3>{t.bgStudioTitle}</h3>
                  </div>
                  <button
                    type="button"
                    className="ghost-btn small"
                    onClick={resetBackgroundStudio}
                  >
                    {t.bgResetBtn}
                  </button>
                </div>

                <div className="chip-group">
                  {[
                    { id: "preset", label: t.bgModePresets },
                    { id: "solid", label: t.bgModeSolid },
                    { id: "gradient", label: t.bgModeGradient },
                    { id: "image", label: t.bgModeImage },
                  ].map((modeItem) => (
                    <button
                      key={modeItem.id}
                      type="button"
                      className={`chip ${activeBgConfig.mode === modeItem.id ? "active" : ""}`}
                      onClick={() => updateBgConfig({ mode: modeItem.id })}
                    >
                      {modeItem.label}
                    </button>
                  ))}
                </div>

                {activeBgConfig.mode === "preset" && (
                  <div className="bg-preset-grid">
                    {BACKGROUND_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        className={`bg-preset-tile ${activeBgConfig.presetId === preset.id ? "active" : ""}`}
                        style={{ background: preset.css }}
                        onClick={() => applyBackgroundPreset(preset)}
                      >
                        <span>{preset.label[lang] || preset.label.EN}</span>
                      </button>
                    ))}
                  </div>
                )}

                {activeBgConfig.mode === "solid" && (
                  <div className="color-editor-row">
                    <span>{t.bgModeSolid}</span>
                    <div className="color-inputs">
                      <input
                        type="color"
                        value={activeBgConfig.solidColor}
                        onChange={(e) => updateBgConfig({ solidColor: e.target.value })}
                      />
                      <input
                        type="text"
                        value={activeBgConfig.solidColor}
                        maxLength={7}
                        onChange={(e) => {
                          const v = e.target.value;
                          if (isValidHex(v)) updateBgConfig({ solidColor: v });
                        }}
                      />
                    </div>
                  </div>
                )}

                {activeBgConfig.mode === "gradient" && (
                  <div className="bg-gradient-controls">
                    <div className="chip-group">
                      {["linear", "radial"].map((gType) => (
                        <button
                          key={gType}
                          type="button"
                          className={`chip ${activeBgConfig.gradient.type === gType ? "active" : ""}`}
                          onClick={() => updateBgConfig({ gradient: { type: gType } })}
                        >
                          {gType}
                        </button>
                      ))}
                    </div>
                    <label className="range-label">
                      <span>
                        {t.bgGradientAngle}: {activeBgConfig.gradient.angle}°
                      </span>
                      <input
                        type="range"
                        min={0}
                        max={360}
                        value={activeBgConfig.gradient.angle}
                        onChange={(e) =>
                          updateBgConfig({ gradient: { angle: Number(e.target.value) } })
                        }
                      />
                    </label>
                    <div className="gradient-swatches-row">
                      {["from", "via", "to"].map((stopKey) => (
                        <input
                          key={stopKey}
                          type="color"
                          aria-label={`Gradient ${stopKey}`}
                          value={activeBgConfig.gradient[stopKey]}
                          onChange={(e) =>
                            updateBgConfig({ gradient: { [stopKey]: e.target.value } })
                          }
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div className="control-row">
                  <span>{t.bgTextureLabel}</span>
                  <div className="chip-group">
                    {BACKGROUND_TEXTURES.map((tex) => (
                      <button
                        key={tex}
                        type="button"
                        className={`chip ${activeBgConfig.texture === tex ? "active" : ""}`}
                        onClick={() => updateBgConfig({ texture: tex })}
                      >
                        {t.textureLabels[tex] || tex}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="editor-actions">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="sr-only-input"
                    onChange={handleBackgroundUpload}
                  />
                  <button
                    type="button"
                    className="ghost-btn small"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {t.uploadBg}
                  </button>
                  {(draft.background || activeBgConfig.image) && (
                    <button
                      type="button"
                      className="ghost-btn small danger"
                      onClick={handleRemoveBackground}
                    >
                      {t.removeBg}
                    </button>
                  )}
                </div>
              </div>

              <div className="animation-studio-panel">
                <div className="anim-panel-header">
                  <div>
                    <div className="section-label">{t.animStudioLabel}</div>
                    <h3>{t.animStudioTitle}</h3>
                  </div>
                  <label className="anim-toggle">
                    <input
                      type="checkbox"
                      checked={draftAnim.enabled}
                      onChange={(e) => updateAnimation({ enabled: e.target.checked })}
                    />
                    <span>{t.animEnabled}</span>
                  </label>
                </div>

                <div className="control-row">
                  <span>{t.animPreset}</span>
                  <div className="chip-group">
                    {ANIMATION_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        className={`chip ${draftAnim.preset === preset ? "active" : ""}`}
                        onClick={() => selectAnimationPreset(preset)}
                      >
                        {t.presetLabels[preset] || preset}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="control-row">
                  <span>{t.animTextEffect}</span>
                  <div className="chip-group">
                    {TEXT_ANIMATIONS.map((effect) => (
                      <button
                        key={effect}
                        type="button"
                        className={`chip ${draftAnim.textEffect === effect ? "active" : ""}`}
                        onClick={() => updateAnimation({ textEffect: effect, enabled: true })}
                      >
                        {t.presetLabels[effect] || effect}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="control-row">
                  <span>{t.animBgEffect}</span>
                  <div className="chip-group">
                    {BG_ANIMATIONS.map((effect) => (
                      <button
                        key={effect}
                        type="button"
                        className={`chip ${draftAnim.bgEffect === effect ? "active" : ""}`}
                        onClick={() => updateAnimation({ bgEffect: effect, enabled: true })}
                      >
                        {t.presetLabels[effect] || effect}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="control-row">
                  <span>{t.animSpeed}</span>
                  <div className="chip-group">
                    {ANIMATION_SPEEDS.map((speed) => (
                      <button
                        key={speed}
                        type="button"
                        className={`chip ${draftAnim.speed === speed ? "active" : ""}`}
                        onClick={() => updateAnimation({ speed })}
                      >
                        {t.speedLabels[speed] || speed}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="editor-actions">
                  <button
                    type="button"
                    className="ghost-btn small"
                    onClick={() => setReplayKey((k) => k + 1)}
                  >
                    ↻ {t.animReplay}
                  </button>
                  <button
                    type="button"
                    className="ghost-btn small"
                    onClick={resetAnimationSettings}
                  >
                    {t.animReset}
                  </button>
                </div>
              </div>

              <div className="editor-actions">
                <button type="button" className="primary-button" onClick={handleSaveCard}>
                  {t.saveCard}
                </button>
                <button type="button" className="ghost-btn" onClick={handleDownloadPng}>
                  {t.downloadPng}
                </button>
                <button
                  type="button"
                  className="ghost-btn"
                  onClick={handleDownloadGif}
                  disabled={gifProgress !== null}
                >
                  {gifProgress !== null ? (
                    <span className="export-spinner-wrap">
                      <span className="btn-spinner" aria-hidden="true" />
                      {t.exportingGif(gifProgress)}
                    </span>
                  ) : (
                    t.downloadGif
                  )}
                </button>
                <button type="button" className="ghost-btn" onClick={handleShareCard}>
                  {t.shareCard}
                </button>
              </div>
            </div>

            <div className="editor-preview-wrap">
              <div className="preview-toolbar">
                <div className="chip-group">
                  <button
                    type="button"
                    className={`chip ${previewDevice === "desktop" ? "active" : ""}`}
                    onClick={() => setPreviewDevice("desktop")}
                  >
                    {t.previewDesktop}
                  </button>
                  <button
                    type="button"
                    className={`chip ${previewDevice === "mobile" ? "active" : ""}`}
                    onClick={() => setPreviewDevice("mobile")}
                  >
                    {t.previewMobile}
                  </button>
                </div>

                <div className="preview-zoom-group">
                  <button
                    type="button"
                    className="ghost-btn small"
                    onClick={() => setZoom((z) => clamp(Number((z - 0.1).toFixed(2)), 0.75, 1.25))}
                    title="Zoom Out"
                  >
                    {t.zoomOut}
                  </button>
                  <span className="zoom-readout">{Math.round(zoom * 100)}%</span>
                  <button
                    type="button"
                    className="ghost-btn small"
                    onClick={() => setZoom((z) => clamp(Number((z + 0.1).toFixed(2)), 0.75, 1.25))}
                    title="Zoom In"
                  >
                    {t.zoomIn}
                  </button>
                  <button
                    type="button"
                    className="ghost-btn small"
                    onClick={handleCenterPosition}
                  >
                    {t.centerText}
                  </button>
                </div>
              </div>

              <div className="preview-stage">
                <div
                  key={`preview-${replayKey}`}
                  ref={previewCanvasRef}
                  style={previewStyle}
                  className={`template-art preview-card device-${previewDevice} ${draft.palette} font-${draft.font} size-${draft.size} align-${draft.alignment} ${activeBgConfig.mode === "image" && activeBgConfig.image ? "has-custom-bg" : ""} bg-tex-${activeBgConfig.texture} ${previewAnimClass}`}
                >
                  {draftAnim.enabled && draftAnim.bgEffect === "sparkles" && (
                    <div className="fx-layer fx-sparkles" aria-hidden="true" />
                  )}
                  {draftAnim.enabled && draftAnim.bgEffect === "confetti" && (
                    <div className="fx-layer fx-confetti" aria-hidden="true" />
                  )}

                  <div className="art-top">
                    <span className="art-tag">{draft.tag || activeTemplate.tag}</span>
                    <span>{draft.name ? `${t.fieldRecipient}: ${draft.name}` : "CARDLY"}</span>
                  </div>

                  {!(activeBgConfig.mode === "image" && activeBgConfig.image) && (
                    <div className="art-decoration">{draft.symbol || activeTemplate.symbol}</div>
                  )}

                  <div
                    style={draggableTextStyle}
                    className={`art-content draggable-content ${previewTextAnimClass} ${isDragging ? "dragging" : ""}`}
                    onPointerDown={handleDragPointerDown}
                    onPointerMove={handleDragPointerMove}
                    onPointerUp={handleDragPointerUp}
                    onPointerCancel={handleDragPointerUp}
                  >
                    <small>{draft.sender ? `${t.fieldSender}: ${draft.sender}` : "CARDLY STUDIO"}</small>
                    <h3>{draft.greeting}</h3>
                    <p>{draft.message}</p>
                  </div>
                </div>
              </div>

              <div className="preview-meta">
                <span>{t.dragHint}</span>
                <span>{t.posLabel(draft.position.x, draft.position.y)}</span>
              </div>
            </div>
          </div>
        </section>

        <section id="my-cards" className="my-cards-section">
          <div className="section-top">
            <div>
              <div className="section-label">{t.myCardsLabel}</div>
              <h2>{t.myCardsTitle}</h2>
            </div>

            <div className="category-list">
              <button
                type="button"
                className={`category ${myCardsFilter === "all" ? "active" : ""}`}
                onClick={() => setMyCardsFilter("all")}
              >
                {t.myCardsFilterAll} ({savedCards.length})
              </button>
              <button
                type="button"
                className={`category ${myCardsFilter === "favorites" ? "active" : ""}`}
                onClick={() => setMyCardsFilter("favorites")}
              >
                {t.myCardsFilterFav} ({favoriteCardIds.length})
              </button>
            </div>
          </div>

          {visibleSavedCards.length === 0 ? (
            <div className="empty-state">
              <div className="empty-heart">♡</div>
              <p>{myCardsFilter === "favorites" ? t.myCardsFavEmpty : t.myCardsEmpty}</p>
            </div>
          ) : (
            <div className="cards-grid">
              {visibleSavedCards.map(({ raw: card, id: cardId }, index) => {
                const isCardFav = favoriteCardIds.includes(cardId);
                const greeting = getCardGreeting(card);
                const message = getCardMessage(card);
                const recipient = getCardRecipient(card);
                const sender = getCardSender(card);
                const palette = getCardPalette(card);
                const font = getCardFont(card);
                const size = getCardSize(card);
                const alignment = getCardAlignment(card);
                const bg = getCardBackground(card);
                const cfg = getCardBgConfig(card);
                const pos = getCardPosition(card);
                const anim = getCardAnimation(card);

                const savedContentStyle = {
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  transform: "translate(-50%, -50%)",
                };

                const cardAnimClass = anim.enabled
                  ? `anim-enabled anim-speed-${anim.speed} anim-bg-${anim.bgEffect} anim-preset-${anim.preset}`
                  : "anim-disabled";

                const cardTextAnimClass = anim.enabled
                  ? `anim-text-${anim.textEffect}`
                  : "";

                return (
                  <article
                    key={cardId}
                    className={`template-card ${isCardFav ? "is-favorite" : ""}`}
                  >
                    <div
                      style={buildBackgroundCss(cfg, bg)}
                      className={`template-art ${palette} font-${font} size-${size} align-${alignment} ${cfg.mode === "image" && cfg.image ? "has-custom-bg" : ""} bg-tex-${cfg.texture} ${cardAnimClass}`}
                    >
                      {anim.enabled && anim.bgEffect === "sparkles" && (
                        <div className="fx-layer fx-sparkles" aria-hidden="true" />
                      )}
                      {anim.enabled && anim.bgEffect === "confetti" && (
                        <div className="fx-layer fx-confetti" aria-hidden="true" />
                      )}

                      <button
                        type="button"
                        className={`fav-btn fav-btn-corner ${isCardFav ? "active" : ""}`}
                        aria-pressed={isCardFav}
                        aria-label={isCardFav ? t.favRemove : t.favAdd}
                        title={isCardFav ? t.favRemove : t.favAdd}
                        onClick={(e) => toggleCardFavorite(cardId, e)}
                      >
                        {isCardFav ? "♥" : "♡"}
                      </button>

                      <div className="art-top">
                        <span className="art-tag">{card?.tag || "CUSTOM"}</span>
                      </div>

                      {!(cfg.mode === "image" && cfg.image) && (
                        <div className="art-decoration">{card?.symbol || "✦"}</div>
                      )}

                      <div
                        style={savedContentStyle}
                        className={`art-content positioned-content ${cardTextAnimClass}`}
                      >
                        <small>{recipient || sender || "CARDLY"}</small>
                        <h3>{greeting}</h3>
                        <p>{message}</p>
                      </div>
                    </div>

                    <div className="template-info card-actions-row">
                      <div>
                        <h3>{greeting}</h3>
                        <p>{sender || "CARDLY"}</p>
                      </div>
                      <div className="mini-actions">
                        <button
                          type="button"
                          className="ghost-btn small"
                          onClick={() => handleOpenSavedCard(card, index)}
                        >
                          {t.openInEditor}
                        </button>
                        <button
                          type="button"
                          className="ghost-btn small danger"
                          onClick={() => handleDeleteSavedCard(cardId)}
                        >
                          {t.deleteCard}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section id="about" className="about-section">
          <div className="section-label">{t.navAbout}</div>
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutDesc}</p>
        </section>
      </main>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}