import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {legacyCoverageGroups} from '../scripts/coverage.mjs';
import {prepareJourneys} from '../scripts/journeys.mjs';
import {nearbyTowns,townPath} from '../scripts/utils.mjs';

const readFile = name => fs.readFileSync(new URL(`../${name}`,import.meta.url),'utf8');
const read = name => JSON.parse(readFile(name));
const origin = 'https://instalacionvideoporterourgente.com';
const towns = read('data/municipalities.json');
const routes = read('data/journeys.json');
const townHtml = town => readFile(`dist${townPath(town)}index.html`);

test('every municipality is searchable and has its own canonical, sitemap entry and two driving estimates', () => {
  const search = new Map(read('dist/search-index.json').map(town => [town.url,town]));
  const journeys = prepareJourneys(routes,towns,read('data/site.json'));
  const sitemaps = new Map([...new Set(towns.map(town => town.provinceSlug))]
    .map(slug => [slug,new Set([...readFile(`dist/sitemap-${slug}.xml`).matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]))]));
  assert.equal(search.size,towns.length);
  for (const town of towns) {
    const route = townPath(town);
    const html = townHtml(town);
    assert.equal(search.get(route)?.name,town.name);
    assert.ok(sitemaps.get(town.provinceSlug).has(origin+route));
    assert.ok(html.includes(`rel="canonical" href="${origin+route}"`));
    assert.ok(html.includes('Desde Bilbao'));
    assert.ok(html.includes('Desde San Sebastián de los Reyes'));
    for (const [i,base] of journeys.bases.entries()) {
      const [km,minutes] = journeys.routes[town.code][i];
      assert.ok(town.code === base.code || km > 0 || minutes > 0,town.code);
    }
  }
});

test('nearby towns link directly and old coverage anchors still reach recovered pages', () => {
  const groups = legacyCoverageGroups(towns);
  for (const [hubCode, members] of groups) {
    const hub = towns.find(town => town.code===hubCode);
    const html = townHtml(hub);
    for (const town of members) assert.ok(html.includes(`id="cobertura-${town.slug}" href="${townPath(town)}"`),town.code);
  }
  const town = towns.find(item=>item.code==='28134');
  const html = townHtml(town);
  const nearby = html.slice(html.indexOf('id="cercanos"'),html.indexOf('</main>'));
  for (const neighbour of nearbyTowns(town,towns)) assert.ok(nearby.includes(`href="${townPath(neighbour)}"`));
  assert.ok(nearby.includes('Distancias en línea recta'));
  assert.match(html, /journey-route--primary"[^>]*>\s*<dt>Desde San Sebastián de los Reyes/);
});
