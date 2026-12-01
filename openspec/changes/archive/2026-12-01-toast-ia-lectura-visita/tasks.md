## Implementación

- [x] 1. Extraer la presentación, el ID estable, la rotación cada 3 segundos y
  la limpieza del toast a un hook cliente reutilizable.
- [x] 2. Usar el hook en `AccionesDeSolicitud` y verificar que conserva el
  toast existente de conversión sin cambios visibles.
- [x] 3. Usar el hook con el estado `leyendo` en `FormularioDeVisita`; conservar
  el botón deshabilitado y su etiqueta, retirando solo el LoaderIcon inline de
  lectura.
- [x] 4. Confirmar que el loader de `guardando`, los errores y el resultado de
  `leerLaVisita` mantienen su comportamiento.
- [ ] 5. Validar visualmente móvil, tablet y escritorio, incluida la rotación y
  limpieza del toast en lectura y conversión.
- [x] 6. Ejecutar `npm run check`.
