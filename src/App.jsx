import { useCallback, useState } from "react";
import FloatingMoney from "./components/FloatingMoney";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Register from "./components/Register";
import Footer from "./components/Footer";
import FAQs from "./components/FAQs";
import CinematicArchive from "./components/CinematicArchive";
import CinematicOrganizers from "./components/CinematicOrganizers";
import CinematicTracks from "./components/CinematicTracks";
import CinematicTimeline from "./components/CinematicTimeline";
import CinematicPrizes from "./components/CinematicPrizes";
import CinematicAbout from "./components/CinematicAbout";
import "./css/laptopShell.css";

function App() {
  const [insideLaptop, setInsideLaptop] = useState(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return true;
    }
    return false;
  });
  const [replaySignal, setReplaySignal] = useState(0);

  const handleEnterLaptop = useCallback((entered) => {
    setInsideLaptop(entered);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setInsideLaptop(false);
    setReplaySignal((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className={`app-shell ${insideLaptop ? "app-shell--inside" : "app-shell--intro"}`}>
      {/* Persistent Laptop OS Viewport Frame once zoomed inside the laptop */}
      <div className="laptop-os-frame" aria-hidden="true">
        <div className="laptop-os-bezel" />
        <div className="laptop-os-webcam">
          <span className="laptop-os-lens" />
          <span className="laptop-os-led" />
        </div>
        <div className="laptop-os-glass" />
        <div className="laptop-os-boot-sweep" />
        <div className="laptop-os-status">
          <span className="laptop-os-status-dot" />
          HACKHEIST_OS // LIVE SESSION
        </div>
      </div>

      {insideLaptop && (
        <button
          type="button"
          className="laptop-replay-btn"
          onClick={handleReplayIntro}
          title="Replay laptop zoom intro"
        >
          ↺ Replay Intro
        </button>
      )}

      <FloatingMoney />

      <Navbar />
      <Hero
        key={replaySignal}
        onEnterLaptop={handleEnterLaptop}
      />
      <CinematicAbout />
      <CinematicPrizes />
      <CinematicTracks />
      <CinematicTimeline />
      <CinematicArchive />
      <CinematicOrganizers />
      <FAQs />
      <Register />
      <Footer />
    </div>
  );
}

export default App;
