"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(
      () => setActive((active + 1) % testimonials.length),
      6000,
    );
    return () => clearTimeout(timer);
  }, [active, paused]);

  return (
    <section>
      <h2>Our track record</h2>
      <div
        style={{ display: "grid" }}
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        {testimonials.map((item, i) => (
          <motion.blockquote
            key={item.name}
            style={{ gridArea: "1 / 1" }}
            initial={false}
            animate={
              i === active
                ? { opacity: 1, x: 0, visibility: "visible" }
                : { opacity: 0, x: 30, transitionEnd: { visibility: "hidden" } }
            }
          >
            <p>“{item.text}”</p>
            <footer>
              <b>{item.name}</b>
              <br />
              {item.role}
            </footer>
          </motion.blockquote>
        ))}
      </div>
      <div className="row">
        {testimonials.map((item, i) => (
          <button
            key={item.name}
            className="chip"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            {item.name}
          </button>
        ))}
      </div>
    </section>
  );
}