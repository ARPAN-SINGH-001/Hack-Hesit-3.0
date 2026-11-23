import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import "../css/cinematicTimeline.css";

/* =========================================
   EVENT SCHEDULE
========================================= */

const milestones = [
  {
    id: 1,
    code: "01",
    title: "REGISTRATION OPENS",
    subtitle: "THE RECRUITMENT PHASE",
    description:
      "The vault doors are open. Assemble your crew, register your team, and prepare for the operation.",
    date: null,
  },
  {
    id: 2,
    code: "02",
    title: "TEAM FORMATION",
    subtitle: "ASSEMBLE YOUR CREW",
    description:
      "Find your operatives, establish your strategy, and build the team that will execute the heist.",
    date: null,
  },
  {
    id: 3,
    code: "03",
    title: "SUBMISSION WINDOW",
    subtitle: "TRANSMIT YOUR BLUEPRINT",
    description:
      "Finalize your plans and submit your project before the transmission window closes.",
    date: null,
  },
  {
    id: 4,
    code: "04",
    title: "THE HEIST",
    subtitle: "OPERATION GOES LIVE",
    description:
      "The operation begins. Build, innovate, collaborate, and execute your mission.",
    date: "2027-01-26T09:00:00+05:30",
  },
  {
    id: 5,
    code: "05",
    title: "FINAL EXTRACTION",
    subtitle: "THE LAST TRANSMISSION",
    description:
      "Present your solution to the jury. The final extraction determines who leaves with the loot.",
    date: null,
  },
];

/* =========================================
   COUNTDOWN UTILITIES
========================================= */

function getTargetTimestamp(milestone) {
  if (!milestone?.date) return null;

  return new Date(milestone.date).getTime();
}

