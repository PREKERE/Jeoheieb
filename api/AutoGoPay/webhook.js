import crypto from "crypto";

export const config = {
  api: {
    bodyParser: false
  }
};

function readRawBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  const apiKey = process.env.AUTOGOPAY_API_KEY || "";
  const signature = String(req.headers["x-signature"] || "");
  const rawBody = await readRawBody(req);

  const expected = crypto
    .createHmac("sha256", apiKey)
    .update(rawBody)
    .digest("hex");

  const sigBuf = Buffer.from(signature, "utf8");
  const expBuf = Buffer.from(expected, "utf8");
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return res.status(401).json({ success: false, message: "Invalid signature" });
  }

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return res.status(400).json({ success: false, message: "Invalid JSON" });
  }

  if (payload.event === "transaction.received" && payload.transaction) {
    const tx = payload.transaction;
    if (tx.status === "PAID" || tx.status === "settlement") {
      console.log("[Webhook AutoGoPay PAID]", tx.transaction_id, tx.amount);
    }
  }

  return res.status(200).json({ success: true });
}
