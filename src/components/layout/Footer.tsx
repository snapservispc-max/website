import Link from "next/link";
import { Phone, MapPin, Mail, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-white py-8 md:py-12 mt-auto">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-xl text-foreground">SNAP</h3>
            <p className="text-sm text-foreground/70">
              Servis telefonů a PC v Novém Boru. Rychlá oprava, transparentní ceny, záruka 6 měsíců.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-10 h-10 bg-slate-100 hover:bg-primary/10 text-foreground/60 hover:text-primary rounded-lg flex items-center justify-center transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 bg-slate-100 hover:bg-primary/10 text-foreground/60 hover:text-primary rounded-lg flex items-center justify-center transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-bold">Služby</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li><Link href="/sluzby/oprava-telefonu" className="hover:text-primary transition-colors">Oprava telefonů</Link></li>
              <li><Link href="/sluzby/oprava-notebooku-pc" className="hover:text-primary transition-colors">Oprava notebooků a PC</Link></li>
              <li><Link href="/sluzby/zachrana-dat" className="hover:text-primary transition-colors">Záchrana dat</Link></li>
              <li><Link href="/sluzby/softwarove-problemy" className="hover:text-primary transition-colors">Softwarové problémy</Link></li>
              <li><Link href="/sluzby/diagnostika" className="hover:text-primary transition-colors">Diagnostika ZDARMA</Link></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-bold">Odkazy</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li><Link href="/" className="hover:text-primary transition-colors">Domů</Link></li>
              <li><Link href="/cenik" className="hover:text-primary transition-colors">Ceník</Link></li>
              <li><Link href="/o-nas" className="hover:text-primary transition-colors">O nás</Link></li>
              <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link href="/kontakt" className="hover:text-primary transition-colors">Kontakt</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold">Kontakt</h4>
            <ul className="space-y-3 text-sm text-foreground/70">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="text-primary shrink-0" />
                <span>Náměstí Míru 123<br />473 01 Nový Bor</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="text-primary shrink-0" />
                <a href="tel:+420000000000" className="hover:text-primary transition-colors">+420 XXX XXX XXX</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="text-primary shrink-0" />
                <a href="mailto:info@snap-servis.cz" className="hover:text-primary transition-colors">info@snap-servis.cz</a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle size={18} className="text-primary shrink-0" />
                <a href="https://wa.me/420000000000" className="hover:text-primary transition-colors">WhatsApp</a>
              </li>
            </ul>
            <div className="mt-4 pt-4 border-t w-full">
              <p className="font-semibold text-sm">Otevřeno:</p>
              <p className="text-sm">Po–Pá: 9:00 – 18:00</p>
              <p className="text-sm">So: 9:00 – 13:00</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-xs text-center text-foreground/50">
          <p>© {new Date().getFullYear()} SNAP – Servis telefonů a PC | <Link href="/ochrana-osobnich-udaju" className="hover:underline">Ochrana osobních údajů</Link> | <Link href="/cookies" className="hover:underline">Cookies</Link></p>
        </div>
      </div>
    </footer>
  );
}
