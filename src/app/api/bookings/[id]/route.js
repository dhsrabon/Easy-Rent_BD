const BACKEND_URL = process.env.BACKEND_URL || 'https://easy-rent-bd-server.vercel.app';

export async function PATCH(req, { params }) {
  try {
    const id = params.id;
    const url = `${BACKEND_URL}/api/bookings/${id}`;

    // forward headers and body
    const headers = {};
    const auth = req.headers.get('authorization') || req.headers.get('Authorization');
    if (auth) headers['authorization'] = auth;
    headers['content-type'] = req.headers.get('content-type') || 'application/json';

    const body = await req.text();

    const res = await fetch(url, { method: 'PATCH', headers, body });
    const resBody = await res.text();
    const contentType = res.headers.get('content-type') || 'application/json';

    return new Response(resBody, { status: res.status, headers: { 'content-type': contentType } });
  } catch (err) {
    console.error('Proxy PATCH booking error', err);
    return new Response(JSON.stringify({ message: 'Proxy error patching booking' }), { status: 500, headers: { 'content-type': 'application/json' } });
  }
}
