
if (typeof window !== 'undefined' && window.self !== window.top) {
  document.documentElement.classList.add('in-iframe');
}

window.AA_LANG = window.AA_LANG || "en";
(function(){"use strict";var e=document.documentElement;e.classList.remove("no-js");e.classList.add("js");var a=document.getElementById("escena");var t=document.getElementById("lienzo");var r=document.getElementById("respaldo");var o=document.querySelector(".panel");var n=document.getElementById("reloj");var i=document.getElementById("hora");var l=document.getElementById("hora-texto");var c=document.getElementById("hora-dato");var u=document.getElementById("extremo-sale");var s=document.getElementById("extremo-pone");var f=document.getElementById("ahora");var d=document.getElementById("riel-ahora");var m=document.getElementById("anillos");var v=document.getElementById("precio");var h=document.getElementById("nota-celosia");var p=document.getElementById("btn-reservar");var x=document.getElementById("reserva");var b=document.getElementById("form-reserva");var y=document.getElementById("cuartos");var g=document.getElementById("campo-llegada");var E=document.getElementById("campo-noches");var R=document.getElementById("campo-huespedes");var T=document.getElementById("campo-nombre");var w=document.getElementById("campo-correo");var C=document.getElementById("resumen-texto");var F=document.getElementById("resumen-total");var M=document.getElementById("reserva-intro");var z=document.getElementById("listo");var L=document.getElementById("listo-texto");var P=Array.prototype.slice.call(document.querySelectorAll(".idioma button[data-lang]"));var A="en";var S=false;var B=null,X=false,D="";var q=null,I=null,Y=null,_={},W={},U={},H=null,N=null,j=null,k=[],G=null;var Z=null,O=null,V={w:0,h:0};var J="";var K={bw:0,bh:0},$=false,Q=1;var ee={pos:[0,0,0],der:[1,0,0],arr:[0,1,0],fre:[0,0,-1],tanX:1,tanY:.4,sx:0,sy:0,w:1,h:1};var ae=null,te={actual:920,meta:920},re=null;var oe=null,ne=0,ie=0,le=0,ce=0,ue=0,se=false;var fe=true,de=null,me=0,ve="";var he={x:.7,y:0,cabeza:0,alfa:0,t0:0,llegada:false,giro:0};var pe={cuarto:"",llegada:"",nombre:"",correo:""};var xe=null;var be=0;var ye="Africa/Cairo";var ge=30.0496,Ee=31.2615;var Re=202;var Te={patio:{precio:5800,max:2},calle:{precio:7200,max:2},terraza:{precio:9600,max:3}};var we=14*60;var Ce=14*60+5;var Fe={fr:{locale:"fr-FR",titulo:"Lattice & Lime · Hôtel-boutique dans le Vieux-Caire",descripcion:"Six chambres dans une maison restaurée du XVIIIe siècle à al-Gamaliya, à deux minutes à pied de la rue al-Muizz, avec moucharabiehs en bois tourné, toit-terrasse et petit-déjeuner maison. À partir de {precio} la nuit.",ogDescripcion:"Six chambres avec moucharabiehs en bois tourné, toit-terrasse et petit-déjeuner maison, à deux minutes de la rue al-Muizz.",idiomaGrupo:"Langue",oficio:"Hôtel-boutique à al-Gamaliya, Le Caire",titular:"Le soleil prend son temps",entrada:"Six chambres dans une demeure restaurée du XVIIIe siècle, à deux minutes à pied de la rue al-Muizz. Chacune donne sur la rue par un moucharabieh en bois tourné, et sa lumière dessine l'heure sur le sol.",cta:"Réserver une chambre",precio:"À partir de {precio} la nuit, avec petit-déjeuner maison sur le toit-terrasse.",notaCelosiaT:"Le moucharabieh",notaCelosia:"{n} pièces tournées et assemblées sans un seul clou. Notre propre motif : carrés à hauteur des yeux, losanges au-dessus et balustres au sommet.",notaJarraT:"La jarre d'eau",notaJarra:"Près du moucharabieh repose une jarre d'argile : la brise qui traverse le bois garde son eau fraîche.",escenaDesc:"Vue 3D depuis la chambre sur rue : une baie fermée par un moucharabieh en bois tourné. La lumière du soleil le traverse et projette son dessin sur le sol et les murs selon l'heure choisie.",relojEtiqueta:"Régler l'heure",sale:"Lever {hora}",pone:"Coucher {hora}",dato:"Soleil à {el}° au {dir} · la lumière pénètre de {m} dans la chambre",datoBahia:"Soleil à {el}° au {dir} · la lumière reste dans l'alcôve",noSale:"Le soleil n'est pas encore levé",yaSePuso:"Le soleil est déjà couché",valor:"{hora}, soleil à {el}° au {dir}",valorNoche:"{hora}, sans soleil",ahora:"Actuellement au Caire : {hora}",dirs:["nord","nord-est","est","sud-est","sud","sud-ouest","ouest","nord-ouest"],reservaTitulo:"Réservez votre chambre",cerrar:"Fermer",reservaIntro:"Paiement à l'arrivée. Arrivée à partir de {hora}, confirmation par e-mail dans la journée.",cuartosLegend:"Chambre",cuarto1:"Chambre sur cour",cuarto1Desc:"Grand lit double · moucharabieh sur la cour intérieure",cuarto2:"Chambre sur rue",cuarto2Desc:"Grand lit double · alcôve avec moucharabieh sur la placette",cuarto2Marca:"Celle que vous regardez",cuarto3:"Suite avec terrasse",cuarto3Desc:"Lit King size et canapé-lit · accès privé au toit-terrasse",porNoche:"{precio} par nuit",campoLlegada:"Arrivée",campoNoches:"Nuits",campoHuespedes:"Voyageurs",campoNombre:"Votre nom",campoCorreo:"E-mail",noche1:"1 nuit",noches:"{n} nuits",huesped1:"1 voyageur",huespedes:"{n} voyageurs",resumen:"{noches} : du {llegada} au {salida}",total:"Total {total}",resumenVacio:"Choisissez une chambre et une date pour voir le total.",enviar:"Confirmer la réservation",errCuarto:"Choisissez une chambre.",errFecha:"Choisissez une date d'arrivée à partir de demain.",errNombre:"Indiquez votre nom.",errCorreo:"Indiquez un e-mail valide, par exemple nadia@exemple.com.",listoTitulo:"Votre chambre est réservée",listo:"Merci, {nombre}. Nous vous attendons le {llegada} dans la {cuarto} : {noches}, {total} avec petit-déjeuner. Nous vous écrivons à {correo} pour confirmer ; paiement à l'arrivée.",cerrarTexto:"Fermer",otra:"Faire une autre réservation",nombresCuarto:{patio:"la Chambre sur cour",calle:"la Chambre sur rue",terraza:"la Suite avec terrasse"}},en:{locale:"en-US",titulo:"Lattice & Lime · Boutique hotel in historic Cairo",descripcion:"Six rooms in a restored 18th-century house in al-Gamaliya, a two-minute walk from al-Muizz Street, with turned-wood lattices, a roof terrace and home-cooked breakfast. From {precio} a night.",ogDescripcion:"Six rooms with turned-wood lattices, a roof terrace and home-cooked breakfast, a two-minute walk from al-Muizz Street.",idiomaGrupo:"Language",oficio:"Boutique hotel in al-Gamaliya, Cairo",titular:"The sun takes its time",entrada:"Six rooms in a restored 18th-century house, a two-minute walk from al-Muizz Street. Each one looks out through a turned-wood lattice, and its light draws the time across the floor.",cta:"Book a room",precio:"From {precio} a night, with home-cooked breakfast on the roof terrace.",notaCelosiaT:"The lattice",notaCelosia:"{n} hand-turned pieces fitted together without a single nail. The pattern is our own: squares at eye level, diamonds above, a row of balusters along the top.",notaJarraT:"The water jar",notaJarra:"A clay jar sits by the lattice, and the breeze through the wood keeps its water cool.",escenaDesc:"3D view from inside the Street room: an enclosed wooden bay with a turned-wood lattice. Sunlight passes through it and casts its pattern on the floor and walls for the time you choose.",relojEtiqueta:"Set the time",sale:"Sunrise {hora}",pone:"Sunset {hora}",dato:"Sun {el}° up in the {dir} · light reaches {m} into the room",datoBahia:"Sun {el}° up in the {dir} · the light stays in the bay",noSale:"The sun isn’t up yet",yaSePuso:"The sun has set",valor:"{hora}, sun {el}° up in the {dir}",valorNoche:"{hora}, no sun",ahora:"Now in Cairo: {hora}",dirs:["north","northeast","east","southeast","south","southwest","west","northwest"],reservaTitulo:"Book your room",cerrar:"Close",reservaIntro:"Pay on arrival. Check-in is from {hora}, and we confirm by email within a day.",cuartosLegend:"Room",cuarto1:"Courtyard room",cuarto1Desc:"Queen bed · lattice over the inner courtyard",cuarto2:"Street room",cuarto2Desc:"Queen bed · lattice bay over the little square",cuarto2Marca:"The one you’re looking at",cuarto3:"Terrace suite",cuarto3Desc:"King bed and sofa bed · private stairs to the roof terrace",porNoche:"{precio} a night",campoLlegada:"Arrival",campoNoches:"Nights",campoHuespedes:"Guests",campoNombre:"Your name",campoCorreo:"Email",noche1:"1 night",noches:"{n} nights",huesped1:"1 guest",huespedes:"{n} guests",resumen:"{noches}: {llegada} to {salida}",total:"Total {total}",resumenVacio:"Pick a room and a date to see the total.",enviar:"Confirm booking",errCuarto:"Pick a room.",errFecha:"Pick an arrival date from tomorrow on.",errNombre:"Enter your name.",errCorreo:"Enter a valid email, like nadia@example.com.",listoTitulo:"Your room is held",listo:"Thank you, {nombre}. We’ll see you on {llegada} in the {cuarto}: {noches}, {total} with breakfast. We’ll email {correo} to confirm, and you pay on arrival.",cerrarTexto:"Close",otra:"Make another booking",nombresCuarto:{patio:"Courtyard room",calle:"Street room",terraza:"Terrace suite"}}};function Me(){return Fe[A]}function ze(e,a){return e.replace(/\{(\w+)\}/g,function(e,t){return t in a?a[t]:e})}function Le(){if(window.AA_LANG==="fr"||window.AA_LANG==="en")return window.AA_LANG;try{var e=window.localStorage.getItem("aa-lang");if(e==="fr"||e==="en")return e}catch(e){}var a=navigator.languages&&navigator.languages[0]||navigator.language||"";return a.toLowerCase().indexOf("fr")===0?"fr":"en"}function Pe(e){return e.replace(/[\s  ]+/g," ").replace(/([ap])\.\s?m\./i,"$1. m.").replace(/ /g," ")}function Ae(e){var a=new Date(ae.base+Math.round(e)*6e4);try{return Pe(new Intl.DateTimeFormat(Me().locale,{hour:"numeric",minute:"2-digit",hour12:true,timeZone:ye}).format(a))}catch(a){var t=Math.floor(e/60)%24,r=Math.round(e%60),o=t>=12,n=t%12||12;return n+":"+(r<10?"0":"")+r+(o?" PM":" AM")}}function Se(e){var a=new Date(ae.base+e*6e4);try{return Pe(new Intl.DateTimeFormat(Me().locale,{hour:"numeric",hour12:true,timeZone:ye}).format(a))}catch(e){return A==="fr"?"14h":"2 PM"}}function Be(e,a){try{var t=a?{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"}:{day:"numeric",month:"long",timeZone:"UTC"};var r=new Intl.DateTimeFormat(Me().locale,t).format(new Date(e));return r.replace(",","")}catch(a){return new Date(e).toISOString().slice(0,10)}}function Xe(e){try{return new Intl.NumberFormat(Me().locale,{style:"currency",currency:"EGP",maximumFractionDigits:0}).format(e).replace(/ |\s/g," ")}catch(a){return"EGP "+String(e).replace(/\B(?=(\d{3})+(?!\d))/g,",")}}function De(e){try{return new Intl.NumberFormat(Me().locale).format(e)}catch(a){return String(e)}}function qe(e){try{return new Intl.NumberFormat(Me().locale,{style:"unit",unit:"meter",maximumFractionDigits:1,minimumFractionDigits:1}).format(e).replace(" "," ")}catch(a){return e.toFixed(1)+" m"}}function Ie(){var e=Date.now(),a,t,r,o,n,i=120;try{var l={};new Intl.DateTimeFormat("en-US",{timeZone:ye,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date(e)).forEach(function(e){l[e.type]=e.value});a=+l.year;t=+l.month;r=+l.day;o=+l.hour%24;n=+l.minute;i=Math.round((Date.UTC(a,t-1,r,o,n)-Math.floor(e/6e4)*6e4)/6e4)}catch(o){var c=new Date(e+i*6e4);a=c.getUTCFullYear();t=c.getUTCMonth()+1;r=c.getUTCDate()}var u=Date.UTC(a,t-1,r)-i*6e4;var s=360,f=1020,d=null,m=-90,v=720;for(var h=240;h<=1260;h+=2){var p=_e(u+h*6e4);if(p.el>m){m=p.el;v=h}if(d!==null){if(d<-.833&&p.el>=-.833)s=h;if(d>=-.833&&p.el<-.833)f=h}d=p.el}var x={base:u,hoyUTC:Date.UTC(a,t-1,r),sale:s,pone:f,mediodia:v};x.min=Math.floor((s-10)/5)*5;x.max=23*60;x.reposo=Math.min(Ce,f-70);x.inicio=Math.max(s+35,9*60+20);return x}var Ye=Math.PI/180;function _e(e){var a=e/864e5+2440587.5-2451545;var t=(280.46+.9856474*a)%360;var r=(357.528+.9856003*a)%360*Ye;var o=(t+1.915*Math.sin(r)+.02*Math.sin(2*r))*Ye;var n=(23.439-4e-7*a)*Ye;var i=Math.asin(Math.sin(n)*Math.sin(o));var l=Math.atan2(Math.cos(n)*Math.sin(o),Math.cos(o));var c=(280.46061837+360.98564736629*a)%360;var u=(c+Ee)*Ye-l;var s=ge*Ye;var f=Math.asin(Math.sin(s)*Math.sin(i)+Math.cos(s)*Math.cos(i)*Math.cos(u));var d=Math.atan2(-Math.sin(u),Math.tan(i)*Math.cos(s)-Math.sin(s)*Math.cos(u));d=(d/Ye+360)%360;f=f/Ye;var m=Math.cos(f*Ye),v=Math.sin(d*Ye)*m,h=Math.cos(d*Ye)*m;var p=Re*Ye;var x=v*Math.cos(p)-h*Math.sin(p);var b=-(v*Math.sin(p)+h*Math.cos(p));return{el:f,az:d,v:[x,Math.sin(f*Ye),b]}}function We(e,a,t){var r=Math.min(1,Math.max(0,(t-e)/(a-e)));return r*r*(3-2*r)}function Ue(e,a,t){return[e[0]+(a[0]-e[0])*t,e[1]+(a[1]-e[1])*t,e[2]+(a[2]-e[2])*t]}var He={RW:2.7,RD:7.2,RH:3.9,WT:.3,P1:.0839,P2:.118,BXC:.55,Y0:.48,Y1:2.95};He.HWF=.048+9.5*He.P1;He.HWS=.048+3*He.P1;He.X0=He.BXC-He.HWF;He.X1=He.BXC+He.HWF;He.ZF=-He.WT-2*He.HWS;function Ne(){var e=0;function a(e,a,t){var r=e-.048,o=He.P1,n=0;var i=[];for(var l=-20;l<=20;l++){var c=(l-a)*o;if(Math.abs(c)<r-.001)i.push(c)}n+=i.length*9;n+=(i.length+1)*9;n+=i.length*10;var u=He.P2,s=.5*(2.56-.022-(1.86+.022)),f=.5*(1.86+2.56);function d(e,a){return Math.abs(e)<r&&Math.abs(a-f)<s}for(var m=-30;m<=30;m++)for(var v=-30;v<=30;v++){var h=m*u,p=v*u;var x=(h-p)*.70710678,b=f+(h+p)*.70710678;if(d(x,b))n++;var y=(m+.5)*u;if(d((y-p)*.70710678,f+(y+p)*.70710678))n++;var g=(v+.5)*u;if(d((h-g)*.70710678,f+(h+g)*.70710678))n++}return n+t}e+=a(He.HWF,.5,21);e+=2*a(He.HWS,0,7);return e}var je="#version 300 es\nin vec2 aPos;\nvoid main(){ gl_Position = vec4(aPos, 0.0, 1.0); }\n";var ke=["#version 300 es","precision highp float;","uniform vec2 uRes;","uniform vec3 uPos, uDer, uArr, uFre;","uniform vec4 uLente;","const float RW = 2.7, RD = 7.2, RH = 3.9, WT = 0.30;","const float P1 = 0.0839, P2 = 0.118;","const float BXC = 0.55, Y0 = 0.48, Y1 = 2.95, LT = 0.06;","const float HWF = 0.048 + 9.5 * P1, HWS = 0.048 + 3.0 * P1;","const float X0 = BXC - HWF, X1 = BXC + HWF;","const float ZF = -WT - 2.0 * HWS, ZFC = ZF + 0.5 * LT, ZSC = -WT - HWS;","const float XLC = X0 + 0.5 * LT, XRC = X1 - 0.5 * LT;","const float YR1 = 0.975, YR2 = 1.86, YR3 = 2.56;","const float P3F = (2.0 * (HWF - 0.048)) / 21.0, P3S = (2.0 * (HWS - 0.048)) / 7.0;","const float ZPG = ZF - 0.075;","const vec3 JARRA = vec3(1.17, Y0, -0.6);","vec3 rayo(vec2 fc) {","  vec2 ndc = fc / uRes * 2.0 - 1.0 - uLente.zw;","  return normalize(uFre + uDer * ndc.x * uLente.x + uArr * ndc.y * uLente.y);","}","float smin(float a, float b, float k) { float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0); return mix(b, a, h) - k * h * (1.0 - h); }","float sdBox(vec3 p, vec3 b) { vec3 q = abs(p) - b; return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0); }","float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }","float hash13(vec3 p3) { p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }","float ruido(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);","  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), f.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), f.x), f.y); }","float nudoGrande(vec2 id) { return (abs(mod(id.x + id.y + 400.0, 4.0)) < 0.5 && abs(mod(id.x - id.y + 400.0, 4.0)) < 0.5) ? 1.0 : 0.0; }","float sdRejilla(vec2 uv, float w, float P, float rN, float rB, float rR, float rK, float rKg) {","  vec2 id = floor(uv / P + 0.5);","  vec2 l = uv - id * P, a = abs(l);","  float rk = mix(rK, rKg, nudoGrande(id));","  float d = length(vec3(l, w)) - rk;","  float rh = length(vec2(l.y, w)), rv = length(vec2(l.x, w));","  float s = min(rh, rv) - rN;","  s = min(s, length(vec3(a.x - 0.5 * P, l.y, w)) - rB);","  s = min(s, length(vec3(a.y - 0.5 * P, l.x, w)) - rB);","  s = min(s, length(vec2(rh - rR, a.x - 0.25 * P)) - 0.0034);","  s = min(s, length(vec2(rv - rR, a.y - 0.25 * P)) - 0.0034);","  return smin(d, s, 0.005);","}","float sdBalaustre(float u, float w, float h, float P) {","  float lx = u - floor(u / P + 0.5) * P;","  float r = length(vec2(lx, w));","  float d = r - 0.0085;","  d = min(d, length(vec3(lx, (h - 0.11) * 0.5, w)) - 0.0205);","  d = min(d, length(vec3(lx, h - 0.235, w)) - 0.0138);","  d = min(d, length(vec2(r - 0.0118, h - 0.188)) - 0.0042);","  d = min(d, length(vec2(r - 0.011, h - 0.03)) - 0.0048);","  return d;","}","float sdCara(vec3 q, float HW, float off1, float P3, float off3) {","  float u = q.x, y = q.y, w = q.z;","  float d = sdBox(vec3(abs(u) - (HW - 0.024), y - 0.5 * (Y0 + Y1), w), vec3(0.024, 0.5 * (Y1 - Y0), 0.03));","  d = min(d, sdBox(vec3(u, y - YR1, w), vec3(HW, 0.024, 0.03)));","  d = min(d, sdBox(vec3(u, y - YR2, w), vec3(HW, 0.022, 0.03)));","  d = min(d, sdBox(vec3(u, y - YR3, w), vec3(HW, 0.022, 0.03)));","  d = min(d, sdBox(vec3(u, y - (Y1 - 0.026), w), vec3(HW, 0.026, 0.03)));","  float b;","  if (y < YR1) {","    b = sdBox(vec3(u, y - 0.5 * (Y0 + YR1), w + 0.004), vec3(HW, 0.5 * (YR1 - Y0), 0.016));","    float fw = HW - 0.048;","    float n = max(1.0, floor(fw / 0.27 + 0.5));","    float cel = 2.0 * fw / n;","    float fu = u + fw;","    float fl = fu - cel * (floor(fu / cel) + 0.5);","    b = min(b, sdBox(vec3(fl, y - 0.5 * (Y0 + YR1) + 0.012, w - 0.012), vec3(0.5 * cel - 0.04, 0.5 * (YR1 - Y0) - 0.075, 0.006)) - 0.004);","  } else if (y < YR2) {","    b = sdRejilla(vec2(u + off1 * P1, y - (YR1 + 0.024)), w, P1, 0.0072, 0.0126, 0.0093, 0.0142, 0.0205);","  } else if (y < YR3) {","    vec2 r = vec2(u, y - 0.5 * (YR2 + YR3));","    r = vec2(r.x + r.y, r.y - r.x) * 0.70710678;","    b = sdRejilla(r, w, P2, 0.0084, 0.0146, 0.011, 0.0168, 0.0168);","  } else {","    b = sdBalaustre(u + off3 * P3, w, y - (YR3 + 0.022), P3);","  }","  b = max(b, abs(u) - HW);","  return min(d, b);","}","float caraFrente(vec3 p) { return sdCara(vec3(p.x - BXC, p.y, p.z - ZFC), HWF, 0.5, P3F, 0.5); }","float caraIzq(vec3 p) { return sdCara(vec3(p.z - ZSC, p.y, p.x - XLC), HWS, 0.0, P3S, 0.0); }","float caraDer(vec3 p) { return sdCara(vec3(p.z - ZSC, p.y, XRC - p.x), HWS, 0.0, P3S, 0.0); }","uniform vec4 uPaloma;","float sdCap(vec2 p, vec2 a, vec2 b, float r) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h) - r; }","float sdElipse(vec2 p, vec2 r) { float k0 = length(p / r), k1 = length(p / (r * r)); return k0 * (k0 - 1.0) / max(k1, 1e-5); }","float sdPaloma(vec2 xy) {","  if (uPaloma.w < 0.01) return 1.0;","  vec2 p = (xy - vec2(uPaloma.x, YR2 + 0.022 + uPaloma.y)) / 1.3;","  if (abs(p.x) > 0.34 || p.y < -0.02 || p.y > 0.36) return 0.2;","  float c = cos(0.2), s = sin(0.2);","  vec2 b = p - vec2(0.012, 0.088);","  b = vec2(c * b.x - s * b.y, s * b.x + c * b.y);","  float d = sdElipse(b, vec2(0.104, 0.058));","  d = smin(d, length(p - vec2(-0.056, 0.104)) - 0.052, 0.02);","  vec2 cab = vec2(-0.09 - 0.012 * uPaloma.z, 0.172 + 0.006 * uPaloma.z);","  d = smin(d, sdCap(p, vec2(-0.06, 0.12), cab, 0.024), 0.015);","  d = min(d, length(p - cab) - 0.03);","  d = min(d, sdCap(p, cab, cab + vec2(-0.044, -0.008 + 0.01 * uPaloma.z), 0.0055));","  d = smin(d, sdCap(p, vec2(0.07, 0.072), vec2(0.172, 0.04), 0.017), 0.012);","  d = min(d, sdCap(p, vec2(-0.016, 0.04), vec2(-0.022, 0.0), 0.0045));","  d = min(d, sdCap(p, vec2(0.016, 0.04), vec2(0.012, 0.0), 0.0045));","  if (uPaloma.y > 0.004) {","    float a = 0.5 + 1.1 * sin(uPaloma.y * 95.0);","    vec2 h = vec2(0.0, 0.125);","    d = smin(d, sdCap(p, h, h + vec2(0.1 * cos(a) + 0.03, 0.17 * sin(a)), 0.03), 0.02);","    d = min(d, sdCap(p, h + vec2(0.1 * cos(a) + 0.03, 0.17 * sin(a)), h + vec2(0.16 * cos(a) + 0.07, 0.26 * sin(a)), 0.018));","  }","  return d;","}"].join("\n");var Ge={w:704,h:768,frente:512/704};var Ze=ke+"\n"+["uniform vec2 uTam;","uniform float uFR;","out vec4 color;","void main() {","  vec2 t = gl_FragCoord.xy / uTam;","  float y = Y0 + t.y * (Y1 - Y0), d;","  if (t.x < uFR) d = sdCara(vec3((t.x / uFR) * 2.0 * HWF - HWF, y, 0.0), HWF, 0.5, P3F, 0.5);","  else d = sdCara(vec3(((t.x - uFR) / (1.0 - uFR)) * 2.0 * HWS - HWS, y, 0.0), HWS, 0.0, P3S, 0.0);","  color = vec4(clamp(d / 0.06 + 0.5, 0.0, 1.0), 0.0, 0.0, 1.0);","}"].join("\n");var Oe=ke+"\n"+["uniform float uPix;","uniform int uCero;","layout(location = 0) out vec4 g0;","layout(location = 1) out vec4 g1;","float matB;","float mapa(vec3 p) {","  float d = 1e3, m = 2.0, t;","  t = abs(p.z - ZFC) - 0.045; if (t < 0.02) t = caraFrente(p); if (t < d) { d = t; m = 5.0; }","  t = abs(p.x - XLC) - 0.045; if (t < 0.02 && p.z < -WT + 0.04) t = caraIzq(p); if (t < d) { d = t; m = 6.0; }","  t = abs(p.x - XRC) - 0.045; if (t < 0.02 && p.z < -WT + 0.04) t = caraDer(p); if (t < d) { d = t; m = 7.0; }","  vec2 qh = abs(p.xy - vec2(BXC, 0.5 * (Y0 + Y1))) - vec2(HWF, 0.5 * (Y1 - Y0) + 0.04);","  float hueco = length(max(qh, 0.0)) + min(max(qh.x, qh.y), 0.0);","  t = max(abs(p.z + 0.5 * WT) - 0.5 * WT, -hueco); if (t < d) { d = t; m = p.z < -0.006 ? 8.0 : 2.0; }","  t = max(sdBox(p - vec3(BXC, 0.5 * (Y0 + Y1), 0.012), vec3(HWF + 0.1, 0.5 * (Y1 - Y0) + 0.14, 0.012)) - 0.004, -hueco); if (t < d) { d = t; m = 8.0; }","  t = sdBox(p - vec3(BXC, Y1 + 0.215, 0.04), vec3(HWF + 0.17, 0.035, 0.04)) - 0.006; if (t < d) { d = t; m = 8.0; }","  t = sdBox(p - vec3(BXC, Y0 - 0.02, 0.5 * (ZF + 0.07)), vec3(HWF + 0.03, 0.02, 0.5 * (0.07 - ZF))) - 0.003; if (t < d) { d = t; m = 8.0; }","  t = sdBox(p - vec3(BXC, Y1 + 0.02, 0.5 * (ZF - 0.0)), vec3(HWF, 0.02, -0.5 * ZF)); if (t < d) { d = t; m = 8.0; }","  t = sdBox(p - vec3(BXC, YR2, ZF - 0.065), vec3(HWF, 0.02, 0.065)); if (t < d) { d = t; m = 8.0; }","  t = sdBox(p - vec3(0.36, Y0 + 0.055, -0.43), vec3(0.6, 0.03, 0.385)) - 0.03; if (t < d) { d = t; m = 9.0; }","  vec3 pj = p - JARRA; float rj = length(pj.xz);","  t = length(vec2(rj, (pj.y - 0.13) * 0.85)) - 0.1;","  t = smin(t, max(rj - 0.034, abs(pj.y - 0.25) - 0.06), 0.03);","  t = min(t, length(vec2(rj - 0.043, pj.y - 0.31)) - 0.011);","  t = smin(t, max(rj - 0.058, abs(pj.y - 0.012) - 0.012), 0.015);","  if (t < d) { d = t; m = 10.0; }","  matB = m;","  return d;","}","vec3 normal(vec3 p) {","  vec3 n = vec3(0.0);","  for (int i = uCero; i < 4; i++) {","    vec3 e = 0.5773 * (2.0 * vec3(float(((i + 3) >> 1) & 1), float((i >> 1) & 1), float(i & 1)) - 1.0);","    n += e * mapa(p + e * 0.0005);","  }","  return normalize(n);","}","float oclusion(vec3 p, vec3 n) {","  float o = 0.0, sc = 1.0;","  for (int i = uCero + 1; i <= 5; i++) { float h = 0.006 * float(i * i); o += (h - mapa(p + n * h)) * sc; sc *= 0.7; }","  return clamp(1.0 - 3.2 * o, 0.0, 1.0);","}","bool caja(vec3 ro, vec3 rd, vec3 a, vec3 b, out float t0, out float t1) {","  vec3 inv = 1.0 / rd, ta = (a - ro) * inv, tb = (b - ro) * inv;","  vec3 mn = min(ta, tb), mx = max(ta, tb);","  t0 = max(max(mn.x, mn.y), mn.z); t1 = min(min(mx.x, mx.y), mx.z);","  return t1 > max(t0, 0.0);","}","vec2 oct(vec3 n) { n /= abs(n.x) + abs(n.y) + abs(n.z); vec2 o = n.z >= 0.0 ? n.xy : (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); return o * 0.5 + 0.5; }","void main() {","  vec3 ro = uPos, rd = rayo(gl_FragCoord.xy);","  float t = 1e4, m = 1.0; vec3 n = vec3(0.0, 1.0, 0.0);","  if (rd.y < 0.0) { float s = -ro.y / rd.y; if (s < t) { t = s; m = 1.0; n = vec3(0.0, 1.0, 0.0); } }","  if (rd.y > 0.0) { float s = (RH - ro.y) / rd.y; if (s < t) { t = s; m = 3.0; n = vec3(0.0, -1.0, 0.0); } }","  if (rd.x < 0.0) { float s = (-RW - ro.x) / rd.x; if (s < t) { t = s; m = 2.0; n = vec3(1.0, 0.0, 0.0); } }","  if (rd.x > 0.0) { float s = (RW - ro.x) / rd.x; if (s < t) { t = s; m = 2.0; n = vec3(-1.0, 0.0, 0.0); } }","  if (rd.z > 0.0) { float s = (RD - ro.z) / rd.z; if (s < t) { t = s; m = 2.0; n = vec3(0.0, 0.0, -1.0); } }","  float tw = rd.z < 0.0 ? -ro.z / rd.z : 1e4;","  vec3 pw = ro + rd * tw;","  float ao = 1.0, cob = 0.0;","  float b0, b1;","  bool enCaja = tw < t && pw.x > X0 - 0.2 && pw.x < X1 + 0.2 && pw.y > Y0 - 0.16 && pw.y < Y1 + 0.27","    && caja(ro, rd, vec3(X0 - 0.2, Y0 - 0.16, ZF - 0.15), vec3(X1 + 0.2, Y1 + 0.27, 0.09), b0, b1);","  if (enCaja) {","    float s = max(b0, 0.0), minR = 1e3; bool hit = false;","    for (int i = uCero; i < 120; i++) {","      vec3 q = ro + rd * s;","      float d = mapa(q);","      float px = s * uPix;","      if (d < 0.00035 + 0.25 * px) { hit = true; break; }","      if (q.z < -WT) minR = min(minR, d / px);","      s += d * 0.8;","      if (s > b1) break;","    }","    if (hit) {","      m = matB; vec3 p = ro + rd * s;","      n = normal(p); ao = oclusion(p, n); t = s;","    } else if (b1 < t) {","      t = b1; m = 0.0; n = -rd; cob = clamp(1.0 - (minR - 0.15) / 0.85, 0.0, 1.0);","    }","  } else if (tw < t) { t = tw; m = 2.0; n = vec3(0.0, 0.0, 1.0); }","  if (m == 3.0) {","    float s1 = (RH - 0.16 - ro.y) / rd.y;","    vec3 q = ro + rd * s1;","    float zc = q.z - 0.48 * floor(q.z / 0.48 + 0.5);","    if (abs(zc) < 0.055) { t = s1; m = 4.0; n = vec3(0.0, -1.0, 0.0); }","    else {","      float dir = rd.z < 0.0 ? -1.0 : 1.0;","      float zb = 0.48 * floor(q.z / 0.48 + 0.5) + (zc > 0.0 ? 0.055 : -0.055);","      if ((zc > 0.0 && dir < 0.0) || (zc < 0.0 && dir > 0.0)) {","        float s2 = (zb - ro.z) / rd.z;","        if (s2 < t) { t = s2; m = 4.0; n = vec3(0.0, 0.0, -dir); }","      } else {","        float zn = 0.48 * (floor(q.z / 0.48 + 0.5) + dir) - dir * 0.055;","        float s2 = (zn - ro.z) / rd.z;","        if (s2 < t) { t = s2; m = 4.0; n = vec3(0.0, 0.0, -dir); }","      }","    }","  }","  float tn = clamp(t / 16.0, 0.0, 0.99999);","  float hi = floor(tn * 255.0) / 255.0, lo = fract(tn * 255.0);","  g0 = vec4(hi, lo, oct(n));","  g1 = vec4(m / 16.0, ao, cob, 1.0);","}"].join("\n");var Ve=["uniform sampler2D uG0, uMascara;","uniform vec3 uSol;","uniform int uCero;","uniform float uFR;","uniform vec2 uTexel;","float patron(vec2 uv, bool frente) {","  float HW = frente ? HWF : HWS;","  float fuera = min(HW - abs(uv.x), min(uv.y - Y0, Y1 - uv.y));","  if (fuera <= 0.0) return -0.03;","  float s = (uv.x + HW) / (2.0 * HW);","  float x = frente ? clamp(s * uFR, uTexel.x, uFR - uTexel.x) : clamp(uFR + s * (1.0 - uFR), uFR + uTexel.x, 1.0 - uTexel.x);","  float d = (texture(uMascara, vec2(x, (uv.y - Y0) / (Y1 - Y0))).r - 0.5) * 0.06;","  return min(d, fuera);","}","float repisa(vec3 q, vec3 L) {","  float sa = (ZF - q.z) / L.z, sb = (ZF - 0.13 - q.z) / L.z;","  float ya = q.y + L.y * sa, yb = q.y + L.y * sb;","  float lo = min(ya, yb), hi = max(ya, yb);","  float xa = q.x + L.x * sa;","  if (abs(xa - BXC) > HWF) return 1.0;","  return (hi < YR2 - 0.02 || lo > YR2 + 0.02) ? 1.0 : 0.0;","}","float salida(vec3 q, vec3 L, float lejos, float propia, bool fino) {","  float sx = L.x > 1e-4 ? (X1 - q.x) / L.x : (L.x < -1e-4 ? (X0 - q.x) / L.x : 1e4);","  float sy = L.y > 1e-4 ? (Y1 - q.y) / L.y : 1e4;","  float sz = L.z < -1e-4 ? (ZF - q.z) / L.z : 1e4;","  float s = min(sx, min(sy, sz));","  if (s == sy) return 0.0;","  float bl = 0.0012 + 0.0052 * lejos;","  bool frente = s == sz;","  float extra = 1.0;","  vec3 c; float k, HW, o1, P3, o3;","  if (frente) {","    if (propia == 1.0) return 1.0;","    c = q + L * ((ZFC - q.z) / L.z);","    k = 0.016 / max(-L.z, 0.15);","    HW = HWF; o1 = 0.5; P3 = P3F; o3 = 0.5;","    vec3 cp = q + L * ((ZPG - q.z) / L.z);","    extra = repisa(q, L) * smoothstep(-bl, bl, sdPaloma(cp.xy));","    if (extra <= 0.0) return 0.0;","  } else {","    if (q.z + L.z * sx > -WT) return 0.0;","    bool izq = L.x < 0.0;","    if ((izq && propia == 2.0) || (!izq && propia == 3.0)) return 1.0;","    c = q + L * (((izq ? XLC : XRC) - q.x) / L.x);","    k = 0.016 / max(abs(L.x), 0.15);","    HW = HWS; o1 = 0.0; P3 = P3S; o3 = 0.0;","  }","  int nm = fino ? 2 : 1;","  float d = 1.0;","  for (int i = uCero; i < nm; i++) {","    vec3 ci = fino ? c + L * (k * (float(i) * 2.0 - 1.0)) : c;","    vec2 uv = frente ? vec2(ci.x - BXC, ci.y) : vec2(ci.z - ZSC, ci.y);","    d = min(d, patron(uv, frente));","  }","  float cosI = frente ? -L.z : abs(L.x);","  return smoothstep(-bl, bl, d) * extra * smoothstep(0.3, 0.7, cosI);","}","float solVis(vec3 p, vec3 L, float propia, bool fino) {","  if (L.y <= 0.0) return 0.0;","  if (p.z < ZF - 0.004) return 1.0;","  vec3 q = p;","  if (p.z > 0.0) {","    if (L.z >= -1e-4) return 0.0;","    float s = -p.z / L.z; q = p + L * s;","    if (q.x < X0 || q.x > X1 || q.y < Y0 || q.y > Y1) return 0.0;","  } else if (q.x < X0 - 0.01 || q.x > X1 + 0.01 || q.y < Y0 - 0.06 || q.y > Y1 + 0.01) return 0.0;","  float lejos = length(q - p) + 0.5;","  float v = salida(q, L, lejos, propia, fino);","  if (fino && v > 0.0) {","    vec3 c = JARRA + vec3(0.0, 0.13, 0.0) - p;","    float b = dot(c, L);","    if (b > 0.0) { float h = length(c - L * b); v *= smoothstep(0.09, 0.11 + 0.004 * b, h); }","  }","  return v;","}"].join("\n");var Je=ke+"\n"+Ve+"\n"+["uniform vec3 uSolCol;","uniform float uAlcance, uNiebla;","out vec4 color;","void main() {","  vec2 fc = gl_FragCoord.xy * 2.0;","  vec4 a = texture(uG0, fc / uRes);","  float t = (a.x + a.y / 255.0) * 16.0;","  vec3 ro = uPos, rd = rayo(fc), L = uSol;","  vec3 col = vec3(0.0);","  if (L.y > 0.0 && uNiebla > 0.0) {","    float ta = (uAlcance - ro.z) / rd.z, tb = (ZF - 0.1 - ro.z) / rd.z;","    if (ta > tb) { float k = ta; ta = tb; tb = k; }","    ta = max(ta, 0.0); tb = min(tb, t - 0.004);","    if (tb > ta) {","      const int N = 24;","      float dt = (tb - ta) / float(N);","      float j = hash12(gl_FragCoord.xy + 17.0);","      float acc = 0.0;","      for (int i = uCero; i < N; i++) {","        vec3 q = ro + rd * (ta + (float(i) + j) * dt);","        if (q.z < ZF) continue;","        acc += solVis(q, L, 0.0, false);","      }","      float g = 0.62, ct = dot(rd, L);","      float fase = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * ct, 1.5) * 0.0796 + 0.035;","      col = uSolCol * acc * dt * uNiebla * fase;","    }","  }","  color = vec4(sqrt(clamp(col / 4.0, 0.0, 1.0)), 1.0);","}"].join("\n");var Ke=ke+"\n"+Ve+"\n"+["uniform sampler2D uG1, uRayos;","uniform vec3 uSolCol, uCenit, uHor, uVentana, uRebPos, uRebCol;","uniform vec2 uRebArea;","uniform float uExpo;","out vec4 color;","vec3 desOct(vec2 e) { e = e * 2.0 - 1.0; vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); float t = clamp(-n.z, 0.0, 1.0); n.x += n.x >= 0.0 ? -t : t; n.y += n.y >= 0.0 ? -t : t; return normalize(n); }","vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }","vec3 rayos(vec2 uv) {","  vec2 h = 0.5 / uRes * 2.0;","  vec3 c = texture(uRayos, uv + vec2(h.x, h.y)).rgb; c *= c; vec3 s = c;","  c = texture(uRayos, uv + vec2(-h.x, h.y)).rgb; s += c * c;","  c = texture(uRayos, uv + vec2(h.x, -h.y)).rgb; s += c * c;","  c = texture(uRayos, uv + vec2(-h.x, -h.y)).rgb; s += c * c;","  return s;","}","vec3 exterior(vec3 rd, vec3 L) {","  float h = rd.y / max(length(rd.xz), 1e-3);","  vec3 cielo = mix(uHor, uCenit, smoothstep(-0.05, 0.9, h));","  float x = uPos.x + rd.x / max(-rd.z, 1e-3) * 9.0;","  float techo = 0.06 + 0.04 * step(0.5, fract(x * 0.11)) + 0.02 * step(0.6, fract(x * 0.37 + 0.2));","  if (rd.z < 0.0 && h < techo) {","    float luz = 0.35 + 0.65 * smoothstep(-0.1, 0.4, -L.z) * max(L.y, 0.0) * 1.4;","    vec3 muro = vec3(0.62, 0.48, 0.33) * (uHor * 0.55 + uSolCol * 0.18 * luz);","    float ven = step(0.82, fract(x * 0.9)) * step(0.3, fract(h * 9.0 + 0.4));","    cielo = mix(muro, muro * 0.45, ven * 0.6);","  }","  float c = max(dot(rd, L), 0.0);","  cielo += uSolCol * (pow(c, 900.0) * 30.0 + pow(c, 40.0) * 0.5 + pow(c, 6.0) * 0.12) * step(0.0, L.y);","  return cielo;","}","vec3 pintarPaloma(vec3 rd, vec3 base, float px, vec3 L) {","  if (rd.z >= 0.0) return base;","  float s = (ZPG - uPos.z) / rd.z; vec3 q = uPos + rd * s;","  float d = sdPaloma(q.xy);","  float a = 1.0 - smoothstep(-px * s, px * s, d);","  if (a <= 0.0) return base;","  vec3 plumas = vec3(0.022, 0.024, 0.03) * (uHor * 0.8 + 0.05);","  float borde = smoothstep(0.006, 0.0, abs(d + 0.0035)) * max(L.y, 0.0);","  plumas += uSolCol * 0.22 * borde;","  return mix(base, plumas, a * uPaloma.w);","}","float esquina(vec3 p) {","  float a = min(min(p.x + RW, RW - p.x), min(p.z, RD - p.z));","  float b = min(p.y, RH - p.y);","  return 1.0 - 0.45 * exp(-a * 3.2) * exp(-b * 1.6) - 0.22 * exp(-min(a, b) * 6.0);","}","float nivelRebote(vec3 p, vec3 n) {","  vec3 w = uRebPos - p; float d2 = dot(w, w); w *= inversesqrt(d2);","  float cp = max(dot(n, w), 0.0), cb = max(-w.y, 0.0);","  return cp * cb * uRebArea.x / (3.14159 * d2 + uRebArea.x);","}","float nivelVentana(vec3 p, vec3 n) {","  vec3 c = vec3(BXC, 0.5 * (Y0 + Y1), 0.0);","  vec3 w = c - p; float d2 = dot(w, w); w *= inversesqrt(d2);","  float A = 2.0 * HWF * (Y1 - Y0);","  return max(dot(n, w), 0.0) * max(-w.z, 0.0) * A / (3.14159 * d2 + A);","}","void main() {","  vec2 uv = gl_FragCoord.xy / uRes;","  vec4 a = texture(uG0, uv), b = texture(uG1, uv);","  float t = (a.x + a.y / 255.0) * 16.0;","  vec3 n = desOct(a.zw);","  float m = floor(b.x * 16.0 + 0.5), ao = b.y, cob = b.z;","  vec3 rd = rayo(gl_FragCoord.xy), ro = uPos;","  vec3 p = ro + rd * t, L = uSol;","  float px = 2.0 * uLente.y / uRes.y;","  vec3 col;","  vec3 amb = (uHor * 0.7 + uCenit * 0.3) * 0.045 + vec3(0.009, 0.0065, 0.004);","  if (m < 0.5) {","    col = exterior(rd, L);","    col = pintarPaloma(rd, col, px, L);","    vec3 madera = vec3(0.10, 0.038, 0.012) * (uVentana * 0.5 + amb);","    col = mix(col, madera, cob * 0.92);","  } else {","    vec3 alb; float rug = 1.0, brillo = 0.0;","    float propia = (m >= 5.0 && m <= 7.0) ? m - 4.0 : 0.0;","    if (m == 1.0) {","      float fila = floor(p.z / 0.56); float largo = 0.62 + 0.42 * hash12(vec2(fila, 3.0));","      float x = p.x + hash12(vec2(fila, 7.0)) * 3.0; float id = floor(x / largo);","      float jz = abs(fract(p.z / 0.56) - 0.5) * 0.56, jx = abs(fract(x / largo) - 0.5) * largo;","      float junta = smoothstep(0.272, 0.279, jz) + smoothstep(0.5 * largo - 0.008, 0.5 * largo - 0.0015, jx);","      alb = vec3(0.52, 0.43, 0.31) * (0.86 + 0.24 * hash12(vec2(id, fila)));","      alb *= 0.9 + 0.2 * ruido(p.xz * 3.1 + id) - 0.07 * ruido(p.xz * 17.0);","      alb = mix(alb, vec3(0.2, 0.15, 0.1), clamp(junta, 0.0, 1.0) * 0.8);","      brillo = 0.55 * (1.0 - clamp(junta, 0.0, 1.0));","    } else if (m == 2.0) {","      vec2 w = abs(n.x) > 0.5 ? p.zy : p.xy;","      alb = vec3(0.6, 0.5, 0.375) * (0.93 + 0.1 * ruido(w * 2.2) + 0.04 * ruido(w * 11.0));","      if (p.y < 1.06) alb *= vec3(0.86, 0.76, 0.62);","      if (abs(p.y - 1.085) < 0.025 || abs(p.y - (Y1 + 0.215)) < 0.035) alb = vec3(0.16, 0.075, 0.03) * (0.9 + 0.2 * ruido(vec2((p.x + p.z) * 3.0, p.y * 40.0)));","      if (p.y < 0.13 && abs(n.y) < 0.5) alb *= 0.55;","    } else if (m == 3.0) {","      alb = vec3(0.075, 0.042, 0.022) * (0.85 + 0.3 * ruido(vec2(p.x * 0.6, p.z * 30.0)));","    } else if (m == 4.0) {","      alb = vec3(0.06, 0.032, 0.016) * (0.85 + 0.25 * ruido(vec2(p.x * 9.0, p.z * 3.0)));","    } else if (m <= 7.0) {","      vec3 q = m == 5.0 ? vec3(p.x - BXC + 0.5 * P1, p.y, 0.0) : vec3(p.z - ZSC, p.y, 0.0);","      float pieza = hash12(floor(vec2(q.x, q.y - 0.999) / P1 + 0.5) + m * 13.0);","      alb = vec3(0.10, 0.038, 0.012) * (0.78 + 0.5 * pieza);","      brillo = 0.18;","    } else if (m == 8.0) {","      alb = vec3(0.21, 0.095, 0.036) * (0.85 + 0.25 * ruido(vec2(p.x * 2.0, p.z * 40.0)));","    } else if (m == 9.0) {","      float raya = smoothstep(0.42, 0.46, abs(fract(p.x * 7.0) - 0.5));","      alb = mix(vec3(0.56, 0.47, 0.35), vec3(0.24, 0.1, 0.05), raya);","    } else {","      vec3 pj = p - JARRA;","      alb = vec3(0.56, 0.37, 0.23) * (0.9 + 0.12 * ruido(vec2(atan(pj.z, pj.x) * 4.0, pj.y * 30.0)));","      alb *= mix(0.72, 1.0, smoothstep(0.02, 0.12, pj.y));","    }","    float ndl = dot(n, L);","    float vis = ndl > 0.0 ? solVis(p + n * 0.002, L, propia, true) : 0.0;","    vec3 directa = uSolCol * max(ndl, 0.0) * vis;","    float esq = (m <= 4.0) ? esquina(p) : 1.0;","    vec3 ind = amb + (uRebCol * nivelRebote(p, n) + uVentana * nivelVentana(p, n)) * 1.35;","    if (p.z < 0.02) ind += uVentana * (0.55 + 0.3 * max(-n.z, 0.0)) * (1.0 - smoothstep(-0.4, 0.02, p.z));","    if (propia > 0.0) {","      vec3 nOut = m == 5.0 ? vec3(0.0, 0.0, -1.0) : (m == 6.0 ? vec3(-1.0, 0.0, 0.0) : vec3(1.0, 0.0, 0.0));","      float fuera = dot(n, nOut);","      ind = mix(ind, uVentana * 1.6 + uHor * 0.2, smoothstep(-0.5, 0.7, fuera));","      float fres = pow(1.0 - max(dot(n, -rd), 0.0), 3.0);","      ind += uVentana * 0.9 * fres;","    }","    col = alb * (directa + ind * ao * esq);","    if (brillo > 0.0 && m == 1.0) {","      vec3 r = reflect(rd, n);","      if (r.z < 0.0) {","        vec3 h = p + r * (-p.z / r.z);","        float lejos = length(h - p);","        float bl = 0.15 + 0.35 * lejos;","        float dent = smoothstep(-bl, bl, min(min(h.x - X0, X1 - h.x), min(h.y - Y0, Y1 - h.y)));","        float f = 0.03 + 0.4 * pow(1.0 - max(dot(-rd, n), 0.0), 5.0);","        col += uVentana * 0.9 * dent * f * brillo * exp(-0.35 * lejos);","      }","    }","  }","  col += rayos(uv);","  vec2 v = uv - 0.5; col *= 1.0 - 0.22 * dot(v, v);","  col = aces(col * uExpo);","  col = pow(col, vec3(1.0 / 2.2));","  col += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;","  color = vec4(col, 1.0);","}"].join("\n");function $e(e,a){var t=B.createShader(e);B.shaderSource(t,a);B.compileShader(t);if(!B.getShaderParameter(t,B.COMPILE_STATUS)){D=B.getShaderInfoLog(t)||"shader";B.deleteShader(t);return null}return t}function Qe(e,a){var t=$e(B.VERTEX_SHADER,je),r=$e(B.FRAGMENT_SHADER,e);if(!t||!r)return null;var o=B.createProgram();B.attachShader(o,t);B.attachShader(o,r);B.bindAttribLocation(o,0,"aPos");B.linkProgram(o);B.deleteShader(t);B.deleteShader(r);if(!B.getProgramParameter(o,B.LINK_STATUS)){D=B.getProgramInfoLog(o)||"link";B.deleteProgram(o);return null}var n={};a.forEach(function(e){n[e]=B.getUniformLocation(o,e)});return{p:o,u:n}}var ea=["uRes","uPos","uDer","uArr","uFre","uLente","uPaloma"];function aa(){var e=Qe(Ze,["uTam","uFR","uPaloma"]);var a=Qe(Oe,ea.concat(["uPix","uCero"]));var t=Qe(Je,ea.concat(["uG0","uMascara","uFR","uTexel","uSol","uSolCol","uAlcance","uNiebla","uCero"]));var r=Qe(Ke,ea.concat(["uG0","uG1","uRayos","uMascara","uFR","uTexel","uSol","uSolCol","uCenit","uHor","uVentana","uRebPos","uRebCol","uRebArea","uExpo","uCero"]));if(!e||!a||!t||!r)return false;q=a.p;_=a.u;I=r.p;W=r.u;Y=t.p;U=t.u;H=B.createVertexArray();B.bindVertexArray(H);N=B.createBuffer();B.bindBuffer(B.ARRAY_BUFFER,N);B.bufferData(B.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),B.STATIC_DRAW);B.enableVertexAttribArray(0);B.vertexAttribPointer(0,2,B.FLOAT,false,0,0);j=B.createFramebuffer();k=[B.createTexture(),B.createTexture()];k.forEach(function(e){B.bindTexture(B.TEXTURE_2D,e);B.texParameteri(B.TEXTURE_2D,B.TEXTURE_MIN_FILTER,B.NEAREST);B.texParameteri(B.TEXTURE_2D,B.TEXTURE_MAG_FILTER,B.NEAREST);B.texParameteri(B.TEXTURE_2D,B.TEXTURE_WRAP_S,B.CLAMP_TO_EDGE);B.texParameteri(B.TEXTURE_2D,B.TEXTURE_WRAP_T,B.CLAMP_TO_EDGE)});G=B.createTexture();B.bindTexture(B.TEXTURE_2D,G);B.texImage2D(B.TEXTURE_2D,0,B.R8,Ge.w,Ge.h,0,B.RED,B.UNSIGNED_BYTE,null);B.texParameteri(B.TEXTURE_2D,B.TEXTURE_MIN_FILTER,B.LINEAR);B.texParameteri(B.TEXTURE_2D,B.TEXTURE_MAG_FILTER,B.LINEAR);B.texParameteri(B.TEXTURE_2D,B.TEXTURE_WRAP_S,B.CLAMP_TO_EDGE);B.texParameteri(B.TEXTURE_2D,B.TEXTURE_WRAP_T,B.CLAMP_TO_EDGE);var o=B.createFramebuffer();B.bindFramebuffer(B.FRAMEBUFFER,o);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,G,0);B.viewport(0,0,Ge.w,Ge.h);B.useProgram(e.p);B.uniform2f(e.u.uTam,Ge.w,Ge.h);B.uniform1f(e.u.uFR,Ge.frente);B.drawArrays(B.TRIANGLES,0,3);B.bindFramebuffer(B.FRAMEBUFFER,null);B.deleteFramebuffer(o);B.deleteProgram(e.p);[[I,W],[Y,U]].forEach(function(e){B.useProgram(e[0]);B.uniform1i(e[1].uG0,0);B.uniform1i(e[1].uMascara,2);B.uniform1f(e[1].uFR,Ge.frente);B.uniform2f(e[1].uTexel,.5/Ge.w,.5/Ge.h)});B.useProgram(I);B.uniform1i(W.uG1,1);B.uniform1i(W.uRayos,3);Z=B.createFramebuffer();O=B.createTexture();B.bindTexture(B.TEXTURE_2D,O);B.texParameteri(B.TEXTURE_2D,B.TEXTURE_MIN_FILTER,B.LINEAR);B.texParameteri(B.TEXTURE_2D,B.TEXTURE_MAG_FILTER,B.LINEAR);B.texParameteri(B.TEXTURE_2D,B.TEXTURE_WRAP_S,B.CLAMP_TO_EDGE);B.texParameteri(B.TEXTURE_2D,B.TEXTURE_WRAP_T,B.CLAMP_TO_EDGE);V.w=V.h=0;K.bw=K.bh=0;return true}function ta(){if(!B||B.isContextLost())return;k.forEach(function(e){B.deleteTexture(e)});B.deleteTexture(G);B.deleteTexture(O);B.deleteFramebuffer(Z);B.deleteProgram(Y);B.deleteFramebuffer(j);B.deleteBuffer(N);B.deleteVertexArray(H);B.deleteProgram(q);B.deleteProgram(I)}function ra(){try{B=t.getContext("webgl2",{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:"high-performance"});if(!B)return false;return aa()}catch(e){D=String(e&&e.message||e);return false}}function oa(){X=false;if(ne){window.cancelAnimationFrame(ne);ne=0}e.classList.remove("con-webgl")}var na=[-1.3,1.6,5.7],ia=[.95,1.6,-.3];var la=[[He.X0-.1,He.Y0-.14,.02],[He.X1+.1,He.Y0-.14,.02],[He.X0-.17,He.Y1+.25,.08],[He.X1+.17,He.Y1+.25,.08],[He.X1,He.Y1,He.ZF],[He.X1,He.Y0,He.ZF]];function ca(e){var a=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/a,e[1]/a,e[2]/a]}function ua(e,a){return[e[1]*a[2]-e[2]*a[1],e[2]*a[0]-e[0]*a[2],e[0]*a[1]-e[1]*a[0]]}function sa(){var e=a.getBoundingClientRect();var t=window.innerWidth>900;var r;if(t){var i=Math.max(18,e.height*.045);r={x0:e.width*.36,x1:e.width*.88,y0:i,y1:i+e.height*.55}}else{r={x0:e.width*.36,x1:e.width*.93,y0:e.height*.07,y1:e.height*.58}}return{r:e,reg:r}}function fa(){var e=sa(),a=e.r,t=e.reg;ee.w=Math.max(1,a.width);ee.h=Math.max(1,a.height);ee.pos=na.slice();ee.fre=ca([ia[0]-na[0],ia[1]-na[1],ia[2]-na[2]]);ee.der=ca(ua(ee.fre,[0,1,0]));ee.arr=ua(ee.der,ee.fre);var r=9,o=-9,n=9,i=-9;la.forEach(function(e){var a=[e[0]-na[0],e[1]-na[1],e[2]-na[2]];var t=a[0]*ee.fre[0]+a[1]*ee.fre[1]+a[2]*ee.fre[2];var l=(a[0]*ee.der[0]+a[1]*ee.der[1]+a[2]*ee.der[2])/t;var c=(a[0]*ee.arr[0]+a[1]*ee.arr[1]+a[2]*ee.arr[2])/t;r=Math.min(r,l);o=Math.max(o,l);n=Math.min(n,c);i=Math.max(i,c)});var l=ee.w/ee.h;var c=Math.max(.2,(t.x1-t.x0)/ee.w*2),u=Math.max(.2,(t.y1-t.y0)/ee.h*2);var s=Math.max((o-r)/(l*c),(i-n)/u);s=Math.min(Math.tan(36*Ye),Math.max(Math.tan(15*Ye),s));ee.tanY=s;ee.tanX=s*l;var f=(t.x0+t.x1)/ee.w-1,d=1-(t.y0+t.y1)/ee.h;ee.sx=f-(r+o)/2/ee.tanX;ee.sy=d-(n+i)/2/ee.tanY}function da(){var e=a.getBoundingClientRect();var isMob=window.innerWidth<768;var maxDpr=isMob?1:(window.__CONTACT_SCENE_QUALITY==="medium"?1.25:1.5);var r=Math.min(window.devicePixelRatio||1,maxDpr);var o=e.width<700;var baseBudget=o?30e4:(window.__CONTACT_SCENE_QUALITY==="medium"?30e4:46e4);var n=baseBudget*Q;var i=Math.max(1,e.width*r),l=Math.max(1,e.height*r);var c=Math.min(1,Math.sqrt(n/(i*l)));i=Math.max(1,Math.round(i*c));l=Math.max(1,Math.round(l*c));fa();if(!X)return;var u=[i,l,ee.tanY,ee.sx,ee.sy].map(function(e){return e.toFixed(5)}).join("|");if(u!==J){J=u;$=false}if(i===K.bw&&l===K.bh)return;K.bw=i;K.bh=l;t.width=i;t.height=l;B.bindFramebuffer(B.FRAMEBUFFER,j);for(var s=0;s<2;s++){B.bindTexture(B.TEXTURE_2D,k[s]);B.texImage2D(B.TEXTURE_2D,0,B.RGBA8,i,l,0,B.RGBA,B.UNSIGNED_BYTE,null);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+s,B.TEXTURE_2D,k[s],0)}B.drawBuffers([B.COLOR_ATTACHMENT0,B.COLOR_ATTACHMENT1]);var f=B.checkFramebufferStatus(B.FRAMEBUFFER);V.w=Math.max(1,Math.ceil(i/2));V.h=Math.max(1,Math.ceil(l/2));B.bindFramebuffer(B.FRAMEBUFFER,Z);B.bindTexture(B.TEXTURE_2D,O);B.texImage2D(B.TEXTURE_2D,0,B.RGBA8,V.w,V.h,0,B.RGBA,B.UNSIGNED_BYTE,null);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,O,0);var d=B.checkFramebufferStatus(B.FRAMEBUFFER);B.bindFramebuffer(B.FRAMEBUFFER,null);if(f!==B.FRAMEBUFFER_COMPLETE||d!==B.FRAMEBUFFER_COMPLETE){D="framebuffer "+f+"/"+d;oa();return}$=false}function ma(e){B.uniform2f(e.uRes,K.bw,K.bh);B.uniform3f(e.uPos,ee.pos[0],ee.pos[1],ee.pos[2]);B.uniform3f(e.uDer,ee.der[0],ee.der[1],ee.der[2]);B.uniform3f(e.uArr,ee.arr[0],ee.arr[1],ee.arr[2]);B.uniform3f(e.uFre,ee.fre[0],ee.fre[1],ee.fre[2]);B.uniform4f(e.uLente,ee.tanX,ee.tanY,ee.sx,ee.sy);B.uniform4f(e.uPaloma,he.x,he.y,he.cabeza,he.alfa)}function va(){B.bindFramebuffer(B.FRAMEBUFFER,j);B.viewport(0,0,K.bw,K.bh);B.useProgram(q);B.bindVertexArray(H);ma(_);B.uniform1f(_.uPix,2*ee.tanY/K.bh);B.uniform1i(_.uCero,0);B.drawArrays(B.TRIANGLES,0,3);B.bindFramebuffer(B.FRAMEBUFFER,null);$=true}function ha(e,a){var t=[];for(var r=0;r<e.length;r++){var o=e[r],n=e[(r+1)%e.length],i=a(o),l=a(n);if(i>=0)t.push(o);if(i>=0!==l>=0){var c=i/(i-l);t.push([o[0]+(n[0]-o[0])*c,o[1]+(n[1]-o[1])*c])}}return t}function pa(e){
  var a=e.el,t=e.v;
  var r=We(-6,10,a);
  var o=1-We(4,38,a);
  var n=(3-.3*We(30,60,a))*We(-.8,4,a);
  var i=[n,n*(.9-.36*o),n*(.78-.5*o)];
  var l=Ue([.02,.025,.06],[.16,.3,.55],r);
  var c=Ue(Ue([.2,.1,.08],[.95,.55,.3],We(-6,3,a)),[.9,.82,.7],We(10,40,a));
  var u=Ue(Ue(c,l,.22),[0,0,0],.5);
  var expo=2.9+1.2*(1-We(4,40,a))+2*(1-r);

  if(e.isNight && e.nightProgress > 0){
    var np = e.nightProgress;
    var nt = e.nightT || 0;
    // Moonlight: ethereal pale silver-blue glow through the mashrabiya window
    var moonLum = 0.58 + 0.16 * Math.sin(nt * Math.PI);
    var moonCol = [0.45 * moonLum, 0.65 * moonLum, 0.98 * moonLum];
    i = Ue(i, moonCol, np);
    
    // Room Ambience: transition interior to deep dark nocturnal environment
    var nightZenith = [0.005, 0.008, 0.022];
    var nightHorizon = [0.012, 0.016, 0.032];
    var nightWindow = [0.022, 0.038, 0.075];
    l = Ue(l, nightZenith, np);
    c = Ue(c, nightHorizon, np);
    u = Ue(u, nightWindow, np);
    
    // Controlled night exposure for distinct authentic night vibe
    var nightExpo = 1.82 + 0.28 * (1 - nt);
    expo = (1 - np) * expo + np * nightExpo;
  }

  var s=0,f=0,d=0,m=0;
  if(t[1]>.02&&t[2]<-.02){
    var v=[[He.X0,He.Y0],[He.X1,He.Y0],[He.X1,He.Y1],[He.X0,He.Y1]];
    var h=v.map(function(e){var a=e[1]/t[1];return[e[0]-t[0]*a,-t[2]*a]});
    m=Math.max(h[2][1],h[3][1]);
    h=ha(h,function(e){return e[0]+He.RW});
    h=ha(h,function(e){return He.RW-e[0]});
    h=ha(h,function(e){return He.RD-e[1]});
    for(var p=0;p<h.length;p++){
      var x=h[p],b=h[(p+1)%h.length],y=x[0]*b[1]-b[0]*x[1];
      s+=y;f+=(x[0]+b[0])*y;d+=(x[1]+b[1])*y
    }
    if(Math.abs(s)>1e-4){f/=3*s;d/=3*s}else{f=0;d=1}
    s=Math.abs(s)/2
  }
  var g=.42;
  var E=Math.min(s,7)*g;
  var R=1.05*t[1];
  d=Math.max(.2,d);
  var T=We(.02,.12,t[1])*We(.02,.15,-t[2]);
  var rebColor = (e.isNight && e.nightProgress > 0)
    ? [i[0]*R*T*0.35, i[1]*R*T*0.42, i[2]*R*T*0.58]
    : [i[0]*R*T, i[1]*R*T, i[2]*R*T];

  return{
    sol:i,
    cenit:l,
    hor:c,
    ventana:[u[0]*1.15,u[1]*1.1,u[2]*1.05],
    rebPos:[f,0,d],
    rebCol:rebColor,
    rebArea:E,
    alcance:Math.min(He.RD,Math.max(.4,m+.3)),
    expo:expo,
    alcanceReal:m
  }
}function xa(){if(!X||!K.bw)return;if(!$)va();var e=re,a=pa(e);B.bindVertexArray(H);for(var t=0;t<2;t++){B.activeTexture(B.TEXTURE0+t);B.bindTexture(B.TEXTURE_2D,k[t])}B.activeTexture(B.TEXTURE2);B.bindTexture(B.TEXTURE_2D,G);B.activeTexture(B.TEXTURE3);B.bindTexture(B.TEXTURE_2D,null);B.bindFramebuffer(B.FRAMEBUFFER,Z);B.viewport(0,0,V.w,V.h);B.useProgram(Y);ma(U);B.uniform3f(U.uSol,e.v[0],e.v[1],e.v[2]);B.uniform3f(U.uSolCol,a.sol[0],a.sol[1],a.sol[2]);B.uniform1f(U.uAlcance,a.alcance);B.uniform1f(U.uNiebla,.06);B.uniform1i(U.uCero,0);B.drawArrays(B.TRIANGLES,0,3);B.bindFramebuffer(B.FRAMEBUFFER,null);B.viewport(0,0,K.bw,K.bh);B.useProgram(I);ma(W);B.activeTexture(B.TEXTURE3);B.bindTexture(B.TEXTURE_2D,O);B.uniform3f(W.uSol,e.v[0],e.v[1],e.v[2]);B.uniform3f(W.uSolCol,a.sol[0],a.sol[1],a.sol[2]);B.uniform3f(W.uCenit,a.cenit[0],a.cenit[1],a.cenit[2]);B.uniform3f(W.uHor,a.hor[0],a.hor[1],a.hor[2]);B.uniform3f(W.uVentana,a.ventana[0],a.ventana[1],a.ventana[2]);B.uniform3f(W.uRebPos,a.rebPos[0],a.rebPos[1],a.rebPos[2]);B.uniform3f(W.uRebCol,a.rebCol[0],a.rebCol[1],a.rebCol[2]);B.uniform2f(W.uRebArea,a.rebArea,0);B.uniform1f(W.uExpo,a.expo);B.uniform1i(W.uCero,0);B.drawArrays(B.TRIANGLES,0,3)}function ba(e){
  var sol = _e(ae.base + e * 6e4);
  var sunset = (ae && ae.pone) ? ae.pone : 1020;
  if (e > sunset - 10) {
    var nightProgress = We(sunset - 10, sunset + 50, e);
    var nightT = Math.max(0, Math.min(1, (e - sunset) / Math.max(1, 1380 - sunset)));
    var moonEl = 15 + nightT * 30;
    var my = Math.sin(moonEl * Ye);
    var mz = -Math.cos(moonEl * Ye);
    var mx = -0.15 + nightT * 0.40;
    var len = Math.sqrt(mx * mx + my * my + mz * mz);
    var moonVec = [mx / len, my / len, mz / len];
    var moonAz = 135 + nightT * 45;
    return {
      el: sol.el * (1 - nightProgress) + moonEl * nightProgress,
      az: sol.az * (1 - nightProgress) + moonAz * nightProgress,
      v: [
        sol.v[0] * (1 - nightProgress) + moonVec[0] * nightProgress,
        sol.v[1] * (1 - nightProgress) + moonVec[1] * nightProgress,
        sol.v[2] * (1 - nightProgress) + moonVec[2] * nightProgress
      ],
      isNight: nightProgress > 0,
      nightProgress: nightProgress,
      nightT: nightT,
      moonEl: moonEl,
      moonAz: moonAz,
      minute: e
    };
  }
  return sol;
}function ya(e){return Me().dirs[Math.round(e/45)%8]}function ga(e){
  var a=Math.round(te.actual/5)*5;
  var t=A+a;
  if(t===ve&&!e)return;
  ve=t;
  var r=ba(a),o=Me(),n=Ae(a);
  l.textContent=n;
  var u=Math.max(0,Math.round(r.el)),s,f;

  if(r.isNight && r.nightProgress > 0.05){
    // Status Panel: Night phase status updates reflecting the night aesthetic
    var moonM = qe(Math.min(He.RD, Math.max(0.6, pa(r).alcanceReal - 0.05)));
    var mEl = Math.round(r.moonEl || 28);
    
    if(a < ae.pone + 35){
      s = A === "fr" 
        ? "Crépuscule sur Le Caire · la nuit tombe sur le moucharabieh"
        : "Dusk over Cairo · twilight fades across the lattice";
      f = n + (A === "fr" ? ", crépuscule au Caire" : ", dusk in Cairo");
    } else if(a < 1260){
      s = A === "fr"
        ? "Clair de lune à " + mEl + "° au sud-est · faisceau argenté pénètre de " + moonM + " dans la chambre"
        : "Moonlight " + mEl + "° up in the southeast · silver beam reaches " + moonM + " into the room";
      f = n + (A === "fr" ? ", nuit au clair de lune" : ", moonlit night in Cairo");
    } else {
      s = A === "fr"
        ? "Clair de lune serein dans le ciel nocturne · nuit paisible au Caire (" + n + ")"
        : "Pale moonlight high in the night sky · serene Cairo night (" + n + ")";
      f = n + (A === "fr" ? ", nuit profonde au Caire" : ", deep moonlit night in Cairo");
    }
  } else if(r.el<-.8){
    s=a<ae.mediodia?o.noSale:o.yaSePuso;
    f=ze(o.valorNoche,{hora:n});
  } else {
    var d=ya(r.az),m=pa(r);
    var v=m.alcanceReal-.05;
    s=v>.15?ze(o.dato,{el:u,dir:d,m:qe(Math.min(He.RD,v))}):ze(o.datoBahia,{el:u,dir:d});
    f=ze(o.valor,{hora:n,el:u,dir:d});
  }
  c.textContent=s;
  i.setAttribute("aria-valuetext",f);
}function Ea(){var e=Me();u.textContent=ze(e.sale,{hora:Ae(ae.sale)});s.textContent=ze(e.pone,{hora:Ae(ae.pone)})}var _lastAhoraTxt="";function Ra(){if(document.hidden||(typeof window.__CONTACT_PARENT_VISIBLE==="boolean"&&!window.__CONTACT_PARENT_VISIBLE))return;var e=new Date,a;try{a=Pe(new Intl.DateTimeFormat(Me().locale,{hour:"numeric",minute:"2-digit",hour12:true,timeZone:ye}).format(e))}catch(e){a=""}var txt=ze(Me().ahora,{hora:a});if(txt!==_lastAhoraTxt){_lastAhoraTxt=txt;f.textContent=txt}var t=(e.getTime()-ae.base)/6e4;if(t>=ae.min&&t<=ae.max){d.hidden=false;d.style.setProperty("--ahora","calc(16px + (100% - 32px) * "+((t-ae.min)/(ae.max-ae.min)).toFixed(4)+")")}else d.hidden=true}function Ta(){while(m.firstChild)m.removeChild(m.firstChild);for(var e=Math.ceil(ae.min/60)*60;e<=ae.max;e+=60){var a=document.createElement("i");a.style.left=((e-ae.min)/(ae.max-ae.min)*100).toFixed(3)+"%";m.appendChild(a)}}function wa(){
  if(!r)return;
  var e=r.querySelector(".r-luz");
  var rFuera=document.getElementById("r-fuera");
  if(!e)return;
  var a=re,t=a.v;
  if(t[1]<.03||t[2]>-.03){
    e.style.opacity="0";
    return;
  }
  var o=1/t[1];
  var n=-t[0]*o,i=-t[2]*o;
  var l=Math.max(-2.2,Math.min(2.2,n*1.05-.2));
  var c=Math.max(.2,Math.min(1.9,i*.75));
  if(a.isNight && a.nightProgress > 0.1){
    e.style.opacity=String((.18+.14*a.nightProgress).toFixed(3));
    e.style.transform="matrix(1, 0, "+l.toFixed(3)+", "+c.toFixed(3)+", 0, 0)";
    var rects=e.querySelectorAll("rect");
    rects.forEach(function(rc){rc.setAttribute("fill","#B5D0F0")});
    if(rFuera){
      var stops=rFuera.querySelectorAll("stop");
      if(stops.length>=3){
        stops[0].setAttribute("stop-color","#182236");
        stops[1].setAttribute("stop-color","#0D1624");
        stops[2].setAttribute("stop-color","#060A12");
      }
    }
  } else {
    e.style.opacity=String((.35+.65*We(2,20,a.el)).toFixed(3));
    e.style.transform="matrix(1, 0, "+l.toFixed(3)+", "+c.toFixed(3)+", 0, 0)";
    if(rFuera){
      var stops=rFuera.querySelectorAll("stop");
      if(stops.length>=3){
        stops[0].setAttribute("stop-color","#FFF9EC");
        stops[1].setAttribute("stop-color","#F6E7CB");
        stops[2].setAttribute("stop-color","#D9C3A0");
      }
    }
  }
}function Ca(e){if(!he.llegada)return false;var a=Math.min(1,(e-he.t0)/1500);var t=1-Math.pow(1-a,3);he.y=.34*(1-t)*(1-t);he.alfa=Math.min(1,a*4);he.x=.7+1.1*(1-t);he.cabeza+=(he.giro-he.cabeza)*.2;var r=a>=1&&Math.abs(he.giro-he.cabeza)<.01;if(r)he.cabeza=he.giro;return!r}function Fa(e){he.llegada=true;he.t0=e?-1e6:performance.now();if(e){he.y=0;he.alfa=1;he.x=.7}se=true;La()}function Ma(){re=ba(te.actual);ga(false);if(X)xa();else wa()}function za(e){ne=0;var a=ie?Math.min(.05,(e-ie)/1e3):1/60;ie=e;var t=se;se=false;if(oe){var r=Math.max(0,Math.min(1,(performance.now()-oe.t0)/oe.dur));var o=r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2;te.actual=te.meta=oe.a+(oe.b-oe.a)*o;i.value=String(Math.round(te.actual/5)*5);t=true;if(r>=1){oe=null;te.actual=te.meta=i.valueAsNumber;if(X)Fa(false)}}else{var n=te.meta-te.actual;if(Math.abs(n)>.25){te.actual+=n*(1-Math.exp(-a*7));t=true}else if(n!==0){te.actual=te.meta;t=true}}var l=X&&Ca(performance.now());if(l)t=true;if(t)Ma();var c=le?e-le:16;le=e;if(t&&X&&c>20){ue=0;if(++ce>=30){ce=0;var nextQ=Q*0.85;if(nextQ<0.45){if(typeof applyContactSceneQuality==="function")applyContactSceneQuality("low",true);}else{Q=nextQ;if(Q<0.75&&window.__CONTACT_SCENE_QUALITY==="high"&&typeof notifyContactQuality==="function")notifyContactQuality("medium");da();}}}else if(t&&X&&c<16&&Q<1&&window.__CONTACT_SCENE_QUALITY==="high"&&++ue>90){ue=0;ce=0;Q=Math.min(1,Q/0.85);da()}if(oe||te.actual!==te.meta||l)La();else{ie=0;le=0}}function La(){if(ne||!fe||document.hidden||(typeof window.__CONTACT_PARENT_VISIBLE==="boolean"&&!window.__CONTACT_PARENT_VISIBLE))return;ne=window.requestAnimationFrame(za)}function Pa(e,a){if(typeof realtimeLightingTimer!=="undefined"&&realtimeLightingTimer){window.clearTimeout(realtimeLightingTimer);realtimeLightingTimer=null;}if(oe){oe=null;if(X&&!he.llegada)Fa(S)}var t=te.meta;te.meta=Math.max(ae.min,Math.min(ae.max,e));if(i){i.value=String(Math.round(te.meta/5)*5);}if(Math.floor(t/90)!==Math.floor(te.meta/90)&&!S)he.giro=he.giro>.5?0:1;if(a||S)te.actual=te.meta;se=true;La()}function Aa(e,a){var t=document.querySelector(e);if(t)t.setAttribute("content",a)}function Sa(a,t){A=a;var r=Me();e.setAttribute("lang",a);Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"),function(e){var a=e.getAttribute("data-i18n");if(a in r)e.textContent=r[a]});Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-attr]"),function(e){e.getAttribute("data-i18n-attr").split(",").forEach(function(a){var t=a.split(":");var o=(t[1]||"").trim();if(o in r)e.setAttribute(t[0].trim(),r[o])})});P.forEach(function(e){e.setAttribute("aria-pressed",e.getAttribute("data-lang")===a?"true":"false")});var o=Xe(Te.patio.precio);if(v)v.textContent=ze(r.precio,{precio:o});if(h)h.textContent=ze(r.notaCelosia,{n:De(be)});if(M)M.textContent=ze(r.reservaIntro,{hora:Se(we)});Array.prototype.forEach.call(document.querySelectorAll("[data-precio]"),function(e){e.textContent=ze(r.porNoche,{precio:Xe(Te[e.getAttribute("data-precio")].precio)})});Ya();_a();Ha();Ua();if(xe)Ga();Ea();Ra();ga(true);document.title=r.titulo;Aa('meta[name="description"]',ze(r.descripcion,{precio:o.replace(/ /g," ")}));Aa('meta[property="og:title"]',r.titulo);Aa('meta[property="og:description"]',r.ogDescripcion);if(t){try{window.localStorage.setItem("aa-lang",a)}catch(e){}}if(X)Ka()}function Ba(e){return new Date(e).toISOString().slice(0,10)}function Xa(e){var a=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e||"");if(!a)return null;var t=Date.UTC(+a[1],+a[2]-1,+a[3]);return isNaN(t)?null:t}function Da(e){return e===1?Me().noche1:ze(Me().noches,{n:e})}function qa(e){return e===1?Me().huesped1:ze(Me().huespedes,{n:e})}function Ia(){var e=b.querySelector('input[name="cuarto"]:checked');return e?e.value:""}function Ya(){var e=E.value||"2";while(E.firstChild)E.removeChild(E.firstChild);for(var a=1;a<=14;a++){var t=document.createElement("option");t.value=String(a);t.textContent=Da(a);E.appendChild(t)}E.value=e}function _a(){var e=Te[Ia()||"calle"].max;var a=Math.min(e,+(R.value||2));while(R.firstChild)R.removeChild(R.firstChild);for(var t=1;t<=e;t++){var r=document.createElement("option");r.value=String(t);r.textContent=qa(t);R.appendChild(r)}R.value=String(a)}function Wa(){var e=ae.hoyUTC+864e5;return{min:e,max:e+364*864e5}}function Ua(){var e=Ia(),a=Xa(g.value),t=Wa();var r=+E.value||1,o=Me();if(!e||a===null||a<t.min||a>t.max){C.textContent=o.resumenVacio;F.textContent="";return}C.textContent=ze(o.resumen,{noches:Da(r),llegada:Be(a,false),salida:Be(a+r*864e5,false)});F.textContent=ze(o.total,{total:Xe(Te[e].precio*r)})}function Ha(){var e=Me();document.getElementById("error-cuarto").textContent=pe.cuarto?e[pe.cuarto]:"";document.getElementById("error-llegada").textContent=pe.llegada?e[pe.llegada]:"";document.getElementById("error-nombre").textContent=pe.nombre?e[pe.nombre]:"";document.getElementById("error-correo").textContent=pe.correo?e[pe.correo]:"";y.setAttribute("aria-invalid",pe.cuarto?"true":"false");[[g,"llegada"],[T,"nombre"],[w,"correo"]].forEach(function(e){if(pe[e[1]])e[0].setAttribute("aria-invalid","true");else e[0].removeAttribute("aria-invalid")})}function Na(e){return/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)}function ja(e){var a=Xa(e),t=Wa();return a!==null&&a>=t.min&&a<=t.max}function ka(){pe.cuarto=Ia()?"":"errCuarto";pe.llegada=ja(g.value)?"":"errFecha";pe.nombre=T.value.trim().length>=2?"":"errNombre";pe.correo=Na(w.value.trim())?"":"errCorreo";Ha();if(pe.cuarto){b.querySelector('input[name="cuarto"]').focus();return null}if(pe.llegada){g.focus();return null}if(pe.nombre){T.focus();return null}if(pe.correo){w.focus();return null}return{cuarto:Ia(),llegada:Xa(g.value),noches:+E.value,nombre:T.value.trim().replace(/\s+/g," "),correo:w.value.trim()}}function Ga(){var e=Me();L.textContent=ze(e.listo,{nombre:xe.nombre,llegada:Be(xe.llegada,true),cuarto:e.nombresCuarto[xe.cuarto],noches:Da(xe.noches),total:Xe(Te[xe.cuarto].precio*xe.noches),correo:xe.correo})}ae=Ie();be=Ne();i.min=String(ae.min);i.max=String(ae.max);var defaultStartTime=getThemeDefaultTime();te.actual=te.meta=defaultStartTime;i.value=String(defaultStartTime);re=ba(te.actual);var Za=Wa();g.min=Ba(Za.min);g.max=Ba(Za.max);Sa(Le(),false);Ta();P.forEach(function(e){e.addEventListener("click",function(){var a=e.getAttribute("data-lang");if(a!==A)Sa(a,true)})});window.addEventListener("message",function(e){var a=e.data;if(a&&typeof a==="object"&&a.type==="aa-lang"&&(a.lang==="fr"||a.lang==="en"))Sa(a.lang,false)});var Oa=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null;S=!!(Oa&&Oa.matches);if(Oa){var Va=function(e){S=e.matches;if(S&&oe){oe=null;Pa(te.actual,true)}};if(Oa.addEventListener)Oa.addEventListener("change",Va);else if(Oa.addListener)Oa.addListener(Va)}var _raIntervalId=window.setInterval(Ra,3e4);i.addEventListener("input",function(){Pa(i.valueAsNumber,false)});a.addEventListener("pointerdown",function(e){if(e.button!==0)return;de={x:e.clientX,min:te.meta,id:e.pointerId};try{a.setPointerCapture(e.pointerId)}catch(e){}});a.addEventListener("pointermove",function(e){if(!de||e.pointerId!==de.id)return;var t=a.getBoundingClientRect();var r=de.min-(e.clientX-de.x)/Math.max(200,t.width*.8)*(ae.max-ae.min);r=Math.max(ae.min,Math.min(ae.max,r));i.value=String(Math.round(r/5)*5);Pa(r,false)});function Ja(e){if(de&&e.pointerId===de.id)de=null}a.addEventListener("pointerup",Ja);a.addEventListener("pointercancel",Ja);if(!p||!x||typeof x.showModal!=="function"){if(p)p.hidden=true}else{p.addEventListener("click",function(){if(!Ia()){var e=b.querySelector('input[value="calle"]');if(e)e.checked=true;_a();Ua()}x.showModal()});document.getElementById("reserva-cerrar").addEventListener("click",function(){x.close()});document.getElementById("listo-cerrar").addEventListener("click",function(){x.close()});x.addEventListener("click",function(e){if(e.target!==x)return;var a=x.getBoundingClientRect();if(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom)x.close()});document.getElementById("listo-otra").addEventListener("click",function(){xe=null;z.hidden=true;b.hidden=false;b.reset();Ya();_a();Ua();var e=b.querySelector('input[name="cuarto"]');if(e)e.focus()});b.addEventListener("submit",function(e){e.preventDefault();var a=ka();if(!a)return;xe=a;Ga();b.hidden=true;z.hidden=false;document.getElementById("listo-cerrar").focus()});b.addEventListener("change",function(e){var a=e.target&&e.target.name;if(a==="cuarto"){if(pe.cuarto){pe.cuarto="";Ha()}_a()}if(a==="llegada"&&pe.llegada&&ja(g.value)){pe.llegada="";Ha()}Ua()});g.addEventListener("input",Ua);[T,w].forEach(function(e){e.addEventListener("input",function(){var a=e===T?"nombre":"correo";if(!pe[a])return;var t=a==="nombre"?e.value.trim().length>=2:Na(e.value.trim());if(t){pe[a]="";Ha()}})})}function Ka(){window.clearTimeout(me);me=window.setTimeout(function(){if(!X||document.hidden||window.__CONTACT_PARENT_VISIBLE===false)return;da();if(!$){se=true;La()}},220)}t.addEventListener("webglcontextlost",function(e){e.preventDefault();oa();wa()});t.addEventListener("webglcontextrestored",function(){try{X=aa()}catch(e){X=false}if(!X)return;da();xa();e.classList.add("con-webgl")});
var realtimeLightingTimer = null;

