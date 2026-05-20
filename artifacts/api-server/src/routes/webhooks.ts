import { Router } from "express";

const router = Router();

function requireApiKey(req: any, res: any, next: any) {
  const key = req.headers["x-api-key"];
  if (!key || !String(key).startsWith("bw_live_")) {
    return res.status(401).json({ error: "Invalid or missing API key" });
  }
  next();
}

/* POST /api/webhooks/test — send a test payload to the given URL */
router.post("/webhooks/test", requireApiKey, async (req, res) => {
  const { url } = req.body ?? {};
  if (!url || typeof url !== "string") {
    return res.status(400).json({ error: "url is required" });
  }
  try {
    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event: "test",
        timestamp: new Date().toISOString(),
        data: { message: "BlueWeb webhook test — connection successful" },
      }),
    });
    res.json({ success: r.ok, status: r.status });
  } catch (err: any) {
    res.status(502).json({ success: false, error: err?.message ?? "Delivery failed" });
  }
});

export default router;
