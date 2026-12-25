import { useRef, useState } from "react";
import html2canvas from "html2canvas";
import "./App.css";

const cards = [
  { id: 1, category: "Туған күн", emoji: "🎂", theme: "birthday", tag: "POPULAR" },
  { id: 2, category: "Махаббат", emoji: "💜", theme: "love", tag: "SPECIAL" },
  { id: 3, category: "Мереке", emoji: "✨", theme: "celebrate", tag: "NEW" },
  { id: 4, category: "Достарға", emoji: "🌙", theme: "friends", tag: "" },
  { id: 5, category: "Туған күн", emoji: "🌷", theme: "dream", tag: "" },
  { id: 6, category: "Мереке", emoji: "⭐", theme: "vibes", tag: "" }
];

const translations = {
  KZ: {
    gallery: "Галерея", about: "Платформа туралы", create: "Ашықхат жасау",
    heroLabel: "СЕНІҢ ЖЕКЕ ҚҰТТЫҚТАУ СТУДИЯҢ", heroTitle: "Әр сәтті",
    heroAccent: "ерекше ет.", heroText: "Әрбір ерекше сәтке арналған цифрлық ашықхаттар. Өз сезіміңді дизайн арқылы жеткіз.",
    discover: "Толығырақ", collection: "ЖИНАҚ", find: "Өз сезіміңді таңда.",
    choose: "Өзіңе сай ашықхатты таңда.", all: "Барлығы", birthday: "Туған күн",
    love: "Махаббат", celebrate: "Мереке", friends: "Достарға",
    designs: "ДИЗАЙН", templates: "ШЫҒАРМАШЫЛ ДИЗАЙНДАР",
    languages: "ТІЛ", creativity: "СЕНІҢ ШЫҒАРМАШЫЛЫҒЫҢ",
    aboutTitle: "Жай ғана ашықхат емес.", aboutSubtitle: "Кішкентай эмоция.",
    aboutText: "CARDLY — жақын адамдарға ерекше көңіл бөлудің жаңа тәсілі.",
    download: "PNG жүктеу", share: "Бөлісу", close: "Жабу",
    edit: "Ашықхатты өңдеу", editorTitle: "Өз сәтіңді жаса.",
    editorText: "Өз ашықхатыңды жеке талғамыңа сай жаса.",
    recipient: "АЛУШЫНЫҢ АТЫ", message: "ҚҰТТЫҚТАУ МӘТІНІ", sender: "КІМНЕН?",
    recipientPlaceholder: "Алушының аты", messagePlaceholder: "Өз тілегіңді жаз...",
    senderPlaceholder: "Сенің атың", dear: "Қымбатты досым",
    regards: "Ізгі тілекпен", for: "АРНАЛҒАН",
    madeFor: "СЕНІҢ ЕРЕКШЕ СӘТІҢ ҮШІН", designed: "СҮЙІСПЕНШІЛІКПЕН ЖАСАЛҒАН",
    footer: "ЕРЕКШЕ СӘТТЕР ҮШІН ЖАСАЛҒАН",
    errorDownload: "Ашықхатты жүктеу мүмкін болмады.",
    errorShare: "Бөлісу мүмкін болмады.", copied: "Құттықтау мәтіні көшірілді!",
    errorCopy: "Мәтінді көшіру мүмкін болмады.",
    designOptions: "ДИЗАЙН БАПТАУЛАРЫ", colorLabel: "Түс палитрасы", fontLabel: "Қаріп", sizeLabel: "Мәтін өлшемі", alignLabel: "Мәтінді туралау",
    alignLeft: "Сол жақ", alignCenter: "Орта", alignRight: "Оң жақ",
    paletteViolet: "Күлгін", paletteRose: "Қызғылт", paletteOcean: "Мұхит", paletteForest: "Орман", paletteGold: "Алтын", paletteMono: "Монохром",
    titles: ["Birthday Magic", "For Someone Special", "Congratulations", "Best Friends", "Dream Big", "Good Vibes"],
    messages: [
      "Бүгінгі күнің ерекше болсын!", "Сенің барың — үлкен бақыт.",
      "Жаңа жетістіктер мен биік белестер!", "Достығымыз әрдайым жалғаса берсін!",
      "Барлық армандарың орындалсын!", "Әр күнің қуанышқа толы болсын!"
    ]
  },
  RU: {
    gallery: "Галерея", about: "О платформе", create: "Создать открытку",
    heroLabel: "ТВОЯ ЛИЧНАЯ СТУДИЯ ПОЗДРАВЛЕНИЙ", heroTitle: "Сделай каждый",
    heroAccent: "момент особенным.", heroText: "Цифровые открытки для особенных моментов. Передай свои чувства через дизайн.",
    discover: "Подробнее", collection: "КОЛЛЕКЦИЯ", find: "Выбери своё настроение.",
    choose: "Выбери открытку по душе.", all: "Все", birthday: "День рождения",
    love: "Любовь", celebrate: "Праздник", friends: "Друзьям",
    designs: "ДИЗАЙНОВ", templates: "КРЕАТИВНЫЕ ШАБЛОНЫ",
    languages: "ЯЗЫКА", creativity: "ТВОЁ ТВОРЧЕСТВО",
    aboutTitle: "Это больше, чем открытка.", aboutSubtitle: "Маленькая эмоция.",
    aboutText: "CARDLY — новый способ проявить внимание к близким людям.",
    download: "Скачать PNG", share: "Поделиться", close: "Закрыть",
    edit: "Редактировать открытку", editorTitle: "Создай свой момент.",
    editorText: "Создай открытку в своём уникальном стиле.",
    recipient: "ИМЯ ПОЛУЧАТЕЛЯ", message: "ТЕКСТ ПОЗДРАВЛЕНИЯ", sender: "ОТ КОГО?",
    recipientPlaceholder: "Имя получателя", messagePlaceholder: "Напиши своё пожелание...",
    senderPlaceholder: "Твоё имя", dear: "Дорогой друг",
    regards: "С наилучшими пожеланиями", for: "ПОСВЯЩАЕТСЯ",
    madeFor: "ДЛЯ ТВОЕГО ОСОБЕННОГО МОМЕНТА", designed: "СОЗДАНО С ЛЮБОВЬЮ",
    footer: "СОЗДАНО ДЛЯ ОСОБЕННЫХ МОМЕНТОВ",
    errorDownload: "Не удалось скачать открытку.",
    errorShare: "Не удалось поделиться.", copied: "Текст поздравления скопирован!",
    errorCopy: "Не удалось скопировать текст.",
    designOptions: "НАСТРОЙКИ ДИЗАЙНА", colorLabel: "Цветовая палитра", fontLabel: "Шрифт", sizeLabel: "Размер текста", alignLabel: "Выравнивание текста",
    alignLeft: "Слева", alignCenter: "По центру", alignRight: "Справа",
    paletteViolet: "Фиолетовый", paletteRose: "Розовый", paletteOcean: "Океан", paletteForest: "Лес", paletteGold: "Золото", paletteMono: "Монохром",
    titles: ["Волшебный день рождения", "Для особенного человека", "Поздравляем", "Лучшие друзья", "Мечтай смело", "Позитив"],
    messages: [
      "Пусть твой день будет особенным!", "Ты — настоящее счастье.",
      "Новых достижений и больших высот!", "Пусть наша дружба длится вечно!",
      "Пусть все мечты сбываются!", "Пусть каждый день будет наполнен радостью!"
    ]
  },
  EN: {
    gallery: "Gallery", about: "About platform", create: "Create a card",
    heroLabel: "YOUR PERSONAL GREETING STUDIO", heroTitle: "Make every",
    heroAccent: "moment personal.", heroText: "Digital greeting cards for every special moment. Express your feelings through design.",
    discover: "Discover more", collection: "THE COLLECTION", find: "Find your feeling.",
    choose: "Choose a card that fits your mood.", all: "All", birthday: "Birthday",
    love: "Love", celebrate: "Celebration", friends: "For friends",
    designs: "DESIGNS", templates: "CREATIVE TEMPLATES",
    languages: "LANGUAGES", creativity: "YOUR CREATIVITY",
    aboutTitle: "Not just a card.", aboutSubtitle: "A little emotion.",
    aboutText: "CARDLY is a new way to show appreciation to the people you care about.",
    download: "Download PNG", share: "Share", close: "Close",
    edit: "Edit greeting card", editorTitle: "Create your moment.",
    editorText: "Design your own card in your personal style.",
    recipient: "RECIPIENT NAME", message: "GREETING MESSAGE", sender: "FROM WHOM?",
    recipientPlaceholder: "Recipient name", messagePlaceholder: "Write your wishes...",
    senderPlaceholder: "Your name", dear: "Dear friend",
    regards: "With best wishes", for: "THIS ONE IS FOR",
    madeFor: "MADE FOR YOUR MOMENT", designed: "MADE WITH LOVE",
    footer: "CREATED TO MAKE MOMENTS SPECIAL",
    errorDownload: "Could not download the card.",
    errorShare: "Could not share the card.", copied: "Greeting text copied!",
    errorCopy: "Could not copy the text.",
    designOptions: "DESIGN SETTINGS", colorLabel: "Color palette", fontLabel: "Font", sizeLabel: "Text size", alignLabel: "Text alignment",
    alignLeft: "Left", alignCenter: "Center", alignRight: "Right",
    paletteViolet: "Violet", paletteRose: "Rose", paletteOcean: "Ocean", paletteForest: "Forest", paletteGold: "Gold", paletteMono: "Monochrome",
    titles: ["Birthday Magic", "For Someone Special", "Congratulations", "Best Friends", "Dream Big", "Good Vibes"],
    messages: [
      "Hope your day is truly special!", "Having you in my life is a gift.",
      "Wishing you new achievements and great success!", "May our friendship last forever!",
      "May all your dreams come true!", "May every day be filled with joy!"
    ]
  }
};

