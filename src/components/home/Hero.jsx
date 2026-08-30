import { FiArrowDown, FiArrowRight, FiCheckCircle } from "react-icons/fi";
import Button from "../common/Button";
import "./HomeSections.css";
export default function Hero() {
 return <section id="home" className="hero section">
  <div className="container hero-grid">
   <div className="hero-copy">
    <span className="eyebrow">सूर्यपुरा ग्राम विकास पोर्टल</span>
    <h1>एक नया सूर्यपुरा,<br/><em>एक विकसित गाँव की ओर।</em></h1>
    <p>शिक्षा, कृषि, मजबूत बुनियादी ढांचे और डिजिटल सशक्तिकरण के साथ हर नागरिक तक विकास के नए अवसर पहुँचाने की एक सामूहिक पहल।</p>
    <div className="hero-points"><span><FiCheckCircle/> शिक्षा</span><span><FiCheckCircle/> किसान</span><span><FiCheckCircle/> डिजिटल भारत</span></div>
    <div className="hero-actions"><Button href="#focus-areas">विकास की यात्रा देखें <FiArrowDown/></Button><Button href="#schemes" variant="secondary">हमारी योजनाएं <FiArrowRight/></Button></div>
   </div>
   <div className="hero-visual">
    <div className="sun"></div><div className="hill hill-one"></div><div className="hill hill-two"></div>
    <div className="leader"><div className="leader-head"></div><div className="leader-body"></div><div className="leader-label">विकास दूत<br/><small>Visionary Rural Leader</small></div></div>
    <div className="float-card card-one"><b>12,500+</b><span>किसान लाभान्वित</span></div>
    <div className="float-card card-two"><b>8,400+</b><span>छात्र जुड़े</span></div>
   </div>
  </div>
 </section>
}
