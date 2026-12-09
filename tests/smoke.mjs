// Smoke test: loads index.html in Chromium, fills awkward input, and checks
// every generated output. Run: npm install && npm test
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const page_url = new URL('../index.html', import.meta.url).href;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await page.goto(page_url);

// Input with quotes, a backslash and an apostrophe must stay valid in Swift and TSX strings.
await page.fill('#app', `Jim's "Best" \\ App`);
await page.check('#providers input[value="Anthropic"]');
await page.fill('#otherData', 'Jim\'s notes');

const out = {};
for (const tab of ['swift', 'rn', 'policy', 'notes']) {
  await page.click(`#tab-${tab}`);
  out[tab] = await page.textContent('#pane pre');
}

assert.match(out.swift, /Text\(verbatim: "Allow Jim's \\"Best\\" \\\\ App to share data with OpenAI and Anthropic\?"\)/);
assert.match(out.swift, /if let policyURL = URL\(string:/);
assert.doesNotMatch(out.swift, /\)!/, 'no force-unwrapped URL');
assert.match(out.rn, /\{'Allow Jim\\'s "Best" \\\\ App to share data with OpenAI and Anthropic\?'\}/);
assert.doesNotMatch(out.rn, /multiSet|multiRemove/, 'AsyncStorage v3 has no multiSet/multiRemove');
assert.match(out.policy, /Anthropic privacy policy: https:\/\/www\.anthropic\.com\/legal\/privacy/);
assert.match(out.notes, /Jim's notes/, 'custom data items keep their capitalisation');
assert.equal(await page.textContent('#pvTitle'), `Allow Jim's "Best" \\ App to share data with OpenAI and Anthropic?`);
assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
assert.deepEqual(errors, []);

await browser.close();
console.log('smoke test passed');
