/* Les métiers : on retire quelqu'un de l'équipe, le client réagit. Le client est dessiné par client.js, les boutons viennent de textes-metiers.cjs */
(()=>{
if(!window.Client)return;
const H=['','extrêmement désagréable','très désagréable','désagréable','assez désagréable','','','','','extrêmement agréable'],nb=s=>s.replace(/ ([:;?!»%])/g,'\u00a0$1'),PL={chambre:'savoure',resto:'savoure',boutique:'montre'};
for(const d of document.querySelectorAll('.equipe')){
 const q=s=>d.querySelector(s),l=d.dataset.l,il=l==='chambre'?'Il':'Elle',bs=[...d.querySelectorAll('.eqb button')],dit=q('.pld'),etat=q('.plt1'),pts=[...d.querySelectorAll('.ple i')],tous=q('[data-x]'),cl=Client(q('.plc'),l,{titre:''}),abs=[];
 /* une seule absence suffit à gâcher le moment ; chaque absence de plus retire encore un point */
 const montre=retour=>{const n=abs.length,N=n?Math.max(1,5-n):9,b=abs[n-1],t=b?b.dataset.t:il+' se sent bien : toute l’équipe est là.';
  for(const x of bs)x.setAttribute('aria-pressed',abs.includes(x));tous.disabled=!n;dit.textContent=nb(t);
  etat.innerHTML=nb(`Plaisir<span> ressenti</span> : <b>${N} sur 9</b>, ${H[N]}`);pts.forEach((e,i)=>{e.classList.toggle('la',i+1===N);e.classList.toggle('fait',i+1<N)});
  cl.etat({humeur:(N-1)/8,geste:b?b.dataset.g:PL[l],force:1,soupir:retour?1.8:0,titre:nb(t+' Plaisir ressenti : '+N+' sur 9.')})};
 d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b===tous){abs.length=0;montre(1);bs[0].focus({preventScroll:true});return}const i=abs.indexOf(b);if(i<0)abs.push(b);else abs.splice(i,1);montre(i>=0)});
 montre()}
})();
/* Qui fait quoi chez vous : des prénoms à glisser sur les fonctions de la page. Tout reste dans le navigateur. */
(()=>{
const E=window.EC,z=document.getElementById('chez');if(!E||!z)return;
const {esc,ICO,PGN}=E,u=document.querySelector('.equipe').dataset.l,L=[...document.querySelectorAll('.metiers>li')].map(l=>({n:l.querySelector('h3').textContent,r:l.querySelector('dd').textContent})),
 S=[...document.querySelectorAll('.qui thead th')].slice(1).map(t=>t.textContent),Q=[...document.querySelectorAll('.qui tbody tr')].map(r=>[...r.querySelectorAll('td')].map(t=>!!t.querySelector('.p2'))),
 mem=E.memo('ec-equipe-'+u+'-v1'),un=s=>s.charAt(0).toLowerCase()+s.slice(1),maj=s=>s.charAt(0).toUpperCase()+s.slice(1),liste=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' et '+l[l.length-1],
 net=v=>{v=E.vO(v);const p=(Array.isArray(v.p)?v.p:[]).slice(0,20).map(x=>E.vT(x,24).trim()||'Sans nom');return{p,f:L.map((_,j)=>[...new Set((Array.isArray(v.f)&&Array.isArray(v.f[j])?v.f[j]:[]).map(x=>E.vE(x,0,99)).filter(x=>x!==''&&x<p.length))])}},
 bil=v=>({vide:L.filter((_,j)=>!v.f[j].length).map(x=>x.n),charge:v.p.map((n,i)=>({n,i,k:v.f.filter(f=>f.includes(i)).length})).sort((a,b)=>b.k-a.k),sens:S.map((t,c)=>({t,ok:L.some((_,j)=>Q[j][c]),q:[...new Set(L.flatMap((_,j)=>Q[j][c]?v.f[j]:[]))].map(i=>v.p[i])})).filter(x=>x.ok)});
let s=net(mem.lis()),avant=null;
z.innerHTML=`<div class="tool"><div class="stack"><form class="adf"><label for="chp">Une personne de l’équipe<input id="chp" maxlength="24" autocomplete="off" placeholder="Par exemple : Camille"></label><button>Ajouter</button></form><div class="pers"></div><div class="fonc"></div><div class="bar"><button type="button" data-x="ex">Charger un exemple</button><button type="button" data-x="vide"></button><button type="button" data-x="copie">Copier la répartition</button></div></div><aside class="res colle"><div class="stack" id="chr" aria-live="polite"></div></aside></div>`;
const q=x=>z.querySelector(x),F=q('form'),I=q('#chp');
const montre=()=>{const n=s.p.length,b=bil(s);mem.garde(s);
 q('.pers').innerHTML=s.p.map((p,i)=>`<div class="cc pst" data-c="${i}"><button type="button" class="pgn" tabindex="-1" aria-hidden="true">${PGN}</button><p>${esc(p)}</p><button type="button" class="ic" data-hp="${i}" title="Retirer" aria-label="Retirer ${esc(p)} de l’équipe">${ICO.s}</button></div>`).join('');
 q('.fonc').innerHTML=L.map((x,j)=>{const libre=s.p.map((p,i)=>({p,i})).filter(o=>!s.f[j].includes(o.i));return `<section class="cz" data-z="${j}" aria-label="${x.n}"><h4>${x.n}</h4>${s.f[j].map(i=>`<p class="tag">${esc(s.p[i])}<button type="button" class="ic" data-ho="${i}" data-hf="${j}" title="Enlever" aria-label="Enlever ${esc(s.p[i])} : ${x.n}">${ICO.s}</button></p>`).join('')||`<p class="small soft">${n?'Personne pour l’instant':'Ajoutez d’abord un prénom'}</p>`}${libre.length?`<select data-hs="${j}" aria-label="Ajouter une personne : ${x.n}"><option value="">Ajouter quelqu’un</option>${libre.map(o=>`<option value="${o.i}">${esc(o.p)}</option>`).join('')}</select>`:''}</section>`}).join('');
 const c=b.charge[0];q('#chr').innerHTML=!n?'<h3>Votre équipe</h3><p>Écrivez un premier prénom, puis glissez-le sur une fonction.</p>':(b.vide.length===L.length?'<h3>À vous de jouer</h3><p>Glissez un prénom sur une fonction, ou choisissez-le dans un menu.</p>':b.vide.length?`<h3>${b.vide.length>1?b.vide.length+' fonctions sans personne':'Une fonction sans personne'}</h3><p>${maj(liste(b.vide.map(un)))}. Désignez quelqu’un, même pour une heure par semaine.</p>`:'<h3>Chaque fonction a quelqu’un</h3><p>Vérifiez que chacun le sait, et qui le remplace.</p>')+(n>1&&c.k>3?`<p><b>${esc(c.n)}</b> tient ${c.k} fonctions sur ${L.length}. Voyez laquelle confier à une autre personne.</p>`:'')+(b.vide.length<L.length?`<h3>Qui veille sur chaque sens ?</h3><ul class="vei">${b.sens.map(x=>`<li><b>${x.t} :</b> ${x.q.length?esc(liste(x.q)):'personne pour l’instant'}</li>`).join('')}</ul>`:'');
 q('[data-x=vide]').textContent=avant?'Rétablir':'Tout vider';q('[data-x=vide]').disabled=!avant&&!n;q('[data-x=copie]').disabled=!n};
const fait=(f,c)=>{avant=null;f();montre();const e=c&&q(c);if(e)e.focus({preventScroll:true})},met=(i,j)=>{if(s.f[j].includes(i))return;fait(()=>s.f[j].push(i),`[data-hf="${j}"][data-ho="${i}"]`)};
E.ranger(z,{carte:'.cc',noms:L.map(x=>maj(x.n.replace(/^(La |Le |Les |L’)/,'').replace(/ et (le |la |les |l’)/,' et '))),fait:(c,j)=>met(+c,+j)});
F.onsubmit=e=>{e.preventDefault();const v=E.vT(I.value,24).trim();if(v&&s.p.length<20)fait(()=>s.p.push(v));I.value='';I.focus({preventScroll:true})};
z.addEventListener('change',e=>{const j=e.target.dataset.hs;if(j!==undefined&&e.target.value!=='')met(+e.target.value,+j)});
z.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.hp!==undefined){const i=+d.hp;fait(()=>{s.p.splice(i,1);s.f=s.f.map(f=>f.filter(x=>x!==i).map(x=>x>i?x-1:x))},'#chp')}
 else if(d.hf!==undefined)fait(()=>{s.f[d.hf]=s.f[d.hf].filter(x=>x!==+d.ho)},`[data-hs="${d.hf}"]`);
 else if(d.x==='ex'||d.x==='vide'){const a=s;if(d.x==='vide'&&avant)s=avant,avant=null;else{s=net(d.x==='ex'?{p:['Camille','Inès','Paul'],f:L.map((_,j)=>j===5?[]:[j%3])}:{});avant=a.p.length?a:null}montre();b.focus({preventScroll:true})}
 else if(d.x==='copie')E.copier(b,'Qui fait quoi\n'+L.map((x,j)=>x.n+' : '+(s.f[j].map(i=>s.p[i]).join(', ')||'personne')).join('\n'))});
