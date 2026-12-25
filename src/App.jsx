import React, { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

const STORAGE_KEYS = {
  cards: "cardly-my-cards",
  favoriteTemplates: "cardly_favorite_templates_v1",
  favoriteCards: "cardly_favorite_cards_v1",
  lang: "cardly_lang_v1",
};

const TEMPLATES = [
  {
    id: "tpl-01",
    number: "01",
    category: "birthday",
    tag: "BIRTHDAY",
    symbol: "✦",
    title: {
      KZ: "Туған күн шуағы",
      RU: "Сияние дня рождения",
      EN: "Birthday Glow",
    },
    subtitle: {
      KZ: "Жылы тілектер мен неон кеш",
      RU: "Тёплые слова и неоновый вечер",
      EN: "Warm wishes & neon evening",
    },
    greeting: {
      KZ: "Туған күніңмен!",
      RU: "С днём рождения!",
      EN: "Happy Birthday!",
    },
    message: {
      KZ: "Әр күнің жаңа шабыт пен қуанышқа толсын.",
      RU: "Пусть каждый день приносит вдохновение и радость.",
      EN: "May every day bring fresh inspiration and joy.",
    },
    font: "editorial",
    palette: "birthday",
  },
  {
    id: "tpl-02",
    number: "02",
    category: "love",
    tag: "LOVE",
    symbol: "♡",
    title: {
      KZ: "Жүрек үні",
      RU: "Голос сердца",
      EN: "Heart Note",
    },
    subtitle: {
      KZ: "Нәзік сезімдерге арналған",
      RU: "Для самых нежных чувств",
      EN: "Crafted for tender feelings",
    },
    greeting: {
      KZ: "Сені жақсы көремін",
      RU: "Я тебя люблю",
      EN: "Always With You",
    },
    message: {
      KZ: "Бірге өткен әр сәт — ең қымбат естелік.",
      RU: "Каждый миг рядом — самое ценное воспоминание.",
      EN: "Every moment together is a lasting treasure.",
    },
    font: "script",
    palette: "love",
  },
  {
    id: "tpl-03",
    number: "03",
    category: "celebrate",
    tag: "CELEBRATE",
    symbol: "◈",
    title: {
      KZ: "Үлкен жеңіс",
      RU: "Большой триумф",
      EN: "Grand Milestone",
    },
    subtitle: {
      KZ: "Жетістік пен жаңа белес",
      RU: "Успех и новый рубеж",
      EN: "Achievement & new horizon",
    },
    greeting: {
      KZ: "Құттықтаймын!",
      RU: "Поздравляю!",
      EN: "Cheers to You!",
    },
    message: {
      KZ: "Еңбегіңнің жемісі еселеніп қайтсын.",
      RU: "Пусть усилия возвращаются сторицей.",
      EN: "Here is to everything you have built.",
    },
    font: "modern",
    palette: "celebrate",
  },
  {
    id: "tpl-04",
    number: "04",
    category: "friends",
    tag: "FRIENDS",
    symbol: "✺",
    title: {
      KZ: "Адал орта",
      RU: "Свой круг",
      EN: "Inner Circle",
    },
    subtitle: {
      KZ: "Достық пен шынайы күлкі",
      RU: "Дружба и искренний смех",
      EN: "Friendship & honest laughs",
    },
    greeting: {
      KZ: "Рақмет, досым",
      RU: "Спасибо, друг",
      EN: "Grateful for You",
    },
    message: {
      KZ: "Қиын сәтте де, қуанышта да қасымда болғаның үшін.",
      RU: "За поддержку в трудные дни и яркие встречи.",
      EN: "For showing up through every season.",
    },
    font: "editorial",
    palette: "friends",
  },
  {
    id: "tpl-05",
    number: "05",
    category: "dream",
    tag: "DREAM",
    symbol: "☾",
    title: {
      KZ: "Түнгі арман",
      RU: "Ночная мечта",
      EN: "Velvet Dream",
    },
    subtitle: {
      KZ: "Тыныштық пен батыл жоспар",
      RU: "Тишина и смелые планы",
      EN: "Calm focus & bold plans",
    },
    greeting: {
      KZ: "Алға ұмтыл",
      RU: "К новым высотам",
      EN: "Dream Loudly",
    },
    message: {
      KZ: "Ең батыл армандарың орындалатын уақыт келді.",
      RU: "Пришло время для самых смелых идей.",
      EN: "Your boldest chapter is ready to begin.",
    },
    font: "script",
    palette: "dream",
  },
  {
    id: "tpl-06",
    number: "06",
    category: "vibes",
    tag: "VIBES",
    symbol: "✳",
    title: {
      KZ: "Dark Luxury",
      RU: "Dark Luxury",
      EN: "Dark Luxury",
    },
    subtitle: {
      KZ: "Минимализм және күлгін сәуле",
      RU: "Минимализм и фиолетовый свет",
      EN: "Minimalism & violet glow",
    },
    greeting: {
      KZ: "Ерекше сәт",
      RU: "Особый момент",
      EN: "Rare Moment",
    },
    message: {
      KZ: "Кейде бір ауыз жылы сөз бүкіл күннің реңін өзгертеді.",
      RU: "Иногда одно тёплое слово меняет весь день.",
      EN: "One thoughtful note can shift the whole day.",
    },
    font: "modern",
    palette: "vibes",
  },
];

const PALETTES = ["birthday", "love", "celebrate", "friends", "dream", "vibes"];
const FONTS = ["editorial", "script", "modern"];

const I18N = {
  KZ: {
    navGallery: "Галерея",
    navAbout: "Платформа туралы",
    navMyCards: "Менің карталарым",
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
    editorLabel: "СТУДИЯ РЕДАКТОРЫ",
    editorTitle: "Ашықхатты баптау",
    fieldRecipient: "Кімге",
    fieldGreeting: "Құттықтау",
    fieldMessage: "Мәтін",
    fieldSender: "Кімнен",
    fieldFont: "Қаріп",
    fieldPalette: "Түс палитрасы",
    saveCard: "Картаны сақтау",
    downloadPng: "PNG жүктеу",
    shareCard: "Бөлісу",
    copiedToast: "Сілтеме алмасу буферіне көшірілді",
    savedToast: "Ашықхат «Менің карталарым» бөліміне сақталды",
    downloadedToast: "PNG файл жүктелді",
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
  },
  RU: {
    navGallery: "Галерея",
    navAbout: "О платформе",
    navMyCards: "Мои открытки",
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
    editorLabel: "РЕДАКТОР СТУДИИ",
    editorTitle: "Настройка открытки",
    fieldRecipient: "Кому",
    fieldGreeting: "Приветствие",
    fieldMessage: "Текст",
    fieldSender: "От кого",
    fieldFont: "Шрифт",
    fieldPalette: "Палитра",
    saveCard: "Сохранить открытку",
    downloadPng: "Скачать PNG",
    shareCard: "Поделиться",
    copiedToast: "Ссылка скопирована в буфер обмена",
    savedToast: "Открытка сохранена в «Мои открытки»",
    downloadedToast: "PNG-файл скачан",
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
  },
  EN: {
    navGallery: "Gallery",
    navAbout: "About",
    navMyCards: "My Cards",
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
    editorLabel: "STUDIO EDITOR",
    editorTitle: "Customize Card",
    fieldRecipient: "To",
    fieldGreeting: "Greeting",
    fieldMessage: "Message",
    fieldSender: "From",
    fieldFont: "Font",
    fieldPalette: "Palette",
    saveCard: "Save Card",
    downloadPng: "Download PNG",
    shareCard: "Share",
    copiedToast: "Share link copied to clipboard",
    savedToast: "Card saved to My Cards",
    downloadedToast: "PNG downloaded",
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
  },
};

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
  return card?.recipient ?? card?.to ?? "";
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

export default function App() {
  const [lang, setLang] = useState(readStorageLang);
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
      recipient: "",
      greeting: first.greeting.KZ,
      message: first.message.KZ,
      sender: "",
      font: first.font,
      palette: first.palette,
      tag: first.tag,
      symbol: first.symbol,
    };
  });

  const [toast, setToast] = useState("");
  const previewRef = useRef(null);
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
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(""), 2600);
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
    setDraft((prev) => ({
      ...prev,
      id: null,
      greeting: tpl.greeting[lang] || tpl.greeting.KZ,
      message: tpl.message[lang] || tpl.message.KZ,
      font: tpl.font,
      palette: tpl.palette,
      tag: tpl.tag,
      symbol: tpl.symbol,
    }));
    document.getElementById("editor")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSaveCard = () => {
    const cardId = draft.id || `card-${Date.now()}`;
    const existingIndex = savedCards.findIndex((item, i) => getCardId(item, i) === String(cardId));
    const existingCard = existingIndex >= 0 ? savedCards[existingIndex] : null;

    const record = {
      ...(existingCard || {}),
      id: cardId,
      recipient: draft.recipient.trim(),
      greeting: draft.greeting.trim() || t.heroTitleTop,
      message: draft.message.trim() || t.heroDesc,
      sender: draft.sender.trim(),
      font: draft.font,
      palette: draft.palette,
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
    showToast(t.savedToast);
  };

  const handleOpenSavedCard = (card, index) => {
    setDraft({
      id: getCardId(card, index),
      recipient: getCardRecipient(card),
      greeting: getCardGreeting(card),
      message: getCardMessage(card),
      sender: getCardSender(card),
      font: getCardFont(card),
      palette: getCardPalette(card),
      tag: card?.tag || "CUSTOM",
      symbol: card?.symbol || "✦",
    });
    document.getElementById("editor")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleDeleteSavedCard = (cardId) => {
    const targetId = String(cardId);
    setSavedCards((prev) => prev.filter((item, i) => getCardId(item, i) !== targetId));
    setFavoriteCardIds((prev) => prev.filter((id) => String(id) !== targetId));
    if (draft.id && String(draft.id) === targetId) {
      setDraft((prev) => ({ ...prev, id: null }));
    }
  };

  const handleDownloadPng = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const paletteGradients = {
      birthday: ["#48265e", "#17152c"],
      love: ["#542442", "#211328"],
      celebrate: ["#273e71", "#151a37"],
      friends: ["#24544e", "#132c30"],
      dream: ["#644c39", "#2b2029"],
      vibes: ["#383b73", "#19172f"],
    };
    const [c1, c2] = paletteGradients[draft.palette] || paletteGradients.birthday;

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, c1);
    grad.addColorStop(1, c2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(167, 122, 255, 0.22)";
    ctx.beginPath();
    ctx.arc(880, 260, 280, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 3;
    ctx.strokeRect(56, 56, canvas.width - 112, canvas.height - 112);

    ctx.fillStyle = "#f5f3ff";
    ctx.font = "700 28px Inter, sans-serif";
    ctx.fillText(`CARDLY · ${draft.tag || "STUDIO"}`, 110, 145);

    ctx.font = draft.font === "script" ? "italic 76px Georgia, serif" : "76px Georgia, serif";
    ctx.fillText(draft.greeting || t.heroTitleTop, 110, 440);

    ctx.fillStyle = "rgba(245,243,255,0.88)";
    ctx.font = "400 38px Inter, sans-serif";
    const words = (draft.message || "").split(" ");
    let line = "";
    let y = 550;
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > 860) {
        ctx.fillText(line, 110, y);
        line = word;
        y += 56;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 110, y);

    if (draft.recipient) {
      ctx.font = "500 30px Inter, sans-serif";
      ctx.fillText(`${t.fieldRecipient}: ${draft.recipient}`, 110, 310);
    }
    if (draft.sender) {
      ctx.font = "500 30px Inter, sans-serif";
      ctx.fillText(`${t.fieldSender}: ${draft.sender}`, 110, canvas.height - 140);
    }

    const link = document.createElement("a");
    link.download = `cardly-${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast(t.downloadedToast);
  };

  const handleShareCard = async () => {
    const payload = btoa(
      unescape(
        encodeURIComponent(
          JSON.stringify({
            g: draft.greeting,
            m: draft.message,
            r: draft.recipient,
            s: draft.sender,
            p: draft.palette,
            f: draft.font,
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

  return (
    <div className="app">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="navbar">
        <a href="#top" className="logo">
          <span className="logo-icon">✳</span>
          <span>CARDLY</span>
          <span className="logo-dot">.</span>
        </a>

        <nav className="nav-links">
          <a href="#gallery">{t.navGallery}</a>
          <a href="#my-cards">{t.navMyCards}</a>
          <a href="#about">{t.navAbout}</a>
        </nav>

        <div className="nav-actions">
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
          </div>

          <div className="editor-grid">
            <div className="editor-controls">
              <label>
                {t.fieldRecipient}
                <input
                  type="text"
                  value={draft.recipient}
                  onChange={(e) => setDraft((p) => ({ ...p, recipient: e.target.value }))}
                />
              </label>

              <label>
                {t.fieldGreeting}
                <input
                  type="text"
                  value={draft.greeting}
                  onChange={(e) => setDraft((p) => ({ ...p, greeting: e.target.value }))}
                />
              </label>

              <label>
                {t.fieldMessage}
                <textarea
                  rows={4}
                  value={draft.message}
                  onChange={(e) => setDraft((p) => ({ ...p, message: e.target.value }))}
                />
              </label>

              <label>
                {t.fieldSender}
                <input
                  type="text"
                  value={draft.sender}
                  onChange={(e) => setDraft((p) => ({ ...p, sender: e.target.value }))}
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
                      onClick={() => setDraft((p) => ({ ...p, font }))}
                    >
                      {font}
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
                      onClick={() => setDraft((p) => ({ ...p, palette }))}
                    >
                      {palette}
                    </button>
                  ))}
                </div>
              </div>

              <div className="editor-actions">
                <button type="button" className="primary-button" onClick={handleSaveCard}>
                  {t.saveCard}
                </button>
                <button type="button" className="ghost-btn" onClick={handleDownloadPng}>
                  {t.downloadPng}
                </button>
                <button type="button" className="ghost-btn" onClick={handleShareCard}>
                  {t.shareCard}
                </button>
              </div>
            </div>

            <div className="editor-preview-wrap">
              <div
                ref={previewRef}
                className={`template-art preview-card ${draft.palette} font-${draft.font}`}
              >
                <div className="art-top">
                  <span className="art-tag">{draft.tag || activeTemplate.tag}</span>
                  <span>{draft.recipient ? `${t.fieldRecipient}: ${draft.recipient}` : "CARDLY"}</span>
                </div>
                <div className="art-decoration">{draft.symbol || activeTemplate.symbol}</div>
                <div className="art-content">
                  <small>{draft.sender ? `${t.fieldSender}: ${draft.sender}` : "CARDLY STUDIO"}</small>
                  <h3>{draft.greeting}</h3>
                  <p>{draft.message}</p>
                </div>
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

                return (
                  <article
                    key={cardId}
                    className={`template-card ${isCardFav ? "is-favorite" : ""}`}
                  >
                    <div className={`template-art ${palette} font-${font}`}>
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

                      <div className="art-decoration">{card?.symbol || "✦"}</div>

                      <div className="art-content">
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