import { motion } from "framer-motion";

export default function SectionHeading({ num, title }) {
  return (
    <motion.h2
      className="heading"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6 }}
    >
      <span className="heading-num">{num}</span> {title}
      <span className="heading-rule" />
    </motion.h2>
  );
}
