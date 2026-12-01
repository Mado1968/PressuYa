# Cambio: loader toast para convertir solicitudes con IA

## Motivo

El indicador actual se muestra dentro del pie de la tarjeta y puede pasar
desapercibido mientras se convierte una solicitud. Se quiere destacar la
espera con un toast flotante de carga, más visible y adaptable a móviles y
tablets.

## Cambios propuestos

- Sustituir el indicador inline durante la conversión por un toast de carga
  Sonner flotante, visible mientras la acción siga pendiente.
- Hacer más prominente el icono LoaderIcon y rotar, en bucle y cada 3 segundos,
  estos mensajes: «Processant amb IA», «reben dades IA» y «La IA està
  convertint...».
- Mantener visible un único toast de conversión: actualizar su contenido en
  lugar de apilar notificaciones nuevas.
- Adaptar el ancho, la posición y los márgenes del toast para móviles y tablets,
  sin tapar controles importantes ni desbordar la pantalla.
- Al terminar la conversión, retirar el toast de carga y conservar el aviso de
  error o la navegación al presupuesto actuales.

## Capacidades

### Nuevas

Ninguna.

### Modificadas

- `estado-carga-conversion-solicitud`: define el toast flotante de carga, la
  rotación de mensajes y su presentación responsive.

## Impacto

- Interfaz de conversión: `src/components/solicitudes/acciones-solicitud.tsx`.
- Toaster existente del panel: `src/components/ui/sonner.tsx` y su uso en
  `src/app/panel/layout.tsx`, solo si se necesita ajustar la presentación
  responsive del toast de conversión.
- No se esperan cambios en las acciones de servidor, datos, reglas de
  conversión ni dependencias.
