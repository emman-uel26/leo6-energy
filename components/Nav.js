"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
const links = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/solutions", "Energy Solutions"],
  ["/news", "News"],
  ["/contact", "Contact Us"],
];
export default function Nav() {
  const [open, setOpen] = useState(false),
    path = usePathname();
  const items = links.map(([h, l]) => (
    <Link
      key={h}
      href={h}
      aria-current={path === h ? "page" : undefined}
      onClick={() => setOpen(false)}
    >
      {l}
    </Link>
  ));
  return (
    <header className="nav">
      <Link href="/" className="logo">
        Leo6 Energy<small>...providing energy access</small>
      </Link>
      <nav className="desk">{items}</nav>
      <button
        className="burger"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mob"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            {items}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
