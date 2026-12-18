/* =========================================================
   CATÁLOGO DE DATOS
   ---------------------------------------------------------
   Este archivo es el único lugar donde necesitas tocar datos
   reales del negocio: categorías, marcas y productos.

   ▶ CÓMO PONER TUS FOTOS:
     En cada objeto verás una propiedad "foto" (o "fotos" para
     varias imágenes). Reemplaza el texto "RUTA_O_URL_DE_LA_FOTO"
     por:
       - la ruta de un archivo local, por ejemplo:
         "assets/productos/bata-blanca-barco.jpg"
       - o un enlace https:// a la imagen si la tienes alojada
         en internet (por ejemplo en tu CDN o en Shopify).

     Mientras no reemplaces la ruta, el sitio mostrará
     automáticamente "assets/placeholder.svg" para que puedas
     navegar sin errores.
   ========================================================= */

// ---------- 1. CATEGORÍAS (se muestran en el home y en el menú) ----------
const CATEGORIES = [
  {
    id: "uniformes",
    nombre: "Uniformes",
    foto: "RUTA_O_URL_DE_LA_FOTO", // <-- FOTO de categoría "Uniformes"
  },
  {
    id: "batas",
    nombre: "Batas",
    foto: "RUTA_O_URL_DE_LA_FOTO", // <-- FOTO de categoría "Batas"
  },
  {
    id: "chaquetas",
    nombre: "Chaquetas",
    foto: "RUTA_O_URL_DE_LA_FOTO", // <-- FOTO de categoría "Chaquetas"
  },
  {
    id: "dispositivos",
    nombre: "Dispositivos",
    foto: "RUTA_O_URL_DE_LA_FOTO", // <-- FOTO de categoría "Dispositivos"
  },
  {
    id: "gorros",
    nombre: "Gorros",
    foto: "RUTA_O_URL_DE_LA_FOTO", // <-- FOTO de categoría "Gorros"
  },
  {
    id: "accesorios",
    nombre: "Accesorios",
    foto: "RUTA_O_URL_DE_LA_FOTO", // <-- FOTO de categoría "Accesorios"
  },
  {
    id: "equipos",
    nombre: "Equipos Especializados",
    foto: "RUTA_O_URL_DE_LA_FOTO", // <-- FOTO de categoría "Equipos Especializados"
  },
];

// ---------- 2. MARCAS QUE MANEJAS ----------
// Ajusta, agrega o quita marcas según el catálogo real de tu tienda.
const BRANDS = [
  { id: "barco",         nombre: "Barco",          logo: "RUTA_O_URL_DE_LA_FOTO" }, // <-- LOGO Barco
  { id: "momentum",      nombre: "Momentum",       logo: "RUTA_O_URL_DE_LA_FOTO" }, // <-- LOGO Momentum
  { id: "jaanuu",        nombre: "Jaanuu",         logo: "RUTA_O_URL_DE_LA_FOTO" }, // <-- LOGO Jaanuu
  { id: "embrace",       nombre: "Embrace",        logo: "RUTA_O_URL_DE_LA_FOTO" }, // <-- LOGO Embrace
  { id: "irg",           nombre: "IRG Scrubs",     logo: "RUTA_O_URL_DE_LA_FOTO" }, // <-- LOGO IRG Scrubs
  { id: "greys",         nombre: "Grey's Anatomy", logo: "RUTA_O_URL_DE_LA_FOTO" }, // <-- LOGO Grey's Anatomy
  { id: "skechers",      nombre: "Skechers",       logo: "RUTA_O_URL_DE_LA_FOTO" }, // <-- LOGO Skechers
  { id: "cherokee",      nombre: "Cherokee",       logo: "RUTA_O_URL_DE_LA_FOTO" }, // <-- LOGO Cherokee
  { id: "infinity",      nombre: "Infinity",       logo: "RUTA_O_URL_DE_LA_FOTO" }, // <-- LOGO Infinity
  { id: "dickies",       nombre: "Dickies",        logo: "RUTA_O_URL_DE_LA_FOTO" }, // <-- LOGO Dickies
  { id: "maevn",         nombre: "Maevn",          logo: "RUTA_O_URL_DE_LA_FOTO" }, // <-- LOGO Maevn
  { id: "medcouture",    nombre: "Med Couture",    logo: "RUTA_O_URL_DE_LA_FOTO" }, // <-- LOGO Med Couture
  { id: "healinghands",  nombre: "Healing Hands",  logo: "RUTA_O_URL_DE_LA_FOTO" }, // <-- LOGO Healing Hands
  { id: "zavate",        nombre: "Zavate",         logo: "RUTA_O_URL_DE_LA_FOTO" }, // <-- LOGO Zavate
  { id: "gaphant",       nombre: "Gaphant",        logo: "RUTA_O_URL_DE_LA_FOTO" }, // <-- LOGO Gaphant
  { id: "habbis",        nombre: "Habbis",         logo: "RUTA_O_URL_DE_LA_FOTO" }, // <-- LOGO Habbis
  { id: "littmann",      nombre: "Littmann",       logo: "RUTA_O_URL_DE_LA_FOTO" }, // <-- LOGO Littmann
];

