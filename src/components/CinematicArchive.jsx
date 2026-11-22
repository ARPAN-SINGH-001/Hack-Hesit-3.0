import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { createPortal } from "react-dom";
import "../css/cinematicArchive.css";

const archives = [
  {
    id: "01",
    image: "/Past-Heist/The-Crew.jpg",
    title: "THE CREW",
    subtitle: "The minds, the makers, the people behind the mission.",
    category: "THE PEOPLE",
  },
  {
    id: "02",
    image: "/Past-Heist/The-Execution.JPG",
    title: "THE EXECUTION",
    subtitle: "Ideas transformed into reality. Every second counted.",
    category: "THE PROCESS",
  },
  {
    id: "03",
    image: "/Past-Heist/The-Masterminds.JPG",
    title: "THE MASTERMINDS",
    subtitle: "Where imagination meets engineering.",
    category: "THE BUILD",
  },
  {
    id: "04",
    image: "/Past-Heist/The-Aftermath.jpg",
    title: "THE AFTERMATH",
    subtitle: "The final stretch. The last lines of code. The big reveal.",
    category: "THE MOMENT",
  },
  {
    id: "05",
    image: "/Past-Heist/The-Memories.jpg",
    title: "THE MEMORIES",
    subtitle: "One mission. Countless memories. A legacy worth keeping.",
    category: "THE LEGACY",
  },
];

