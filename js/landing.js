/**
 * Enjaz — Landing page (index.html): translations and language switching,
 * the mobile menu, and a one-time retry for screenshots that failed to load.
 *
 * Copyright (C) 2026 Omariooo
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * This file is part of Enjaz, free software released under the GNU General
 * Public License v3.0 or later. See the LICENSE file for details.
 */

const HOME_I18N = {
  ar: {
    pageTitle: "إنجاز Enjaz | إدارة مشاريع الفرق بالذكاء الاصطناعي — مجاني وبالعربي",
    brandName: "إنجاز",
    brandSub: "إدارة مشاريع الفرق",
    navHow: "كيف يعمل",
    navFeatures: "المميزات",
    navWho: "لمن إنجاز؟",
    navFaq: "الأسئلة الشائعة",
    startFree: "ابدأ مجاناً",
    heroPill: "مجاني · بدون تثبيت · عربي وإنجليزي",
    heroTitle1: "تابع مهام فريقك",
    heroTitle2: "في مكان واحد",
    heroDesc: "أنشئ مشروعاً، وادعُ فريقك بكود، ووزّعوا المهام على لوحة يراها الجميع لحظة بلحظة. ومساعد ذكي يحوّل أي هدف كبير إلى مهام صغيرة.",
    heroSecondary: "شاهد كيف يعمل",
    heroNote: "لا يحتاج تسجيلاً: اكتب اسمك وأنشئ أول مشروع في دقيقة.",
    heroImgAlt: "لقطة من تطبيق إنجاز: لوحة مهام مشروع إطلاق متجر إلكتروني بثلاثة أعمدة وملخص اليوم",
    howTitle: "كيف يعمل؟",
    howDesc: "ثلاث خطوات، ولا تحتاج إلى أي إعداد.",
    how1Title: "أنشئ مشروعاً",
    how1Desc: "اكتب اسمك وابدأ كزائر، أو ادخل بحساب Google أو Discord أو GitHub، ثم أنشئ مشروعاً في ثوانٍ.",
    how2Title: "ادعُ فريقك",
    how2Desc: "أرسل كود المشروع أو رابطه لزملائك فينضمون فوراً. لا يرى المشروع أحد غيرهم.",
    how3Title: "وزّعوا المهام وتابعوا التقدم",
    how3Desc: "أضيفوا المهام وحدّدوا لكل منها مسؤولاً وموعداً، وانقلوها من «قيد الانتظار» إلى «مكتمل».",
    featTitle: "ماذا يمكنك أن تفعل بإنجاز؟",
    featDesc: "هذه لقطات حقيقية من التطبيق.",
    f1Label: "المهام",
    f1Title: "كل المهام أمامك، في لوحة أو جدول أو تقويم",
    f1Desc: "اعرف في لحظة ما المطلوب، ومن يعمل عليه، وما الذي تأخر.",
    f1B1: "ثلاثة أعمدة واضحة: قيد الانتظار، وجاري العمل، ومكتمل",
    f1B2: "تقويم شهري، واسحب المهمة إلى يوم آخر لتغيير موعدها",
    f1B3: "المهام المتأخرة تظهر باللون الأحمر",
    f1B4: "بحث وفلترة حسب الشخص والأولوية",
    f1ImgAlt: "تقويم المهام في إنجاز يعرض مواعيد التسليم خلال الشهر",
    f2Label: "الذكاء الاصطناعي",
    f2Title: "مساعد ذكي يخطط معك",
    f2Desc: "اكتب هدفك بكلماتك، فيقترح المساعد مهاماً مرتبة حسب الأولوية تضيفها إلى اللوحة بضغطة واحدة.",
    f2B1: "يعرف تفاصيل مشروعك ومهامه وأعضاءه",
    f2B2: "يقسّم أي مهمة كبيرة إلى خطوات صغيرة",
    f2B3: "يقرأ الصور وملفات PDF وWord وExcel",
    f2B4: "مجاني ولا يحتاج إلى أي إعداد",
    f2ImgAlt: "المساعد الذكي في إنجاز يقسّم إطلاق المتجر إلى ثلاث مهام قابلة للإضافة",
    f3Label: "العمل الجماعي",
    f3Title: "الفريق كله على نفس الصفحة",
    f3Desc: "ناقشوا العمل داخل كل مهمة، واعرفوا ما تغيّر دون أن تسألوا.",
    f3B1: "تعليقات على المهام، واكتب @ لتنبيه زميل",
    f3B2: "خطوات داخل كل مهمة مع نسبة الإنجاز",
    f3B3: "سجل يوضح من أضاف ومن عدّل ومن أنهى",
    f3B4: "ملخص يومي بمهام اليوم والمتأخرة",
    f3ImgAlt: "مهمة في إنجاز تعرض خطوات العمل والتعليقات بين أعضاء الفريق",
    moreTitle: "وأيضاً",
    m1Title: "على الجوال والكمبيوتر",
    m1Desc: "يعمل من المتصفح، ويمكن تثبيته كتطبيق.",
    m2Title: "عربي وإنجليزي",
    m2Desc: "الواجهة مصممة للعربية، والتبديل بضغطة.",
    m3Title: "مشاريعك خاصة",
    m3Desc: "لا يرى المشروع إلا أعضاؤه.",
    m4Title: "تحديث فوري",
    m4Desc: "أي تعديل يظهر عند الجميع في لحظته.",
    m5Title: "إشعارات",
    m5Desc: "عندما يسند لك أحد مهمة أو يذكرك.",
    m6Title: "مجاني ومفتوح المصدر",
    m6Desc: "بلا اشتراك، والكود متاح على GitHub.",
    whoTitle: "لمن إنجاز؟",
    who1Title: "مشاريع التخرج والفرق الطلابية",
    who1Desc: "كل واحد يعرف مهامه، والكل يرى التقدم قبل موعد التسليم.",
    who2Title: "فرق البرمجة والمنتجات",
    who2Desc: "رتّبوا الأولويات وقسّموا كل ميزة إلى مهام.",
    who3Title: "الوكالات وفرق التسويق",
    who3Desc: "أرسل للعميل رابطاً يفتح مشروعه فقط.",
    who4Title: "المستقلون",
    who4Desc: "نظّم مهامك ومواعيدك في مكان واحد.",
    faqEyebrow: "الأسئلة الشائعة",
    faqTitle: "أسئلة يسألها الناس عادةً",
    ctaTitle: "ابدأ أول مشروع الآن",
    ctaDesc: "مجاني، بدون تثبيت، ولا يحتاج إلى بطاقة ائتمان.",
    footerNote: "إنجاز — تطبيق مجاني ومفتوح المصدر لإدارة مشاريع الفرق.",
    footerBy: "من تطوير",
    footerLaunch: "افتح التطبيق",
    footerFaq: "الأسئلة الشائعة",
    footerTop: "العودة للأعلى",
    faq1Q: "ما هو إنجاز؟",
    faq1A: "إنجاز تطبيق ويب مجاني لإدارة مشاريع الفرق باللغتين العربية والإنجليزية. تضيف فيه المهام وتوزّعها على الفريق، ويرى الجميع التحديثات في نفس اللحظة، ومعه مساعد ذكي يحوّل الأهداف الكبيرة إلى مهام صغيرة.",
    faq2Q: "هل إنجاز مجاني؟",
    faq2A: "نعم. استخدام إنجاز مجاني بالكامل، بلا اشتراك ولا بطاقة ائتمان، وكوده مفتوح المصدر ومنشور على GitHub.",
    faq3Q: "هل يدعم إنجاز اللغة العربية؟",
    faq3A: "نعم. إنجاز مصمم للعربية أولاً، والواجهة كلها من اليمين إلى اليسار، ويمكنك التبديل إلى الإنجليزية بضغطة واحدة.",
    faq4Q: "كيف أضيف فريقي إلى مشروع؟",
    faq4A: "لكل مشروع كود خاص (مثل PRJ-7KQ2-MX9D-4HTA) ورابط مشاركة. أرسل أيّاً منهما لزملائك، ومن ينضم يرى المشروع وكل تحديثاته فوراً.",
    faq5Q: "هل أحتاج إلى إنشاء حساب؟",
    faq5A: "لا. يمكنك البدء كزائر باسمك فقط، أو تسجيل الدخول بحساب Google أو Discord أو GitHub. وإن سجّلت لاحقاً تبقى مشاريعك معك.",
    faq6Q: "كيف يعمل الذكاء الاصطناعي في إنجاز؟",
    faq6A: "في التطبيق مساعد ذكي يعرف تفاصيل مشروعك. اكتب له هدفك فيقترح مهاماً مرتبة حسب الأولوية تضيفها بضغطة، ويقسّم أي مهمة إلى خطوات، ويقرأ الصور وملفات PDF وWord وExcel. وهو مجاني ولا يحتاج إلى أي إعداد.",
    faq7Q: "هل بيانات مشاريعي آمنة وخاصة؟",
    faq7A: "نعم. لا يرى المشروع إلا أعضاؤه، والحماية مطبّقة على الخادم نفسه وليس في المتصفح فقط. وأكواد المشاريع عشوائية فلا يمكن تخمينها.",
    faq8Q: "هل يعمل إنجاز على الجوال؟",
    faq8A: "نعم. الصفحة تعمل على أي جوال، ويمكنك تثبيت إنجاز كتطبيق على الجوال أو الكمبيوتر، وتصفّح آخر بياناتك حتى بدون إنترنت.",
    faq9Q: "من طوّر إنجاز؟",
    faq9A: "طوّره Omariooo، والكود متاح للجميع على GitHub."
  },
  en: {
    pageTitle: "Enjaz | Free AI-powered team project management in Arabic & English",
    brandName: "Enjaz",
    brandSub: "Team project management",
    navHow: "How it works",
    navFeatures: "Features",
    navWho: "Who it’s for",
    navFaq: "FAQ",
    startFree: "Start for free",
    heroPill: "Free · No install · Arabic & English",
    heroTitle1: "Track your team’s tasks",
    heroTitle2: "in one place",
    heroDesc: "Create a project, invite your team with a code, and share tasks on a board everyone sees in real time. An AI assistant turns any big goal into small tasks.",
    heroSecondary: "See how it works",
    heroNote: "No sign-up needed: type your name and create your first project in a minute.",
    heroImgAlt: "Screenshot of Enjaz: a task board for an online store launch with three columns and a daily summary",
    howTitle: "How does it work?",
    howDesc: "Three steps, nothing to set up.",
    how1Title: "Create a project",
    how1Desc: "Type your name to start as a guest, or sign in with Google, Discord or GitHub, then create a project in seconds.",
    how2Title: "Invite your team",
    how2Desc: "Send the project code or link to your teammates and they join right away. Nobody else can see the project.",
    how3Title: "Share tasks, track progress",
    how3Desc: "Add tasks with an owner and a due date, then move them from “To do” to “Done”.",
    featTitle: "What can you do with Enjaz?",
    featDesc: "These are real screenshots from the app.",
    f1Label: "Tasks",
    f1Title: "All your tasks in a board, a table or a calendar",
    f1Desc: "See at a glance what needs doing, who’s on it, and what’s late.",
    f1B1: "Three clear columns: To do, In progress and Done",
    f1B2: "A monthly calendar; drag a task to another day to reschedule",
    f1B3: "Late tasks show up in red",
    f1B4: "Search and filter by person and priority",
    f1ImgAlt: "The Enjaz task calendar showing due dates for the month",
    f2Label: "AI",
    f2Title: "An AI assistant that plans with you",
    f2Desc: "Describe your goal in your own words, and the assistant suggests prioritized tasks you add to the board in one click.",
    f2B1: "Knows your project, its tasks and its members",
    f2B2: "Splits any big task into small steps",
    f2B3: "Reads images and PDF, Word and Excel files",
    f2B4: "Free, with nothing to set up",
    f2ImgAlt: "The Enjaz AI assistant splitting a store launch into three tasks ready to add",
    f3Label: "Teamwork",
    f3Title: "The whole team on the same page",
    f3Desc: "Discuss work inside each task, and know what changed without asking.",
    f3B1: "Comments on tasks; type @ to notify a teammate",
    f3B2: "A checklist inside each task with its progress",
    f3B3: "A log of who added, changed and finished what",
    f3B4: "A daily summary of today’s and late tasks",
    f3ImgAlt: "A task in Enjaz showing its checklist and comments between teammates",
    moreTitle: "Also included",
    m1Title: "On phone and computer",
    m1Desc: "Works in the browser and can be installed as an app.",
    m2Title: "Arabic and English",
    m2Desc: "Designed for Arabic; switch language in one click.",
    m3Title: "Private projects",
    m3Desc: "Only members can see a project.",
    m4Title: "Live updates",
    m4Desc: "Every change shows up for everyone instantly.",
    m5Title: "Notifications",
    m5Desc: "When someone assigns or mentions you.",
    m6Title: "Free and open source",
    m6Desc: "No subscription; the code is on GitHub.",
    whoTitle: "Who is Enjaz for?",
    who1Title: "Students and graduation projects",
    who1Desc: "Everyone knows their tasks and sees progress before the deadline.",
    who2Title: "Software and product teams",
    who2Desc: "Set priorities and split each feature into tasks.",
    who3Title: "Agencies and marketing teams",
    who3Desc: "Send a client a link to just their project.",
    who4Title: "Freelancers",
    who4Desc: "Keep your tasks and deadlines in one place.",
    faqEyebrow: "FAQ",
    faqTitle: "Questions people usually ask",
    ctaTitle: "Start your first project now",
    ctaDesc: "Free, no install, no credit card.",
    footerNote: "Enjaz — a free, open-source team project manager.",
    footerBy: "Built by",
    footerLaunch: "Open the app",
    footerFaq: "FAQ",
    footerTop: "Back to top",
    faq1Q: "What is Enjaz?",
    faq1A: "Enjaz is a free web app for managing team projects in Arabic and English. You add tasks and assign them to your team, everyone sees updates the moment they happen, and an AI assistant turns big goals into small tasks.",
    faq2Q: "Is Enjaz free?",
    faq2A: "Yes. Enjaz is completely free, with no subscription and no credit card, and its source code is open and published on GitHub.",
    faq3Q: "Does Enjaz support Arabic?",
    faq3A: "Yes. Enjaz is built Arabic-first with a fully right-to-left interface, and you can switch to English in one click.",
    faq4Q: "How do I add my team to a project?",
    faq4A: "Every project has its own code (like PRJ-7KQ2-MX9D-4HTA) and a share link. Send either one to your teammates; anyone who joins sees the project and every update right away.",
    faq5Q: "Do I need to create an account?",
    faq5A: "No. You can start as a guest with just your name, or sign in with Google, Discord or GitHub. If you sign in later, your projects stay with you.",
    faq6Q: "How does the AI work in Enjaz?",
    faq6A: "The app has an AI assistant that knows your project. Describe your goal and it suggests tasks ordered by priority that you add in one click; it also splits any task into steps and reads images and PDF, Word and Excel files. It’s free and needs no setup.",
    faq7Q: "Is my project data safe and private?",
    faq7A: "Yes. Only members can see a project, and that rule is enforced on the server, not just in the browser. Project codes are random, so they can’t be guessed.",
    faq8Q: "Does Enjaz work on mobile?",
    faq8A: "Yes. It works on any phone, and you can install Enjaz as an app on your phone or computer and browse your latest data even without internet.",
    faq9Q: "Who built Enjaz?",
    faq9A: "Enjaz was built by Omariooo, and its code is open to everyone on GitHub."
  }
};

