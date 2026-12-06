# Ruta inicial de solicitud Specification

## Purpose

Definir que la ruta raíz del sitio público lleva directamente al formulario de
solicitud, sin renderizar la página de inicio anterior.

## ADDED Requirements

### Requirement: Redirigir la ruta raíz al formulario

La aplicación MUST responder a una visita a `/` con una redirección HTTP
temporal a `/solicitar` antes de renderizar la página raíz. La página de destino
MUST conservar su comportamiento actual. La navegación del formulario MUST NOT
ofrecer un enlace de retorno a `/` que repita la redirección.

#### Scenario: Abrir la ruta raíz

- **WHEN** una persona accede a `/`
- **THEN** la respuesta redirige a `/solicitar`
- **AND** la página raíz anterior no se renderiza ni ejecuta sus consultas
- **AND** el navegador muestra el formulario de solicitud en `/solicitar`

#### Scenario: Abrir directamente el formulario

- **WHEN** una persona accede directamente a `/solicitar`
- **THEN** el formulario se carga como antes
- **AND** no se produce una redirección adicional
