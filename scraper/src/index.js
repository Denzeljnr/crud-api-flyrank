const fs = require('fs');
const { discoverBookUrls } = require('./discover');
const { extractBook } = require('./extract');
const { normalizeBook } = require('./normalize');
const { BookSchema } = require('./schema');

async function main() {
  const startTime = Date.now();
  const urls = await discoverBookUrls();

  // Intentionally add one broken URL to prove failure handling
  urls.push('https://books.toscrape.com/catalogue/this-page-does-not-exist/index.html');

  const validBooks = [];
  const errors = [];
  let failedPages = 0;

  for (let i = 0; i < urls.length; i++) {
    try {
      const raw = await extractBook(urls[i], 'https://books.toscrape.com/catalogue/page-1.html', i);
      const normalized = normalizeBook(raw);
      const result = BookSchema.safeParse(normalized);

      if (result.success) {
        validBooks.push(result.data);
      } else {
        errors.push({ url: urls[i], reason: result.error.message });
      }
    } catch (err) {
      console.log(`FAILED: ${urls[i]} - ${err.message}`);
      failedPages++;
    }
  }

  fs.writeFileSync('output/books.json', JSON.stringify(validBooks, null, 2));
  fs.writeFileSync('output/errors.json', JSON.stringify(errors, null, 2));

  const report = {
    start_time: new Date(startTime).toISOString(),
    duration_ms: Date.now() - startTime,
    pages_fetched: urls.length,
    valid_records: validBooks.length,
    invalid_records: errors.length,
    failed_pages: failedPages
  };
  fs.writeFileSync('output/run-report.json', JSON.stringify(report, null, 2));

  console.log(JSON.stringify(report, null, 2));
}

main();