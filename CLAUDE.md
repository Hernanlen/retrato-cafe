# Retrato Café: landing + carta digital

Demo para proponerle una web a Retrato Café (Sopocachi, La Paz). El café aún no es cliente. Responder en español.

## Leer antes de diseñar
- Notas: `/home/gatocosmico/Documents/Obsidian Vault/Retrato Café/` (empezar por `00 Índice.md`; el brief es `06 Propuesta web.md`)
- Carta: `data/menu.json`, fuente única de productos y precios (en español; falta traducir)

## Decisiones tomadas
- Bilingüe español/inglés, con selector visible en la página principal
- Solo La Paz; no mencionar Santa Cruz
- Concepto: libro ilustrado por capítulos; momento central, el eje Dulzura-Acidez
- Estilo aprobado (23 dic 2026): portada de `maqueta/`, con tapiz verde botella, zócalo de madera, cuadros a tinta y quien lee con suéter mostaza y libro rojo
- Stack (24 dic 2026): HTML estático generado con `maqueta/build.mjs`, sin framework ni panel de edición

## Reglas
- Demo privada: `noindex`, rotulada "propuesta no oficial", sin publicar
- Marcadores en lugar de logo, fotos e ilustraciones del café hasta tener permiso; no usar fotos de clientes de Google
- No inventar historia, premios, testimonios ni la posición de cada grano en el eje
- No repetir los efectos de salud que la carta atribuye a bebidas
- Horario y dirección están sin confirmar: ver `07 Pendientes por confirmar.md`

## Estado
Investigación terminada; maqueta completa y pulida (portada, capítulos y carta) en `maqueta/` (regenerar con `node maqueta/build.mjs`).
Skills: `scroll-craft` o `design-taste-frontend` para crear, `impeccable` y `emil-design-eng` para pulir, `playwright-cli` para probar.
