## Implementación

- [x] 1. Añadir los mensajes de espera diferenciados por origen y el estado local
  del mensaje actual en `AccionesDeSolicitud`.
- [x] 2. Añadir un efecto que rote el mensaje cada 5 segundos solo mientras
  `convirtiendo` esté activo, limpiando el intervalo al terminar o desmontarse.
- [x] 3. Sustituir condicionalmente el botón principal por el bloque de estado
  con icono de 24 px y mensaje accesible; conservar las acciones secundarias y
  el flujo de error y navegación existentes.
- [ ] 4. Revisar visualmente móvil y escritorio, ambos orígenes, rotación,
  limpieza del temporizador, error y éxito.
- [x] 5. Ejecutar `npm run check`.
