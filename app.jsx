import { useState, useEffect, createContext, useContext } from “react”;
import { Search, Home, LayoutGrid, Plus, User, Heart, Copy, Check,
ArrowLeft, Sparkles, Clock, Share2, ChevronRight, X, Wand2, Zap,
Flame, Sun, Moon, Eye, Gift, CreditCard, Lock } from “lucide-react”;

/* ══ THEME ══ */
const AppCtx = createContext(null);
const useApp = () => useContext(AppCtx);

const DARK = { mode:“dark”, bg:”#08080f”, card:“rgba(255,255,255,.058)”, border:“rgba(255,255,255,.09)”,
tx:”#f1f5f9”, sub:“rgba(255,255,255,.52)”, mu:“rgba(255,255,255,.3)”, inp:“rgba(255,255,255,.07)”,
nav:“rgba(8,8,18,.97)”, acc:”#a78bfa”, accBg:“rgba(109,40,217,.15)”, accB:“rgba(109,40,217,.36)”,
pill:“linear-gradient(135deg,#3730a3,#7c3aed)”, coin:”#fbbf24”, coinBg:“rgba(251,191,36,.1)”,
coinB:“rgba(251,191,36,.28)”, pos:”#34d399”, posBg:“rgba(52,211,153,.12)” };
const LIGHT = { mode:“light”, bg:”#f0eeff”, card:“rgba(255,255,255,.88)”, border:“rgba(109,40,217,.11)”,
tx:”#0f172a”, sub:“rgba(15,23,42,.58)”, mu:“rgba(15,23,42,.38)”, inp:“rgba(109,40,217,.07)”,
nav:“rgba(240,238,255,.97)”, acc:”#6d28d9”, accBg:“rgba(109,40,217,.08)”, accB:“rgba(109,40,217,.22)”,
pill:“linear-gradient(135deg,#4338ca,#7c3aed)”, coin:”#92400e”, coinBg:“rgba(245,158,11,.09)”,
coinB:“rgba(245,158,11,.24)”, pos:”#059669”, posBg:“rgba(5,150,105,.1)” };

function useBP() {
const [w, setW] = useState(window.innerWidth);
useEffect(() => {
const h = () => setW(window.innerWidth);
window.addEventListener(“resize”, h);
return () => window.removeEventListener(“resize”, h);
}, []);
return { mob: w < 768, tab: w >= 768 && w < 1100, desk: w >= 1100 };
}

/* ══ STATIC DATA ══ */
const ACCOUNTS = [
{ id:“u1”, email:“user@demo.com”, pass:“123456”, name:“Demo User”, uname:“demouser”, type:“user”, coins:320, av:“https://picsum.photos/seed/av2/80/80” },
{ id:“u2”, email:“pro@demo.com”,  pass:“123456”, name:“Asifur Noyon”, uname:“asifurnoyon”, type:“pro”, coins:1640, av:“https://picsum.photos/seed/av1/80/80” },
];

const TOOL_COLORS = {
“Midjourney”:       { bg:“rgba(99,102,241,.18)”,  c:”#a5b4fc”, b:“rgba(99,102,241,.35)” },
“DALL·E 3”:         { bg:“rgba(16,185,129,.15)”,  c:”#6ee7b7”, b:“rgba(16,185,129,.3)”  },
“Stable Diffusion”: { bg:“rgba(245,158,11,.14)”,  c:”#fde68a”, b:“rgba(245,158,11,.3)”  },
“Sora”:             { bg:“rgba(239,68,68,.15)”,   c:”#fca5a5”, b:“rgba(239,68,68,.3)”   },
“Claude”:           { bg:“rgba(139,92,246,.18)”,  c:”#c4b5fd”, b:“rgba(139,92,246,.35)” },
“GPT-4”:            { bg:“rgba(20,184,166,.15)”,  c:”#5eead4”, b:“rgba(20,184,166,.3)”  },
“Runway ML”:        { bg:“rgba(236,72,153,.15)”,  c:”#f9a8d4”, b:“rgba(236,72,153,.3)”  },
};

const CATS = [
{ id:“all”, n:“All”, e:“✨” }, { id:“image”, n:“Image”, e:“🎨” }, { id:“video”, n:“Video”, e:“🎬” },
{ id:“write”, n:“Writing”, e:“✍️” }, { id:“mkt”, n:“Marketing”, e:“📣” }, { id:“code”, n:“Code”, e:“💻” },
];

const PROMPTS = [
{ id:“1”, title:“Ethereal Forest Portrait”, cat:“image”, tool:“Midjourney”, premium:false, coinCost:0,
desc:“Dreamy cinematic portrait in a misty enchanted forest with volumetric god rays and golden hour backlight.”,
text:“A young woman in a misty enchanted forest, volumetric god rays, golden hour backlight, bokeh wildflower foreground, Sony A7III 85mm f/1.4, hyperrealistic skin, flowing white silk dress, 8K –ar 2:3 –v 6 –stylize 750”,
tags:[“portrait”,“forest”,“ethereal”], img:“https://picsum.photos/seed/p1/600/400”, dt:“2024-01-15”, lk:2340, views:12400, hot:true },
{ id:“2”, title:“Neon Cyberpunk City”, cat:“image”, tool:“Midjourney”, premium:true, coinCost:60,
desc:“Futuristic rain-soaked cityscape with electric neon reflections, flying vehicles and volumetric fog.”,
text:“Ultra-detailed cyberpunk cityscape, torrential rain, neon kanji on obsidian pavement, volumetric fog light shafts, flying vehicles, blade runner 2049, 8K –ar 16:9 –v 6”,
tags:[“cyberpunk”,“neon”,“cityscape”], img:“https://picsum.photos/seed/p2/600/400”, dt:“2024-01-14”, lk:3210, views:28700, hot:true },
{ id:“3”, title:“Luxury Perfume Shot”, cat:“image”, tool:“DALL·E 3”, premium:false, coinCost:0,
desc:“High-end studio product photography for premium fragrance campaigns with razor-sharp focus.”,
text:“Ornate crystal perfume bottle on obsidian surface, three-point studio lighting, amethyst and gold smoke wisps, razor-sharp focus, luxury commercial photography, 8K”,
tags:[“product”,“luxury”,“studio”], img:“https://picsum.photos/seed/p3/600/400”, dt:“2024-01-13”, lk:987, views:6800, hot:false },
{ id:“4”, title:“Cinematic Ocean Sunrise”, cat:“video”, tool:“Runway ML”, premium:false, coinCost:0,
desc:“Breathtaking timelapse with dramatic volumetric clouds, slow-motion waves and Terrence Malick visuals.”,
text:“10-second timelapse: dramatic ocean sunrise, massive cumulonimbus glowing coral-gold, volumetric light rays, slow-motion waves, 4K UHD, Terrence Malick visual poetry”,
tags:[“ocean”,“timelapse”,“cinematic”], img:“https://picsum.photos/seed/p4/600/400”, dt:“2024-01-12”, lk:1567, views:15200, hot:true },
{ id:“5”, title:“Founder Story Essay”, cat:“write”, tool:“Claude”, premium:false, coinCost:0,
desc:“Compelling authentic brand narrative for sustainable startup founders. First-person, zero jargon.”,
text:“Write a 500-word founder story for a sustainable fashion startup. Tone: authentic, vulnerable, inspiring. 4 paragraphs: origin spark, struggle, turning point, mission. First-person, zero jargon, sensory details.”,
tags:[“brand”,“writing”,“founder”], img:“https://picsum.photos/seed/p5/600/400”, dt:“2024-01-11”, lk:654, views:4100, hot:false },
{ id:“6”, title:“Meta Ad Headlines Pack”, cat:“mkt”, tool:“GPT-4”, premium:true, coinCost:50,
desc:“10 high-converting scroll-stopping headlines for DTC skincare brands targeting women aged 28–42.”,
text:“Create 10 scroll-stopping Meta ad headlines for a DTC premium skincare brand. Max 8 words each. Formats: question, bold claim, social proof, fear/relief, curiosity gap. Target: women 28-42.”,
tags:[“ads”,“marketing”,“meta”], img:“https://picsum.photos/seed/p6/600/400”, dt:“2024-01-10”, lk:1823, views:19400, hot:true },
{ id:“7”, title:“Anime Warrior Character”, cat:“image”, tool:“Midjourney”, premium:true, coinCost:80,
desc:“Full body mage-warrior with ornate glowing armour, crystalline staff crackling with lightning.”,
text:“Full body character sheet, female warrior-mage, ornate silver armour with glowing violet runes, midnight-blue hair, crystalline staff crackling with lightning, dynamic battle pose, Ufotable × Shinkai –ar 2:3 –niji 6”,
tags:[“anime”,“character”,“warrior”], img:“https://picsum.photos/seed/p7/600/400”, dt:“2024-01-09”, lk:4521, views:51200, hot:true },
{ id:“8”, title:“Abstract Fluid Art”, cat:“image”, tool:“Midjourney”, premium:false, coinCost:0,
desc:“Macro fluid dynamics with metallic paint in cobalt blue and 24k gold with iridescent finish.”,
text:“Abstract fluid dynamics macro, swirling metallic paint in cobalt blue and 24k gold, soap-bubble iridescence, ink dissolving in water frozen at 1/8000s, gallery print quality, 16K –ar 3:4 –stylize 1000”,
tags:[“abstract”,“fluid”,“art”], img:“https://picsum.photos/seed/p8/600/400”, dt:“2024-01-08”, lk:1234, views:9800, hot:false },
{ id:“9”, title:“Ghibli Anime Short Film”, cat:“video”, tool:“Sora”, premium:true, coinCost:100,
desc:“30-second anime short with Studio Ghibli aesthetic, watercolour backgrounds and emotional score.”,
text:“30-second anime short: girl in school uniform on rooftop at sunset, wind in hair, city skyline in orange light, Studio Ghibli aesthetic, watercolour backgrounds, fluid 24fps, emotional ambient score”,
tags:[“sora”,“anime”,“ghibli”], img:“https://picsum.photos/seed/p9/600/400”, dt:“2024-01-07”, lk:5632, views:67300, hot:true },
{ id:“10”, title:“React Component Generator”, cat:“code”, tool:“Claude”, premium:true, coinCost:75,
desc:“Generates production-ready TypeScript React components with full ARIA support and test skeletons.”,
text:“You are a senior React/TS engineer. Generate a production-ready {COMPONENT_NAME}: TypeScript interfaces, Tailwind CSS, ARIA, keyboard nav, dark mode, JSDoc props. Output: full code + usage example + test skeleton.”,
tags:[“react”,“typescript”,“frontend”], img:“https://picsum.photos/seed/p10/600/400”, dt:“2024-01-06”, lk:892, views:7600, hot:false },
];

const TXNS = [
{ id:1, type:“view”,  label:“1k views — Ghibli Anime”,    coins:10,  dt:“2h ago” },
{ id:2, type:“post”,  label:“Published Neon Cyberpunk”,   coins:50,  dt:“6h ago” },
{ id:3, type:“refer”, label:“Referral — @sarah_creates”,  coins:100, dt:“1d ago” },
{ id:4, type:“view”,  label:“5k views — Anime Warrior”,   coins:50,  dt:“2d ago” },
{ id:5, type:“post”,  label:“Published Abstract Fluid”,   coins:50,  dt:“3d ago” },
];
const REFS = [
{ id:1, name:“sarah_creates”, av:“https://picsum.photos/seed/r1/80/80”, dt:“1 day ago”,   coins:100 },
{ id:2, name:“techwave99”,    av:“https://picsum.photos/seed/r2/80/80”, dt:“4 days ago”,  coins:100 },
{ id:3, name:“designlover”,   av:“https://picsum.photos/seed/r3/80/80”, dt:“8 days ago”,  coins:100 },
];
const ADS = [
{ lbl:“Skillshare”,   h:“Master AI Prompt Engineering”,  s:“Join 10M+ learners. Midjourney, GPT-4 & more.”, cta:“Try Free”,       bg:“linear-gradient(135deg,#0f172a,#1e40af)”, e:“🎓” },
{ lbl:“Canva Pro”,    h:“Design Anything with AI”,        s:“Unlimited templates & AI tools for creators.”,  cta:“Get Canva Free”, bg:“linear-gradient(135deg,#4a044e,#9333ea)”, e:“✨” },
{ lbl:“Fiverr”,       h:“Hire Top AI Freelancers”,        s:“Expert prompt engineers & AI artists on demand.”, cta:“Browse Now”,   bg:“linear-gradient(135deg,#064e3b,#059669)”, e:“💼” },
{ lbl:“Adobe Firefly”,h:“AI Creative Tools by Adobe”,    s:“Text-to-image AI built for creators.”,           cta:“Start Free”,     bg:“linear-gradient(135deg,#7c1d13,#dc2626)”, e:“🔥” },
];

const fmt = n => n >= 1000 ? `${(n/1000).toFixed(1)}k` : `${n}`;
const earnCoins = v => Math.floor(v / 1000) * 10;

/* ══ CSS ══ */
const CSS = `*,*::before,*::after{box-sizing:border-box;margin:0;padding:0} body{font-family:'DM Sans',sans-serif} ::-webkit-scrollbar{display:none} *{-ms-overflow-style:none;scrollbar-width:none} @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}} @keyframes popIn{from{opacity:0;transform:scale(.88)}to{opacity:1;transform:scale(1)}} @keyframes heartBeat{0%{transform:scale(1)}40%{transform:scale(1.75)}70%{transform:scale(.85)}100%{transform:scale(1)}} @keyframes shimmer{0%{background-position:-300% 0}100%{background-position:300% 0}} @keyframes spin{to{transform:rotate(360deg)}} .fu{animation:fadeUp .38s cubic-bezier(.22,1,.36,1) both} .sc{animation:popIn .3s cubic-bezier(.34,1.56,.64,1) both} .hb{animation:heartBeat .4s cubic-bezier(.34,1.56,.64,1)} .sk{background:linear-gradient(90deg,rgba(120,100,200,.06) 0%,rgba(120,100,200,.16) 50%,rgba(120,100,200,.06) 100%);background-size:300% 100%;animation:shimmer 1.8s ease infinite;border-radius:14px} .spinner{animation:spin .7s linear infinite} .d0{animation-delay:0ms}.d1{animation-delay:60ms}.d2{animation-delay:120ms} .d3{animation-delay:180ms}.d4{animation-delay:240ms}.d5{animation-delay:300ms} .tap{cursor:pointer;transition:transform .13s ease} .tap:active{transform:scale(.9)} .row{cursor:pointer;transition:transform .18s ease} .row:hover{transform:translateY(-2px)} .row:active{transform:scale(.96)} .gt{background:linear-gradient(130deg,#a78bfa,#e879f9 52%,#fb7185);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text} input,textarea,select{font-family:'DM Sans',sans-serif;outline:none} input::placeholder,textarea::placeholder{color:rgba(150,130,200,.42)}`;

/* ══ ATOMS ══ */
function ToolBadge({ tool }) {
const c = TOOL_COLORS[tool] || { bg:“rgba(99,102,241,.15)”, c:”#a5b4fc”, b:“rgba(99,102,241,.28)” };
return (
<span style={{ fontSize:10, fontWeight:700, textTransform:“uppercase”, letterSpacing:”.06em”,
padding:“2px 9px”, borderRadius:100, display:“inline-block”, whiteSpace:“nowrap”,
background:c.bg, color:c.c, border:`1px solid ${c.b}` }}>{tool}</span>
);
}

function Skeleton({ w=“100%”, h=“90px”, r=“14px”, mb=0 }) {
return <div className=“sk” style={{ width:w, height:h, borderRadius:r, marginBottom:mb, flexShrink:0 }} />;
}

function Spinner() {
return <div className=“spinner” style={{ width:16, height:16, borderRadius:“50%”,
border:“2.5px solid rgba(255,255,255,.25)”, borderTopColor:“white” }} />;
}

/* ══ ADS ══ */
function BannerAd({ idx = 0 }) {
const { t, bp } = useApp();
const ad = ADS[idx % ADS.length];
return (
<div>
<p style={{ fontSize:9, color:t.mu, textTransform:“uppercase”, letterSpacing:”.08em”, textAlign:“center”, marginBottom:3 }}>Advertisement</p>
<div style={{ background:ad.bg, borderRadius:14, padding:bp.mob?“11px 13px”:“13px 20px”,
display:“flex”, alignItems:“center”, gap:12, overflow:“hidden”, position:“relative” }}>
<div style={{ position:“absolute”, right:-18, top:-18, width:100, height:100, borderRadius:“50%”, background:“rgba(255,255,255,.06)” }} />
<span style={{ fontSize:bp.mob?24:30, flexShrink:0 }}>{ad.e}</span>
<div style={{ flex:1, minWidth:0 }}>
<p style={{ margin:“0 0 1px”, fontSize:9, color:“rgba(255,255,255,.5)”, textTransform:“uppercase”, letterSpacing:”.06em” }}>{ad.lbl}</p>
<p style={{ margin:“0 0 2px”, fontSize:bp.mob?12:14, fontWeight:700, color:“white”, lineHeight:1.3 }}>{ad.h}</p>
{!bp.mob && <p style={{ margin:0, fontSize:11, color:“rgba(255,255,255,.5)” }}>{ad.s}</p>}
</div>
<button className=“tap” style={{ flexShrink:0, padding:bp.mob?“5px 10px”:“6px 13px”, borderRadius:10, border:“none”,
cursor:“pointer”, background:“rgba(255,255,255,.16)”, color:“white”, fontSize:11, fontWeight:700, whiteSpace:“nowrap” }}>
{ad.cta}
</button>
</div>
</div>
);
}

function NativeAd({ idx = 1 }) {
const { t } = useApp();
const ad = ADS[idx % ADS.length];
return (
<div style={{ marginBottom:12 }}>
<p style={{ fontSize:9, color:t.mu, textTransform:“uppercase”, letterSpacing:”.08em”, marginBottom:3 }}>Sponsored</p>
<div style={{ borderRadius:14, overflow:“hidden”, border:`1px solid ${t.border}`, background:t.card, display:“flex”, height:74 }}>
<div style={{ width:74, flexShrink:0, background:ad.bg, display:“flex”, alignItems:“center”, justifyContent:“center”, fontSize:24 }}>{ad.e}</div>
<div style={{ flex:1, padding:“9px 12px”, display:“flex”, flexDirection:“column”, justifyContent:“space-between”, minWidth:0 }}>
<div>
<p style={{ margin:“0 0 1px”, fontSize:13, fontWeight:700, color:t.tx, whiteSpace:“nowrap”, overflow:“hidden”, textOverflow:“ellipsis” }}>{ad.h}</p>
<p style={{ margin:0, fontSize:11, color:t.mu, whiteSpace:“nowrap”, overflow:“hidden”, textOverflow:“ellipsis” }}>{ad.s}</p>
</div>
<span style={{ fontSize:11, fontWeight:600, color:t.acc }}>{ad.cta} →</span>
</div>
<div style={{ display:“flex”, alignItems:“center”, padding:“0 9px”, flexShrink:0 }}>
<span style={{ fontSize:9, padding:“2px 5px”, borderRadius:5, background:t.accBg, color:t.acc, fontWeight:700 }}>AD</span>
</div>
</div>
</div>
);
}

function SidebarAd({ idx = 2 }) {
const { t } = useApp();
const ad = ADS[idx % ADS.length];
return (
<div>
<p style={{ fontSize:9, color:t.mu, textTransform:“uppercase”, letterSpacing:”.08em”, textAlign:“center”, marginBottom:3 }}>Advertisement</p>
<div style={{ borderRadius:13, overflow:“hidden”, border:`1px solid ${t.border}`, background:t.card }}>
<div style={{ height:90, background:ad.bg, display:“flex”, flexDirection:“column”, alignItems:“center”, justifyContent:“center”, gap:5 }}>
<span style={{ fontSize:32 }}>{ad.e}</span>
<p style={{ margin:0, fontSize:10, color:“rgba(255,255,255,.6)”, fontWeight:700, textTransform:“uppercase”, letterSpacing:”.06em” }}>{ad.lbl}</p>
</div>
<div style={{ padding:“10px 12px” }}>
<p style={{ margin:“0 0 3px”, fontSize:12, fontWeight:700, color:t.tx }}>{ad.h}</p>
<p style={{ margin:“0 0 8px”, fontSize:11, color:t.mu, lineHeight:1.5 }}>{ad.s}</p>
<button className=“tap” style={{ width:“100%”, padding:“7px”, borderRadius:9, border:“none”, cursor:“pointer”,
background:t.pill, color:“white”, fontSize:11, fontWeight:700 }}>{ad.cta}</button>
</div>
</div>
</div>
);
}

/* ══ REWARDED AD ══ */
function RewardedAdModal({ promptTitle, onDone, onClose }) {
const [secs, setSecs] = useState(5);
const [finished, setFinished] = useState(false);
useEffect(() => {
const tm = setInterval(() => {
setSecs(s => {
if (s <= 1) { clearInterval(tm); setFinished(true); return 0; }
return s - 1;
});
}, 1000);
return () => clearInterval(tm);
}, []);
const pct = ((5 - secs) / 5) * 100;
return (
<div style={{ position:“fixed”, inset:0, zIndex:400, background:“rgba(0,0,0,.93)”,
display:“flex”, alignItems:“center”, justifyContent:“center”, padding:20 }}>
<div className=“sc” style={{ width:“100%”, maxWidth:400, borderRadius:22, overflow:“hidden”,
background:”#0f0f1a”, border:“1px solid rgba(255,255,255,.1)” }}>
{!finished ? (
<>
<div style={{ height:200, background:“linear-gradient(135deg,#1e1b4b,#312e81)”,
display:“flex”, flexDirection:“column”, alignItems:“center”, justifyContent:“center”,
gap:10, position:“relative” }}>
<div style={{ width:58, height:58, borderRadius:“50%”, background:“rgba(255,255,255,.12)”,
border:“2px solid rgba(255,255,255,.22)”, display:“flex”, alignItems:“center”, justifyContent:“center” }}>
<span style={{ fontSize:26 }}>▶️</span>
</div>
<p style={{ margin:0, color:“rgba(255,255,255,.55)”, fontSize:12 }}>Ad is playing…</p>
<div style={{ position:“absolute”, bottom:10, right:10, width:34, height:34, borderRadius:“50%”,
background:“rgba(0,0,0,.5)”, border:“2px solid rgba(255,255,255,.22)”,
display:“flex”, alignItems:“center”, justifyContent:“center” }}>
<span style={{ color:“white”, fontSize:14, fontWeight:800 }}>{secs}</span>
</div>
<div style={{ position:“absolute”, bottom:0, left:0, right:0, height:3, background:“rgba(255,255,255,.1)” }}>
<div style={{ height:“100%”, background:“white”, width:`${pct}%`, transition:“width 1s linear” }} />
</div>
</div>
<div style={{ padding:“13px 18px” }}>
<p style={{ margin:“0 0 2px”, color:“rgba(255,255,255,.35)”, fontSize:10, textTransform:“uppercase”, letterSpacing:”.07em” }}>Unlocking</p>
<p style={{ margin:0, color:“white”, fontSize:14, fontWeight:700 }}>{promptTitle}</p>
</div>
</>
) : (
<div style={{ padding:“32px 26px”, textAlign:“center” }}>
<div style={{ fontSize:52, marginBottom:10 }}>🎉</div>
<h3 style={{ margin:“0 0 7px”, color:“white”, fontSize:19, fontWeight:800 }}>Prompt Unlocked!</h3>
<p style={{ margin:“0 0 20px”, color:“rgba(255,255,255,.5)”, fontSize:13 }}>
“{promptTitle}” is now unlocked for this session.
</p>
<button className=“tap” onClick={onDone}
style={{ width:“100%”, padding:“13px”, borderRadius:13, border:“none”, cursor:“pointer”,
background:“linear-gradient(135deg,#3730a3,#7c3aed)”, color:“white”, fontSize:14, fontWeight:700 }}>
View Prompt ✨
</button>
</div>
)}
</div>
</div>
);
}

/* ══ PREMIUM UNLOCK MODAL ══ */
function PremiumModal({ p, userCoins, onPayCoins, onWatchAd, onClose }) {
const { t, bp } = useApp();
const canPay = userCoins >= p.coinCost;
return (
<div style={{ position:“fixed”, inset:0, zIndex:300, background:“rgba(0,0,0,.75)”,
display:“flex”, alignItems:bp.mob?“flex-end”:“center”, justifyContent:“center”, padding:bp.mob?0:20 }}>
<div className=“sc” style={{ width:“100%”, maxWidth:460, borderRadius:bp.mob?“22px 22px 0 0”:“22px”,
overflow:“hidden”, background:t.bg, border:`1px solid ${t.border}` }}>
<div style={{ height:110, background:t.pill, position:“relative”, overflow:“hidden” }}>
<img src={p.img} alt=”” style={{ width:“100%”, height:“100%”, objectFit:“cover”, opacity:.18 }} />
<div style={{ position:“absolute”, inset:0, padding:“0 20px”, display:“flex”, alignItems:“center”, gap:13 }}>
<div style={{ width:46, height:46, borderRadius:13, background:“rgba(255,255,255,.16)”,
border:“1px solid rgba(255,255,255,.28)”, display:“flex”, alignItems:“center”, justifyContent:“center”, fontSize:22 }}>
🔒
</div>
<div>
<p style={{ margin:“0 0 2px”, color:“rgba(255,255,255,.55)”, fontSize:10, textTransform:“uppercase”, letterSpacing:”.07em” }}>Premium Prompt</p>
<p style={{ margin:0, color:“white”, fontSize:15, fontWeight:800, fontFamily:“Syne,sans-serif”, lineHeight:1.2 }}>{p.title}</p>
</div>
</div>
</div>
<div style={{ padding:“18px 20px 22px” }}>
<p style={{ margin:“0 0 16px”, fontSize:13, color:t.sub, lineHeight:1.65 }}>
Unlock this premium prompt to view the full text.
</p>
<button className=“row” onClick={canPay ? onPayCoins : undefined}
style={{ width:“100%”, padding:“13px”, borderRadius:14, marginBottom:9, textAlign:“left”,
display:“flex”, alignItems:“center”, gap:12, cursor:canPay?“pointer”:“default”,
background:canPay?t.accBg:t.inp, border:`2px solid ${canPay?t.accB:t.border}` }}>
<div style={{ width:42, height:42, borderRadius:12, background:canPay?t.pill:“rgba(255,255,255,.06)”,
display:“flex”, alignItems:“center”, justifyContent:“center”, fontSize:19, flexShrink:0 }}>🪙</div>
<div style={{ flex:1 }}>
<p style={{ margin:“0 0 2px”, fontSize:13.5, fontWeight:700, color:canPay?t.acc:t.mu }}>Pay {p.coinCost} Coins</p>
<p style={{ margin:0, fontSize:11.5, color:t.mu }}>
{canPay ? `You have ${userCoins} — ${userCoins - p.coinCost} remaining after` : `Need ${p.coinCost - userCoins} more coins`}
</p>
</div>
{canPay && <ChevronRight size={15} color={t.acc} />}
</button>
<button className=“row” onClick={onWatchAd}
style={{ width:“100%”, padding:“13px”, borderRadius:14, marginBottom:14, textAlign:“left”,
display:“flex”, alignItems:“center”, gap:12, cursor:“pointer”,
background:“rgba(251,191,36,.07)”, border:“2px solid rgba(251,191,36,.3)” }}>
<div style={{ width:42, height:42, borderRadius:12, background:“rgba(251,191,36,.15)”,
display:“flex”, alignItems:“center”, justifyContent:“center”, fontSize:19, flexShrink:0 }}>▶️</div>
<div style={{ flex:1 }}>
<p style={{ margin:“0 0 2px”, fontSize:13.5, fontWeight:700, color:”#fbbf24” }}>Watch a Short Ad</p>
<p style={{ margin:0, fontSize:11.5, color:t.mu }}>5-second ad · Unlock free this session</p>
</div>
<ChevronRight size={15} color="#fbbf24" />
</button>
<button className=“tap” onClick={onClose}
style={{ width:“100%”, padding:“11px”, borderRadius:13, border:`1px solid ${t.border}`,
background:“transparent”, cursor:“pointer”, fontSize:13, color:t.mu, fontWeight:600 }}>
Maybe Later
</button>
</div>
</div>
</div>
);
}

/* ══ POST CARD ══ */
function PostCard({ p, onPress, onUnlock, favs, onFav, unlocked, idx }) {
const { t } = useApp();
const [heartAnim, setHeartAnim] = useState(false);
const isFav = favs.has(p.id);
const isUnlocked = !p.premium || unlocked.has(p.id);

const handleFav = e => {
e.stopPropagation();
setHeartAnim(true);
onFav(p.id);
setTimeout(() => setHeartAnim(false), 420);
};
const handleClick = () => { isUnlocked ? onPress(p) : onUnlock(p); };

return (
<div className={`row fu d${Math.min(idx, 5)}`} onClick={handleClick}
style={{ borderRadius:20, overflow:“hidden”, background:t.card, border:`1px solid ${t.border}`, marginBottom:14, cursor:“pointer” }}>
{/* Image */}
<div style={{ position:“relative”, height:200, overflow:“hidden” }}>
<img src={p.img} alt={p.title}
style={{ width:“100%”, height:“100%”, objectFit:“cover”,
filter: p.premium && !isUnlocked ? “blur(5px) brightness(.6)” : “none”, transition:“filter .3s” }}
loading=“lazy” />
<div style={{ position:“absolute”, inset:0,
background:“linear-gradient(to bottom,rgba(0,0,0,.08) 0%,transparent 40%,rgba(0,0,0,.7) 100%)” }} />
{/* Top badges */}
<div style={{ position:“absolute”, top:10, left:10, display:“flex”, gap:6 }}>
{p.hot && (
<span style={{ fontSize:9, fontWeight:800, letterSpacing:”.07em”, textTransform:“uppercase”,
padding:“3px 9px”, borderRadius:100, background:“linear-gradient(135deg,#b91c1c,#d97706)”, color:“white” }}>
🔥 HOT
</span>
)}
</div>
<div style={{ position:“absolute”, top:10, right:10 }}>
{p.premium ? (
<span style={{ fontSize:10, fontWeight:700, padding:“3px 10px”, borderRadius:100,
background:“rgba(251,191,36,.22)”, border:“1px solid rgba(251,191,36,.5)”, color:”#fbbf24”,
display:“flex”, alignItems:“center”, gap:4 }}>
<Lock size={9} /> {p.coinCost}🪙
</span>
) : (
<span style={{ fontSize:10, fontWeight:700, padding:“3px 10px”, borderRadius:100,
background:“rgba(52,211,153,.22)”, border:“1px solid rgba(52,211,153,.45)”, color:”#34d399” }}>
FREE
</span>
)}
</div>
{/* Lock overlay */}
{p.premium && !isUnlocked && (
<div style={{ position:“absolute”, inset:0, display:“flex”, flexDirection:“column”,
alignItems:“center”, justifyContent:“center”, gap:8 }}>
<div style={{ width:50, height:50, borderRadius:15, background:“rgba(109,40,217,.5)”,
border:“1px solid rgba(109,40,217,.7)”, display:“flex”, alignItems:“center”, justifyContent:“center” }}>
<Lock size={22} color="white" />
</div>
<span style={{ fontSize:11, fontWeight:700, color:“white”, background:“rgba(0,0,0,.5)”,
padding:“4px 13px”, borderRadius:100 }}>Tap to unlock</span>
</div>
)}
<div style={{ position:“absolute”, bottom:10, left:10 }}><ToolBadge tool={p.tool} /></div>
</div>
{/* Body */}
<div style={{ padding:“13px 15px 0” }}>
<h3 style={{ margin:“0 0 5px”, fontSize:15, fontWeight:700, color:t.tx, lineHeight:1.3, fontFamily:“Syne,sans-serif” }}>{p.title}</h3>
<p style={{ margin:0, fontSize:12.5, color:t.sub, lineHeight:1.6,
display:”-webkit-box”, WebkitLineClamp:2, WebkitBoxOrient:“vertical”, overflow:“hidden” }}>
{p.desc}
</p>
</div>
{/* Footer */}
<div style={{ padding:“10px 15px 13px”, marginTop:10, borderTop:`1px solid ${t.border}`,
display:“flex”, alignItems:“center”, gap:8 }}>
<span style={{ fontSize:11.5, color:t.mu, display:“flex”, alignItems:“center”, gap:3 }}>
<Eye size={11} />{fmt(p.views)}
</span>
<span style={{ fontSize:11.5, color:t.mu, display:“flex”, alignItems:“center”, gap:3 }}>
<Heart size={11} />{fmt(p.lk)}
</span>
<div style={{ flex:1 }} />
<button className=“tap” onClick={handleFav}
style={{ background:“none”, border:“none”, cursor:“pointer”, padding:3, display:“flex” }}>
<Heart size={16} className={heartAnim ? “hb” : “”}
fill={isFav ? “#f43f5e” : “none”} stroke={isFav ? “#f43f5e” : t.mu} />
</button>
<button className=“tap” onClick={e => { e.stopPropagation(); handleClick(); }}
style={{ padding:“5px 12px”, borderRadius:9, border:“none”, cursor:“pointer”,
fontSize:12, fontWeight:700, display:“flex”, alignItems:“center”, gap:4,
…(p.premium && !isUnlocked
? { background:“rgba(251,191,36,.15)”, color:”#fbbf24”, border:“1px solid rgba(251,191,36,.3)” }
: { background:t.accBg, color:t.acc }) }}>
{p.premium && !isUnlocked
? <><Lock size={10} />{p.coinCost}🪙</>
: <>Read <ChevronRight size={10} /></>}
</button>
</div>
</div>
);
}

/* ══ HERO CARD ══ */
function HeroCard({ p, onPress, onUnlock, unlocked }) {
const isUnlocked = !p.premium || unlocked.has(p.id);
const handleClick = () => { isUnlocked ? onPress(p) : onUnlock(p); };
return (
<div className=“row” onClick={handleClick}
style={{ width:176, height:248, borderRadius:20, overflow:“hidden”, flexShrink:0, position:“relative”, cursor:“pointer” }}>
<img src={p.img} alt={p.title}
style={{ width:“100%”, height:“100%”, objectFit:“cover”,
filter: p.premium && !isUnlocked ? “blur(4px) brightness(.62)” : “none” }}
loading=“lazy” />
<div style={{ position:“absolute”, inset:0,
background:“linear-gradient(to top,rgba(4,4,18,.96) 0%,rgba(4,4,18,.1) 60%,transparent)” }} />
{p.hot && (
<span style={{ position:“absolute”, top:9, left:9, fontSize:9, fontWeight:800,
textTransform:“uppercase”, padding:“3px 8px”, borderRadius:100,
background:“linear-gradient(135deg,#b91c1c,#d97706)”, color:“white” }}>🔥 HOT</span>
)}
<div style={{ position:“absolute”, top:9, right:9 }}>
{p.premium
? <span style={{ fontSize:9, fontWeight:700, padding:“3px 8px”, borderRadius:100,
background:“rgba(251,191,36,.22)”, border:“1px solid rgba(251,191,36,.45)”, color:”#fbbf24”,
display:“flex”, alignItems:“center”, gap:3 }}><Lock size={8}/>{p.coinCost}🪙</span>
: <span style={{ fontSize:9, fontWeight:700, padding:“3px 8px”, borderRadius:100,
background:“rgba(52,211,153,.2)”, border:“1px solid rgba(52,211,153,.42)”, color:”#34d399” }}>FREE</span>}
</div>
{p.premium && !isUnlocked && (
<div style={{ position:“absolute”, top:“38%”, left:“50%”, transform:“translate(-50%,-50%)” }}>
<div style={{ width:38, height:38, borderRadius:11, background:“rgba(109,40,217,.55)”,
border:“1px solid rgba(109,40,217,.75)”, display:“flex”, alignItems:“center”, justifyContent:“center” }}>
<Lock size={17} color="white" />
</div>
</div>
)}
<div style={{ position:“absolute”, bottom:11, left:11, right:11 }}>
<ToolBadge tool={p.tool} />
<p style={{ margin:“5px 0 2px”, fontSize:12, fontWeight:700, color:“white”, lineHeight:1.3, fontFamily:“Syne,sans-serif” }}>{p.title}</p>
<span style={{ fontSize:10, color:“rgba(255,255,255,.5)”, display:“flex”, alignItems:“center”, gap:2 }}>
<Eye size={9} />{fmt(p.views)}
</span>
</div>
</div>
);
}

/* ══ GRID CARD ══ */
function GridCard({ p, onPress, onUnlock, favs, onFav, unlocked }) {
const { t } = useApp();
const [heartAnim, setHeartAnim] = useState(false);
const isFav = favs.has(p.id);
const isUnlocked = !p.premium || unlocked.has(p.id);
const handleFav = e => {
e.stopPropagation(); setHeartAnim(true); onFav(p.id);
setTimeout(() => setHeartAnim(false), 420);
};
const handleClick = () => { isUnlocked ? onPress(p) : onUnlock(p); };
return (
<div className=“row” onClick={handleClick}
style={{ borderRadius:17, overflow:“hidden”, marginBottom:11, background:t.card, border:`1px solid ${t.border}`, cursor:“pointer” }}>
<div style={{ position:“relative”, height:150 }}>
<img src={p.img} alt={p.title}
style={{ width:“100%”, height:“100%”, objectFit:“cover”,
filter: p.premium && !isUnlocked ? “blur(3px) brightness(.6)” : “none” }}
loading=“lazy” />
<div style={{ position:“absolute”, inset:0, background:“linear-gradient(to bottom,transparent 35%,rgba(4,4,18,.85))” }} />
{p.premium && !isUnlocked && (
<div style={{ position:“absolute”, inset:0, display:“flex”, alignItems:“center”, justifyContent:“center” }}>
<div style={{ width:34, height:34, borderRadius:10, background:“rgba(109,40,217,.55)”,
border:“1px solid rgba(109,40,217,.75)”, display:“flex”, alignItems:“center”, justifyContent:“center” }}>
<Lock size={16} color="white" />
</div>
</div>
)}
<div style={{ position:“absolute”, top:7, right:7 }}>
{p.premium
? <span style={{ fontSize:8, fontWeight:700, padding:“2px 7px”, borderRadius:100,
background:“rgba(251,191,36,.22)”, border:“1px solid rgba(251,191,36,.4)”, color:”#fbbf24” }}>{p.coinCost}🪙</span>
: <span style={{ fontSize:8, fontWeight:700, padding:“2px 7px”, borderRadius:100,
background:“rgba(52,211,153,.18)”, border:“1px solid rgba(52,211,153,.38)”, color:”#34d399” }}>FREE</span>}
</div>
<button className=“tap” onClick={handleFav}
style={{ position:“absolute”, bottom:7, right:7, width:26, height:26, borderRadius:8,
background:“rgba(0,0,0,.42)”, border:“none”, cursor:“pointer”, display:“flex”, alignItems:“center”, justifyContent:“center” }}>
<Heart size={11} className={heartAnim?“hb”:””} fill={isFav?”#f43f5e”:“none”} stroke={isFav?”#f43f5e”:“rgba(255,255,255,.8)”} />
</button>
<div style={{ position:“absolute”, bottom:7, left:7 }}><ToolBadge tool={p.tool} /></div>
</div>
<div style={{ padding:“8px 10px 10px” }}>
<p style={{ margin:“0 0 3px”, fontWeight:600, fontSize:12, color:t.tx, lineHeight:1.3 }}>{p.title}</p>
<span style={{ fontSize:10.5, color:t.mu, display:“flex”, alignItems:“center”, gap:2 }}><Eye size={9}/>{fmt(p.views)}</span>
</div>
</div>
);
}

/* ══ FILTER BAR ══ */
function FilterBar({ sort, setSort, filterType, setFilterType }) {
const { t } = useApp();
const SORTS = [{ v:“new”, l:“Newest”, e:“🆕” }, { v:“old”, l:“Oldest”, e:“🕰️” }, { v:“rand”, l:“Random”, e:“🎲” }];
const TYPES = [{ v:“all”, l:“All”, e:“✨” }, { v:“free”, l:“Free”, e:“🆓” }, { v:“premium”, l:“Premium”, e:“🔒” }, { v:“hot”, l:“Hot”, e:“🔥” }];
const pillStyle = on => on
? { background:t.pill, color:“white”, boxShadow:“0 3px 12px rgba(109,40,217,.35)”, border:“none” }
: { background:t.card, border:`1px solid ${t.border}`, color:t.sub };
return (
<div style={{ marginBottom:12 }}>
<div style={{ display:“flex”, alignItems:“center”, gap:6, marginBottom:7, overflowX:“auto” }}>
<span style={{ fontSize:10, fontWeight:700, color:t.mu, flexShrink:0, textTransform:“uppercase”, letterSpacing:”.07em” }}>Sort:</span>
{SORTS.map(s => (
<button key={s.v} className=“tap” onClick={() => setSort(s.v)}
style={{ flexShrink:0, padding:“5px 11px”, borderRadius:100, cursor:“pointer”,
fontSize:11.5, fontWeight:600, transition:“all .18s”, …pillStyle(sort === s.v) }}>
{s.e} {s.l}
</button>
))}
</div>
<div style={{ display:“flex”, alignItems:“center”, gap:6, overflowX:“auto” }}>
<span style={{ fontSize:10, fontWeight:700, color:t.mu, flexShrink:0, textTransform:“uppercase”, letterSpacing:”.07em” }}>Type:</span>
{TYPES.map(f => (
<button key={f.v} className=“tap” onClick={() => setFilterType(f.v)}
style={{ flexShrink:0, padding:“5px 11px”, borderRadius:100, cursor:“pointer”,
fontSize:11.5, fontWeight:600, transition:“all .18s”, …pillStyle(filterType === f.v) }}>
{f.e} {f.l}
</button>
))}
</div>
</div>
);
}

/* ══ AUTH SCREEN ══ */
function AuthScreen({ accounts, onAuth, onAddAccount }) {
const { t, bp } = useApp();
const [mode, setMode] = useState(“login”);
const [name, setName] = useState(””);
const [uname, setUname] = useState(””);
const [email, setEmail] = useState(””);
const [pass, setPass] = useState(””);
const [acType, setAcType] = useState(“user”);
const [err, setErr] = useState(””);
const [loading, setLoading] = useState(false);

const switchMode = m => { setMode(m); setErr(””); setName(””); setUname(””); setEmail(””); setPass(””); };

const handleLogin = () => {
if (!email || !pass) return setErr(“Please fill all fields.”);
setLoading(true);
setTimeout(() => {
const acc = accounts.find(a => a.email === email && a.pass === pass);
if (acc) { onAuth(acc); } else { setErr(“Invalid email or password.”); setLoading(false); }
}, 900);
};

const handleSignup = () => {
if (!name || !uname || !email || !pass) return setErr(“Please fill all fields.”);
if (pass.length < 6) return setErr(“Password must be at least 6 characters.”);
if (accounts.find(a => a.email === email)) return setErr(“Email already registered.”);
setLoading(true);
setTimeout(() => {
const newAcc = {
id:`u${Date.now()}`, email, pass, name, uname, type:acType,
coins: acType === “pro” ? 500 : 200,
av:`https://picsum.photos/seed/${uname}/80/80`
};
onAddAccount(newAcc);
onAuth(newAcc);
}, 900);
};

const inpStyle = { width:“100%”, background:t.inp, border:`1.5px solid ${t.border}`,
borderRadius:13, padding:“12px 15px”, color:t.tx, fontSize:14 };

return (
<div style={{ minHeight:“100vh”, background:t.bg, display:“flex”, alignItems:“center”, justifyContent:“center”, padding:16 }}>
<div className=“sc” style={{ width:“100%”, maxWidth:430, background:t.card, border:`1px solid ${t.border}`, borderRadius:26, overflow:“hidden” }}>
<div style={{ background:“linear-gradient(135deg,#3730a3,#7c3aed)”, padding:“28px 30px”, textAlign:“center” }}>
<h1 style={{ margin:“0 0 4px”, fontSize:28, fontWeight:800, color:“white”, fontFamily:“Syne,sans-serif” }}>🔮 PromptVault</h1>
<p style={{ margin:0, color:“rgba(255,255,255,.6)”, fontSize:13 }}>AI Prompt Library · Discover & Earn</p>
</div>
<div style={{ padding:bp.mob?22:32 }}>
{/* Tab switch */}
<div style={{ display:“flex”, background:t.inp, borderRadius:11, padding:3, marginBottom:20 }}>
{[“login”,“signup”].map(m => (
<button key={m} className=“tap” onClick={() => switchMode(m)}
style={{ flex:1, padding:“9px”, borderRadius:9, border:“none”, cursor:“pointer”,
fontSize:13, fontWeight:700, transition:“all .2s”,
…(mode === m
? { background:t.pill, color:“white”, boxShadow:“0 4px 12px rgba(109,40,217,.35)” }
: { background:“transparent”, color:t.mu }) }}>
{m === “login” ? “🔑 Log In” : “✨ Sign Up”}
</button>
))}
</div>
<div style={{ display:“flex”, flexDirection:“column”, gap:11 }}>
{mode === “signup” && (
<>
<input value={name} onChange={e => setName(e.target.value)} placeholder=“Full Name” style={inpStyle} />
<input value={uname} onChange={e => setUname(e.target.value)} placeholder=“Username” style={inpStyle} />
</>
)}
<input value={email} onChange={e => setEmail(e.target.value)} placeholder=“Email Address” style={inpStyle} type=“email” />
<input value={pass} onChange={e => setPass(e.target.value)} placeholder=“Password” style={inpStyle} type=“password” />
{mode === “signup” && (
<div>
<p style={{ margin:“4px 0 8px”, fontSize:11, fontWeight:700, color:t.mu, textTransform:“uppercase”, letterSpacing:”.07em” }}>Account Type</p>
<div style={{ display:“flex”, gap:10 }}>
{[{ v:“user”, e:“👤”, title:“Regular”, desc:“Browse & save” },
{ v:“pro”,  e:“👑”, title:“Pro Creator”, desc:“Post & earn” }].map(at => (
<button key={at.v} className=“tap” onClick={() => setAcType(at.v)}
style={{ flex:1, padding:“11px”, borderRadius:13, cursor:“pointer”, textAlign:“center”, transition:“all .2s”,
border:`2px solid ${acType === at.v ? t.acc : t.border}`,
background: acType === at.v ? t.accBg : “transparent” }}>
<div style={{ fontSize:20, marginBottom:3 }}>{at.e}</div>
<p style={{ margin:“0 0 1px”, fontSize:12.5, fontWeight:700, color:acType === at.v ? t.acc : t.tx }}>{at.title}</p>
<p style={{ margin:0, fontSize:10.5, color:t.mu }}>{at.desc}</p>
</button>
))}
</div>
</div>
)}
{err !== “” && (
<div style={{ display:“flex”, alignItems:“center”, gap:7, padding:“9px 13px”, borderRadius:10,
background:“rgba(239,68,68,.1)”, border:“1px solid rgba(239,68,68,.25)” }}>
<span style={{ fontSize:13 }}>⚠️</span>
<p style={{ margin:0, fontSize:12.5, color:”#f87171” }}>{err}</p>
</div>
)}
<button className=“tap” onClick={mode === “login” ? handleLogin : handleSignup} disabled={loading}
style={{ padding:“13px”, borderRadius:13, border:“none”, cursor:loading?“default”:“pointer”,
fontSize:15, fontWeight:700, color:“white”, display:“flex”, alignItems:“center”, justifyContent:“center”, gap:8, marginTop:3,
background: loading ? “rgba(109,40,217,.4)” : t.pill,
boxShadow: loading ? “none” : “0 6px 20px rgba(109,40,217,.35)” }}>
{loading ? <><Spinner /> Please wait…</> : mode === “login” ? “🔑 Log In” : “✨ Create Account”}
</button>
</div>
{mode === “login” && (
<div style={{ marginTop:16, padding:“13px”, borderRadius:12, background:t.inp, border:`1px solid ${t.border}` }}>
<p style={{ margin:“0 0 7px”, fontSize:10, fontWeight:700, color:t.mu, textTransform:“uppercase”, letterSpacing:”.07em” }}>
Demo Accounts (click to fill)
</p>
{ACCOUNTS.map(a => (
<button key={a.id} className=“tap” onClick={() => { setEmail(a.email); setPass(a.pass); setErr(””); }}
style={{ width:“100%”, padding:“5px 0”, background:“none”, border:“none”, cursor:“pointer”,
textAlign:“left”, display:“flex”, gap:7, alignItems:“center”, marginBottom:3 }}>
<span style={{ fontSize:13 }}>{a.type === “pro” ? “👑” : “👤”}</span>
<span style={{ fontSize:12, color:t.acc, fontWeight:600 }}>{a.email}</span>
<span style={{ fontSize:11, color:t.mu }}>· {a.pass} · {a.type}</span>
</button>
))}
</div>
)}
</div>
</div>
</div>
);
}

/* ══ HOME SCREEN ══ */
function HomeScreen({ onPress, onUnlock, favs, onFav, unlocked }) {
const { t, bp } = useApp();
const [cat, setCat] = useState(“all”);
const [query, setQuery] = useState(””);
const [sort, setSort] = useState(“new”);
const [filterType, setFilterType] = useState(“all”);
const [loading, setLoading] = useState(true);
useEffect(() => { const tm = setTimeout(() => setLoading(false), 900); return () => clearTimeout(tm); }, []);

const hot = PROMPTS.filter(p => p.hot);

let list = PROMPTS.filter(p => {
const catOk = cat === “all” || p.cat === cat;
const qOk = !query || p.title.toLowerCase().includes(query.toLowerCase()) || p.tags.some(tg => tg.includes(query.toLowerCase()));
const typeOk = filterType === “all” || (filterType === “free” && !p.premium) || (filterType === “premium” && p.premium) || (filterType === “hot” && p.hot);
return catOk && qOk && typeOk;
});
if (sort === “new”) list = […list].sort((a, b) => b.dt.localeCompare(a.dt));
else if (sort === “old”) list = […list].sort((a, b) => a.dt.localeCompare(b.dt));
else if (sort === “rand”) list = […list].sort(() => Math.random() - .5);

const pd = bp.mob ? 16 : bp.tab ? 22 : 32;

return (
<div style={{ paddingBottom: bp.mob ? 90 : 24 }}>
<div style={{ padding:`22px ${pd}px 0` }}>
<p className=“fu d0” style={{ margin:“0 0 2px”, fontSize:13, color:t.mu }}>Good morning 👋</p>
<h1 className=“fu d0” style={{ margin:“0 0 14px”, fontSize:26, fontWeight:800, fontFamily:“Syne,sans-serif” }}>
<span className="gt">PromptVault</span>
</h1>
<div className=“fu d1” style={{ display:“flex”, alignItems:“center”, gap:10, background:t.card,
border:`1px solid ${t.border}`, borderRadius:16, padding:“11px 15px”, marginBottom:12 }}>
<Search size={15} color={t.mu} />
<input value={query} onChange={e => setQuery(e.target.value)} placeholder=“Search prompts, tools, styles…”
style={{ flex:1, border:“none”, fontSize:13.5, background:“transparent”, color:t.tx }} />
{query !== “” && (
<button className=“tap” onClick={() => setQuery(””)} style={{ background:“none”, border:“none”, cursor:“pointer” }}>
<X size={13} color={t.mu} />
</button>
)}
</div>
<div className=“fu d2” style={{ display:“flex”, gap:7, overflowX:“auto”, paddingBottom:2 }}>
{CATS.map(c => (
<button key={c.id} className=“tap” onClick={() => setCat(c.id)}
style={{ flexShrink:0, padding:“6px 14px”, borderRadius:100, border:“none”, cursor:“pointer”,
fontSize:12, fontWeight:600, transition:“all .2s”, display:“flex”, alignItems:“center”, gap:4,
…(cat === c.id
? { background:t.pill, color:“white”, boxShadow:“0 4px 16px rgba(109,40,217,.38)” }
: { background:t.card, border:`1px solid ${t.border}`, color:t.sub }) }}>
{c.e} {c.n}
</button>
))}
</div>
</div>

```
  {/* Top Ad Banner */}
  <div style={{ padding:`13px ${pd}px 0` }}>
    <BannerAd idx={0} />
  </div>

  {/* Trending */}
  <div style={{ marginTop:16 }}>
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:`0 ${pd}px`, marginBottom:11 }}>
      <h2 style={{ margin:0, fontSize:16, fontWeight:700, color:t.tx, fontFamily:"Syne,sans-serif", display:"flex", alignItems:"center", gap:5 }}>
        <Flame size={16} color="#fb923c" /> Trending
      </h2>
      <button className="tap" style={{ background:"none", border:"none", cursor:"pointer", fontSize:12, color:t.acc, fontWeight:600, display:"flex", alignItems:"center", gap:1 }}>
        See all <ChevronRight size={12} />
      </button>
    </div>
    <div style={{ display:"flex", gap:11, overflowX:"auto", paddingLeft:pd, paddingRight:14 }}>
      {loading
        ? [1,2,3].map(i => <Skeleton key={i} w="176px" h="248px" r="20px" />)
        : hot.map(p => <HeroCard key={p.id} p={p} onPress={onPress} onUnlock={onUnlock} unlocked={unlocked} />)}
    </div>
  </div>

  {/* Fresh Picks */}
  <div style={{ marginTop:18, padding:`0 ${pd}px` }}>
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:11 }}>
      <h2 style={{ margin:0, fontSize:16, fontWeight:700, color:t.tx, fontFamily:"Syne,sans-serif", display:"flex", alignItems:"center", gap:5 }}>
        <Clock size={15} color={t.acc} /> Fresh Picks
      </h2>
      <span style={{ fontSize:11.5, color:t.mu }}>{list.length} prompts</span>
    </div>
    <FilterBar sort={sort} setSort={setSort} filterType={filterType} setFilterType={setFilterType} />
    {loading ? (
      [1,2,3].map(i => <Skeleton key={i} h="280px" r="20px" mb={14} />)
    ) : list.length === 0 ? (
      <div style={{ textAlign:"center", padding:"40px 0" }}>
        <Sparkles size={34} style={{ margin:"0 auto 9px", display:"block", opacity:.3, color:t.mu }} />
        <p style={{ margin:0, fontSize:14, fontWeight:600, color:t.sub }}>No prompts found</p>
      </div>
    ) : (
      <div style={bp.desk ? { display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0 16px" } : {}}>
        {list.map((p, i) => {
          const adEvery4 = i > 0 && i % 4 === 0;
          return (
            <div key={p.id} style={bp.desk && adEvery4 ? { gridColumn:"span 2" } : {}}>
              {adEvery4 && <NativeAd idx={Math.floor(i/4) % ADS.length} />}
              <PostCard p={p} onPress={onPress} onUnlock={onUnlock}
                favs={favs} onFav={onFav} unlocked={unlocked} idx={i} />
            </div>
          );
        })}
      </div>
    )}
  </div>
</div>
```

);
}

/* ══ EXPLORE SCREEN ══ */
function ExploreScreen({ onPress, onUnlock, favs, onFav, unlocked }) {
const { t, bp } = useApp();
const [cat, setCat] = useState(“all”);
const [loading, setLoading] = useState(true);
useEffect(() => { const tm = setTimeout(() => setLoading(false), 800); return () => clearTimeout(tm); }, []);
const list = PROMPTS.filter(p => cat === “all” || p.cat === cat);
const cols = bp.desk ? 3 : 2;
const pd = bp.mob ? 16 : bp.tab ? 22 : 32;
const columns = Array.from({ length:cols }, (*, ci) => list.filter((*, i) => i % cols === ci));
return (
<div style={{ padding:`22px ${pd}px`, paddingBottom:bp.mob?90:24 }}>
<h1 className=“fu d0” style={{ margin:“0 0 3px”, fontSize:23, fontWeight:800, color:t.tx, fontFamily:“Syne,sans-serif” }}>
Explore <span className="gt">Library</span>
</h1>
<p className=“fu d0” style={{ margin:“0 0 13px”, fontSize:12.5, color:t.mu }}>{PROMPTS.length} prompts · {CATS.length-1} categories</p>
<div style={{ marginBottom:13 }}><BannerAd idx={1} /></div>
<div className=“fu d1” style={{ display:“flex”, gap:7, overflowX:“auto”, marginBottom:15 }}>
{CATS.map(c => (
<button key={c.id} className=“tap” onClick={() => setCat(c.id)}
style={{ flexShrink:0, padding:“6px 13px”, borderRadius:100, border:“none”, cursor:“pointer”,
fontSize:12, fontWeight:600, transition:“all .2s”,
…(cat === c.id
? { background:t.pill, color:“white”, boxShadow:“0 4px 14px rgba(109,40,217,.38)” }
: { background:t.card, border:`1px solid ${t.border}`, color:t.sub }) }}>
{c.e} {c.n}
</button>
))}
</div>
{loading ? (
<div style={{ display:“grid”, gridTemplateColumns:`repeat(${cols},1fr)`, gap:11 }}>
{[220,170,260,200,185,240].map((h,i) => <Skeleton key={i} h={`${h}px`} r=“17px” />)}
</div>
) : list.length === 0 ? (
<div style={{ textAlign:“center”, padding:“60px 0” }}>
<LayoutGrid size={38} style={{ margin:“0 auto 11px”, display:“block”, opacity:.3, color:t.mu }} />
<p style={{ margin:0, fontSize:14, fontWeight:600, color:t.sub }}>No prompts here</p>
</div>
) : (
<div style={{ display:“grid”, gridTemplateColumns:`repeat(${cols},1fr)`, gap:11 }}>
{columns.map((col, ci) => (
<div key={ci}>
{col.map((p, pi) => (
<div key={p.id}>
<GridCard p={p} onPress={onPress} onUnlock={onUnlock} favs={favs} onFav={onFav} unlocked={unlocked} />
{pi === 2 && ci === 0 && <NativeAd idx={2} />}
</div>
))}
</div>
))}
</div>
)}
</div>
);
}

/* ══ DETAIL SCREEN ══ */
function DetailScreen({ p, onBack, favs, onFav, unlocked }) {
const { t, bp } = useApp();
const [copied, setCopied] = useState(false);
const [heartAnim, setHeartAnim] = useState(false);
const isFav = favs.has(p.id);
const isUnlocked = !p.premium || unlocked.has(p.id);
const earned = earnCoins(p.views);
const pd = bp.mob ? 16 : bp.tab ? 22 : 32;

const handleCopy = () => {
if (navigator.clipboard) navigator.clipboard.writeText(p.text).catch(() => {});
setCopied(true); setTimeout(() => setCopied(false), 2200);
};
const handleFav = () => { setHeartAnim(true); onFav(p.id); setTimeout(() => setHeartAnim(false), 420); };

const StatsRow = () => (
<div style={{ display:“grid”, gridTemplateColumns:“repeat(3,1fr)”, gap:9, marginBottom:13 }}>
{[{ ic:<Heart size={12} fill="#f43f5e" stroke="none" />, v:fmt(p.lk), l:“Likes” },
{ ic:<Eye size={12} color="#60a5fa" />, v:fmt(p.views), l:“Views” },
{ ic:<span style={{ fontSize:12 }}>🪙</span>, v:`${earned}`, l:“Coins” }].map((s, i) => (
<div key={i} style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:12, padding:“9px 7px”, textAlign:“center” }}>
<div style={{ display:“flex”, justifyContent:“center”, marginBottom:3 }}>{s.ic}</div>
<p style={{ margin:“0 0 1px”, fontSize:15, fontWeight:700, color:t.tx, fontFamily:“Syne,sans-serif” }}>{s.v}</p>
<p style={{ margin:0, fontSize:9.5, color:t.mu }}>{s.l}</p>
</div>
))}
</div>
);

const PromptBox = () => (
<div style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:17, padding:15, marginBottom:13 }}>
<div style={{ display:“flex”, alignItems:“center”, justifyContent:“space-between”, marginBottom:10 }}>
<span style={{ fontSize:10, fontWeight:700, textTransform:“uppercase”, letterSpacing:”.07em”, color:t.mu, display:“flex”, alignItems:“center”, gap:4 }}>
<Wand2 size={11} color={t.acc} /> Prompt Text
</span>
{isUnlocked && (
<button className=“tap” onClick={handleCopy}
style={{ display:“flex”, alignItems:“center”, gap:4, padding:“5px 11px”, borderRadius:9, border:“none”, cursor:“pointer”,
fontSize:11.5, fontWeight:600,
…(copied ? { background:“rgba(52,211,153,.12)”, color:”#34d399” } : { background:t.accBg, color:t.acc }) }}>
{copied ? <><Check size={11} />Copied!</> : <><Copy size={11} />Copy</>}
</button>
)}
</div>
{isUnlocked ? (
<p style={{ margin:0, fontSize:12.5, color:t.sub, lineHeight:1.75, fontFamily:“Courier New,monospace”, wordBreak:“break-word” }}>
{p.text}
</p>
) : (
<div style={{ display:“flex”, flexDirection:“column”, alignItems:“center”, padding:“22px 0”, gap:7 }}>
<Lock size={30} color={t.mu} style={{ opacity:.4 }} />
<p style={{ margin:0, fontSize:13, color:t.mu }}>Unlock to view the full prompt</p>
</div>
)}
</div>
);

const ActionBar = () => (
<div style={{ display:“flex”, gap:9, marginBottom:13 }}>
<button className=“tap” onClick={handleFav}
style={{ width:48, height:48, borderRadius:14, cursor:“pointer”, display:“flex”, alignItems:“center”, justifyContent:“center”,
background: isFav ? “rgba(244,63,94,.1)” : t.card,
border:`1px solid ${isFav ? "rgba(244,63,94,.4)" : t.border}` }}>
<Heart size={20} className={heartAnim?“hb”:””} fill={isFav?”#f43f5e”:“none”} stroke={isFav?”#f43f5e”:t.mu} />
</button>
<button className=“tap” style={{ flex:1, height:48, borderRadius:14, border:“none”, cursor:“pointer”,
background:t.pill, color:“white”, fontSize:14, fontWeight:700,
display:“flex”, alignItems:“center”, justifyContent:“center”, gap:7,
boxShadow:“0 6px 20px rgba(109,40,217,.35)” }}>
<Zap size={16} fill="white" stroke="none" /> Try This Prompt
</button>
<button className=“tap” style={{ width:48, height:48, borderRadius:14, border:`1px solid ${t.border}`,
cursor:“pointer”, display:“flex”, alignItems:“center”, justifyContent:“center”, background:t.card }}>
<Share2 size={16} color={t.sub} />
</button>
</div>
);

return (
<div style={{ paddingBottom: bp.mob ? 90 : 24 }}>
<div style={{ padding:`18px ${pd}px 0` }}>
<button className=“tap” onClick={onBack}
style={{ display:“flex”, alignItems:“center”, gap:7, background:“none”, border:“none”,
cursor:“pointer”, color:t.acc, fontSize:13.5, fontWeight:600, marginBottom:18 }}>
<ArrowLeft size={17} /> Back
</button>
</div>
<div style={{ padding:`0 ${pd}px` }}>
{/* Hero image */}
<div style={{ borderRadius:20, overflow:“hidden”, marginBottom:13, border:`1px solid ${t.border}`, position:“relative”, height:bp.desk?280:200 }}>
<img src={p.img} alt={p.title} style={{ width:“100%”, height:“100%”, objectFit:“cover” }} />
<div style={{ position:“absolute”, inset:0, background:“linear-gradient(to bottom,transparent 55%,rgba(0,0,0,.72))” }} />
<div style={{ position:“absolute”, bottom:13, left:13 }}><ToolBadge tool={p.tool} /></div>
<div style={{ position:“absolute”, bottom:13, right:13 }}>
{p.premium && !isUnlocked
? <span style={{ fontSize:11, fontWeight:700, padding:“4px 11px”, borderRadius:100,
background:“rgba(251,191,36,.2)”, border:“1px solid rgba(251,191,36,.45)”, color:”#fbbf24” }}>🔒 {p.coinCost}🪙 to unlock</span>
: p.premium
? <span style={{ fontSize:11, fontWeight:700, padding:“4px 11px”, borderRadius:100,
background:“rgba(52,211,153,.15)”, border:“1px solid rgba(52,211,153,.35)”, color:”#34d399” }}>✅ Unlocked</span>
: <span style={{ fontSize:11, fontWeight:700, padding:“4px 11px”, borderRadius:100,
background:“rgba(52,211,153,.15)”, border:“1px solid rgba(52,211,153,.35)”, color:”#34d399” }}>🆓 Free</span>}
</div>
</div>
{bp.desk ? (
<div style={{ display:“grid”, gridTemplateColumns:“1fr 1.4fr”, gap:22, alignItems:“start” }}>
<div>
<StatsRow />
<SidebarAd idx={3} />
</div>
<div>
<ToolBadge tool={p.tool} />
<h1 style={{ margin:“9px 0 7px”, fontSize:21, fontWeight:800, color:t.tx, lineHeight:1.2, fontFamily:“Syne,sans-serif” }}>{p.title}</h1>
<p style={{ margin:“0 0 13px”, fontSize:13, color:t.sub, lineHeight:1.65 }}>{p.desc}</p>
<PromptBox />
<div style={{ display:“flex”, flexWrap:“wrap”, gap:6, marginBottom:13 }}>
{p.tags.map(tg => (
<span key={tg} style={{ fontSize:11.5, fontWeight:600, padding:“3px 11px”, borderRadius:100,
background:t.accBg, border:`1px solid ${t.accB}`, color:t.acc }}>#{tg}</span>
))}
</div>
<ActionBar />
</div>
</div>
) : (
<>
<ToolBadge tool={p.tool} />
<h1 style={{ margin:“9px 0 6px”, fontSize:19, fontWeight:800, color:t.tx, lineHeight:1.2, fontFamily:“Syne,sans-serif” }}>{p.title}</h1>
<p style={{ margin:“0 0 13px”, fontSize:13, color:t.sub, lineHeight:1.65 }}>{p.desc}</p>
<StatsRow />
<PromptBox />
<div style={{ marginBottom:13 }}><BannerAd idx={2} /></div>
<div style={{ display:“flex”, flexWrap:“wrap”, gap:6, marginBottom:13 }}>
{p.tags.map(tg => (
<span key={tg} style={{ fontSize:11.5, fontWeight:600, padding:“3px 11px”, borderRadius:100,
background:t.accBg, border:`1px solid ${t.accB}`, color:t.acc }}>#{tg}</span>
))}
</div>
<ActionBar />
</>
)}
</div>
</div>
);
}

/* ══ CREATE SCREEN ══ */
function CreateScreen({ onBack, onAddCoins }) {
const { t, bp } = useApp();
const [title, setTitle] = useState(””);
const [cat, setCat] = useState(“image”);
const [tool, setTool] = useState(“Midjourney”);
const [text, setText] = useState(””);
const [tags, setTags] = useState(””);
const [isPremium, setIsPremium] = useState(false);
const [coinCost, setCoinCost] = useState(50);
const [saving, setSaving] = useState(false);
const [saved, setSaved] = useState(false);
const pd = bp.mob ? 16 : bp.tab ? 22 : 32;
const inpStyle = { width:“100%”, background:t.inp, border:`1.5px solid ${t.border}`,
borderRadius:13, padding:“11px 14px”, color:t.tx, fontSize:14 };
const handleSave = () => {
if (!title || !text) return;
setSaving(true);
setTimeout(() => { setSaving(false); setSaved(true); onAddCoins(50); }, 1500);
setTimeout(() => setSaved(false), 4000);
};
return (
<div style={{ padding:`22px ${pd}px`, paddingBottom:bp.mob?90:24 }}>
<button className=“tap” onClick={onBack}
style={{ display:“flex”, alignItems:“center”, gap:7, background:“none”, border:“none”,
cursor:“pointer”, color:t.acc, fontSize:13.5, fontWeight:600, marginBottom:18 }}>
<ArrowLeft size={17} /> Back
</button>
<h1 style={{ margin:“0 0 3px”, fontSize:22, fontWeight:800, color:t.tx, fontFamily:“Syne,sans-serif” }}>Create Prompt</h1>
<p style={{ margin:“0 0 20px”, fontSize:12.5, color:t.mu }}>
Publish and earn <span style={{ color:t.coin, fontWeight:700 }}>50🪙</span> instantly + 10🪙 per 1k views
</p>
<div style={{ marginBottom:18 }}><BannerAd idx={3} /></div>
<div style={{ maxWidth:bp.desk?600:“100%”, display:“flex”, flexDirection:“column”, gap:14 }}>
<div>
<label style={{ display:“block”, fontSize:11, fontWeight:700, color:t.mu, textTransform:“uppercase”, letterSpacing:”.07em”, marginBottom:6 }}>Title *</label>
<input value={title} onChange={e => setTitle(e.target.value)} placeholder=“e.g. Cinematic Forest Portrait” style={inpStyle} />
</div>
<div style={{ display:“grid”, gridTemplateColumns:“1fr 1fr”, gap:11 }}>
<div>
<label style={{ display:“block”, fontSize:11, fontWeight:700, color:t.mu, textTransform:“uppercase”, letterSpacing:”.07em”, marginBottom:6 }}>Category</label>
<select value={cat} onChange={e => setCat(e.target.value)} style={{ …inpStyle, cursor:“pointer” }}>
{CATS.filter(c => c.id !== “all”).map(c => <option key={c.id} value={c.id}>{c.e} {c.n}</option>)}
</select>
</div>
<div>
<label style={{ display:“block”, fontSize:11, fontWeight:700, color:t.mu, textTransform:“uppercase”, letterSpacing:”.07em”, marginBottom:6 }}>AI Tool</label>
<select value={tool} onChange={e => setTool(e.target.value)} style={{ …inpStyle, cursor:“pointer” }}>
{Object.keys(TOOL_COLORS).map(k => <option key={k} value={k}>{k}</option>)}
</select>
</div>
</div>
<div>
<label style={{ display:“block”, fontSize:11, fontWeight:700, color:t.mu, textTransform:“uppercase”, letterSpacing:”.07em”, marginBottom:6 }}>Prompt Text *</label>
<textarea value={text} onChange={e => setText(e.target.value)} rows={5}
placeholder=“Enter your full prompt…” style={{ …inpStyle, resize:“vertical”, lineHeight:1.65 }} />
</div>
<div>
<label style={{ display:“block”, fontSize:11, fontWeight:700, color:t.mu, textTransform:“uppercase”, letterSpacing:”.07em”, marginBottom:6 }}>Tags (comma-separated)</label>
<input value={tags} onChange={e => setTags(e.target.value)} placeholder=“portrait, cinematic, golden-hour” style={inpStyle} />
</div>
<div style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:16, padding:“14px 16px” }}>
<div style={{ display:“flex”, alignItems:“center”, justifyContent:“space-between”, marginBottom: isPremium ? 12 : 0 }}>
<div>
<p style={{ margin:“0 0 2px”, fontSize:14, fontWeight:700, color:t.tx }}>🔒 Premium Prompt</p>
<p style={{ margin:0, fontSize:12, color:t.mu }}>Require coins or ad to unlock</p>
</div>
<button className=“tap” onClick={() => setIsPremium(v => !v)}
style={{ width:46, height:26, borderRadius:13, border:“none”, cursor:“pointer”, position:“relative”,
background: isPremium ? t.pill : “rgba(120,120,140,.2)”, transition:“background .2s” }}>
<div style={{ position:“absolute”, top:3, width:20, height:20, borderRadius:“50%”, background:“white”,
transition:“left .2s”, left: isPremium ? 23 : 3 }} />
</button>
</div>
{isPremium && (
<div style={{ display:“flex”, alignItems:“center”, gap:10 }}>
<label style={{ fontSize:12, color:t.mu }}>Coin cost:</label>
<input type=“number” value={coinCost} onChange={e => setCoinCost(Number(e.target.value))} min={10} max={500}
style={{ …inpStyle, width:90, textAlign:“center” }} />
<span style={{ fontSize:13 }}>🪙</span>
</div>
)}
</div>
<button className=“tap” onClick={handleSave} disabled={saving}
style={{ height:52, borderRadius:16, border:“none”, cursor:saving?“default”:“pointer”,
fontSize:15, fontWeight:700, color:“white”, display:“flex”, alignItems:“center”, justifyContent:“center”, gap:8, transition:“all .3s”,
…(saved
? { background:“linear-gradient(135deg,#059669,#0891b2)”, boxShadow:“0 8px 26px rgba(5,150,105,.3)” }
: saving
? { background:“rgba(109,40,217,.4)” }
: { background:t.pill, boxShadow:“0 8px 26px rgba(109,40,217,.38)” }) }}>
{saving ? <><Spinner /> Saving…</> : saved ? <><Check size={18} /> Saved! +50🪙 earned!</> : <><Sparkles size={17} /> Publish & Earn 50🪙</>}
</button>
</div>
</div>
);
}

/* ══ WALLET SCREEN ══ */
function WalletScreen({ coins }) {
const { t, bp } = useApp();
const pd = bp.mob ? 16 : bp.tab ? 22 : 32;
return (
<div style={{ padding:`22px ${pd}px`, paddingBottom:bp.mob?90:24 }}>
<h1 style={{ margin:“0 0 18px”, fontSize:22, fontWeight:800, color:t.tx, fontFamily:“Syne,sans-serif” }}>💰 My Wallet</h1>
<div className=“sc d0” style={{ background:t.pill, borderRadius:22, padding:“26px 22px”, marginBottom:18,
position:“relative”, overflow:“hidden”, boxShadow:“0 12px 36px rgba(109,40,217,.35)” }}>
<div style={{ position:“absolute”, top:-40, right:-40, width:150, height:150, borderRadius:“50%”, background:“rgba(255,255,255,.07)” }} />
<p style={{ margin:“0 0 5px”, color:“rgba(255,255,255,.55)”, fontSize:12, position:“relative” }}>Total Balance</p>
<div style={{ display:“flex”, alignItems:“center”, gap:9, marginBottom:5, position:“relative” }}>
<span style={{ fontSize:26 }}>🪙</span>
<span style={{ fontSize:44, fontWeight:800, color:“white”, lineHeight:1, fontFamily:“Syne,sans-serif” }}>{coins.toLocaleString()}</span>
</div>
<p style={{ margin:“0 0 16px”, color:“rgba(255,255,255,.4)”, fontSize:12, position:“relative” }}>
≈ ${(coins * 0.001).toFixed(2)} USD estimated value
</p>
<div style={{ display:“flex”, gap:9, position:“relative” }}>
<button className=“tap” style={{ flex:1, padding:“10px”, borderRadius:12, border:“1px solid rgba(255,255,255,.2)”,
background:“rgba(255,255,255,.13)”, color:“white”, fontSize:12.5, fontWeight:700, cursor:“pointer” }}>💸 Cash Out</button>
<button className=“tap” style={{ flex:1, padding:“10px”, borderRadius:12, border:“1px solid rgba(255,255,255,.2)”,
background:“rgba(255,255,255,.13)”, color:“white”, fontSize:12.5, fontWeight:700, cursor:“pointer” }}>🎁 Spend</button>
</div>
</div>
<div className=“fu d1” style={{ marginBottom:18 }}>
<h3 style={{ margin:“0 0 11px”, fontSize:16, fontWeight:700, color:t.tx, fontFamily:“Syne,sans-serif” }}>How to Earn 🪙</h3>
<div style={{ display:“grid”, gridTemplateColumns:bp.desk?“repeat(4,1fr)”:“repeat(2,1fr)”, gap:10 }}>
{[{ e:“👁️”, l:“Per 1k Views”, v:”+10🪙” }, { e:“📝”, l:“Per Post”, v:”+50🪙” },
{ e:“👥”, l:“Per Referral”, v:”+100🪙” }, { e:“❤️”, l:“Per 100 Likes”, v:”+5🪙” }].map((r, i) => (
<div key={i} style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:14, padding:“13px”,
display:“flex”, alignItems:“center”, gap:9 }}>
<span style={{ fontSize:20, flexShrink:0 }}>{r.e}</span>
<div>
<p style={{ margin:“0 0 1px”, fontSize:10.5, color:t.mu }}>{r.l}</p>
<p style={{ margin:0, fontSize:13.5, fontWeight:700, color:t.coin }}>{r.v}</p>
</div>
</div>
))}
</div>
</div>
<div style={{ marginBottom:18 }}><BannerAd idx={0} /></div>
<div className="fu d2">
<h3 style={{ margin:“0 0 11px”, fontSize:16, fontWeight:700, color:t.tx, fontFamily:“Syne,sans-serif” }}>Recent Transactions</h3>
<div style={{ display:“flex”, flexDirection:“column”, gap:7 }}>
{TXNS.map((tx, i) => (
<div key={tx.id} className={`fu d${Math.min(i,4)}`}
style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:13, padding:“12px 15px”,
display:“flex”, alignItems:“center”, gap:11 }}>
<div style={{ width:38, height:38, borderRadius:11, display:“flex”, alignItems:“center”, justifyContent:“center”, flexShrink:0, fontSize:17,
background: tx.type===“refer” ? “rgba(249,168,212,.15)” : tx.type===“post” ? t.accBg : “rgba(96,165,250,.12)” }}>
{tx.type===“refer” ? “👥” : tx.type===“post” ? “📝” : “👁️”}
</div>
<div style={{ flex:1, minWidth:0 }}>
<p style={{ margin:“0 0 2px”, fontSize:12.5, fontWeight:500, color:t.tx, whiteSpace:“nowrap”, overflow:“hidden”, textOverflow:“ellipsis” }}>{tx.label}</p>
<p style={{ margin:0, fontSize:11, color:t.mu }}>{tx.dt}</p>
</div>
<span style={{ fontSize:13, fontWeight:700, color:t.pos, flexShrink:0 }}>+{tx.coins}🪙</span>
</div>
))}
</div>
</div>
</div>
);
}

/* ══ REFER SCREEN ══ */
function ReferScreen({ user }) {
const { t, bp } = useApp();
const [cpCode, setCpCode] = useState(false);
const [cpLink, setCpLink] = useState(false);
const CODE = `PVAULT-${(user?.uname || "USER").toUpperCase().slice(0, 6)}`;
const LINK = `https://promptvault.app/r/${CODE}`;
const cp = (txt, fn) => { if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {}); fn(true); setTimeout(() => fn(false), 2500); };
const pd = bp.mob ? 16 : bp.tab ? 22 : 32;
return (
<div style={{ padding:`22px ${pd}px`, paddingBottom:bp.mob?90:24 }}>
<div className=“sc d0” style={{ background:“linear-gradient(135deg,#7c3aed,#db2777)”, borderRadius:22, padding:“28px 22px”, marginBottom:18,
textAlign:“center”, boxShadow:“0 12px 36px rgba(219,39,119,.25)” }}>
<div style={{ fontSize:46, marginBottom:9 }}>🎁</div>
<h2 style={{ margin:“0 0 7px”, fontSize:22, fontWeight:800, color:“white”, fontFamily:“Syne,sans-serif” }}>Refer & Earn 100🪙</h2>
<p style={{ margin:0, color:“rgba(255,255,255,.7)”, fontSize:13, lineHeight:1.65 }}>Invite friends · You earn 100🪙 · They get 50🪙 welcome bonus</p>
</div>
<div className=“fu d1” style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:18, padding:18, marginBottom:16 }}>
<h3 style={{ margin:“0 0 13px”, fontSize:15, fontWeight:700, color:t.tx }}>Your Referral Code</h3>
<div style={{ display:“flex”, alignItems:“center”, gap:9, marginBottom:11 }}>
<div style={{ flex:1, background:t.accBg, border:`2px dashed ${t.accB}`, borderRadius:13, padding:“13px”, textAlign:“center” }}>
<span style={{ fontSize:20, fontWeight:800, letterSpacing:”.1em”, color:t.acc, fontFamily:“Syne,sans-serif” }}>{CODE}</span>
</div>
<button className=“tap” onClick={() => cp(CODE, setCpCode)}
style={{ width:48, height:48, borderRadius:13, border:`1px solid ${t.border}`, cursor:“pointer”,
display:“flex”, alignItems:“center”, justifyContent:“center”, flexShrink:0,
background: cpCode ? t.posBg : t.card, color: cpCode ? t.pos : t.sub }}>
{cpCode ? <Check size={18} /> : <Copy size={18} />}
</button>
</div>
<div style={{ display:“flex”, gap:7 }}>
<div style={{ flex:1, padding:“9px 13px”, background:t.inp, borderRadius:11, fontSize:11.5, color:t.mu,
overflow:“hidden”, textOverflow:“ellipsis”, whiteSpace:“nowrap” }}>{LINK}</div>
<button className=“tap” onClick={() => cp(LINK, setCpLink)}
style={{ padding:“9px 13px”, borderRadius:11, border:`1px solid ${t.border}`, cursor:“pointer”,
fontSize:12, fontWeight:700, display:“flex”, alignItems:“center”, gap:5, flexShrink:0,
background: cpLink ? t.posBg : t.card, color: cpLink ? t.pos : t.acc }}>
{cpLink ? <><Check size={12} />Copied</> : <><Share2 size={12} />Share</>}
</button>
</div>
</div>
<div style={{ marginBottom:16 }}><BannerAd idx={2} /></div>
<div className=“fu d2” style={{ marginBottom:16 }}>
<h3 style={{ margin:“0 0 11px”, fontSize:15, fontWeight:700, color:t.tx }}>How It Works</h3>
{[{ n:“1”, e:“📤”, title:“Share your code”, desc:“Send link to friends or post on social media” },
{ n:“2”, e:“👤”, title:“Friend joins”, desc:“They sign up using your referral code” },
{ n:“3”, e:“🪙”, title:“Both rewarded”, desc:“You get 100🪙, they get 50🪙 instantly” }].map((s, i) => (
<div key={i} style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:14, padding:“13px”,
display:“flex”, gap:11, alignItems:“flex-start”, marginBottom:8 }}>
<div style={{ width:34, height:34, borderRadius:10, background:t.pill, display:“flex”,
alignItems:“center”, justifyContent:“center”, color:“white”, fontWeight:800, fontSize:14, flexShrink:0 }}>{s.n}</div>
<div>
<p style={{ margin:“0 0 3px”, fontSize:13.5, fontWeight:700, color:t.tx }}>{s.e} {s.title}</p>
<p style={{ margin:0, fontSize:12, color:t.mu, lineHeight:1.5 }}>{s.desc}</p>
</div>
</div>
))}
</div>
<div className="fu d3">
<h3 style={{ margin:“0 0 11px”, fontSize:15, fontWeight:700, color:t.tx }}>Referred Friends ({REFS.length})</h3>
{REFS.map((r, i) => (
<div key={r.id} className={`fu d${Math.min(i,3)}`}
style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:13, padding:“11px 15px”,
display:“flex”, alignItems:“center”, gap:11, marginBottom:7 }}>
<img src={r.av} alt={r.name} style={{ width:40, height:40, borderRadius:12, objectFit:“cover”, flexShrink:0 }} />
<div style={{ flex:1 }}>
<p style={{ margin:“0 0 1px”, fontSize:13.5, fontWeight:600, color:t.tx }}>@{r.name}</p>
<p style={{ margin:0, fontSize:11, color:t.mu }}>Joined {r.dt}</p>
</div>
<span style={{ fontSize:12.5, fontWeight:700, color:t.pos }}>+{r.coins}🪙</span>
</div>
))}
</div>
</div>
);
}

/* ══ PROFILE SCREEN ══ */
function ProfileScreen({ user, onLogout }) {
const { t, bp, theme, toggleTheme } = useApp();
const pd = bp.mob ? 16 : bp.tab ? 22 : 32;
const isPro = user?.type === “pro”;
const menuItems = [
{ e:“🔔”, l:“Notifications”, s:“Manage alerts”, acc:false, danger:false },
{ e:“🏆”, l:“Achievements”, s:“View your badges”, acc:false, danger:false },
…(isPro ? [] : [{ e:“👑”, l:“Upgrade to Pro”, s:“Post, earn, wallet & more”, acc:true, danger:false }]),
{ e:“⚙️”, l:“Settings”, s:“App preferences”, acc:false, danger:false },
{ e:“🚪”, l:“Log Out”, s:“Sign out of your account”, acc:false, danger:true },
];
return (
<div style={{ padding:`22px ${pd}px`, paddingBottom:bp.mob?90:24 }}>
<div className=“sc d0” style={{ background:t.pill, borderRadius:22, padding:“24px 20px”, marginBottom:18,
boxShadow:“0 12px 34px rgba(109,40,217,.32)” }}>
<div style={{ display:“flex”, alignItems:“center”, gap:14, marginBottom:18 }}>
<div style={{ position:“relative” }}>
<img src={user?.av || “https://picsum.photos/seed/def/80/80”} alt=“avatar”
style={{ width:64, height:64, borderRadius:19, objectFit:“cover”, border:“3px solid rgba(255,255,255,.3)”, display:“block” }} />
<div style={{ position:“absolute”, bottom:-3, right:-3, width:20, height:20, borderRadius:7,
background: isPro ? “#fbbf24” : “#94a3b8”,
display:“flex”, alignItems:“center”, justifyContent:“center”, border:“2.5px solid #3730a3”, fontSize:10 }}>
{isPro ? “👑” : “👤”}
</div>
</div>
<div style={{ flex:1 }}>
<h2 style={{ margin:“0 0 2px”, fontSize:18, fontWeight:800, color:“white”, fontFamily:“Syne,sans-serif” }}>{user?.name || “User”}</h2>
<p style={{ margin:“0 0 6px”, fontSize:11.5, color:“rgba(255,255,255,.5)” }}>@{user?.uname} · {isPro ? “Pro Creator” : “Regular User”}</p>
<span style={{ fontSize:10.5, padding:“3px 10px”, borderRadius:100, background:“rgba(255,255,255,.14)”, color:“white”, fontWeight:700 }}>
{isPro ? “🔮 Pro Creator” : “👤 Regular”}
</span>
</div>
<button className=“tap” onClick={toggleTheme}
style={{ width:38, height:38, borderRadius:11, background:“rgba(255,255,255,.13)”,
border:“1px solid rgba(255,255,255,.2)”, cursor:“pointer”, display:“flex”, alignItems:“center”, justifyContent:“center” }}>
{theme === “dark” ? <Sun size={16} color="white" /> : <Moon size={16} color="white" />}
</button>
</div>
<div style={{ display:“grid”, gridTemplateColumns:“repeat(4,1fr)”, paddingTop:16, borderTop:“1px solid rgba(255,255,255,.12)” }}>
{[{ v:“48”, l:“Saved” }, { v:“2.3k”, l:“Likes” }, { v:“14d”, l:“Streak” }, { v: isPro ? “Pro” : “Free”, l:“Plan” }].map((s, i) => (
<div key={i} style={{ textAlign:“center” }}>
<p style={{ margin:“0 0 2px”, fontSize:17, fontWeight:800, color:“white”, lineHeight:1, fontFamily:“Syne,sans-serif” }}>{s.v}</p>
<p style={{ margin:0, fontSize:10, color:“rgba(255,255,255,.4)” }}>{s.l}</p>
</div>
))}
</div>
</div>
<div style={{ marginBottom:16 }}><BannerAd idx={1} /></div>
<div className=“fu d1” style={{ display:“flex”, flexDirection:“column”, gap:8 }}>
{menuItems.map((item, i) => (
<div key={i} className=“row” onClick={item.danger ? onLogout : undefined}
style={{ background:t.card, borderRadius:15, padding:“12px 14px”, display:“flex”, alignItems:“center”, gap:12, cursor:“pointer”,
border:`1px solid ${item.acc ? t.accB : item.danger ? "rgba(239,68,68,.2)" : t.border}` }}>
<div style={{ width:36, height:36, borderRadius:11, display:“flex”, alignItems:“center”, justifyContent:“center”, fontSize:17, flexShrink:0,
background: item.acc ? t.pill : item.danger ? “rgba(239,68,68,.1)” : t.inp }}>{item.e}</div>
<div style={{ flex:1 }}>
<p style={{ margin:“0 0 1px”, fontSize:13.5, fontWeight:600, color: item.acc ? t.acc : item.danger ? “#f87171” : t.tx }}>{item.l}</p>
<p style={{ margin:0, fontSize:11.5, color:t.mu }}>{item.s}</p>
</div>
<ChevronRight size={14} color={t.mu} />
</div>
))}
</div>
</div>
);
}

/* ══ NAV DEFINITIONS ══ */
const USER_TABS = [{ id:“home”, l:“Home”, I:Home }, { id:“explore”, l:“Explore”, I:LayoutGrid },
{ id:“refer”, l:“Refer”, I:Gift }, { id:“profile”, l:“Profile”, I:User }];
const PRO_TABS = [{ id:“home”, l:“Home”, I:Home }, { id:“explore”, l:“Explore”, I:LayoutGrid },
{ id:“create”, l:“Create”, I:Plus }, { id:“wallet”, l:“Wallet”, I:CreditCard },
{ id:“refer”, l:“Refer”, I:Gift }, { id:“profile”, l:“Profile”, I:User }];

/* ══ BOTTOM NAV ══ */
function BottomNav({ active, onNav, isPro }) {
const { t } = useApp();
const tabs = isPro ? PRO_TABS : USER_TABS;
return (
<div style={{ position:“fixed”, bottom:0, left:0, right:0, zIndex:100, background:t.nav, borderTop:`1px solid ${t.border}`,
display:“flex”, paddingBottom:“env(safe-area-inset-bottom,8px)”, paddingTop:7 }}>
{tabs.map(({ id, l, I }) => {
const on = active === id;
const isC = id === “create”;
return (
<button key={id} className=“tap” onClick={() => onNav(id)}
style={{ flex:1, display:“flex”, flexDirection:“column”, alignItems:“center”, gap:2,
background:“none”, border:“none”, cursor:“pointer”, padding:“3px 0” }}>
{isC ? (
<div style={{ width:42, height:42, borderRadius:13, background:“linear-gradient(135deg,#3730a3,#7c3aed)”,
display:“flex”, alignItems:“center”, justifyContent:“center”, marginTop:-16,
boxShadow:“0 5px 18px rgba(109,40,217,.5)” }}>
<I size={21} color="white" strokeWidth={2.5} />
</div>
) : (
<>
<I size={20} strokeWidth={on ? 2.2 : 1.7} color={on ? t.acc : t.mu} />
<span style={{ fontSize:9, fontWeight:on?700:400, color:on?t.acc:t.mu }}>{l}</span>
{on && <div style={{ width:4, height:4, borderRadius:“50%”, background:t.acc }} />}
</>
)}
</button>
);
})}
</div>
);
}

/* ══ SIDEBAR ══ */
function Sidebar({ active, onNav, coins, isPro }) {
const { t } = useApp();
const tabs = isPro ? PRO_TABS : USER_TABS;
return (
<div style={{ width:212, flexShrink:0, background:t.nav, borderRight:`1px solid ${t.border}`,
height:“100vh”, position:“sticky”, top:0, display:“flex”, flexDirection:“column”, padding:“0 11px”, overflowY:“auto” }}>
<div style={{ padding:“24px 8px 14px” }}>
<h1 style={{ margin:“0 0 2px”, fontSize:20, fontWeight:800, fontFamily:“Syne,sans-serif” }}><span className="gt">PromptVault</span></h1>
<p style={{ margin:0, fontSize:11, color:t.mu }}>AI Prompt Library</p>
</div>
<div style={{ background:t.coinBg, border:`1px solid ${t.coinB}`, borderRadius:13, padding:“10px 13px”, marginBottom:12,
display:“flex”, alignItems:“center”, gap:7 }}>
<span style={{ fontSize:18 }}>🪙</span>
<div>
<p style={{ margin:“0 0 1px”, fontSize:15, fontWeight:800, color:t.coin, lineHeight:1 }}>{coins.toLocaleString()}</p>
<p style={{ margin:0, fontSize:9.5, color:t.mu }}>Your Coins</p>
</div>
</div>
<div style={{ marginBottom:12 }}><SidebarAd idx={1} /></div>
<div style={{ flex:1 }}>
{tabs.map(({ id, l, I }) => {
const on = active === id;
const isC = id === “create”;
return (
<button key={id} className=“tap” onClick={() => onNav(id)}
style={{ width:“100%”, display:“flex”, alignItems:“center”, gap:10, padding:“9px 13px”,
borderRadius:12, marginBottom:2, border:“none”, cursor:“pointer”, textAlign:“left”,
fontSize:13.5, fontWeight:on?700:500, transition:“all .18s”,
background: on ? (isC ? “linear-gradient(135deg,#3730a3,#7c3aed)” : t.accBg) : “transparent”,
color: on ? (isC ? “white” : t.acc) : t.sub }}>
<I size={17} strokeWidth={on?2.2:1.7} />
{l}
{id === “refer” && (
<span style={{ marginLeft:“auto”, fontSize:8, fontWeight:700, padding:“2px 6px”, borderRadius:100,
background:“linear-gradient(135deg,#7c3aed,#db2777)”, color:“white” }}>100🪙</span>
)}
</button>
);
})}
</div>
<p style={{ padding:“10px 8px 18px”, margin:0, fontSize:9.5, color:t.mu, textAlign:“center” }}>ENOY SOFT · v2.0</p>
</div>
);
}

/* ══ TAB SIDEBAR ══ */
function TabSidebar({ active, onNav, isPro }) {
const { t } = useApp();
const tabs = isPro ? PRO_TABS : USER_TABS;
return (
<div style={{ width:60, flexShrink:0, background:t.nav, borderRight:`1px solid ${t.border}`,
height:“100vh”, position:“sticky”, top:0, display:“flex”, flexDirection:“column”,
alignItems:“center”, padding:“16px 0”, overflowY:“auto” }}>
<span style={{ fontSize:18, marginBottom:12 }}>🔮</span>
{tabs.map(({ id, l, I }) => {
const on = active === id;
const isC = id === “create”;
return (
<button key={id} className=“tap” onClick={() => onNav(id)} title={l}
style={{ width:42, height:42, borderRadius:12, display:“flex”, alignItems:“center”, justifyContent:“center”,
marginBottom:3, border:“none”, cursor:“pointer”, transition:“all .18s”,
background: on ? (isC ? “linear-gradient(135deg,#3730a3,#7c3aed)” : t.accBg) : “transparent”,
color: on ? (isC ? “white” : t.acc) : t.sub }}>
<I size={17} strokeWidth={on?2.2:1.7} />
</button>
);
})}
</div>
);
}

/* ══ TOP BAR ══ */
function TopBar({ screen, coins, user }) {
const { t, bp, theme, toggleTheme } = useApp();
const labels = { home:“Dashboard”, explore:“Explore”, create:“Create Prompt”,
wallet:“My Wallet”, refer:“Refer & Earn”, profile:“My Profile”, detail:“Prompt Detail” };
const isPro = user?.type === “pro”;
return (
<div style={{ position:“sticky”, top:0, zIndex:50, background:t.nav, borderBottom:`1px solid ${t.border}`,
padding: bp.mob ? “10px 15px” : `11px ${bp.tab?22:32}px`,
display:“flex”, alignItems:“center”, justifyContent:“space-between” }}>
{bp.mob
? <h2 style={{ margin:0, fontSize:14.5, fontWeight:800, fontFamily:“Syne,sans-serif” }}><span className="gt">PromptVault</span></h2>
: <h2 style={{ margin:0, fontSize:14.5, fontWeight:700, color:t.tx, fontFamily:“Syne,sans-serif” }}>{labels[screen] || “PromptVault”}</h2>}
<div style={{ display:“flex”, alignItems:“center”, gap: bp.mob ? 7 : 10 }}>
<div style={{ display:“flex”, alignItems:“center”, gap:4, background:t.coinBg, border:`1px solid ${t.coinB}`,
borderRadius:10, padding: bp.mob ? “4px 8px” : “5px 11px” }}>
<span style={{ fontSize: bp.mob ? 11 : 12 }}>🪙</span>
<span style={{ fontSize: bp.mob ? 11 : 12, fontWeight:700, color:t.coin }}>{coins.toLocaleString()}</span>
</div>
{isPro && (
<span style={{ fontSize:10, padding:“3px 8px”, borderRadius:100,
background:“linear-gradient(135deg,#3730a3,#7c3aed)”, color:“white”, fontWeight:700 }}>PRO</span>
)}
<button className=“tap” onClick={toggleTheme}
style={{ width: bp.mob ? 30 : 36, height: bp.mob ? 30 : 36, borderRadius:10,
border:`1px solid ${t.border}`, background:t.card, cursor:“pointer”,
display:“flex”, alignItems:“center”, justifyContent:“center” }}>
{theme === “dark” ? <Sun size={bp.mob?13:16} color={t.acc} /> : <Moon size={bp.mob?13:16} color={t.acc} />}
</button>
{!bp.mob && (
<img src={user?.av || “https://picsum.photos/seed/def/80/80”} alt=“av”
style={{ width:34, height:34, borderRadius:10, objectFit:“cover”, border:`2px solid ${t.accB}` }} />
)}
</div>
</div>
);
}

/* ══ ROOT ══ */
export default function App() {
const [theme, setTheme] = useState(“dark”);
const t = theme === “dark” ? DARK : LIGHT;
const bp = useBP();
const [accounts, setAccounts] = useState(ACCOUNTS);
const [user, setUser] = useState(null);
const [coins, setCoins] = useState(0);
const [screen, setScreen] = useState(“home”);
const [prevScreen, setPrevScreen] = useState(“home”);
const [activePrompt, setActivePrompt] = useState(null);
const [favs, setFavs] = useState(new Set());
const [unlocked, setUnlocked] = useState(new Set());
const [premModal, setPremModal] = useState(null);
const [adModal, setAdModal] = useState(null);

useEffect(() => {
if (!document.getElementById(“pv-css”)) {
const s = document.createElement(“style”); s.id = “pv-css”; s.textContent = CSS; document.head.appendChild(s);
}
if (!document.getElementById(“pv-font”)) {
const l = document.createElement(“link”); l.id = “pv-font”; l.rel = “stylesheet”;
l.href = “https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap”;
document.head.appendChild(l);
}
document.body.style.cssText = `margin:0;padding:0;background:${t.bg};transition:background .25s;`;
});

const isPro = user?.type === “pro”;
const activeNav = screen === “detail” ? prevScreen : screen;

const goTo = s => { if (s !== “detail”) setPrevScreen(s); setScreen(s); };
const openDetail = p => { setPrevScreen(screen); setActivePrompt(p); setScreen(“detail”); };
const openUnlock = p => setPremModal(p);
const toggleFav = id => setFavs(f => { const n = new Set(f); n.has(id) ? n.delete(id) : n.add(id); return n; });
const addCoins = n => setCoins(c => c + n);
const toggleTheme = () => setTheme(th => th === “dark” ? “light” : “dark”);

const handleAuth = acc => { setUser(acc); setCoins(acc.coins); setScreen(“home”); };
const handleLogout = () => { setUser(null); setCoins(0); setUnlocked(new Set()); setFavs(new Set()); setScreen(“home”); };
const addAccount = a => setAccounts(prev => […prev, a]);

const handlePayCoins = () => {
if (!premModal) return;
const cost = premModal.coinCost;
const p = premModal;
setCoins(c => c - cost);
setUnlocked(u => { const n = new Set(u); n.add(p.id); return n; });
setPremModal(null);
setTimeout(() => openDetail(p), 100);
};

const handleWatchAd = () => {
const p = premModal;
setPremModal(null);
setAdModal(p);
};

const handleAdDone = () => {
if (!adModal) return;
const p = adModal;
setUnlocked(u => { const n = new Set(u); n.add(p.id); return n; });
setAdModal(null);
setTimeout(() => openDetail(p), 100);
};

const ctx = { t, bp, theme, toggleTheme };

const sharedProps = { onPress:openDetail, onUnlock:openUnlock, favs, onFav:toggleFav, unlocked };

const renderMain = () => {
if (screen === “home”)    return <HomeScreen {…sharedProps} />;
if (screen === “explore”) return <ExploreScreen {…sharedProps} />;
if (screen === “detail” && activePrompt) return <DetailScreen p={activePrompt} onBack={() => goTo(prevScreen)} favs={favs} onFav={toggleFav} unlocked={unlocked} />;
if (screen === “create” && isPro)  return <CreateScreen onBack={() => goTo(prevScreen)} onAddCoins={addCoins} />;
if (screen === “wallet” && isPro)  return <WalletScreen coins={coins} />;
if (screen === “refer”)   return <ReferScreen user={user} />;
if (screen === “profile”) return <ProfileScreen user={user} onLogout={handleLogout} />;
return <HomeScreen {…sharedProps} />;
};

if (!user) {
return (
<AppCtx.Provider value={ctx}>
<AuthScreen accounts={accounts} onAuth={handleAuth} onAddAccount={addAccount} />
</AppCtx.Provider>
);
}

return (
<AppCtx.Provider value={ctx}>
<div style={{ minHeight:“100vh”, background:t.bg, display:“flex”, justifyContent:“center”, transition:“background .25s” }}>
<div style={{ width:“100%”, maxWidth:1440, display:“flex”, minHeight:“100vh” }}>
{bp.desk && <Sidebar active={activeNav} onNav={goTo} coins={coins} isPro={isPro} />}
{bp.tab  && <TabSidebar active={activeNav} onNav={goTo} isPro={isPro} />}
<div style={{ flex:1, display:“flex”, flexDirection:“column”, minWidth:0, background:t.bg, transition:“background .25s” }}>
<TopBar screen={activeNav} coins={coins} user={user} />
<div style={{ flex:1, overflowY:“auto” }}>{renderMain()}</div>
</div>
</div>
{bp.mob && <BottomNav active={activeNav} onNav={goTo} isPro={isPro} />}
</div>
{premModal && (
<PremiumModal p={premModal} userCoins={coins}
onPayCoins={handlePayCoins} onWatchAd={handleWatchAd} onClose={() => setPremModal(null)} />
)}
{adModal && (
<RewardedAdModal promptTitle={adModal.title} onDone={handleAdDone} onClose={() => setAdModal(null)} />
)}
</AppCtx.Provider>
);
}
