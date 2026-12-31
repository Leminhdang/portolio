(() => {
  'use strict';

  // Bản tiếng Việt lấy thẳng từ index.html, ở đây chỉ cần khai báo tiếng Anh
  const en = {
    'meta.description': 'Portfolio of Lê Minh Đăng, a Mobile Developer specializing in React Native who builds and ships iOS & Android apps to the App Store and Google Play.',
    skip: 'Skip to main content',
    'nav.label': 'Main navigation',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',
    'theme.label': 'Toggle light/dark theme',

    'hero.intro': "I build iOS and Android apps with React Native, from architecture and UI through to release on the App Store and Google Play. I currently work on two e-commerce apps for the mechanical industry at SCCK.",
    'hero.cv': 'Download CV (PDF)',
    'hero.contact': 'Contact me',
    'hero.photo': 'Photo of Lê Minh Đăng',
    'facts.years': 'years of experience',
    'facts.apps': 'apps on the App Store and Google Play',

    download: 'Download app',
    'scck.desc': 'A shopping app for the mechanical industry, connecting suppliers with customers.',
    'scck.b1': 'Built Home, Search, Cart, Payment and Messaging end to end.',
    'scck.b2': 'Handled data sync and offline processing with Redux Saga.',
    'scck.link': 'Download app: SCCK',
    'seller.desc': 'An app that helps sellers on the SCCK marketplace manage inventory, orders and revenue.',
    'seller.b1': 'Refactored the entire codebase to make it easier to read and maintain.',
    'seller.b2': 'Built the Product, Order, Revenue Statistics and Chat modules.',
    'seller.b3': 'Integrated OTA updates to ship hot-fixes instantly.',
    'seller.link': 'Download app: SCCK Seller',
    'guvi.name': 'GUVI and GUVI Partner',
    'guvi.desc': 'A pair of apps for booking hourly housekeeping, one for customers and one for housekeepers.',
    'guvi.b1': 'Set up the base architecture for both apps from the early stages.',
    'guvi.b2': 'Turned Figma designs into reusable UI components.',
    'guvi.b3': 'Developed the booking, job acceptance, job status and payment flows.',
    'guvi.link': 'Download GUVI app',
    'guvi.linkText': 'Download GUVI',
    'guviPartner.link': 'Download GUVI Partner app',
    'guviPartner.linkText': 'Download GUVI Partner',
    'admin.desc': "GUVI's internal website for managing users, housekeepers and orders. I built the interface and integrated the APIs.",

    present: 'Present',
    'job1.b1': 'Develop and maintain the two SCCK apps in a team of 3.',
    'job1.b2': 'Manage builds, store releases, bug tracking and regular updates.',
    'job1.b3': 'Help write RESTful APIs in Laravel for the apps.',
    'job2.b1': 'Developed the two GUVI apps and the admin site in a team of 4.',
    'job2.b2': 'Configured certificates, built and released the apps to Google Play and the App Store.',

    'skills.title': 'Skills and education',
    'skills.mobile': 'React Native, Redux, Redux Saga, OTA updates, App Store and Google Play releases',
    'skills.designLabel': 'Design',
    'skills.englishLabel': 'English',
    'skills.english': 'Reading technical documentation',
    'skills.eduLabel': 'Education',
    'skills.edu': 'FPT Polytechnic College, Mobile Development, 07/2019 – 01/2022, GPA 7.8/10',

    'contact.text': 'Have a job opportunity or a project to discuss? Send me an email.',
    'contact.location': 'Go Vap, Ho Chi Minh City',
  };

  // localStorage có thể bị chặn (chế độ riêng tư) nên luôn bọc try/catch
  const load = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* bỏ qua */ } };

  const root = document.documentElement;

  /* ---------- Ngôn ngữ ---------- */
  const langToggle = document.getElementById('langToggle');

  const translatable = [
    ['data-i18n', 'textContent'],
    ['data-i18n-label', 'ariaLabel'],
    ['data-i18n-alt', 'alt'],
  ].flatMap(([attr, prop]) => [...document.querySelectorAll(`[${attr}]`)].map((el) => (
    { el, prop, vi: el[prop], en: en[el.getAttribute(attr)] }
  )));

  const description = document.querySelector('meta[name="description"]');
  translatable.push({ el: description, prop: 'content', vi: description.content, en: en['meta.description'] });

  function setLang(lang) {
    root.lang = lang;
    translatable.forEach((item) => { item.el[item.prop] = item[lang]; });
    const other = lang === 'vi' ? 'en' : 'vi';
    langToggle.textContent = other.toUpperCase();
    langToggle.lang = other;
    langToggle.ariaLabel = other === 'en' ? 'Switch to English' : 'Chuyển sang tiếng Việt';
  }

  // Link chia sẻ ?lang=en được ưu tiên hơn lựa chọn đã lưu
  const urlLang = new URLSearchParams(location.search).get('lang');
  const isLang = (lang) => lang === 'vi' || lang === 'en';
  if (isLang(urlLang)) save('portfolio-lang', urlLang);
  setLang([urlLang, load('portfolio-lang')].find(isLang) ?? 'vi');

  langToggle.addEventListener('click', () => {
    const next = root.lang === 'vi' ? 'en' : 'vi';
    setLang(next);
    save('portfolio-lang', next);
  });

  /* ---------- Giao diện sáng / tối ---------- */
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function setTheme(theme) {
    root.dataset.theme = theme;
    themeColor.content = theme === 'dark' ? '#0f172a' : '#f8fafc';
  }

  setTheme(root.dataset.theme);
  document.getElementById('themeToggle').addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    save('portfolio-theme', next);
  });

  /* ---------- Số năm kinh nghiệm & năm bản quyền ---------- */
  const now = new Date();
  const monthsAtGuvi = 12; // 08/2022 – 08/2023
  const monthsAtScck = (now.getFullYear() - 2023) * 12 + (now.getMonth() + 1 - 10); // từ 10/2023
  document.getElementById('years').textContent = Math.floor((monthsAtGuvi + monthsAtScck) / 12);
  document.getElementById('year').textContent = now.getFullYear();
})();
