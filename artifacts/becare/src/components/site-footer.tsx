
export default function SiteFooter() {
  return (
    <footer className="bg-foreground text-background" dir="rtl">
      {/* Main Footer */}
      <div className="max-w-5xl mx-auto px-4 py-8 sm:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1 flex flex-col gap-4">
            <img
              src="https://media.base44.com/images/public/69f22cc881079cf3200fa73b/c46a4073a_bcare_com_sa_logo-bacre-white_35057910.svg"
              alt="Bcare"
              className="h-10 w-auto object-contain"
              onError={(e) => {
                const target = e.currentTarget as HTMLImageElement;
                target.style.display = "none";
                const next = target.nextElementSibling as HTMLElement | null;
                if (next) next.style.display = "block";
              }}
            />
            <span
              className="font-bold text-xl text-background"
              style={{ display: "none" }}
            >
              Bcare
            </span>
            <div className="flex items-center gap-2">
              <img
                src="https://media.base44.com/images/public/69f22cc881079cf3200fa73b/631a6e6ec_svg_006.svg"
                alt=""
                className="w-5 h-5 object-contain"
              />
              <span className="text-background font-bold text-sm">
                8001180044
              </span>
            </div>
            <img
              src="https://media.base44.com/images/public/69f22cc881079cf3200fa73b/80449d36f_bcare_com_sa_PaymentMethods1_a9a21322.svg"
              alt="Payment Methods"
              className="h-8 w-auto object-contain"
            />
            {/* App Stores */}
            <div className="flex flex-col gap-2">
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img
                  src="https://media.base44.com/images/public/69f22cc881079cf3200fa73b/9e3c48aa5_bcare_com_sa_google_store_40492dc7.svg"
                  alt="Google Play"
                  className="h-8 w-auto object-contain"
                />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img
                  src="https://media.base44.com/images/public/69f22cc881079cf3200fa73b/41198a0d5_bcare_com_sa_apple_store_e0877185.svg"
                  alt="App Store"
                  className="h-8 w-auto object-contain"
                />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img
                  src="https://media.base44.com/images/public/69f22cc881079cf3200fa73b/504919601_bcare_com_sa_huawei_store_c151ba29.svg"
                  alt="Huawei AppGallery"
                  className="h-8 w-auto object-contain"
                />
              </a>
            </div>
          </div>

          {/* About Bcare */}
          <div className="flex flex-col gap-2">
            <h6 className="font-bold text-background text-sm mb-1">عن بي كير</h6>
            <a
              href="#"
              className="text-background/70 hover:text-background text-xs transition-colors"
            >
              خصومات وريف
            </a>
            <a
              href="#"
              className="text-background/70 hover:text-background text-xs transition-colors"
            >
              سياسة الخصوصية
            </a>
            <a
              href="#"
              className="text-background/70 hover:text-background text-xs transition-colors"
            >
              الشروط والأحكام
            </a>
            <a
              href="#"
              className="text-background/70 hover:text-background text-xs transition-colors"
            >
              وظائف
            </a>
          </div>

          {/* Products */}
          <div className="flex flex-col gap-2">
            <h6 className="font-bold text-background text-sm mb-1">منتجاتنا</h6>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 hover:text-background text-xs transition-colors"
            >
              تأمين المركبات
            </a>
            <a
              href="https://medical.bcare.com.sa/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 hover:text-background text-xs transition-colors"
            >
              التأمين الطبي
            </a>
            <a
              href="https://travel.bcare.com.sa/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 hover:text-background text-xs transition-colors"
            >
              تأمين السفر
            </a>
            <a
              href="https://mm.bcare.com.sa/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 hover:text-background text-xs transition-colors"
            >
              تأمين الأخطاء الطبية
            </a>
            <a
              href="https://helpers.bcare.com.sa/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 hover:text-background text-xs transition-colors"
            >
              تأمين العمالة المنزلية
            </a>
          </div>

          {/* Support */}
          <div className="flex flex-col gap-2">
            <h6 className="font-bold text-background text-sm mb-1">الدعم الفني</h6>
            <a
              href="https://blog.bcare.com.sa/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 hover:text-background text-xs transition-colors"
            >
              المدونة
            </a>
            <a
              href="https://blog.bcare.com.sa/2020/06/12/cancel-insurance-policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 hover:text-background text-xs transition-colors"
            >
              إلغاء وثيقتك
            </a>
            <a
              href="#"
              className="text-background/70 hover:text-background text-xs transition-colors"
            >
              رفع تذكرة
            </a>
            <a
              href="#"
              className="text-background/70 hover:text-background text-xs transition-colors"
            >
              اطبع وثيقتك
            </a>
          </div>

          {/* Important Links */}
          <div className="flex flex-col gap-2">
            <h6 className="font-bold text-background text-sm mb-1">روابط مهمة</h6>
            <a
              href="https://ia.gov.sa/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 hover:text-background text-xs transition-colors"
            >
              هيئة التأمين
            </a>
            <a
              href="https://ia.gov.sa/complaint.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 hover:text-background text-xs transition-colors"
            >
              طريقة رفع شكوى لهيئة التأمين
            </a>
            <a
              href="https://ia.gov.sa/Regulations/systems.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 hover:text-background text-xs transition-colors"
            >
              قواعد ولوائح هيئة التأمين
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 hover:text-background text-xs transition-colors"
            >
              شهادة ضريبة القيمة المضافة
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-background/10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-background/60 text-xs text-center sm:text-right">
            2026 © جميع الحقوق محفوظة، شركة عناية الوسيط لوساطة التأمين
          </p>
          {/* Social icons */}
          <div className="flex items-center gap-3">
            <a
              href="https://facebook.com/Bcareksa-115093535762889"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              <img
                src="https://media.base44.com/images/public/69f22cc881079cf3200fa73b/7ef7c298e_svg_007.svg"
                alt="Facebook"
                className="w-6 h-6"
              />
            </a>
            <a
              href="http://instagram.com/bcareksa"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              <img
                src="https://media.base44.com/images/public/69f22cc881079cf3200fa73b/d132a811f_svg_008.svg"
                alt="Instagram"
                className="w-6 h-6"
              />
            </a>
            <a
              href="https://www.linkedin.com/company/bcareksa"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              <img
                src="https://media.base44.com/images/public/69f22cc881079cf3200fa73b/f9a0bb681_svg_009.svg"
                alt="LinkedIn"
                className="w-6 h-6"
              />
            </a>
            <a
              href="https://twitter.com/bcareksa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 hover:text-background text-sm font-bold transition-colors"
            >
              𝕏
            </a>
            <a
              href="https://api.whatsapp.com/send?phone=966920010050"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              <img
                src="https://media.base44.com/images/public/69f22cc881079cf3200fa73b/02dea0f44_svg_010.svg"
                alt="WhatsApp"
                className="w-6 h-6"
              />
            </a>
            <a
              href="https://www.youtube.com/channel/UCAuOCfNoaW8xTCFAMI38Anw"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              <img
                src="https://media.base44.com/images/public/69f22cc881079cf3200fa73b/ff298e8d9_svg_011.svg"
                alt="YouTube"
                className="w-6 h-6"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
