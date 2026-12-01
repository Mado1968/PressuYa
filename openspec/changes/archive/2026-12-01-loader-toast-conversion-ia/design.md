# Diseño: loader toast para convertir solicitudes con IA

## Contexto

La conversión usa `useTransition` en `AccionesDeSolicitud`. Actualmente, el
componente sustituye el botón principal por un bloque inline con un LoaderIcon
y mensajes rotativos cada cinco segundos. El panel ya monta el Toaster de
Sonner en posición inferior derecha.

## Objetivos y no objetivos

**Objetivos:**

- Mostrar el estado de conversión como un toast flotante más visible.
- Rotar los tres textos solicitados cada 3 segundos mientras la conversión esté
  pendiente.
- Mantener un solo toast de carga, retirarlo al finalizar y conservar los
  avisos actuales de error y la navegación exitosa.
- Adaptar la presentación a móvil y tablet sin desbordamientos ni cambios
  colaterales en los demás toasts.

**No objetivos:**

- Modificar el flujo del servidor ni presentar porcentajes o etapas reales.
- Mostrar simultáneamente un toast y un bloque inline de carga.
- Cambiar la presentación global de todos los toasts del panel.
- Añadir dependencias.

## Decisiones

- Usar el Toaster Sonner ya presente en el layout del panel y crear un toast de
  carga con un identificador estable por conversión. Actualizar ese toast al
  cambiar el mensaje para evitar que se acumulen avisos.
- Usar un LoaderIcon más grande y con mayor contraste que el icono estándar del
  Toaster. El mensaje y el icono deben leerse como un único estado de carga.
- Mantener el botón de conversión visible pero deshabilitado mientras la
  conversión esté pendiente, para impedir un segundo envío.
- Rotar en bucle, cada 3 segundos, los textos exactos: «Processant amb IA»,
  «reben dades IA» y «La IA està convertint...». No se presentarán como etapas
  verificadas ni como progreso cuantificado.
- Ejecutar la rotación solo durante `convirtiendo` y limpiar el intervalo y el
  toast de carga al terminar o desmontarse el componente. Si la acción devuelve
  un error, retirar primero el toast de carga y después conservar el `toast.error`
  actual. La navegación por éxito no debe quedar bloqueada por el toast.
- Configurar el toast para que en móvil y tablet quepa dentro del viewport,
  use márgenes seguros y no provoque desplazamiento horizontal. Mantener el
  comportamiento de los toasts existentes; cualquier ajuste del Toaster
  compartido debe limitarse al toast de conversión.
- Ocultar las frases rotativas a lectores de pantalla y conservar un mensaje
  de estado accesible estable para que los cambios cada tres segundos no
  generen anuncios repetidos.
- Conservar la llamada telefónica disponible durante la conversión y mantener
  «Descartar» deshabilitada, tal como se comporta actualmente.

## Riesgos y compensaciones

- [La rotación crea varios toasts] → Reutilizar un único identificador de toast
  y actualizarlo, en lugar de emitir uno nuevo en cada intervalo.
- [El toast tapa contenido o controles en pantallas estrechas] → Limitar el
  ancho al viewport, aplicar márgenes seguros y validar móvil y tablet.
- [El toast de carga permanece tras finalizar] → Centralizar el cierre en la
  limpieza del efecto y comprobar también desmontaje y error.
- [El cambio de texto se interpreta como progreso real] → Mantener exactamente
  los mensajes solicitados sin porcentajes, pasos ni afirmaciones de avance.
- [El ajuste afecta a notificaciones ajenas a la conversión] → No cambiar la
  apariencia por defecto del Toaster; aplicar estilos específicos al toast de
  carga.

## Plan de validación

1. Verificar que se muestra un solo toast al iniciar la conversión y que su
   icono es claramente más visible que el actual.
2. Comprobar que aparecen los tres textos en el orden indicado, con intervalos
   de 3 segundos, y que la secuencia se repite mientras la acción siga pendiente.
3. Comprobar que el toast y el intervalo se limpian al finalizar, ante error y
   al desmontar el componente; confirmar que error y navegación conservan su
   comportamiento.
4. Revisar móvil, tablet y escritorio: ancho dentro del viewport, márgenes
   adecuados, sin solapamiento crítico ni desplazamiento horizontal.
5. Confirmar que «Trucar al client» continúa disponible, «Descartar» permanece
   deshabilitada y los demás toasts del panel no cambian.
6. Ejecutar `npm run check`.
