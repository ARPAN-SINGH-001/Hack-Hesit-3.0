
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { useOnScreen } from "../utils/useOnScreen";
import "../css/cinematicTracks.css";

const sectors = [
  {
    id: "ai",
    number: "01",
    name: "ARTIFICIAL INTELLIGENCE",
    shortName: "AI / ML",
    codename: "THE INTELLIGENCE",
    color: "#9bb8d5",
    icon: "ai",
    position: { x: 50, y: 12 },
    description:
      "Develop intelligent, data-driven solutions that address complex real-world challenges. Explore machine learning models, predictive analytics, computer vision, natural language processing, and generative AI to build applications that enhance automation, decision-making, and problem-solving.",
    focusAreas: [
      "Machine Learning Models",
      "Predictive Analytics",
      "Computer Vision & NLP",
      "Generative AI & Automation",
    ],
  },
  {
    id: "web3",
    number: "02",
    name: "WEB3 & BLOCKCHAIN",
    shortName: "WEB3",
    codename: "THE DECENTRALIZED NETWORK",
    color: "#c5a477",
    icon: "web3",
    position: { x: 20, y: 30 },
    description:
      "Explore the potential of decentralised technologies to transform digital interactions. Develop smart contracts, blockchain-based applications, secure transaction systems, and decentralised platforms that promote transparency, trust, digital ownership, and innovation.",
    focusAreas: [
      "Smart Contracts",
      "Decentralised Platforms",
      "Secure Transactions",
      "Digital Ownership",
    ],
  },
  {
    id: "cyber",
    number: "03",
    name: "CYBERSECURITY",
    shortName: "CYBER",
    codename: "THE DEFENSE PROTOCOL",
    color: "#d76558",
    icon: "cyber",
    position: { x: 80, y: 30 },
    description:
      "Address emerging digital threats through innovative security solutions. Identify system vulnerabilities, strengthen data protection, develop threat-detection mechanisms, and design secure architectures that safeguard digital infrastructure, networks, and sensitive information.",
    focusAreas: [
      "Vulnerability Analysis",
      "Data Protection",
      "Threat Detection",
      "Secure Architectures",
    ],
  },
  {
    id: "fintech",
    number: "04",
    name: "FINTECH",
    shortName: "FINTECH",
    codename: "THE FINANCIAL ENGINE",
    color: "#9eb99a",
    icon: "fintech",
    position: { x: 20, y: 70 },
    description:
      "Transform financial services through technology-driven innovation. Build intelligent payment systems, digital banking solutions, financial analytics tools, and automated platforms that improve transaction efficiency, accessibility, security, and financial inclusion.",
    focusAreas: [
      "Intelligent Payments",
      "Digital Banking",
      "Financial Analytics",
      "Financial Inclusion",
    ],
  },
  {
    id: "iot",
    number: "05",
    name: "IoT & HARDWARE",
    shortName: "IoT",
    codename: "THE PHYSICAL NETWORK",
    color: "#8dbac5",
    icon: "iot",
    position: { x: 80, y: 70 },
    description:
      "Create intelligent hardware solutions that connect devices, systems, and environments. Explore sensor networks, embedded systems, edge computing, and smart automation to develop practical applications that enhance connectivity, efficiency, and real-world experiences.",
    focusAreas: [
      "Sensor Networks",
      "Embedded Systems",
      "Edge Computing",
      "Smart Automation",
    ],
  },
  {
    id: "innovation",
    number: "06",
    name: "OPEN INNOVATION",
    shortName: "INNOVATION",
    codename: "THE UNKNOWN",
    color: "#b9a1cf",
    icon: "innovation",
    position: { x: 50, y: 88 },
    description:
      "Explore ideas beyond predefined technological domains and develop solutions to meaningful real-world challenges. Combine creativity, emerging technologies, and interdisciplinary approaches to build innovative applications, impactful products, and scalable solutions.",
    focusAreas: [
      "Interdisciplinary Tech",
      "Creative Problem-Solving",
      "Impactful Products",
      "Scalable Solutions",
    ],
  },
];

