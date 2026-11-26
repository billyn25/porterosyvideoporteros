import {escapeHtml as e, townPath} from './utils.mjs';
import {textLink} from './components.mjs';

export function workCards(ctx, works, {gallery = false} = {}) {
  const townsByCode = new Map(ctx.towns.map(town => [town.code, town]));
  return `<div class="work-grid">${works.map(work => {
    const town = townsByCode.get(work.townCode);
    return `<article class="work-card"${gallery ? ` id="${e(work.id)}"` : ''}>
      <img src="${e(work.image)}" alt="${e(work.alt)}" width="${work.width}" height="${work.height}" loading="lazy" decoding="async">
      <div class="work-copy">
        <p class="work-status">${e(work.status)} · ${e(town.name)}</p>
        <h3>${e(work.title)}</h3>
        <p>${e(work.description)}</p>
        ${gallery ? textLink(`Servicio en ${town.name}`, townPath(town)) : textLink('Ver trabajo', `/trabajos/#${work.id}`)}
      </div>
    </article>`;
  }).join('')}</div>`;
}

export function worksSection(ctx, works = [], {town, province} = {}) {
  if (!works.length) return '';
  const heading = town ? `Videoporteros y porteros en ${town.name}: trabajos y visitas documentados`
    : province ? `Trabajos y visitas en ${province.name}` : 'Instalaciones y reparaciones en comunidades';
  return `<section class="section section--white" id="trabajos"><div class="container">
    <h2>${e(heading)}</h2>
    ${workCards(ctx, works)}
    <div class="actions">${textLink('Ver la galería de trabajos', '/trabajos/')}</div>
  </div></section>`;
}