function isDarkModeActive() {
  try {
    if (typeof window !== 'undefined' && window.parent && window.parent !== window) {
      var pDoc = window.parent.document;
      if (pDoc.body && (pDoc.body.classList.contains('dark') || pDoc.body.classList.contains('dark-theme'))) return true;
      if (pDoc.documentElement && (pDoc.documentElement.classList.contains('dark') || pDoc.documentElement.classList.contains('dark-theme'))) return true;
      if (pDoc.documentElement && pDoc.documentElement.getAttribute('data-theme') === 'dark') return true;
      if (window.parent.localStorage) {
        var pTheme = window.parent.localStorage.getItem('portfolio-theme') || window.parent.localStorage.getItem('theme');
        if (pTheme === 'dark') return true;
        if (pTheme === 'light') return false;
      }
    }
  } catch (err) {}

  try {
    if (document.body && (document.body.classList.contains('dark-theme') || document.body.classList.contains('dark') || document.body.classList.contains('dark-mode'))) return true;
    if (document.documentElement && (document.documentElement.classList.contains('dark-theme') || document.documentElement.classList.contains('dark'))) return true;
    if (document.documentElement && document.documentElement.getAttribute('data-theme') === 'dark') return true;
    if (typeof localStorage !== 'undefined') {
      var localTheme = localStorage.getItem('portfolio-theme') || localStorage.getItem('theme');
      if (localTheme === 'dark') return true;
      if (localTheme === 'light') return false;
    }
  } catch (err) {}

  if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return true;
  }
  return false;
}

