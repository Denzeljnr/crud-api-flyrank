function normalizeBook(raw) {
  const priceMatch = raw.price_text.match(/[\d.]+/);
  const price_gbp = priceMatch ? parseFloat(priceMatch[0]) : NaN;

  return {
    ...raw,
    price_gbp
  };
}

module.exports = { normalizeBook };