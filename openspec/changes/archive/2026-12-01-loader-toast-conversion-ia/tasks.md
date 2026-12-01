## Implementación

- [x] 1. Sustituir el bloque inline de carga en `AccionesDeSolicitud` por un
  toast Sonner de carga con identificador estable e icono LoaderIcon destacado.
- [x] 2. Rotar en bucle los tres mensajes solicitados cada 3 segundos,
  actualizando el mismo toast y limitando el intervalo al estado pendiente.
- [x] 3. Limpiar el intervalo y el toast de carga al terminar, ante error y al
  desmontar; conservar el aviso de error y la navegación actuales.
- [x] 4. Aplicar una presentación responsive específica para móvil y tablet
  sin alterar el estilo global de los otros toasts.
- [ ] 5. Validar visualmente móvil, tablet y escritorio, incluida la rotación,
  la limpieza y las acciones secundarias.
- [x] 6. Ejecutar `npm run check`.
