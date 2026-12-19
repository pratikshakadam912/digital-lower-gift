import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX, Sparkles } from "lucide-react";
import "./App.css";

function Rose({ x, y, scale = 1, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M0 5 C-5 35 -9 58 -4 85"
        stroke="#496D4B"
        strokeWidth="3"
        fill="none"
      />
      <path
        d="M-3 48 Q-35 22 -38 51 Q-22 68 -3 48"
        fill="#648D61"
        stroke="#385D43"
        strokeWidth="1.5"
      />
      <path
        d="M-4 62 Q23 34 32 55 Q18 75 -4 62"
        fill="#789C68"
        stroke="#385D43"
        strokeWidth="1.5"
      />

      <g transform="translate(0 -8)">
        <ellipse cx="0" cy="-13" rx="13" ry="18" fill="#E85C79" />
        <ellipse
          cx="-12"
          cy="-3"
          rx="12"
          ry="17"
          fill="#F27B91"
          transform="rotate(-35 -12 -3)"
        />
        <ellipse
          cx="12"
          cy="-3"
          rx="12"
          ry="17"
          fill="#D83F65"
          transform="rotate(35 12 -3)"
        />
        <ellipse
          cx="-8"
          cy="8"
          rx="12"
          ry="14"
          fill="#F58DA0"
          transform="rotate(-30 -8 8)"
        />
        <ellipse
          cx="8"
          cy="8"
          rx="12"
          ry="14"
          fill="#EA6782"
          transform="rotate(30 8 8)"
        />
        <path
          d="M-8 5 Q-12 -10 0 -15 Q13 -8 7 5 Q0 14 -8 5"
          fill="#B72F52"
          stroke="#F7A1AD"
          strokeWidth="1.5"
        />
        <path
          d="M-3 -3 Q0 -10 5 -5"
          fill="none"
          stroke="#FFB3BD"
          strokeWidth="2"
        />
      </g>
    </g>
  );
}

