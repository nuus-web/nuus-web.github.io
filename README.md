# Nuus · portales de aprendizaje

Web estática (sin build): HTML + CSS + JS, con GSAP, ScrollTrigger y Lenis incluidos en `vendor/`.

## Ver en local
Las figuras se recolorean con `mask-image`, así que hay que servirla por http (no abrir con `file://`):

    cd nuus
    python3 -m http.server 5173
    # → http://localhost:5173/        (selector de portales)
    # → http://localhost:5173/#casa   · #oficina · #cole

Atajo de desarrollo: añade `?skip` (`/?skip#casa`) para saltarte la pantalla Enter.

## Dónde tocar
- `js/content.js` → todos los textos, capítulos y escenas de los 3 portales.
- `js/app.js` → motor (escenas, túnel, bolas, órbita, actividades).
- `css/style.css` → estilo. Los colores de cada portal están en `theme` dentro de `content.js`.
- `img/fig/` → figuras en silueta (se recolorean por CSS). Para cambiarlas, sustituye el PNG manteniendo el nombre y actualiza su medida en `FIG` de `app.js`.

## Tipografías
- General Sans: incluida (Fontshare, uso libre).
- ABC Arizona Flare: necesita licencia web de Dinamo. Copia los archivos a `fonts/` como
  `ABCArizonaFlare-Regular.woff2` (y `-Light.woff2`) y se activará sola. Mientras tanto se usa Newsreader.

## Despliegue
`.gitlab-ci.yml` publica en GitLab Pages al subir a la rama principal.

## Portales (réplica estilo Sleep Well con 3D propio)
- `js/sw.js` construye el portal: un único canvas Three.js (`vendor/three.module.min.js`, r160) con colinas, túnel (una sola vez), bolas que caen, objeto Nuus de corcho y esferas flotantes; las secciones HTML se superponen y el scroll (Lenis + ScrollTrigger) mueve la cámara.
- `css/sw.css` contiene el estilo de las secciones. Colores por portal en `TH` dentro de `sw.js`.
- Las fuentes ABC Arizona Flare son **Trial**: sirven para previsualizar, hace falta licencia para publicar.
- Servir con `python3 -m http.server 5173` desde esta carpeta; `?skip#casa` salta la pantalla de entrada.
