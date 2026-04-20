# Cumpleanos Diana

Proyecto web estatico, elegante y listo para abrirse en VS Code sin instalar Node.

## Como abrirlo en VS Code

1. Abre la carpeta `C:\Users\Lenovo\Desktop\Cumpleaños Diana`.
2. Dentro de VS Code puedes:
   - Presionar `F5` y elegir `Abrir Cumpleanos Diana (Edge)` o `Abrir Cumpleanos Diana (Chrome)`.
   - O correr la tarea `Abrir Cumpleanos Diana en navegador`.
3. Si prefieres, tambien puedes abrir `index.html` directo en el navegador.

## Archivos principales

- `index.html`: estructura de toda la experiencia.
- `styles.css`: diseno visual, colores, layout, responsivo y efectos.
- `script.js`: animaciones, deseos, confetti, modal y efectos interactivos.
- `.vscode/launch.json`: configuracion para abrir la pagina desde VS Code.
- `.vscode/tasks.json`: tarea para lanzar la pagina en el navegador.

## Donde personalizar rapido

- En `script.js` puedes cambiar `profile.name`, `profile.age` y el `secretNote`.
- Tambien en `script.js` esta el arreglo `wishes` con los 20 deseos.
- En `index.html` puedes editar el texto de cada seccion si quieres hacerlo mas personal.

## Fotos reales

Deje la carpeta `assets/photos` lista para que pongas imagenes ahi.

Si luego quieres usar fotos reales en la galeria:

1. Guarda tus imagenes dentro de `assets/photos`.
2. En `index.html`, busca los bloques con clase `gallery-media`.
3. Reemplaza el contenido por algo asi:

```html
<img src="assets/photos/foto-01.jpg" alt="Diana sonriendo" />
```

Si quieres, en el siguiente paso tambien puedo dejarte una version con fotos reales, musica, una cuenta regresiva o una seccion mas romantica.
