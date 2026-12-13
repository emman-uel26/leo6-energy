"use client";
import { motion, MotionConfig } from "framer-motion";
export default function T({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}
