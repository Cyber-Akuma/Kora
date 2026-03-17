# Kora

Simulación de un panel de gestión de tienda online que combina dos asignaturas: **Diseño de Interfaces** y **Desarrollo Web en Entorno Cliente**.

## Descripción

El proyecto integra un sistema de login con cookies y un panel de control (dashboard). El diseño del panel fue proporcionado por el profesor; el login fue diseñado y desarrollado de forma propia.

## Estructura del proyecto

```
Kora/
├── login.html        # Página de autenticación
├── login.css         # Estilos del login
├── inicio.html       # Panel de control (dashboard)
├── inicio.css        # Estilos del dashboard
├── inicio.js         # Lógica de cookies y personalización
└── image/            # Recursos gráficos
```

## Funcionalidades

- **Autenticación con cookies** — login, registro y persistencia de sesión
- **Consentimiento de cookies** — overlay con aceptar/rechazar
- **Panel de control** — dashboard maquetado con CSS Flexbox
- **Personalización** — color de fondo, tipo de letra y tamaño por usuario

---

## Enunciado 1 — Panel de Control con CSS Flexbox

Maquetar un dashboard usando Flexbox a partir de un HTML base proporcionado por el profesor. Se requiere aplicar `display: flex` en header, sidebar, content y stats-grid, usar `order: -1` en la tarjeta `.destacada` y `flex-grow` en `.sidebar-spacer` para empujar el footer hacia abajo.

## Enunciado 2 — Consentimiento de Cookies

Implementar un aviso de cookies con overlay (`position: fixed`, `z-index: 9999`) y popup centrado. Al aceptar se crea una cookie con expiración; al rechazar el overlay permanece visible bloqueando el contenido. La lógica se inicializa en `DOMContentLoaded` comprobando si la cookie ya existe.

## Enunciado 3 — Autenticación y Personalización con Cookies

Sistema de login con usuario/contraseña, registro automático si el usuario no existe y persistencia de sesión mediante cookies (duración: 4 minutos). Una vez autenticado, el usuario puede personalizar color de fondo, tipo de letra y tamaño, guardando cada preferencia en una cookie con formato `nombreusuario-opcion`. El logout elimina todas las cookies y restaura los estilos por defecto.