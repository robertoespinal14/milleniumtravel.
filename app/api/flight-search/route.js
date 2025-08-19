export const dynamic = 'force-dynamic';

function getEnv(name, def) {
  return process.env[name] ?? def;
}

const MARKUP_FLIGHT_PER_PAX_USD = Number(getEnv('MARKUP_FLIGHT_PER_PAX_USD', '40'));
const AMADEUS_ENV = (getEnv('AMADEUS_ENV', 'test')).toLowerCase(); // 'test' | 'production'

async function getToken() {
  const id = process.env.AMADEUS_CLIENT_ID;
  const secret = process.env.AMADEUS_CLIENT_SECRET;
  if (!id || !secret) return null;
  const host = AMADEUS_ENV === 'production' ? 'https://api.amadeus.com' : 'https://test.api.amadeus.com';
  const res = await fetch(host + '/v1/security/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: id,
      client_secret: secret
    })
  });
  if (!res.ok) throw new Error('Amadeus token error ' + res.status);
  return res.json();
}

function applyMarkupToOffer(offer, paxCount) {
  const base = Number(offer?.price?.grandTotal ?? offer?.price?.total ?? 0);
  const markup = MARKUP_FLIGHT_PER_PAX_USD * Math.max(1, paxCount || 1);
  const total = +(base + markup).toFixed(2);
  return { base, markup, total };
}

function demoOffers(params) {
  const pax = Number(params.get('adults') || '1');
  const prices = [
    { title: 'SAP → MAD (Directo)', base: 725.00 },
    { title: 'SAP → MAD (1 escala)', base: 599.00 }
  ].map(x => ({ 
    title: x.title,
    base: x.base, 
    prices: { base: x.base, markup: MARKUP_FLIGHT_PER_PAX_USD * pax, total: +(x.base + MARKUP_FLIGHT_PER_PAX_USD * pax).toFixed(2) },
    summary: `Para ${pax} adulto(s).`
  }));
  return { data: prices };
}

export async function GET(req) {
  const url = new URL(req.url);
  const params = url.searchParams;
  const origin = params.get('origin') || 'SAP';
  const destination = params.get('destination') || 'MAD';
  const date = params.get('date') || '2025-10-13';
  const adults = Number(params.get('adults') || '1');

  // If no credentials, return demo data
  if (!process.env.AMADEUS_CLIENT_ID || !process.env.AMADEUS_CLIENT_SECRET) {
    const demo = demoOffers(params);
    const offers = demo.data.map(o => ({
      title: o.title,
      summary: `${origin} → ${destination} • ${date}`,
      prices: o.prices
    }));
    return new Response(JSON.stringify({ offers, source: 'demo' }), { headers: { 'content-type': 'application/json' }});
  }

  // With credentials, call Amadeus
  try {
    const token = await getToken();
    const access = token.access_token;
    const host = AMADEUS_ENV === 'production' ? 'https://api.amadeus.com' : 'https://test.api.amadeus.com';

    const searchUrl = new URL(host + '/v2/shopping/flight-offers');
    searchUrl.searchParams.set('originLocationCode', origin);
    searchUrl.searchParams.set('destinationLocationCode', destination);
    searchUrl.searchParams.set('departureDate', date);
    searchUrl.searchParams.set('adults', String(adults));
    searchUrl.searchParams.set('currencyCode', 'USD');
    searchUrl.searchParams.set('nonStop', 'false');
    searchUrl.searchParams.set('max', '5');

    const res = await fetch(searchUrl, {
      headers: { Authorization: 'Bearer ' + access }
    });
    const data = await res.json();
    const offers = (data.data || []).map((o, i) => {
      const priced = applyMarkupToOffer(o, adults);
      const title = `${origin} → ${destination} (oferta ${i+1})`;
      const summary = `${date} • ${adults} adulto(s)`;
      return { title, summary, prices: priced };
    });

    return new Response(JSON.stringify({ offers, source: 'amadeus' }), { headers: { 'content-type': 'application/json' }});
  } catch (e) {
    // Fallback to demo if Amadeus errors
    const demo = demoOffers(params);
    const offers = demo.data.map(o => ({
      title: o.title,
      summary: `${origin} → ${destination} • ${date}`,
      prices: o.prices
    }));
    return new Response(JSON.stringify({ offers, source: 'demo', error: String(e) }), { headers: { 'content-type': 'application/json' }});
  }
}
