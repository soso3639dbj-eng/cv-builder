const fields = [
  { inputId: "fullName", previewId: "previewName", fallbackAr: "الاسم الكامل", fallbackFr: "Nom complet" },
  { inputId: "jobTitle", previewId: "previewJob", fallbackAr: "المسمى الوظيفي", fallbackFr: "Poste recherché" },
  { inputId: "phone", previewId: "previewPhone", fallbackAr: "0550 00 00 00", fallbackFr: "0550 00 00 00" },
  { inputId: "email", previewId: "previewEmail", fallbackAr: "email@example.com", fallbackFr: "email@example.com" },
  { inputId: "location", previewId: "previewLocation", fallbackAr: "الجزائر", fallbackFr: "Alger" },
  { inputId: "summary", previewId: "previewSummary", fallbackAr: "اكتب نبذة مختصرة عنك لتظهر هنا...", fallbackFr: "Écrivez un bref résumé ici..." },
  { inputId: "moreInfo", previewId: "previewMoreInfo", fallbackAr: "- رخصة السياقة\n- متاح للعمل", fallbackFr: "- Permis de conduire\n- Disponible immédiatement" },
  { inputId: "experience", previewId: "previewExperience", fallbackAr: "أضف خبراتك السابقة لتظهر هنا...", fallbackFr: "Ajoutez vos expériences ici..." },
  { inputId: "education", previewId: "previewEducation", fallbackAr: "أضف شهاداتك ومسارك الدراسي...", fallbackFr: "Ajoutez votre formation et diplômes..." }
];

const skillsInput = document.getElementById("skills");
const skillsPreview = document.getElementById("previewSkills");
const languagesInput = document.getElementById("languages");
const languagesPreview = document.getElementById("previewLanguages");

const photoInput = document.getElementById("photoInput");
const previewPhoto = document.getElementById("previewPhoto");
const photoPlaceholder = document.getElementById("photoPlaceholder");

const printBtn = document.getElementById("printBtn");
const resetBtn = document.getElementById("resetBtn");
const toggleLangBtn = document.getElementById("toggleLangBtn");

const STORAGE_KEY = "cv_builder_luxury_v3";
let currentLang = "ar";
let photoDataUrl = "";

function renderList(container, rawText, emptyText) {
  container.innerHTML = "";
  const items = rawText
    .split(/[\n,،]+/)
    .map((item) => item.trim())
    .filter((item) => item.length > 0);

  if (items.length === 0) {
    const li = document.createElement("li");
    li.textContent = emptyText;
    container.appendChild(li);
    return;
  }

  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    container.appendChild(li);
  });
}

function showPhoto(dataUrl) {
  photoDataUrl = dataUrl;
  if (dataUrl) {
    previewPhoto.src = dataUrl;
    previewPhoto.style.display = "block";
    photoPlaceholder.style.display = "none";
  } else {
    previewPhoto.src = "";
    previewPhoto.style.display = "none";
    photoPlaceholder.style.display = "block";
  }
}

function saveData() {
  const data = {
    lang: currentLang,
    skills: skillsInput.value,
    languages: languagesInput.value,
    photo: photoDataUrl
  };
  fields.forEach(({ inputId }) => {
    data[inputId] = document.getElementById(inputId).value;
  });
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn("حجم الصورة كبير للحفظ التلقائي:", e);
  }
}

function updatePreview() {
  const isFr = currentLang === "fr";
  fields.forEach(({ inputId, previewId, fallbackAr, fallbackFr }) => {
    const val = document.getElementById(inputId).value.trim();
    document.getElementById(previewId).textContent = val.length > 0 ? val : (isFr ? fallbackFr : fallbackAr);
  });

  const emptySkills = isFr ? "Vos compétences ici" : "مهاراتك ستظهر هنا";
  const emptyLangs = isFr ? "Vos langues ici" : "لغاتك ستظهر هنا";

  renderList(skillsPreview, skillsInput.value, emptySkills);
  renderList(languagesPreview, languagesInput.value, emptyLangs);
  saveData();
}

