import { useRef, useState } from "react";
import { RotateCcw, Play } from "lucide-react";

const clips = [
  "/anime/clip-1-intro.mp4",
  "/anime/clip-2-angle.mp4",
  "/anime/clip-3-flowers.mp4",
  "/anime/clip-4-ending.mp4",
];

export default function AnimeSequence({ onReplay }) {
  const videoRef = useRef(null);

  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [status, setStatus] = useState("Loading video...");
  const [error, setError] = useState("");

  const playVideo = async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      await video.play();
      setStatus("Playing video");
      setError("");
    } catch (err) {
      console.error("Playback error:", err);
      setStatus("Playback needs interaction");
      setError(err.message || "Unable to start video.");
    }
  };

  const handleVideoReady = () => {
    setStatus("Video loaded");
    playVideo();
  };

  const handleVideoError = (event) => {
    const video = event.currentTarget;
    const mediaError = video.error;

    const message = mediaError
      ? `Media error ${mediaError.code}: ${mediaError.message || "Unknown video error"}`
      : "The browser could not load this video.";

    console.error("Video loading error:", message);
    setStatus("Video failed to load");
    setError(message);
  };

  const nextClip = () => {
    setError("");

    if (index < clips.length - 1) {
      setIndex((current) => current + 1);
      setStatus("Loading next scene...");
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setIndex(0);
    setFinished(false);
    setError("");
    setStatus("Loading video...");
  };

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        padding: "30px 16px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "18px",
        background: "#0d080d",
        color: "#fff",
        boxSizing: "border-box",
      }}
    >
      {!finished ? (
        <>
          <div style={{ textAlign: "center" }}>
            <p
              style={{
                color: "#efa9c2",
                letterSpacing: "4px",
                fontSize: "12px",
              }}
            >
              A LITTLE SURPRISE FOR YOU
            </p>

            <h2 style={{ fontWeight: 400, fontSize: "22px" }}>
              Scene {index + 1} of {clips.length}
            </h2>
          </div>

          {/* Native video element - no animation wrappers */}
          <video
            key={clips[index]}
            ref={videoRef}
            src={clips[index]}
            autoPlay
            muted
            playsInline
            controls
            preload="auto"
            onLoadedData={handleVideoReady}
            onCanPlay={handleVideoReady}
            onEnded={nextClip}
            onError={handleVideoError}
            style={{
              display: "block",
              width: "min(100%, 600px)",
              height: "min(70vh, 720px)",
              minHeight: "300px",
              objectFit: "contain",
              backgroundColor: "#000",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.15)",
            }}
          />

          <div style={{ textAlign: "center", maxWidth: "600px" }}>
            <p style={{ color: "#e8b4c8", fontSize: "13px" }}>
              Status: {status}
            </p>

            {error && (
              <p style={{ color: "#ff9292", fontSize: "13px" }}>{error}</p>
            )}

            <button
              type="button"
              onClick={playVideo}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                marginTop: "8px",
                padding: "12px 20px",
                borderRadius: "30px",
                border: "1px solid #b66c8a",
                color: "#fff",
                background: "#321a29",
                cursor: "pointer",
              }}
            >
              <Play size={16} />
              Play video
            </button>
          </div>
        </>
      ) : (
        <div style={{ textAlign: "center" }}>
          <h1 style={{ fontSize: "36px", color: "#f3b3cc" }}>
            Just for you, Raj ♡
          </h1>

          <p style={{ color: "#d7c1cb", lineHeight: 1.8 }}>
            Some things are too beautiful for words. I hope this little surprise
            makes you smile.
          </p>

          <button
            type="button"
            onClick={restart}
            style={{
              padding: "12px 22px",
              borderRadius: "30px",
              border: "1px solid #b66c8a",
              background: "#321a29",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            <RotateCcw size={15} /> Watch again
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={onReplay}
        style={{
          padding: "10px 18px",
          border: "1px solid #75465b",
          borderRadius: "30px",
          background: "transparent",
          color: "#e8c5d3",
          cursor: "pointer",
        }}
      >
        Start over
      </button>
    </div>
  );
}
