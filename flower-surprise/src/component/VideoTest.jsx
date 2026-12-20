import { useState } from "react";

export default function VideoTest() {
  const [message, setMessage] = useState("Waiting for video...");

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#100810",
        color: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
    >
      <h2>Video Playback Test</h2>

      <video
        src="/anime/clip-1-intro.mp4"
        controls
        autoPlay
        muted
        playsInline
        onLoadedMetadata={() => setMessage("Video metadata loaded")}
        onCanPlay={() => setMessage("Video is ready to play")}
        onPlaying={() => setMessage("Video is playing!")}
        onError={(event) => {
          const error = event.currentTarget.error;
          setMessage(
            `Video error ${error?.code}: ${error?.message || "Unknown error"}`,
          );
        }}
        style={{
          display: "block",
          width: "min(90vw, 600px)",
          height: "70vh",
          objectFit: "contain",
          background: "#000",
        }}
      />

      <p>{message}</p>
    </div>
  );
}
