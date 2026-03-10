# VALUZ ARQUITECTURA — Plantilla Web
## Estructura del proyecto

```
valuz/
├── index.html              ← Página INICIO (hero principal)
├── nosotros.html
├── proyectos.html
├── casa-colina.html
├── copacabana.html
├── casa-santa-monica.html
├── clap-haus.html
├── casa-el-vinedo.html
├── servicios.html
├── aliados.html
├── contactanos.html
├── css/
│   └── style.css           ← Todos los estilos
├── js/
│   └── main.js             ← Interactividad
├── images/                 ← Agrega tus imágenes aquí
│   ├── logo.png
│   ├── logo-blanco.png
│   ├── logo-footer.png
│   └── hero.jpg
└── README.md
```

## Cómo usar con Live Server (VS Code)

1. Abre la carpeta `valuz/` en VS Code
2. Click derecho en `index.html` → **Open with Live Server**
3. El sitio se abrirá en `http://127.0.0.1:5500`

## Personalización rápida

### Cambiar colores
Edita las variables en `css/style.css` al inicio del archivo:
```css
:root {
  --color-accent:  #b89c72;  /* Color dorado principal */
  --color-dark:    #1a1a1a;  /* Fondo oscuro */
}
```

### Cambiar imagen hero
En `css/style.css`, busca `.hero__bg` y cambia la URL:
```css
background-image: url('../images/tu-foto.jpg');
```

### Agregar logos reales
En `index.html`, reemplaza los placeholder por tus imágenes:
```html
<!-- Antes: -->
<span class="logo-text">VALUZ</span>
<!-- Después: -->
<img src="images/logo.png" alt="Valuz Arquitectura">
```

### Número de WhatsApp
Busca y reemplaza `573013383202` por tu número en formato internacional.

## Para subir a producción (hosting)
1. Sube todos los archivos tal como están
2. Asegúrate de que `index.html` esté en la raíz del servidor
3. Compatible con cualquier hosting estático (Netlify, cPanel, GitHub Pages, etc.)
