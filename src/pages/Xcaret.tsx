import { useState } from "react";
import { ArrowDown, ArrowUpRight, Compass, Hotel, MapPin, MessageCircle, Plane, Waves } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import XcaretQuoteDialog from "@/components/xcaret/XcaretQuoteDialog";
import { usePageMeta } from "@/hooks/use-page-meta";
import { XCARET_CATALOG, type XcaretProduct, type XcaretCategory } from "@/lib/xcaret";
import { whatsappLink } from "@/lib/constants";
import riviera from "@/assets/riviera-maya.jpg";

const sections: { id: XcaretCategory; title: string; eyebrow: string; description: string; icon: typeof Waves }[] = [
  { id: "parques", title: "Un parque para cada momento", eyebrow: "01 / Parques", description: "Elige el nombre que te inspira. Nosotros te ayudamos a planear la visita.", icon: Waves },
  { id: "hoteles", title: "Encuentra tu próxima estancia", eyebrow: "02 / Hoteles", description: "Tres opciones para explorar. Consulta con GB Travel los detalles para tu viaje.", icon: Hotel },
  { id: "paquetes", title: "Todo empieza con tu idea", eyebrow: "03 / Combos y paquetes", description: "Arma una propuesta personalizada. Vuelos y traslados sujetos a cotización, no incluidos automáticamente.", icon: Plane },
];

export default function Xcaret() {
  const [selected, setSelected] = useState<XcaretProduct | null>(null);
  usePageMeta({ title: "Xcaret: parques, hoteles y paquetes | GB Travel México", description: "Planea tu viaje a Xcaret con GB Travel México. Consulta parques, hoteles, combos y paquetes con vuelos y traslados sujetos a cotización por WhatsApp.", canonical: "https://www.gbtravel.mx/xcaret" });
  return (
    <>
      <Header />
      <main id="contenido-xcaret">
        <section aria-labelledby="xcaret-title" className="relative isolate min-h-[480px] md:min-h-[520px] flex items-center bg-foreground text-primary-foreground overflow-hidden">
          <img src={riviera} alt="Imagen referencial de costa y palmeras; no corresponde a un parque u hotel Xcaret" className="absolute inset-0 -z-20 h-full w-full object-cover" width={1280} height={960} fetchPriority="high" />
          <div className="absolute inset-0 -z-10 bg-foreground/60" />
          <div className="container mx-auto px-6 py-16 md:py-20">
            <p className="flex items-center gap-2 text-sm mb-5"><MapPin className="h-4 w-4 text-accent" aria-hidden="true" /> México · GB Travel</p>
            <h1 id="xcaret-title" className="font-heading text-4xl md:text-5xl leading-tight max-w-xl">Vive la magia de Xcaret</h1>
            <p className="mt-5 text-lg max-w-md">Tu agencia de viajes especializada.</p>
            <p className="mt-3 text-sm text-primary-foreground/90 max-w-md">Parques, hoteles y un viaje pensado para ti, con atención personalizada de GB Travel México.</p>
            <Button asChild size="lg" className="mt-8 bg-background text-foreground hover:bg-background/90"><a href="#parques">Explorar opciones <ArrowDown aria-hidden="true" /></a></Button>
            <p className="mt-8 text-xs text-primary-foreground/90">Imagen temporal de referencia; no es fotografía de Xcaret.</p>
          </div>
        </section>

        <nav aria-label="Secciones Xcaret" className="border-b border-border bg-background">
          <div className="container mx-auto px-4 flex flex-wrap gap-x-8 gap-y-3 py-5 text-sm font-medium">
            {sections.map(section => <a key={section.id} href={`#${section.id}`} className="inline-flex gap-2 items-center hover:text-primary focus-visible:outline focus-visible:outline-ring"><section.icon className="h-4 w-4 text-primary" aria-hidden="true" />{section.id === "paquetes" ? "Combos y paquetes" : section.id === "hoteles" ? "Hoteles" : "Parques"}</a>)}
          </div>
        </nav>

        {sections.map(section => (
          <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className={`scroll-mt-24 py-12 md:py-16 ${section.id === "hoteles" ? "bg-secondary" : "bg-background"}`}>
            <div className="container mx-auto px-4 md:px-6">
              <div className="grid md:grid-cols-[1fr_1fr] gap-4 md:gap-12 mb-8 items-end">
                <div><p className="text-sm font-medium text-primary mb-3">{section.eyebrow}</p><h2 id={`${section.id}-title`} className="text-3xl font-heading">{section.title}</h2></div>
                <p className="max-w-lg text-muted-foreground leading-relaxed">{section.description}</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                {XCARET_CATALOG.filter(product => product.category === section.id).map((product, index) => (
                  <article key={product.id} className="group rounded-lg border border-border bg-card p-6 flex flex-col gap-4 shadow-sm motion-safe:transition-shadow motion-safe:hover:shadow-md">
                    <div className="flex justify-between items-center text-primary"><section.icon className="h-6 w-6" aria-hidden="true" /><span className="text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span></div>
                    <h3 className="font-heading text-2xl">{product.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">{product.description}</p>
                    <p className="text-xs font-medium text-primary">Cotización personalizada</p>
                    <Button variant="outline" className="justify-between w-full" onClick={() => setSelected(product)} aria-label={`Cotizar ${product.name}`}>Cotizar <ArrowUpRight aria-hidden="true" /></Button>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}

        <section className="bg-primary text-primary-foreground py-12 md:py-16" aria-labelledby="xcaret-help">
          <div className="container mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-7">
            <div className="max-w-xl"><Compass className="h-7 w-7 mb-4" aria-hidden="true" /><h2 id="xcaret-help" className="font-heading text-3xl">Tu viaje, a tu manera</h2><p className="mt-4 text-primary-foreground/90">¿No sabes por dónde empezar? Cuéntanos qué buscas y un asesor te ayudará a elegir opciones para cotizar.</p></div>
            <Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90 shrink-0"><a href={whatsappLink("Hola, quiero asesoría de GB Travel México para cotizar un viaje a Xcaret. Fechas: por definir. Adultos: por definir. Menores y edades: por definir. Ciudad de salida: por definir.")} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />Hablar con un asesor</a></Button>
          </div>
        </section>
        <div className="container mx-auto px-6 py-8 text-xs text-muted-foreground leading-relaxed space-y-2">
          <p>GB Travel México es una agencia de viajes. Esta página no afirma afiliación oficial con Xcaret. Los nombres de productos pertenecen a sus respectivos titulares.</p>
          <p>No se publican tarifas ni disponibilidad garantizada. Servicios, condiciones y opciones se confirman en una cotización personalizada.</p>
        </div>
      </main>
      <Footer />
      {selected && <XcaretQuoteDialog key={selected.id} product={selected} onClose={() => setSelected(null)} />}
    </>
  );
}