# solicitud-web

## ADDED Requirements

### Requirement: El Panel permite crear solicitudes con el formulario compartido

La página `/panel/nueva-visita` SHALL mostrar el componente `FormularioSolicitud`
exportado desde `@/components/web/formulario-solicitud`, junto al flujo
`FormularioDeVisita` ya existente.

#### Scenario: Acceso al formulario estructurado

- **WHEN** una persona del equipo abre `/panel/nueva-visita`
- **THEN** puede completar `FormularioSolicitud` con los datos de contacto y
  servicio, sin perder el flujo actual de dictado y captura de visita.

### Requirement: El formulario conserva el flujo existente de creación

`FormularioSolicitud` SHALL usar la acción existente `enviarSolicitud` para
validar y crear solicitudes con origen de cliente.

#### Scenario: Envío válido desde Nueva visita

- **WHEN** se completa correctamente el formulario y se acepta el
  consentimiento
- **THEN** la solicitud se guarda mediante la acción existente y se muestra la
  confirmación del formulario.

#### Scenario: Solicitud recibida en el Panel

- **WHEN** el envío válido finaliza correctamente
- **THEN** la solicitud aparece en `/panel/solicitudes` con los datos enviados
  y el origen de cliente.
