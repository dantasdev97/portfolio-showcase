import { useRef, type ReactNode } from "react";
import { useReveal } from "@/lib/scroll";
import { cn } from "@/lib/utils";

/** Entrada discreta, uma só vez. Com movimento reduzido fica apenas o esbater. */
const Reveal = ({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);
  return (
    <div ref={ref} className={cn("reveal", className)} style={delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
};

export default Reveal;
