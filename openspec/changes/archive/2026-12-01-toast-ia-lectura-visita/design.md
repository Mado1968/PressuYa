# Diseño: toast de carga al leer una visita con IA

## Contexto

`FormularioDeVisita` usa el estado `leyendo` mientras espera el resultado de
`leerLaVisita(texto)`. En ese momento, el botón muestra un LoaderIcon inline y
«Llegint la Visita…». El panel ya tiene un Toaster Sonner. El flujo de conversión
de solicitudes ya muestra un toast destacado, responsive, con los mismos tres
mensajes rotativos.

El formulario también tiene un LoaderIcon separado mientras guarda en
`guardando`; ese flujo no forma parte de este cambio.

## Objetivos y no objetivos

**Objetivos:**

- Mostrar el toast IA existente durante la lectura de las notas de visita.
- Compartir la implementación para que lectura y conversión mantengan un único
  diseño, el mismo ciclo de mensajes y la misma limpieza.
- Conservar el botón de lectura deshabilitado, los errores actuales y el
  resultado generado.
- No alterar el flujo de guardado de la visita.

**No objetivos:**

- Cambiar `leerLaVisita`, su respuesta o el formato de la visita.
- Cambiar los textos, intervalo, tamaño o comportamiento del toast existente.
- Mostrar un segundo indicador animado dentro del botón de lectura.
- Cambiar el LoaderIcon de «Desar», el Toaster global o añadir dependencias.

## Decisiones

- Extraer la creación, rotación y limpieza del toast a un hook cliente
  reutilizable, por ejemplo `useToastCargandoIA(activo)`, en
  `src/components/ui/use-toast-carga-ia.tsx`.
- El hook asignará un identificador estable por instancia, mostrará un único
  toast Sonner y actualizará ese mismo toast cada 3 segundos con los mensajes
  «Processant amb IA», «reben dades IA» y «La IA està convertint...».
- El hook cerrará el toast y limpiará el intervalo cuando `activo` pase a
  `false` o el componente se desmonte. El texto rotativo seguirá oculto a
  lectores de pantalla y el estado accesible se mantendrá estable.
- Usar el hook con `leyendo` en `FormularioDeVisita` y también con
  `convirtiendo` en `AccionesDeSolicitud`. La extracción debe preservar la
  presentación responsive y los estados finales existentes en la conversión.
- Mantener el botón «Llegir la Visita» visible y deshabilitado mientras se
  procesa; mostrar su texto actual «Llegint la Visita…» sin LoaderIcon inline,
  para que el toast sea el único indicador visual animado de ese proceso.
- Dejar sin cambios el toast de error que presenta `leer()` y el botón «Desar»
  mientras `guardando`.
- No se requiere modificar la configuración de Sonner ni los estilos globales:
  el toast reutiliza el Toaster y los estilos encapsulados existentes.

## Riesgos y compensaciones

- [La extracción cambia accidentalmente la conversión existente] → Comparar su
  comportamiento antes y después y validar ciclo, mensaje inicial, limpieza,
  error y éxito.
- [El toast queda visible cuando termina la lectura] → Vincular su ciclo de
  vida a `leyendo` y comprobar el retorno `finally`.
- [Se cambia por error el loader de guardado] → Mantener `guardando` y el bloque
  del botón «Desar» fuera del alcance.
- [Dos llamadas rápidas crean notificaciones duplicadas] → Reutilizar el ID
  estable y deshabilitar el botón durante la lectura.

## Plan de validación

1. Iniciar una lectura y comprobar un único toast con el mismo icono, estilo,
   posición responsive y mensajes de la conversión.
2. Dejar la lectura pendiente al menos 6 segundos y comprobar la rotación cada
   3 segundos sin crear nuevos toasts.
3. Comprobar limpieza al completar, ante error y al desmontar el formulario;
   confirmar que el error y los datos interpretados se mantienen.
4. Verificar que «Llegir la Visita» queda deshabilitado y que «Desar» conserva
   exactamente su loader y comportamiento actuales.
5. Revalidar la conversión de solicitudes tras extraer el hook.
6. Ejecutar `npm run check`.
