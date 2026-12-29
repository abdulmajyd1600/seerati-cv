(() => {
  const STORAGE_KEY = 'seerati_cv_builder_v1';

  const ACCENTS = {
    navy: { main: '#1e3a5f', tint: '#f0f4f9' },
    emerald: { main: '#0f5c4a', tint: '#edf6f3' },
    charcoal: { main: '#1f2937', tint: '#f3f4f6' },
    burgundy: { main: '#6b2737', tint: '#f8f0f2' },
    royal: { main: '#1d4ed8', tint: '#eff6ff' }
  };

  const I18N = {
    ar: {
      appTitle: 'سيرتي — صانع السيرة الذاتية',
      appSubtitle: 'احترافي · عربي وإنجليزي · PDF فوري بدون تسجيل',
      switchLang: 'English',
      saved: 'محفوظ تلقائياً',
      copyText: 'نسخ كنص',
      downloadPdf: 'تحميل PDF',
      tabEdit: 'تعديل البيانات',
      tabPreview: 'معاينة السيرة',
      templateLabel: 'القالب',
      tplClassic: 'كلاسيكي ATS',
      tplModern: 'عصري جانبي',
      tplMinimal: 'بسيط أنيق',
      loadSample: 'تعبئة مثال جاهز',
      exportBackup: 'حفظ نسخة JSON',
      importBackup: 'استيراد JSON',
      clearAll: 'مسح الكل',
      secPersonal: 'البيانات',
      secSummary: 'النبذة',
      secExperience: 'الخبرات',
      secEducation: 'التعليم',
      secSkills: 'المهارات',
      secProjects: 'المشاريع والشهادات',
      livePreview: 'معاينة A4 مباشرة',
      cvDirLabel: 'اتجاه السيرة:',
      privacyNote: 'جميع بياناتك تُحفظ محلياً في متصفحك فقط ولا تُرسل لأي خادم.',
      printTip: 'للحصول على أفضل PDF: اختر «حفظ بتنسيق PDF» وأوقف الرؤوس والتذييلات في نافذة الطباعة.',
      next: 'التالي',
      prev: 'السابق',
      addExp: '+ إضافة خبرة عملية',
      addEdu: '+ إضافة مؤهل تعليمي',
      addLang: '+ إضافة لغة',
      addProject: '+ إضافة مشروع أو شهادة',
      remove: 'حذف',
      moveUp: 'أعلى',
      moveDown: 'أسفل',
      personalTitle: 'المعلومات الشخصية والتواصل',
      fullName: 'الاسم الكامل',
      jobTitle: 'المسمى الوظيفي',
      email: 'البريد الإلكتروني',
      phone: 'رقم الجوال',
      location: 'المدينة والدولة',
      website: 'رابط LinkedIn أو معرض الأعمال',
      photoLabel: 'صورة شخصية (اختيارية)',
      photoHint: 'تظهر في القالب الكلاسيكي والعصري. يفضّل تركها فارغة لبعض أنظمة ATS.',
      uploadPhoto: 'رفع صورة',
      removePhoto: 'إزالة',
      summaryTitle: 'الملخص المهني',
      summaryHint: 'اكتب 2 إلى 4 أسطر تلخص خبرتك وأبرز إنجازاتك والهدف الوظيفي.',
      summaryLabel: 'نبذة عنك',
      summaryPlaceholder: 'مثال: مطوّر برمجيات بخبرة 4 سنوات في بناء تطبيقات ويب سريعة وقابلة للتوسع...',
      expTitle: 'الخبرات العملية',
      expHint: 'ابدأ بالأحدث. اكتب كل إنجاز في سطر مستقل ليظهر كنقاط مرتبة في السيرة.',
      role: 'المسمى الوظيفي',
      company: 'اسم الشركة / الجهة',
      period: 'الفترة الزمنية',
      periodPlaceholder: 'مثال: 2023 – الآن',
      city: 'الموقع',
      details: 'أبرز المهام والإنجازات (كل نقطة في سطر)',
      eduTitle: 'التعليم والمؤهلات',
      degree: 'الدرجة العلمية والتخصص',
      institution: 'الجامعة / المعهد',
      gradYear: 'سنة التخرج / الفترة',
      gpa: 'المعدل أو التقدير (اختياري)',
      skillsTitle: 'المهارات واللغات',
      skillsHint: 'أضف المهارات التقنية والشخصية المناسبة للوظيفة المستهدفة.',
      skillInputPlaceholder: 'اكتب مهارة ثم اضغط إضافة (مثل: إدارة المشاريع)',
      addSkill: 'إضافة',
      languagesSub: 'اللغات',
      langName: 'اللغة',
      langLevel: 'المستوى',
      projectsTitle: 'المشاريع والشهادات',
      projectsHint: 'أضف أبرز مشاريعك أو شهاداتك الاحترافية أو دوراتك المعتمدة.',
      itemType: 'النوع',
      typeProject: 'مشروع',
      typeCert: 'شهادة / دورة',
      projectName: 'اسم المشروع أو الشهادة',
      projectOrg: 'الجهة المانحة أو التقنية المستخدمة',
      projectDate: 'التاريخ',
      projectDesc: 'وصف مختصر أو رابط',
      emptyPreviewTitle: 'ابدأ بكتابة بياناتك لتظهر سيرتك هنا فوراً',
      emptyPreviewSub: 'يمكنك أيضاً الضغط على «تعبئة مثال جاهز» لتجربة القوالب مباشرة.',
      completion: 'اكتمال البيانات',
      copiedToast: 'تم نسخ السيرة الذاتية كنص جاهز للاستخدام',
      sampleToast: 'تم تحميل مثال احترافي — عدّله بمعلوماتك',
      clearConfirm: 'هل تريد مسح جميع البيانات الحالية؟ لا يمكن التراجع عن ذلك.',
      clearedToast: 'تم مسح جميع البيانات',
      importSuccess: 'تم استيراد النسخة الاحتياطية بنجاح',
      importError: 'تعذر قراءة الملف. تأكد أنه ملف JSON صالح.',
      exportToast: 'تم حفظ ملف النسخة الاحتياطية JSON',
      photoError: 'الرجاء اختيار صورة بحجم أقل من 2 ميجابايت.'
    },
    en: {
      appTitle: 'Seerati — CV Builder',
      appSubtitle: 'Clean · Arabic & English · Instant A4 PDF, no sign-up',
      switchLang: 'العربية',
      saved: 'Auto-saved',
      copyText: 'Copy Text',
      downloadPdf: 'Download PDF',
      tabEdit: 'Edit Details',
      tabPreview: 'Preview CV',
      templateLabel: 'Template',
      tplClassic: 'Classic ATS',
      tplModern: 'Modern Side',
      tplMinimal: 'Minimal',
      loadSample: 'Load Sample',
      exportBackup: 'Export JSON',
      importBackup: 'Import JSON',
      clearAll: 'Clear All',
      secPersonal: 'Personal',
      secSummary: 'Summary',
      secExperience: 'Experience',
      secEducation: 'Education',
      secSkills: 'Skills',
      secProjects: 'Projects & Certs',
      livePreview: 'Live A4 Preview',
      cvDirLabel: 'CV Direction:',
      privacyNote: 'All your data stays locally in your browser and is never uploaded.',
      printTip: 'For the cleanest PDF: choose "Save as PDF" and disable headers & footers in print options.',
      next: 'Next',
      prev: 'Previous',
      addExp: '+ Add Experience',
      addEdu: '+ Add Education',
      addLang: '+ Add Language',
      addProject: '+ Add Project or Certification',
      remove: 'Delete',
      moveUp: 'Up',
      moveDown: 'Down',
      personalTitle: 'Personal & Contact Details',
      fullName: 'Full Name',
      jobTitle: 'Professional Title',
      email: 'Email Address',
      phone: 'Phone Number',
      location: 'City & Country',
      website: 'LinkedIn or Portfolio URL',
      photoLabel: 'Profile Photo (optional)',
      photoHint: 'Shown on Classic and Modern layouts. Omit for strict ATS submissions.',
      uploadPhoto: 'Upload Photo',
      removePhoto: 'Remove',
      summaryTitle: 'Professional Summary',
      summaryHint: 'Write 2–4 concise lines highlighting your experience, impact, and goal.',
      summaryLabel: 'About You',
      summaryPlaceholder: 'Example: Software engineer with 4+ years building fast, scalable web applications...',
      expTitle: 'Work Experience',
      expHint: 'Start with your most recent role. Put each achievement on its own line.',
      role: 'Job Title',
      company: 'Company / Organization',
      period: 'Dates',
      periodPlaceholder: 'e.g. 2023 – Present',
      city: 'Location',
      details: 'Key Achievements (one bullet per line)',
      eduTitle: 'Education',
      degree: 'Degree & Major',
      institution: 'University / Institute',
      gradYear: 'Dates / Graduation Year',
      gpa: 'GPA or Honors (optional)',
      skillsTitle: 'Skills & Languages',
      skillsHint: 'Include relevant technical and soft skills tailored to the role.',
      skillInputPlaceholder: 'Type a skill and click Add (e.g. Project Management)',
      addSkill: 'Add',
      languagesSub: 'Languages',
      langName: 'Language',
      langLevel: 'Proficiency',
      projectsTitle: 'Projects & Certifications',
      projectsHint: 'Highlight notable projects, licenses, or accredited courses.',
      itemType: 'Type',
      typeProject: 'Project',
      typeCert: 'Certification',
      projectName: 'Title',
      projectOrg: 'Issuer / Tech Stack',
      projectDate: 'Date',
      projectDesc: 'Brief description or link',
      emptyPreviewTitle: 'Start typing to see your CV live here',
      emptyPreviewSub: 'Or click "Load Sample" to preview all three templates right away.',
      completion: 'Profile completeness',
      copiedToast: 'CV copied as clean ATS-friendly text',
      sampleToast: 'Sample CV loaded — customize it with your details',
      clearConfirm: 'Clear all current CV data? This cannot be undone.',
      clearedToast: 'All data cleared',
      importSuccess: 'Backup imported successfully',
      importError: 'Could not read file. Please select a valid JSON backup.',
      exportToast: 'JSON backup downloaded',
      photoError: 'Please choose an image smaller than 2 MB.'
    }
  };

  const CV_HEADINGS = {
    rtl: {
      summary: 'الملخص المهني',
      experience: 'الخبرات العملية',
      education: 'التعليم والمؤهلات',
      skills: 'المهارات',
      languages: 'اللغات',
      projects: 'المشاريع والشهادات',
      contact: 'بيانات التواصل',
      projectTag: 'مشروع',
      certTag: 'شهادة'
    },
    ltr: {
      summary: 'Professional Summary',
      experience: 'Work Experience',
      education: 'Education',
      skills: 'Skills',
      languages: 'Languages',
      projects: 'Projects & Certifications',
      contact: 'Contact',
      projectTag: 'Project',
      certTag: 'Certification'
    }
  };

  const SAMPLE_DATA = {
    ar: {
      personal: {
        name: 'عبدالله العتيبي',
        title: 'أخصائي تطوير أعمال وتحليل بيانات',
        email: 'abdullah.otaibi@example.com',
        phone: '+966 50 000 0000',
        location: 'الرياض، المملكة العربية السعودية',
        website: 'linkedin.com/in/abdullah-example',
        photo: ''
      },
      summary: 'متخصص في تطوير الأعمال وتحليل البيانات بخبرة 5 سنوات في قيادة نمو المبيعات وبناء لوحات متابعة الأداء للقطاعين التقني والتجاري. أركز على تحويل البيانات إلى قرارات عملية ترفع الكفاءة التشغيلية والعائد على الاستثمار.',
      experiences: [
        {
          role: 'أخصائي أول تطوير أعمال',
          company: 'شركة آفاق الحلول الرقمية',
          period: '2023 – الآن',
          city: 'الرياض',
          details: 'زيادة إيرادات الشراكات الاستراتيجية بنسبة 38% خلال عام واحد.\nبناء لوحات مؤشرات أداء (KPIs) شهرية اختصرت وقت إعداد التقارير بنسبة 50%.\nقيادة التفاوض وإغلاق أكثر من 18 عقداً مع عملاء من قطاع الأعمال.'
        },
        {
          role: 'محلل بيانات عمليات',
          company: 'مجموعة المدار للتجارة',
          period: '2020 – 2023',
          city: 'جدة',
          details: 'تحليل بيانات المبيعات والمخزون لأكثر من 12 فرعاً وتقليل الهدر بنسبة 19%.\nأتمتة تقارير المبيعات الأسبوعية باستخدام Excel وPower BI وSQL.'
        }
      ],
      educations: [
        {
          degree: 'بكالوريوس نظم المعلومات الإدارية',
          institution: 'جامعة الملك سعود',
          period: '2016 – 2020',
          gpa: 'المعدل: 4.52 من 5.00 (مرتبة الشرف)'
        }
      ],
      skills: ['تحليل البيانات', 'Power BI', 'Excel المتقدم', 'SQL', 'تطوير الأعمال', 'إدارة المشاريع', 'التفاوض', 'بناء التقارير'],
      languages: [
        { name: 'العربية', level: 'اللغة الأم' },
        { name: 'الإنجليزية', level: 'ممتاز (عمل احترافي)' }
      ],
      projects: [
        {
          type: 'cert',
          name: 'شهادة PMP لإدارة المشاريع الاحترافية',
          org: 'PMI',
          date: '2024',
          desc: 'تطبيق منهجيات التخطيط وإدارة المخاطر وأصحاب المصلحة في المشاريع الرقمية.'
        },
        {
          type: 'project',
          name: 'لوحة تحكم ذكية لتحليل المبيعات الشهرية',
          org: 'Power BI · SQL',
          date: '2023',
          desc: 'توحيد مصادر بيانات المبيعات وإظهار تنبيهات الأداء اليومية للإدارة التنفيذية.'
        }
      ]
    },
    en: {
      personal: {
        name: 'Abdullah Al-Otaibi',
        title: 'Business Development & Data Analyst',
        email: 'abdullah.otaibi@example.com',
        phone: '+966 50 000 0000',
        location: 'Riyadh, Saudi Arabia',
        website: 'linkedin.com/in/abdullah-example',
        photo: ''
      },
      summary: 'Results-driven Business Development & Data Analyst with 5+ years of experience driving revenue growth and building KPI dashboards across tech and retail sectors. Skilled at turning raw data into actionable commercial decisions.',
      experiences: [
        {
          role: 'Senior Business Development Specialist',
          company: 'Afaq Digital Solutions',
          period: '2023 – Present',
          city: 'Riyadh',
          details: 'Grew strategic partnership revenue by 38% YoY across key enterprise accounts.\nBuilt automated monthly KPI dashboards, cutting executive reporting time by 50%.\nNegotiated and closed 18+ B2B service agreements.'
        },
        {
          role: 'Operations Data Analyst',
          company: 'Al-Madar Retail Group',
          period: '2020 – 2023',
          city: 'Jeddah',
          details: 'Analyzed sales and inventory patterns across 12+ branches, lowering waste by 19%.\nAutomated weekly performance reports with SQL, Power BI, and advanced Excel.'
        }
      ],
      educations: [
        {
          degree: 'B.Sc. in Management Information Systems',
          institution: 'King Saud University',
          period: '2016 – 2020',
          gpa: 'GPA: 4.52 / 5.00 (Honors)'
        }
      ],
      skills: ['Data Analysis', 'Power BI', 'Advanced Excel', 'SQL', 'Business Development', 'Project Management', 'Stakeholder Relations', 'Reporting'],
      languages: [
        { name: 'Arabic', level: 'Native' },
        { name: 'English', level: 'Fluent (Professional)' }
      ],
      projects: [
        {
          type: 'cert',
          name: 'Project Management Professional (PMP)',
          org: 'PMI',
          date: '2024',
          desc: 'Applied structured planning, risk management, and delivery tracking across digital initiatives.'
        },
        {
          type: 'project',
          name: 'Executive Sales Intelligence Dashboard',
          org: 'Power BI · SQL',
          date: '2023',
          desc: 'Unified multi-branch sales pipelines with daily performance alerts for leadership.'
        }
      ]
    }
  };

  function createEmptyState() {
    return {
      uiLang: 'ar',
      cvDir: 'rtl',
      template: 'classic',
      accent: 'navy',
      activeSection: 'personal',
      data: structuredCloneSafe(SAMPLE_DATA.ar)
    };
  }

  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyState();
      const parsed = JSON.parse(raw);
      const base = createEmptyState();
      return {
        ...base,
        ...parsed,
        data: {
          ...base.data,
          ...(parsed.data || {}),
          personal: {
            ...base.data.personal,
            ...((parsed.data && parsed.data.personal) || {})
          }
        }
      };
    } catch {
      return createEmptyState();
    }
  }

  let state = loadState();
  let saveTimer = null;

  const SECTION_ORDER = ['personal', 'summary', 'experience', 'education', 'skills', 'projects'];

  const el = {
    workspace: document.getElementById('workspace'),
    editorPanel: document.getElementById('editor-panel'),
    cvPaper: document.getElementById('cv-paper'),
    paperStage: document.getElementById('paper-stage'),
    scaleBox: document.getElementById('cv-scale-box'),
    saveStatus: document.getElementById('save-status'),
    completionText: document.getElementById('completion-text'),
    langToggleBtn: document.getElementById('lang-toggle-btn'),
    langToggleLabel: document.getElementById('lang-toggle-label'),
    appTitle: document.getElementById('app-title'),
    appSubtitle: document.getElementById('app-subtitle'),
    copyTextBtn: document.getElementById('copy-text-btn'),
    downloadPdfBtn: document.getElementById('download-pdf-btn'),
    loadSampleBtn: document.getElementById('load-sample-btn'),
    exportJsonBtn: document.getElementById('export-json-btn'),
    importJsonInput: document.getElementById('import-json-input'),
    resetAllBtn: document.getElementById('reset-all-btn'),
    cvDirAr: document.getElementById('cv-dir-ar'),
    cvDirEn: document.getElementById('cv-dir-en'),
    mobileEditorBtn: document.getElementById('mobile-editor-btn'),
    mobilePreviewBtn: document.getElementById('mobile-preview-btn'),
    toast: document.getElementById('toast')
  };

  function t(key) {
    return (I18N[state.uiLang] && I18N[state.uiLang][key]) || key;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('show');
    }, 2600);
  }

  function persistState() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        el.saveStatus.textContent = t('saved');
      } catch {
        // Ignore quota errors cleanly
      }
    }, 180);
  }

  function applyThemeAndLang() {
    const isAr = state.uiLang === 'ar';
    document.documentElement.lang = state.uiLang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';

    el.appTitle.textContent = t('appTitle');
    el.appSubtitle.textContent = t('appSubtitle');
    el.langToggleLabel.textContent = t('switchLang');
    el.saveStatus.textContent = t('saved');

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (I18N[state.uiLang][key]) {
        node.textContent = I18N[state.uiLang][key];
      }
    });

    const accent = ACCENTS[state.accent] || ACCENTS.navy;
    document.documentElement.style.setProperty('--cv-accent', accent.main);
    document.documentElement.style.setProperty('--cv-accent-tint', accent.tint);

    document.querySelectorAll('#template-pills .template-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.template === state.template);
    });

    document.querySelectorAll('#accent-swatches .swatch').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.accent === state.accent);
    });

    document.querySelectorAll('#section-tabs .section-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.section === state.activeSection);
    });

    el.cvDirAr.classList.toggle('active', state.cvDir === 'rtl');
    el.cvDirEn.classList.toggle('active', state.cvDir === 'ltr');
  }

  function computeCompleteness() {
    const d = state.data;
    const checks = [
      Boolean(d.personal.name.trim()),
      Boolean(d.personal.title.trim()),
      Boolean(d.personal.email.trim() || d.personal.phone.trim()),
      Boolean(d.summary.trim()),
      d.experiences.some((x) => x.role.trim() || x.company.trim()),
      d.educations.some((x) => x.degree.trim() || x.institution.trim()),
      d.skills.length > 0
    ];
    const done = checks.filter(Boolean).length;
    return Math.round((done / checks.length) * 100);
  }

  function stepNavHtml() {
    const idx = SECTION_ORDER.indexOf(state.activeSection);
    const prevBtn = idx > 0
      ? `<button type="button" class="btn btn-sm" data-step="${SECTION_ORDER[idx - 1]}">${t('prev')}</button>`
      : '<span></span>';
    const nextBtn = idx < SECTION_ORDER.length - 1
      ? `<button type="button" class="btn btn-sm btn-primary" data-step="${SECTION_ORDER[idx + 1]}">${t('next')}</button>`
      : `<button type="button" class="btn btn-sm btn-primary" id="panel-download-btn">${t('downloadPdf')}</button>`;
    return `<div class="panel-footer">${prevBtn}${nextBtn}</div>`;
  }

  function renderEditor() {
    const s = state.activeSection;
    const d = state.data;
    let html = '';

    if (s === 'personal') {
      html = `
        <h2 class="panel-title">${t('personalTitle')}</h2>
        <div class="field-grid">
          <div class="field field-full">
            <label for="f-name">${t('fullName')}</label>
            <input id="f-name" type="text" data-personal="name" value="${escapeHtml(d.personal.name)}" />
          </div>
          <div class="field field-full">
            <label for="f-title">${t('jobTitle')}</label>
            <input id="f-title" type="text" data-personal="title" value="${escapeHtml(d.personal.title)}" />
          </div>
          <div class="field">
            <label for="f-email">${t('email')}</label>
            <input id="f-email" type="email" data-personal="email" value="${escapeHtml(d.personal.email)}" dir="ltr" />
          </div>
          <div class="field">
            <label for="f-phone">${t('phone')}</label>
            <input id="f-phone" type="tel" data-personal="phone" value="${escapeHtml(d.personal.phone)}" dir="ltr" />
          </div>
          <div class="field">
            <label for="f-location">${t('location')}</label>
            <input id="f-location" type="text" data-personal="location" value="${escapeHtml(d.personal.location)}" />
          </div>
          <div class="field">
            <label for="f-website">${t('website')}</label>
            <input id="f-website" type="text" data-personal="website" value="${escapeHtml(d.personal.website)}" dir="ltr" />
          </div>
          <div class="field field-full">
            <label>${t('photoLabel')}</label>
            <div class="photo-row">
              <div class="photo-thumb">
                ${d.personal.photo ? `<img src="${d.personal.photo}" alt="" />` : '<span>+</span>'}
              </div>
              <div class="photo-actions">
                <div class="photo-btns">
                  <label class="btn btn-sm" for="photo-upload-input">${t('uploadPhoto')}</label>
                  <input id="photo-upload-input" type="file" accept="image/*" class="sr-only" />
                  ${d.personal.photo ? `<button type="button" id="remove-photo-btn" class="btn btn-sm btn-danger">${t('removePhoto')}</button>` : ''}
                </div>
                <small>${t('photoHint')}</small>
              </div>
            </div>
          </div>
        </div>
        ${stepNavHtml()}
      `;
    } else if (s === 'summary') {
      html = `
        <h2 class="panel-title">${t('summaryTitle')}</h2>
        <p class="panel-hint">${t('summaryHint')}</p>
        <div class="field">
          <label for="f-summary">${t('summaryLabel')}</label>
          <textarea id="f-summary" rows="6" placeholder="${escapeHtml(t('summaryPlaceholder'))}">${escapeHtml(d.summary)}</textarea>
        </div>
        ${stepNavHtml()}
      `;
    } else if (s === 'experience') {
      html = `
        <h2 class="panel-title">${t('expTitle')}</h2>
        <p class="panel-hint">${t('expHint')}</p>
        <div class="items-stack">
          ${d.experiences.map((item, i) => `
            <div class="item-box">
              <div class="item-head">
                <strong>${escapeHtml(item.role || item.company || `#${i + 1}`)}</strong>
                <div class="item-head-actions">
                  ${i > 0 ? `<button type="button" class="btn btn-sm btn-ghost" data-move="experiences:${i}:-1" title="${t('moveUp')}">↑</button>` : ''}
                  ${i < d.experiences.length - 1 ? `<button type="button" class="btn btn-sm btn-ghost" data-move="experiences:${i}:1" title="${t('moveDown')}">↓</button>` : ''}
                  <button type="button" class="btn btn-danger" data-remove="experiences:${i}">${t('remove')}</button>
                </div>
              </div>
              <div class="field-grid">
                <div class="field">
                  <label>${t('role')}</label>
                  <input type="text" data-list="experiences:${i}:role" value="${escapeHtml(item.role)}" />
                </div>
                <div class="field">
                  <label>${t('company')}</label>
                  <input type="text" data-list="experiences:${i}:company" value="${escapeHtml(item.company)}" />
                </div>
                <div class="field">
                  <label>${t('period')}</label>
                  <input type="text" data-list="experiences:${i}:period" value="${escapeHtml(item.period)}" placeholder="${escapeHtml(t('periodPlaceholder'))}" />
                </div>
                <div class="field">
                  <label>${t('city')}</label>
                  <input type="text" data-list="experiences:${i}:city" value="${escapeHtml(item.city)}" />
                </div>
                <div class="field field-full">
                  <label>${t('details')}</label>
                  <textarea rows="4" data-list="experiences:${i}:details">${escapeHtml(item.details)}</textarea>
                </div>
              </div>
            </div>
          `).join('')}
          <button type="button" class="btn add-btn" id="add-exp-btn">${t('addExp')}</button>
        </div>
        ${stepNavHtml()}
      `;
    } else if (s === 'education') {
      html = `
        <h2 class="panel-title">${t('eduTitle')}</h2>
        <div class="items-stack">
          ${d.educations.map((item, i) => `
            <div class="item-box">
              <div class="item-head">
                <strong>${escapeHtml(item.degree || item.institution || `#${i + 1}`)}</strong>
                <button type="button" class="btn btn-danger" data-remove="educations:${i}">${t('remove')}</button>
              </div>
              <div class="field-grid">
                <div class="field field-full">
                  <label>${t('degree')}</label>
                  <input type="text" data-list="educations:${i}:degree" value="${escapeHtml(item.degree)}" />
                </div>
                <div class="field">
                  <label>${t('institution')}</label>
                  <input type="text" data-list="educations:${i}:institution" value="${escapeHtml(item.institution)}" />
                </div>
                <div class="field">
                  <label>${t('gradYear')}</label>
                  <input type="text" data-list="educations:${i}:period" value="${escapeHtml(item.period)}" />
                </div>
                <div class="field field-full">
                  <label>${t('gpa')}</label>
                  <input type="text" data-list="educations:${i}:gpa" value="${escapeHtml(item.gpa)}" />
                </div>
              </div>
            </div>
          `).join('')}
          <button type="button" class="btn add-btn" id="add-edu-btn">${t('addEdu')}</button>
        </div>
        ${stepNavHtml()}
      `;
    } else if (s === 'skills') {
      html = `
        <h2 class="panel-title">${t('skillsTitle')}</h2>
        <p class="panel-hint">${t('skillsHint')}</p>
        <div class="tag-input-row">
          <input id="skill-input" type="text" placeholder="${escapeHtml(t('skillInputPlaceholder'))}" />
          <button id="add-skill-btn" type="button" class="btn btn-primary">${t('addSkill')}</button>
        </div>
        <div class="tag-list">
          ${d.skills.map((skill, i) => `
            <span class="tag-chip">
              <span>${escapeHtml(skill)}</span>
              <button type="button" data-remove-skill="${i}" aria-label="Remove">×</button>
            </span>
          `).join('')}
        </div>

        <h3 class="panel-title" style="margin-top:22px;">${t('languagesSub')}</h3>
        <div class="items-stack">
          ${d.languages.map((item, i) => `
            <div class="item-box">
              <div class="item-head">
                <strong>${escapeHtml(item.name || `#${i + 1}`)}</strong>
                <button type="button" class="btn btn-danger" data-remove="languages:${i}">${t('remove')}</button>
              </div>
              <div class="field-grid">
                <div class="field">
                  <label>${t('langName')}</label>
                  <input type="text" data-list="languages:${i}:name" value="${escapeHtml(item.name)}" />
                </div>
                <div class="field">
                  <label>${t('langLevel')}</label>
                  <input type="text" data-list="languages:${i}:level" value="${escapeHtml(item.level)}" />
                </div>
              </div>
            </div>
          `).join('')}
          <button type="button" class="btn add-btn" id="add-lang-btn">${t('addLang')}</button>
        </div>
        ${stepNavHtml()}
      `;
    } else if (s === 'projects') {
      html = `
        <h2 class="panel-title">${t('projectsTitle')}</h2>
        <p class="panel-hint">${t('projectsHint')}</p>
        <div class="items-stack">
          ${d.projects.map((item, i) => `
            <div class="item-box">
              <div class="item-head">
                <strong>${escapeHtml(item.name || `#${i + 1}`)}</strong>
                <button type="button" class="btn btn-danger" data-remove="projects:${i}">${t('remove')}</button>
              </div>
              <div class="field-grid">
                <div class="field">
                  <label>${t('itemType')}</label>
                  <select data-list="projects:${i}:type">
                    <option value="cert" ${item.type === 'cert' ? 'selected' : ''}>${t('typeCert')}</option>
                    <option value="project" ${item.type === 'project' ? 'selected' : ''}>${t('typeProject')}</option>
                  </select>
                </div>
                <div class="field">
                  <label>${t('projectDate')}</label>
                  <input type="text" data-list="projects:${i}:date" value="${escapeHtml(item.date)}" />
                </div>
                <div class="field field-full">
                  <label>${t('projectName')}</label>
                  <input type="text" data-list="projects:${i}:name" value="${escapeHtml(item.name)}" />
                </div>
                <div class="field field-full">
                  <label>${t('projectOrg')}</label>
                  <input type="text" data-list="projects:${i}:org" value="${escapeHtml(item.org)}" />
                </div>
                <div class="field field-full">
                  <label>${t('projectDesc')}</label>
                  <textarea rows="2" data-list="projects:${i}:desc">${escapeHtml(item.desc)}</textarea>
                </div>
              </div>
            </div>
          `).join('')}
          <button type="button" class="btn add-btn" id="add-project-btn">${t('addProject')}</button>
        </div>
        ${stepNavHtml()}
      `;
    }

    el.editorPanel.innerHTML = html;
    bindEditorEvents();
  }

  function bindEditorEvents() {
    el.editorPanel.querySelectorAll('[data-personal]').forEach((input) => {
      input.addEventListener('input', () => {
        state.data.personal[input.dataset.personal] = input.value;
        persistState();
        renderPreview();
      });
    });

    const summaryEl = el.editorPanel.querySelector('#f-summary');
    if (summaryEl) {
      summaryEl.addEventListener('input', () => {
        state.data.summary = summaryEl.value;
        persistState();
        renderPreview();
      });
    }

    el.editorPanel.querySelectorAll('[data-list]').forEach((input) => {
      const evt = input.tagName === 'SELECT' ? 'change' : 'input';
      input.addEventListener(evt, () => {
        const [listName, idxStr, field] = input.dataset.list.split(':');
        const idx = Number(idxStr);
        if (state.data[listName] && state.data[listName][idx]) {
          state.data[listName][idx][field] = input.value;
          persistState();
          renderPreview();
          const box = input.closest('.item-box');
          if (box && (field === 'role' || field === 'degree' || field === 'name')) {
            const strong = box.querySelector('.item-head strong');
            if (strong) strong.textContent = input.value || `#${idx + 1}`;
          }
        }
      });
    });

    el.editorPanel.querySelectorAll('[data-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [listName, idxStr] = btn.dataset.remove.split(':');
        state.data[listName].splice(Number(idxStr), 1);
        persistState();
        renderEditor();
        renderPreview();
      });
    });

    el.editorPanel.querySelectorAll('[data-move]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [listName, idxStr, deltaStr] = btn.dataset.move.split(':');
        const idx = Number(idxStr);
        const nextIdx = idx + Number(deltaStr);
        const arr = state.data[listName];
        if (nextIdx >= 0 && nextIdx < arr.length) {
          [arr[idx], arr[nextIdx]] = [arr[nextIdx], arr[idx]];
          persistState();
          renderEditor();
          renderPreview();
        }
      });
    });

    const addExpBtn = el.editorPanel.querySelector('#add-exp-btn');
    if (addExpBtn) {
      addExpBtn.addEventListener('click', () => {
        state.data.experiences.unshift({ role: '', company: '', period: '', city: '', details: '' });
        persistState();
        renderEditor();
        renderPreview();
      });
    }

    const addEduBtn = el.editorPanel.querySelector('#add-edu-btn');
    if (addEduBtn) {
      addEduBtn.addEventListener('click', () => {
        state.data.educations.unshift({ degree: '', institution: '', period: '', gpa: '' });
        persistState();
        renderEditor();
        renderPreview();
      });
    }

    const addLangBtn = el.editorPanel.querySelector('#add-lang-btn');
    if (addLangBtn) {
      addLangBtn.addEventListener('click', () => {
        state.data.languages.push({ name: '', level: '' });
        persistState();
        renderEditor();
        renderPreview();
      });
    }

    const addProjectBtn = el.editorPanel.querySelector('#add-project-btn');
    if (addProjectBtn) {
      addProjectBtn.addEventListener('click', () => {
        state.data.projects.unshift({ type: 'project', name: '', org: '', date: '', desc: '' });
        persistState();
        renderEditor();
        renderPreview();
      });
    }

    const skillInput = el.editorPanel.querySelector('#skill-input');
    const addSkillBtn = el.editorPanel.querySelector('#add-skill-btn');
    const addSkill = () => {
      if (!skillInput) return;
      const val = skillInput.value.trim();
      if (!val) return;
      val.split(/[،,]/).map((x) => x.trim()).filter(Boolean).forEach((s) => {
        if (!state.data.skills.includes(s)) state.data.skills.push(s);
      });
      skillInput.value = '';
      persistState();
      renderEditor();
      renderPreview();
    };
    if (addSkillBtn) addSkillBtn.addEventListener('click', addSkill);
    if (skillInput) {
      skillInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          addSkill();
        }
      });
    }

    el.editorPanel.querySelectorAll('[data-remove-skill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.data.skills.splice(Number(btn.dataset.removeSkill), 1);
        persistState();
        renderEditor();
        renderPreview();
      });
    });

    const photoInput = el.editorPanel.querySelector('#photo-upload-input');
    if (photoInput) {
      photoInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if (file.size > 2 * 1024 * 1024) {
          showToast(t('photoError'));
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          state.data.personal.photo = String(reader.result || '');
          persistState();
          renderEditor();
          renderPreview();
        };
        reader.readAsDataURL(file);
      });
    }

    const removePhotoBtn = el.editorPanel.querySelector('#remove-photo-btn');
    if (removePhotoBtn) {
      removePhotoBtn.addEventListener('click', () => {
        state.data.personal.photo = '';
        persistState();
        renderEditor();
        renderPreview();
      });
    }

    el.editorPanel.querySelectorAll('[data-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeSection = btn.dataset.step;
        persistState();
        applyThemeAndLang();
        renderEditor();
      });
    });

    const panelDownloadBtn = el.editorPanel.querySelector('#panel-download-btn');
    if (panelDownloadBtn) {
      panelDownloadBtn.addEventListener('click', () => triggerPrint());
    }
  }

  function renderBullets(text) {
    const lines = String(text || '').split(/\r?\n/).map((l) => l.replace(/^[•\-\*]\s*/, '').trim()).filter(Boolean);
    if (!lines.length) return '';
    if (lines.length === 1) return `<p class="cv-entry-plain">${escapeHtml(lines[0])}</p>`;
    return `<ul class="cv-entry-desc">${lines.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}</ul>`;
  }

  function contactIcon(kind) {
    if (kind === 'email') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>';
    if (kind === 'phone') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.07 9.81 19.79 19.79 0 0 1 1 4.18 2 2 0 0 1 3 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
    if (kind === 'location') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>';
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
  }

  function renderContactItems(p) {
    const items = [];
    if (p.email.trim()) items.push(`<span class="cv-contact-item">${contactIcon('email')}<span dir="ltr">${escapeHtml(p.email)}</span></span>`);
    if (p.phone.trim()) items.push(`<span class="cv-contact-item">${contactIcon('phone')}<span dir="ltr">${escapeHtml(p.phone)}</span></span>`);
    if (p.location.trim()) items.push(`<span class="cv-contact-item">${contactIcon('location')}<span>${escapeHtml(p.location)}</span></span>`);
    if (p.website.trim()) items.push(`<span class="cv-contact-item">${contactIcon('link')}<span dir="ltr">${escapeHtml(p.website)}</span></span>`);
    return items.join('');
  }

  function renderPreview() {
    const d = state.data;
    const p = d.personal;
    const h = CV_HEADINGS[state.cvDir] || CV_HEADINGS.rtl;
    const pct = computeCompleteness();
    el.completionText.textContent = `· ${t('completion')}: ${pct}%`;

    el.cvPaper.setAttribute('dir', state.cvDir);
    el.cvPaper.className = `cv-paper tpl-${state.template}`;

    const hasAnyContent = Boolean(
      p.name.trim() || p.title.trim() || d.summary.trim() ||
      d.experiences.some((x) => x.role.trim() || x.company.trim()) ||
      d.educations.some((x) => x.degree.trim() || x.institution.trim()) ||
      d.skills.length
    );

    if (!hasAnyContent) {
      el.cvPaper.innerHTML = `
        <div class="cv-empty-hint">
          <h2 style="margin:0 0 8px;color:#111827;">${escapeHtml(t('emptyPreviewTitle'))}</h2>
          <p style="margin:0;">${escapeHtml(t('emptyPreviewSub'))}</p>
        </div>
      `;
      fitPaperScale();
      return;
    }

    const expItems = d.experiences.filter((x) => x.role.trim() || x.company.trim() || x.details.trim());
    const eduItems = d.educations.filter((x) => x.degree.trim() || x.institution.trim());
    const langItems = d.languages.filter((x) => x.name.trim());
    const projItems = d.projects.filter((x) => x.name.trim() || x.desc.trim());

    const expHtml = expItems.map((x) => `
      <div class="cv-entry">
        <div class="cv-entry-top">
          <h3 class="cv-entry-title">${escapeHtml(x.role)}</h3>
          <span class="cv-entry-date">${escapeHtml(x.period)}</span>
        </div>
        ${(x.company || x.city) ? `<div class="cv-entry-sub">${escapeHtml([x.company, x.city].filter(Boolean).join(' · '))}</div>` : ''}
        ${renderBullets(x.details)}
      </div>
    `).join('');

    const eduHtml = eduItems.map((x) => `
      <div class="cv-entry">
        <div class="cv-entry-top">
          <h3 class="cv-entry-title">${escapeHtml(x.degree)}</h3>
          <span class="cv-entry-date">${escapeHtml(x.period)}</span>
        </div>
        ${x.institution ? `<div class="cv-entry-sub">${escapeHtml(x.institution)}</div>` : ''}
        ${x.gpa ? `<p class="cv-entry-plain">${escapeHtml(x.gpa)}</p>` : ''}
      </div>
    `).join('');

    const projHtml = projItems.map((x) => `
      <div class="cv-entry">
        <div class="cv-entry-top">
          <h3 class="cv-entry-title">${escapeHtml(x.name)}</h3>
          <span class="cv-entry-date">${escapeHtml(x.date)}</span>
        </div>
        <div class="cv-entry-sub">${escapeHtml([x.type === 'cert' ? h.certTag : h.projectTag, x.org].filter(Boolean).join(' · '))}</div>
        ${x.desc ? `<p class="cv-entry-plain">${escapeHtml(x.desc)}</p>` : ''}
      </div>
    `).join('');

    const skillsHtml = d.skills.map((s) => `<span class="cv-skill-pill">${escapeHtml(s)}</span>`).join('');
    const langsHtml = langItems.map((l) => `
      <div class="cv-lang-row">
        <strong>${escapeHtml(l.name)}</strong>
        <span class="cv-lang-level">${escapeHtml(l.level)}</span>
      </div>
    `).join('');

    if (state.template === 'modern') {
      el.cvPaper.innerHTML = `
        <aside class="cv-sidebar">
          ${p.photo ? `<img class="cv-photo" src="${p.photo}" alt="${escapeHtml(p.name)}" />` : ''}
          ${renderContactItems(p) ? `<div><h2 class="cv-side-title">${h.contact}</h2><div class="cv-contact-list">${renderContactItems(p)}</div></div>` : ''}
          ${d.skills.length ? `<div><h2 class="cv-side-title">${h.skills}</h2><div class="cv-skills">${skillsHtml}</div></div>` : ''}
          ${langItems.length ? `<div><h2 class="cv-side-title">${h.languages}</h2>${langsHtml}</div>` : ''}
        </aside>
        <div class="cv-main">
          <header class="cv-header-main">
            <h2 class="cv-name">${escapeHtml(p.name)}</h2>
            ${p.title ? `<p class="cv-role">${escapeHtml(p.title)}</p>` : ''}
          </header>
          ${d.summary.trim() ? `<section class="cv-section"><h2 class="cv-section-title">${h.summary}</h2><p class="cv-summary">${escapeHtml(d.summary)}</p></section>` : ''}
          ${expItems.length ? `<section class="cv-section"><h2 class="cv-section-title">${h.experience}</h2>${expHtml}</section>` : ''}
          ${eduItems.length ? `<section class="cv-section"><h2 class="cv-section-title">${h.education}</h2>${eduHtml}</section>` : ''}
          ${projItems.length ? `<section class="cv-section"><h2 class="cv-section-title">${h.projects}</h2>${projHtml}</section>` : ''}
        </div>
      `;
    } else if (state.template === 'minimal') {
      el.cvPaper.innerHTML = `
        <header class="cv-header">
          <div>
            <h2 class="cv-name">${escapeHtml(p.name)}</h2>
            ${p.title ? `<p class="cv-role">${escapeHtml(p.title)}</p>` : ''}
            <div class="cv-contact-list">${renderContactItems(p)}</div>
          </div>
          ${p.photo ? `<img class="cv-photo" src="${p.photo}" alt="${escapeHtml(p.name)}" />` : ''}
        </header>
        ${d.summary.trim() ? `<section class="cv-section"><h2 class="cv-section-title">${h.summary}</h2><div><p class="cv-summary">${escapeHtml(d.summary)}</p></div></section>` : ''}
        ${expItems.length ? `<section class="cv-section"><h2 class="cv-section-title">${h.experience}</h2><div>${expHtml}</div></section>` : ''}
        ${eduItems.length ? `<section class="cv-section"><h2 class="cv-section-title">${h.education}</h2><div>${eduHtml}</div></section>` : ''}
        ${d.skills.length ? `<section class="cv-section"><h2 class="cv-section-title">${h.skills}</h2><div class="cv-skills">${skillsHtml}</div></section>` : ''}
        ${langItems.length ? `<section class="cv-section"><h2 class="cv-section-title">${h.languages}</h2><div>${langsHtml}</div></section>` : ''}
        ${projItems.length ? `<section class="cv-section"><h2 class="cv-section-title">${h.projects}</h2><div>${projHtml}</div></section>` : ''}
      `;
    } else {
      el.cvPaper.innerHTML = `
        <header class="cv-header">
          <div style="min-width:0;flex:1;">
            <h2 class="cv-name">${escapeHtml(p.name)}</h2>
            ${p.title ? `<p class="cv-role">${escapeHtml(p.title)}</p>` : ''}
            <div class="cv-contact-list">${renderContactItems(p)}</div>
          </div>
          ${p.photo ? `<img class="cv-photo" src="${p.photo}" alt="${escapeHtml(p.name)}" />` : ''}
        </header>
        ${d.summary.trim() ? `<section class="cv-section"><h2 class="cv-section-title">${h.summary}</h2><p class="cv-summary">${escapeHtml(d.summary)}</p></section>` : ''}
        ${expItems.length ? `<section class="cv-section"><h2 class="cv-section-title">${h.experience}</h2>${expHtml}</section>` : ''}
        ${eduItems.length ? `<section class="cv-section"><h2 class="cv-section-title">${h.education}</h2>${eduHtml}</section>` : ''}
        ${(d.skills.length || langItems.length) ? `
          <section class="cv-section cv-two-meta">
            ${d.skills.length ? `<div><h2 class="cv-section-title">${h.skills}</h2><div class="cv-skills">${skillsHtml}</div></div>` : ''}
            ${langItems.length ? `<div><h2 class="cv-section-title">${h.languages}</h2>${langsHtml}</div>` : ''}
          </section>
        ` : ''}
        ${projItems.length ? `<section class="cv-section"><h2 class="cv-section-title">${h.projects}</h2>${projHtml}</section>` : ''}
      `;
    }

    fitPaperScale();
  }

  function fitPaperScale() {
    if (!el.paperStage || !el.cvPaper || !el.scaleBox) return;
    const isPrinting = window.matchMedia && window.matchMedia('print').matches;
    if (isPrinting) return;
    const stageWidth = el.paperStage.clientWidth - 28;
    const paperWidthPx = 793.7; // 210mm at 96dpi
    const scale = stageWidth > 0 && stageWidth < paperWidthPx ? Math.max(0.42, stageWidth / paperWidthPx) : 1;
    el.cvPaper.style.transform = scale < 1 ? `scale(${scale})` : 'none';
    const rawHeight = el.cvPaper.offsetHeight || 1122;
    el.scaleBox.style.height = scale < 1 ? `${Math.ceil(rawHeight * scale)}px` : 'auto';
  }

  function buildPlainText() {
    const d = state.data;
    const p = d.personal;
    const h = CV_HEADINGS[state.cvDir] || CV_HEADINGS.rtl;
    const lines = [];
    if (p.name) lines.push(p.name);
    if (p.title) lines.push(p.title);
    const contacts = [p.email, p.phone, p.location, p.website].filter(Boolean).join(' | ');
    if (contacts) lines.push(contacts);
    lines.push('');

    if (d.summary.trim()) {
      lines.push(h.summary, d.summary.trim(), '');
    }
    if (d.experiences.length) {
      lines.push(h.experience);
      d.experiences.forEach((x) => {
        if (!x.role && !x.company) return;
        lines.push(`${x.role}${x.company ? ' - ' + x.company : ''}${x.period ? ' (' + x.period + ')' : ''}`);
        String(x.details || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean).forEach((l) => lines.push(`- ${l.replace(/^[•\-\*]\s*/, '')}`));
        lines.push('');
      });
    }
    if (d.educations.length) {
      lines.push(h.education);
      d.educations.forEach((x) => {
        if (!x.degree && !x.institution) return;
        lines.push(`${x.degree}${x.institution ? ' - ' + x.institution : ''}${x.period ? ' (' + x.period + ')' : ''}`);
        if (x.gpa) lines.push(x.gpa);
      });
      lines.push('');
    }
    if (d.skills.length) {
      lines.push(h.skills, d.skills.join(' · '), '');
    }
    if (d.languages.length) {
      lines.push(h.languages);
      d.languages.forEach((l) => {
        if (l.name) lines.push(`- ${l.name}${l.level ? ': ' + l.level : ''}`);
      });
      lines.push('');
    }
    if (d.projects.length) {
      lines.push(h.projects);
      d.projects.forEach((x) => {
        if (!x.name) return;
        lines.push(`${x.name}${x.org ? ' - ' + x.org : ''}${x.date ? ' (' + x.date + ')' : ''}`);
        if (x.desc) lines.push(x.desc);
      });
    }
    return lines.join('\n').trim();
  }

  function triggerPrint() {
    const prevTitle = document.title;
    const safeName = (state.data.personal.name || 'CV').trim().replace(/\s+/g, '_');
    document.title = `${safeName}_CV`;
    // On mobile, ensure preview is visible while printing
    const prevTransform = el.cvPaper.style.transform;
    el.cvPaper.style.transform = 'none';
    window.print();
    setTimeout(() => {
      document.title = prevTitle;
      el.cvPaper.style.transform = prevTransform;
      fitPaperScale();
    }, 300);
  }

  // Global Controls
  el.langToggleBtn.addEventListener('click', () => {
    const prevLang = state.uiLang;
    const nextLang = prevLang === 'ar' ? 'en' : 'ar';
    const isUntouchedSample =
      JSON.stringify(state.data) === JSON.stringify(SAMPLE_DATA[prevLang]);
    state.uiLang = nextLang;
    state.cvDir = nextLang === 'ar' ? 'rtl' : 'ltr';
    if (isUntouchedSample) {
      state.data = structuredCloneSafe(SAMPLE_DATA[nextLang]);
    }
    persistState();
    applyThemeAndLang();
    renderEditor();
    renderPreview();
  });

  el.cvDirAr.addEventListener('click', () => {
    state.cvDir = 'rtl';
    persistState();
    applyThemeAndLang();
    renderPreview();
  });

  el.cvDirEn.addEventListener('click', () => {
    state.cvDir = 'ltr';
    persistState();
    applyThemeAndLang();
    renderPreview();
  });

  document.querySelectorAll('#template-pills .template-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.template = btn.dataset.template;
      persistState();
      applyThemeAndLang();
      renderPreview();
    });
  });

  document.querySelectorAll('#accent-swatches .swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.accent = btn.dataset.accent;
      persistState();
      applyThemeAndLang();
      renderPreview();
    });
  });

  document.querySelectorAll('#section-tabs .section-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeSection = btn.dataset.section;
      persistState();
      applyThemeAndLang();
      renderEditor();
    });
  });

  el.downloadPdfBtn.addEventListener('click', triggerPrint);

  el.copyTextBtn.addEventListener('click', async () => {
    const txt = buildPlainText();
    try {
      await navigator.clipboard.writeText(txt);
      showToast(t('copiedToast'));
    } catch {
      const ta = document.createElement('textarea');
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(t('copiedToast'));
    }
  });

  el.loadSampleBtn.addEventListener('click', () => {
    const target = state.cvDir === 'rtl' ? 'ar' : 'en';
    state.data = structuredCloneSafe(SAMPLE_DATA[target]);
    persistState();
    renderEditor();
    renderPreview();
    showToast(t('sampleToast'));
  });

  el.exportJsonBtn.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state.data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(state.data.personal.name || 'cv').trim().replace(/\s+/g, '_')}_backup.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(t('exportToast'));
  });

  el.importJsonInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (!parsed || typeof parsed !== 'object' || !parsed.personal) {
          throw new Error('Invalid');
        }
        state.data = {
          personal: { name: '', title: '', email: '', phone: '', location: '', website: '', photo: '', ...parsed.personal },
          summary: String(parsed.summary || ''),
          experiences: Array.isArray(parsed.experiences) ? parsed.experiences : [],
          educations: Array.isArray(parsed.educations) ? parsed.educations : [],
          skills: Array.isArray(parsed.skills) ? parsed.skills : [],
          languages: Array.isArray(parsed.languages) ? parsed.languages : [],
          projects: Array.isArray(parsed.projects) ? parsed.projects : []
        };
        persistState();
        renderEditor();
        renderPreview();
        showToast(t('importSuccess'));
      } catch {
        showToast(t('importError'));
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  el.resetAllBtn.addEventListener('click', () => {
    if (!confirm(t('clearConfirm'))) return;
    state.data = {
      personal: { name: '', title: '', email: '', phone: '', location: '', website: '', photo: '' },
      summary: '',
      experiences: [],
      educations: [],
      skills: [],
      languages: [],
      projects: []
    };
    persistState();
    renderEditor();
    renderPreview();
    showToast(t('clearedToast'));
  });

  el.mobileEditorBtn.addEventListener('click', () => {
    el.workspace.dataset.mobileView = 'editor';
    el.mobileEditorBtn.classList.add('active');
    el.mobileEditorBtn.setAttribute('aria-selected', 'true');
    el.mobilePreviewBtn.classList.remove('active');
    el.mobilePreviewBtn.setAttribute('aria-selected', 'false');
  });

  el.mobilePreviewBtn.addEventListener('click', () => {
    el.workspace.dataset.mobileView = 'preview';
    el.mobilePreviewBtn.classList.add('active');
    el.mobilePreviewBtn.setAttribute('aria-selected', 'true');
    el.mobileEditorBtn.classList.remove('active');
    el.mobileEditorBtn.setAttribute('aria-selected', 'false');
    requestAnimationFrame(fitPaperScale);
  });

  window.addEventListener('resize', fitPaperScale);

  // Initial render
  applyThemeAndLang();
  renderEditor();
  renderPreview();
})();
