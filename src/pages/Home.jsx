import {Link} from "react-router-dom";import {motion} from "framer-motion";
import {I,fade,WA} from "../lib.jsx";import {WHY,STEPS} from "../data.js";import {ServiceCards,Rates,Cards} from "../components.jsx";
const Head=({t,p})=><div className="c"><motion.div {...fade}><h2>{t}</h2><p>{p}</p></motion.div></div>;
export default function Home(){
 return <>
 <div className="heroS"><div className="wrap hero">
  <div>
   <motion.span className="tag" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}><I n="Leaf" s={16}/>Home care you can rely on</motion.span>
   <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.6}}>Care for every generation. <span>Support for every home.</span></motion.h1>
   <motion.p className="lead" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.3}}>Elderly care, babysitting, household help and hospital attendants. One trusted partner for your whole family.</motion.p>
   <motion.div className="btns" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.45}}>
    <Link className="btn" to="/book"><I n="CalendarDays" s={19}/>Book a service</Link><Link className="btn o" to="/rates"><I n="IndianRupee" s={18}/>See rates</Link></motion.div>
   <div className="trust"><span><I n="Clock" s={17}/>2 to 24 hour plans</span><span><I n="Moon" s={17}/>Day and night</span><span><I n="Send" s={17}/>Quick online booking</span></div>
  </div>
  <motion.div className="hv" initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} transition={{duration:.7}}>
   <img src="/logo.jpg" alt="Bloom & Care logo"/>
   <motion.div className="fl a" animate={{y:[0,-10,0]}} transition={{repeat:Infinity,duration:4}}><I n="Heart" s={26}/></motion.div>
   <motion.div className="fl b" animate={{y:[0,10,0]}} transition={{repeat:Infinity,duration:5}}><I n="Leaf" s={26}/></motion.div>
   <motion.div className="fl c2" animate={{y:[0,-8,0]}} transition={{repeat:Infinity,duration:4.5}}><I n="Baby" s={26}/></motion.div>
  </motion.div>
 </div></div>
 <div className="wrap">
  <section><Head t="Our services" p="Choose what your family needs. Every service is available by the hour or for a full day."/><ServiceCards/></section>
  <section><Head t="Why families choose us" p="Simple, flexible and easy to start."/><Cards list={WHY}/></section>
  <section><Head t="How it works" p="Four easy steps from form to care."/><Cards list={STEPS} green/></section>
  <section><Head t="Simple rates" p="Pay by the hours you need."/><Rates/></section>
  <section><motion.div className="band" {...fade}><h2>Ready for dependable care?</h2><p>Book in about two minutes. Our team will contact you to confirm.</p>
   <div className="btns" style={{justifyContent:"center"}}><Link className="btn w" to="/book"><I n="CalendarDays" s={19}/>Book now</Link><a className="btn g" href={"tel:+"+WA}><I n="Phone" s={19}/>Call us</a></div></motion.div></section>
 </div></>;
}
