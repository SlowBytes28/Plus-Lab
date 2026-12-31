<p align="center"><img src="chromium/icon128.png" width="88" alt="Plus Lab"></p>
<h1 align="center">Plus Lab</h1>
<p align="center">Una extensión independiente para personalizar YouTube.</p>

**Plus Lab 2.3.1: edición principal para tiendas de navegadores, candidata.** Es una variante de [YouTube+](https://github.com/SlowBytes28/YouTube-Plus), con identidad e icono propios. La edición clásica YouTube+, con sus cinco presets, sigue disponible en ese repositorio.

## Descargas y estado

[Ver todas las versiones en GitHub Releases](https://github.com/SlowBytes28/Plus-Lab/releases)

- [Chromium / Opera — Plus Lab 2.3.1 (ZIP)](https://github.com/SlowBytes28/Plus-Lab/releases/download/v2.3.1/Plus-Lab-2.3.1-Chromium-CANDIDATO.zip).
- [Firefox — Plus Lab 2.3.1 (ZIP candidato)](https://github.com/SlowBytes28/Plus-Lab/raw/refs/heads/main/releases/Plus-Lab-2.3.1-Firefox-CANDIDATO.zip): sin firmar, solo pruebas temporales; identificador independiente.
- Corrección de región: EE. UU. sin abrir el menú de perfil. 16 pruebas de regresión; validación en el navegador del usuario pendiente.

### Versión anterior 2.3.0

- [Chromium / Opera — Plus Lab 2.3.0 (ZIP)](https://github.com/SlowBytes28/Plus-Lab/releases/download/v2.3.0/Plus-Lab-2.3.0-Chromium-CANDIDATO.zip): extraé el archivo y cargá la carpeta con `manifest.json` en modo desarrollador.
- [Firefox — código candidato 2.3.0 (ZIP)](https://github.com/SlowBytes28/Plus-Lab/releases/download/v2.3.0/Plus-Lab-2.3.0-Firefox-CANDIDATO.zip): **no firmado**, carga temporal desde `about:debugging#/runtime/this-firefox`. No es un XPI instalable de forma permanente.
- **Mozilla Add-ons:** 2.3.0 pendiente de revisión; se prepara la corrección 2.3.1 independiente. Se agregará aquí el enlace oficial al entrar en catálogo.
- **Opera Add-ons:** ficha y capturas enviadas; moderación pendiente. Se agregará el enlace oficial cuando se publique.

Si necesitás instalar permanentemente en Firefox ahora, la versión original [YouTube+ 2.2.1 tiene XPI firmado](https://github.com/SlowBytes28/YouTube-Plus/releases/tag/v2.2.1).

## Tutorial de instalación

Dos guías ilustradas, no capturas reales. El ZIP de Chromium es una instalación manual; en Firefox la carga del candidato es temporal hasta la firma y revisión de Mozilla.

### Chromium · Opera, Chrome y compatibles

![Guía ilustrada: descargar y extraer ZIP 2.3.1, activar modo desarrollador en Opera o Chromium, cargar la carpeta con manifest.json y recargar al actualizar.](assets/plus-lab-chromium-instalacion.gif)

### Firefox · instalación temporal

![Guía ilustrada: activar carga temporal de Firefox mediante about:debugging; firma permanente pendiente de Mozilla.](assets/plus-lab-firefox-instalacion.gif)

## Funciones

- Barra lateral configurable y Ajustes integrados en YouTube.
- Apariencia con icono nativo o marca Plus Lab, selector de color y arcoíris temporal.
- Preferencias de reproducción: calidad disponible, audio y títulos originales, subtítulos, reproducción automática y ajustes de audio.
- SponsorBlock opcional con marcas de segmentos y omisión manual o automática, sujeto a permisos.
- Preferencias locales, sin telemetría propia. No desbloquea funciones de pago ni incluye descargador.

## Código

[Chromium](chromium/) · [Firefox](firefox/) — ambos directorios contienen el código sin minificar y sus manifiestos específicos. Las compilaciones candidatas corresponden a estas carpetas. La comprobación estática no equivale a pruebas en navegadores físicos.

[Política de privacidad](PRIVACY.md) · [Proyecto original YouTube+](https://github.com/SlowBytes28/YouTube-Plus)

Plus Lab es independiente de Google, YouTube y SponsorBlock. YouTube es una marca de Google LLC. El código propio se comparte para consulta; no se concede una licencia de redistribución del código original. Se respetan las licencias de recursos de terceros.