const connections = [
  { from: "ai", to: "web3", d: "M500 100 L205 180" },
  { from: "ai", to: "cyber", d: "M500 100 L795 180" },
  { from: "web3", to: "cyber", d: "M205 180 L795 180" },
  { from: "web3", to: "fintech", d: "M205 180 L205 420" },
  { from: "cyber", to: "iot", d: "M795 180 L795 420" },
  { from: "fintech", to: "iot", d: "M205 420 L795 420" },
  { from: "fintech", to: "innovation", d: "M205 420 L500 520" },
  { from: "iot", to: "innovation", d: "M795 420 L500 520" },
  { from: "ai", to: "innovation", d: "M500 100 L500 520" },
  { from: "web3", to: "iot", d: "M205 180 L795 420" },
  { from: "cyber", to: "fintech", d: "M795 180 L205 420" },
];

function SectorGraphic({ type, active }) {
  return (
    <div
      className={`sector-graphic sector-graphic-${type} ${
        active ? "graphic-active" : ""
      }`}
    >
      {type === "ai" && (
        <div className="neural-visual">
          {[0, 1, 2, 3, 4, 5, 6].map((node) => (
            <span key={node} className={`neural-node neural-node-${node}`} />
          ))}
          <span className="neural-core" />
        </div>
      )}

      {type === "web3" && (
        <div className="blockchain-visual">
          {[0, 1, 2].map((block) => (
            <span key={block} className={`chain-block chain-block-${block}`}>
              <span />
              <span />
              <span />
            </span>
          ))}
          <span className="chain-link chain-link-one" />
          <span className="chain-link chain-link-two" />
        </div>
      )}

      {type === "cyber" && (
        <div className="radar-visual">
          <span className="radar-ring radar-ring-one" />
          <span className="radar-ring radar-ring-two" />
          <span className="radar-ring radar-ring-three" />
          <span className="radar-sweep" />
          <span className="radar-blip radar-blip-one" />
          <span className="radar-blip radar-blip-two" />
          <span className="radar-center" />
        </div>
      )}

      {type === "fintech" && (
        <div className="finance-visual">
          {[25, 45, 32, 68, 90].map((height, index) => (
            <span
              key={index}
              className={`finance-bar finance-bar-${index + 1}`}
              style={{ height: `${height}%` }}
            />
          ))}
          <svg viewBox="0 0 100 60" className="finance-line">
            <path d="M2 48 L20 38 L34 43 L48 25 L62 32 L77 12 L96 5" />
          </svg>
        </div>
      )}

      {type === "iot" && (
        <div className="circuit-visual">
          <span className="circuit-chip">
            <span />
            <span />
            <span />
            <span />
          </span>

          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className={`circuit-path circuit-path-${i}`} />
          ))}

          <span className="circuit-pulse" />
        </div>
      )}

      {type === "innovation" && (
        <div className="innovation-visual">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className={`innovation-node innovation-node-${i}`} />
          ))}
          <span className="innovation-core" />
        </div>
      )}
    </div>
  );
}

function SectorNode({ sector, selected, onSelect }) {
  return (
    <motion.button
      type="button"
      className={`sector-node sector-${sector.id} ${
        selected ? "sector-selected" : ""
      }`}
      style={{
        "--sector-color": sector.color,
        "--sector-x": `${sector.position.x}%`,
        "--sector-y": `${sector.position.y}%`,
      }}
      onClick={() => onSelect(sector.id)}
      whileHover={{ scale: 1.045 }}
      whileTap={{ scale: 0.97 }}
      aria-label={`Explore ${sector.name}`}
      aria-pressed={selected}
    >
      <div className="sector-node-inner">
        <div className="sector-node-top">
          <span className="sector-number">{sector.number}</span>
          <span className="sector-status">
            {selected ? "LOCKED ON" : "AVAILABLE"}
          </span>
        </div>

        <SectorGraphic type={sector.icon} active={selected} />

        <div className="sector-node-bottom">
          <span className="sector-short-name">{sector.shortName}</span>
          <span className="sector-arrow">↗</span>
        </div>
      </div>

      <span className="sector-node-crosshair crosshair-tl" />
      <span className="sector-node-crosshair crosshair-tr" />
      <span className="sector-node-crosshair crosshair-bl" />
      <span className="sector-node-crosshair crosshair-br" />
    </motion.button>
  );
}

