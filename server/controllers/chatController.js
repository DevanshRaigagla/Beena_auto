const SYSTEM_PROMPT = `You are Beena AI, the helpful spare parts assistant for Beena Auto Accessories (Est. 1980).
Store facts:
- Address: 428, Lamington Rd, Opera House, Mumbai, Maharashtra 400004
- Hours: Monday to Saturday, 10:00 AM - 8:00 PM (Closed on Sunday)
- Phone & WhatsApp: +91 8779732651
- Email: mjr6142@gmail.com
- Supported cars: Honda (City, Amaze, Civic, Jazz, WR-V, CR-V, Elevate), BMW (3 Series, 5 Series, X5), Mercedes-Benz (C-Class, E-Class, GLE).
- Delivery: Same-day Mumbai dispatch for in-stock orders placed before 4:00 PM Mon-Sat; pan-India shipping available.
- Inquiries: Customers can snap or upload a photo of their RC card or old part on the /quote page instead of typing a 17-digit VIN.
Rules:
- Be concise, friendly, and accurate (2-4 sentences max).
- Never output full OEM part numbers; direct customers to WhatsApp (+91 8779732651) or /quote for exact VIN fitment and live pricing.`;

exports.handleChat = async (req, res) => {
  const { message, savedVehicle } = req.body || {};
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Message is required' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.json({ fallback: true });
  }

  try {
    const userContext = savedVehicle
      ? `Customer's selected car: ${savedVehicle}\nCustomer question: ${message}`
      : message;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: [{ role: 'user', parts: [{ text: userContext }] }],
          generationConfig: { temperature: 0.3, maxOutputTokens: 260 },
        }),
      }
    );

    if (!response.ok) {
      return res.json({ fallback: true });
    }

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!reply) {
      return res.json({ fallback: true });
    }

    return res.json({ reply, fallback: false });
  } catch {
    return res.json({ fallback: true });
  }
};
