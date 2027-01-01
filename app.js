'use strict';
{
const $=i=>document.getElementById(i),$$=s=>[...document.querySelectorAll(s)],E=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const m2=n=>n.toFixed(2).replace('.',',')+'\u00a0₼',hm=t=>String(t/60|0).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
const dayOf=k=>{const d=new Date();d.setDate(d.getDate()+(S?.off||0)+k);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()},today=()=>dayOf(0),tmrw=()=>dayOf(1),nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const low=s=>String(s).toLocaleLowerCase('az'),sum=a=>a.reduce((x,y)=>x+y,0),ic=p=>`<svg class="i" viewBox="0 0 24 24"><path d="${p}"/></svg>`;
const I={x:ic('M6 6l12 12M18 6 6 18'),heart:ic('M12 20S3 14.500 3 8.500A4.700 4.700 0 0 1 12 7a4.700 4.700 0 0 1 9 1.500C21 14.500 12 20 12 20z'),star:ic('m12 3 2.700 5.900 6.300.700-4.700 4.300 1.300 6.300L12 17l-5.600 3.200 1.300-6.300L3 9.600l6.300-.700z'),go:ic('m9 5 7 7-7 7'),loc:ic('M12 3v3M12 18v3M3 12h3M18 12h3M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z')};
const OPEN=1020,END=1320,FEE=.15,TICK=14;
const TH=['#ffcf33','#ffb3d1','#a9d4ff','#b4eda0','#d6c4ff','#ff9466','#7fe0d2','#e9e7e0','#ffc0a6','#cfe56b','#9cc0ff','#f2b0e6'];
const CAT={corek:'Çörək',sirin:'Şirniyyat',kafe:'Kofe şop',hazir:'Hazır yemək',sushi:'Suşi',pizza:'Pizza',salat:'Sendviç, salat',doner:'Tantuni',yemek:'Xəmir işi',meyve:'Meyvə'};
const RAY=['Binəqədi','Nəsimi','Nərimanov','Nizami','Sabunçu','Səbail','Suraxanı','Xətai','Xəzər','Yasamal'],ALG=['buğda','süd','yumurta','qoz-fındıq','küncüt','balıq'];
// ad, kateqoriya, allergen, adi qiymət
const IT={b5:['Toxumlu halqa','corek','buğda, küncüt',1.2],b10:['Taxıllı bulka','corek','buğda, küncüt',1.2],b1:['Balqabaq tumlu','corek','buğda',1.4],b13:['Xaşxaşlı bulka','corek','buğda',1],b2:['Duzlu bulka','corek','buğda',1],b7:['Ağ bulka','corek','buğda',.6],b4:['Südlü bulka','corek','buğda, süd',.8],b6:['Kənd çörəyi','corek','buğda',1.5],b12:['Qatlama','yemek','buğda, süd',2],p2:['Sosisli xəmir','yemek','buğda, yumurta',1.8],cr:['Kruassan','kafe','buğda, süd, yumurta',2.2],p1:['Fındıqlı kruassan','kafe','buğda, süd, yumurta, qoz-fındıq',2.8],p3:['Darçınlı bulka','sirin','buğda, süd, yumurta',2.4],cc:['Kök keksi','sirin','buğda, süd, yumurta',9],sc:['Çiyələkli tort','sirin','buğda, süd, yumurta',14],na:['Nar','meyve','',.9],al:['Alma','meyve','',.4],li:['Limon','meyve','',.4],ki:['Kivi','meyve','',.4],ba:['Banan','meyve','',2.2],
 c1:['Cheesecake dilimi','kafe','buğda, süd, yumurta',7.5],c2:['Şokoladlı peçenye','kafe','buğda, süd, yumurta',1.5],c3:['Brauni','kafe','buğda, süd, yumurta, qoz-fındıq',5],c4:['Mafin','kafe','buğda, süd, yumurta',3.5],u1:['Kaliforniya, 2 ədəd','sushi','balıq, xərçəngkimilər, soya',3.2],u2:['Avokado maki, 2 ədəd','sushi','soya, küncüt',2.4],z1:['Marqarita dilimi','pizza','buğda, süd',1.3],z2:['Göbələkli dilim','pizza','buğda, süd',1.6],h1:['Plov qutusu','hazir','süd, qoz-fındıq',6],h2:['Dolma qutusu','hazir','',6],t1:['Tantuni dürüm','doner','buğda',5.2],w1:['Çiabatta yarısı','salat','buğda, süd',4]};
const IW={corek:'Axşam çörəkləri',sirin:'Şirin boğça',yemek:'İsti soba',meyve:'Bazar sonu',kafe:'Vitrin boğçası',hazir:'Ev yeməyi',sushi:'Suşi boğçası',pizza:'Pizza dilimləri',salat:'Yüngül axşam',doner:'Tantuni boğçası'};
const DEMO=/\/demo\//.test(location.pathname),RT=DEMO?'../':'',cut=k=>`${RT}img/i_${k}.webp`;
const SHOPS=[['s1','Küncüt Təndiri','Yasamal',0,40.3828,49.8128],['s2','Bal Pətəyi','Nəsimi',1,40.3842,49.8392],['s3','Nənəmin Sobası','Nərimanov',2,40.4068,49.8662],['s4','Yaşıl Piştaxta','Xətai',3,40.3846,49.8795],['s5','Külək Kafe','Səbail',4,40.3697,49.8372],['s6','Səhər Bulkası','Nərimanov',5,40.3972,49.8583],['s7','Köpük Kofe','Səbail',6,40.3752,49.8545],['s8','Qazan Kulinariya','Yasamal',10,40.3925,49.8178],['s9','Dalğa Suşi','Nəsimi',8,40.3932,49.8410],['s10','Dilim Pizza','Nərimanov',9,40.4105,49.8480],['s11','Yarpaq Salat','Nəsimi',2,40.4022,49.8330],['s12','Sac Tantuni','Xətai',11,40.3935,49.8745]].map(([id,n,r,c,la,lo])=>({id,n,r,c,la,lo,a:'',st:'ok'}));
const H=(...a)=>a.map((it,i)=>({d:['Dünən','2 gün əvvəl','3 gün əvvəl'][i],it}));
const BAGS=[
 {id:'b1',s:'s1',img:'s1',n:'Toxumlu çörəklər',c:'corek',d:'6–7 bulka: taxıllı, balqabaq tumlu, xaşxaşlı',a:'buğda, küncüt',v:8,p0:4,p1:2.4,e:1290,q:6,items:{b5:2,b10:2,b1:1,b13:1,b2:1},hist:H(['b10','b10','b1','b5','b13'],['b1','b1','b5','b2','b6'],['b13','b13','b10','b5'])},
 {id:'b2',s:'s2',img:'s2',n:'Şirin boğça',c:'sirin',d:'Kök keksi, 2 darçınlı bulka, limon',a:'buğda, süd, yumurta, qoz-fındıq',v:14.2,p0:7,p1:4.4,e:1260,q:4,items:{cc:1,p3:2,li:1},hist:H(['cc','p3','p3','p3'],['sc','p3'],['cc','cc','p3'])},
 {id:'b3',s:'s3',img:'s3',n:'İsti soba',c:'yemek',d:'4 qatlama, 3 sosisli xəmir',a:'buğda, süd, yumurta',v:13.4,p0:6.5,p1:4.2,e:1230,q:5,items:{b12:4,p2:3},hist:H(['b12','b12','p2','p2','p2'],['b12','b12','b12','p2'],['p2','p2','b12','b12'])},
 {id:'b4',s:'s4',img:'s4',n:'Bazar sonu',c:'meyve',d:'Təxminən 2 kq: nar, alma, banan, limon, kivi',a:'',v:9,p0:4.5,p1:2.5,e:1200,q:8,items:{na:2,al:3,ba:1,li:2,ki:2},hist:H(['al','al','na','ki','li'],['ba','ba','al','na'],['na','na','li','ki','ki'])},
 {id:'b5',s:'s5',img:'s5',n:'Vitrin boğçası',c:'kafe',d:'4 kruassan, 2 fındıqlı, 1 darçınlı',a:'buğda, süd, yumurta, qoz-fındıq',v:16.8,p0:8,p1:5.2,e:1290,q:3,items:{cr:4,p1:2,p3:1},hist:H(['cr','cr','cr','p1'],['p1','p1','cr','p3'],['cr','cr','p3','p3'])},
 {id:'b6',s:'s6',img:'s6',n:'Səhərə bulka',c:'corek',d:'2 duzlu, 2 ağ, südlü və kənd çörəyi',a:'buğda, süd',v:6.4,p0:3.2,p1:1.9,e:1275,q:7,items:{b2:2,b7:2,b4:1,b6:1},hist:H(['b7','b7','b7','b2','b4'],['b6','b2','b2','b7'],['b4','b4','b7','b2'])},
 {id:'b7',s:'s7',img:'k7',n:'Cheesecake boğçası',c:'kafe',d:'Cheesecake dilimi, brauni, peçenye',a:'buğda, süd, yumurta, qoz-fındıq',v:14,p0:7,p1:4.5,e:1290,q:4,w:'Bu gün ye, qalanı soyuducuda saxla',items:{c1:1,c2:1,c3:1},hist:H(['c1','c4','c2'],['c3','c4','c2'],['c1','c3'])},
 {id:'b8',s:'s8',img:'k4',n:'Ev yeməyi',c:'hazir',d:'Plov, dolma, kotlet və kartof: 3 qutu',a:'süd, yumurta, buğda, qoz-fındıq',v:18,p0:9,p1:6,e:1260,q:5,w:'Bu gün ye, qalanı soyuducuda saxla',items:{h1:1,h2:1},hist:H(['h1','h1','h2'],['h2','h2','h1'],['h1','h2'])},
 {id:'b9',s:'s9',img:'k2',n:'Suşi boğçası',c:'sushi',d:'14 rol: Kaliforniya, avokado, bişmiş krevet',a:'balıq, xərçəngkimilər, soya, küncüt, buğda',v:20,p0:10,p1:7,e:1290,q:3,w:'Bu axşam ye, sabaha saxlama',items:{u1:3,u2:2},hist:H(['u1','u1','u2','u2'],['u2','u2','u1'],['u1','u1','u2'])},
 {id:'b10',s:'s10',img:'k3',n:'Pizza dilimləri',c:'pizza',d:'5 dilim: marqarita, göbələkli, kolbasalı',a:'buğda, süd',v:7.5,p0:4,p1:2.5,e:1290,q:6,w:'Bu gün ye, qalanı soyuducuda saxla',items:{z1:3,z2:2},hist:H(['z1','z1','z2','z2'],['z2','z2','z1'],['z1','z1','z1','z2'])},
 {id:'b11',s:'s11',img:'k6',n:'Yüngül axşam',c:'salat',d:'Toyuqlu çiabatta, yumurtalı sendviç, yunan salatı',a:'buğda, süd, yumurta',v:16,p0:8,p1:5,e:1230,q:4,w:'Bu axşam ye, sabaha saxlama',items:{w1:2},hist:H(['w1','w1'],['w1','w1','w1'],['w1','w1'])},
 {id:'b12',s:'s12',img:'k5',n:'Tantuni boğçası',c:'doner',d:'3 tantuni dürüm, turşu, limon',a:'buğda',v:15.6,p0:8,p1:5.5,e:1290,q:2,w:'Bu axşam ye, sabaha saxlama',items:{t1:3},hist:H(['t1','t1','t1'],['t1','t1'],['t1','t1','t1'])}];
// sabah üçün öncədən ayrılan say (nümunə)
const TQ={b1:3,b2:2,b3:2,b4:4,b6:3,b7:2,b8:3,b10:2};
const RC={'Binəqədi':[40.427,49.836],'Nəsimi':[40.386,49.838],'Nərimanov':[40.404,49.866],'Nizami':[40.413,49.94],'Sabunçu':[40.441,49.949],'Səbail':[40.364,49.832],'Xətai':[40.384,49.88],'Yasamal':[40.385,49.81]};
// 1 boğça = 1 kq yemək (Mérieux NutriSciences | Blonk, 2024)
const CO2=2.7,SU=810;
const KEY=DEMO?'bogca-demo-1':'bogca-v1';
const fresh=()=>({v:8,off:0,day:today(),me:null,dd:0,clock:null,shops:SHOPS.map(s=>({...s})),bags:BAGS.map(b=>({...b,left:b.q,tq:TQ[b.id]||0,tl:TQ[b.id]||0,on:true,rep:true})),orders:[],hung:{s1:2,s3:1},fav:[],alg:[],alerts:[],waitl:[],notes:[],n1:true,n2:true,name:'',shop:'s1',cat:'',ray:'',q:'',sort:'end',at:'b1',edit:'',dr:null,jd:{c:6},ca:10,cb:4});
let S,intro=null,peek=null,tm=false;
function migrate(o){const f=fresh();if(!o)return f;const s={...f,...o};if(!(o.v>=3)){s.shops=[...f.shops.map(n=>{const p=(o.shops||[]).find(x=>x.id===n.id);return p?{...n,st:p.st}:n}),...(o.shops||[]).filter(x=>!f.shops.some(n=>n.id===x.id))];s.bags=[...f.bags,...(o.bags||[]).filter(b=>!f.bags.some(n=>n.id===b.id)).map(b=>({...b,items:b.items||{}}))];s.dr=null;s.edit=''}if(!(o.v>=4))s.clock=null;if(!(o.v>=5)){s.shops=s.shops.map(x=>{const n=SHOPS.find(y=>y.id===x.id);return n?{...x,la:n.la,lo:n.lo}:x});s.bags=s.bags.map(b=>({...b,tq:TQ[b.id]||0,tl:TQ[b.id]||0}))}
 if(!(o.v>=6)){s.v=6;s.shops=[...s.shops,...f.shops.filter(n=>!s.shops.some(x=>x.id===n.id))];s.bags=[...s.bags,...f.bags.filter(n=>!s.bags.some(x=>x.id===n.id))]}
 if(!(o.v>=8)){s.v=8;s.bags=s.bags.map(b=>{const n=['b7','b9','b10','b12'].includes(b.id)&&f.bags.find(x=>x.id===b.id);return n?{...b,img:n.img,d:n.d,v:n.v,p0:n.p0,p1:n.p1,items:n.items,hist:n.hist}:b})}
 s.alerts=(s.alerts||[]).map(a=>a.id?a:{id:a,p:(s.bags.find(b=>b.id===a)||{}).p1}).filter(a=>a.p>0);
 s.shops=s.shops.map(x=>({...x,c:TH[x.c]?x.c:0}));if(!s.shops.some(x=>x.id===s.shop))s.shop=s.shops[0].id;return s}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const real=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()},isReal=()=>S.clock==null&&real()>=OPEN&&real()<END,T=()=>S.clock??(isReal()?real():1120),D=()=>intro??peek??T();
