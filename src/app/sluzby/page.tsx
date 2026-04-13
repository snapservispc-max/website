import Link from "next/link";
import { Wrench, Laptop, HardDrive, ShieldAlert, BadgeCheck, ArrowRight } from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="pb-16 bg-slate-50">
      <header className="bg-background border-b border-slate-200 py-16 md:py-24 text-center">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-foreground mb-6">Naše Služby</h1>
          <p className="text-xl text-foreground/70 mb-10 max-w-2xl mx-auto">Všechno od hardwarových defektů až po záchranu rodinných smazaných fotek. Jsme specialisté na drobné elektronické opravy.</p>
        </div>
      </header>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Phones */}
              <Link href="/sluzby/oprava-telefonu" className="bg-white rounded-xl p-8 shadow-sm border border-slate-100 hover:shadow-md hover:border-primary/20 transition-all group">
                <div className="bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <Wrench size={32} />
                </div>
                <h3 className="font-heading font-bold text-2xl mb-3">Oprava telefonů</h3>
                <p className="text-foreground/70 mb-6">Displeje, baterie, nabíjení, voda. iPhone, Samsung a mnohem více.</p>
                <div className="text-primary font-bold flex items-center gap-2">Více informací <ArrowRight size={18}/></div>
              </Link>

              {/* PCs */}
              <Link href="/sluzby/oprava-notebooku-pc" className="bg-white rounded-xl p-8 shadow-sm border border-slate-100 hover:shadow-md hover:border-info/20 transition-all group">
                <div className="bg-info/10 w-16 h-16 rounded-xl flex items-center justify-center text-info mb-6 group-hover:scale-110 transition-transform">
                  <Laptop size={32} />
                </div>
                <h3 className="font-heading font-bold text-2xl mb-3">Notebooky a PC</h3>
                <p className="text-foreground/70 mb-6">Zrychlení, vyčištění od prachu a výměny polámaných úchytů monitorů.</p>
                <div className="text-info font-bold flex items-center gap-2">Více informací <ArrowRight size={18}/></div>
              </Link>

              {/* Data Recovery */}
              <Link href="/sluzby/zachrana-dat" className="bg-white rounded-xl p-8 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-400 transition-all group">
                <div className="bg-slate-100 w-16 h-16 rounded-xl flex items-center justify-center text-slate-700 mb-6 group-hover:scale-110 transition-transform">
                  <HardDrive size={32} />
                </div>
                <h3 className="font-heading font-bold text-2xl mb-3">Záchrana Dat</h3>
                <p className="text-foreground/70 mb-6">Oživení mrtvých SSD a smazaných souborů. Platíte jen při uspěchu.</p>
                <div className="text-slate-700 font-bold flex items-center gap-2">Více informací <ArrowRight size={18}/></div>
              </Link>

              {/* Software */}
              <Link href="/sluzby/softwarove-problemy" className="bg-white rounded-xl p-8 shadow-sm border border-slate-100 hover:shadow-md hover:border-orange-400 transition-all group">
                <div className="bg-orange-100 w-16 h-16 rounded-xl flex items-center justify-center text-orange-600 mb-6 group-hover:scale-110 transition-transform">
                  <ShieldAlert size={32} />
                </div>
                <h3 className="font-heading font-bold text-2xl mb-3">Softwarové chyby</h3>
                <p className="text-foreground/70 mb-6">Viry, pomalý systém a instalace Windows vč. základních ovladačů.</p>
                <div className="text-orange-600 font-bold flex items-center gap-2">Více informací <ArrowRight size={18}/></div>
              </Link>

              {/* Diagnostics */}
              <Link href="/sluzby/diagnostika" className="bg-white rounded-xl p-8 shadow-sm border border-slate-100 hover:shadow-md hover:border-success/30 transition-all group md:col-span-2 lg:col-span-1">
                <div className="bg-success/10 w-16 h-16 rounded-xl flex items-center justify-center text-success mb-6 group-hover:scale-110 transition-transform">
                  <BadgeCheck size={32} />
                </div>
                <h3 className="font-heading font-bold text-2xl mb-3">Diagnostika ZDARMA</h3>
                <p className="text-foreground/70 mb-6">Bezplatné posouzení rentability oprav. Neplýtváte u nás penězi.</p>
                <div className="text-success font-bold flex items-center gap-2">Více informací <ArrowRight size={18}/></div>
              </Link>
            </div>
        </div>
      </section>
    </div>
  );
}
