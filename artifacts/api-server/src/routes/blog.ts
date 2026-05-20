import { Router } from "express";
import { db, blogPostsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router = Router();

function requireApiKey(req: any, res: any, next: any) {
  const key = req.headers["x-api-key"];
  if (!key || !String(key).startsWith("bw_live_")) {
    return res.status(401).json({ error: "Invalid or missing API key" });
  }
  next();
}

const SEED_POSTS = [
  {
    slug: "ai-automation-agencies-transforming-clinics",
    title: "Why AI Automation Agencies Are Transforming Modern Clinics in 2025",
    excerpt: "AI automation agencies are changing how medical clinics operate — from patient intake to appointment scheduling. Here's what clinic owners need to know.",
    category: "AI Automation",
    tags: "AI automation agency,AI agency,clinic automation,appointment booking",
    author: "BlueWeb Team",
    readTime: "6 min read",
    featured: true,
    published: true,
    content: `<p class="lead">In 2025, the most successful medical clinics are not just investing in better doctors — they're investing in smarter digital infrastructure powered by AI automation agencies.</p>

<h2>What Is an AI Automation Agency?</h2>
<p>An AI automation agency specialises in building digital systems that work autonomously on your behalf. For clinics, this means automated appointment reminders, AI-powered inquiry assistants, smart patient follow-up sequences, and real-time operational dashboards — all without hiring more staff.</p>

<p>Unlike traditional web design agencies that focus on aesthetics, AI agencies focus on <strong>conversion architecture</strong>: turning digital touchpoints into confirmed appointments.</p>

<h2>The 4 Areas Where AI Transforms Clinic Operations</h2>
<ul>
<li><strong>Patient Intake Automation:</strong> AI chatbots handle initial inquiries 24/7, qualifying leads before they even reach your front desk.</li>
<li><strong>Appointment Scheduling:</strong> Automated booking flows reduce no-shows by 30–40% through smart reminder sequences.</li>
<li><strong>Follow-Up Sequences:</strong> Post-appointment automation drives repeat visits and referrals without manual effort.</li>
<li><strong>Performance Analytics:</strong> Real-time dashboards show exactly which channels are generating appointments and revenue.</li>
</ul>

<h2>Why Clinics Can't Afford to Wait</h2>
<p>The clinics adopting AI infrastructure now are building a compounding advantage. Every month of delay means thousands of potential appointments lost to competitors who have already automated their patient acquisition.</p>

<p>Consider this: the average clinic website converts less than 2% of visitors into appointments. An AI-optimised infrastructure typically pushes this above 8–12% — a 4–6x improvement with the same traffic.</p>

<h2>How BlueWeb Agency Approaches AI Automation</h2>
<p>BlueWeb is a specialist AI agency for modern clinics. We don't build generic websites — we build complete appointment growth infrastructure that combines premium design, AI inquiry tools, automated workflows, and real-time dashboards.</p>

<p>Our clients typically see measurable improvements in booked appointments within the first 30 days of going live — not months.</p>

<h2>Choosing the Right AI Automation Agency</h2>
<p>When evaluating an AI agency for your clinic, ask these questions:</p>
<ul>
<li>Do they have healthcare-specific experience?</li>
<li>Can they show before/after appointment data from existing clients?</li>
<li>Do they offer ongoing monitoring, or is it a one-time build?</li>
<li>Is their booking flow actually optimised for patient psychology?</li>
</ul>

<h2>Conclusion</h2>
<p>The era of static clinic websites is over. AI automation agencies are the new standard for clinics that want to compete and grow. The question is not whether to adopt AI infrastructure — it's whether you'll do it before your competitors do.</p>

<p><a href="/contact">Book a free infrastructure audit with BlueWeb</a> and discover exactly how much revenue your current digital setup is leaving on the table.</p>`,
  },
  {
    slug: "blueweb-agency-premium-digital-infrastructure",
    title: "BlueWeb Agency: How We Build Premium Appointment Growth Infrastructure",
    excerpt: "BlueWeb Agency is not a traditional web design company. We build complete digital infrastructure systems that turn clinic websites into appointment-generating machines.",
    category: "Agency Insights",
    tags: "BlueWeb,BlueWeb Agency,web agency,clinic infrastructure,appointment growth",
    author: "BlueWeb Team",
    readTime: "5 min read",
    featured: false,
    published: true,
    content: `<p class="lead">BlueWeb Agency was built on one belief: clinics deserve digital infrastructure that actually works — not just a website that looks good.</p>

<h2>What Makes BlueWeb Different From Other Web Agencies</h2>
<p>Most web agencies hand over a finished website and disappear. BlueWeb operates differently. We function as a long-term digital infrastructure partner for the clinics we work with.</p>

<p>Every system we build is engineered around a single outcome: <strong>more confirmed appointments</strong>. Not more traffic, not better Google rankings (though those follow) — confirmed, managed appointments that show up in your calendar.</p>

<h2>The BlueWeb Infrastructure Stack</h2>
<p>When a clinic partners with BlueWeb, they receive a complete digital operations system:</p>
<ul>
<li><strong>Premium Website System:</strong> Mobile-first, conversion-optimised, fast-loading — designed to build instant patient trust.</li>
<li><strong>AI Inquiry Assistant:</strong> Handles patient questions around the clock, capturing leads even when you're closed.</li>
<li><strong>Purpose-Built CRM:</strong> All patient inquiries, appointments, and follow-ups in one organised system.</li>
<li><strong>Automated Workflow Sequences:</strong> WhatsApp and email automation that nurtures leads into booked appointments.</li>
<li><strong>Real-Time Dashboard:</strong> See your appointment pipeline, conversion rates, and revenue in real time.</li>
</ul>

<h2>Our Three-Tier Infrastructure Approach</h2>
<p>We work with clinics at different stages of growth:</p>
<ul>
<li><strong>Starter System™ (from $749):</strong> For clinics building their digital foundation — premium website, booking integration, and local SEO.</li>
<li><strong>Growth Infrastructure™ (from $1,890):</strong> Complete system with AI assistant, CRM, automations, and ongoing monitoring.</li>
<li><strong>Custom Infrastructure™:</strong> For multi-location clinics and advanced operational requirements.</li>
</ul>

<h2>What Our Clients Experience</h2>
<p>Clinics that implement BlueWeb's infrastructure consistently report the same outcomes: fewer unanswered inquiries, more confirmed bookings, and a team that can focus on patient care instead of chasing leads.</p>

<p>Our typical client sees measurable improvement within the first 30 days — not the 3–6 months that traditional marketing agencies promise.</p>

<h2>Is BlueWeb Right for Your Clinic?</h2>
<p>We work best with clinics that are serious about growth and understand that digital infrastructure is an investment, not an expense. If you're ready to stop losing appointments to a mediocre online presence, BlueWeb is built for you.</p>

<p><a href="/contact">Get a free 30-minute infrastructure audit</a> — we'll show you exactly what's leaking from your current digital setup and what we'd build to fix it.</p>`,
  },
  {
    slug: "choose-right-web-agency-medical-clinic-2025",
    title: "How to Choose the Right Web Agency for Your Medical Clinic in 2025",
    excerpt: "Not all web agencies understand the unique needs of medical clinics. This guide helps clinic owners identify the right digital partner for sustainable appointment growth.",
    category: "Web Agency",
    tags: "web agency,medical clinic website,clinic web design,choosing an agency",
    author: "BlueWeb Team",
    readTime: "7 min read",
    featured: false,
    published: true,
    content: `<p class="lead">Choosing the wrong web agency for your medical clinic is one of the most expensive mistakes you can make. Here's how to get it right.</p>

<h2>Why Most Web Agencies Fail Medical Clinics</h2>
<p>General web agencies are built to serve restaurants, retail brands, and e-commerce stores. Medical clinics have fundamentally different needs: patient trust signals, booking flow psychology, HIPAA-adjacent privacy considerations, and appointment conversion architecture.</p>

<p>When a generic agency builds a clinic website, they typically produce something that looks presentable but fails at the most important task: converting visitors into booked appointments.</p>

<h2>5 Questions to Ask Any Web Agency Before Hiring Them</h2>
<ul>
<li><strong>"Can you show me appointment conversion data from existing clinic clients?"</strong> — If they can't show results, they don't have them.</li>
<li><strong>"How do you handle post-launch support?"</strong> — A website is not a one-time build; it's an ongoing system that needs monitoring.</li>
<li><strong>"What does your booking flow optimisation process look like?"</strong> — Generic agencies won't have a specific answer.</li>
<li><strong>"How do you integrate with our existing booking/management software?"</strong> — Compatibility matters.</li>
<li><strong>"What's your approach to mobile-first design for healthcare?"</strong> — Over 70% of clinic searches happen on mobile.</li>
</ul>

<h2>The Difference Between a Web Agency and a Digital Infrastructure Partner</h2>
<p>A web agency delivers a website. A digital infrastructure partner delivers a system. For clinics, the difference is the difference between spending $3,000 on something decorative versus investing $3,000 in something that generates $30,000 in additional annual revenue.</p>

<h2>Red Flags to Watch Out For</h2>
<ul>
<li>Agencies that lead with design portfolios instead of business outcomes</li>
<li>Unclear pricing with lots of add-on fees</li>
<li>No healthcare-specific case studies or examples</li>
<li>Promises of "top Google rankings" without explaining the mechanism</li>
<li>Slow communication during the sales process (a preview of ongoing support quality)</li>
</ul>

<h2>What a Great Clinic Web Agency Delivers</h2>
<p>The right agency treats your clinic's digital presence as a revenue-generating system, not an aesthetic project. They measure success in appointment bookings, not page views. They iterate based on conversion data, not design trends.</p>

<h2>Our Recommendation</h2>
<p>When evaluating web agencies for your clinic, prioritise those who specialise exclusively in healthcare or clinic environments. Specialists understand your patient's psychology, your regulatory environment, and what it actually takes to convert a patient search into a confirmed appointment.</p>

<p><a href="/contact">BlueWeb offers a free 30-minute audit</a> for any clinic — no obligation, just a straight conversation about what's holding your digital presence back.</p>`,
  },
  {
    slug: "hidden-appointment-leaks-clinic-revenue",
    title: "The 7 Hidden Appointment Leaks Killing Your Clinic Revenue",
    excerpt: "Most clinics are losing 40–60% of potential appointments through invisible infrastructure gaps. Discover the seven most common leaks — and how to fix them.",
    category: "Clinic Growth",
    tags: "clinic revenue,appointment booking,digital infrastructure,conversion optimisation",
    author: "BlueWeb Team",
    readTime: "8 min read",
    featured: false,
    published: true,
    content: `<p class="lead">Your clinic has more potential patients than it realises. Most of them found you online — and then left without booking. Here are the seven infrastructure gaps responsible.</p>

<h2>Leak #1: A Slow, Unoptimised Website</h2>
<p>Google research shows that 53% of mobile visitors abandon a page that takes more than 3 seconds to load. For clinics, this means a slow website is actively costing you appointments every single day.</p>
<p><strong>Fix:</strong> Build on a performance-first framework with optimised images, minimal JavaScript, and CDN delivery.</p>

<h2>Leak #2: No Mobile Booking Flow</h2>
<p>Over 70% of clinic-related searches happen on mobile. If your booking system isn't mobile-native — meaning it's fast, tap-friendly, and requires minimal form fields — you're losing the majority of your organic search traffic.</p>
<p><strong>Fix:</strong> Implement a mobile-first booking flow with 3 steps or fewer to confirmed appointment.</p>

<h2>Leak #3: Unanswered Inquiries</h2>
<p>Studies show that 78% of patients book with the first clinic that responds to their inquiry. If your front desk can't respond within minutes to every inquiry, you're giving appointments to your competitors.</p>
<p><strong>Fix:</strong> Deploy an AI inquiry assistant that responds instantly, 24/7, qualifies the lead, and notifies your team for follow-up.</p>

<h2>Leak #4: No Follow-Up Sequences</h2>
<p>Most clinics treat a missed booking as a lost patient. In reality, 60% of patients who don't book on their first visit will book if followed up with 2–3 times within 48 hours.</p>
<p><strong>Fix:</strong> Build automated WhatsApp and email follow-up sequences that trigger immediately after a lead is captured.</p>

<h2>Leak #5: Weak Trust Architecture</h2>
<p>Patients make trust decisions within seconds of landing on your website. If your site doesn't immediately communicate credentials, patient outcomes, and social proof, visitors leave to find a clinic they trust more.</p>
<p><strong>Fix:</strong> Lead with certifications, before/after outcomes (where appropriate), patient testimonials, and media mentions above the fold.</p>

<h2>Leak #6: No Appointment Pipeline Visibility</h2>
<p>You can't fix what you can't measure. Most clinic owners have no idea how many potential patients visit their site each week, where they drop off, or which channels are generating real appointments.</p>
<p><strong>Fix:</strong> Implement a real-time dashboard that shows your full appointment pipeline from first touch to confirmed booking.</p>

<h2>Leak #7: Generic SEO Without Local Intent</h2>
<p>Ranking for "medical clinic" nationally is almost impossible. But ranking for "[Your Service] clinic in [Your City]" is highly achievable — and those searchers have immediate booking intent.</p>
<p><strong>Fix:</strong> Build a hyperlocal SEO strategy targeting your specific services and geographic area with dedicated landing pages.</p>

<h2>How Many Leaks Does Your Clinic Have?</h2>
<p>Most clinics we audit have 4–6 of these seven leaks active simultaneously. Fixing even two or three typically doubles appointment conversion rates.</p>

<p><a href="/contact">Book your free infrastructure audit with BlueWeb</a> — we'll identify exactly which leaks your clinic has and give you a prioritised roadmap to fix them.</p>`,
  },
  {
    slug: "local-seo-medical-clinics-2025-guide",
    title: "Local SEO for Medical Clinics: The Complete 2025 Strategy Guide",
    excerpt: "Local SEO is the highest-ROI marketing channel for medical clinics. This guide covers every strategy you need to dominate local search in 2025.",
    category: "SEO Strategy",
    tags: "local SEO,medical clinic SEO,clinic ranking,Google My Business,healthcare SEO",
    author: "BlueWeb Team",
    readTime: "9 min read",
    featured: false,
    published: true,
    content: `<p class="lead">When a patient searches "skin clinic near me" or "dental clinic in [City]", the clinics that appear first win the appointment. Local SEO is how you become that clinic.</p>

<h2>Why Local SEO is Different from General SEO</h2>
<p>General SEO targets broad keywords across the entire web. Local SEO targets searchers in your geographic area with immediate intent to book. For a medical clinic, a single local SEO visitor is worth 50 general blog readers — they're actively looking for your services.</p>

<h2>Step 1: Optimise Your Google Business Profile</h2>
<p>Your Google Business Profile (formerly Google My Business) is the single most important local SEO asset your clinic has. To optimise it:</p>
<ul>
<li>Complete every field — business name, address, phone, website, hours</li>
<li>Select specific service categories (e.g., "Dermatology Clinic" not just "Medical Clinic")</li>
<li>Upload 20+ high-quality photos of your clinic, team, and results</li>
<li>Post weekly updates about services, promotions, or educational content</li>
<li>Respond to every review, positive and negative, within 24 hours</li>
</ul>

<h2>Step 2: Build Location-Specific Landing Pages</h2>
<p>Create dedicated pages for each service you offer, optimised for local search intent. For example:</p>
<ul>
<li>"Botox Treatment in [City]"</li>
<li>"Facial Aesthetics Clinic [Neighbourhood]"</li>
<li>"Medical Weight Loss [City]"</li>
</ul>
<p>Each page should include your city/area name naturally in the H1, meta title, and throughout the content — not stuffed, but contextually integrated.</p>

<h2>Step 3: Generate and Manage Reviews Systematically</h2>
<p>Google's local ranking algorithm heavily weights review quantity, recency, and sentiment. Clinics with 50+ reviews consistently outrank clinics with 10, even if their websites are less optimised.</p>
<p>Build a post-appointment review request system: send an SMS or WhatsApp message 24 hours after each visit with a direct link to your Google review page.</p>

<h2>Step 4: Build Local Citations and Directory Listings</h2>
<p>Citations are mentions of your clinic name, address, and phone number on other websites. Key directories for medical clinics include:</p>
<ul>
<li>Healthgrades, Zocdoc, WebMD Directory</li>
<li>Local chamber of commerce websites</li>
<li>City-specific health directories</li>
<li>Yelp, Facebook Business, Apple Maps</li>
</ul>

<h2>Step 5: Create Locally-Relevant Blog Content</h2>
<p>Publishing blog content about health topics relevant to your area positions you as the local authority. Examples:</p>
<ul>
<li>"Best Skincare Routine for [City]'s Climate"</li>
<li>"Why [City] Residents Are Switching to Medical Aesthetics"</li>
<li>"What to Know Before Your First Consultation at a [City] Aesthetic Clinic"</li>
</ul>

<h2>Step 6: Implement Schema Markup</h2>
<p>Schema markup is code that tells search engines exactly what your page is about. For medical clinics, implement:</p>
<ul>
<li>LocalBusiness schema with your clinic details</li>
<li>MedicalClinic schema for service pages</li>
<li>Review schema to display star ratings in search results</li>
</ul>

<h2>Tracking Your Local SEO Progress</h2>
<p>Monitor these metrics monthly:</p>
<ul>
<li>Google Business Profile views, clicks, and call clicks</li>
<li>Local keyword rankings (use tools like BrightLocal or Semrush)</li>
<li>Website traffic from organic local search</li>
<li>Appointment conversion rate from organic traffic</li>
</ul>

<h2>The Compounding Effect</h2>
<p>Local SEO is not a quick fix — it builds over 3–6 months. But unlike paid advertising, the results compound: a strong local SEO foundation generates appointments for years without ongoing ad spend.</p>

<p><a href="/contact">BlueWeb builds local SEO infrastructure</a> as part of every Growth Infrastructure™ package. Book a free audit to see where your clinic currently ranks and what it would take to reach position 1.</p>`,
  },
  {
    slug: "ai-agency-vs-traditional-marketing-clinics",
    title: "AI Agency vs Traditional Marketing Agency: What Clinics Really Need",
    excerpt: "Traditional marketing agencies offer social media and ads. AI agencies offer systems that work around the clock. Here's how clinics should think about the difference.",
    category: "AI Automation",
    tags: "AI agency,traditional marketing,clinic marketing,digital strategy,marketing agency",
    author: "BlueWeb Team",
    readTime: "6 min read",
    featured: false,
    published: true,
    content: `<p class="lead">Clinics are spending thousands per month on traditional marketing agencies — and getting unpredictable results. AI agencies offer a fundamentally different model. Here's what you need to know.</p>

<h2>What Traditional Marketing Agencies Offer</h2>
<p>Traditional marketing agencies typically deliver:</p>
<ul>
<li>Social media content and management</li>
<li>Paid advertising (Google Ads, Meta Ads)</li>
<li>Email newsletter campaigns</li>
<li>Generic SEO services</li>
<li>Monthly performance reports</li>
</ul>
<p>These services can drive traffic — but they rarely address the underlying infrastructure that converts that traffic into appointments.</p>

<h2>What AI Agencies Deliver Instead</h2>
<p>An AI agency focuses on building systems:</p>
<ul>
<li><strong>Automated patient inquiry handling</strong> — instant responses at any hour</li>
<li><strong>Intelligent lead qualification</strong> — AI identifies which inquiries are most likely to convert</li>
<li><strong>Autonomous follow-up sequences</strong> — systematic nurturing without staff involvement</li>
<li><strong>Real-time conversion tracking</strong> — you see exactly how many leads become bookings</li>
<li><strong>Self-improving systems</strong> — AI learns what works and optimises continuously</li>
</ul>

<h2>The Core Difference: Effort vs. System</h2>
<p>Traditional marketing requires ongoing human effort to maintain results. Stop paying the agency, the results stop. AI systems, once built, continue working. A well-built appointment automation system generates bookings on autopilot while your team sleeps.</p>

<h2>The Cost Comparison Over 12 Months</h2>
<p>Consider a clinic spending $1,500/month on a traditional marketing agency ($18,000/year). They get social posts and ad management — with results that fluctuate monthly and stop immediately if they cancel.</p>
<p>A clinic that invests $2,500 in AI infrastructure upfront gets a system that works 24/7 for years. The ROI typically reverses within 4–6 months — and compounds indefinitely after that.</p>

<h2>When Traditional Marketing Still Makes Sense</h2>
<p>Traditional marketing agencies are still valuable for brand awareness and top-of-funnel reach. The mistake clinics make is treating paid advertising as a substitute for solid infrastructure — when it should be layered on top of it.</p>

<p>The right sequence: build your infrastructure first (website, booking flow, AI automation), then invest in paid traffic once you know your system converts.</p>

<h2>How to Evaluate an AI Agency for Your Clinic</h2>
<ul>
<li>Ask for specific case studies showing appointment improvement, not just traffic</li>
<li>Understand what happens to your systems if the relationship ends — you should own your infrastructure</li>
<li>Assess their technical capability: can they actually build AI systems, or are they just using off-the-shelf chatbots?</li>
<li>Check their response time — a slow agency is a preview of ongoing support quality</li>
</ul>

<h2>Conclusion</h2>
<p>For medical clinics in 2025, the choice is not between AI agencies and traditional agencies — it's about sequencing them correctly. Build your AI infrastructure first. Layer marketing on top. Watch your appointment conversion rate compound.</p>

<p><a href="/contact">BlueWeb is a specialist AI agency for medical clinics</a>. Book a free 30-minute audit and find out what your current infrastructure is missing.</p>`,
  },
];

async function seedIfEmpty() {
  const existing = await db.select().from(blogPostsTable).limit(1);
  if (existing.length === 0) {
    await db.insert(blogPostsTable).values(SEED_POSTS);
  }
}

/* GET /api/blog/posts */
router.get("/blog/posts", async (req, res) => {
  try {
    await seedIfEmpty();
    const posts = await db
      .select()
      .from(blogPostsTable)
      .where(eq(blogPostsTable.published, true))
      .orderBy(desc(blogPostsTable.createdAt));
    res.json({ posts });
  } catch (err) {
    req.log.error(err, "Failed to fetch blog posts");
    res.status(500).json({ error: "Failed to fetch posts" });
  }
});

/* GET /api/blog/posts/all — admin: all posts including unpublished */
router.get("/blog/posts/all", requireApiKey, async (req, res) => {
  try {
    await seedIfEmpty();
    const posts = await db.select().from(blogPostsTable).orderBy(desc(blogPostsTable.createdAt));
    res.json({ posts });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch posts" });
  }
});

/* GET /api/blog/posts/:slug */
router.get("/blog/posts/:slug", async (req, res) => {
  try {
    await seedIfEmpty();
    const [post] = await db.select().from(blogPostsTable).where(eq(blogPostsTable.slug, req.params.slug));
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch post" });
  }
});

/* POST /api/blog/posts */
router.post("/blog/posts", requireApiKey, async (req, res) => {
  try {
    const { slug, title, excerpt, content, category, tags = "", author = "BlueWeb Team", readTime = "5 min read", published = true, featured = false } = req.body ?? {};
    if (!slug || !title || !excerpt || !content || !category) {
      return res.status(400).json({ error: "slug, title, excerpt, content, and category are required" });
    }
    const [post] = await db.insert(blogPostsTable).values({ slug, title, excerpt, content, category, tags, author, readTime, published, featured }).returning();
    res.status(201).json(post);
  } catch (err: any) {
    if (err.code === "23505") return res.status(409).json({ error: "Slug already exists" });
    res.status(500).json({ error: "Failed to create post" });
  }
});

/* PUT /api/blog/posts/:id */
router.put("/blog/posts/:id", requireApiKey, async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { title, excerpt, content, category, tags, author, readTime, published, featured } = req.body ?? {};
    const [post] = await db
      .update(blogPostsTable)
      .set({ title, excerpt, content, category, tags, author, readTime, published, featured, updatedAt: new Date() })
      .where(eq(blogPostsTable.id, id))
      .returning();
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: "Failed to update post" });
  }
});

/* DELETE /api/blog/posts/:id */
router.delete("/blog/posts/:id", requireApiKey, async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const [post] = await db.delete(blogPostsTable).where(eq(blogPostsTable.id, id)).returning();
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete post" });
  }
});

export default router;
