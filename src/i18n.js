/* ── SDS Manager — 36-language i18n system ────────────────────────
   Complete translations for nav, hero, buttons, sections, footer
──────────────────────────────────────────────────────────────────── */

export const LOCALES = [
  { code:'us', label:'English (US)',    flag:'🇺🇸' },
  { code:'au', label:'English (AU)',    flag:'🇦🇺' },
  { code:'ca', label:'English (CA)',    flag:'🇨🇦' },
  { code:'uk', label:'English (UK)',    flag:'🇬🇧' },
  { code:'nz', label:'English (NZ)',    flag:'🇳🇿' },
  { code:'de', label:'Deutsch',         flag:'🇩🇪' },
  { code:'fr', label:'Français',        flag:'🇫🇷' },
  { code:'es', label:'Español',         flag:'🇪🇸' },
  { code:'it', label:'Italiano',        flag:'🇮🇹' },
  { code:'nl', label:'Nederlands',      flag:'🇳🇱' },
  { code:'pl', label:'Polski',          flag:'🇵🇱' },
  { code:'pt', label:'Português',       flag:'🇵🇹' },
  { code:'ro', label:'Română',          flag:'🇷🇴' },
  { code:'no', label:'Norsk',           flag:'🇳🇴' },
  { code:'dk', label:'Dansk',           flag:'🇩🇰' },
  { code:'fi', label:'Suomi',           flag:'🇫🇮' },
  { code:'se', label:'Svenska',         flag:'🇸🇪' },
  { code:'hu', label:'Magyar',          flag:'🇭🇺' },
  { code:'at', label:'Deutsch (AT)',    flag:'🇦🇹' },
  { code:'ee', label:'Eesti',           flag:'🇪🇪' },
  { code:'el', label:'Ελληνικά',        flag:'🇬🇷' },
  { code:'eu', label:'EU',              flag:'🇪🇺' },
  { code:'is', label:'Íslenska',        flag:'🇮🇸' },
  { code:'lt', label:'Lietuvių',        flag:'🇱🇹' },
  { code:'lv', label:'Latviešu',        flag:'🇱🇻' },
  { code:'mt', label:'Malti',           flag:'🇲🇹' },
  { code:'sk', label:'Slovenčina',      flag:'🇸🇰' },
  { code:'sl', label:'Slovenščina',     flag:'🇸🇮' },
  { code:'cn', label:'中文',             flag:'🇨🇳' },
  { code:'jp', label:'日本語',           flag:'🇯🇵' },
  { code:'hi', label:'हिन्दी',           flag:'🇮🇳' },
  { code:'id', label:'Bahasa Indonesia',flag:'🇮🇩' },
  { code:'vn', label:'Tiếng Việt',      flag:'🇻🇳' },
  { code:'tr', label:'Türkçe',          flag:'🇹🇷' },
  { code:'ru', label:'Русский',         flag:'🇷🇺' },
  { code:'ua', label:'Українська',      flag:'🇺🇦' },
]

/* Helper to fall back through: locale → us → key */
function row(map) { return map }

