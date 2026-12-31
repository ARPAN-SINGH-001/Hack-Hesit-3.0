
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Banknote, MapPin, Trophy, X } from "lucide-react";
import { TIMELINE_MILESTONES } from "../data/timelineMilestones";
import "../css/cinematicAbout.css";

const stats = [
  { number: "36", suffix: "HRS", label: "NON-STOP BUILDING" },
  { number: "100+", suffix: "", label: "PROJECTS SHOWCASED" },
  { number: "3000+", suffix: "", label: "REGISTERED PARTICIPANTS" },
];

export default function CinematicAbout() {
  const sectionRef = useRef(null);
  const sceneRef = useRef(null);
  const [isSceneVisible, setIsSceneVisible] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [activeRouteIndex, setActiveRouteIndex] = useState(
    TIMELINE_MILESTONES.length - 1
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const elements = section.querySelectorAll(".ch-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target === sceneRef.current) {
              setIsSceneVisible(true);
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (event) => {
    const section = sectionRef.current;
    if (!section || event.pointerType === "touch") return;

    const rect = section.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    section.style.setProperty("--pointer-x", `${x}px`);
    section.style.setProperty("--pointer-y", `${y}px`);
  };

  const handleSceneMove = (event) => {
    const scene = sceneRef.current;
    if (!scene || event.pointerType === "touch") return;

    const rect = scene.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;

    scene.style.setProperty("--scene-mx", `${relX * 100}%`);
    scene.style.setProperty("--scene-my", `${relY * 100}%`);
  };

  const handleSceneLeave = () => {
    const scene = sceneRef.current;
    if (!scene) return;
    scene.style.setProperty("--scene-mx", "50%");
    scene.style.setProperty("--scene-my", "50%");
  };

  const activeRouteStep = TIMELINE_MILESTONES[activeRouteIndex];

  return (
    <section
      id="about"
      className="cinematic-about"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      aria-labelledby="about-heading"
    >
      <div className="ch-atmosphere" aria-hidden="true" />
      <div className="ch-grain" aria-hidden="true" />

      <div className="ch-container">
        <div className="ch-topline ch-reveal">
          <span className="ch-kicker">
            <span className="ch-status-dot" />
            THE STORY BEHIND THE OPERATION
          </span>
          <span className="ch-edition">HACK HEIST / 03</span>
        </div>

        <div className="ch-hero">
          <div className="ch-copy ch-reveal">
            <p className="ch-pretitle">SOME IDEAS ARE TOO BIG TO IGNORE.</p>

            <h2 id="about-heading">
              THE WORLD
              <br />
              DOESN'T NEED
              <br />
              <span>ANOTHER IDEA.</span>
              <br />
              IT NEEDS <em>A BREAKTHROUGH.</em>
            </h2>

            <p className="ch-description">
              36 hours. Countless possibilities. One mission — turn bold
              thinking into something real. Hack Heist 3.0 brought developers,
              designers and innovators together to build solutions that matter.
            </p>

            <a className="ch-discover" href="#heist-mission">
              <span>DISCOVER THE MISSION</span>
              <span className="ch-discover-arrow">↗</span>
            </a>
          </div>

          <div
            className={`ch-scene ch-reveal ${isSceneVisible ? "is-visible" : ""} ${
              isMapOpen ? "ch-scene--open" : ""
            }`}
            ref={sceneRef}
            onPointerMove={handleSceneMove}
            onPointerLeave={handleSceneLeave}
            aria-label="Hack Heist operation visual and vault route map"
          >
            <AnimatePresence mode="wait" initial={false}>
              {!isMapOpen ? (
                /* FRONT FACE: CLASSIFIED DOSSIER BOX (FOLDS ON CLICK) */
                <motion.div
                  key="dossier-front"
                  className="ch-scene-door"
                  onClick={() => {
                    setIsSceneVisible(true);
                    setIsMapOpen(true);
                  }}
                  initial={{ rotateY: 90, opacity: 0.35, scale: 0.96 }}
                  animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                  exit={{ rotateY: -90, opacity: 0.35, scale: 0.96 }}
                  transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
                  style={{ transformPerspective: 1200 }}
                >
                  <div className="ch-scene-grid" aria-hidden="true" />
                  <div className="ch-scene-light" aria-hidden="true" />
                  <div className="ch-scene-spotlight" aria-hidden="true" />

                  <div className="ch-scene-caption">
                    <span>CONFIDENTIAL / FIELD RECORD</span>
                    <span className="ch-scene-file">DOSSIER · 03</span>
                  </div>

                  <div className="ch-scene-center">
                    <span className="ch-scene-index">OPERATION NO. 003</span>

                    <div className="ch-scene-title">
                      <span className="ch-scene-hack">HACK</span>
                      <span className="ch-scene-heist">
                        HEIST<span className="ch-scene-period">.</span>
                      </span>
                    </div>

                    <div className="ch-scene-rule">
                      <span className="ch-scene-rule-line" />
                      <span className="ch-scene-tagline">THE VAULT OPENS AGAIN</span>
                      <span className="ch-scene-rule-line" />
                    </div>

                    <button
                      type="button"
                      className="ch-scene-open-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsSceneVisible(true);
                        setIsMapOpen(true);
                      }}
                    >
                      <span>OPEN HEIST MAP TO LOOT</span>
                      <span className="ch-scene-open-arrow" aria-hidden="true">↗</span>
                    </button>
                  </div>

                  <div className="ch-scene-footer">
                    <span>MEERUT, INDIA</span>
                    <span className="ch-scene-coordinates">28°58' N / 77°42' E</span>
                  </div>

                  <span className="ch-scene-number" aria-hidden="true">03</span>
                </motion.div>
              ) : (
                /* BACK FACE: HEIST ROUTE MAP TO PRIZE / WINNER VAULT */
                <motion.div
                  key="heist-map"
                  className="ch-scene-map"
                  initial={{ rotateY: 90, opacity: 0.35, scale: 0.96 }}
                  animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                  exit={{ rotateY: -90, opacity: 0.35, scale: 0.96 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformPerspective: 1200 }}
                >
                  <div className="ch-map-blueprint-grid" aria-hidden="true" />

                  {/* Winding SVG Route Path */}
                  <svg
                    className="ch-map-svg"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="chRouteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ff4d5a" />
                        <stop offset="65%" stopColor="#e50914" />
                        <stop offset="100%" stopColor="#f6d58e" />
                      </linearGradient>
                    </defs>
                    <circle cx="75" cy="81" r="14" className="ch-map-contour" />
                    <circle cx="75" cy="81" r="22" className="ch-map-contour ch-map-contour--outer" />

                    <path
                      d="M 24 21 L 76 21 C 90 21, 90 50, 76 50 L 24 50 C 10 50, 10 81, 24 81 L 74 81"
                      className="ch-map-path-base"
                    />
                    <path
                      d="M 24 21 L 76 21 C 90 21, 90 50, 76 50 L 24 50 C 10 50, 10 81, 24 81 L 74 81"
                      className="ch-map-path-flow"
                      stroke="url(#chRouteGrad)"
                    />
                  </svg>

                  <div className="ch-map-header">
                    <div className="ch-map-heading-group">
                      <span className="ch-map-kicker">
                        <MapPin size={12} aria-hidden="true" />
                        EXTRACTION ROUTE // TIMELINE MAP
                      </span>
                      <span className="ch-map-sub">01 START → 06 PRIZE VAULT</span>
                    </div>

                    <button
                      type="button"
                      className="ch-map-close-btn"
                      onClick={() => setIsMapOpen(false)}
                      aria-label="Close heist map and fold back"
                    >
                      <X size={13} aria-hidden="true" />
                      <span>LOCK</span>
                    </button>
                  </div>

                  <div className="ch-map-nodes" role="list" aria-label="Heist timeline checkpoints">
                    {TIMELINE_MILESTONES.map((step, index) => {
                      const isActive = activeRouteIndex === index;
                      const isFinale = Boolean(step.isFinale);

                      return (
                        <button
                          key={step.id}
                          type="button"
                          className={`ch-map-node ch-map-node--${step.code} ${
                            isActive ? "is-active" : ""
                          } ${isFinale ? "is-finale" : ""}`}
                          onClick={() => setActiveRouteIndex(index)}
                          onMouseEnter={() => setActiveRouteIndex(index)}
                          aria-pressed={isActive}
                        >
                          <span className="ch-map-node-top">
                            <span className="ch-map-node-code">
                              {isFinale ? (
                                <Trophy size={11} aria-hidden="true" />
                              ) : (
                                step.code
                              )}
                            </span>
                            <span className="ch-map-node-date">{step.shortDate}</span>
                          </span>

                          <span className="ch-map-node-title">
                            {step.shortTitle}
                          </span>

                          {isFinale && (
                            <span className="ch-map-loot-badge">
                              <Banknote size={11} aria-hidden="true" />
                              <span>PRIZE VAULT</span>
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="ch-map-readout">
                    <div className="ch-map-readout-info">
                      <span className="ch-map-readout-step">
                        STEP {activeRouteStep.code} · {activeRouteStep.title}
                      </span>
                      <p className="ch-map-readout-desc">
                        {activeRouteStep.subtitle} — {activeRouteStep.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="ch-stats ch-reveal">
          {stats.map((stat, index) => (
            <div className="ch-stat" key={stat.label}>
              <span className="ch-stat-index">0{index + 1}</span>
              <div className="ch-stat-value">
                {stat.number}
                {stat.suffix && <small>{stat.suffix}</small>}
              </div>
              <span className="ch-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="ch-mission ch-reveal" id="heist-mission">
          <div className="ch-mission-heading">
            <span className="ch-kicker">THE REASON WE GATHERED</span>
            <span className="ch-mission-line" />
          </div>

          <div className="ch-mission-content">
            <h3>
              NOT JUST A
              <br />
              HACKATHON. <span>A MOVEMENT.</span>
            </h3>

            <div className="ch-mission-text">
              <p>
                Presented by GDG On Campus MIET , Hack Heist 3.0
                was built around a simple belief: the best solutions come from
                people willing to challenge the ordinary.
              </p>
              <p>
                From first-time builders to experienced hackers, participants
                collaborated, learned from mentors and transformed real-world
                problems into working prototypes.
              </p>
              <span className="ch-signoff">THE NEXT BIG THING STARTS SOMEWHERE.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
