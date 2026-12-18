const STORAGE_KEY = "cv_builder_dz_v2";

const i18n = {
  ar: {
    dir: "rtl",
    toggle: "Français",
    freeBadge: "مجاني 100% — تحميل PDF مباشر بلا تسجيل ولا علامة مائية",
    reset: "تفريغ",
    print: "تحميل PDF / طباعة",
    removePhoto: "حذف الصورة",
    secPersonal: "المعلومات الشخصية",
    lblPhoto: "الصورة الشخصية (أبيض وأسود تلقائياً)",
    lblName: "الاسم الكامل",
    phName: "مثال: ياسين منصور",
    lblJob: "المنصب المطلوب / التخصص",
    phJob: "مثال: مهندس إعلام آلي / طالب متربص",
    lblPhone: "رقم الهاتف",
    lblEmail: "البريد الإلكتروني",
    lblAddress: "العنوان",
    phAddress: "مثال: الجزائر العاصمة",
    lblSummary: "نبذة شخصية / الهدف المهني",
    phSummary: "فقرة قصيرة تعرّف بنفسك، مهاراتك، وما تبحث عنه...",
    secDZ: "معلومات إضافية (خاصة بالجزائر - اختياري)",
    hintDZ: "أي خانة تتركيها فارغة تختفي تلقائياً من السيرة الذاتية.",
    lblWilaya: "الولاية / البلدية",
    phWilaya: "مثال: 16 - الجزائر / الرويبة",
    lblBirth: "تاريخ ومكان الميلاد",
    phBirth: "مثال: 15/04/2001 - الجزائر",
    lblFamily: "الحالة العائلية",
    lblMilitary: "الوضعية تجاه الخدمة الوطنية",
    lblLicense: "رخصة السياقة",
    optHide: "— إخفاء —",
    optSingle: "أعزب / عزباء",
    optMarried: "متزوج / متزوجة",
    optDone: "مؤدّى",
    optExempt: "معفى",
    optDeferred: "مؤجّل",
    optNA: "غير معني",
    optLicB: "صنف B",
    optLicAB: "صنف A و B",
    optLicC: "صنف C",
    optLicD: "صنف D",
    optLicNone: "لا توجد",
    secExp: "الخبرات والتربصات (كل سطر عنصر)",
    phExp: "2025 - 2026 | متربص تطوير ويب - مؤسسة ... | إنجاز واجهة المستخدم...",
    secEdu: "التكوين والشهادات (كل سطر عنصر)",
    phEdu: "2024 - 2026 | ماستر إعلام آلي - جامعة هواري بومدين\n2021 | شهادة البكالوريا - شعبة علوم تجريبية",
    secSkills: "المهارات (مفصولة بفاصلة)",
    phSkills: "Word, Excel, HTML/CSS, العمل ضمن فريق, التنظيم",
    secLangs: "اللغات (كل سطر لغة)",
    phLangs: "العربية: اللغة الأم\nالفرنسية: جيد جداً\nالإنجليزية: متوسط",
    pContact: "التواصل",
    pDZ: "معلومات إضافية",
    pSkills: "المهارات",
    pLangs: "اللغات",
    pSummary: "نبذة شخصية",
    pExp: "الخبرات والتربصات",
    pEdu: "التكوين والشهادات",
    defName: "الاسم الكامل",
    defJob: "المنصب المطلوب",
    dzLabels: {
      wilaya: "الولاية",
      birth: "الميلاد",
      family: "الحالة العائلية",
      military: "الخدمة الوطنية",
      license: "رخصة السياقة"
    },
    confirmReset: "هل تريدين تفريغ كل الخانات النصية؟"
  },
  fr: {
    dir: "ltr",
    toggle: "العربية",
    freeBadge: "100% Gratuit — PDF direct sans inscription ni filigrane",
    reset: "Réinitialiser",
    print: "Télécharger PDF / Imprimer",
    removePhoto: "Supprimer",
    secPersonal: "Informations personnelles",
    lblPhoto: "Photo (noir et blanc automatique)",
    lblName: "Nom complet",
    phName: "Ex : Yacine Mansour",
    lblJob: "Poste recherché / Spécialité",
    phJob: "Ex : Ingénieur informatique / Stagiaire",
    lblPhone: "Téléphone",
    lblEmail: "E-mail",
    lblAddress: "Adresse",
    phAddress: "Ex : Alger",
    lblSummary: "Profil / Objectif",
    phSummary: "Courte présentation de votre parcours et de vos objectifs...",
    secDZ: "Informations complémentaires (Algérie - optionnel)",
    hintDZ: "Tout champ vide est automatiquement masqué du CV.",
    lblWilaya: "Wilaya / Commune",
    phWilaya: "Ex : 16 - Alger / Rouiba",
    lblBirth: "Date et lieu de naissance",
    phBirth: "Ex : 15/04/2001 - Alger",
    lblFamily: "Situation familiale",
    lblMilitary: "Service national",
    lblLicense: "Permis de conduire",
    optHide: "— Masquer —",
    optSingle: "Célibataire",
    optMarried: "Marié(e)",
    optDone: "Accompli",
    optExempt: "Exempté",
    optDeferred: "Sursitaire",
    optNA: "Non concerné(e)",
    optLicB: "Catégorie B",
    optLicAB: "Catégories A et B",
    optLicC: "Catégorie C",
    optLicD: "Catégorie D",
    optLicNone: "Aucun",
    secExp: "Expériences et stages (1 ligne = 1 élément)",
    phExp: "2025 - 2026 | Stagiaire Web - Entreprise ... | Création d'interface...",
    secEdu: "Formation et diplômes (1 ligne = 1 élément)",
    phEdu: "2024 - 2026 | Master Informatique - USTHB\n2021 | Baccalauréat Sciences Expérimentales",
    secSkills: "Compétences (séparées par une virgule)",
    phSkills: "Word, Excel, HTML/CSS, Travail d'équipe, Organisation",
    secLangs: "Langues (1 ligne = 1 langue)",
    phLangs: "Arabe : Langue maternelle\nFrançais : Très bien\nAnglais : Moyen",
    pContact: "Contact",
    pDZ: "Infos complémentaires",
    pSkills: "Compétences",
    pLangs: "Langues",
    pSummary: "Profil",
    pExp: "Expériences et stages",
    pEdu: "Formation",
    defName: "Nom complet",
    defJob: "Poste recherché",
    dzLabels: {
      wilaya: "Wilaya",
      birth: "Naissance",
      family: "Situation",
      military: "Service national",
      license: "Permis"
    },
    confirmReset: "Voulez-vous vider tous les champs ?"
  }
};

