import { useLocation, useNavigationType } from "react-router-dom";
import { useIsoLayoutEffect } from "@/lib/scroll";

/** Leva à secção do link (#precos) ou ao topo quando se muda de página. */
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType();

  useIsoLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else if (type !== "POP") window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    // `key` repete o salto quando se toca duas vezes no mesmo link.
  }, [pathname, hash, key, type]);

  return null;
};

export default ScrollManager;
