import { useCallback, useEffect, useRef, useState } from "react";
import { Calendar, Clock, MapPin } from "lucide-react";
import "../css/Hero.css";

const TARGET_TITLE = "HACK HEIST 3.0";
const CIPHER_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*";
const REVEAL_VIDEO_TIME_SEC = 8.85;
const FALLBACK_REVEAL_MS = 11500;

function Hero({ onEnterLaptop }) {
  const [titleText, setTitleText] = useState(TARGET_TITLE);
  const [isRevealed, setIsRevealed] = useState(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return true;
    }
    return false;
  });
  const [isInView, setIsInView] = useState(true);
  const sectionRef = useRef(null);
  const intervalRef = useRef(null);
  const videoRef = useRef(null);
  const revealedRef = useRef(isRevealed);

  useEffect(() => {
    revealedRef.current = isRevealed;
    if (isRevealed && typeof onEnterLaptop === "function") {
      onEnterLaptop(true);
    }
  }, [isRevealed, onEnterLaptop]);

  const triggerReveal = useCallback(() => {
    if (!revealedRef.current) {
      revealedRef.current = true;
      setIsRevealed(true);
    }
  }, []);

  const handleSkipIntro = useCallback(() => {
    const video = videoRef.current;
    if (video && Number.isFinite(video.duration) && video.duration > 0.2) {
      video.currentTime = Math.max(0, video.duration - 0.05);
      video.pause();
    }
    triggerReveal();
  }, [triggerReveal]);

  const runCipherReveal = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTitleText(TARGET_TITLE);
      return;
    }

    if (intervalRef.current) clearInterval(intervalRef.current);
    let step = 0;

    intervalRef.current = setInterval(() => {
      setTitleText(
        TARGET_TITLE.split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < step) return char;
            return CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)];
          })
          .join("")
      );

      step += 0.45;
      if (step >= TARGET_TITLE.length) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        setTitleText(TARGET_TITLE);
      }
    }, 42);
  }, []);

  useEffect(() => {
    if (isRevealed) return undefined;

    let cancelled = false;

    const fallbackTimer = setTimeout(() => {
      if (!cancelled) triggerReveal();
    }, FALLBACK_REVEAL_MS);

    // If user starts scrolling during intro, smoothly enter the laptop immediately
    const onScroll = () => {
      if (!cancelled && window.scrollY > 36) {
        handleSkipIntro();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const video = videoRef.current;
    if (video) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          if (!cancelled) triggerReveal();
        });
      }
    }

    return () => {
      cancelled = true;
      clearTimeout(fallbackTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isRevealed, triggerReveal, handleSkipIntro]);

  const handleVideoTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (video && video.currentTime >= REVEAL_VIDEO_TIME_SEC) {
      triggerReveal();
    }
  }, [triggerReveal]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isRevealed) return undefined;
    const startTimer = setTimeout(runCipherReveal, 260);
    return () => {
      clearTimeout(startTimer);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRevealed, runCipherReveal]);

  const [hackText = "HACK", heistText = "HEIST", versionText = "3.0"] =
    titleText.split(" ");

  return (
    <section
      ref={sectionRef}
      className={`hero ${isRevealed ? "hero--revealed" : "hero--intro"} ${
        isInView ? "hero--in-view" : "hero--off-screen"
      }`}
    >
      <video
        ref={videoRef}
        className="hero-bg-video"
        autoPlay
        muted
        playsInline
        preload="auto"
        onTimeUpdate={handleVideoTimeUpdate}
        onEnded={triggerReveal}
        onError={triggerReveal}
        aria-hidden="true"
      >
        <source src="/assets/hero-bg.mp4" type="video/mp4" />
      </video>

      <div className="hero-video-overlay" aria-hidden="true"></div>
      <div className="hero-laptop-portal" aria-hidden="true"></div>

      {!isRevealed && (
        <button
          type="button"
          className="hero-skip-btn"
          onClick={handleSkipIntro}
        >
          Skip Intro →
        </button>
      )}

      <div className="hero-particles">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="hero-vault">
        <div className="vault-ring vault-ring-outer"></div>
        <div className="vault-ring vault-ring-middle"></div>
        <div className="vault-ring vault-ring-inner"></div>
        <div className="vault-scan"></div>
      </div>

      <div className="hero-content">
        <p className="hero-tagline">GDG ON CAMPUS MIET PRESENTS</p>

        <h1 className="hero-headline">
          <span
            className="hero-title-stage"
            onMouseEnter={runCipherReveal}
          >
            <span className="hero-title-row">
              <span className="hero-title-hack">{hackText}</span>
              <span className="hero-title-heist">{heistText}</span>
              <span className="hero-title-version">{versionText}</span>
            </span>
          </span>
        </h1>

        <p className="hero-description">
          Code the plan.{" "}
          <span className="hero-description-accent">Execute the heist.</span>{" "}
          Build something extraordinary.
        </p>

        <div className="hero-intel" aria-label="Event Details">
          <div className="hero-intel-item">
            <span className="hero-intel-label">
              <Calendar className="hero-intel-icon" size={13} aria-hidden="true" />
              <span>DATE</span>
            </span>
            <span className="hero-intel-value">
              <span className="hero-intel-accent">30TH - 31ST</span> JANUARY 2027
            </span>
          </div>

          <span className="hero-intel-divider" aria-hidden="true" />

          <div className="hero-intel-item">
            <span className="hero-intel-label">
              <Clock className="hero-intel-icon" size={13} aria-hidden="true" />
              <span>DURATION</span>
            </span>
            <span className="hero-intel-value">
              <span className="hero-intel-accent">36</span> HOURS
            </span>
          </div>

          <span className="hero-intel-divider" aria-hidden="true" />

          <div className="hero-intel-item">
            <span className="hero-intel-label">
              <MapPin className="hero-intel-icon" size={13} aria-hidden="true" />
              <span>VENUE</span>
            </span>
            <span className="hero-intel-value">
              <span className="hero-intel-accent">MIET</span> MEERUT CAMPUS
            </span>
          </div>
        </div>

        <div className="hero-buttons">
          <a href="#register" className="hero-btn-primary">
            Register Now
          </a>

          <a href="#about" className="hero-btn-secondary">
            Explore the Mission
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
