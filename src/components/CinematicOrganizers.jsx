import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import "../css/cinematicOrganizers.css";

/* =========================================
   OPERATIVE DATABASE
========================================= */

const crew = [
  {
    id: 1,
    name: "SRISHTI RUHAL",
    role: "LEAD",
    x: 12,
    y: 12,
    rotation: -5,
  },
  { id: 2, name: "TANISHQ TALIYAN", role: "LEAD", x: 29, y: 8, rotation: 3 },
  {
    id: 3,
    name: "RIYA TYAGI",
    role: "CREATIVE",
    x: 44,
    y: 13,
    rotation: -2,
  },
  {
    id: 4,
    name: "SAIANSHI",
    role: "CREATIVE",
    x: 61,
    y: 10,
    rotation: 4,
  },
  { id: 5, name: "HARSHIKA KAUSHIK", role: "MANAGEMENT AND OPERATIONS", x: 79, y: 13, rotation: -4 },
  {
    id: 6,
    name: "NAITIK BALIYAN",
    role: "MANAGEMENT AND OPERATIONS",
    x: 92,
    y: 27,
    rotation: 5,
  },

  { id: 7, name: "SHAGUN JAGGI", role: "OUTREACH AND PR", x: 8, y: 34, rotation: 3 },
  { id: 8, name: "ANIMA GUPTA", role: "OUTREACH AND PR", x: 23, y: 31, rotation: -4 },
  {
    id: 9,
    name: "SURYANSH BHARDWAJ",
    role: "VIDEO AND VISUAL",
    x: 33,
    y: 43,
    rotation: 2,
  },
  {
    id: 10,
    name: "SURYA SONI",
    role: "VIDEO AND VISUAL",
    x: 11,
    y: 55,
    rotation: -3,
  },

  { id: 11, name: "DEVANSH MALIK", role: "VIDEO AND VISUAL", x: 71, y: 32, rotation: 4 },
  {
    id: 12,
    name: "ARPAN SINGH",
    role: "TECHNICAL",
    x: 89,
    y: 43,
    rotation: -5,
  },
  {
    id: 13,
    name: "HARDIK DHAWAN",
    role: "TECHNICAL",
    x: 79,
    y: 57,
    rotation: 3,
  },

  { id: 14, name: "CHIRAG MISHRA", role: "TECHNICAL", x: 8, y: 77, rotation: -4 },
  {
    id: 15,
    name: "ISHIKA SHARMA",
    role: "SOCIAL MEDAIA",
    x: 25,
    y: 86,
    rotation: 5,
  },
  {
    id: 16,
    name: "ANSHIKA MALIK",
    role: "SOCAIAL MEDIA",
    x: 40,
    y: 78,
    rotation: -2,
  },
  {
    id: 17,
    name: "KHUSHBU RAWAT",
    role: "CONTENT",
    x: 60,
    y: 82,
    rotation: 4,
  },
  { id: 18, name: "VIVAN JAIN", role: "GRAPHIC", x: 77, y: 86, rotation: -5 },
  {
    id: 19,
    name: "SHANU TOMAR",
    role: "GRAPHIC",
    x: 92,
    y: 74,
    rotation: 3,
  },

  {
    id: 20,
    name: "HARSH MAVI",
    role: "ORGANISER",
    x: 52,
    y: 26,
    rotation: -3,
  },
];

/* =========================================
   INTELLIGENCE CONNECTIONS
========================================= */

const connections = [
  // TOP NETWORK
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],

  // LEFT NETWORK
  [1, 7],
  [7, 8],
  [8, 9],
  [9, 10],
  [7, 10],

  // RIGHT NETWORK
  [5, 11],
  [11, 12],
  [12, 13],
  [11, 13],
  [6, 12],

  // BOTTOM NETWORK
  [10, 14],
  [14, 15],
  [15, 16],
  [16, 17],
  [17, 18],
  [18, 19],
  [19, 13],

  // CENTRAL INTELLIGENCE
  [3, 20],
  [20, 9],
  [20, 11],
  [20, 16],
  [20, 17],

  // CROSS-INVESTIGATION
  [1, 8],
  [2, 9],
  [4, 11],
  [8, 15],
  [9, 16],
  [11, 17],
  [13, 18],
  [14, 16],
  [16, 18],
  [7, 14],
];

/* =========================================
   HELPERS
========================================= */

