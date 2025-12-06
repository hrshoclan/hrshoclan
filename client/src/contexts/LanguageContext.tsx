import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "en" | "ru" | "et";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation dictionaries
const translations = {
  en: {
    // Navigation
    "nav.home": "HOME",
    "nav.store": "STORE",
    "nav.team": "TEAM",
    "nav.matches": "MATCHES",
    "nav.highlights": "HIGHLIGHTS",
    "nav.join": "JOIN CLAN",

    // Hero Section
    "hero.welcome": "SYSTEM ONLINE // WELCOME OPERATOR",
    "hero.tagline": "Elite Counter-Strike 2 Organization. Precision, Strategy, Dominance.",
    "hero.join_btn": "JOIN THE CLAN",
    "hero.roster_btn": "VIEW ROSTER",
    "hero.coord": "COORD: 45.22.91",
    "hero.sec": "SEC: A-01",
    "hero.status": "STATUS: ACTIVE",
    "hero.ping": "PING: 5ms",
    "hero.scroll": "SCROLL",

    // Latest Matches Section
    "matches.title": "LATEST MATCHES",
    "matches.subtitle": "BATTLE LOGS & UPCOMING OPERATIONS",
    "matches.view_all": "VIEW ALL MATCHES",
    "matches.result": "RESULT",
    "matches.upcoming": "UPCOMING",
    "matches.vs": "VS",
    "matches.details": "MATCH DETAILS",

    // Roster Section
    "roster.title": "ACTIVE",
    "roster.title_accent": "ROSTER",
    "roster.meet": "MEET THE SQUAD",

    // Merch Section
    "merch.title": "OFFICIAL",
    "merch.title_accent": "MERCHANDISE",
    "merch.desc": "Wear the colors. Support the clan. High-quality tactical gear and streetwear for the true fan.",
    "merch.visit": "VISIT STORE",

    // Highlights Section
    "highlights.title_home": "CLAN HIGHLIGHTS",

    // Store Page
    "store.title": "CLAN",
    "store.title_accent": "STORE",
    "store.subtitle": "EQUIP YOURSELF WITH OFFICIAL GEAR",
    "store.all": "ALL",
    "store.apparel": "APPAREL",
    "store.accessories": "ACCESSORIES",
    "store.add_to_cart": "ADD TO CART",
    "store.merchandise": "Official HRSHO CLAN Merchandise",

    // Team Page
    "team.title": "ACTIVE",
    "team.title_accent": "ROSTER",
    "team.subtitle": "MEET THE ELITE OPERATORS REPRESENTING HRSHO CLAN ON THE GLOBAL STAGE.",
    "team.coach": "HEAD COACH",
    "team.coach_desc": "Tactical mastermind behind the team's success.",

    // Matches Page
    "matches_page.title": "MATCH",
    "matches_page.title_accent": "CENTER",
    "matches_page.upcoming": "UPCOMING OPERATIONS",
    "matches_page.history": "MISSION HISTORY",
    "matches_page.event": "EVENT",
    "matches_page.tier": "TIER",
    "matches_page.date": "DATE",
    "matches_page.map": "MAP",
    "matches_page.win": "WIN",
    "matches_page.loss": "LOSS",

    // Highlights Page
    "highlights.title": "MEDIA",
    "highlights.title_accent": "ARCHIVE",
    "highlights.featured": "LATEST UPLOAD",
    "highlights.episode": "ROAD TO MAJOR: EPISODE 1",
    "highlights.episode_desc": "Follow the team's journey as they prepare for the biggest tournament of the year. Exclusive interviews, scrim highlights, and more.",
    "highlights.views": "VIEWS",
    "highlights.days_ago": "DAYS AGO",

    // Footer
    "footer.brand_desc": "Dominating the server since 2024. We are a professional CS2 esports organization dedicated to excellence, tactical precision, and community growth.",
    "footer.nav": "NAVIGATION",
    "footer.contact": "CONTACT",
    "footer.contact_text": "For business inquiries and scrims:",
    "footer.system_status": "SYSTEM STATUS",
    "footer.online": "ONLINE // READY",
    "footer.copyright": "© 2025 HRSHO CLAN. ALL RIGHTS RESERVED.",
    "footer.designed": "DESIGNED BY MANUS AI",

    // Product names
    "product.jersey": "PRO JERSEY 2025",
    "product.hoodie": "TACTICAL HOODIE",
    "product.mousepad": "CLAN MOUSEPAD XL",
    "product.cap": "SNAPBACK CAP",
    "product.sleeve": "SLEEVE PAIR",
    "product.flag": "FLAG BANNER",

    // Player roles
    "role.igl": "IGL / RIFLER",
    "role.awper": "AWPER",
    "role.entry": "ENTRY FRAGGER",
    "role.lurker": "LURKER",
    "role.support": "SUPPORT",

    // Video titles
    "video.ace": "ACE CLUTCH ON MIRAGE",
    "video.grand_final": "GRAND FINAL HIGHLIGHTS",
    "video.highlights": "GRAND FINAL HIGHLIGHTS VS NAVI",
    "video.masterclass": "NEXUS - THE IGL MASTERCLASS",
    "video.awp": "BEST AWP SHOTS 2024",
    "video.clutch": "INSANE CLUTCH COMPILATION",
    "video.bootcamp": "BEHIND THE SCENES: BOOTCAMP",
    "video.funny": "FUNNY MOMENTS #42",

    // Contact Form
    "contact.title": "GET IN TOUCH",
    "contact.subtitle": "Have a question or business inquiry? We would love to hear from you.",
    "contact.name": "Full Name",
    "contact.name_placeholder": "Enter your full name",
    "contact.email": "Email Address",
    "contact.email_placeholder": "your.email@example.com",
    "contact.message": "Message",
    "contact.message_placeholder": "Tell us about your inquiry...",
    "contact.send": "SEND MESSAGE",
    "contact.sending": "SENDING...",
    "contact.success": "Message sent successfully!",
    "contact.error": "Error sending message. Please try again.",
    "contact.required_field": "This field is required",
    "contact.invalid_email": "Please enter a valid email address",
  },
  ru: {
    // Navigation
    "nav.home": "ГЛАВНАЯ",
    "nav.store": "МАГАЗИН",
    "nav.team": "КОМАНДА",
    "nav.matches": "МАТЧИ",
    "nav.highlights": "ХАЙЛАЙТЫ",
    "nav.join": "ВСТУПИТЬ",

    // Hero Section
    "hero.welcome": "СИСТЕМА ОНЛАЙН // ДОБРО ПОЖАЛОВАТЬ ОПЕРАТОР",
    "hero.tagline": "Элитная организация Counter-Strike 2. Точность, стратегия, доминирование.",
    "hero.join_btn": "ВСТУПИТЬ В КЛАН",
    "hero.roster_btn": "ПОСМОТРЕТЬ СОСТАВ",
    "hero.coord": "КООРДИНАТЫ: 45.22.91",
    "hero.sec": "СЕК: A-01",
    "hero.status": "СТАТУС: АКТИВЕН",
    "hero.ping": "ПИНГ: 5ms",
    "hero.scroll": "СКРОЛЛ",

    // Latest Matches Section
    "matches.title": "ПОСЛЕДНИЕ МАТЧИ",
    "matches.subtitle": "БОЕВЫЕ ЛОГИ И ПРЕДСТОЯЩИЕ ОПЕРАЦИИ",
    "matches.view_all": "ПОСМОТРЕТЬ ВСЕ МАТЧИ",
    "matches.result": "РЕЗУЛЬТАТ",
    "matches.upcoming": "ПРЕДСТОЯЩИЙ",
    "matches.vs": "VS",
    "matches.details": "ДЕТАЛИ МАТЧА",

    // Roster Section
    "roster.title": "АКТИВНЫЙ",
    "roster.title_accent": "СОСТАВ",
    "roster.meet": "ВСТРЕТЬ КОМАНДУ",

    // Merch Section
    "merch.title": "ОФИЦИАЛЬНЫЙ",
    "merch.title_accent": "МЕРЧ",
    "merch.desc": "Носи цвета. Поддержи клан. Высококачественная тактическая одежда и стритвер для настоящего фаната.",
    "merch.visit": "ПОСЕТИТЬ МАГАЗИН",

    // Highlights Section
    "highlights.title_home": "ХАЙЛАЙТЫ КЛАНА",

    // Store Page
    "store.title": "МАГАЗИН",
    "store.title_accent": "КЛАНА",
    "store.subtitle": "ЭКИПИРУЙ СЕБЯ ОФИЦИАЛЬНЫМ СНАРЯЖЕНИЕМ",
    "store.all": "ВСЕ",
    "store.apparel": "ОДЕЖДА",
    "store.accessories": "АКСЕССУАРЫ",
    "store.add_to_cart": "ДОБАВИТЬ В КОРЗИНУ",
    "store.merchandise": "Официальный мерч HRSHO CLAN",

    // Team Page
    "team.title": "АКТИВНЫЙ",
    "team.title_accent": "СОСТАВ",
    "team.subtitle": "ВСТРЕТЬ ЭЛИТНЫХ ОПЕРАТОРОВ, ПРЕДСТАВЛЯЮЩИХ HRSHO CLAN НА МИРОВОЙ АРЕНЕ.",
    "team.coach": "ГЛАВНЫЙ ТРЕНЕР",
    "team.coach_desc": "Тактический гений, стоящий за успехом команды.",

    // Matches Page
    "matches_page.title": "ЦЕНТР",
    "matches_page.title_accent": "МАТЧЕЙ",
    "matches_page.upcoming": "ПРЕДСТОЯЩИЕ ОПЕРАЦИИ",
    "matches_page.history": "ИСТОРИЯ БОЁВ",
    "matches_page.event": "СОБЫТИЕ",
    "matches_page.tier": "УРОВЕНЬ",
    "matches_page.date": "ДАТА",
    "matches_page.map": "КАРТА",
    "matches_page.win": "ПОБЕДА",
    "matches_page.loss": "ПОРАЖЕНИЕ",

    // Highlights Page
    "highlights.title": "МЕДИА",
    "highlights.title_accent": "АРХИВ",
    "highlights.featured": "ПОСЛЕДНЯЯ ЗАГРУЗКА",
    "highlights.episode": "ПУТЬ К МАЖОРУ: ЭПИЗОД 1",
    "highlights.episode_desc": "Следи за путешествием команды, пока она готовится к самому большому турниру года. Эксклюзивные интервью, хайлайты скриммов и многое другое.",
    "highlights.views": "ПРОСМОТРОВ",
    "highlights.days_ago": "ДНЕЙ НАЗАД",

    // Footer
    "footer.brand_desc": "Доминируем на сервере с 2024 года. Мы профессиональная киберспортивная организация CS2, посвященная совершенству, тактической точности и развитию сообщества.",
    "footer.nav": "НАВИГАЦИЯ",
    "footer.contact": "КОНТАКТ",
    "footer.contact_text": "Для деловых запросов и скриммов:",
    "footer.system_status": "СТАТУС СИСТЕМЫ",
    "footer.online": "ОНЛАЙН // ГОТОВО",
    "footer.copyright": "© 2025 HRSHO CLAN. ВСЕ ПРАВА ЗАЩИЩЕНЫ.",
    "footer.designed": "РАЗРАБОТАНО MANUS AI",

    // Product names
    "product.jersey": "ПРО ДЖЕРСИ 2025",
    "product.hoodie": "ТАКТИЧЕСКАЯ ТОЛСТОВКА",
    "product.mousepad": "КОВРИК КЛАНА XL",
    "product.cap": "КЕПКА SNAPBACK",
    "product.sleeve": "ПАРА РУКАВОВ",
    "product.flag": "ФЛАГ БАННЕР",

    // Player roles
    "role.igl": "IGL / РИФЛЕР",
    "role.awper": "АВПЕР",
    "role.entry": "ENTRY ФРАГГЕР",
    "role.lurker": "ЛУРКЕР",
    "role.support": "ПОДДЕРЖКА",

    // Video titles
    "video.ace": "АСС НА MIRAGE",
    "video.grand_final": "ФИНАЛ ХАЙЛАЙТЫ",
    "video.highlights": "ФИНАЛ ХАЙЛАЙТЫ VS NAVI",
    "video.masterclass": "NEXUS - МАСТЕР-КЛАСС IGL",
    "video.awp": "ЛУЧШИЕ AWP ВЫСТРЕЛЫ 2024",
    "video.clutch": "БЕЗУМНЫЙ КЛАТЧ КОМПИЛЯЦИЯ",
    "video.bootcamp": "ЗА КУЛИСАМИ: БУТКЕМП",
    "video.funny": "СМЕШНЫЕ МОМЕНТЫ #42",

    // Contact Form
    "contact.title": "СВЯЖИТЕСЬ С НАМИ",
    "contact.subtitle": "Есть вопрос или деловое предложение? Мы будем рады услышать от вас.",
    "contact.name": "Полное имя",
    "contact.name_placeholder": "Введите ваше полное имя",
    "contact.email": "Email адрес",
    "contact.email_placeholder": "ваш.email@example.com",
    "contact.message": "Сообщение",
    "contact.message_placeholder": "Расскажите нам о вашем запросе...",
    "contact.send": "ОТПРАВИТЬ СООБЩЕНИЕ",
    "contact.sending": "ОТПРАВКА...",
    "contact.success": "Сообщение успешно отправлено!",
    "contact.error": "Ошибка при отправке. Пожалуйста, попробуйте снова.",
    "contact.required_field": "Это поле обязательно",
    "contact.invalid_email": "Пожалуйста, введите корректный email адрес",
  },
  et: {
    // Navigation
    "nav.home": "AVALEHT",
    "nav.store": "POOD",
    "nav.team": "MEESKOND",
    "nav.matches": "MÄNGUD",
    "nav.highlights": "ESILETÕSTED",
    "nav.join": "LIITU KLANIGA",

    // Hero Section
    "hero.welcome": "SÜSTEEM ONLINE // TERE OPERAATOR",
    "hero.tagline": "Eliitne Counter-Strike 2 organisatsioon. Täpsus, strateegia, domineerimine.",
    "hero.join_btn": "LIITU KLANIGA",
    "hero.roster_btn": "VAATA KOOSSEISU",
    "hero.coord": "KOORDINAADID: 45.22.91",
    "hero.sec": "SEKT: A-01",
    "hero.status": "OLEK: AKTIIVNE",
    "hero.ping": "PING: 5ms",
    "hero.scroll": "KERIDA",

    // Latest Matches Section
    "matches.title": "VIIMASED MÄNGUD",
    "matches.subtitle": "LAHINGU LOGID JA TULEVASED OPERATSIOONID",
    "matches.view_all": "VAATA KÕIKI MÄNGE",
    "matches.result": "TULEMUS",
    "matches.upcoming": "TULEMAS",
    "matches.vs": "VS",
    "matches.details": "MÄNGU ÜKSIKASJAD",

    // Roster Section
    "roster.title": "AKTIIVNE",
    "roster.title_accent": "KOOSSEIS",
    "roster.meet": "TUTVUSTA MEESKONDA",

    // Merch Section
    "merch.title": "AMETLIK",
    "merch.title_accent": "KAUP",
    "merch.desc": "Kanna värve. Toeta klani. Kõrgekvaliteediline taktikaline riietus ja tänavariided tõelisele fännile.",
    "merch.visit": "KÜLASTA POODI",

    // Highlights Section
    "highlights.title_home": "KLANI ESILETÕSTED",

    // Store Page
    "store.title": "KLANI",
    "store.title_accent": "POOD",
    "store.subtitle": "VARUSTA ENNAST AMETLIKU VARUSTUSEGA",
    "store.all": "KÕIK",
    "store.apparel": "RIIETUS",
    "store.accessories": "AKSESSUAARID",
    "store.add_to_cart": "LISA OSTUKORVI",
    "store.merchandise": "Ametlik HRSHO CLAN kaup",

    // Team Page
    "team.title": "AKTIIVNE",
    "team.title_accent": "KOOSSEIS",
    "team.subtitle": "TUTVUSTA ELIIT-OPERAATOREID, KES ESINDAVAD HRSHO CLANI MAAILMAVÕISTLUSTEL.",
    "team.coach": "PEATREENER",
    "team.coach_desc": "Taktikaline geenius meeskonna edu taga.",

    // Matches Page
    "matches_page.title": "MÄNGU",
    "matches_page.title_accent": "KESKUS",
    "matches_page.upcoming": "TULEVASED OPERATSIOONID",
    "matches_page.history": "LAHINGU AJALUGU",
    "matches_page.event": "ÜRITUS",
    "matches_page.tier": "TASE",
    "matches_page.date": "KUUPÄEV",
    "matches_page.map": "KAART",
    "matches_page.win": "VÕIT",
    "matches_page.loss": "KAOTUS",

    // Highlights Page
    "highlights.title": "MEEDIA",
    "highlights.title_accent": "ARHIIV",
    "highlights.featured": "VIIMANE ÜLESLAADIMINE",
    "highlights.episode": "TEE MAJORILE: EPISOOD 1",
    "highlights.episode_desc": "Jälgi meeskonna teekonda, kui nad valmistuvad aasta suurimaks turniiriks. Eksklusiivsed intervjuud, scrimmage'i esiletõsted ja palju muud.",
    "highlights.views": "VAATAMISI",
    "highlights.days_ago": "PÄEVA TAGASI",

    // Footer
    "footer.brand_desc": "Domineerime serveril alates 2024. aastast. Oleme professionaalne CS2 espordi organisatsioon, mis on pühendatud täiusele, taktikalisele täpsusele ja kogukonna arengule.",
    "footer.nav": "NAVIGATSIOON",
    "footer.contact": "KONTAKT",
    "footer.contact_text": "Äriteadete ja scrimmage'ide jaoks:",
    "footer.system_status": "SÜSTEEMI OLEK",
    "footer.online": "ONLINE // VALMIS",
    "footer.copyright": "© 2025 HRSHO CLAN. KÕIK ÕIGUSED KAITSTUD.",
    "footer.designed": "DISAINITUD MANUS AI",

    // Product names
    "product.jersey": "PRO SÄRK 2025",
    "product.hoodie": "TAKTIKALINE HOODIE",
    "product.mousepad": "KLANI HIIREVAIP XL",
    "product.cap": "SNAPBACK MÜTS",
    "product.sleeve": "KÄEPAEL PAAR",
    "product.flag": "LIPP BÄNNER",

    // Player roles
    "role.igl": "IGL / RELVALINE",
    "role.awper": "AWPER",
    "role.entry": "ENTRY FRAGIJA",
    "role.lurker": "LURKER",
    "role.support": "TUGI",

    // Video titles
    "video.ace": "ACE CLUTCH MIRAGE'L",
    "video.grand_final": "FINAAL ESILETÕSTED",
    "video.highlights": "FINAAL ESILETÕSTED VS NAVI",
    "video.masterclass": "NEXUS - IGL MEISTERKLASS",
    "video.awp": "PARIMAD AWP LASKUD 2024",
    "video.clutch": "HULLUMEELNE CLUTCH KOKKUVÕTE",
    "video.bootcamp": "KULISSIDE TAGA: BOOTCAMP",
    "video.funny": "NALJAKAD HETKED #42",

    // Contact Form
    "contact.title": "VÕTKE MEIEGA ÜHENDUST",
    "contact.subtitle": "Kas teil on küsimus või äriettepaneku? Kuuleme teid meelsasti.",
    "contact.name": "Täisnimi",
    "contact.name_placeholder": "Sisestage oma täisnimi",
    "contact.email": "E-posti aadress",
    "contact.email_placeholder": "teie.email@näide.ee",
    "contact.message": "Sõnum",
    "contact.message_placeholder": "Rääkige meile oma päringust...",
    "contact.send": "SAADA SÕNUM",
    "contact.sending": "SAATMINE...",
    "contact.success": "Sõnum saadetud edukalt!",
    "contact.error": "Viga sõnumi saatmisel. Palun proovige uuesti.",
    "contact.required_field": "See väli on kohustuslik",
    "contact.invalid_email": "Palun sisestage kehtiv e-posti aadress",
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    // Get language from localStorage or browser default
    const saved = localStorage.getItem("language");
    if (saved === "en" || saved === "ru" || saved === "et") {
      return saved;
    }
    return "en";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations["en"]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