const fields = [
  "fullName", "jobTitle", "phone", "email", "address", "summary",
  "wilaya", "birthInfo", "familyStatus", "militaryStatus", "drivingLicense",
  "experience", "education", "skills", "languages"
];

let state = {
  lang: "ar",
  accent: "#111111",
  photo: "",
  data: {}
};

function byId(id) {
  return document.getElementById(id);
}

function setText(id, text) {
  const el = byId(id);
  if (el && text) el.textContent = text;
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved) state = { ...state, ...saved };
  } catch (e) {}
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

function applyTheme(color) {
  state.accent = color;
  document.documentElement.style.setProperty("--accent", color);
}

function applyLang() {
  const t = i18n[state.lang] || i18n.ar;
  document.documentElement.lang = state.lang;
  document.documentElement.dir = t.dir;

  setText("langToggle", t.toggle);
  setText("freeBadge", t.freeBadge);
  setText("resetBtn", t.reset);
  setText("printBtn", t.print);
  setText("removePhotoBtn", t.removePhoto);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });

  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    const key = el.getAttribute("data-i18n-ph");
    if (t[key]) el.placeholder = t[key];
  });

  render();
}

function syncInputs() {
  fields.forEach((id) => {
    const el = byId(id);
    if (el) el.value = state.data[id] || "";
  });
}

function mapSelectText(selectId, value) {
  const t = i18n[state.lang] || i18n.ar;
  const map = {
    familyStatus: { single: t.optSingle, married: t.optMarried },
    militaryStatus: { done: t.optDone, exempt: t.optExempt, deferred: t.optDeferred, na: t.optNA },
    drivingLicense: { B: t.optLicB, "A, B": t.optLicAB, C: t.optLicC, D: t.optLicD, none: t.optLicNone }
  };
  return (map[selectId] && map[selectId][value]) || "";
}

function renderListItems(container, rawText) {
  if (!container) return false;
  container.innerHTML = "";
  const lines = (rawText || "").split("\n").map((s) => s.trim()).filter(Boolean);
  lines.forEach((line) => {
    const parts = line.split("|").map((p) => p.trim());
    const item = document.createElement("div");
    item.className = "cv-item";

    if (parts.length >= 2) {
      const sub = document.createElement("div");
      sub.className = "cv-item-sub";
      sub.textContent = parts[0];
      const title = document.createElement("div");
      title.className = "cv-item-title";
      title.textContent = parts[1];
      item.appendChild(sub);
      item.appendChild(title);
      if (parts[2]) {
        const desc = document.createElement("div");
        desc.className = "cv-item-desc";
        desc.textContent = parts.slice(2).join(" | ");
        item.appendChild(desc);
      }
    } else {
      const title = document.createElement("div");
      title.className = "cv-item-title";
      title.textContent = line;
      item.appendChild(title);
    }
    container.appendChild(item);
  });
  return lines.length > 0;
}

