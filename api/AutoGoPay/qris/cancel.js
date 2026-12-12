const BASE_URL = "https://v1-gateway.autogopay.site";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  const transaction_id = String(req.body?.transaction_id || "").trim();
  if (!transaction_id) {
    return res.status(400).json({ success: false, message: "transaction_id wajib diisi" });
  }

  try {
    const r = await fetch(`${BASE_URL}/qris/cancel`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.AUTOGOPAY_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ transaction_id })
    });
    const data = await r.json();
    return res.status(r.status).json(data);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
}
￼Enter
