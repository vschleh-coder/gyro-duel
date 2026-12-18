/* Gyro Duel scenes: painted standoff backdrops and characters as SVG.
   scene(kind, pfx)      -> full backdrop + character, viewBox 0 0 400 600
   figure(kind, pfx, vb) -> character only (for menus)
   Each character has an .idle-arm and an .aim-arm (weapon pointed straight at the viewer),
   a .muzzle flash and a .bolt that flies out of the screen at TIP[kind]. */
(function(){
const TIP={cowboy:[210,298],wizard:[206,293],alien:[210,305],knight:[208,300]};
const BOLT={cowboy:['#ffffff','#ffe27a','#ff8a00'],wizard:['#fff6d0','#f2c14e','#7b3cff'],alien:['#f2fff0','#7dff6a','#0bbf6a'],knight:['#ffffff','#cfe6ff','#5b8cff']};

function rng(seed){let s=seed;return()=>(s=(s*16807)%2147483647)/2147483647}
function stars(n,seed,maxY,cls){const r=rng(seed);let o='';for(let i=0;i<n;i++){const x=(r()*400).toFixed(1),y=(r()*maxY).toFixed(1),rad=(r()*1.4+.3).toFixed(2);
  o+=`<circle class="${cls}" style="animation-delay:${(r()*3).toFixed(2)}s" cx="${x}" cy="${y}" r="${rad}" fill="#fff" opacity="${(r()*.6+.3).toFixed(2)}"/>`}return o}
const lin=(id,stops,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('')}</linearGradient>`;
const rad=(id,stops,cx=.5,cy=.5,r=.5)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('')}</radialGradient>`;

function fx(kind,p){
  const [x,y]=TIP[kind]||TIP.knight;
  return `<g class="muzzle" transform="translate(${x} ${y})"><path d="M0-46L9-12 44-20 14 2 34 34 2 14-14 44-10 8-46 4-10-8-30-36-2-12Z" fill="url(#${p}-bolt)"/><circle r="12" fill="#fff"/></g>
  <circle class="bolt" cx="${x}" cy="${y}" r="9" fill="url(#${p}-bolt)"/>`;
}

/* ---------- backdrops ---------- */
const BG={
cowboy:p=>`<defs>${lin(p+'-sky',[[0,'#1f0b26'],[.38,'#7a1f2b'],[.62,'#d9532a'],[.76,'#ffb24d']])}
  ${rad(p+'-sun',[[0,'#fff6d6'],[.25,'#ffe08a'],[.5,'#ff9a3c',.55],[1,'#ff6a00',0]])}
  ${lin(p+'-ground',[[0,'#c8692f'],[.35,'#8a4220'],[1,'#3c1a0c']])}</defs>
  <rect width="400" height="600" fill="url(#${p}-sky)"/>
  <circle cx="200" cy="300" r="230" fill="url(#${p}-sun)"/><circle cx="200" cy="300" r="74" fill="#ffeab0"/>
  <path d="M0 418 L30 392 L70 392 L84 370 L132 370 L146 398 L170 404 L184 386 L228 386 L240 404 L300 400 L314 362 L366 362 L380 396 L400 400 V460 H0Z" fill="#6e2330" opacity=".85"/>
  <path d="M0 440 Q100 424 200 436 T400 434 V470 H0Z" fill="#4a1622"/>
  <rect y="452" width="400" height="148" fill="url(#${p}-ground)"/>
  <path d="M40 520 l30 6 18-8 M300 500 l26 8 20-4 M150 585 l40-6 30 8" stroke="#2a1008" stroke-width="2" fill="none" opacity=".5"/>
  <g fill="#1c0b0a"><path d="M-6 300 H70 V286 H92 V300 H104 V470 H-6Z"/><rect x="10" y="340" width="22" height="24" fill="#ffae4a" opacity=".8"/><rect x="58" y="340" width="22" height="24" fill="#ffae4a" opacity=".55"/>
  <rect x="26" y="400" width="40" height="70"/><rect x="0" y="388" width="110" height="5"/><rect x="18" y="308" width="64" height="18" fill="#3a1a12"/></g>
  <g fill="#1c0b0a"><path d="M346 470 V380 q0-12 10-12 t10 12 V470Z"/><path d="M346 420 h-14 q-8 0-8-8 v-24 q0-6 6-6 t6 6 v18 h10Z"/><path d="M366 410 h12 v-30 q0-6 6-6 t6 6 v30 q0 10-10 10 h-14Z"/></g>
  <g class="tumble"><g transform="translate(-60 548)"><circle r="16" fill="none" stroke="#5b3416" stroke-width="2"/><path d="M-12-6 Q0 14 12-6 M-8 10 Q0-16 10 10 M-14 2 H14 M-4-14 Q6 0 -2 14" stroke="#5b3416" stroke-width="1.6" fill="none"/></g></g>
  <g class="dust" fill="#ffd9a0">${[30,90,150,240,310,360].map((x,i)=>`<circle cx="${x}" cy="${470+i*17%90}" r="${1.2+i%3}" opacity=".35" style="animation-delay:${i*.6}s"/>`).join('')}</g>`,
wizard:p=>`<defs>${rad(p+'-sky',[[0,'#3a2378'],[.6,'#150c3a'],[1,'#05031a']],.6,.25,.9)}
  ${rad(p+'-moon',[[0,'#fffbe9'],[.5,'#efe6c4'],[1,'#c9bd94']],.4,.4,.6)}
  ${rad(p+'-mglow',[[0,'#d9ccff',.5],[1,'#d9ccff',0]])}
  ${lin(p+'-ground',[[0,'#2a2450'],[1,'#0c0a1e']])}
  ${rad(p+'-ring',[[.6,'#f2c14e',0],[.85,'#f2c14e',.55],[1,'#f2c14e',0]])}</defs>
  <rect width="400" height="600" fill="url(#${p}-sky)"/>${stars(70,7,380,'tw')}
  <circle cx="300" cy="140" r="140" fill="url(#${p}-mglow)"/><circle cx="300" cy="140" r="58" fill="url(#${p}-moon)"/>
  <g fill="#c9bd94" opacity=".55"><circle cx="284" cy="128" r="9"/><circle cx="318" cy="158" r="6"/><circle cx="306" cy="116" r="4"/></g>
  <g fill="#0b0820"><path d="M0 470 V300 l14-40 14 40 V340 h30 V280 l18-56 18 56 V470Z"/><path d="M300 470 V320 h24 V250 l20-60 20 60 V310 h20 V270 l12-34 12 34 V470Z"/></g>
  <g fill="#ffd36e"><rect x="72" y="300" width="6" height="12"/><rect x="340" y="262" width="6" height="12" opacity=".7"/><rect x="18" y="330" width="5" height="10" opacity=".6"/></g>
  <path d="M0 470 Q120 452 200 466 T400 462 V600 H0Z" fill="url(#${p}-ground)"/>
  <ellipse cx="200" cy="568" rx="150" ry="30" fill="url(#${p}-ring)"/>
  <ellipse class="runes" cx="200" cy="568" rx="132" ry="24" fill="none" stroke="#f2c14e" stroke-width="2" stroke-dasharray="3 9 14 6" opacity=".85"/>
  <ellipse class="runes rev" cx="200" cy="568" rx="104" ry="18" fill="none" stroke="#b79bff" stroke-width="1.5" stroke-dasharray="10 6 2 6" opacity=".8"/>
  <g class="fog" fill="#cfc4ff" opacity=".09"><ellipse cx="80" cy="500" rx="160" ry="22"/><ellipse cx="320" cy="530" rx="180" ry="20"/></g>`,
alien:p=>`<defs>${lin(p+'-sky',[[0,'#030913'],[.5,'#0d3344'],[.78,'#2b7a6a']])}
  ${lin(p+'-planet',[[0,'#ff7ad1'],[.5,'#9b5cff'],[1,'#2a1a66']],1,1)}
  ${lin(p+'-ground',[[0,'#3a3f52'],[1,'#0d0f16']])}
  ${lin(p+'-beam',[[0,'#9dffb0',.55],[1,'#9dffb0',0]])}
  ${rad(p+'-ufo',[[0,'#e8f0ff'],[1,'#6f7a96']],.4,.3,.8)}</defs>
  <rect width="400" height="600" fill="url(#${p}-sky)"/>${stars(90,3,420,'tw')}
  <circle cx="86" cy="150" r="66" fill="url(#${p}-planet)"/>
  <ellipse cx="86" cy="150" rx="118" ry="20" fill="none" stroke="#ffc38a" stroke-width="5" opacity=".7" transform="rotate(-18 86 150)"/>
  <path d="M20 150 a66 66 0 0 0 132 0" fill="none" stroke="#2a1a66" stroke-width="0" />
  <circle cx="330" cy="80" r="14" fill="#c9d6e8"/><circle cx="364" cy="120" r="7" fill="#9fb0c8"/>
  <path class="beam" d="M290 244 L250 470 H360 L320 244Z" fill="url(#${p}-beam)"/>
  <g class="ufo"><ellipse cx="305" cy="236" rx="58" ry="14" fill="url(#${p}-ufo)"/><path d="M276 232 Q305 192 334 232Z" fill="#9dffb0" opacity=".8"/>
  ${[262,284,305,326,348].map((x,i)=>`<circle class="tw" style="animation-delay:${i*.3}s" cx="${x}" cy="${240+(i%2)}" r="3" fill="#7dff6a"/>`).join('')}</g>
  <path d="M0 450 Q90 434 170 446 T400 440 V600 H0Z" fill="url(#${p}-ground)"/>
  <g fill="#0c0e15" opacity=".7"><ellipse cx="70" cy="500" rx="40" ry="8"/><ellipse cx="340" cy="530" rx="50" ry="10"/><ellipse cx="160" cy="590" rx="36" ry="7"/></g>
  <g fill="none" stroke="#5a6278" stroke-width="2" opacity=".6"><path d="M32 497 q38-10 76 0"/><path d="M292 526 q48-12 96 0"/></g>`,
knight:p=>`<defs>${lin(p+'-sky',[[0,'#141b33'],[.6,'#4a3a66'],[1,'#c46a5a']])}${lin(p+'-ground',[[0,'#3a3546'],[1,'#121018']])}</defs>
  <rect width="400" height="600" fill="url(#${p}-sky)"/>${stars(40,11,250,'tw')}
  <g fill="#120f1c"><path d="M0 470 V330 h20 v-20 h14 v20 h20 v-20 h14 v20 h20 V470Z"/><path d="M290 470 V300 h18 v-18 h14 v18 h18 v-18 h14 v18 h18 v-18 h14 V470Z"/></g>
  <path d="M0 466 Q200 448 400 466 V600 H0Z" fill="url(#${p}-ground)"/>`
};

/* ---------- characters ---------- */
const CH={
cowboy:p=>`<defs>${lin(p+'-coat',[[0,'#8a5c34'],[1,'#3e2612']],1,0)}${lin(p+'-skin',[[0,'#e7b089'],[1,'#a86a45']])}
  ${lin(p+'-hat',[[0,'#6a4424'],[1,'#2a170a']])}${lin(p+'-steel',[[0,'#9aa3b5'],[.5,'#4c5262'],[1,'#22252e']],1,1)}
  ${lin(p+'-denim',[[0,'#3c4a66'],[1,'#1c2333']])}${lin(p+'-gold',[[0,'#ffe9a8'],[1,'#b88a2a']],1,1)}</defs>
  <ellipse cx="200" cy="574" rx="120" ry="14" fill="#000" opacity=".45"/>
  <path d="M160 420 L150 560 L186 560 L197 432Z M203 432 L214 560 L250 560 L240 420Z" fill="url(#${p}-denim)"/>
  <path d="M144 548 h44 l2 24 h-50Z M212 548 h44 l4 24 h-50Z" fill="#2a160b"/><path d="M144 552 h44 M212 552 h44" stroke="#8a5a2a" stroke-width="2"/>
  <path d="M168 255 L232 255 L238 432 L162 432Z" fill="#33241a"/><path d="M184 255 L200 292 L216 255Z" fill="#d9c3a0"/>
  <g fill="#c9a24a"><circle cx="200" cy="320" r="2.2"/><circle cx="200" cy="350" r="2.2"/><circle cx="200" cy="380" r="2.2"/></g>
  <path d="M150 250 Q118 380 106 528 L170 516 L186 300Z" fill="url(#${p}-coat)"/><path d="M250 250 Q282 380 294 528 L230 516 L214 300Z" fill="url(#${p}-coat)"/>
  <path d="M150 250 Q118 380 106 528 M250 250 Q282 380 294 528" stroke="#ffb066" stroke-width="2.5" fill="none" opacity=".7"/>
  <rect x="160" y="420" width="80" height="14" fill="#24150b"/><rect x="191" y="418" width="18" height="18" rx="2" fill="url(#${p}-gold)"/>
  <path d="M244 428 h20 l-3 52 h-14Z" fill="#4a2a12"/><path d="M248 410 q8-4 12 0 l2 20 h-14Z" fill="#7a4a22"/>
  <path d="M150 256 Q134 330 138 400 L162 402 Q164 330 174 272Z" fill="url(#${p}-coat)"/><ellipse cx="150" cy="410" rx="13" ry="15" fill="url(#${p}-skin)"/>
  <g class="idle-arm"><path d="M250 256 Q270 330 266 398 L242 400 Q238 330 226 272Z" fill="url(#${p}-coat)"/>
    <path d="M244 400 q8 22 22 2 M250 404 l-2 16 M256 405 l0 17 M262 403 l3 15" stroke="#a86a45" stroke-width="5" stroke-linecap="round" fill="url(#${p}-skin)"/></g>
  <g class="aim-arm"><path d="M246 258 Q262 290 240 326 L204 334 Q196 300 220 270Z" fill="url(#${p}-coat)"/>
    <rect x="188" y="300" width="44" height="34" rx="8" fill="url(#${p}-steel)"/>
    <circle cx="210" cy="316" r="17" fill="url(#${p}-steel)" stroke="#15171d" stroke-width="2"/>
    ${[0,60,120,180,240,300].map(a=>`<circle cx="${(210+10*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(316+10*Math.sin(a*Math.PI/180)).toFixed(1)}" r="3.4" fill="#0b0c10"/>`).join('')}
    <circle cx="210" cy="298" r="10" fill="#3a3f4c" stroke="#9aa3b5" stroke-width="1.5"/><circle cx="210" cy="298" r="5.5" fill="#000"/>
    <ellipse cx="212" cy="342" rx="26" ry="16" fill="url(#${p}-skin)"/><path d="M192 338 q20 8 40 0" stroke="#8a5235" stroke-width="2" fill="none"/></g>
  <rect x="188" y="224" width="24" height="34" fill="url(#${p}-skin)"/><path d="M178 244 L222 244 L200 278Z" fill="#9e2a22"/><path d="M186 248 h28" stroke="#ffd0a0" stroke-dasharray="2 4" stroke-width="2"/>
  <ellipse cx="200" cy="204" rx="30" ry="36" fill="url(#${p}-skin)"/>
  <path d="M172 210 Q174 238 200 242 Q226 238 228 210 Q214 226 200 226 Q186 226 172 210Z" fill="#3a2418" opacity=".35"/>
  <path d="M170 176 H230 V200 Q200 208 170 200Z" fill="#000" opacity=".5"/>
  <path d="M180 196 q8-5 15 0 M205 196 q8-5 15 0" stroke="#120a06" stroke-width="3" stroke-linecap="round"/>
  <circle cx="188" cy="195" r="1.3" fill="#ffe7b0"/><circle cx="213" cy="195" r="1.3" fill="#ffe7b0"/>
  <path d="M182 222 Q200 212 218 222 Q210 229 200 224 Q190 229 182 222Z" fill="#3b2414"/>
  <path d="M120 176 Q132 188 200 190 Q268 188 280 176 Q270 164 200 166 Q130 164 120 176Z" fill="url(#${p}-hat)"/>
  <path d="M160 172 Q156 128 176 120 Q200 132 224 120 Q244 128 240 172Z" fill="url(#${p}-hat)"/><path d="M161 160 Q200 168 239 160 L240 170 Q200 178 160 170Z" fill="#1a0e06"/>
  <path d="M176 120 Q200 132 224 120 M124 175 Q200 160 276 175" stroke="#ffb066" stroke-width="2" fill="none" opacity=".75"/>`,
wizard:p=>`<defs>${lin(p+'-robe',[[0,'#5d3cc9'],[.5,'#3a2392'],[1,'#170c45']],1,1)}${lin(p+'-skin',[[0,'#f0d2b6'],[1,'#c4977a']])}
  ${lin(p+'-beard',[[0,'#fbf8f0'],[1,'#a9a294']])}${lin(p+'-hat',[[0,'#4a2fae'],[1,'#140a3c']],1,1)}${lin(p+'-staff',[[0,'#7a4e2a'],[1,'#3a220f']],1,0)}
  ${rad(p+'-glow',[[0,'#fff6c8'],[.4,'#f2c14e',.9],[1,'#f2c14e',0]])}</defs>
  <ellipse cx="200" cy="574" rx="120" ry="12" fill="#000" opacity=".5"/>
  <rect x="121" y="140" width="9" height="432" rx="4" fill="url(#${p}-staff)"/>
  <circle cx="125" cy="130" r="34" fill="url(#${p}-glow)" class="pulse"/><path d="M125 112 l9 18 -9 16 -9-16Z" fill="#bfe8ff" stroke="#fff" stroke-width="1"/>
  <path d="M155 250 Q118 420 104 570 L296 570 Q282 420 245 250Z" fill="url(#${p}-robe)"/>
  <path d="M190 260 L180 570 M210 260 L220 570" stroke="#f2c14e" stroke-width="3" opacity=".85"/>
  <path d="M155 250 Q118 420 104 570 M245 250 Q282 420 296 570" stroke="#b79bff" stroke-width="2" fill="none" opacity=".55"/>
  <g fill="#f2c14e" opacity=".9">${[[140,470],[262,430],[150,380],[250,520],[230,350]].map(([x,y])=>`<path transform="translate(${x} ${y}) scale(.7)" d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2Z"/>`).join('')}</g>
  <path d="M160 254 Q120 320 112 382 L150 394 Q160 330 176 276Z" fill="url(#${p}-robe)"/><ellipse cx="128" cy="382" rx="12" ry="14" fill="url(#${p}-skin)"/>
  <g class="idle-arm"><path d="M240 254 Q272 330 278 392 L244 400 Q240 330 224 276Z" fill="url(#${p}-robe)"/>
    <path d="M262 396 L288 474" stroke="#4a2c14" stroke-width="5" stroke-linecap="round"/><circle cx="289" cy="477" r="6" fill="url(#${p}-glow)"/>
    <ellipse cx="262" cy="396" rx="12" ry="13" fill="url(#${p}-skin)"/></g>
  <g class="aim-arm"><path d="M238 256 Q262 290 246 330 L196 340 Q190 300 214 268Z" fill="url(#${p}-robe)"/>
    <ellipse cx="218" cy="330" rx="34" ry="24" fill="#120836"/><ellipse cx="218" cy="330" rx="34" ry="24" fill="none" stroke="#f2c14e" stroke-width="3"/>
    <ellipse cx="212" cy="318" rx="15" ry="13" fill="url(#${p}-skin)"/>
    <path d="M212 318 L206 296" stroke="#4a2c14" stroke-width="6" stroke-linecap="round"/><circle cx="206" cy="293" r="16" fill="url(#${p}-glow)" class="pulse"/></g>
  <path d="M182 230 L218 230 L214 262 L186 262Z" fill="url(#${p}-skin)"/>
  <ellipse cx="200" cy="200" rx="26" ry="31" fill="url(#${p}-skin)"/>
  <path d="M182 186 q8-6 16-1 M202 185 q8-5 16 1" stroke="#f4f1ea" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="190" cy="196" rx="4" ry="2.6" fill="#f2c14e"/><ellipse cx="210" cy="196" rx="4" ry="2.6" fill="#f2c14e"/>
  <circle cx="190" cy="196" r="8" fill="url(#${p}-glow)" opacity=".6"/><circle cx="210" cy="196" r="8" fill="url(#${p}-glow)" opacity=".6"/>
  <path d="M174 206 Q166 286 186 362 Q200 378 214 362 Q234 286 226 206 Q214 232 200 228 Q186 232 174 206Z" fill="url(#${p}-beard)"/>
  <path d="M186 240 q4 50 8 100 M200 236 v120 M214 240 q-4 50 -8 100" stroke="#8f887a" stroke-width="1.2" fill="none" opacity=".7"/>
  <path d="M182 216 Q200 206 218 216 Q210 224 200 219 Q190 224 182 216Z" fill="#e6e1d6"/>
  <ellipse cx="200" cy="176" rx="72" ry="13" fill="url(#${p}-hat)"/>
  <path d="M150 178 Q174 122 188 74 Q202 30 244 18 Q216 50 214 92 Q222 140 250 178Z" fill="url(#${p}-hat)"/>
  <path d="M152 170 Q200 182 248 170 L250 160 Q200 172 156 160Z" fill="#f2c14e"/>
  <g fill="#f2c14e"><path transform="translate(198 118)" d="M0-7 2-2 7 0 2 2 0 7-2 2-7 0-2-2Z"/><path transform="translate(214 78) scale(.6)" d="M0-7 2-2 7 0 2 2 0 7-2 2-7 0-2-2Z"/><path d="M176 146 a9 9 0 1 0 10 -12 a7 7 0 1 1 -10 12Z"/></g>`,
alien:p=>`<defs>${rad(p+'-skin',[[0,'#c6f0b8'],[.6,'#7fb57a'],[1,'#3d6a48']],.45,.35,.75)}${lin(p+'-suit',[[0,'#4a5268'],[1,'#161a24']],1,1)}
  ${lin(p+'-eye',[[0,'#1b2430'],[1,'#000']],0,1)}${lin(p+'-metal',[[0,'#eef2fa'],[.5,'#8d97ad'],[1,'#3b4256']],1,1)}
  ${rad(p+'-glow',[[0,'#eaffe4'],[.4,'#7dff6a',.9],[1,'#7dff6a',0]])}</defs>
  <ellipse cx="200" cy="574" rx="100" ry="12" fill="#000" opacity=".5"/>
  <path d="M182 430 L174 560 L196 560 L198 440Z M202 440 L204 560 L226 560 L218 430Z" fill="url(#${p}-suit)"/>
  <path d="M168 552 h32 l2 20 h-38Z M200 552 h32 l4 20 h-38Z" fill="#0b0d12"/>
  <path d="M172 268 Q166 360 176 436 L224 436 Q234 360 228 268 Q200 258 172 268Z" fill="url(#${p}-suit)"/>
  <path d="M180 280 L186 430 M220 280 L214 430 M176 330 H224" stroke="#7dff6a" stroke-width="2" opacity=".85"/>
  <circle cx="200" cy="300" r="10" fill="url(#${p}-glow)" class="pulse"/><circle cx="200" cy="300" r="4" fill="#eaffe4"/>
  <path d="M172 272 Q148 340 150 410 L164 412 Q168 342 184 286Z" fill="url(#${p}-suit)"/>
  <path d="M152 410 q-4 18 -2 26 M157 412 q0 18 2 28 M162 410 q4 16 8 22" stroke="#7fb57a" stroke-width="4" stroke-linecap="round"/>
  <g class="idle-arm"><path d="M228 272 Q252 340 250 410 L236 412 Q232 342 216 286Z" fill="url(#${p}-suit)"/>
    <path d="M236 410 h26 v10 h-8 l-4 22 h-10 l-2-22 h-2Z" fill="url(#${p}-metal)"/><circle cx="246" cy="444" r="5" fill="url(#${p}-glow)" class="pulse"/>
    <ellipse cx="243" cy="412" rx="9" ry="8" fill="#7fb57a"/></g>
  <g class="aim-arm"><path d="M226 274 Q244 300 232 334 L200 340 Q194 304 212 280Z" fill="url(#${p}-suit)"/>
    <rect x="194" y="306" width="32" height="30" rx="6" fill="url(#${p}-metal)"/>
    <circle cx="210" cy="305" r="19" fill="url(#${p}-metal)" stroke="#2a3040" stroke-width="2"/><circle cx="210" cy="305" r="13" fill="none" stroke="#3b4256" stroke-width="3"/>
    <circle cx="210" cy="305" r="16" fill="url(#${p}-glow)" class="pulse"/><circle cx="210" cy="305" r="5" fill="#eaffe4"/>
    <ellipse cx="212" cy="340" rx="18" ry="11" fill="#7fb57a"/></g>
  <path d="M194 236 L206 236 L208 272 L192 272Z" fill="#6aa06a"/>
  <path d="M200 86 C258 86 272 148 262 190 C252 232 224 252 200 254 C176 252 148 232 138 190 C128 148 142 86 200 86Z" fill="url(#${p}-skin)"/>
  <path d="M200 86 C258 86 272 148 262 190" stroke="#d8ffcc" stroke-width="2" fill="none" opacity=".6"/>
  <path d="M152 166 Q172 146 196 180 Q186 200 168 194 Q150 186 152 166Z" fill="url(#${p}-eye)"/>
  <path d="M248 166 Q228 146 204 180 Q214 200 232 194 Q250 186 248 166Z" fill="url(#${p}-eye)"/>
  <ellipse cx="166" cy="168" rx="6" ry="3.5" fill="#fff" opacity=".75" transform="rotate(30 166 168)"/><ellipse cx="234" cy="168" rx="6" ry="3.5" fill="#fff" opacity=".75" transform="rotate(-30 234 168)"/>
  <ellipse cx="160" cy="178" rx="9" ry="5" fill="#7dff6a" opacity=".25" transform="rotate(30 160 178)"/><ellipse cx="240" cy="178" rx="9" ry="5" fill="#7dff6a" opacity=".25" transform="rotate(-30 240 178)"/>
  <path d="M196 214 l-2 4 M204 214 l2 4" stroke="#2c4a34" stroke-width="2" stroke-linecap="round"/><path d="M192 232 q8 3 16 0" stroke="#2c4a34" stroke-width="2" fill="none"/>`,
knight:p=>`<defs>${lin(p+'-steel',[[0,'#e6ebf2'],[.5,'#8a93a6'],[1,'#2e3340']],1,1)}${lin(p+'-cape',[[0,'#8a1d2a'],[1,'#3a0a12']])}</defs>
  <ellipse cx="200" cy="574" rx="110" ry="12" fill="#000" opacity=".5"/>
  <path d="M150 250 Q120 420 110 566 L290 566 Q280 420 250 250Z" fill="url(#${p}-cape)"/>
  <path d="M170 256 L230 256 L236 440 L164 440Z" fill="url(#${p}-steel)"/><path d="M164 440 L160 566 H190 L198 450Z M202 450 L210 566 H240 L236 440Z" fill="url(#${p}-steel)"/>
  <path d="M120 300 h60 v70 q-30 40 -60 0Z" fill="#24325a" stroke="url(#${p}-steel)" stroke-width="4"/><path d="M150 310 v70 M126 336 h48" stroke="#ffb347" stroke-width="5"/>
  <g class="idle-arm"><path d="M230 258 Q254 330 250 400 L232 402 Q228 330 216 272Z" fill="url(#${p}-steel)"/><path d="M242 398 L272 540" stroke="#e6ebf2" stroke-width="7" stroke-linecap="round"/><path d="M230 404 h26" stroke="#6b4423" stroke-width="6"/></g>
  <g class="aim-arm"><path d="M228 260 Q250 292 236 328 L200 336 Q194 300 214 272Z" fill="url(#${p}-steel)"/>
    <rect x="182" y="318" width="52" height="8" rx="3" fill="#6b4423"/><path d="M208 296 l8 14 -8 12 -8-12Z" fill="#f4f7fb" stroke="#8a93a6"/><circle cx="208" cy="300" r="3" fill="#fff"/>
    <ellipse cx="208" cy="334" rx="16" ry="10" fill="url(#${p}-steel)"/></g>
  <path d="M168 150 Q168 112 200 110 Q232 112 232 150 L234 240 Q200 256 166 240Z" fill="url(#${p}-steel)"/>
  <rect x="172" y="176" width="56" height="8" rx="3" fill="#0d0f14"/><circle cx="188" cy="180" r="2.5" fill="#ffb347"/><circle cx="212" cy="180" r="2.5" fill="#ffb347"/>
  <path d="M200 110 Q214 86 236 92 Q220 100 212 114Z" fill="#ffb347"/>`
};

function defsBolt(kind,p){const c=BOLT[kind]||BOLT.knight;return `<defs><radialGradient id="${p}-bolt"><stop offset="0" stop-color="${c[0]}"/><stop offset=".45" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}" stop-opacity="0"/></radialGradient></defs>`}
function k(kind){return CH[kind]?kind:'knight'}

window.Scenes={
  TIP,
  scene(kind,p){kind=k(kind);return `<svg class="scn" viewBox="0 0 400 600" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${kind} standoff">
    ${defsBolt(kind,p)}<g class="world">${BG[kind](p)}<g class="char">${CH[kind](p)}${fx(kind,p)}</g>
    <path class="myshot" d="M200 640 L200 300" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>
    <circle class="hitspark" cx="200" cy="300" r="20" fill="#fff"/></g></svg>`},
  figure(kind,p,vb='90 10 220 580'){kind=k(kind);return `<svg viewBox="${vb}" role="img" aria-label="${kind}">${defsBolt(kind,p)}<g class="char">${CH[kind](p)}</g></svg>`},
  crack(kind){kind=k(kind);
    if(kind==='cowboy')return `<svg viewBox="-100 -100 200 200"><circle r="9" fill="#000"/><circle r="14" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>
      <path d="M0 0 L-80-60 M0 0 L70-80 M0 0 L95 10 M0 0 L40 90 M0 0 L-60 75 M0 0 L-95 5 M-40-30 L-30-55 M35-40 L60-30 M50 5 L60 30 M20 45 L-5 60 M-30 38 L-50 30" stroke="#fff" stroke-width="2.2" fill="none" opacity=".9"/>
      <circle r="38" fill="none" stroke="#fff" stroke-width="1.4" stroke-dasharray="14 9" opacity=".7"/><circle r="66" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="20 14" opacity=".5"/></svg>`;
    if(kind==='alien')return `<svg viewBox="-100 -100 200 200"><circle r="60" fill="#0bbf6a" opacity=".25"/><circle r="34" fill="#102018" opacity=".85"/><circle r="22" fill="#7dff6a" opacity=".55"/>
      <path d="M0-34 L6-80 M24-24 L64-62 M34 0 L90 8 M22 26 L58 70 M-6 34 L-12 88 M-26 22 L-70 56 M-34-4 L-88-14 M-22-26 L-60-70" stroke="#7dff6a" stroke-width="3" stroke-linecap="round" opacity=".8"/></svg>`;
    if(kind==='wizard')return `<svg viewBox="-100 -100 200 200"><circle r="70" fill="#7b3cff" opacity=".25"/><circle r="52" fill="none" stroke="#f2c14e" stroke-width="3"/><circle r="40" fill="none" stroke="#f2c14e" stroke-width="1.5" stroke-dasharray="4 6"/>
      <path d="M0-52 L45 26 L-45 26Z M0 52 L-45-26 L45-26Z" fill="none" stroke="#f2c14e" stroke-width="2"/><path d="M0 0 L-90-50 M0 0 L85-55 M0 0 L20 95 M0 0 L-70 70 M0 0 L95 40" stroke="#e9dcff" stroke-width="1.6" opacity=".8"/></svg>`;
    return `<svg viewBox="-100 -100 200 200"><path d="M-90-90 L90 90 M-70-95 L95 70" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/></svg>`;
  }
};
})();
