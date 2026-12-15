// ======================================================
//  DATOS DE LA PÁGINA — esto es lo único que editas
// ======================================================
window.DATOS = {
  marca: "La Vitrina",

  // Tu WhatsApp con código de país, solo números (ej: 18095551234)
  whatsapp: "",

  banco: {
    nombre: "Banreservas",
    tipo: "Cuenta corriente",
    numero: "9607586900",
    titular: ""            // nombre del titular de la cuenta
  },

  precioInicial: 5,        // US$ del primer anuncio
  aumento: 1,              // cuánto sube cada vez que alguien compra
  tasaPesos: 63,           // RD$ por cada US$ (ajústala cuando cambie)

  // Anuncio que está en pantalla ahora (null = espacio disponible).
  // Cuando confirmes un pago, lo pasas aquí y mueves el anterior a "historial".
  // Ejemplo:
  // anuncioActual: { negocio: "Pizzería X", texto: "La mejor pizza", contacto: "https://wa.me/1809...",
  //                  imagen: "img/pizzeria.jpg", pagado: 5, fecha: "2026-12-15" },
  anuncioActual: null,

  // Anuncios anteriores (el más reciente primero)
  historial: []
};