function syncTheme() {
  var isDark = isDarkModeActive();
  if (document.body) {
    if (isDark) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }
  if (document.documentElement) {
    if (isDark) {
      document.documentElement.classList.add('dark-theme');
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark-theme');
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }
  return isDark;
}

function getThemeDefaultTime() {
  // Light Mode: 1:00 PM (13:00 = 780 min)
  // Dark Mode:  8:25 PM (20:25 = 1225 min)
  return syncTheme() ? (20 * 60 + 25) : (13 * 60);
}

function initNightAnimationSequence() {
  try {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
  } catch (err) {}
  window.scrollTo(0, 0);

  if (realtimeLightingTimer) {
    window.clearTimeout(realtimeLightingTimer);
    realtimeLightingTimer = null;
  }

  if (oe) {
    oe = null;
  }

  // Synchronize .dark-theme class with active theme
  var isDark = syncTheme();
  var defaultStartTime = isDark ? (20 * 60 + 25) : (13 * 60);

  te.actual = te.meta = defaultStartTime;
  if (i) {
    i.value = String(defaultStartTime);
  }
  re = ba(te.actual);

  // Instantly render lighting on load and flush GPU command buffer during idle pre-warm
  if (X) {
    he.llegada = true;
    he.t0 = -1e6;
    he.y = 0;
    he.alfa = 1;
    he.x = 0.7;
    he.cabeza = 0;
    se = false;
    var t0 = performance.now();
    xa();
    if (B && typeof B.flush === 'function') {
      B.flush();
    }
    var initRenderMs = performance.now() - t0;
    if (initRenderMs > 120) {
      applyContactSceneQuality('low', true);
    } else if (initRenderMs > 55 && window.__CONTACT_SCENE_QUALITY === 'high') {
      applyContactSceneQuality('medium', true);
    }
  } else {
    wa();
  }
  ga(true);
}

function resolveInitialContactQuality() {
  var paramQ = null;
  try {
    var sp = new URLSearchParams(window.location.search);
    var q = sp.get('quality');
    if (q === 'high' || q === 'medium' || q === 'low' || q === 'off') paramQ = q;
  } catch (err) {}

  var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  var saveData = !!(conn && conn.saveData);
  var weakCpu = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;
  var weakMem = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2;

  if (reduced || saveData || weakCpu || weakMem) return 'off';
  if (paramQ) return paramQ;
  if (window.innerWidth < 768) return 'medium';
  return 'high';
}

function notifyContactQuality(q) {
  window.__CONTACT_SCENE_QUALITY = q;
  try {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'contact-quality-change', quality: q }, '*');
    }
  } catch (err) {}
}

