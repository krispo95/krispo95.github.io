/* Language switch. The page ships in English so it still reads fine
   with JavaScript off; Russian and Spanish are swapped in from this
   dictionary. */

const STRINGS = {
  en: {
    "doc.title": "Kristina Stupnikova — Independent iOS developer",
    "nav.apps": "Apps",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.group": "Sections",
    "lang.group": "Language",
    "hero.note": "Hi, glad you're here",
    "hero.first": "Kristina",
    "hero.role": "Independent iOS developer",
    "hero.tagline": "I build apps for everyday problems, inspired by my own experiences.",
    "social.contact": "Contact",
    "apps.title": "My apps",
    "formora.sub": "Body progress tracker",
    "formora.note": "Progress is more than a number on the scale",
    "formora.text": "I wanted a better way to understand changes in my body, especially throughout my menstrual cycle.",
    "formora.text2": "With Formora, you can track your weight, body measurements and progress photos together. Cycle tracking is optional, so you can choose what is relevant to you.",
    "medistory.sub": "Prepare for your next doctor's appointment",
    "medistory.text": "Keep your health history, medications and questions in one place.",
    "medistory.text2": "Medistory helps you prepare a summary to show your doctor on your phone or share as a PDF, with a translation option if you speak different languages. Your medical records are stored on your device.",
    "cta.download": "Download on the",
    "cta.site": "Visit website",
    "about.title": "About me",
    "about.text": "I'm a software engineer and independent iOS developer. I design and develop Formora and Medistory, and handle support myself. Feedback from people who use my apps helps me decide what to improve next.",
    "connect.title": "Come say hi",
    "connect.sub": "I'd love to hear what you think. If you've tried one of my apps or have a suggestion, feel free to get in touch.",
    "foot": "Made by Kristina Stupnikova"
  },
  ru: {
    "doc.title": "Кристина Ступникова — независимый iOS-разработчик",
    "nav.apps": "Приложения",
    "nav.about": "Обо мне",
    "nav.contact": "Контакты",
    "nav.group": "Разделы",
    "lang.group": "Язык",
    "hero.note": "Привет! Рада, что вы здесь",
    "hero.first": "Кристина",
    "hero.role": "Независимый iOS-разработчик",
    "hero.tagline": "Создаю приложения для повседневных задач, с которыми сталкиваюсь сама.",
    "social.contact": "Написать",
    "apps.title": "Мои приложения",
    "formora.sub": "Трекер изменений тела",
    "formora.note": "Вес — лишь часть картины",
    "formora.text": "Мне хотелось лучше понимать, как меняется моё тело, в том числе в разные фазы менструального цикла.",
    "formora.text2": "В Formora можно отслеживать вес, замеры и фотографии в одном месте, а учёт цикла включать по желанию.",
    "medistory.sub": "Подготовьтесь к следующему приёму врача",
    "medistory.text": "Medistory помогает собрать в одном месте историю здоровья, список лекарств и вопросы к врачу.",
    "medistory.text2": "Готовую сводку можно показать на телефоне или сохранить в PDF, а при необходимости перевести на другой язык. Медицинские записи хранятся на вашем устройстве.",
    "cta.download": "Загрузить в",
    "cta.site": "Сайт приложения",
    "about.title": "Обо мне",
    "about.text": "Я инженер-программист и независимый iOS-разработчик. Сама занимаюсь дизайном и разработкой Formora и Medistory, а также отвечаю на вопросы пользователей. Ваши отзывы помогают мне понять, что стоит улучшить.",
    "connect.title": "Заходите в гости",
    "connect.sub": "Буду рада услышать ваше мнение. Если вы попробовали одно из приложений или хотите предложить улучшение, напишите мне.",
    "foot": "Сделано Кристиной Ступниковой"
  },
  es: {
    "doc.title": "Kristina Stupnikova — Desarrolladora independiente de iOS",
    "nav.apps": "Apps",
    "nav.about": "Sobre mí",
    "nav.contact": "Contacto",
    "nav.group": "Secciones",
    "lang.group": "Idioma",
    "hero.note": "Hola, me alegra que estés aquí",
    "hero.first": "Kristina",
    "hero.role": "Desarrolladora independiente de apps para iOS",
    "hero.tagline": "Creo aplicaciones para resolver problemas cotidianos con los que yo misma me he encontrado.",
    "social.contact": "Escríbeme",
    "apps.title": "Mis apps",
    "formora.sub": "Seguimiento de tus cambios corporales",
    "formora.note": "Tu progreso va más allá del peso",
    "formora.text": "Quería entender mejor cómo cambia mi cuerpo, especialmente a lo largo del ciclo menstrual.",
    "formora.text2": "Con Formora puedes registrar tu peso, tus medidas y tus fotos de seguimiento en un solo lugar. El seguimiento del ciclo es opcional.",
    "medistory.sub": "Prepara tu próxima consulta médica",
    "medistory.text": "Medistory te ayuda a reunir tu historial médico, medicación y preguntas en un solo lugar.",
    "medistory.text2": "Puedes mostrarle un resumen al médico desde el móvil, guardarlo en PDF o traducirlo si lo necesitas. Tus datos de salud se guardan en tu dispositivo.",
    "cta.download": "Descargar en la",
    "cta.site": "Ver la web",
    "about.title": "Sobre mí",
    "about.text": "Soy ingeniera de software y desarrolladora independiente de iOS. Diseño y desarrollo Formora y Medistory, y atiendo personalmente las consultas de soporte. Los comentarios de quienes usan mis aplicaciones me ayudan a decidir qué mejorar.",
    "connect.title": "Pasa a saludar",
    "connect.sub": "Me encantaría conocer tu opinión. Si has probado alguna de mis apps o tienes una sugerencia, escríbeme.",
    "foot": "Creado por Kristina Stupnikova"
  }
};

