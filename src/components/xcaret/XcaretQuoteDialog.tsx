import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { EMPTY_XCARET_QUOTE, xcaretWhatsAppLink, type XcaretProduct, type XcaretQuote } from "@/lib/xcaret";

export default function XcaretQuoteDialog({ product, onClose }: { product: XcaretProduct; onClose: () => void }) {
  const [quote, setQuote] = useState<XcaretQuote>({ ...EMPTY_XCARET_QUOTE });
  const set = (key: keyof XcaretQuote, value: string) => setQuote(previous => ({ ...previous, [key]: value }));
  const invalidDates = Boolean(quote.departure && quote.returnDate && quote.returnDate < quote.departure);
  const invalidPassengers = [quote.adults, quote.minors].some(value => value !== "" && (!Number.isInteger(Number(value)) || Number(value) < 0)) || (quote.adults !== "" && Number(quote.adults) < 1);
  const invalid = invalidDates || invalidPassengers;
  return (
    <Dialog open onOpenChange={open => { if (!open) onClose(); }}>
      <DialogContent className="max-w-lg w-[calc(100%-2rem)] max-h-[90dvh] overflow-y-auto rounded-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl pr-6">Cotizar {product.name}</DialogTitle>
          <DialogDescription>Comparte los detalles que ya conoces. Puedes dejar los demás por definir.</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2 min-w-0"><Label htmlFor="xcaret-departure">Fecha de salida o visita</Label><Input id="xcaret-departure" type="date" value={quote.departure} onChange={e => set("departure", e.target.value)} /></div>
          <div className="space-y-2 min-w-0"><Label htmlFor="xcaret-return">Fecha de regreso</Label><Input id="xcaret-return" type="date" min={quote.departure || undefined} value={quote.returnDate} onChange={e => set("returnDate", e.target.value)} /></div>
          <div className="space-y-2"><Label htmlFor="xcaret-adults">Adultos</Label><Input id="xcaret-adults" type="number" min={1} step={1} placeholder="Por definir" value={quote.adults} onChange={e => set("adults", e.target.value)} /></div>
          <div className="space-y-2"><Label htmlFor="xcaret-minors">Menores</Label><Input id="xcaret-minors" type="number" min={0} step={1} placeholder="Por definir" value={quote.minors} onChange={e => set("minors", e.target.value)} /></div>
          <div className="col-span-2 space-y-2"><Label htmlFor="xcaret-ages">Edades de menores (opcional)</Label><Input id="xcaret-ages" maxLength={120} placeholder="Ej. 6 y 12 años" value={quote.ages} onChange={e => set("ages", e.target.value)} /></div>
          {product.category === "paquetes" && <div className="col-span-2 space-y-2"><Label htmlFor="xcaret-origin">Ciudad de salida</Label><Input id="xcaret-origin" maxLength={120} placeholder="Ej. Monterrey" value={quote.origin} onChange={e => set("origin", e.target.value)} /></div>}
        </div>
        {invalid && <p role="alert" className="text-sm text-destructive">{invalidDates ? "La fecha de regreso debe ser igual o posterior a la salida." : "Revisa el número de pasajeros: al menos un adulto y menores desde cero."}</p>}
        {invalid ? <Button disabled size="lg">Continuar por WhatsApp</Button> : <Button asChild size="lg" className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90"><a href={xcaretWhatsAppLink(product, quote)} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />Continuar por WhatsApp</a></Button>}
        <p className="text-xs text-muted-foreground">La solicitud se envía cuando compartes el mensaje en WhatsApp. No se guarda en el sitio. Tarifas, disponibilidad y servicios se confirman al cotizar.</p>
      </DialogContent>
    </Dialog>
  );
}