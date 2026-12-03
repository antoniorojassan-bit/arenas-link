/* ==========================================================================
   ARENAS · CONFIGURACIÓN CENTRALIZADA
   Todo lo que cambia con frecuencia (enlaces, fotos, tiempos) se edita acá.
   ========================================================================== */
window.ARENAS_CONFIG = {

  /* ---------- DESTINOS ----------
     Dejar vacío ("") lo que todavía no esté definido: no se inventan enlaces.
     Los accesos pendientes no navegan y los del pie se ocultan. */
  links: {
    store: "https://tiendaarenas.com.ar",
    whatsapp: {
      number: "",            // solo dígitos con código de país, ej: 549XXXXXXXXXX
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
     focus:   punto de encuadre al recortar, ej: "50% 40%"
     Orden sugerido: producto, producto en uso, detalle de material, composición, lifestyle.
     Una foto que no cargue se omite sola. Con una sola foto, los controles se ocultan. */
  slideInterval: 3000,       // milisegundos entre fotos
  fallbackImage: "assets/images/fallback.webp",
  slides: [
    // FOTO PROVISORIA tomada de la maqueta. Reemplazar por las fotografías reales.
    {
      mobile: "assets/images/slide-01-m.webp",
      alt: "Neceseres ARENAS sobre fondo verde bosque",
      focus: "50% 40%"
    }
    /* Plantilla para sumar fotos:
    ,{
      mobile: "assets/images/slide-02-m.webp",
      alt: "Descripción de la foto",
      focus: "50% 50%"
    }
    */
  ],

  /* ---------- FRASES ANIMADAS ----------
     Orden en que rotan (índices de las frases del HTML) y cuánto permanece cada una.
     La frase principal (0) aparece más seguido y más tiempo. */
  phraseOrder: [0, 1, 0, 2, 0, 3],
  phraseHold: { main: 6200, other: 4600 }   // milisegundos
};
