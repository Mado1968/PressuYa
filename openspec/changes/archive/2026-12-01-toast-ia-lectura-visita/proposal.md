# Cambio: toast de carga al leer una visita con IA

## Motivo

El botón «Llegir la Visita» muestra un LoaderIcon pequeño mientras la IA procesa
las notas. Se quiere utilizar el mismo toast flotante, visible y responsive que
se emplea al convertir una solicitud, manteniendo coherencia entre ambos
procesos de IA.

## Cambios propuestos

- Mostrar el toast Sonner de carga mientras `leerLaVisita` esté pendiente.
- Reutilizar el LoaderIcon destacado, la presentación responsive y los textos
  rotativos cada 3 segundos: «Processant amb IA», «reben dades IA» y «La IA està
  convertint...».
- Extraer la presentación y rotación compartidas a un hook de carga de IA, y
  utilizarlo tanto en la conversión de solicitudes como en la lectura de la
  visita.
- Mantener el botón de lectura deshabilitado durante el proceso y conservar la
  comunicación de errores y el resultado actual.
- Limitar el cambio al flujo «Llegir la Visita». El LoaderIcon de «Desar» y su
  comportamiento no cambian.

## Capacidades

### Nuevas

- `toast-ia-lectura-visita`: define el toast de espera durante la lectura de
  notas de visita con IA.

### Modificadas

Ninguna. La conversión de solicitudes conserva su contrato y comportamiento.

## Impacto

- Flujo de lectura de visita: `src/components/visita/formulario.tsx`.
- Toast compartido: nuevo hook en `src/components/ui/use-toast-carga-ia.tsx`.
- Conversión existente: `src/components/solicitudes/acciones-solicitud.tsx`,
  para consumir el hook sin cambiar el comportamiento visible.
- No se esperan cambios en las acciones de servidor, datos, Toaster global ni
  dependencias.
