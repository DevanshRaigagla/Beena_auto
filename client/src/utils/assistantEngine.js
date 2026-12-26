import { ALL_PRODUCTS } from '../data/products.js';
import { CATEGORIES } from '../data/categories.js';
import { formatVehicleLabel } from '../data/vehicles.js';

const STORE_INFO = {
  address: '428, Lamington Rd, Opera House, Mumbai, Maharashtra 400004',
  mapsUrl: 'https://maps.google.com/maps?q=428,+Lamington+Rd,+Opera+House,+Mumbai,+Maharashtra+400004',
  phone: '+91 8779732651',
  email: 'mjr6142@gmail.com',
  hours: 'Monday – Saturday, 10:00 AM – 8:00 PM (Closed on Sunday)',
};

const STOP_WORDS = new Set([
  'i', 'me', 'my', 'we', 'you', 'your', 'is', 'are', 'am', 'do', 'does', 'did',
  'have', 'has', 'need', 'want', 'looking', 'for', 'a', 'an', 'the', 'in', 'on',
  'at', 'to', 'of', 'with', 'and', 'or', 'can', 'please', 'tell', 'what', 'where',
  'how', 'much', 'price', 'cost', 'rate', 'parts', 'part', 'spare', 'spares',
  'car', 'genuine', 'oem', 'original', 'available', 'availability', 'stock',
]);

function normalizeTokens(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
}

