import { motion } from "framer-motion";

export default function SectionHeading({ num, title, kicker }) {
  return (
    <motion.header
      className="heading-wrap"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="heading">
        <span className="heading-num">{num}</span>
        {title}
        <span className="heading-rule" aria-hidden="true" />
      </h2>
      {kicker && <p className="heading-kicker">{kicker}</p>}
    </motion.header>
  );
}
