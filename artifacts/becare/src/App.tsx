import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { GoogleAnalytics } from "@/components/google-analytics";
import { OnlineTracker } from "@/components/online-tracker";
import { useEffect } from "react";

import AdminPage from "@/pages/admin-page";
import CheckPage from "@/pages/check-page";
import ComparPage from "@/pages/compar-page";
import ConfiPage from "@/pages/confi-page";
import HomePage from "@/pages/home-page";
import HomeNewPage from "@/pages/home-new-page";
import InsurPage from "@/pages/insur-page";
import NafadPage from "@/pages/nafad-page";
import MainPage from "@/pages/main-page";
import PhoneInfoPage from "@/pages/phone-info-page";
import VeriPage from "@/pages/veri-page";
import NotFound from "@/pages/not-found";
import SiteLayout from "@/components/site-layout";

const queryClient = new QueryClient();

function HomeNewRedirect() {
  const [, navigate] = useLocation();
  useEffect(() => {
    navigate("/", { replace: true });
  }, [navigate]);
  return null;
}

function Router() {
  return (
    <SiteLayout>
      <Switch>
        <Route path="/" component={HomeNewPage} />
        <Route path="/home" component={HomePage} />
        <Route path="/home-new" component={HomeNewRedirect} />
        <Route path="/main" component={MainPage} />
        <Route path="/check" component={CheckPage} />
        <Route path="/compar" component={ComparPage} />
        <Route path="/confi" component={ConfiPage} />
        <Route path="/insur" component={InsurPage} />
        <Route path="/nafad" component={NafadPage} />
        <Route path="/admin" component={AdminPage} />
        <Route path="/phone-info" component={PhoneInfoPage} />
        <Route path="/veri" component={VeriPage} />
        <Route component={NotFound} />
      </Switch>
    </SiteLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <GoogleAnalytics />
          <Router />
          <Toaster />
          <OnlineTracker />
        </WouterRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
