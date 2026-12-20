import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Volume2,
  VolumeX,
  RotateCcw,
  Heart,
  Gift,
  Sparkles,
} from "lucide-react";

import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

import CrystalBouquet from "./component/CrystalBouquet";
import "./App.css";

export default function App() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);

  const restart = () => {
    setOpened(false);
  };

  return (
    <main className="experience">
      {/* 3D FLOWER WORLD */}
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{
          position: [0, 1.1, 9],
          fov: 36,
        }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
      >
        <CrystalBouquet opened={opened} />

        <EffectComposer>
          <Bloom
            intensity={1.35}
            luminanceThreshold={0.18}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
        </EffectComposer>
      </Canvas>

      <div className="vignette" />

      {/* INTRODUCTION / CHAT EXPERIENCE */}
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.section
            className="intro-screen"
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.08,
              filter: "blur(12px)",
            }}
            transition={{ duration: 1.2 }}
          >
            <motion.div
              className="intro-content"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
            >
              <motion.div
                className="chat-header"
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="sender-avatar">
                  S
                  <span className="online-indicator" />
                </div>

                <div className="sender-details">
                  <span className="sender-name">Serena</span>
                  <span className="sender-status">Sent with love</span>
                </div>

                <Heart className="header-heart" size={20} fill="currentColor" />
              </motion.div>

              <div className="chat-body">
                <motion.span
                  className="eyebrow"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  A LITTLE SURPRISE FOR YOU
                </motion.span>

                <motion.h1
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                >
                  Hey babe<span className="blue-dot">.</span>
                </motion.h1>

                <motion.div
                  className="chat-bubble"
                  initial={{ opacity: 0, x: -25 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.5, duration: 0.8 }}
                >
                  <p>
                    I have something special for you...
                    <br />
                    <br />
                    Here's your little gift! 🥹💗
                  </p>
                  <span className="message-time">Just now</span>
                </motion.div>

                <motion.div
                  className="gift-prompt"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.2 }}
                >
                  <Sparkles size={16} />
                  <span>Something magical is waiting for you</span>
                </motion.div>

                <motion.button
                  className="reveal-button"
                  onClick={() => setOpened(true)}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 0 35px rgba(117,184,255,0.35)",
                  }}
                  whileTap={{ scale: 0.96 }}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.6 }}
                >
                  <Gift size={19} />
                  <span>Open your gift</span>
                  <span className="button-arrow">✧</span>
                </motion.button>

                <motion.span
                  className="intro-caption"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 3 }}
                >
                  MADE WITH LOVE, FROM SERENA ♡
                </motion.span>
              </div>
            </motion.div>
          </motion.section>
        ) : (
          /* GIFT REVEAL AND FINAL MESSAGE */

          <motion.section
            className="bouquet-message"
            key="message"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.8, delay: 1 }}
          >
            <motion.div
              className="message-content"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.4, delay: 2 }}
            >
              <span className="eyebrow">A LITTLE GIFT FROM SERENA</span>

              <motion.div
                className="final-heart"
                animate={{
                  scale: [1, 1.12, 1],
                  rotate: [0, -8, 8, 0],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                }}
              >
                ♡
              </motion.div>

              <h2>
                Sooo...
                <br />
                Did u like it?
                <span className="blue-dot">💗</span>
              </h2>

              <p>
                I hope this little surprise
                <br />
                made you smile. 🥺
              </p>

              <motion.div
                className="final-signature"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3 }}
              >
                With love,
                <strong>Serena ♡</strong>
              </motion.div>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* TOP CONTROLS */}
      <div className="top-controls">
        <button
          className="icon-button"
          onClick={() => setMusicOn(!musicOn)}
          aria-label={musicOn ? "Turn music off" : "Turn music on"}
          title="Music"
        >
          {musicOn ? <Volume2 size={19} /> : <VolumeX size={19} />}
        </button>

        {opened && (
          <button
            className="icon-button"
            onClick={restart}
            aria-label="Replay experience"
            title="Replay"
          >
            <RotateCcw size={18} />
          </button>
        )}
      </div>

      <div className="bottom-caption">
        <span>A LITTLE SOMETHING, MADE WITH LOVE ♡</span>
      </div>
    </main>
  );
}
