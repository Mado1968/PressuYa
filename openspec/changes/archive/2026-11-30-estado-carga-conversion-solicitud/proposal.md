# Cambio: estado de carga visible al convertir solicitudes

## Motivo

Al convertir una solicitud en presupuesto, el indicador actual queda integrado
en el botón y puede pasar desapercibido mientras la operación espera. Se quiere
hacer más visible esa espera y ofrecer mensajes que cambien periódicamente,
manteniendo al usuario en el contexto de la solicitud.

## Cambios propuestos

- Sustituir temporalmente el botón «Convertir en Pressupost» por un bloque de
  estado mientras la conversión está pendiente.
- Mostrar en el bloque un icono de carga de 24 px y un mensaje breve que cambie
  cada 5 segundos.
- Usar mensajes adecuados al origen de la solicitud y rotarlos solo durante la
  espera; al terminar, recuperar la presentación actual o navegar al presupuesto
  como hasta ahora.
- Mantener las acciones secundarias y sus estados actuales: «Descartar» sigue
  deshabilitada durante la conversión y «Trucar al client» sigue disponible.
- Limitar el cambio a la presentación del cliente. No se mostrarán porcentajes
  ni etapas como progreso real, porque la conversión no informa de su avance.

## Capacidades

### Nuevas

- `estado-carga-conversion-solicitud`: define el indicador destacado y sus
  mensajes rotativos durante la conversión de una solicitud.

### Modificadas

Ninguna.

## Impacto

- Interfaz: `src/components/solicitudes/acciones-solicitud.tsx`.
- No se esperan cambios en las acciones de servidor, datos, base de datos,
  dependencias ni reglas de conversión.
