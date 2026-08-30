import { useState } from "react";
import SectionHeading from "../common/SectionHeading";
export default function Contact(){
 const [form,setForm]=useState({name:"",contact:"",message:""});
 const [submitted,setSubmitted]=useState(false);
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 const submit=e=>{e.preventDefault(); if(!form.name||!form.contact||!form.message)return; setSubmitted(true); setForm({name:"",contact:"",message:""});};
 return <section id="contact" className="section contact-section"><div className="container contact-grid"><div><SectionHeading eyebrow="संपर्क करें" title="आपकी बात, हमारे विकास संवाद का हिस्सा" description="इस demo में form frontend validation के साथ काम करता है। कोई data server पर नहीं भेजा जाता।" align="left"/></div><form onSubmit={submit} className="contact-form"><label>नाम<input name="name" value={form.name} onChange={change} required placeholder="अपना नाम लिखें"/></label><label>मोबाइल नंबर या ईमेल<input name="contact" value={form.contact} onChange={change} required placeholder="मोबाइल नंबर या ईमेल"/></label><label>आपका संदेश<textarea name="message" value={form.message} onChange={change} required placeholder="अपना संदेश लिखें" rows="5"/></label><button className="btn btn--primary" type="submit">संदेश भेजें</button>{submitted&&<p className="form-success">धन्यवाद! Demo frontend validation सफल रही।</p>}</form></div></section>
}
