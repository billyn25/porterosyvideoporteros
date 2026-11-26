import {distanceKm, escapeHtml as e, townPath} from './utils.mjs';
import {textLink} from './components.mjs';

export function workCards(ctx, works) {
  return `<div class="work-grid">${works.map(work => {
    const town = ctx.towns.find(item => item.code === work.townCode);
    return `<article class="work-card" id="${e(work.id)}">
      <img src="${e(work.image)}" alt="${e(work.alt)}" width="${work.width}" height="${work.height}" loading="lazy" decoding="async">
      <div class="work-copy">
        <p class="work-status">${e(town.name)} · ${e(work.status)}</p>
        <h3>${e(work.title)}</h3>
        <p>${e(work.description)}</p>
        <h4>Qué conviene comprobar en vuestro portal</h4><p>${e(work.advice)}</p>
        ${textLink('Ver el trabajo en Instalación Videoportero',work.source)}
      </div></article>`;
  }).join('')}</div>`;
}

export function worksSection(ctx, works = [], {town, province} = {}) {
  if (!works.length) return '';
  const heading = town ? `Caso documentado en ${town.name}`
    : province ? `Casos de comunidades en ${province.name}` : 'Casos de porteros y videoporteros en comunidades';
  return `<section class="section section--white" id="trabajos"><div class="container">
    <h2>${e(heading)}</h2>
    <ul>${works.map(work => {
      const location = town || ctx.towns.find(item => item.code === work.townCode);
      return `<li>${town ? `<p>${e(work.description)}</p>` : ''}${textLink(`${location.name} · ${work.title}`, '/trabajos/#'+work.id)}</li>`;
    }).join('')}</ul></div></section>`;
}

export function nearbyCase(ctx, town, nearby) {
  if (!ctx.works || ctx.works.some(work => work.townCode === town.code)) return '';
  const neighbour = nearby.find(other => distanceKm(town,other) <= 20 && ctx.works.some(work => work.townCode === other.code));
  if (!neighbour) return '';
  return `<p class="container">${textLink(`Caso cercano en ${neighbour.name} · ${ctx.works.find(work=>work.townCode===neighbour.code).title}`,townPath(neighbour)+'#trabajos')}</p>`;
}
