import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight, Wrench, Laptop, HardDrive, ShieldAlert, BadgeCheck,
  Clock, CheckCircle, Zap, DollarSign, Shield, Search, Lock,
  Handshake, Star, Phone, MessageCircle, MapPin
} from "lucide-react";

export const metadata: Metadata = {
  title: "Oprava telefonů a PC Nový Bor | SNAP Servis – Rychle, Se Zárukou",
  description: "Rychlá oprava telefonů, notebooků a záchrana dat v Novém Boru. Diagnostika zdarma, záruka 6 měsíců. Volejte +420 XXX XXX XXX.",
};

export default function Home() {
  return (
    <>
      {/* SEKCE 1: HERO */}
      <section className="relative bg-background overflow-hidden py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left space-y-8">
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl text-foreground leading-tight">
              Rozbil se vám telefon<br /> nebo počítač?
            </h1>
            <p className="text-xl md:text-2xl text-foreground/80 font-medium">
              Opravíme ho ještě dnes – v Novém Boru.
            </p>
            <p className="text-lg text-foreground/70 max-w-xl mx-auto md:mx-0">
              Rychlá, spolehlivá oprava s 6měsíční zárukou. Diagnostika zdarma. Bez čekání, bez překvapení na faktuře.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
              <a
                href="tel:+420000000000"
                className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-4 rounded-lg flex items-center justify-center gap-2 transition-transform hover:scale-105 shadow-md shadow-primary/20"
              >
                Zavolat nyní – +420 XXX XXX XXX
              </a>
              <Link
                href="/cenik"
                className="bg-white border-2 border-slate-200 text-foreground hover:border-slate-300 font-bold px-8 py-4 rounded-lg flex items-center justify-center transition-colors"
              >
                Zjistit cenu online
              </Link>
            </div>
            <div className="text-sm font-medium text-foreground/60 flex flex-wrap justify-center md:justify-start gap-4 pt-2">
              <span className="flex items-center gap-1"><CheckCircle size={16} className="text-success" /> Otevřeno Po–So</span>
              <span className="flex items-center gap-1"><CheckCircle size={16} className="text-success" /> ⭐ 4.9/5 z 200+ recenzí</span>
              <span className="flex items-center gap-1"><CheckCircle size={16} className="text-success" /> 3 000+ opravených zařízení</span>
            </div>
          </div>

          <div className="flex-1 w-full max-w-md mx-auto md:max-w-none relative">
            <div className="aspect-square bg-slate-100 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 flex items-center justify-center">
              <div className="text-center p-8">
                <p className="text-foreground/40 font-heading mb-4">[Místo pro fotografii technika držícího opravený telefon]</p>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3 border border-slate-100 animate-bounce">
              <div className="bg-success/20 p-2 rounded-full text-success">
                <Shield size={24} />
              </div>
              <div className="text-left">
                <p className="font-bold text-sm text-foreground">100% Bezpečné</p>
                <p className="text-xs text-foreground/70">Záruka na vše</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEKCE 2: TRUST BAR */}
      <section className="bg-foreground text-white py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center divide-x divide-white/10">
            <div className="px-4">
              <div className="text-3xl font-heading font-bold text-primary mb-1">3 000+</div>
              <div className="text-sm text-white/70">Opravených zařízení</div>
            </div>
            <div className="px-4">
              <div className="text-3xl font-heading font-bold text-primary mb-1">4,9 / 5</div>
              <div className="text-sm text-white/70">Průměrné hodnocení</div>
            </div>
            <div className="px-4 hidden md:block">
              <div className="text-3xl font-heading font-bold text-primary mb-1">2 hodiny</div>
              <div className="text-sm text-white/70">Průměrná doba opravy</div>
            </div>
            <div className="px-4 hidden md:block">
              <div className="text-3xl font-heading font-bold text-primary mb-1">6 měsíců</div>
              <div className="text-sm text-white/70">Záruka na práci</div>
            </div>
            <div className="px-4">
              <div className="text-3xl font-heading font-bold text-success mb-1">Zdarma</div>
              <div className="text-sm text-white/70">Diagnostika</div>
            </div>
          </div>
        </div>
      </section>

      {/* SEKCE 3: PŘEHLED SLUŽEB (all 5 cards) */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">Co u nás opravíme?</h2>
            <p className="text-lg text-foreground/70">Od prasklého displeje po ztracená data – máme řešení pro každý problém.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
              <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <Wrench size={28} />
              </div>
              <h3 className="font-heading font-bold text-xl mb-3 text-foreground">Oprava telefonů</h3>
              <p className="text-foreground/70 mb-6 min-h-[48px]">Displeje, baterie, nabíjení, voda… Vše pro iPhone, Samsung, Xiaomi a další.</p>
              <Link href="/sluzby/oprava-telefonu" className="text-primary font-medium flex items-center gap-2 hover:gap-3 transition-all">
                Více o opravě telefonů <ArrowRight size={18} />
              </Link>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
              <div className="bg-info/10 w-14 h-14 rounded-lg flex items-center justify-center text-info mb-6 group-hover:scale-110 transition-transform">
                <Laptop size={28} />
              </div>
              <h3 className="font-heading font-bold text-xl mb-3 text-foreground">Oprava notebooků a PC</h3>
              <p className="text-foreground/70 mb-6 min-h-[48px]">Nespouštění, přehřívání, klávesnice, komponenty. Notebooky všech značek.</p>
              <Link href="/sluzby/oprava-notebooku-pc" className="text-info font-medium flex items-center gap-2 hover:gap-3 transition-all">
                Více o opravě počítačů <ArrowRight size={18} />
              </Link>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
              <div className="bg-slate-100 w-14 h-14 rounded-lg flex items-center justify-center text-slate-700 mb-6 group-hover:scale-110 transition-transform">
                <HardDrive size={28} />
              </div>
              <h3 className="font-heading font-bold text-xl mb-3 text-foreground">Záchrana dat</h3>
              <p className="text-foreground/70 mb-6 min-h-[48px]">Smazané fotky, havarovaný disk, zalitý laptop… Zachráníme, co se dá.</p>
              <Link href="/sluzby/zachrana-dat" className="text-slate-700 font-medium flex items-center gap-2 hover:gap-3 transition-all">
                Více o záchraně dat <ArrowRight size={18} />
              </Link>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
              <div className="bg-orange-100 w-14 h-14 rounded-lg flex items-center justify-center text-orange-600 mb-6 group-hover:scale-110 transition-transform">
                <ShieldAlert size={28} />
              </div>
              <h3 className="font-heading font-bold text-xl mb-3 text-foreground">Softwarové problémy</h3>
              <p className="text-foreground/70 mb-6 min-h-[48px]">Viry, pomalý počítač, reinstalace, nastavení… Systém jako nový.</p>
              <Link href="/sluzby/softwarove-problemy" className="text-orange-600 font-medium flex items-center gap-2 hover:gap-3 transition-all">
                Více o softwaru <ArrowRight size={18} />
              </Link>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
              <div className="bg-success/10 w-14 h-14 rounded-lg flex items-center justify-center text-success mb-6 group-hover:scale-110 transition-transform">
                <BadgeCheck size={28} />
              </div>
              <h3 className="font-heading font-bold text-xl mb-3 text-foreground">Diagnostika ZDARMA</h3>
              <p className="text-foreground/70 mb-6 min-h-[48px]">Nevíte, co je špatně? Přijďte – zjistíme to zdarma, bez závazku.</p>
              <Link href="/sluzby/diagnostika" className="text-success font-medium flex items-center gap-2 hover:gap-3 transition-all">
                Objednat diagnostiku <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SEKCE 4: PROČ SI VYBRAT SNAP? */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">Proč nás zákazníci v Novém Boru doporučují dál?</h2>
            <p className="text-lg text-foreground/70">Nezáleží nám jen na opravě. Záleží nám na tom, abyste odešli spokojení.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-xl text-primary shrink-0"><Zap size={24} /></div>
              <div>
                <h3 className="font-bold text-lg mb-1">Oprava tentýž den</h3>
                <p className="text-foreground/70 text-sm">Ve většině případů máte zařízení zpět do 2 hodin.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-xl text-primary shrink-0"><DollarSign size={24} /></div>
              <div>
                <h3 className="font-bold text-lg mb-1">Cena předem, žádná překvapení</h3>
                <p className="text-foreground/70 text-sm">Před každou opravou dostanete jasnou cenovou nabídku. Bez souhlasu nezačínáme.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-success/10 p-3 rounded-xl text-success shrink-0"><Shield size={24} /></div>
              <div>
                <h3 className="font-bold text-lg mb-1">6měsíční záruka</h3>
                <p className="text-foreground/70 text-sm">Na všechny opravy poskytujeme písemnou záruku. Pokud se problém vrátí, opravíme ho znovu zdarma.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-success/10 p-3 rounded-xl text-success shrink-0"><Search size={24} /></div>
              <div>
                <h3 className="font-bold text-lg mb-1">Diagnostika zdarma</h3>
                <p className="text-foreground/70 text-sm">Přineste zařízení – zjistíme problém bez poplatku. Opravit, nebo ne, je čistě na vás.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-info/10 p-3 rounded-xl text-info shrink-0"><Lock size={24} /></div>
              <div>
                <h3 className="font-bold text-lg mb-1">Vaše data jsou v bezpečí</h3>
                <p className="text-foreground/70 text-sm">Pracujeme diskrétně. K vašim datům nepřistupujeme, pokud to oprava nevyžaduje.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-info/10 p-3 rounded-xl text-info shrink-0"><Handshake size={24} /></div>
              <div>
                <h3 className="font-bold text-lg mb-1">Jednáte přímo s technikem</h3>
                <p className="text-foreground/70 text-sm">Žádné call centrum. Mluvíte přímo s člověkem, který vaše zařízení opraví.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEKCE 5: JAK TO FUNGUJE? */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4 text-center">Jednoduchý proces – bez stresu</h2>
          <p className="text-lg text-foreground/70 text-center mb-16 max-w-2xl mx-auto">Tři kroky a vaše zařízení je zpět v rukou.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-[2px] bg-slate-200" />
            <div className="text-center relative z-10">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-md shadow-primary/20">1</div>
              <h3 className="font-bold text-lg mb-2">Přijďte nebo zavolejte</h3>
              <p className="text-foreground/70 text-sm">Doneste zařízení osobně, nebo nám napište/zavolejte. Objednávka není nutná.</p>
            </div>
            <div className="text-center relative z-10">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-md shadow-primary/20">2</div>
              <h3 className="font-bold text-lg mb-2">Diagnostika zdarma</h3>
              <p className="text-foreground/70 text-sm">Zkontrolujeme zařízení a sdělíme vám přesnou cenu. Do 30 minut.</p>
            </div>
            <div className="text-center relative z-10">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-md shadow-primary/20">3</div>
              <h3 className="font-bold text-lg mb-2">Oprava a předání</h3>
              <p className="text-foreground/70 text-sm">Opravíme, otestujeme a vrátíme vám zařízení jako nové. Se zárukou.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-12">
            <Link href="/kontakt" className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-4 rounded-lg flex items-center justify-center gap-2 transition-transform hover:scale-105 shadow-md shadow-primary/20">
              Přijít dnes do servisu <ArrowRight size={20} />
            </Link>
            <a href="tel:+420000000000" className="bg-white border-2 border-slate-200 text-foreground hover:border-slate-300 font-bold px-8 py-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
              <Phone size={20} /> Zavolat a domluvit se
            </a>
          </div>
        </div>
      </section>

      {/* SEKCE 6: RECENZE */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">Co říkají naši zákazníci?</h2>
            <p className="text-lg text-foreground/70">Nepřesvědčujeme vás my – přesvědčují vás ti, kteří to zažili.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
              <div className="flex gap-1 text-primary mb-4">
                <Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" />
              </div>
              <p className="text-foreground/80 mb-6 italic">&ldquo;Přišel jsem s rozbitým displejem od Samsungu. Za hodinu hotovo, cena přesně jak říkali. Doporučuju!&rdquo;</p>
              <p className="font-bold text-sm text-foreground">Martin K.</p>
              <p className="text-xs text-foreground/50">Nový Bor</p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
              <div className="flex gap-1 text-primary mb-4">
                <Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" />
              </div>
              <p className="text-foreground/80 mb-6 italic">&ldquo;Zachránili mi data z notebooku, který mi spadl do vody. Čekal jsem nejhorší, oni to zvládli. Díky moc!&rdquo;</p>
              <p className="font-bold text-sm text-foreground">Petra H.</p>
              <p className="text-xs text-foreground/50">Česká Lípa</p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
              <div className="flex gap-1 text-primary mb-4">
                <Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" />
              </div>
              <p className="text-foreground/80 mb-6 italic">&ldquo;Nejlepší servis v okolí. Rychlý, poctivý, férová cena. Jsou moje první volba pokaždé.&rdquo;</p>
              <p className="font-bold text-sm text-foreground">Tomáš V.</p>
              <p className="text-xs text-foreground/50">Liberec</p>
            </div>
          </div>

          <div className="text-center mt-10">
            <a href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer" className="text-info font-medium hover:underline inline-flex items-center gap-2">
              ⭐ 4,9/5 průměr | 200+ recenzí na Google <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* SEKCE 7: CENÍK PŘEHLED */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">Transparentní ceny – žádné skryté poplatky</h2>
            <p className="text-lg text-foreground/70">Přibližné ceny nejčastějších oprav. Přesnou cenu sdělíme po bezplatné diagnostice.</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="divide-y divide-slate-100">
              <div className="flex justify-between items-center p-5 hover:bg-slate-50 transition-colors">
                <span className="font-medium">Výměna displeje (iPhone/Samsung)</span>
                <span className="font-bold text-primary">od 1 490 Kč</span>
              </div>
              <div className="flex justify-between items-center p-5 hover:bg-slate-50 transition-colors">
                <span className="font-medium">Výměna baterie</span>
                <span className="font-bold text-primary">od 490 Kč</span>
              </div>
              <div className="flex justify-between items-center p-5 hover:bg-slate-50 transition-colors">
                <span className="font-medium">Záchrana dat</span>
                <span className="font-bold text-primary">od 990 Kč</span>
              </div>
              <div className="flex justify-between items-center p-5 hover:bg-slate-50 transition-colors">
                <span className="font-medium">Čištění a reinstalace systému</span>
                <span className="font-bold text-primary">od 690 Kč</span>
              </div>
              <div className="flex justify-between items-center p-5 bg-success/5">
                <span className="font-medium">Diagnostika</span>
                <span className="font-bold text-success">ZDARMA</span>
              </div>
            </div>
          </div>

          <p className="text-sm text-foreground/50 text-center mt-4 italic">Ceny se liší dle modelu zařízení. Vždy sdělíme přesnou cenu předem.</p>

          <div className="text-center mt-8">
            <Link href="/cenik" className="inline-flex bg-foreground hover:bg-foreground/90 text-white font-bold px-8 py-4 rounded-lg items-center gap-2 transition-colors">
              Zobrazit kompletní ceník <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* SEKCE 8: URGENCY */}
      <section className="py-16 bg-primary/5 border-y border-primary/10">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-foreground mb-8 text-center">
            ⚡ Nečekejte týden. Opravíme vás ještě dnes.
          </h2>
          <p className="text-lg text-foreground/70 text-center mb-12 max-w-2xl mx-auto">
            Víme, že bez telefonu nebo počítače se dnes nedá fungovat. Proto u nás nečekáte zbytečně.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 text-center shadow-sm border border-slate-100">
              <Clock size={32} className="text-primary mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-1">Otevřeno Po–So</h3>
              <p className="text-foreground/70 text-sm">od 9:00 do 18:00</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm border border-slate-100">
              <Zap size={32} className="text-primary mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-1">Express oprava</h3>
              <p className="text-foreground/70 text-sm">většina oprav hotova do 2 hodin</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm border border-slate-100">
              <MapPin size={32} className="text-primary mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-1">Centrální poloha</h3>
              <p className="text-foreground/70 text-sm">snadno dostupné, parkování u servisu</p>
            </div>
          </div>
          <div className="text-center mt-10">
            <a href="tel:+420000000000" className="inline-flex bg-primary hover:bg-primary/90 text-white font-bold px-8 py-4 rounded-lg items-center gap-2 transition-transform hover:scale-105 shadow-md shadow-primary/20">
              <Phone size={20} /> Zavolat a zjistit dostupnost
            </a>
          </div>
        </div>
      </section>

      {/* SEKCE 9: ZÁVĚREČNÁ CTA */}
      <section className="py-20 bg-foreground text-white">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">Máte problém se zařízením? Vyřešte ho ještě dnes.</h2>
          <p className="text-white/70 text-lg mb-12">Stačí zavolat, napsat nebo prostě přijít. Jsme tady pro vás.</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            <a href="tel:+420000000000" className="bg-white/10 hover:bg-white/20 rounded-xl p-6 flex flex-col items-center gap-3 transition-colors">
              <Phone size={32} className="text-primary" />
              <span className="font-bold text-lg">+420 XXX XXX XXX</span>
              <span className="text-white/60 text-sm">Zavolat</span>
            </a>
            <a href="https://wa.me/420000000000" className="bg-white/10 hover:bg-white/20 rounded-xl p-6 flex flex-col items-center gap-3 transition-colors">
              <MessageCircle size={32} className="text-success" />
              <span className="font-bold text-lg">WhatsApp</span>
              <span className="text-white/60 text-sm">Napsat zprávu</span>
            </a>
            <Link href="/kontakt" className="bg-white/10 hover:bg-white/20 rounded-xl p-6 flex flex-col items-center gap-3 transition-colors">
              <MapPin size={32} className="text-info" />
              <span className="font-bold text-lg">Nový Bor</span>
              <span className="text-white/60 text-sm">Zobrazit na mapě</span>
            </Link>
          </div>

          <p className="text-white/50 text-sm">Diagnostika zdarma · Záruka 6 měsíců · Otevřeno i v sobotu</p>
        </div>
      </section>
    </>
  );
}
