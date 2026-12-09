import { describe, expect, it } from "vitest";
import { EMPTY_XCARET_QUOTE, XCARET_CATALOG, xcaretWhatsAppLink } from "@/lib/xcaret";

describe("cotizaciones Xcaret", () => {
  it("envía al WhatsApp oficial 528182105791 con el producto y datos capturados", () => {
    const product = XCARET_CATALOG.find(p => p.name === "Xcaret");
    if (!product) throw new Error("Falta Xcaret");
    const url = new URL(xcaretWhatsAppLink(product, { ...EMPTY_XCARET_QUOTE, departure: "2027-01-12", returnDate: "2027-01-15", adults: "2", minors: "1", ages: "8" }));
    expect(url.origin + url.pathname).toBe("https://wa.me/528182105791");
    const message = url.searchParams.get("text");
    expect(message).toContain("Producto: Xcaret");
    expect(message).toContain("Fechas: 2027-01-12 al 2027-01-15");
    expect(message).toContain("Adultos: 2");
    expect(message).toContain("Menores: 1");
    expect(message).toContain("Edades de menores (opcional): 8");
  });
  it("incluye ciudad de salida en paquetes y permite edades sin especificar", () => {
    const product = XCARET_CATALOG.find(p => p.id === "paquete-vuelo");
    if (!product) throw new Error("Falta paquete");
    const message = new URL(xcaretWhatsAppLink(product, { ...EMPTY_XCARET_QUOTE, origin: "Monterrey" })).searchParams.get("text");
    expect(message).toContain("Ciudad de salida: Monterrey");
    expect(message).toContain("Edades de menores (opcional): Sin especificar");
  });
  it("conserva los seis parques y tres hoteles solicitados sin precios inventados", () => {
    expect(XCARET_CATALOG.filter(p => p.category === "parques").map(p => p.name)).toEqual(["Xcaret", "Xel-Há", "Xplor", "Xplor Fuego", "Xenses", "Xoximilco"]);
    expect(XCARET_CATALOG.filter(p => p.category === "hoteles").map(p => p.name)).toEqual(["Hotel Xcaret México", "Hotel Xcaret Arte", "La Casa de la Playa"]);
    expect(XCARET_CATALOG.every(p => p.price === null)).toBe(true);
  });
});