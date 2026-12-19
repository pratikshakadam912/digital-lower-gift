import { motion } from "framer-motion";
import { Gift } from "lucide-react";

export default function GiftBox({ onOpen }) {
  return (
    <motion.button
      className="gift-container"
      onClick={onOpen}
      whileHover={{ scale: 1.06, y: -5 }}
      whileTap={{ scale: 0.96 }}
      aria-label="Open your gift"
    >
      <motion.div
        className="gift-illustration"
        animate={{ y: [0, -9, 0], rotate: [-1, 1, -1] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="gift-shadow" />

        <div className="gift-body">
          <div className="gift-ribbon-vertical" />
          <div className="gift-ribbon-horizontal" />
        </div>

        <div className="gift-lid">
          <div className="gift-lid-ribbon" />
        </div>

        <div className="gift-bow">
          <span className="bow-loop bow-left" />
          <span className="bow-loop bow-right" />
          <span className="bow-center" />
        </div>

        <div className="gift-glow" />
      </motion.div>

      <div className="gift-label">
        <Gift size={15} />
        <span>OPEN YOUR PRESENT</span>
      </div>

      <p className="gift-hint">Click to unwrap your surprise</p>
    </motion.button>
  );
}
