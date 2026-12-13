// «+ Nueva Solicitud»: el minuto en el que Francesc sale del piso y cuenta lo que
// ha visto, dictando o escribiendo. De aquí sale la solicitud, y de la
// solicitud el presupuesto.
import { PageHeader } from "@/components/page-header";
import { FormularioDeVisita } from "@/components/visita/formulario";
import { FormularioSolicitud } from "@/components/web/formulario-solicitud";
import { elNegocio } from "@/lib/consultas";
import { hayIa } from "@/lib/ia";

export const dynamic = "force-dynamic";

export default async function NuevaVisita() {
  const negocio = await elNegocio();

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5">
      <PageHeader
        titulo="Nova visita"
        subtitulo="Dicta i explica amb veu i PRESUYA ho converteix en sol·licitud."
      />
      <FormularioDeVisita conIa={hayIa()} />

      <section className="rounded-xl border bg-card p-5 sm:p-7">
        <h2 className="text-lg font-semibold tracking-tight">Crear solicitud con formulario</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          Introduce los datos de contacto y del servicio para añadirla directamente a la bandeja.
        </p>
        <div className="mt-5">
          <FormularioSolicitud telefono={negocio.telefono} />
        </div>
      </section>
    </div>
  );
}
