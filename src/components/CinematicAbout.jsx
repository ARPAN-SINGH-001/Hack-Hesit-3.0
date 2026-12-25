
import { useEffect, useRef } from "react";
import { useOnScreen } from "../utils/useOnScreen";
import "../css/cinematicAbout.css";

const stats = [
  { number: "36", suffix: "HRS", label: "NON-STOP BUILDING" },
  { number: "80+", suffix: "", label: "PROJECTS SHOWCASED" },
  { number: "1500+", suffix: "", label: "REGISTERED PARTICIPANTS" },
];

export default function CinematicAbout() {
  const [sectionRef, isOnScreen] = useOnScreen("250px 0px");
  const atmosphereRef = useRef(null);
  const pointerFrameRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const elements = section.querySelectorAll(".ch-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      if (pointerFrameRef.current) {
        cancelAnimationFrame(pointerFrameRef.current);
      }
    };
  }, [sectionRef]);

  const handlePointerMove = (event) => {
    const section = sectionRef.current;
    const atmosphere = atmosphereRef.current;
    if (!section || !atmosphere || event.pointerType === "touch") return;

    const { clientX, clientY } = event;
    if (pointerFrameRef.current) return;

    pointerFrameRef.current = requestAnimationFrame(() => {
      pointerFrameRef.current = null;
      const rect = section.getBoundingClientRect();
      atmosphere.style.setProperty("--pointer-x", `${clientX - rect.left}px`);
      atmosphere.style.setProperty("--pointer-y", `${clientY - rect.top}px`);
    });
  };

  return (
    <section
      id="about"
      className={`cinematic-about ${isOnScreen ? "" : "about--offscreen"}`}
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      aria-labelledby="about-heading"
    >
      <div className="ch-atmosphere" ref={atmosphereRef} aria-hidden="true" />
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

          <div className="ch-scene ch-reveal" aria-label="Hack Heist operation visual">
            <div className="ch-scene-grid" aria-hidden="true" />

            <div className="ch-scene-light" aria-hidden="true" />

            <div className="ch-scene-caption">
              <span>CONFIDENTIAL / FIELD RECORD</span>
              {/* <span>28—29 MAR 2026</span> */}
            </div>

            <div className="ch-scene-center">
              <span className="ch-scene-index">OPERATION NO. 003</span>

              <div className="ch-scene-title">
                <span>HACK</span>
                <span className="ch-scene-heist">HEIST<span className="ch-scene-period">.</span></span>
              </div>

             <div className="ch-scene-rule">
  <span className="ch-scene-rule-line" />
  <span className="ch-scene-tagline">THE VAULT OPENS AGAIN</span>
  <span className="ch-scene-rule-line" />
</div>
            </div>

            <div className="ch-scene-footer">
              <span>MEERUT, INDIA</span>
              <span className="ch-scene-coordinates">28°58' N / 77°42' E</span>
            </div>

            <span className="ch-scene-number" aria-hidden="true">03</span>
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

        <div className="ch-bottomline ch-reveal">
          <span>GDG ON CAMPUS MIET </span>
          <span>END OF FILE — BEGINNING OF SOMETHING BIGGER</span>
        </div>
      </div>
    </section>
  );
}
