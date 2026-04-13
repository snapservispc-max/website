import { ServicePageTemplate, ServiceFeature, PricingItem, FAQItem } from "@/components/templates/ServicePageTemplate";
import { Server, Zap, ShieldAlert, MonitorUp } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Softwarové problémy a viry | SNAP Servis",
  description: "Čištění počítačů, odvirování a přeinstalace Windows/macOS. Vracíme zařízením jejich původní výkon a rychlost.",
};

export default function SoftwareRepairPage() {
  const features: ServiceFeature[] = [
    { title: "Odvirování a vyčištění", description: "Odstranění malware, spyware a otravných reklamních lišt v prohlížeči.", icon: <ShieldAlert size={24} /> },
    { title: "Reinstalace Windows", description: "Čistá instalace se zálohou dat i bez ní – počítač jako ze škatulky.", icon: <MonitorUp size={24} /> },
    { title: "Ovladače a upgrady", description: "Modré obrazovky kvůli tiskárnám? Vyřešíme a nainstalujeme stabilní ovladače.", icon: <Zap size={24} /> },
    { title: "Nastavení routerů a Wi-Fi", description: "Rozjetí pomalých či padajících sítí a nastavení firewallu pro vaši bezpečnost.", icon: <Server size={24} /> },
  ];

  const pricing: PricingItem[] = [
    { label: "Vyčištění PC od virů", price: "od 690 Kč" },
    { label: "Čistá reinstalace systému", price: "od 890 Kč" },
    { label: "Základní optimalizace výkonu", price: "od 490 Kč" },
    { label: "Diagnostika", price: "ZDARMA" },
  ];

  const faqs: FAQItem[] = [
    { question: "Musím přijít s počítačem na prodejnu?", answer: "Ano, prozatím řešíme softwarové zákroky převážně pobočkovou formou. Díky osobnímu předání s vámi můžeme zálohu probrat mnohem lépe." },
  ];

  return (
    <ServicePageTemplate
      heroTitle="Počítač je pomalý a mrzne?"
      heroSubtitle="Softwarové nemoci léčíme na počkání. Odstraníme viry a zrychlíme systém tak, jako by byl nový."
      introductionTitle="Dlouhé načítání vás okrádá o čas"
      introductionText="Když Windows startuje 10 minut a zapnutí prohlížeče vyžaduje pevnou vůli, na práci to nepřidá. Vyčistíme registry, smažeme spyware a dáme vašemu železu zpátky křídla."
      features={features}
      pricingTable={pricing}
      faqs={faqs}
    />
  );
}
