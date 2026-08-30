import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import ScrollToTop from "../../components/common/ScrollToTop";
import Hero from "../../components/home/Hero";
import HeroStats from "../../components/home/HeroStats";
import Vision from "../../components/home/Vision";
import FocusAreas from "../../components/home/FocusAreas";
import DevelopmentProgress from "../../components/home/DevelopmentProgress";
import Schemes from "../../components/home/Schemes";
import DigitalServices from "../../components/home/DigitalServices";
import LeaderMessage from "../../components/home/LeaderMessage";
import SuccessStories from "../../components/home/SuccessStories";
import Gallery from "../../components/home/Gallery";
import CTA from "../../components/home/CTA";
import Contact from "../../components/home/Contact";
import "../../components/home/HomeSections.css";

export default function Home() {
 return <>
  <Navbar/>
  <main>
   <Hero/><HeroStats/><Vision/><FocusAreas/><DevelopmentProgress/>
   <Schemes/><DigitalServices/><LeaderMessage/><SuccessStories/>
   <Gallery/><CTA/><Contact/>
  </main>
  <Footer/><ScrollToTop/>
 </>;
}
