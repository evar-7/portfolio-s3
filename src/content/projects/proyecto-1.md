---
title: Portfolio con AWS + GitHub Actions
slug: Portfolio-AWS
shortDescription: Portafolio personal con pipeline CI/CD automatizado en AWS y CloudFront
order: 1
tags:
  - AWS
  - GitHub Actions
  - CloudFront
  - Cloudflare Worker
  - Astro
  - DevOps
demo: https://www.erickops.dev
repo: https://github.com/evar-7/portfolio-s3
image: https://res.cloudinary.com/om5xixmn/image/upload/v1797206481/PortfolioPortada.png
gallery:
  - https://res.cloudinary.com/om5xixmn/image/upload/v1797207331/Arch-diagram.png
  - https://res.cloudinary.com/demo/image/upload/w_800,h_600,c_fill/portfolio-aws-2.jpg
isCurrentPortfolio: true
---

Portafolio personal desplegado con arquitectura serverless en AWS, automatizado con un pipeline CI/CD completo en GitHub Actions.

Se muestra uso de infraestructura en la nube (AWS) y automatización de despliegues, integra múltiples servicios para lograr un flujo de deployment completamente automatizado desde git.

## Arquitectura de Deployment

- **S3 + CloudFront**: Hosting estático con CDN global
- **GitHub Actions**: Pipeline CI/CD automatizado en cada push
- **Cloudflare Worker**: Serverless edge function para manejo de formularios
- **Cache Management**: Invalidación automática de CloudFront post-deploy

## Pipeline CI/CD

Flujo completo automatizado:

1. **Build**: Compila proyecto Astro con variables de entorno
2. **Validación**: Verifica integridad del output
3. **Deploy S3**: Sincroniza archivos compilados al bucket
4. **Cache Invalidation**: Limpia CloudFront (`/*`)
5. **Worker Update**: Actualiza secretos de Cloudflare (Telegram)

## Stack técnico

- **Framework**: Astro 6.3.7 (SSG)
- **Runtime**: Node.js 22+
- **Cloud**: AWS (S3, CloudFront)
- **Edge**: Cloudflare Workers + KV Storage
- **CI/CD**: GitHub Actions
- **Secretos**: GitHub Secrets (gestión segura de credenciales)

## Funcionalidades

- Formulario de contacto con rate limiting (5 req/IP/hora)
- Protección anti-bot con honeypot
- Deduplicación de mensajes
- Sanitización de inputs
- Notificaciones a Telegram via Worker
- Validación de email con regex

## Configuración DevOps

**Secretos AWS en GitHub:**
- Credenciales IAM (Access Key + Secret)
- Región y bucket S3
- Distribution ID de CloudFront

**Bindings Cloudflare:**
- KV Storage para rate limiting
- Variantes de entorno (Telegram credentials)

## Resultado

Sitio completamente automatizado con arquitectura cloud-native. Cada push a main dispara el flujo completo: build → validación → deploy → cache invalidation en menos de 2 minutos. Se integran múltiples servicios cloud y se automatizan workflows complejos.
