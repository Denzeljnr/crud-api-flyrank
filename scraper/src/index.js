const { discoverBookUrls } = require('./discover');

async function main() {
  const urls = await discoverBookUrls();
  console.log('First URL:', urls[0]);
}

main();