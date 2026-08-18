const fs = require('fs');
const path = require('path');

const USER_AGENT = 'FlyRankInternshipA9/1.0 (+https://github.com/YOUR_USERNAME/crud-api-flyrank)';

async function fetchWithCache(url, cacheFilename) {
  const cachePath = path.join(__dirname, '..', 'cache', cacheFilename);

  if (fs.existsSync(cachePath)) {
    console.log(`CACHE HIT: ${cacheFilename}`);
    return fs.readFileSync(cachePath, 'utf-8');
  }

  console.log(`FETCH: ${url}`);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  const response = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT },
    signal: controller.signal
  });
  clearTimeout(timeout);

  if (response.status !== 200) {
    throw new Error(`Fetch failed for ${url}: status ${response.status}`);
  }

  const html = await response.text();
  fs.writeFileSync(cachePath, html);
  console.log(`Saved (${html.length} bytes)`);
  return html;
}

module.exports = { fetchWithCache, USER_AGENT };