function render() {
  const t = i18n[state.lang] || i18n.ar;
  const d = state.data || {};

  setText("previewName", (d.fullName || "").trim() || t.defName);
  setText("previewJob", (d.jobTitle || "").trim() || t.defJob);

  const photoBox = byId("previewPhotoBox");
  const photoImg = byId("previewPhoto");
  if (photoBox && photoImg) {
    if (state.photo) {
      photoImg.src = state.photo;
      photoBox.style.display = "block";
    } else {
      photoBox.style.display = "none";
    }
  }

  const contactUl = byId("previewContact");
  if (contactUl) {
    contactUl.innerHTML = "";
    [d.phone, d.email, d.address].map((v) => (v || "").trim()).filter(Boolean).forEach((val) => {
      const li = document.createElement("li");
      li.textContent = val;
      contactUl.appendChild(li);
    });
  }

  const dzUl = byId("previewDZ");
  const dzBlock = byId("dzBlock");
  if (dzUl && dzBlock) {
    dzUl.innerHTML = "";
    const dzEntries = [
      [t.dzLabels.wilaya, (d.wilaya || "").trim()],
      [t.dzLabels.birth, (d.birthInfo || "").trim()],
      [t.dzLabels.family, mapSelectText("familyStatus", d.familyStatus)],
      [t.dzLabels.military, mapSelectText("militaryStatus", d.militaryStatus)],
      [t.dzLabels.license, mapSelectText("drivingLicense", d.drivingLicense)]
    ].filter(([, v]) => Boolean(v));

    dzEntries.forEach(([label, val]) => {
      const li = document.createElement("li");
      li.innerHTML = `<strong>${label}:</strong> `;
      li.appendChild(document.createTextNode(val));
      dzUl.appendChild(li);
    });
    dzBlock.style.display = dzEntries.length ? "block" : "none";
  }

  const summaryEl = byId("previewSummary");
  const summaryBlock = byId("summaryBlock");
  if (summaryEl && summaryBlock) {
    const txt = (d.summary || "").trim();
    summaryEl.textContent = txt;
    summaryBlock.style.display = txt ? "block" : "none";
  }

  const expBlock = byId("expBlock");
  const hasExp = renderListItems(byId("previewExp"), d.experience);
  if (expBlock) expBlock.style.display = hasExp ? "block" : "none";

  const eduBlock = byId("eduBlock");
  const hasEdu = renderListItems(byId("previewEdu"), d.education);
  if (eduBlock) eduBlock.style.display = hasEdu ? "block" : "none";

  const skillsUl = byId("previewSkills");
  const skillsBlock = byId("skillsBlock");
  if (skillsUl && skillsBlock) {
    skillsUl.innerHTML = "";
    const skills = (d.skills || "").split(",").map((s) => s.trim()).filter(Boolean);
    skills.forEach((s) => {
      const li = document.createElement("li");
      li.textContent = s;
      skillsUl.appendChild(li);
    });
    skillsBlock.style.display = skills.length ? "block" : "none";
  }

  const langsUl = byId("previewLangs");
  const langsBlock = byId("langsBlock");
  if (langsUl && langsBlock) {
    langsUl.innerHTML = "";
    const langs = (d.languages || "").split("\n").map((s) => s.trim()).filter(Boolean);
    langs.forEach((l) => {
      const li = document.createElement("li");
      li.textContent = l;
      langsUl.appendChild(li);
    });
    langsBlock.style.display = langs.length ? "block" : "none";
  }
}

function init() {
  loadState();
  applyTheme(state.accent);
  syncInputs();
  applyLang();

  fields.forEach((id) => {
    const el = byId(id);
    if (!el) return;
    const handler = () => {
      state.data[id] = el.value;
      saveState();
      render();
    };
    el.addEventListener("input", handler);
    el.addEventListener("change", handler);
  });

  const langBtn = byId("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      state.lang = state.lang === "ar" ? "fr" : "ar";
      saveState();
      applyLang();
    });
  }

  document.querySelectorAll(".swatch").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyTheme(btn.dataset.color);
      saveState();
    });
  });

  const photoInput = byId("photoInput");
  if (photoInput) {
    photoInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.photo = reader.result;
        saveState();
        render();
      };
      reader.readAsDataURL(file);
    });
  }

  const removePhotoBtn = byId("removePhotoBtn");
  if (removePhotoBtn) {
    removePhotoBtn.addEventListener("click", () => {
      state.photo = "";
      if (photoInput) photoInput.value = "";
      saveState();
      render();
    });
  }

  const resetBtn = byId("resetBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      const t = i18n[state.lang] || i18n.ar;
      if (!confirm(t.confirmReset)) return;
      state.data = {};
      state.photo = "";
      if (photoInput) photoInput.value = "";
      syncInputs();
      saveState();
      render();
    });
  }

  const printBtn = byId("printBtn");
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }
}

document.addEventListener("DOMContentLoaded", init);
