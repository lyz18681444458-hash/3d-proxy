export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const response = await fetch("https://api-inference.huggingface.co/models/InstantX/Instant3D", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body)
    });

    const data = await response.blob();
    const buf = await data.arrayBuffer();
    res.status(200).send(Buffer.from(buf));
  } catch (error) {
    res.status(500).json({ error: "API request failed" });
  }
}
