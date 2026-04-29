import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, User, Globe } from "lucide-react";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-border shadow-sm"
          : "bg-background border-transparent"
      }`}
      dir="rtl"
    >
      <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* Right Side: Logo & Main Nav */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 flex-shrink-0 group">
            <img
              src="https://media.base44.com/images/public/69f22cc881079cf3200fa73b/268673028_bcare_com_sa_Bcare-logo__White__3f632abf.svg"
              alt="Bcare"
              className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
              style={{
                filter:
                  "brightness(0) sepia(1) hue-rotate(180deg) saturate(5) brightness(0.4)",
              }}
              onError={(e) => {
                const target = e.currentTarget as HTMLImageElement;
                target.style.display = "none";
                const next = target.nextElementSibling as HTMLElement | null;
                if (next) next.style.display = "inline-block";
              }}
            />
            <span className="font-extrabold text-2xl text-primary tracking-tight hidden">
              Bcare
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden sm:flex items-center gap-6 text-sm font-semibold">
            <Link
              href="/"
              className="text-foreground/90 hover:text-primary transition-colors relative after:absolute after:bottom-[-4px] after:right-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full"
            >
              الرئيسية
            </Link>
            <a
              href="#"
              className="text-foreground/90 hover:text-primary transition-colors relative after:absolute after:bottom-[-4px] after:right-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full"
            >
              خصومات وريف
            </a>
            <a
              href="#"
              className="text-foreground/90 hover:text-primary transition-colors relative after:absolute after:bottom-[-4px] after:right-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full"
            >
              عن بي كير
            </a>
            <a
              href="#"
              className="text-foreground/90 hover:text-primary transition-colors relative after:absolute after:bottom-[-4px] after:right-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full"
            >
              المدونة
            </a>
          </nav>
        </div>

        {/* Left Side: Actions */}
        <div className="flex items-center gap-4">
          <button className="hidden sm:flex items-center justify-center gap-1.5 text-sm font-bold text-primary hover:bg-primary/5 px-3 py-2 rounded-full transition-colors">
            <Globe className="w-4 h-4" />
            <span>EN</span>
          </button>

          <button className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-md transition-all hover:-translate-y-0.5">
            <User className="w-5 h-5" />
          </button>

          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="sm:hidden">
              <button className="p-2 rounded-full hover:bg-muted text-foreground transition-colors">
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-background w-[300px]"
              dir="rtl"
            >
              <div className="flex flex-col h-full mt-6">
                <nav className="flex flex-col gap-2 text-base font-semibold">
                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 rounded-xl text-foreground hover:bg-primary/5 hover:text-primary transition-colors"
                  >
                    الرئيسية
                  </Link>
                  <a
                    href="#"
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 rounded-xl text-foreground hover:bg-primary/5 hover:text-primary transition-colors"
                  >
                    خصومات وريف
                  </a>
                  <a
                    href="#"
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 rounded-xl text-foreground hover:bg-primary/5 hover:text-primary transition-colors"
                  >
                    عن بي كير
                  </a>
                  <a
                    href="#"
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 rounded-xl text-foreground hover:bg-primary/5 hover:text-primary transition-colors"
                  >
                    المدونة
                  </a>
                </nav>

                <div className="mt-auto border-t border-border pt-6 pb-4 flex flex-col gap-4">
                  <button className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary/5 transition-colors">
                    <Globe className="w-5 h-5" />
                    English
                  </button>
                  <button className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors">
                    <User className="w-5 h-5" />
                    تسجيل الدخول
                  </button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
