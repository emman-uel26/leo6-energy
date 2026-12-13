import Link from "next/link";
import { about, img } from "@/lib/data";
export default function About() {
  return (
    <>
      <section className="split">
        <div>
          <h1>Our story</h1>
          <p>{about}</p>
          <p>
            We deploy renewable energy technologies to provide off-grid energy
            solutions to tackle the poor energy supply and shortage in Nigeria
            while also providing energy access to communities that are
            completely disconnected from the grid.
          </p>
          <p>
            Our goal is to ensure sustainable development for communities and
            industries through deployment of renewable energy products that
            positively impact lives, enable and create economic growth.
          </p>
          <p>
            We started off as an ICT company and was later registered with the
            Corporate Affairs Commission as a limited liability company in
            December 2008. Later, we ventured into renewable energy and had made
            great impact in providing energy access and developing cutting edge
            solutions.
          </p>
        </div>
        <img
          src={img(
            "2023/12/african-american-technician-check-maintenance-solar-panels-black-woman-engineer-solar-station-african-american-211456239-edited.webp",
          )}
          alt="Technician checking solar panels"
        />
      </section>
      <section className="band">
        <h2>We have done it before, we can do it for you</h2>
        <p>
          Leo6 Energy has deployed about 10,000 Solar Home Systems, Off-Grid
          Solar Systems and Business Solutions to residential, commercial and
          industrial clients.
        </p>
        <p>
          We pride ourselves in delivering clean, affordable and quality
          solutions that can stand the test of time with verifiable clientele.
          Let us do it for you too.
        </p>
        <Link className="btn" href="/contact">
          Let’s talk
        </Link>
      </section>
      <section className="grid">
        {["Super Efficient", "Trust & Integrity", "Highly Skilled"].map((x) => (
          <h3 key={x}>{x}</h3>
        ))}
      </section>
    </>
  );
}
