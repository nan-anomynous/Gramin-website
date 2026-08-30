import { FiSun } from "react-icons/fi";
import "./Footer.css";
export default function Footer() {
 return <footer className="footer">
  <div className="container footer-grid">
   <div><div className="footer-brand"><FiSun /> <b>सूर्यपुरा</b></div><p>एक विकसित, शिक्षित और डिजिटल रूप से सशक्त गांव की ओर एक साझा कदम।</p></div>
   <div><h4>त्वरित लिंक</h4><a href="#vision">हमारा विज़न</a><a href="#schemes">योजनाएं</a><a href="#services">सेवाएं</a></div>
   <div><h4>विकास क्षेत्र</h4><a href="#focus-areas">शिक्षा</a><a href="#focus-areas">कृषि</a><a href="#focus-areas">डिजिटल सेवाएं</a></div>
   <div><h4>डेमो संपर्क</h4><p>Jaipur, Rajasthan</p><p>info@suryapuradev.in</p></div>
  </div>
  <div className="container footer-bottom">© 2026 सूर्यपुरा ग्राम विकास पोर्टल · Frontend Demo Project</div>
 </footer>
}
