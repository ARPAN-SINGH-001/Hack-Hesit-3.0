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
  const [preloadAll, setPreloadAll] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setPreloadAll(true), 1200);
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
        setActiveSrc(matched ? matched.src : DEFAULT_CREW_SRC);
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

  const visibleCrewImages = preloadAll
    ? CREW_IMAGES
    : Array.from(new Set([DEFAULT_CREW_SRC, activeSrc]));

  return (
    <div className="floating-money" aria-hidden="true">
      {/* Original Money Storm Layer (Behind Characters) */}
      <div className="money-storm">
        <img
          src="/assets/money-storm.webp"
          alt=""
          className="money-storm-image"
          decoding="async"
        />
      </div>

      {/* Transparent-Background Characters Layer (In Front of Money) */}
      <div className="heist-crew-backdrop">
        {visibleCrewImages.map((src) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`heist-crew-image ${
              src === activeSrc ? "is-visible" : "is-hidden"
            }`}
            loading={src === activeSrc ? "eager" : "lazy"}
            decoding="async"
          />
        ))}
      </div>
    </div>
  );
}

export default FloatingMoney;