function applyContactSceneQuality(q, notifyParent) {
  window.__CONTACT_SCENE_QUALITY = q;
  if (notifyParent) notifyContactQuality(q);
  if (q === 'low' || q === 'off') {
    if (X) {
      oa();
      ta();
    }
    wa();
    ga(true);
    return;
  }
  if (q === 'medium') {
    Q = Math.min(Q, 0.7);
    if (X) {
      da();
      xa();
    }
  } else if (q === 'high') {
    Q = 1;
    if (X) {
      da();
      xa();
    }
  }
}

window.__CONTACT_PARENT_VISIBLE = true;
window.__CONTACT_SCENE_QUALITY = resolveInitialContactQuality();

function handleThemeChange() {
  var isDark = syncTheme();
  var newTime = isDark ? (20 * 60 + 25) : (13 * 60);
  if (document.hidden || window.__CONTACT_PARENT_VISIBLE === false) {
    te.actual = te.meta = newTime;
    if (i) i.value = String(Math.round(newTime / 5) * 5);
    re = ba(te.actual);
    se = true;
    ga(true);
    return;
  }
  Pa(newTime, true);
  ga(true);
}

window.initNightAnimationSequence = initNightAnimationSequence;
window.isDarkModeActive = isDarkModeActive;
window.syncTheme = syncTheme;
window.getThemeDefaultTime = getThemeDefaultTime;
window.setNightAnimationTime = Pa;

