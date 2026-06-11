/*
 * Catálogo de recursos visuales.
 *
 * Para agregar una imagen:
 * 1. Copia el archivo a la carpeta correspondiente dentro de assets/images/.
 * 2. Duplica una entrada de este arreglo.
 * 3. Ajusta title, description, type, path y date.
 *
 * Tipos admitidos: photo, diagram, document, design, logo.
 */
window.MEDIA_LIBRARY = [
  {
    title: "Liga del fútbol boliviano 2026",
    description: "Pieza editorial de la División Profesional.",
    type: "photo",
    path: "assets/images/photos/liga-bolivia-2026.jpg",
    date: "2026"
  },
  {
    title: "Capacitación arbitral",
    description: "Registro institucional de una jornada de formación.",
    type: "photo",
    path: "assets/images/photos/seleccion-femenina-2026.jpeg",
    date: "2026"
  },
  {
    title: "Copa Desarrollo Sub-16",
    description: "Pieza informativa sobre participación juvenil internacional.",
    type: "photo",
    path: "assets/images/photos/desarrollo-fbf-2026.jpeg",
    date: "2026"
  },
  {
    title: "Árbol de problemas TicketFBF",
    description: "Causas, problema central y efectos de la gestión tercerizada de boletos.",
    type: "diagram",
    path: "assets/images/diagrams/arbol-problemas.png",
    date: "Marco teórico"
  },
  {
    title: "Modelo ambiental y contexto",
    description: "Entidades externas y flujos del Sistema Integral de Gestión y Venta de Boletos.",
    type: "diagram",
    path: "assets/images/diagrams/modelo-ambiental-contexto.png",
    date: "Análisis estructurado"
  },
  {
    title: "DFD Nivel 0",
    description: "Diagrama de contexto general del sistema TicketFBF.",
    type: "diagram",
    path: "assets/images/diagrams/dfd-nivel-0.png",
    date: "Análisis estructurado"
  },
  {
    title: "DFD Nivel 1",
    description: "Descomposición del sistema en seis procesos principales.",
    type: "diagram",
    path: "assets/images/diagrams/dfd-nivel-1.png",
    date: "Análisis estructurado"
  },
  {
    title: "DFD Proceso 1.1 · Gestionar eventos",
    description: "Registro y actualización de partidos y eventos deportivos.",
    type: "diagram",
    path: "assets/images/diagrams/dfd-proceso-11.png",
    date: "Análisis estructurado"
  },
  {
    title: "DFD Proceso 1.2 · Inventario",
    description: "Generación, reserva y control de disponibilidad de boletos.",
    type: "diagram",
    path: "assets/images/diagrams/dfd-proceso-12.png",
    date: "Análisis estructurado"
  },
  {
    title: "DFD Proceso 1.3 · Ventas",
    description: "Flujo de selección, registro y compra de boletos.",
    type: "diagram",
    path: "assets/images/diagrams/dfd-proceso-13.png",
    date: "Análisis estructurado"
  },
  {
    title: "DFD Proceso 1.4 · Pagos",
    description: "Validación y procesamiento de transacciones.",
    type: "diagram",
    path: "assets/images/diagrams/dfd-proceso-14.png",
    date: "Análisis estructurado"
  },
  {
    title: "DFD Proceso 1.5 · Validar ingreso",
    description: "Verificación de QR, autenticidad, estado y aforo.",
    type: "diagram",
    path: "assets/images/diagrams/dfd-proceso-15.png",
    date: "Análisis estructurado"
  },
  {
    title: "DFD Proceso 1.6 · Reportes",
    description: "Consolidación de ventas, pagos, ingresos e indicadores.",
    type: "diagram",
    path: "assets/images/diagrams/dfd-proceso-16.png",
    date: "Análisis estructurado"
  },
  {
    title: "Diagrama de clases TicketFBF",
    description: "Modelo UML con clases, atributos, métodos y relaciones.",
    type: "diagram",
    path: "assets/images/diagrams/diagrama-clases-ticketfbf.png",
    date: "Orientado a objetos"
  },
  {
    title: "Casos de uso de negocio",
    description: "Actores y procesos de negocio para la comercialización de boletos.",
    type: "diagram",
    path: "assets/images/diagrams/casos-negocio.png",
    date: "Orientado a objetos"
  },
  {
    title: "Casos de uso de sistema",
    description: "Funciones y actores dentro del límite del sistema TicketFBF.",
    type: "diagram",
    path: "assets/images/diagrams/casos-sistema.png",
    date: "Orientado a objetos"
  },
  {
    title: "Diccionario de la clase Usuario",
    description: "Identidad, credenciales, estado y operaciones de sesión.",
    type: "document",
    path: "assets/images/diccionario-datos/clase-usuario.jpeg",
    date: "Diccionario de datos"
  },
  {
    title: "Diccionario de la clase Comprador",
    description: "Datos personales, historial y operaciones de compra de boletos.",
    type: "document",
    path: "assets/images/diccionario-datos/clase-comprador.jpeg",
    date: "Diccionario de datos"
  },
  {
    title: "Diccionario de la clase Administrador",
    description: "Privilegios y operaciones institucionales del sistema.",
    type: "document",
    path: "assets/images/diccionario-datos/clase-administrador.jpeg",
    date: "Diccionario de datos"
  },
  {
    title: "Diccionario de la clase Partido",
    description: "Equipos, programación, estadio, aforo y estado del evento.",
    type: "document",
    path: "assets/images/diccionario-datos/clase-partido.jpeg",
    date: "Diccionario de datos"
  },
  {
    title: "Diccionario de la clase Estadio",
    description: "Ubicación, aforo, sectores y gestión de capacidad.",
    type: "document",
    path: "assets/images/diccionario-datos/clase-estadio.jpeg",
    date: "Diccionario de datos"
  },
  {
    title: "Diccionario de la clase Sector",
    description: "Capacidad, categoría, precio y disponibilidad de lugares.",
    type: "document",
    path: "assets/images/diccionario-datos/clase-sector.jpeg",
    date: "Diccionario de datos"
  },
  {
    title: "Diccionario de la clase Boleto",
    description: "Código QR, partido, sector, comprador y ciclo de vida.",
    type: "document",
    path: "assets/images/diccionario-datos/clase-boleto.jpeg",
    date: "Diccionario de datos"
  },
  {
    title: "Diccionario de la clase Pago",
    description: "Monto, método, referencia, estado y operaciones de transacción.",
    type: "document",
    path: "assets/images/diccionario-datos/clase-pago.jpeg",
    date: "Diccionario de datos"
  },
  {
    title: "Relaciones entre clases",
    description: "Herencias, asociaciones, composición y multiplicidades del modelo.",
    type: "document",
    path: "assets/images/diccionario-datos/relaciones-clases.jpeg",
    date: "Diccionario de datos"
  },
  {
    title: "Cronograma del proyecto · Parte 1",
    description: "Generalidades, marco teórico y análisis estructurado.",
    type: "diagram",
    path: "assets/images/diagrams/cronograma-1.png",
    date: "Planificación"
  },
  {
    title: "Cronograma del proyecto · Parte 2",
    description: "Análisis orientado a objetos y cierre del proyecto.",
    type: "diagram",
    path: "assets/images/diagrams/cronograma-2.png",
    date: "Planificación"
  },
  {
    title: "Guía visual demostrativa",
    description: "Plantilla para campañas, paletas y lineamientos de diseño.",
    type: "design",
    path: "assets/images/designs/guia-visual-placeholder.svg",
    date: "Plantilla"
  },
  {
    title: "Escudo FBF",
    description: "Identificador visual institucional.",
    type: "logo",
    path: "assets/images/logos/fbf-logo.png",
    date: "Identidad"
  },
  {
    title: "Logo UMSA",
    description: "Identidad académica del proyecto INF-241.",
    type: "logo",
    path: "assets/images/logos/umsa-logo.png",
    date: "Proyecto académico"
  }
];
