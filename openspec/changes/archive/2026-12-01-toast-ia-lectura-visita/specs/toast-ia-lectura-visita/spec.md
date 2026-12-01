# Toast de carga al leer una visita con IA Specification

## Purpose

Define el indicador durante la lectura de las notas de una visita con IA, sin
alterar el formulario ni el resultado de su interpretación.

## Requirements

### Requirement: Toast durante la lectura de una visita

Mientras `leerLaVisita` esté pendiente, la interfaz MUST mostrar un toast
Sonner flotante con el mismo LoaderIcon destacado, estilo responsive y ciclo de
mensajes que el toast de conversión de solicitudes. MUST existir un solo toast
actualizable, y MUST retirarse al terminar la lectura o desmontarse el
componente. El botón «Llegir la Visita» MUST permanecer deshabilitado durante
la espera y MUST NOT mostrar un segundo LoaderIcon inline. El flujo de guardado
de la visita MUST permanecer sin cambios.

#### Scenario: Iniciar lectura

- **WHEN** la persona activa «Llegir la Visita» con texto disponible
- **THEN** aparece un único toast flotante con el LoaderIcon destacado
- **AND** el botón «Llegir la Visita» permanece deshabilitado y muestra su
  etiqueta de espera
- **AND** no aparece un segundo loader animado en el botón

#### Scenario: Rotar mensajes durante la lectura

- **WHEN** la lectura continúa pendiente durante al menos 3 segundos
- **THEN** el mismo toast rota cada 3 segundos entre «Processant amb IA»,
  «reben dades IA» y «La IA està convertint...», en ese orden y en bucle
- **AND** no se crean toasts adicionales

#### Scenario: Terminar lectura

- **WHEN** `leerLaVisita` termina correctamente o devuelve un error
- **THEN** el toast de carga y su temporizador desaparecen
- **AND** se conserva el resultado interpretado o la comunicación actual del
  error, respectivamente

#### Scenario: Mantener el loader de guardado

- **WHEN** se guarda una visita interpretada
- **THEN** el estado visual y el LoaderIcon del botón «Desar» conservan su
  comportamiento actual

#### Scenario: Desmontar el formulario durante la lectura

- **WHEN** el formulario se desmonta mientras la lectura está pendiente
- **THEN** se limpia el temporizador y se retira el toast de carga