var _pThemeObs = null;
var _resizeObs = null;
var _interObs = null;
var _mmDark = null;
var _mmHandler = null;
var _isDisposed = false;

try {
  if (typeof window !== 'undefined' && window.parent && window.parent !== window) {
    var pDoc = window.parent.document;
    if (pDoc && typeof MutationObserver === 'function') {
      _pThemeObs = new MutationObserver(function() {
        if (!_isDisposed) handleThemeChange();
      });
      if (pDoc.documentElement) _pThemeObs.observe(pDoc.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });
      if (pDoc.body) _pThemeObs.observe(pDoc.body, { attributes: true, attributeFilter: ['class'] });
    }
  }
} catch(e) {}

if (typeof window !== 'undefined' && window.matchMedia) {
  _mmDark = window.matchMedia('(prefers-color-scheme: dark)');
  _mmHandler = function() {
    if (!_isDisposed) handleThemeChange();
  };
  if (_mmDark.addEventListener) _mmDark.addEventListener('change', _mmHandler);
  else if (_mmDark.addListener) _mmDark.addListener(_mmHandler);
}

function disposeContactScene() {
  if (_isDisposed) return;
  _isDisposed = true;
  if (_pThemeObs) {
    try { _pThemeObs.disconnect(); } catch (err) {}
    _pThemeObs = null;
  }
  if (_resizeObs) {
    try { _resizeObs.disconnect(); } catch (err) {}
    _resizeObs = null;
  }
  if (_interObs) {
    try { _interObs.disconnect(); } catch (err) {}
    _interObs = null;
  }
  if (_mmDark && _mmHandler) {
    try {
      if (_mmDark.removeEventListener) _mmDark.removeEventListener('change', _mmHandler);
      else if (_mmDark.removeListener) _mmDark.removeListener(_mmHandler);
    } catch (err) {}
    _mmDark = null;
    _mmHandler = null;
  }
  if (typeof _raIntervalId !== 'undefined' && _raIntervalId) {
    window.clearInterval(_raIntervalId);
    _raIntervalId = 0;
  }
  if (me) {
    window.clearTimeout(me);
    me = 0;
  }
  if (realtimeLightingTimer) {
    window.clearTimeout(realtimeLightingTimer);
    realtimeLightingTimer = null;
  }
  if (ne) {
    window.cancelAnimationFrame(ne);
    ne = 0;
  }
  window.removeEventListener('message', _onParentMessage);
  window.removeEventListener('resize', Ka);
  document.removeEventListener('visibilitychange', _onDocVisChange);
  if (_onIframeWheel) {
    window.removeEventListener('wheel', _onIframeWheel);
  }
  ta();
  if (B && !B.isContextLost()) {
    try {
      var loseExt = B.getExtension('WEBGL_lose_context');
      if (loseExt) loseExt.loseContext();
    } catch (err) {}
  }
  X = false;
}

