import "../css/cinematicArchive.css";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";

/*
  HOW TO ADD / CHANGE PHOTOS
  --------------------------
  1. Put the picture inside  public/Past-Heist/
  2. Write its path here as  "/Past-Heist/<file-name>"  (case-sensitive!)
  A slot with image: "" keeps showing the "MEMORY 0X" placeholder.
*/
const archiveMemories = {
  chapterOne: [
    {
      id: 1,
      title: "THE CREW",
      caption: "Operation 001.",
      image: "/Past-Heist/The-Crew.jpg",
    },
    {
      id: 2,
      title: "THE EXECUTION",
      caption: "24 hours of chaos.",
      image: "/Past-Heist/The-Execution.JPG",
    },
    {
      id: 3,
      title: "THE MASTERMINDS",
      caption: "Building the future.",
      image: "/Past-Heist/The-Masterminds.JPG",
    },
    {
      id: 4,
      title: "THE AFTERMATH",
      caption: "Mission complete.",
      image: "/Past-Heist/The-Aftermath.jpg",
    },
    {
      id: 5,
      title: "THE MEMORIES",
      caption: "Another successful heist.",
      image: "/Past-Heist/The-Memories.jpg",
    },
  ],

  chapterTwo: [
    {
      id: 6,
      title: "THE EVOLUTION",
      caption: "HackHeist 2.0 — Bigger. Better. Bolder.",
      image: "/Past-Heist/show.jpg",
    },
    {
      id: 7,
      title: "THE NEXT HEIST",
      caption: "A new chapter in the story.",
      image: "/Past-Heist/audi.jpg",
    },
    {
      id: 8,
      title: "THE CREW",
      caption: "The people behind the operation.",
      image: "/Past-Heist/crew.jpg",
    },
    {
      id: 9,
      title: "THE EXPERIENCE",
      caption: "A memory from HackHeist 2.0.",
      image: "/Past-Heist/runnerup.jpg",
    },
    {
      id: 10,
      title: "THE LEGACY",
      caption: "The story continues.",
      image: "/Past-Heist/heist-crew.jpg",
    },
  ],
};

const photoClasses = [
  "photo-one",
  "photo-two",
  "photo-three",
  "photo-four",
  "photo-five",
];

function MemoryPhoto({ memory, index, onSelect }) {
  return (
    <div
      className={`archive-photo ${photoClasses[index]}`}
      onClick={() => onSelect(memory)}
    >
      <div className="photo-placeholder">
        {memory.image ? (
          <img
            src={memory.image}
            alt={memory.title}
            loading="lazy"
            decoding="async"
            draggable="false"
          />
        ) : (
          <span>MEMORY {String(memory.id).padStart(2, "0")}</span>
        )}
      </div>
    </div>
  );
}

