import { motion } from "framer-motion";

type BrandMarkProps = {
  size?: "sm" | "md" | "lg";
};

// Фирменный знак TelOnyx в стиле прошлой версии:
// строгая рамка, символ-клинок, минимум деталей, максимум характера.
export function BrandMark({ size = "md" }: BrandMarkProps) {
  return (
    <motion.div
      className={`brand-mark brand-mark-${size}`}
      whileHover={{ rotate: -3, scale: 1.035 }}
      whileTap={{ scale: 0.96 }}
      aria-hidden="true"
    >
      <span className="brand-glyph">刀</span>
      <span className="brand-slash" />
    </motion.div>
  );
}
