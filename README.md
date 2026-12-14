# Portfolio - AWS + GitHub Actions Pipeline

Portafolio personal desplegado con arquitectura serverless en AWS, automatizado con GitHub Actions CI/CD.

## Arquitectura

```
GitHub Repository (main branch)
         ↓
  GitHub Actions Workflow
         ↓
      ┌─────────────────────────┬──────────────────────┐
      ↓                         ↓                      ↓
   Build S3            CloudFront Cache      Cloudflare Worker
   Upload          Invalidation (CDN)        Secrets Update
```

## Pipeline de deployment

**Trigger:** Push a rama `main`

### Pasos del Workflow (`.github/workflows/deploy.yml`)

1. **Checkout** - Obtiene el código del repositorio
2. **Node.js Setup** - Configura Node.js v22
3. **Install Dependencies** - `npm ci`
4. **Build** - `npm run build` (genera carpeta `dist/`)
5. **Verify Build** - Valida que `dist/` no esté vacío
6. **AWS Credentials** - Autentica con AWS usando GitHub Secrets
7. **S3 Sync** - Sincroniza archivos generados al bucket S3
8. **CloudFront Invalidation** - Invalida cache de la CDN (paths `/*`)
9. **Cloudflare Worker Update** - Actualiza secretos del Worker (Telegram)

## Stack Técnico

- **Framework:** Astro 6.3.7
- **Runtime:** Node.js ≥22.12.0
- **Build:** npm (Node Package Manager)

## Componentes AWS

- **S3** - Almacenamiento estático (hosting)
- **CloudFront** - CDN para distribución global y cache
- **CloudFront Invalidation** - Limpieza de cache post-deploy

## Cloudflare Worker

Servicio serverless que:
- Recibe requests POST desde formulario de contacto
- Valida y sanitiza inputs
- Implementa rate limiting (5 requests/IP/hora)
- Detecta bots con honeypot
- Deduplicación de mensajes (10 min)
- Envía mensajes a Telegram

**Bindings:** KV Storage para rate limiting y deduplicación

## Desarrollo Local

```bash
# Instalar dependencias
npm ci

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview
```

## Configuración de Credenciales

Las credenciales AWS se gestionan en GitHub Secrets (no versionadas). El workflow autentica usando `aws-actions/configure-aws-credentials@v4`.

**Permisos IAM requeridos:**
- `s3:*` en bucket específico
- `cloudfront:CreateInvalidation`

## Validaciones en Workflow

- ✓ Verifica que `dist/` no esté vacío tras build
- ✓ Valida respuesta de deploy a S3
- ✓ CloudFront invalidation con paths globales (`/*`)
- ✓ Cloudflare Worker update con `continue-on-error: true`

## Archivos Clave

```
.github/workflows/deploy.yml    - Pipeline CI/CD
cloudflare-worker.js            - Código del Worker (serverless)
astro.config.mjs                - Configuración de Astro
package.json                    - Dependencias y scripts
.env.example                    - Template de variables de entorno
```

## Variables de Entorno (GitHub Secrets)

| Secret | Descripción |
|--------|-------------|
| `AWS_ACCESS_KEY_ID` | Credencial IAM para AWS |
| `AWS_SECRET_ACCESS_KEY` | Clave secreta IAM |
| `AWS_REGION` | Región AWS (ej: `us-east-2`) |
| `AWS_BUCKET_NAME` | Nombre del bucket S3 |
| `CLOUDFRONT_DISTRIBUTION_ID` | ID de distribución CloudFront |
| `CLOUDFLARE_ACCOUNT_ID` | ID de cuenta Cloudflare |
| `CLOUDFLARE_API_TOKEN` | Token API de Cloudflare |
| `TELEGRAM_BOT_TOKEN` | Token del bot de Telegram |
| `TELEGRAM_CHAT_ID` | ID de chat para notificaciones |
| `PUBLIC_WORKER_URL` | URL del Cloudflare Worker |
| `PUBLIC_SITE_URL` | URL del sitio (ej: `https://www.erickops.dev`) |

