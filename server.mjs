import {createServer} from 'node:http';
import {createHmac, randomBytes} from 'node:crypto';
import {readFile} from 'node:fs/promises';

const env = process.env;
const origin = new URL(env.APP_ORIGIN || 'http://localhost:3000').origin;
const secure = origin.startsWith('https:');
const providers = {
  tiktok: {id: env.TIKTOK_CLIENT_KEY, secret: env.TIKTOK_CLIENT_SECRET},
  facebook: {id: env.FACEBOOK_APP_ID, secret: env.FACEBOOK_APP_SECRET}
};
const version = env.FACEBOOK_GRAPH_VERSION || 'v27.0';
if (!/^v\d+\.\d+$/.test(version)) throw new Error('Invalid FACEBOOK_GRAPH_VERSION');
const graph = 'https://graph.facebook.com/' + version;
const available = Object.fromEntries(Object.entries(providers).map(([key, value]) =>
  [key, Boolean(secure && value.id && value.secret)]));
const callbackUrl = provider => origin + '/auth/' + provider + '/callback';
const random = () => randomBytes(32).toString('hex');
const sessions = new Map();
const sessionDuration = 8 * 60 * 60 * 1000;
const stateDuration = 10 * 60 * 1000;
setInterval(() => {
  for (const [id, session] of sessions) if (session.expires <= Date.now()) sessions.delete(id);
}, 60_000).unref();

function getSession(req, res, create = false) {
  const id = /(?:^|;\s*)vg_oauth=([a-f0-9]{64})(?:;|$)/.exec(req.headers.cookie || '')?.[1];
  const existing = sessions.get(id);
  if (existing?.expires > Date.now()) return existing;
  if (!create) return null;
  if (sessions.size >= 10_000) throw new Error('Session capacity reached');
  const key = random();
  const session = {expires: Date.now() + sessionDuration, pending: {}, connections: {}};
  sessions.set(key, session);
  res.setHeader('Set-Cookie', `vg_oauth=${key}; Path=/; HttpOnly; SameSite=Lax; Max-Age=28800${secure ? '; Secure' : ''}`);
  return session;
}
function redirect(res, location) {
  res.writeHead(303, {Location: location}).end();
}
function result(res, status) {
  redirect(res, '/?social=' + status + '#tai-khoan');
}
function json(res, status, value) {
  res.writeHead(status, {'Content-Type': 'application/json; charset=utf-8'}).end(JSON.stringify(value));
}
async function remote(url, options) {
  const response = await fetch(url, {...options, redirect: 'error', signal: AbortSignal.timeout(8000)});
  const data = await response.json();
  if (!response.ok || (data.error && data.error.code !== 'ok')) throw new Error('Provider API failure');
  return data;
}
function authorization(provider, state) {
  const {id} = providers[provider];
  const url = new URL(provider === 'tiktok' ? 'https://www.tiktok.com/v2/auth/authorize/' :
    'https://www.facebook.com/' + version + '/dialog/oauth');
  url.search = new URLSearchParams({
    [provider === 'tiktok' ? 'client_key' : 'client_id']: id, response_type: 'code',
    scope: provider === 'tiktok' ? 'user.info.basic' : 'public_profile,pages_show_list',
    redirect_uri: callbackUrl(provider), state
  });
  return url.href;
}
async function tiktokProfile(code) {
  const credentials = providers.tiktok;
  const token = await remote('https://open.tiktokapis.com/v2/oauth/token/', {
    method: 'POST',
    body: new URLSearchParams({client_key: credentials.id, client_secret: credentials.secret,
      grant_type: 'authorization_code', redirect_uri: callbackUrl('tiktok'), code})
  });
  if (!token.access_token) throw new Error('TikTok token missing');
  const info = await remote('https://open.tiktokapis.com/v2/user/info/?fields=open_id,display_name',
    {headers: {Authorization: 'Bearer ' + token.access_token}});
  const user = info.data?.user;
  if (!user?.open_id) throw new Error('TikTok profile missing');
  return {id: user.open_id, name: user.display_name || 'Tài khoản TikTok'};
}
async function facebookProfile(code) {
  const {id, secret} = providers.facebook;
  const query = new URLSearchParams({client_id: id, client_secret: secret, code, redirect_uri: callbackUrl('facebook')});
  const token = await remote(graph + '/oauth/access_token?' + query);
  if (!token.access_token) throw new Error('Facebook token missing');
  const proof = createHmac('sha256', secret).update(token.access_token).digest('hex');
  const get = (path, params) => remote(graph + path + '?' + new URLSearchParams({...params, appsecret_proof: proof}),
    {headers: {Authorization: 'Bearer ' + token.access_token}});
  const [user, firstPage] = await Promise.all([
    get('/me', {fields: 'id,name'}),
    get('/me/accounts', {fields: 'id,name', limit: '100'})
  ]);
  if (!user.id || !Array.isArray(firstPage.data)) throw new Error('Facebook profile missing');
  const pages = new Map();
  let batch = firstPage;
  const cursors = new Set();
  while (true) {
    for (const page of batch.data) pages.set(page.id, {id: page.id, name: page.name});
    if (!batch.paging?.next) break;
    const after = batch.paging.cursors?.after;
    if (!after || cursors.has(after)) throw new Error('Invalid Facebook paging cursor');
    cursors.add(after);
    batch = await get('/me/accounts', {fields: 'id,name', limit: '100', after});
  }
  return {id: user.id, name: user.name || 'Tài khoản Facebook', pages: [...pages.values()]};
}