function Bouquet() {
  return (
    <svg
      viewBox="0 0 340 330"
      className="bouquet-svg"
      role="img"
      aria-label="A beautiful bouquet of pink and red roses"
    >
      <defs>
        <radialGradient id="roseGlow">
          <stop stopColor="#F77C9B" stopOpacity=".45" />
          <stop offset="1" stopColor="#F77C9B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#E9C6C5" />
          <stop offset="1" stopColor="#9C747C" />
        </linearGradient>
      </defs>

      <ellipse cx="170" cy="150" rx="145" ry="135" fill="url(#roseGlow)" />

      <g className="flower-heads">
        <Rose x={105} y={92} scale={1.05} rotate={-12} />
        <Rose x={165} y={62} scale={1.2} rotate={8} />
        <Rose x={230} y={93} scale={1.1} rotate={15} />
        <Rose x={72} y={143} scale={0.85} rotate={-18} />
        <Rose x={265} y={147} scale={0.9} rotate={20} />
        <Rose x={140} y={140} scale={1} rotate={-5} />
        <Rose x={202} y={148} scale={0.95} rotate={12} />
      </g>

      <g className="wrapping">
        <path
          d="M65 150 L170 305 L275 150 L230 176 L170 145 L110 176 Z"
          fill="url(#paper)"
          stroke="#E9C6C5"
          strokeWidth="2"
        />
        <path
          d="M65 150 Q115 188 170 145 Q225 188 275 150"
          fill="none"
          stroke="#F7D9D8"
          strokeWidth="3"
        />
        <path
          d="M170 220 L170 305"
          stroke="#F4D4D3"
          strokeWidth="2"
          opacity=".5"
        />
        <path
          d="M170 244 C125 220 120 250 170 255 C220 220 220 250 170 255"
          fill="#A65B72"
          stroke="#E6A5AF"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}

function GiftBox({ onOpen }) {
  return (
    <motion.button
      className="gift-button"
      onClick={onOpen}
      whileHover={{ scale: 1.06, y: -5 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Open your present"
    >
      <div className="gift">
        <div className="gift-lid">
          <div className="gift-bow" />
        </div>
        <div className="gift-body">
          <div className="gift-ribbon" />
        </div>
      </div>
      <span className="gift-caption">OPEN YOUR PRESENT</span>
    </motion.button>
  );
}

function App() {
  const [scene, setScene] = useState("intro");
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (musicOn) {
      audio.pause();
      setMusicOn(false);
    } else {
      try {
        await audio.play();
        setMusicOn(true);
      } catch {
        setMusicOn(false);
      }
    }
  };

  const openGift = () => {
    setScene("opening");

    const audio = audioRef.current;
    if (audio && !musicOn) {
      audio
        .play()
        .then(() => setMusicOn(true))
        .catch(() => {});
    }

    setTimeout(() => setScene("reveal"), 1900);
  };

  return (
    <main className="app">
      <audio ref={audioRef} src="/audio/soft-piano.mp3" loop preload="auto" />

      <button
        className="music-control"
        onClick={toggleMusic}
        aria-label={musicOn ? "Mute music" : "Play music"}
      >
        {musicOn ? <Volume2 size={19} /> : <VolumeX size={19} />}
        <span>{musicOn ? "Music on" : "Music off"}</span>
      </button>

      <AnimatePresence mode="wait">
        {scene === "intro" && (
          <motion.section
            key="intro"
            className="scene intro-scene"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
          >
            <motion.div
              className="intro-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 1.2 }}
            >
              <span className="eyebrow">A LITTLE SURPRISE FOR YOU</span>

              <h1>
                Hi, <span>Raj...</span>
              </h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 1 }}
              >
                I have a present for you.
              </motion.p>

              <motion.p
                className="sub-message"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3, duration: 1 }}
              >
                Something special is waiting inside.
              </motion.p>

              <motion.div
                className="gift-area"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3.8, duration: 1 }}
              >
                <GiftBox onOpen={openGift} />
              </motion.div>

              <motion.span
                className="bottom-note"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 4.5 }}
              >
                MADE WITH A LITTLE LOVE ♡
              </motion.span>
            </motion.div>
          </motion.section>
        )}

        {scene === "opening" && (
          <motion.section
            key="opening"
            className="scene opening-scene"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="light-burst"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.5, 2.5], opacity: [0, 1, 0] }}
              transition={{ duration: 1.8 }}
            />
            <motion.div
              className="opening-text"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: [0, 1, 0], y: [15, 0, -15] }}
              transition={{ duration: 1.7 }}
            >
              A little something, just for you...
            </motion.div>
          </motion.section>
        )}

        {scene === "reveal" && (
          <motion.section
            key="reveal"
            className="scene reveal-scene"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            <motion.div
              className="reveal-content"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 0.3 }}
            >
              <span className="eyebrow reveal-eyebrow">A BOUQUET FOR YOU</span>

              <motion.div
                className="bouquet-container"
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 65,
                  damping: 12,
                  delay: 0.4,
                }}
              >
                <Bouquet />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3, duration: 1 }}
              >
                Just for you <span>♡</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8 }}
              >
                Some flowers to make your day a little brighter.
              </motion.p>

              <motion.div
                className="sparkle-note"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.3 }}
              >
                <Sparkles size={15} />
                A little gift from the heart
                <Sparkles size={15} />
              </motion.div>
            </motion.div>

            {Array.from({ length: 14 }).map((_, i) => (
              <motion.span
                key={i}
                className="petal"
                style={{ left: `${(i * 17 + 5) % 100}%` }}
                initial={{ y: -30, opacity: 0, rotate: 0 }}
                animate={{
                  y: "110vh",
                  opacity: [0, 0.8, 0],
                  rotate: 360,
                }}
                transition={{
                  duration: 6 + (i % 4),
                  repeat: Infinity,
                  delay: i * 0.45,
                  ease: "linear",
                }}
              >
                ❀
              </motion.span>
            ))}
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;