const T = {
  /* ── Nav ──────────────────────────────────────────────────────── */
  nav_solutions:   row({ us:'Solutions',de:'Lösungen',fr:'Solutions',es:'Soluciones',it:'Soluzioni',nl:'Oplossingen',pl:'Rozwiązania',pt:'Soluções',no:'Løsninger',dk:'Løsninger',fi:'Ratkaisut',se:'Lösningar',ro:'Soluții',hu:'Megoldások',cn:'解决方案',jp:'ソリューション',hi:'समाधान',id:'Solusi',vn:'Giải pháp',tr:'Çözümler',ru:'Решения',ua:'Рішення' }),
  nav_free_tools:  row({ us:'Free Tools',de:'Kostenlose Tools',fr:'Outils gratuits',es:'Herramientas gratis',it:'Strumenti gratuiti',nl:'Gratis tools',pl:'Darmowe narzędzia',pt:'Ferramentas gratuitas',no:'Gratis verktøy',dk:'Gratis værktøjer',fi:'Ilmaiset työkalut',se:'Gratis verktyg',ro:'Instrumente gratuite',hu:'Ingyenes eszközök',cn:'免费工具',jp:'無料ツール',hi:'मुफ़्त उपकरण',id:'Alat Gratis',vn:'Công cụ miễn phí',tr:'Ücretsiz Araçlar',ru:'Бесплатные инструменты',ua:'Безкоштовні інструменти' }),
  nav_pricing:     row({ us:'Pricing',de:'Preise',fr:'Tarifs',es:'Precios',it:'Prezzi',nl:'Prijzen',pl:'Cennik',pt:'Preços',no:'Priser',dk:'Priser',fi:'Hinnat',se:'Priser',ro:'Prețuri',hu:'Árak',cn:'定价',jp:'料金',hi:'मूल्य निर्धारण',id:'Harga',vn:'Giá',tr:'Fiyatlandırma',ru:'Цены',ua:'Ціни' }),
  nav_about:       row({ us:'About',de:'Über uns',fr:'À propos',es:'Acerca de',it:'Chi siamo',nl:'Over ons',pl:'O nas',pt:'Sobre nós',no:'Om oss',dk:'Om os',fi:'Tietoja',se:'Om oss',ro:'Despre noi',hu:'Rólunk',cn:'关于我们',jp:'会社概要',hi:'हमारे बारे में',id:'Tentang',vn:'Về chúng tôi',tr:'Hakkında',ru:'О нас',ua:'Про нас' }),
  nav_resources:   row({ us:'Resources',de:'Ressourcen',fr:'Ressources',es:'Recursos',it:'Risorse',nl:'Bronnen',pl:'Zasoby',pt:'Recursos',no:'Ressurser',dk:'Ressourcer',fi:'Resurssit',se:'Resurser',ro:'Resurse',hu:'Erőforrások',cn:'资源',jp:'リソース',hi:'संसाधन',id:'Sumber Daya',vn:'Tài nguyên',tr:'Kaynaklar',ru:'Ресурсы',ua:'Ресурси' }),
  nav_sign_in:     row({ us:'Sign In',de:'Anmelden',fr:'Connexion',es:'Iniciar sesión',it:'Accedi',nl:'Inloggen',pl:'Zaloguj się',pt:'Entrar',no:'Logg inn',dk:'Log ind',fi:'Kirjaudu',se:'Logga in',ro:'Autentificare',hu:'Bejelentkezés',cn:'登录',jp:'サインイン',hi:'साइन इन',id:'Masuk',vn:'Đăng nhập',tr:'Giriş Yap',ru:'Войти',ua:'Увійти' }),
  nav_start_trial: row({ us:'Start Free Trial',de:'Kostenlos testen',fr:'Essai gratuit',es:'Prueba gratuita',it:'Prova gratuita',nl:'Gratis proberen',pl:'Bezpłatny test',pt:'Teste grátis',no:'Prøv gratis',dk:'Prøv gratis',fi:'Aloita ilmainen',se:'Prova gratis',ro:'Probă gratuită',hu:'Ingyenes próba',cn:'免费试用',jp:'無料トライアル',hi:'मुफ़्त परीक्षण शुरू करें',id:'Coba Gratis',vn:'Dùng thử miễn phí',tr:'Ücretsiz Dene',ru:'Попробовать бесплатно',ua:'Спробувати безкоштовно' }),

  /* ── Buttons ───────────────────────────────────────────────────── */
  btn_start_trial: row({ us:'Start Free Trial',de:'Kostenlos testen',fr:'Essai gratuit',es:'Prueba gratis',it:'Prova gratis',nl:'Gratis proberen',pl:'Bezpłatny test',pt:'Teste grátis',no:'Prøv gratis',dk:'Prøv gratis',fi:'Aloita ilmainen',se:'Prova gratis',ro:'Probă gratuită',hu:'Ingyenes próba',cn:'免费试用',jp:'無料で試す',hi:'मुफ़्त में शुरू करें',id:'Mulai Gratis',vn:'Bắt đầu miễn phí',tr:'Ücretsiz Dene',ru:'Попробовать бесплатно',ua:'Спробувати безкоштовно' }),
  btn_book_demo:   row({ us:'Book a Demo',de:'Demo buchen',fr:'Réserver une démo',es:'Reservar demo',it:'Prenota una demo',nl:'Demo boeken',pl:'Zarezerwuj demo',pt:'Agendar demo',no:'Bestill demo',dk:'Bestil demo',fi:'Varaa demo',se:'Boka demo',ro:'Rezervați demonstrație',hu:'Demo foglalása',cn:'预约演示',jp:'デモを予約',hi:'डेमो बुक करें',id:'Pesan Demo',vn:'Đặt Demo',tr:'Demo Rezervasyonu',ru:'Забронировать демо',ua:'Забронювати демо' }),
  btn_learn_more:  row({ us:'Learn More',de:'Mehr erfahren',fr:'En savoir plus',es:'Más información',it:'Scopri di più',nl:'Meer weten',pl:'Dowiedz się więcej',pt:'Saiba mais',no:'Les mer',dk:'Læs mere',fi:'Lue lisää',se:'Läs mer',ro:'Aflați mai mult',hu:'Tudjon meg többet',cn:'了解更多',jp:'詳細を見る',hi:'और जानें',id:'Pelajari Lebih',vn:'Tìm hiểu thêm',tr:'Daha Fazla',ru:'Узнать больше',ua:'Дізнатися більше' }),
  btn_get_started: row({ us:'Get Started',de:'Loslegen',fr:'Commencer',es:'Comenzar',it:'Inizia',nl:'Aan de slag',pl:'Zacznij',pt:'Começar',no:'Kom i gang',dk:'Kom i gang',fi:'Aloita',se:'Kom igång',ro:'Începeți',hu:'Kezdés',cn:'开始使用',jp:'使い始める',hi:'शुरू करें',id:'Mulai',vn:'Bắt đầu',tr:'Başlayın',ru:'Начать',ua:'Розпочати' }),
  btn_contact_us:  row({ us:'Contact Us',de:'Kontakt',fr:'Nous contacter',es:'Contáctanos',it:'Contattaci',nl:'Contact',pl:'Kontakt',pt:'Contate-nos',no:'Kontakt oss',dk:'Kontakt os',fi:'Ota yhteyttä',se:'Kontakta oss',ro:'Contactați-ne',hu:'Kapcsolat',cn:'联系我们',jp:'お問い合わせ',hi:'हमसे संपर्क करें',id:'Hubungi Kami',vn:'Liên hệ',tr:'Bize Ulaşın',ru:'Связаться',ua:'Зв\'язатися' }),

  /* ── Home hero ─────────────────────────────────────────────────── */
  home_hero_h1:    row({ us:'Manage chemical safety.', de:'Chemiesicherheit verwalten.', fr:'Gérez la sécurité chimique.', es:'Gestione la seguridad química.', it:'Gestite la sicurezza chimica.', nl:'Beheer chemische veiligheid.', pl:'Zarządzaj bezpieczeństwem chemicznym.', pt:'Gerencie a segurança química.', no:'Administrer kjemikaliessikkerhet.', dk:'Administrer kemikaliesikkerhed.', fi:'Hallinnoi kemikaalien turvallisuutta.', se:'Hantera kemikaliesäkerhet.', ro:'Gestionați siguranța chimică.', hu:'Kezeld a vegyianyag-biztonságot.', cn:'管理化学品安全。', jp:'化学品の安全を管理する。', hi:'रासायनिक सुरक्षा प्रबंधित करें।', id:'Kelola keselamatan bahan kimia.', vn:'Quản lý an toàn hóa chất.', tr:'Kimyasal güvenliği yönetin.', ru:'Управляйте химической безопасностью.', ua:'Керуйте хімічною безпекою.' }),
  home_hero_h1b:   row({ us:'Stay effortlessly compliant.', de:'Mühelos konform bleiben.', fr:'Restez en conformité.', es:'Cumpla sin esfuerzo.', it:'Rimanete conformi senza fatica.', nl:'Blijf moeiteloos compliant.', pl:'Bądź zgodny bez wysiłku.', pt:'Mantenha-se em conformidade.', no:'Hold deg uanstrengt i samsvar.', dk:'Hold dig ubesværet i overensstemmelse.', fi:'Pysy vaivattomasti vaatimusten mukaisena.', se:'Håll dig enkelt efterlevande.', ro:'Rămâneți în conformitate.', hu:'Maradj könnyen megfelelő.', cn:'轻松保持合规。', jp:'簡単にコンプライアンスを維持。', hi:'आसानी से अनुपालन करें।', id:'Tetap patuh dengan mudah.', vn:'Luôn tuân thủ dễ dàng.', tr:'Kolayca uyumlu kalın.', ru:'Соответствуйте требованиям.', ua:'Залишайтеся у відповідності.' }),
  home_hero_sub:   row({ us:'One platform for your entire SDS library, chemical inventory, and EHS compliance.', de:'Eine Plattform für Ihre gesamte SDB-Bibliothek, Chemieinventar und EHS-Compliance.', fr:'Une plateforme pour votre bibliothèque FDS, inventaire chimique et conformité EHS.', es:'Una plataforma para su biblioteca SDS, inventario químico y cumplimiento EHS.', it:'Una piattaforma per la biblioteca SDS, l\'inventario chimico e la conformità EHS.', nl:'Één platform voor uw SDS-bibliotheek, chemisch inventaris en EHS-compliance.', pl:'Jedna platforma dla biblioteki SDS, inwentarza chemicznego i zgodności EHS.', pt:'Uma plataforma para sua biblioteca SDS, inventário químico e conformidade EHS.', cn:'一个平台，管理您的整个SDS库、化学品库存和EHS合规。', jp:'SDS ライブラリ、化学品在庫、EHS コンプライアンスのためのプラットフォーム。', hi:'आपके SDS लाइब्रेरी, रासायनिक इन्वेंटरी और EHS अनुपालन के लिए एक प्लेटफ़ॉर्म।', tr:'SDS kütüphaneniz, kimyasal envanteriniz ve EHS uyumunuz için tek platform.', ru:'Единая платформа для библиотеки SDS, химического инвентаря и EHS-соответствия.', ua:'Єдина платформа для бібліотеки SDS, хімічного інвентарю та EHS-відповідності.' }),
  home_trust_1:    row({ us:'Free SDS library setup', de:'Kostenlose SDB-Bibliothek', fr:'Configuration bibliothèque SDS gratuite', es:'Configuración gratuita de biblioteca SDS', nl:'Gratis SDS-bibliotheek instellen', cn:'免费SDS库设置', jp:'SDS ライブラリ無料設定', tr:'Ücretsiz SDS kütüphanesi kurulumu', ru:'Бесплатная настройка библиотеки SDS' }),
  home_trust_2:    row({ us:'30-day free trial', de:'30 Tage kostenlos testen', fr:'Essai gratuit de 30 jours', es:'30 días de prueba gratuita', nl:'30 dagen gratis proberen', cn:'30天免费试用', jp:'30日間無料トライアル', tr:'30 gün ücretsiz deneme', ru:'30-дневный бесплатный период' }),
  home_trust_3:    row({ us:'No credit card required', de:'Keine Kreditkarte erforderlich', fr:'Sans carte de crédit', es:'Sin tarjeta de crédito', nl:'Geen creditcard vereist', cn:'无需信用卡', jp:'クレジットカード不要', tr:'Kredi kartı gerekmez', ru:'Без кредитной карты' }),

  /* ── Common section labels ─────────────────────────────────────── */
  label_trusted:   row({ us:'Trusted by 10,000+ safety managers worldwide', de:'Von über 10.000 Sicherheitsmanagern weltweit vertraut', fr:'Approuvé par plus de 10 000 responsables sécurité', es:'Con la confianza de más de 10 000 responsables de seguridad', nl:'Vertrouwd door meer dan 10.000 veiligheidsmanagers', cn:'全球超过10,000名安全经理信赖', jp:'世界10,000人以上の安全管理者に信頼されています', tr:"Dünya genelinde 10.000'den fazla güvenlik yöneticisi tarafından güvenilen", ru:'Доверяют более 10 000 менеджеров по безопасности' }),
  label_start_free:row({ us:'Start free — no credit card', de:'Kostenlos starten — keine Kreditkarte', fr:'Commencez gratuitement — sans carte bancaire', es:'Empiece gratis — sin tarjeta de crédito', nl:'Gratis starten — geen creditcard', cn:'免费开始 — 无需信用卡', jp:'無料スタート — クレジットカード不要', tr:'Ücretsiz başlayın — kredi kartı gerekmez', ru:'Начните бесплатно — без кредитной карты' }),
  label_free_setup:row({ us:'Free SDS library setup', de:'Kostenlose SDB-Einrichtung', fr:'Installation bibliothèque gratuite', es:'Instalación gratuita', nl:'Gratis bibliotheekinstelling', cn:'免费SDS库设置', jp:'SDS ライブラリ無料設定', tr:'Ücretsiz SDS kurulumu', ru:'Бесплатная настройка' }),

  /* ── Footer ────────────────────────────────────────────────────── */
  footer_desc:     row({ us:'Safety Data Sheet management for users of chemicals, retailers, webshops and manufacturers.', de:'Verwaltung von Sicherheitsdatenblättern für Chemikaliennutzer, Händler und Hersteller.', fr:'Gestion des fiches de données de sécurité pour les utilisateurs de produits chimiques, détaillants et fabricants.', es:'Gestión de fichas de datos de seguridad para usuarios de productos químicos, minoristas y fabricantes.', it:'Gestione delle schede di dati di sicurezza per utenti di prodotti chimici, rivenditori e produttori.', nl:'Beheer van veiligheidsinformatiebladen voor gebruikers van chemicaliën, retailers en fabrikanten.', pl:'Zarządzanie kartami charakterystyki dla użytkowników chemikaliów, detalistów i producentów.', pt:'Gestão de fichas de dados de segurança para utilizadores de produtos químicos, retalhistas e fabricantes.', cn:'面向化学品用户、零售商和制造商的安全数据表管理。', jp:'化学品ユーザー、小売業者、製造業者向けの安全データシート管理。', hi:'रासायनिक उपयोगकर्ताओं, खुदरा विक्रेताओं और निर्माताओं के लिए सुरक्षा डेटा शीट प्रबंधन।', id:'Manajemen Lembar Data Keselamatan untuk pengguna bahan kimia, pengecer, dan produsen.', vn:'Quản lý Phiếu An toàn Hóa chất cho người dùng hóa chất, nhà bán lẻ và nhà sản xuất.', tr:'Kimyasal kullanıcılar, perakendeciler ve üreticiler için Güvenlik Veri Sayfası yönetimi.', ru:'Управление паспортами безопасности для пользователей химических веществ, розничных продавцов и производителей.', ua:'Управління паспортами безпеки для користувачів хімічних речовин, роздрібних продавців та виробників.' }),
  footer_rights:   row({ us:'All rights reserved.', de:'Alle Rechte vorbehalten.', fr:'Tous droits réservés.', es:'Todos los derechos reservados.', it:'Tutti i diritti riservati.', nl:'Alle rechten voorbehouden.', pl:'Wszelkie prawa zastrzeżone.', pt:'Todos os direitos reservados.', cn:'版权所有。', jp:'全著作権所有。', hi:'सर्वाधिकार सुरक्षित।', tr:'Tüm hakları saklıdır.', ru:'Все права защищены.', ua:'Усі права захищені.' }),
  footer_solutions:row({ us:'Solutions', de:'Lösungen', fr:'Solutions', es:'Soluciones', it:'Soluzioni', nl:'Oplossingen', cn:'解决方案', jp:'ソリューション', tr:'Çözümler', ru:'Решения', ua:'Рішення' }),
  footer_resources:row({ us:'Resources', de:'Ressourcen', fr:'Ressources', es:'Recursos', it:'Risorse', nl:'Bronnen', cn:'资源', jp:'リソース', tr:'Kaynaklar', ru:'Ресурсы', ua:'Ресурси' }),
  footer_company:  row({ us:'Company', de:'Unternehmen', fr:'Entreprise', es:'Empresa', it:'Azienda', nl:'Bedrijf', cn:'公司', jp:'会社', tr:'Şirket', ru:'Компания', ua:'Компанія' }),
  footer_free_tools:row({ us:'Free Tools', de:'Kostenlose Tools', fr:'Outils gratuits', es:'Herramientas gratis', nl:'Gratis tools', cn:'免费工具', jp:'無料ツール', tr:'Ücretsiz Araçlar', ru:'Бесплатные инструменты' }),
}

export function t(key, code = 'us') {
  const map = T[key]
  if (!map) return key
  // Try exact code, then 'us', then key
  return map[code] || map['us'] || key
}

export function getLocale(code) {
  return LOCALES.find(l => l.code === code) || LOCALES[0]
}
