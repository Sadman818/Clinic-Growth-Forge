import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Edit2, Trash2, Eye, EyeOff, Star, ExternalLink } from "lucide-react";
import { Link } from "wouter";

interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  published: boolean;
  featured: boolean;
  createdAt: string;
}

const API_KEY = "bw_live_demo_key";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function AdminBlog() {
  const [showForm, setShowForm] = useState(false);
  const [editPost, setEditPost] = useState<BlogPost | null>(null);
  const [form, setForm] = useState({ title: "", slug: "", excerpt: "", category: "AI Automation", tags: "", readTime: "5 min read", published: true, featured: false, content: "" });
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery<{ posts: BlogPost[] }>({
    queryKey: ["/api/blog/posts/all"],
    queryFn: () => fetch("/api/blog/posts", { headers: { "x-api-key": API_KEY } }).then((r) => r.json()),
  });

  const posts = data?.posts ?? [];

  function openNew() {
    setEditPost(null);
    setForm({ title: "", slug: "", excerpt: "", category: "AI Automation", tags: "", readTime: "5 min read", published: true, featured: false, content: "" });
    setShowForm(true);
  }

  function openEdit(post: any) {
    setEditPost(post);
    setForm({ title: post.title, slug: post.slug, excerpt: post.excerpt, category: post.category, tags: post.tags, readTime: post.readTime, published: post.published, featured: post.featured, content: post.content ?? "" });
    setShowForm(true);
  }

  const saveMutation = useMutation({
    mutationFn: async () => {
      const url = editPost ? `/api/blog/posts/${editPost.id}` : "/api/blog/posts";
      const method = editPost ? "PUT" : "POST";
      const r = await fetch(url, { method, headers: { "Content-Type": "application/json", "x-api-key": API_KEY }, body: JSON.stringify(form) });
      if (!r.ok) throw new Error("Failed to save");
      return r.json();
    },
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["/api/blog/posts"] }); setShowForm(false); },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await fetch(`/api/blog/posts/${id}`, { method: "DELETE", headers: { "x-api-key": API_KEY } });
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/blog/posts"] }),
  });

  const toggleMutation = useMutation({
    mutationFn: async ({ id, published }: { id: number; published: boolean }) => {
      await fetch(`/api/blog/posts/${id}`, { method: "PUT", headers: { "Content-Type": "application/json", "x-api-key": API_KEY }, body: JSON.stringify({ published }) });
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/blog/posts"] }),
  });

  function generateSlug(title: string) {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#F7F5DE]">Blog Manager</h1>
          <p className="text-sm text-[#F7F5DE]/40 mt-0.5">{posts.length} articles · SEO-optimised content</p>
        </div>
        <button
          onClick={openNew}
          className="flex items-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-[#F7F5DE] text-sm font-semibold px-4 py-2.5 rounded-xl transition-all"
        >
          <Plus size={15} /> New Post
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-[#0A0F1E] border border-white/10 rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-semibold text-[#F7F5DE]">{editPost ? "Edit Post" : "New Blog Post"}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-[#F7F5DE]/40">Title</label>
              <input
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value, slug: f.slug || generateSlug(e.target.value) }))}
                placeholder="Post title..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/20 focus:outline-none focus:border-[#1F75FF]/50"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-[#F7F5DE]/40">Slug (URL)</label>
              <input
                value={form.slug}
                onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                placeholder="url-friendly-slug"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/20 focus:outline-none focus:border-[#1F75FF]/50"
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs text-[#F7F5DE]/40">Excerpt</label>
            <textarea
              value={form.excerpt}
              onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
              rows={2}
              placeholder="Short description for SEO and listing..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/20 focus:outline-none focus:border-[#1F75FF]/50 resize-none"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-[#F7F5DE]/40">Content (HTML)</label>
            <textarea
              value={form.content}
              onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
              rows={10}
              placeholder="<p>Write your content in HTML...</p>"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/20 focus:outline-none focus:border-[#1F75FF]/50 resize-none font-mono text-xs"
            />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-[#F7F5DE]/40">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className="w-full bg-[#0D1322] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#F7F5DE] focus:outline-none focus:border-[#1F75FF]/50"
              >
                {["AI Automation","Agency Insights","Web Agency","Clinic Growth","SEO Strategy"].map((c) => (
                  <option key={c} value={c} className="bg-[#0D1322]">{c}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-[#F7F5DE]/40">Read Time</label>
              <input
                value={form.readTime}
                onChange={(e) => setForm((f) => ({ ...f, readTime: e.target.value }))}
                placeholder="5 min read"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/20 focus:outline-none focus:border-[#1F75FF]/50"
              />
            </div>
            <div className="space-y-1 col-span-2">
              <label className="text-xs text-[#F7F5DE]/40">Tags (comma separated)</label>
              <input
                value={form.tags}
                onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))}
                placeholder="AI agency, clinic, automation"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/20 focus:outline-none focus:border-[#1F75FF]/50"
              />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.published} onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))} className="accent-[#1F75FF]" />
              <span className="text-sm text-[#F7F5DE]/60">Published</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.featured} onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))} className="accent-[#1F75FF]" />
              <span className="text-sm text-[#F7F5DE]/60">Featured</span>
            </label>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => saveMutation.mutate()}
              disabled={saveMutation.isPending}
              className="bg-[#1F75FF] hover:bg-[#1a63d9] disabled:opacity-60 text-[#F7F5DE] text-sm font-semibold px-5 py-2.5 rounded-xl transition-all"
            >
              {saveMutation.isPending ? "Saving..." : editPost ? "Update Post" : "Create Post"}
            </button>
            <button onClick={() => setShowForm(false)} className="text-[#F7F5DE]/50 hover:text-[#F7F5DE] text-sm px-4 py-2.5 transition-colors">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Posts table */}
      {isLoading ? (
        <div className="flex justify-center py-12">
          <div className="w-6 h-6 border-2 border-[#1F75FF] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="bg-[#0A0F1E] border border-white/8 rounded-2xl overflow-hidden">
          {posts.length === 0 ? (
            <div className="text-center py-16 text-[#F7F5DE]/30 text-sm">No posts yet. Create your first one.</div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/6">
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#F7F5DE]/30 uppercase tracking-wider">Title</th>
                  <th className="text-left px-3 py-3.5 text-xs font-semibold text-[#F7F5DE]/30 uppercase tracking-wider hidden md:table-cell">Category</th>
                  <th className="text-left px-3 py-3.5 text-xs font-semibold text-[#F7F5DE]/30 uppercase tracking-wider hidden lg:table-cell">Date</th>
                  <th className="px-5 py-3.5 text-xs font-semibold text-[#F7F5DE]/30 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/4">
                {posts.map((post) => (
                  <tr key={post.id} className="hover:bg-white/2 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2.5">
                        {post.featured && <Star size={12} className="text-[#1F75FF] shrink-0" />}
                        <div>
                          <p className={`text-sm font-medium ${post.published ? "text-[#F7F5DE]" : "text-[#F7F5DE]/40"}`}>{post.title}</p>
                          <p className="text-xs text-[#F7F5DE]/25 mt-0.5">/blog/{post.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-4 hidden md:table-cell">
                      <span className="text-xs text-[#F7F5DE]/50 bg-white/5 px-2 py-1 rounded-lg">{post.category}</span>
                    </td>
                    <td className="px-3 py-4 text-xs text-[#F7F5DE]/30 hidden lg:table-cell">{formatDate(post.createdAt)}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 justify-end">
                        <Link href={`/blog/${post.slug}`} target="_blank">
                          <button className="p-1.5 rounded-lg text-[#F7F5DE]/30 hover:text-[#F7F5DE] hover:bg-white/6 transition-all" title="View post">
                            <ExternalLink size={13} />
                          </button>
                        </Link>
                        <button
                          onClick={() => toggleMutation.mutate({ id: post.id, published: !post.published })}
                          className={`p-1.5 rounded-lg transition-all ${post.published ? "text-green-400 hover:bg-green-400/10" : "text-[#F7F5DE]/20 hover:text-[#F7F5DE] hover:bg-white/6"}`}
                          title={post.published ? "Unpublish" : "Publish"}
                        >
                          {post.published ? <Eye size={13} /> : <EyeOff size={13} />}
                        </button>
                        <button onClick={() => openEdit(post)} className="p-1.5 rounded-lg text-[#F7F5DE]/30 hover:text-[#1F75FF] hover:bg-[#1F75FF]/10 transition-all" title="Edit">
                          <Edit2 size={13} />
                        </button>
                        <button
                          onClick={() => { if (confirm("Delete this post?")) deleteMutation.mutate(post.id); }}
                          className="p-1.5 rounded-lg text-[#F7F5DE]/20 hover:text-red-400 hover:bg-red-400/10 transition-all"
                          title="Delete"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