function getCountdown(target, currentTime) {
  if (!target || !currentTime) return null;

  const difference = Math.max(0, target - currentTime);

  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

/* =========================================
   MAIN COMPONENT
========================================= */

function CinematicTimeline() {
  const [selectedMilestone, setSelectedMilestone] =
    useState(0);

  const [currentTime, setCurrentTime] = useState(() => Date.now());

  /* CLOCK */

 useEffect(() => {
  const interval = setInterval(() => {
    setCurrentTime(Date.now());
  }, 1000);

  return () => clearInterval(interval);
}, []);

  /* EVENT DATA */

  const activeMilestone = milestones[selectedMilestone];

  const nextMilestone = milestones.find((milestone) => {
    const target = getTargetTimestamp(milestone);

    return target && target > currentTime;
  });

  const countdown = getCountdown(
    getTargetTimestamp(nextMilestone),
    currentTime
  );

  /* WHEEL ROTATION */

  const outerRotation = selectedMilestone * -72;
  const innerRotation = selectedMilestone * 72;

  /* NAVIGATION */

  const selectMilestone = (index) => {
    setSelectedMilestone(index);
  };

  const previousMilestone = () => {
    setSelectedMilestone((previous) =>
      previous === 0
        ? milestones.length - 1
        : previous - 1
    );
  };

 const goToNextMilestone = () => {
  setSelectedMilestone(
    (previous) => (previous + 1) % milestones.length
  );
};

  /* HANDLE GENERATOR */

  const renderHandles = (size = "outer") => {
    const parentRotation =
      size === "inner" ? innerRotation : outerRotation;

    return milestones.map((milestone, index) => (
      <button
        key={`${size}-handle-${milestone.id}`}
        className={`timeline-handle ${
          size === "inner" ? "inner-handle" : ""
        } ${
          selectedMilestone === index
            ? "handle-selected"
            : ""
        }`}
        style={{
          transform: `
            rotate(${index * 72}deg)
            translateY(${size === "inner" ? "-122px" : "-190px"})
            rotate(-${index * 72}deg)
          `,
        }}
        onClick={() => selectMilestone(index)}
        aria-label={`Select ${milestone.title}`}
        aria-pressed={selectedMilestone === index}
      >
        <motion.span
          className="handle-content"
          animate={{ rotate: -parentRotation }}
          transition={{
            type: "spring",
            stiffness: 65,
            damping: 18,
            mass: 1.1,
          }}
        >
          <span className="handle-number">
            {milestone.code}
          </span>
          <span className="handle-indicator" />
        </motion.span>
      </button>
    ));
  };

  /* =========================================
     RENDER
  ========================================= */

  return (
    <section
      className="cinematic-timeline"
      id="timeline"
    >
      <div className="timeline-atmosphere" />

      {/* HEADER */}

      <div className="timeline-header">
        <span className="timeline-eyebrow">
          <span className="timeline-live-dot" />
          OPERATION SCHEDULE
        </span>

        <h2>
          THE <span>TIMELOCK</span>
        </h2>

        <p>
          Every second brings us closer to the vault.
        </p>
      </div>

      {/* MAIN LAYOUT */}

      <div className="timelock-layout">

        {/* VAULT */}

        <div className="timelock-wheel-container">

          <div className="wheel-side-label wheel-label-left">
            <span>CHRONOLOGY</span>
            <span>EST. OPERATION</span>
          </div>

          <div className="timelock-wheel">

            {/* OUTER WHEEL */}

            <motion.div
              className="wheel-rotating-layer"
              animate={{ rotate: outerRotation }}
              transition={{
                type: "spring",
                stiffness: 65,
                damping: 18,
                mass: 1.1,
              }}
            >
              {/* SIX FIXED-TO-THE-WHEEL MECHANICAL GRIPS */}
              <div className="vault-grips" aria-hidden="true">
                {Array.from({ length: 6 }, (_, index) => (
                  <div
                    className="vault-grip"
                    key={`vault-grip-${index}`}
                    style={{
                      transform: `rotate(${index * 60}deg) translateY(-270px)`,
                    }}
                  >
                    <span className="vault-grip-shaft" />
                    <span className="vault-grip-collar" />
                    <span className="vault-grip-cap" />
                  </div>
                ))}
              </div>

              <div className="wheel-outer-ring" />
              <div className="wheel-middle-ring" />
              <div className="wheel-inner-ring" />

              {/* OUTER SPOKES */}

              {milestones.map((milestone, index) => (
                <div
                  className="wheel-spoke"
                  key={`outer-spoke-${milestone.id}`}
                  style={{
                    transform: `rotate(${index * 72}deg)`,
                  }}
                >
                  <div className="spoke-line" />
                </div>
              ))}

              {/* OUTER HANDLES */}

              {renderHandles("outer")}

              {/* RIVETS */}

              <div className="wheel-rivet wheel-rivet-top" />
              <div className="wheel-rivet wheel-rivet-right" />
              <div className="wheel-rivet wheel-rivet-bottom" />
              <div className="wheel-rivet wheel-rivet-left" />

              <div className="wheel-rivet wheel-rivet-top-left" />
              <div className="wheel-rivet wheel-rivet-top-right" />
              <div className="wheel-rivet wheel-rivet-bottom-left" />
              <div className="wheel-rivet wheel-rivet-bottom-right" />
            </motion.div>

            {/* INNER WHEEL */}

            <motion.div
              className="inner-rotating-layer"
              animate={{ rotate: innerRotation }}
              transition={{
                duration: 1.8,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="inner-wheel-ring" />

              {/* INNER SPOKES */}

              {milestones.map((milestone, index) => (
                <div
                  className="inner-wheel-spoke"
                  key={`inner-spoke-${milestone.id}`}
                  style={{
                    transform: `rotate(${index * 72}deg)`,
                  }}
                >
                  <div className="inner-spoke-line" />
                </div>
              ))}

              {/* INNER HANDLES */}

              {renderHandles("inner")}
            </motion.div>

            {/* FIXED COUNTDOWN CORE */}

            <div className="wheel-center">
              <div className="wheel-center-inner">

                <span className="countdown-label">
                  {nextMilestone
                    ? "NEXT EVENT IN"
                    : "OPERATION STATUS"}
                </span>

                {countdown ? (
                  <div className="countdown-display">

                    <div className="countdown-unit countdown-days">
                      <strong>
                        {String(countdown.days).padStart(2, "0")}
                      </strong>
                      <span>DAYS</span>
                    </div>

                    <div className="countdown-divider">:</div>

                    <div className="countdown-unit">
                      <strong>
                        {String(countdown.hours).padStart(2, "0")}
                      </strong>
                      <span>HRS</span>
                    </div>

                    <div className="countdown-divider">:</div>

                    <div className="countdown-unit">
                      <strong>
                        {String(countdown.minutes).padStart(2, "0")}
                      </strong>
                      <span>MIN</span>
                    </div>

                    <div className="countdown-divider">:</div>

                    <div className="countdown-unit countdown-seconds">
                      <strong>
                        {String(countdown.seconds).padStart(2, "0")}
                      </strong>
                      <span>SEC</span>
                    </div>

                  </div>
                ) : (
                  <div className="countdown-placeholder">
                    <strong>--:--:--</strong>
                    <span>AWAITING SCHEDULE</span>
                  </div>
                )}

                <div className="center-divider" />

                <span className="countdown-target">
                  {nextMilestone
                    ? nextMilestone.title
                    : "DATES NOT DECLASSIFIED"}
                </span>

              </div>
            </div>

          </div>

          <div className="wheel-side-label wheel-label-right">
            <span>SECURE ACCESS</span>
            <span>ROTATE TO EXPLORE</span>
          </div>

        </div>

        {/* EVENT BRIEFING */}

        <div className="timeline-briefing">

          <div className="briefing-topline">
            <span>EVENT BRIEFING</span>

            <span className="briefing-number">
              {activeMilestone.code} / 05
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeMilestone.id}
              className="briefing-content"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <span className="briefing-subtitle">
                {activeMilestone.subtitle}
              </span>

              <h3>{activeMilestone.title}</h3>

              <p>{activeMilestone.description}</p>

              <div className="briefing-date">
                <span className="briefing-date-label">
                  TARGET DATE
                </span>

                <span className="briefing-date-value">
                  {activeMilestone.date
                    ? new Date(
                        activeMilestone.date
                      ).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      })
                    : "DATE CLASSIFIED"}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* NAVIGATION */}

          <div className="timeline-navigation">

            <button
              onClick={previousMilestone}
              aria-label="Previous milestone"
            >
              ←
            </button>

            <div className="timeline-progress">
              {milestones.map((milestone, index) => (
                <button
                  key={milestone.id}
                  className={`timeline-progress-point ${
                    selectedMilestone === index
                      ? "progress-active"
                      : ""
                  }`}
                  onClick={() => selectMilestone(index)}
                  aria-label={`Go to ${milestone.title}`}
                />
              ))}
            </div>

            <button
              onClick={goToNextMilestone}
              aria-label="Next milestone"
            >
              →
            </button>

          </div>

        </div>

      </div>

      {/* FOOTER */}

      <div className="timeline-footer">
        <span>
          HACKHEIST // CHRONOLOGICAL ACCESS
        </span>

        <span>
          TIME IS THE ONLY THING WE CANNOT STEAL
        </span>
      </div>
    </section>
  );
}

export default CinematicTimeline;