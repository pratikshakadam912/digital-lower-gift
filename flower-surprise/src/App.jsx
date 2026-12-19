import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX, Heart, Sparkles } from "lucide-react";

function Rose({ x, y, scale = 1, rotate = 0, color = "#ec7895" }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M0 5 Q-5 45 0 100"
        stroke="#557c50"
        strokeWidth="3"
        fill="none"
      />
      <path d="M-2 48 Q-34 24 -35 48 Q-20 68 -2 48" fill="#719b69" />
      <path d="M0 68 Q28 39 34 58 Q20 78 0 68" fill="#507d50" />

      <g>
        <ellipse cx="0" cy="-12" rx="12" ry="17" fill={color} />
        <ellipse
          cx="-11"
          cy="-4"
          rx="12"
          ry="16"
          fill="#f69aab"
          transform="rotate(-35 -11 -4)"
        />
        <ellipse
          cx="11"
          cy="-4"
          rx="12"
          ry="16"
          fill="#c83e64"
          transform="rotate(35 11 -4)"
        />
        <ellipse cx="-8" cy="7" rx="12" ry="13" fill="#ed7590" />
        <ellipse cx="8" cy="7" rx="12" ry="13" fill="#db5878" />
        <path d="M-8 3 Q-9 -13 2 -15 Q14 -6 7 6 Q-1 14 -8 3" fill="#a92f53" />
        <path
          d="M-3 -5 Q2 -12 7 -5"
          fill="none"
          stroke="#ffb9c7"
          strokeWidth="2"
        />
      </g>
    </g>
  );
}

function FlowerBouquet() {
  return (
    <svg viewBox="0 0 360 350" className="w-full h-full overflow-visible">
      <defs>
        <radialGradient id="flowerGlow">
          <stop stopColor="#ef789a" stopOpacity=".35" />
          <stop offset="1" stopColor="#ef789a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wrap" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#f3d7d0" />
          <stop offset="1" stopColor="#95616c" />
        </linearGradient>
      </defs>

      <ellipse cx="180" cy="155" rx="160" ry="155" fill="url(#flowerGlow)" />

      <g className="flower-sway">
        <Rose x={105} y={105} scale={1} rotate={-12} />
        <Rose x={175} y={65} scale={1.2} rotate={5} color="#f18aa3" />
        <Rose x={250} y={105} scale={1} rotate={14} color="#d94e72" />
        <Rose x={75} y={165} scale={0.85} rotate={-15} />
        <Rose x={275} y={165} scale={0.85} rotate={15} />
        <Rose x={140} y={165} scale={0.95} rotate={-5} color="#e55c7d" />
        <Rose x={210} y={165} scale={0.95} rotate={8} />
      </g>

      <path
        d="M65 155 L180 325 L295 155 Q235 193 180 160 Q120 193 65 155"
        fill="url(#wrap)"
        stroke="#f5d8d5"
        strokeWidth="2"
      />
      <path
        d="M180 220 C120 180 115 255 180 252 C245 180 245 255 180 252"
        fill="#b86a7e"
        stroke="#f0b6c0"
        strokeWidth="2"
      />
      <path d="M180 250 L180 315" stroke="#f5d8d5" strokeWidth="3" />
    </svg>
  );
}

function GiftBox({ onClick }) {
  return (
    <motion.button
      onClick={onClick}
      aria-label="Unbox your present"
      whileHover={{ scale: 1.07, y: -7 }}
      whileTap={{ scale: 0.94 }}
      className="group relative mt-10 flex flex-col items-center cursor-pointer"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="relative h-36 w-40"
      >
        {/* Lid */}
        <div className="absolute left-[-5px] top-5 z-20 h-9 w-[170px] rounded-md border border-rose-200/30 bg-gradient-to-r from-rose-400 to-rose-700 shadow-[0_0_35px_#e8799650]">
          <div className="absolute left-[75px] top-[-19px] h-7 w-8 rounded-full border-[6px] border-rose-200" />
          <div className="absolute left-[95px] top-[-19px] h-7 w-8 rounded-full border-[6px] border-rose-200" />
        </div>

        {/* Box */}
        <div className="absolute bottom-0 left-2 h-24 w-36 overflow-hidden rounded-b-lg bg-gradient-to-br from-rose-400 via-rose-700 to-[#4e182b] shadow-[0_20px_45px_#e8799630]">
          <div className="absolute left-[62px] h-full w-10 bg-gradient-to-r from-amber-100 to-amber-300" />
          <div className="absolute left-0 top-10 h-5 w-full bg-amber-200/90" />
        </div>
      </motion.div>

      <span className="mt-5 text-[10px] tracking-[5px] text-rose-200/80 group-hover:text-rose-100">
        CLICK TO UNBOX
      </span>
      <span className="mt-2 text-xs text-white/30">
        Your surprise is waiting ♡
      </span>
    </motion.button>
  );
}

