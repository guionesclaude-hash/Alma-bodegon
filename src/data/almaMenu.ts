// Fuente única de la carta, el menú ejecutivo, las promociones, las reseñas y los datos del local.

export interface MenuItem {
  name: string;
  price: number;
  description?: string;
}

export interface MenuGroup {
  title?: string;
  items: MenuItem[];
}

export interface MenuCategory {
  id: string;
  name: string;
  note?: string;
  groups: MenuGroup[];
}

export interface Promo {
  id: string;
  badge: string;
  title: string;
  detail: string;
}

export interface ExecutiveOption {
  name: string;
  price: number;
  dishes: string[];
  sides?: string[];
}

export interface Review {
  author: string;
  role?: string;
  /** Texto literal de la reseña, tal como lo aporta el dueño. Nunca inventado. */
  quote: string;
}

/** Descuento por pago en efectivo, como fracción del precio de lista. */
export const CASH_DISCOUNT = 0.1;

export function cashPrice(listPrice: number): number {
  return Math.round(listPrice * (1 - CASH_DISCOUNT));
}

/** $20.000: separador de miles fijo, igual en el servidor y en el navegador. */
export function formatPrice(value: number): string {
  return `$${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}

export const business = {
  name: "ALMA Bodegón",
  slogan: "Lo simple, bien hecho.",
  rating: "4,4",
  reviewsCounterTarget: 650,
  priceRange: "$20.000–$30.000 por persona",
  priceRangeSource: "según 160 personas",
  address: "Lacroze 5141, B1653CHP Villa Ballester, Provincia de Buenos Aires",
  plusCode: "FC3V+FG",
  modes: ["Consumo en el lugar", "Para llevar"],
  hours: [
    { days: "Lunes a domingo", time: "12:00 a 16:00" },
    { days: "Lunes a domingo", time: "19:00 a 00:00" },
  ],
  /** Abre WhatsApp con el mensaje de reserva ya escrito. */
  whatsappHref:
    "https://api.whatsapp.com/send?phone=5491121588510&text=Hola%20Alma%20Bodeg%C3%B3n!%20Me%20gustar%C3%ADa%20hacer%20una%20reserva",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Lacroze%205141%2C%20Villa%20Ballester%2C%20Provincia%20de%20Buenos%20Aires",
  instagramHandle: "@alma.bodegon",
  instagramHref: "https://www.instagram.com/alma.bodegon/",
} as const;

export const promos: Promo[] = [
  {
    id: "efectivo",
    badge: "10% OFF",
    title: "Pagando en efectivo",
    detail: "Válido en la carta general y en el menú ejecutivo.",
  },
  {
    id: "tardes-felices",
    badge: "2x1",
    title: "Tardes Felices",
    detail: "De 19:00 a 21:00, 2x1 en cervezas y 2x1 en tragos clásicos.",
  },
];

const SIDES = ["Puré rústico", "Papas fritas", "Ensalada mixta"];

export const executiveMenu = {
  schedule: "Lunes a viernes, de 12:00 a 16:00",
  includes: "Incluye bebida y café",
  extras: [
    { name: "Copa de vino", price: 4000 },
    { name: "Postre del día", price: 4000 },
  ],
  options: [
    {
      name: "Ejecutivo Clásico",
      price: 20000,
      dishes: ["Fetuccini con albóndigas", "Mix de verdes con roquefort y huevo"],
    },
    {
      name: "Ejecutivo Bodegón",
      price: 24000,
      dishes: ["Pollo al curry", "Vacío de cerdo a la barbacoa", "Mila de pechuga"],
      sides: SIDES,
    },
    {
      name: "Ejecutivo Alma",
      price: 28000,
      dishes: ["Mila de carne", "Churrasco de cuadril"],
      sides: SIDES,
    },
  ] satisfies ExecutiveOption[],
};

export const menuCategories: MenuCategory[] = [
  {
    id: "para-arrancar",
    name: "Para arrancar",
    groups: [
      {
        items: [
          { name: "1 empanada de pollo al verdeo", price: 4500 },
          { name: "1 empanada de carne cuchillo", price: 4500 },
          { name: "Buñuelos de espinaca", price: 12000 },
          { name: "Revuelto Gramajo", price: 13000 },
          { name: "Tortilla de papa", price: 15000 },
          { name: "Provoleta con morrones", price: 16000 },
          { name: "Rabas a la provenzal", price: 32000 },
        ],
      },
    ],
  },
  {
    id: "picadas",
    name: "Picadas para dos",
    groups: [
      {
        items: [
          {
            name: "Picada de fiambres",
            price: 28000,
            description:
              "Variedad de quesos, lomito ahumado, chorizo colorado, morrones, nueces limpias, pan casero.",
          },
          {
            name: "Picada de fritos",
            price: 32000,
            description:
              "Buñuelitos, empanaditas, muzzarella, milanesitas, papas fritas, aderezos.",
          },
        ],
      },
    ],
  },
  {
    id: "entre-panes",
    name: "Entre panes",
    note: "Todos salen con papas fritas.",
    groups: [
      {
        items: [
          {
            name: "Hamburguesa casera",
            price: 11000,
            description: "Queso, lomito, cebollita, alioli.",
          },
          { name: "Choripovo", price: 12000, description: "Salsa criolla." },
          {
            name: "Sándwich de suprema",
            price: 17000,
            description: "Queso, lechuga, tomate, huevo, alioli.",
          },
          {
            name: "Sándwich de milanesa",
            price: 22000,
            description: "Queso, lechuga, tomate, huevo, alioli.",
          },
        ],
      },
    ],
  },
  {
    id: "pizzas",
    name: "Pizzas",
    note: "Todas de 6 porciones.",
    groups: [
      {
        items: [
          { name: "Muzzarella", price: 14000 },
          { name: "Fugazza con queso", price: 15000 },
          { name: "Napolitana", price: 16000 },
          { name: "Lomito y morrones", price: 19000 },
        ],
      },
    ],
  },
  {
    id: "ensaladas",
    name: "Ensaladas",
    groups: [
      {
        items: [
          { name: "Radicheta, tomate y ajo", price: 7000 },
          { name: "Rúcula, queso y tomate", price: 10000 },
          { name: "Caesar", price: 15000 },
        ],
      },
    ],
  },
  {
    id: "milas",
    name: "Las milas de Alma",
    note: "Para compartir entre dos. Guarnición incluida: papas fritas, puré de papas, fetuccini o ensalada mixta.",
    groups: [
      {
        items: [
          { name: "Mila clásica", price: 42000, description: "Con gajos de limón." },
          { name: "Mila a caballo", price: 44000, description: "Con 4 huevos fritos." },
          { name: "Mila suiza", price: 46000, description: "Bechamel y queso gratinado." },
          {
            name: "Mila napolitana",
            price: 50000,
            description: "Pomodoro, mozzarella y lomito ahumado.",
          },
          {
            name: "Mila bodegón",
            price: 54000,
            description:
              "Pomodoro, mozzarella, lomito ahumado, cebollita, morroncito y 2 huevos fritos.",
          },
        ],
      },
    ],
  },
  {
    id: "clasicos",
    name: "Los clásicos de la casa",
    note: "Guarnición incluida (papas fritas, puré de papas, fetuccini o ensalada mixta), excepto en el risotto de pollo y el guiso de lentejas.",
    groups: [
      {
        items: [
          { name: "Risotto de pollo", price: 18000 },
          { name: "Guiso de lentejas", price: 20000 },
          { name: "Milanesa de pechuga", price: 22000 },
          { name: "Pechuga al verdeo", price: 23000 },
          { name: "Carré de cerdo a la riojana", price: 25000 },
          { name: "Cuadril a la plancheta", price: 28000 },
          { name: "Matambre tiernizado a la pizza", price: 30000 },
          { name: "Lomo a la mostaza", price: 36000 },
        ],
      },
    ],
  },
  {
    id: "pastas",
    name: "Pastas artesanales",
    note: "Salsas disponibles: pomodoro, bechamel, mixta, rosa, boloñesa, estofado, parisienne, cuatro quesos, pesto de albahaca.",
    groups: [
      {
        items: [
          { name: "Fetuccini", price: 17000 },
          { name: "Ñoquis de papa", price: 19000 },
          { name: "Ravioles de pollo y verdura", price: 23000 },
          { name: "Raviolones de calabaza", price: 27000 },
          { name: "Sorrentinos de muzzarella y jamón", price: 30000 },
        ],
      },
    ],
  },
  {
    id: "postres",
    name: "Postres",
    groups: [
      {
        items: [
          { name: "Copa de frutillas con crema", price: 7000 },
          { name: "Súper flan mixto", price: 14000 },
          { name: "Brownie tibio con helado de americana", price: 15000 },
        ],
      },
    ],
  },
  {
    id: "bebidas",
    name: "Bebidas",
    groups: [
      {
        title: "Sin alcohol",
        items: [
          { name: "Servicio de AQUA", price: 5000 },
          { name: "Coca-Cola", price: 5000 },
          { name: "Coca-Cola Zero", price: 5000 },
          { name: "Sprite", price: 5000 },
          { name: "Sprite Zero", price: 5000 },
          { name: "Aquarius", price: 5000 },
          { name: "Limonada clásica", price: 6000 },
        ],
      },
      {
        title: "Cervezas",
        items: [
          { name: "Porrón Corona", price: 6000 },
          { name: "Porrón Heineken", price: 6000 },
          { name: "Porrón Stella Artois", price: 6000 },
          { name: "Heineken 1 L", price: 15000 },
          { name: "Imperial 1 L", price: 15000 },
          { name: "Stella Artois 1 L", price: 15000 },
        ],
      },
      {
        title: "Cafetería",
        items: [
          { name: "Té común", price: 2500 },
          { name: "Café solo", price: 3000 },
          { name: "Café cortado", price: 3500 },
          { name: "Café con crema", price: 4000 },
        ],
      },
      {
        title: "Pingüinos (para compartir)",
        items: [
          { name: "Pingüino de vermouth", price: 15000 },
          { name: "Pingüino de vino", price: 15000 },
        ],
      },
    ],
  },
  {
    id: "vinos",
    name: "Vinos argentinos",
    groups: [
      {
        title: "Tintos",
        items: [
          { name: "Malbec joven", price: 16000 },
          { name: "Cabernet Sauvignon", price: 18000 },
          { name: "Cabernet Franc", price: 20000 },
          { name: "Pinot Noir", price: 24000 },
          { name: "Cabernet - Malbec", price: 32000 },
          { name: "Malbec reserva", price: 40000 },
        ],
      },
      {
        title: "Blancos",
        items: [
          { name: "Dulce natural", price: 15000 },
          { name: "Torrontés", price: 17000 },
          { name: "Chardonnay", price: 19000 },
        ],
      },
      { title: "Espumosos", items: [{ name: "Extra Brut natural", price: 25000 }] },
      {
        title: "Copas de vino",
        items: [
          { name: "Copa de vino blanco", price: 6000 },
          { name: "Copa de vino tinto", price: 7000 },
        ],
      },
    ],
  },
  {
    id: "tragos",
    name: "Tragos clásicos",
    note: "2x1 de 19:00 a 21:00 con Tardes Felices.",
    groups: [
      {
        items: [
          { name: "Vermouth", price: 8000 },
          { name: "Caipirinha", price: 8000 },
          { name: "Gancia batido", price: 8000 },
          { name: "Cynar Julep", price: 8000 },
          { name: "Aperol Spritz", price: 10000 },
          { name: "Campari con jugo", price: 10000 },
          { name: "Gin Tonic", price: 10000 },
          { name: "Cuba Libre", price: 10000 },
          { name: "Fernet con Coca-Cola", price: 10000 },
          { name: "Johnnie Walker Red Label", price: 13000 },
        ],
      },
    ],
  },
];

export const DEFAULT_CATEGORY_ID = "para-arrancar";

export const reviews: Review[] = [
  {
    author: "Visitantes de Google",
    role: "Resumen de reseñas",
    quote:
      "Los comensales dicen que la comida de este restaurante es deliciosa y abundante, y muchos recomiendan la milanesa y los buñuelos. También destacan el personal, que es excelente y atento, el ambiente agradable y los precios razonables. Otras personas dicen que el servicio a veces puede ser lento.",
  },
  {
    author: "Alexia Antonella Urban",
    quote:
      "Excelente ambiente. Atendido por su dueño. Comida 10000/10. Recomiendo los buñuelos de espinaca. Y milanesa napo. Te traen la cerveza en un copón helado. Fueron muy amables. En efectivo hacen descuento. Volveremos sin duda. Gracias por tan linda experiencia de cumple. Nos regalaron el postre.",
  },
  {
    author: "Camila Ferreyra",
    quote:
      "Buena propuesta gastronómica, la carta un poco corta pero todo abundante y sabroso. La atención un lujo.",
  },
  {
    author: "Daniel Kubat",
    quote: "Muy lindo lugar y muy bien atendido. Pedimos la mila bodegón, comen 3 seguro.",
  },
];
