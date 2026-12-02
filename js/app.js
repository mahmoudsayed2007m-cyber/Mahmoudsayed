/* =========================================================
   MAHMOUD SAYED — PORTFOLIO INTERACTIONS
   Language, theme, navigation, filters, modal and scroll effects.
   ========================================================= */

const translations = {
  en: {
    navHome:"Home", navAbout:"About", navExpertise:"Expertise", navWork:"Work", navServices:"Services", navContact:"Contact", letsTalk:"Let's talk",
    availability:"CREATIVE MINDSET · ALWAYS LEARNING", heroEyebrow:"CREATIVE DESIGNER & DIGITAL CREATOR", heroLine1:"Ideas into", heroLine2:"visual impact.",
    heroIntro:"I'm Mahmoud Sayed Abdel Karim. I explore the intersection of design, visual storytelling and digital creativity — turning thoughtful ideas into clear, memorable experiences.",
    exploreWork:"Explore my work", moreAbout:"More about me", metaDesign:"Design mindset", metaDigital:"Digital craft", metaGrowth:"Constant growth",
    noteCreative:"CREATIVE<br>BY NATURE", noteBased:"BASED IN EGYPT", scrollExplore:"SCROLL TO EXPLORE",
    stripOne:"DESIGN", stripTwo:"STORYTELLING", stripThree:"DIGITAL CREATIVITY", stripFour:"CONTINUOUS LEARNING",
    aboutLabel:"THE PERSON", aboutEyebrow:"A LITTLE INTRODUCTION", aboutTitle:"Curiosity is where<br><em>good ideas begin.</em>",
    aboutP1:"I'm Mahmoud Sayed Abdel Karim, a creative-minded learner interested in graphic design, video content and digital experiences. I enjoy exploring how visuals communicate ideas and how small details can make a meaningful difference.",
    aboutP2:"This portfolio is a growing space for my creative direction, experiments and selected work. My focus is to keep learning, improve my process and create work with clarity, purpose and personality.",
    factName:"NAME", factFocus:"CURRENT FOCUS", factFocusValue:"Design · Content · Digital", factLocation:"LOCATION", factLocationValue:"Egypt",
    expertiseEyebrow:"WHAT I'M EXPLORING", expertiseTitle:"Creative <em>toolkit.</em>", expertiseIntro:"A selection of creative fields and digital skills I am developing. The list will grow as I gain more experience.",
    skill1Title:"Graphic Design", skill1Text:"Visual composition, layouts and communication through design.", skillTag1:"VISUAL COMMUNICATION",
    skill2Title:"Brand Identity", skill2Text:"Exploring visual systems, consistency and brand expression.", skillTag2:"BRAND THINKING",
    skill3Title:"Video & Editing", skill3Text:"Shaping visual stories and editing content for digital platforms.", skillTag3:"VISUAL STORYTELLING",
    skill4Title:"Digital & Web", skill4Text:"Learning web fundamentals and building useful digital experiences.", skillTag4:"HTML · CSS · JS",
    skill5Title:"AI-assisted Creation", skill5Text:"Experimenting with AI tools as part of a thoughtful creative workflow.", skillTag5:"CREATIVE TECHNOLOGY",
    growthTitle:"Always in progress.", growthText:"New tools, new ideas and new challenges. Learning is part of the work.", connect:"Let's connect",
    workEyebrow:"SELECTED CREATIVE DIRECTIONS", workTitle:"A place for <em>good work.</em>", workIntro:"A flexible gallery for selected projects, experiments and case studies. Replace the sample cards with your real work when ready.",
    filterAll:"All work", filterDesign:"Design", filterBranding:"Branding", filterVideo:"Video", filterDigital:"Digital",
    catDesign:"GRAPHIC DESIGN", projectPoster:"Visual composition", catBrand:"BRAND IDENTITY", projectIdentity:"Identity exploration", catVideo:"VIDEO & MOTION", projectMotion:"Motion direction", catDigital:"DIGITAL DESIGN", projectDigital:"Digital experience",
    workDisclaimer:"The visuals above are editable concept placeholders, not claims of completed client projects. Add your own project images and descriptions.",
    servicesEyebrow:"HOW I CAN CONTRIBUTE", servicesTitle:"Creative work<br>with <em>intention.</em>", servicesIntro:"Areas I am building capability in and would like to explore through meaningful projects.", startConversation:"Start a conversation",
    service1Title:"Graphic & Social Design", service1Text:"Visual assets, social media layouts and promotional design.",
    service2Title:"Visual Identity Concepts", service2Text:"Exploring logo directions, colors, typography and visual consistency.",
    service3Title:"Video Content Editing", service3Text:"Editing short-form content and shaping a clear visual flow.",
    service4Title:"Creative Digital Projects", service4Text:"Learning and creating web-based and AI-assisted experiences.",
    processEyebrow:"A THOUGHTFUL APPROACH", processTitle:"From first thought<br>to <em>final detail.</em>", processIntro:"A simple process helps keep creative work focused, clear and purposeful.",
    process1Title:"Discover", process1Text:"Understand the idea, audience and purpose.", process2Title:"Explore", process2Text:"Collect references and explore visual directions.",
    process3Title:"Create", process3Text:"Build, refine and pay attention to the details.", process4Title:"Deliver", process4Text:"Present the result and learn from feedback.",
    contactEyebrow:"HAVE SOMETHING IN MIND?", contactTitle:"Let's make something<br><em>worth remembering.</em>", contactText:"For creative conversations, collaboration or opportunities, feel free to reach out.",
    whatsapp:"Message me on WhatsApp", emailMe:"Send an email", emailHint:"Replace hello@example.com with your real email address before publishing.",
    footerLine:"A growing creative portfolio by Mahmoud Sayed Abdel Karim.", backTop:"BACK TO TOP ↑", footerMade:"DESIGNED WITH CURIOSITY & PURPOSE",
    modalPlaceholder:"Concept placeholder — replace with a real case study."
  },
  ar: {
    navHome:"الرئيسية", navAbout:"نبذة عني", navExpertise:"مهاراتي", navWork:"أعمالي", navServices:"الخدمات", navContact:"تواصل", letsTalk:"لنتحدث",
    availability:"عقلية إبداعية · تعلّم مستمر", heroEyebrow:"مصمم إبداعي وصانع محتوى رقمي", heroLine1:"أحوّل الأفكار إلى", heroLine2:"تأثير بصري.",
    heroIntro:"أنا محمود سيد عبد الكريم. أهتم بالتقاء التصميم والسرد البصري والإبداع الرقمي، وأسعى لتحويل الأفكار المدروسة إلى تجارب واضحة ولا تُنسى.",
    exploreWork:"استكشف أعمالي", moreAbout:"اعرف المزيد عني", metaDesign:"تفكير تصميمي", metaDigital:"إبداع رقمي", metaGrowth:"تطور مستمر",
    noteCreative:"الإبداع<br>جزء مني", noteBased:"مقيم في مصر", scrollExplore:"اكتشف المزيد",
    stripOne:"التصميم", stripTwo:"السرد البصري", stripThree:"الإبداع الرقمي", stripFour:"التعلم المستمر",
    aboutLabel:"الشخص", aboutEyebrow:"مقدمة بسيطة", aboutTitle:"الفضول هو بداية<br><em>الأفكار الجيدة.</em>",
    aboutP1:"أنا محمود سيد عبد الكريم، مهتم بالمجالات الإبداعية، وخاصة التصميم الجرافيكي ومحتوى الفيديو والتجارب الرقمية. أستمتع باستكشاف كيفية توصيل الأفكار بصريًا، وكيف يمكن للتفاصيل الصغيرة أن تصنع فرقًا حقيقيًا.",
    aboutP2:"هذا الموقع مساحة متجددة لعرض توجهي الإبداعي وتجربتي وبعض أعمالي المختارة. أركز على التعلم المستمر وتطوير أسلوبي وصناعة أعمال واضحة وهادفة ولها شخصية مميزة.",
    factName:"الاسم", factFocus:"مجالات الاهتمام", factFocusValue:"التصميم · المحتوى · الرقمي", factLocation:"الموقع", factLocationValue:"مصر",
    expertiseEyebrow:"مجالات أعمل على تطويرها", expertiseTitle:"أدواتي <em>الإبداعية.</em>", expertiseIntro:"مجموعة من المجالات والمهارات الرقمية التي أعمل على تطويرها، وستتوسع مع اكتساب المزيد من الخبرة.",
    skill1Title:"التصميم الجرافيكي", skill1Text:"التكوين البصري وتنسيق العناصر وتوصيل الأفكار بالتصميم.", skillTag1:"التواصل البصري",
    skill2Title:"الهوية البصرية", skill2Text:"استكشاف الأنظمة البصرية والاتساق والتعبير عن العلامة التجارية.", skillTag2:"تفكير العلامات التجارية",
    skill3Title:"الفيديو والمونتاج", skill3Text:"صياغة القصص بصريًا وتحرير المحتوى للمنصات الرقمية.", skillTag3:"السرد البصري",
    skill4Title:"التقنية والويب", skill4Text:"تعلم أساسيات الويب وبناء تجارب رقمية مفيدة.", skillTag4:"HTML · CSS · JS",
    skill5Title:"الإبداع بمساعدة الذكاء الاصطناعي", skill5Text:"تجربة أدوات الذكاء الاصطناعي ضمن سير عمل إبداعي مدروس.", skillTag5:"التقنية الإبداعية",
    growthTitle:"التطور لا يتوقف.", growthText:"أدوات جديدة وأفكار وتحديات مختلفة. التعلم جزء أساسي من العمل.", connect:"تواصل معي",
    workEyebrow:"نماذج من الاتجاهات الإبداعية", workTitle:"مساحة <em>للأعمال المميزة.</em>", workIntro:"معرض مرن للمشروعات والتجارب ودراسات الحالة. استبدل النماذج الحالية بأعمالك الحقيقية عندما تصبح جاهزة.",
    filterAll:"كل الأعمال", filterDesign:"تصميم", filterBranding:"هوية بصرية", filterVideo:"فيديو", filterDigital:"رقمي",
    catDesign:"تصميم جرافيكي", projectPoster:"تكوين بصري", catBrand:"هوية بصرية", projectIdentity:"استكشاف الهوية", catVideo:"فيديو وحركة", projectMotion:"اتجاه بصري متحرك", catDigital:"تصميم رقمي", projectDigital:"تجربة رقمية",
    workDisclaimer:"التصميمات المعروضة نماذج شكلية قابلة للتعديل وليست ادعاءً بتنفيذ مشروعات لعملاء. أضف صور مشروعاتك ووصفها الحقيقي.",
    servicesEyebrow:"كيف يمكنني المساهمة", servicesTitle:"إبداع له <em>هدف.</em>", servicesIntro:"مجالات أعمل على بناء قدراتي فيها وأسعى لتطويرها من خلال مشروعات مفيدة.", startConversation:"ابدأ محادثة",
    service1Title:"التصميم الجرافيكي وتصميم السوشيال ميديا", service1Text:"تصميم العناصر البصرية ومنشورات المنصات والمواد الترويجية.",
    service2Title:"مفاهيم الهوية البصرية", service2Text:"استكشاف اتجاهات الشعارات والألوان والخطوط والاتساق البصري.",
    service3Title:"مونتاج محتوى الفيديو", service3Text:"تحرير الفيديوهات القصيرة وبناء تسلسل بصري واضح.",
    service4Title:"المشروعات الرقمية الإبداعية", service4Text:"التعلم وصناعة تجارب تعتمد على الويب وأدوات الذكاء الاصطناعي.",
    processEyebrow:"منهجية عمل مدروسة", processTitle:"من الفكرة الأولى<br>إلى <em>آخر تفصيلة.</em>", processIntro:"خطوات بسيطة تساعد على إبقاء العمل الإبداعي واضحًا ومركزًا وله هدف.",
    process1Title:"الاكتشاف", process1Text:"فهم الفكرة والجمهور والهدف.", process2Title:"الاستكشاف", process2Text:"جمع المراجع وتجربة الاتجاهات البصرية.",
    process3Title:"التنفيذ", process3Text:"البناء والتطوير والاهتمام بالتفاصيل.", process4Title:"التسليم", process4Text:"عرض النتيجة والتعلم من الملاحظات.",
    contactEyebrow:"هل لديك فكرة؟", contactTitle:"لنصنع شيئًا<br><em>يستحق التذكر.</em>", contactText:"للنقاش حول الأفكار الإبداعية أو التعاون أو الفرص، يسعدني تواصلك.",
    whatsapp:"راسلني على واتساب", emailMe:"أرسل بريدًا إلكترونيًا", emailHint:"استبدل hello@example.com ببريدك الحقيقي قبل نشر الموقع.",
    footerLine:"معرض أعمال إبداعي متجدد — محمود سيد عبد الكريم.", backTop:"العودة للأعلى ↑", footerMade:"صُنع بفضول وهدف",
    modalPlaceholder:"نموذج توضيحي — استبدله بدراسة حالة لمشروع حقيقي."
  }
};

