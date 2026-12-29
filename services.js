(() => {
  const SERVICE_COPY = {
    ar: {
      navBtn: 'الخدمات الاحترافية',
      heading: 'تحتاج سيرة ذاتية أقوى للقبول؟',
      subheading: 'الأداة مجانية بالكامل — وإذا أردت مراجعة بشرية أو إعادة كتابة متوافقة مع أنظمة التوظيف (ATS) اختر باقتك مع دفع إلكتروني آمن.',
      popularBadge: 'الأكثر طلباً',
      payNow: 'ادفع الآن',
      pendingPay: 'تفعيل الدفع قريباً',
      securityNote: 'الدفع الإلكتروني يتم عبر بوابة دفع آمنة ومشفّرة خارج الموقع — لا يتم تخزين أي بيانات بطاقات أو حسابات بنكية هنا.',
      modalTitle: 'بوابة الدفع قيد التفعيل',
      modalBody: 'هذه الباقة جاهزة للدفع الإلكتروني التلقائي (مدى، Apple Pay، Visa، Mastercard)، لكن لم يُضف رابط الدفع المباشر بعد.',
      modalHint: 'لتفعيل الاستقبال الفوري للمدفوعات، أضف رابط الدفع المستضاف داخل ملف config.js.',
      modalClose: 'إغلاق',
      contactWa: 'تواصل عبر واتساب مؤقتاً',
      contactMail: 'تواصل بالبريد الإلكتروني',
      items: {
        review: {
          title: 'مراجعة وتحسين السيرة الذاتية',
          desc: 'مثالية إذا كانت لديك سيرة ذاتية جاهزة وتريد رفع جودتها.',
          features: [
            'تدقيق لغوي وتنسيق احترافي',
            'ملاحظات واضحة للتوافق مع ATS',
            'تحسين الملخص المهني والكلمات المفتاحية',
            'تسليم التعديلات خلال 24 ساعة'
          ]
        },
        full_cv: {
          title: 'كتابة سيرة ذاتية كاملة',
          desc: 'إعادة بناء وصياغة احترافية لزيادة فرصك في المقابلات.',
          features: [
            'صياغة قوية للإنجازات والخبرات',
            'تصميم متوافق مع أنظمة التوظيف ATS',
            'نسخة بالعربية أو الإنجليزية',
            'تسليم ملف PDF جاهز + نسخة قابلة للتعديل'
          ]
        },
        bundle: {
          title: 'باقة التوظيف الشاملة',
          desc: 'تجهيز كامل للتقديم على الوظائف الكبرى والشركات.',
          features: [
            'سيرة ذاتية كاملة (عربي + إنجليزي)',
            'خطاب تغطية (Cover Letter) مخصص',
            'مراجعة وتحسين حساب LinkedIn',
            'أولوية في التنفيذ وتعديل مجاني'
          ]
        }
      }
    },
    en: {
      navBtn: 'Pro Services',
      heading: 'Want an even stronger CV?',
      subheading: 'The builder is completely free. If you want an expert human review or full ATS-ready rewrite, pick a package below with secure online checkout.',
      popularBadge: 'Most Popular',
      payNow: 'Pay Now',
      pendingPay: 'Checkout Coming Soon',
      securityNote: 'Payments are processed via an encrypted third-party checkout page — no card or bank details are stored on this site.',
      modalTitle: 'Online Checkout Setup Pending',
      modalBody: 'This package is ready for automated checkout (Mada, Apple Pay, Visa, Mastercard), but its live payment link has not been added yet.',
      modalHint: 'To activate instant payments, paste your hosted payment link inside config.js.',
      modalClose: 'Close',
      contactWa: 'Message on WhatsApp',
      contactMail: 'Send an Email',
      items: {
        review: {
          title: 'CV Review & Optimization',
          desc: 'Ideal if you already have a CV and want actionable polish.',
          features: [
            'Grammar, clarity & layout check',
            'ATS compatibility recommendations',
            'Summary & keyword improvements',
            'Delivered within 24 hours'
          ]
        },
        full_cv: {
          title: 'Full CV Rewrite',
          desc: 'Complete rewrite focused on landing more interviews.',
          features: [
            'Achievement-driven bullet points',
            'ATS-friendly professional formatting',
            'Arabic or English version',
            'Ready-to-send PDF + editable file'
          ]
        },
        bundle: {
          title: 'Complete Career Bundle',
          desc: 'Everything you need to apply with confidence.',
          features: [
            'Full CV in Arabic + English',
            'Tailored Cover Letter',
            'LinkedIn profile optimization',
            'Priority turnaround & free revision'
          ]
        }
      }
    }
  };

  function getConfig() {
    return window.SEERATI_CONFIG || {
      currency: { ar: 'ر.س', en: 'SAR' },
      paymentProviderLabel: 'مدى · Apple Pay · Visa · Mastercard',
      packages: [
        { id: 'review', price: 49, paymentUrl: '' },
        { id: 'full_cv', price: 99, featured: true, paymentUrl: '' },
        { id: 'bundle', price: 149, paymentUrl: '' }
      ],
      whatsappNumber: '',
      contactEmail: ''
    };
  }

  function getLang() {
    return document.documentElement.lang === 'en' ? 'en' : 'ar';
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function isSafeHttpsUrl(url) {
    try {
      const parsed = new URL(String(url || '').trim());
      return parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }

  function openPendingModal(pkgTitle, priceText) {
    const lang = getLang();
    const copy = SERVICE_COPY[lang];
    const cfg = getConfig();
    const modal = document.getElementById('checkout-modal');
    const body = document.getElementById('checkout-modal-body');
    if (!modal || !body) return;

    const actions = [];
    const cleanWa = String(cfg.whatsappNumber || '').replace(/[^\d]/g, '');
    if (cleanWa) {
      const msg = encodeURIComponent(
        lang === 'ar'
          ? `مرحباً، أرغب في طلب باقة "${pkgTitle}" (${priceText}).`
          : `Hi, I'd like to order the "${pkgTitle}" package (${priceText}).`
      );
      actions.push(`<a class="btn btn-primary" href="https://wa.me/${cleanWa}?text=${msg}" target="_blank" rel="noopener noreferrer">${esc(copy.contactWa)}</a>`);
    }
    if (cfg.contactEmail && String(cfg.contactEmail).includes('@')) {
      const subj = encodeURIComponent(`${pkgTitle} (${priceText})`);
      actions.push(`<a class="btn" href="mailto:${encodeURIComponent(cfg.contactEmail)}?subject=${subj}">${esc(copy.contactMail)}</a>`);
    }

    body.innerHTML = `
      <h3 class="modal-title">${esc(copy.modalTitle)}</h3>
      <p class="modal-pkg">${esc(pkgTitle)} — <strong>${esc(priceText)}</strong></p>
      <p class="modal-text">${esc(copy.modalBody)}</p>
      <p class="modal-hint">${esc(copy.modalHint)}</p>
      <div class="modal-actions">
        ${actions.join('')}
        <button type="button" class="btn ${actions.length ? '' : 'btn-primary'}" id="modal-close-btn">${esc(copy.modalClose)}</button>
      </div>
    `;
    modal.hidden = false;
    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', closePendingModal);
  }

  function closePendingModal() {
    const modal = document.getElementById('checkout-modal');
    if (modal) modal.hidden = true;
  }

  function renderServices() {
    const container = document.getElementById('services-section');
    if (!container) return;
    const lang = getLang();
    const copy = SERVICE_COPY[lang];
    const cfg = getConfig();
    const currency = (cfg.currency && cfg.currency[lang]) || (lang === 'ar' ? 'ر.س' : 'SAR');

    const navBtnLabel = document.getElementById('services-nav-label');
    if (navBtnLabel) navBtnLabel.textContent = copy.navBtn;

    const cardsHtml = (cfg.packages || []).map((pkg) => {
      const info = copy.items[pkg.id];
      if (!info) return '';
      const hasUrl = isSafeHttpsUrl(pkg.paymentUrl);
      const priceText = `${pkg.price} ${currency}`;
      const buttonHtml = hasUrl
        ? `<a href="${esc(pkg.paymentUrl)}" target="_blank" rel="noopener noreferrer" class="btn ${pkg.featured ? 'btn-primary' : ''} pricing-cta">${esc(copy.payNow)}</a>`
        : `<button type="button" class="btn ${pkg.featured ? 'btn-primary' : ''} pricing-cta" data-pending-pkg="${esc(info.title)}" data-pending-price="${esc(priceText)}">${esc(copy.payNow)}</button>`;

      return `
        <article class="pricing-card ${pkg.featured ? 'featured' : ''}">
          <div class="pricing-head">
            <div class="pricing-title-row">
              <h3>${esc(info.title)}</h3>
              ${pkg.featured ? `<span class="pricing-tag">${esc(copy.popularBadge)}</span>` : ''}
            </div>
            <p class="pricing-desc">${esc(info.desc)}</p>
            <div class="pricing-price">
              <strong>${esc(pkg.price)}</strong>
              <span>${esc(currency)}</span>
            </div>
          </div>
          <ul class="pricing-list">
            ${info.features.map((f) => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><span>${esc(f)}</span></li>`).join('')}
          </ul>
          ${buttonHtml}
        </article>
      `;
    }).join('');

    const providerLabel = typeof cfg.paymentProviderLabel === 'object' && cfg.paymentProviderLabel !== null
      ? (cfg.paymentProviderLabel[lang] || cfg.paymentProviderLabel.ar || '')
      : String(cfg.paymentProviderLabel || '');

    container.innerHTML = `
      <div class="services-inner">
        <div class="services-header">
          <h2>${esc(copy.heading)}</h2>
          <p>${esc(copy.subheading)}</p>
        </div>
        <div class="pricing-grid">
          ${cardsHtml}
        </div>
        <div class="services-trust">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          <span>${esc(providerLabel ? providerLabel + ' · ' : '')}${esc(copy.securityNote)}</span>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-pending-pkg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openPendingModal(btn.dataset.pendingPkg, btn.dataset.pendingPrice);
      });
    });
  }

  function init() {
    const navBtn = document.getElementById('services-nav-btn');
    if (navBtn) {
      navBtn.addEventListener('click', () => {
        const sec = document.getElementById('services-section');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    const modal = document.getElementById('checkout-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closePendingModal();
      });
    }
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closePendingModal();
    });

    const observer = new MutationObserver(() => renderServices());
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    renderServices();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
