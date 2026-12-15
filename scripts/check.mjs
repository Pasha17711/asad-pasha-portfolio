import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
const html = await readFile('index.html', 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
assert.equal(ids.length, new Set(ids).size, 'Duplicate IDs');
assert.equal((html.match(/<h1\b/g) || []).length, 1, 'Exactly one h1');
for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
  if (href.startsWith('#')) assert(ids.includes(href.slice(1)), `Missing anchor ${href}`);
  else if (!/^(https:|mailto:)/.test(href)) await access(href);
}
assert((await readFile('Asad-Pasha-Chaudhry-Resume.pdf')).subarray(0, 5).toString() === '%PDF-', 'Resume is a PDF');
for (const text of ['Previous school pilot', 'no longer in active school use', '2,500+', 'Summer 2027', 'UC San Diego', 'C++']) assert(html.includes(text));
console.log('Passed: anchors, local links, unique IDs, h1, resume PDF, recruiting content.');