export default function CinematicArchive() {
  const [activeChapter, setActiveChapter] = useState(1);
  const [selectedMemory, setSelectedMemory] = useState(null);

  // direction: -1 = previous, 1 = next (stays inside the current chapter)
  const stepMemory = useCallback((direction) => {
    setSelectedMemory((current) => {
      if (!current) return current;
      const memories =
        current.id <= 5
          ? archiveMemories.chapterOne
          : archiveMemories.chapterTwo;

      const currentIndex = memories.findIndex(
        (memory) => memory.id === current.id,
      );

      const nextIndex =
        (currentIndex + direction + memories.length) % memories.length;

      return memories[nextIndex];
    });
  }, []);

  const isViewerOpen = Boolean(selectedMemory);

  useEffect(() => {
    if (!isViewerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedMemory(null);
      } else if (event.key === "ArrowLeft") {
        stepMemory(-1);
      } else if (event.key === "ArrowRight") {
        stepMemory(1);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isViewerOpen, stepMemory]);

  return (
    <section id="past-heists" className="cinematic-archive">
      {/* ARCHIVE INTRO */}
      <div className="archive-intro">
        <span className="archive-eyebrow">THE MEMORY ARCHIVE</span>

        <h2>
          TWO HEISTS.
          <br />
          <span>ONE LEGACY.</span>
        </h2>

        <p>
          Every heist leaves a story behind.
          <br />
          These are ours.
        </p>
      </div>

      {/* MEMORY BOOK */}
      <div
        className={`archive-book ${
          activeChapter === 1 ? "chapter-one-selected" : "chapter-two-selected"
        }`}
      >
        {/* CHAPTER SELECTOR */}
        <div className="archive-chapter-selector">
          <button
            className={`archive-chapter-button ${
              activeChapter === 1 ? "chapter-active" : ""
            }`}
            onClick={() => setActiveChapter(1)}
          >
            <span className="chapter-number">01</span>
            <span className="chapter-button-label">THE BEGINNING</span>
          </button>

          <div className="chapter-selector-divider" />

          <button
            className={`archive-chapter-button ${
              activeChapter === 2 ? "chapter-active" : ""
            }`}
            onClick={() => setActiveChapter(2)}
          >
            <span className="chapter-number">02</span>
            <span className="chapter-button-label">THE EVOLUTION</span>
          </button>
        </div>

        {/* CHAPTER ONE */}
        <div className="archive-page archive-page-one">
          <div className="archive-chapter-heading">
            <span>CHAPTER 01</span>
            <h3>THE BEGINNING</h3>
            <p>HACKHEIST 1.0</p>
          </div>

          <motion.div
            className="archive-wall archive-wall-one"
            animate={{
              opacity: activeChapter === 1 ? 1 : 0.35,
              scale: activeChapter === 1 ? 1 : 0.96,
              filter: activeChapter === 1 ? "blur(0px)" : "blur(1px)",
            }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            {archiveMemories.chapterOne.map((memory, index) => (
              <MemoryPhoto
                key={memory.id}
                memory={memory}
                index={index}
                onSelect={setSelectedMemory}
              />
            ))}
          </motion.div>
        </div>

        {/* BOOK SPINE */}
        <div className="archive-book-spine">
          <span>HACKHEIST ARCHIVES</span>
        </div>

        {/* CHAPTER TWO */}
        <div className="archive-page archive-page-two">
          <div className="archive-chapter-heading">
            <span>CHAPTER 02</span>
            <h3>THE EVOLUTION</h3>
            <p>HACKHEIST 2.0</p>
          </div>

          <motion.div
            className="archive-wall archive-wall-two"
            animate={{
              opacity: activeChapter === 2 ? 1 : 0.35,
              scale: activeChapter === 2 ? 1 : 0.96,
              filter: activeChapter === 2 ? "blur(0px)" : "blur(1px)",
            }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            {archiveMemories.chapterTwo.map((memory, index) => (
              <MemoryPhoto
                key={memory.id}
                memory={memory}
                index={index}
                onSelect={setSelectedMemory}
              />
            ))}
          </motion.div>
        </div>
      </div>

      {/* ARCHIVE FOOTER */}
      <div className="archive-footer">
        <span>01 — 02</span>
        <p>THE STORY CONTINUES</p>
        <span>HACKHEIST</span>
      </div>

      {/* FULLSCREEN MEMORY VIEWER */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedMemory && (
              <motion.div
                className="memory-viewer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedMemory(null)}
                role="dialog"
                aria-modal="true"
                aria-label={selectedMemory.title}
              >
                <motion.div
                  className="memory-viewer-content"
                  initial={{ scale: 0.85, y: 30 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.85, y: 30 }}
                  transition={{ duration: 0.4 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    className="memory-viewer-close"
                    onClick={() => setSelectedMemory(null)}
                    aria-label="Close memory viewer"
                  >
                    ×
                  </button>

                  <div className="memory-viewer-navigation">
                    <button
                      type="button"
                      className="memory-nav-button"
                      onClick={() => stepMemory(-1)}
                      aria-label="Previous memory"
                    >
                      ←
                    </button>

                    <div className="memory-viewer-image">
                      {selectedMemory.image ? (
                        <img
                          key={selectedMemory.id}
                          src={selectedMemory.image}
                          alt={selectedMemory.title}
                          decoding="async"
                        />
                      ) : (
                        <span>{selectedMemory.title}</span>
                      )}
                    </div>

                    <button
                      type="button"
                      className="memory-nav-button"
                      onClick={() => stepMemory(1)}
                      aria-label="Next memory"
                    >
                      →
                    </button>
                  </div>

                  <div className="memory-viewer-caption">
                    <span>FROM THE ARCHIVES</span>
                    <h3>{selectedMemory.title}</h3>
                    <p>{selectedMemory.caption}</p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
