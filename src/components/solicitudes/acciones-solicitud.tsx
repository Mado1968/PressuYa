"use client";
// Los dos botones de una solicitud. «Convertir» pasa por la IA, así que la
// interfaz dice lo que está haciendo mientras tanto: nunca un spinner mudo.
import { useEffect, useState, useTransition } from "react";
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

const MENSAJES_CARGA_WEB = [
  "Convertint la sol·licitud del client en pressupost…",
  "Preparant el pressupost amb la informació rebuda…",
  "Aquesta conversió pot trigar uns instants…",
] as const;

const MENSAJES_CARGA_VISITA = [
  "Convertint les notes de la visita en pressupost…",
  "Preparant les partides de la visita…",
  "Aquesta conversió pot trigar uns instants…",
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
  const [indiceMensajeCarga, setIndiceMensajeCarga] = useState(0);
  const mensajesCarga = deLaWeb ? MENSAJES_CARGA_WEB : MENSAJES_CARGA_VISITA;

  useEffect(() => {
    if (!convirtiendo) return;

    const intervalo = window.setInterval(() => {
      setIndiceMensajeCarga((indice) => (indice + 1) % mensajesCarga.length);
    }, 5000);

    return () => window.clearInterval(intervalo);
  }, [convirtiendo, mensajesCarga.length]);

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

      {convirtiendo ? (
        <div
          className="flex min-h-10 w-full items-center gap-3 rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-sm font-medium sm:w-auto sm:min-w-72"
          aria-busy="true"
        >
          <LoaderIcon
            aria-hidden="true"
            className="size-6 shrink-0 animate-spin text-primary motion-reduce:animate-none"
          />
          <span aria-hidden="true" className="min-w-0 leading-snug">
            {mensajesCarga[indiceMensajeCarga]}
          </span>
          <span className="sr-only" role="status">
            Convirtiendo la solicitud en un presupuesto.
          </span>
        </div>
      ) : (
        <Button
          size="sm"
          className="min-h-10 w-full sm:min-h-7 sm:w-auto"
          disabled={moviendo}
          onClick={() => {
            setIndiceMensajeCarga(0);
            convertir(async () => {
              const fallo = await convertirSolicitud(solicitudId);
              if (fallo && !fallo.ok) toast.error(fallo.mensaje);
            });
          }}
        >
          Convertir en Pressupost
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      )}
    </div>
  );
}
