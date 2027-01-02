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
    x: 11.7,
    y: 19.6,
    rotation: -5,
    linkedin: "https://www.linkedin.com/in/srishti-ruhal-931193317/",
  },
  {
    id: 2,
    name: "TANISHQ TALIYAN",
    role: "LEAD",
    x: 28.5,
    y: 16.4,
    rotation: 3,
    linkedin: "https://www.linkedin.com/in/tanishq-taliyan/",
  },
  {
    id: 3,
    name: "HARSH MAVI",
    role: "LEAD",
    x: 43.7,
    y: 15.0,
    rotation: -2,
    linkedin: "https://www.linkedin.com/in/harsh-mavi-83944b380/",
  },
  {
    id: 4,
    name: "SAIANSHI",
    role: "CREATIVE",
    x: 59.1,
    y: 11.9,
    rotation: 4,
    linkedin: "https://www.linkedin.com/in/saianshi-saxena-770002310/",
  },
  {
    id: 5,
    name: "HARSHIKA KAUSHIK",
    role: "MANAGEMENT AND OPERATIONS",
    x: 74.9,
    y: 13.5,
    rotation: -4,
    linkedin: "https://www.linkedin.com/in/harshika-kaushik-9819a1383/",
  },
  {
    id: 6,
    name: "NAITIK BALIYAN",
    role: "MANAGEMENT AND OPERATIONS",
    x: 90.7,
    y: 28.0,
    rotation: 5,
    linkedin: "https://www.linkedin.com/in/naitik-baliyan-a2656638b/",
  },

  {
    id: 7,
    name: "SHAGUN JAGGI",
    role: "OUTREACH AND PR",
    x: 9.3,
    y: 40.6,
    rotation: 3,
    linkedin: "https://www.linkedin.com/in/shagun-jaggi-692113364/",
  },
  {
    id: 8,
    name: "ANIMA GUPTA",
    role: "OUTREACH AND PR",
    x: 30.4,
    y: 36.4,
    rotation: -4,
    linkedin: "https://www.linkedin.com/in/anima-gupta1504/",
  },
  {
    id: 9,
    name: "SURYANSH BHARDWAJ",
    role: "VIDEO AND VISUAL",
    x: 26.6,
    y: 57.8,
    rotation: 2,
    linkedin:
      "https://www.linkedin.com/in/suryansh-sharma-8359112ba?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: 10,
    name: "SURYA SONI",
    role: "VIDEO AND VISUAL",
    x: 10.3,
    y: 61.5,
    rotation: -3,
    linkedin: "https://www.linkedin.com/in/surya-soni-a26b1b375/",
  },

  {
    id: 11,
    name: "DEVANSH MALIK",
    role: "VIDEO AND VISUAL",
    x: 68.9,
    y: 34.2,
    rotation: 4,
    linkedin: "https://www.linkedin.com/in/devansh-malik-b027a5440/",
  },
  {
    id: 12,
    name: "ARPAN SINGH",
    role: "TECHNICAL",
    x: 86.9,
    y: 55.1,
    rotation: -5,
    photoPosition: "center 52%",
    linkedin: "https://www.linkedin.com/in/arpan-singh-a00562432?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: 13,
    name: "HARDIK DHAWAN",
    role: "TECHNICAL",
    x: 70.9,
    y: 54.4,
    rotation: 3,
    linkedin: "https://www.linkedin.com/in/hardik-dhawan-54631a318/",
  },

  {
    id: 14,
    name: "CHIRAG MISHRA",
    role: "TECHNICAL",
    x: 9.2,
    y: 82.1,
    rotation: -4,
    linkedin: "https://www.linkedin.com/in/chirag-mishra-098262370/",
  },
  {
    id: 15,
    name: "ISHIKA SHARMA",
    role: "SOCIAL MEDAIA",
    x: 25.3,
    y: 87.9,
    rotation: 5,
    linkedin: "https://www.linkedin.com/in/ishika-sharma-9a56903b5/",
  },
  {
    id: 16,
    name: "ANSHIKA MALIK",
    role: "SOCAIAL MEDIA",
    x: 41.1,
    y: 89.2,
    rotation: -2,
    linkedin: "https://www.linkedin.com/in/anshika1919/",
  },
  {
    id: 17,
    name: "KHUSHBU RAWAT",
    role: "CONTENT",
    x: 57.5,
    y: 89.1,
    rotation: 4,
    linkedin: "https://www.linkedin.com/in/khushbu-rawat-258533331/",
  },
  {
    id: 18,
    name: "VIVAN JAIN",
    role: "GRAPHIC",
    x: 73.5,
    y: 85.3,
    rotation: -5,
    linkedin: "https://www.linkedin.com/in/vivan-jain-7345782b5/",
  },
  {
    id: 19,
    name: "SHANU TOMAR",
    role: "GRAPHIC",
    x: 89.4,
    y: 77.4,
    rotation: 3,
    linkedin: "https://www.linkedin.com/in/miss-shanu-2ba6ba324/",
  },

  {
    id: 20,
    name: "RIYA TYAGI",
    role: "CREATIVE",
    x: 45.0,
    y: 69.4,
    rotation: -3,
    linkedin: "https://www.linkedin.com/in/riya-tyagi-0a3271345/",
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

const CREW_BY_ID = new Map(crew.map((member) => [member.id, member]));

const CONNECTION_PATHS = connections
  .map(([from, to], index) => {
    const start = CREW_BY_ID.get(from);
    const end = CREW_BY_ID.get(to);
    if (!start || !end) return null;

    const midX = (start.x + end.x) / 2;
    const midY = (start.y + end.y) / 2;
    const curveOffset = index % 2 === 0 ? 3 : -3;
    const controlX = midX + curveOffset;
    const controlY = midY - curveOffset;

    return {
      key: `${from}-${to}`,
      from,
      to,
      isPrimary: index < 22,
      path: `M ${start.x} ${start.y} Q ${controlX} ${controlY} ${end.x} ${end.y}`,
    };
  })
  .filter(Boolean);

const CONNECTED_MAP = new Map(
  crew.map((member) => {
    const related = connections
      .filter(([from, to]) => from === member.id || to === member.id)
      .map(([from, to]) => (from === member.id ? to : from));
    return [member.id, new Set(related)];
  })
);

const getOperativeConnections = (memberId) => {
  const ids = CONNECTED_MAP.get(memberId);
  if (!ids) return [];
  return Array.from(ids)
    .map((id) => CREW_BY_ID.get(id))
    .filter(Boolean);
};

/* =========================================
   OPERATIVE PHOTOS
   -----------------------------------------
   Put the pictures inside  public/Crew/
   and name them after the operative number:
       01.webp, 02.webp ... 20.webp
   (to use another file name / format, add
    photo: "/Crew/anything.webp" to that member
    in the crew list above)
   If a picture is missing, the number
   placeholder is shown instead.
========================================= */

const getPhotoSrc = (member) =>
  member.photo ?? `/Crew/${String(member.id).padStart(2, "0")}.webp`;

function OperativePhoto({ member, fallback }) {
  const [failed, setFailed] = useState(false);

  if (failed) return fallback;

  return (
    <img
      src={getPhotoSrc(member)}
      alt={member.name}
      style={
        member.photoPosition
          ? { objectPosition: member.photoPosition }
          : undefined
      }
      loading="eager"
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

  const selectedMember = selectedMemberId ? CREW_BY_ID.get(selectedMemberId) : null;
  const activeConnectedSet =
    activeMemberId !== null ? CONNECTED_MAP.get(activeMemberId) : null;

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

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedMemberId(null);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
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
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.01, margin: "250px 0px" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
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
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.01, margin: "250px 0px" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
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
              {CONNECTION_PATHS.map(({ key, from, to, isPrimary, path }) => {
                const isHighlighted =
                  activeMemberId !== null &&
                  (from === activeMemberId || to === activeMemberId);

                const isDimmed = activeMemberId !== null && !isHighlighted;

                return (
                  <g
                    key={key}
                    className={`connection-group ${
                      isPrimary ? "connection-primary" : "connection-secondary"
                    } ${isHighlighted ? "connection-highlighted" : ""} ${
                      isDimmed ? "connection-dimmed" : ""
                    }`}
                  >
                    {/* THREAD SHADOW */}

                    <path
                      d={path}
                      className="connection-shadow"
                    />

                    {/* MAIN THREAD */}

                    <path
                      d={path}
                      className="connection-thread"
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

            <div className="organizers-board-center">
              <div className="center-stamp">CLASSIFIED</div>

              <span className="center-label">OPERATION</span>

              <strong>HACKHEIST</strong>

              <span className="center-subtitle">PERSONNEL NETWORK</span>

              <div className="center-divider" />

              <span className="center-count">20 OPERATIVES IDENTIFIED</span>
            </div>

            {/* OPERATIVE NODES */}

            {crew.map((member) => {
              const isSelected = selectedMemberId === member.id;

              const isConnected =
                activeConnectedSet !== null && activeConnectedSet.has(member.id);

              const isUnconnected =
                activeMemberId !== null &&
                member.id !== activeMemberId &&
                !isConnected;

              return (
                <button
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
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "touch") {
                      setHoveredMemberId(member.id);
                    }
                  }}
                  onPointerLeave={(event) => {
                    if (event.pointerType !== "touch") {
                      setHoveredMemberId(null);
                    }
                  }}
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
                    </div>

                    <div className="organizer-node-info">
                      <span className="node-name">{member.name}</span>

                      <span className="node-role">{member.role}</span>
                    </div>
                  </div>

                  {/* PIN DOT */}

                  <span className="organizer-pin-dot" />
                </button>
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
                  y: 16,
                  scale: 0.97,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: 10,
                  scale: 0.98,
                }}
                transition={{
                  duration: 0.16,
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
                      duration: 0.12,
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
                        CREW MEMBER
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

                      {selectedMember.linkedin && (
                        <a
                          href={selectedMember.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="operative-linkedin-btn"
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                          </svg>
                          <span>LINKEDIN PROFILE</span>
                          <span className="operative-linkedin-arrow">↗</span>
                        </a>
                      )}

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
        </div>
      </div>
    </section>
  );
}
