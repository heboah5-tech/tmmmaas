import { type ReactNode } from "react";
import { useLocation } from "wouter";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

interface SiteLayoutProps {
  children: ReactNode;
}

const HIDE_HEADER_ROUTES = ["/", "/home", "/home-new"];

export default function SiteLayout({ children }: SiteLayoutProps) {
  const [location] = useLocation();
  const hideHeader = HIDE_HEADER_ROUTES.includes(location);

  return (
    <div className="flex min-h-screen flex-col bg-background" dir="rtl">
      {!hideHeader && <SiteHeader />}
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
