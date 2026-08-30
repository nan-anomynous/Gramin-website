import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);
  if (!visible) return null;
  return <button className="scroll-top" onClick={() => window.scrollTo({top: 0, behavior: "smooth"})} aria-label="Scroll to top"><FiArrowUp /></button>;
}
