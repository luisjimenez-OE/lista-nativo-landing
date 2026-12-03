# Lista Nativo: landing v2 (propuesta)

Maqueta navegable en HTML de la landing **«100 palabras y frases para sonar como un nativo»** de Open English y de su página de gracias, con los ajustes de UI/UX y de marca aprobados en la revisión de diseño.

- **Demo en línea:** https://luisjimenez-oe.github.io/lista-nativo-landing/ (GitHub Pages; se actualiza sola con cada cambio en `main`).
- **Estado:** propuesta de diseño. No es la landing oficial ni está aprobada por Legal.
- **Diseño en Figma:** [Lista Nativo · Landing tuneada (propuesta)](https://www.figma.com/design/dMAw0MMDnYRlIppNQerz0D), página «Propuesta v2 (marca OE)».
- **Origen:** la copia estática de `/lp/guia-pronunciacion/` (borrador del PR #84 de `oe-web-nextjs`).

## Cómo verla

Entra a la [demo en línea](https://luisjimenez-oe.github.io/lista-nativo-landing/) o abre `index.html` en el navegador. No necesita servidor ni instalación.

**Link de cada video.** La etiqueta del hero conecta con el video de donde viene la persona. Sin parámetros dice «La lista del video, gratis». Si el link trae la palabra que la persona comentó, la muestra: por ejemplo, [`?palabra=nativo`](https://luisjimenez-oe.github.io/lista-nativo-landing/?palabra=nativo) muestra «Comentaste «NATIVO» · Aquí está tu lista». También lee `utm_term`, así que sirve el UTM de palabra clave de cada video.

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
- **El PDF está abierto.** En la demo se descarga sin llenar el formulario, porque el repo es público.
