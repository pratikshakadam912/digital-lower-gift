import { motion } from "framer-motion";

export default function GiftBox({ onOpen, isOpening = false }) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      disabled={isOpening}
      whileHover={!isOpening ? { scale: 1.06, y: -5 } : {}}
      whileTap={!isOpening ? { scale: 0.96 } : {}}
      className="group flex flex-col items-center gap-7 cursor-pointer disabled:cursor-not-allowed"
      aria-label="Open your gift"
    >
      <div className="relative h-56 w-64">
        {/* Gift glow */}
        <motion.div
          animate={
            isOpening
              ? { scale: 2, opacity: 0 }
              : {
                  scale: [1, 1.15, 1],
                  opacity: [0.5, 0.8, 0.5],
                }
          }
          transition={{
            duration: 1.8,
            repeat: isOpening ? 0 : Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-8 rounded-full bg-pink-500/20 blur-3xl"
        />

        {/* Box body */}
        <div className="absolute bottom-5 left-8 right-8 h-32 overflow-hidden rounded-xl border border-pink-200/40 bg-gradient-to-br from-pink-400 to-rose-700 shadow-2xl shadow-pink-900/40">
          <div className="absolute left-1/2 h-full w-7 -translate-x-1/2 bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-300" />

          <div className="absolute inset-x-0 top-0 h-3 bg-white/15" />
        </div>

        {/* Gift lid */}
        <motion.div
          animate={
            isOpening
              ? {
                  y: -100,
                  rotate: -18,
                  opacity: 0,
                }
              : {
                  y: 0,
                  rotate: 0,
                  opacity: 1,
                }
          }
          transition={{
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="absolute left-5 right-5 top-14 z-10 h-12 rounded-lg border border-pink-100/40 bg-gradient-to-r from-rose-500 via-pink-400 to-rose-600 shadow-xl"
        >
          <div className="absolute left-1/2 h-full w-7 -translate-x-1/2 bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-300" />
        </motion.div>

        {/* Gift bow */}
        <motion.div
          animate={
            isOpening
              ? {
                  y: -120,
                  opacity: 0,
                  rotate: -20,
                }
              : {
                  y: 0,
                  opacity: 1,
                  rotate: 0,
                }
          }
          transition={{
            duration: 0.7,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-1 z-20 -translate-x-1/2"
        >
          <div className="relative">
            <div className="absolute -left-9 top-1 h-9 w-12 -rotate-12 rounded-full border-4 border-amber-200 bg-rose-500" />

            <div className="absolute left-0 top-1 h-9 w-12 rotate-12 rounded-full border-4 border-amber-200 bg-rose-500" />

            <div className="relative z-10 h-6 w-6 rounded-full border-2 border-amber-100 bg-amber-300" />
          </div>
        </motion.div>
      </div>

      {/* Gift label */}
      <motion.span
        animate={isOpening ? { opacity: 0, y: 10 } : { opacity: 1, y: 0 }}
        className="text-sm tracking-[0.3em] text-pink-100/80 transition-colors group-hover:text-white"
      >
        UNBOX YOUR PRESENT ♡
      </motion.span>
    </motion.button>
  );
}