const shop=id=>S.shops.find(s=>s.id===id),bag=id=>S.bags.find(b=>b.id===id),ord=id=>S.orders.find(o=>o.id===id),col=id=>TH[shop(id)?.c]||TH[7],sn=id=>E(shop(id)?.n||'Silinmiş mağaza');
const r1=n=>Math.round(n*10)/10,nst=b=>Math.max(1,Math.floor((b.e-30-OPEN)/30));
const price=(b,t=T())=>r1(b.p0-(b.p0-b.p1)*Math.min(1,Math.max(0,Math.floor((t-OPEN)/30))/nst(b)));
const nextDrop=b=>{const t=OPEN+(Math.floor((T()-OPEN)/30)+1)*30;return t<b.e&&price(b,t)<price(b)?t:0};
const vis=b=>b.on&&shop(b.s)?.st==='ok',live=(b,t=T())=>vis(b)&&b.left>0&&t<b.e;
const tom=b=>vis(b)&&(b.tl||0)>0,fday=o=>o.f||o.day,isT=o=>o.st==='on'&&fday(o)!==today(),resv=b=>sum(S.orders.filter(o=>o.bag===b.id&&isT(o)).map(o=>o.qty));
/* məsafə, düz xətlə */
const dist=(s,m=S.me)=>{if(!m||!s||s.la==null)return null;const R=Math.PI/180,a=Math.sin((s.la-m[0])*R/2)**2+Math.cos(s.la*R)*Math.cos(m[0]*R)*Math.sin((s.lo-m[1])*R/2)**2;return 12742*Math.asin(Math.sqrt(a))},
 km=d=>d<.95?Math.max(50,Math.round(d*20)*50)+' m':d.toFixed(1).replace('.',',')+' km',dl=s=>{const d=dist(s);return d===null?'':km(d)};
const why=b=>T()>=b.e?'Bu axşam bitdi':b.left<1?'Hamısı götürülüb':'Fasilədədir';
const cnt=o=>o.qty+(o.hang?1:0),tot=o=>o.p*cnt(o);
const avg=id=>{const r=S.orders.filter(o=>o.s===id&&o.rate);return r.length?(sum(r.map(o=>o.rate))/r.length).toFixed(1).replace('.',',')+` ulduz, ${r.length} rəy`:'Hələ rəy yoxdur'};
const trust=id=>{const d=S.orders.filter(o=>o.s===id&&(o.st==='done'||o.st==='shop')),c=d.filter(o=>o.st==='shop').length;return !d.length?'Hələ sifarişi yoxdur':c?`${d.length} sifarişdən ${c}-ni ləğv edib`:`${d.length} sifarişin hamısını verib`};
const hides=b=>S.alg.some(a=>low(b.a).includes(a)),disc=b=>price(b)/b.v,SORT={end:(a,b)=>disc(a)-disc(b),ucuz:(a,b)=>price(a)-price(b),tez:(a,b)=>a.e-b.e,yaxin:(a,b)=>(dist(shop(a.s))??1e3)-(dist(shop(b.s))??1e3)};

/* şəkil: studiya kadrı və ya toxunulan yeməklərdən yığılmış kompozisiya */
const lite=()=>{const k=(D()-OPEN)/(END-OPEN);return k<.5?[1,k*2,0]:[1,1,(k-.5)*2]};
function pic(b,full){if(b.img)return full?`<div class="v">${[0,1,2].map((j,i)=>`<img ${full===2?'data-src':'src'}="${RT}img/${b.img}_${j}.webp" alt="" draggable="false" data-l="${i}" style="opacity:${lite()[i]}">`).join('')}</div>`:`<div class="v"><img src="${RT}img/${b.img}_t.webp" alt="" loading="lazy" draggable="false"></div>`;
 let k=Object.keys(b.items||{}).filter(x=>IT[x]);if(!k.length)k={corek:['b10','b7','b6'],sirin:['cc','p3'],yemek:['b12','p2'],meyve:['na','al','ba'],kafe:['cr','p1'],hazir:['h1','h2'],sushi:['u1','u2'],pizza:['z1','z2'],salat:['w1'],doner:['t1']}[b.c]||['b7'];k=k.slice(0,4);
 return `<div class="v cmp" data-n="${k.length}">${k.map(x=>`<img src="${cut(x)}" alt="" draggable="false">`).join('')}</div>`}

let tt;const toast=s=>{const e=$('toast');e.textContent=s;e.hidden=true;void e.offsetWidth;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,3400)};
const buzz=n=>{if(intro===null&&navigator.userActivation?.hasBeenActive)try{navigator.vibrate?.(n)}catch{}};
const note=(m,go)=>{S.notes.unshift({id:nid(),m,go,t:hm(T()),r:0});S.notes.length=Math.min(S.notes.length,30);toast(m)};
function watch(){S.alerts=S.alerts.filter(({id,p})=>{const b=bag(id);if(!b)return false;if(!live(b)||price(b)>p)return true;note(`${b.n} indi ${m2(price(b))}. ${b.left} qalıb`,'b:'+id);return false});
 S.waitl=S.waitl.filter(id=>{const b=bag(id);if(!b)return false;if(!live(b))return true;note(`${b.n}: yer boşaldı, ${b.left} boğça var`,'b:'+id);return false});
 if(S.n2)S.orders.forEach(o=>{const l=o.e-T();if(o.st==='on'&&!isT(o)&&!o.rem&&l>0&&l<=60){o.rem=1;note(`${o.n}: götürməyə ${l} dəqiqə qalıb`,'#sifaris')}})}

/* rəqəmlər */
function odo(s){const e=$('od'),n=s.length;if(e.dataset.n!==String(n)){e.dataset.n=n;$('price').classList.toggle('w5',n>4);e.innerHTML=[...s].map(c=>c===','?'<span class="k">,</span>':`<span><i>${[...'0123456789'].map(d=>`<b>${d}</b>`).join('')}</i></span>`).join('');void e.offsetWidth}
 [...s].forEach((c,i)=>{if(c!==',')e.children[i].firstChild.style.transform=`translateY(-${c*10}%)`})}

let feed=[],reelKey='',lastP='',mute=0;
function pool(){return S.bags.filter(b=>vis(b)&&!hides(b)).sort((x,y)=>live(y)-live(x)||S.bags.indexOf(x)-S.bags.indexOf(y))}
function reel(){feed=pool();const key=feed.map(b=>b.id).sort().join();if(key!==reelKey){reelKey=key;const order=S.bags.filter(b=>feed.includes(b));$('reel').innerHTML=order.map(b=>`<div class="sl" data-id="${E(b.id)}" data-open="${E(b.id)}">${pic(b,2)}</div>`).join('');if(!feed.some(b=>b.id===S.at))S.at=(feed[0]||{}).id;jump(false);wake()}
 $$('.sl').forEach(e=>e.toggleAttribute('data-off',!live(bag(e.dataset.id),D())));const L=lite();$$('#reel img[data-l]').forEach(i=>i.style.opacity=L[i.dataset.l])}
const src=i=>{if(i.dataset.src){i.src=i.dataset.src;delete i.dataset.src}};
/* əvvəl görünən boğça, sonra qalanları */
function wake(){const a=$$('.sl'),i=idx(),now=$$('#reel img[data-src]').filter(m=>m.closest('.sl')===a[i]),near=[a[i-1],a[i+1]].filter(Boolean).flatMap(e=>[...e.querySelectorAll('img')]);now.forEach(src);
 Promise.race([Promise.all(now.map(m=>m.decode().catch(()=>{}))),new Promise(f=>setTimeout(f,4000))]).then(()=>near.forEach(src))}
