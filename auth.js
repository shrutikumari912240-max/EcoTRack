// Token sessions, login throttling and role-based authorisation middleware.
const crypto = require('crypto'), { PASSWORD, ROLES, SESSION_TTL } = require('./config');
const sessions = new Map(), fails = new Map();
const safeEq = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };

function login(req, res) {
  const ip = req.ip, f = fails.get(ip) || { n: 0, t: Date.now() };
  if (Date.now() - f.t > 60000) { f.n = 0; f.t = Date.now(); }
  if (f.n >= 8) return res.status(429).json({ error: 'Too many attempts. Wait a minute.' });
  const { role, password } = req.body || {};
  if (!ROLES.includes(role) || !safeEq(password ?? '', PASSWORD)) { f.n++; fails.set(ip, f); return res.status(401).json({ error: 'Invalid credentials' }); }
  fails.delete(ip);
  const token = crypto.randomBytes(24).toString('hex');
  sessions.set(token, { role, exp: Date.now() + SESSION_TTL });
  res.json({ token, role });
}
function auth(req, res, next) {
  const s = sessions.get((req.headers.authorization || '').replace('Bearer ', ''));
  if (!s || s.exp < Date.now()) return res.status(401).json({ error: 'Login required' });
  req.user = s; next();
}
const adminOnly = (req, res, next) => (req.user.role === 'Admin' ? next() : res.status(403).json({ error: 'Admin permission required' }));
module.exports = { login, auth, adminOnly };
