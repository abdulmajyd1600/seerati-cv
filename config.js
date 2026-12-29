/**
 * إعدادات الدفع الإلكتروني والخدمات الاحترافية — موقع سيرتي (Seerati)
 * ------------------------------------------------------------------
 * تنبيه أمني مهم:
 * - لا تضع أبداً أي مفاتيح API سرية (Secret Keys) أو أرقام حسابات بنكية أو آيبان هنا.
 * - ضع فقط روابط الدفع العامة (Hosted Checkout / Payment Links) من بوابة دفع معتمدة
 *   مثل: Paylink أو Moyasar أو Tap Payments أو صفحة منتج في سلة / زد.
 */
window.SEERATI_CONFIG = {
  currency: {
    ar: 'ر.س',
    en: 'SAR'
  },
  // اسم مزوّد ووسائل الدفع للعرض التوضيحي (اختياري)
  paymentProviderLabel: {
    ar: 'مدى · Apple Pay · Visa · Mastercard',
    en: 'Mada · Apple Pay · Visa · Mastercard'
  },
  // الباقات والأسعار — أضف رابط الدفع الآمن (https://...) داخل paymentUrl لكل باقة
  packages: [
    {
      id: 'review',
      price: 49,
      paymentUrl: ''
    },
    {
      id: 'full_cv',
      price: 99,
      featured: true,
      paymentUrl: ''
    },
    {
      id: 'bundle',
      price: 149,
      paymentUrl: ''
    }
  ],
  // وسائل تواصل احتياطية اختيارية (تُعرض فقط إذا لم يُضف رابط دفع بعد)
  whatsappNumber: '', // مثال بدون علامة +: '966500000000'
  contactEmail: ''    // مثال: 'hello@yourdomain.com'
};