export function getAssistantReply(query, savedVehicle = null) {
  const q = query.trim().toLowerCase();
  if (!q) {
    return {
      text: 'Ask me about spare parts availability, compatible models, store address, timings, or VIN/RC assistance.',
      actions: [{ label: 'Browse Catalog', to: '/products' }],
    };
  }

  // 1. Workshop / Bulk / Wholesale / Garage / Mechanic (check before 'shop' in address)
  if (/\b(bulk|wholesale|workshop|garage|mechanic|fleet|trade|b2b|dealer)\b/.test(q)) {
    return {
      text: 'Yes! We supply multi-brand workshops, garages, and fleet owners across Mumbai and India with priority trade pricing and fast dispatch on Honda, BMW, and Mercedes service kits.',
      actions: [
        { label: 'Workshop Bulk Quote', to: '/quote?type=workshop' },
        { label: 'WhatsApp Trade Desk', href: 'https://wa.me/918779732651?text=Hello%20Beena%20Auto%20Accessories.%20I%20am%20a%20workshop%20looking%20for%20bulk%20spare%20parts.' },
      ],
    };
  }

  // 2. Address / Location / Maps
  if (/\b(address|location|where|shop|store|lamington|opera house|directions|map|visit)\b/.test(q)) {
    return {
      text: `Our store is at ${STORE_INFO.address}.\n\nOpen ${STORE_INFO.hours}. Call ${STORE_INFO.phone} before visiting for express counter pickup.`,
      actions: [
        { label: 'Open in Google Maps', href: STORE_INFO.mapsUrl },
        { label: 'Contact Page', to: '/contact' },
      ],
    };
  }

  // 3. Hours / Open / Sunday / Contact / Phone / Email
  if (/\b(timing|timings|hours|open|close|sunday|contact|phone|call|email|number|whatsapp)\b/.test(q)) {
    return {
      text: `We are open ${STORE_INFO.hours}.\n\n• Phone / WhatsApp: ${STORE_INFO.phone}\n• Email: ${STORE_INFO.email}\n• Address: ${STORE_INFO.address}`,
      actions: [
        { label: 'Call Now', href: 'tel:+918779732651' },
        { label: 'WhatsApp Us', href: 'https://wa.me/918779732651' },
      ],
    };
  }

  // 4. Delivery / Shipping / Dispatch / Pan India
  if (/\b(deliver|delivery|shipping|dispatch|courier|pan india|same day|how long)\b/.test(q)) {
    return {
      text: 'Dispatch timing depends on stock and destination. Contact the team with the part and delivery PIN code to confirm dispatch and courier options.',
      actions: [
        { label: 'Request Quote & Shipping', to: '/quote' },
        { label: 'Shipping Policy', to: '/policies#shipping' },
      ],
    };
  }

  // 5. VIN / Chassis / RC photo / Compatibility unsure
  if (/\b(vin|chassis|rc|photo|picture|upload|compatible|compatibility|fitment|fit|genuine|original)\b/.test(q) && !/\b(brake|filter|spark|clutch|cvt|radiator|shock|alternator|pump|belt|chain|bumper|lamp|mirror|sensor|tie rod|bearing)\b/.test(q)) {
    return {
      text: 'Beena Auto supplies genuine OEM and manufacturer-authorized replacement components. Ask the team to confirm the source and fitment for your vehicle. You can share your vehicle details or upload a part photo on the Quote page.',
      actions: [
        { label: 'Upload RC / Part Photo', to: '/quote' },
        { label: 'Share on WhatsApp', href: 'https://wa.me/918779732651?text=Hi%20Beena%20Auto%2C%20please%20verify%20part%20compatibility%20for%20my%20car.' },
      ],
    };
  }

  // 6. Search ALL_PRODUCTS + CATEGORIES by tokens
  const tokens = normalizeTokens(q);
  const wantsPrice = /(price|cost|rate|quote|how much)/.test(q);

  // Boost with savedVehicle if user didn't name a brand/model
  const hasBrandInQuery = /(honda|bmw|mercedes|city|amaze|civic|jazz|wr-v|wrv|cr-v|crv|elevate|3 series|5 series|x5|c-class|e-class|gle)/.test(q);

  const scoredProducts = ALL_PRODUCTS.map((p) => {
    const hay = `${p.name} ${p.category} ${p.cars}`.toLowerCase();
    let score = 0;
    for (const t of tokens) {
      if (p.name.toLowerCase().includes(t)) score += 3;
      else if (p.category.toLowerCase().includes(t)) score += 2;
      else if (p.cars.toLowerCase().includes(t)) score += 2;
      else if (hay.includes(t)) score += 1;
    }
    if (!hasBrandInQuery && savedVehicle?.model && p.cars.toLowerCase().includes(savedVehicle.model.toLowerCase())) {
      score += 2;
    }
    return { product: p, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scoredProducts.length > 0 && tokens.length > 0) {
    const topMatches = scoredProducts.slice(0, 3).map((s) => s.product);
    const vehicleContext = savedVehicle ? ` (filtered for your ${formatVehicleLabel(savedVehicle)})` : '';
    const lines = topMatches.map((p) => `• ${p.name} — ${p.category} (${p.cars})`).join('\n');

    const priceNote = wantsPrice
      ? '\n\nPricing varies by model year and chassis/VIN. Tap a part below or WhatsApp us for an exact live quote.'
      : '\n\nTap any part below to view fitment details or get an instant quote.';

    return {
      text: `Here are matching genuine parts in our catalog${vehicleContext}:\n\n${lines}${priceNote}`,
      products: topMatches,
      actions: [
        { label: 'Get Exact Price on WhatsApp', href: `https://wa.me/918779732651?text=${encodeURIComponent(`Hi Beena Auto, I need pricing & stock for: ${query}`)}` },
        { label: 'Open Quote Form', to: '/quote' },
      ],
    };
  }

  // 7. Category match fallback
  const matchedCat = CATEGORIES.find((c) => q.includes(c.name.toLowerCase().replace(' parts', '').replace(' system', '')));
  if (matchedCat) {
    return {
      text: `We stock a full range of genuine ${matchedCat.name} for Honda, BMW & Mercedes vehicles at our Lamington Road store.`,
      actions: [
        { label: `Browse ${matchedCat.name}`, to: `/spare-parts/${matchedCat.slug}` },
        { label: 'Ask on WhatsApp', href: `https://wa.me/918779732651?text=${encodeURIComponent(`Hi Beena Auto, I need ${matchedCat.name} for my car.`)}` },
      ],
    };
  }

  // 8. General fallback
  const savedHint = savedVehicle ? ` for your ${formatVehicleLabel(savedVehicle)}` : '';
  return {
    text: `I can help you find genuine Honda, BMW & Mercedes parts${savedHint}, check store address/timings, or start a VIN/RC photo quote.\n\nTry asking e.g. "Honda City brake pads", "CVT belt", or "shop address".`,
    actions: [
      { label: 'Browse All Parts', to: '/products' },
      { label: 'Snap RC / Part Photo', to: '/quote' },
      { label: 'WhatsApp Specialist', href: `https://wa.me/918779732651?text=${encodeURIComponent(`Hi Beena Auto, I have a question: ${query}`)}` },
    ],
  };
}
