import {Link} from "react-router-dom";import {motion} from "framer-motion";
import {I,fade,wa} from "../lib.jsx";import {TERMS} from "../data.js";import {Glance} from "../components.jsx";
export default function Terms(){
 return <div className="wrap"><section>
  <div className="c"><h1>Terms &amp; Conditions</h1><p>Booking, cancellation, refund and payment policy. In these terms, "the company" means Bloom &amp; Care. Last updated December 2026.</p></div>
  <Glance/>
  <div className="note w"><I n="ShieldCheck"/><span><b>Stay safe:</b> never pay staff directly and never share your OTP. Pay only through the official payment process.</span></div>
  <div className="leg">{TERMS.map(([t,items],i)=>(
   <motion.div className="card" key={t} {...fade}><h3><span className="sn">{i+1}</span>{t}</h3>
    <ul>{items.map(x=><li key={x}><I n="CheckCircle2" s={16}/>{x}</li>)}</ul></motion.div>))}
   <div className="note"><I n="FileText"/><span>By confirming a booking, the customer acknowledges and agrees to the above Terms &amp; Conditions.</span></div>
   <div className="btns" style={{justifyContent:"center",marginTop:22}}>
    <Link className="btn" to="/book"><I n="CalendarDays" s={19}/>Book a service</Link>
    <a className="btn g" href={wa("Hello, I have a question about the Terms & Conditions.")} target="_blank" rel="noopener noreferrer"><I n="MessageCircle" s={19}/>Ask on WhatsApp</a></div>
  </div></section></div>;
}
