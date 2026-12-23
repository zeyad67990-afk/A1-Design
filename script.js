/* =====================================================================
   A1 Design & Decoration — site script
   Edit CONFIG, PROJECTS and TRANSLATIONS to update the site.
   ===================================================================== */
(() => {
  'use strict';

  const CONFIG = {
    whatsapp: '201010205297',
    // Set to false once every image below is a real A1 project.
    showingSampleImages: true,
  };

  /* Gallery: add one line per image. w/h are the pixel size (prevents layout jumps). */
  const PROJECTS = [
    { file: 'clay-banks-E0pZm6b2z7A-unsplash.jpg', w: 1800, h: 1200, cat: 'living',
      ar: 'معيشة مفتوحة على السفرة مع أريكة خضراء وأرضية خشبية', en: 'Open living and dining area with a green sofa and timber floor' },
    { file: 'puscas-adryan-2cfj0Y5ch00-unsplash.jpg', w: 1440, h: 1800, cat: 'living',
      ar: 'غرفة معيشة دافئة يفصلها قاطع خشبي مفتوح', en: 'Warm living room divided by an open timber screen' },
    { file: 'roberto-nickson-rEJxpBskj3Q-unsplash.jpg', w: 1200, h: 1800, cat: 'living',
      ar: 'صالة بسقف مرتفع ونوافذ كبيرة وإضاءة مسائية', en: 'Double-height lounge with tall windows in evening light' },
    { file: 'lotus-design-n-print-WgkA3CSFrjc-unsplash.jpg', w: 1800, h: 1200, cat: 'living',
      ar: 'صالة استقبال رمادية بسقف كاسيتون ومكتبتين', en: 'Grey formal living room with a coffered ceiling and twin bookcases' },
    { file: 'spacejoy-c0JoR_-2x3E-unsplash.jpg', w: 1800, h: 1318, cat: 'living',
      ar: 'ركن جلوس بألوان فاتحة ومرايا دائرية', en: 'Light seating area with round mirrors' },
    { file: 'spacejoy-umAXneH4GhA-unsplash.jpg', w: 1800, h: 1800, cat: 'living',
      ar: 'غرفة معيشة بأريكة جلدية ونباتات وسجادة منقوشة', en: 'Living room with a tan leather sofa, plants and a patterned rug' },
  ];

  const CATEGORIES = {
    living:     { ar: 'مساحات المعيشة', en: 'Living spaces' },
    bedroom:    { ar: 'غرف النوم', en: 'Bedrooms' },
    kitchen:    { ar: 'المطابخ', en: 'Kitchens' },
    interior:   { ar: 'تصميم داخلي سكني', en: 'Residential interiors' },
    arch:       { ar: 'تصميم معماري', en: 'Architectural design' },
    commercial: { ar: 'مساحات تجارية', en: 'Commercial spaces' },
  };

  const TRANSLATIONS = {
    ar: {
      'meta.title': 'A1 Design & Decoration | تصميم معماري وداخلي وتشطيبات في طنطا',
      'meta.desc': 'A1 مكتب هندسي في طنطا للتصميم المعماري والإنشائي والداخلي والتشطيبات والديكور والإشراف الهندسي.',
      'skip': 'انتقل إلى المحتوى',
      'nav.label': 'التنقل الرئيسي', 'nav.menu': 'القائمة',
      'nav.home': 'الرئيسية', 'nav.about': 'من نحن', 'nav.services': 'خدماتنا', 'nav.projects': 'المشاريع', 'nav.contact': 'تواصل معنا',
      'hero.label': 'عمارة • تصميم داخلي • تشطيبات',
      'hero.title': 'نصمم مساحات تصنع فرقًا في حياتك.',
      'hero.text': 'مكتب هندسي في طنطا للتصميم المعماري والإنشائي والداخلي، مع التشطيبات والديكور والإشراف على التنفيذ.',
      'hero.cta1': 'استعرض المشاريع', 'hero.cta2': 'تواصل معنا',
      'about.title': 'هندسة تبدأ من طريقة حياتك',
      'about.p1': 'A1 مكتب هندسي متخصص في التصميم المعماري والإنشائي والتصميم الداخلي والتشطيبات والديكور.',
      'about.p2': 'يعمل على التصميم فريق من المعماريين بأساليب متنوعة، ويتولى الإشراف على المواقع مهندسون ذوو خبرة، إلى جانب فرق فنية للتشطيب والتنفيذ. ويذكر المكتب في تعريفه خبرة تتجاوز 25 عامًا في التنفيذ والإشراف.',
      'about.p3': 'التصميم الجيد لا يقتصر على المظهر؛ بل يجعل المكان مريحًا وعمليًا كل يوم. لذلك نبدأ بالتخطيط، ونطرح أمامك أكثر من خيار تصميمي، ونساعدك على اختيار الخامات والتشطيبات وأنت على بيّنة.',
      'services.title': 'خدماتنا', 'services.intro': 'من الفكرة الأولى وحتى متابعة التنفيذ.',
      's.arch.t': 'التصميم المعماري', 's.arch.d': 'تخطيط وتصميم المباني السكنية والخدمية والإدارية، بتوزيع واضح للفراغات يخدم استخدامها الفعلي.',
      's.struct.t': 'التصميم الإنشائي', 's.struct.d': 'خدمات هندسية وإنشائية تدعم التصميم المعماري بأساس مدروس.',
      's.interior.t': 'التصميم الداخلي', 's.interior.d': 'للشقق والمنازل والمكاتب والعيادات والمساحات التجارية، بما يوازن بين الراحة والمظهر.',
      's.finish.t': 'التشطيبات والديكور', 's.finish.d': 'تشطيبات داخلية واختيار للخامات وتنسيق للتصميم حتى تتكامل التفاصيل.',
      's.facade.t': 'تصميم الواجهات', 's.facade.d': 'واجهات معمارية معاصرة وتصورات للمظهر الخارجي للمباني.',
      's.land.t': 'اللاندسكيب والمساحات الخارجية', 's.land.d': 'تصورات للمساحات الخارجية وتنسيق الحدائق وحمامات السباحة والعناصر المائية.',
      's.super.t': 'الإشراف الهندسي', 's.super.d': 'إشراف على الموقع ومتابعة لجودة التنفيذ أثناء مراحل العمل.',
      's.permit.t': 'تراخيص البناء', 's.permit.d': 'خدمات متعلقة باستخراج تراخيص البناء.',
      'projects.title': 'المشاريع',
      'projects.intro': 'مساحات معيشة تتنوع في الإضاءة والخامات والطابع. اضغط على أي صورة لتكبيرها.',
      'projects.note': 'الصور المعروضة توضيحية وليست من أعمال A1.',
      'why.title': 'لماذا A1؟',
      'w1.t': 'منهج هندسي في التصميم', 'w1.d': 'قرارات التصميم تستند إلى فهم معماري وإنشائي.',
      'w2.t': 'أكثر من رؤية معمارية', 'w2.d': 'فريق من المعماريين بأساليب تصميم متنوعة.',
      'w3.t': 'إشراف بخبرة', 'w3.d': 'مهندسون ذوو خبرة في الإشراف على المواقع.',
      'w4.t': 'عناية بالخامات والتفاصيل', 'w4.d': 'نساعدك على المفاضلة بين الخامات وخيارات التشطيب عن علم.',
      'w5.t': 'عملي وجميل معًا', 'w5.d': 'حلول تراعي سهولة الاستخدام بقدر ما تراعي الشكل.',
      'w6.t': 'خيارات تناسب احتياجك', 'w6.d': 'بدائل تصميمية تراعي اختلاف احتياجات العملاء.',
      'contact.title': 'لنتحدث عن مشروعك', 'contact.intro': 'أرسل تفاصيل مشروعك عبر واتساب، أو اتصل بنا مباشرة.',
      'contact.call': 'اتصل بنا', 'contact.wa': 'واتساب', 'contact.mapTitle': 'موقعنا على خرائط Google', 'contact.map': 'اضغط لعرض الاتجاهات',
      'address': 'شارع البحر، برج العاصمة، أمام بنك مصر، طنطا، الغربية، مصر.',
      'form.title': 'طلب استشارة', 'form.name': 'الاسم بالكامل', 'form.phone': 'رقم الهاتف', 'form.service': 'الخدمة المطلوبة',
      'form.choose': 'اختر الخدمة', 'form.location': 'موقع المشروع', 'form.details': 'تفاصيل المشروع', 'form.optional': '(اختياري)',
      'form.submit': 'إرسال الطلب عبر واتساب',
      'form.hint': 'سيفتح واتساب برسالة جاهزة. لن يصلنا طلبك إلا بعد الضغط على إرسال.',
      'err.name': 'اكتب اسمك بالكامل.', 'err.phone': 'اكتب رقم هاتف صحيحًا.', 'err.service': 'اختر الخدمة المطلوبة.',
      'err.summary': 'أكمل الحقول المطلوبة أولًا.',
      'form.opened': 'رسالتك جاهزة. اضغط «إرسال» في واتساب لإتمام الطلب.', 'form.fallback': 'لم يفتح واتساب؟ اضغط هنا',
      'msg.title': 'طلب استشارة من موقع A1',
      'footer.about': 'مكتب هندسي للتصميم المعماري والإنشائي والداخلي والتشطيبات في طنطا.',
      'footer.links': 'روابط سريعة', 'footer.contact': 'التواصل',
      'lb.label': 'عارض الصور', 'lb.close': 'إغلاق', 'lb.prev': 'السابق', 'lb.next': 'التالي',
      'view': 'عرض الصورة', 'switch': 'Switch to English',
    },
    en: {
      'meta.title': 'A1 Design & Decoration | Architecture, Interiors and Finishing in Tanta',
      'meta.desc': 'A1 is an engineering office in Tanta, Egypt for architectural, structural and interior design, finishing, decoration and site supervision.',
      'skip': 'Skip to content',
      'nav.label': 'Main navigation', 'nav.menu': 'Menu',
      'nav.home': 'Home', 'nav.about': 'About', 'nav.services': 'Services', 'nav.projects': 'Projects', 'nav.contact': 'Contact',
      'hero.label': 'ARCHITECTURE • INTERIOR DESIGN • FINISHING',
      'hero.title': 'Spaces designed around life.',
      'hero.text': 'An engineering office in Tanta for architectural, structural and interior design, with finishing, decoration and site supervision.',
      'hero.cta1': 'Explore our projects', 'hero.cta2': 'Contact us',
      'about.title': 'Engineering that starts with how you live',
      'about.p1': 'A1 is an engineering office specialising in architectural and structural design, interior design, finishing and decoration.',
      'about.p2': 'Architects with different design styles shape each concept, experienced engineers supervise on site, and technical teams carry out finishing work. The office’s own profile cites more than 25 years of execution and supervision experience.',
      'about.p3': 'Good design is about more than appearance: it makes a space comfortable and practical every day. So we start with planning, show you more than one design option, and help you choose materials and finishes with a clear picture.',
      'services.title': 'Services', 'services.intro': 'From the first idea to following the work on site.',
      's.arch.t': 'Architectural design', 's.arch.d': 'Planning and design for residential, service and administrative buildings, with layouts that suit how they are used.',
      's.struct.t': 'Structural design', 's.struct.d': 'Engineering and structural design that gives the architecture a considered foundation.',
      's.interior.t': 'Interior design', 's.interior.d': 'For apartments, homes, offices, clinics and commercial spaces, balancing comfort with character.',
      's.finish.t': 'Finishing and decoration', 's.finish.d': 'Interior finishing, material selection and design coordination, so the details work together.',
      's.facade.t': 'Facade design', 's.facade.d': 'Modern architectural facades and concepts for building exteriors.',
      's.land.t': 'Landscape and outdoor spaces', 's.land.d': 'Outdoor and landscape concepts, including swimming pools and decorative water features.',
      's.super.t': 'Engineering supervision', 's.super.d': 'Site supervision and monitoring of execution quality as work progresses.',
      's.permit.t': 'Building permits', 's.permit.d': 'Services related to building permits.',
      'projects.title': 'Projects',
      'projects.intro': 'Living spaces with different light, materials and character. Select any image to enlarge it.',
      'projects.note': 'These are illustrative images, not A1 projects.',
      'why.title': 'Why A1',
      'w1.t': 'Engineering-based design', 'w1.d': 'Design decisions rest on architectural and structural understanding.',
      'w2.t': 'More than one perspective', 'w2.d': 'A team of architects with a range of design styles.',
      'w3.t': 'Experienced supervision', 'w3.d': 'Engineers with experience supervising work on site.',
      'w4.t': 'Care for materials and detail', 'w4.d': 'We help you weigh materials and finishing choices with the facts in hand.',
      'w5.t': 'Practical and beautiful', 'w5.d': 'Solutions that consider daily use as much as appearance.',
      'w6.t': 'Options that fit your needs', 'w6.d': 'Design alternatives that account for different client needs.',
      'contact.title': 'Let’s talk about your project', 'contact.intro': 'Send your project details on WhatsApp, or call us directly.',
      'contact.call': 'Call us', 'contact.wa': 'WhatsApp', 'contact.mapTitle': 'Find us on Google Maps', 'contact.map': 'Tap for directions',
      'address': 'Capital Tower (Borg Al Asema), El Bahr Street, opposite Banque Misr, Tanta, Gharbia, Egypt.',
      'form.title': 'Request a consultation', 'form.name': 'Full name', 'form.phone': 'Phone number', 'form.service': 'Service required',
      'form.choose': 'Choose a service', 'form.location': 'Project location', 'form.details': 'Project details', 'form.optional': '(optional)',
      'form.submit': 'Send request on WhatsApp',
      'form.hint': 'WhatsApp opens with your message ready. We receive it only after you press send.',
      'err.name': 'Enter your full name.', 'err.phone': 'Enter a valid phone number.', 'err.service': 'Choose the service you need.',
      'err.summary': 'Complete the required fields first.',
      'form.opened': 'Your message is ready. Press send in WhatsApp to finish.', 'form.fallback': 'WhatsApp didn’t open? Tap here',
      'msg.title': 'Consultation request from the A1 website',
      'footer.about': 'An engineering office in Tanta for architectural, structural and interior design and finishing.',
      'footer.links': 'Quick links', 'footer.contact': 'Contact',
      'lb.label': 'Image viewer', 'lb.close': 'Close', 'lb.prev': 'Previous', 'lb.next': 'Next',
      'view': 'Enlarge image', 'switch': 'التبديل إلى العربية',
    },
  };

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  // localStorage can throw (private mode, blocked storage)
  const store = {
    get() { try { return localStorage.getItem('a1-lang'); } catch { return null; } },
    set(v) { try { localStorage.setItem('a1-lang', v); } catch { /* preference not saved */ } },
  };

  let lang = store.get() === 'en' ? 'en' : 'ar';
  const t = key => TRANSLATIONS[lang][key] ?? key;

  /* ---------- Gallery ---------- */
  const gallery = $('#gallery');
  const pad = n => String(n).padStart(2, '0');
  const caption = (p, i) => `${CATEGORIES[p.cat]?.[lang] ?? t('projects.title')} · ${pad(i + 1)}`;

  PROJECTS.forEach((p, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'work reveal';
    card.innerHTML = '<span class="work-img"><img loading="lazy" decoding="async"></span><span class="work-cap"><span></span><span dir="ltr"></span></span>';
    const img = $('img', card);
    img.width = p.w; img.height = p.h;
    img.src = `image/${encodeURIComponent(p.file)}`;
    card.addEventListener('click', () => openLightbox(i));
    gallery.append(card);
  });

  function renderGallery() {
    $$('.work', gallery).forEach((card, i) => {
      const p = PROJECTS[i];
      $('img', card).alt = p[lang];
      card.setAttribute('aria-label', `${t('view')}: ${p[lang]}`);
      const [name, num] = $('.work-cap', card).children;
      name.textContent = CATEGORIES[p.cat]?.[lang] ?? '';
      num.textContent = pad(i + 1);
    });
  }

  /* ---------- Lightbox ---------- */
  const box = $('#lightbox');
  const boxImg = $('#lbImg');
  let current = 0;

  function show(i) {
    current = (i + PROJECTS.length) % PROJECTS.length;
    const p = PROJECTS[current];
    boxImg.src = `image/${encodeURIComponent(p.file)}`;
    boxImg.alt = p[lang];
    $('#lbCap').textContent = caption(p, current);
  }
  function openLightbox(i) {
    show(i);
    box.showModal();                 // native dialog: traps focus, closes on Escape
    document.body.style.overflow = 'hidden';
  }
  box.addEventListener('close', () => {
    document.body.style.overflow = '';
    $$('.work', gallery)[current]?.focus({ preventScroll: true });
  });
  $('.lb-close').addEventListener('click', () => box.close());
  $('.lb-prev').addEventListener('click', () => show(current - 1));
  $('.lb-next').addEventListener('click', () => show(current + 1));
  box.addEventListener('click', e => { if (e.target === box || e.target.tagName === 'FIGURE') box.close(); });
  box.addEventListener('keydown', e => {
    const forward = lang === 'ar' ? 'ArrowLeft' : 'ArrowRight';
    const back = lang === 'ar' ? 'ArrowRight' : 'ArrowLeft';
    if (e.key === forward) show(current + 1);
    if (e.key === back) show(current - 1);
  });
  let touchX = null;
  box.addEventListener('touchstart', e => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) show(current + ((dx < 0) === (lang === 'en') ? 1 : -1));
  }, { passive: true });

  /* ---------- Language ---------- */
  function applyLanguage() {
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    document.title = t('meta.title');
    $('meta[name="description"]').content = t('meta.desc');
    $('meta[property="og:description"]').content = t('meta.desc');
    $('meta[property="og:locale"]').content = lang === 'ar' ? 'ar_EG' : 'en_US';
    $('#langToggle').setAttribute('aria-label', t('switch'));
    $('#sampleNote').hidden = !CONFIG.showingSampleImages;
    renderGallery();
    // refresh any visible validation messages
    $$('[aria-invalid="true"]').forEach(validate);
    const status = $('#status');
    status.textContent = '';
    status.className = 'status';
  }

  // Keep the reader at the same place even though text lengths change.
  function switchKeepingPosition() {
    const marks = $$('main > section, .footer');
    const anchor = marks.filter(s => s.getBoundingClientRect().top <= 80).pop() ?? marks[0];
    const before = anchor.getBoundingClientRect();
    const progress = -before.top / before.height;
    const atTop = scrollY < 5;
    lang = lang === 'ar' ? 'en' : 'ar';
    store.set(lang);
    applyLanguage();
    const after = anchor.getBoundingClientRect();
    scrollTo({ top: atTop ? 0 : scrollY + after.top + progress * after.height, behavior: 'instant' });
  }

  let switching = false;
  $('#langToggle').addEventListener('click', () => {
    if (switching) return;
    if (reduceMotion.matches) return switchKeepingPosition();
    switching = true;
    root.classList.add('switching');
    setTimeout(() => {
      switchKeepingPosition();
      root.classList.remove('switching');
      switching = false;
    }, 180);
  });

  /* ---------- Header and mobile menu ---------- */
  const header = $('#header');
  const burger = $('#burger');
  const setMenu = open => {
    header.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  };
  burger.addEventListener('click', () => setMenu(!header.classList.contains('open')));
  $$('#nav a, .brand').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && header.classList.contains('open')) { setMenu(false); burger.focus(); }
  });
  document.addEventListener('click', e => { if (!header.contains(e.target)) setMenu(false); });
  matchMedia('(min-width: 861px)').addEventListener('change', () => setMenu(false));

  const sections = $$('main > section');
  function onScroll() {
    header.classList.toggle('scrolled', scrollY > 8);
    const active = sections.filter(s => s.getBoundingClientRect().top < innerHeight * .35).pop();
    $$('#nav a').forEach(a => a.setAttribute('aria-current', String(a.hash === `#${active?.id}`)));
  }
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Reveal on scroll ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -40px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }

  /* ---------- Contact form → WhatsApp ---------- */
  const form = $('#form');
  // Accept Arabic-Indic digits
  const latinDigits = s => s.replace(/[٠-٩۰-۹]/g, d => String(d.charCodeAt(0) & 15));

  function validate(field) {
    const value = field.value.trim();
    let ok = value !== '';
    if (field.id === 'name') ok = value.length >= 2;
    if (field.id === 'phone') {
      const v = latinDigits(value);
      ok = /^\+?[\d\s()-]+$/.test(v) && /^\d{8,15}$/.test(v.replace(/\D/g, ''));
    }
    field.setAttribute('aria-invalid', String(!ok));
    $(`#${field.id}-err`).textContent = ok ? '' : t(`err.${field.id}`);
    return ok;
  }

  const required = $$('[required]', form);
  required.forEach(f => f.addEventListener('input', () => {
    if (f.getAttribute('aria-invalid') === 'true') validate(f);
  }));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const status = $('#status');
    const invalid = required.filter(f => !validate(f));
    if (invalid.length) {
      status.textContent = t('err.summary');
      status.className = 'status is-error';
      invalid[0].focus();
      return;
    }
    const service = form.elements.service;
    const lines = [
      `*${t('msg.title')}*`, '',
      `${t('form.name')}: ${form.elements.name.value.trim()}`,
      `${t('form.phone')}: ${latinDigits(form.elements.phone.value.trim())}`,
      `${t('form.service')}: ${service.options[service.selectedIndex].text}`,
    ];
    const location = form.elements.location.value.trim();
    const details = form.elements.details.value.trim();
    if (location) lines.push(`${t('form.location')}: ${location}`);
    if (details) lines.push('', `${t('form.details')}:`, details);

    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
    const win = window.open(url, '_blank');
    if (win) win.opener = null;

    // Always offer a direct link in case the browser blocked the new tab
    const link = Object.assign(document.createElement('a'), { href: url, target: '_blank', rel: 'noopener', textContent: t('form.fallback') });
    status.className = 'status';
    status.replaceChildren(`${t('form.opened')} `, link);
  });

  /* ---------- Start ---------- */
  applyLanguage();
  onScroll();
})();
