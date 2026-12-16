const FAQ = [
  { q: "What does NEXORA AI provide?", a: "NEXORA AI focuses on AI-assisted customer communication, workflow planning, lead organisation, content assistance and tailored business process solutions." },
  { q: "Are prices fixed?", a: "No. Projects are custom-quoted after the scope is reviewed. This assistant cannot promise a price or discount." },
  { q: "How do I get started?", a: "Share your business details and what you want to improve through the enquiry form. The team will review it." },
  { q: "Can the assistant verify payment or approve refunds?", a: "No. Payment confirmation, refunds and exceptions must be handled by the business owner." }
];

const cors = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
  "x-content-type-options": "nosniff"
};

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("Origin");
  const url = new URL(request.url);
  if (origin && origin !== url.origin) return Response.json({ error: "Not allowed" }, { status: 403, headers: cors });

  let body;
  try { body = await request.json(); } catch { return Response.json({ error: "Invalid request." }, { status: 400, headers: cors }); }
  const question = String(body?.message || "").trim().slice(0, 500);
  if (!question) return Response.json({ error: "Please enter a question." }, { status: 400, headers: cors });

  const knowledge = FAQ.map(x => `Q: ${x.q}\nA: ${x.a}`).join("\n\n");
  const fallback = "I don’t have an approved answer for that yet. Please send an enquiry using the contact form so the team can review it.";
  if (!env.AI || typeof env.AI.run !== "function") {
    const match = FAQ.find(x => {
      const words = question.toLowerCase().split(/\\W+/).filter(w => w.length > 3);
      return words.some(w => (x.q + " " + x.a).toLowerCase().includes(w));
    });
    return Response.json({ answer: match?.a || fallback, mode: "approved-faq" }, { headers: cors });
  }

  try {
    const result = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
      messages: [
        { role: "system", content: "You are NEXORA AI's customer-support assistant. Answer ONLY using the approved knowledge below. If the answer is not explicitly supported, say you do not have an approved answer and direct the customer to the enquiry form. Never invent services, prices, timelines, availability, guarantees, testimonials, policies or contact details. Never confirm payment, approve refunds, apply discounts, or make binding commitments. Escalate all payment questions, refunds, exceptions and complaints to the business owner. Keep answers concise.\n\nAPPROVED KNOWLEDGE:\n" + knowledge },
        { role: "user", content: question }
      ],
      max_tokens: 220
    });
    const answer = result?.response || result?.result?.response || fallback;
    return Response.json({ answer: String(answer).slice(0, 1200), mode: "workers-ai" }, { headers: cors });
  } catch {
    return Response.json({ answer: fallback, mode: "safe-fallback" }, { headers: cors });
  }
}

export async function onRequest(context) {
  if (context.request.method !== "POST") return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
  return onRequestPost(context);
}
