---
title: Lab-Suite-MVP - Suite de Automatización para ERP
slug: lab-suite-mvp
shortDescription: Suite unificada de userscripts para automatización frontend de MediLab ERP
order: 1
tags:
  - JavaScript ES6+
  - Automatización Frontend
  - Tampermonkey
  - Userscripts
  - Dark Reader
  - jsDelivr CDN
demo: https://evar-7.github.io/medilab_erp/?demo=1
repo: https://github.com/evar-7/Lab-Suite-MVP
image: https://res.cloudinary.com/om5xixmn/image/upload/v1797907009/Portada_Lab_Suite.png
gallery:
  - https://res.cloudinary.com/om5xixmn/image/upload/v1797400458/lab_suite_panel.png
  - https://res.cloudinary.com/om5xixmn/video/upload/v1797400682/Lab_suite_MVP_demo.mp4
---

Suite unificada de automatización frontend para MediLab ERP con múltiples módulos: Panel central flotante, Borrado por lotes, Comparador de paquetes, Registros de llamadas y Modo Oscuro integrado con Dark Reader.

Funciona tanto en navegador con Tampermonkey como en modo demo web sin instalación. Distribuida via jsDelivr CDN para acceso instantáneo desde cualquier instancia de MediLab ERP.

## Módulos Incluidos

### 1. Panel Central de Botones
- Barra flotante contextual con acceso rápido a todas las funciones
- Menú de configuración: mostrar/ocultar botones individuales
- Modo compacto (solo íconos) para pantallas pequeñas
- Persistencia de preferencias en `localStorage`

### 2. Borrado por Lotes Adaptativo
- Inyecta **checkboxes por fila** en tabla de órdenes
- **Selector maestro** para marcar/desmarcar todas
- Borrado simultáneo con **control de concurrencia** (máx 2 en paralelo)
- **Prevención Anti-429**: detección automática de rate-limiting
- **Delays adaptativos**: ajusta latencia según respuestas del servidor
- Tolerancia a fallos: reintenta fallos individuales sin detener lote
- Contador dinámico: actualiza líneas restantes en tiempo real

### 3. Comparador de Paquetes
- Analiza pruebas de la orden vs catálogo demo MediLab precargado
- Identifica paquetes incompletos, faltantes y redundantes
- Generación de reportes comparativos
- Sugerencias de optimización

### 4. Gestor de Llamadas
- **CRUD completo**: Crear, Consultar, Editar, Eliminar
- Modales flotantes sincronizadas entre `index.html` y `pages/cliente.html`
- Campos: Fecha/Hora, Duración, Motivo, Notas, Estado
- Validación de inputs con feedback visual
- Persistencia en `localStorage` (`medilab_cliente_llamadas_174546`)
- Búsqueda y filtrado por fecha/estado

### 5. Modo Oscuro (Dark Reader)
- **Dark Reader 4.9+** integrado via CDN
- Toggle persistente entre tema claro/oscuro
- Sincronización entre pestañas
- Preferencia guardada en `localStorage` (`medilab_suite_dark_mode`)

## Arquitectura Técnica

### Compatibilidad
-  **Tampermonkey**: Instalación con 1 clic via URL
-  **Demo Web**: Sin Tampermonkey (usando `demo-loader.js`)
-  **Multi-URL**: Detecta automáticamente dominio y inyecta lógica

### Distribución CDN
```html
<!-- Instalación automática en medilab_erp -->
<script src="https://cdn.jsdelivr.net/gh/evar-7/Lab-Suite-MVP@main/scripts/demo-loader.js"></script>
```

## Flujo de Activación

### Vía Tampermonkey (Producción)
1. Usuario instala extensión Tampermonkey
2. Click en enlace de instalación (URL del script)
3. Script se ejecuta automáticamente en URLs coincidentes
4. Panel aparece en página

### Vía Demo Loader (Sandbox)
1. `demo-loader.js` se carga al abrir medilab_erp
2. Detecta parámetro `?demo=1` o lectura de localStorage
3. Inyecta `medilab-suite.user.js` desde jsDelivr CDN
4. Script se ejecuta con mismas funciones que Tampermonkey

## Resultado

Suite modular y profesional que extiende automáticamente la funcionalidad de MediLab ERP. Funciona sin modificación de código original, es portable (funciona en cualquier instancia de MediLab) y fácil de instalar. Distribución via jsDelivr + Tampermonkey permite actualización automática y acceso instantáneo a nuevas versiones.

