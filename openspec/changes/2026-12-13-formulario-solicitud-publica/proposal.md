# Cambio: integrar FormularioSolicitud en Nueva visita

## Motivo

La página interna `/panel/nueva-visita` permite crear solicitudes dictando o
escribiendo las notas de una visita, pero no ofrece el formulario estructurado
`FormularioSolicitud`. Reutilizarlo allí permite registrar una nueva solicitud
con los datos de contacto y servicio directamente desde el Panel, usando el
mismo flujo de guardado que crea solicitudes con origen de cliente.

## Cambios propuestos

- Añadir `FormularioSolicitud` en `src/app/panel/nueva-visita/page.tsx`, desde
  `@/components/web/formulario-solicitud`, y pasarle el teléfono del negocio.
- Mantener `FormularioDeVisita` y su flujo actual de dictado, interpretación y
  guardado; el formulario compartido se añade como alternativa estructurada,
  no lo sustituye.
- Reutilizar `enviarSolicitud` de `src/app/solicitar/acciones.ts`, incluidas
  sus validaciones y guardado, sin crear una segunda acción ni duplicar reglas.
- Conservar los estados de validación, envío y confirmación definidos por
  `FormularioSolicitud`.
- Verificar que un envío correcto desde `/panel/nueva-visita` aparece en
  `/panel/solicitudes` con los datos enviados y el origen de cliente.
- No modificar la página del presupuesto público `/p/[token]`.

## Capacidades

### Nuevas

- `solicitud-web`: permite crear solicitudes estructuradas desde
  `/panel/nueva-visita` usando el formulario compartido.

### Modificadas

Ninguna.

## Impacto

- Página destino: `src/app/panel/nueva-visita/page.tsx`.
- Formulario existente que se conserva: `src/components/visita/formulario.tsx`.
- Componente reutilizado: `src/components/web/formulario-solicitud.tsx`.
- Acción de envío existente: `src/app/solicitar/acciones.ts`.
- Validación compartida: `src/lib/solicitud-web.ts`.
- Panel receptor: `src/app/panel/solicitudes/page.tsx`.
- No se requieren cambios de base de datos ni de rutas.
