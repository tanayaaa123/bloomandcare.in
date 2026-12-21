import {Link} from "react-router-dom";import {motion} from "framer-motion";
import {I,fade,WA,PHONE,wa} from "../lib.jsx";import {STEPS,FAQ} from "../data.js";import {ServiceCards,Rates,Cards,Glance} from "../components.jsx";
const Top=({t,p})=><div className="c"><h1>{t}</h1><p>{p}</p></div>;
export const Services=()=><div className="wrap"><section><Top t="Our services" p="Care and support for the whole family."/><ServiceCards/>
 <div className="note w"><I n="FileText"/><span><b>Medical or hospital service?</b> Keep ready your Aadhaar card, previous medical reports and medical history. You will share them on WhatsApp after booking.</span></div></section></div>;
export const Pricing=()=><div className="wrap"><section><Top t="Rates" p="Choose the hours that suit you."/><Rates/></section>
 <section><Top t="Payment and cancellation" p="Simple rules, so everyone knows what to expect."/><Glance/>
  <div className="note w"><I n="ShieldCheck"/><span><b>Stay safe:</b> never pay staff directly and never share your OTP. Pay only through the official payment process.</span></div>
  <div className="btns" style={{justifyContent:"center",marginTop:24}}><Link className="btn" to="/book"><I n="CalendarDays" s={19}/>Book now</Link><Link className="btn o" to="/terms"><I n="FileText" s={18}/>Read full terms</Link></div></section></div>;
export const How=()=><div className="wrap"><section><Top t="How it works" p="Four easy steps."/><Cards list={STEPS} green/><div className="c" style={{marginTop:26}}><Link className="btn" to="/book">Start booking<I n="ArrowRight" s={18}/></Link></div></section></div>;
export const Faq=()=><div className="wrap" style={{maxWidth:780}}><section><Top t="Questions" p="Quick answers before you book."/>
 {FAQ.map(([a,b])=><motion.details key={a} {...fade}><summary>{a}<I n="ChevronDown"/></summary><p>{b}</p></motion.details>)}</section></div>;
export const Contact=()=><div className="wrap" style={{maxWidth:780}}><section className="c"><Top t="Contact us" p="Talk to our team directly."/>
 <motion.div className="card" {...fade}><div className="ic g" style={{margin:"0 auto 14px"}}><I n="Phone" s={28}/></div><h3>{PHONE}</h3><p className="mu">Call or message us for any booking question.</p>
  <div className="btns" style={{justifyContent:"center"}}><a className="btn g" href={wa()} target="_blank" rel="noopener noreferrer"><I n="MessageCircle" s={19}/>Chat on WhatsApp</a><a className="btn o" href={"tel:+"+WA}><I n="Phone" s={19}/>Call</a></div></motion.div></section></div>;
export const NotFound=()=><div className="wrap nf c"><h1>Page not found</h1><p>This page does not exist.</p><Link className="btn" to="/">Go home</Link></div>;
