
import FloatingMoney from "./components/FloatingMoney";
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CountDown from './components/CountDown'
import About from "./components/About";
// import Tracks from "./components/Tracks";
import Prizes from "./components/Prizes";
import Timeline from "./components/Timeline";
import Register from "./components/Register";
import Footer from "./components/Footer";
// import PastHeists from "./components/PastHeist";
// import Organizers from "./components/Organizers";
import FAQs from "./components/FAQs";
import CinematicArchive from "./components/CinematicArchive";
import CinematicOrganizers from "./components/CinematicOrganizers";
import CinematicTracks from "./components/CinematicTracks";

function App() {
  return (
    <>

      <FloatingMoney />

      
      <Navbar />
      <Hero/>
      <CountDown/>
      <About/>
      {/* <Tracks/> */}
      <CinematicTracks />
      <Prizes/>
      <Timeline/>
      {/* <PastHeists /> */}
      

      <CinematicArchive />
      {/* <Organizers /> */}
      <CinematicOrganizers />
      <FAQs />
      <Register/>
      <Footer/>
        
    </>
  )
}

export default App
