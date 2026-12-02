export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PATCH,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'apikey, Authorization, Content-Type, Prefer, Range');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const SUPABASE_URL = "https://dcbaqqncoeowyqikftl.supabase.co";
  const fullUrl = SUPABASE_URL + req.url.replace(/^\/api/, '');

  const headers = {};
  if (req.headers['apikey']) headers['apikey'] = req.headers['apikey'];
  if (req.headers['authorization']) headers['Authorization'] = req.headers['authorization'];
  headers['Content-Type'] = 'application/json';
  if (req.headers['prefer']) headers['Prefer'] = req.headers['prefer'];

  let body = undefined;
  if (req.method !== 'GET' && req.method !== 'HEAD' && req.body) {
    body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
  }

  try {
    const r = await fetch(fullUrl, { method: req.method, headers, body });
    const text = await r.text();
    res.status(r.status);
    try { res.json(JSON.parse(text)); } catch { res.send(text); }
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}