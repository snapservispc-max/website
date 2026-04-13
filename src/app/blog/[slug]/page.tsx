import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <div className="pb-16 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-3xl py-12 md:py-20">
        <Link href="/blog" className="inline-flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors mb-8">
          <ArrowLeft size={18} /> Zpět na blog
        </Link>

        <article className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 md:p-12">
          <h1 className="font-heading font-extrabold text-3xl md:text-4xl text-foreground mb-6">Článek připravujeme</h1>
          <div className="prose prose-lg max-w-none text-foreground/80">
            <p>Tento článek je právě ve fázi přípravy. Brzy zde najdete kompletní obsah.</p>
            <p>Mezitím se neváhejte podívat na naše <Link href="/sluzby" className="text-primary hover:underline">služby</Link> nebo nás <Link href="/kontakt" className="text-primary hover:underline">kontaktujte</Link> s jakýmkoliv dotazem.</p>
          </div>
        </article>
      </div>
    </div>
  );
}
