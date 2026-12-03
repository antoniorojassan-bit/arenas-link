/* ==========================================================================
   ARENAS · CONFIGURACIÓN CENTRALIZADA
   Todo lo que cambia con frecuencia (enlaces, fotos, tiempos) se edita acá.
   ========================================================================== */
window.ARENAS_CONFIG = {

  /* ---------- DESTINOS ----------
     Dejar vacío ("") lo que todavía no esté definido: no se inventan enlaces.
     Los accesos pendientes no navegan y los del pie se ocultan. */
  links: {
    store: "https://www.tiendaarenas.com.ar",
    whatsapp: {
      number: "5491127614744", // solo dígitos con código de país (el mismo WhatsApp de la tienda)
      message: "Hola ARENAS, vengo desde Instagram y quiero consultar."
    },
    catalog: "",             // URL del catálogo digital o del PDF
    instagram: ""            // URL del perfil de Instagram
  },

  /* Parámetros de campaña que se agregan a los enlaces a la tienda y al catálogo.
     Poner enabled: false para desactivarlos. */
  utm: {
    enabled: true,
    source: "instagram",
    medium: "linkinbio",
    campaign: "diciembre_2026"
  },

  /* ---------- SECUENCIA FOTOGRÁFICA ----------
     mobile:  vertical y alto, recomendado 1080 x 2160 px (WebP). El motivo va en el tercio central:
              arriba queda el logo y abajo las tarjetas. Se usa también en computadora.
     message: qué mensaje acompaña a la foto (0 a 4, ver más abajo). Si todas las fotos lo llevan,
              el texto cambia junto con su foto. Si no, los mensajes rotan solos.
     focus:   punto de encuadre al recortar, ej: "50% 40%"
     Orden sugerido: producto, producto en uso, detalle de material, composición, lifestyle.
     Una foto que no cargue se omite sola. Con una sola foto, los controles se ocultan. */
  slideInterval: 5000,       // milisegundos entre fotos (5 s da tiempo a leer cada mensaje)
  fallbackImage: "assets/images/fallback.webp",
  slides: [
    // Orden de la secuencia: primero gorras, después bolsos.
    // Sin "message" en las fotos, los cinco mensajes rotan solos. Cuando estén las fotos
    // definitivas, agregar message: n en cada una para que el texto cambie junto con su foto.
    {
      mobile: "assets/images/slide-01-m.webp",
      alt: "Colección de gorras Martha sobre bloques verde bosque",
      focus: "50% 40%"
    },
    {
      mobile: "assets/images/slide-02-m.webp",
      alt: "Neceseres ARENAS sobre fondo verde bosque",
      focus: "50% 40%"
    }
    /* Plantilla para sumar fotos:
    ,{
      mobile: "assets/images/slide-03-m.webp",
      alt: "Descripción de la foto",
      message: 1,            // 0 Navidad, 1 Identidad, 2 Salidas, 3 Viaje, 4 Outdoor
      focus: "50% 50%"
    }
    */
  ],

  /* ---------- MENSAJES (se editan en index.html, bloque .phrases) ----------
     0  Regalá esta Navidad lo que necesita para viajar esta temporada   (Navidad, va primero)
     1  Accesorios para tu vida al aire libre                             (identidad)
     2  Preparados para cada salida, todos los días                       (uso cotidiano)
     3  Todo lo que necesitás para organizar tu viaje                     (viajes)
     4  Equipate para disfrutar cada día al aire libre                    (outdoor)
     Con la rotación automática, phraseOrder define el orden y phraseHold cuánto dura cada uno. */
  phraseOrder: [0, 1, 2, 3, 4],
  phraseHold: 5200           // milisegundos
};
