import {contactForProvince} from './contact.mjs';
import {escapeHtml as e, esNumber} from './utils.mjs';

export function prepareJourneys({origins, routes, source}, towns, config) {
  const townsByCode = new Map(towns.map(town => [town.code, town]));
  const bases = origins.map(code => townsByCode.get(code));
  if (new Set(origins).size !== origins.length || bases.some(base => !base) ||
      config.contactAreas.some(area => !origins.includes(area.originCode))) {
    throw new Error('Revisa las bases de desplazamiento.');
  }
  for (const town of towns) {
    const entries = routes[town.code];
    if (entries?.length !== bases.length || entries.some(entry =>
      entry?.length !== 2 || entry.some(value => !Number.isFinite(value) || value < 0))) {
      throw new Error(`Rutas por carretera incompletas: ${town.name} (${town.code}).`);
    }
  }
  return {bases, routes, source};
}

export function journeySection(ctx, town) {
  if (!ctx.journeys) return '';
  const {bases, routes, source} = ctx.journeys;
  const assigned = contactForProvince(ctx.config, town.provinceSlug).originCode;
  const rows = bases.map((base, i) => ({base, estimate: routes[town.code][i]}));
  rows.sort((a, b) => Number(b.base.code === assigned) - Number(a.base.code === assigned));
  return `<section class="section section--white journey" id="desplazamiento"><div class="container">
    <h2>Distancia y tiempo de trayecto a ${e(town.name)}</h2>
    <dl class="journey-grid">${rows.map(({base, estimate: [km, minutes]}) => `<div class="journey-route${base.code === assigned ? ' journey-route--primary' : ''}">
      <dt>Desde ${e(base.name)}${base.code === assigned ? '<small>Salida habitual para esta zona</small>' : ''}</dt>
      <dd>${base.code === town.code ? 'Salida en el mismo municipio' : `<strong>${km < 1 ? 'Menos de 1' : esNumber(Math.round(km))} km</strong> <span>·</span> <strong>${minutes < 1 ? 'Menos de 1' : esNumber(minutes)} min</strong>`}</dd>
    </div>`).join('')}</dl>
    <p class="nearby-note">Trayectos orientativos en coche entre centros municipales. La dirección, el tráfico y la disponibilidad determinan la hora de la visita. Rutas calculadas con OSRM y datos de <a href="${e(source.attribution)}">© colaboradores de OpenStreetMap</a>.</p>
  </div></section>`;
}