montre();
E.outil('equipe-'+u,z,{t:'Qui fait quoi '+{chambre:'à l’hôtel',resto:'au restaurant',boutique:'à la boutique'}[u],f:'qui-fait-quoi',g:'Garder cette répartition',n:'Nom de cette répartition',ex:'Par exemple : haute saison',ici:'Répartition affichée',vc:'Répartition',vt:'Comparer vos répartitions',
 lis:()=>s,net,met:v=>{s=v;avant=null;montre()},mes:v=>{const b=bil(v),c=b.charge[0];return[['Personnes',v.p.length],['Fonctions sans personne',b.vide.length],['La personne qui en tient le plus',c&&c.k?`${c.n} (${c.k})`:'–']]},mat:v=>L.map((x,j)=>[x.n,v.f[j].map(i=>v.p[i]).join(', ')||'Personne']),
 doc:v=>{const b=bil(v);return{i:b.vide.length?`Sans personne pour l’instant : ${liste(b.vide.map(un))}.`:'Chaque fonction a quelqu’un. Vérifiez que chacun le sait, et qui le remplace.',b:[['t',{x:'Fonctions',c:['Fonction','Qui','Son rôle'],w:[26,30,44],g:0,r:L.map((x,j)=>[x.n,v.f[j].map(i=>v.p[i]).join(', '),x.r]),X:{c:['Fonction','Qui','Son rôle'],w:[26,30,44],k:['Remplaçant','Jour ou heure'],r:L.map((x,j)=>[x.n,v.f[j].map(i=>v.p[i]).join(', '),x.r])}}],...(v.p.length?[['t',{x:'Personnes',c:['Personne','Ses fonctions'],w:[30,70],g:0,r:v.p.map((p,i)=>[p,maj(L.filter((_,j)=>v.f[j].includes(i)).map(x=>un(x.n)).join(', '))])}]]:[]),['t',{x:'Sens',c:['Sens','Qui y veille'],w:[30,70],g:0,r:b.sens.map(x=>[x.t,x.q.join(', ')])}]]}}});
})();
