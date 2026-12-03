# Lista Nativo: landing v2 (propuesta)

Maqueta navegable en HTML de la landing **«100 palabras y frases para sonar como un nativo»** de Open English y de su página de gracias, con los ajustes de UI/UX y de marca aprobados en la revisión de diseño.

- **Estado:** propuesta de diseño. No está publicada ni aprobada por Legal.
- **Diseño en Figma:** [Lista Nativo · Landing tuneada (propuesta)](https://www.figma.com/design/dMAw0MMDnYRlIppNQerz0D), página «Propuesta v2 (marca OE)».
- **Origen:** la copia estática de `/lp/guia-pronunciacion/` (borrador del PR #84 de `oe-web-nextjs`).

## Cómo verla

Abre `index.html` en el navegador. No necesita servidor ni instalación.

| Archivo | Qué es |
|---|---|
| `index.html` | La landing. Es responsive: se adapta del teléfono al escritorio (corte en 1024 px). |
| `gracias.html` | La página de gracias con la tarjeta de descarga y la encuesta de demo. |
| `css/styles.css` | Estilos. Los colores y tipografías están como variables al inicio. |
| `css/fonts.css` | Poppins (600, 700) e Inter (400–700), servidas desde `assets/fonts`. |
| `js/main.js` | Comportamiento de la demo: pasos del formulario, barra fija, cookies y encuesta. |
| `descargas/` | El PDF que se entrega. |
| `assets/img/` | Logo, foto de Andrés recortada, imágenes de clases y la flecha de los heroes de Core. |

## Qué hace la demo y qué no

- **El formulario no envía datos.** Valida los campos, pasa al paso 2 y abre `gracias.html`. En el sitio el envío lo hace el formulario compartido de `oe-web-nextjs`.
- **No hay medición.** No incluye GTM, VWO, Hotjar ni el envío del lead.
- **El teléfono del encabezado está fijo** (+1-855-244-4040). En el sitio cambia según el país del visitante.
- **El prefijo +52 viene seleccionado** para la demo. En el sitio se toma del país del visitante.
- **La ruta Junior no está.** Si el curso es para un hijo o hija menor de 14 años, el sitio lleva a la confirmación de Junior, sin descarga.
- **La confirmación de gracias es un resumen.** Debajo de la tarjeta de descarga el sitio muestra la confirmación compartida de LATAM, que no se modifica.

## Cambios frente a la landing actual

**Marca (brand.openenglish.com)**
- Tipografías Poppins (titulares, botones, números) e Inter (texto), en lugar de Wix Madefor.
- Paleta oficial: OE Blue `#0066FF → #0099FF`, Sunny Orange `#FF6600 → #FF9900`, Fun Yellow `#FFFF00`, OE Aqua `#00DDDD`, Soft Blue `#E5F5FF`, Pacific Blue `#000066`, Achievable Green `#66FF00`.
- Encabezado sin selector de país.
- Todos los botones con degradado naranja, 56 px de alto, flecha y sombra.

**UI/UX**
1. Titular sin la barra («palabras y frases»), más chico (38 px en escritorio) y texto de apertura más corto. El formulario completo entra en la primera pantalla de 1440 × 900: Nombre y Apellido en una fila, Celular y Correo en otra, y «Paso 1 de 2» junto al título del formulario.
2. Los tres avisos obligatorios juntos en el formulario: lista gratis, oferta especial y llamada del asesor.
3. Hero con recursos de los heroes de Core: fondo OE Blue, etiqueta «Descarga gratis», aro naranja detrás de Andrés, flecha verde hacia el formulario, maqueta del PDF con sello «GRATIS · EN PDF» y tarjeta «Qué incluye».
4. «¿Qué pasa después?» como recorrido de 3 pasos con un botón al final.
5. Sección «Un adelanto de tu lista» con los 7 temas como índice y frases reales del PDF.
6. Llamado final en azul OE con el botón resaltado.
7. Barra fija en el teléfono cuando el formulario sale de la vista.
8. Paso 2 sin el título duplicado, edades en orden y en botones, y botón «Recibir mi lista».
9. Tarjeta de descarga más visible en gracias.
10. Franja de descarga dentro de la encuesta.
11. Logo de Open Education en el pie.

## Pendientes antes de publicar

- **Legal:** el consentimiento ahora nombra el botón real: «Al pulsar «Quiero mi lista»…» en el paso 1 y «Al pulsar «Recibir mi lista»…» en el paso 2. Antes decía «Continuar». Legal tiene que aprobar ese cambio.
- **Marketing:** aprobar los textos nuevos (pasos, «Así de simple», «Lo que vas a recibir», «Qué incluye», llamado final). Ninguno incluye cifras de la oferta.
- **Foto de Andrés:** el recorte sale de la versión 2x que ya usa el sitio (770 × 871 px, sin IA). En escritorio se muestra a casi el doble de densidad, así que se ve nítida también en pantallas retina. Si se quiere usar más grande, pedir el original a Marca.
- **Ingeniería:** la plantilla del sitio usa Wix Madefor; el cambio a Poppins e Inter, el selector de país, la barra fija y el paso 2 dependen de componentes compartidos.
- **Contraste:** el texto blanco sobre el naranja de los botones sigue el estilo de los heroes de Core, pero está por debajo de 4.5:1. Conviene validarlo con accesibilidad.