const files = new Map([
  ['/', ['index.html', 'text/html']], ['/index.html', ['index.html', 'text/html']],
  ...['content.js', 'reel.js', 'extensions.js'].map(file => ['/' + file, [file, 'text/javascript']]),
  ['/extensions.css', ['extensions.css', 'text/css']]
]);
const server = createServer(async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  try {
    const url = new URL(req.url, origin);
    const path = url.pathname;
    const auth = /^\/auth\/(tiktok|facebook)\/(start|callback)$/.exec(path);
    const disconnect = /^\/api\/connections\/(tiktok|facebook)$/.exec(path);
    if (req.method === 'GET' && path === '/api/connections') {
      return json(res, 200, {available, connections: getSession(req, res)?.connections || {}});
    }
    if (req.method === 'DELETE' && disconnect) {
      if (req.headers.origin !== origin) return json(res, 403, {error: 'Invalid origin'});
      const session = getSession(req, res);
      if (session) {
        delete session.connections[disconnect[1]];
        delete session.pending[disconnect[1]];
      }
      return res.writeHead(204).end();
    }
    if (req.method === 'GET' && auth) {
      const [, provider, action] = auth;
      if (!available[provider]) return result(res, 'error');
      if (action === 'start') {
        const session = getSession(req, res, true);
        const state = random();
        session.pending[provider] = {state, expires: Date.now() + stateDuration};
        return redirect(res, authorization(provider, state));
      }
      const session = getSession(req, res);
      const pending = session?.pending[provider];
      if (!pending || pending.used || pending.expires <= Date.now() || pending.state !== url.searchParams.get('state')) return result(res, 'denied');
      pending.used = true;
      const code = url.searchParams.get('code');
      if (!code || url.searchParams.has('error')) return result(res, 'denied');
      try {
        const profile = await (provider === 'tiktok' ? tiktokProfile(code) : facebookProfile(code));
        if (session.pending[provider] === pending && session.expires > Date.now()) session.connections[provider] = profile;
        return result(res, session.connections[provider] === profile ? 'success' : 'denied');
      } catch {
        return result(res, 'error');
      }
    }
    const asset = files.get(path) || (/^\/img\/m\d+l\d+\.svg$/.test(path) && [path.slice(1), 'image/svg+xml']);
    if (asset && ['GET', 'HEAD'].includes(req.method)) {
      const body = await readFile(new URL(asset[0], import.meta.url));
      return res.writeHead(200, {'Content-Type': asset[1] + '; charset=utf-8'}).end(req.method === 'HEAD' ? undefined : body);
    }
    return json(res, 404, {error: 'Not found'});
  } catch (error) {
    return json(res, error.code === 'ENOENT' ? 404 : 500, {error: 'Request failed'});
  }
});
server.listen(Number(env.PORT || 3000), env.HOST || '127.0.0.1', () => {
  console.log('Affiliate server ready for ' + origin);
});
