'use strict';
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.disable('x-powered-by');

// Security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Public Firebase Web App config (client-safe identifiers; access enforced by firestore.rules)
app.get('/api/firebase-config', (req, res) => {
  const cfgPath = path.join(__dirname, 'firebase-applet-config.json');
  try {
    const raw = fs.readFileSync(cfgPath, 'utf8');
    const parsed = JSON.parse(raw);
    res.json({
      apiKey: parsed.apiKey,
      authDomain: parsed.authDomain,
      projectId: parsed.projectId,
      storageBucket: parsed.storageBucket,
      messagingSenderId: parsed.messagingSenderId,
      appId: parsed.appId,
      firestoreDatabaseId: parsed.firestoreDatabaseId || 'arya-solar-db'
    });
  } catch (err) {
    res.status(503).json({ error: 'Firebase configuration unavailable' });
  }
});

app.get('/healthz', (req, res) => {
  res.json({ status: 'ok', service: 'arya-enterprises-solar' });
});

// Block direct download of server/config internals
app.use((req, res, next) => {
  const blocked = ['/server.js', '/package.json', '/package-lock.json', '/firestore.rules', '/.firebaserc', '/firebase-applet-config.json', '/firebase-blueprint.json'];
  if (blocked.includes(req.path)) return res.status(404).end();
  next();
});

app.use(express.static(__dirname, {
  extensions: ['html'],
  maxAge: '1h',
  setHeaders(res, filePath) {
    if (filePath.endsWith('.html') || filePath.endsWith('.js') || filePath.endsWith('.css')) {
      res.setHeader('Cache-Control', 'no-cache');
    }
  }
}));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Arya Enterprises Solar running at http://localhost:${PORT}`);
});
