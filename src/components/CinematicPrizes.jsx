import { useEffect, useRef, useState } from "react";
import "../css/cinematicPrizes.css";

const prizes = [
  {
    id: 1,
    rank: "01",
    name: "THE MASTER HEIST",
    position: "FIRST PLACE",
    amount: "₹ XX,XXX",
    metal: "gold",
    symbol: "✦",
    description: "The ultimate reward for the crew that executes the perfect mission.",
  },
  {
    id: 2,
    rank: "02",
    name: "THE ELITE CREW",
    position: "SECOND PLACE",
    amount: "₹ XX,XXX",
    metal: "silver",
    symbol: "◇",
    description: "For exceptional innovation, teamwork and execution.",
  },
  {
    id: 3,
    rank: "03",
    name: "THE ROOKIE CREW",
    position: "THIRD PLACE",
    amount: "₹ X,XXX",
    metal: "bronze",
    symbol: "⬡",
    description: "A first step towards becoming a legendary crew.",
  },
];

function Prizes() {
  const [breached, setBreached] = useState(false);
  const [unlocked, setUnlocked] = useState([]);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin: "120px 0px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const unlockPrize = (id) => {
    setUnlocked((current) =>
      current.includes(id) ? current : [...current, id]
    );
  };

  const allUnlocked = unlocked.length === prizes.length;

  return (
    <section
      ref={sectionRef}
      id="prizes"
      className={`core-extraction ${breached ? "breach-active" : ""} ${
        isInView ? "prizes-in-view" : ""
      }`}
    >
      <div className="core-grid" />
      <div className="core-vignette" />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="core-header">
        <div className="core-brand">
          <span className="brand-mark">H</span>
          <span>HEIST <small>OPERATIONS DIVISION</small></span>
        </div>

        <div className="core-status">
          <span className="status-indicator" />
          {breached ? "CORE ACCESS GRANTED" : "SECURITY SYSTEM ACTIVE"}
        </div>
      </header>

      <main className="core-main">
        <div className="core-title">
          <p className="eyebrow">CLASSIFIED MISSION // 007</p>
          <h1>
            THE CORE <span>EXTRACTION</span>
          </h1>
          <p className="core-description">
            One mission. Three rewards. Make your move.
          </p>
        </div>

        <div className="extraction-environment">
          {/* Laser chamber remains part of the same environment */}
          <div className="chamber-frame">
            <div className="chamber-corner corner-tl" />
            <div className="chamber-corner corner-tr" />
            <div className="chamber-corner corner-bl" />
            <div className="chamber-corner corner-br" />

            <div className="chamber-label label-left">
              <span>SECTOR 07</span>
              <strong>{breached ? "UNLOCKED" : "RESTRICTED"}</strong>
            </div>

            <div className="chamber-label label-right">
              <span>CORE ENERGY</span>
              <strong>{breached ? "100%" : "LOCKED"}</strong>
            </div>

            {/* Laser beams */}
            <div className="laser-beam beam-one" />
            <div className="laser-beam beam-two" />
            <div className="laser-beam beam-three" />
            <div className="laser-beam beam-four" />
            <div className="laser-beam beam-five" />

            {/* Central diamond core */}
            <div className="core-platform">
              <div className="platform-ring ring-one" />
              <div className="platform-ring ring-two" />
              <div className="platform-ring ring-three" />

              <div className="energy-core">
                <div className="core-diamond diamond-outer" />
                <div className="core-diamond diamond-middle" />
                <div className="core-diamond diamond-inner" />
                <div className="core-light" />
                <span className="core-symbol">H</span>
              </div>

              <div className="platform-base" />
            </div>

            <div className="core-coordinates">
              <span>CORE ID: HX-007</span>
              <span>{breached ? "ENERGY RELEASED" : "ENCRYPTION: ACTIVE"}</span>
            </div>

            <div className="chamber-scan" />
            <div className="chamber-flash" />
          </div>
        </div>

        {!breached ? (
          <div className="breach-console">
            <div className="console-warning">
              <span className="warning-dot" />
              UNAUTHORIZED ACCESS REQUIRED
            </div>

            <button
              className="initiate-button"
              onClick={() => alert("SYSTEM LOCKED // BREACH SEQUENCE CURRENTLY DISABLED")}//locked
            >
              <span>INITIATE BREACH</span>
              <span className="initiate-arrow">↗️</span>
            </button>

            <p className="console-hint">
              OVERRIDE SECURITY // EXTRACT THE CORE
            </p>
          </div>
        ) : (
          <section className="extraction-console">
            <div className="extraction-heading">
              <span className="access-granted">✦ ACCESS GRANTED</span>
              <h2>EXTRACTION INITIATED</h2>
              <p>The core has been compromised. Choose your rewards.</p>
            </div>

            <div className="reward-pedestals">
              {prizes.map((prize) => {
                const isUnlocked = unlocked.includes(prize.id);

                return (
                  <article
                    key={prize.id}
                    className={`reward-unit ${prize.metal} ${
                      isUnlocked ? "reward-unlocked" : ""
                    }`}
                  >
                    <div className="reward-topline">
                      <span>REWARD {prize.rank}</span>
                      <span className="reward-state">
                        {isUnlocked ? "DECRYPTED" : "ENCRYPTED"}
                      </span>
                    </div>

                    <div className="reward-projection">
                      <div className="projection-rays" />
                      <div className="projection-diamond">
                        <span>{isUnlocked ? prize.symbol : "?"}</span>
                      </div>
                      <div className="projection-orbit orbit-a" />
                      <div className="projection-orbit orbit-b" />
                      <div className="projection-beam" />
                    </div>

                    <div className="reward-information">
                      {isUnlocked ? (
                        <>
                          <p className="reward-position">{prize.position}</p>
                          <h3>{prize.name}</h3>
                          <div className="reward-amount">{prize.amount}</div>
                          <p className="reward-description">
                            {prize.description}
                          </p>
                          <div className="decrypted-label">
                            <span>✓</span> REWARD SUCCESSFULLY EXTRACTED
                          </div>
                        </>
                      ) : (
                        <>
                          <p className="reward-position">CLASSIFIED REWARD</p>
                          <h3>ENCRYPTED DATA</h3>
                          <p className="reward-description">
                            This reward is protected by a digital lock.
                          </p>
                          <button
                            className="decrypt-button"
                            onClick={() => unlockPrize(prize.id)}
                          >
                            DECRYPT REWARD <span>↗️</span>
                          </button>
                        </>
                      )}
                    </div>

                    <div className="pedestal-platform">
                      <span />
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="extraction-progress">
              <div className="progress-copy">
                <span>EXTRACTION PROGRESS</span>
                <strong>{unlocked.length} / 3</strong>
              </div>
              <div className="progress-line">
                <span style={{ width: `${(unlocked.length / 3) * 100}%` }} />
              </div>
            </div>

            {allUnlocked && (
              <div className="mission-success">
                <span>✦</span>
                <div>
                  <strong>MISSION COMPLETE</strong>
                  <p>ALL THREE REWARDS SUCCESSFULLY EXTRACTED</p>
                </div>
                <span>✦</span>
              </div>
            )}
          </section>
        )}
      </main>
    </section>
  );
}

export default Prizes;