let currentLang = localStorage.getItem('enjaz_lang') === 'en' ? 'en' : 'ar';

/**
 * Switches the page language and direction: translates every [data-i18n]
 * element, image alt text ([data-i18n-alt]) and swaps screenshots to the
 * matching language ([data-src-ar] / [data-src-en]).
 *
 * @param {'ar'|'en'} lang
 */
function applyHomeLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'ar';
  try { localStorage.setItem('enjaz_lang', currentLang); } catch { /* ignore */ }
  const html = document.documentElement;
  html.lang = currentLang;
  html.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  const dict = HOME_I18N[currentLang];
  document.title = dict.pageTitle;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = dict[el.getAttribute('data-i18n')];
    if (value !== undefined) el.textContent = value;
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const value = dict[el.getAttribute('data-i18n-alt')];
    if (value !== undefined) el.alt = value;
  });
  document.querySelectorAll('img[data-src-ar]').forEach((img) => {
    const src = img.getAttribute(currentLang === 'en' ? 'data-src-en' : 'data-src-ar');
    if (src && img.getAttribute('src') !== src) img.setAttribute('src', src);
  });
  const label = document.getElementById('langToggleLabel');
  if (label) label.textContent = currentLang === 'ar' ? 'EN' : 'AR';
}

/** Toggles between Arabic and English. */
function toggleHomeLanguage() {
  applyHomeLanguage(currentLang === 'ar' ? 'en' : 'ar');
}

/**
 * Opens or closes the mobile navigation menu.
 *
 * @param {boolean} [forceState]
 */
function toggleMobileNav(forceState) {
  const menu = document.getElementById('mobileNavMenu');
  const btn = document.getElementById('mobileNavBtn');
  if (!menu || !btn) return;
  const open = typeof forceState === 'boolean' ? forceState : menu.classList.contains('hidden');
  menu.classList.toggle('hidden', !open);
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
}

/**
 * Retries a screenshot once if it failed to load (e.g. a dropped connection
 * while the site was updating), instead of leaving a broken image.
 *
 * @param {HTMLImageElement} img
 */
function retryImageOnce(img) {
  if (img.dataset.retried) return;
  img.dataset.retried = '1';
  setTimeout(() => {
    const src = img.getAttribute('src');
    img.setAttribute('src', src + (src.includes('?') ? '&' : '?') + 'retry=1');
  }, 800);
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('main img').forEach((img) => {
    img.addEventListener('error', () => retryImageOnce(img));
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) retryImageOnce(img);
  });
  if (currentLang !== 'ar') applyHomeLanguage(currentLang);
  else {
    const label = document.getElementById('langToggleLabel');
    if (label) label.textContent = 'EN';
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggleMobileNav(false);
  });
});
