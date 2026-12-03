import "../css/cinematicArchive.css";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const archiveMemories = {
  chapterOne: [
    {
      id: 1,
      title: "THE BEGINNING",
      caption: "HackHeist 1.0 — The first chapter.",
      image: "",
    },
    {
      id: 2,
      title: "THE FIRST HEIST",
      caption: "The moments that started it all.",
      image: "",
    },
    {
      id: 3,
      title: "THE CREW",
      caption: "Every great heist begins with a team.",
      image: "",
    },
    {
      id: 4,
      title: "THE EXPERIENCE",
      caption: "A memory from HackHeist 1.0.",
      image: "",
    },
    {
      id: 5,
      title: "THE LEGACY",
      caption: "The beginning of something bigger.",
      image: "",
    },
  ],

  chapterTwo: [
    {
      id: 6,
      title: "THE EVOLUTION",
      caption: "HackHeist 2.0 — Bigger. Better. Bolder.",
      image: "",
    },
    {
      id: 7,
      title: "THE NEXT HEIST",
      caption: "A new chapter in the story.",
      image: "",
    },
    {
      id: 8,
      title: "THE CREW",
      caption: "The people behind the operation.",
      image: "",
    },
    {
      id: 9,
      title: "THE EXPERIENCE",
      caption: "A memory from HackHeist 2.0.",
      image: "",
    },
    {
      id: 10,
      title: "THE LEGACY",
      caption: "The story continues.",
      image: "",
    },
  ],
};

export default function CinematicArchive() {
  const [activeChapter, setActiveChapter] = useState(1);
  const [selectedMemory, setSelectedMemory] = useState(null);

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
            <div
              className="archive-photo photo-one"
              onClick={() => setSelectedMemory(archiveMemories.chapterOne[0])}
            >
              <div className="photo-placeholder">
                <span>MEMORY 01</span>
              </div>
            </div>

            <div
              className="archive-photo photo-two"
              onClick={() => setSelectedMemory(archiveMemories.chapterOne[1])}
            >
              <div className="photo-placeholder">
                <span>MEMORY 02</span>
              </div>
            </div>

            <div
              className="archive-photo photo-three"
              onClick={() => setSelectedMemory(archiveMemories.chapterOne[2])}
            >
              <div className="photo-placeholder">
                <span>MEMORY 03</span>
              </div>
            </div>

            <div
              className="archive-photo photo-four"
              onClick={() => setSelectedMemory(archiveMemories.chapterOne[3])}
            >
              <div className="photo-placeholder">
                <span>MEMORY 04</span>
              </div>
            </div>

            <div
              className="archive-photo photo-five"
              onClick={() => setSelectedMemory(archiveMemories.chapterOne[4])}
            >
              <div className="photo-placeholder">
                <span>MEMORY 05</span>
              </div>
            </div>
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
  {/* MEMORY 06 */}
  <div
    className="archive-photo photo-one"
    onClick={() => setSelectedMemory(archiveMemories.chapterTwo[0])}
  >
    <div className="photo-placeholder">
      <span>MEMORY 06</span>
    </div>
  </div>

  {/* MEMORY 07 */}
  <div
    className="archive-photo photo-two"
    onClick={() => setSelectedMemory(archiveMemories.chapterTwo[1])}
  >
    <div className="photo-placeholder">
      <span>MEMORY 07</span>
    </div>
  </div>

  {/* MEMORY 08 */}
  <div
    className="archive-photo photo-three"
    onClick={() => setSelectedMemory(archiveMemories.chapterTwo[2])}
  >
    <div className="photo-placeholder">
      <span>MEMORY 08</span>
    </div>
  </div>

  {/* MEMORY 09 */}
  <div
    className="archive-photo photo-four"
    onClick={() => setSelectedMemory(archiveMemories.chapterTwo[3])}
  >
    <div className="photo-placeholder">
      <span>MEMORY 09</span>
    </div>
  </div>

  {/* MEMORY 10 */}
  <div
    className="archive-photo photo-five"
    onClick={() => setSelectedMemory(archiveMemories.chapterTwo[4])}
  >
    <div className="photo-placeholder">
      <span>MEMORY 10</span>
    </div>
  </div>
</motion.div>
        </div>
      </div>

      {/* ARCHIVE FOOTER */}
      <div className="archive-footer">
        <span>01 — 02</span>
        <p>THE STORY CONTINUES</p>
        <span>HACKHEIST</span>
      </div>
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            className="memory-viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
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
                className="memory-viewer-close"
                onClick={() => setSelectedMemory(null)}
              >
                ×
              </button>

              <div className="memory-viewer-navigation">
                <button
                  className="memory-nav-button"
                  onClick={() => {
                    const memories =
                      selectedMemory.id <= 5
                        ? archiveMemories.chapterOne
                        : archiveMemories.chapterTwo;

                    const currentIndex = memories.findIndex(
                      (memory) => memory.id === selectedMemory.id,
                    );

                    const previousIndex =
                      (currentIndex - 1 + memories.length) % memories.length;

                    setSelectedMemory(memories[previousIndex]);
                  }}
                >
                  ←
                </button>
              

              <div className="memory-viewer-image">
                {selectedMemory.image ? (
                  <img src={selectedMemory.image} alt={selectedMemory.title} />
                ) : (
                  <span>{selectedMemory.title}</span>
                )}
              </div>

              <button
  className="memory-nav-button"
  onClick={() => {
    const memories =
      selectedMemory.id <= 5
        ? archiveMemories.chapterOne
        : archiveMemories.chapterTwo;

    const currentIndex = memories.findIndex(
      (memory) => memory.id === selectedMemory.id
    );

    const nextIndex = (currentIndex + 1) % memories.length;

    setSelectedMemory(memories[nextIndex]);
  }}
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
      </AnimatePresence>
    </section>
  );
}
