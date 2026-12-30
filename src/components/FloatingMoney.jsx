import { useEffect, useState } from "react";
import "../css/floatingMoney.css";

const DEFAULT_CREW_SRC = "/assets/heist-crew.png";

const SECTION_CREW_MAP = [
  { id: "prizes", src: "/assets/core-extraction-crew.png" },
  { id: "tracks", src: "/assets/tracks-crew.png" },
  { id: "timeline", src: "/assets/tracks-crew.png" },
  { id: "past-heists", src: "/assets/archive-crew.png" },
  { id: "organizers", src: "/assets/post-archive-crew.png" },
  { id: "faqs", src: "/assets/post-archive-crew.png" },
  { id: "register", src: "/assets/post-archive-crew.png" },
];

const CREW_IMAGES = [
  DEFAULT_CREW_SRC,
  ...new Set(SECTION_CREW_MAP.map((item) => item.src)),
];

function FloatingMoney() {
  const [activeSrc, setActiveSrc] = useState(DEFAULT_CREW_SRC);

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

  return (
    <div className="floating-money" aria-hidden="true">
      {/* Original Money Storm Layer (Behind Characters) */}
      <div className="money-storm">
        <img
          src="/assets/money-storm.png"
          alt=""
          className="money-storm-image"
        />
      </div>

      {/* Transparent-Background Characters Layer (In Front of Money) */}
      <div className="heist-crew-backdrop">
        {CREW_IMAGES.map((src) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`heist-crew-image ${
              src === activeSrc ? "is-visible" : "is-hidden"
            }`}
            loading="eager"
            decoding="async"
          />
        ))}
      </div>
    </div>
  );
}

export default FloatingMoney;
