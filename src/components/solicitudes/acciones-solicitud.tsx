"use client";
// Los dos botones de una solicitud. «Convertir» pasa por la IA, así que la
// interfaz dice lo que está haciendo mientras tanto: nunca un spinner mudo.
import { useEffect, useId, useTransition } from "react";
import { useRouter } from "next/navigation";
import { cn } from "cn";
import { ArrowRightIcon, LoaderIcon, PhoneIcon, RotateCcwIcon, XIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  convertirSolicitud,
  descartarSolicitud,
  recuperarSolicitud,
} from "@/app/panel/solicitudes/acciones";

const MENSAJES_CARGA_IA = [
  "Processant amb IA",
  "reben dades IA",
  "La IA està convertint...",
] as const;

export function AccionesDeSolicitud({
  solicitudId,
  estado,
  presupuestoId,
  telefono = null,
  deLaWeb = false,
  className,
}: {
  solicitudId: number;
  estado: string;
  presupuestoId: number | null;
  /** Solo en las solicitudes de la web: lo primero es llamar al cliente. */
  telefono?: string | null;
  deLaWeb?: boolean;
  className?: string;
}) {
  const router = useRouter();
  const [convirtiendo, convertir] = useTransition();
  const [moviendo, mover] = useTransition();
  const toastId = `conversion-solicitud-${useId()}`;

  useEffect(() => {
    if (!convirtiendo) return;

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
              Convirtiendo la solicitud en un presupuesto.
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
  }, [convirtiendo, toastId]);

  if (estado === "convertida") {
    return (
      <Button
        variant="outline"
        size="sm"
        className="min-h-10 sm:min-h-7"
        disabled={!presupuestoId}
        onClick={() => presupuestoId && router.push(`/panel/presupuestos/${presupuestoId}`)}
      >
        Veure el pressupost
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
    );
  }

  if (estado === "descartada") {
    return (
      <Button
        variant="outline"
        size="sm"
        className="min-h-10 sm:min-h-7"
        disabled={moviendo}
        onClick={() =>
          mover(async () => {
            await recuperarSolicitud(solicitudId);
            toast.success("La solicitud torna a la safata.");
          })
        }
      >
        <RotateCcwIcon data-icon="inline-start" />
        {moviendo ? "Recuperant…" : "Recuperar"}
      </Button>
    );
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {telefono && (
        <Button
          variant="outline"
          size="sm"
          className="min-h-10 sm:min-h-7"
          nativeButton={false}
          render={<a href={`tel:${telefono.replace(/\s/g, "")}`} />}
        >
          <PhoneIcon data-icon="inline-start" />
          Trucar al client
        </Button>
      )}
      <Button
        variant="outline"
        size="sm"
        className="min-h-10 sm:min-h-7"
        disabled={convirtiendo || moviendo}
        onClick={() =>
          mover(async () => {
            await descartarSolicitud(solicitudId);
            toast.success("Solicitud descartada.");
          })
        }
      >
        <XIcon data-icon="inline-start" />
        {moviendo ? "Descartant…" : "Descartar"}
      </Button>

      <Button
        size="sm"
        className="min-h-10 w-full sm:min-h-7 sm:w-auto"
        disabled={convirtiendo || moviendo}
        onClick={() =>
          convertir(async () => {
            const fallo = await convertirSolicitud(solicitudId);
            if (fallo && !fallo.ok) {
              toast.dismiss(toastId);
              toast.error(fallo.mensaje);
            }
          })
        }
      >
        Convertir en Pressupost
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
    </div>
  );
}
