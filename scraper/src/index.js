const { fetchWithCache } = require('./fetch');

async function main() {
  const html = await fetchWithCache('https://books.toscrape.com/catalogue/page-1.html', 'catalogue-page-1.html');
  console.log('Got HTML, length:', html.length);
}

main();