const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const SESSION_TTL_MS = 30 * 60 * 1000;

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const carts = new Map();
const clients = new Set();
let lastStateVersion = Date.now();

function loadItemStock() {
  try {
    const raw = fs.readFileSync(path.join(ROOT, 'data', 'items.js'), 'utf8');
    const json = raw.replace(/^\s*window\.SHOP_ITEMS\s*=\s*/, '').replace(/;\s*$/, '');
    const items = JSON.parse(json);
    return new Map(items.map(item => [item.id, Number(item.stock || 1)]));
  } catch (error) {
    console.warn('Could not read item stock. Falling back to stock of 1 per item.', error.message);
    return new Map();
  }
}

const itemStock = loadItemStock();

function safeSessionId(id) {
  return String(id || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
}

function getCart(sessionId) {
  const cleanId = safeSessionId(sessionId);
  if (!cleanId) return null;
  if (!carts.has(cleanId)) {
    carts.set(cleanId, { items: {}, lastSeen: Date.now() });
  }
  const cart = carts.get(cleanId);
  cart.lastSeen = Date.now();
  return cart;
}

function findOwner(itemId) {
  for (const [sessionId, cart] of carts.entries()) {
    if (cart.items[itemId]) return sessionId;
  }
  return null;
}

function reservedStock() {
  const reserved = {};
  for (const cart of carts.values()) {
    for (const [itemId, qty] of Object.entries(cart.items)) {
      reserved[itemId] = (reserved[itemId] || 0) + Number(qty || 0);
    }
  }
  return reserved;
}

function stateFor(sessionId) {
  const cart = getCart(sessionId);
  return {
    ok: true,
    live: true,
    version: lastStateVersion,
    reserved: reservedStock(),
    cart: cart ? cart.items : {},
    activeBaskets: carts.size
  };
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 1e6) req.destroy();
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
    req.on('error', reject);
  });
}

function broadcast() {
  lastStateVersion = Date.now();
  cleanupOldSessions(false);
  for (const client of [...clients]) {
    try {
      client.res.write(`event: state\ndata: ${JSON.stringify(stateFor(client.sessionId))}\n\n`);
    } catch (error) {
      clients.delete(client);
    }
  }
}

function cleanupOldSessions(shouldBroadcast = true) {
  const cutoff = Date.now() - SESSION_TTL_MS;
  let changed = false;
  for (const [sessionId, cart] of carts.entries()) {
    if (cart.lastSeen < cutoff) {
      carts.delete(sessionId);
      changed = true;
    }
  }
  if (changed && shouldBroadcast) broadcast();
}

setInterval(cleanupOldSessions, 60 * 1000);

async function handleApi(req, res, url) {
  if (req.method === 'GET' && url.pathname === '/api/state') {
    return sendJson(res, 200, stateFor(url.searchParams.get('sessionId')));
  }

  if (req.method === 'POST' && url.pathname === '/api/cart') {
    let body;
    try {
      body = await readBody(req);
    } catch (error) {
      return sendJson(res, 400, { ok: false, message: 'Invalid JSON.' });
    }

    const sessionId = safeSessionId(body.sessionId);
    const itemId = String(body.itemId || '');
    const action = String(body.action || '');
    const delta = Number(body.delta || 0);
    const cart = getCart(sessionId);
    if (!cart) return sendJson(res, 400, { ok: false, message: 'Missing session.' });

    if (action === 'empty') {
      cart.items = {};
      broadcast();
      return sendJson(res, 200, stateFor(sessionId));
    }

    if (!itemId) return sendJson(res, 400, { ok: false, message: 'Missing item.' });

    const owner = findOwner(itemId);
    if (owner && owner !== sessionId) {
      return sendJson(res, 409, { ...stateFor(sessionId), ok: false, message: 'That item is already in another basket.' });
    }

    const maxStock = itemStock.get(itemId) || 1;

    if (action === 'add') {
      cart.items[itemId] = Math.min((cart.items[itemId] || 0) + 1, maxStock);
    } else if (action === 'change') {
      const nextQty = Math.min((cart.items[itemId] || 0) + delta, maxStock);
      if (nextQty <= 0) delete cart.items[itemId];
      else cart.items[itemId] = nextQty;
    } else {
      return sendJson(res, 400, { ok: false, message: 'Unknown cart action.' });
    }

    broadcast();
    return sendJson(res, 200, stateFor(sessionId));
  }

  if (req.method === 'POST' && url.pathname === '/api/heartbeat') {
    let body = {};
    try { body = await readBody(req); } catch {}
    getCart(body.sessionId);
    return sendJson(res, 200, stateFor(body.sessionId));
  }

  return false;
}

function handleEvents(req, res, url) {
  const sessionId = safeSessionId(url.searchParams.get('sessionId'));
  getCart(sessionId);
  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    'Connection': 'keep-alive',
    'X-Accel-Buffering': 'no'
  });
  const client = { sessionId, res };
  clients.add(client);
  res.write(`event: state\ndata: ${JSON.stringify(stateFor(sessionId))}\n\n`);
  const ping = setInterval(() => {
    getCart(sessionId);
    try { res.write(`event: ping\ndata: ${Date.now()}\n\n`); } catch { clients.delete(client); }
  }, 15000);
  req.on('close', () => {
    clearInterval(ping);
    clients.delete(client);
  });
}

function serveStatic(req, res, url) {
  let pathname = decodeURIComponent(url.pathname);
  if (pathname === '/') pathname = '/index.html';
  const filePath = path.normalize(path.join(ROOT, pathname));
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }
  fs.stat(filePath, (error, stats) => {
    if (error || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not found');
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': mimeTypes[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' ? 'no-store' : 'public, max-age=120'
    });
    fs.createReadStream(filePath).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (url.pathname === '/events') return handleEvents(req, res, url);
  if (url.pathname.startsWith('/api/')) {
    const handled = await handleApi(req, res, url);
    if (handled === false) sendJson(res, 404, { ok: false, message: 'API route not found.' });
    return;
  }
  serveStatic(req, res, url);
});

server.listen(PORT, () => {
  console.log(`The Rusty Dragon Market is running at http://localhost:${PORT}`);
  console.log('Players on the same Wi-Fi can use your computer IP instead of localhost.');
});
