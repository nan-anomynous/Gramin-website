import { useState } from "react";
import SectionHeading from "../common/SectionHeading";
import Modal from "../common/Modal";
import { services } from "../../data/services";
export default function DigitalServices(){
 const [selected,setSelected]=useState(null);
 return <section id="services" className="section"><div className="container"><SectionHeading eyebrow="डिजिटल ग्राम" title="आपके गांव की सेवाएं, अब आपकी उंगलियों पर" description="एक आधुनिक, सरल और नागरिक-केंद्रित service experience का frontend demo।"/><div className="service-grid">{services.map(({id,icon:Icon,title,text})=><button className="service-card" key={id} onClick={()=>setSelected({title,text})}><span className="icon-box"><Icon/></span><h3>{title}</h3><p>{text}</p><span className="service-arrow">→</span></button>)}</div></div><Modal open={!!selected} onClose={()=>setSelected(null)} title={selected?.title}><p>{selected?.text}</p><p className="modal-note">यह frontend demo है। पूर्ण portal में यह सेवा नागरिकों के लिए interactive workflow के साथ उपलब्ध होगी।</p></Modal></section>
}
