import { useCallback, useEffect, useRef, useState } from "react";
import "../css/Hero.css";

const TARGET_TITLE = "HACKHEIST";
const CIPHER_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*";

function Hero() {
  const [titleText, setTitleText] = useState(TARGET_TITLE);
  const intervalRef = useRef(null);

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
    const startTimer = setTimeout(runCipherReveal, 350);
    return () => {
      clearTimeout(startTimer);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [runCipherReveal]);

  return (
    <section className="hero">
      <div className="hero-grid"></div>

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
        <p className="hero-tagline">GDG MIET PRESENTS · 2026</p>

        <h1 className="hero-headline">
          <span className="hero-ultimate">THE ULTIMATE</span>

          <span
            className="hero-title-stage"
            onMouseEnter={runCipherReveal}
          >
            <span className="hero-bracket hero-bracket-left" aria-hidden="true">[</span>
            <span
              className="hero-title hero-title-glitch"
              data-text={titleText}
            >
              {titleText}
            </span>
            <span className="hero-bracket hero-bracket-right" aria-hidden="true">]</span>
            <span className="hero-title-laser" aria-hidden="true" />
          </span>
        </h1>

        <p className="hero-description">
          Code the plan. Execute the heist. Build something extraordinary.
        </p>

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