const projectDetails = {
  poster: {
    en: { category: "GRAPHIC DESIGN", title: "Visual composition", description: "A sample visual direction exploring hierarchy, contrast, typography and composition. Replace this concept with the story, objective, process and final images of a real design project." },
    ar: { category: "تصميم جرافيكي", title: "تكوين بصري", description: "اتجاه بصري تجريبي يستكشف التسلسل البصري والتباين والخطوط والتكوين. استبدل هذا النموذج بقصة مشروع حقيقي وهدفه ومراحل تنفيذه وصوره النهائية." }
  },
  identity: {
    en: { category: "BRAND IDENTITY", title: "Identity exploration", description: "A placeholder identity study. A full case study can include the brief, audience, visual concept, logo variations, color palette, typography and real-world applications." },
    ar: { category: "هوية بصرية", title: "استكشاف الهوية", description: "نموذج تجريبي لدراسة هوية بصرية. يمكن أن تتضمن دراسة الحالة الكاملة وصف المشروع والجمهور والفكرة وتطبيقات الشعار والألوان والخطوط." }
  },
  motion: {
    en: { category: "VIDEO & MOTION", title: "Motion direction", description: "A visual placeholder for video and motion work. Add a real video thumbnail, the editing goal, your role, tools used and a link to the finished result." },
    ar: { category: "فيديو وحركة", title: "اتجاه بصري متحرك", description: "نموذج توضيحي لأعمال الفيديو والحركة. أضف صورة حقيقية للفيديو وهدف المونتاج ودورك والأدوات المستخدمة ورابط النتيجة النهائية." }
  },
  web: {
    en: { category: "DIGITAL DESIGN", title: "Digital experience", description: "A sample interface direction. A real case study should explain the problem, intended users, layout decisions, responsive behavior and final screens." },
    ar: { category: "تصميم رقمي", title: "تجربة رقمية", description: "نموذج لاتجاه تصميم واجهة رقمية. يجب أن توضح دراسة الحالة الحقيقية المشكلة والمستخدمين وقرارات التصميم واستجابة الموقع للشاشات المختلفة." }
  }
};

