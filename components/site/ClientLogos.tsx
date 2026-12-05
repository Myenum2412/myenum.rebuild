/* real customers whose logos the client already shows (public/trusted-clients-web), on white tiles */
const CLIENTS: [string, string][] = [
  ["Freezing-solutions", "Freezing Solutions"],
  ["BDS-hanslooms", "BDS Handlooms"],
  ["hallmark-events", "Hallmark Events"],
  ["oasis-aquatic-center", "Oasis Aquatic Center"],
  ["Visthara-studios-events", "Visthara Studios and Events"],
  ["Yuktah", "Yuktah Institute of Career Development"],
  ["Ram-Builders", "Ram Builders"],
  ["sky-turf", "Sky Turf"],
  ["aura-fitness", "Aura Fitness"],
  ["vignesh", "Vignesh"],
];

export function ClientTiles({ count = CLIENTS.length }: { count?: number }) {
  return (
    <ul className="bn-logos">
      {CLIENTS.slice(0, count).map(([f, n]) => <li key={f}><img src={`/trusted-clients-web/${f}.webp`} alt={n} loading="lazy" decoding="async" /></li>)}
    </ul>
  );
}
