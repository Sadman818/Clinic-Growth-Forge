import { Router } from "express";
import { db, leadsTable } from "@workspace/db";
import { desc, eq } from "drizzle-orm";

const router = Router();

function requireApiKey(req: any, res: any, next: any) {
  const key = req.headers["x-api-key"];
  if (!key || !String(key).startsWith("bw_live_")) {
    return res.status(401).json({ error: "Invalid or missing API key" });
  }
  next();
}

/* GET /api/leads */
router.get("/leads", async (req, res) => {
  try {
    const leads = await db.select().from(leadsTable).orderBy(desc(leadsTable.createdAt));
    res.json({ leads, total: leads.length, unread: leads.filter((l) => !l.read).length });
  } catch (err) {
    req.log.error(err, "Failed to fetch leads");
    res.status(500).json({ error: "Failed to fetch leads" });
  }
});

/* POST /api/leads */
router.post("/leads", async (req, res) => {
  const { email, fullName, clinicName, clinicUrl, service, message, source = "Website" } = req.body ?? {};
  if (!email || typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({ error: "Valid email required" });
  }
  try {
    const [lead] = await db
      .insert(leadsTable)
      .values({ email: email.trim().toLowerCase(), fullName, clinicName, clinicUrl, service, message, source })
      .returning();

    const webhookUrl = process.env.WEBHOOK_URL;
    if (webhookUrl) {
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: "lead.created", timestamp: new Date().toISOString(), data: lead }),
      }).catch(() => {});
    }
    res.status(201).json(lead);
  } catch (err) {
    req.log.error(err, "Failed to create lead");
    res.status(500).json({ error: "Failed to create lead" });
  }
});

/* POST /api/leads/:id/read */
router.post("/leads/:id/read", requireApiKey, async (req, res) => {
  const id = parseInt(req.params.id, 10);
  try {
    const [lead] = await db.update(leadsTable).set({ read: true }).where(eq(leadsTable.id, id)).returning();
    if (!lead) return res.status(404).json({ error: "Lead not found" });
    res.json(lead);
  } catch (err) {
    req.log.error(err, "Failed to mark lead as read");
    res.status(500).json({ error: "Failed to update lead" });
  }
});

/* GET /api/stats */
router.get("/stats", async (req, res) => {
  try {
    const leads = await db.select().from(leadsTable);
    res.json({
      totalLeads: leads.length,
      unreadLeads: leads.filter((l) => !l.read).length,
      activeProjects: 3,
    });
  } catch (err) {
    res.json({ totalLeads: 0, unreadLeads: 0, activeProjects: 3 });
  }
});

export default router;
