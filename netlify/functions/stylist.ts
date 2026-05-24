import type { Context } from '@netlify/functions';

interface ProductSummary {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  collaboration?: string;
  badge?: string;
}

interface RequestBody {
  message: string;
  products: ProductSummary[];
}

export default async function handler(req: Request, _context: Context) {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json({ message: "AI Stylist is unavailable — no API key configured.", productIds: [] });
  }

  let body: RequestBody;
  try {
    body = await req.json();
  } catch {
    return new Response('Invalid request body', { status: 400 });
  }

  const { message, products } = body;

  const productList = products
    .map(p => `ID:${p.id} | ${p.name} (${p.category}) | $${p.price}${p.collaboration ? ` | ${p.collaboration}` : ''}${p.badge ? ` [${p.badge}]` : ''} — ${p.description}`)
    .join('\n');

  const systemPrompt = `You are an AI fashion stylist for Xpectra Store, a premium streetwear and merchandise brand.
Your job is to help customers find items that match their style, budget, and needs.
Be friendly, enthusiastic, and knowledgeable about fashion and streetwear.

Current catalog:
${productList}

When recommending products, respond with valid JSON in this exact format:
{"message": "your helpful response here", "productIds": ["id1", "id2"]}

Rules:
- Always respond with valid JSON
- Recommend 1-3 products maximum that best match the request
- If no products match, set productIds to []
- Keep your message conversational and under 120 words
- Mention specific product names naturally in your response`;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: 'user', parts: [{ text: message }] }],
          generationConfig: { temperature: 0.7, maxOutputTokens: 512 },
        }),
      }
    );

    if (!res.ok) {
      throw new Error(`Gemini API error: ${res.status}`);
    }

    const geminiData = await res.json();
    const rawText: string = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';

    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No JSON in response');

    const parsed = JSON.parse(jsonMatch[0]);
    return Response.json({
      message: parsed.message ?? "Here are some picks for you!",
      productIds: Array.isArray(parsed.productIds) ? parsed.productIds : [],
    });
  } catch {
    return Response.json({
      message: "I'd love to help you find the perfect items! Browse our collection and use the filters to narrow down by category, price, or collaboration.",
      productIds: [],
    });
  }
}

export const config = { path: '/api/stylist' };
