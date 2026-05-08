import { motion } from "framer-motion";
import { BrandMark } from "./BrandMark";

export function Preloader({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <motion.div
      className="preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
    >
      <BrandMark size="lg" />
      <div className="preloader-copy">
        <strong>TELONYX</strong>
        <span>подготовка интерфейса</span>
      </div>
    </motion.div>
  );
}
