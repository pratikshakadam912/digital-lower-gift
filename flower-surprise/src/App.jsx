import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX, RotateCcw } from "lucide-react";
import GiftBox from "./components/GiftBox";
import AnimeSequence from "./components/AnimeSequence";

export default function App() {
  const [screen, setScreen] = useState("intro");
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);

  const openGift = async () => {
    setScreen("opening");

    if (audioRef.current) {
      try {
        audioRef.current.volume = 0.35;
        await audioRef.current.play();
        setMusicOn(true);
      } catch {
        setMusicOn(false);
      }
    }

    window.setTimeout(() => {
      setScreen("animation");
    }, 2200);
  };

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (musicOn) {
      audioRef.current.pause();
      setMusicOn(false);
    } else {
      try {
        await audioRef.current.play();
        setMusicOn(true);
      } catch {
        setMusicOn(false);
      }
    }
  };

  const replay = () => {
    setScreen("intro");
    setMusicOn(false);

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  return (
    <main className="app-shell">
      <audio ref={audioRef} loop preload="none">
        <source src="/audio/soft-piano.mp3" type="audio/mpeg" />
      </audio>

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {screen !== "intro" && (
        <button
          className="music-button"
          onClick={toggleMusic}
          aria-label={musicOn ? "Mute music" : "Play music"}
        >
          {musicOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
      )}

      <AnimatePresence mode="wait">
        {screen === "intro" && (
          <motion.section
            key="intro"
            className="intro-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
            transition={{ duration: 1 }}
          >
            <motion.div
              className="intro-content"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.3 }}
            >
              <span className="eyebrow">A LITTLE SURPRISE</span>

              <h1>
                Hi Raj<span className="pink-dot">...</span>
              </h1>

              <p className="intro-message">I have something special for you.</p>

              <GiftBox onOpen={openGift} />

              <p className="small-hint">A little gift, made with love ♡</p>
            </motion.div>
          </motion.section>
        )}

        {screen === "opening" && (
          <motion.section
            key="opening"
            className="opening-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="opening-light"
              initial={{ scale: 0.1, opacity: 0 }}
              animate={{ scale: 3.5, opacity: [0, 0.9, 0] }}
              transition={{ duration: 2.2, ease: "easeOut" }}
            />

            <motion.div
              className="opening-text"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: [0, 1, 0], y: [20, 0, -15] }}
              transition={{ duration: 2.1 }}
            >
              <span>JUST FOR YOU</span>
              <h2>Something beautiful awaits...</h2>
            </motion.div>
          </motion.section>
        )}

        {screen === "animation" && (
          <motion.section
            key="animation"
            className="animation-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
          >
            <AnimeSequence onReplay={replay} />
          </motion.section>
        )}
      </AnimatePresence>

      <div className="footer-note">MADE WITH LOVE ♡</div>
    </main>
  );
}
