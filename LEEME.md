# Carta de janito — instrucciones

## Poner tus imágenes (solo desde el código/carpeta)
Los visitantes NO pueden subir nada. Copia tus fotos a `images/` con el nombre `hoja-número.jpg` (también sirven png, jpeg, webp):
- `ropa-1` baggy, `ropa-2` playeras, `ropa-3` camisas, `ropa-4` calcetines, `ropa-5` bóxers
- `tenis-1` diario, `-2` blancos/lisos, `-3` de color, `-4` edición especial, `-5` otros
- `setup-1` light bar, `-2` soporte audífonos, `-3` micrófono, `-4` brazo monitor, `-5` otros
- `cubos-1` 2x2, `-2` 5x5, `-3` Mirror, `-4` Square-1, `-5` Megaminx
- `perfinv-1` a `perfinv-5`: perfumes de invierno (hoja nueva antes de la F1)
- `perfcal-1` a `perfcal-5`: perfumes para el calor
- `f1-1` gorras, `-2` playeras, `-3` LEGO, `-4` Hot Wheels/escala, `-5` otros coleccionables
- `p81-1` a `p81-6`: merchandising de Piastri #81 (última hoja)
Ejemplo: `images/ropa-1.jpg`. Cada foto llena su recuadro del collage (se recorta, no se deforma).
Para ver el nombre exacto de cada hueco, abre la página con `?edit` al final (`index.html?edit`). Sin eso los visitantes solo ven "Aquí va mi referencia".
Consejo: reduce las fotos a ~1200 px de ancho.

## Editar textos y huecos
Arriba de `script.js` (`CATS`): cambia títulos, notas y la lista `tiles` (cada elemento = un hueco de foto; 5 o 6 por hoja da el collage diseñado, otra cantidad se acomoda en cuadrícula). `ORDER` define el orden de las hojas.

## Publicar con enlace privado
Sube la carpeta a Netlify Drop, Cloudflare Pages o GitHub Pages y comparte el enlace (ya incluye `noindex`).

## Enlaces de compra
Abre `enlaces.js` (es el único archivo que tocas para esto). Pega cada link entre las comillas, junto al nombre del artículo, por ejemplo `'ropa-1':'https://tienda.com/articulo',`. Los recuadros con link muestran "Ver en tienda" y abren la página en otra pestaña; los que quedan vacíos no son clicables. Para cambiar un link, edita el archivo y vuelve a subir la carpeta: los visitantes solo pueden hacer clic, no editar nada. (Los links sí son visibles para quien vea el código de la página, como cualquier enlace.)

## Ajuste automático de imágenes
Puedes usar fotos de cualquier tamaño o proporción. Cada foto llena su recuadro sin deformarse (se centra y recorta un poco lo que sobra). Si la foto es muy distinta al recuadro (por ejemplo una foto vertical muy alta), se muestra completa, sin recortar, y el espacio sobrante se rellena con una versión difuminada de la misma foto. Se reajusta sola al girar el celular o cambiar el tamaño de la ventana.

## Pistas
Antes de cada tema hay una hoja con un regalito 🎁 que, al abrirlo, muestra la pista de la hoja que sigue. Edita el texto en el campo `clue` de cada tema en `script.js`. El aviso de "mera sugerencia" está en la primera hoja (`index.html`, clase `aviso`).

## Sugerencias privadas de perfumes
`sugerencias.js` tiene ideas de perfumes para cada hueco. Solo las ves abriendo `index.html?edit`: aparecen dentro del recuadro vacío, junto al nombre de la imagen que debes poner. **No subas `sugerencias.js` al publicar** (la página funciona igual sin él) y nadie más verá esas ideas. Para ponerles enlace, usa las claves `perfinv-1`...`perfcal-5` en `enlaces.js`.

## Tallas
Están en las pistas (`clue`) de ropa (M oversize, CH talla justa) y tenis (MX 27 cm).
