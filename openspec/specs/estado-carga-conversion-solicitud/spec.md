# Estado de carga de conversión de solicitud Specification

## Purpose

Define cómo se presenta la espera mientras una solicitud se convierte en
presupuesto, sin alterar el resultado ni el flujo de conversión.

## Requirements

### Requirement: Indicador visible durante la conversión

La interfaz MUST mostrar un toast Sonner flotante de carga en lugar del bloque
inline mientras la conversión esté pendiente. El toast MUST destacar mediante
un LoaderIcon de mayor tamaño y contraste que el icono estándar, y MUST
mantenerse como una única notificación actualizable. Su presentación MUST ser
responsive en móviles y tablets, quedar dentro del viewport y evitar
desplazamientos horizontales. El botón de conversión MUST permanecer visible
pero deshabilitado durante la espera. Las demás acciones MUST conservar su
disponibilidad actual: «Descartar» permanece deshabilitada y «Trucar al client»,
cuando exista, sigue disponible.

#### Scenario: Iniciar conversión

- **WHEN** la persona inicia la conversión de una solicitud
- **THEN** aparece un único toast flotante con el LoaderIcon destacado
- **AND** el toast permanece visible mientras la conversión siga pendiente
- **AND** el botón de conversión permanece visible pero deshabilitado
- **AND** «Descartar» permanece deshabilitada
- **AND** «Trucar al client», cuando existe, permanece disponible

#### Scenario: Mostrar el toast en pantallas estrechas

- **WHEN** la conversión está pendiente en un móvil o tablet
- **THEN** el toast se adapta al ancho del viewport y conserva márgenes seguros
- **AND** no causa desbordamiento ni desplazamiento horizontal
- **AND** no altera la presentación de los demás toasts del panel

#### Scenario: Terminar conversión

- **WHEN** la conversión deja de estar pendiente
- **THEN** el toast de carga desaparece
- **AND** ante un error se conserva la comunicación actual del error
- **AND** ante éxito se conserva la navegación actual al presupuesto

### Requirement: Mensajes rotativos durante la espera

Mientras la conversión permanezca pendiente, el toast MUST actualizar el texto
visible cada 3 segundos, en bucle y en este orden: «Processant amb IA»,
«reben dades IA» y «La IA està convertint...». Estos textos MUST describir la
espera y MUST NOT presentarse como etapas verificadas o progreso cuantificado.
La rotación MUST detenerse al finalizar la espera o desmontarse el componente.

#### Scenario: Mantener una conversión pendiente

- **WHEN** la conversión continúa pendiente durante al menos 3 segundos
- **THEN** el texto del mismo toast cambia al siguiente mensaje del orden
  definido
- **AND** los mensajes continúan rotando cada 3 segundos hasta que la espera
  termine
- **AND** no se apilan toasts nuevos

#### Scenario: Conversión finalizada o componente desmontado

- **WHEN** la conversión deja de estar pendiente o el componente se desmonta
- **THEN** se limpia el intervalo y se retira el toast de carga
- **AND** no se producen más cambios del mensaje para esa espera

#### Scenario: Presentar mensajes sin falsear progreso

- **WHEN** se muestra cualquiera de los mensajes rotativos
- **THEN** no se afirma un porcentaje ni una etapa de servidor confirmada
