import { ServicePageTemplate, ServiceFeature, PricingItem, FAQItem } from "@/components/templates/ServicePageTemplate";
import { Smartphone, Battery, Droplets, Plug2, Camera, Volume2, ShieldAlert, Laptop2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Oprava Telefonů Nový Bor | SNAP Servis",
  description: "Rychlá, spolehlivá výměna displejů, baterií a oprava nabíjení se zárukou 6 měsíců. Diagnostika telefonů zdarma v Novém Boru.",
};

export default function PhoneRepairPage() {
  const features: ServiceFeature[] = [
    { title: "Výměna displeje (iPhone, Samsung, Xiaomi…)", description: "Prasklý nebo nereagující displej vyměníme rychle, často do 2 hodin.", icon: <Smartphone size={24} /> },
    { title: "Výměna baterie", description: "Váš telefon vydrží méně? Nová kvalitní baterie to ihned vyřeší.", icon: <Battery size={24} /> },
    { title: "Oprava po zalití", description: "Spadl vám telefon do vody? Odpojíme, vysušíme a opravíme poškozené díly.", icon: <Droplets size={24} /> },
    { title: "Oprava nabíjecího konektoru", description: "Opotřebovaný konektor nebo vůbec nenabíjí? Vyměníme ho obratem.", icon: <Plug2 size={24} /> },
    { title: "Výměna kamery", description: "Neostřící nebo rozbitá kamera zadního i předního fotoaparátu.", icon: <Camera size={24} /> },
    { title: "Oprava reproduktoru a mikrofonu", description: "Když vás druhá strana neslyší, nebo vám naopak hudba hraje ztlumeně.", icon: <Volume2 size={24} /> },
    { title: "Oprava zadního skla", description: "Bezpečná výměna rozbitých zadních panelů a krytů.", icon: <Laptop2 size={24} /> },
    { title: "Softwarové problémy a záchrana dat", description: "Zamrzlý systém, nekonečné restarty, zapomenutá hesla.", icon: <ShieldAlert size={24} /> },
  ];

  const pricing: PricingItem[] = [
    { label: "Výměna displeje iPhone", price: "od 1 490 Kč" },
    { label: "Výměna displeje Samsung", price: "od 990 Kč" },
    { label: "Výměna baterie", price: "od 490 Kč" },
    { label: "Oprava po zalití", price: "od 790 Kč" },
    { label: "Výměna konektoru", price: "od 590 Kč" },
    { label: "Diagnostika", price: "ZDARMA" },
  ];

  const faqs: FAQItem[] = [
    { question: "Opravujete všechny značky?", answer: "Ano – Apple iPhone, Samsung, Huawei, Xiaomi, OnePlus, Sony a další modely dostupně v ČR." },
    { question: "Přijdu bez objednávky?", answer: "Ano, jsme tu pro vás i bez předchozí domluvy. Ale zavolat předem urychlí kontrolu skladovosti náhradního dílu." },
    { question: "Co když oprava nebude možná?", answer: "Diagnostiku zaplatíte 0 Kč. Rozhodování podstoupit nebo nepodstoupit doporučenou opravu je pak čistě na vás." },
    { question: "Jsou použité originální díly?", answer: "Používáme certifikované prémiové nebo 100% originální díly. Před začátkem opravy s vámi transparentně vybíráme vhodnou variantu." }
  ];

  return (
    <ServicePageTemplate
      heroTitle="Rozbil se vám telefon? Opravíme ho dnes."
      heroSubtitle="Displeje, baterie, nabíjení, poškození vodou – rychle, spolehlivě, se 6měsíční zárukou."
      introductionTitle="Známe váš problém"
      introductionText="Prasklý displej. Baterie co nevydrží. Telefon co nenabíjí. Nebo ještě horší – zalitý vodou. Každý z těchto problémů jsme řešili stovkykrát a bezpečně ho vyřešíme i vám."
      features={features}
      pricingTable={pricing}
      faqs={faqs}
    />
  );
}
