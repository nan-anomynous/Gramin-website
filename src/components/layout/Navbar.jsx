import { useEffect, useState } from "react";
import { FiMenu, FiSun, FiX } from "react-icons/fi";
import { navigation } from "../../data/navigation";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);
  const close = () => setOpen(false);
  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#home" className="brand" onClick={close}>
          <span className="brand-icon"><FiSun /></span>
          <span><b>सूर्यपुरा</b><small>ग्राम विकास पोर्टल</small></span>
        </a>
        <nav className={`nav-links ${open ? "nav-links--open" : ""}`}>
          {navigation.map(item => <a key={item.href} href={item.href} onClick={close}>{item.label}</a>)}
          <a href="#contact" className="nav-contact" onClick={close}>संपर्क करें</a>
        </nav>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  );
}
