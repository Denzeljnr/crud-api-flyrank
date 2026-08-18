## Target classification

- **Site:** Books to Scrape (books.toscrape.com) — an official practice sandbox built for learning scraping.
- **Scope:** first 3 catalogue pages only (~60 books).
- **Data collected:** book title, price, availability, rating, description, product URL.
- **robots.txt result:** [write exactly what you found — e.g. "no robots.txt restrictions found" or paste relevant lines]
- I will not reuse this code on another site without checking its rules and terms first.

## Run it

\`\`\`bash
cd scraper
npm install
node src/index.js
\`\`\`

## Record schema

(paste your Zod schema fields here as a table or code block)

## Politeness rules

- Identifying User-Agent on every request
- 8-second timeout per request
- 500ms minimum delay between real (non-cached) requests
- Status code checked before parsing
- Development reads from local cache, never re-hits the live site unnecessarily

## Sample run report

\`\`\`json
(paste one real output/run-report.json here)
\`\`\`

## Why no browser was needed

The book data is present directly in the server-rendered HTML — no JavaScript
rendering is required to see it, so a full browser (like Playwright) would only
add cost here without providing any data a plain HTTP request couldn't already get.

## Ethics note

This project only scrapes a sandbox built for practice. In general: prefer an
official API when one exists, never bypass logins/paywalls/blocks, and collect
only the data actually needed.