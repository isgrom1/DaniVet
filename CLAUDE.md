# DApp (DaniVet): guía para trabajar en este repositorio

App web instalable (PWA) para médicas y médicos veterinarios que atienden a domicilio en Chile, pensada para iPhone.
Todo funciona en el dispositivo, cifrado, sin servidor. Publicada en **https://isgrom1.github.io/DaniVet/** (GitHub Pages).

## Desde la versión 2.0.0 el código vive en FreelanceVet

DaniVet y FreelanceVet son **una sola app** con dos instalaciones. El código está en el repositorio
**isgrom1/FreelanceVet** (rama `main`). Este repositorio solo tiene:

- `freelancevet.lock`: el commit de FreelanceVet que se publica como DaniVet.
- `.github/workflows/publicar.yml`: descarga ese commit, lo compila con la identidad de DaniVet
  (`VITE_APP_ID=vetcasa`, `VITE_APP_NAME=DApp`), lo prueba (incluido el flujo a domicilio `e2e/domicilio.spec.ts`)
  y lo publica en GitHub Pages, y después ejecuta las pruebas contra la URL real.
- `docs/`: guías de uso, respaldo, pruebas y aspectos legales de DaniVet.

El código anterior (hasta 1.4.2) sigue en el historial de este repositorio.

## Cómo se pide y se publica un cambio

1. Hacer el cambio en FreelanceVet (ver su `CLAUDE.md`), con su versión y sus novedades en `src/changelog.ts`
   (`apps: ['vetcasa']` para las que solo aplican a DaniVet). Las dos apps comparten la versión.
2. Esperar que el flujo de FreelanceVet termine en verde: también prueba la compilación de DaniVet.
3. Aquí: poner en `freelancevet.lock` el commit nuevo de FreelanceVet y hacer push a la rama principal
   `claude/hopeful-faraday-muq85h`. Confirmar que los 4 trabajos de **Pruebas y publicación** terminen en verde.
4. Avisar a Isaac qué cambió y qué revisar en el iPhone.

Para deshacer: volver a poner en `freelancevet.lock` el commit anterior **solo si tiene una versión mayor**
(la app compara versiones crecientes); si no, revertir en FreelanceVet, subir la versión y fijar ese commit.

## Reglas que no se rompen

- **Identidad interna `vetcasa`** (base IndexedDB, prefijos de cifrado, formato `vetcasa-backup`, canal `vetcasa-data`):
  la fija el flujo con `VITE_APP_ID=vetcasa`. **No cambiarla**: dejaría ilegibles los datos y respaldos existentes.
- **Servicios externos:** DaniVet no usa el mapa de OpenStreetMap ni la sincronización con Google Drive (están en
  `SERVICES_BY_APP` de `vite.config.ts` en FreelanceVet). Activarlos necesita autorización de Isaac.
  La lectura opcional de informes con IA (api.anthropic.com, autorizada el 18-10-2026) sigue igual.
- Las reglas clínicas, de seguridad y de interfaz son las de FreelanceVet (`CLAUDE.md` de ese repositorio).
- **Sin autorización explícita de Isaac:** no integrar pagos, no contratar servicios y no cambiar la visibilidad del repositorio.

## Versiones publicadas

- 2.0.0: primera versión compilada desde FreelanceVet: Más › Mi forma de trabajar (medicina general o especialidad;
  a domicilio, en clínicas o ambas), clínicas con montos y cobro mensual, etapa IRIS con nefrología.
- 1.4.2 y 1.4.1: el cursor no salta al escribir en ventanas emergentes ni al usar la barra de formato (18-12-2026).
- 1.4.0: indicaciones con formato y para varios pacientes del mismo tutor (25-10-2026).
- 1.3.0: lectura opcional de informes con IA (21-10-2026).
- 1.2.x: dictado, valores de exámenes y su evolución (18-10-2026).
- 1.1.0: actualización automática, novedades y botón de sugerencias. 1.0.0: primera versión (11-10-2026).
