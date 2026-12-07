import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INSTAGRAM_POSTS } from './js/data.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = __dirname;
const PORT = Number(process.env.PORT) || 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

async function handleInstagramApi(res) {
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;

  if (!accessToken) {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ source: 'curated', posts: INSTAGRAM_POSTS }));
    return;
  }

  try {
    const fields = 'id,caption,media_url,permalink,thumbnail_url,timestamp,media_type';
    const url = `https://graph.instagram.com/me/media?fields=${fields}&limit=6&access_token=${encodeURIComponent(accessToken)}`;
    const apiRes = await fetch(url);
    if (!apiRes.ok) {
      throw new Error(`Instagram Graph API returned ${apiRes.status}`);
    }
    const payload = await apiRes.json();
    const livePosts = Array.isArray(payload.data)
      ? payload.data
          .filter((item) => item.media_url || item.thumbnail_url)
          .slice(0, 6)
          .map((item) => ({
            id: item.id,
            image: item.media_type === 'VIDEO' ? item.thumbnail_url || item.media_url : item.media_url,
            alt: item.caption ? item.caption.slice(0, 100) : 'Candies at Bandra Reclamation post',
            caption: item.caption || 'Fresh from Candies at Bandra Reclamation, Mumbai.',
            likes: '1,900+',
            comments: '50+',
            timestamp: item.timestamp
              ? new Date(item.timestamp).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                }).toUpperCase()
              : 'RECENT',
            permalink: item.permalink || 'https://www.instagram.com/candiescafe/?hl=en',
            tag: 'INSTAGRAM',
          }))
      : [];

    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(
      JSON.stringify({
        source: livePosts.length > 0 ? 'live' : 'curated',
        posts: livePosts.length > 0 ? livePosts : INSTAGRAM_POSTS,
      })
    );
  } catch {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ source: 'curated', posts: INSTAGRAM_POSTS }));
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
    let pathname = decodeURIComponent(reqUrl.pathname);

    if (pathname === '/api/instagram') {
      await handleInstagramApi(res);
      return;
    }

    if (pathname === '/' || pathname === '') {
      pathname = '/index.html';
    }

    const resolvedPath = path.resolve(ROOT_DIR, `.${pathname}`);
    if (!resolvedPath.startsWith(ROOT_DIR)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }

    const stat = await fs.stat(resolvedPath).catch(() => null);
    if (!stat || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    const ext = path.extname(resolvedPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const data = await fs.readFile(resolvedPath);

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
    });
    res.end(data);
  } catch {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal Server Error');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Candies static website running at http://localhost:${PORT}`);
});
