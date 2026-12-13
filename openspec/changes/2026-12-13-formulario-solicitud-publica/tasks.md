## Implementación

- [x] 1. Añadir `FormularioSolicitud` a `/panel/nueva-visita`, pasando el
  teléfono del negocio y conservando `FormularioDeVisita` como flujo existente.
- [x] 2. Reutilizar `enviarSolicitud` y su validación para guardar solicitudes
  con origen de cliente, sin añadir acciones ni validaciones duplicadas.
- [ ] 3. Probar en móvil y escritorio el envío válido desde `/panel/nueva-visita`
  y comprobar el estado de confirmación y los errores de validación.
- [ ] 4. Verificar que la solicitud llega a `/panel/solicitudes` con los datos
  introducidos y el origen de cliente.
