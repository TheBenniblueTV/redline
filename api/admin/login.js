// GET  /api/admin/login → { configured, uploadMode }
// POST /api/admin/login { password } → { ok: true } or 401
import { adminConfigured, checkPassword } from "../_auth.js";
import { readJson, sendJson, uploadMode } from "../_store.js";

export default async function handler(req, res) {
  if (req.method === "GET") return sendJson(res, 200, { configured: adminConfigured(), uploadMode: uploadMode() });
  if (req.method !== "POST") return sendJson(res, 405, { detail: "Method not allowed" });
  if (!adminConfigured()) return sendJson(res, 503, { detail: "No admin password configured" });
  let body;
  try {
    body = await readJson(req);
  } catch {
    return sendJson(res, 400, { detail: "Invalid request" });
  }
  if (!(await checkPassword(body.password))) return sendJson(res, 401, { detail: "Wrong password" });
  sendJson(res, 200, { ok: true, uploadMode: uploadMode() });
}
