export const WA_NUMBER = "584242317214";
export const CATS = ["Todos", "Blusas", "Vestidos", "Jeans", "Tops", "Blazers", "Faldas", "Pantalones"];
export const DELIVERIES = ["Zona 1 – Centro", "Zona 2 – Este", "Zona 3 – Oeste", "Retiro en Tienda"];

export interface Product {
  id: number;
  name: string;
  brand: string;
  cat: string;
  emoji: string;
  detal: number;
  mayor: number;
  badge: "New" | "Sale" | "Hot" | null;
  viewers: number;
  sold: number;
  rating: number;
  reviews: number;
  colors: { n: string; h: string }[];
  sizes: string[];
  sizePrice: Record<string, number>;
  colorPrice: Record<string, number>;
  desc: string;
  attrs: Record<string, string>;
  stock: Record<string, number>;
  popularity: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 1, name: "Blusa Linen Breeze", brand: "ORÀ Basics", cat: "Blusas", emoji: "👗", detal: 28, mayor: 18, badge: null, viewers: 4, sold: 127, rating: 4.8, reviews: 34,
    colors: [{ n: "Blanco", h: "#f5f5f0" }, { n: "Beige", h: "#d4b483" }, { n: "Negro", h: "#1a1a17" }],
    sizes: ["XS", "S", "M", "L", "XL"], sizePrice: { XS: 0, S: 0, M: 0, L: 2, XL: 3 }, colorPrice: { Blanco: 0, Beige: 0, Negro: 1 },
    desc: "Confeccionada en lino premium de tejido abierto. Perfecta para días calurosos. Corte relajado con mangas ¾ y cuello en V.",
    attrs: { Material: "100% Lino", Fit: "Relaxed", Largo: "Cadera", Lavado: "A mano", Origen: "Italia" },
    stock: { XS: 5, S: 8, M: 12, L: 4, XL: 2 }, popularity: 95
  },
  {
    id: 2, name: "Vestido Wrap Flora", brand: "ORÀ Premium", cat: "Vestidos", emoji: "🌸", detal: 65, mayor: 42, badge: "New", viewers: 11, sold: 58, rating: 4.9, reviews: 22,
    colors: [{ n: "Rosa", h: "#f4a7b9" }, { n: "Verde", h: "#7ec8a0" }, { n: "Coral", h: "#f0997b" }],
    sizes: ["XS", "S", "M", "L"], sizePrice: { XS: 0, S: 0, M: 0, L: 3 }, colorPrice: { Rosa: 0, Verde: 2, Coral: 0 },
    desc: "Vestido cruzado de viscosa con estampado floral digital. Escote V pronunciado con cinturón integrado.",
    attrs: { Material: "95% Viscosa, 5% Elastano", Fit: "Wrap", Largo: "Midi", Lavado: "Ciclo delicado", Origen: "España" },
    stock: { XS: 3, S: 5, M: 3, L: 1 }, popularity: 88
  },
  {
    id: 3, name: "Jean Slim Midnight", brand: "ORÀ Denim", cat: "Jeans", emoji: "👖", detal: 48, mayor: 31, badge: null, viewers: 6, sold: 203, rating: 4.7, reviews: 67,
    colors: [{ n: "Índigo", h: "#2c3e6e" }, { n: "Negro", h: "#1a1a17" }, { n: "Gris", h: "#888780" }],
    sizes: ["26", "28", "30", "32", "34"], sizePrice: {}, colorPrice: { Índigo: 0, Negro: 0, Gris: 2 },
    desc: "Denim de alta calidad con tecnología stretch. Corte slim que moldea y estiliza la silueta.",
    attrs: { Material: "98% Algodón, 2% Elastano", Fit: "Slim", Tiro: "Medio", Lavado: "Máquina 30°", Origen: "Turquía" },
    stock: { "26": 6, "28": 10, "30": 12, "32": 8, "34": 4 }, popularity: 99
  },
  {
    id: 4, name: "Top Ribbed Ivory", brand: "ORÀ Basics", cat: "Tops", emoji: "🤍", detal: 18, mayor: 11, badge: "Sale", viewers: 3, sold: 312, rating: 4.6, reviews: 89,
    colors: [{ n: "Marfil", h: "#fffff0" }, { n: "Sage", h: "#b8c9b0" }, { n: "Arena", h: "#d4b483" }],
    sizes: ["XS", "S", "M", "L", "XL"], sizePrice: { XS: 0, S: 0, M: 0, L: 0, XL: 1 }, colorPrice: {},
    desc: "Top de canalé en algodón pima peruano. Suave al tacto y escote redondo limpio.",
    attrs: { Material: "100% Algodón Pima", Fit: "Slim", Largo: "Crop", Lavado: "Máquina 30°", Origen: "Perú" },
    stock: { XS: 15, S: 20, M: 18, L: 10, XL: 5 }, popularity: 92
  },
  {
    id: 5, name: "Blazer Clásico Camel", brand: "ORÀ Studio", cat: "Blazers", emoji: "🧥", detal: 85, mayor: 55, badge: null, viewers: 8, sold: 41, rating: 4.9, reviews: 19,
    colors: [{ n: "Camel", h: "#c8a06e" }, { n: "Crudo", h: "#f0e8d8" }, { n: "Carbón", h: "#3a3a35" }],
    sizes: ["XS", "S", "M", "L", "XL"], sizePrice: { XS: 0, S: 0, M: 0, L: 3, XL: 5 }, colorPrice: { Camel: 0, Crudo: 0, Carbón: 3 },
    desc: "Blazer estructurado en mezcla de lana. Solapa de punta con bolsillos y botones dorados.",
    attrs: { Material: "70% Lana, 30% Seda", Fit: "Tailored", Largo: "Cadera", Lavado: "Seco", Origen: "Italia" },
    stock: { XS: 2, S: 4, M: 6, L: 3, XL: 1 }, popularity: 75
  },
  {
    id: 6, name: "Falda Midi Plisada", brand: "ORÀ Premium", cat: "Faldas", emoji: "🪢", detal: 42, mayor: 27, badge: "New", viewers: 5, sold: 76, rating: 4.8, reviews: 28,
    colors: [{ n: "Nude", h: "#d4b483" }, { n: "Burdeos", h: "#722f37" }, { n: "Oliva", h: "#6b7c4a" }],
    sizes: ["XS", "S", "M", "L", "XL"], sizePrice: { XS: 0, S: 0, M: 0, L: 2, XL: 3 }, colorPrice: { Nude: 0, Burdeos: 2, Oliva: 2 },
    desc: "Falda midi de satén plisado de alta caída. Cintura elástica forrada para mayor comodidad.",
    attrs: { Material: "100% Satén Poliéster", Fit: "Flared", Largo: "Midi", Lavado: "Ciclo delicado", Origen: "Francia" },
    stock: { XS: 4, S: 6, M: 8, L: 5, XL: 2 }, popularity: 82
  }
];

export const LOOKS = [
  { id: 1, title: "Look Oficina Chic", items: [1, 5], desc: "Blazer + Blusa" },
  { id: 2, title: "Weekend Vibes", items: [4, 6, 3], desc: "Top + Falda + Jean" },
];

export const REVIEWS = [
  { name: "María G.", avatar: "MG", stars: 5, date: "hace 2 días", body: "La calidad es increíble, llegó perfecto. La atención por WhatsApp fue rapidísima. ¡Definitivamente vuelvo a comprar!", product: "Vestido Wrap Flora" },
  { name: "Valentina R.", avatar: "VR", stars: 5, date: "hace 5 días", body: "Compré el Blazer Camel y es simplemente perfecto. Me lo puse al día siguiente.", product: "Blazer Clásico Camel" },
];