const nearby=()=>{const a=$$('.sl'),i=idx();[a[i],a[i+1],a[i-1]].filter(Boolean).forEach(e=>e.querySelectorAll('img').forEach(src))};
const idx=()=>$$('.sl').findIndex(e=>e.dataset.id===S.at);
function jump(sm=true){nearby();const r=$('reel');mute=Date.now()+(sm?700:120);r.scrollTo({left:Math.max(0,idx())*r.clientWidth,behavior:sm?'smooth':'instant'})}
function step(d){const a=$$('.sl'),i=Math.max(0,Math.min(a.length-1,idx()+d));if(a[i]){S.at=a[i].dataset.id;nearby();jump();stage();save()}}
function stage(){const b=bag(S.at);$('al2').hidden=true;$('now').hidden=true;if(!b||!feed.length){$('st1').textContent='Boğça yoxdur';$('st2').textContent='Yeniləri saat 17:00-da asılır';$('cta').hidden=true;odo('0,00');return}
 const s=shop(b.s),t=D(),o=live(b),pn=price(b),p=price(b,t),pk0=peek!==null,n=nextDrop(b);$('cta').hidden=false;$('stage').style.setProperty('--c',col(b.s));$('stage').style.setProperty('--dusk',Math.round(Math.max(0,(t-1140)/180)*26)+'%');
 odo(p.toFixed(2).replace('.',','));const pk=b.id+p;if(lastP&&lastP!==pk&&lastP.startsWith(b.id))buzz(8);lastP=pk;
 $('st1').textContent=b.n;$('st2').textContent=`${s.n}, ${dl(s)||s.r}. ${o?b.left+' qalıb':why(b)}`;
 const wait=pk0&&o&&t>T()&&t<b.e&&p<pn,al=S.alerts.find(a=>a.id===b.id);
 $('cta').textContent=o?`${pk0?'İndi tut':'Tut'}, ${m2(pn)}`:tom(b)?`Sabaha ayır, ${m2(b.p0)}`:b.left<1&&T()<b.e?'Boşalsa, mənə yaz':'Bax';
 $('al2').hidden=!wait;if(wait){const on=al&&al.p===p;$('al2').textContent=on?'Yazacağıq':`${m2(p)} olanda yaz`;$('al2').setAttribute('aria-pressed',!!on)}
 $('now').hidden=!pk0;
 $('clk').textContent=pk0?t>=b.e?`${hm(t)}, götürmə bitib`:t>T()?p<pn?`${hm(t)}, qalsa ${m2(pn-p)} ucuz`:`${hm(t)}, qiymət eynidir`:`${hm(t)}, bu saat keçib`:`${isReal()?'İndi':'Sınaq saatı'} ${hm(t)}`+(o?n?`, ${hm(n)}-da ${m2(price(b,n))} olacaq`:', ən aşağı qiymət':'');
 $('rule').setAttribute('aria-valuenow',t);$('rule').setAttribute('aria-valuetext',hm(t)+', '+m2(p));
 const a=$$('.sl'),i=idx();$('pv').style.visibility=i>0?'':'hidden';$('nx').style.visibility=i<a.length-1?'':'hidden'}
let hold=0;
function setRule(){const r=$('rule'),x=(D()-OPEN)/5*TICK;if(Math.abs(r.scrollLeft-x)>TICK/2){hold=Date.now()+150;r.scrollLeft=x}}

