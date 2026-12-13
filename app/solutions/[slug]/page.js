import { notFound } from "next/navigation";
import { solutions, img, WA } from "@/lib/data";
export const generateStaticParams = () =>
  solutions.map(({ slug }) => ({ slug }));
export default async function P({ params }) {
  const { slug } = await params,
    s = solutions.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <section className="split">
      <div>
        <h1>{s.name}</h1>
        <p>{s.text}</p>
        <a className="btn" href={WA}>
          Ask about this on WhatsApp
        </a>
      </div>
      {s.image && <img src={img(s.image)} alt={s.name} />}
    </section>
  );
}
