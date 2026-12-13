"use client";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import SolarScene from "@/components/SolarScene";
import { expertise } from "@/lib/data";

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="hero">
        <SolarScene />
        <motion.div
          className="copy"
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.15 }}
        >
          <motion.h1 variants={item}>
            Switch over to solar energy. <span>Let’s light up your world.</span>
          </motion.h1>
          <motion.p variants={item}>
            Providing affordable and high-quality solar energy solutions while
            also developing new products using cutting-edge technology.
          </motion.p>
          <motion.div className="row" variants={item}>
            <Link className="btn" href="/about">
              Learn more
            </Link>
            <Link className="btn ghost" href="/contact">
              Hire us
            </Link>
          </motion.div>
          <motion.p className="stat" variants={item}>
            <b>~10,000</b>
            Solar home, off-grid and business systems deployed
          </motion.p>
        </motion.div>
      </div>
      <div className="ticker">
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy}>
            {expertise.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        ))}
      </div>
    </MotionConfig>
  );
}
