import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";

export default function CaseStudyMedia({ project, clip, version, active, startAt }) {
  const reduced = useReducedMotion();
  const videoRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const available = import.meta.env.VITE_PREVIEW_FILES?.split(",").includes(clip);
  const poster = project.number === "01" ? "/loop-discover-preview.webp" : project.image;

  if (!active || !available || failed) {
    return <img className="project-preview-image" src={poster} width={project.imageWidth} height={project.imageHeight} alt={project.title + " interface"} loading="lazy" />;
  }

  function togglePlayback() {
    const video = videoRef.current;
    if (video.paused) video.play().catch(() => setPlaying(false));
    else video.pause();
  }

  return (
    <div className="case-study-media">
      <video
        ref={videoRef}
        className="project-preview-image case-study-video"
        src={`/previews/${clip}${version ? `?v=${version}` : ""}`}
        poster={poster}
        muted
        playsInline
        loop
        autoPlay={!reduced}
        preload={reduced ? "none" : "metadata"}
        aria-label={project.title + " silent demonstration"}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={event => {
          const video = event.currentTarget;
          if (startAt > 0 && Number.isFinite(video.duration)) video.currentTime = startAt % video.duration;
        }}
        onError={() => setFailed(true)}
      />
      <button type="button" className="case-study-playback" aria-label={playing ? "Pause project preview" : "Play project preview"} onClick={togglePlayback}>
        {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}
