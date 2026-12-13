import Link from "next/link";
import SolarScene from "@/components/SolarScene";
import Testimonials from "@/components/Testimonials";
import Cards from "@/components/Cards";
import { about, expertise, img, WA } from "@/lib/data";
const offers = [
  [
    "Residential Solar Solutions",
    "Get power that is steady, healthy, and noiseless that also will satisfy the energy and comfort requirements of your house, compound, or housing estates.",
  ],
  [
    "Commercial Solar Solutions",
    "Improve the efficiency of your company’s operations with energy solutions from Leo6 Energy that are dependable, affordable, and sustainable.",
  ],
  [
    "Solar Home Systems",
    "Small-scale, autonomous electricity supply system for households that are off-grid or have unreliable access to energy. It generates electricity from sunshine and stores it in a battery for the night or cloudy days.",
  ],
];
export default function Home() {
  return (
    <>
      <div className="hero">
        <SolarScene />
        <div className="copy">
          <h1>Switch over to solar energy. Let’s light up your world.</h1>
          <p>
            Providing affordable and high-quality solar energy solutions while
            also developing new products using cutting-edge technology.
          </p>
          <div className="row">
            <Link className="btn" href="/about">
              Learn more
            </Link>
            <Link className="btn ghost" href="/contact">
              Hire us
            </Link>
          </div>
        </div>
      </div>
      <section className="grid">
        {offers.map(([h, p]) => (
          <div key={h}>
            <h3>{h}</h3>
            <p>{p}</p>
          </div>
        ))}
      </section>
      <section className="split">
        <img src={img("2023/10/about-us.jpg")} alt="Leo6 Energy" />
        <div>
          <h2>About us</h2>
          <p>{about}</p>
          <Link className="btn" href="/about">
            Learn more
          </Link>
        </div>
      </section>
      <section className="split">
        <div>
          <h2>Running with SDG7</h2>
          <p>
            Sustainable Development Goal 7 (SDG7) calls for “affordable,
            reliable, sustainable and modern energy for all” by 2030. Its three
            core targets are the foundation for our work: ensure universal
            access to affordable, reliable and modern energy services.
          </p>
          <Link className="btn" href="/solutions">
            Learn more
          </Link>
        </div>
        <img src={img("2023/10/sdg7b-1.png")} alt="SDG7" />
      </section>
      <section>
        <h2>Energy solutions</h2>
        <Cards />
      </section>
      <section className="band">
        <h2>Make smart solar decisions and enjoy optimal benefits</h2>
        <p>
          Enjoy 24/7 uninterrupted power with top-quality and reliable solar
          solutions.
        </p>
        <a className="btn" href={WA}>
          Get quote and pricing now
        </a>
      </section>
      <Testimonials />
      <section>
        <h2>We’re experts in</h2>
        <ul className="list">
          {expertise.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
        <Link className="btn" href="/contact">
          Learn more
        </Link>
      </section>
    </>
  );
}
