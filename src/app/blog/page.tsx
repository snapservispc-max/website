import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Technické tipy, novinky a rady pro vaše telefony a počítače od SNAP Servis v Novém Boru.",
};

const posts = [
  {
    slug: "prasklý-displej-opravit-nebo-koupit-novy",
    title: "Prasklý displej – opravit nebo koupit nový telefon?",
    excerpt: "Zjistěte, kdy se ještě vyplatí investovat do opravy displeje a kdy je lepší sáhnout po novém zařízení. Poradíme vám na rovinu.",
    date: "2025-01-15",
    readingTime: "4 min",
  },
  {
    slug: "telefon-po-zaliti-vodou-co-delat",
    title: "Telefon po zalití vodou – co dělat v prvních 10 minutách?",
    excerpt: "Prvních pár minut po utopení telefonu rozhoduje o všem. Přečtěte si, co dělat (a co rozhodně ne), abyste zachránili maximum.",
    date: "2025-01-08",
    readingTime: "3 min",
  },
  {
    slug: "kolik-stoji-vymena-baterie-iphone-vs-samsung",
    title: "Kolik stojí výměna baterie v iPhone vs. Samsung?",
    excerpt: "Srovnání cen výměny baterií u nejpopulárnějších modelů. Zahrnujeme i tipy, jak poznat, že je baterie na výměnu.",
    date: "2024-12-20",
    readingTime: "5 min",
  },
];

export default function BlogPage() {
  return (
    <div className="pb-16 bg-slate-50 min-h-screen">
      <header className="bg-background border-b border-slate-200 py-16 text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-foreground mb-6">Blog</h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">Technické tipy pro vaše telefony a počítače. Praktické rady od profesionálního servisního týmu.</p>
        </div>
      </header>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-8">
            {posts.map((post) => (
              <article key={post.slug} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
                <div className="p-8">
                  <div className="flex items-center gap-4 text-sm text-foreground/50 mb-4">
                    <time dateTime={post.date}>{new Date(post.date).toLocaleDateString("cs-CZ", { day: "numeric", month: "long", year: "numeric" })}</time>
                    <span className="flex items-center gap-1"><Clock size={14} /> {post.readingTime} čtení</span>
                  </div>
                  <h2 className="font-heading font-bold text-2xl text-foreground mb-3 group-hover:text-primary transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="text-foreground/70 mb-6">{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`} className="text-primary font-medium flex items-center gap-2 hover:gap-3 transition-all">
                    Číst článek <ArrowRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-16 p-8 bg-white rounded-2xl border border-dashed border-slate-300">
            <p className="text-foreground/50 text-lg font-medium">Další články brzy přibudou 🚀</p>
            <p className="text-foreground/40 text-sm mt-2">Pracujeme na novém obsahu. Sledujte nás na sociálních sítích.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