function applyLanguage(lang) {
  currentLang = lang;
  const isFr = lang === "fr";

  document.documentElement.lang = isFr ? "fr" : "ar";
  document.documentElement.dir = isFr ? "ltr" : "rtl";

  document.querySelector(".app-header h1").textContent = isFr
    ? "Créateur de CV Éditorial"
    : "منشئ السيرة الذاتية (CV)";
  printBtn.textContent = isFr ? "Télécharger / Imprimer PDF" : "تحميل / طباعة PDF";
  resetBtn.textContent = isFr ? "Tout effacer" : "مسح الكل";
  document.querySelector(".form-section h2").textContent = isFr ? "Vos informations" : "أدخل معلوماتك";

  document.getElementById("labelPhoto").textContent = isFr ? "Photo personnelle (optionnel)" : "الصورة الشخصية (اختياري)";
  document.querySelector('label[for="fullName"]').textContent = isFr ? "Nom complet" : "الاسم الكامل";
  document.querySelector('label[for="jobTitle"]').textContent = isFr ? "Poste recherché" : "المسمى الوظيفي";
  document.querySelector('label[for="phone"]').textContent = isFr ? "Téléphone" : "رقم الهاتف";
  document.querySelector('label[for="email"]').textContent = isFr ? "E-mail" : "البريد الإلكتروني";
  document.querySelector('label[for="location"]').textContent = isFr ? "Adresse / Ville" : "العنوان / الولاية";
  document.querySelector('label[for="summary"]').textContent = isFr ? "À propos de moi" : "نبذة عني";
  document.querySelector('label[for="moreInfo"]').textContent = isFr ? "Plus d'informations" : "معلومات إضافية (سطر لكل معلومة)";
  document.querySelector('label[for="experience"]').textContent = isFr ? "Expérience professionnelle" : "الخبرات المهنية";
  document.querySelector('label[for="education"]').textContent = isFr ? "Données académiques" : "التعليم والشهادات";
  document.querySelector('label[for="skills"]').textContent = isFr ? "Compétences" : "المهارات (سطر لكل مهارة أو افصل بفاصلة)";
  document.querySelector('label[for="languages"]').textContent = isFr ? "Langues" : "اللغات (سطر لكل لغة أو افصل بفاصلة)";

  document.getElementById("titleSummary").textContent = isFr ? "À propos de moi" : "نبذة عني";
  document.getElementById("titleContact").textContent = isFr ? "Contact" : "التواصل";
  document.getElementById("titleMoreInfo").textContent = isFr ? "Plus d'informations" : "معلومات إضافية";
  document.getElementById("titleExperience").textContent = isFr ? "Expérience" : "الخبرات المهنية";
  document.getElementById("titleEducation").textContent = isFr ? "Formation" : "التعليم والشهادات";
  document.getElementById("titleSkills").textContent = isFr ? "Compétences" : "المهارات";
  document.getElementById("titleLanguages").textContent = isFr ? "Langues" : "اللغات";
  photoPlaceholder.textContent = isFr ? "Votre photo" : "صورة شخصية";

  updatePreview();
}

function loadSavedData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const saved = JSON.parse(raw);
      fields.forEach(({ inputId }) => {
        if (typeof saved[inputId] === "string") {
          document.getElementById(inputId).value = saved[inputId];
        }
      });
      if (typeof saved.skills === "string") skillsInput.value = saved.skills;
      if (typeof saved.languages === "string") languagesInput.value = saved.languages;
      if (saved.lang === "fr" || saved.lang === "ar") currentLang = saved.lang;
      if (typeof saved.photo === "string") showPhoto(saved.photo);
    } catch (e) {
      console.warn("تعذر قراءة البيانات المحفوظة:", e);
    }
  }
  applyLanguage(currentLang);
}

fields.forEach(({ inputId }) => {
  document.getElementById(inputId).addEventListener("input", updatePreview);
});
skillsInput.addEventListener("input", updatePreview);
languagesInput.addEventListener("input", updatePreview);

photoInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    showPhoto(e.target.result);
    saveData();
  };
  reader.readAsDataURL(file);
});

printBtn.addEventListener("click", () => {
  window.print();
});

resetBtn.addEventListener("click", () => {
  const msg = currentLang === "ar"
    ? "هل أنت متأكد من مسح جميع المعلومات؟"
    : "Voulez-vous vraiment tout effacer ?";
  if (!confirm(msg)) return;

  fields.forEach(({ inputId }) => {
    document.getElementById(inputId).value = "";
  });
  skillsInput.value = "";
  languagesInput.value = "";
  photoInput.value = "";
  showPhoto("");
  localStorage.removeItem(STORAGE_KEY);
  updatePreview();
});

toggleLangBtn.addEventListener("click", () => {
  applyLanguage(currentLang === "ar" ? "fr" : "ar");
});

loadSavedData();