const palettes = {
  violet: { background: "linear-gradient(145deg, #48265e, #17152c)", color: "#efd5ff" },
  rose: { background: "linear-gradient(145deg, #71334f, #2b172c)", color: "#ffe0ed" },
  ocean: { background: "linear-gradient(145deg, #244d78, #121e38)", color: "#dceeff" },
  forest: { background: "linear-gradient(145deg, #286052, #142d2c)", color: "#d8fff0" },
  gold: { background: "linear-gradient(145deg, #75603a, #30251b)", color: "#fff0c9" },
  mono: { background: "linear-gradient(145deg, #454550, #17171d)", color: "#f1f1f5" }
};

function App() {
  const previewRef = useRef(null);
  const [category, setCategory] = useState("Барлығы");
  const [selected, setSelected] = useState(null);
  const [name, setName] = useState("Қымбатты досым");
  const [message, setMessage] = useState("");
  const [sender, setSender] = useState("Ізгі тілекпен");
  const [language, setLanguage] = useState("KZ");
  const [myCards, setMyCards] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("cardly-my-cards")) || [];
  } catch {
    return [];
  }
});

const [showMyCards, setShowMyCards] = useState(false);
  const [palette, setPalette] = useState("violet");
  const [fontStyle, setFontStyle] = useState("Georgia, serif");
  const [textSize, setTextSize] = useState(13);
  const [textAlign, setTextAlign] = useState("center");
  const t = translations[language];

  const categoryLabels = {
    "Барлығы": t.all,
    "Туған күн": t.birthday,
    "Махаббат": t.love,
    "Мереке": t.celebrate,
    "Достарға": t.friends
  };

  const filteredCards = category === "Барлығы"
    ? cards
    : cards.filter(card => card.category === category);

  function openEditor(card) {
    setSelected(card);
    setMessage(t.messages[card.id - 1]);
    setName(t.dear);
    setSender(t.regards);
    setPalette("violet");
    setFontStyle("Georgia, serif");
    setTextSize(13);
    setTextAlign("center");
  }

  async function downloadCard() {
    if (!previewRef.current) return;
    try {
      const canvas = await html2canvas(previewRef.current, {
        scale: 2,
        backgroundColor: null
      });
      const link = document.createElement("a");
      link.download = "CARDLY-card.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (error) {
      console.error(error);
      alert(t.errorDownload);
    }
  }

  async function shareCard() {
    const text = `${name}\n\n${message}\n\n${sender}\n\nCARDLY`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "CARDLY Greeting Card", text });
      } catch (error) {
        if (error.name !== "AbortError") alert(t.errorShare);
      }
    } else {
      try {
        await navigator.clipboard.writeText(text);
        alert(t.copied);
      } catch {
        alert(t.errorCopy);
      }
    }
  }
