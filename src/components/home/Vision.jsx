import { FiCheck } from "react-icons/fi";
import SectionHeading from "../common/SectionHeading";
export default function Vision(){
 const points=["गुणवत्तापूर्ण शिक्षा","आधुनिक और टिकाऊ कृषि","मजबूत बुनियादी ढांचा","डिजिटल सशक्तिकरण"];
 return <section id="vision" className="section vision"><div className="container vision-grid">
  <div className="vision-art"><span className="vision-sun"></span><div className="vision-road"></div><div className="vision-house h1"></div><div className="vision-house h2"></div><div className="vision-field"></div></div>
  <div><SectionHeading eyebrow="हमारा विज़न" title="विकास जो हर व्यक्ति तक पहुँचे" description="एक ऐसा गांव जहाँ अवसर, शिक्षा, तकनीक और बेहतर जीवन की संभावनाएं हर नागरिक के लिए उपलब्ध हों।" align="left"/>
   <div className="check-list">{points.map(p=><div key={p}><span><FiCheck/></span>{p}</div>)}</div>
  </div>
 </div></section>
}
