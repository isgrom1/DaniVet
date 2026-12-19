# DaniVet (DApp): guía para trabajar en este repositorio

**El 19-12-2026 DaniVet se integró en FreelanceVet** (decisión de Isaac: una sola app para todas las veterinarias
y veterinarios). La app vigente es **https://isgrom1.github.io/FreelanceVet/**, con su código en el repositorio
**isgrom1/FreelanceVet** (ver su `CLAUDE.md`). Ahí, quien atiende a domicilio elige en el inicio
"Medicina general" y "A domicilio".

## Qué queda en este repositorio

- `aviso/`: lo único que se publica en https://isgrom1.github.io/DaniVet/ (GitHub Pages):
  - `index.html`: aviso estático "DApp ahora es FreelanceVet" con el enlace y los pasos. Sin scripts ni servicios externos.
  - `sw.js`: reemplaza al service worker de la app instalada. Se activa de inmediato, borra **solo** las cachés de
    `/DaniVet/` (FreelanceVet comparte el dominio `isgrom1.github.io` y no se toca), se desinstala y recarga las
    ventanas, que muestran el aviso. **No borra la base de datos local** (`vetcasa`). No quitar este archivo:
    sin él la app instalada seguiría abriendo la versión vieja guardada.
- `.github/workflows/publicar.yml`: revisa el aviso, lo publica desde la rama principal
  (`claude/hopeful-faraday-muq85h`) y comprueba la URL real.
- `docs/` y el historial: la app DaniVet hasta 1.4.2 (código en el historial de git).

## Reglas

- Los cambios de la app se hacen en FreelanceVet, no aquí.
- Si alguna vez se vuelve a publicar una app en esta dirección, su versión debe ser mayor que 2.0.0 y debe conservar
  la identidad interna `vetcasa` (base de datos, cifrado y formato de respaldo `vetcasa-backup`).
- **Sin autorización explícita de Isaac:** no integrar pagos, no contratar servicios y no cambiar la visibilidad del repositorio.

## Versiones publicadas

- Aviso de integración en FreelanceVet (19-12-2026). La 2.0.0 compilada desde FreelanceVet no se llegó a publicar aquí.
- 1.4.2 y 1.4.1: el cursor no salta al escribir en ventanas emergentes ni al usar la barra de formato (18-12-2026).
- 1.4.0: indicaciones con formato y para varios pacientes del mismo tutor (25-10-2026).
- 1.3.0: lectura opcional de informes con IA (21-10-2026).
- 1.2.x: dictado, valores de exámenes y su evolución (18-10-2026).
- 1.1.0: actualización automática, novedades y botón de sugerencias. 1.0.0: primera versión (11-10-2026).
