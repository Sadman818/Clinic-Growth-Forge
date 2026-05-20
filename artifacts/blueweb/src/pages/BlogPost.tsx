import { Link, useRoute } from "wouter";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ArrowLeft, Clock, Calendar, ArrowRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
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

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug ?? "";

  const { data: post, isLoading, isError } = useQuery<BlogPost>({
    queryKey: ["/api/blog/posts", slug],
    queryFn: () =>
      fetch(`/api/blog/posts/${slug}`).then((r) => {
        if (!r.ok) throw new Error("Not found");
        return r.json();
      }),
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="bg-[#070A13] min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#1F75FF] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (isError || !post) {
    return (
      <div className="bg-[#070A13] min-h-screen flex flex-col items-center justify-center gap-5 text-center px-6">
        <h1 className="font-display text-4xl font-bold text-[#F7F5DE]">Post not found</h1>
        <p className="text-[#F7F5DE]/50">This article doesn't exist or has been removed.</p>
        <Link href="/blog" className="text-[#1F75FF] hover:underline text-sm">← Back to Blog</Link>
      </div>
    );
  }

  const tags = post.tags ? post.tags.split(",").map((t) => t.trim()).filter(Boolean) : [];

  return (
    <div className="bg-[#070A13] min-h-screen">
      <div className="pt-28 pb-24 px-6 max-w-4xl mx-auto">

        <AnimatedSection className="mb-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[#F7F5DE]/40 hover:text-[#F7F5DE] text-sm transition-colors mb-8"
          >
            <ArrowLeft size={14} /> Back to Blog
          </Link>

          <span className={`inline-block text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border mb-5 ${categoryClass(post.category)}`}>
            {post.category}
          </span>

          <h1 className="font-display text-4xl md:text-5xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-6">
            {post.title}
          </h1>

          <p className="text-[#F7F5DE]/60 text-xl leading-relaxed mb-8 border-l-2 border-[#1F75FF]/40 pl-5">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#F7F5DE]/35 pb-8 border-b border-white/6">
            <span className="font-semibold text-[#F7F5DE]/50">{post.author}</span>
            <span className="flex items-center gap-1.5"><Clock size={12} />{post.readTime}</span>
            <span className="flex items-center gap-1.5"><Calendar size={12} />{formatDate(post.createdAt)}</span>
          </div>
        </AnimatedSection>

        {/* Article body */}
        <AnimatedSection delay={0.1}>
          <div
            className="prose prose-invert prose-lg max-w-none
              prose-headings:font-display prose-headings:text-[#F7F5DE] prose-headings:tracking-tight
              prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
              prose-p:text-[#F7F5DE]/70 prose-p:leading-relaxed
              prose-a:text-[#1F75FF] prose-a:no-underline hover:prose-a:underline
              prose-strong:text-[#F7F5DE]
              prose-ul:text-[#F7F5DE]/70 prose-li:my-1
              prose-li:marker:text-[#1F75FF]"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </AnimatedSection>

        {/* Tags */}
        {tags.length > 0 && (
          <AnimatedSection className="mt-12 pt-8 border-t border-white/6" delay={0.15}>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span key={tag} className="text-xs text-[#F7F5DE]/40 bg-white/5 border border-white/8 rounded-full px-3 py-1.5">
                  {tag}
                </span>
              ))}
            </div>
          </AnimatedSection>
        )}

        {/* CTA */}
        <AnimatedSection className="mt-16" delay={0.2}>
          <div className="bg-[#0D1322] border border-[#1F75FF]/20 rounded-2xl p-8 text-center">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-3">Free Clinic Audit</p>
            <h3 className="font-display text-2xl font-bold text-[#F7F5DE] mb-3">
              See What Your Clinic Is Missing
            </h3>
            <p className="text-[#F7F5DE]/50 text-sm mb-6 max-w-sm mx-auto leading-relaxed">
              A 30-minute free audit that reveals exactly what digital infrastructure gaps are costing your clinic appointments.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-[#F7F5DE] font-semibold px-7 py-3.5 rounded-[14px] text-sm transition-all hover:shadow-[0_0_25px_rgba(31,117,255,0.5)] hover:scale-[1.01]"
            >
              Book Free Audit <ArrowRight size={14} />
            </Link>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mt-8 text-center" delay={0.25}>
          <Link href="/blog" className="inline-flex items-center gap-2 text-[#F7F5DE]/40 hover:text-[#F7F5DE] text-sm transition-colors">
            <ArrowLeft size={13} /> View all articles
          </Link>
        </AnimatedSection>
      </div>
    </div>
  );
}
