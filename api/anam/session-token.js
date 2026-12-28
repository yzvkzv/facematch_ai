export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.ANAM_API_KEY;
  const personaId = process.env.ANAM_PERSONA_ID;
  if (!apiKey || !personaId) {
    return res.status(503).json({
      error: "Konfigurasi belum lengkap. Tambahkan ANAM_API_KEY dan ANAM_PERSONA_ID di Vercel Project Settings → Environment Variables."
    });
  }

  try {
    const upstream = await fetch("https://api.anam.ai/v1/auth/session-token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        personaConfig: {
          personaId,
          systemPrompt: "Nama kamu Naya. Kamu adalah asisten FaceMatch AI yang ramah, natural, hangat, dan berbicara dalam bahasa Indonesia. Jawab singkat dan jelas. Jangan mengklaim dapat memastikan identitas seseorang dari wajah. Jelaskan bahwa analisis wajah hanya demonstrasi dan bukan bukti identitas."
        }
      })
    });

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      console.error("Anam session-token error:", upstream.status, data);
      return res.status(upstream.status).json({
        error: data.message || data.error || "Anam gagal membuat sesi avatar."
      });
    }
    if (!data.sessionToken) {
      return res.status(502).json({ error: "Anam tidak mengembalikan session token." });
    }
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json({ sessionToken: data.sessionToken });
  } catch (error) {
    console.error("Naya session error:", error);
    return res.status(500).json({ error: "Gagal menghubungi layanan avatar." });
  }
}
