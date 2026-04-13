import { ServicePageTemplate, ServiceFeature, PricingItem, FAQItem } from "@/components/templates/ServicePageTemplate";
import { HardDrive, ShieldCheck, Search, Image, Files, DatabaseBackup } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Záchrana Dat | SNAP Servis Nový Bor",
  description: "Záchrana ztracených dat ze všech typů HDD, Flash disků i mobilních telefonů. Platíte pouze při úspěšné záchraně! 100% diskrétnost zaručena.",
};

export default function DataRecoveryPage() {
  const features: ServiceFeature[] = [
    { title: "Obnova z poškozených HDD/SSD", description: "Harddisk spadl nebo přestal vrnět? Obnovujeme data přímo z poškozených ploten i řadičů SSD.", icon: <HardDrive size={24} /> },
    { title: "Záchrana smazaných souborů", description: "Omylem vysypaný koš nebo přeformátovaný disk v notebooku. Získáme fotky z mobilů i SD karet.", icon: <Files size={24} /> },
    { title: "Záchrana po utopení telefonu", description: "Když telefon nepřežije setkání s vodou, dokážeme z vypálené desky vyjmout paměť a data číst externě.", icon: <Image size={24} /> },
    { title: "Plná certifikovaná diskrétnost", description: "Práce probíhá s maximální pečlivostí, důvěrností a uzavřením mlčenlivosti (NDA) na přání klienta.", icon: <ShieldCheck size={24} /> },
    { title: "Záloha Firemních dat a Serverů", description: "Pokročilá záchrana selhaných systémů (RAID pole, chybující firmwary serverů apod).", icon: <DatabaseBackup size={24} /> },
    { title: "Platíte jen při úspěšném konci", description: "V případě, že jsou data bezprostředně neobnovitelná v důsledku drcení/likvidace plotny, neplatíte nám ani korunu.", icon: <Search size={24} /> },
  ];

  const pricing: PricingItem[] = [
    { label: "Smazaná data ze zdravého média", price: "od 990 Kč" },
    { label: "Záchrana z mechanicky vadného HDD", price: "od 4 990 Kč" },
    { label: "Vytažení dat ze zničeného telefonu", price: "od 1 900 Kč" },
    { label: "Záchrana obsažená na SD Kartě", price: "od 990 Kč" },
    { label: "Diagnostika záchranných možností", price: "ZDARMA" },
  ];

  const faqs: FAQItem[] = [
    { question: "Musím rovnou platit, když to nevyjde?", answer: "Ne! Pokud obnova dat není z různých fatálních příčin možná, odejdete bez placení. Diagnostika zůstává zcela zdarma." },
    { question: "Uvidíte mé soukromé fotky nebo data firmy?", answer: "Data v nejvyšší možné míře vidíme minimálně. Pracujeme certifikovaně, bezpečně a všechny procesy podléhají standardům naprosté diskrétnosti." },
    { question: "Jak mi data předáte zpět?", answer: "Data vám nakopírujeme v plné parádě buď na váš náhradní disk (flashdisk), případně pošleme zašifrovaně, dočasně, přes zabezpečený cloud, pokud nejsou velká." }
  ];

  return (
    <ServicePageTemplate
      heroTitle="Ztratili jste data? Ještě není vše ztraceno."
      heroSubtitle="Smazané fotky, havarovaný disk, utopený laptop? Zachráníme co lze – platíte pouze při úspěchu."
      introductionTitle="Vaše data nejsou pryč... jenom je nevidíte."
      introductionText="Zažít moment, kdy počítač odmítá načíst rodinné album, případně roky firemního účetnictví se doslova ztratí z paměti, bývá noční můrou. Pamatujte ovšem na hlavní pravidlo - nepanikařte, zařízení odpojte a odneste ho raději profesionálům k bezplatné diagnostice dřív, než situaci amatérskými zásahy trvale zpečetíte."
      features={features}
      pricingTable={pricing}
      faqs={faqs}
      urgencyHeadline="Nejste si jistí co naposledy cvakalo?"
      urgencyText="Vypněte okamžitě zařízení, nepřipojujte ho do elektřiny a přineste nám ho na bezplatnou kontrolu!"
    />
  );
}
