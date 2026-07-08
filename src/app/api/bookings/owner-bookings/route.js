const BACKEND_URL = process.env.BACKEND_URL || 'https://easy-rent-bd-server.vercel.app';

export async function GET(req) {
  try {
    const url = `${BACKEND_URL}/api/bookings/owner-bookings`;
    const headers = {};
    const auth = req.headers.get('authorization') || req.headers.get('Authorization');
    if (auth) headers['authorization'] = auth;

    const res = await fetch(url, { method: 'GET', headers });
    const body = await res.text();
    const contentType = res.headers.get('content-type') || 'application/json';

    return new Response(body, { status: res.status, headers: { 'content-type': contentType } });
  } catch (err) {
    console.error('Proxy owner-bookings error', err);
    return new Response(JSON.stringify({ message: 'Proxy error fetching owner bookings' }), { status: 500, headers: { 'content-type': 'application/json' } });
  }
}
