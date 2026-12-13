"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { solutions, img } from "@/lib/data";
export default function Cards() {
  return (
    <div className="grid">
      {solutions.map((s) => (
        <motion.div key={s.slug} whileHover={{ y: -6 }}>
          <Link className="card" href={"/solutions/" + s.slug}>
            {s.image && <img src={img(s.image)} alt={s.name} loading="lazy" />}
            <h3>{s.name}</h3>
            <p>{s.text}</p>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
