## Implementación

- [x] 1. Configurar una redirección 307 de `/` a `/solicitar` en `next.config.ts`,
  conservando el resto de la configuración existente.
- [x] 2. Retirar la página raíz y eliminar de `/solicitar` el enlace que vuelve
  a `/`, evitando una navegación redundante al mismo formulario.
- [x] 3. Verificar que una petición a `/` responde con redirección a
  `/solicitar`, que la ruta de destino se carga correctamente y que pasan el
  chequeo TypeScript y la build de producción.
