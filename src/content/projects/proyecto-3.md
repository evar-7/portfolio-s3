---
title: MediLab ERP - Sandbox de demostración
slug: medilab-erp-sandbox
shortDescription: Entorno sandbox 100% estático para demostración de automatización frontend en ERP médico
order: 3
tags:
  - HTML5
  - CSS3
  - JavaScript ES6+
  - GitHub Pages
  - Mock Server
  - Frontend Automation
demo: https://evar-7.github.io/medilab_erp/
repo: https://github.com/evar-7/medilab_erp
image: https://res.cloudinary.com/om5xixmn/image/upload/v1792732715/medium_portada_1_cec2944678.png
gallery:
  - https://res.cloudinary.com/om5xixmn/image/upload/v1797355038/PaginaPrincipal.png
  - https://res.cloudinary.com/om5xixmn/image/upload/v1797355039/Cliente.png
---

Entorno sandbox 100% estático diseñado para demostración de scripts y extension de automatización frontend (Lab Suite) sobre la interfaz del ERP médico MediLab, sin necesidad de backend ni acceso a servidores de producción.

Simula flujos clave de un ERP real: órdenes de servicio con borrado por filas y gestión de registros de llamadas de clientes, permitiendo validar automatizaciones frontend de forma segura y repetible.

## Características Principales

### 1. Orden de Servicio (`index.html`)
- Réplica de orden #1788543 (Presupuesto, Sucursal #1)
- Paciente: **JOSÉ RAMÍREZ A.** (ID: 174546)
- **15 líneas de pruebas clínicas** (₡ 242,484.32)
- Simulación de borrado individual y por lotes con latencia simulada (~150 ms)
- Persistencia en `sessionStorage` (`medilab_deleted_items`)
- Modal flotante de cliente con ficha completa sincronizada
- Botón "Reiniciar datos de prueba" para reseteo instantáneo

### 2. Detalle del Cliente (`pages/cliente.html`)
- Ficha completa del cliente **JOSÉ RAMÍREZ A.** sincronizada con index.html
- **CRUD completo de Registros de Llamadas**: Crear, Ver, Editar, Eliminar
- Gestión en cliente con modales de creación, detalle y edición
- Persistencia en `localStorage` (`medilab_cliente_llamadas_174546`)
- Pestaña de **Órdenes** con acceso directo de vuelta a index.html
- Validación de campos y notificaciones toast

## Integración con Lab-Suite-MVP

Carga automáticamente la suite de automatización desde jsDelivr CDN:

```html
<script src="https://cdn.jsdelivr.net/gh/evar-7/Lab-Suite-MVP@main/scripts/demo-loader.js"></script>
```

**Modos de activación:**
- Botón "Activar Suite Demo" en ambas páginas
- URL parameter: `?demo=1` (activar) / `?demo=0` (desactivar)
- Sin instalación de Tampermonkey necesaria para probar

## Arquitectura Técnica

### Stack Frontend
- **HTML5**: Estructura semántica con ARIA labels
- **CSS3**: Responsive design, Flexbox, Grid
- **JavaScript ES6+**: DOM manipulation, event handling
- **Bootstrap 5**: Framework base para responsive layout
- **Font Awesome 6.5.2**: Iconografía

### Simulación & Persistencia
- `scripts/mock_server.js`: Intercepta `fetch` a `/order_items/{id}`, simula latencia, persiste en sessionStorage
- `pages/llamadas-manager.js`: CRUD completo de llamadas en cliente con localStorage

### Despliegue
- **GitHub Pages**: Deploy automático de `medilab_erp/` en cada push a main
- Workflow en `.github/workflows/pages.yml`
- Acceso directo sin build: abre `medilab_erp/index.html` en navegador local

## Funcionalidades Implementadas

- Simulación de DELETE /order_items/* con sessionStorage
- Contadores dinámicos (actualización en tiempo real)
- CRUD de registros de llamadas con persistencia localStorage
- Modales flotantes accesibles (Escape para cerrar)
- Sincronización entre pages (cliente modal ↔ página cliente)
- Integración CDN con Lab-Suite-MVP
- Responsive design (mobile-first)
- Dark Reader integration via userscript

## Resultado

Sandbox completamente funcional que simula flujos reales de un ERP sin backend. Permite probar la automatización frontend de forma aislada y controlada. El despliegue automático en GitHub Pages hace que sea accesible instantáneamente tras cada cambio.