const getOperativeConnections = (memberId) => {
  return connections
    .filter(([from, to]) => from === memberId || to === memberId)
    .map(([from, to]) => (from === memberId ? to : from))
    .map((id) => crew.find((member) => member.id === id))
    .filter(Boolean);
};

/* =========================================
   OPERATIVE PHOTOS
   -----------------------------------------
   Put the pictures inside  public/Crew/
   and name them after the operative number:
       01.jpg, 02.jpg ... 20.jpg
   (to use another file name / format, add
    photo: "/Crew/anything.png" to that member
    in the crew list above)
   If a picture is missing, the number
   placeholder is shown instead.
========================================= */

const getPhotoSrc = (member) =>
  member.photo ?? `/Crew/${String(member.id).padStart(2, "0")}.png`;

function OperativePhoto({ member, fallback }) {
  const [failed, setFailed] = useState(false);

  if (failed) return fallback;

  return (
    <img
      src={getPhotoSrc(member)}
      alt={member.name}
      loading="lazy"
      decoding="async"
      draggable="false"
      onError={() => setFailed(true)}
    />
  );
}

/* =========================================
   MAIN COMPONENT
========================================= */

export default function CinematicOrganizers() {
  const [selectedMemberId, setSelectedMemberId] = useState(null);
  const [hoveredMemberId, setHoveredMemberId] = useState(null);

  /* ACTIVE INVESTIGATION */

  const activeMemberId = hoveredMemberId ?? selectedMemberId;

  /* SELECTED OPERATIVE */

  const selectedMember = crew.find((member) => member.id === selectedMemberId);

  /* SELECTED OPERATIVE CONNECTIONS */

  const connectedMembers = selectedMember
    ? getOperativeConnections(selectedMember.id)
    : [];

  /* SELECT OPERATIVE */

  const handleMemberSelect = (memberId) => {
    setSelectedMemberId((current) => (current === memberId ? null : memberId));
  };

  /* =========================================
     MODAL KEYBOARD + SCROLL CONTROL
  ========================================= */

  useEffect(() => {
    if (!selectedMemberId) return;

    const previousOverflow = document.body.style.overflow;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedMemberId(null);
      }
    };

    document.addEventListener("keydown", handleEscape);

    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedMemberId]);

  return (
    <section className="cinematic-organizers" id="organizers">
      <div className="organizers-container">
        {/* =================================
            SECTION HEADER
        ================================= */}

        <motion.header
          className="organizers-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="organizers-eyebrow">
            <span className="organizers-eyebrow-line" />
            PERSONNEL / CLASSIFIED
            <span className="organizers-eyebrow-line" />
          </div>

          <h2>
            THE CREW
            <span>BEHIND THE OPERATION.</span>
          </h2>

          <p>
            Twenty minds. One operation.
            <br />
            Every connection leads somewhere.
          </p>
        </motion.header>

        {/* =================================
            INVESTIGATION BOARD
        ================================= */}

        <motion.div
          className="organizers-board"
          initial={{ opacity: 0, scale: 0.97, y: 25 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* BOARD TOP BAR */}

          <div className="organizers-board-top">
            <span>
              <span className="board-status-dot" />
              HACKHEIST // INTELLIGENCE NETWORK
            </span>

            <span>CASE NO. HH-2026-001</span>
          </div>

          {/* BOARD CANVAS */}

          <div className="organizers-board-canvas">
            {/* BACKGROUND TEXTURE */}

            <div className="organizers-board-texture" />

            {/* CONNECTION NETWORK */}

            <svg
              className="organizers-connections"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {connections.map(([from, to], index) => {
                const start = crew.find((member) => member.id === from);

                const end = crew.find((member) => member.id === to);

                if (!start || !end) return null;

                const midX = (start.x + end.x) / 2;
                const midY = (start.y + end.y) / 2;

                const curveOffset = index % 2 === 0 ? 3 : -3;

                const controlX = midX + curveOffset;
                const controlY = midY - curveOffset;

                const path = `
                  M ${start.x} ${start.y}
                  Q ${controlX} ${controlY}
                  ${end.x} ${end.y}
                `;

                const isPrimary = index < 22;

                const isHighlighted =
                  activeMemberId !== null &&
                  (from === activeMemberId || to === activeMemberId);

                const isDimmed = activeMemberId !== null && !isHighlighted;

                return (
                  <g
                    key={`${from}-${to}`}
                    className={`connection-group ${
                      isPrimary ? "connection-primary" : "connection-secondary"
                    } ${isHighlighted ? "connection-highlighted" : ""} ${
                      isDimmed ? "connection-dimmed" : ""
                    }`}
                  >
                    {/* THREAD SHADOW */}

                    <motion.path
                      d={path}
                      className="connection-shadow"
                      initial={{
                        pathLength: 0,
                        opacity: 0,
                      }}
                      whileInView={{
                        pathLength: 1,
                        opacity: 1,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.9,
                        delay: index * 0.018,
                        ease: "easeInOut",
                      }}
                    />

                    {/* MAIN THREAD */}

                    <motion.path
                      d={path}
                      className="connection-thread"
                      initial={{
                        pathLength: 0,
                        opacity: 0,
                      }}
                      whileInView={{
                        pathLength: 1,
                        opacity: 1,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.8,
                        delay: index * 0.018,
                        ease: "easeInOut",
                      }}
                    />

                    {/* TRANSMITTING SIGNAL */}

                    <path
                      d={path}
                      pathLength="100"
                      className={`connection-signal ${
                        isHighlighted ? "signal-active" : ""
                      }`}
                    />
                  </g>
                );
              })}
            </svg>

            {/* CENTRAL OPERATION DOSSIER */}

            <motion.div
              className="organizers-board-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: 0.5,
              }}
            >
              <div className="center-stamp">CLASSIFIED</div>

              <span className="center-label">OPERATION</span>

              <strong>HACKHEIST</strong>

              <span className="center-subtitle">PERSONNEL NETWORK</span>

              <div className="center-divider" />

              <span className="center-count">20 OPERATIVES IDENTIFIED</span>
            </motion.div>

            {/* OPERATIVE NODES */}

            {crew.map((member, index) => {
              const isSelected = selectedMemberId === member.id;

              const isConnected =
                activeMemberId !== null &&
                connections.some(
                  ([from, to]) =>
                    (from === activeMemberId && to === member.id) ||
                    (to === activeMemberId && from === member.id),
                );

              const isUnconnected =
                activeMemberId !== null &&
                member.id !== activeMemberId &&
                !isConnected;

              return (
                <motion.button
                  key={member.id}
                  type="button"
                  className={`organizer-node ${isSelected ? "active" : ""} ${
                    isConnected ? "connected" : ""
                  } ${isUnconnected ? "unconnected" : ""}`}
                  style={{
                    left: `${member.x}%`,
                    top: `${member.y}%`,
                    "--pin-rotation": `${member.rotation}deg`,
                  }}
                  initial={{
                    opacity: 0,
                    scale: 0.6,
                  }}
                  whileInView={{
                    opacity: 1,
                    scale: 1,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: 0.15 + index * 0.025,
                  }}
                  onMouseEnter={() => setHoveredMemberId(member.id)}
                  onMouseLeave={() => setHoveredMemberId(null)}
                  onFocus={() => setHoveredMemberId(member.id)}
                  onBlur={() => setHoveredMemberId(null)}
                  onClick={() => handleMemberSelect(member.id)}
                  aria-label={`View ${member.name}, ${member.role}`}
                  aria-pressed={isSelected}
                >
                  {/* PHOTO PIN */}

                  <div className="organizer-pin">
                    <div className="organizer-node-photo">
                      <OperativePhoto
                        member={member}
                        fallback={
                          <span>{String(member.id).padStart(2, "0")}</span>
                        }
                      />

                      <div className="node-photo-overlay" />
                    </div>

                    <div className="organizer-node-info">
                      <span className="node-name">{member.name}</span>

                      <span className="node-role">{member.role}</span>
                    </div>
                  </div>

                  {/* PIN DOT */}

                  <span className="organizer-pin-dot" />
                </motion.button>
              );
            })}

            {/* BOARD CORNERS */}

            <div className="board-corner board-corner-tl" />
            <div className="board-corner board-corner-tr" />
            <div className="board-corner board-corner-bl" />
            <div className="board-corner board-corner-br" />
          </div>

          {/* BOARD FOOTER */}

          <div className="organizers-board-bottom">
            <span>CONNECTIONS ESTABLISHED</span>

            <span>{connections.length} INTELLIGENCE LINKS</span>

            <span>20 PERSONNEL IDENTIFIED</span>
          </div>
        </motion.div>

        {/* =================================
            CINEMATIC PERSONNEL OVERLAY
        ================================= */}

        <AnimatePresence>
          {selectedMember && (
            <motion.div
              className="operative-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMemberId(null)}
            >
              {/* BACKDROP */}

              <div className="operative-overlay-backdrop" />

              {/* DOSSIER */}

              <motion.div
                className="operative-modal"
                initial={{
                  opacity: 0,
                  y: 40,
                  scale: 0.94,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: 20,
                  scale: 0.96,
                }}
                transition={{
                  duration: 0.35,
                  ease: "easeOut",
                }}
                onClick={(event) => event.stopPropagation()}
              >
                {/* MODAL HEADER */}

                <div className="operative-modal-header">
                  <span>HACKHEIST // PERSONNEL FILE</span>

                  <button
                    type="button"
                    className="operative-modal-close"
                    onClick={() => setSelectedMemberId(null)}
                    aria-label="Close personnel dossier"
                  >
                    ×
                  </button>
                </div>

                {/* PROFILE */}

                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedMember.id}
                    className="operative-modal-content"
                    initial={{
                      opacity: 0,
                      x: 20,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    exit={{
                      opacity: 0,
                      x: -20,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                  >
                    {/* LEFT: OPERATIVE PORTRAIT */}

                    <div className="operative-modal-portrait">
                      <div className="operative-portrait-frame">
                        <span className="portrait-classification">
                          CLASSIFIED
                        </span>

                        <OperativePhoto
                          key={selectedMember.id}
                          member={selectedMember}
                          fallback={
                            <span className="portrait-number">
                              {String(selectedMember.id).padStart(2, "0")}
                            </span>
                          }
                        />

                        <div className="portrait-scanline" />

                        <div className="portrait-bottom">
                          <span>OPERATIVE</span>

                          <span>
                            HH-{String(selectedMember.id).padStart(3, "0")}
                          </span>
                        </div>
                      </div>

                      <div className="portrait-caption">IDENTITY VERIFIED</div>
                    </div>

                    {/* RIGHT: INFORMATION */}

                    <div className="operative-modal-information">
                      <div className="operative-modal-label">
                        PERSONNEL / 00
                        {selectedMember.id}
                      </div>

                      <h2>{selectedMember.name}</h2>

                      <div className="operative-modal-role">
                        {selectedMember.role}
                      </div>

                      <div className="operative-modal-divider" />

                      <p className="operative-modal-description">
                        Operative identified within the HackHeist intelligence
                        network. Assignment details remain classified.
                      </p>

                      {/* KNOWN ASSOCIATES */}

                      <div className="operative-modal-connections">
                        <div className="operative-modal-connections-heading">
                          <span>KNOWN ASSOCIATES</span>

                          <span>
                            {String(connectedMembers.length).padStart(2, "0")}
                          </span>
                        </div>

                        <div className="operative-modal-connections-list">
                          {connectedMembers.map((member) => (
                            <button
                              key={member.id}
                              type="button"
                              className="operative-associate"
                              onClick={() => setSelectedMemberId(member.id)}
                            >
                              <span className="associate-id">
                                {String(member.id).padStart(2, "0")}
                              </span>

                              <span className="associate-details">
                                <span className="associate-name">
                                  {member.name}
                                </span>

                                <span className="associate-role">
                                  {member.role}
                                </span>
                              </span>

                              <span className="associate-arrow">↗</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* MODAL FOOTER */}

                <div className="operative-modal-footer">
                  <span>HACKHEIST INTELLIGENCE DIVISION</span>

                  <span>
                    FILE HH-2026-
                    {String(selectedMember.id).padStart(3, "0")}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* =================================
            ACCESS BUTTON
        ================================= */}

        <div className="organizers-access">
          <button
            type="button"
            className="organizers-access-button"
            onClick={() =>
              document
                .querySelector(".organizers-board-canvas")
                ?.scrollIntoView({
                  behavior: "smooth",
                  block: "center",
                })
            }
          >
            <span>EXPLORE THE NETWORK</span>

            <span className="organizers-access-arrow">↗</span>
          </button>

          <span className="organizers-access-caption">
            SELECT AN OPERATIVE TO ACCESS THEIR PERSONNEL FILE
          </span>
        </div>
      </div>
    </section>
  );
}
