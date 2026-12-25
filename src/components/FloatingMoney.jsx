import { useEffect, useState } from "react";
import "../css/floatingMoney.css";

const DEFAULT_CREW_SRC = "/assets/heist-crew.webp";

const SECTION_CREW_MAP = [
  { id: "prizes", src: "/assets/core-extraction-crew.webp" },
  { id: "tracks", src: "/assets/tracks-crew.webp" },
  { id: "timeline", src: "/assets/tracks-crew.webp" },
  { id: "past-heists", src: "/assets/archive-crew.webp" },
  { id: "organizers", src: "/assets/post-archive-crew.webp" },
  { id: "faqs", src: "/assets/post-archive-crew.webp" },
  { id: "register", src: "/assets/post-archive-crew.webp" },
];

const CREW_IMAGES = [
  DEFAULT_CREW_SRC,
  ...new Set(SECTION_CREW_MAP.map((item) => item.src)),
];

function FloatingMoney() {
  const [activeSrc, setActiveSrc] = useState(DEFAULT_CREW_SRC);
  const [prevSrc, setPrevSrc] = useState(null);

  useEffect(() => {
    // Preload unique backdrop WebPs gently once idle so section transitions never stall
    const preload = () => {
      CREW_IMAGES.forEach((src) => {
        const img = new Image();
        img.decoding = "async";
        img.src = src;
      });
    };

    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(preload, { timeout: 1500 });
      return () => window.cancelIdleCallback(idleId);
    }
    const timer = setTimeout(preload, 300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const intersecting = new Set();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            intersecting.add(entry.target.id);
          } else {
            intersecting.delete(entry.target.id);
          }
        });

        const matched = SECTION_CREW_MAP.find((item) => intersecting.has(item.id));
        const nextSrc = matched ? matched.src : DEFAULT_CREW_SRC;
        setActiveSrc((current) => {
          if (current !== nextSrc) {
            setPrevSrc(current);
          }
          return nextSrc;
        });
      },
      {
        rootMargin: "-35% 0px -35% 0px",
        threshold: 0,
      }
    );

    SECTION_CREW_MAP.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!prevSrc) return undefined;
    const timer = setTimeout(() => setPrevSrc(null), 1200);
    return () => clearTimeout(timer);
  }, [prevSrc]);

  const visiblePair = prevSrc && prevSrc !== activeSrc
    ? [prevSrc, activeSrc]
    : [activeSrc];

  return (
    <div className="floating-money" aria-hidden="true">
      {/* Original Money Storm Layer (Behind Characters) */}
      <div className="money-storm">
        <img
          src="/assets/money-storm.webp"
          alt=""
          decoding="async"
          className="money-storm-image"
        />
      </div>

      {/* Transparent-Background Characters Layer (In Front of Money) */}
      <div className="heist-crew-backdrop">
        {visiblePair.map((src) => (
          <img
            key={src}
            src={src}
            alt=""
            decoding="async"
            className={`heist-crew-image ${
              activeSrc === src ? "is-visible" : "is-hidden"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default FloatingMoney;
