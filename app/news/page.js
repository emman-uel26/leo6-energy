const B = "https://leo6technologies.com.ng/wp/2024/02/02/";
const posts = [
  [
    "Solar Panel Wiring Diagram for Homes, RVs, and More",
    "solar-panel-wiring-diagram-for-homes-rvs-and-more/",
    "Planning and wiring a do-it-yourself solar setup.",
  ],
  [
    "12 Best Solar Design Software Tools for 2024",
    "12-best-solar-design-software-tools-for-2024/",
    "How design software helps solar businesses work accurately and cut costs.",
  ],
];
export default function N() {
  return (
    <section>
      <h1>News</h1>
      <div className="grid">
        {posts.map(([t, u, d]) => (
          <a className="card" key={u} href={B + u}>
            <h3>{t}</h3>
            <p>{d}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
