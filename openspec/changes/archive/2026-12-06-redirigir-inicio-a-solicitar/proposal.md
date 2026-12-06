# Cambio: redirigir el inicio a solicitar presupuesto

## Motivo

Al entrar en la raíz (`/`), la aplicación renderiza la página pública de inicio,
que carga datos y ofrece un enlace al formulario. Se quiere que la persona llegue
directamente a `/solicitar`, sin renderizar ni ejecutar `src/app/page.tsx`.

## Cambios propuestos

- Configurar en `next.config.ts` una redirección temporal (307) de `/` a
  `/solicitar`. Next.js la aplica antes de resolver y renderizar la página raíz.
- Retirar la página de inicio que queda inaccesible tras la redirección.
- Quitar de `/solicitar` el enlace «Tornar a l'inici», ya que `/` volvería a
  redirigir al mismo formulario.
- Mantener `/solicitar` y el resto de rutas públicas y del panel sin cambios.

## Capacidades

### Nuevas

- `ruta-inicial-solicitud`: define el destino de la ruta raíz para visitas al
  sitio.

### Modificadas

Ninguna.

## Impacto

- Redirección previa al renderizado: `next.config.ts`.
- Página raíz que deja de ser necesaria: `src/app/page.tsx`.
- Enlace de retorno que dejaría de tener un destino distinto: `src/app/solicitar/page.tsx`.
- No se requieren cambios de datos, autenticación ni dependencias.
