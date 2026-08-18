const cheerio = require('cheerio');
const { fetchWithCache } = require('./fetch');

async function discoverBookUrls() {
  const allUrls = new Set();
  let pageUrl = 'https://books.toscrape.com/catalogue/page-1.html';
  let pageNum = 1;

  while (pageUrl) {
    const cacheFilename = `catalogue-page-${pageNum}.html`;
    const html = await fetchWithCache(pageUrl, cacheFilename);
    const $ = cheerio.load(html);

    $('article.product_pod h3 a').each((i, el) => {
      const href = $(el).attr('href');
      const absoluteUrl = new URL(href, pageUrl).href;
      allUrls.add(absoluteUrl);
    });

    const nextLink = $('li.next a').attr('href');
    if (nextLink && pageNum < 3) {
      pageUrl = new URL(nextLink, pageUrl).href;
      pageNum++;
      await new Promise(resolve => setTimeout(resolve, 500)); // politeness delay
    } else {
      pageUrl = null;
    }
  }

  console.log(`catalogue_pages=${pageNum}`);
  console.log(`discovered=${allUrls.size}`);
  console.log(`unique_urls=${allUrls.size}`);
  return Array.from(allUrls);
}

module.exports = { discoverBookUrls };