const BACKEND_URL = process.env.BACKEND_URL || 'https://easy-rent-bd-server.vercel.app';

export async function POST(req) {
  try {
    const url = `${BACKEND_URL}/api/payments/create-checkout-session`;
    const headers = {};
    const auth = req.headers.get('authorization') || req.headers.get('Authorization');
    if (auth) headers['authorization'] = auth;
    headers['content-type'] = req.headers.get('content-type') || 'application/json';

    const body = await req.text();
    const res = await fetch(url, { method: 'POST', headers, body });
    const resBody = await res.text();
    const contentType = res.headers.get('content-type') || 'application/json';

    return new Response(resBody, { status: res.status, headers: { 'content-type': contentType } });
  } catch (error) {
    console.error('Proxy payment session error:', error);
    return new Response(JSON.stringify({ message: 'Proxy error creating checkout session' }), {
      status: 500,
      headers: { 'content-type': 'application/json' }
    });
  }
}
