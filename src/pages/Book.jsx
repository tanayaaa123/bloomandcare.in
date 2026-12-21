import {useState} from "react";import {useSearchParams,Link} from "react-router-dom";import {AnimatePresence,motion} from "framer-motion";
import {I,wa} from "../lib.jsx";import {SERVICES,PLANS} from "../data.js";
const localDate=()=>new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
const Err=({m})=>m?<div className="err"><I n="AlertCircle" s={15}/>{m}</div>:null;
function Field({d,v,set,err}){
 if(d.t==="multi")return <div><div className="lb">{d.l} {d.req&&<em>*</em>}</div>
  <div className="chips">{d.o.map(o=>{const on=(v||[]).includes(o);return <button type="button" key={o} className={"chip"+(on?" on":"")} onClick={()=>set(on?v.filter(x=>x!==o):[...(v||[]),o])}>{on&&<I n="Check" s={15}/>}{o}</button>})}</div>
  {err&&<div style={{marginTop:-10,marginBottom:14}}><Err m={err}/></div>}</div>;
 return <label className="lb">{d.l} {d.req&&<em>*</em>}
  {d.t==="select"?<select value={v||""} onChange={e=>set(e.target.value)}><option value="">Select…</option>{d.o.map(o=><option key={o}>{o}</option>)}</select>
   :<input value={v||""} placeholder={d.ph||""} onChange={e=>set(e.target.value)}/>}<Err m={err}/></label>;
}
export default function Book(){
 const [sp]=useSearchParams(),pre=sp.get("service");
 const [step,setStep]=useState(0),[done,setDone]=useState(null),[e,setE]=useState({}),[agree,setAgree]=useState(false);
 const [f,setF]=useState({svc:SERVICES.some(s=>s.id===pre)?pre:"elder",plan:"10h",x:{},name:"",phone:"",city:"",addr:"",date:"",time:"Morning",notes:""});
 const svc=SERVICES.find(s=>s.id===f.svc),plan=PLANS.find(p=>p.id===f.plan),today=localDate();
 const fields=svc.fields.filter(d=>!d.when||d.when(f.x));
 const setX=(k,v)=>setF(o=>({...o,x:{...o.x,[k]:v}}));const S=k=>ev=>setF({...f,[k]:ev.target.value});
 const check=()=>{const x={};
  if(step===1)fields.forEach(d=>{if(d.req){const v=f.x[d.k];if(!v||!v.length)x[d.k]=d.t==="multi"?"Select at least one":"This is required"}});
  if(step===2){if(f.name.trim().length<2)x.name="Please enter your name";
   if(!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g,"").slice(-10)))x.phone="Enter a valid 10-digit mobile number";
   if(!f.city.trim())x.city="Please enter your city or area";if(f.addr.trim().length<6)x.addr="Please enter the full address";
   if(!f.date||f.date<today)x.date="Pick today or a later date";if(!agree)x.agree="Please accept the Terms & Conditions to continue"}
  setE(x);return !Object.keys(x).length};
 const next=()=>{if(check()){setStep(step+1);window.scrollTo({top:0,behavior:"smooth"})}};
 const send=ev=>{ev.preventDefault();if(!check())return;
  const ref="BC-"+Date.now().toString(36).slice(-5).toUpperCase();
  const det=fields.filter(d=>f.x[d.k]&&f.x[d.k].length).map(d=>"• "+d.l.split(" (")[0]+": "+(Array.isArray(f.x[d.k])?f.x[d.k].join(", "):f.x[d.k]));
  const msg=["*New Booking "+ref+"*","","*Service:* "+svc.name,"*Hours:* "+plan.hrs+" ("+plan.price+")","*Start:* "+f.date+", "+f.time,"","*Details*",...det,"","*Customer*","Name: "+f.name,"Phone: "+f.phone,"City: "+f.city,"Address: "+f.addr,f.notes?"Notes: "+f.notes:"","","T&C accepted: Yes",svc.medical?"\nI will share Aadhaar card, previous medical reports and medical history here.":""].join("\n");
  const url=wa(msg);setDone({ref,url});window.scrollTo(0,0);window.open(url,"_blank")};
 if(done)return <div className="wrap"><section className="c"><motion.div className="card" initial={{scale:.85,opacity:0}} animate={{scale:1,opacity:1}} style={{maxWidth:560,margin:"0 auto"}}>
  <div className="ic g" style={{margin:"0 auto 14px",width:72,height:72,borderRadius:24}}><I n="Send" s={36}/></div>
  <h2>Last step: press Send</h2><p className="mu">WhatsApp should have opened with your booking filled in. <b>Press the Send button there</b>. Your request is only received after you send it. Reference: <b style={{color:"#c2388f"}}>{done.ref}</b></p>
  {svc.medical&&<div className="note w" style={{textAlign:"left"}}><I n="FileText"/><span>Please also send your Aadhaar card, previous medical reports and medical history in the same WhatsApp chat.</span></div>}
  <div className="note" style={{textAlign:"left"}}><I n="ShieldCheck"/><span>Pay only through the official payment process. Never pay staff directly and never share your OTP.</span></div>
  <div className="btns" style={{justifyContent:"center",marginTop:18}}><a className="btn g" href={done.url} target="_blank" rel="noopener noreferrer"><I n="MessageCircle" s={19}/>Open WhatsApp again</a><button className="btn o" onClick={()=>setDone(null)}>Edit request</button></div></motion.div></section></div>;
 return <div className="wrap"><section><div className="c"><h1>Book a service</h1><p>Three quick steps. Your request opens in WhatsApp for our team.</p></div>
 <div className="fw">
 <form className="fm" onSubmit={send} noValidate>
  <div className="prog">{["Service","Details","Contact"].map((l,i)=><div key={l} className={i<=step?"on":""}><i><b/></i>{i+1}. {l}</div>)}</div>
  <AnimatePresence mode="wait"><motion.div key={step} initial={{opacity:0,x:24}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-24}} transition={{duration:.22}}>
  {step===0&&<div><div className="lb">Choose a service</div>
   <div className="opts">{SERVICES.map(s=><button type="button" key={s.id} className={"opt"+(f.svc===s.id?" on":"")} onClick={()=>setF({...f,svc:s.id,x:{}})}><I n={s.icon} s={26}/>{s.name}<small>{s.short}</small></button>)}</div>
   <div className="lb">How many hours?</div>
   <div className="opts">{PLANS.map(p=><button type="button" key={p.id} className={"opt"+(f.plan===p.id?" on":"")} onClick={()=>setF({...f,plan:p.id})}><I n={p.icon} s={22}/>{p.hrs}<small>{p.price}</small></button>)}</div></div>}
  {step===1&&<div><h3 style={{display:"flex",gap:10,alignItems:"center"}}><I n={svc.icon} s={24}/>{svc.name} details</h3>
   {svc.medical&&<div className="note w" style={{marginBottom:18}}><I n="FileText"/><span><b>Documents needed:</b> Aadhaar card, previous medical reports and medical history. You will send them on WhatsApp after this form.</span></div>}
   {fields.map(d=><Field key={d.k} d={d} v={f.x[d.k]} set={v=>setX(d.k,v)} err={e[d.k]}/>)}</div>}
  {step===2&&<div>
   <div className="row"><label className="lb">Your name <em>*</em><input value={f.name} onChange={S("name")} autoComplete="name"/><Err m={e.name}/></label>
   <label className="lb">Mobile number <em>*</em><input value={f.phone} onChange={S("phone")} inputMode="tel" placeholder="10-digit number" autoComplete="tel"/><Err m={e.phone}/></label></div>
   <div className="row"><label className="lb">Start date <em>*</em><input type="date" min={today} value={f.date} onChange={S("date")}/><Err m={e.date}/></label>
   <label className="lb">Preferred time<select value={f.time} onChange={S("time")}>{["Morning","Afternoon","Evening","Night"].map(t=><option key={t}>{t}</option>)}</select></label></div>
   <label className="lb">City / area <em>*</em><input value={f.city} onChange={S("city")}/><Err m={e.city}/></label>
   <label className="lb">Full address <em>*</em><textarea rows="2" value={f.addr} onChange={S("addr")}/><Err m={e.addr}/></label>
   <label className="lb">Anything else we should know?<textarea rows="2" value={f.notes} onChange={S("notes")}/></label>
   <label className="agree"><input type="checkbox" checked={agree} onChange={ev=>setAgree(ev.target.checked)}/><span>I have read and agree to the <Link to="/terms" target="_blank">Terms &amp; Conditions</Link>, including the cancellation and refund policy.</span></label><Err m={e.agree}/>
   <div className="note" style={{marginTop:14}}><I n="ShieldCheck"/><span>Never pay staff directly and never share your OTP.</span></div></div>}
  </motion.div></AnimatePresence>
  <div className="nv">{step>0?<button type="button" className="btn o" onClick={()=>setStep(step-1)}><I n="ArrowLeft" s={18}/>Back</button>:<span/>}
   {step<2?<button type="button" className="btn" onClick={next}>Next<I n="ArrowRight" s={18}/></button>:<button className="btn g"><I n="MessageCircle" s={18}/>Send on WhatsApp</button>}</div>
 </form>
 <aside className="card sum"><h3>Your booking</h3>
  <div className="row2"><span>Service</span><b>{svc.name}</b></div><div className="row2"><span>Hours</span><b>{plan.hrs}</b></div>
  {fields.map(d=>f.x[d.k]&&f.x[d.k].length?<div className="row2" key={d.k}><span>{d.l.split(" (")[0]}</span><b>{Array.isArray(f.x[d.k])?f.x[d.k].join(", "):f.x[d.k]}</b></div>:null)}
  <div className="tot">{plan.price}</div><div className="mu" style={{fontSize:".85rem"}}>Estimate. Final amount is confirmed on WhatsApp.</div></aside>
 </div></section></div>;
}
