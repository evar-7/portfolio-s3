---
title: LAB SUITE MVP para Medilab ERP
slug: userscripts-automation
shortDescription: Suite de scripts para automatizar tareas web y mejorar experiencia de usuario en Medilab ERP
order: 2
tags:
  - Userscripts
  - JavaScript
  - Automatización Web
  - Mejora de UX
  - Tampermonkey
demo: https://evar-7.github.io/medilab_erp/
repo: https://github.com/evar-7/medilab_erp
image: https://res.cloudinary.com/om5xixmn/image/upload/v1792732715/medium_portada_1_cec2944678.png
gallery:
  - https://res.cloudinary.com/om5xixmn/image/upload/v1797355038/PaginaPrincipal.png
  - https://res.cloudinary.com/om5xixmn/image/upload/v1797355039/Cliente.png
---

Suite de userscripts diseñada específicamente para Medilab ERP, automatizando tareas repetitivas y mejorando significativamente la experiencia de usuario a través de optimizaciones funcionales.

Los scripts enfatizan la automatización de workflows comunes, mejora de interfaz y agilización de procesos administrativos mediante inyección dinámica en el DOM y manipulación del estado de la aplicación. La suite está en **migración progresiva a extensión para navegador MV3**. Actualmente funciona como un MVP de herramientas de automatización pueden transformar flujos administrativos repetitivos.

## Impacto en la Eficiencia del Equipo

Los colaboradores que utilizan estos userscripts experimentan mejoras sustanciales en su productividad diaria:

**Automatización sin cambio de contexto**
- Los scripts operan de manera transparente dentro del mismo contexto de Medilab ERP
- No requieren salir del sistema ni cambiar de pestaña para realizar tareas frecuentes
- Integración seamless con el flujo natural de trabajo del usuario
- Mantienen el estado y contexto de la sesión en todo momento

**Reducción de pasos operacionales**
- Borrado por lotes: reduce de múltiples clicks individuales a una sola acción con confirmación
- Gestor de llamadas: organiza datos en la misma página sin exportar/importar archivos
- Panel de botones: accesos directos que evitan navegar por menús anidados
- Estimado: **40-60% reducción de clicks** en operaciones administrativas rutinarias

**Continuidad de Flujo**
- Los colaboradores permanecen en la vista de trabajo sin distracciones
- Automatización de pre-llenado y validación en tiempo real
- Confirmaciones inteligentes que previenen errores sin interrumpir el flujo
- El contexto visual y datos actuales siempre disponibles simultáneamente

## Funcionalidades Principales

**Borrado por Lotes**
- Automatiza la eliminación de múltiples registros
- Interfaz simplificada para selección en masa
- Confirmación de acciones peligrosas
- Uso directo en la tabla de datos sin cambiar de página

**Modo Oscuro**
- Tema oscuro aplicado dinámicamente a toda la interfaz
- Almacenamiento de preferencias del usuario
- Ajuste automático según configuración del sistema
- Mejora visual y reducción de fatiga ocular en jornadas largas

**Gestor de Registro de Llamadas**
- Organización y filtrado de logs de llamadas
- Búsqueda avanzada y categorización
- Exportación de datos registrados
- Interfaz paralela integrada que no requiere cambiar entre pestañas
- Vista consolidada de histórico sin abandonar el contexto operacional

**Panel de Botones**
- Accesos rápidos a funciones frecuentes
- Personalización de shortcuts personalizados
- Mejora significativa de flujo de trabajo
- Reducción de navegación por menús profundos de Medilab
- Disponible contextualmente según la página actual

## Arquitectura de Ejecución

- **Inyección en DOM**: MutationObserver para detectar cambios en tiempo real
- **Manipulación de Estado**: Interacción con elementos del DOM y atributos globales
- **Persistencia Local**: Local Storage para preferencias y configuraciones
- **Event Listeners**: Captura de eventos para automatización de acciones

## Stack Técnico

- **Lenguaje**: JavaScript ES6+
- **Gestor de Scripts**: Tampermonkey/Greasemonkey
- **Manipulación DOM**: Vanilla JS (selectors, insertBefore, appendChild)
- **Persistencia**: Local Storage
- **Plataforma Objetivo**: Medilab ERP

## Mecanismos de Funcionamiento

**Ejecución Automática**
- Scripts ejecutados en contexto de ventana del navegador
- Acceso a variables globales y objetos de la página
- Integración transparente con Medilab ERP

**Detección de Cambios**
- MutationObserver para escuchar modificaciones del DOM
- Reinicialización de funcionalidades al cargar nuevas vistas
- Sincronización con navegación SPA

**Almacenamiento de Preferencias**
- Configuraciones guardadas en Local Storage
- Restauración automática al recargar página
- Sincronización entre pestañas del mismo origen

## Implementación

**Selectors Específicos**
- Targeting de elementos únicos de Medilab ERP
- Clases y IDs mapeados a funcionalidades
- Validación de estructura del DOM

**Manipulación Reactiva**
- Listeners en botones y formularios
- Inyección de CSS dinámico para modo oscuro
- Creación de elementos interactivos personalizados

## Resultado

Suite funcional que transforma la experiencia en Medilab ERP mediante automatización inteligente. Los scripts ejecutan independientemente pero pueden trabajar juntos (ej: modo oscuro + panel de botones). Cada script es modular y se puede activar/desactivar sin afectar los demás, proporcionando flexibilidad máxima en la personalización del flujo de trabajo.

## Hoja de Ruta: Migración a Extensión MV3

**Estado Actual (MVP)**
- Suite de userscripts completamente funcional en Tampermonkey
- Validación de concepto exitosa con usuarios reales
- Base sólida de requisitos y patrones documentados

**Próxima Fase: Extensión Nativa MV3**
- Migración a arquitectura de extensión moderna compatible con Chrome, Firefox y navegadores Chromium
- Mejoras en seguridad y permisos granulares mediante Manifest V3
- Interfaz de configuración dedicada (popup y opciones)
- Mejor integración con APIs nativas del navegador
- Distribución a través de web stores oficiales

