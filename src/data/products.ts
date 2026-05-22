import { Product } from '../firebase';

export const SEED_PRODUCTS: Product[] = [
  // --- ÉSIKA ---
  {
    codigo_catalogo: "12301",
    nombre: "Ésika Red Power Parfum",
    descripcion: "Perfume de mujer de aroma floriental frutado de muy alta concentración y larga duración. Deliciosas notas de néctar de grosella negra y absolut de rosa.",
    precio_normal: 42.00,
    precio_oferta: 24.99,
    imagen_url: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=400",
    marca: "esika",
    categoria: "Fragancias",
    destacado: true
  },
  {
    codigo_catalogo: "12302",
    nombre: "Labial Ésika Colorfixt Duo Tattoo",
    descripcion: "Labial 24 horas de duración a prueba de todo: besos, comida, agua y ejercicio. Color intenso por un lado y brillo hidratante por el otro.",
    precio_normal: 16.50,
    precio_oferta: 9.99,
    imagen_url: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=400",
    marca: "esika",
    categoria: "Maquillaje",
    destacado: true
  },
  {
    codigo_catalogo: "12303",
    nombre: "Máscara de Pestañas Ésika Mega Full Size",
    descripcion: "Pestañas infinitamente largas y saludables con efecto multiplicador. Fórmula con biotina que promueve el crecimiento natural.",
    precio_normal: 18.00,
    precio_oferta: 11.50,
    imagen_url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=400",
    marca: "esika",
    categoria: "Maquillaje",
    destacado: false
  },
  {
    codigo_catalogo: "12304",
    nombre: "Ésika Leyenda Cologne",
    descripcion: "Fragancia masculina de aroma herbal aromático con selectas notas de cardamomo y selecta madera de cachemira para el hombre moderno e inolvidable.",
    precio_normal: 45.00,
    precio_oferta: 27.00,
    imagen_url: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=400",
    marca: "esika",
    categoria: "Hombres",
    destacado: true
  },

  // --- CYZONE ---
  {
    codigo_catalogo: "23401",
    nombre: "Cyzone Sweet Black Intense",
    descripcion: "Perfume juvenil dulce y atrevido con notas de fresa y vainilla de Madagascar. Marca tendencia a donde vayas con este aroma icónico.",
    precio_normal: 28.00,
    precio_oferta: 16.99,
    imagen_url: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=400",
    marca: "cyzone",
    categoria: "Fragancias",
    destacado: true
  },
  {
    codigo_catalogo: "23402",
    nombre: "Paleta de Sombras Cyzone Studio Look",
    descripcion: "Paleta ultra compacta de 12 tonos de alta pigmentación en acabados mate, satinados y escarchas de larga duración. Cruelty-free.",
    precio_normal: 24.00,
    precio_oferta: 14.50,
    imagen_url: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=400",
    marca: "cyzone",
    categoria: "Maquillaje",
    destacado: false
  },
  {
    codigo_catalogo: "23403",
    nombre: "Bloqueador Solar Cyzone Skin Protect FPS 50+",
    descripcion: "Protector solar facial de textura ultra ligera, efecto mate, sin rastro blanco. Protege contra rayos UVA/UVB y luz azul de pantallas.",
    precio_normal: 15.00,
    precio_oferta: 8.99,
    imagen_url: "https://images.unsplash.com/photo-1608248597481-496100c8c836?auto=format&fit=crop&q=80&w=400",
    marca: "cyzone",
    categoria: "Cuidado Personal",
    destacado: true
  },

  // --- L'BEL ---
  {
    codigo_catalogo: "34501",
    nombre: "L'Bel Concentré Total Rostro",
    descripcion: "Tratamiento global antiedad que afirma, alisa, aclara, hidrata e ilumina el rostro con extracto concentrado de maitake sagrado.",
    precio_normal: 86.00,
    precio_oferta: 49.99,
    imagen_url: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=400",
    marca: "lbel",
    categoria: "Tratamiento Facial",
    destacado: true
  },
  {
    codigo_catalogo: "34502",
    nombre: "L'Bel Mithyka Elixir Parfum",
    descripcion: "Exclusivo aroma floral opulento con notas de jazmín de sambac y sándalo blanco que te envuelve en un aura mística de diosa.",
    precio_normal: 58.00,
    precio_oferta: 34.99,
    imagen_url: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=400",
    marca: "lbel",
    categoria: "Fragancias",
    destacado: true
  },
  {
    codigo_catalogo: "34503",
    nombre: "Suero Nocturno L'Bel Nocturne Sérum",
    descripcion: "Suero con tecnología celular activa que repara tu piel mientras duermes, combatiendo líneas de expresión, sequedad y opacidad.",
    precio_normal: 44.00,
    precio_oferta: 25.50,
    imagen_url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400",
    marca: "lbel",
    categoria: "Tratamiento Facial",
    destacado: false
  },
  {
    codigo_catalogo: "34504",
    nombre: "Champú L'Bel Elixir de Luxe",
    descripcion: "Champú capilar premium con oleo de argán y macadamia que limpia con suavidad y revitaliza el brillo del cabello maltratado.",
    precio_normal: 21.00,
    precio_oferta: 12.99,
    imagen_url: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=400",
    marca: "lbel",
    categoria: "Cuidado Personal",
    destacado: false
  },

  // --- KIDS/OFFERS ---
  {
    codigo_catalogo: "45601",
    nombre: "Ésika Colonia Agú Bebe",
    descripcion: "Colonia relajante para bebés con aroma delicado de manzanilla y lavanda. Hipoalergénico y testeado clínicamente.",
    precio_normal: 16.00,
    precio_oferta: 9.90,
    imagen_url: "https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&q=80&w=400",
    marca: "esika",
    categoria: "Niños",
    destacado: false
  }
];
