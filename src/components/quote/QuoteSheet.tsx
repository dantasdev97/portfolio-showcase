import { useState } from "react";
import { Drawer } from "vaul";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { Plano } from "@/data/planos";
import type { QuoteSelection } from "./quote-context";
import QuoteForm from "./QuoteForm";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  planos: Plano[];
  selection: QuoteSelection;
}

const TITLE = "Pedir orçamento";
const DESCRIPTION = "Três passos curtos, sem compromisso.";

/** Telemóvel: painel que sobe do fundo e fecha a arrastar. Desktop: janela centrada. */
const QuoteSheet = ({ open, onOpenChange, planos, selection }: Props) => {
  const [desktop] = useState(() => window.matchMedia("(min-width: 768px)").matches);
  const form = <QuoteForm planos={planos} selection={selection} onDone={() => onOpenChange(false)} />;

  const closeButton = (
    <span className="press flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-foreground">
      <X size={18} aria-hidden="true" />
    </span>
  );

  if (desktop) {
    return (
      <Dialog.Root open={open} onOpenChange={onOpenChange}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[90] bg-black/70 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[91] flex max-h-[min(46rem,92dvh)] w-[min(34rem,92vw)] -translate-x-1/2 -translate-y-1/2 flex-col rounded-[1.75rem] bg-card outline-none duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95">
            <div className="flex items-start justify-between gap-4 px-7 pb-2 pt-7">
              <div>
                <Dialog.Title className="subtitle">{TITLE}</Dialog.Title>
                <Dialog.Description className="mt-1 text-sm text-muted-foreground">{DESCRIPTION}</Dialog.Description>
              </div>
              <Dialog.Close aria-label="Fechar" className="rounded-full">{closeButton}</Dialog.Close>
            </div>
            {form}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    );
  }

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-[90] bg-black/70" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 z-[91] flex max-h-[94dvh] flex-col rounded-t-[1.75rem] bg-card outline-none">
          <div aria-hidden="true" className="mx-auto mt-2.5 h-1.5 w-10 shrink-0 rounded-full bg-foreground/25" />
          <div className="flex items-start justify-between gap-4 px-5 pb-1 pt-4">
            <div>
              <Drawer.Title className="subtitle">{TITLE}</Drawer.Title>
              <Drawer.Description className="mt-1 text-sm text-muted-foreground">{DESCRIPTION}</Drawer.Description>
            </div>
            <Drawer.Close aria-label="Fechar" className="rounded-full">{closeButton}</Drawer.Close>
          </div>
          {form}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
};

export default QuoteSheet;
