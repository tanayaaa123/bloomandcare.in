import {useEffect,useState} from "react";
import {Routes,Route,NavLink,Link,useLocation} from "react-router-dom";
import {AnimatePresence,motion} from "framer-motion";
import {I,BRAND,PHONE,WA,wa} from "./lib.jsx";
import Home from "./pages/Home.jsx";import {Services,Pricing,How,Faq,Contact,NotFound} from "./pages/Pages.jsx";
import Book from "./pages/Book.jsx";import Terms from "./pages/Terms.jsx";
const NAV=[["/","Home","Home"],["/services","Services","HandHeart"],["/rates","Rates","IndianRupee"],["/how-it-works","How it works","ClipboardList"],["/faq","FAQ","CircleHelp"],["/contact","Contact","Phone"]];
const TABS=[["/","Home","Home"],["/services","Services","HandHeart"],["/book","Book","CalendarDays"],["/rates","Rates","IndianRupee"],["/contact","Contact","Phone"]];
const cls=({isActive})=>isActive?"on":"";

function Header(){
 const [o,setO]=useState(false);const {pathname}=useLocation();
 useEffect(()=>setO(false),[pathname]);
 return <><header><div className="wrap bar">
  <Link to="/" aria-label={BRAND}><img className="logo" src="/logo.jpg" alt={BRAND}/></Link><div className="sp"/>
  <nav className="d" aria-label="Main">{NAV.map(([to,l,ic])=><NavLink key={to} to={to} end className={cls}><I n={ic} s={16}/>{l}</NavLink>)}</nav>
  <Link className="btn sm hide-m" to="/book"><I n="CalendarDays" s={17}/>Book now</Link>
  <a className="ib" href={"tel:+"+WA} aria-label="Call us"><I n="Phone"/></a>
  <button className="ib" aria-label="Open menu" onClick={()=>setO(true)}><I n="Menu"/></button>
  </div></header>
  <AnimatePresence>{o&&<motion.div key="ov" className="ov" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setO(false)}/>}</AnimatePresence>
  <AnimatePresence>{o&&<motion.aside key="dr" className="dr" initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}} transition={{type:"tween",duration:.28}}>
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}><b style={{color:"#6b1f7a",fontFamily:"Poppins"}}>Menu</b><button className="ib" style={{display:"grid"}} aria-label="Close menu" onClick={()=>setO(false)}><I n="X"/></button></div>
   {[...NAV,["/book","Book now","CalendarDays"]].map(([to,l,ic])=><NavLink key={to} to={to} end className={cls}><I n={ic}/>{l}</NavLink>)}
   <a className="btn g" style={{marginTop:"auto"}} href={wa()} target="_blank" rel="noopener noreferrer"><I n="MessageCircle"/>Chat on WhatsApp</a>
  </motion.aside>}</AnimatePresence></>;
}
const Tabs=()=><nav className="tabs" aria-label="Quick links">{TABS.map(([to,l,ic])=>(
 <NavLink key={to} to={to} end className={({isActive})=>(isActive?"on ":"")+(to==="/book"?"bk":"")}><span className="pill"><I n={ic} s={21}/></span>{l}</NavLink>))}</nav>;
const Footer=()=><footer><div className="wrap"><div className="fg">
 <div><img src="/logo.jpg" alt={BRAND} style={{height:64,mixBlendMode:"multiply"}}/><p className="mu" style={{marginTop:8}}>One trusted partner for every care need.</p></div>
 <div><h3>Explore</h3>{[...NAV.slice(0,4),["/book","Book now"],["/terms","Terms & Conditions"]].map(([to,l])=><Link key={to} to={to}>{l}</Link>)}</div>
 <div><h3>Talk to us</h3><a href={"tel:+"+WA}><I n="Phone" s={17}/>{PHONE}</a><a href={wa()} target="_blank" rel="noopener noreferrer"><I n="MessageCircle" s={17}/>WhatsApp us</a></div></div>
 <p className="mu c" style={{margin:"22px 0 0",fontSize:".88rem"}}>© {new Date().getFullYear()} {BRAND}. Care for Every Generation. Support for Every Home.</p></div></footer>;

export default function App(){
 const loc=useLocation();
 useEffect(()=>{window.scrollTo(0,0)},[loc.pathname]);
 return <>
  <Header/>
  <AnimatePresence mode="wait"><motion.main key={loc.pathname} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.25}}>
   <Routes location={loc}>
    <Route path="/" element={<Home/>}/><Route path="/services" element={<Services/>}/><Route path="/rates" element={<Pricing/>}/>
    <Route path="/how-it-works" element={<How/>}/><Route path="/faq" element={<Faq/>}/><Route path="/contact" element={<Contact/>}/>
    <Route path="/book" element={<Book/>}/><Route path="/terms" element={<Terms/>}/><Route path="*" element={<NotFound/>}/>
   </Routes></motion.main></AnimatePresence>
  <Footer/><Tabs/>
  {loc.pathname!=="/book"&&<Link className="wa" to="/book"><I n="CalendarDays"/>Book now</Link>}
 </>;
}
