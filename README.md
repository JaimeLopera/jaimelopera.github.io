# Portfolio de Jaime Lopera

Web personal de Jaime Lopera Velázquez, estudiante de 2º de Desarrollo de Aplicaciones Web (DAW bilingüe) en Granada. Su objetivo es presentar su perfil y mostrar sus proyectos de desarrollo web.

**Web publicada:** https://jaimelopera.github.io

![Página de inicio](docs/captura-inicio.webp)

## Qué incluye

- Siete páginas: inicio, experiencia y formación, proyectos, servicios, sobre mí, contacto y política de privacidad, más una página 404 propia.
- Demos de webs por encargo en `demos/` (negocios inventados).
- Modo claro y oscuro. Respeta la preferencia del sistema y recuerda la elección del usuario.
- Versión en español e inglés. El HTML está en español y `js/idiomas.js` traduce los textos con un diccionario. Se abre en el idioma del navegador; con `?lang=en` o `?lang=es` se fuerza uno.
- Formulario de contacto conectado a Formspree, con mensajes de éxito y de error.
- Diseño responsive con menú móvil.
- Accesibilidad: contraste AA en claro y oscuro, zonas táctiles de al menos 44 px en móvil, foco visible, etiquetas `aria` y respeto a `prefers-reduced-motion`.
- SEO básico: metadatos Open Graph, `sitemap.xml`, `robots.txt` y URL canónica.

## Tecnologías

HTML, CSS y JavaScript sin frameworks ni dependencias. Fuente Plus Jakarta Sans alojada en local. Publicada con GitHub Pages.

## Estructura

```
.
├── index.html, experiencia.html, proyectos.html, servicios.html,
│   sobre-mi.html, contacto.html, privacidad.html, 404.html
├── css/style.css        # estilos, variables y tema claro/oscuro
├── js/
│   ├── main.js          # menú, formulario y casos de estudio
│   ├── theme.js         # tema claro/oscuro
│   └── idiomas.js       # traducciones ES / EN
└── resources/           # imágenes, fuentes y CV
```

## Cómo verla en local

No necesita instalación. Desde la carpeta del proyecto:

```bash
python3 -m http.server 8000
```

Y abre http://localhost:8000 en el navegador.

## Detalles técnicos

- **Sin frameworks ni dependencias:** todo el código es HTML, CSS y JavaScript propio.
- **Rendimiento:** imágenes en WebP y fuentes alojadas en local.
- **Animaciones ligadas al scroll, sin librerías:** en la portada, el dashboard se presenta en una escena fija y la captura de Hotaru se abre a todo el ancho. Solo mueven `transform`, `opacity` y `clip-path`, se deshacen al subir y se quitan con `prefers-reduced-motion`.
- **Un solo color:** fondo liso y azul para lo que se pulsa, sin degradados ni brillos.

## Contacto

- LinkedIn: https://www.linkedin.com/in/jaime-lopera-vel%C3%A1zquez/
- GitHub: https://github.com/JaimeLopera
