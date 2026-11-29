# Changelog

Todos los cambios relevantes de este proyecto se documentan en este archivo.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto usa [versionado semántico](https://semver.org/lang/es/).

## [0.2.0] - Sin publicar

Visor XR y reinicio del armado. Requiere [Bitácora API](https://github.com/ChTole/bitacora-api) 0.2.0 (contrato del tablero 1.1).

### Agregado

- Opción Visor XR en el filtro de dispositivo.
- Sección Por dispositivo: finalización, resolución correcta y tiempo de armado de escritorio, móvil y visor, con una advertencia sobre los tiempos.
- Tarjeta de reinicios y gráfico de resolución correcta con y sin reinicio.
- Detalle de sesión: dispositivo, tabla de intentos cuando hubo reinicios, y cada reinicio marcado en el recorrido.
- Columna Dispositivo en la lista de sesiones.

### Cambiado

- El filtro de dispositivo usa `device` en lugar de `mobile`.
- Los gráficos de comparación por mueble se generalizan para cualquier agrupación, y el de ayuda pasa a ser un gráfico genérico de resolución correcta por grupo.

## [0.1.0] - 2026-11-24

Primera versión publicada en <https://bitacora-tablero.netlify.app>.

### Agregado

- Página de inicio con las simulaciones que tienen datos, sus sesiones y la fecha de la última.
- Tablero del Taller de Ensamblado:
  - KPIs generales y resultado de las sesiones;
  - evolución en el tiempo;
  - comparación por mueble;
  - rango de duración;
  - impacto de la ayuda;
  - motivos de error y mapa de calor de uniones.
- Filtros por mueble, dispositivo y rango de fechas.
- Listado de sesiones cerradas con búsqueda por alias, y detalle de cada sesión con su recorrido.
- Aviso de arranque en frío mientras la API de Render se despierta.
- Gráficos con ECharts cargados de forma diferida, con una paleta validada para daltonismo y formato numérico es-AR.
- `robots.txt`, `sitemap.xml`, `llms.txt` y el manifiesto ARD en `/.well-known/ard.json`.
- Entorno de desarrollo con Docker y despliegue en Netlify.

### Accesibilidad

- Textos secundarios con colores sólidos y un contraste de 4,5:1 o más.

[0.2.0]: https://github.com/ChTole/bitacora-tablero/releases/tag/v0.2.0
[0.1.0]: https://github.com/ChTole/bitacora-tablero/releases/tag/v0.1.0