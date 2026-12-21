import {Ban,KeyRound,Percent,UserCheck,Wallet,AlertCircle,ArrowLeft,ArrowRight,Baby,BadgeCheck,CalendarDays,Check,CheckCircle2,ChevronDown,CircleHelp,ClipboardList,Clock,FileText,HandHeart,Heart,HeartHandshake,Home,IndianRupee,Info,Leaf,Menu,MessageCircle,Moon,Phone,Send,ShieldCheck,Stethoscope,Sun,Users,X} from "lucide-react";
const Icons={Ban,KeyRound,Percent,UserCheck,Wallet,AlertCircle,ArrowLeft,ArrowRight,Baby,BadgeCheck,CalendarDays,Check,CheckCircle2,ChevronDown,CircleHelp,ClipboardList,Clock,FileText,HandHeart,Heart,HeartHandshake,Home,IndianRupee,Info,Leaf,Menu,MessageCircle,Moon,Phone,Send,ShieldCheck,Stethoscope,Sun,Users,X};
export const WA="917385285350",PHONE="+91 73852 85350",BRAND="Bloom & Care";
export const wa=t=>`https://wa.me/${WA}`+(t?`?text=${encodeURIComponent(t)}`:"");
export const I=({n,s=20})=>{const C=Icons[n];return C?<C size={s} strokeWidth={2.1} aria-hidden="true"/>:null};
export const fade={initial:{opacity:0,y:26},whileInView:{opacity:1,y:0},viewport:{once:true,margin:"-40px"},transition:{duration:.5}};
