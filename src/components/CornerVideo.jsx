import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import "../css/cornerVideo.css";

/* ==========================================
   CORNER MEDIA CONFIGURATION
   Change video/audio paths or behaviour here.
========================================== */
const CORNER_VIDEO_CONFIG = {
  videoSrc: "/assets/corner-video.webm",
  audioSrc: "/assets/heist-song.mp3",
  autoPlaySong: true,
  loop: true,
  showOnlyAfterIntro: false,
};

function CornerVideo({ visible = true }) {
  const buttonRef = useRef(null);
  const videoRef = useRef(null);
  const audioRef = useRef(null);
  const userPausedRef = useRef(false);
  const awaitingUnlockRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);

  const shouldRender = CORNER_VIDEO_CONFIG.showOnlyAfterIntro ? visible : true;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !CORNER_VIDEO_CONFIG.autoPlaySong) return undefined;

    let isDisposed = false;
    const unlockEvents = ["pointerdown", "click", "keydown"];

    const detachUnlock = () => {
      unlockEvents.forEach((eventName) => {
        window.removeEventListener(eventName, handleUnlockAttempt, true);
      });
    };

    const tryPlaySong = () => {
      if (isDisposed || userPausedRef.current) return;

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            awaitingUnlockRef.current = false;
            detachUnlock();
          })
          .catch(() => {
            // Browser blocked unmuted autoplay until first user gesture.
            if (!isDisposed && !userPausedRef.current) {
              awaitingUnlockRef.current = true;
            }
          });
      }
    };

    function handleUnlockAttempt(event) {
      if (!awaitingUnlockRef.current || userPausedRef.current) {
        detachUnlock();
        return;
      }

      // Let direct clicks on the corner video button handle play/pause cleanly.
      if (buttonRef.current && buttonRef.current.contains(event.target)) {
        return;
      }

      tryPlaySong();
    }

    unlockEvents.forEach((eventName) => {
      window.addEventListener(eventName, handleUnlockAttempt, {
        capture: true,
        passive: true,
      });
    });

    tryPlaySong();

    return () => {
      isDisposed = true;
      detachUnlock();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!shouldRender || !video) return;

    video.muted = true;
    if (isPlaying) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    } else {
      video.pause();
    }
  }, [shouldRender, isPlaying]);

  const handleTogglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    awaitingUnlockRef.current = false;

    if (audio.paused) {
      userPausedRef.current = false;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    } else {
      userPausedRef.current = true;
      audio.pause();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={CORNER_VIDEO_CONFIG.audioSrc}
        loop={CORNER_VIDEO_CONFIG.loop}
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {shouldRender && (
        <button
          ref={buttonRef}
          type="button"
          className={`corner-video-widget ${isPlaying ? "is-playing" : "is-paused"}`}
          onClick={handleTogglePlay}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? "Pause song" : "Play song"}
          title={isPlaying ? "Click to pause song" : "Click to play song"}
        >
          <video
            ref={videoRef}
            className="corner-video-player"
            src={CORNER_VIDEO_CONFIG.videoSrc}
            loop={CORNER_VIDEO_CONFIG.loop}
            muted
            playsInline
            preload="auto"
          />

          <span className="corner-video-pill" aria-hidden="true">
            {isPlaying ? (
              <>
                <span className="corner-video-dot" />
                <Pause size={10} />
              </>
            ) : (
              <>
                <Play size={10} fill="currentColor" />
                <span>PLAY</span>
              </>
            )}
          </span>
        </button>
      )}
    </>
  );
}

export default CornerVideo;
