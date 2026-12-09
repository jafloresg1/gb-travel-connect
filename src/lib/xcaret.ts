import { whatsappLink } from "@/lib/constants";

export type XcaretCategory = "parques" | "hoteles" | "paquetes";
export type XcaretProduct = {
  id: string;
  name: string;
  category: XcaretCategory;
  description: string;
  imageUrl?: string; // Only authorized product photography; unset in phase one.
  price: null; // Reserved for verified pricing in a future integration.
};

export const XCARET_CATALOG: XcaretProduct[] = [
  ...["Xcaret", "Xel-Há", "Xplor", "Xplor Fuego", "Xenses", "Xoximilco"].map((name, i) => ({
    id: `parque-${i}`, name, category: "parques" as const,
    description: "Consulta opciones de visita para tus fechas y acompañantes.", price: null,
  })),
  ...["Hotel Xcaret México", "Hotel Xcaret Arte", "La Casa de la Playa"].map((name, i) => ({
    id: `hotel-${i}`, name, category: "hoteles" as const,
    description: "Solicita una propuesta de estancia a la medida de tu viaje.", price: null,
  })),
  { id: "combo-parques", name: "Combina tus parques", category: "paquetes", description: "Cuéntanos qué parques te interesan para cotizar una combinación personalizada.", price: null },
  { id: "paquete-hotel", name: "Hotel + parques", category: "paquetes", description: "Solicita una propuesta de hospedaje y visitas; los servicios se confirman en la cotización.", price: null },
  { id: "paquete-vuelo", name: "Tu viaje con vuelos y traslados", category: "paquetes", description: "Cotiza desde tu ciudad de salida. Vuelos, estancia y traslados sujetos a cotización.", price: null },
];

export type XcaretQuote = {
  departure: string;
  returnDate: string;
  adults: string;
  minors: string;
  ages: string;
  origin: string;
};
export const EMPTY_XCARET_QUOTE: XcaretQuote = { departure: "", returnDate: "", adults: "", minors: "", ages: "", origin: "" };

export function xcaretWhatsAppLink(product: XcaretProduct, quote: XcaretQuote): string {
  const dates = [quote.departure, quote.returnDate].filter(Boolean).join(" al ");
  const lines = [
    "Hola, quiero cotizar con GB Travel México desde la página Xcaret.",
    `Producto: ${product.name}`,
    `Fechas: ${dates || "Por definir"}`,
    `Adultos: ${quote.adults || "Por definir"}`,
    `Menores: ${quote.minors || "Por definir"}`,
    `Edades de menores (opcional): ${quote.ages.trim() || "Sin especificar"}`,
  ];
  if (product.category === "paquetes") lines.push(`Ciudad de salida: ${quote.origin.trim() || "Por definir"}`);
  lines.push("Quisiera conocer opciones, tarifas y servicios según disponibilidad.");
  return whatsappLink(lines.join("\n"));
}