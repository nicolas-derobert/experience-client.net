/* Le client : un buste dessiné qui réagit à ce qu'il perçoit. Sert au visualiseur (outil-plaisir-ressenti.html) et aux trois visites en 3D. */
(()=>{
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const PEAU=[['#ecc6a8','#d3a284'],['#c48a63','#a56f4b'],['#8a573c','#6d4230']];
/* un client par lieu : p peau, ch cheveux, c coiffure, v vêtement et son ombre */
const GENS={chambre:{p:0,ch:'#5a3522',c:'court',v:'#7f8468',v2:'#62674d'},resto:{p:2,ch:'#241a16',c:'chignon',v:'#a8505a',v2:'#84394a'},boutique:{p:1,ch:'#2a1c16',c:'long',v:'#4c5a68',v2:'#37424d',m:1}};
const ht=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>{const x=ht(a),y=ht(b);return '#'+x.map((q,i)=>Math.round(q+(y[i]-q)*t).toString(16).padStart(2,'0')).join('')},f=x=>Math.round(x*10)/10;
/* position au repos. Épaules ep, tête tx ty tr, buste bx br ; chaque bras : coude (lex ley, rex rey), poignet (lx ly, rx ry), rotation de la main (lr, rr) ;
   sourcils bi bo by, yeux o h sq, regard gx gy, bouche mk mw mo mz mx ; puis les effets : jr joues, fr froid, ch chaleur, tb tremblement, bu buée, su sueur, on ondes, od odeur, gr grattage, et les objets tenus */
const Z={ep:0,tx:0,ty:0,tr:0,bx:0,br:0,lex:-102,ley:88,lx:-32,ly:140,lr:106,rex:102,rey:88,rx:32,ry:144,rr:-106,bi:0,bo:0,by:0,o:1,h:0,sq:0,gx:0,gy:0,mk:3,mw:15,mo:0,mz:0,mx:0,jr:.15,fr:0,ch:0,tb:0,bu:0,su:0,on:0,od:0,gr:0,cup:0,carte:0,colis:0,table:0,sac:0,os:0,sc:0};
const POSE={
froid:{lex:-92,ley:100,lx:16,ly:100,lr:86,rex:92,rey:104,rx:-34,ry:70,rr:-66,ep:17,ty:10,bi:6,bo:-1,o:.72,mk:-5,mw:12,mz:2.4,fr:1,tb:1,bu:1,jr:0},
chaud:{lex:-108,ley:78,lx:-40,ly:8,lr:48,rex:118,rey:66,rx:92,ry:-40,rr:-10,ep:-3,tr:-4,bi:4,o:.62,mk:-3,mw:12,mo:.42,ch:1,su:1,jr:0,os:1},
bruit:{lex:-120,ley:-2,lx:-74,ly:-84,lr:10,rex:120,rey:-2,rx:74,ry:-84,rr:-10,ep:7,bi:-7,by:-3,o:0,sq:1,mk:-7,mw:13,on:1,jr:.05},
eblouit:{rex:122,rey:-26,rx:78,ry:-134,rr:-82,bi:-6,by:-3,o:.25,sq:.5,mk:-5,mw:14,tr:4,ty:3,jr:.05},
sombre:{lex:-108,ley:92,lx:-52,ly:34,lr:24,rex:108,rey:92,rx:52,ry:34,rr:-24,ty:9,bi:-4,by:-2,o:.42,gy:4,mk:-4,mw:12,carte:1,jr:.05},
odeur:{rex:112,rey:58,rx:40,ry:-48,rr:-42,tr:-8,tx:-7,bi:-5,by:-2,o:.38,mk:-5,od:1,jr:0,ep:5},
gratte:{rex:124,rey:36,rx:70,ry:-18,rr:-44,tr:-9,tx:-4,bi:5,o:.66,mk:-7,mw:13,mx:3,gr:1,sc:1,jr:.1,ep:4},
colle:{rex:112,rey:88,rx:88,ry:12,rr:8,gx:5,gy:3,tr:5,bi:-4,bo:4,o:.8,mk:-8,mw:12,mx:-3,jr:.05},
bouge:{lex:-112,ley:74,lx:-62,ly:128,lr:142,rex:112,rey:74,rx:62,ry:128,rr:-142,gy:5,ty:4,bi:6,o:.9,mk:-5,mw:12,table:1,os:.6},
gout:{rex:116,rey:74,rx:56,ry:4,rr:-30,tr:6,tx:-3,bi:-5,by:-2,o:0,sq:1,mk:-6,mw:12,mz:1.8,cup:1,jr:.05},
pousse:{lex:-116,ley:80,lx:-50,ly:52,lr:-4,rex:116,rey:80,rx:50,ry:52,rr:4,br:5,ty:7,bi:-7,by:-3,o:.3,sq:.4,mk:-5,mw:13,ch:.55,su:.5,ep:10},
cache:{lex:-88,ley:96,lx:36,ly:46,lr:52,rex:88,rey:100,rx:-38,ry:42,rr:-52,ep:10,ty:5,gx:6,bi:5,o:.85,mk:-5,mw:12,jr:.7},
porte:{lex:-108,ley:84,lx:-56,ly:122,lr:96,rex:108,rey:84,rx:56,ry:122,rr:-96,ty:-4,tr:-5,bi:6,o:.95,gx:4,mk:-6,mw:12,colis:1},
plisse:{lex:-100,ley:90,lx:-34,ly:136,lr:104,rex:112,rey:86,rx:72,ry:6,rr:-20,ty:10,tr:5,bi:-4,by:-2,o:.34,gx:4,gy:3,mk:-3,mw:12,mx:-2,jr:.05},
cherche:{rex:106,rey:88,rx:38,ry:-20,rr:-30,tr:6,bi:3,bo:-2,o:.85,mk:-3,mw:12,mx:4,gx:-4,os:.4,jr:.1},
savoure:{rex:116,rey:74,rx:56,ry:2,rr:-30,cup:1},
montre:{rex:114,rey:84,rx:84,ry:6,rr:6,sac:1},
ravi:{rex:106,rey:96,rx:36,ry:64,rr:-64}};
const MAIN=(a,b,m)=>`<g transform="scale(${m} 1)"><path d="M-14 6C-18-10-18-22-16-34-15-47-12-56-7-56-3-59 3-59 6-56 12-56 15-46 16-34 18-20 17-8 14 6z" fill="${a}"/><path d="M13-2C24-9 28-21 26-31 24-38 17-36 16-28 16-22 14-16 9-12z" fill="${a}"/><path d="M-7-52C-8-44-8-37-7-31M1-55V-32M9-52C10-44 10-38 9-32M15-26C15-20 13-15 9-12" fill="none" stroke="${b}" stroke-width="1.7" stroke-linecap="round"/></g>`;
const Client=(hote,lieu='chambre',{vb='-130 -222 260 372',titre='Le client'}={})=>{
 const G=GENS[lieu],[p1,p2]=PEAU[G.p],lv=G.p===2?'#4e2226':'#8f3f42',tr=G.p===2?'#1d120d':G.ch;
 hote.innerHTML=`<svg viewBox="${vb}" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${titre}"><g class="k0">
<g class="kd">${G.c==='long'?`<path d="M-58-134C-64-214 64-214 58-134 62-84 70-44 60-6H-60C-70-44-62-84-58-134z" fill="${G.ch}"/>`:''}${G.c==='chignon'?`<circle cx="0" cy="-204" r="23" fill="${G.ch}"/>`:''}</g>
<path class="ktr" fill="${G.v}"/><path class="kom" fill="${G.v2}" opacity=".55"/>
<path class="kco" d="M-20-90V-36C-12-20 12-20 20-36V-90z" fill="${p2}"/><path class="kcl" fill="${G.v2}"/>${G.m?`<path d="M-31-33C-50-20-60-4-64 18L-42 22-46 34-1 104 46 34 42 22 64 18C60-4 50-20 31-33L0 62z" fill="${G.v2}"/><path d="M0 62V260M0 62L-31-33M0 62L31-33" fill="none" stroke="#28313a" stroke-width="2.4" opacity=".6"/><circle cx="14" cy="128" r="5.5" fill="#28313a"/><circle cx="14" cy="176" r="5.5" fill="#28313a"/><path d="M-4-16L-26 74-2 80 16-12z" fill="#96743f"/><path d="M-26 74l-3 12M-18 76l-3 12M-10 78l-3 12" stroke="#96743f" stroke-width="3" stroke-linecap="round"/><path d="M-40-52C-42-8 42-8 40-52 34-64 22-58 20-52 12-36-12-36-20-52-22-58-34-64-40-52z" fill="#b8935e"/><path d="M-33-44C-26-20 20-16 34-42M-24-50C-12-30 14-28 26-50" fill="none" stroke="#96743f" stroke-width="2.4" stroke-linecap="round"/>`:''}
<g class="kt"><ellipse class="kp" cx="-50" cy="-126" rx="9" ry="14"/><ellipse class="kp" cx="50" cy="-126" rx="9" ry="14"/><path class="kp" d="M-50-138C-50-200 50-200 50-138 50-98 30-66 0-66S-50-98-50-138z"/>
<ellipse class="kj" cx="-30" cy="-102" rx="12" ry="7.5"/><ellipse class="kj" cx="30" cy="-102" rx="12" ry="7.5"/>
<path class="kn" d="M2-124C4-114 8-107 6-103 4-100-2-100-5-101" fill="none" stroke="${p2}" stroke-width="3" stroke-linecap="round"/>
<g class="ky" fill="${tr}"><ellipse/><ellipse/></g><g class="kz" fill="none" stroke="${tr}" stroke-width="3.6" stroke-linecap="round"><path/><path/></g>
<g class="kb" fill="none" stroke="${G.p===2?'#140c09':mix(G.ch,'#1d120d',.35)}" stroke-width="4.6" stroke-linecap="round"><path/><path/></g>
<path class="kmo" fill="#6e2b30"/><path class="kdt" fill="#fffaf2"/><path class="km" fill="none" stroke="${lv}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
${G.c==='court'?`<path d="M-53-128C-62-212 64-214 54-128 53-142 50-152 43-162 18-152-12-156-34-172-46-160-52-146-53-128z" fill="${G.ch}"/>`:G.c==='long'?`<path d="M-55-112C-64-212 64-212 55-112 52-140 40-160 8-176-20-160-46-142-55-112z" fill="${G.ch}"/>`:`<path d="M-53-126C-60-208 60-208 53-126 50-148 34-164 0-166-34-164-50-148-53-126z" fill="${G.ch}"/><circle cx="-50" cy="-104" r="3.6" fill="#dcbb88"/><circle cx="50" cy="-104" r="3.6" fill="#dcbb88"/>`}
<g class="ksu" fill="#cfe6f2"><path d="M0 0c4 6 6 9 6 13a6 6 0 0 1-12 0c0-4 2-7 6-13z"/><path d="M0 0c4 6 6 9 6 13a6 6 0 0 1-12 0c0-4 2-7 6-13z"/><path d="M0 0c4 6 6 9 6 13a6 6 0 0 1-12 0c0-4 2-7 6-13z"/></g></g>
<g class="kcs"><path d="M-44 66V-36c16-10 32-10 44-2 12-8 28-8 44 2V66c-16-9-32-9-44-1-12-8-28-8-44 1z" fill="#f8f4ed"/><path d="M0-38V65" stroke="#d2c5b5" stroke-width="2"/><path d="M-34-18h24M-34-6h20M-34 6h24M-34 18h16M12-18h22M12-6h18M12 6h22M12 18h14" stroke="#b9a994" stroke-width="2.4"/></g>
<g class="kcl2"><rect x="-58" y="34" width="116" height="74" fill="#c9a877"/><path d="M-58 34h116M0 34v74" stroke="#a98757" stroke-width="3"/><rect x="-46" y="-14" width="86" height="48" fill="#f3ede4"/><path d="M-3-14v48M-46 10h86" stroke="#a8505a" stroke-width="5"/></g>
<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path class="kl0" stroke="${G.v2}" stroke-width="47"/><path class="kl" stroke="${G.v}" stroke-width="42"/><path class="klp" stroke="${G.v2}" stroke-width="2.4" opacity=".7"/></g><g class="kml">${MAIN(p1,p2,-1)}<rect x="-19" y="0" width="38" height="13" rx="5" fill="${G.v2}"/></g>
<g class="kcu">${lieu==='resto'?`<path d="M14 8L-14-34" stroke="#e6ddcf" stroke-width="5" stroke-linecap="round"/><ellipse cx="-19" cy="-41" rx="13" ry="8.5" transform="rotate(38 -19 -41)" fill="#e6ddcf"/><ellipse cx="-20" cy="-42" rx="9" ry="5" transform="rotate(38 -20 -42)" fill="#b9793d"/><g class="kva" fill="none" stroke="#f8f4ed" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M-34-48c-6-8 6-12 0-22"/><path d="M-46-44c-6-8 6-12 0-22"/></g>`:`<path d="M-26-22h46c0 30-8 42-23 42S-26 8-26-22z" fill="#f8f4ed"/><path d="M6-22h14c0 30-8 42-23 42 14-8 10-26 9-42z" fill="#d2c5b5"/><path d="M-26-14c-18-2-18 22 3 20" fill="none" stroke="#f8f4ed" stroke-width="5"/><g class="kva" fill="none" stroke="#f8f4ed" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M-12-32c-6-8 6-12 0-22"/><path d="M4-32c-6-8 6-12 0-22"/></g>`}</g>
<g class="ksa"><path d="M-16 6C-16-16 16-16 16 6" fill="none" stroke="#b8935e" stroke-width="3.6"/><path d="M-34 6h68l4 76h-76z" fill="#f8f4ed"/><path d="M14 6h20l4 76H18z" fill="#d2c5b5"/><circle cx="-4" cy="44" r="11" fill="none" stroke="#b8935e" stroke-width="2.6"/></g>
<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path class="kr0" stroke="${G.v2}" stroke-width="47"/><path class="kr" stroke="${G.v}" stroke-width="42"/><path class="krp" stroke="${G.v2}" stroke-width="2.4" opacity=".7"/></g><g class="kmr">${MAIN(p1,p2,1)}<rect x="-19" y="0" width="38" height="13" rx="5" fill="${G.v2}"/></g>
<g class="kgr" fill="none" stroke="#a8323c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M26-40l7-7 2 9 7-7"/><path d="M34-24l8-5 0 9 8-5"/></g>
</g>
<g class="kta"><path d="M-170 156h340v90h-340z" fill="#f8f4ed"/><path d="M-170 156h340" stroke="#d2c5b5" stroke-width="5"/><g class="kve"><path d="M-9 152v-34M-22 153h26" stroke="#e9f0f2" stroke-width="3.4" stroke-linecap="round"/><path d="M-26 84c0 24 6 34 17 34s17-10 17-34z" fill="#e9f0f2" opacity=".75"/><path d="M-25 96c2 15 7 22 16 22s14-7 16-22z" fill="#a8505a"/></g></g>
<g class="kfr" fill="none" stroke="#d5e6f0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M-122-8c-8 8 8 14 0 24s8 14 0 24"/><path d="M-106-34c-7 7 7 12 0 20s7 12 0 20" opacity=".7"/><path d="M122-8c8 8-8 14 0 24s-8 14 0 24"/><path d="M106-34c7 7-7 12 0 20s-7 12 0 20" opacity=".7"/></g>
<g class="kbu" fill="#eef5f9"><ellipse/><ellipse/><ellipse/></g>
<g class="kon" fill="none" stroke="#ffd99a" stroke-width="4.4" stroke-linecap="round">${[1,-1].map(s=>[0,1,2].map(i=>`<path d="M${s*(104+i*15)} ${-152-i*12}q${s*(11+i*4)} ${26+i*12} 0 ${52+i*24}"/>`).join('')).join('')}</g>
<g class="kod" fill="none" stroke="#c3c78c" stroke-width="5" stroke-linecap="round">${[[46,-10],[70,-34],[94,-6]].map(q=>`<path d="M${q[0]} ${q[1]}c-14-14 14-24 0-40s14-24 0-40"/>`).join('')}</g>
</svg>`;
 const $=c=>hote.querySelector('.'+c),$$=c=>[...hote.querySelectorAll('.'+c)];
 const e={k0:$('k0'),kd:$('kd'),ktr:$('ktr'),kom:$('kom'),kcl:$('kcl'),kco:$('kco'),kt:$('kt'),kp:$$('kp'),kj:$$('kj'),ky:[...$('ky').children],kz:[...$('kz').children],kb:[...$('kb').children],kmo:$('kmo'),kdt:$('kdt'),km:$('km'),ksu:[...$('ksu').children],kcs:$('kcs'),kcl2:$('kcl2'),kl0:$('kl0'),kl:$('kl'),klp:$('klp'),kr0:$('kr0'),kr:$('kr'),krp:$('krp'),ksa:$('ksa'),kcu:$('kcu'),kva:$('kva'),kml:$('kml'),kmr:$('kmr'),kgr:$('kgr'),kta:$('kta'),kve:$('kve'),kfr:$('kfr'),kbu:[...$('kbu').children],kon:[...$('kon').children],kod:[...$('kod').children]};
 const mains=[...e.kml.querySelectorAll('[fill="'+p1+'"]'),...e.kmr.querySelectorAll('[fill="'+p1+'"]')];
 const A=(n,k,v)=>n.setAttribute(k,v),op=(n,v)=>{const x=v<.02?'none':'';if(n.style.display!==x)n.style.display=x;if(!x)A(n,'opacity',f(v*10)/10)};
 const x={...Z};let but={...Z},geste='',force=0,humeur=.5,soupir=0,derniere=-1;
 /* l'humeur de 0 (très gêné) à 1 (ravi) règle le visage au repos */
 const base=m=>{const b={...Z},n=1-m;b.ep=9*n*n-4*m;b.bi=6*Math.max(0,1-m*1.8);b.bo=-2*n;b.by=m>.6?2*(m-.6):0;b.mk=m<.5?-9+m*24:3+(m-.5)*24;b.mw=14+8*m;b.mo=Math.max(0,(m-.72)/.28);b.h=Math.max(0,Math.min(1,(m-.86)/.1));b.jr=.05+.6*m*m;b.ty=7+4*n-2*m;b.tr=m>.7?(m-.7)*12:0;b.gy=m<.35?3:0;return b};
 const EF=['tb','bu','fr','ch','su','on','od','gr','sc'],OB=['cup','carte','colis','table','sac'];
 const viser=()=>{const m=Math.min(1,humeur+(soupir>0?.35:0)),b=base(m),q=soupir>0?null:POSE[geste];if(q){const w=Math.min(1,.2+force*1.15),doux=geste==='savoure'||geste==='montre'||geste==='ravi';for(const k in q)b[k]=OB.includes(k)?(w>.35?1:0):EF.includes(k)?q[k]*Math.min(1,force*1.1):b[k]+(q[k]-b[k])*w;if(!doux){if(!('h' in q))b.h=0;if(!('mo' in q))b.mo*=1-w}}if(soupir>0){b.ep=-6;b.h=1;b.mk=Math.max(b.mk,8)}but=b};
 const dessine=t=>{const v=x,w=calme?0:1,va=.55+.45*Math.sin(t*2.5),tb=v.tb*w*va,T1=tb*3.1*Math.sin(t*61),T2=tb*2.4*Math.sin(t*67+1),T3=tb*1.6*Math.sin(t*53+2),res=Math.sin(t*(1.5+v.ep*.03))*w,S=Math.sin(t*3.2)*w;
  const bouge=v.table*Math.sin(t*3.4)*w;A(e.k0,'transform',`translate(${f(v.bx+T1*.5)} ${f(-res*1.1)}) rotate(${f(v.br+(v.br?Math.sin(t*9)*.5*w:0)-bouge*.9)} 0 200)`);
  const ep=v.ep+T3+res*1.2;A(e.ktr,'d',`M-24-38C-30 ${f(-31-ep*.4)}-62 ${f(-27-ep)}-84 ${f(-9-ep)}-104 ${f(5-ep)}-109 40-107 260H107C109 40 104 ${f(5-ep)} 84 ${f(-9-ep)} 62 ${f(-27-ep)} 30 ${f(-31-ep*.4)} 24-38z`);
  A(e.kom,'d',`M58 60C64 120 62 190 58 260H107C109 120 108 60 104 30 92 30 70 34 58 60z`);A(e.kcl,'d',`M-27-40C-18-18 18-18 27-40L33 ${f(-31-ep*.3)}C20-3-20-3-33 ${f(-31-ep*.3)}z`);
  const tete=`translate(${f(v.tx+T2+(v.os&&v.table?-bouge*2:0))} ${f(v.ty-res*.7)}) rotate(${f(v.tr+T2*.25)} 0 -70)`;A(e.kt,'transform',tete);A(e.kd,'transform',tete);
  const pe=mix(mix(p1,'#b9c0cc',.34*v.fr),'#e0735a',.34*v.ch);for(const n of e.kp)A(n,'fill',pe);for(const n of mains)A(n,'fill',pe);A(e.kco,'fill',mix(mix(p2,'#8f98a8',.3*v.fr),'#c9573f',.3*v.ch));
  const jo=v.fr>.3?'#8d5f78':v.ch>.3?'#c9402f':'#e0705f';for(const n of e.kj){A(n,'fill',jo);A(n,'opacity',f(Math.min(.62,v.jr*.7+v.fr*.34+v.ch*.5)*10)/10)}
  const cl=calme?1:(t%4.3<.13?.1:1),o=Math.max(0,v.o*cl),arc=Math.max(v.h,v.sq,o<.16?1:0),ouv=arc>.55?0:o,go=v.gx+(v.os&&v.carte<.5&&geste==='cherche'?Math.sin(t*1.7)*7*w:0);
  [-19,19].forEach((X,i)=>{const s=i?1:-1;A(e.ky[i],'cx',f(X+go*.7));A(e.ky[i],'cy',f(-127+v.gy*.6));A(e.ky[i],'rx',4.9);A(e.ky[i],'ry',f(Math.max(.4,6.4*ouv)));e.ky[i].style.display=ouv?'':'none';
   const c=v.h>=v.sq?-9*Math.max(.35,v.h):0;A(e.kz[i],'d',ouv?`M${X-9} ${f(-127-6.6*ouv-1)}Q${X} ${f(-131-7*ouv)} ${X+9} ${f(-127-6.6*ouv-1)}`:v.sq>v.h?(i?'M28-133L11-127L28-121':'M-28-133L-11-127L-28-121'):`M${X-10}-124Q${X} ${f(-124+c*1.7)} ${X+10}-124`);e.kz[i].style.opacity=ouv>.8?0:1;
   const yb=-147-v.by*1.4,inn=-v.bi,out=-v.bo;A(e.kb[i],'d',`M${f(X-s*12)} ${f(yb+inn)}Q${X} ${f(yb-5+(inn+out)*.5)} ${f(X+s*13)} ${f(yb+out+1.5)}`)});
  const M=-86,my=v.mx*.35,W=v.mw,K=v.mk;if(v.mz>.3){let d='';for(let i=0;i<=8;i++){const q=i/8*2-1;d+=(i?'L':'M')+f(q*W+v.mx)+' '+f(M-K*.5*(q*q)+K*.25+(i%2?1:-1)*v.mz*(calme?1:.6+.5*Math.sin(t*47+i)))}A(e.km,'d',d)}else A(e.km,'d',`M${f(-W+v.mx)} ${f(M-K*.42-my)}Q${f(v.mx)} ${f(M+K*.95)} ${f(W+v.mx)} ${f(M-K*.42+my)}`);
  const mo=v.mo;op(e.kmo,mo>.05?1:0);op(e.kdt,mo>.25&&K>4?1:0);e.km.style.opacity=mo>.3?0:1;if(mo>.05){const y0=f(M-K*.42);A(e.kmo,'d',K>2?`M${-W} ${y0}Q0 ${f(M+K*.3)} ${W} ${y0}Q${f(W*.7)} ${f(M+K*.5+mo*9)} 0 ${f(M+K*.5+mo*10)}T${-W} ${y0}z`:`M${f(-W*.6)} ${M}Q0 ${f(M-9*mo)} ${f(W*.6)} ${M}Q0 ${f(M+17*mo)} ${f(-W*.6)} ${M}z`);A(e.kdt,'d',`M${f(-W*.82)} ${f(M-K*.36)}Q0 ${f(M+K*.3)} ${f(W*.82)} ${f(M-K*.36)}Q0 ${f(M+K*.3+mo*8)} ${f(-W*.82)} ${f(M-K*.36)}z`)}
  /* bras : épaule, coude, poignet */
  const fl=v.os&&v.ch>.2?S*1:0,fr=v.tb>.05?Math.sin(t*5)*9*w*v.tb:0,gr=v.sc*Math.sin(t*15)*5*w;
  const b1={ex:v.lex+T1*.3,ey:v.ley-ep*.6,x:v.lx+T1*.4,y:v.ly+T3-ep*.5},b2={ex:v.rex+T2*.3,ey:v.rey-ep*.6,x:v.rx+T2*.4-fr*.35+fl*5-gr*.5,y:v.ry+T3-ep*.5-fr+gr};
  for(const [a,b,c,pl,g,rot,sx] of [[b1,e.kl,e.kl0,e.klp,e.kml,v.lr,-82],[b2,e.kr,e.kr0,e.krp,e.kmr,v.rr+Math.sin(t*9)*w*20*(v.os*v.ch),82]]){const sy=18-ep,k=.44;
   const A0=[a.ex+(sx-a.ex)*k,a.ey+(sy-a.ey)*k],A3=[a.ex+(a.x-a.ex)*k,a.ey+(a.y-a.ey)*k],d=`M${sx} ${f(sy)}L${f(A0[0])} ${f(A0[1])}Q${f(a.ex)} ${f(a.ey)} ${f(A3[0])} ${f(A3[1])}L${f(a.x)} ${f(a.y)}`;A(b,'d',d);
   A(c,'d',`M${f((sx*.35+A0[0]*.65))} ${f(sy*.35+A0[1]*.65)}L${f(A0[0])} ${f(A0[1])}Q${f(a.ex)} ${f(a.ey)} ${f(A3[0])} ${f(A3[1])}L${f(a.x)} ${f(a.y)}`);
   const s1=sx<0?1:-1,ux=a.x-a.ex,uy=a.y-a.ey,ul=Math.hypot(ux,uy)||1;A(pl,'d',`M${f(a.ex+s1*6)} ${f(a.ey-16)}q${s1*7} 8 ${s1*3} 18M${f(a.ex+ux*.3+s1*2)} ${f(a.ey+uy*.3-12)}q${s1*6} 6 ${s1*3} 14`);
   A(g,'transform',`translate(${f(a.x)} ${f(a.y)}) rotate(${f(rot)})`)}
  /* objets */
  op(e.kcs,v.carte);A(e.kcs,'transform',`translate(0 ${f(4+(1-v.carte)*40)})`);op(e.kcl2,v.colis);op(e.kcu,v.cup);if(v.cup>.02)A(e.kcu,'transform',`translate(${f(b2.x-34)} ${f(b2.y-44)})`);op(e.kva,v.h>.4?.7:0);op(e.ksa,v.sac);if(v.sac>.02)A(e.ksa,'transform',`translate(${f(b2.x-2)} ${f(b2.y-44)})`);
  op(e.kta,v.table);if(v.table>.02){A(e.kta,'transform',`rotate(${f(bouge*2.2)} 0 190)`);A(e.kve,'transform',`translate(${f(bouge*4)} 0)`)}op(e.kgr,v.gr*(calme?1:.55+.45*Math.sin(t*15)));
  /* effets */
  e.ksu.forEach((n,i)=>{const c=calme?.4:(t*.34+i*.37)%1;op(n,v.su*Math.sin(Math.PI*c));A(n,'transform',`translate(${[-41,40,-26][i]} ${f([-150,-142,-166][i]+c*46)}) scale(.9)`)});
  op(e.kfr,v.tb*(calme?1:.45+.4*va));A(e.kfr,'transform',`translate(0 ${f(T3*1.4)})`);
  e.kbu.forEach((n,i)=>{const c=calme?.35+i*.2:(t*.42+i*.33)%1;op(n,v.bu*.62*Math.sin(Math.PI*c));A(n,'cx',f(16+c*78));A(n,'cy',f(-84-c*30));A(n,'rx',f(7+c*22));A(n,'ry',f(5+c*13))});
  e.kon.forEach((n,i)=>{const c=calme?.5:(t*1.5-(i%3)*.28+9)%1;op(n,v.on*(.25+.75*Math.sin(Math.PI*c)))});
  e.kod.forEach((n,i)=>{op(n,v.od*(calme?.8:.5+.4*Math.sin(t*1.6+i)));A(n,'transform',`translate(${f(calme?0:Math.sin(t*1.1+i*2)*4)} ${f(calme?0:-((t*7+i*9)%18)+9)})`)})};
 const moi={etat(o){if('humeur' in o)humeur=o.humeur;if('geste' in o)geste=o.geste||'';if('force' in o)force=o.force;else if('geste' in o)force=1;if('soupir' in o)soupir=o.soupir;if(o.titre)hote.firstChild.setAttribute('aria-label',o.titre);viser();if(calme||o.net){Object.assign(x,but);dessine(2.2)}},
  pas(dt,t){if(soupir>0){soupir-=dt;if(soupir<=0)viser()}const k=1-Math.exp(-dt*5.2);let d=0;for(const n in x){const q=but[n]-x[n];if(Math.abs(q)>.004){x[n]+=q*k;d=1}else x[n]=but[n]}const vif=d||x.tb>.02||x.os||x.sc||x.on>.02||x.od>.02||x.su>.02||x.table>.02||x.bu>.02;if(vif||t-derniere>.1){derniere=t;dessine(t)}},
  x,dessine,hote,visible:true};
 moi.etat({humeur,net:1});{const i=TOUS.findIndex(c=>c.hote===hote);if(i>=0)TOUS.splice(i,1)}TOUS.push(moi);new IntersectionObserver(r=>{moi.visible=r[0].isIntersecting;lance()}).observe(hote);lance();return moi};
/* une seule boucle, à 30 images par seconde */
const TOUS=[];let av=0,en=false;const lance=()=>{if(!en&&!calme&&!document.hidden&&TOUS.some(c=>c.visible)){en=true;av=performance.now();requestAnimationFrame(tic)}};
const tic=t=>{if(document.hidden||!TOUS.some(c=>c.visible)){en=false;return}if(t-av>=30){const dt=Math.min(.12,(t-av)/1000);av=t;for(const c of TOUS)if(c.visible)c.pas(dt,t/1000)}requestAnimationFrame(tic)};
document.addEventListener('visibilitychange',lance);
window.Client=Client;window.Client.poses=Object.keys(POSE);
})();