// ---------- 3. PRODUCTOS ----------
// Cada producto pertenece a una categoría (categoriaId) y a una marca (marcaId).
// "fotos" admite varias imágenes: la primera es la foto principal.
const PRODUCTS = [
  {
    id: "p001",
    nombre: "Conjunto de uniforme clásico",
    marcaId: "barco",
    categoriaId: "uniformes",
    precio: 189000,
    tallas: ["XS", "S", "M", "L", "XL"],
    colores: ["Azul galaxia", "Verde quirúrgico", "Negro"],
    descripcion: "Conjunto de camisa y pantalón en tela antifluidos, pensado para turnos largos. Bolsillos reforzados y corte ergonómico.",
    fotos: [
      "RUTA_O_URL_DE_LA_FOTO", // <-- FOTO principal producto p001
      "RUTA_O_URL_DE_LA_FOTO", // <-- FOTO secundaria producto p001 (opcional)
    ],
  },
  {
    id: "p002",
    nombre: "Bata blanca manga larga",
    marcaId: "momentum",
    categoriaId: "batas",
    precio: 215000,
    tallas: ["S", "M", "L", "XL"],
    colores: ["Blanco"],
    descripcion: "Bata clínica de manga larga, tela liviana y transpirable, con bolsillo frontal para instrumentos.",
    fotos: [
      "RUTA_O_URL_DE_LA_FOTO", // <-- FOTO principal producto p002
    ],
  },
  {
    id: "p003",
    nombre: "Chaqueta clínica acolchada",
    marcaId: "jaanuu",
    categoriaId: "chaquetas",
    precio: 245000,
    tallas: ["S", "M", "L"],
    colores: ["Vino tinto", "Azul marino"],
    descripcion: "Chaqueta ligera para clima frío en zonas hospitalarias, con cierre frontal y puños ajustables.",
    fotos: [
      "RUTA_O_URL_DE_LA_FOTO", // <-- FOTO principal producto p003
    ],
  },
  {
    id: "p004",
    nombre: "Fonendoscopio de doble campana",
    marcaId: "littmann",
    categoriaId: "dispositivos",
    precio: 620000,
    tallas: [],
    colores: ["Negro", "Gris perla"],
    descripcion: "Estetoscopio de alta sensibilidad acústica, ideal para auscultación cardíaca y pulmonar en consulta y hospitalización.",
    fotos: [
      "RUTA_O_URL_DE_LA_FOTO", // <-- FOTO principal producto p004
    ],
  },
  {
    id: "p005",
    nombre: "Gorro quirúrgico ajustable",
    marcaId: "cherokee",
    categoriaId: "gorros",
    precio: 38000,
    tallas: ["Único"],
    colores: ["Estampado floral", "Azul"],
    descripcion: "Gorro tipo bouffant con cordón ajustable, transpirable, apto para lavado repetido.",
    fotos: [
      "RUTA_O_URL_DE_LA_FOTO", // <-- FOTO principal producto p005
    ],
  },
  {
    id: "p006",
    nombre: "Calzado clínico antideslizante",
    marcaId: "skechers",
    categoriaId: "accesorios",
    precio: 310000,
    tallas: ["36", "37", "38", "39", "40", "41", "42"],
    colores: ["Negro", "Blanco"],
    descripcion: "Zapato de trabajo con suela antideslizante y plantilla de memoria, diseñado para largas jornadas de pie.",
    fotos: [
      "RUTA_O_URL_DE_LA_FOTO", // <-- FOTO principal producto p006
    ],
  },
];

/* =========================================================
   Utilidades de acceso a datos (no necesitas editar esto)
   ========================================================= */
function getCategoryById(id) {
  return CATEGORIES.find((c) => c.id === id);
}
function getBrandById(id) {
  return BRANDS.find((b) => b.id === id);
}
function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}
function getProductsByCategory(categoriaId) {
  return PRODUCTS.filter((p) => p.categoriaId === categoriaId);
}
function formatCOP(value) {
  return value.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
}