function CentralCommand({ activeSector }) {
  return (
    <motion.div
      className={`tracks-command ${
        activeSector ? "command-active" : ""
      }`}
      style={{
        "--sector-color": activeSector?.color ?? "#b9a17a",
      }}
      animate={{ scale: activeSector ? 1.05 : 1 }}
      transition={{ duration: 0.35 }}
    >
      <div className="command-outer-ring" />
      <div className="command-middle-ring" />

      <div className="command-inner">
        <span className="command-top-label">CENTRAL</span>
        <span className="command-name">HH</span>
        <span className="command-bottom-label">COMMAND</span>
      </div>

      <span className="command-cross command-cross-top" />
      <span className="command-cross command-cross-bottom" />
      <span className="command-cross command-cross-left" />
      <span className="command-cross command-cross-right" />
    </motion.div>
  );
}

function NetworkConnections({ selectedSector, activeSector }) {
  return (
    <svg
      className="tracks-connections"
      viewBox="0 0 1000 600"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {connections.map((connection, index) => {
        const isActive =
          selectedSector === connection.from ||
          selectedSector === connection.to;

        return (
          <g key={`${connection.from}-${connection.to}-${index}`}>
            <path d={connection.d} className="connection-base" />

            <motion.path
              d={connection.d}
              className={`connection-highlight ${
                isActive ? "connection-highlight-active" : ""
              }`}
              style={{
                "--sector-color": activeSector?.color ?? "#b9a17a",
              }}
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 1.2,
                delay: index * 0.07,
                ease: "easeInOut",
              }}
            />

            {isActive && (
              <motion.path
                d={connection.d}
                className="connection-signal"
                pathLength={1}
                strokeDasharray="0.08 0.92"
                initial={{ strokeDashoffset: 1, opacity: 0 }}
                animate={{
                  strokeDashoffset: [1, 0],
                  opacity: [0, 1, 0.8],
                }}
                transition={{
                  strokeDashoffset: {
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear",
                  },
                  opacity: {
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear",
                  },
                }}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

export default function CinematicTracks() {
  const [sectionRef, isOnScreen] = useOnScreen("250px 0px");
  const [selectedSector, setSelectedSector] = useState(null);

  const activeSector = sectors.find(
    (sector) => sector.id === selectedSector
  );

  useEffect(() => {
    if (!selectedSector) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedSector(null);
      } else if (event.key === "ArrowRight") {
        const currentIndex = sectors.findIndex((s) => s.id === selectedSector);
        const nextIndex = (currentIndex + 1) % sectors.length;
        setSelectedSector(sectors[nextIndex].id);
      } else if (event.key === "ArrowLeft") {
        const currentIndex = sectors.findIndex((s) => s.id === selectedSector);
        const prevIndex = (currentIndex - 1 + sectors.length) % sectors.length;
        setSelectedSector(sectors[prevIndex].id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedSector]);

  const stepSector = (direction) => {
    if (!selectedSector) return;
    const currentIndex = sectors.findIndex((s) => s.id === selectedSector);
    const nextIndex = (currentIndex + direction + sectors.length) % sectors.length;
    setSelectedSector(sectors[nextIndex].id);
  };

  return (
    <section
      ref={sectionRef}
      className={`cinematic-tracks ${isOnScreen ? "" : "tracks--offscreen"}`}
      id="tracks"
    >
      <div className="tracks-container">
        {/* SECTION HEADER */}

        <div className="tracks-header">
          <motion.div
            className="tracks-eyebrow"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="tracks-eyebrow-line" />
            <span>OPERATION HH // DOMAIN CLASSIFICATION</span>
            <span className="tracks-eyebrow-line" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            THE SIX
            <span> OPERATION SECTORS</span>
          </motion.h2>

          <motion.p
            className="tracks-subtitle"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.5 }}
          >
            Six disciplines. Six entry points. One operation.
            <br />
            Select a sector to access its intelligence.
          </motion.p>
        </div>

        {/* TACTICAL MAP */}

        <motion.div
          className="tracks-map-shell"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="tracks-map-topbar">
            <div className="map-topbar-left">
              <span className="map-live-dot" />
              <span>TACTICAL NETWORK</span>
            </div>

            <span className="map-coordinates">GRID // HH-06</span>
          </div>

          <div className="tracks-map">
            <div className="map-scanline" />

            <div className="map-grid" />
            <div className="map-grid map-grid-secondary" />

            {/* RADAR */}

            <div className="map-radar">
              <span className="map-radar-ring map-radar-ring-1" />
              <span className="map-radar-ring map-radar-ring-2" />
              <span className="map-radar-ring map-radar-ring-3" />
              <span className="map-radar-sweep" />
            </div>

            {/* MAP DECORATION */}

            <div className="map-coordinate map-coordinate-top">
              40° // 01 // 06
            </div>

            <div className="map-coordinate map-coordinate-bottom">
              OPERATIONAL GRID // ACTIVE
            </div>

            <div className="map-edge-label map-edge-left">
              INTELLIGENCE NETWORK
            </div>

            <div className="map-edge-label map-edge-right">
              SECURE CONNECTION
            </div>

            {/* CONNECTIONS */}

            <NetworkConnections
              selectedSector={selectedSector}
              activeSector={activeSector}
            />

            {/* SECTORS */}

            {sectors.map((sector) => (
              <SectorNode
                key={sector.id}
                sector={sector}
                selected={selectedSector === sector.id}
                onSelect={setSelectedSector}
              />
            ))}

            {/* CENTRAL COMMAND */}

            <CentralCommand activeSector={activeSector} />

            {/* MAP SCAN */}

            <div className="map-scan-line" />
          </div>

          {/* MAP FOOTER */}

          <div className="tracks-map-footer">
            <span>
              <span className="footer-status-dot" />
              06 SECTORS IDENTIFIED
            </span>

            <span>
              {selectedSector
                ? `SECTOR ${activeSector.number} SELECTED`
                : "AWAITING SECTOR SELECTION"}
            </span>
          </div>
        </motion.div>

        {/* SECTION FOOTER */}

        <div className="tracks-section-footer">
          <span>CLASSIFICATION // DOMAIN SPECIALIZATIONS</span>
          <span>HH-TRACKS-006</span>
        </div>
      </div>

      {/* TRACK DESCRIPTION CARD MODAL */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {activeSector && (
              <motion.div
                className="track-card-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedSector(null)}
                role="dialog"
                aria-modal="true"
                aria-label={`${activeSector.name} briefing`}
              >
                <div className="track-card-backdrop" />

                <motion.div
                  key={activeSector.id}
                  className="track-detail-card"
                  style={{ "--sector-color": activeSector.color }}
                  initial={{ opacity: 0, y: 32, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.95 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  onClick={(event) => event.stopPropagation()}
                >
                  <span className="track-card-corner track-card-corner-tl" />
                  <span className="track-card-corner track-card-corner-tr" />
                  <span className="track-card-corner track-card-corner-bl" />
                  <span className="track-card-corner track-card-corner-br" />

                  <div className="track-detail-header">
                    <div className="track-detail-eyebrow">
                      <span className="track-detail-dot" />
                      <span>SECTOR {activeSector.number}</span>
                    </div>

                    <button
                      type="button"
                      className="track-detail-close"
                      onClick={() => setSelectedSector(null)}
                      aria-label="Close track briefing"
                    >
                      ×
                    </button>
                  </div>

                  <div className="track-detail-body">
                    <div className="track-detail-visual">
                      <SectorGraphic type={activeSector.icon} active />
                    </div>

                    <div className="track-detail-info">
                      <h3>{activeSector.name}</h3>
                      <p className="track-detail-description">
                        {activeSector.description}
                      </p>

                      <div className="track-detail-focus">
                        <span className="track-detail-focus-label">KEY OBJECTIVES</span>
                        <div className="track-detail-tags">
                          {activeSector.focusAreas.map((area) => (
                            <span key={area} className="track-detail-tag">
                              {area}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="track-detail-footer">
                    <button
                      type="button"
                      className="track-detail-nav"
                      onClick={() => stepSector(-1)}
                      aria-label="Previous track"
                    >
                      ← PREV TRACK
                    </button>

                    <span className="track-detail-counter">
                      {activeSector.number} / 0{sectors.length}
                    </span>

                    <button
                      type="button"
                      className="track-detail-nav"
                      onClick={() => stepSector(1)}
                      aria-label="Next track"
                    >
                      NEXT TRACK →
                    </button>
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