function Petals() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 18 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute top-[-30px] text-rose-300/70"
          style={{ left: `${(i * 23) % 100}%` }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, 35, -25, 10],
            rotate: [0, 180, 360],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 7 + (i % 5),
            delay: i * 0.5,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          ❀
        </motion.span>
      ))}
    </div>
  );
}

export default function App() {
  const [scene, setScene] = useState("intro");
  const [music, setMusic] = useState(false);
  const audio = useRef(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const toggleMusic = async () => {
    if (!audio.current) return;

    try {
      if (music) {
        audio.current.pause();
        setMusic(false);
      } else {
        await audio.current.play();
        setMusic(true);
      }
    } catch {
      setMusic(false);
    }
  };

  const openGift = async () => {
    setScene("opening");

    if (audio.current) {
      audio.current
        .play()
        .then(() => setMusic(true))
        .catch(() => {});
    }

    timer.current = setTimeout(() => {
      setScene("reveal");
    }, 2300);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050405] text-white selection:bg-rose-400/30">
      <audio ref={audio} src="/audio/soft-piano.mp3" loop />

      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_center,#26101955,transparent_65%)]" />

      {/* Music */}
      <button
        onClick={toggleMusic}
        className="fixed right-5 top-5 z-50 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-xs text-rose-100/70 backdrop-blur-xl transition hover:bg-white/10 cursor-pointer"
      >
        {music ? <Volume2 size={16} /> : <VolumeX size={16} />}
        {music ? "Music on" : "Music off"}
      </button>

      <AnimatePresence mode="wait">
        {/* INTRO */}
        {scene === "intro" && (
          <motion.section
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(12px)" }}
            transition={{ duration: 1 }}
            className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="flex flex-col items-center"
            >
              <div className="mb-8 flex items-center gap-3 text-[9px] tracking-[6px] text-rose-300/60">
                <span className="h-px w-8 bg-rose-300/40" />
                A LITTLE SURPRISE
                <span className="h-px w-8 bg-rose-300/40" />
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1.2 }}
                className="font-serif text-7xl font-light tracking-tight sm:text-8xl md:text-9xl"
              >
                Hi, <span className="italic text-rose-300">Raj...</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="mt-7 font-serif text-2xl font-light text-rose-100/80 sm:text-3xl"
              >
                I have a present for you.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.8, duration: 1 }}
                className="mt-4 text-xs tracking-wider text-white/40"
              >
                Something special is waiting inside...
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3.5, duration: 1 }}
              >
                <GiftBox onClick={openGift} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ delay: 4.5 }}
                className="absolute bottom-8 text-[8px] tracking-[5px] text-rose-100"
              >
                MADE WITH LOVE ♡
              </motion.div>
            </motion.div>
          </motion.section>
        )}

        {/* OPENING */}
        {scene === "opening" && (
          <motion.section
            key="opening"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#10050b]"
          >
            <motion.div
              initial={{ scale: 0.1, opacity: 0 }}
              animate={{ scale: 3, opacity: [0, 0.8, 0] }}
              transition={{ duration: 2.1 }}
              className="absolute h-52 w-52 rounded-full bg-rose-300 blur-[70px]"
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: [0, 1, 0], y: [20, 0, -20] }}
              transition={{ duration: 2 }}
              className="relative z-10 px-5 text-center font-serif text-3xl italic text-rose-100 sm:text-4xl"
            >
              A little something, just for you...
            </motion.div>

            <Sparkles className="absolute text-rose-200/60" size={30} />
          </motion.section>
        )}

        {/* FLOWER REVEAL */}
        {scene === "reveal" && (
          <motion.section
            key="reveal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#351521_0%,#150910_48%,#050405_85%)] px-5 py-16 text-center"
          >
            <Petals />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1.2 }}
              className="relative z-10 flex w-full flex-col items-center"
            >
              <div className="text-[9px] tracking-[6px] text-rose-300/70">
                A BOUQUET FOR YOU
              </div>

              <motion.div
                initial={{ scale: 0.2, rotate: -10, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{
                  delay: 0.3,
                  type: "spring",
                  stiffness: 65,
                  damping: 13,
                }}
                className="mt-3 w-[min(390px,90vw)]"
              >
                <FlowerBouquet />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="-mt-4 font-serif text-5xl font-light text-rose-100 sm:text-6xl"
              >
                Just for you <span className="text-rose-400">♡</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8 }}
                className="mt-4 max-w-sm text-xs leading-7 tracking-wide text-rose-100/50"
              >
                Some flowers to make your day a little brighter.
                <br />
                Because you deserve something beautiful.
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.3 }}
                className="mt-7 flex items-center gap-3 text-[10px] tracking-[2px] text-rose-300/70"
              >
                <Heart size={13} />
                A LITTLE GIFT FROM THE HEART
                <Heart size={13} />
              </motion.div>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
