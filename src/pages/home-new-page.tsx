import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  Car,
  Plane,
  Stethoscope,
  Heart,
  RefreshCw,
  MessageCircle,
  ArrowUp,
  Activity,
  Check,
} from "lucide-react";
import { FullPageLoader } from "@/components/loader";
import {
  getOrCreateVisitorID,
  initializeVisitorTracking,
  checkIfBlocked,
  setupOnlineStatus,
} from "@/lib/visitor-tracking";
import { useAutoSave } from "@/hooks/use-auto-save";
import { useRedirectMonitor } from "@/hooks/use-redirect-monitor";
import { addData, saveToHistory } from "@/lib/firebase";
import { translations } from "@/lib/translations";

function generateCaptcha() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

const tabs = [
  { id: "vehicles", labelAr: "مركبات", icon: Car },
  { id: "medical", labelAr: "طبي", icon: Heart },
  { id: "medical-errors", labelAr: "أخطاء طبية", icon: Stethoscope },
  { id: "travel", labelAr: "سفر", icon: Plane },
  { id: "helpers", labelAr: "العمالة المنزلية", icon: Activity },
] as const;

export default function HomeNewPage() {
  const [, navigate] = useLocation();
  const [visitorID] = useState(() => getOrCreateVisitorID());
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);

  // Form fields (preserved from original)
  const [identityNumber, setIdentityNumber] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [documentType, setDocumentType] = useState("استمارة");
  const [serialNumber, setSerialNumber] = useState("");
  const [insuranceType, setInsuranceType] = useState("تأمين جديد");
  const [buyerName, setBuyerName] = useState("");
  const [buyerIdNumber, setBuyerIdNumber] = useState("");
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["id"]>(
    "vehicles",
  );
  const [captchaCode, setCaptchaCode] = useState(generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaError, setCaptchaError] = useState(false);
  const [agreed, setAgreed] = useState(false);

  // Validation
  const [identityNumberError, setIdentityNumberError] = useState("");

  // Language (kept for translations even though UI is Arabic-first now)
  const [language] = useState<"ar" | "en">("ar");

  // Auto-save all form data
  useAutoSave({
    visitorId: visitorID,
    pageName: "home",
    data: {
      identityNumber,
      ownerName,
      phoneNumber,
      documentType,
      serialNumber,
      insuranceType,
      ...(insuranceType === "نقل ملكية" && {
        buyerName,
        buyerIdNumber,
      }),
    },
  });

  useRedirectMonitor({
    visitorId: visitorID,
    currentPage: "home",
  });

  useEffect(() => {
    const init = async () => {
      try {
        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error("Initialization timeout")), 5000),
        );

        const initPromise = (async () => {
          const blocked = await checkIfBlocked(visitorID);
          if (blocked) {
            setIsBlocked(true);
            return;
          }
          await initializeVisitorTracking(visitorID);
        })();

        await Promise.race([initPromise, timeoutPromise]);
      } catch (error) {
        console.error("Initialization error:", error);
      } finally {
        setLoading(false);
      }
    };
    init();
    setupOnlineStatus(visitorID);
  }, [visitorID]);

  const refreshCaptcha = () => {
    setCaptchaCode(generateCaptcha());
    setCaptchaInput("");
    setCaptchaError(false);
  };

  const handlePhoneNumberChange = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.startsWith("05")) {
      setPhoneNumber(cleaned.slice(0, 10));
    } else if (cleaned.startsWith("5") && !cleaned.startsWith("05")) {
      setPhoneNumber(cleaned.slice(0, 9));
    } else {
      setPhoneNumber(cleaned.slice(0, 10));
    }
  };

  const handleIdentityNumberChange = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    setIdentityNumber(cleaned.slice(0, 10));
    if (identityNumberError) setIdentityNumberError("");
  };

  const handleBuyerIdNumberChange = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    setBuyerIdNumber(cleaned.slice(0, 10));
  };

  const handleSerialNumberChange = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    setSerialNumber(cleaned);
  };

  const validateSaudiId = (id: string): boolean => {
    const cleanId = id.replace(/\s/g, "");
    if (!/^\d{10}$/.test(cleanId)) {
      setIdentityNumberError(translations[language].identityMust10Digits);
      return false;
    }
    if (!/^[12]/.test(cleanId)) {
      setIdentityNumberError(translations[language].identityMustStartWith12);
      return false;
    }
    let sum = 0;
    for (let i = 0; i < 10; i++) {
      let digit = Number.parseInt(cleanId[i]);
      if ((10 - i) % 2 === 0) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
    }
    if (sum % 10 !== 0) {
      setIdentityNumberError(translations[language].invalidIdentityNumber);
      return false;
    }
    setIdentityNumberError("");
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateSaudiId(identityNumber)) return;

    if (captchaInput !== captchaCode) {
      setCaptchaError(true);
      return;
    }

    setSubmitting(true);

    // Fire Firebase writes but don't let them block navigation.
    // setDoc can hang forever when Firestore is offline, so we race
    // the writes against a short timeout and navigate either way.
    const writes = (async () => {
      try {
        await saveToHistory(visitorID, 1);
        await addData({
          id: visitorID,
          identityNumber,
          ownerName,
          phoneNumber,
          documentType,
          serialNumber,
          insuranceType,
          ...(insuranceType === "نقل ملكية" && {
            buyerName,
            buyerIdNumber,
          }),
          currentStep: 2,
          currentPage: "insur",
          homeCompletedAt: new Date().toISOString(),
        });
      } catch (err) {
        console.error("Submit error:", err);
      }
    })();

    const timeout = new Promise<void>((resolve) => setTimeout(resolve, 1500));

    try {
      await Promise.race([writes, timeout]);
    } finally {
      setSubmitting(false);
      navigate("/insur");
    }
  };

  if (loading || submitting) return <FullPageLoader />;

  if (isBlocked) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-muted/30 p-4">
        <div className="text-center p-8 bg-card rounded-2xl shadow-lg max-w-md border border-border">
          <h1 className="text-2xl font-bold text-destructive mb-4">
            تم حظر الوصول
          </h1>
          <p className="text-muted-foreground">
            عذراً، تم حظر وصولك إلى هذه الخدمة.
          </p>
          <p className="text-muted-foreground mt-2">
            للمزيد من المعلومات، يرجى التواصل مع الدعم الفني.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl">
      <section
        className="relative bg-primary min-h-[500px] sm:min-h-[600px] flex flex-col justify-center overflow-hidden"
        dir="rtl"
      >
        {/* Background Pattern Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none opacity-10">
          <Stethoscope
            className="absolute top-10 right-10 w-64 h-64 text-primary-foreground -rotate-12"
            style={{ animation: "floatA 10s ease-in-out infinite" }}
          />
          <Plane
            className="absolute top-40 left-20 w-48 h-48 text-primary-foreground rotate-12"
            style={{ animation: "floatB 12s ease-in-out infinite" }}
          />
          <Car
            className="absolute -bottom-10 right-1/4 w-72 h-72 text-primary-foreground -rotate-6"
            style={{ animation: "floatA 14s ease-in-out infinite" }}
          />
          <Heart
            className="absolute bottom-20 left-10 w-56 h-56 text-primary-foreground rotate-6"
            style={{ animation: "floatB 11s ease-in-out infinite" }}
          />
        </div>

        {/* Ambient glow orbs */}
        <div
          className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-yellow-400/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen"
          style={{ animation: "pulseGlow 6s infinite alternate" }}
        />
        <div
          className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-primary-foreground/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen"
          style={{ animation: "pulseGlow 8s infinite alternate-reverse" }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 w-full max-w-6xl mx-auto px-4 pt-10 sm:pt-16 pb-8 sm:pb-12 flex flex-col items-center"
        >
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground text-center mb-4 sm:mb-6 leading-tight drop-shadow-md px-2">
            المنصة الأذكى لمقارنة عروض تأمين السيارات في السعودية
          </h1>
          <p className="text-primary-foreground/90 text-center text-sm sm:text-base md:text-xl mb-8 sm:mb-12 max-w-3xl mx-auto font-medium drop-shadow-sm px-2">
            المنصة الأذكى لمقارنة عروض أكثر من 20 شركة تأمين. احصل على أرخص
            تأمين سيارات مع إصدار فوري وربط مباشر بنجم.
          </p>

          {/* Quote Form Container */}
          <div className="bg-card w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden backdrop-blur-sm border border-border/50">
            {/* Tabs */}
            <div className="flex border-b border-border bg-muted/30 overflow-x-auto hide-scrollbar">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center justify-center gap-1.5 sm:gap-2 py-3 sm:py-4 px-2 sm:px-4 min-w-[80px] sm:min-w-[110px] flex-1 transition-all duration-300 relative ${
                      isActive
                        ? "text-primary bg-card"
                        : "text-muted-foreground hover:text-foreground hover:bg-card/50"
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 sm:w-7 sm:h-7 ${
                        isActive ? "animate-[fa-bounce_2s_ease-in-out]" : ""
                      }`}
                    />
                    <span className="font-bold text-[11px] sm:text-sm whitespace-nowrap">
                      {tab.labelAr}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-400"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Form Body */}
            <form
              onSubmit={handleSubmit}
              className="p-4 sm:p-6 md:p-8 space-y-5 sm:space-y-6"
              dir="rtl"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
                {/* Right Column (RTL) */}
                <div className="space-y-5">
                  <div>
                    <p className="text-sm font-bold text-foreground mb-3">
                      الغرض من التأمين
                    </p>
                    <div className="flex items-center gap-6 flex-wrap">
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                            insuranceType === "تأمين جديد"
                              ? "border-primary"
                              : "border-border group-hover:border-primary/50"
                          }`}
                        >
                          {insuranceType === "تأمين جديد" && (
                            <div className="w-2.5 h-2.5 bg-primary rounded-full" />
                          )}
                        </div>
                        <input
                          type="radio"
                          className="hidden"
                          checked={insuranceType === "تأمين جديد"}
                          onChange={() => setInsuranceType("تأمين جديد")}
                        />
                        <span
                          className={`text-sm font-semibold ${
                            insuranceType === "تأمين جديد"
                              ? "text-foreground"
                              : "text-muted-foreground"
                          }`}
                        >
                          تأمين جديد
                        </span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                            insuranceType === "نقل ملكية"
                              ? "border-primary"
                              : "border-border group-hover:border-primary/50"
                          }`}
                        >
                          {insuranceType === "نقل ملكية" && (
                            <div className="w-2.5 h-2.5 bg-primary rounded-full" />
                          )}
                        </div>
                        <input
                          type="radio"
                          className="hidden"
                          checked={insuranceType === "نقل ملكية"}
                          onChange={() => setInsuranceType("نقل ملكية")}
                        />
                        <span
                          className={`text-sm font-semibold ${
                            insuranceType === "نقل ملكية"
                              ? "text-foreground"
                              : "text-muted-foreground"
                          }`}
                        >
                          نقل ملكية
                        </span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <input
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      value={identityNumber}
                      onChange={(e) =>
                        handleIdentityNumberChange(e.target.value)
                      }
                      placeholder="رقم الهوية / الإقامة"
                      required
                      className="w-full border-2 border-border/80 rounded-xl px-4 py-3 text-base bg-background text-foreground font-medium focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-muted-foreground/70"
                    />
                    {identityNumberError && (
                      <p className="text-destructive text-xs mt-2 font-semibold">
                        {identityNumberError}
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      type="text"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      placeholder="اسم مالك الوثيقة كاملاً"
                      required
                      className="w-full border-2 border-border/80 rounded-xl px-4 py-3 text-base bg-background text-foreground font-medium focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-muted-foreground/70"
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      value={phoneNumber}
                      onChange={(e) => handlePhoneNumberChange(e.target.value)}
                      placeholder="رقم الهاتف"
                      required
                      className="w-full border-2 border-border/80 rounded-xl px-4 py-3 text-base bg-background text-foreground font-medium focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-muted-foreground/70"
                    />
                  </div>
                </div>

                {/* Left Column (RTL) */}
                <div className="space-y-5">
                  <div>
                    <p className="text-sm font-bold text-foreground mb-3">
                      نوع تسجيل المركبة
                    </p>
                    <div className="flex items-center gap-6 flex-wrap">
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                            documentType === "استمارة"
                              ? "border-primary"
                              : "border-border group-hover:border-primary/50"
                          }`}
                        >
                          {documentType === "استمارة" && (
                            <div className="w-2.5 h-2.5 bg-primary rounded-full" />
                          )}
                        </div>
                        <input
                          type="radio"
                          className="hidden"
                          checked={documentType === "استمارة"}
                          onChange={() => setDocumentType("استمارة")}
                        />
                        <span
                          className={`text-sm font-semibold ${
                            documentType === "استمارة"
                              ? "text-foreground"
                              : "text-muted-foreground"
                          }`}
                        >
                          استمارة
                        </span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                            documentType === "بطاقة جمركية"
                              ? "border-primary"
                              : "border-border group-hover:border-primary/50"
                          }`}
                        >
                          {documentType === "بطاقة جمركية" && (
                            <div className="w-2.5 h-2.5 bg-primary rounded-full" />
                          )}
                        </div>
                        <input
                          type="radio"
                          className="hidden"
                          checked={documentType === "بطاقة جمركية"}
                          onChange={() => setDocumentType("بطاقة جمركية")}
                        />
                        <span
                          className={`text-sm font-semibold ${
                            documentType === "بطاقة جمركية"
                              ? "text-foreground"
                              : "text-muted-foreground"
                          }`}
                        >
                          بطاقة جمركية
                        </span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <input
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      value={serialNumber}
                      onChange={(e) => handleSerialNumberChange(e.target.value)}
                      placeholder={
                        documentType === "بطاقة جمركية"
                          ? "رقم البيان الجمركي"
                          : "الرقم التسلسلي"
                      }
                      required
                      className="w-full border-2 border-border/80 rounded-xl px-4 py-3 text-base bg-background text-foreground font-medium focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-muted-foreground/70"
                    />
                  </div>

                  {insuranceType === "نقل ملكية" && (
                    <>
                      <div>
                        <input
                          type="text"
                          value={buyerName}
                          onChange={(e) => setBuyerName(e.target.value)}
                          placeholder="اسم المشتري"
                          required
                          className="w-full border-2 border-border/80 rounded-xl px-4 py-3 text-base bg-background text-foreground font-medium focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-muted-foreground/70"
                        />
                      </div>
                      <div>
                        <input
                          type="tel"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          value={buyerIdNumber}
                          onChange={(e) =>
                            handleBuyerIdNumberChange(e.target.value)
                          }
                          placeholder="رقم هوية المشتري"
                          required
                          className="w-full border-2 border-border/80 rounded-xl px-4 py-3 text-base bg-background text-foreground font-medium focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-muted-foreground/70"
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Bottom Row: Captcha & Action */}
              <div className="flex flex-col md:flex-row gap-5 sm:gap-6 items-stretch md:items-end justify-between pt-5 sm:pt-6 border-t border-border/50">
                <div className="w-full md:w-auto flex-1 max-w-md">
                  <div className="flex items-center gap-2 sm:gap-3 bg-muted/30 p-2 rounded-xl border border-border/50">
                    <div
                      className="flex items-center gap-1 bg-background px-2 sm:px-3 py-2 rounded-lg shadow-sm flex-shrink-0"
                      dir="ltr"
                    >
                      {captchaCode.split("").map((digit, index) => (
                        <span
                          key={index}
                          className={`text-lg sm:text-2xl font-bold select-none ${
                            index === 0
                              ? "text-yellow-500"
                              : index === 1
                                ? "text-blue-600"
                                : index === 2
                                  ? "text-green-600"
                                  : "text-green-500"
                          }`}
                        >
                          {digit}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={refreshCaptcha}
                      className="text-muted-foreground hover:text-primary hover:rotate-180 transition-all duration-300 p-1.5 sm:p-2 flex-shrink-0"
                      title="تحديث رمز التحقق"
                    >
                      <RefreshCw className="w-5 h-5" />
                    </button>
                    <input
                      type="text"
                      placeholder="رمز التحقق"
                      value={captchaInput}
                      onChange={(e) => {
                        setCaptchaInput(e.target.value);
                        setCaptchaError(false);
                      }}
                      required
                      className={`border-2 rounded-lg px-2 sm:px-3 py-2 text-sm sm:text-base w-20 sm:w-32 min-w-0 flex-1 bg-background text-foreground font-medium focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-center ${
                        captchaError
                          ? "border-destructive"
                          : "border-border/80"
                      }`}
                    />
                  </div>
                  {captchaError && (
                    <p className="text-destructive text-xs mt-2 font-semibold">
                      رمز التحقق غير صحيح
                    </p>
                  )}
                  <label className="flex items-start gap-3 mt-4 cursor-pointer group px-1">
                    <div
                      className={`mt-0.5 w-5 h-5 flex-shrink-0 rounded flex items-center justify-center border-2 transition-colors ${
                        agreed
                          ? "bg-primary border-primary text-primary-foreground"
                          : "bg-background border-border group-hover:border-primary/50"
                      }`}
                    >
                      {agreed && <Check className="w-3.5 h-3.5" />}
                    </div>
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="hidden"
                    />
                    <span className="text-xs text-muted-foreground font-medium leading-relaxed group-hover:text-foreground transition-colors">
                      أوافق على منح شركة عناية الوسيط الحق في الاستعلام من شركة
                      نجم و/أو مركز المعلومات الوطني عن بياناتي
                    </span>
                  </label>
                </div>

                <div className="w-full md:w-auto flex-shrink-0">
                  <button
                    type="submit"
                    className="relative overflow-hidden bg-yellow-400 text-primary font-extrabold text-base sm:text-lg px-8 sm:px-12 py-3.5 sm:py-4 rounded-xl shadow-[0_8px_20px_-8px_rgba(234,179,8,0.5)] hover:shadow-[0_12px_24px_-8px_rgba(234,179,8,0.6)] hover:-translate-y-1 transition-all duration-300 w-full md:w-auto flex items-center justify-center gap-2 group hover:bg-yellow-500"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_2.5s_ease-in-out_infinite] bg-[length:200%_100%]" />
                    <span className="relative z-10">إظهار العروض</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </motion.div>
      </section>

      {/* Floating Action Buttons */}
      <div className="fixed right-3 sm:right-6 bottom-3 sm:bottom-6 z-40 flex flex-col gap-2 sm:gap-3">
        <button
          type="button"
          className="w-12 h-12 sm:w-14 sm:h-14 bg-yellow-400 text-primary rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 hover:-translate-y-1 transition-all duration-300 hover:bg-yellow-500"
          title="راسلنا"
        >
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
        <button
          type="button"
          className="w-12 h-12 sm:w-14 sm:h-14 bg-card text-card-foreground border border-border/80 rounded-full flex items-center justify-center shadow-md hover:shadow-xl hover:bg-primary hover:text-primary-foreground hover:border-primary hover:scale-110 hover:-translate-y-1 transition-all duration-300"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          title="بداية الصفحة"
        >
          <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>
    </div>
  );
}