function _onParentMessage(e) {
  if (_isDisposed) return;
  var a = e.data;
  if (!a || typeof a !== 'object') return;
  if (a.type === 'contact-dispose') {
    disposeContactScene();
    return;
  }
  if (a.type === 'portfolio-theme-change' || a.type === 'theme-change') {
    handleThemeChange();
  } else if (a.type === 'contact-visibility') {
    window.__CONTACT_PARENT_VISIBLE = !!a.visible;
    if (!window.__CONTACT_PARENT_VISIBLE) {
      if (ne) {
        window.cancelAnimationFrame(ne);
        ne = 0;
      }
      ie = 0;
      le = 0;
    } else {
      if (se || oe || te.actual !== te.meta) La();
      var scheduleClock = function() {
        if (!_isDisposed && window.__CONTACT_PARENT_VISIBLE && !document.hidden) Ra();
      };
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(scheduleClock, { timeout: 1800 });
      } else {
        window.setTimeout(scheduleClock, 1200);
      }
    }
  } else if (a.type === 'contact-quality' && (a.quality === 'high' || a.quality === 'medium' || a.quality === 'low' || a.quality === 'off')) {
    if (a.quality !== window.__CONTACT_SCENE_QUALITY) {
      applyContactSceneQuality(a.quality, false);
    }
  }
}

