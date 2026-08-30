import { useState } from "react";
import SectionHeading from "../common/SectionHeading";
import Modal from "../common/Modal";
import { gallery } from "../../data/gallery";
export default function Gallery(){const [item,setItem]=useState(null);return <section className="section"><div className="container"><SectionHeading eyebrow="गांव की झलक" title="विकास की तस्वीरें" description="एक कल्पित ग्रामीण भविष्य की visual interpretation।"/><div className="gallery-grid">{gallery.map((g,i)=><button key={g.id} className={`${g.className} gallery-${i+1}`} onClick={()=>setItem(g)}><span>{g.title}</span></button>)}</div></div><Modal open={!!item} onClose={()=>setItem(null)} title={item?.title}><p>यह gallery item इस fictional project की visual story का हिस्सा है। Production version में यहां वास्तविक project photographs या CMS-driven media प्रदर्शित किए जा सकते हैं।</p></Modal></section>}
