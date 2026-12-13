"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { testimonials as t } from "@/lib/data";
export default function Testimonials() {
  const [i, setI] = useState(0),
    q = t[i];
  return (
    <section>
      <h2>Our track record</h2>
      <AnimatePresence mode="wait">
        <motion.blockquote
          key={i}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
        >
          <p>“{q.text}”</p>
          <footer>
            <b>{q.name}</b>
            <br />
            {q.role}
          </footer>
        </motion.blockquote>
      </AnimatePresence>
      <div className="row">
        {t.map((x, n) => (
          <button
            key={x.name}
            className="chip"
            aria-pressed={n === i}
            onClick={() => setI(n)}
          >
            {x.name}
          </button>
        ))}
      </div>
    </section>
  );
}
