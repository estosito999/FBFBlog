# FBF Blog

Portal editorial y documental estático para la Federación Boliviana de Fútbol.

La documentación académica de TicketFBF fue integrada en tres capítulos:

- Marco Teórico.
- Análisis Estructurado.
- Análisis Orientado a Objetos.

El documento original está disponible en `assets/documents/proyecto-analisis-diseno-ticketfbf.pdf`.

## Estructura

```text
assets/
  css/                  Estilos del sitio
  js/                   Interacción y catálogo visual
  documents/            PDFs, reglamentos e informes
  images/
    photos/             Fotografías y piezas editoriales
    diagrams/           Diagramas, mapas y modelos
    designs/            Diseños, campañas y bocetos
    logos/              Logos y elementos de identidad
modules/
  documentacion.html    Marco teórico, análisis, objetos y biblioteca
  actualidad.html       Noticias, multimedia y contacto
```

## Agregar imágenes

1. Guarda el archivo en la carpeta correspondiente.
2. Abre `assets/js/media-library.js`.
3. Agrega una entrada con `title`, `description`, `type`, `path` y `date`.
4. Recarga `index.html`.

Los tipos disponibles son `photo`, `diagram`, `design` y `logo`.

La Biblioteca Visual registra actualmente las fotografías institucionales, el árbol de problemas, modelo ambiental, DFD, UML, casos de uso, cronogramas y logos del proyecto.

## Ejecutar localmente

El proyecto no requiere compilación. Puede abrirse directamente o servirse con:

```powershell
npx serve .
```

También es compatible con GitHub Pages.

Los módulos HTML se cargan con `fetch`, por lo que el proyecto debe ejecutarse desde un servidor local y no abriendo `index.html` directamente con `file://`.

## Contenido

Las noticias iniciales son una muestra editorial basada en publicaciones públicas del portal oficial de la FBF. Los enlaces externos llevan a `fbf.com.bo`.
