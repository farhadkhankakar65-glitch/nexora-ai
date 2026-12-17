const headers = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" };

export async function onRequestPost({ request, env }) {
  const url = new URL(request.url);
  const origin = request.headers.get("Origin");
  if (origin && origin !== url.origin) return Response.json({ error: "Not allowed" }, { status: 403, headers });
  if (!env.DB) return Response.json({ error: "Enquiry storage is not configured yet. Please email the team directly." }, { status: 503, headers });

  let data;
  try { data = await request.json(); } catch { return Response.json({ error: "Invalid request." }, { status: 400, headers }); }
  const name = String(data?.name || "").trim().slice(0, 100);
  const email = String(data?.email || "").trim().slice(0, 150);
  const business = String(data?.business || "").trim().slice(0, 120);
  const service = String(data?.service || "").trim().slice(0, 120);
  const message = String(data?.message || "").trim().slice(0, 2000);
  const consent = data?.consent === true;
  const website = String(data?.website || "").trim();
  if (website) return Response.json({ ok: true, message: "Your enquiry has been received." }, { headers });
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message || !consent) {
    return Response.json({ error: "Please provide your name, valid email, enquiry and consent." }, { status: 400, headers });
  }
  try {
    await env.DB.prepare("INSERT INTO leads (name,email,business,service,message,consent,status,created_at) VALUES (?,?,?,?,?,1,'new',CURRENT_TIMESTAMP)")
      .bind(name,email,business,service,message).run();
    return Response.json({ ok: true, message: "Your enquiry has been received. The team will review it." }, { headers });
  } catch {
    return Response.json({ error: "We could not save your enquiry. Please email Barakzaifarhad22@gmail.com." }, { status: 500, headers });
  }
}

export async function onRequest(context) {
  if (context.request.method !== "POST") return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
  return onRequestPost(context);
}
