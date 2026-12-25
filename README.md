# Retrato Café: landing y carta digital

Demo de sitio web bilingüe (español e inglés) para Retrato Café, una cafetería de Sopocachi, en La Paz, Bolivia.
La página se plantea como un **libro ilustrado por capítulos** e incluye una carta con buscador, pensada para abrirse
desde el celular en lugar de un PDF.

> **Propuesta no oficial.** No es el sitio del café ni está publicada. Los dibujos son provisionales, y la dirección,
> el horario y los precios están por confirmar.

![Portada: persona leyendo detrás de un libro rojo ante una pared con cuadros](docs/capturas/portada.webp)

| El lugar | El café | La carta |
|---|---|---|
| ![Sala con estante, sofá verde y tocadiscos](docs/capturas/el-lugar.webp) | ![Selector de sabores y eje de dulzura a acidez](docs/capturas/el-cafe.webp) | ![Carta con buscador y secciones](docs/capturas/carta.webp) |

## Qué incluye

**Página principal** (`maqueta/index.html`)

- **Portada** ilustrada, con una animación ligada al desplazamiento.
- **El lugar:** la sala, con un espacio reservado para una foto real.
- **El café:** eliges un sabor y ves qué granos lo tienen, según la descripción de la carta. Incluye el eje
  Dulzura-Acidez y los seis métodos de preparación.
- **La carta:** adelanto de cinco platos y bebidas con nombre propio.
- **Visítanos:** cómo llegar, WhatsApp, teléfono, accesibilidad y redes.

**Carta digital** (`maqueta/carta.html`)

- 96 productos en 17 secciones, con precios en bolivianos.
- Buscador que ignora tildes y encuentra por nombre, descripción o sección en los dos idiomas.
- Menú de secciones que marca dónde estás mientras te desplazas.

**En todo el sitio**

- Selector ES/EN; el idioma va en la dirección (`?lang=en`), así que se puede compartir.
- Uso con teclado, textos para lectores de pantalla y respeto por la preferencia de menos movimiento.

### El eje Dulzura-Acidez

La carta no indica en qué punto del eje va cada grano, así que la página no lo inventa. Con «Colocar los granos en el
eje» se ubica cada uno arrastrándolo o con las flechas del teclado. Las posiciones se guardan solo en ese dispositivo.

## Tecnología

HTML, CSS y JavaScript sin framework ni dependencias. Un script de Node genera las dos páginas a partir de los datos.
Las ilustraciones son SVG escritos en el código, y las tipografías (Libre Caslon Display y Jost) van incluidas.

## Cómo usarlo

Requisito: Node.js (probado con la versión 24). No hay paquetes que instalar.

```bash
node maqueta/build.mjs                  # genera index.html y carta.html
python3 -m http.server 8000 -d maqueta  # abre http://localhost:8000
```

El generador avisa qué textos faltan traducir y se detiene si un producto destacado o un método no coincide con la carta.

### Cambiar un producto o un precio

1. Edita `data/menu.json`, la única fuente de productos y precios.
2. Si cambiaste textos, agrega la traducción en `maqueta/en.json` (descripciones y secciones) o
   `maqueta/en-nombres.json` (nombres de productos).
3. Ejecuta `node maqueta/build.mjs`. No edites `index.html` ni `carta.html` a mano: se sobrescriben.

## Estructura

```
data/menu.json             carta: secciones, productos, precios y métodos
maqueta/build.mjs          generador: portada, El café y la carta
maqueta/capitulos.mjs      El lugar, adelanto de la carta y Visítanos
maqueta/eje.js             interacción del eje Dulzura-Acidez
maqueta/en.json            traducciones de textos
maqueta/en-nombres.json    traducciones de nombres de productos
maqueta/*.css              base y estilos por página
maqueta/fonts/             tipografías y sus licencias
maqueta/index.html         página generada
maqueta/carta.html         página generada
docs/capturas/             imágenes de este README
```

## Estado y pendientes

La maqueta está completa. Falta confirmar con el café:

- [ ] Horario y dirección exacta
- [ ] Precios vigentes (los actuales son del «Menú LP v2.5», consultado el 23 de diciembre de 2026)
- [ ] Posición de cada grano en el eje
- [ ] Permiso para usar su logo, fotos e ilustraciones

Las páginas llevan `noindex` para que los buscadores no las muestren si algún día se alojan como demo.

## Créditos y licencias

- Libre Caslon Display y Jost: [SIL Open Font License 1.1](maqueta/fonts/).
- El nombre y la carta pertenecen a Retrato Café.
- El código no declara licencia: todos los derechos reservados.
