import {Link} from "react-router-dom";import {motion} from "framer-motion";
import {I,fade} from "./lib.jsx";import {SERVICES,PLANS,GLANCE} from "./data.js";
export function ServiceCards(){
 return <div className="grid g4">{SERVICES.map((s,i)=>(
  <motion.div key={s.id} className="card svc" {...fade} transition={{delay:i*.08,duration:.5}} whileHover={{y:-6}}>
   <div className={"ic "+s.ic}><I n={s.icon} s={28}/></div><h3>{s.name}</h3>
   <ul>{s.items.map(x=><li key={x}><I n="CheckCircle2" s={16}/>{x}</li>)}</ul>
   <Link className="link" to={"/book?service="+s.id}>Book this<I n="ArrowRight" s={17}/></Link>
  </motion.div>))}</div>;
}
export function Rates(){
 return <><div className="grid g4">{PLANS.map((p,i)=>(
  <motion.div key={p.id} className="card price" {...fade} transition={{delay:i*.08}} whileHover={{scale:1.03}}>
   <div className="ic m" style={{margin:"0 auto 12px"}}><I n={p.icon} s={26}/></div>
   <div className="hr">{p.hrs}</div><div className="big">{p.price}</div><div className="mu">{p.note}</div>
  </motion.div>))}</div>
  <div className="note"><I n="Info"/><span>Same rates for household help, babysitting, elderly care and hospital attendants. The final amount is confirmed with you before the service starts.</span></div></>;
}
export const Cards=({list,green})=>(
 <div className={"grid st "+(list.length%3?"g4":"g3")}>{list.map(([ic,t,d],i)=>(
  <motion.div key={t} className="card" {...fade} transition={{delay:i*.07}}>
   {green&&<span className="num">0{i+1}</span>}<div className={"ic "+((green||i%2)?"g":"")}><I n={ic} s={26}/></div><h3>{t}</h3><p className="mu" style={{margin:0}}>{d}</p>
  </motion.div>))}</div>);

export const Glance=()=><div className="gl">{GLANCE.map(([ic,b,s],i)=>(
 <motion.div key={b} className="card" {...fade} transition={{delay:i*.06}}>
  <div className={"ic "+(i===2?"m":i%2?"g":"")}><I n={ic} s={22}/></div><b>{b}</b><small>{s}</small>
 </motion.div>))}</div>;
