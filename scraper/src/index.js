const { discoverBookUrls } = require('./discover');
const { extractBook } = require('./extract');

async function main() {
  const urls = await discoverBookUrls();
  const records = [];

  for (let i = 0; i < urls.length; i++) {
    const record = await extractBook(urls[i], 'https://books.toscrape.com/catalogue/page-1.html', i);
    records.push(record);
    await new Promise(resolve => setTimeout(resolve, 500)); // politeness delay
  }

  console.log(`detail_pages=${records.length}`);
}

main();