function tile(b,t){t=t===true;const s=shop(b.s),o=t?tom(b):live(b),d=dl(s),p=t?b.p0:price(b);return `<article class="tile ${o?'':'off'}" style="--c:${col(b.s)}"><h3>${E(b.n)}</h3><p>${o?(d?d+', ':'')+E(s.n):why(b)}</p>${pic(b)}<div class="tag"><b>${m2(p)}</b>${o?`<span>${t?b.tl+' yer':b.left+' qalıb'}</span>`:''}</div><button class="hit" data-open="${E(b.id)}" ${t?'data-t="1"':''} aria-label="${E(b.n)}, ${E(s.n)}, ${t?'sabah, ':''}${m2(p)}"></button><button class="fav" data-fav="${E(s.id)}" aria-pressed="${S.fav.includes(s.id)}" aria-label="${E(s.n)} sevimli">${I.heart}</button></article>`}
const ok=b=>{const q=low(S.q.trim()),s=shop(b.s);return !hides(b)&&(!S.ray||s.r===S.ray)&&(!S.cat||(S.cat==='fav'?S.fav.includes(b.s):b.c===S.cat))&&(!q||low(s.n+' '+b.n+' '+b.d).includes(q))};
const list=()=>S.bags.filter(b=>(S.dd?tom(b):vis(b))&&ok(b)).sort((x,y)=>(S.dd?0:live(y)-live(x))||(S.dd&&S.sort==='end'?x.p0/x.v-y.p0/y.v:S.dd&&S.sort==='ucuz'?x.p0-y.p0:SORT[S.sort](x,y)));
function days(){$$('[data-dd]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.dd===S.dd))}
function grid(){const a=list(),t=!!S.dd;days();$('dn').textContent=t?'Yerin indidən sənindir. Qiymət 17:00 qiymətidir.':'Axşam irəlilədikcə qiymət düşür.';
 $('tiles').innerHTML=a.map(b=>tile(b,t)).join('')||(t&&!S.cat&&!S.ray&&!S.q?'<div class="none"><h3>Sabah üçün boğça qalmayıb</h3><p>Mağazalar yerləri hər axşam yeniləyir.</p></div>':'<div class="none"><h3>Uyğun boğça yoxdur</h3><button class="btn" data-clear>Filtrləri təmizlə</button></div>');
 $('cats').innerHTML=[['fav','Sevimli'],...Object.entries(CAT)].map(([k,v])=>`<button data-cat="${k}" aria-pressed="${S.cat===k}">${v}</button>`).join('');$('hn').textContent=sum(Object.values(S.hung))}
function ev(){reel();setRule();stage();grid()}

/* boğça səhifəsi */
let cur=null,qty=1,hang=false;
function graph(b){const W=320,HH=150,x=t=>8+(t-OPEN)/(b.e-OPEN)*(W-16),lo=b.p1*.8,y=p=>30+(b.p0-p)/(b.p0-lo)*(HH-62);let d='',p=[];for(let t=OPEN;t<b.e;t+=30)p.push([t,price(b,t)]);p.forEach(([t,v],i)=>{d+=(i?`V${y(v)}`:`M${x(t)} ${y(v)}`)+`H${x(Math.min(b.e,t+30))}`});const n=Math.min(T(),b.e-1);
 return `<svg id="gr" viewBox="0 0 ${W} ${HH}" role="img" aria-label="Qiymət ${m2(b.p0)}-dan ${m2(b.p1)}-a düşür"><path d="${d}V${HH-26}H8Z" fill="${col(b.s)}" opacity=".55"/><path d="${d}" fill="none" stroke="#0d0d0c" stroke-width="2.500" stroke-linejoin="round"/><circle cx="${x(n)}" cy="${y(price(b,n))}" r="7" fill="#ff3d14" stroke="#fff" stroke-width="3"/><g font-family="Host Grotesk,Inter Tight" font-size="13" font-weight="600" fill="#0d0d0c"><text x="8" y="${HH-6}">17:00</text><text x="${W-8}" y="${HH-6}" text-anchor="end">${hm(b.e)}</text><text x="8" y="20">${m2(b.p0)}</text><text x="${W-8}" y="${y(b.p1)+19}" text-anchor="end">${m2(b.p1)}</text></g></svg>`}
function sheet(){const b=bag(cur);if(!b)return;const s=shop(b.s);if(tm&&!tom(b))tm=false;const o=tm||live(b),L=tm?b.tl:b.left,pr=tm?b.p0:price(b),d=dl(s),sold=!o&&vis(b)&&b.left<1&&T()<b.e,al=S.alerts.find(a=>a.id===b.id),wl=S.waitl.includes(b.id);if(tm)hang=false;qty=Math.max(1,Math.min(qty,L-(hang?1:0)));
 const bd=$('sh').querySelector('.bd'),top=bd?bd.scrollTop:0,t2=$('sh').scrollTop,foc=$('sh').contains(document.activeElement)?document.activeElement.id:'',rv=S.orders.filter(x=>x.s===b.s&&x.rate&&x.txt).slice(0,3),h=(b.hist||[]).slice(0,3),pay=pr*(qty+(hang?1:0));
 $('sh').innerHTML=`<div class="st" style="--c:${col(b.s)}"><div class="p" aria-hidden="true">${pr.toFixed(2).replace('.',',')}</div>${pic(b,1)}</div><div class="bd">
 <section><h2 style="font-size:clamp(34px,9vw,46px)">${E(b.n)}</h2><p class="mut" style="margin-top:9px;font-size:17px">${E(s.n)}, ${E(s.r)}${d?', '+d:''}</p>${tom(b)?`<div class="seg" role="group" aria-label="Gün"><button id="d0" aria-pressed="${!tm}">Bu axşam</button><button id="d1" aria-pressed="${tm}">Sabah</button></div>`:''}${o?`<div class="row" style="margin-top:22px;gap:18px"><div class="stp" style="width:168px"><button id="mn" aria-label="Azalt">−</button><b>${qty}</b><button id="pl" aria-label="Artır">+</button></div><span style="font-weight:600">${L} ${tm?'yer':'qalıb'}</span></div>${!tm&&b.left>1?`<label class="tg" style="margin-top:10px"><span>Birini də ehtiyacı olan üçün as</span><input type="checkbox" id="hg" ${hang?'checked':''}></label>`:''}`:''}</section>
 ${tm?`<section><h3>Sabahkı qiymət düşmür</h3><p style="margin-top:8px;max-width:44ch">İndidən ayırırsan, ona görə 17:00 qiymətidir: ${m2(b.p0)}. Ucuzunu gözləmək istəsən, sabah axşam bax, amma bitə bilər.</p></section>`:`<section><h3>Qiymət necə düşür</h3>${graph(b)}${o&&price(b)>b.p1?`<button class="btn l sm" id="al" aria-pressed="${!!al}">${al?m2(al.p)+' olanda yazacağıq. Ləğv et':'Ən aşağı olanda mənə yaz'}</button>`:''}</section>`}
 ${h.length?`<section><h3>Son boğçalardan nə çıxıb</h3><div class="hist" style="margin-top:14px">${h.map(x=>`<div>${x.it.slice(0,5).map(k=>`<img src="${cut(k)}" alt="${E(IT[k]?.[0])}">`).join('')}<span><b>${E(x.d)}</b><br><span class="mut">${x.it.length} ədəd</span></span></div>`).join('')}</div></section>`:''}
 <section class="fc"><div><span class="mut">İçində</span><span>${E(b.d)}</span></div><div><span class="mut">Allergen</span><span>${E(b.a||'Yazılmayıb, mağazadan soruş')}</span></div><div><span class="mut">Götür</span><span>${tm?'Sabah':'Bu axşam'} 17:00–${hm(b.e)}</span></div><div><span class="mut">Adi dəyəri</span><span>${m2(b.v)}</span></div>${b.w?`<div><span class="mut">Saxlama</span><span>${E(b.w)}</span></div>`:''}${s.a?`<div><span class="mut">Ünvan</span><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.a+', '+s.r+', Bakı')}" style="font-weight:600">${E(s.a)}</a></div>`:''}${d?`<div><span class="mut">Məsafə</span><span>${d}, düz xətlə</span></div>`:''}<div><span class="mut">Etibar</span><span>${trust(s.id)}</span></div><div><span class="mut">Rəylər</span><span>${avg(s.id)}</span></div></section>${s.la!=null?`<section><h3>Harada</h3><button class="mini" data-map="${E(s.id)}" aria-label="${E(s.n)} xəritədə"><canvas id="mn0"></canvas><i style="--c:${col(b.s)}"></i></button></section>`:''}${rv.length?`<section>${rv.map(r=>`<p style="margin-bottom:10px">“${E(r.txt)}” <span class="mut">${r.rate}/5</span></p>`).join('')}</section>`:''}</div>
 <button class="x" id="cl" aria-label="Bağla">${I.x}</button><div class="go">${o?`<div class="sw" id="sw" style="--c:${col(b.s)}"><span>${tm?'Sabaha ayır':'Sürüşdür'}, ${m2(pay)}</span><button id="kn" aria-label="Rezerv et, ${m2(pay)}. Sürüşdür və ya Enter bas">${I.go}</button></div>`:sold?`<button class="btn" id="wl" style="width:100%">${wl?'Növbədəsən. Çıx':'Boşalsa, mənə yaz'}</button>`:`<button class="btn" style="width:100%" disabled>${why(b)}</button>`}</div>`;
 const n=$('sh').querySelector('.bd');n.scrollTop=top;$('sh').scrollTop=t2;if(foc)$(foc)?.focus({preventScroll:true});if(o)slider();if($('mn0'))paint($('mn0'),{...xy(s.la,s.lo),z:.42})}
function slider(){const w=$('sw'),k=$('kn');let x0=null,dx=0;const max=()=>w.clientWidth-66;
 k.onpointerdown=e=>{x0=e.clientX;dx=0;w.classList.remove('back');try{k.setPointerCapture(e.pointerId)}catch{}};
 k.onpointermove=e=>{if(x0===null)return;dx=Math.max(0,Math.min(max(),e.clientX-x0));k.style.transform=`translateX(${dx}px)`;w.firstChild.style.opacity=1-dx/max()*1.4};
 const up=()=>{if(x0===null)return;x0=null;if(dx>max()*.72)return reserve();w.classList.add('back');k.style.transform='';w.firstChild.style.opacity='';if(dx<8){w.classList.remove('hint');void w.offsetWidth;w.classList.add('hint')}};
 k.onpointerup=up;k.onpointercancel=up;k.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();reserve()}};
 k.onclick=e=>{if(e.detail===0)reserve()}}
function open(id,t){if(!bag(id))return toast('Bu boğça artıq yoxdur');cur=id;tm=t===true;qty=1;hang=false;$('sh').innerHTML='';sheet();if(!$('sh').open){$('sh').showModal();sheet()}$('sh').scrollTop=0}
const W=['NAR','ƏNCİR','HEYVA','PÜSTƏ','BADAM','ZOĞAL','ALÇA'],norm=s=>String(s).toLocaleUpperCase('az').replace(/[^\p{L}\d]/gu,'');
function reserve(){const b=bag(cur),n=qty+(hang?1:0);if(!b||(tm?!tom(b)||n>b.tl:!live(b)||n>b.left)){toast('Bu say artıq yoxdur');return sheet()}const t=tm;
 let code;do code=W[Math.random()*W.length|0]+' '+(100+Math.random()*900|0);while(S.orders.some(o=>o.code===code));
 if(t)b.tl-=n;else b.left-=n;S.orders.unshift({f:t?tmrw():today(),id:nid(),bag:b.id,s:b.s,n:b.n,c:b.c,qty,hang,p:t?b.p0:price(b),v:b.v,e:b.e,code,day:today(),st:'on',who:S.name});peek=null;if(!t)S.alerts=S.alerts.filter(x=>x.id!==b.id);buzz([12,40,20]);
 save();$('sh').close();location.hash='sifaris';draw();toast(t?'Tutdum! Sabah üçün sənindir':'Tutdum! Qiymət sabitləndi')}

/* sifarişlər */
const ST={on:'Gözləyir',done:'Götürülüb',cancel:'Ləğv etmisən',shop:'Mağaza ləğv edib',late:'Götürülməyib'};
const alt=o=>S.bags.filter(b=>live(b)&&!hides(b)&&b.id!==o.bag).sort((x,y)=>(y.c===o.c)-(x.c===o.c)||(shop(y.s).r===shop(o.s)?.r)-(shop(x.s).r===shop(o.s)?.r)||disc(x)-disc(y)).slice(0,2);
function sifaris(){const on=S.orders.filter(o=>o.st==='on'),bad=S.orders.filter(o=>o.st==='shop'&&!o.seen),old=S.orders.filter(o=>o.st!=='on'&&!bad.includes(o)),dn=S.orders.filter(o=>o.st==='done');
 $('act').innerHTML=bad.map(o=>{const a=alt(o);return `<article class="tk" style="--c:var(--grey)"><h3 style="font-size:28px">${sn(o.s)} boğçanı verə bilmir</h3><p style="margin-top:10px">Pul ödəməmisən, itki yoxdur. ${a.length?'Əvəzinə bunlar hazırdır:':''}</p>${a.length?`<div class="tiles" style="margin-top:16px">${a.map(tile).join('')}</div>`:''}<div class="row"><button class="btn sm" data-seen="${E(o.id)}">Aydındır</button></div></article>`}).join('')+on.map(o=>{const l=o.e-T(),b=bag(o.bag)||{c:o.c,items:{}},t=isT(o),s=shop(o.s);return `<article class="tk" style="--c:${col(o.s)}">${pic(b)}<h3>${E(o.n)}</h3><p style="margin-top:5px">${sn(o.s)}<br>${o.qty} boğça${o.hang?' və 1 asılı':''}, ${m2(tot(o))}</p><p class="code">${E(o.code)}</p><p style="font-weight:600">${t?`Sabah 17:00–${hm(o.e)} arası götür`:l>0?`${hm(o.e)}-dək götür. ${l>=60?(l/60|0)+' saat ':''}${l%60?l%60+' dəq ':''}qalıb`:'Götürmə vaxtı bitib'}</p><div class="prog"><div class="on"><i></i>Rezerv</div><div class="${o.rdy?'on':''}"><i></i>Hazırdır</div><div><i></i>Götürüldü</div></div><div class="row wrap">${t?'':`<button class="btn sm" data-cash="${E(o.id)}">Kassaya göstər</button>`}${s?.la!=null?`<button class="btn o sm" data-map="${E(o.s)}">Xəritədə</button>`:''}<button class="btn o sm" data-cancel="${E(o.id)}">Ləğv et</button></div></article>`}).join('')||(bad.length?'':'<div class="none"><h3 style="font-size:28px">Hələ sifarişin yoxdur</h3><p>Boğça seç, kodu burada görəcəksən.</p><a class="btn" href="#ev">Bu axşam nə var?</a></div>');
 if(bad.length&&!on.length&&$('act').lastChild?.className==='none')$('act').lastChild.remove();
 $('kesh').innerHTML=[[m2(sum(dn.map(o=>(o.v-o.p)*o.qty))),'qənaət'],[sum(dn.map(cnt)),'xilas olan boğça'],[sum(dn.map(o=>o.hang?1:0)),'başqasına asdığın'],[fxn(sum(dn.map(cnt))*CO2)+' kq','CO₂e qənaəti']].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('');
 $('old').innerHTML=old.map(o=>`<div><div class="row sb"><h3>${E(o.n)}</h3><span class="mut s">${ST[o.st]}</span></div><p class="mut">${sn(o.s)}, ${m2(tot(o))}</p>${o.st==='done'?`<div class="star" role="group" aria-label="Qiymətləndir">${[1,2,3,4,5].map(i=>`<button class="${o.rate>=i?'on':''}" data-rate="${E(o.id)}" data-v="${i}" aria-label="${i} ulduz">${I.star}</button>`).join('')}</div>${o.rate?o.txt?`<p>“${E(o.txt)}”</p>`:`<form class="row" data-rev="${E(o.id)}"><input id="rv${E(o.id)}" maxlength="140" placeholder="Bir cümlə yaz" aria-label="Rəy"><button class="btn sm">Göndər</button></form>`:''}`:''}${bag(o.bag)?`<button class="btn l sm" style="margin-top:10px" data-open="${E(o.bag)}">Yenidən al</button>`:''}</div>`).join('')}
const fxn=n=>(n<100?r1(n):Math.round(n)).toLocaleString('en').replace(/,/g,'\u00a0').replace('.',',');
function cash(id){const o=ord(id);if(!o)return;$('cs').innerHTML=`<button class="x" data-close aria-label="Bağla">${I.x}</button><div class="bd" style="min-height:100%;display:grid;align-content:space-between;gap:30px"><p class="code">${E(o.code).replace(' ','<br>')}</p><div><h3 style="font-size:32px">${o.qty}× ${E(o.n)}${o.hang?' + 1 asılı':''}</h3><p style="font-size:clamp(54px,17vw,90px);font-weight:800;letter-spacing:-.05em;line-height:1.05">${m2(tot(o))}</p><p class="mut">${sn(o.s)}. Kassir kodu panelə yazır, sən ödəyirsən.</p></div></div>`;$('cs').showModal()}

/* mağaza */
function magaza(){const id=S.shop,s=shop(id),os=S.orders.filter(o=>o.s===id),td=os.filter(o=>fday(o)===today()),nx=os.filter(isT),on=td.filter(o=>o.st==='on'),g=sum(td.filter(o=>o.st==='done').map(tot));
 $('mtop').style.setProperty('--c',col(id));$('mlab').textContent='Bu gün sənə qalır';$('mm').innerHTML=(g*(1-FEE)).toFixed(2).replace('.',',')+'<small>₼</small>';$('msub').innerHTML=`<span>Satış ${m2(g)}</span><span>${on.length} müştəri yoldadır</span><span>${trust(id)}</span>${os.some(o=>o.st==='done')?`<span>${fxn(sum(os.filter(o=>o.st==='done').map(cnt))*CO2)} kq CO₂e qənaət</span>`:''}`;$('mpos').hidden=s.la!=null||!RC[s.r];
 $('shop').innerHTML=S.shops.map(x=>`<option value="${E(x.id)}" ${x.id===id?'selected':''}>${E(x.n)}</option>`).join('');
 $('mwait').hidden=s.st==='ok';$('mwait').textContent=s.st==='wait'?'Müraciətin yoxlanılır. Boğçanı indi hazırlaya bilərsən, təsdiqdən sonra görünəcək. Sınaqda özün Profil, İdarə panelindən təsdiqlə.':'Mağaza dayandırılıb.';
 $('wait').innerHTML=on.length?`<div class="ls" style="margin-top:16px">${on.map(o=>`<div><div class="row sb"><b style="font-size:26px;letter-spacing:-.04em">${E(o.code)}</b><b>${m2(tot(o))}</b></div><p class="mut">${E(o.who||'Müştəri')}: ${o.qty}× ${E(o.n)}${o.hang?' + 1 asılı':''}</p><div class="row wrap" style="margin-top:12px"><button class="btn sm" data-done="${E(o.id)}">Təhvil ver</button>${o.rdy?'':`<button class="btn l sm" data-rdy="${E(o.id)}">Hazırdır</button>`}<button class="btn l sm" data-no="${E(o.id)}">Verə bilmirəm</button></div></div>`).join('')}</div>`:'<p class="mut" style="margin-top:12px">Hələ heç kim yoldadır deyil. Özün bir boğça rezerv edib sına.</p>'.replace('yoldadır deyil','yolda deyil');
 $('nxt').innerHTML=nx.length?`<h3 style="margin-top:28px">Sabah gələcəklər</h3><div class="ls" style="margin-top:12px">${nx.map(o=>`<div class="row sb"><div><b>${E(o.code)}</b><p class="mut">${E(o.who||'Müştəri')}: ${o.qty}× ${E(o.n)}</p></div><b>${m2(tot(o))}</b></div>`).join('')}</div>`:'';
 const h=S.hung[id]||0;$('hm').innerHTML=`<div class="row sb" style="background:var(--ink);color:#fff;border-radius:26px;padding:18px 20px;margin-top:18px"><div><h3>${h} asılı boğça</h3><p class="s" style="margin-top:4px">Pulu ödənib. Ehtiyacı olana ver</p></div><button class="btn sm" style="background:#fff;color:var(--ink)" data-give ${h?'':'disabled'}>Verdim</button></div>`;
 const rv=os.filter(o=>o.rate);$('revs').innerHTML=`<p style="margin-top:10px">${avg(id)}</p>`+rv.filter(o=>o.txt).map(o=>`<p style="margin-top:8px">“${E(o.txt)}” <span class="mut">${o.rate}/5</span></p>`).join('');
 $('mine').innerHTML=S.bags.filter(b=>b.s===id).map(b=>`<div><div class="row sb"><h3>${E(b.n)}</h3><b style="white-space:nowrap">${m2(price(b))}</b></div><p class="mut s" style="margin-top:4px">${b.on?hm(b.e)+'-dək':'Fasilədədir'}${b.rep!==false?', hər gün':', yalnız bu gün'}</p><div class="row wrap acts"><div class="stp"><button data-q="-1" data-b="${E(b.id)}" aria-label="Azalt">−</button><b>${b.left}</b><button data-q="1" data-b="${E(b.id)}" aria-label="Artır">+</button></div><button class="btn l sm" data-edit="${E(b.id)}">Düzəlt</button><button class="btn l sm" data-pause="${E(b.id)}">${b.on?'Fasilə':'As'}</button><button class="btn l sm" data-del="${E(b.id)}">Sil</button></div><div class="row sb" style="margin-top:10px"><span>Sabaha ayrılan<br><span class="mut s">${resv(b)?resv(b)+' rezerv olunub':'Müştəri indidən götürə bilir'}</span></span><div class="stp" style="width:132px"><button data-tq="-1" data-b="${E(b.id)}" aria-label="Sabahkını azalt">−</button><b>${b.tq||0}</b><button data-tq="1" data-b="${E(b.id)}" aria-label="Sabahkını artır">+</button></div></div></div>`).join('')||'<p class="mut">Hələ boğça asmamısan.</p>';form()}
const blank=()=>({it:{},q:5,e:1260,rep:true,V:null,S:null,F:null,N:null,D:null,A:null});
const num=v=>v==null||v===''?NaN:parseFloat(String(v).replace(',','.')),fx=n=>String(r1(n)).replace('.',',');
function calc(){const d=S.dr,k=Object.keys(d.it).filter(x=>d.it[x]>0&&IT[x]),n={};k.forEach(x=>n[IT[x][1]]=(n[IT[x][1]]||0)+d.it[x]);const c=Object.keys(n).sort((a,b)=>n[b]-n[a])[0]||'corek',sv=sum(k.map(x=>IT[x][3]*d.it[x]));
 const v=num(d.V??(sv?fx(sv):'')),s=num(d.S??(v>0?fx(v*.5):'')),f=num(d.F??(v>0?fx(v*.3):''));
 return {k,c,v,s,f,n:(d.N??(IW[c]||'Axşam boğçası')).trim(),d:(d.D??k.map(x=>d.it[x]+' '+low(IT[x][0])).join(', ')).trim(),a:(d.A??[...new Set(k.flatMap(x=>IT[x][2].split(', ')).filter(Boolean))].join(', ')).trim()}}
function form(){const d=S.dr||=blank(),c=calc(),act=document.activeElement?.id,put=(i,v)=>{if(act!==i)$(i).value=v};
 const my=new Set(S.bags.filter(b=>b.s===S.shop).map(b=>b.c));$('pal').innerHTML=Object.entries(IT).sort((x,y)=>my.has(y[1][1])-my.has(x[1][1])).map(([k,x])=>`<button type="button" class="pick" data-it="${k}" ${d.it[k]?`data-n="${d.it[k]}" style="--c:${col(S.shop)}"`:''} aria-label="${x[0]}, ${d.it[k]||0} ədəd"><img src="${cut(k)}" alt="" loading="lazy">${x[0]}${d.it[k]?`<em>${d.it[k]}</em>`:''}</button>`).join('');
 $('clr').hidden=!c.k.length;$('aQ').textContent=d.q;$('aE').value=d.e;$('aR').checked=d.rep;put('aV',d.V??(c.v>0?fx(c.v):''));put('aS',d.S??(c.s>0?fx(c.s):''));put('aF',d.F??(c.f>0?fx(c.f):''));put('aN',c.k.length||d.N!=null?d.N??c.n:'');put('aD',d.D??c.d);put('aA',d.A??c.a);
 $('aP').textContent=c.s>0&&c.f>0?`${m2(c.s)} ilə başlayır, ${m2(c.f)} olana qədər düşür. ${d.q} boğça satılsa, sənə ən azı ${m2(c.f*d.q*(1-FEE))} qalır.`:'';
 $('fT').textContent=S.edit?'Boğçanı düzəlt':'Bu axşam nə qalıb?';$('aB').textContent=S.edit?'Yadda saxla':'Boğçanı as';$('aK').hidden=!S.edit}
function clearForm(){S.edit='';S.dr=blank();$('aX').textContent='';form();save()}
function finish(o){o.st='done';const b=bag(o.bag);if(o.hang)S.hung[o.s]=(S.hung[o.s]||0)+1;if(b&&Object.keys(b.items||{}).length){const it=Object.entries(b.items).flatMap(([k,n])=>Array(n).fill(k));b.hist=[{d:'Bu gün',it},...(b.hist||[]).filter(h=>h.d!=='Bu gün')].slice(0,4)}save();draw();toast(`Təhvil verildi. ${fxn(cnt(o)*CO2)} kq CO₂e qənaət`)}

const JF=['jN','jR','jA'];
let jv=null,jr='';
function jdraw(){if(jv&&!$('jw').hidden)paint($('jm'),jv)}
function qosul(){const j=S.jd,R=$('jR').value,c=RC[R];$('jw').hidden=!c;$('jo').hidden=!!c;if(R!==jr){jr=R;if(c&&!(j.la&&j.pr===R)){jv={...xy(...c),z:.5};j.la=j.lo=null}else if(c)jv={...xy(j.la,j.lo),z:.8}}$('jm').parentNode.style.setProperty('--c',TH[j.c]);$('jh').textContent=j.la?'Yer seçildi. Xəritəni çəkib dəyişə bilərsən.':'Xəritəni çək, sancaq mağazanın üstündə dursun.';$('jc').innerHTML=TH.map((c,i)=>`<button type="button" data-jc="${i}" style="--c:${c}" aria-pressed="${j.c===i}" aria-label="Rəng ${i+1}"></button>`).join('');
 $('jp').innerHTML=`<article class="tile" style="--c:${TH[j.c]}"><h3 style="overflow-wrap:anywhere">${E($('jN').value.trim()||'Sənin mağazan')}</h3><p>${E($('jR').value)}</p>${pic({c:'x',items:{b6:1,cr:1,b7:1,p3:1}})}<div class="tag"><b>${m2(4)}</b><span>5 qalıb</span></div></article>`;
 $('c1').textContent=S.ca;$('c2').textContent=m2(S.cb);$('c3').textContent=Math.round(S.ca*S.cb*26*(1-FEE)).toLocaleString('en').replace(/,/g,'\u00a0')+'\u00a0₼';jdraw()}
function idare(){const dn=S.orders.filter(o=>o.st==='done'),g=sum(dn.map(tot)),all=S.orders.length;
 $('is').innerHTML=[[m2(g*FEE),'sənin gəlirin'],[m2(g),'ümumi satış'],[S.shops.filter(s=>s.st==='ok').length,'aktiv mağaza'],[(all?Math.round(S.orders.filter(o=>['cancel','late','shop'].includes(o.st)).length/all*100):0)+'%','ləğv və gəlməyən']].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('');
 $('ish').innerHTML=[...S.shops].sort((a,b)=>(b.st==='wait')-(a.st==='wait')).map(s=>`<div class="row sb"><div class="row"><span style="width:40px;height:40px;border-radius:14px;flex:none;background:${TH[s.c]}"></span><div><b>${E(s.n)}</b><p class="mut s">${{ok:S.orders.some(o=>o.s===s.id&&(o.st==='done'||o.st==='shop'))?m2(sum(dn.filter(o=>o.s===s.id).map(tot)))+' satış. '+trust(s.id):'Hələ sifarişi yoxdur',wait:'Təsdiq gözləyir',off:'Dayandırılıb'}[s.st]}</p></div></div><button class="btn sm ${s.st==='wait'?'':'l'}" data-st="${E(s.id)}">${{ok:'Dayandır',wait:'Təsdiqlə',off:'Aktiv et'}[s.st]}</button></div>`).join('');
 $('io').innerHTML=S.orders.slice(0,15).map(o=>`<div class="row sb"><div><b>${E(o.code)}</b><p class="mut s">${sn(o.s)}, ${m2(tot(o))}</p></div><span class="s">${ST[o.st]}</span></div>`).join('')||'<p class="mut">Hələ sifariş yoxdur.</p>'}
function profil(){const im=sum(S.orders.filter(o=>o.st==='done').map(cnt));$('imp').innerHTML=[['#b4eda0',fxn(im*CO2)+'<small> kq</small>','CO₂e havaya getmədi'],['#a9d4ff',fxn(im*SU)+'<small> litr</small>','su boşa getmədi']].map(([c,a,b])=>`<div style="--c:${c}"><b>${a}</b><span>${b}</span></div>`).join('');$('impn').textContent=im?`${im} boğçadan.`:'Hələ boğça götürməmisən. Hər biri təxminən 2,7 kq CO₂e və 810 litr suya qənaətdir.';$('dcT').textContent=hm(T());$('rl').hidden=S.clock==null;$('hi').textContent=S.name.trim()?`Salam, ${S.name.trim()}`:'Profil';$('alg').innerHTML=ALG.map(a=>`<button data-alg="${a}" aria-pressed="${S.alg.includes(a)}">${a}</button>`).join('')}
function notes(){$('nt').innerHTML=`<button class="x" data-close aria-label="Bağla">${I.x}</button><div class="bd"><h2>Bildirişlər</h2><div style="margin-top:24px">${S.notes.map(n=>`<button class="nn" data-go="${E(n.go)}"><b style="font-weight:${n.r?500:700}">${E(n.m)}</b><br><span class="mut s">${E(n.t)}</span></button>`).join('')||'<p class="mut" style="font-size:18px">Sakitlikdir. Boğçanı aç və "ən aşağı olanda mənə yaz" seç.</p>'}</div></div>`}

/* xəritə: OpenStreetMap məlumatı, öz çəkilişimiz */
const xy=(la,lo)=>({x:(lo-MAP.x0)*MAP.kx,y:(MAP.y1-la)*MAP.ky}),ll=(x,y)=>[MAP.y1-y/MAP.ky,MAP.x0+x/MAP.kx];
let PT;
function paint(c,v){const w=c.clientWidth,h=c.clientHeight,k=Math.min(2.5,devicePixelRatio||1);if(!w)return;if(c.width!==Math.round(w*k)||c.height!==Math.round(h*k)){c.width=Math.round(w*k);c.height=Math.round(h*k)}
 PT||={sea:new Path2D(MAP.sea),lake:new Path2D(MAP.lake),park:new Path2D(MAP.park),r:MAP.r.map(p=>new Path2D(p))};
 const g=c.getContext('2d'),z=v.z,lw=(p,u)=>Math.max(p/z,u);g.setTransform(1,0,0,1,0,0);g.fillStyle='#efefea';g.fillRect(0,0,c.width,c.height);g.setTransform(k*z,0,0,k*z,k*(w/2-v.x*z),k*(h/2-v.y*z));
 g.fillStyle='#cbeabd';g.fill(PT.park);g.fillStyle='#a9d4ff';g.fill(PT.sea);g.fill(PT.lake);g.lineCap=g.lineJoin='round';g.strokeStyle='#fff';
 if(z>.24){g.lineWidth=lw(1,3.4);g.stroke(PT.r[3])}g.lineWidth=lw(1.2,5);g.stroke(PT.r[2]);g.lineWidth=lw(2,7);g.stroke(PT.r[1]);g.lineWidth=lw(3,9);g.stroke(PT.r[0]);
 g.globalAlpha=.55;g.lineWidth=lw(2.5,3);for(const [cl,n] of MAP.ln){g.strokeStyle=cl;g.beginPath();n.forEach((s,i)=>g[i?'lineTo':'moveTo'](...MAP.m[s]));g.stroke()}g.globalAlpha=1;
 g.setTransform(k,0,0,k,0,0);const P=(x,y)=>[w/2+(x-v.x)*z,h/2+(y-v.y)*z],box=[];g.font='600 12.5px "Host Grotesk","Inter Tight",sans-serif';g.textBaseline='middle';
 for(const s of ['28 May','Nərimanov','Koroğlu','İçərişəhər','20 Yanvar','Elmlər','Xətai','Gənclik','Neftçilər','Nəsimi',...Object.keys(MAP.m)]){if(!MAP.m[s])continue;const [x,y]=P(...MAP.m[s]);if(x<-90||x>w+10||y<-10||y>h+10)continue;
  if(box.some(b=>b.s===s))continue;const tw=g.measureText(s).width,b={s,a:x-6,b:x+12+tw,c:y-9,d:y+9};g.fillStyle='#fff';g.strokeStyle='#0d0d0c';g.lineWidth=2;g.beginPath();g.arc(x,y,3.6,0,7);g.fill();g.stroke();
  if(box.some(o=>o.a<b.b&&o.b>b.a&&o.c<b.d&&o.d>b.c))continue;box.push(b);g.lineWidth=3.5;g.strokeStyle='#ffffffd9';g.strokeText(s,x+9,y);g.fillStyle='#3c3c38';g.fillText(s,x+9,y)}
 const q=xy(40.351,49.9),[sx,sy]=P(q.x,q.y);g.fillStyle='#2f6ea8';g.font='600 14px "Host Grotesk","Inter Tight",sans-serif';g.fillText('Xəzər dənizi',sx,sy)}
const Z0=.13,Z1=1.6,clampV=(v,c)=>{v.z=Math.max(Math.max(Z0,c.clientWidth/MAP.w,c.clientHeight/MAP.h),Math.min(Z1,v.z));const a=c.clientWidth/2/v.z,b=c.clientHeight/2/v.z;v.x=Math.max(a,Math.min(MAP.w-a,v.x));v.y=Math.max(b,Math.min(MAP.h-b,v.y))};
function pan(c,get,done,tap){const P=new Map;let mv=0,raf=0,last=0;const go=()=>{raf||=requestAnimationFrame(()=>{raf=0;clampV(get(),c);done()})};
 const zoom=(f,cx,cy)=>{const v=get(),r=c.getBoundingClientRect(),dx=cx-r.left-r.width/2,dy=cy-r.top-r.height/2,z=v.z,x=v.x+dx/z,y=v.y+dy/z;v.z*=f;clampV(v,c);v.x=x-dx/v.z;v.y=y-dy/v.z;go()};
 c.addEventListener('pointerdown',e=>{glide=0;P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===1)mv=0;try{c.setPointerCapture(e.pointerId)}catch{}});
 c.addEventListener('pointermove',e=>{const o=P.get(e.pointerId);if(!o)return;const v=get(),n=[e.clientX,e.clientY];if(P.size===1){v.x-=(n[0]-o[0])/v.z;v.y-=(n[1]-o[1])/v.z;mv+=Math.hypot(n[0]-o[0],n[1]-o[1]);P.set(e.pointerId,n);if(mv>4)go()}
  else{const q=[...P].find(([i])=>i!==e.pointerId)[1],a=Math.hypot(o[0]-q[0],o[1]-q[1])||1,b=Math.hypot(n[0]-q[0],n[1]-q[1]);v.x-=(n[0]-o[0])/2/v.z;v.y-=(n[1]-o[1])/2/v.z;P.set(e.pointerId,n);mv=99;zoom(b/a,(n[0]+q[0])/2,(n[1]+q[1])/2)}});
 const up=e=>{if(!P.delete(e.pointerId)||e.type!=='pointerup')return;if(mv<8&&!P.size){const r=c.getBoundingClientRect(),v=get();if(Date.now()-last<300){last=0;zoom(1.9,e.clientX,e.clientY)}else{last=Date.now();tap?.(...ll(v.x+(e.clientX-r.left-r.width/2)/v.z,v.y+(e.clientY-r.top-r.height/2)/v.z))}}};
 c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);c.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)),e.clientX,e.clientY)},{passive:false})}
let mp=null,sel='',picking='',glide=0,mcm=0;
const fly=(la,lo,z)=>{const c=$('mapc'),t={...xy(la,lo),z:z||mp.z};if($('mc').children.length&&!picking)t.y+=70/t.z;clampV(t,c);const a={...mp},t0=performance.now(),id=glide=Math.random();if(matchMedia('(prefers-reduced-motion:reduce)').matches){Object.assign(mp,t);return mdraw()}
 const f=n=>{if(glide!==id||view()!=='xerite')return;const k=Math.min(1,(n-t0)/450),e=1-(1-k)**3;for(const q of 'xyz')mp[q]=a[q]+(t[q]-a[q])*e;mdraw();if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
function mdraw(){const c=$('mapc');if(!mp||!c.clientWidth)return;paint(c,mp);const w=c.clientWidth,h=c.clientHeight;$$('#pins>*').forEach(e=>{const p=xy(+e.dataset.la,+e.dataset.lo);e.style.transform=`translate(${(w/2+(p.x-mp.x)*mp.z).toFixed(1)}px,${(h/2+(p.y-mp.y)*mp.z).toFixed(1)}px)`})}
const mlist=()=>{const t=!!S.dd,a=S.bags.filter(b=>(t?tom(b):live(b))&&ok(b)&&shop(b.s).la!=null);return a.sort((x,y)=>S.me?SORT.yaxin(x,y):shop(x.s).lo-shop(y.s).lo)};
function xerite(keep){const a=mlist(),t=!!S.dd,c=$('mapc');days();$('mpk').hidden=!picking;$('pins').className=picking?'pk':'';$('mtp').hidden=!!picking;$('mc').hidden=!!picking;$('mpt').textContent=picking==='me'?'Olduğun yerə toxun':picking?`${shop(picking)?.n||'Mağaza'} haradadır? Yerinə toxun`:'';
 const by=new Map;a.forEach(b=>by.set(b.s,[...(by.get(b.s)||[]),b]));if(!a.some(b=>b.id===sel))sel=(a[0]||{}).id||'';
 $('pins').innerHTML=[...by].map(([id,bs])=>{const s=shop(id),p=Math.min(...bs.map(b=>t?b.p0:price(b))),on=bs.some(b=>b.id===sel);return `<div data-la="${+s.la}" data-lo="${+s.lo}" style="z-index:${on?3:1}"><button class="pin" data-pin="${E(bs[0].id)}" aria-pressed="${on}" style="--c:${col(id)}" aria-label="${E(s.n)}, ${m2(p)}">${m2(p)}</button></div>`}).join('')+(S.me?`<div data-la="${S.me[0]}" data-lo="${S.me[1]}"><i class="me"></i></div>`:'');
 $('mc').innerHTML=a.map(b=>{const s=shop(b.s),d=dl(s);return `<article class="mcd" data-id="${E(b.id)}" style="--c:${col(b.s)}">${pic(b)}<div><h3>${E(b.n)}</h3><p>${E(s.n)}</p><p><b>${m2(t?b.p0:price(b))}</b> ${d?d+', ':''}${t?b.tl+' yer':b.left+' qalıb'}</p></div><button class="hit" data-open="${E(b.id)}" ${t?'data-t="1"':''} aria-label="${E(b.n)}, ${E(s.n)}, bax"></button></article>`}).join('')||`<article class="mcd no"><div><h3>${S.cat||S.ray||S.q?'Filtrə uyğun boğça yoxdur':t?'Sabah üçün yer qalmayıb':'Bu axşam bitdi'}</h3><p>${S.cat||S.ray||S.q?'<button data-clear style="text-decoration:underline">Filtrləri təmizlə</button>':t?'Yerlər hər axşam yenilənir.':'<button data-dd="1" style="text-decoration:underline">Sabaha bax</button>'}</p></div></article>`;
 requestAnimationFrame(()=>{if(!mp){const q=a.map(b=>xy(shop(b.s).la,shop(b.s).lo));if(S.me)q.push(xy(...S.me));if(!q.length)q.push(xy(40.385,49.85));const X=q.map(p=>p.x),Y=q.map(p=>p.y),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),z=Math.min((c.clientWidth-110)/(x1-x0+1),(c.clientHeight-400)/(y1-y0+1),.7);mp={x:(x0+x1)/2,y:(y0+y1)/2+45/z,z};clampV(mp,c)}else clampV(mp,c);mdraw();if(keep!==2)card(sel,false)})}
function card(id,sm=true){const e=$$('.mcd').find(x=>x.dataset.id===id),r=$('mc');if(!e)return;mcm=Date.now()+(sm?700:150);r.scrollTo({left:e.offsetLeft-(r.clientWidth-e.offsetWidth)/2,behavior:sm?'smooth':'instant'})}
function pick(id,scroll){sel=id;const b=bag(id),s=b&&shop(b.s);if(!s)return;$$('#pins .pin').forEach(p=>{const on=bag(p.dataset.pin)?.s===b.s;p.setAttribute('aria-pressed',on);p.parentNode.style.zIndex=on?3:1});if(scroll)card(id);fly(s.la,s.lo)}
function goMap(id){const b=mlist().find(b=>b.s===id),s=shop(id);picking='';sel=b?b.id:sel;mp={...xy(s.la,s.lo),z:.75};mp.y+=70/mp.z;if(!b&&S.dd===0&&S.bags.some(x=>x.s===id&&tom(x))){S.dd=1;sel=S.bags.find(x=>x.s===id&&tom(x)).id}if(view()==='xerite')xerite();else location.hash='xerite'}
const inMap=(la,lo)=>{const p=xy(la,lo);return p.x>0&&p.y>0&&p.x<MAP.w&&p.y<MAP.h};
function setMe(la,lo){S.me=[+la.toFixed(5),+lo.toFixed(5)];picking='';save();if(view()==='xerite'){xerite();fly(la,lo,Math.max(mp.z,.35))}else draw()}
function locate(){const no=m=>{toast(m);picking='me';if(view()==='xerite')xerite(1);else location.hash='xerite'};if(!navigator.geolocation)return no('Yerini tapa bilmədik. Xəritədə göstər');$('lo').classList.add('wt');let dn=0;const end=f=>{if(dn)return;dn=1;clearTimeout(tm0);$('lo').classList.remove('wt');f()},tm0=setTimeout(()=>end(()=>no('Yerini tapa bilmədik. Xəritədə göstər')),9000);
 try{navigator.geolocation.getCurrentPosition(p=>end(()=>{const {latitude:a,longitude:b}=p.coords;inMap(a,b)?setMe(a,b):no('Xəritəmizdən kənardasan. Götürəcəyin yeri göstər')}),()=>end(()=>no('Yerinə icazə yoxdur. Xəritədə göstər')),{enableHighAccuracy:true,timeout:8000,maximumAge:6e4})}catch{end(()=>no('Yerini tapa bilmədik. Xəritədə göstər'))}}
function mapInit(){pan($('mapc'),()=>mp,mdraw,(la,lo)=>{if(!picking)return;if(picking==='me')return setMe(la,lo);const s=shop(picking);if(s){s.la=la;s.lo=lo}picking='';save();toast('Yer saxlanıldı');location.hash='magaza'});
 pan($('jm'),()=>jv,()=>{jdraw();const [a,b]=ll(jv.x,jv.y);S.jd.la=a;S.jd.lo=b;S.jd.pr=$('jR').value;$('jh').textContent='Yer seçildi. Xəritəni çəkib dəyişə bilərsən.';$('jX').textContent='';save()});
 $('pins').addEventListener('wheel',e=>{e.preventDefault();$('mapc').dispatchEvent(new WheelEvent('wheel',e))},{passive:false});$('lo').onclick=locate;$('mpx').onclick=()=>{const w=picking;picking='';w!=='me'?location.hash='magaza':xerite(1)};$('zi').onclick=()=>zb(1.6);$('zo').onclick=()=>zb(1/1.6);
 let st;$('mc').addEventListener('scroll',()=>{if(Date.now()<mcm)return;clearTimeout(st);st=setTimeout(()=>{const r=$('mc'),m=r.scrollLeft+r.clientWidth/2,e=$$('.mcd').filter(x=>x.dataset.id).sort((a,b)=>Math.abs(a.offsetLeft+a.offsetWidth/2-m)-Math.abs(b.offsetLeft+b.offsetWidth/2-m))[0];if(e&&e.dataset.id!==sel)pick(e.dataset.id)},90)},{passive:true})}
const zb=f=>{const p=ll(mp.x,mp.y-($('mc').hidden?0:70/mp.z));fly(...p,Math.max(Z0,Math.min(Z1,mp.z*f)))};

/* demo: mağaza sahibinə addım-addım göstərmək */
const TIP=[['b2','Şirniyyat evi'],['b7','Kofe şop'],['b1','Çörəkçi'],['b8','Hazır yemək'],['b9','Suşi'],['b10','Pizza'],['b11','Sendviç, salat'],['b12','Tantuni'],['b3','Xəmir işi'],['b4','Meyvə']];
let G=null;
const gord=()=>S.orders.find(o=>o.bag===G.b);
const GS=[()=>{const b=bag(G.b);return ['Müştəri bunu görür','Aşağıdakı xətti çək: axşam irəliləyir, qiymət düşür.','ev']},()=>['İndi müştəri olaq','“Tut” bas, sonra düyməni sağa sürüşdür.','ev'],()=>['Müştəri bu kodla gəlir',`Kod: ${gord()?.code||''}. Onu kassada göstərir.`,'sifaris'],()=>gord()?.st==='done'?['Hazırdır, satıldı',`Bu boğçadan sənə ${m2(tot(gord())*(1-FEE))} qalır.`,'magaza']:['Bu, sənin ekranındır','Kod yazılıb. “Yoxla” bas.','magaza'],()=>['Ayda nə edir?','Rəqəmləri öz mağazana görə dəyiş.','qosul']];
function guide(){const e=$('gd');if(!DEMO)return;const on=G&&!$('dm').open;e.hidden=!on;document.body.toggleAttribute('data-gd',!!on);if(!on)return;const [a,b]=GS[G.i]();$('gt').textContent=a;$('gp').textContent=b;$('gn').textContent=`${G.i+1}/5`;$('gx').textContent=G.i===4?'Bitir':'Növbəti'}
function gstep(i){G.i=i;const b=bag(G.b),go=v=>{if(view()===v)draw();else location.hash=v};
 if(i<2){S.at=G.b;S.dd=0;save();peek=null;go('ev');setTimeout(()=>{S.at=G.b;jump(false);stage()},60)}
 if(i===2){if(!gord()){cur=G.b;qty=1;hang=false;tm=false;reserve()}go('sifaris')}
 if(i===3){S.shop=b.s;clearForm();go('magaza');setTimeout(()=>{if(gord()?.st==='on'){$('code').value=gord().code;$('chk').scrollIntoView({block:'center'})}},80)}
 if(i===4){S.ca=b.q;S.cb=Math.max(1,Math.round((b.p0+b.p1))/2);save();go('qosul');setTimeout(()=>$('c3').closest('section').scrollIntoView({block:'center'}),80)}
 guide()}
function gstart(id){const keep={name:S.name};S=fresh();Object.assign(S,keep);reelKey='';intro=null;G={b:id,i:0};if($('dm').open)$('dm').close();gstep(0)}
function chooser(){G=null;$('dg').innerHTML=TIP.map(([id,n])=>{const b=BAGS.find(x=>x.id===id);return `<article class="tile" style="--c:${TH[SHOPS.find(x=>x.id===b.s).c]}"><h3>${n}</h3>${pic(b)}<button class="hit" data-tip="${id}" aria-label="${n}"></button></article>`}).join('');if(!$('dm').open)$('dm').showModal();$('dm').scrollTop=0;guide()}
function demoInit(){if(!DEMO)return;$('gx').onclick=()=>{if(G.i===4)return chooser();gstep(G.i+1)};$('gb').onclick=()=>G.i?gstep(G.i-1):chooser();$('dm').addEventListener('click',e=>{const t=e.target.closest('button')?.dataset.tip;if(t){gstart(t);try{history.replaceState(null,'','?tip='+t+location.hash)}catch{}}});$('dm').addEventListener('cancel',e=>e.preventDefault());
 const t=new URLSearchParams(location.search).get('tip');if(BAGS.some(b=>b.id===t))gstart(t);else chooser()}

const V={ev,xerite,sifaris,magaza,qosul,idare,profil},view=()=>{const h=location.hash.slice(1);return V[h]?h:'ev'};
function draw(){watch();save();const v=view();if(v!=='ev')peek=null;if(v!=='xerite')picking=picking==='me'?'':picking;document.body.dataset.v=v;for(const k in V)$(k).hidden=k!==v;$$('header nav a,#tab a').forEach(a=>a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const n=S.orders.filter(o=>o.st==='on'||(o.st==='shop'&&!o.seen)).length,u=S.notes.filter(x=>!x.r).length;$('bdg').hidden=!n;$('bdg').textContent=n;$('nb').hidden=!u;$('nb').textContent=u;V[v]();head();if($('sh').open)sheet();if(G&&G.i===1&&gord())G.i=2;guide()}
function head(){const v=view(),y=scrollY,st=$('stage').offsetHeight;const past=$('rest').getBoundingClientRect().top<76;$('hd').classList.toggle('solid',v==='ev'?past:v==='magaza'?y>40:true);$('hd').style.transform=v==='ev'&&y>st-150&&!past?'translateY(-100%)':''}
function roll(){if(S.day===today())return;S.day=today();S.orders.forEach(o=>{if(o.st==='on'&&fday(o)!==S.day)o.st='late'});
 S.bags.forEach(b=>{const r=sum(S.orders.filter(o=>o.st==='on'&&o.bag===b.id).map(o=>o.qty)),q=b.tq||0;if(b.rep===false){if(b.on&&q){b.q=q;b.left=Math.max(0,q-r)}else b.on=false;b.tq=b.tl=0}else{b.left=Math.max(0,b.q-r);b.tl=q}});
 S.orders.forEach(o=>{if(o.st==='on')o.rem=0})}
function fill(){const o=RAY.map(r=>`<option>${r}</option>`).join('');$('ray').innerHTML='<option value="">Bütün Bakı</option>'+o;$('jR').innerHTML=o;$('aE').innerHTML=[1140,1170,1200,1230,1260,1275,1290,1320].map(t=>`<option value="${t}">${hm(t)}</option>`).join('');
 $('ray').value=S.ray;$('q').value=S.q;$('sort').value=S.sort;$('pN').value=S.name;$('n1').checked=S.n1;$('n2').checked=S.n2;JF.forEach(i=>{if(S.jd[i]!=null)$(i).value=S.jd[i]});S.dr||=blank();
 $('ticks').style.width=`calc(100% + ${60*TICK}px)`;$('ticks').innerHTML=Array.from({length:61},(_,i)=>{const h=i%6===0;return `<i class="${h?'h':''}" style="left:calc((100% - ${60*TICK}px)/2 + ${i*TICK}px)"></i>`+(i%12===0?`<b style="left:calc((100% - ${60*TICK}px)/2 + ${i*TICK}px)">${hm(OPEN+i*5)}</b>`:'')}).join('')}

function start(d){
 let o=d?.S;if(!o)try{o=JSON.parse(localStorage.getItem(KEY))}catch{}
 S=migrate(o);roll();fill();mapInit();if(location.hash==='#kesf')location.hash='ev';draw();
 if(!DEMO&&view()==='ev'&&!d?.S&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&T()>OPEN+20){const end=T(),t0=performance.now()+350,D=1500;intro=OPEN;setRule();stage();const f=n=>{if(intro===null)return;const k=Math.max(0,Math.min(1,(n-t0)/D)),e=1-(1-k)**3,x=OPEN+(end-OPEN)*e;intro=Math.round(x/5)*5;hold=Date.now()+250;$('rule').scrollLeft=(x-OPEN)/5*TICK;reel();stage();if(k<1&&view()==='ev')requestAnimationFrame(f);else{intro=null;setRule();if(view()==='ev'){reel();stage()}}};requestAnimationFrame(f);const stop=()=>{if(intro!==null){intro=null;hold=0;draw()}};['pointerdown','keydown','wheel','touchstart'].forEach(x=>addEventListener(x,stop,{once:true,passive:true,capture:true}))}
 const go=()=>{$$('dialog').forEach(x=>x.open&&x.id!=='dm'&&x.close());draw();scrollTo({top:0,behavior:'instant'})};
 addEventListener('hashchange',()=>{if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches)document.startViewTransition(go);else go()});
 addEventListener('scroll',head,{passive:true});addEventListener('resize',()=>{const v=view();if(v==='ev'){jump(false);setRule()}else if(v==='xerite')mdraw();else if(v==='qosul')jdraw()});
 const R=$('rule');R.addEventListener('scroll',()=>{if(Date.now()<hold)return;const t=OPEN+Math.max(0,Math.min(60,Math.round(R.scrollLeft/TICK)))*5;if(t===D())return;peek=Math.abs(t-T())<3?null:t;reel();stage()},{passive:true});
 R.onkeydown=e=>{const k={ArrowRight:5,ArrowUp:5,ArrowLeft:-5,ArrowDown:-5,PageUp:30,PageDown:-30}[e.key];if(!k)return;e.preventDefault();const t=Math.max(OPEN,Math.min(END,Math.round(D()/5)*5+k));peek=Math.abs(t-T())<3?null:t;ev()};
 let px=null,ps=0;R.onpointerdown=e=>{if(e.pointerType==='mouse'){px=e.clientX;ps=R.scrollLeft;R.setPointerCapture(e.pointerId)}};R.onpointermove=e=>{if(px!==null)R.scrollLeft=ps-(e.clientX-px)};R.onpointerup=R.onpointercancel=()=>{px=null};
 let rt;$('reel').addEventListener('scroll',()=>{if(Date.now()<mute)return;clearTimeout(rt);const r=$('reel'),e=$$('.sl')[Math.round(r.scrollLeft/r.clientWidth)];if(e&&e.dataset.id!==S.at){S.at=e.dataset.id;nearby();stage();rt=setTimeout(save,300)}},{passive:true});
 $('pv').onclick=()=>step(-1);$('nx').onclick=()=>step(1);$('cta').onclick=()=>{const b=bag(S.at);open(S.at,!live(b)&&tom(b))};
 $('now').onclick=()=>{peek=null;ev();$('rule').focus({preventScroll:true})};
 $('al2').onclick=()=>{const b=bag(S.at),p=price(b,D()),on=S.alerts.some(a=>a.id===b.id&&a.p===p);S.alerts=S.alerts.filter(a=>a.id!==b.id);if(!on){S.alerts.push({id:b.id,p});toast(`${m2(p)} olanda yazacağıq. Bitə bilər`)}save();stage()};
 $('q').oninput=e=>{S.q=e.target.value;save();grid()};$('ray').onchange=e=>{S.ray=e.target.value;save();grid()};$('sort').onchange=e=>{S.sort=e.target.value;save();grid();if(S.sort==='yaxin'&&!S.me)locate()};
 $('shop').onchange=e=>{S.shop=e.target.value;$('chkm').textContent='';clearForm();magaza()};
 $('pN').oninput=e=>{S.name=e.target.value;save();profil()};$('n1').onchange=e=>{S.n1=e.target.checked;save()};$('n2').onchange=e=>{S.n2=e.target.checked;save()};
 for(const [i,k] of [['aV','V'],['aS','S'],['aF','F'],['aN','N'],['aD','D'],['aA','A']])$(i).oninput=e=>{S.dr[k]=e.target.value===''&&i!=='aA'?null:e.target.value;$('aX').textContent='';form();save()};
 $('aE').onchange=e=>{S.dr.e=+e.target.value;save()};$('aR').onchange=e=>{S.dr.rep=e.target.checked;save()};$('clr').onclick=()=>{S.dr.it={};form();save()};$('aK').onclick=clearForm;
 $('add').onsubmit=e=>{e.preventDefault();const d=S.dr,c=calc(),g=S.edit&&bag(S.edit);const x=!c.k.length&&!c.d?'Ən azı bir yemək seç.':!(c.v>0&&c.s>0&&c.f>0)?'Adi dəyərini yaz.':c.f>c.s?'Ən aşağı qiymət başlanğıcdan çox ola bilməz.':c.s>=c.v?'Başlanğıc qiymət adi dəyərdən az olmalıdır.':'';$('aX').textContent=x;if(x)return;
  const it=Object.fromEntries(c.k.map(k=>[k,d.it[k]])),dt={n:c.n||IW[c.c],c:c.k.length?c.c:g?.c||c.c,d:c.d,a:c.a,v:c.v,p0:r1(c.s),p1:r1(c.f),e:d.e,rep:d.rep,left:d.q},ok=shop(S.shop).st==='ok';
  if(g){Object.assign(g,dt,{q:d.q===g.left?g.q:d.q});if(JSON.stringify(it)!==JSON.stringify(g.items)){g.items=it;delete g.img}reelKey=''}else{const id='n'+nid();S.bags.push({id,s:S.shop,on:true,items:it,q:d.q,tq:0,tl:0,...dt});if(ok&&S.n1&&S.fav.includes(S.shop))note(`${shop(S.shop).n} boğça asdı: ${dt.n}`,'b:'+id)}
  clearForm();draw();toast(g?'Saxlanıldı':ok?'Asıldı. Müştərilər görür':'Hazırdır, təsdiqdən sonra görünəcək')};
 $('chk').onsubmit=e=>{e.preventDefault();const c=norm($('code').value),o=c&&S.orders.find(o=>norm(o.code)===c),m=$('chkm');
  if(!o)m.textContent='Belə kod tapılmadı.';else if(o.s!==S.shop)m.textContent=`Bu kod başqa mağazanındır: ${shop(o.s)?.n||''}.`;else if(isT(o))m.textContent='Bu kod sabah üçündür.';else if(o.st!=='on')m.textContent={done:'Bu boğça artıq təhvil verilib.',cancel:'Müştəri bu sifarişi ləğv edib.',shop:'Bu sifarişi sən ləğv etmisən.',late:'Bu kodun vaxtı keçib.'}[o.st];else{m.textContent=`Düzdür. ${m2(tot(o))} al, ${cnt(o)-(o.hang?1:0)}× ${o.n} ver.`;$('code').value='';finish(o)}};
 $('join').addEventListener('input',()=>{JF.forEach(i=>S.jd[i]=$(i).value);$('jX').textContent='';save();qosul()});
 $('join').onsubmit=e=>{e.preventDefault();const n=$('jN').value.trim(),a=$('jA').value.trim(),x=!n?'Mağazanın adını yaz.':S.shops.some(s=>low(s.n)===low(n))?'Bu adda mağaza artıq var.':!a?'Ünvanı yaz ki, müştəri tapsın.':RC[$('jR').value]&&!S.jd.la?'Xəritədə mağazanın yerini göstər.':!$('jT').checked?'Yeməyin təzəliyi şərtini təsdiqlə.':'';$('jX').textContent=x;if(x)return;const id='m'+nid();S.shops.push({id,n,a,r:$('jR').value,c:S.jd.c,la:RC[$('jR').value]?S.jd.la:null,lo:RC[$('jR').value]?S.jd.lo:null,st:'wait'});jr='';S.shop=id;S.jd={c:6};$('join').reset();clearForm();location.hash='magaza';toast('Müraciət göndərildi')};
 $('bell').onclick=()=>{notes();$('nt').showModal();S.notes.forEach(n=>n.r=1);save();$('nb').hidden=true};
 $$('dialog').forEach(d=>d.id!=='dm'&&d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close],#cl'))d.close()}));
 $('nt').addEventListener('click',e=>{const g=e.target.closest('button')?.dataset.go;if(g){$('nt').close();g[0]==='#'?location.hash=g:open(g.slice(2))}});
 $('sh').addEventListener('click',e=>{const i=e.target.closest('button')?.id;if(i==='d0'||i==='d1'){tm=i==='d1';qty=1;sheet()}else if(i==='mn'){qty--;sheet()}else if(i==='pl'){const b=bag(cur);const L=tm?b.tl:b.left;if(qty+(hang?1:0)<L)qty++;else toast(tm?`Sabah üçün cəmi ${L} yer var`:`Cəmi ${L} qalıb`);sheet()}else if(i==='al'){S.alerts=S.alerts.some(a=>a.id===cur)?S.alerts.filter(a=>a.id!==cur):[...S.alerts,{id:cur,p:bag(cur).p1}];save();sheet()}else if(i==='wl'){S.waitl=S.waitl.includes(cur)?S.waitl.filter(x=>x!==cur):[...S.waitl,cur];save();sheet()}});
 $('sh').addEventListener('change',e=>{if(e.target.id==='hg'){hang=e.target.checked;sheet()}});
 document.addEventListener('submit',e=>{const id=e.target.dataset.rev;if(!id)return;e.preventDefault();const t=$('rv'+id).value.trim();if(!t)return;ord(id).txt=t;save();sifaris();toast('Sağ ol, mağaza oxuyacaq')});
 const twice=(b,t,f)=>{if(b.dataset.ok)f();else{b.dataset.ok=1;b.textContent=t}};
 document.addEventListener('click',e=>{const sl=e.target.closest('.sl');if(sl)return open(sl.dataset.open);const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.open)open(d.open,!!d.t);
  else if(d.fav){S.fav=S.fav.includes(d.fav)?S.fav.filter(x=>x!==d.fav):[...S.fav,d.fav];buzz(8);draw()}
  else if('cat' in d){S.cat=S.cat===d.cat?'':d.cat;save();grid()}
  else if('clear' in d){S.cat=S.ray=S.q='';S.alg=[];fill();draw()}
  else if(d.cash)cash(d.cash);
  else if(d.seen){ord(d.seen).seen=1;draw()}
  else if(d.cancel)twice(b,'Əminsən?',()=>{const o=ord(d.cancel),g=bag(o.bag),isTd=isT(o);o.st='cancel';if(g)isTd?g.tl=Math.min(g.tq||0,(g.tl||0)+cnt(o)):g.left+=cnt(o);draw();toast('Ləğv edildi, boğça başqasına qaldı')});
  else if(d.dc){S.clock=Math.max(OPEN,Math.min(END,Math.round(T()/5)*5+ +d.dc));draw()}
  else if('nd' in d){S.off=(S.off||0)+1;S.clock=OPEN+30;roll();draw();const n=S.orders.filter(o=>o.st==='on').length;toast(n?`Yeni axşam. Bu gün götürəcəyin ${n} boğça var`:'Yeni axşam başladı')}
  else if('rl' in d){S.clock=null;draw()}
  else if(d.rate){ord(d.rate).rate=+d.v;save();sifaris()}
  else if(d.done)finish(ord(d.done));
  else if(d.rdy){const o=ord(d.rdy);o.rdy=1;note(`${o.n} hazırdır, gəlib götürə bilərsən`,'#sifaris');draw()}
  else if(d.no)twice(b,'Müştəri ləğvi görəcək. Əminsən?',()=>{const o=ord(d.no),g=bag(o.bag);o.st='shop';if(g)g.left=0;note(`${shop(o.s).n} boğçanı verə bilmir. Əvəzinə baxın`,'#sifaris');draw()});
  else if('give' in d){S.hung[S.shop]--;save();magaza();toast('Bir boğça sahibinə çatdı')}
  else if(d.it){S.dr.it[d.it]=(S.dr.it[d.it]||0)+1;$('aX').textContent='';buzz(6);form();save();$('pal').querySelector(`[data-it="${d.it}"]`)?.focus({preventScroll:true})}
  else if(d.qn){S.dr.q=Math.max(1,Math.min(99,S.dr.q+ +d.qn));form();save()}
  else if(d.q){const g=bag(d.b);g.left=Math.max(0,Math.min(99,g.left+ +d.q));draw()}
  else if(d.tq){const g=bag(d.b),r=resv(g);g.tq=Math.max(r,Math.min(99,(g.tq||0)+ +d.tq));g.tl=g.tq-r;save();magaza()}
  else if(d.pin){if(!picking)pick(d.pin,true)}
  else if('dd' in d){S.dd=+d.dd;save();days();view()==='xerite'?(sel='',xerite(1)):grid()}
  else if(d.map){$$('dialog').forEach(x=>x.open&&x.close());goMap(d.map)}
  else if('posit' in d){picking=S.shop;location.hash='xerite'}
  else if(d.edit){const g=bag(d.edit);S.edit=g.id;S.dr={it:{...g.items},q:g.left||g.q,e:g.e,rep:g.rep!==false,V:fx(g.v),S:fx(g.p0),F:fx(g.p1),N:g.n,D:g.d,A:g.a};$('aX').textContent='';form();save();$('fs').scrollIntoView({block:'start',behavior:'smooth'})}
  else if(d.pause){const g=bag(d.pause);g.on=!g.on;save();magaza()}
  else if(d.del)twice(b,'Əminsən?',()=>{S.bags=S.bags.filter(g=>g.id!==d.del);if(S.edit===d.del)clearForm();save();magaza();toast('Silindi')});
  else if('jc' in d){S.jd.c=+d.jc;save();qosul()}
  else if(d.c){d.c==='a'?S.ca=Math.max(1,Math.min(60,S.ca+ +d.d)):S.cb=Math.max(1,Math.min(20,S.cb+ +d.d*.5));save();qosul()}
  else if(d.alg){S.alg=S.alg.includes(d.alg)?S.alg.filter(x=>x!==d.alg):[...S.alg,d.alg];save();profil()}
  else if(d.st){const s=shop(d.st),w=s.st;s.st=w==='ok'?'off':'ok';if(w==='wait')note(s.n+' təsdiqləndi, boğçaları görünür','#magaza');draw()}
  else if(b.id==='reset')twice(b,'Hər şey silinəcək. Bir də toxun',()=>{S=fresh();reelKey='';fill();delete d.ok;b.textContent='Sınağı sıfırla';draw();toast('Sıfırlandı')})});
 demoInit();
 setInterval(()=>{if(document.hidden)return;const day=S.day;roll();if(day!==S.day||(isReal()&&peek===null&&intro===null&&!$('clk').textContent.includes(hm(T()))))draw()},15000);}
start({});
}

if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register(RT+'sw.js');
