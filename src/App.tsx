import { Route, Routes } from "react-router-dom";
import CookieConsent from "@/components/CookieConsent";
import QuoteProvider from "@/components/quote/QuoteProvider";
import ScrollManager from "@/components/ScrollManager";
import SiteFooter from "@/components/SiteFooter";
import { MobileBar, SiteHeader } from "@/components/SiteHeader";
import Index from "./pages/Index";
import LojasOnline from "./pages/LojasOnline";
import NotFound from "./pages/NotFound";
import Privacidade from "./pages/Privacidade";
import ProjectDetail from "./pages/ProjectDetail";
import QuantoCusta from "./pages/QuantoCusta";
import Termos from "./pages/Termos";

// O router fica em main.tsx (navegador) e em entry-server.tsx (geração das páginas).
const App = () => (
  <QuoteProvider>
    <ScrollManager />
    <SiteHeader />
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/projeto/:id" element={<ProjectDetail />} />
      <Route path="/lojas-online" element={<LojasOnline />} />
      <Route path="/quanto-custa-um-site" element={<QuantoCusta />} />
      <Route path="/privacidade" element={<Privacidade />} />
      <Route path="/termos" element={<Termos />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <SiteFooter />
    <MobileBar />
    <CookieConsent />
  </QuoteProvider>
);

export default App;