function saveCard() {
  if (!selected) return;

  const newCard = {
    id: Date.now(),
    templateId: selected.id,
    theme: selected.theme,
    emoji: selected.emoji,
    name,
    message,
    sender,
    favorite: false
  };

  const updatedCards = [newCard, ...myCards];

  setMyCards(updatedCards);
  localStorage.setItem("cardly-my-cards", JSON.stringify(updatedCards));

  alert("Картаң сақталды!");
}
  return (
    <div className="app">
      <div className="ambient ambient-one"></div>
      <div className="ambient ambient-two"></div>

      <nav className="navbar">
        <a href="#" className="logo">
          <span className="logo-icon">✳</span> CARDLY<span className="logo-dot">.</span>
        </a>

        <div className="nav-links">
  <a href="#gallery">{t.gallery}</a>
  <a href="#my-cards">
    {language === "KZ" ? "Менің карталарым" :
     language === "RU" ? "Мои открытки" : "My Cards"}
    <span className="my-cards-count">{myCards.length}</span>
  </a>
  <a href="#about">{t.about}</a>
</div>

        <div className="nav-actions">
          <select value={language} onChange={e => setLanguage(e.target.value)}>
            <option value="KZ">KZ</option>
            <option value="RU">RU</option>
            <option value="EN">EN</option>
          </select>
          <a href="#gallery" className="nav-create">{t.create} <span>↗</span></a>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="hero-label">
              <span className="live-dot"></span>
              {t.heroLabel}
            </div>

            <h1>
              {t.heroTitle}<br />
              <span className="gradient-text">{t.heroAccent}</span>
            </h1>

            <p>{t.heroText}</p>

            <div className="hero-buttons">
              <a href="#gallery" className="primary-button">
                {t.create} <span>↗</span>
              </a>
              <a href="#about" className="secondary-button">
                {t.discover} ↓
              </a>
            </div>

            <div className="hero-bottom">
              <div className="hero-stat">
                <strong>50<span>+</span></strong>
                <small>{t.templates}</small>
              </div>
              <div className="stat-divider"></div>
              <div className="hero-stat">
                <strong>03</strong>
                <small>{t.languages}</small>
              </div>
              <div className="stat-divider"></div>
              <div className="hero-stat">
                <strong>∞</strong>
                <small>{t.creativity}</small>
              </div>
            </div>
          </div>

          <div className="hero-art">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="hero-glow"></div>

            <div className="floating-note note-back">
              <span>JUST FOR YOU</span>
              <div>✦</div>
            </div>

            <div className="floating-note note-front">
              <div className="note-top">
                <span>CARDLY STUDIO</span>
                <span>NO. 001</span>
              </div>
              <div className="note-center">
                <div className="note-star">✳</div>
                <small>A LITTLE MESSAGE</small>
                <h2>Make<br />someone<br /><i>happy.</i></h2>
                <span className="note-heart">♡</span>
              </div>
              <div className="note-bottom">DESIGNED WITH FEELING</div>
            </div>

            <div className="floating-caption">YOUR MOMENT. YOUR DESIGN.</div>
          </div>
        </section>

        <section className="gallery-section" id="gallery">
          <div className="section-top">
            <div>
              <div className="section-label">01 / {t.collection}</div>
              <h2>{t.find}</h2>
              <p>{t.choose}</p>
            </div>
            <div className="collection-count">EXPLORE / 2026</div>
          </div>

          <div className="category-bar">
            <div className="category-list">
              {Object.entries(categoryLabels).map(([key, label]) => (
                <button
                  key={key}
                  className={category === key ? "category active" : "category"}
                  onClick={() => setCategory(key)}
                >
                  {label}
                </button>
              ))}
            </div>
            <span className="results-count">{filteredCards.length} {t.designs}</span>
          </div>

          <div className="cards-grid">
            {filteredCards.map((card, index) => (
              <article className="template-card" key={card.id}>
                <div className={`template-art ${card.theme}`}>
                  <div className="art-top">
                    <span>CARDLY / 0{card.id}</span>
                    {card.tag && <span className="art-tag">{card.tag}</span>}
                  </div>

                  <div className="art-decoration">
                    <span>{card.emoji}</span>
                  </div>

                  <div className="art-content">
                    <small>{t.madeFor}</small>
                    <h3>{t.titles[card.id - 1]}</h3>
                    <p>{t.messages[card.id - 1]}</p>
                  </div>

                  <div className="art-bottom">
                    <span>{t.designed}</span>
                    <span>✳</span>
                  </div>
                </div>

                <div className="template-info">
                  <div>
                    <span className="template-number">0{index + 1} / 06</span>
                    <h3>{t.titles[card.id - 1]}</h3>
                    <p>{categoryLabels[card.category]}</p>
                  </div>
                  <button onClick={() => openEditor(card)} aria-label={t.edit}>↗</button>
                </div>
              </article>
            ))}
          </div>
        </section>
<section className="my-cards-section" id="my-cards">
  <div className="section-label">02 / MY COLLECTION</div>

  <h2>
    {language === "KZ" ? "Менің карталарым" :
     language === "RU" ? "Мои открытки" : "My Cards"}
  </h2>

  <p>
    {language === "KZ" ? "Өзің жасаған ерекше ашықхаттар жинағы." :
     language === "RU" ? "Коллекция созданных тобой открыток." :
     "Your personal collection of greeting cards."}
  </p>

  {myCards.length === 0 ? (
    <div className="empty-cards">
      <span>✦</span>
      <h3>
        {language === "KZ" ? "Әзірге карталар жоқ" :
         language === "RU" ? "Пока открыток нет" :
         "No cards yet"}
      </h3>
      <p>
        {language === "KZ" ? "Галереядан шаблон таңдап, алғашқы ашықхатыңды жаса." :
         language === "RU" ? "Выбери шаблон в галерее и создай свою первую открытку." :
         "Choose a template from the gallery and create your first card."}
      </p>
      <a href="#gallery" className="primary-button">
        {t.create} ↗
      </a>
    </div>
  ) : (
    <div className="my-cards-grid">
      {myCards.map((card) => (
        <article className="my-card" key={card.id}>
          <div className="my-card-emoji">{card.emoji}</div>

          <h3>{card.name || "CARDLY"}</h3>
          <p>{card.message}</p>
          <small>{card.sender}</small>

          <div className="my-card-actions">
            <button onClick={() => {
              const template = cards.find(
                item => item.id === card.templateId
              );

              if (template) {
                setSelected(template);
                setName(card.name);
                setMessage(card.message);
                setSender(card.sender);
              }
            }}>
              {language === "KZ" ? "Өңдеу" :
               language === "RU" ? "Изменить" : "Edit"}
            </button>

            <button onClick={() => {
              const updated = myCards.filter(
                item => item.id !== card.id
              );

              setMyCards(updated);
              localStorage.setItem(
                "cardly-my-cards",
                JSON.stringify(updated)
              );
            }}>
              {language === "KZ" ? "Өшіру" :
               language === "RU" ? "Удалить" : "Delete"}
            </button>
          </div>
        </article>
      ))}
    </div>
  )}
</section>
        <section className="about-section" id="about">
          <div className="about-decoration">✳</div>
          <div className="about-content">
            <div className="section-label">02 / {t.about}</div>
            <h2>{t.aboutTitle}<br /><span>{t.aboutSubtitle}</span></h2>
          </div>
          <p>{t.aboutText}</p>
        </section>
      </main>

      <footer>
        <a href="#" className="logo">
          <span className="logo-icon">✳</span> CARDLY<span className="logo-dot">.</span>
        </a>
        <p>{t.footer} · 2026</p>
        <span>© CARDLY STUDIO</span>
      </footer>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="editor-modal" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setSelected(null)}>×</button>

            <div className="editor-heading">
              <div className="section-label">CARDLY / CREATIVE STUDIO</div>
              <h2>{t.editorTitle}</h2>
              <p>{t.editorText}</p>
            </div>

            <div className="editor-layout">
              <div
                ref={previewRef}
                className={`editor-preview ${selected.theme}`}
                style={{
                  background: palettes[palette].background,
                  color: palettes[palette].color,
                  textAlign,
                  alignItems: textAlign === "left" ? "flex-start" : textAlign === "right" ? "flex-end" : "center"
                }}
              >
                <div className="preview-top">CARDLY / PERSONAL EDITION</div>
                <div className="preview-emoji">{selected.emoji}</div>
                <small>{t.for}</small>
                <h3 style={{ fontFamily: fontStyle, fontSize: `${Math.round(textSize * 2.2)}px`, textAlign }}>{name || t.dear}</h3>
                <p style={{ fontFamily: fontStyle, fontSize: `${textSize}px`, textAlign }}>{message}</p>
                <div className="preview-sender">{sender}</div>
                <div className="preview-bottom">{t.designed} ✳</div>
              </div>

              <div className="editor-fields">
                <label>01 / {t.recipient}</label>
                <input
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder={t.recipientPlaceholder}
                />

                <label>02 / {t.message}</label>
                <textarea
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  rows="5"
                  placeholder={t.messagePlaceholder}
                />

                <label>03 / {t.sender}</label>
                <input
                  value={sender}
                  onChange={e => setSender(e.target.value)}
                  placeholder={t.senderPlaceholder}
                />

                <div className="design-controls">
                  <div className="design-controls-title">{t.designOptions}</div>
                  <label>{t.colorLabel}</label>
                  <div className="palette-options">
                    {Object.entries(palettes).map(([key, value]) => (
                      <button
                        key={key}
                        type="button"
                        className={`palette-swatch ${palette === key ? "active" : ""}`}
                        style={{ background: value.background }}
                        onClick={() => setPalette(key)}
                        aria-label={t[`palette${key.charAt(0).toUpperCase()}${key.slice(1)}`]}
                        title={t[`palette${key.charAt(0).toUpperCase()}${key.slice(1)}`]}
                      />
                    ))}
                  </div>

                  <label htmlFor="card-font">{t.fontLabel}</label>
                  <select id="card-font" className="design-select" value={fontStyle} onChange={e => setFontStyle(e.target.value)}>
                    <option value="Georgia, serif">Elegant Serif</option>
                    <option value="Inter, Segoe UI, sans-serif">Modern Sans</option>
                    <option value="Courier New, monospace">Typewriter</option>
                    <option value="cursive">Handwritten</option>
                  </select>

                  <div className="size-control">
                    <label htmlFor="card-size">{t.sizeLabel}: {textSize}px</label>
                    <input id="card-size" type="range" min="10" max="24" value={textSize} onChange={e => setTextSize(Number(e.target.value))} />
                  </div>

                  <label>{t.alignLabel}</label>
                  <div className="alignment-options">
                    <button type="button" className={textAlign === "left" ? "active" : ""} onClick={() => setTextAlign("left")}>{t.alignLeft}</button>
                    <button type="button" className={textAlign === "center" ? "active" : ""} onClick={() => setTextAlign("center")}>{t.alignCenter}</button>
                    <button type="button" className={textAlign === "right" ? "active" : ""} onClick={() => setTextAlign("right")}>{t.alignRight}</button>
                  </div>
                </div>

                <button className="primary-button editor-share" onClick={downloadCard}>
                  {t.download} <span>↓</span>
                </button>
                <button className="primary-button editor-share" onClick={shareCard}>
                  {t.share} <span>↗</span>
                </button>
                <button className="primary-button editor-share" onClick={saveCard}>
  ✦ Менің карталарыма сақтау
</button>
                <button className="editor-cancel" onClick={() => setSelected(null)}>
                  {t.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