let currentLanguage = "en";
const languageToggle = document.getElementById("languageToggle");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const themeToggle = document.getElementById("themeToggle");
const modal = document.getElementById("projectModal");
const toast = document.getElementById("toast");

function setLanguage(language) {
  currentLanguage = language;
  const isArabic = language === "ar";
  document.documentElement.lang = language;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.body.dir = isArabic ? "rtl" : "ltr";
  languageToggle.textContent = isArabic ? "EN" : "AR";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    const value = translations[language][key];
    if (value !== undefined) element.innerHTML = value;
  });
  document.querySelector('meta[name="description"]').content = isArabic
    ? "محمود سيد عبد الكريم — مصمم إبداعي وصانع محتوى رقمي."
    : "Mahmoud Sayed Abdel Karim — Creative Designer & Digital Creator.";
  document.title = isArabic ? "محمود سيد — معرض الأعمال الإبداعي" : "Mahmoud Sayed — Creative Portfolio";
  try { localStorage.setItem("portfolio-language", language); } catch (error) {}
}

languageToggle.addEventListener("click", () => setLanguage(currentLanguage === "en" ? "ar" : "en"));

menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const light = document.body.classList.contains("light-theme");
  themeToggle.textContent = light ? "☾" : "☼";
  try { localStorage.setItem("portfolio-theme", light ? "light" : "dark"); } catch (error) {}
});

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".work-card").forEach(card => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !show);
    });
  });
});

function openProject(projectKey) {
  const project = projectDetails[projectKey];
  if (!project) return;
  const content = project[currentLanguage];
  document.getElementById("modalCategory").textContent = content.category;
  document.getElementById("modalTitle").textContent = content.title;
  document.getElementById("modalDescription").textContent = content.description;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
}
function closeProject() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
document.querySelectorAll(".work-card").forEach(card => {
  card.querySelector(".work-open").addEventListener("click", () => openProject(card.dataset.project));
});
document.getElementById("modalClose").addEventListener("click", closeProject);
modal.querySelectorAll("[data-close-modal]").forEach(el => el.addEventListener("click", closeProject));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeProject();
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

const progress = document.getElementById("scrollProgress");
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percentage = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = `${percentage}%`;
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

document.getElementById("year").textContent = new Date().getFullYear();

// Restore preferences when available.
try {
  const savedLanguage = localStorage.getItem("portfolio-language");
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedLanguage === "ar") setLanguage("ar");
  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "☾";
  }
} catch (error) {
  // The site still works if browser storage is unavailable.
}

