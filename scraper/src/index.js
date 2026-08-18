const fs = require('fs');
const { discoverBookUrls } = require('./discover');
const { extractBook } = require('./extract');
const { normalizeBook } = require('./normalize');
const { BookSchema } = require('./schema');

async function main() {
  const urls = await discoverBookUrls();
  const validBooks = [];
  const errors = [];

  for (let i = 0; i < urls.length; i++) {
    const raw = await extractBook(urls[i], 'https://books.toscrape.com/catalogue/page-1.html', i);
    const normalized = normalizeBook(raw);
    const result = BookSchema.safeParse(normalized);

    if (result.success) {
      validBooks.push(result.data);
    } else {
      errors.push({ url: urls[i], reason: result.error.message });
    }
  }

  fs.writeFileSync('output/books.json', JSON.stringify(validBooks, null, 2));
  fs.writeFileSync('output/errors.json', JSON.stringify(errors, null, 2));

  console.log(`Valid: ${validBooks.length}, Errors: ${errors.length}`);
}

main();