const STORAGE_KEY = "ks-lang";

/* ?lang=ru in the address bar wins over everything else: it is the author
   of the link saying which language this visitor should land in, which is
   how the two Instagram profiles point here. */
function langFromUrl() {
  try {
    const raw = new URLSearchParams(location.search).get("lang");
    if (!raw) return null;
    const lang = raw.trim().toLowerCase().slice(0, 2);
    return STRINGS[lang] ? lang : null;
  } catch (e) {
    return null;
  }
}

function pickInitialLang() {
  const fromUrl = langFromUrl();
  if (fromUrl) return fromUrl;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && STRINGS[saved]) return saved;
  } catch (e) { /* private mode — fall through to the browser's guess */ }
  const browser = (navigator.language || "en").toLowerCase().slice(0, 2);
  return STRINGS[browser] ? browser : "en";
}

/* data-href-es reads back as dataset.hrefEs */
function perLang(prefix, lang) {
  return prefix + lang.charAt(0).toUpperCase() + lang.slice(1);
}

function applyLang(lang) {
  const dict = STRINGS[lang] || STRINGS.en;

  document.documentElement.lang = lang;
  document.title = dict["doc.title"];

  for (const el of document.querySelectorAll("[data-i18n]")) {
    const value = dict[el.dataset.i18n];
    if (value != null) el.textContent = value;
  }
  for (const el of document.querySelectorAll("[data-i18n-label]")) {
    const value = dict[el.dataset.i18nLabel];
    if (value != null) el.setAttribute("aria-label", value);
  }
  // Links differ per language: a separate Instagram account, a ct=
  // campaign token so App Store Connect can tell the audiences apart, and
  // the app sites opened in the visitor's language. A language without
  // its own data-href-* gets the English link; the English URL also stays
  // in href so the links still work with JavaScript off.
  for (const el of document.querySelectorAll("[data-href-en]")) {
    const url = el.dataset[perLang("href", lang)] || el.dataset.hrefEn;
    if (url) el.setAttribute("href", url);
  }

  // Screenshots follow the language too — a Russian visitor should see
  // the Russian app. Both sets are cropped to the same shape, so the
  // swap cannot shift the layout.
  for (const img of document.querySelectorAll("[data-src-en]")) {
    const src = img.dataset[perLang("src", lang)] || img.dataset.srcEn;
    if (src && img.getAttribute("src") !== src) img.setAttribute("src", src);
  }

  for (const btn of document.querySelectorAll(".lang__btn")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  }

  try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* nothing to do */ }
}

for (const btn of document.querySelectorAll(".lang__btn")) {
  btn.addEventListener("click", () => {
    applyLang(btn.dataset.lang);
    // keep the address bar honest, so a copied link carries what is on screen
    try {
      const url = new URL(location.href);
      url.searchParams.set("lang", btn.dataset.lang);
      history.replaceState(null, "", url);
    } catch (e) { /* nothing to do */ }
  });
}

applyLang(pickInitialLang());
