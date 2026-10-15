/**
 * Portfolio · Lê Minh Đăng
 * ------------------------------------------------------------------
 * 1. Cấu hình & tiện ích
 * 2. Dictionary song ngữ (VI / EN)
 * 3. i18n: đổi ngôn ngữ tức thì, lưu localStorage, hỗ trợ ?lang=en
 * 4. Dark / Light mode
 * 5. Navbar: glass khi cuộn, scrollspy, tự đóng offcanvas trên mobile
 * 6. Hiệu ứng: typewriter, count-up, spotlight card, ảnh fallback
 * 7. Liên hệ: copy-to-clipboard, form mailto có validate
 * 8. Khởi tạo (AOS chạy cuối cùng)
 */
(() => {
  'use strict';

  /* ================================================================
     1. CẤU HÌNH & TIỆN ÍCH
     ================================================================ */
  const STORAGE_KEYS = { theme: 'portfolio-theme', lang: 'portfolio-lang' };
  const DEFAULT_LANG = 'vi';
  const DEFAULT_THEME = 'dark';
  const CONTACT_EMAIL = 'minhdangle246@gmail.com';
  const THEME_COLORS = { dark: '#0f172a', light: '#f8fafc' };
  const TYPED_ROLES = ['Mobile Developer', 'React Native Developer', 'Frontend Developer'];

  // Các giai đoạn làm việc [năm, tháng] — dùng để tự tính số năm kinh nghiệm
  const CAREER = [
    { from: [2022, 8], to: [2023, 8] }, // GUVI Technology Solutions
    { from: [2023, 10], to: null },     // Mechanical Super Market (hiện tại)
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // localStorage có thể bị chặn (private mode, cookie bị tắt) → luôn bọc try/catch
  const storage = {
    get(key) {
      try { return localStorage.getItem(key); } catch { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch { /* bỏ qua */ }
    },
  };

  const getExperienceYears = () => {
    const now = new Date();
    const months = CAREER.reduce((total, { from, to }) => {
      const [fromYear, fromMonth] = from;
      const [toYear, toMonth] = to ?? [now.getFullYear(), now.getMonth() + 1];
      return total + Math.max(0, (toYear - fromYear) * 12 + (toMonth - fromMonth));
    }, 0);
    return Math.max(1, Math.floor(months / 12));
  };

  // Biến được chèn vào chuỗi dịch qua cú pháp {tên}
  const VARS = { years: getExperienceYears() };

  /* ================================================================
     2. DICTIONARY SONG NGỮ
     - data-i18n="key"        → textContent
     - data-i18n-html="key"   → innerHTML (chỉ chuỗi tĩnh, có <strong>)
     - data-i18n-attr="attr:key;attr2:key2" → thuộc tính (aria-label, placeholder, alt…)
     ================================================================ */
  const translations = {
    vi: {
      'meta.title': 'Lê Minh Đăng — Mobile Developer (React Native)',
      'meta.description': 'Portfolio của Lê Minh Đăng — Mobile Developer chuyên React Native, ReactJS và Laravel API, với {years}+ năm kinh nghiệm phát triển và phát hành ứng dụng lên App Store & Google Play.',

      'a11y.skip': 'Bỏ qua đến nội dung chính',
      'a11y.mainNav': 'Điều hướng chính',
      'a11y.openMenu': 'Mở menu điều hướng',
      'a11y.closeMenu': 'Đóng menu',
      'a11y.chooseLang': 'Chọn ngôn ngữ',
      'a11y.toLight': 'Chuyển sang giao diện sáng',
      'a11y.toDark': 'Chuyển sang giao diện tối',
      'a11y.call': 'Gọi điện',
      'a11y.scrollDown': 'Cuộn xuống phần Giới thiệu',
      'a11y.backToTop': 'Lên đầu trang',

      'nav.about': 'Giới thiệu',
      'nav.skills': 'Kỹ năng',
      'nav.experience': 'Kinh nghiệm',
      'nav.projects': 'Dự án',
      'nav.contact': 'Liên hệ',
      'nav.language': 'Ngôn ngữ',
      'nav.theme': 'Giao diện',
      'nav.cv': 'Tải CV (PDF)',

      'hero.badge': 'Hiện là Mobile Developer tại SCCK',
      'hero.greeting': 'Xin chào, tôi là',
      'hero.tagline': 'Tôi xây dựng ứng dụng di động bằng React Native — từ giao diện, RESTful API (Laravel) đến phát hành lên App Store & Google Play — với code sạch và hiệu năng tối ưu.',
      'hero.ctaCv': 'Tải CV',
      'hero.ctaContact': 'Liên hệ với tôi',
      'hero.chipApps': '4 ứng dụng trên Store',
      'hero.photoAlt': 'Ảnh chân dung Lê Minh Đăng',

      'about.eyebrow': '01 · Giới thiệu',
      'about.title': 'Về tôi',
      'about.subtitle': 'Lập trình viên di động yêu thích việc biến ý tưởng thành sản phẩm thật trong tay người dùng.',
      'about.introTitle': 'Tôi là Đăng 👋',
      'about.introText': 'Tôi là <strong>Mobile Developer</strong> với <strong>{years}+ năm kinh nghiệm</strong> phát triển ứng dụng bằng <strong>React Native</strong> và <strong>ReactJS</strong>. Hiện tôi đang xây dựng hệ sinh thái thương mại điện tử cơ khí <strong>SCCK</strong> và kiêm luôn phần RESTful API bằng Laravel để tính năng ra mắt nhanh hơn.',
      'about.introText2': 'Tôi tham gia trọn vòng đời sản phẩm: dựng kiến trúc, chuyển thiết kế Figma thành component tái sử dụng, tích hợp API, rồi build và phát hành lên App Store & Google Play.',
      'about.location': 'Gò Vấp, TP. Hồ Chí Minh',

      'stat.years': 'Năm kinh nghiệm',
      'stat.projects': 'Dự án thực tế',
      'stat.apps': 'Ứng dụng đã phát hành trên App Store & Google Play',

      'goals.title': 'Mục tiêu nghề nghiệp',
      'goals.shortLabel': 'Ngắn hạn',
      'goals.short': 'Phát triển sản phẩm Mobile App/Web chất lượng cao, tối ưu code và hiệu năng; nghiên cứu sâu kiến trúc hệ thống để giải quyết bài toán nghiệp vụ phức tạp.',
      'goals.longLabel': 'Dài hạn',
      'goals.long': 'Trở thành Senior Developer/Technical Lead — định hướng giải pháp công nghệ và dẫn dắt đội ngũ tạo ra sản phẩm đột phá.',

      'edu.title': 'Học vấn',
      'edu.school': 'Cao đẳng FPT Polytechnic',
      'edu.major': 'Lập trình thiết bị di động',

      'interests.title': 'Sở thích',
      'interests.football': 'Bóng đá',
      'interests.badminton': 'Cầu lông',
      'interests.music': 'Âm nhạc',

      'skills.eyebrow': '02 · Kỹ năng',
      'skills.title': 'Kỹ năng chuyên môn',
      'skills.subtitle': 'Công nghệ tôi dùng hằng ngày để đưa sản phẩm từ bản thiết kế đến tay người dùng.',
      'skills.mobile.desc': 'Ứng dụng đa nền tảng iOS & Android',
      'skills.offline': 'Đồng bộ & xử lý offline',
      'skills.release': 'Phát hành App Store & Google Play',
      'skills.frontend.desc': 'Giao diện web hiện đại với ReactJS',
      'skills.backend.desc': 'RESTful API phục vụ ứng dụng di động',
      'skills.tools.title': 'Thiết kế & Công cụ',
      'skills.tools.desc': 'Từ bản thiết kế đến sản phẩm hoàn chỉnh',
      'skills.signing': 'Chứng chỉ & ký ứng dụng',
      'skills.bugTracking': 'Theo dõi lỗi',
      'skills.english': 'Tiếng Anh (đọc tài liệu)',
      'skills.legend': 'Kỹ năng cốt lõi',

      'exp.eyebrow': '03 · Kinh nghiệm',
      'exp.title': 'Kinh nghiệm làm việc',
      'exp.subtitle': 'Hành trình xây dựng và vận hành những sản phẩm thực tế.',
      'exp.present': 'Hiện tại',
      'exp.projectsLabel': 'Dự án',
      'exp.team3': 'Team 3 người',
      'exp.team4': 'Team 4 người',

      'job1.summary': 'Phát triển và vận hành hệ sinh thái thương mại điện tử cơ khí SCCK, gồm ứng dụng mua sắm cho khách hàng và ứng dụng quản lý cho nhà bán hàng.',
      'job1.b1': '<strong>Mobile App (React Native):</strong> Xây dựng trọn gói các tính năng Trang chủ, Tìm kiếm, Giỏ hàng, Thanh toán và Nhắn tin; dùng Redux Saga quản lý state và các tác vụ bất đồng bộ phức tạp (đồng bộ dữ liệu, xử lý offline).',
      'job1.b2': '<strong>API (Laravel):</strong> Trực tiếp thiết kế và xây dựng RESTful API cho Mobile App, đảm bảo dữ liệu đúng format và tối ưu hiển thị trên di động; chủ động xử lý logic phía server, giảm phụ thuộc vào đội Backend.',
      'job1.b3': '<strong>Tái cấu trúc (SCCK Seller):</strong> Refactor toàn bộ source code và tổ chức lại thư mục dự án giúp code gọn, dễ đọc, dễ bảo trì; xây dựng module Quản lý sản phẩm, Theo dõi đơn hàng, Thống kê doanh thu và Chat.',
      'job1.b4': '<strong>Vận hành & phát hành:</strong> Tích hợp OTA Update để triển khai hot-fix tức thì; quản lý quy trình build, đưa ứng dụng lên store, theo dõi lỗi và cập nhật tính năng định kỳ.',

      'job2.summary': 'Phát triển hệ thống đặt lịch giúp việc theo giờ GUVI: ứng dụng khách hàng, ứng dụng cộng tác viên và trang quản trị nội bộ.',
      'job2.b1': '<strong>Khởi tạo dự án:</strong> Xây dựng cấu trúc thư mục (architecture) nền tảng cho cả 2 ứng dụng từ giai đoạn đầu; chuyển bản thiết kế Figma thành UI Component có độ tái sử dụng cao.',
      'job2.b2': '<strong>Tính năng cốt lõi:</strong> Tích hợp RESTful API cho các luồng Đặt lịch, Nhận việc, Quản lý trạng thái công việc và Thanh toán; quản lý state bằng Redux/Redux Saga.',
      'job2.b3': '<strong>Phát hành ứng dụng:</strong> Cấu hình chứng chỉ, build file và đưa ứng dụng lên Google Play và Apple App Store thành công.',
      'job2.b4': '<strong>Trang quản trị (ReactJS):</strong> Xây dựng giao diện web quản trị, tích hợp API cho các module quản lý người dùng, cộng tác viên và theo dõi đơn hàng.',

      'projects.eyebrow': '04 · Dự án',
      'projects.title': 'Dự án tiêu biểu',
      'projects.subtitle': 'Những sản phẩm tôi trực tiếp phát triển và đưa đến người dùng thật.',
      'projects.featured': 'Nổi bật',
      'projects.download': 'Tải ứng dụng',
      'projects.internal': 'Công cụ nội bộ',

      'p1.cat': 'Thương mại điện tử · Mobile',
      'p1.desc': 'Nền tảng thương mại điện tử chuyên ngành cơ khí, kết nối nhà cung cấp và khách hàng với trải nghiệm mua sắm tiện lợi trên di động.',
      'p1.f1': 'Trang chủ, Tìm kiếm, Giỏ hàng, Thanh toán',
      'p1.f2': 'Nhắn tin trong ứng dụng',
      'p1.f3': 'Đồng bộ dữ liệu & xử lý offline với Redux Saga',
      'p1.f4': 'RESTful API Laravel do tôi trực tiếp xây dựng',

      'p2.name': 'SCCK Seller',
      'p2.cat': 'Quản lý bán hàng · Mobile',
      'p2.desc': 'Ứng dụng quản trị giúp nhà bán hàng trên sàn SCCK quản lý kho, xử lý đơn hàng và theo dõi doanh thu.',
      'p2.highlight': 'Refactor toàn bộ codebase · OTA hot-fix',

      'p3.cat': 'Dịch vụ theo giờ · Mobile',
      'p3.desc': 'Ứng dụng đặt lịch thuê người giúp việc theo giờ — nhanh chóng, an toàn và tiện lợi cho khách hàng.',
      'p3.highlight': 'Đặt lịch & thanh toán · Dựng kiến trúc từ đầu',

      'p4.cat': 'Ứng dụng cộng tác viên · Mobile',
      'p4.desc': 'Ứng dụng dành cho cộng tác viên giúp việc: nhận việc và quản lý trạng thái công việc dễ dàng.',
      'p4.highlight': 'UI Component tái sử dụng từ Figma',

      'p5.cat': 'Web quản trị · Web',
      'p5.desc': 'Trang web quản trị nội bộ của hệ thống GUVI: quản lý người dùng, cộng tác viên và theo dõi đơn hàng.',
      'p5.highlight': 'Giao diện quản trị ReactJS · Tích hợp API',

      'contact.eyebrow': '05 · Liên hệ',
      'contact.title': 'Cùng tạo nên sản phẩm tuyệt vời',
      'contact.subtitle': 'Bạn có dự án hoặc cơ hội hợp tác? Tôi luôn sẵn sàng trao đổi.',
      'contact.phone': 'Điện thoại',
      'contact.location': 'Địa chỉ',
      'contact.copyEmail': 'Sao chép email',
      'contact.copyPhone': 'Sao chép số điện thoại',

      'form.title': 'Gửi lời nhắn',
      'form.name': 'Họ và tên',
      'form.namePh': 'Nguyễn Văn A',
      'form.nameInvalid': 'Vui lòng nhập họ tên.',
      'form.emailPh': 'ban@email.com',
      'form.emailInvalid': 'Vui lòng nhập email hợp lệ.',
      'form.subject': 'Tiêu đề',
      'form.subjectPh': 'Cơ hội hợp tác',
      'form.message': 'Nội dung',
      'form.messagePh': 'Xin chào Đăng, tôi muốn trao đổi về...',
      'form.messageInvalid': 'Vui lòng nhập nội dung (tối thiểu 10 ký tự).',
      'form.note': 'Biểu mẫu sẽ mở ứng dụng email của bạn với nội dung đã điền sẵn.',
      'form.submit': 'Gửi qua Email',
      'form.success': 'Đang mở ứng dụng email của bạn…',
      'form.mailSubject': 'Liên hệ từ Portfolio',

      'toast.copied': 'Đã sao chép vào clipboard!',
      'toast.copyFail': 'Không thể sao chép, vui lòng thử lại.',

      'footer.rights': 'Bảo lưu mọi quyền.',
      'footer.built': 'Thiết kế & phát triển bởi Lê Minh Đăng · Bootstrap 5 & Vanilla JS',
    },

    en: {
      'meta.title': 'Lê Minh Đăng — Mobile Developer (React Native)',
      'meta.description': 'Portfolio of Lê Minh Đăng — a Mobile Developer specializing in React Native, ReactJS and Laravel APIs, with {years}+ years of building and shipping apps to the App Store & Google Play.',

      'a11y.skip': 'Skip to main content',
      'a11y.mainNav': 'Main navigation',
      'a11y.openMenu': 'Open navigation menu',
      'a11y.closeMenu': 'Close menu',
      'a11y.chooseLang': 'Choose language',
      'a11y.toLight': 'Switch to light mode',
      'a11y.toDark': 'Switch to dark mode',
      'a11y.call': 'Call',
      'a11y.scrollDown': 'Scroll down to the About section',
      'a11y.backToTop': 'Back to top',

      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.experience': 'Experience',
      'nav.projects': 'Projects',
      'nav.contact': 'Contact',
      'nav.language': 'Language',
      'nav.theme': 'Theme',
      'nav.cv': 'Download CV (PDF)',

      'hero.badge': 'Currently Mobile Developer at SCCK',
      'hero.greeting': "Hi there, I'm",
      'hero.tagline': 'I build mobile apps with React Native — from the UI and Laravel RESTful APIs all the way to App Store & Google Play releases — with clean code and solid performance.',
      'hero.ctaCv': 'Download CV',
      'hero.ctaContact': 'Get in touch',
      'hero.chipApps': '4 apps on the stores',
      'hero.photoAlt': 'Portrait of Lê Minh Đăng',

      'about.eyebrow': '01 · About',
      'about.title': 'About me',
      'about.subtitle': "A mobile developer who loves turning ideas into real products in users' hands.",
      'about.introTitle': "Hi, I'm Đăng 👋",
      'about.introText': "I'm a <strong>Mobile Developer</strong> with <strong>{years}+ years of experience</strong> building apps with <strong>React Native</strong> and <strong>ReactJS</strong>. I'm currently building <strong>SCCK</strong>, a mechanical e-commerce ecosystem, and I also write its RESTful APIs in Laravel so features ship faster.",
      'about.introText2': 'I work across the whole product lifecycle: setting up the architecture, turning Figma designs into reusable components, integrating APIs, then building and releasing to the App Store & Google Play.',
      'about.location': 'Go Vap, Ho Chi Minh City',

      'stat.years': 'Years of experience',
      'stat.projects': 'Real-world projects',
      'stat.apps': 'Apps shipped to the App Store & Google Play',

      'goals.title': 'Career goals',
      'goals.shortLabel': 'Short-term',
      'goals.short': 'Build high-quality mobile/web products with optimized code and performance, and dig deeper into system architecture to solve complex business problems.',
      'goals.longLabel': 'Long-term',
      'goals.long': 'Become a Senior Developer/Technical Lead who sets technical direction and leads teams to build breakthrough products.',

      'edu.title': 'Education',
      'edu.school': 'FPT Polytechnic College',
      'edu.major': 'Mobile Development',

      'interests.title': 'Interests',
      'interests.football': 'Football',
      'interests.badminton': 'Badminton',
      'interests.music': 'Music',

      'skills.eyebrow': '02 · Skills',
      'skills.title': 'Technical skills',
      'skills.subtitle': "The tools I use every day to take products from design file to users' hands.",
      'skills.mobile.desc': 'Cross-platform iOS & Android apps',
      'skills.offline': 'Data sync & offline handling',
      'skills.release': 'App Store & Google Play releases',
      'skills.frontend.desc': 'Modern web interfaces with ReactJS',
      'skills.backend.desc': 'RESTful APIs that power mobile apps',
      'skills.tools.title': 'Design & Tools',
      'skills.tools.desc': 'From design file to finished product',
      'skills.signing': 'Certificates & app signing',
      'skills.bugTracking': 'Bug tracking',
      'skills.english': 'English (technical reading)',
      'skills.legend': 'Core strengths',

      'exp.eyebrow': '03 · Experience',
      'exp.title': 'Work experience',
      'exp.subtitle': 'My journey building and running real-world products.',
      'exp.present': 'Present',
      'exp.projectsLabel': 'Projects',
      'exp.team3': 'Team of 3',
      'exp.team4': 'Team of 4',

      'job1.summary': 'Building and running the SCCK mechanical e-commerce ecosystem: a shopping app for customers and a management app for sellers.',
      'job1.b1': '<strong>Mobile app (React Native):</strong> Built end-to-end Home, Search, Cart, Payment and Messaging features; used Redux Saga for state management and complex async tasks (data sync, offline processing).',
      'job1.b2': '<strong>API (Laravel):</strong> Designed and built RESTful APIs for the mobile app with the right data formats, optimized for mobile display; owned server-side logic to reduce dependency on the backend team and speed up delivery.',
      'job1.b3': '<strong>Refactoring (SCCK Partner):</strong> Refactored the entire codebase and restructured the project for cleaner, more readable and maintainable code; built Product Management, Order Tracking, Revenue Statistics and Chat modules.',
      'job1.b4': '<strong>Operations & release:</strong> Integrated OTA updates to ship hot-fixes instantly; managed builds, store publishing, bug tracking and regular feature releases.',

      'job2.summary': 'Built GUVI, an hourly housekeeping booking platform: the customer app, the partner app and the internal admin site.',
      'job2.b1': '<strong>Project setup:</strong> Built the foundational architecture for both apps from the early stages; converted Figma designs into highly reusable UI components.',
      'job2.b2': '<strong>Core features:</strong> Integrated RESTful APIs for booking, job acceptance, job status management and payments; managed state with Redux/Redux Saga.',
      'job2.b3': '<strong>App release:</strong> Configured certificates, built the binaries and successfully published the apps to Google Play and the Apple App Store.',
      'job2.b4': '<strong>Admin site (ReactJS):</strong> Built the admin web UI and integrated APIs for user management, partner management and order tracking modules.',

      'projects.eyebrow': '04 · Projects',
      'projects.title': 'Featured projects',
      'projects.subtitle': "Products I've built hands-on and shipped to real users.",
      'projects.featured': 'Featured',
      'projects.download': 'Download app',
      'projects.internal': 'Internal tool',

      'p1.cat': 'E-commerce · Mobile',
      'p1.desc': 'A mechanical-industry e-commerce platform connecting suppliers and customers through a convenient mobile shopping experience.',
      'p1.f1': 'Home, Search, Cart and Payment',
      'p1.f2': 'In-app messaging',
      'p1.f3': 'Data sync & offline handling with Redux Saga',
      'p1.f4': 'Laravel RESTful API built by me',

      'p2.name': 'SCCK Partner',
      'p2.cat': 'Seller management · Mobile',
      'p2.desc': 'A management app that helps sellers on the SCCK marketplace manage inventory, process orders and track revenue.',
      'p2.highlight': 'Full codebase refactor · OTA hot-fixes',

      'p3.cat': 'On-demand services · Mobile',
      'p3.desc': 'An hourly housekeeper booking app — fast, safe and convenient for customers.',
      'p3.highlight': 'Booking & payments · Architecture from scratch',

      'p4.cat': 'Partner app · Mobile',
      'p4.desc': 'The app for housekeeping partners to accept jobs and manage job statuses with ease.',
      'p4.highlight': 'Reusable UI components from Figma',

      'p5.cat': 'Admin dashboard · Web',
      'p5.desc': "GUVI's internal admin website for managing users and partners and tracking orders.",
      'p5.highlight': 'ReactJS admin UI · API integration',

      'contact.eyebrow': '05 · Contact',
      'contact.title': "Let's build something great",
      'contact.subtitle': "Have a project or an opportunity in mind? I'm always happy to talk.",
      'contact.phone': 'Phone',
      'contact.location': 'Location',
      'contact.copyEmail': 'Copy email',
      'contact.copyPhone': 'Copy phone number',

      'form.title': 'Send a message',
      'form.name': 'Full name',
      'form.namePh': 'Jane Doe',
      'form.nameInvalid': 'Please enter your name.',
      'form.emailPh': 'you@company.com',
      'form.emailInvalid': 'Please enter a valid email address.',
      'form.subject': 'Subject',
      'form.subjectPh': 'Job opportunity',
      'form.message': 'Message',
      'form.messagePh': "Hi Đăng, I'd like to talk about...",
      'form.messageInvalid': 'Please enter a message (at least 10 characters).',
      'form.note': 'This form opens your email app with the message pre-filled.',
      'form.submit': 'Send via email',
      'form.success': 'Opening your email app…',
      'form.mailSubject': 'Portfolio inquiry',

      'toast.copied': 'Copied to clipboard!',
      'toast.copyFail': "Couldn't copy, please try again.",

      'footer.rights': 'All rights reserved.',
      'footer.built': 'Designed & built by Lê Minh Đăng · Bootstrap 5 & Vanilla JS',
    },
  };

  /* ================================================================
     TRẠNG THÁI & DOM REFS
     ================================================================ */
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const langSwitch = document.getElementById('langSwitch');
  const langButtons = document.querySelectorAll('[data-lang]');
  const toastEl = document.getElementById('toast');

  let currentLang = DEFAULT_LANG;
  let currentTheme = DEFAULT_THEME;
  let aosReady = false;

  /* ================================================================
     3. i18n
     ================================================================ */
  const t = (key) => {
    const value = translations[currentLang]?.[key] ?? translations[DEFAULT_LANG][key];
    if (value === undefined) {
      console.warn(`[i18n] Thiếu key: "${key}"`);
      return key;
    }
    return value.replace(/\{(\w+)\}/g, (match, name) => (name in VARS ? VARS[name] : match));
  };

  function applyLanguage(lang, { persist = true } = {}) {
    currentLang = translations[lang] ? lang : DEFAULT_LANG;
    root.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });

    // innerHTML chỉ dùng cho chuỗi tĩnh trong dictionary, không bao giờ cho dữ liệu người dùng
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });

    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':').map((part) => part.trim());
        if (attr && key) el.setAttribute(attr, t(key));
      });
    });

    document.title = t('meta.title');
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));

    if (langSwitch) langSwitch.dataset.active = currentLang;
    langButtons.forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    updateThemeToggleLabel();
    if (persist) storage.set(STORAGE_KEYS.lang, currentLang);
    if (aosReady) window.AOS.refresh(); // độ dài chữ thay đổi → tính lại vị trí animation
  }

  function initLanguage() {
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    const savedLang = storage.get(STORAGE_KEYS.lang);
    const initialLang = [urlLang, savedLang].find((lang) => lang && lang in translations) ?? DEFAULT_LANG;

    // Chỉ lưu khi có lựa chọn rõ ràng (link ?lang=en), không ghi đè bằng giá trị mặc định
    applyLanguage(initialLang, { persist: Boolean(urlLang && urlLang in translations) });

    langButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.lang !== currentLang) applyLanguage(btn.dataset.lang);
      });
    });
  }

  /* ================================================================
     4. DARK / LIGHT MODE
     ================================================================ */
  function updateThemeToggleLabel() {
    if (!themeToggle) return;
    const label = t(currentTheme === 'dark' ? 'a11y.toLight' : 'a11y.toDark');
    themeToggle.setAttribute('aria-label', label);
    themeToggle.title = label;
  }

  function applyTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-bs-theme', currentTheme); // Bootstrap 5.3 color modes
    themeMeta?.setAttribute('content', THEME_COLORS[currentTheme]);
    updateThemeToggleLabel();
  }

  function initTheme() {
    const savedTheme = storage.get(STORAGE_KEYS.theme);
    applyTheme(savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : DEFAULT_THEME);

    themeToggle?.addEventListener('click', () => {
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      storage.set(STORAGE_KEYS.theme, nextTheme);

      // Cross-fade mượt bằng View Transitions API nếu trình duyệt hỗ trợ
      if (document.startViewTransition && !prefersReducedMotion) {
        document.startViewTransition(() => applyTheme(nextTheme));
      } else {
        applyTheme(nextTheme);
      }
    });
  }

  /* ================================================================
     5. NAVBAR
     ================================================================ */
  function initHeaderOnScroll() {
    const header = document.getElementById('siteHeader');
    const backToTop = document.getElementById('backToTop');
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      header?.classList.toggle('is-scrolled', y > 12);
      backToTop?.classList.toggle('is-visible', y > 600);
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();

    backToTop?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      document.querySelector('.navbar-brand')?.focus({ preventScroll: true });
    });
  }

  // Mobile: chọn 1 mục → đóng offcanvas, đợi đóng hẳn rồi mới cuộn tới section
  function initMobileNavAutoClose() {
    const offcanvasEl = document.getElementById('navOffcanvas');
    if (!offcanvasEl || !window.bootstrap) return;
    const offcanvas = window.bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl);

    offcanvasEl.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        // Desktop (≥992px) offcanvas hiển thị inline, không có class .show → giữ hành vi anchor mặc định
        if (!offcanvasEl.classList.contains('show')) return;
        const target = document.querySelector(link.hash);
        if (!target) return;

        event.preventDefault();
        offcanvasEl.addEventListener('hidden.bs.offcanvas', () => {
          target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
          history.pushState(null, '', link.hash);
        }, { once: true });
        offcanvas.hide();
      });
    });
  }

  function initScrollSpy() {
    const links = [...document.querySelectorAll('.site-header .nav-link[href^="#"]')];
    if (!links.length || !('IntersectionObserver' in window)) return;

    // Theo dõi cả Hero để bỏ active khi người dùng quay lại đầu trang
    const sections = ['#home', ...links.map((link) => link.hash)]
      .map((selector) => document.querySelector(selector))
      .filter(Boolean);

    const setActive = (id) => {
      links.forEach((link) => {
        const isActive = link.hash === `#${id}`;
        link.classList.toggle('active', isActive);
        if (isActive) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    };

    // Vùng kích hoạt là dải hẹp quanh giữa màn hình
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach((section) => observer.observe(section));
  }

  /* ================================================================
     6. HIỆU ỨNG
     ================================================================ */
  function initTypewriter() {
    const el = document.getElementById('typedRole');
    if (!el || prefersReducedMotion || TYPED_ROLES.length < 2) return;

    let roleIndex = 0;
    let charIndex = TYPED_ROLES[0].length; // HTML đã hiển thị sẵn vai trò đầu tiên
    let deleting = true;

    const tick = () => {
      const word = TYPED_ROLES[roleIndex];
      charIndex += deleting ? -1 : 1;
      el.textContent = word.slice(0, charIndex);

      let delay = deleting ? 40 : 85;
      if (!deleting && charIndex === word.length) {
        deleting = true;
        delay = 2000;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % TYPED_ROLES.length;
        delay = 400;
      }
      setTimeout(tick, delay);
    };

    setTimeout(tick, 2200);
  }

  function initCounters() {
    const yearsEl = document.querySelector('[data-count-years]');
    if (yearsEl) {
      yearsEl.dataset.count = VARS.years;
      yearsEl.textContent = VARS.years;
    }

    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

    const animate = (el) => {
      const target = Number(el.dataset.count) || 0;
      const duration = 1400;
      const start = performance.now();
      const frame = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        el.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    };

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animate(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.6 });

    document.querySelectorAll('[data-count]').forEach((el) => {
      el.textContent = '0';
      observer.observe(el);
    });
  }

  // Vệt sáng theo con trỏ — chỉ bật trên thiết bị có chuột
  function initSpotlight() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.querySelectorAll('.spotlight').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      });
    });
  }

  // Ảnh lỗi/thiếu → hiển thị chữ viết tắt
  function initPhotoFallback() {
    const img = document.querySelector('.hero-photo img');
    if (!img) return;
    const showFallback = () => img.closest('.hero-photo')?.classList.add('is-fallback');
    if (img.complete && img.naturalWidth === 0) showFallback();
    else img.addEventListener('error', showFallback, { once: true });
  }

  /* ================================================================
     7. LIÊN HỆ
     ================================================================ */
  let toastTimer;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2400);
  }

  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback cho trình duyệt cũ / ngữ cảnh không bảo mật
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
      document.body.appendChild(textarea);
      textarea.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      textarea.remove();
      return ok;
    }
  }

  function initCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const ok = await copyToClipboard(btn.dataset.copy);
        showToast(t(ok ? 'toast.copied' : 'toast.copyFail'));
        if (!ok) return;

        const icon = btn.querySelector('i');
        btn.classList.add('is-copied');
        if (icon) icon.className = 'fa-solid fa-check';
        setTimeout(() => {
          btn.classList.remove('is-copied');
          if (icon) icon.className = 'fa-regular fa-copy';
        }, 1600);
      });
    });
  }

  function initContactForm() {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    if (!form) return;

    const { name, email, subject, message } = form.elements;

    // Bổ sung rule mà HTML validation không bắt được (chuỗi toàn khoảng trắng)
    const validateField = (field) => {
      if (field === name) field.setCustomValidity(field.value.trim() ? '' : 'required');
      if (field === message) field.setCustomValidity(field.value.trim().length >= 10 ? '' : 'too-short');
    };

    form.addEventListener('input', (event) => validateField(event.target));

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      [name, message].forEach(validateField);

      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        form.querySelector(':invalid')?.focus();
        return;
      }

      const mailSubject = `[Portfolio] ${subject.value.trim() || t('form.mailSubject')}`;
      const mailBody = `${message.value.trim()}\n\n— ${name.value.trim()}\n${email.value.trim()}`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;

      if (status) {
        status.dataset.i18n = 'form.success'; // tự dịch lại nếu người dùng đổi ngôn ngữ
        status.textContent = t('form.success');
      }
    });
  }

  /* ================================================================
     8. KHỞI TẠO
     ================================================================ */
  function initAOS() {
    if (window.AOS) {
      window.AOS.init({
        duration: 700,
        easing: 'ease-out-cubic',
        once: true,
        offset: 60,
        disable: prefersReducedMotion,
      });
      aosReady = true;
    } else {
      // CDN AOS lỗi → gỡ data-aos để nội dung không bị ẩn vĩnh viễn
      document.querySelectorAll('[data-aos]').forEach((el) => el.removeAttribute('data-aos'));
    }
  }

  initTheme();
  initLanguage();
  initHeaderOnScroll();
  initMobileNavAutoClose();
  initScrollSpy();
  initTypewriter();
  initCounters();
  initSpotlight();
  initPhotoFallback();
  initCopyButtons();
  initContactForm();

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  initAOS();
})();
