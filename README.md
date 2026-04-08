### Arquitectura del proyecto

- **Landing Page (Astro)**: página pública rápida y SEO-first.
- **Webapp Dashboard (Next.js + React)**: CRUD y experiencia de usuario.
- **REST API (FastAPI)**: API para la integración con la aplicación.
- **Infra (Docker)**: entorno reproducible y consistente.
- **CI/CD (GitHub Actions)**: pipeline de despliegue automático.
- **DATABASE (PostgreSQL)**: base de datos para la persistencia de los datos.

### Estructura sugerida del repo

```txt
taskstreamer/
  apps/
    landing/        # Astro
    dashboard/      # Next.js
    api/            # FastAPI
  docker-compose.yml
  README.md
```
