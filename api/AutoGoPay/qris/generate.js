const BASE_URL = "https://v1-gateway.autogopay.site";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  const amount = Number(req.body?.amount);
  if (!Number.isInteger(amount) || amount < 1 || amount > 10000000) {
    return res.status(400).json({ success: false, message: "Amount tidak valid (1 - 10.000.000)" });
  }

  try {
    const r = await fetch(`${BASE_URL}/qris/generate`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.AUTOGOPAY_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ amount })
    });
    const data = await r.json();
    return res.status(r.status).json(data);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
}
