# Estado de carga de conversión de solicitud Specification

## Purpose

Define cómo se presenta la espera mientras una solicitud se convierte en
presupuesto, sin alterar el resultado ni el flujo de conversión.

## Requirements

### Requirement: Indicador visible durante la conversión

La interfaz MUST sustituir temporalmente el botón principal de conversión por
un bloque de estado más visible mientras la conversión esté pendiente. El
bloque MUST mostrar un icono de carga de 24 px y un mensaje legible. Las demás
acciones MUST conservar su disponibilidad actual durante la conversión:
«Descartar» permanece deshabilitada y «Trucar al client», cuando exista, sigue
disponible.

#### Scenario: Iniciar conversión

- **WHEN** la persona inicia la conversión de una solicitud
- **THEN** el botón principal se sustituye por el bloque de estado
- **AND** el icono y el mensaje son visibles en el pie de la tarjeta
- **AND** «Descartar» permanece deshabilitada
- **AND** «Trucar al client», cuando existe, permanece disponible

#### Scenario: Terminar conversión

- **WHEN** la conversión deja de estar pendiente
- **THEN** el bloque de estado desaparece
- **AND** ante un error se conserva la comunicación actual del error
- **AND** ante éxito se conserva la navegación actual al presupuesto

### Requirement: Mensaje rotativo durante la espera

Mientras la conversión permanezca pendiente, la interfaz MUST cambiar el
mensaje visible cada 5 segundos. Los mensajes MUST ser adecuados al origen de la
solicitud y MUST describir la espera sin presentar etapas o porcentajes como
progreso real. La rotación MUST detenerse al finalizar la espera o desmontarse
el componente.

#### Scenario: Mantener una conversión pendiente

- **WHEN** la conversión continúa pendiente durante al menos 5 segundos
- **THEN** se muestra el siguiente mensaje de la rotación
- **AND** la rotación continúa cada 5 segundos hasta que la espera termine

#### Scenario: Conversión finalizada o componente desmontado

- **WHEN** la conversión deja de estar pendiente o el componente se desmonta
- **THEN** se limpia el temporizador
- **AND** no se producen más cambios del mensaje para esa espera

#### Scenario: Presentar mensajes sin falsear progreso

- **WHEN** se muestra cualquiera de los mensajes rotativos
- **THEN** el texto es informativo y adecuado al origen de la solicitud
- **AND** no afirma un porcentaje ni una etapa de servidor confirmada
