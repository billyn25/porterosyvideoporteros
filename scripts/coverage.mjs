import {distanceKm} from './utils.mjs';

const coveragePolicy={minimumPopulation:5000,minimumPerProvince:8,maxDistanceKm:25};
const order=(a,b)=>(b.population||0)-(a.population||0)||a.code.localeCompare(b.code);
// Conserva las anclas municipales publicadas durante la consolidación de noviembre de 2026.
export function legacyCoverageGroups(towns){
  const groups=new Map();
  for(const slug of new Set(towns.map(t=>t.provinceSlug))){
    const members=towns.filter(t=>t.provinceSlug===slug).sort(order);
    const hubs=members.filter((t,i)=>t.population>=coveragePolicy.minimumPopulation||i<coveragePolicy.minimumPerProvince);
    for(const town of members)if(!hubs.includes(town)&&hubs.every(h=>distanceKm(town,h)>coveragePolicy.maxDistanceKm))hubs.push(town);
    for(const town of members){
      if(hubs.includes(town))continue;
      const hub=[...hubs].sort((a,b)=>distanceKm(town,a)-distanceKm(town,b)||order(a,b))[0];
      if(!groups.has(hub.code))groups.set(hub.code,[]);
      groups.get(hub.code).push(town);
    }
  }
  return groups;
}