window.addEventListener('message', _onParentMessage);

// Passive wheel handoff to parent Lenis (never calls preventDefault on wheel)
var _onIframeWheel = null;
if (typeof window !== 'undefined' && window.parent && window.parent !== window) {
  _onIframeWheel = function(ev) {
    if (_isDisposed) return;
    try {
      window.parent.postMessage({
        type: 'contact-iframe-wheel',
        deltaY: ev.deltaY,
        deltaX: ev.deltaX,
        deltaMode: ev.deltaMode
      }, '*');
    } catch (err) {}
  };
  window.addEventListener('wheel', _onIframeWheel, { passive: true });
}

function _onDocVisChange() {
  if (_isDisposed) return;
  if (document.hidden) {
    if (ne) {
      window.cancelAnimationFrame(ne);
      ne = 0;
    }
    ie = 0;
  } else if (window.__CONTACT_PARENT_VISIBLE) {
    Ra();
    if (se || oe || te.actual !== te.meta) La();
  }
}

if (window.__CONTACT_SCENE_QUALITY === 'low' || window.__CONTACT_SCENE_QUALITY === 'off') {
  X = false;
  e.classList.remove('con-webgl');
  wa();
  initNightAnimationSequence();
} else {
  window.__CONTACT_BOOT_T0 = performance.now();
  if (window.__CONTACT_SCENE_QUALITY === 'medium') {
    Q = 0.7;
  }
  X = ra();
  if (X) {
    da();
    if (!X) {
      notifyContactQuality('off');
      wa();
      initNightAnimationSequence();
    } else {
      e.classList.add('con-webgl');
      initNightAnimationSequence();
    }
    if (typeof ResizeObserver === 'function') {
      _resizeObs = new ResizeObserver(Ka);
      _resizeObs.observe(a);
    }
    window.addEventListener('resize', Ka, { passive: true });
    if (typeof IntersectionObserver === 'function') {
      _interObs = new IntersectionObserver(function(entries) {
        fe = entries[0].isIntersecting;
        if (!fe && ne) {
          window.cancelAnimationFrame(ne);
          ne = 0;
          ie = 0;
        } else if (fe && window.__CONTACT_PARENT_VISIBLE && (se || oe || te.actual !== te.meta)) {
          La();
        }
      });
      _interObs.observe(a);
    }
    document.addEventListener('visibilitychange', _onDocVisChange);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(Ka);
  } else {
    notifyContactQuality('off');
    wa();
    initNightAnimationSequence();
  }
}
window.addEventListener('pagehide', disposeContactScene);
window.addEventListener('unload', disposeContactScene);
})();

