const cheerio = require('cheerio');
const { fetchWithCache } = require('./fetch');

async function extractBook(bookUrl, sourcePage, index) {
  const cacheFilename = `book-${index}.html`;
  const html = await fetchWithCache(bookUrl, cacheFilename);
  const $ = cheerio.load(html);

  const product = $('div.product_main');

  const title = product.find('h1').text().trim();
  const priceText = product.find('p.price_color').text().trim();
  const availabilityText = product.find('p.availability').text().trim();

  const ratingClass = product.find('p.star-rating').attr('class') || '';
  const ratingText = ratingClass.replace('star-rating', '').trim();

  const descriptionEl = $('#product_description').next('p');
  const description = descriptionEl.length ? descriptionEl.text().trim() : null;

  return {
    title,
    product_url: bookUrl,
    price_text: priceText,
    availability_text: availabilityText,
    rating_text: ratingText,
    description,
    source_page: sourcePage,
    fetched_at: new Date().toISOString()
  };
}

module.exports = { extractBook };