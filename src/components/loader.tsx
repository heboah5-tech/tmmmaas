export function FullPageLoader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-sm px-4">
      <div className="flex flex-col items-center gap-5 sm:gap-6">
        <div className="relative h-24 w-24 sm:h-28 sm:w-28">
          {/* Outer subtle ring */}
          <div className="absolute inset-0 rounded-full border-4 border-muted/60"></div>
          {/* Animated primary arc */}
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#0a4a68] animate-spin"></div>
          {/* Inner reverse-spin yellow accent */}
          <div
            className="absolute inset-2 rounded-full border-4 border-transparent border-t-yellow-500/70 animate-spin"
            style={{ animationDuration: "1.5s", animationDirection: "reverse" }}
          ></div>
          {/* Logo disc in the center */}
          <div className="absolute inset-4 rounded-full bg-[#0a4a68] shadow-inner flex items-center justify-center overflow-hidden">
            <img
              src="https://media.base44.com/images/public/69f22cc881079cf3200fa73b/268673028_bcare_com_sa_Bcare-logo__White__3f632abf.svg"
              alt="Bcare"
              className="h-9 w-9 sm:h-11 sm:w-11 object-contain animate-pulse"
              onError={(e) => {
                const target = e.currentTarget as HTMLImageElement;
                target.style.display = "none";
                const next = target.nextElementSibling as HTMLElement | null;
                if (next) next.style.display = "inline-flex";
              }}
            />
            <span
              className="font-extrabold text-sm sm:text-base text-white tracking-tight items-center justify-center"
              style={{ display: "none" }}
            >
              Bcare
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2">
          <p className="text-sm sm:text-base font-semibold text-foreground tracking-wide">
            يرجى الأنتظار
          </p>
          <div className="flex gap-1">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#0a4a68] animate-pulse"
              style={{ animationDelay: "0ms" }}
            ></span>
            <span
              className="h-1.5 w-1.5 rounded-full bg-yellow-500 animate-pulse"
              style={{ animationDelay: "150ms" }}
            ></span>
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#0a4a68] animate-pulse"
              style={{ animationDelay: "300ms" }}
            ></span>
          </div>
        </div>
      </div>
    </div>
  );
}
