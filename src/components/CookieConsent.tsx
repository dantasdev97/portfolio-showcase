import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, m } from "framer-motion";
import { EASE_OUT } from "@/lib/motion";
import { applyConsent, getConsent, onOpenCookieSettings, setConsent, type Consent } from "@/lib/consent";

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    applyConsent();
    if (!getConsent()) {
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => onOpenCookieSettings(() => setVisible(true)), []);

  const decide = (choice: Consent) => {
    setConsent(choice);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16, transition: { duration: 0.15 } }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
          className="pointer-events-none fixed inset-x-0 bottom-[calc(4.5rem+max(0.75rem,env(safe-area-inset-bottom)))] z-[60] px-3 md:bottom-5 md:px-5"
        >
          <section
            aria-label="Aviso de cookies"
            className="pointer-events-auto rounded-[1.5rem] bg-popover p-4 shadow-[0_12px_40px_rgb(0_0_0/0.5)] ring-1 ring-border md:max-w-sm md:p-5"
          >
            <p className="text-sm leading-relaxed text-muted-foreground">
              Posso usar cookies de análise para perceber o que funciona no site?{" "}
              <Link to="/privacidade" className="text-foreground underline underline-offset-4">Saber mais</Link>
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => decide("rejected")} className="btn btn-quiet min-h-11 px-4 text-sm">Rejeitar</button>
              <button type="button" onClick={() => decide("accepted")} className="btn btn-quiet min-h-11 px-4 text-sm">Aceitar</button>
            </div>
          </section>
        </m.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
