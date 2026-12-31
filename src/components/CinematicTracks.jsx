import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import "../css/cinematicTracks.css";

const sectors = [
  {
    id: "ai",
    number: "01",
    name: "ARTIFICIAL INTELLIGENCE",
    shortName: "AI / ML",
    tagline: "NEURAL & GEN-AI",
    codeTag: "CORE-01",
    signalLevel: 92,
    codename: "THE INTELLIGENCE",
    briefingNote:
      "Train intelligence that sees, predicts, and automates before anyone else reacts.",
    color: "#9bb8d5",
    icon: "ai",
    position: { x: 50, y: 15 },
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
    tagline: "CHAIN & DEFI",
    codeTag: "NODE-02",
    signalLevel: 84,
    codename: "THE DECENTRALIZED NETWORK",
    briefingNote:
      "Build trustless protocols where code enforces every rule of the operation.",
    color: "#c5a477",
    icon: "web3",
    position: { x: 22, y: 31 },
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
    tagline: "SEC & DEFENSE",
    codeTag: "SHIELD-03",
    signalLevel: 96,
    codename: "THE DEFENSE PROTOCOL",
    briefingNote:
      "Spot every vulnerability and lock down the perimeter before the breach.",
    color: "#d76558",
    icon: "cyber",
    position: { x: 82, y: 31 },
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
    tagline: "QUANT & PAY",
    codeTag: "VAULT-04",
    signalLevel: 88,
    codename: "THE FINANCIAL ENGINE",
    briefingNote:
      "Re-engineer how value moves — faster, smarter, and built for scale.",
    color: "#9eb99a",
    icon: "fintech",
    position: { x: 22, y: 69 },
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
    tagline: "EDGE & SENSORS",
    codeTag: "MESH-05",
    signalLevel: 80,
    codename: "THE PHYSICAL NETWORK",
    briefingNote:
      "Connect sensors, edge devices, and hardware so the physical world obeys your signal.",
    color: "#8dbac5",
    icon: "iot",
    position: { x: 82, y: 69 },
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
    tagline: "OPEN WILDCARD",
    codeTag: "NOVA-06",
    signalLevel: 90,
    codename: "THE UNKNOWN",
    briefingNote:
      "No fixed blueprint here — invent the wildcard move nobody saw coming.",
    color: "#b9a1cf",
    icon: "innovation",
    position: { x: 50, y: 85 },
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
  // Heavy primary conduits from Central HH Command (500, 300)
  { from: "center", to: "ai", kind: "spoke", x1: 500, y1: 300, x2: 500, y2: 90, d: "M500 300 L500 90" },
  { from: "center", to: "web3", kind: "spoke", x1: 500, y1: 300, x2: 220, y2: 186, d: "M500 300 L220 186" },
  { from: "center", to: "cyber", kind: "spoke", x1: 500, y1: 300, x2: 820, y2: 186, d: "M500 300 L820 186" },
  { from: "center", to: "fintech", kind: "spoke", x1: 500, y1: 300, x2: 220, y2: 414, d: "M500 300 L220 414" },
  { from: "center", to: "iot", kind: "spoke", x1: 500, y1: 300, x2: 820, y2: 414, d: "M500 300 L820 414" },
  { from: "center", to: "innovation", kind: "spoke", x1: 500, y1: 300, x2: 500, y2: 510, d: "M500 300 L500 510" },

  // Outer tactical ring links
  { from: "ai", to: "web3", kind: "ring", d: "M500 90 L220 186" },
  { from: "ai", to: "cyber", kind: "ring", d: "M500 90 L820 186" },
  { from: "web3", to: "fintech", kind: "ring", d: "M220 186 L220 414" },
  { from: "cyber", to: "iot", kind: "ring", d: "M820 186 L820 414" },
  { from: "fintech", to: "innovation", kind: "ring", d: "M220 414 L500 510" },
  { from: "iot", to: "innovation", kind: "ring", d: "M820 414 L500 510" },

  // Cross-mesh relays
  { from: "web3", to: "cyber", kind: "cross", d: "M220 186 L820 186" },
  { from: "fintech", to: "iot", kind: "cross", d: "M220 414 L820 414" },
  { from: "web3", to: "iot", kind: "cross", d: "M220 186 L820 414" },
  { from: "cyber", to: "fintech", kind: "cross", d: "M820 186 L220 414" },
];

// Parallel micro-conduits alongside each main spoke for a heavy PCB bus look
const spokeFlanks = connections
  .filter((c) => c.kind === "spoke")
  .flatMap((c) => {
    const dx = c.x2 - c.x1;
    const dy = c.y2 - c.y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const startFrac = 0.24;
    const endFrac = 0.78;
    return [-1, 1].map((side) => {
      const ox = nx * 7 * side;
      const oy = ny * 7 * side;
      const sx = c.x1 + dx * startFrac + ox;
      const sy = c.y1 + dy * startFrac + oy;
      const mx = c.x1 + dx * 0.42 + ox * 1.65;
      const my = c.y1 + dy * 0.42 + oy * 1.65;
      const ex = c.x1 + dx * endFrac + ox;
      const ey = c.y1 + dy * endFrac + oy;
      return {
        key: `${c.to}-flank-${side}`,
        to: c.to,
        d: `M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${mx.toFixed(1)} ${my.toFixed(1)} L ${ex.toFixed(1)} ${ey.toFixed(1)}`,
        endX: ex,
        endY: ey,
      };
    });
  });

// Dense radial PCB bus traces radiating around Central HH Command
const pcbTraces = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2;
  const rInner = 74;
  const rMid = i % 2 === 0 ? 132 : 114;
  const rOuter = i % 3 === 0 ? 224 : i % 2 === 0 ? 196 : 164;
  const bend = (i % 2 === 0 ? 1 : -1) * 0.09;

  const x1 = 500 + Math.cos(angle) * rInner;
  const y1 = 300 + Math.sin(angle) * rInner;
  const x2 = 500 + Math.cos(angle) * rMid;
  const y2 = 300 + Math.sin(angle) * rMid;
  const x3 = 500 + Math.cos(angle + bend) * rOuter;
  const y3 = 300 + Math.sin(angle + bend) * rOuter;

  return {
    id: i,
    tone: i % 3 === 0 ? "teal" : "gold",
    d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)}`,
    padX: x3,
    padY: y3,
  };
});

// Degree tick marks around the central command ring
const hubTicks = Array.from({ length: 60 }, (_, i) => {
  const angle = (i / 60) * Math.PI * 2;
  const isMajor = i % 5 === 0;
  const r1 = isMajor ? 104 : 109;
  const r2 = 117;
  return {
    id: i,
    isMajor,
    x1: 500 + Math.cos(angle) * r1,
    y1: 300 + Math.sin(angle) * r1,
    x2: 500 + Math.cos(angle) * r2,
    y2: 300 + Math.sin(angle) * r2,
  };
});

// Normalized tip coordinates of the Professor's pointer stick in professor-tracks.webp
const POINTER_TIP_X_RATIO = 0.9834;
const POINTER_TIP_Y_RATIO = 0.0781;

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

function SectorNode({
  sector,
  selected,
  hovered,
  onSelect,
  onHover,
  nodeRef,
}) {
  const isHighlighted = selected || hovered;

  return (
    <motion.button
      ref={nodeRef}
      type="button"
      className={`sector-node sector-${sector.id} ${
        selected ? "sector-selected active" : ""
      } ${hovered ? "sector-hovered" : ""}`}
      style={{
        "--sector-color": sector.color,
        "--sector-x": `${sector.position.x}%`,
        "--sector-y": `${sector.position.y}%`,
      }}
      onClick={() => onSelect(sector.id)}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") onHover(sector.id);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "touch") onHover(null);
      }}
      onFocus={() => onHover(sector.id)}
      onBlur={() => onHover(null)}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      aria-label={`Explore ${sector.name}`}
      aria-pressed={selected}
    >
      <div className="sector-node-inner">
        <span className="sector-top-accent" aria-hidden="true" />
        <span className="sector-chamfer-line" aria-hidden="true" />

        <div className="sector-node-top">
          <div className="sector-title-group">
            <span className="sector-number">{sector.number}</span>
            <span className="sector-short-name">{sector.shortName}</span>
          </div>

          <span className="sector-status-dot" aria-hidden="true" />
        </div>

        <div className="sector-core-row">
          <div className="sector-holo-pad">
            <span className="holo-ring" aria-hidden="true" />
            <SectorGraphic type={sector.icon} active={isHighlighted} />
          </div>

          <div className="sector-telemetry">
            <span className="sector-code-tag">{sector.codeTag}</span>
            <span className="sector-tagline">{sector.tagline}</span>
            <div className="sector-meter" aria-hidden="true">
              <span
                className="sector-meter-fill"
                style={{ width: `${sector.signalLevel}%` }}
              />
            </div>
          </div>
        </div>

        <div className="sector-node-bottom">
          <span className="sector-status">
            {selected ? "LOCKED ON" : "ONLINE"}
          </span>

          <span className="sector-breach-cue">
            BREACH <span className="sector-arrow">↗</span>
          </span>
        </div>
      </div>

      <span className="sector-node-crosshair crosshair-tl" />
      <span className="sector-node-crosshair crosshair-tr" />
      <span className="sector-node-crosshair crosshair-bl" />
      <span className="sector-node-crosshair crosshair-br" />
    </motion.button>
  );
}

function CentralCommand({ focusSector, commandRef }) {
  return (
    <motion.div
      ref={commandRef}
      className={`tracks-command ${focusSector ? "command-active" : ""}`}
      style={{
        "--sector-color": focusSector?.color ?? "#b9a17a",
      }}
      animate={{ scale: focusSector ? 1.05 : 1 }}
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

function NetworkConnections({ focusSectorId, focusSector, isInView }) {
  const sectorColor = focusSector?.color ?? "#8dbac5";

  return (
    <svg
      className="tracks-connections"
      viewBox="0 0 1000 600"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ "--sector-color": sectorColor }}
    >
      {/* Dense radial PCB circuit bus traces */}
      <g className="pcb-trace-layer">
        {pcbTraces.map((trace) => (
          <g key={trace.id}>
            <path
              d={trace.d}
              className={`pcb-trace pcb-trace-${trace.tone}`}
            />
            <circle
              cx={trace.padX}
              cy={trace.padY}
              r="2.2"
              className={`pcb-pad pcb-pad-${trace.tone}`}
            />
          </g>
        ))}
      </g>

      {/* Orbital HUD rings + compass tick marks */}
      <g className="hub-hud-rings">
        <circle cx="500" cy="300" r="118" className="hud-ring hud-ring-inner" />
        <circle cx="500" cy="300" r="168" className="hud-ring hud-ring-mid" />
        <circle cx="500" cy="300" r="236" className="hud-ring hud-ring-outer" />
        {hubTicks.map((tick) => (
          <line
            key={tick.id}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            className={tick.isMajor ? "hub-tick-major" : "hub-tick-minor"}
          />
        ))}
      </g>

      {/* Flanking parallel micro-conduits on primary spokes */}
      {spokeFlanks.map((flank) => {
        const isActive = focusSectorId === flank.to;
        return (
          <g key={flank.key}>
            <path
              d={flank.d}
              className={`spoke-flank ${isActive ? "spoke-flank-active" : ""}`}
            />
            <circle
              cx={flank.endX}
              cy={flank.endY}
              r="2.3"
              className={`spoke-flank-node ${isActive ? "spoke-flank-node-active" : ""}`}
            />
          </g>
        );
      })}

      {/* Primary conduits & tactical mesh */}
      {connections.map((connection, index) => {
        const isActive =
          Boolean(focusSectorId) &&
          (connection.from === focusSectorId || connection.to === focusSectorId);
        const isSpoke = connection.kind === "spoke";

        return (
          <g key={`${connection.from}-${connection.to}-${index}`}>
            {isSpoke && (
              <path
                d={connection.d}
                className={`connection-halo ${
                  isActive ? "connection-halo-active" : ""
                }`}
              />
            )}

            <path
              d={connection.d}
              className={`connection-base connection-kind-${connection.kind}`}
            />

            <motion.path
              d={connection.d}
              className={`connection-highlight connection-kind-${connection.kind} ${
                isActive ? "connection-highlight-active" : ""
              }`}
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 1.0,
                delay: index * 0.04,
                ease: "easeInOut",
              }}
            />

            {isInView && (isSpoke || isActive) && (
              <motion.path
                d={connection.d}
                className={`connection-signal ${isActive ? "signal-boost" : "signal-ambient"}`}
                pathLength={1}
                strokeDasharray={isActive ? "0.14 0.86" : "0.06 0.94"}
                initial={{ strokeDashoffset: 1, opacity: 0 }}
                animate={{
                  strokeDashoffset: [1, 0],
                  opacity: isActive ? [0.2, 1, 0.9] : [0, 0.45, 0],
                }}
                transition={{
                  strokeDashoffset: {
                    duration: isActive ? 1.4 : 3.2,
                    delay: index * 0.18,
                    repeat: Infinity,
                    ease: "linear",
                  },
                  opacity: {
                    duration: isActive ? 1.4 : 3.2,
                    delay: index * 0.18,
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
  const [selectedSector, setSelectedSector] = useState(null);
  const [hoveredSector, setHoveredSector] = useState(null);
  const [pointerRay, setPointerRay] = useState(null);
  const [layoutTick, setLayoutTick] = useState(0);
  const [isTracksInView, setIsTracksInView] = useState(false);

  const tracksSectionRef = useRef(null);
  const stageRef = useRef(null);
  const professorImgRef = useRef(null);
  const commandRef = useRef(null);
  const sectorRefs = useRef({});

  const activeSector = sectors.find(
    (sector) => sector.id === selectedSector
  );

  const focusSectorId = selectedSector ?? hoveredSector;
  const focusSector = sectors.find((sector) => sector.id === focusSectorId) ?? null;

  useLayoutEffect(() => {
    const computeRay = () => {
      const stageEl = stageRef.current;
      const imgEl = professorImgRef.current;
      const targetEl = focusSectorId
        ? sectorRefs.current[focusSectorId]
        : commandRef.current;

      if (!stageEl || !imgEl || !targetEl) {
        setPointerRay(null);
        return;
      }

      const stageRect = stageEl.getBoundingClientRect();
      const imgRect = imgEl.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();

      if (!imgRect.width || !imgRect.height || !targetRect.width) {
        return;
      }

      const x1 = imgRect.left - stageRect.left + imgRect.width * POINTER_TIP_X_RATIO;
      const y1 = imgRect.top - stageRect.top + imgRect.height * POINTER_TIP_Y_RATIO;

      const x2 = targetRect.left - stageRect.left + targetRect.width * 0.5;
      const y2 = targetRect.top - stageRect.top + targetRect.height * 0.5;

      const cx = (x1 + x2) * 0.5;
      const cy = Math.min(y1, y2) - 24;

      setPointerRay({
        width: stageRect.width,
        height: stageRect.height,
        x1,
        y1,
        x2,
        y2,
        d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
      });
    };

    computeRay();

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(computeRay)
        : null;

    if (observer) {
      if (stageRef.current) observer.observe(stageRef.current);
      if (professorImgRef.current) observer.observe(professorImgRef.current);
    }

    window.addEventListener("resize", computeRay);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", computeRay);
    };
  }, [focusSectorId, layoutTick]);

  useEffect(() => {
    const el = tracksSectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsTracksInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsTracksInView(entry.isIntersecting),
      { rootMargin: "120px 0px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
      ref={tracksSectionRef}
      className={`cinematic-tracks ${isTracksInView ? "tracks-in-view" : ""}`}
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
            <span>THE PROFESSOR&apos;S BRIEFING // DOMAIN CLASSIFICATION</span>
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

          <motion.div
            className="professor-lecture-line"
            style={{ "--sector-color": focusSector?.color ?? "#d76558" }}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.5 }}
          >
            <span className="lecture-dot" />
            <AnimatePresence mode="wait">
              <motion.p
                key={focusSector?.id ?? "idle"}
                className="lecture-text"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                {focusSector ? (
                  <>
                    <strong>
                      {focusSector.number} // {focusSector.shortName}:
                    </strong>{" "}
                    {focusSector.briefingNote}
                  </>
                ) : (
                  <>
                    <strong>PLAN BRIEFING:</strong> Six disciplines, one central command — pick a track to inspect the blueprint.
                  </>
                )}
              </motion.p>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* CHARACTER + 6 BLOCKS & NETWORK (NO OUTER BOX) */}

        <motion.div
          ref={stageRef}
          className={`tracks-stage ${focusSector ? "stage-pointing" : ""}`}
          style={{ "--sector-color": focusSector?.color ?? "#d76558" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          {/* DYNAMIC POINTER RAY FROM PROFESSOR'S STICK TO TARGET TRACK */}
          {pointerRay && (
            <svg
              className="professor-pointer-svg"
              viewBox={`0 0 ${pointerRay.width} ${pointerRay.height}`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d={pointerRay.d}
                className={`professor-pointer-ray ${
                  focusSector ? "ray-locked" : "ray-idle"
                }`}
              />
              <circle
                cx={pointerRay.x1}
                cy={pointerRay.y1}
                r="4"
                className="professor-pointer-tip"
              />
            </svg>
          )}

          {/* LEFT: PROFESSOR IN TEACHER PRESENTATION ANGLE */}
          <div className="tracks-character">
            <div className="professor-rim-glow" aria-hidden="true" />
            <div className="professor-board-shadow" aria-hidden="true" />
            <img
              ref={professorImgRef}
              src="/assets/professor-tracks.webp"
              alt="The Professor standing beside the board and teaching the six operation sectors"
              className="professor-character-img"
              width={844}
              height={1523}
              loading="lazy"
              decoding="async"
              draggable="false"
              onLoad={() => setLayoutTick((n) => n + 1)}
            />
          </div>

          {/* RIGHT: TILTED 6-TRACK NETWORK BOARD (NO OUTER BOX) */}
          <div className="tracks-board-perspective">
            <div className="tracks-board">
              <div className="tracks-map">
                {/* RADAR */}

                <div className="map-radar">
                  <span className="map-radar-ring map-radar-ring-1" />
                  <span className="map-radar-ring map-radar-ring-2" />
                  <span className="map-radar-ring map-radar-ring-3" />
                  <span className="map-radar-ring map-radar-ring-4" />
                  <span className="map-radar-arc" />
                  <span className="map-radar-sweep" />
                </div>

                {/* CONNECTIONS */}

                <NetworkConnections
                  focusSectorId={focusSectorId}
                  focusSector={focusSector}
                  isInView={isTracksInView}
                />

                {/* SECTORS */}

                {sectors.map((sector) => (
                  <SectorNode
                    key={sector.id}
                    sector={sector}
                    selected={selectedSector === sector.id}
                    hovered={hoveredSector === sector.id}
                    onSelect={setSelectedSector}
                    onHover={setHoveredSector}
                    nodeRef={(el) => {
                      sectorRefs.current[sector.id] = el;
                    }}
                  />
                ))}

                {/* CENTRAL COMMAND */}

                <CentralCommand
                  focusSector={focusSector}
                  commandRef={commandRef}
                />
              </div>
            </div>
          </div>
        </motion.div>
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
