import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import CookieConsent from "@/components/CookieConsent";
import QuoteProvider from "@/components/quote/QuoteProvider";
import ScrollManager from "@/components/ScrollManager";
import SiteFooter from "@/components/SiteFooter";
import { MobileBar, SiteHeader } from "@/components/SiteHeader";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Privacidade from "./pages/Privacidade";
import ProjectDetail from "./pages/ProjectDetail";
import Termos from "./pages/Termos";

const App = () => (
  <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <QuoteProvider>
          <ScrollManager />
          <SiteHeader />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/projeto/:id" element={<ProjectDetail />} />
            <Route path="/privacidade" element={<Privacidade />} />
            <Route path="/termos" element={<Termos />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <SiteFooter />
          <MobileBar />
          <CookieConsent />
        </QuoteProvider>
      </BrowserRouter>
    </MotionConfig>
  </LazyMotion>
);

export default App;