function CinematicArchive() {
  const [activeArchive, setActiveArchive] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);

  const sectionRef = useRef(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.2,
  });

  const current = archives[activeArchive];

  const nextArchive = () => {
    setActiveArchive((prev) => (prev + 1) % archives.length);
  };

  const previousArchive = () => {
    setActiveArchive((prev) => (prev - 1 + archives.length) % archives.length);
  };

  // Keyboard navigation
  useEffect(() => {
    if (!viewerOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setViewerOpen(false);
      }

      if (event.key === "ArrowRight") {
        nextArchive();
      }

      if (event.key === "ArrowLeft") {
        previousArchive();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [viewerOpen]);

  // Lock background scrolling while fullscreen viewer is open
  useEffect(() => {
    if (!viewerOpen) return;

    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [viewerOpen]);

  return (
    <>
      {/* =========================================
          CINEMATIC ARCHIVE SECTION
      ========================================= */}

      <section className="cinematic-archive" id="archive" ref={sectionRef}>
        {/* BACKGROUND ATMOSPHERE */}

        <div className="archive-background" aria-hidden="true">
          <div className="archive-background-glow"></div>
          <div className="archive-grain"></div>
        </div>

        <div className="archive-container">
          {/* SECTION HEADER */}

          <motion.header
            className="archive-header"
            initial={{ opacity: 0, y: 35 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="archive-eyebrow">
              <span className="archive-eyebrow-line"></span>
              <span>CLASSIFIED RECORDS</span>
              <span className="archive-eyebrow-line"></span>
            </div>

            <div className="archive-heading-row">
              <h2 className="archive-heading">
                THE HEIST
                <span>ARCHIVE</span>
              </h2>

              <p className="archive-intro">
                Every mission leaves behind a story.
                <br />
                These are ours.
              </p>
            </div>

            <div className="archive-header-bottom">
              <span>PREVIOUS OPERATIONS</span>
              <span>ACCESS LEVEL / PUBLIC</span>
            </div>
          </motion.header>

          {/* MAIN ARCHIVE */}

          <div className="archive-main">
            <div className="archive-featured">
              {/* FEATURED IMAGE */}

              <motion.div
                className="archive-featured-image"
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                animate={
                  isInView
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 30, scale: 0.98 }
                }
                transition={{
                  duration: 1,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* IMAGE */}

                <AnimatePresence mode="wait">
                  <motion.div
                    className="archive-image-wrapper"
                    key={current.id}
                    initial={{
                      opacity: 0,
                      scale: 1.02,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                    }}
                    transition={{
                      duration: 0.2,
                      ease: "easeOut",
                    }}
                  >
                    <img
                      src={current.image}
                      alt={current.title}
                      className="archive-main-image"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* IMAGE GRADIENT */}

                <div className="archive-image-shade"></div>

                {/* TOP LABEL */}

                <div className="archive-image-top">
                  <span className="archive-image-label">
                    PREVIOUS OPERATIONS
                  </span>

                  <span className="archive-image-number">
                    FILE / {current.id}
                  </span>
                </div>

                {/* IMAGE CONTENT */}

                <div className="archive-image-content">
                  <div className="archive-image-text">
                    <span className="archive-image-category">
                      {current.category}
                    </span>

                    <h3 className="archive-image-title">{current.title}</h3>

                    <p className="archive-image-subtitle">{current.subtitle}</p>
                  </div>

                  {/* VIEW FULL FRAME */}

                  <button
                    className="archive-view-button"
                    onClick={() => setViewerOpen(true)}
                    type="button"
                  >
                    <span>VIEW FULL FRAME</span>

                    <span className="archive-view-arrow">↗</span>
                  </button>
                </div>

                {/* IMAGE INDEX */}

                <div className="archive-image-index">
                  <span>{current.id}</span>

                  <span className="archive-index-divider"></span>

                  <span>{String(archives.length).padStart(2, "0")}</span>
                </div>
              </motion.div>

              {/* MISSION FILES */}

              <aside className="archive-selector">
                {/* SELECTOR HEADER */}

                <div className="archive-selector-header">
                  <span>MISSION FILES</span>
                  <span>SELECT RECORD</span>
                </div>

                {/* RECORD LIST */}

                <div className="archive-selector-list">
                  {archives.map((archive, index) => (
                    <motion.button
                      key={archive.id}
                      className={`archive-selector-item ${
                        activeArchive === index ? "active" : ""
                      }`}
                      initial={{ opacity: 0, x: 25 }}
                      animate={
                        isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 25 }
                      }
                      transition={{
                        duration: 0.5,
                        delay: 0.45 + index * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={() => setActiveArchive(index)}
                      aria-label={`View ${archive.title}`}
                      aria-pressed={activeArchive === index}
                      type="button"
                    >
                      {/* THUMBNAIL */}

                      <div className="archive-thumbnail">
                        <img src={archive.image} alt="" loading="lazy" />
                      </div>

                      {/* FILE DETAILS */}

                      <div className="archive-selector-info">
                        <span className="archive-selector-number">
                          FILE / {archive.id}
                        </span>

                        <span className="archive-selector-title">
                          {archive.title}
                        </span>
                      </div>

                      {/* ARROW */}

                      <span className="archive-selector-arrow">↗</span>
                    </motion.button>
                  ))}
                </div>

                {/* SELECTOR FOOTER */}

                <div className="archive-selector-footer">
                  <span>{archives.length} RECORDS FOUND</span>
                  <span>END OF FILES</span>
                </div>
              </aside>
            </div>

            {/* ARCHIVE BOTTOM */}

            {/* ARCHIVE BOTTOM */}

            <motion.div
              className="archive-bottom"
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{
                duration: 0.6,
                delay: 1.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span>HACKHEIST / ARCHIVE</span>

              <div className="archive-bottom-center">
                <span className="archive-status-dot"></span>
                <span>ALL RECORDS DECLASSIFIED</span>
              </div>

              <span>EST. 2025</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================
          FULLSCREEN VIEWER
          RENDERED DIRECTLY INSIDE DOCUMENT BODY
      ========================================= */}

      {createPortal(
        <AnimatePresence>
          {viewerOpen && (
            <motion.div
              className="archive-viewer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* BACKDROP */}

              <div
                className="archive-viewer-backdrop"
                onClick={() => setViewerOpen(false)}
              ></div>

              {/* VIEWER */}

              <div className="archive-viewer-content">
                {/* TOP BAR */}

                <div className="archive-viewer-top">
                  <span className="archive-viewer-file">
                    ARCHIVE FILE / {current.id}
                  </span>

                  <button
                    className="archive-viewer-close"
                    onClick={() => setViewerOpen(false)}
                    aria-label="Close fullscreen viewer"
                    type="button"
                  >
                    ×
                  </button>
                </div>

                {/* FULLSCREEN IMAGE */}

                <div className="archive-viewer-image-container">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={current.id}
                      src={current.image}
                      alt={current.title}
                      className="archive-viewer-image"
                      initial={{
                        opacity: 0,
                        scale: 1.01,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.2,
                        ease: "easeOut",
                      }}
                    />
                  </AnimatePresence>
                </div>

                {/* BOTTOM DETAILS */}

                <div className="archive-viewer-bottom">
                  <div className="archive-viewer-info">
                    <span className="archive-viewer-category">
                      {current.category}
                    </span>

                    <h2>{current.title}</h2>

                    <p>{current.subtitle}</p>
                  </div>

                  {/* NAVIGATION */}

                  <div className="archive-viewer-navigation">
                    <button
                      className="archive-viewer-nav"
                      onClick={previousArchive}
                      aria-label="Previous image"
                      type="button"
                    >
                      ←
                    </button>

                    <span className="archive-viewer-counter">
                      {current.id} / 0{archives.length}
                    </span>

                    <button
                      className="archive-viewer-nav"
                      onClick={nextArchive}
                      aria-label="Next image"
                      type="button"
                    >
                      →
                    </button>
                  </div>
                </div>

                {/* PROGRESS */}

                <div className="archive-viewer-progress">
                  {archives.map((archive, index) => (
                    <button
                      key={archive.id}
                      className={`archive-progress-item ${
                        index === activeArchive ? "active" : ""
                      }`}
                      onClick={() => setActiveArchive(index)}
                      aria-label={`Go to image ${archive.id}`}
                      type="button"
                    >
                      <span></span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}

export default CinematicArchive;
