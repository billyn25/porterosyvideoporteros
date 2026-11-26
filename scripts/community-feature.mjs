import {escapeHtml as e,hash} from './utils.mjs';
import {textLink} from './components.mjs';

export const communityPanels=[
  {id:'tegui-sfera-new',name:'Tegui · Sfera New',image:'/assets/communities/tegui-sfera-new.webp',width:234,height:721,alt:'Placa exterior modular Sfera New con cámara y varias filas de pulsadores para un portal de viviendas',description:'Composición modular para organizar la llamada a las viviendas.',sourceUrl:'https://www.tegui.es/videoporteros/placas-exteriores/sfera-new',imageSourceUrl:'https://tegui-distel.com/cdn/shop/collections/Placas_sfera_new.png?v=1792140391&width=1200',credit:'Imagen de catálogo BTicino / Tegui publicada por Distel; detalle de la placa Sfera New.'},
  {id:'golmar-supra',name:'Golmar · Supra',image:'/assets/communities/golmar-supra.webp',width:760,height:902,alt:'Placa exterior Golmar Supra de un edificio con varias filas de pulsadores y tarjeteros iluminados',description:'Placa modular con pulsadores para identificar cada vivienda.',sourceUrl:'https://www.golmar.es/news/supra-the-door-panel-that-eclipses-all-expectations',imageSourceUrl:'https://www.golmar.es/media/202840/supra-web-2.png',credit:'Fotografía de producto de Golmar; detalle de la placa Supra.'}
];

const localCopy=[
  {title:'Instalación de videoporteros en comunidades',intro:'Si queréis renovar el portal, revisamos la placa, el cableado y los equipos de cada vivienda. Se puede valorar el paso de audio a vídeo, un lector de proximidad y el aprovechamiento de la instalación existente.',checks:['Contad las viviendas, locales y accesos que hay que atender.','Si hay una avería, indicad qué funciones se han perdido y a cuántos vecinos afecta.']},
  {title:'Reparación del videoportero de la comunidad',intro:'Cuando varios vecinos pierden la llamada, el audio o la imagen, interesa averiguar qué escalera o entrada comparten. Revisamos el grupo fónico, la alimentación y la distribución antes de valorar si conviene renovar el conjunto.',checks:['Indicad si la llamada y la apertura siguen funcionando.','Para sustituir la placa o poner vídeo, estudiamos cableado, terminales y accesos.']},
  {title:'Instalar o renovar el portero de la comunidad',intro:'Una reparación puntual puede devolver el servicio al portal. Si también queréis incorporar cámara, monitores o llaves de proximidad, revisamos qué puede conservarse y qué equipos necesita cada vivienda.',checks:['Concretad qué puertas debe abrir cada terminal o lector.','La puesta en servicio incluye comprobar la llamada, la conversación y la apertura.']}
];

export function communityFeature({town=null,province=null}={}){
  const seed=town?hash(town.code+':community'):province?hash(province.slug+':community'):0;
  const copy=localCopy[seed%localCopy.length];
  const panels=seed%2?[...communityPanels].reverse():communityPanels;
  return `<div class="community-feature" id="comunidades"><div class="community-copy"><p class="eyebrow">Comunidades de propietarios${town?` · ${e(town.name)}`:province?` · Provincia de ${e(province.name)}`:''}</p><h3>${e(town||province?copy.title:'Instalación y reparación en comunidades de vecinos')}</h3><p>${e(copy.intro)}</p><ul>${copy.checks.map(item=>`<li>${e(item)}</li>`).join('')}</ul>${textLink('Ver instalación y reparación en comunidades','/servicios/videoporteros-comunidades-vecinos/')}</div><div class="community-panels">${panels.map(p=>`<figure class="community-panel community-panel--${p.id}"><div class="community-panel-photo"><img src="${e(p.image)}" alt="${e(p.alt)}" width="${p.width}" height="${p.height}" loading="lazy" decoding="async"></div><figcaption><h4>${e(p.name)}</h4><p>${e(p.description)}</p></figcaption></figure>`).join('')}<p class="community-credit">Imágenes de catálogo de los fabricantes. Ejemplos de placas; la composición y compatibilidad se confirman para cada edificio. <a href="/fuentes/#placas-comunidades">Fuentes de las imágenes</a>.</p></div></div>`;
}
