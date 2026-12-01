"use client";

import { useEffect, useId } from "react";
import { LoaderIcon } from "lucide-react";
import { toast } from "sonner";

const MENSAJES_CARGA_IA = [
  "Processant amb IA",
  "reben dades IA",
  "La IA està convertint...",
] as const;

export function useToastCargandoIA(activo: boolean) {
  const toastId = `carga-ia-${useId()}`;

  useEffect(() => {
    if (!activo) return;

    let indiceMensaje = 0;
    const opcionesToast = {
      id: toastId,
      duration: Infinity,
      position: "bottom-right" as const,
      dismissible: false,
      style: { width: "min(24rem, calc(100vw - 2rem))" },
    };
    const mostrarToast = (mensaje: (typeof MENSAJES_CARGA_IA)[number]) =>
      toast.custom(
        () => (
          <div
            className="flex w-full items-center gap-3 rounded-xl border-2 border-primary/40 bg-popover px-4 py-3 text-popover-foreground shadow-xl"
            aria-busy="true"
          >
            <LoaderIcon
              aria-hidden="true"
              className="size-7 shrink-0 animate-spin text-primary motion-reduce:animate-none"
            />
            <span
              aria-hidden="true"
              className="min-w-0 break-words text-base font-semibold leading-snug"
            >
              {mensaje}
            </span>
            <span className="sr-only" role="status">
              Processant informació amb intel·ligència artificial.
            </span>
          </div>
        ),
        opcionesToast,
      );

    mostrarToast(MENSAJES_CARGA_IA[indiceMensaje]);

    const intervalo = window.setInterval(() => {
      indiceMensaje = (indiceMensaje + 1) % MENSAJES_CARGA_IA.length;
      mostrarToast(MENSAJES_CARGA_IA[indiceMensaje]);
    }, 3000);

    return () => {
      window.clearInterval(intervalo);
      toast.dismiss(toastId);
    };
  }, [activo, toastId]);

  return () => toast.dismiss(toastId);
}
