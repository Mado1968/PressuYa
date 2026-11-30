# Diseño: estado de carga visible al convertir solicitudes

## Contexto

`AccionesDeSolicitud` utiliza `useTransition` para conocer cuándo está pendiente
la conversión. En ese estado, el botón principal muestra un spinner pequeño y
una frase fija. La tarjeta ya dispone de un pie para sus acciones; el indicador
debe ocupar el espacio del botón principal sin cambiar ese pie ni las otras
acciones.

## Objetivos y no objetivos

**Objetivos:**

- Hacer que la espera de conversión destaque más que el spinner actual.
- Cambiar el mensaje cada 5 segundos mientras la conversión siga pendiente.
- Conservar el comportamiento de conversión, los errores y la navegación
  actuales.
- Asegurar que el temporizador se detiene al terminar la espera o desmontar el
  componente.

**No objetivos:**

- Cambiar la lógica de conversión o recibir progreso real desde el servidor.
- Añadir porcentajes, pasos verificables, dependencias o una superposición que
  tape la tarjeta.
- Modificar las acciones de llamada o descarte.

## Decisiones

- Renderizar condicionalmente un bloque de estado en el lugar del botón principal
  solo mientras `convirtiendo` esté activo. El bloque tendrá un icono Lucide de
  24 px y un texto breve; mantendrá el ancho adaptable del pie de la tarjeta.
- Mantener los mensajes en el propio componente y seleccionar la lista según
  `deLaWeb`. Los textos describirán el trabajo de forma general, sin afirmar que
  representan etapas reales. Ejemplos: «Leyendo la solicitud…», «Buscando
  partidas en el banco…» y «Preparando el presupuesto…».
- Gestionar el mensaje actual con estado local y un `useEffect` condicionado a
  `convirtiendo`. El intervalo será de 5 segundos, se reiniciará para cada nueva
  conversión y se limpiará al salir del estado pendiente o al desmontar.
- Mantener el comportamiento de `useTransition`: al completarse con error se
  restablece el botón actual y el error continúa comunicándose mediante el
  toast; al completarse con éxito sigue la navegación existente.
- Conservar la disponibilidad actual de la llamada telefónica y la
  desactivación de «Descartar» mientras la conversión está pendiente.
- Exponer el estado de carga de forma accesible. El texto rotativo será visible
  y legible; evitar que los cambios repetidos se anuncien de forma intrusiva a
  lectores de pantalla.

## Riesgos y compensaciones

- [El texto cambia de longitud y altera el ancho] → Mantener el bloque en el
  espacio del botón y permitir que el mensaje se ajuste en móvil sin desbordar.
- [Los mensajes se interpretan como progreso real] → Usar frases generales y no
  añadir indicadores porcentuales ni pasos numerados.
- [El intervalo queda activo después de la operación] → Limpiarlo en el retorno
  del efecto y al desmontar; comprobar también una segunda conversión.
- [Cambios frecuentes molestan a tecnologías de asistencia] → Mantener un
  anuncio de estado accesible sin anunciar cada rotación repetidamente.

## Plan de validación

1. Verificar que el estado destacado aparece al iniciar la conversión y que el
   texto cambia cada 5 segundos mientras sigue pendiente.
2. Verificar que el mensaje se reinicia al comenzar otra conversión y que el
   temporizador deja de cambiar el estado al finalizar o desmontar.
3. Comprobar ambos orígenes (solicitud web y visita), error y navegación exitosa.
4. Revisar el pie de la tarjeta en móvil y escritorio: sin desbordamiento,
   «Trucar al client» disponible y «Descartar» deshabilitada durante la
   conversión.
5. Ejecutar el chequeo TypeScript y revisar el estado accesible sin anuncios
   repetitivos.
