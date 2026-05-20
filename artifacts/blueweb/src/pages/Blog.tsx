import { useState } from "react";
import { Link } from "wouter";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ArrowRight, Clock, Calendar, Tag } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string;
  author: string;
  readTime: string;
  featured: boolean;
  createdAt: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  "AI Automation": "text-[#1F75FF] bg-[#1F75FF]/10 border-[#1F75FF]/20",
  "Agency Insights": "text-purple-400 bg-purple-400/10 border-purple-400/20",
  "Web Agency": "text-teal-400 bg-teal-400/10 border-teal-400/20",
  "Clinic Growth": "text-green-400 bg-green-400/10 border-green-400/20",
  "SEO Strategy": "text-orange-400 bg-orange-400/10 border-orange-400/20",
};

function categoryClass(cat: string) {
  return CATEGORY_COLORS[cat] ?? "text-[#F7F5DE]/60 bg-white/6 border-white/12";
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");

  const { data, isLoading } = useQuery<{ posts: BlogPost[] }>({
    queryKey: ["/api/blog/posts"],
    queryFn: () => fetch("/api/blog/posts").then((r) => r.json()),
  });

  const posts = data?.posts ?? [];
  const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const filtered = activeCategory === "All" ? posts : posts.filter((p) => p.category === activeCategory);
  const featured = posts.find((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured || activeCategory !== "All");

  return (
    <div className="bg-[#070A13] min-h-screen">
      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">

        <AnimatedSection className="mb-16 text-center">
          <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">The BlueWeb Blog</p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-4">
            Infrastructure Insights<br />& Growth Strategies
          </h1>
          <p className="text-[#F7F5DE]/50 text-lg leading-relaxed mx-auto max-w-xl">
            Expert perspectives on AI automation, clinic growth, digital infrastructure, and what it actually takes to build an appointment-generating machine.
          </p>
        </AnimatedSection>

        {/* Category filter */}
        <AnimatedSection className="mb-12 flex flex-wrap gap-2.5 justify-center" delay={0.05}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-[#1F75FF] text-[#F7F5DE] border-[#1F75FF] shadow-[0_0_16px_rgba(31,117,255,0.4)]"
                  : "text-[#F7F5DE]/50 border-white/10 hover:border-white/20 hover:text-[#F7F5DE]"
              }`}
            >
              {cat}
            </button>
          ))}
        </AnimatedSection>

        {isLoading ? (
          <div className="flex justify-center py-24">
            <div className="w-8 h-8 border-2 border-[#1F75FF] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <>
            {/* Featured post */}
            {featured && activeCategory === "All" && (
              <AnimatedSection className="mb-8" delay={0.08}>
                <Link href={`/blog/${featured.slug}`}>
                  <div className="group relative bg-[#0D1322] border border-[#1F75FF]/20 rounded-2xl p-8 md:p-10 hover:border-[#1F75FF]/40 transition-all duration-300 hover:shadow-[0_0_50px_rgba(31,117,255,0.1)] cursor-pointer">
                    <div className="absolute top-5 right-5">
                      <span className="text-[10px] font-bold tracking-widest uppercase bg-[#1F75FF] text-[#F7F5DE] px-3 py-1.5 rounded-full">
                        Featured
                      </span>
                    </div>
                    <span className={`inline-block text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full border mb-5 ${categoryClass(featured.category)}`}>
                      {featured.category}
                    </span>
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-[#F7F5DE] mb-4 leading-tight group-hover:text-[#1F75FF] transition-colors max-w-3xl">
                      {featured.title}
                    </h2>
                    <p className="text-[#F7F5DE]/55 text-base leading-relaxed mb-6 max-w-2xl">{featured.excerpt}</p>
                    <div className="flex flex-wrap items-center gap-5 text-xs text-[#F7F5DE]/35">
                      <span className="flex items-center gap-1.5"><Clock size={12} />{featured.readTime}</span>
                      <span className="flex items-center gap-1.5"><Calendar size={12} />{formatDate(featured.createdAt)}</span>
                      <span className="flex items-center gap-1.5 ml-auto text-[#1F75FF] font-semibold group-hover:gap-2.5 transition-all">
                        Read article <ArrowRight size={13} />
                      </span>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            )}

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {rest.map((post, i) => (
                <AnimatedSection key={post.id} delay={i * 0.05}>
                  <Link href={`/blog/${post.slug}`}>
                    <div className="group bg-[#0D1322] border border-white/8 rounded-2xl p-6 h-full flex flex-col hover:border-[#1F75FF]/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(31,117,255,0.08)] cursor-pointer">
                      <span className={`inline-block text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full border mb-4 w-fit ${categoryClass(post.category)}`}>
                        {post.category}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#F7F5DE] mb-3 leading-snug group-hover:text-[#1F75FF] transition-colors flex-1">
                        {post.title}
                      </h3>
                      <p className="text-[#F7F5DE]/50 text-sm leading-relaxed mb-5 line-clamp-2">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-xs text-[#F7F5DE]/30 pt-4 border-t border-white/6 mt-auto">
                        <span className="flex items-center gap-1.5"><Clock size={11} />{post.readTime}</span>
                        <span className="flex items-center gap-1 text-[#1F75FF]/70 group-hover:text-[#1F75FF] transition-colors font-medium">
                          Read <ArrowRight size={11} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </AnimatedSection>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-20 text-[#F7F5DE]/30">
                No posts in this category yet.
              </div>
            )}
          </>
        )}

        {/* CTA */}
        <AnimatedSection className="mt-20 text-center" delay={0.1}>
          <div className="bg-[#0D1322] border border-[#1F75FF]/20 rounded-2xl px-8 py-12">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Ready to Grow?</p>
            <h3 className="font-display text-3xl font-bold text-[#F7F5DE] mb-4">
              Stop reading. Start growing.
            </h3>
            <p className="text-[#F7F5DE]/50 text-base mb-8 max-w-md mx-auto leading-relaxed">
              Get a free 30-minute infrastructure audit and discover exactly what's holding your clinic back.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-[#F7F5DE] font-semibold px-8 py-4 rounded-[14px] text-sm transition-all hover:shadow-[0_0_28px_rgba(31,117,255,0.55)] hover:scale-[1.02]"
            >
              Book a Free Audit <ArrowRight size={15} />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
