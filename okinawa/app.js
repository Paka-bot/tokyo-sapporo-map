{
const C=window.CITY,TO=[].concat(C.to||[]);
const $=s=>document.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=u=>/^https?:\/\//.test(u||'')?esc(u):'';
// 종류: [이름, 묶음, 아이콘]
const CAT={
sight:['관광명소','see','<path d="M12 3v3M8 21V10l4-4 4 4v11M4 21h16M10 21v-4h4v4"/>'],
view:['전망·야경','see','<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/>'],
museum:['미술관·전시','see','<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m4 17 5-5 4 4 3-3 4 4"/><circle cx="15.5" cy="8.5" r="1.4"/>'],
arch:['건축','see','<path d="M4 21V8l8-5 8 5v13M4 12h16M9 21v-9M15 21v-9M2 21h20"/>'],
shrine:['절·신사','walk','<path d="M3 5c6 1.6 12 1.6 18 0M5 10h14M7 6v15M17 6v15"/>'],
park:['공원·정원','walk','<path d="M12 21v-7M12 14c-4 0-6-2.4-6-5.5S8.700 3 12 3s6 2.400 6 5.500S16 14 12 14zM7 21h10"/>'],
walk:['골목·산책','walk','<circle cx="13" cy="4.500" r="1.700"/><path d="m9 21 2.500-6-2-3 1.500-4.500 3 3 3 1M11 8 8 10v3M12.500 15l3 6"/>'],
rest:['쉴 곳','walk','<path d="M5 11V6.500A2.500 2.500 0 0 1 7.500 4h9A2.500 2.500 0 0 1 19 6.500V11M3 12.500a2 2 0 0 1 4 0V15h10v-2.500a2 2 0 0 1 4 0V19H3zM6 19v2M18 19v2"/>'],
shop:['쇼핑·시장','buy','<path d="M5 8h14l1 13H4zM8.500 8V7a3.500 3.500 0 0 1 7 0v1"/>'],
vintage:['빈티지·레코드·헌책','buy','<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.500"/><path d="M12 6a6 6 0 0 1 6 6"/>'],
exp:['체험','do','<path d="M12 3l2.200 5.300 5.800.5-4.400 3.700 1.400 5.500-5-3-5 3 1.400-5.500L4 8.800l5.800-.5z"/>'],
game:['애니·게임','do','<rect x="2.500" y="7" width="19" height="11" rx="5"/><path d="M8 10.500v4M6 12.500h4M15.500 11.500h.01M17.500 14h.01"/>'],
bath:[C.bath||'센토·온천','do','<path d="M4 13c0 5 3.500 8 8 8s8-3 8-8zM8 10c-1.500-2 1.500-3 0-6M12 10c-1.500-2 1.500-3 0-6M16 10c-1.500-2 1.500-3 0-6"/>'],
stage:['공연·스포츠','eve','<path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>'],
night:['밤거리','eve','<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/>'],
snow:['스키·눈놀이','do','<path d="M12 2v20M3.500 7l17 10M20.500 7l-17 10M12 6 9.500 4M12 6l2.500-2M12 18l-2.500 2M12 18l2.500 2M6.500 8.800 6 5.800M6.500 8.800 3.700 9.800M17.500 15.200l.5 3M17.500 15.200l2.800-1"/>'],
beach:['해변','do','<path d="M2 20c2-1.500 4-1.500 6 0s4 1.500 6 0 4-1.500 6 0M12 17 9 7M3.500 11.500C4 6 8 3 12.500 4.500c4 1 6 4.500 5.500 8z"/>'],
dive:['스노클링·배','do','<path d="M3 8a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3h-1.500l-1.500-2h-3L7.500 14H6a3 3 0 0 1-3-3zM21 3v11a4 4 0 0 1-4 4M4 20c2-1.300 4-1.300 6 0s4 1.300 6 0"/>'],
golf:['골프','do','<path d="M8 18V3l9 4-9 4M4 20c3-2.500 13-2.500 16 0"/><circle cx="17" cy="16.500" r="1.300"/>'],
event:[C.ev||'1월 이벤트','eve','<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>']};
// 먹을거리 종류. 넷째 값은 버튼에 쓰는 짧은 이름
const EAT={
okisoba:['오키나와 소바','noo','<path d="M2.500 12h19a9.500 9.500 0 0 1-6 8v1.500h-7V20a9.500 9.500 0 0 1-6-8zM6 9c1.500-2 3 0 4.500-2s3 0 4.500-2 2 0 3 0M9 15h6"/>'],
ryukyu:['류큐 향토요리','ric','<path d="M2.500 15h19M4.500 15l1.500 4.500h12l1.500-4.500M5 12a3 3 0 0 1 6 0M13 12a3 3 0 0 1 6 0M8 6.500V8M16 6.500V8M12 4v2"/>'],
ramen:['라멘','noo','<path d="M3 12h18a9 9 0 0 1-6 7.800V21H9v-1.200A9 9 0 0 1 3 12zM8 12V6M12 12V5M21 3 9.500 8.500"/>'],
noodle:['소바·우동','noo','<path d="M3 15h18l-2 6H5zM6.500 15c0-4 3-3 3-8M11.500 15c0-4 3-3 3-8M16.500 15c0-4 3-3 3-8"/>'],
sushi:['스시','fis','<path d="M3.500 13c0-4.500 4-7 8.500-7s8.500 2.500 8.500 7zM5 13v3a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-3M10 6.300 8 13M15 6.700 13.500 13"/>'],
seafood:['해산물','fis','<path d="M2.500 12c3.500-5.500 10-6 14.500-1.500L21.500 7v10L17 13.500C12.500 18 6 17.500 2.500 12zM7.500 11h.01"/>'],
tempura:[C.temp||'덴푸라','fis','<path d="M4 20c-1-7 4-13 12-13M4 20c7 1 13-4 13-12M16 7l4-4M17 8l4-1M8 12.500l3.500 3.500"/>'],
unagi:['장어','fis','<path d="M3 7h18v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM6 11.500c2-2 4 2 6 0s4 2 6 0M6 15.500c2-2 4 2 6 0s4 2 6 0"/>'],
steak:['스테이크','mea','<path d="M4 13c0-5 4-8 9-8 4.500 0 7.500 2.500 7.500 6 0 4-3 4-5 5.500S12.500 20 9.500 20 4 17 4 13z"/><circle cx="14.500" cy="10" r="1.800"/>'],
agu:['아구 돼지','mea','<path d="M4 12a7.500 6.500 0 0 1 15 0c0 2-1 4-2.500 5v3h-2.500v-2h-5v2H6.500v-3C5 16 4 14 4 12zM6 7 5 4l4 1.500M19 11.500h2M9 11h.01"/>'],
yakiniku:['야키니쿠','mea','<path d="M4.500 9.500C5.500 5 12 3 16.500 5s5.500 8 2 11-7 .5-9 2.500-6 .5-5.500-3S3.500 13 4.500 9.500z"/><circle cx="14.500" cy="9.800" r="2.200"/>'],
sukiyaki:['스키야키','mea','<path d="M4 11h16v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 11h20M9 7.500c-1.500-1.500 1.500-2.500 0-4.500M14.500 7.500c-1.500-1.500 1.500-2.500 0-4.500"/>'],
katsu:['돈카쓰','mea','<path d="M3.500 14C3 9 7 5 12.500 5S21 8.500 20.500 12.500 16 19 11.500 19 4 18 3.500 14zM8 8.500l1.500 9M12.500 6.500l1.500 11M17 7.500l.5 8"/>'],
yakitori:['야키토리','mea','<path d="M3 21 21 3M6.500 13.500l4 4 3-3-4-4zM11.500 8.500l4 4 3-3-4-4z"/>'],
curry:[C.curry||'카레','ric','<path d="M2 13h20c0 4-4.500 7-10 7S2 17 2 13zM5 13c0-4 3-6.500 6-6.500M11 13c0-3.500 2-5.500 4.500-5.500S19.500 9.500 19.500 13"/>'],
yoshoku:['양식','ric','<path d="M4 3v6a2.500 2.500 0 0 0 5 0V3M6.500 3v18M18 14V3c-2.500 1-4 4-4 7.500V14zM18 14v7"/>'],
burger:['버거·피자','ric','<path d="M4 10c0-4 4-6 8-6s8 2 8 6zM3 13.500h18M5 17h14a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z"/>'],
taco:['타코·타코라이스','ric','<path d="M2.500 17a9.500 9.500 0 0 1 19 0zM6 11c-.5-2 1-3.500 2.500-3 .5-2 3-2.500 4-1 1.500-1 3.500 0 3.500 2M8 14h.01M12 12.500h.01M16 14h.01"/>'],
pork:['포크타마고·도시락','ric','<path d="M4 7h16v10H4zM4 11h16M4 14h16M8 7v10"/>'],
chinese:['중식','ric','<path d="M2.500 16C2.500 9.500 6.500 6 12 6s9.500 3.500 9.500 10c-4 3-15 3-19 0zM8 8.500l1 4M12 7.500V12M16 8.500l-1 4"/>'],
monja:['몬자·철판','ric','<circle cx="12" cy="12" r="9"/><path d="M7 10c3 2 7-2 10 0M7 14.500c3 2 7-2 10 0"/>'],
shokudo:['정식','ric','<path d="M3 12h18a9 9 0 0 1-6 8H9a9 9 0 0 1-6-8zM6 12c0-4 3-6.500 6-6.500s6 2.500 6 6.500"/>'],
izakaya:['이자카야','bar','<path d="M17 11h1a3 3 0 0 1 0 6h-1M9 12v5M13 12v5M5 8v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8M4 4h14v4H4z"/>'],
cafe:['카페','caf','<path d="M17 9h1a3.500 3.500 0 0 1 0 7h-1M4 9h13v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM8 3v2.500M13 3v2.500"/>'],
kissa:['킷사','caf','<path d="M5 6h11v5a5.500 5.500 0 0 1-11 0zM16 7h1.500a2.500 2.500 0 0 1 0 5H16M3 20.500h15M8 17l5 0"/>'],
sweets:[C.sweet||'디저트','caf','<path d="M4 20h16v-7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2zM4 15.500c2 1.500 3.500-1.500 5.500 0s3.500-1.500 5.500 0 3 0 5-.5M12 11V7M12 4v.01"/>'],
wagashi:['화과자','caf','<circle cx="12" cy="5" r="2.700"/><circle cx="12" cy="10.500" r="2.700"/><circle cx="12" cy="16" r="2.700"/><path d="M12 18.700V22"/>'],
jin:['징기스칸','mea','<path d="M3 14a9 6.500 0 0 1 18 0zM2 14h20M6 18h12M9 10.500l1.500-2M13 10l1.500-2"/>'],
zangi:['잔기·닭튀김','mea','<path d="M14.500 4a5.500 5.500 0 0 1 5.500 5.500c0 4-4 7.500-8.500 7.500L8 20.500a2 2 0 1 1-2.800-.200A2 2 0 1 1 5 17.500L8.500 14C8 9 10.500 4 14.500 4z"/>'],
beer:[C.beer||'맥주·위스키','bar','<path d="M6 3h12l-1.500 9a4.500 4.500 0 0 1-9 0zM12 16.500V21M8 21h8M6.700 7.500h10.600"/>'],
parfait:['시메 파르페','caf','<path d="M6 8h12l-4 9h-4zM12 17v4M8.500 21h7M8 8a4 4 0 0 1 8 0M12 4V2.500"/>'],
icecream:['소프트아이스크림','caf','<path d="M8 12h8l-4 9.500zM7 12a3 3 0 0 1 .5-5.500 4.500 4.500 0 0 1 9 0A3 3 0 0 1 17 12z"/>'],
pan:['빵','caf','<path d="M5 11a4 4 0 0 1 2-7.500h10A4 4 0 0 1 19 11v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/>']};
Object.assign(CAT,{range:['연습장·골프숍','do','<path d="M12 20v-5M8.500 20h7M12 15a5.500 5.500 0 1 0 0-11 5.500 5.500 0 0 0 0 11zM10.500 8h.01M13.500 8h.01M12 10.500h.01"/>'],stay:['숙소','do','<path d="M3 19V7M3 15h18v4M21 15v-2a3 3 0 0 0-3-3h-7v5M7 12.500a1.600 1.600 0 1 0 0-3.200 1.600 1.600 0 0 0 0 3.200z"/>']});const GOLFK=['golf','stay','range'],PLAY=[...new Set([...(C.ord||[]),...Object.keys(CAT)])].filter(k=>!GOLFK.includes(k));Object.assign(CAT,EAT);for(const k in CAT)CAT[k][1]=k;const EATK=Object.keys(EAT),CK=()=>S.mode==='eat'?EATK:S.mode==='golf'?GOLFK:PLAY;
const PIN={beach:'#0a7fa8',dive:'#1f5fae',golf:'#2f7d32',range:'#6b7a1e',ryukyu:'#a3264a',stay:'#6a4bb0',okisoba:'#b5480f',steak:'#a8322a',agu:'#b0487a',taco:'#8a6a00',pork:'#a35a12',noo:'#c8501c',fis:'#1f73b7',mea:'#b8323a',ric:'#946400',bar:'#7a4cc0',caf:'#7b4a2a',see:'#1f73b7',walk:'#2c8a52',do:'#c2461d',buy:'#9a6800',eve:'#7a4cc0',sight:'#2171cc',view:'#735cc7',museum:'#127d9d',arch:'#9a6332',shrine:'#bd4334',park:'#0d8937',walk:'#657d0a',rest:'#08856a',shop:'#b54076',vintage:'#916a0b',exp:'#b25201',game:'#9050b4',bath:'#13808a',stage:'#a5479a',night:'#586abc',snow:'#077bab',event:'#bd404d',ramen:'#bb4717',noodle:'#548108',sushi:'#bb3f58',seafood:'#0278b6',tempura:'#8c6d08',unagi:'#00837e',yakiniku:'#bd413f',sukiyaki:'#9e4aa4',katsu:'#9f6202',yakitori:'#b74c05',curry:'#7f7301',yoshoku:'#4a69ce',burger:'#ab5803',chinese:'#bd4238',monja:'#687c02',shokudo:'#118659',izakaya:'#765bc6',cafe:'#98643b',kissa:'#018090',sweets:'#b3417b',wagashi:'#1c882d',jin:'#ba3f60',zangi:'#996605',beer:'#896f09',parfait:'#a74696',icecream:'#087e9b',pan:'#956806'};
const ic=(k)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${CAT[k][2]}</svg>`;
const TP=e=>e.map((v,i)=>i>3&&i%2===0?v*1.28:v),TS=e=>typeof e==='number'?e*1.16:Array.isArray(e)&&e[0]==='interpolate'?e.map((v,i)=>i>3&&i%2===0?(typeof v==='number'?v*1.16:['*',1.16,v]):v):e;
// ── 골프 ──
const HD0=(h,i)=>h.hoods.find(x=>x.i===i)?.n||'';
const m2=y=>Math.round(y*.9144),gprice=p=>+((/[\d,]{4,}(?=(~[\d,]{4,})?엔)/.exec((p.gf?.wd||'').split('확인 필요')[0])||[''])[0].replace(/,/g,''))||1e9;
const gsort=L=>S.gs==='price'?[...L].sort((a,b)=>gprice(a)-gprice(b)):S.gs==='air'?[...L].sort((a,b)=>(GL.c[a.id]?.ap||999)-(GL.c[b.id]?.ap||999)):L;
function golfView(L,filt){const C0=L.filter(p=>p.c==='golf'),ST=L.filter(p=>p.c==='stay'),RA=L.filter(p=>p.c==='range'),E0=S.flags.has('like')?L.filter(p=>!GOLFK.includes(p.c)):[],pl=S.hood?HD[S.hood].n:S.ward?WK[S.ward].n:'',only=S.cats.size;
  let o=`<div class="hd"><h2>${pl?esc(pl)+' 골프장':'어디서 칠까요'}</h2></div>`;
  if(!pl&&!filt)o+=`<p class="sub">골프장을 누르면 코스와 홀, 가까운 식당과 숙소가 나와요.</p><div class="hs hg">${GD.workshop?'<a href="#g-workshop">골프 워크샵 준비</a>':''}<a href="#g-golf">예약과 예절</a></div>`;
  if(S.flags.has('like'))o+=shareBox();
  if(!only||S.cats.has('golf'))o+=`<div class="wc" role="group" aria-label="순서">${[['area','지역별'],['air','공항에서 가까운 순'],['price','평일 요금 낮은 순']].map(([k,t])=>`<button class="c" type="button" data-gs="${k}" aria-pressed="${S.gs===k}">${t}</button>`).join('')}</div>`;
  if(!pl)o+=`<div class="wc" role="group" aria-label="지역">${WD.map(w=>{const n=cntW(w.k);return n?`<a class="c" data-w="${w.k}" href="#${H('w-'+w.k)}">${esc(w.n)}<small>${n}</small></a>`:''}).join('')}</div>`;else o+=`<div class="act"><a class="btn" href="#golf">오키나와 골프장 모두 보기</a></div>`;
  if(!L.length)return o+'<p class="empty">조건에 맞는 곳이 없어요. 고른 조건을 하나 풀어 보세요.</p>';
  const g=(t,l)=>l.length?`<div class="grp"><h3>${t} <small>${l.length}</small></h3>${l.map(p=>row(p,2)).join('')}</div>`:'';
  o+=S.gs==='area'&&!pl?WD.map(w=>g(esc(w.n),C0.filter(p=>inW(p,w.k)))).join(''):g(S.gs==='price'?'평일 요금 낮은 순':S.gs==='air'?'공항에서 가까운 순':'골프장',gsort(C0));
  return o+g('골프 치기 좋은 숙소',ST)+g('연습장과 골프숍',RA)+g('찜한 다른 곳',E0)}
const GNT=[['grp','단체로 먹을 곳'],['eat','식당'],['cafe','카페'],['stay','숙소'],['bath','온천·목욕'],['see','들를 만한 곳'],['px','편의점·약국·주유소']];
function gone(p){const c=GL.c[p.id],t=S.gt,tab=(k,n)=>`<button type="button" role="tab" data-gt="${k}" aria-selected="${t===k}">${n}</button>`;
  return `<div class="gtabs" role="tablist" aria-label="${esc(p.ko)}">${tab('info','소개·요금')}${tab('hole','코스·홀')}${tab('near','주변 지도')}</div>${t==='hole'?ghole(p,c):t==='near'?gnear(p,c):card(p,1)+gwk(c)}`}
function gwk(c){const w=c.wk;if(!w)return'';const R=[['comp','단체 플랜'],['party','모임 자리'],['meal','점심'],['bath','씻는 곳'],['range','연습장'],['lodge','딸린 숙소'],['bus','단체 이동'],['min','여는 시간'],['tel','전화']].filter(([k])=>w[k]);
  return R.length?`<article class="pl gwk"><h4>여럿이 칠 때</h4><dl>${R.map(([k,n])=>`<dt>${n}</dt><dd>${k==='tel'&&/^[\d-]+$/.test(w.tel)?`<a href="tel:+81${w.tel.replace(/^0|-/g,'')}">${esc(w.tel)}</a>`:esc(w[k])}</dd>`).join('')}</dl>${(w.src||[]).filter(url).length?`<p class="lk">${w.src.filter(url).map((u,i)=>`<a href="${url(u)}" target="_blank" rel="noopener">자료 ${i+1}</a>`).join('')}</p>`:''}</article>`:''}
function ghole(p,c){const h=c.hole||{},T=(h.tees||[]).filter(t=>h.nines?.some(n=>n.holes.some(x=>x.y[t.n]))),tee=T.find(t=>t.n===S.tee)||T.find(t=>/화이트|레귤러/.test(t.n))||T[0],G=c.geo.hl||[];
  let o=`<div class="hd"><h2>${esc(p.ko)}</h2></div>${h.sum?`<p class="d">${esc(h.sum)}</p>`:''}`;
  if(G.length||c.geo.gr)o+='<p class="sub">지도의 흰 선이 홀, 밝은 초록이 그린이에요. 홀 번호는 티 자리예요.</p>';else o+='<p class="sub">이 골프장은 지도 자료에 홀 모양이 아직 없어요.</p>';
  if(h.sig?.length)o+=`<div class="box gsig"><h3>승부 홀</h3><ul>${h.sig.map(x=>`<li><b>${esc(x.nine)} ${esc(x.h)}번</b> ${esc(x.t)}</li>`).join('')}</ul></div>`;
  if(T.length>1)o+=`<div class="wc" role="group" aria-label="티 고르기">${T.map(t=>`<button class="c" type="button" data-tee="${esc(t.n)}" aria-pressed="${t===tee}">${esc(t.n)}${t.yd?`<small>${m2(t.yd).toLocaleString()}m</small>`:''}</button>`).join('')}</div>`;
  if(tee?.rt)o+=`<p class="sub">${esc(tee.rt)}</p>`;
  const row=(k,n,pr,y,hc,t,a)=>{const B=G.some(g=>g.k===k);return `<${B?'button type="button" data-gh="'+k+'"':'div'} class="gh${S.gh===k?' on':''}"><b class="no"${G.length>18?` style="background:${NC[gnx(k)%4]}"`:''}>${n}</b><span class="pa">${pr?'파 '+pr:''}</span><span class="yd">${y?`${a||m2(y)}m${a?'':`<small>${y}야드</small>`}`:''}</span><span class="hc">${hc?'난이도 '+hc:''}</span>${t?`<span class="ti">${esc(t)}</span>`:''}</${B?'button':'div'}>`};
  if(h.nines?.length)for(const[i,n]of h.nines.entries()){const s=n.holes.reduce((a,x)=>a+(x.p||0),0),y=tee?n.holes.reduce((a,x)=>a+(x.y[tee.n]||0),0):0;o+=`<section class="gn9"><h3>${esc(n.n||(i?'인':'아웃'))} <small>${s?'파 '+s:''}${y?` · ${m2(y).toLocaleString()}m`:''}</small></h3>${n.holes.map(x=>row(i+'-'+x.h,x.h,x.p,tee&&x.y[tee.n],x.hc,x.t)).join('')}</section>`}
  else if(G.length)for(const k of[...new Set(G.map(g=>gnx(g.k)))])o+=`<section class="gn9"><h3>${G.length>18?`코스 ${k+1}`:k?'인':'아웃'} <small>지도에서 잰 대략 거리</small></h3>${G.filter(g=>gnx(g.k)===k).map(g=>row(g.k,g.r,g.p,1,0,'',Math.round(g.m/5)*5)).join('')}</section>`;
  else o+='<p class="sub">홀별 거리표는 찾지 못했어요. 아래 공식 안내에서 확인하세요.</p>';
  if(h.nines?.some(n=>n.holes.some(x=>x.hc)))o+='<p class="sub">난이도는 1이 가장 어려운 홀이에요.</p>';
  const A=[...(url(h.pic)?[{t:'공식 코스 안내',u:h.pic}]:[]),...(h.src||[]).filter(x=>x.u!==h.pic)].filter(x=>url(x.u)).slice(0,5);
  return o+(A.length?`<p class="lk">${A.map(x=>`<a href="${url(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a>`).join('')}</p>`:'')}
function gitems(c){const o=[];for(const[k]of GNT){if(S.gn!=='all'&&S.gn!==k)continue;for(const x of(c.nb[k]||[]).slice(0,S.gn==='all'&&k!=='grp'?4:99)){if(k==='px')o.push({k,t:x[0],n:x[1],lo:x[2],la:x[3],min:x[4],km:x[5],kd:x[6]});else if(ID[x[0]])o.push({k,p:ID[x[0]],min:x[1],km:x[2]})}}return o}
function gnear(p,c){const I=gitems(c),N=GNT.filter(([k])=>c.nb[k]?.length);NR=[];
  return `<div class="hd"><h2>${esc(p.ko)} 주변</h2></div><div class="wc" role="group" aria-label="주변에서 볼 것">${[['all','모두'],...N].map(([k,t])=>`<button class="c" type="button" data-gn="${k}" aria-pressed="${S.gn===k}">${t}</button>`).join('')}</div>${N.filter(([k])=>S.gn==='all'||S.gn===k).map(([k,t])=>{const L=c.nb[k],M=I.filter(x=>x.k===k);return `<div class="grp"><h3>${t}</h3>${M.map(x=>{const em=`<em>차로 ${x.min}분<small>${x.km}km</small></em>`;if(x.p){const q=x.p;return `<button class="nr g-${CAT[q.c][1]}" type="button" data-near="${q.id}"><i>${ic(q.c)}</i><span><b>${esc(nm(q))}</b>${q.d?`<span class="cl">${esc(q.d)}</span>`:''}<small>${[CAT[q.c][0],q.grp,q.m?q.price:q.c==='stay'?q.info:''].filter(Boolean).map(esc).join(' · ')}</small></span>${em}</button>`}
    NR.push({t:x.t,n:x.n,lo:x.lo,la:x.la,k:x.kd||'',h:'',f:''});return `<button class="nr" type="button" data-ni="${NR.length-1}">${pic(x.t)}<span><b>${esc(x.n)}</b><small>${esc(x.kd||POI[x.t][3])}</small></span>${em}</button>`}).join('')}${M.length<L.length?`<button class="btn morebtn" type="button" data-gn="${k}">${t} ${L.length}곳 모두 보기</button>`:''}</div>`}).join('')}<p class="sub">시간은 도로 길이로 셈한 어림이에요. 출퇴근 시간에는 더 걸려요.</p>`}
function gact(d){if(d.gs){S.gs=d.gs;draw();return}if(d.tee){S.tee=d.tee;const y=$('#panel').scrollTop;panel();$('#panel').scrollTop=y;return}
  if(d.gt){S.gt=d.gt;S.gh=null;draw();$('#panel').scrollTop=0;if(narrow()&&S.sh==='peek')sheet('half');gview();return}
  if(d.gn){S.gn=d.gn;draw();$('#panel').scrollTop=0;gview();return}
  S.gh=S.gh===d.gh?null:d.gh;$$('.gh').forEach(b=>b.classList.toggle('on',b.dataset.gh===S.gh));if(narrow()&&S.sh==='full')sheet('half');gpaint();gview()}
function gtap(q){if(q.gid)return pick(q.gid);if(q.px){const x=JSON.parse(q.px);return spot({properties:x})}if(q.hk){if(S.gt!=='hole'){S.gt='hole';draw()}S.gh=null;gact({gh:q.hk});$('.gh.on')?.scrollIntoView({block:'nearest'})}}
function gview(){const p=gon();if(!p||!map)return;const c=GL.c[p.id],b=new maplibregl.LngLatBounds(),g=c.geo,h=S.gh&&g.hl?.find(x=>x.k===S.gh);
  if(S.gt==='near'){b.extend([p.lo,p.la]);((I)=>{const a=I.filter(x=>x.min<=15);return S.gn==='all'&&a.length>5?a:I})(gitems(c)).forEach(x=>b.extend(x.p?[x.p.lo,x.p.la]:[x.lo,x.la]));return fit(b,15)}
  if(h){h.L.forEach(x=>b.extend(x));return fit(b,17)}
  const L=[...(g.hl||[]).flatMap(x=>x.L),...(g.gr||[]).flat()];(L.length>8?L:g.out?.length?g.out:[[p.lo-.006,p.la-.005],[p.lo+.006,p.la+.005]]).forEach(x=>b.extend(x));fit(b,16)}
const poly=(L,p)=>({type:'Feature',properties:p,geometry:{type:'Polygon',coordinates:[L]}});
function glayers(){if(map.getSource('gc'))return;const e=FC([]);for(const s of['gc','gh','gn'])map.addSource(s,{type:'geojson',data:e});
  const A=l=>map.addLayer(l,'pin'),F=(id,k,c,o)=>A({id,type:'fill',source:'gc',filter:['==',['get','k'],k],minzoom:k==='out'?9:11.500,paint:{'fill-color':c,'fill-opacity':o}});
  F('gout','out','#7cc07a',.45);F('gfw','fw','#9ad884',.8);F('gwt','wt','#58aee6',.9);F('gbk','bk','#f2dca6',1);F('ggr','gr','#c9f58e',1);
  A({id:'ggl',type:'line',source:'gc',filter:['==',['get','k'],'gr'],minzoom:13,paint:{'line-color':'#2f7d32','line-width':1.200}});
  A({id:'ghc',type:'line',source:'gh',filter:['==',['geometry-type'],'LineString'],minzoom:12.500,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':['case',['==',['get','on'],1],'#a8330c','#1f5c23'],'line-width':['case',['==',['get','on'],1],9,5]}});
  A({id:'ghl',type:'line',source:'gh',filter:['==',['geometry-type'],'LineString'],minzoom:12.500,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':['case',['==',['get','on'],1],'#ffb38f','#ffffff'],'line-width':['case',['==',['get','on'],1],5,2.400]}});
  map.addLayer({id:'ghb',type:'circle',source:'gh',filter:['==',['geometry-type'],'Point'],minzoom:13,paint:{'circle-radius':['case',['==',['get','on'],1],16,12.500],'circle-color':['case',['==',['get','on'],1],'#d1491c',['get','c']],'circle-stroke-color':'#fff','circle-stroke-width':2}});
  map.addLayer({id:'ghn',type:'symbol',source:'gh',filter:['==',['geometry-type'],'Point'],minzoom:13,layout:{'text-field':['get','n'],'text-font':['Pretendard Variable'],'text-size':15,'text-allow-overlap':true,'text-ignore-placement':true},paint:{'text-color':'#fff'}});
  map.addLayer({id:'gnp',type:'symbol',source:'gn',layout:{'icon-image':['get','i'],'icon-size':['get','z'],'icon-anchor':['get','a'],'icon-allow-overlap':true,'symbol-sort-key':['get','o'],'text-field':['get','n'],'text-font':['Pretendard Variable'],'text-size':14.500,'text-variable-anchor':['top','right','left','bottom'],'text-radial-offset':1.250,'text-justify':'auto','text-max-width':8,'text-optional':true},paint:{'text-color':'#2d2621','text-halo-color':'#fff','text-halo-width':2}});
  map.setPaintProperty('gnp','text-color','#2d2621');map.setPaintProperty('gnp','text-halo-color','#ffffff')}
let GCF=null;const NC=['#1f5c23','#1f4f9c','#8a4a0c','#6a3fb0'],gnx=k=>+(/\d+/.exec(k.split('-')[0])||[0])[0];
function gpaint(){if(S.mode!=='golf'&&!map.getSource('gc'))return;glayers();const on=S.mode==='golf',p=gon();
  if(on&&!GCF){GCF=[];for(const[i,c]of Object.entries(GL.c)){const g=c.geo;if(g.out?.length)GCF.push(poly(g.out,{k:'out',id:i}));for(const k of['fw','wt','bk','gr'])for(const L of g[k]||[])GCF.push(poly(L,{k,id:i}))}map.getSource('gc').setData(FC(GCF))}
  for(const l of['gout','gfw','gwt','gbk','ggr','ggl','ghc','ghl','ghb','ghn','gnp'])map.setLayoutProperty(l,'visibility',on?'visible':'none');if(!on)return;
  const HL=(p?[p.id]:Object.keys(GL.c)).flatMap(i=>(GL.c[i].geo.hl||[]).flatMap(h=>{const q={hk:p?h.k:'',n:String(h.r||''),c:NC[gnx(h.k)%4],on:+(!!p&&S.gh===h.k)};return[{type:'Feature',properties:q,geometry:{type:'LineString',coordinates:h.L}},...(p&&S.gt!=='near'?[pt(h.L[0][0],h.L[0][1],q)]:[])]}));map.getSource('gh').setData(FC(HL));
  const N=p&&S.gt==='near'?[pt(p.lo,p.la,{i:'p-golf',z:1.350,a:'center',n:p.ko,o:-1}),...gitems(GL.c[p.id]).map((x,i)=>x.p?pt(x.p.lo,x.p.la,{gid:x.p.id,i:'p-'+x.p.c,z:x.p.m?.95:1,a:x.p.m?'bottom':'center',n:nm(x.p).replace(/\(.*?\)/g,'').trim(),o:i}):pt(x.lo,x.la,{px:JSON.stringify({t:x.t,n:x.n,lo:x.lo,la:x.la,k:x.kd||'',h:'',f:''}),i:'o-'+x.t,z:.9,a:'center',n:'',o:90+i}))]:[];map.getSource('gn').setData(FC(N))}
const PSZ=['interpolate',['linear'],['zoom'],12.500,.34,13.200,.42,13.800,.52,14.600,.8,15.200,.95,17,1.250].map((v,i)=>i>3&&i%2===0?v*1.28:v),PTF=['step',['zoom'],'',13.900,['case',['==',['get','k'],0],['get','n'],'']];
const HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-8-4.700-8-10.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15.300 12 20 12 20z"/></svg>';
const LS=C.key+'-play-likes';let likes=new Set;try{likes=new Set(JSON.parse(localStorage.getItem(LS)||'[]'))}catch{}
const FL={gbath:['목욕탕 있는 곳',p=>/욕탕|욕장|사우나|온천/.test((p.gf?.bath||'')+(GL.c[p.id]?.wk?.bath||'')+(p.c==='stay'?p.info:''))],gcomp:['시상식 자리 있는 곳',p=>/룸|개별실|회의실|연회|\d+(명|석|인)/.test(GL.c[p.id]?.wk?.party||'')&&!/없어요/.test(GL.c[p.id].wk.party.split('.')[0])],glodge:['숙소 딸린 곳',p=>!!GL.c[p.id]?.wk?.lodge],g45:['공항에서 45분 안',p=>GL.c[p.id]?.ap<=45],ghole:['홀별 정보 있는 곳',p=>!!GL.c[p.id]?.hole?.nines?.length],grp:['단체 자리',p=>!!p.grp],flat:['계단 없는 곳',p=>p.ez?.step===0],chair:['휠체어·유모차',p=>!!p.ez?.chair],hg:['한국어 안내',p=>/한국어/.test(p.ez?.kr||'')],menu:['한국어·사진 메뉴',p=>/한국어|사진/.test(p.ez?.kr||'')],card:['카드 되는 곳',p=>/카드/.test(p.ez?.pay||'')&&!/불가|안 /.test(p.ez.pay)],pkg:['주차 되는 곳',p=>!!p.pk&&!/^(없음|전용 없음|주차장 없)/.test(p.pk)],like:['찜한 곳',p=>likes.has(p.id)],loc:['현지인 추천',p=>p.k==='local'||p.k==='hidden'],hid:['숨은 곳',p=>p.k==='hidden'],cheap:['2천 엔 안팎까지',p=>p.pr&&p.pr<=2200],walkin:['예약 없이',p=>p.m?/불가/.test(p.book||''):p.walkin],free:['무료',p=>p.free],indoor:['비 오는 날',p=>p.indoor],late:['밤 8시 이후도',p=>p.late],open:['쉬는 곳 빼기',p=>!['closed','out'].includes(st(p))]};
const FK={golf:['like','g45','gcomp','gbath','glodge','ghole','pkg'],play:['like','flat','pkg','free','chair','hg','loc','hid','walkin','indoor','late','open'],eat:['like','grp','menu','pkg','card','loc','hid','open','cheap','walkin']};
const S={mode:'play',v:'map',cats:new Set,flags:new Set,hood:null,zn:null,ward:null,q:'',sel:null,poi:null,one:false,limit:24,day:'',date:'',near:false,nt:'play',at:null,got:null,gk:'',gt:'info',gn:'all',gh:null,gs:'area',tee:''};
const POOL=m=>m==='eat'?EE:m==='golf'?GO:PP,MD=p=>p.m?'eat':GOLFK.includes(p.c)?'golf':'play',gon=()=>S.one&&!S.poi&&GL.c[S.sel]?ID[S.sel]:null;
let GO=[],GL={c:{},stay:[],grp:{}},P=[],PP=[],EE=[],HD={},WD=[],WK={},AR={},EV=[],GD={},BST={best:{},themes:[]},TH={},BX={},map=null,ready=false,selMk=null,atMk=null,ID={};
const smooth=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
const MQ=matchMedia('(max-width:820px)'),narrow=()=>MQ.matches;
// 가는 날에 쉬는지: 자료에 적힌 요일로만 판단하고, 애매하면 '확인'으로 둔다
const HOL=['2026-12-31','2027-01-01','2027-01-11','2027-02-11','2027-02-23','2027-03-21','2027-03-22','2027-04-29','2027-05-03','2027-05-04','2027-05-05','2027-07-19','2027-08-11','2027-09-20','2027-09-23','2027-10-11','2027-11-03','2027-11-23'],WDN='일월화수목금토';
const jst=(n=0)=>new Date(Date.now()+n*864e5).toLocaleDateString('sv-SE',{timeZone:'Asia/Tokyo'}),dow=d=>new Date(d+'T12:00Z').getUTCDay(),prev=d=>new Date(Date.parse(d+'T12:00Z')-864e5).toISOString().slice(0,10);
const today=jst();S.date=today;
const dl=d=>(d===today?'오늘':`${+d.slice(5,7)}/${+d.slice(8)}(${WDN[dow(d)]})`);
function st(p,d=S.date){if(p.from&&(d<p.from||d>p.to))return'out';if(p.cx?.includes(d))return'closed';const h=HOL.includes(d),c=p.cl||[],w=dow(d),y=prev(d);
  if(p.cn===2)return'open';if(d.slice(5)>='12-29'||d.slice(5)<='01-03')return'check';if(p.cn)return'open';
  if(c.includes(w))return!h||p.cp?'closed':p.cs?'open':'check';if(p.cs===2&&HOL.includes(y)&&c.includes(dow(y)))return'closed';if(h&&p.cp)return'closed';return p.cu?'check':c.length||p.cp?'open':''}
const stt=p=>{const s=st(p);return s==='closed'?`<i class="off">${dl(S.date)} 휴무</i>`:s==='out'?`<i class="off">${dl(S.date)}에는 안 해요</i>`:''};
const stx={closed:'쉬는 날이에요',out:'이날은 하지 않아요',open:'여는 요일이에요',check:'새해나 공휴일이거나 쉬는 날이 더 있어 확인이 필요해요','':'쉬는 요일을 찾지 못했어요. 가기 전에 확인하세요'};
const dsel=(L)=>{const n=L.filter(p=>['closed','out'].includes(st(p))).length;return `<label class="dsel"><span>가는 날</span><select data-date aria-label="가는 날">${Array.from({length:22},(_,i)=>jst(i)).map(d=>`<option value="${d}"${d===S.date?' selected':''}>${d===today?`오늘 ${+d.slice(5,7)}/${+d.slice(8)}(${WDN[dow(d)]})`:dl(d)}</option>`).join('')}</select><small>${n?`${n}곳은 쉬거나 안 해요`:'쉰다고 적힌 곳이 없어요'}</small></label>`};
const pool=()=>S.got||S.flags.has('like')?PP.concat(EE,GO):P,H=x=>S.mode!=='play'?(x==='map'?S.mode:S.mode+'-'+x):x,WHAT=()=>S.flags.has('like')?'찜한 곳':S.mode==='eat'?'먹을 곳':S.mode==='golf'?'골프장·숙소':'놀거';
const inH=(p,h)=>p.h===h||p.o.includes(h);
const inW=(p,k)=>[p.h,...p.o].some(h=>HD[h]?.wk===k);
const norm=s=>String(s).toLowerCase().replace(/[\s·]/g,'');
const FO=[0,0,2,3,3,5,6,7,17,9,9,11,12,12,12,0,3,17,18],FV={2:0,6:4,12:8,17:13};
const fold=s=>[...norm(s)].map(ch=>{const n=ch.charCodeAt(0)-44032;if(n<0||n>11171)return ch;const i=Math.floor(n/588),v=Math.floor(n%588/28),j=i>11&&i<15;return String.fromCharCode(44032+((i===13||i===14)&&v===18?9:FO[i])*588+(v===1?5:j?FV[v]??v:v)*28+n%28)}).join('');
const nk=p=>p.nk??=norm(p.ko+'|'+p.ja+'|'+(CAT[p.c]?.[0]||'')),fk=p=>p.fk??=fold(p.ko+'|'+(HD[p.h]?.n||''));
let FZ='';const setQ=()=>{const q=norm(S.q);FZ='';if(q.length<2||!/[가-힣]/.test(q))return;if(!PP.some(p=>p.s.includes(q))&&!EE.some(p=>p.s.includes(q))&&!Object.values(HD).some(h=>norm(h.n+h.w).includes(q)))FZ=fold(q)};
const qhit=p=>FZ?fk(p).includes(FZ):p.s.includes(norm(S.q)),hhit=h=>FZ?fold(h.n+'|'+h.w).includes(FZ):norm(h.n+h.jp+h.w).includes(norm(S.q));
const hit=(p,skipHood)=>(!S.got||S.got.has(p.id))&&(!S.cats.size||S.cats.has(p.c))&&[...S.flags].every(f=>FL[f][1](p))&&(!S.q||qhit(p))&&(skipHood||(S.hood?inH(p,S.hood):!S.ward||inW(p,S.ward)));
const dir=(q)=>'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(q);
const gmap=p=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.ja+' '+(p.addr||C.jp));

const NAV='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 21 3l-8 18-2.500-7.500z"/></svg>',w3=w=>w===2;
// 먹을 곳 카드
const rvs=p=>p.rv?.length?`<p class="rv"><b>다른 리뷰 사이트</b> ${p.rv.map(x=>`${url(x.u)?`<a href="${url(x.u)}" target="_blank" rel="noopener">${esc(x.s)}</a>`:esc(x.s)}${x.t?' '+esc(x.t):''}`).join(' · ')}</p>`:'',nm=p=>p.ko||p.ja,KT={famous:'유명한 곳',local:'현지인 추천',hidden:'숨은 곳'},kt=p=>KT[p.k]?`<span class="tg k-${p.k}">${KT[p.k]}</span>`:'',by=p=>p.by?.say?`<p class="by"><b>${esc(p.by.who||'추천')}</b> ${esc(p.by.say)}${url(p.by.url)?` <a href="${url(p.by.url)}" target="_blank" rel="noopener">추천 글 보기</a>`:''}</p>`:'',kb=p=>p.k==='local'||p.k==='hidden'?`<u class="k-${p.k}">${KT[p.k]}</u>`:'';
const bw=p=>BX[p.id]?`<p class="by bb"><b>이 동네 추천</b> ${esc(BX[p.id])}</p>`:'',twn=p=>p.tw?`<p class="note">${esc(p.tw)}</p>`:'';
function eatCard(p){const row=(a,b)=>b?`<dt>${a}</dt><dd>${esc(b)}</dd>`:'',g=CAT[p.c][1],q=p.ja+' '+(p.addr||(p.st||'').replace(/ ?(역|정류장)$/,'')+' '+C.jp);
  return `<article class="pl g-${g}${S.sel===p.id?' on':''}" id="p-${p.id}"><header><div><p class="tags"><span class="tg">${CAT[p.c][0]}</span>${p.li?`<span class="tg n">${esc(p.li.replace(/^(?!백명점)/,'백명점 '))}</span>`:''}${kt(p)}</p><h4>${esc(nm(p))}</h4>${p.ko?`<p class="ja" lang="ja">${esc(p.ja)}</p>`:''}</div><button class="heart" type="button" data-like="${p.id}" aria-pressed="${likes.has(p.id)}" aria-label="${esc(nm(p))} 찜하기">${HEART}</button></header>
<div class="act"><a class="btn pri" href="${esc(dir(q))}" target="_blank" rel="noopener">${NAV}길찾기</a><a class="btn" href="${esc('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q))}" target="_blank" rel="noopener">사진·별점</a></div>${C.gk&&p.la?`<div data-gx="${p.id}"></div>`:''}<div class="phs" data-phs="${p.id}"></div>
${p.d?`<p class="d">${esc(p.d)}</p>`:''}${twn(p)}${bw(p)}${by(p)}${rvs(p)}<dl>${row(dl(S.date),stx[st(p)])}${row('쉬는 날',p.off)}${row('가격',p.price)}${row('시간',p.hrs)}${row('단체 자리',p.grp)}${row('예약',p.book)}${ezr(p,row)}${row('주차',p.pk)}${row('알아 둘 것',p.tip)}${apx(p,row)}${row('가까운 역',p.st)}</dl>
<p class="lk">${txb(p)}${p.la?`<button type="button" data-around="${p.lo},${p.la},${esc(nm(p))}">이 근처 화장실·편의점</button>`:''}${url(p.src)?`<a href="${url(p.src)}" target="_blank" rel="noopener">자료</a>`:''}</p>${p.la?'':'<p class="sub">주소를 찾지 못해 지도에는 핀이 없어요. 구글 지도로 찾아 주세요.</p>'}</article>`}
const ezr=(p,row)=>{const z=p.ez||{};return p.m?row('자리',z.seat)+row('메뉴판',z.kr)+row('계산',z.pay):row('걷는 길',z.walk)+row('계단',z.stn||(z.step===0?'없어요':z.step===1?'조금 있어요':z.step===2?'많아요':''))+row('편의',[z.wc?'화장실 있음':'',z.chair?'휠체어·유모차로 다닐 수 있음':''].filter(Boolean).join(' · '))+row('언어',z.kr)},txb=p=>p.ja?`<button type="button" data-taxi="${p.id}">기사님께 보여 주기</button>`:'';
const GF=[['wd','평일'],['we','주말'],['cart','카트'],['rent','빌리는 값'],['two','둘이 치기'],['ease','코스 난이도'],['bath','씻는 곳'],['meal','식사'],['style','치는 방식'],['twilight','반나절·밤'],['dress','복장'],['kr','한국어'],['tax','이용세'],['from','공항에서']],golf=(p,row)=>p.gf?GF.map(([k,t])=>row(t,p.gf[k])).join(''):'',apx=(p,row)=>p.ap?row('핀 위치','근처를 가리키는 대략의 자리예요. 「길찾기」는 이름으로 찾아 줘요'):'';
function card(p,where){if(p.m)return eatCard(p);
  const g=CAT[p.c][1],row=(a,b)=>b?`<dt>${a}</dt><dd>${esc(b)}</dd>`:'';
  return `<article class="pl g-${g}${S.sel===p.id?' on':''}" id="p-${p.id}"><header><div>${where||p.when||p.k?`<p class="tags">${where?`${where===2?'':`<span class="tg">${CAT[p.c][0]}</span>`}${HD[p.h]?`<span class="tg n">${esc(HD[p.h].n)}</span>`:''}`:''}${p.when?`<span class="tg n">${esc(p.when)}</span>`:''}${kt(p)}</p>`:''}<h4>${esc(p.ko)}</h4><p class="ja" lang="ja">${esc(p.ja)}</p></div><button class="heart" type="button" data-like="${p.id}" aria-pressed="${likes.has(p.id)}" aria-label="${esc(p.ko)} 찜하기">${HEART}</button></header>
<div class="act"><a class="btn pri" href="${esc(dir(p.ja+' '+(p.addr||C.jp)))}" target="_blank" rel="noopener">${NAV}길찾기</a><a class="btn" href="${esc(gmap(p))}" target="_blank" rel="noopener">사진·별점</a></div>${C.gk&&p.la?`<div data-gx="${p.id}"></div>`:''}<div class="phs" data-phs="${p.id}"></div>
<p class="d">${esc(p.d)}</p>${bw(p)}${by(p)}<dl>${p.c==='stay'||p.from&&st(p)==="out"?"":row(dl(S.date),stx[st(p)])}${row(p.c==='stay'?'방과 연회장':'시간·요금',p.info)}${p.c==='stay'&&/^[\d-]+$/.test(p.tel||'')?`<dt>전화</dt><dd><a href="tel:+81${p.tel.replace(/^0|-/g,'')}">${esc(p.tel)}</a></dd>`:''}${row('걸리는 시간',p.stay)}${ezr(p,row)}${golf(p,row)}${row('들어가는 법',p.book)}${row('주차',p.pk)}${row('팁',p.tip)}${apx(p,row)}</dl>${p.jan?`<p class="note">${esc(p.jan)}</p>`:''}
<p class="lk">${txb(p)}${where!==2&&p.la?`<button type="button" data-around="${p.lo},${p.la},${esc(p.ko)}">이 근처 화장실·편의점·먹을 곳</button>`:''}${w3(where)&&p.la?`<button type="button" data-go="${p.id}">지도에서 보기</button>`:''}${url(p.src)?`<a href="${url(p.src)}" target="_blank" rel="noopener">${p.ok?'공식 안내':'자료'}</a>`:''}</p></article>`}

const dq=p=>p.ja+' '+(p.addr||(p.m?(p.st||'').replace(/ ?(역|정류장)$/,'')+' ':'')+C.jp),gdir=p=>dir(dq(p)),gsee=p=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(dq(p));
const acts=p=>`<div class="ra"><a class="gob" href="${esc(gdir(p))}" target="_blank" rel="noopener" aria-label="${esc(nm(p))} 길찾기">${NAV}길찾기</a><a class="sob" href="${esc(gsee(p))}" target="_blank" rel="noopener" aria-label="${esc(nm(p))} 구글 사진과 별점">사진·별점</a></div>`;
const hrt=p=>`<button class="heart" type="button" data-like="${p.id}" aria-pressed="${likes.has(p.id)}" aria-label="${esc(nm(p))} 찜하기">${HEART}</button>`;
const tb=p=>`<i class="tb" data-ph="${p.id}">${ic(p.c)}</i>`;
const erow=(p,w)=>`<div class="rw g-${CAT[p.c][1]}" id="p-${p.id}"><button class="nr" type="button" data-near="${p.id}">${tb(p)}<span><b${p.ko?'':' lang="ja"'}>${esc(nm(p))}</b>${p.d?`<span class="cl">${esc(p.d)}</span>`:''}${p.hrs?`<span class="inf">${esc(p.hrs)}${p.off&&!p.hrs.includes(p.off)?' · '+esc(p.off):''}</span>`:''}<small>${[w?CAT[p.c][0]:'',w===1&&HD[p.h]?HD[p.h].n:'',p.price||(p.d?'':p.st),p.off&&!p.d?p.off:''].filter(Boolean).map(esc).join(' · ')}${stt(p)}${kb(p)}</small></span></button>${hrt(p)}${acts(p)}</div>`;
const gfs=p=>p.gf?[GL.c[p.id]?.ap?`공항에서 차로 ${GL.c[p.id].ap}분쯤`:'',p.gf.holes?p.gf.holes+'홀':'',(m=>m?'평일 '+m[0]:'')(/[\d,]{4,}(~[\d,]{4,})?엔/.exec((p.gf.wd||'').split('확인 필요')[0]))].filter(Boolean):[];
const row=(p,w)=>p.m?erow(p,w):`<div class="rw g-${CAT[p.c][1]}" id="p-${p.id}"><button class="nr" type="button" data-near="${p.id}">${tb(p)}<span><b>${esc(p.ko)}</b><span class="cl">${esc(p.d)}</span>${p.info&&!p.gf?`<span class="inf">${esc(p.info)}</span>`:''}${p.ez?.step===0?'<span class="inf ok">계단 없이 볼 수 있어요</span>':''}<small>${[w?CAT[p.c][0]:'',w&&w!==2&&HD[p.h]?HD[p.h].n:'',p.when,p.free?'무료':'',...gfs(p),p.gf?'':p.stay].filter(Boolean).map(esc).join(' · ')}${stt(p)}${kb(p)}</small></span></button>${hrt(p)}${acts(p)}</div>`;
const cnt=h=>pool().filter(p=>hit(p,1)&&inH(p,h)).length,cntW=k=>pool().filter(p=>hit(p,1)&&inW(p,k)).length;
const thumb=h=>h.ph?`<img src="thumb/${h.i}.jpg" alt="" loading="lazy" width="84" height="84">`:`<span class="noph" aria-hidden="true" data-ph="h-${h.i}">${esc(h.m[0])}</span>`;
const hrow=(h,x)=>`<a class="hr" href="#${H(h.i)}">${thumb(h)}<span><b>${esc(h.n)}</b><span class="cl">${esc(h.hook)}</span></span><em>${x||cnt(h.i)+'곳'}</em></a>`;
const BACK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>';
const dist=(a,b)=>Math.hypot((a.la-b.la)*111,(a.lo-b.lo)*C.kx);
const wm=k=>k<1?`${Math.max(50,Math.round(k*20)*50)}m`:`${k.toFixed(1)}km`;
const nr2=([k,q])=>`<button class="nr g-${CAT[q.c][1]}" type="button" data-near="${q.id}"><i>${ic(q.c)}</i><span><b>${esc(nm(q))}</b><small>${CAT[q.c][0]}${stt(q)}</small></span><em>${wm(k)}</em></button>`;
const sgc=p=>p.gc?.length?`<div class="grp"><h3>가까운 골프장</h3>${p.gc.filter(x=>ID[x[0]]).map(([i,m,k])=>`<button class="nr g-${CAT.golf[1]}" type="button" data-near="${i}"><i>${ic('golf')}</i><span><b>${esc(ID[i].ko)}</b><small>${ID[i].gf?.holes||''}홀</small></span><em>차로 ${m}분<small>${k}km</small></em></button>`).join('')}</div>`:'';
function one(p){if(GL.c[p.id])return gone(p);
  const near=p.la?(p.m?EE:PP).filter(q=>q.la&&q.id!==p.id).map(q=>[dist(p,q),q]).sort((a,b)=>a[0]-b[0]).slice(0,6):[];
  const ot=p.la?(p.m?PP:EE).filter(q=>q.la).map(q=>[dist(p,q),q]).sort((a,b)=>a[0]-b[0]).slice(0,3):[];
  return `${card(p,1)}${sgc(p)}${ot.length?`<div class="grp"><h3>${p.m?'먹고 나서 놀 곳':'근처에서 먹을 곳'}</h3>${ot.map(nr2).join('')}</div>`:''}${near.length?`<div class="grp"><h3>${p.m?'가까운 다른 가게':'가까운 곳'}</h3>${near.map(nr2).join('')}<p class="sub">거리는 직선거리예요.</p></div>`:''}`;
}
// 지도에서 누른 주변 가게: OpenStreetMap에 적힌 만큼 보여 준다
const DAY={Mo:'월',Tu:'화',We:'수',Th:'목',Fr:'금',Sa:'토',Su:'일',PH:'공휴일',SH:'방학'};
const hours=h=>h==='24/7'?'24시간':h.replace(/\b(Mo|Tu|We|Th|Fr|Sa|Su|PH|SH)\b/g,m=>DAY[m]).replace(/\boff\b|\bclosed\b/g,'휴무').replace(/24\/7/g,'24시간').replace(/\bopen\b/g,'').replace(/"[^"]*"/g,m=>m.slice(1,-1)).replace(/(\d)-(\d)/g,'$1~$2').replace(/([월화수목금토일])-([월화수목금토일])/g,'$1~$2').replace(/\s*;\s*/g,'\n').replace(/,(?=\S)/g,', ').trim();
const floor=f=>String(f).split(/[;,]/).map(x=>+x).filter(x=>!isNaN(x)).slice(0,4).map(x=>x<0?`지하 ${-Math.floor(x)}층`:`${Math.floor(x)+1}층`).join(', ');
function spot(f){const p=f.properties,[lo,la]=f.geometry?f.geometry.coordinates:[p.lo,p.la];S.poi={...p,t:p.t||'station',lo,la};S.sel=null;S.one=true;if(narrow())sheet('half');draw();$('#panel').scrollTop=0;top1();if(!map)return;const me=S.poi;map.once('idle',()=>{if(S.poi!==me)return;const q=map.querySourceFeatures('o',{sourceLayer:'poi',filter:['==',['get','n'],me.n]}).find(f=>dist(me,{lo:f.geometry.coordinates[0],la:f.geometry.coordinates[1]})<.004);if(q)Object.assign(me,q.properties,{lo:me.lo,la:me.la});const t=$('#panel').scrollTop;panel();$('#panel').scrollTop=t});map.easeTo({center:[lo,la],zoom:Math.max(map.getZoom(),16.500),offset:[0,-covered()/2+(narrow()?20:0)],duration:smooth()==='auto'?0:400})}
const spotN=p=>p.t==='station'?p.n+(/(역|정류장)$/.test(p.n)?'':'역'):p.t==='exit'?(p.n?p.n+' ':'')+(p.ref?p.ref+' 출구':'출구'):p.n||POI[p.t][3];
const pic=t=>t==='station'?`<i style="background:#4b423b;color:#fff"><b class="gl">역</b></i>`:`<i style="background:${POI[t][1]};color:#fff">${POI[t][0][0]==='='?`<b class="gl">${POI[t][0].slice(1)}</b>`:`<svg viewBox="0 0 24 24" aria-hidden="true">${POI[t][0][0]==='<'?POI[t][0]:`<path d="${POI[t][0]}"/>`}</svg>`}</i>`;
const ALIAS={pk:'주차장 파킹 parking',gas:'주유소 가스 기름',beach:'해변 비치 바다 해수욕장',golf:'골프장 골프연습장 골프',port:'항구 페리 배 선착장',locker:'코인로커 코인락커 물품보관함 라커 짐보관',wc:'화장실 토일렛 toilet',conv:'편의점',atm:'atm 은행 현금인출',drug:'약국 드럭스토어 드러그스토어',smoke:'흡연실 흡연구역 담배',mart:'마트 슈퍼 잡화 100엔숍',cafe:'카페 커피',bar:'이자카야 술집',food:'음식점 식당',bath:'센토 목욕탕 온천'};
const FAC=['pk','gas','beach','golf','port','locker','wc','conv','atm','drug','smoke','mart'];
const JK=[[/ラーメン|らーめん|らぁ|拉麺|麺屋|中華そば|つけ麺/,'라멘 라면'],[/寿司|鮨|すし/,'스시 초밥'],[/焼肉|ホルモン/,'야키니쿠 고기구이'],[/そば|蕎麦/,'소바 메밀'],[/うどん/,'우동'],[/焼鳥|焼き鳥|やきとり|鳥貴族/,'야키토리 닭꼬치'],[/とんかつ|かつや/,'돈카쓰 돈까스'],[/居酒屋/,'이자카야'],[/カレー/,'카레'],[/天ぷら|天丼|てんや/,'덴푸라 튀김'],[/餃子/,'교자 만두'],[/お好み焼|もんじゃ/,'오코노미야키 몬자'],[/うなぎ|鰻/,'우나기 장어']];
const OK2=[['초밥','스시'],['돈까스','돈카쓰'],['라면','라멘']];
let GEO=null,ME=null,ASK=0,NB=null,NBp=null,FND=[],NR=[];
const ob=r=>({t:r[0],lo:C.o[0]+r[1]/1e5,la:C.o[1]+r[2]/1e5,n:r[3],j:r[4]||'',k:r.k,h:r.hh,f:r[7]??'',e:r[8]||''});
const loadNB=()=>NBp??=pack('near').then(async d=>{if(!d.z)throw 0;const o=JSON.parse(new TextDecoder().decode(await gun(b64(d.z))));for(const x of o.p){x.k=o.k[x[5]||0]||'';x.hh=o.h[x[6]||0]||'';let a='';if('food bar cafe'.includes(x[0]))for(const[q,w]of JK)if(q.test(x[3]+(x[4]||'')))a+=w;x.s=norm(x[3]+'|'+(x[4]||'')+'|'+(x[8]||'')+'|'+x.k+'|'+(ALIAS[x[0]]||'')+'|'+a+'|'+(x.k.includes('스시')?'초밥':'')+(x.k.includes('돈카쓰')?'돈까스':'')+(x.k.includes('라멘')?'라면':''))}NB=o.p}).catch(()=>{NBp=null});
// 화면에 보이는 지도의 가운데
const mid=()=>{const c=map.getContainer(),q=map.unproject([c.clientWidth/2,narrow()?(46+c.clientHeight-covered())/2:c.clientHeight/2]);return{lo:q.lng,la:q.lat}};
const ref=()=>S.at&&S.near?S.at:S.hood?HD[S.hood]:map&&map.getZoom()>12.500?mid():HD[C.start.i];
const closest=(L,c,n)=>{const o=[];for(const x of L){const d=Math.hypot((C.o[1]+x[2]/1e5-c.la)*111,(C.o[0]+x[1]/1e5-c.lo)*C.kx);if(o.length<n||d<o[o.length-1][0]){o.push([d,x]);o.sort((a,b)=>a[0]-b[0]);if(o.length>n)o.pop()}}return o};
const mins=k=>`걸어서 ${Math.max(1,Math.round(k*1300/80))}분쯤`;
const offd=h=>{const v=osmDay(h,S.date);return v===false?`<i class="off">${dl(S.date)} 휴무</i>`:''};
// OSM 영업시간에서 그날 여는지(모르면 null)
function osmDay(h,d){if(!h||/week|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|\[|sun/.test(h))return h==='24/7'?true:null;const N=['Su','Mo','Tu','We','Th','Fr','Sa'],w=dow(d),hol=HOL.includes(d);let v=false,ph=null;
  for(const q of h.split(/;|\|\|/)){const m=q.trim().match(/^((?:(?:Mo|Tu|We|Th|Fr|Sa|Su|PH|SH)(?:\s*-\s*(?:Mo|Tu|We|Th|Fr|Sa|Su))?\s*,?\s*)*)(.*)$/);if(!m)return null;const on=!/off|closed/.test(m[2]),D=m[1].trim();if(!D){if(!m[2])continue;v=on;continue}
    if(/PH/.test(D))ph=on;for(const a of D.split(/\s*,\s*/)){const[x,y]=a.split(/\s*-\s*/).map(z=>N.indexOf(z));if(x<0||x==null)continue;let i=x;for(let n=0;n<8;n++){if(i===w)v=on;if(y==null||i===y)break;i=(i+1)%7}}}
  return hol?(ph??(v?null:false)):v}
const nrow=(q,a,k)=>`<button class="nr" type="button" ${a}>${pic(q.t)}<span><b>${esc(spotN(q))}</b><small>${esc([q.k||(q.t==='station'?'역':POI[q.t][3]),q.f!==''&&q.f!=null?floor(q.f):''].filter(Boolean).join(' · '))}${offd(q.h)}</small></span><em>${wm(k)}</em></button>`;
const NT={play:'놀거리',eat:'골라 둔 맛집',food:'먹을 곳',cafe:'카페',conv:'편의점',wc:'화장실',locker:'짐 보관함',atm:'은행·ATM',drug:'약국',mart:'마트·잡화',bar:'술집',...(C.nt||{})};
function nearView(){const c=S.at||(S.at={...ref(),name:''});NR=[];
  const tabs=`<div class="ntabs" role="group" aria-label="찾을 것">${Object.entries(NT).map(([k,n])=>`<button type="button" class="c" data-nt="${k}" aria-pressed="${S.nt===k}">${n}</button>`).join('')}</div>`;
  let o=`<div class="hd"><h2>${esc(c.name||'지도 가운데')} 근처</h2></div><p class="sub nsub">지도를 끌면 그 가운데로 바뀌어요. 지금 있는 역을 위에서 찾아 눌러도 돼요.</p>${tabs}`;
  if(S.nt==='play'||S.nt==='eat'){const L=(S.nt==='eat'?EE:PP).filter(p=>p.la).map(p=>[dist(c,p),p]).sort((a,b)=>a[0]-b[0]).slice(0,20);o+=L.map(([d,p])=>`<button class="nr g-${CAT[p.c][1]}" type="button" data-near="${p.id}"><i>${ic(p.c)}</i><span><b>${esc(nm(p))}</b><small>${CAT[p.c][0]} · ${mins(d)}${stt(p)}</small></span><em>${wm(d)}</em></button>`).join('')}
  else if(!NB){loadNB().then(()=>S.near&&!S.one&&panel());o+=`<p class="empty">${navigator.onLine===false?'인터넷이 끊겨서 가게 자료를 못 받았어요.':'가게 자료를 받고 있어요. 처음 한 번만 받아요.'}</p>`}
  else{const L=closest(NB.filter(x=>x[0]===S.nt),c,20);NR=L.map(x=>ob(x[1]));o+=L.map(([d],i)=>nrow(NR[i],`data-ni="${i}"`,d)).join('')||'<p class="empty">가까운 곳이 없어요.</p>'}
  return o+'<p class="sub">거리는 직선거리이고, 걷는 시간은 어림한 값이에요. 가게 자료는 OpenStreetMap이에요.</p>'}
function found(){if(!S.q)return'';const q=OK2.reduce((a,[x,y])=>a.replace(x,y),norm(S.q)),q0=norm(S.q),c=ref();FND=[];let o='';
  const sts=STN.filter(s=>norm(s.n+'역|'+(s.j||'')).includes(q0)||FZ&&fold(s.n+'역').includes(FZ)).sort((a,b)=>a.n.length-b.n.length).slice(0,3);
  if(!NB){loadNB().then(()=>S.q&&!S.one&&(title(),panel()));o='<p class="sub">지도 위 가게까지 찾고 있어요.</p>'}
  let M=NB?NB.filter(x=>x.s.includes(q)||x.s.includes(q0)):[];if(NB&&M.length<3&&q0.length>1&&/[가-힣]/.test(q0)){const z=fold(q0),K=new Set(M);M=M.concat(NB.filter(x=>!K.has(x)&&(x.z??=fold(x[3])).includes(z)))}const L=closest(M,c,20);S.nq=M.length+sts.length;FND=[...sts,...L.map(x=>ob(x[1]))];
  if(!FND.length)return o;return `<div class="grp"><h3>지도에 있는 역·가게 <small>${(M.length+sts.length).toLocaleString()}</small></h3>${FND.map((p,i)=>nrow(p,`data-fi="${i}"`,dist(c,p))).join('')}<p class="sub">${S.hood?esc(HD[S.hood].n):map&&map.getZoom()>12.500?'지도 가운데':C.start.n}에서 가까운 순서로 ${FND.length}곳까지 보여요.</p></div>`+o}
const likeUrl=()=>C.url+'#likes-'+[...likes].filter(i=>ID[i]).slice(0,60).join('-');
const shareBox=()=>likes.size?`<div class="box share"><h3>찜 ${[...likes].filter(i=>ID[i]).length}곳을 친구에게 보내기</h3><div class="act"><button class="btn pri" type="button" data-share>목록과 링크 복사</button></div><input readonly aria-label="찜 목록 링크" value="${esc(likeUrl())}"><p class="sub" id="shm" role="status">친구가 링크를 열면 같은 목록이 지도에 나와요.</p></div>`:'';
// 사진: 화면에 보이는 것만, 폰이 위키백과에서 직접 받는다(웹사이트에서만)
let WT={},PHC={};try{PHC=JSON.parse(localStorage.getItem(C.key+'-ph3')||'{}')}catch{}
const phq=new Set;let pht=0,phn=0;
// 후보: [제목, 어디까지 믿나] 0=직접 고른 문서, 1=이름으로 짐작(좌표가 가까워야 씀), 2=음식·행사 예시
const phc=id=>{const v=WT[id]||'',[a,b]=v.split('~'),p=ID[id],o=a?a.split('|').map(t=>[t,0]):[];if(p&&!p.m){const j=(p.c==='event'?p.ja:p.ja).replace(/（.*?）|\(.*?\)/g,'').trim(),z=x=>o.push(...[...new Set([j,j.split(' ')[0]])].filter(t=>t.length>2&&!o.some(q=>q[0]===t)).map(t=>[t,x]));if(p.la)z(1)}
  const e=b?b.split('|').map(t=>[t,2]):[];return p?.c==='event'?[...e,...o]:[...o,...e]};
const phf=id=>{for(const[t,k]of phc(id)){const v=PHC[t];if(v===undefined)return;if(!v)continue;const p=ID[id],d=v.c&&p?.la?dist(p,{la:v.c[0],lo:v.c[1]}):null;if(k===0&&d>3||k===1&&!(d!==null&&d<.5))continue;return[v,k]}return 0};
const putPh=id=>{const f=phf(id);if(!f)return;const[v,k]=f,n=ID[id]?nm(ID[id]):'',alt=esc(k===2?'예시 사진':n);document.querySelectorAll(`[data-ph="${id}"]:not(.on)`).forEach(e=>{const i=new Image;i.alt='';i.onload=()=>{e.replaceChildren(i);if(k===2&&ID[id])e.insertAdjacentHTML('beforeend','<u>예시</u>');e.classList.add('on')};i.src=v.s});
  document.querySelectorAll(`[data-phs="${id}"]:empty`).forEach(e=>{if(k===2&&C.gk&&ID[id]?.m)return;e.innerHTML=`<figure><img src="${esc(v.b)}" alt="${alt}"><figcaption>${k===2?'예시 사진이에요. 이곳에서 찍은 사진이 아니에요. ':''}사진: <a href="${esc(v.f)}" target="_blank" rel="noopener">위키미디어 공용, 찍은 사람과 라이선스 보기</a></figcaption></figure>`;e.querySelector('img').onerror=()=>e.replaceChildren()})};
async function phGo(){pht=0;const t=new Set,ids=[];for(const i of phq){const n=phc(i).map(x=>x[0]).filter(x=>PHC[x]===undefined);if(t.size+n.length>50)break;n.forEach(x=>t.add(x));ids.push(i)}ids.forEach(i=>phq.delete(i));
  if(t.size&&phn<3)try{const r=await fetch('https://ja.wikipedia.org/w/api.php?'+new URLSearchParams({action:'query',format:'json',formatversion:2,origin:'*',redirects:1,prop:'pageimages|coordinates',colimit:50,piprop:'thumbnail|name',pithumbsize:500,pilimit:50,titles:[...t].join('|')}));if(!r.ok)throw 0;const q=(await r.json()).query||{},nx={};for(const k of['normalized','redirects'])for(const x of q[k]||[])nx[x.from]=x.to;const by={};for(const g of q.pages||[])by[g.title]=g;
    for(const x of t){let y=x;for(let n=0;n<4&&nx[y];n++)y=nx[y];const g=by[y];PHC[x]=g?.thumbnail&&!/\.svg|logo|ロゴ/i.test(g.pageimage||'')?{s:g.thumbnail.source.replace(/\/\d+px-/,'/250px-'),b:g.thumbnail.source,f:'https://ja.wikipedia.org/wiki/File:'+encodeURIComponent(g.pageimage),c:g.coordinates?.[0]&&[g.coordinates[0].lat,g.coordinates[0].lon]}:0}
    try{localStorage.setItem(C.key+'-ph3',JSON.stringify(PHC))}catch{}}catch{phn++;if(phn<3)ids.forEach(i=>phq.add(i))}
  ids.forEach(putPh);if(phq.size&&phn<3)phw()}
const phw=()=>{pht||=setTimeout(phGo,phn?4000:120)};
const pho='IntersectionObserver'in window?new IntersectionObserver(L=>{for(const x of L)if(x.isIntersecting){pho.unobserve(x.target);const D=x.target.dataset;if(D.gx){gfill(x.target);continue}const id=D.ph||D.phs;if(phf(id)!==undefined)putPh(id);else{phq.add(id);phw()}}},{rootMargin:'300px'}):null;
const phs=()=>{if(C.web&&pho)document.querySelectorAll('[data-ph]:not(.on),[data-phs]:empty,[data-gx]:empty').forEach(e=>{const D=e.dataset;if(!D.w&&(D.gx?C.gk:phc(D.ph||D.phs).length)){D.w=1;pho.observe(e)}})};
if(C.web){fetch('data/ph.json').then(r=>r.json()).then(d=>{WT=d;const go=()=>PP.length?phs():setTimeout(go,200);go()}).catch(()=>{});for(const e of['#panel','#v-events','#v-guide'])if($(e))new MutationObserver(()=>requestAnimationFrame(phs)).observe($(e),{childList:true,subtree:true})}
// 구글 사진·별점·영업 여부: 웹사이트에 키가 있을 때, 자세히 연 곳만 한 번 부른다
const GX={};let gp=null,gbad=false;
const gload=()=>gp||=new Promise((ok,no)=>{const s=document.createElement('script');window.__gok=()=>google.maps.importLibrary('places').then(ok,no);window.gm_authFailure=()=>{gbad=true;document.querySelectorAll('[data-gx]').forEach(e=>e.remove())};s.src='https://maps.googleapis.com/maps/api/js?'+new URLSearchParams({key:C.gk,v:'weekly',loading:'async',language:'ko',region:'JP',libraries:'places',callback:'__gok'});s.onerror=no;document.head.append(s)});
// 장소 번호는 구글이 오래 보관해도 된다고 한 값이라 폰에 남겨 다시 찾지 않는다
let GID={};try{GID=JSON.parse(localStorage.getItem(C.key+'-gid')||'{}')}catch{}
const gmk=(t,o)=>Object.assign(document.createElement(t),o);
const gid=p=>GID[p.id]!==undefined?Promise.resolve(GID[p.id]):new Promise(ok=>{const s=gmk('gmp-place-search'),q=gmk('gmp-place-text-search-request',{textQuery:dq(p),maxResultCount:1,locationRestriction:{south:p.la-.005,north:p.la+.005,west:p.lo-.006,east:p.lo+.006}});s.className='gq';let t=0;const end=(v,keep)=>{clearTimeout(t);s.remove();if(keep){GID[p.id]=v;try{localStorage.setItem(C.key+'-gid',JSON.stringify(GID))}catch{}}ok(v)};
  s.addEventListener('gmp-load',()=>end(s.places?.[0]?.id||0,1));s.addEventListener('gmp-error',()=>end(0));t=setTimeout(()=>end(0),12000);s.append(q,gmk('gmp-place-all-content'));document.body.append(s)});
const gel=(id,full)=>{const d=gmk(full?'gmp-place-details':'gmp-place-details-compact'),k=gmk('gmp-place-details-place-request');k.place=id;if(!full)d.setAttribute('orientation','vertical');d.append(k,gmk('gmp-place-all-content'));return d};
async function gfill(e,more=true){const p=ID[e.dataset.gx];if(!p||gbad||!p.la)return;if(GX[p.id]){e.append(GX[p.id]);return}
  const b=document.createElement('div');b.className='gb';b.innerHTML='<p class="sub gw">구글 사진과 별점을 불러오고 있어요</p>';e.append(b);const no=()=>{b.innerHTML=`<p class="sub">구글에서 이곳을 찾지 못했어요. <a href="${esc(gsee(p))}" target="_blank" rel="noopener">구글 지도에서 직접 찾기</a></p>`};
  try{await gload();if(gbad)return b.remove();const id=await gid(p);if(!id)return no();b.replaceChildren();const d=gel(id);d.addEventListener('gmp-error',no);d.addEventListener('gmp-load',()=>{GX[p.id]=b;if(!b.querySelector('.gm')){const m=gmk('button',{type:'button',className:'btn gm',textContent:'사진 더 보기·리뷰·붐비는 시간'});m.onclick=()=>{m.remove();d.remove();b.append(gel(id,1))};b.append(m)}});b.append(d)}catch{gp=null;no()}}
document.addEventListener('click',e=>{const a=e.target.closest('.ra .sob');if(!a||!C.gk||gbad)return;const r=a.closest('.rw'),p=ID[r?.querySelector('[data-near]')?.dataset.near];if(!p?.la)return;e.preventDefault();let x=r.nextElementSibling;if(x?.classList.contains('gin'))return x.remove();x=document.createElement('div');x.className='gin';x.dataset.gx=p.id;x.dataset.w=1;r.after(x);gfill(x)});
let STN=[],SIB=[];
function sib(p){const seen=new Set([p.n+p.t]);return map.querySourceFeatures('o',{sourceLayer:'poi'}).map(f=>({...f.properties,lo:f.geometry.coordinates[0],la:f.geometry.coordinates[1]})).map(q=>[dist(p,q),q]).filter(([d,q])=>d<.03&&!(q.n===p.n&&d<.002)&&q.n&&q.t!=='exit'&&q.t!=='bus').sort((a,b)=>a[0]-b[0]).filter(([,q])=>!seen.has(q.n+q.t)&&seen.add(q.n+q.t)).slice(0,14).map(x=>x[1])}
function spotCard(p){SIB=map?sib(p):[];const st=p.t==='station',nm=p.j||p.n,ll=p.la.toFixed(6)+','+p.lo.toFixed(6),row=(a,b)=>b?`<dt>${a}</dt><dd>${b}</dd>`:'',info=row('종류',esc(p.k||(st?'역':POI[p.t][3])))+(osmDay(p.h,S.date)===null||!p.h?'':row(dl(S.date),osmDay(p.h,S.date)?'여는 요일이에요':'쉬는 날이에요'))+row('영업시간',p.h?esc(hours(p.h)).replace(/\n/g,'<br>'):'')+row('층',p.f!=null&&p.f!==''?esc(floor(p.f)):'')+row('전화',p.p?`<a href="tel:${esc(String(p.p).split(';')[0].replace(/[^+\d]/g,''))}">${esc(String(p.p).split(';')[0].replace(/^\+81[- ]?/,'0'))}</a>`:'');
  const near=(S.mode==='eat'?EE:PP).filter(q=>q.la).map(q=>[dist(p,q),q]).sort((a,b)=>a[0]-b[0]).slice(0,5);
  return `<article class="pl on spot"><h4>${esc(spotN(p))}</h4>${[p.j,p.e].filter(x=>x&&x!==p.n).map(x=>`<p class="ja" lang="ja">${esc(x)}</p>`).join('')}<dl>${info}</dl>
<div class="act"><a class="btn pri" href="${esc(dir(st?nm+(/정류장$/.test(p.n)?'停留場':'駅'):ll))}" target="_blank" rel="noopener">${NAV}길찾기</a><a class="btn" href="https://www.google.com/maps/search/${encodeURIComponent(st?nm+(/정류장$/.test(p.n)?'停留場':'駅'):nm||POI[p.t][3])}/@${ll},19z" target="_blank" rel="noopener">별점·사진 보기</a></div>${url(p.w)?`<p class="lk"><a href="${url(p.w)}" target="_blank" rel="noopener">홈페이지</a></p>`:''}<p class="lk"><button type="button" data-around="${p.lo},${p.la},${esc(spotN(p))}">이 근처 화장실·편의점·먹을 곳</button></p>
<p class="sub">${st?'':(p.h?'':'영업시간은 자료에 없어요. ')+'OpenStreetMap에 올라온 정보라 지금과 다를 수 있어요. 별점과 사진은 구글 지도에서 열려요.'}</p></article>${SIB.length?`<div class="grp"><h3>같은 건물·바로 옆 <small>${SIB.length}</small></h3>${SIB.map((q,i)=>`<button class="nr" type="button" data-sib="${i}"><i style="background:${POI[q.t][1]};color:#fff">${POI[q.t][0][0]==='='?`<b class="gl">${POI[q.t][0].slice(1)}</b>`:`<svg viewBox="0 0 24 24" aria-hidden="true">${POI[q.t][0][0]==='<'?POI[q.t][0]:`<path d="${POI[q.t][0]}"/>`}</svg>`}</i><span><b>${esc(q.n)}</b><small>${esc([q.k||POI[q.t][3],q.f!=null&&q.f!==''?floor(q.f):''].filter(Boolean).join(' · '))}</small></span></button>`).join('')}</div>`:''}<div class="grp"><h3>${S.mode==='eat'?'가까운 맛집':'가까운 놀거리'}</h3>${near.map(nr2).join('')}</div>`}
function title(){if(S.poi)return void($('#shT').innerHTML=`<b>${esc(spotN(S.poi))}</b><span>${esc(S.poi.k||(S.poi.t==='station'?'역':POI[S.poi.t][3]))}</span>`);
const L=pool().filter(p=>hit(p)),f=S.cats.size||S.flags.size||S.q,p=ID[S.sel],w=WK[S.ward],c1=S.cats.size===1?CAT[[...S.cats][0]][0]:'';
  if(!S.one&&S.near)return void($('#shT').innerHTML=`<b>${esc(S.at?.name||'지도 가운데')} 근처</b><span>${NT[S.nt]} 가까운 순서</span>`);if(!S.one&&S.got&&S.gk.startsWith('t-'))return void($('#shT').innerHTML=`<b>${esc(TH[S.gk.slice(2)].t)}</b><span>${S.got.size}곳 · 누르면 자세히 나와요</span>`);if(!S.one&&S.got)return void($('#shT').innerHTML=`<b>친구가 보낸 찜 ${S.got.size}곳</b><span>누르면 자세히 나와요</span>`);if(!S.one&&S.q)return void($('#shT').innerHTML=`<b>${NB&&S.q?(L.length+(S.nq||0)).toLocaleString()+'곳 찾았어요':'찾고 있어요'}</b><span>${S.mode==='eat'?'고른 맛집':'놀거리'} ${L.length}곳${NB?` · 지도 위 가게 ${(S.nq||0).toLocaleString()}곳`:''}</span>`);
  $('#shT').innerHTML=S.one&&p?`<b>${esc(nm(p))}</b><span>${CAT[p.c][0]}${HD[p.h]?' · '+esc(HD[p.h].n):''}</span>`:S.hood&&S.zn!=null?`<b>${esc(zones()[S.zn].n)}</b><span>${esc(HD[S.hood].n)} · ${c1||WHAT()} ${L.filter(p=>zof(p)===S.zn).length}곳</span>`:S.hood?`<b>${esc(HD[S.hood].n)}</b><span>${esc(HD[S.hood].w)} · ${c1||WHAT()} ${L.length}곳</span>`:S.mode==='golf'&&!S.q?`<b>${w?esc(w.n)+' 골프장':'오키나와 골프장'}</b><span>${[['golf',''],['stay','숙소 '],['range','연습장·골프숍 ']].map(([k,n])=>[n,L.filter(p=>p.c===k).length]).filter(x=>x[1]).map(x=>x[0]+x[1]+'곳').slice(0,S.cats.size?3:1).join(', ')||'0곳'}</span>`:w?`<b>${esc(w.n)}</b><span>동네 ${Object.values(HD).filter(h=>h.wk===w.k).length}곳 · ${c1||WHAT()} ${L.length}곳</span>`:f?`<b>${c1?c1+' '+L.length+'곳':L.length+'곳 찾았어요'}</b><span>지도에서 ${C.wo} 누르면 좁혀져요</span>`:S.mode==='eat'?`<b>뭐 먹을까요</b><span>음식이나 동네를 고르세요</span>`:`<b>오늘은 어느 동네로 갈까요</b><span>${C.wo} 고르세요</span>`}
function sheet(v){S.sh=v;const e=$('#sheet');e.dataset.s=v;$('#grab').setAttribute('aria-expanded',v!=='peek');$('#grab').setAttribute('aria-label',v==='peek'?'목록 올리기':'목록 내리기')}
const hf=()=>$('#sheet').matches('.one,.hood')?.42:.42;
const covered=()=>narrow()&&S.sh!=='peek'?Math.min(innerHeight*hf(),innerHeight-120)-60:0;
function panel(){
  setQ();
  const filt=S.cats.size||S.flags.size||S.q;title();$('#sheet').classList.toggle('fl',!!S.flags.size);
  if(S.poi){$('#panel').innerHTML=spotCard(S.poi);$('#sheet').classList.add('one');return}
  $('#sheet').classList.toggle('hood',!!S.hood&&!S.q);if(S.one&&ID[S.sel]){$('#panel').innerHTML=one(ID[S.sel]);$('#sheet').classList.add('one');return}$('#sheet').classList.remove('one');
  if(S.near){$('#panel').innerHTML=nearView();return}
  const el=$('#panel'),L=pool().filter(p=>hit(p));let o='';
  if(S.got&&TH[S.gk.slice(2)]&&S.gk.startsWith('t-')){el.innerHTML=themeView(TH[S.gk.slice(2)]);return}
  if(S.got){el.innerHTML=`<div class="hd"><h2>친구가 보낸 찜 ${S.got.size}곳</h2></div><div class="act"><button class="btn pri" type="button" data-take>내 찜에 모두 담기</button></div>${dsel(L)}<div class="grp">${L.map(p=>row(p,1)).join('')}</div>`;return}
  if(S.mode==='golf'&&!S.q){el.innerHTML=golfView(L,filt);return}
  if(S.mode==='eat'&&!S.q){el.innerHTML=eatView(L,filt);return}
  const more=()=>L.length>S.limit?`<button class="btn morebtn" type="button" data-more>${Math.min(24,L.length-S.limit)}곳 더 보기</button>`:'';
  if(S.hood){
    const h=HD[S.hood],tot=P.filter(p=>inH(p,S.hood)).length;if(S.zn!=null){el.innerHTML=zhead()+dsel(L.filter(p=>zof(p)===S.zn))+(zoned(L)||'<p class="empty">이 구역에는 조건에 맞는 곳이 없어요.</p>');return}
    o+=`<div class="hd"><h2>${esc(h.n)} <span lang="ja">${esc(h.jp)}</span></h2></div><p class="hook">${esc(h.hook)}</p>${zchips(L)}<div class="act"><a class="btn pri" href="${esc(dir(h.la+','+h.lo))}" target="_blank" rel="noopener">${NAV}이 동네로 길찾기</a></div>${filt?'':bbox()}${dsel(L)}`;
    if(filt)o+=`<p class="sub" style="margin-top:18px">${tot}곳 중 조건에 맞는 ${L.length}곳이에요.</p>`;
    o+=zoned(L);
    if(!L.length)o+=`<p class="empty">이 동네에는 조건에 맞는 곳이 없어요. 위에서 고른 종류를 풀어 보세요.</p>`;
    o+=`<div class="box"><h3>이 동네에서 놀 때</h3>${h.tips.length?`<ul>${h.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}${h.sec?.length?`<h4 class="sech">아는 사람만 아는 것</h4><ul>${h.sec.map(([t,u])=>`<li>${esc(t)}${url(u)?` <a class="sl" href="${url(u)}" target="_blank" rel="noopener">자료</a>`:''}</li>`).join('')}</ul>`:''}<dl class="go">${h.i===C.start.i&&C.from?'':`<dt>가는 길</dt><dd>${C.from}${esc(h.go)}</dd>`}<dt>좋은 때</dt><dd>${esc(h.when)}</dd></dl>${(L=>L.length?`<div class="hs hg">${L.map(([k,g])=>`<a href="#g-${k}">꿀팁: ${esc(g.title)}</a>`).join('')}</div>`:'')(Object.entries(GD).filter(([,g])=>g.hd?.includes(h.i)))}</div>`;
    if(h.ph)o+=`<figure class="ph"><img src="photo/${h.i}.jpg" loading="lazy" alt="${esc(h.ph.what)}"><figcaption>${esc(h.ph.what)} · <a href="${url(h.ph.page)}" target="_blank" rel="noopener">${esc(h.ph.artist)}</a>, ${esc(h.ph.lic)}</figcaption></figure>`;
    o+=`<details class="story"><summary>이 동네가 이렇게 생긴 까닭</summary>${h.why.map(t=>`<p>${esc(t)}</p>`).join('')}<p>${esc(h.read)}</p></details>`;
    const nb=Object.values(HD).filter(q=>q!==h).map(q=>[dist(h,q),q]).sort((a,b)=>a[0]-b[0]).slice(0,4);
    o+=`<div class="grp"><h3>이어서 갈 만한 옆 동네</h3>${nb.map(([d,q])=>hrow(q,wm(d))).join('')}<p class="sub">거리는 동네 가운데끼리 잰 직선거리예요.</p></div>`;
  }else if(S.ward){
    o+=`<div class="hd"><h2>오늘은 어느 동네로 갈까요</h2></div>${wards(filt)}`;
    if(filt)o+=L.length?`<div class="grp"><h3>${esc(WK[S.ward].n)}에서 조건에 맞는 곳 <small>${L.length}</small></h3>${L.slice(0,S.limit).map(p=>row(p,1)).join('')}${more()}</div>`:`<p class="empty">이 ${C.w}에는 조건에 맞는 곳이 없어요. 고른 종류를 하나 풀어 보세요.</p>`;
  }else{
    const hs=S.q?Object.values(HD).filter(hhit):[];
    if(hs.length)o+=`<div class="hl">${hs.map(h=>hrow(h,P.filter(p=>inH(p,h.i)).length+'곳')).join('')}</div>`;
    if(S.flags.has('like'))o+=shareBox();if(S.flags.has('open'))o+=dsel(P.filter(p=>!S.q));if(S.q){const n=(S.mode==='eat'?PP:EE).filter(qhit).length,g=S.mode==='golf'?0:GO.filter(qhit).length;if(g)o+=`<button class="btn morebtn" type="button" data-mode="golf">골프에서 ${g}곳 보기</button>`;if(n)o+=`<button class="btn morebtn" type="button" data-mode="${S.mode==='eat'?'play':'eat'}">${S.mode==='eat'?'놀거리':'먹을거리'}에서 ${n}곳 보기</button>`}
    if(!S.q)o+=`<div class="hd"><h2>${filt?L.length+'곳 찾았어요':'오늘은 어느 동네로 갈까요'}</h2></div>${wards(filt)}`;if(!S.q&&(!filt||S.cats.has('event')))o+=`<a class="btn morebtn evl" href="#events">${C.evb||'1월 이벤트를 날짜로 보기'}</a>`;if(!S.q&&!filt)o+=themes();if(!S.q&&!filt)o+=svBtn();if(!S.q&&!filt)for(const t of TO)o+=`<a class="btn morebtn" href="${t.u}" target="_top">${t.n} 지도로 가기</a>`;
    if(!S.q&&filt)o+=(L.length?`<div class="grp"><h3>한 곳씩 보기 <small>${L.length}</small></h3>${L.slice(0,S.limit).map(p=>row(p,1)).join('')}</div>`:hs.length?'':`<p class="empty">맞는 곳이 없어요. 조건을 하나 풀어 보세요.</p>`)+more();
    if(S.q){const q=norm(S.q),A=FZ?L:L.filter(p=>nk(p).includes(q)),D=FZ?[]:L.filter(p=>!nk(p).includes(q)),g=found(),fac=q.length>1&&Object.entries(ALIAS).some(([k,v])=>FAC.includes(k)&&norm(v+(POI[k]?.[3]||'')).includes(q)),sec=(t,X,n)=>X.length?`<div class="grp"><h3>${t} <small>${X.length}</small></h3>${X.slice(0,n).map(p=>row(p,1)).join('')}</div>${X.length>n?`<button class="btn morebtn" type="button" data-more>${Math.min(24,X.length-n)}곳 더 보기</button>`:''}`:'',a=(S.mode==='golf'?'':sec('골프장',GO.filter(p=>nk(p).includes(q)),6))+sec('찾은 곳',A,S.limit);
      const gh=q.length>1?Object.entries(GD).map(([k,v])=>[norm(v.title+v.s).includes(q)?0:norm((v.facts||[]).map(f=>f.k).join('|')).includes(q)?1:9,k,v]).filter(x=>x[0]<9).sort((x,y)=>x[0]-y[0]).slice(0,2):[];
      if(gh.length)o+=`<div class="hs hg">${gh.map(([,k,v])=>`<a href="#g-${k}">꿀팁: ${esc(v.title)}</a>`).join('')}</div>`;
      o+=(fac?g+a:a+g)+sec('설명에 이 말이 나오는 곳',D,A.length?Math.max(6,S.limit-24):S.limit);if(!L.length&&!hs.length&&!g&&!gh.length&&!PP.some(qhit)&&!EE.some(qhit)&&!GO.some(qhit))o+='<p class="empty">맞는 곳이 없어요. 다른 말로 찾아 보세요.</p>';title()}
  }
  el.innerHTML=o;
}
// 처음 온 사람이 고르기 쉽게: 동네마다 세 곳과 반나절 코스
const bpick=(x)=>{const p=ID[x.id];return `<div class="rw g-${CAT[p.c][1]}"><button class="nr" type="button" data-near="${p.id}">${tb(p)}<span><b>${esc(nm(p))}</b><span class="cl2">${esc(x.w)}</span><small>${CAT[p.c][0]}${p.m&&p.price?' · '+esc(p.price):''}${stt(p)}</small></span></button>${hrt(p)}${acts(p)}</div>`};
function bbox(){const b=BST.best[S.hood],e=S.mode==='eat',L=b&&b[e?'eat':'see'];if(!L?.length)return'';const c=b.course||[];
  return `<div class="box bst"><h3>${e?'여기서 먹는다면':'여기서 이것만은'}</h3>${L.map(bpick).join('')}${c.length?`<details class="crs"><summary>반나절 코스 보기</summary><ol>${c.map(x=>{const p=ID[x.id];return `<li><time>${esc(x.t)}</time><span>${p?`<button type="button" data-near="${p.id}">${esc(nm(p))}</button>`:x.x?`<b>${esc(x.x)}</b>`:''}${x.w?`<small>${esc(x.w)}</small>`:''}</span></li>`}).join('')}</ol></details>`:''}</div>`}
const tcard=t=>`<a href="#t-${t.id}">${(h=>h?`<img src="thumb/${h}.jpg" alt="" loading="lazy">`:'')([...new Set(t.items.map(x=>ID[x.id]?.h))].filter(h=>HD[h]?.ph)[t.id.length%3]||t.items.map(x=>ID[x.id]?.h).find(h=>HD[h]?.ph))}<b>${esc(t.t)}</b><small>${esc(t.s)}</small></a>`;
const themes=(k)=>{const L=BST.themes.filter(t=>t.items.length),g=(n,q)=>q.length?`<div class="grp"><h3>${n}</h3><div class="tg2">${q.map(tcard).join('')}</div></div>`:'',a=g('테마로 고르기',L.filter(t=>!t.gr)),b=g('살 것으로 고르기',L.filter(t=>t.gr));return k?b+a:S.mode==='eat'?a:a+b};
const tbox=(n,L,c='')=>L?.length?`<div class="box ${c}"><h3>${n}</h3><ul>${L.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:'';
function themeView(t){return `<div class="hd"><h2>${esc(t.t)}</h2></div><p class="hook">${esc(t.s)}</p>${t.how?`<p class="sub">${esc(t.how)}</p>`:''}${tbox('얼마쯤 하나',t.price)}${tbox('고르는 법',t.know)}${dsel(t.items.map(x=>ID[x.id]))}<div class="grp">${t.gr?'<h3>갈 만한 가게</h3>':''}${t.items.map(x=>{const p=ID[x.id],h=HD[p.h];return bpick({id:x.id,w:(h?h.n+' · ':'')+x.w})}).join('')}</div>${tbox('이건 조심하세요',t.skip,'gw')}${t.src?.length?`<p class="src">자료: ${t.src.map(u=>url(u)?`<a href="${url(u)}" target="_blank" rel="noopener">${esc(u.replace(/^https?:\/\/(www\.)?/,'').split('/')[0])}</a>`:'').join(' · ')}</p>`:''}${themes(t.gr)}`}
// 구 버튼을 누르면 그 줄 바로 아래에 동네가 펼쳐진다
// 먹을거리: 음식 종류를 먼저 고르고, 고른 뒤에는 구와 동네로 묶어 보여 준다
const kinds=()=>`<div class="fg">${EATK.map(k=>{const n=EE.filter(p=>p.c===k).length;return n?`<button type="button" class="fb g-${CAT[k][1]}" data-kind="${k}"><i class="cph" data-ph="c-${k}">${ic(k)}</i><b>${CAT[k][0]}</b><small>${n}</small></button>`:''}).join('')}</div>`;
const rowsBy=(L,w)=>{const a=L.filter(p=>p.f||p.la&&p.ko),b=L.filter(p=>!(p.f||p.la&&p.ko));return a.map(p=>row(p,w)).join('')+(b.length?`<details class="more"><summary>백명점에 든 다른 가게 ${b.length}곳</summary>${b.map(p=>row(p,w)).join('')}</details>`:'')};
const byHood=(L,k)=>Object.values(HD).filter(h=>h.wk===k).map(h=>[h,L.filter(p=>p.h===h.i)]).filter(x=>x[1].length).map(([h,l])=>`<div class="grp"><h3 class="hh"><a href="#${H(h.i)}">${esc(h.n)}</a> <small>${l.length}</small></h3>${rowsBy(l,S.cats.size===1?0:2)}</div>`).join('');
function eatView(L,filt){let o='';
  if(S.hood){const h=HD[S.hood];if(S.zn!=null)return zhead()+dsel(L.filter(p=>zof(p)===S.zn))+(zoned(L)||'<p class="empty">이 구역에는 조건에 맞는 가게가 없어요.</p>');o+=`<div class="hd"><h2>${esc(h.n)}</h2></div>${zchips(L)}${filt?'':bbox()}${dsel(L)}`;
    o+=zoned(L);
    if(!L.length)o+='<p class="empty">이 동네에는 조건에 맞는 가게가 없어요. 위에서 고른 음식을 풀거나 옆 동네를 보세요.</p>';
    const nb=Object.values(HD).filter(q=>q!==h).map(q=>[dist(h,q),q]).sort((a,b)=>a[0]-b[0]).filter(x=>cnt(x[1].i)).slice(0,4);
    return o+`<div class="act"><button class="btn" type="button" data-mode="play">${esc(h.n)}에서 놀거리 보기</button></div><div class="grp"><h3>옆 동네 먹을 곳</h3>${nb.map(([d,q])=>hrow(q,cnt(q.i)+'곳')).join('')}</div>`}
  if(!filt)return S.ward?`<div class="hd"><h2>${esc(WK[S.ward].n)}</h2></div>${wards(0)}`:`<div class="hd"><h2>뭐 먹을까요</h2></div>${kinds()}<div class="grp"><h3>동네로 고르기</h3></div>${wards(0)}${themes()}`;
  if(S.flags.has('like'))o+=shareBox();
  o+=`${dsel(L)}<div class="wc" role="group" aria-label="${C.w} 고르기">${WD.map(w=>{const n=cntW(w.k),on=S.ward===w.k;return n?`<a class="c" data-w="${w.k}" href="#${H(on?'map':'w-'+w.k)}" aria-pressed="${on}" ${on?'data-on':''}>${esc(w.n)}<small>${n}</small></a>`:''}).join('')}</div>`;
  if(!L.length)return o+'<p class="empty">맞는 가게가 없어요. 조건을 하나 풀어 보세요.</p>';
  return o+WD.filter(w=>!S.ward||w.k===S.ward).map(w=>{const b=byHood(L,w.k);return b?`<section class="ws"><h2>${esc(w.n)}</h2>${b}</section>`:''}).join('')}
// 구 색(지도와 버튼이 같다). 맞닿은 구끼리는 다른 색
const WPAL=["#ffc145", "#ff8c78", "#62beff", "#4fdb9f", "#b69cff", "#ff92c6", "#bee04e", "#45d6dc"],WCOL={kokusai:0,naha:5,shuri:4,nambu:3,urasoe:1,chubu:0,katsuren:5,onna:6,hokubu:0,yanbaru:3,islands:4,taito: 0, chiyoda: 1, minato: 2, shinjuku: 3, koto: 4, toshima: 5, shibuya: 6, sumida: 7, bunkyo: 2, nakano: 0, kita: 1, arakawa: 3, chuo: 5, shinagawa: 7, meguro: 4, setagaya: 1, nerima: 6, katsushika: 0, daytrip: 2, odori: 0, susu: 1, west: 2, east: 3, eki: 4, moiwa: 5, out: 6, onsen: 7, otaru: 0, far: 1};
// 버튼 안의 작은 위치 지도: 바탕은 전체, 켜진 곳이 그 구
let MW={},PK=null,pkMk=null,pkT=0;
function minis(F){const R={};for(const f of F){const g=f.geometry,L=g.type==='Polygon'?g.coordinates:g.coordinates.flat();(R[f.properties.k]??=[]).push(...L)}
  const kx=Math.cos(WD[0].la*Math.PI/180),bb=ks=>{const p=ks.flatMap(k=>R[k].flat());return[Math.min(...p.map(q=>q[0])),Math.min(...p.map(q=>q[1])),Math.max(...p.map(q=>q[0])),Math.max(...p.map(q=>q[1]))]};
  const all=Object.keys(R),inn=C.mini?all.filter(k=>C.mini.includes(k)):all,V=[inn,all].map(ks=>{const b=bb(ks),w=(b[2]-b[0])*kx,h=b[3]-b[1],s=40/Math.max(w,h);return{s,x:b[0],y:b[3],ox:(40-w*s)/2,oy:(40-h*s)/2,ks}});
  const path=(k,v)=>R[k].map(r=>{let o='',lx=-9,ly=-9;for(const[a,b]of r){const x=(a-v.x)*kx*v.s+v.ox,y=(v.y-b)*v.s+v.oy;if(Math.hypot(x-lx,y-ly)<.45)continue;o+=(o?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);lx=x;ly=y}return o+'z'}).join('');
  MW.b={};for(const k in R){const b=bb([k]);MW.b[k]=[b[1],b[3],b[0],b[2]]}
  const base=V.map((v,i)=>i&&!C.mini?'':`<g id="mb${i}">${v.ks.map(k=>`<path d="${path(k,v)}"/>`).join('')}</g>`).join('');
  const s=document.createElement('div');s.innerHTML=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${base}</defs></svg>`;document.body.prepend(s.firstChild);
  for(const w of WD){const i=inn.includes(w.k)?0:1,v=V[i&&C.mini?1:0],r=R[w.k];let on='';if(r&&(i===0||C.mini)){const b=bb([w.k]),x=((b[0]+b[2])/2-v.x)*kx*v.s+v.ox,y=(v.y-(b[1]+b[3])/2)*v.s+v.oy;on=(b[2]-b[0])*kx*v.s<5?`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4"/>`:`<path d="${path(w.k,v)}"/>`}
    MW[w.k]=r?`<svg class="mw" viewBox="-1 -1 42 42" aria-hidden="true"><use href="#mb${i&&C.mini?1:0}"/><g class="on">${on}</g></svg>`:`<svg class="mw tr" viewBox="0 0 24 24" aria-hidden="true"><path d="${GI.train}"/></svg>`}}
const wtop=k=>Object.values(HD).filter(h=>h.wk===k).map((h,i)=>[REP?.[h.i]?.[1]??50+i,REP?.[h.i]?.[0]||h.m]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
function peek(k){k=k&&k!==S.ward?k:null;if(k===PK)return;PK=k;clearTimeout(pkT);document.querySelectorAll('[data-w]').forEach(b=>b.classList.toggle('pk',b.dataset.w===k));pkMk?.remove();pkMk=null;if(!ready||!map.getLayer('wp'))return;
  const F=['==',['get','k'],k||''];map.setFilter('wp',F);map.setFilter('wps',F);const w=WK[k];if(!w||!MW[k]||/ tr"/.test(MW[k]))return;
  if(!S.ward&&!S.hood){const c=map.project([w.lo,w.la]),H0=map.getContainer().clientHeight-covered(),W0=map.getContainer().clientWidth;if(c.x<30||c.x>W0-30||c.y<50||c.y>H0-20)map.fitBounds(PKB,{padding:pad(),duration:smooth()==='auto'?0:350})}
  const e=document.createElement('div');e.className='pkl';e.style.setProperty('--w',w.c);e.innerHTML=`<b>${esc(w.n)}</b><span>${esc(wtop(k).slice(0,3).join(', '))}</span>`;const b=MW.b[k],up=map.project([w.lo,b[1]]).y>120;pkMk=new maplibregl.Marker({element:e,anchor:up?'bottom':'top',offset:[0,up?-4:4]}).setLngLat([(b[2]+b[3])/2,up?b[1]:b[0]]).addTo(map)}
let PKB=null;
{let t=0,hold=0,skip=0;const el=e=>e.target.closest?.('[data-w]');
 document.addEventListener('pointerover',e=>{if(e.pointerType==='mouse'){const b=el(e);if(b)peek(b.dataset.w);else if(!e.target.closest?.('#mapbox'))peek(null)}});
 document.addEventListener('focusin',e=>{const b=el(e);if(b&&b.matches(':focus-visible'))peek(b.dataset.w)});
 document.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;const b=el(e);clearTimeout(t);skip=0;if(!b)return void peek(null);hold=Date.now();t=setTimeout(()=>peek(b.dataset.w),110)});
 document.addEventListener('pointerup',e=>{if(e.pointerType==='mouse')return;clearTimeout(t);if(hold&&Date.now()-hold>420&&PK)skip=Date.now();hold=0;clearTimeout(pkT);pkT=setTimeout(()=>peek(null),2600)});
 document.addEventListener('pointercancel',()=>{clearTimeout(t);hold=0;peek(null)});
 document.addEventListener('contextmenu',e=>{if(hold&&el(e))e.preventDefault()});
 document.addEventListener('click',e=>{if(skip&&Date.now()-skip<500&&el(e)){skip=0;e.preventDefault();e.stopPropagation()}},true)}
const wards=f=>`<div class="wg">${WD.map(w=>{const on=S.ward===w.k,hs=Object.values(HD).filter(h=>h.wk===w.k),n=cntW(w.k);
  return `<a class="wb${n?'':' z'}" id="wb-${w.k}" data-w="${w.k}" href="#${H(on?'map':'w-'+w.k)}" aria-expanded="${on}" style="--w:${w.c}" draggable="false">${MW[w.k]||''}<b>${esc(w.n)}</b><small>${f?n+'곳':esc(wtop(w.k).slice(0,3).join(', '))}</small></a>${on?`<div class="wo"><p>${esc(w.r)}</p>${hs.filter(h=>!f||cnt(h.i)).map(h=>hrow(h)).join('')}</div>`:''}`}).join('')}</div>`;
function bars(){
  $('#cats').innerHTML=CK().map(k=>{const on=S.cats.has(k),n=P.filter(p=>p.c===k&&(S.hood?inH(p,S.hood):!S.ward||inW(p,S.ward))).length;return !n&&!on?'':`<button type="button" class="c g-${CAT[k][1]}" data-cat="${k}" aria-pressed="${on}">${ic(k)}${CAT[k][0]}<small>${n}</small></button>`}).join('');
  $('#flags').innerHTML=FK[S.mode].filter(k=>!['loc','hid','pkg','gbath','gcomp','glodge','ghole','grp','flat','chair','hg','menu','card'].includes(k)||S.flags.has(k)||P.some(p=>FL[k][1](p))).map(k=>`<button type="button" class="c" data-flag="${k}" aria-pressed="${S.flags.has(k)}">${FL[k][0]}${k==='like'&&likes.size?`<small>${likes.size}</small>`:''}</button>`).join('');
}
// 첫 지도에 구마다 보여 줄 대표 동네 [이름, 순위: 작을수록 좁은 화면에서도 먼저 보임]
const REP=C.rep;
const FC=f=>({type:'FeatureCollection',features:f}),pt=(lo,la,p)=>({type:'Feature',geometry:{type:'Point',coordinates:[lo,la]},properties:p});
// 지도 라이브러리는 핀이 모두 빠진 구역을 읽다가 오류를 낼 때가 있어서, 그때는 화면 좌표로 직접 찾는다
let PF=[],ZN={h:{},p:{}},MK=null,stMk=null,homeV=()=>{};
function qr(b,layers){const one=l=>{if(!map.getLayer(l))return[];try{return map.queryRenderedFeatures(b,{layers:[l]})}catch{
    if(l!=='pin'&&l!=='ep')return[];const z=map.getZoom(),e=l==='ep';if(!e&&z<13.4)return[];const[[x0,y0],[x1,y1]]=b[0].length?b:[[b.x-1,b.y-1],[b.x+1,b.y+1]];
    return PF.filter(f=>!!ID[f.properties.id].m===e).filter(f=>{const q=map.project(f.geometry.coordinates),y=e?q.y-14:q.y;return q.x>x0-8&&q.x<x1+8&&y>y0-10&&y<y1+10}).sort((a,b)=>a.properties.r-b.properties.r).slice(0,z<13?1:9)}};
  return layers.flatMap(one)}
function paint(){
  if(!ready)return;const filt=S.cats.size||S.flags.size||S.q||S.got,by={};
  const L=pool().filter(p=>p.la&&hit(p,1)),E=S.mode!=='play';L.forEach(p=>[p.h,...p.o].forEach(h=>by[h]=(by[h]||0)+1));
  const L0=L.length;if(S.hood&&!S.near)for(let i=L.length-1;i>=0;i--)if(!inH(L[i],S.hood))L.splice(i,1);
  const F=L.map(p=>pt(p.lo,p.la,{id:p.id,n:nm(p).replace(/\(.*?\)/g,'').trim(),c:p.c,g:CAT[p.c][1],r:(BX[p.id]?-3:0)+(p.f?0:2)+(p.li?0:1),k:!S.hood||inH(p,S.hood)&&(S.zn==null||zof(p)===S.zn)?0:1}));
  if(gon())F.length=0;else if(S.mode==='golf'&&!filt)for(let i=F.length-1;i>=0;i--)if(L[i].c==='range'){F.splice(i,1);L.splice(i,1)}gpaint();
  PF=F;map.getSource('pl').setData(FC(F.filter((f,i)=>!L[i].m)));map.getSource('pe').setData(FC(F.filter((f,i)=>L[i].m)));
  map.getSource('hd').setData(FC(Object.values(HD).filter(h=>by[h.i]&&(S.ward!=='daytrip'||h.wk===S.ward)).map(h=>pt(h.lo,h.la,{i:h.i,n:h.m,c:String(by[h.i]),on:h.i===S.hood?1:0,f:!S.hood&&S.ward&&h.wk!==S.ward?1:0,u:S.hood&&inPoly(h.lo,h.la,ZN.h[S.hood].o)?1:0,s:h.i===C.start.i?-999:-by[h.i]}))));
  map.getSource('rp').setData(FC(Object.entries(REP).filter(([i])=>HD[i]&&by[i]).map(([i,[n,o]],k)=>pt(HD[i].lo,HD[i].la,{i,n,o:o*100+k,s:o<3?1:o<5?.84:.72,p:+map.hasImage('r-'+i)}))));
  map.getSource('wn').setData(FC(WD.map(w=>pt(w.lo,w.la,{k:w.k,n:w.n,c:`${cntW(w.k)}곳`}))));
  const hz=S.near||S.mode==='golf'?'':S.hood||'',hw=['==',['get','h'],hz];for(const l of['zf','zb'])map.setFilter(l,hw);map.setFilter('zl',hw);map.setPaintProperty('zf','fill-opacity',S.zn==null?.78:['case',['==',['get','z'],S.zn],.85,.22]);map.setPaintProperty('zl','text-opacity',S.zn==null?1:['case',['==',['get','z'],S.zn],1,.45]);
  if(hz!==MK){MK=hz;const o=ZN.h[hz]?.o;map.getSource('mk').setData(FC(o?[{type:'Feature',properties:{},geometry:{type:'Polygon',coordinates:[C.big,o]}}]:[]));
    for(const l of['wo','wo2','wos'])map.setPaintProperty(l,'line-opacity',hz?['interpolate',['linear'],['zoom'],(C.fz||12.300)-.5,.9,C.fz||12.300,0]:['interpolate',['linear'],['zoom'],13.500,.9,15,.3]);
    for(const k in POI)map.setLayerZoomRange('poi-'+k,hz?Math.max(POI[k][2],k==='exit'?15.900:16.400):POI[k][2],24);
    stMk?.remove();stMk=null;if(hz){const h=ZN.h[hz],e=document.createElement('div');e.className='home stn';e.textContent=sn(h);stMk=new maplibregl.Marker({element:e,anchor:'bottom',offset:[0,-9]}).setLngLat([h.slo,h.sla]).addTo(map)}homeV()}
  map.setFilter('stt2',hz?['!=',['get','n'],ZN.h[hz].s]:true);map.setFilter('ht',hz?['==',['get','u'],0]:['==',['get','f'],0]);map.setPaintProperty('ht','text-color',hz?'#8b7767':'#2d2621');map.setLayoutProperty('ht','text-size',TS(hz?14:['interpolate',['linear'],['zoom'],10.500,14,13,19]));
  map.setPaintProperty('wf','fill-opacity',gon()?0:hz&&C.fz?.06:['interpolate',['linear'],['zoom'],12.500,S.ward?['case',['==',['get','k'],S.ward],.55,.14]:.5,15,S.ward?['case',['==',['get','k'],S.ward],.12,.05]:.08]);map.setFilter('wos',['==',['get','k'],S.ward||'']);map.setFilter('hao',['all',['!=',['get','i'],S.hood||''],S.ward&&!hz?['==',['get','w'],S.ward]:false]);
  for(const l of['wl','rp','rp2','rd'])map.setLayoutProperty(l,'visibility',S.ward||S.got||E&&l!=='wl'?'none':'visible');for(const l of['hc','hn'])map.setLayoutProperty(l,'visibility',E?'none':'visible');for(const l of['hc','hn','ht'])map.setLayerZoomRange(l,S.ward||hz&&C.fz?0:E?11.200:11.700,hz?l==='ht'?24:C.fz||12.300:13.400);for(const l of['wl'])S.mode==='golf'&&map.setLayoutProperty(l,'visibility','none');map.setLayerZoomRange('pin',S.mode==='golf'?6:S.hood?C.fz||12.300:13.400,24);map.setLayoutProperty('pin','icon-size',S.mode==='golf'?['interpolate',['linear'],['zoom'],8,.5,9.500,.78,11.500,1]:PSZ);0;map.setLayoutProperty('pin','text-field',S.mode==='golf'?['case',['==',['get','k'],0],['get','n'],'']:PTF);
  for(const l of['dot','dte']){map.setLayoutProperty(l,'visibility',filt||E?'visible':'none');map.setPaintProperty(l,'circle-radius',['interpolate',['linear'],['zoom'],...(F.length<=60?[7,4.500,13.400,8]:[10,2.500,13.400,6])])}
  atMk?.remove();atMk=null;if(S.near&&S.at){const e=document.createElement('div');e.className='at';atMk=new maplibregl.Marker({element:e}).setLngLat([S.at.lo,S.at.la]).addTo(map)}
  selMk?.remove();selMk=null;const p=S.poi||ID[S.sel];
  if(p?.la&&!(gon()&&(S.gt==='near'||GL.c[p.id].geo.hl||GL.c[p.id].geo.gr))){const e=document.createElement('div');e.className='sel';e.innerHTML='<svg viewBox="0 0 44 52"><path d="M22 51C22 51 41 32 41 20A19 19 0 1 0 3 20C3 32 22 51 22 51Z" fill="#ef6a3e" stroke="#fff" stroke-width="3"/><circle cx="22" cy="20" r="7" fill="#fff"/></svg>';selMk=new maplibregl.Marker({element:e,anchor:'bottom'}).setLngLat([p.lo,p.la]).addTo(map)}
}
function draw(){if(S.ward||S.hood)peek(null);bars();panel();paint();track()}
const fly=(o)=>map&&map.flyTo({...o,duration:smooth()==='auto'?0:900});
function hoodView(){const h=HD[S.hood];if(!h||!map)return;
  const b=new maplibregl.LngLatBounds();ZN.h[h.i].o.forEach(c=>b.extend(c));fit(b,16,narrow()?C.fz||12.500:0)}
function fit(b,mz,mn=0){const o={padding:narrow()?{top:70,bottom:(S.hood?64:26)+covered(),left:34,right:34}:60,maxZoom:mz,bearing:map?.getBearing()||0},c=map?.cameraForBounds(b,o);if(!c)return;if(c.zoom<mn)map.easeTo({center:b.getCenter(),zoom:mn,offset:[0,22-covered()/2],duration:smooth()==='auto'?0:900});else fly({center:c.center,zoom:c.zoom})}
function wardView(){if(!map)return;const b=new maplibregl.LngLatBounds();Object.values(HD).filter(h=>h.wk===S.ward).forEach(h=>b.extend([h.lo,h.la]));fit(b,13.200)}
const all=()=>map?.fitBounds(HOME,{padding:pad(),duration:smooth()==='auto'?0:800}),pad=()=>narrow()?{top:58,bottom:58+covered(),left:4,right:4}:20;
const HOME=C.home;
// 동네 안 구역: 지도 색과 목록 묶음이 같다
const RD=C.rd,RL=C.rl;
const ZC=['#ffd3ad','#c6dcfb','#c8e8bd','#ffe48f','#dfccf4','#b9e6e2','#fac9d8'],ZT=['#9a3f0a','#1f4f9c','#2a6630','#735300','#5b3796','#0d5f5a','#93284f'],ZX=(a,k='z')=>['match',['get',k],0,a[0],1,a[1],2,a[2],3,a[3],4,a[4],5,a[5],a[6]];
const inPoly=(x,y,o)=>{let c=false;for(let i=0,j=o.length-1;i<o.length;j=i++){const[a,b]=o[i],[d,e]=o[j];if(b>y!==e>y&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
const zof=(p,h=S.hood)=>ZN.p[h]?.[p.id],zones=()=>ZN.h[S.hood]?.z||[];
const sn=h=>h.x?h.s:h.s+'역',zway=(z,h)=>z.w?z.w:z.m<3?`${sn(h)} 바로 앞`:z.m>25?`${sn(h)}에서 ${z.d}으로 ${(z.m*.0615).toFixed(1)}km쯤. ${C.far||'전철이나 버스가 편해요'}`:`${sn(h)}에서 ${z.d}으로 걸어서 ${z.m}분쯤`;
function zoned(L){const h=ZN.h[S.hood],w=S.cats.size===1?0:2;let o='';
  h.z.forEach((z,k)=>{if(S.zn!=null&&S.zn!==k)return;const g=L.filter(p=>zof(p)===k);if(!g.length)return;
    const e=S.mode==='eat',rs=e?EATK.flatMap(c=>g.filter(p=>p.c===c)):g;
    o+=`<section class="zs z${k}">${S.zn==null?`<button class="zh" type="button" data-zn="${k}"><b>${esc(z.n)} <small>${g.length}</small></b><span>${esc(z.b)}</span><span class="zw">${esc(zway(z,h))}</span></button>`:''}${e?rowsBy(rs,w):rs.map(p=>row(p,w)).join('')}</section>`});
  const x=S.zn==null?L.filter(p=>zof(p)==null):[];if(x.length)o+=`<div class="grp"><h3>지도에 자리가 없는 곳 <small>${x.length}</small></h3>${S.mode==='eat'?rowsBy(x,2):x.map(p=>row(p,2)).join('')}</div>`;return o}
const zchips=L=>`<div class="wc zc">${zones().map((z,k)=>{const n=L.filter(p=>zof(p)===k).length;return n?`<button class="c z${k}" type="button" data-zn="${k}"><i></i>${esc(z.n)} <small>${n}</small></button>`:''}).join('')}</div>`;
function zhead(){const h=ZN.h[S.hood],z=h.z[S.zn],o=(S.mode==='eat'?PP:EE).filter(p=>inH(p,S.hood)&&zof(p)===S.zn).length;return `<div class="hd"><h2>${esc(z.n)}</h2></div><p class="hook">${esc(z.b)}</p><p class="sub">${esc(zway(z,h))}</p>${o?`<button class="btn morebtn" type="button" data-mode="${S.mode==='eat'?'play':'eat'}">이 구역 ${S.mode==='eat'?'놀거리':'먹을 곳'} ${o}곳 보기</button>`:''}`}
function setZone(k){S.zn=k;S.sel=S.poi=null;S.one=false;draw();$('#panel').scrollTop=0;if(narrow()&&S.sh==='peek')sheet('half');k==null?hoodView():zoneView();top1()}
function zoneView(){const z=zones()[S.zn];if(!z||!map)return;const b=new maplibregl.LngLatBounds([z.bb[0],z.bb[1]],[z.bb[2],z.bb[3]]);b.extend([z.lo,z.la]);fit(b,narrow()?15.900:16.300)}
// 놀거리와 먹을거리 바꾸기: 보던 구, 동네, 지도 위치는 그대로 둔다
function setM(m){S.mode=m;P=POOL(m);S.cats.clear();for(const f of[...S.flags])if(!FK[m].includes(f))S.flags.delete(f);S.sel=S.poi=null;S.one=false;S.limit=24;if(S.nt==='play'||S.nt==='eat')S.nt=m==='eat'?'eat':'play';segs()}
function segs(){const v=S.v;$$('.seg [data-m]').forEach(b=>{const on=v==='map'&&b.dataset.m===S.mode;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});$$('[data-v]').forEach(a=>{a.classList.toggle('on',a.dataset.v===v);a.dataset.v===v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});$('.top h1').textContent=C.title}
function toMode(m){if(S.v==='map'&&m===S.mode)return;const hs=S.hood||(S.ward?'w-'+S.ward:S.near?'near':'map'),cam=S.v==='map';setM(m);const n='#'+H(hs);if(!cam){location.hash===n?route():location.hash=n;return}history.pushState(null,'',n);draw();if(narrow()&&S.sh==='peek')sheet('half');$('#panel').scrollTop=0;$('#cats').scrollLeft=0}
// 뒤로: 방금 보던 화면을 차례로 쌓아 두었다가 하나씩 되돌린다
let STK=[],CUR=null,busy=false;
const keyOf=()=>JSON.stringify(S.v==='map'?[S.mode,S.hood,S.zn,S.ward,[...S.cats],[...S.flags],S.q,S.one?S.poi?[S.poi.lo,S.poi.la,S.poi.n]:[S.sel,gon()?S.gt:'']:0,S.near,S.gk]:[S.v,S.v==='guide'?location.hash:'']);
const shot=()=>({k:keyOf(),hash:location.hash,mode:S.mode,v:S.v,hood:S.hood,zn:S.zn,ward:S.ward,cats:[...S.cats],flags:[...S.flags],q:S.q,sel:S.sel,poi:S.poi,one:S.one,near:S.near,nt:S.nt,at:S.at,gk:S.gk,gt:S.gt,gn:S.gn,gh:S.gh,got:S.got,limit:S.limit,sh:S.sh,y:0,cam:null});
function track(){if(busy)return;const k=keyOf();if(CUR&&k===CUR.k)return backUI();const n=shot(),t=STK[STK.length-1];
  if(CUR){if(map&&(!CUR.cam||!map.isMoving()))CUR.cam={c:map.getCenter(),z:map.getZoom(),b:map.getBearing()};const typing=S.q&&CUR.q&&!CUR.one&&!S.one;if(t&&t.k===k)STK.pop();else if(!typing){STK.push(CUR);if(STK.length>60)STK.shift()}}CUR=n;backUI()}
const canBack=()=>STK.length||S.v!=='map'||S.hood||S.ward||S.one||S.near||S.got||S.cats.size||S.flags.size||S.q;
const backUI=()=>{$('#back').disabled=!canBack()};
function goBack(){const n=STK.pop();if(!n){S.cats.clear();S.flags.clear();S.q='';$('#q').value='';S.sel=S.poi=null;S.one=false;const up=S.v==='map'&&S.hood?'w-'+HD[S.hood].wk:'map',h='#'+H(up);busy=true;if(location.hash!==h)history.replaceState(null,'',h);S.hood=S.ward==='x'?null:S.hood;route();draw();busy=false;CUR=shot();backUI();return}
  busy=true;for(const x of['hood','zn','ward','q','sel','poi','one','near','nt','at','gk','gt','gn','gh','got','limit'])S[x]=n[x];if(n.mode!==S.mode){S.mode=n.mode;P=POOL(n.mode)}S.cats=new Set(n.cats);S.flags=new Set(n.flags);$('#q').value=n.q;history.replaceState(null,'',n.hash||'#map');
  S.v=n.v;document.body.classList.toggle('mm',n.v==='map');for(const k of['map','events','guide'])$('#v-'+k).hidden=k!==n.v;segs();
  if(n.v==='map'){map?.resize();draw();if(narrow())sheet(n.sh==='peek'&&n.one?'half':n.sh);$('#panel').scrollTop=n.y;if(map&&n.cam)map.easeTo({center:n.cam.c,zoom:n.cam.z,bearing:n.cam.b||0,offset:[0,0],duration:smooth()==='auto'?0:450})}else{if(n.v==='guide')guide();scrollTo(0,n.y)}
  busy=false;CUR={...n};backUI()}
function route(){
  const h0=decodeURIComponent(location.hash.slice(1))||'map',em=(h0.match(/^(eat|golf)(?=-|$)/)||['play'])[0],h=em!=='play'?h0.slice(em.length+1)||'map':h0;if(em!==S.mode&&!/^(events|guide|g-|likes-|t-)/.test(h))setM(em);const v=h==='events'||h==='guide'||h.startsWith('g-')?(h==='events'?h:'guide'):'map';
  S.v=v;document.body.classList.toggle('mm',v==='map');for(const k of['map','events','guide'])$('#v-'+k).hidden=k!==v;segs();
  if(v==='map'){map?.resize();const nh=HD[h]?h:null,nw=nh?HD[nh].wk:h.startsWith('w-')&&WK[h.slice(2)]?h.slice(2):null;
    const nr=h==='near',gk=h.startsWith('likes-')?h.slice(6):h.startsWith('t-')&&TH[h.slice(2)]?h:'',ch=nr!==S.near||gk!==S.gk;if(nr&&!S.near&&!S.at)S.at=S.poi?{lo:S.poi.lo,la:S.poi.la,name:spotN(S.poi)}:{...ref(),name:S.hood?HD[S.hood].n:map&&map.getZoom()>12.500?'':C.start.n};S.near=nr;if(!nr)S.at=null;S.gk=gk;S.got=gk.startsWith('t-')?new Set(TH[gk.slice(2)].items.map(x=>x.id)):gk?new Set((gk.match(/[a-z][a-z0-9]*-e?\d+/g)||[]).filter(i=>ID[i])):null;if(ch)S.one=false;
    if(ch||nh!==S.hood||nw!==S.ward){S.poi=null;if(nh!==S.hood)S.zn=null;S.hood=nh;S.ward=nw;S.limit=24;if(!nh||(ID[S.sel]&&!inH(ID[S.sel],nh)))S.sel=null;if(!S.sel)S.one=false;draw();$('#panel').scrollTop=0;$('#cats').scrollLeft=0;if(narrow()&&!S.one)sheet('half');if(nw&&!nh){const b=$('#wb-'+nw);b&&($('#panel').scrollTop=b.offsetTop-($('#panel').offsetParent===b.offsetParent?$('#panel').offsetTop:0)-6)}
      if(!S.one)nr?atView():gk?gotView():nh?hoodView():nw?wardView():all();top1()}else draw()}
  else{if(v==='guide')guide();scrollTo(0,0);track()}
}
const top1=()=>{if(!narrow())scrollTo({top:Math.min(scrollY,$('.split').offsetTop-12)})};
function compass(){
  const c=$('#north'),i=c.firstElementChild;let d=null,mv=false,t=0;
  const up=()=>{const b=map.getBearing(),on=Math.abs(b)>.5;i.style.transform=`rotate(${-b}deg)`;c.classList.toggle('on',on);c.setAttribute('aria-label',on?'북쪽을 위로 되돌리기':'지도 돌리기')};
  map.on('rotate',up);up();
  c.addEventListener('pointerdown',e=>{if(e.button)return;d={x:e.clientX,b:map.getBearing()};mv=false;c.setPointerCapture(e.pointerId)});
  c.addEventListener('pointermove',e=>{if(!d)return;const x=e.clientX-d.x;if(Math.abs(x)>5)mv=true;if(mv){map.stop();map.setBearing(d.b+x*1.500)}});
  for(const k of['pointerup','pointercancel'])c.addEventListener(k,()=>{d=null});
  c.addEventListener('click',()=>{if(mv){mv=false;return}if(Math.abs(map.getBearing())>.5)map.easeTo({bearing:0,duration:smooth()==='auto'?0:350});else{const h=$('#rot');h.hidden=false;clearTimeout(t);t=setTimeout(()=>h.hidden=true,3500)}});
  map.on('rotatestart',()=>{$('#rot').hidden=true});
}
const atView=()=>map&&map.easeTo({center:[S.at.lo,S.at.la],zoom:Math.max(15.600,Math.min(17,map.getZoom())),offset:[0,-covered()/2+(narrow()?20:0)],duration:smooth()==='auto'?0:500});
function gotView(){if(!map)return;const b=new maplibregl.LngLatBounds();let n=0;for(const i of S.got)if(ID[i].la){b.extend([ID[i].lo,ID[i].la]);n++}n&&fit(b,15.500)}
function around(v){const[lo,la,...n]=v.split(',');S.at={lo:+lo,la:+la,name:n.join(',')};S.sel=S.poi=null;S.one=false;if(S.nt==='play'||S.nt==='eat')S.nt='conv';if(S.q){S.q='';$('#q').value=''}S.near?(draw(),atView()):location.hash=H('near');$('#panel').scrollTop=0}
function pick(id){const p=ID[id];if(!p)return;const sw=MD(p)!==S.mode&&!S.got&&!S.flags.has('like');if(sw)setM(MD(p));if(S.sel!==id){S.gt='info';S.gn='all';S.gh=null}S.sel=id;S.poi=null;if(HD[p.h]&&!S.near&&!S.got&&!S.q&&!(S.hood&&inH(p,S.hood))){S.hood=p.h;S.zn=null;S.ward=HD[p.h].wk;history.pushState(null,'','#'+H(p.h))}else if(sw)history.pushState(null,'','#'+H(S.hood||(S.ward?'w-'+S.ward:S.near?'near':'map')));
  S.one=true;if(narrow())sheet('half');draw();$('#panel').scrollTop=0;top1();if(gon())return gview();if(p.la)map?.easeTo({center:[p.lo,p.la],zoom:Math.max(map.getZoom(),16.200),offset:[0,-covered()/2+(narrow()?20:0)],duration:smooth()==='auto'?0:500})}
function show(id){const p=ID[id];if(!p?.la)return;if(location.hash==='#events'){if(S.mode!=='play')setM('play');S.sel=id;S.zn=null;S.hood=HD[p.h]?p.h:null;S.ward=HD[p.h]?.wk||null;S.one=true;history.pushState(null,'','#'+(S.hood||'map'));route()}pick(id)}

const RED=d=>d==='2027-01-11'||[0,6].includes(new Date(d+'T12:00').getDay());
const DW='일월화수목금토',DAYS=C.days;
const md=s=>s?+s.slice(5,7)+'/'+ +s.slice(8):'';
let EW='';
function events(){if(C.mon)return evMon();
  const on=e=>!S.day||(e.from<=S.day&&e.to>=S.day),wk=e=>HD[e.h]?.wk||'x',A=EV.filter(on),L=A.filter(e=>!EW||wk(e)===EW).sort((a,b)=>(a.rk||2)-(b.rk||2)||(a.to>a.from)-(b.to>b.from)||a.from.localeCompare(b.from));
  const one=L.filter(e=>e.from===e.to),top=L.filter(e=>e.rk===1),rest=L.filter(e=>e.rk!==1),r1=rest.filter(e=>e.from===e.to),r2=rest.filter(e=>e.from!==e.to);
  const item=e=>`<details class="ev g-event"><summary><i class="tb" data-ph="${e.id}">${HD[e.h]?.ph?`<img class="hp" src="thumb/${e.h}.jpg" alt="" loading="lazy">`:ic('event')}</i><span><span class="ew${e.from===e.to&&RED(e.from)?' hol':''}">${esc(e.when)}${e.from===e.to?` ${DW[new Date(e.from+'T12:00').getDay()]}요일`:''}</span><b>${esc(e.ko)}</b><small>${esc([HD[e.h]?.n||'다른 지역',e.free?'무료':'',e.walkin?'예약 없이':''].filter(Boolean).join(' · '))}</small></span></summary>${card(e,2)}</details>`,grp=(t,x)=>x.length?`<h3 class="gh">${t} <small>${x.length}</small></h3><div class="box gl evl2">${x.map(item).join('')}</div>`:'';
  const W=[...new Set(A.map(wk))],nw=k=>A.filter(e=>wk(e)===k).length;
  $('#v-events').innerHTML=`<h2>${C.evt}</h2><p class="sub">가는 날을 누르면 그날 하는 것만 남아요. 이름을 누르면 자세히 나와요.</p>
<div class="days"><button class="day" type="button" data-day="" aria-pressed="${!S.day}">전체<small>${EV.length}개</small></button>${DAYS.map(d=>`<button class="day${RED(d)?" hol":""}" type="button" data-day="${d}" aria-pressed="${S.day===d}">${md(d)}<small>${d==='2027-01-11'?'월·공휴일':DW[new Date(d+'T12:00').getDay()]+'요일'}</small></button>`).join('')}</div>
<div class="wc" role="group" aria-label="${C.w} 고르기"><button class="c" type="button" data-ew="" aria-pressed="${!EW}">모든 곳</button>${[...WD.map(w=>w.k),'x'].filter(k=>W.includes(k)).map(k=>`<button class="c" type="button" data-ew="${k}" aria-pressed="${EW===k}">${esc(WK[k]?.n||'다른 지역')}<small>${nw(k)}</small></button>`).join('')}</div>
${grp('놓치면 아까운 것',top)}${grp(S.day?'이날만 해요':'하루만 하는 행사',r1)}${grp('기간 중 아무 때나',r2)}${L.length?'':'<p class="empty">이 조건에 맞는 행사가 없어요.</p>'}`;
}
// 여행 날짜가 정해지지 않은 도시는 달별로 본다
function evMon(){
  if(S.day===''&&!evMon.t){evMon.t=1;S.day=String(+today.slice(5,7))}
  const m=+S.day,wk=e=>HD[e.h]?.wk||'x',A=EV.filter(e=>!m||e.m.includes(m)),L=A.filter(e=>!EW||wk(e)===EW).sort((a,b)=>(a.rk||2)-(b.rk||2)||a.m.length-b.m.length||a.m[0]-b.m[0]);
  const all=L.filter(e=>e.m.length>9),top=L.filter(e=>e.rk===1&&e.m.length<10),rest=L.filter(e=>e.rk!==1&&e.m.length<10);
  const item=e=>`<details class="ev g-event"><summary><i class="tb" data-ph="${e.id}">${HD[e.h]?.ph?`<img class="hp" src="thumb/${e.h}.jpg" alt="" loading="lazy">`:ic('event')}</i><span><span class="ew">${esc(e.when)}</span><b>${esc(e.ko)}</b><small>${esc([HD[e.h]?.n||'다른 지역',e.free?'무료':'',e.next||''].filter(Boolean).join(' · '))}</small></span></summary>${card(e,2)}</details>`,grp=(t,x)=>x.length?`<h3 class="gh">${t} <small>${x.length}</small></h3><div class="box gl evl2">${x.map(item).join('')}</div>`:'';
  const W=[...new Set(A.map(wk))],nw=k=>A.filter(e=>wk(e)===k).length,cn=n=>EV.filter(e=>e.m.includes(n)).length;
  $('#v-events').innerHTML=`<h2>${C.evt}</h2><p class="sub">달을 누르면 그달에 하는 것만 남아요. 해마다 날짜가 바뀌니 가기 전에 공식 안내를 확인하세요.</p>
<div class="days mons"><button class="day" type="button" data-day="0" aria-pressed="${!m}">전체<small>${EV.length}개</small></button>${Array.from({length:12},(_,i)=>i+1).map(n=>`<button class="day" type="button" data-day="${n}" aria-pressed="${m===n}">${n}월<small>${cn(n)}개</small></button>`).join('')}</div>
${m&&C.wx?.[m-1]?`<p class="note wx"><b>${m}월 날씨</b> ${esc(C.wx[m-1])}</p>`:''}
<div class="wc" role="group" aria-label="${C.w} 고르기"><button class="c" type="button" data-ew="" aria-pressed="${!EW}">모든 곳</button>${[...WD.map(w=>w.k),'x'].filter(k=>W.includes(k)).map(k=>`<button class="c" type="button" data-ew="${k}" aria-pressed="${EW===k}">${esc(WK[k]?.n||'다른 지역')}<small>${nw(k)}</small></button>`).join('')}</div>
${grp('이걸 보러 갈 만한 것',top)}${grp(m?`${m}월에 하는 것`:'해마다 하는 것',rest)}${grp('달마다 하는 것',all)}${L.length?'':'<p class="empty">이 조건에 맞는 행사가 없어요.</p>'}`;
  if(m){const b=$(`#v-events [data-day="${m}"]`),x=b?.parentElement;if(x)x.scrollLeft=b.offsetLeft-x.clientWidth/2+b.clientWidth/2}
}
const GI={golf:'M8 21V3l10 4.500L8 12M4 21h12',sea:'M2 7c2-2 4-2 6.500 0s4.500 2 7 0 4.500-2 6.500 0M2 12.500c2-2 4-2 6.500 0s4.500 2 7 0 4.500-2 6.500 0M2 18c2-2 4-2 6.500 0s4.500 2 7 0 4.500-2 6.500 0',sun:'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500 19 19M19 5l-1.500 1.500M6.500 17.500 5 19',park:'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 17V7h4a3 3 0 0 1 0 6H9',car:'M5 17H3v-5l2-6h12l4 6v5h-2M9 17h6M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM3 12h18',talk:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM8 8h8M8 12h5',book:'M4 19.500A2.500 2.500 0 0 1 6.500 17H20V2H6.500A2.500 2.500 0 0 0 4 4.500zM4 19.500A2.500 2.500 0 0 0 6.500 22H20v-5M8 7h8',two:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.870M16 3.130a4 4 0 0 1 0 7.750',cal:'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM9 16l2 2 4-4',door:'M13 4h3a2 2 0 0 1 2 2v14M2 20h3M13 20h9M10 12v.01M13 4.560v16.160a1 1 0 0 1-1.240.970L5 20V5.560a2 2 0 0 1 1.520-1.940l4-1A2 2 0 0 1 13 4.560z',coin:'M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 12h.01M18 12h.01',wifi:'M12 20h.01M2 8.820a15 15 0 0 1 20 0M5 12.860a10 10 0 0 1 14 0M8.500 16.430a5 5 0 0 1 7 0',train:'M8 3h8a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM5 11h14M9 14h.01M15 14h.01M8 17l-2 4M16 17l2 4',bike:'M5.500 21a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM18.500 21a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM12 17.500V14l-3-3 4-3 2 3h2',bag:'M7 7h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM9 7V3h6v4M10 11v5M14 11v5M8 20v2M16 20v2',ban:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM4.930 4.930l14.140 14.140',bath:'M4 12h16a1 1 0 0 1 1 1v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-2a1 1 0 0 1 1-1zM8 8c0-2 2-2 2-4M14 8c0-2 2-2 2-4M7 20l-1 2M17 20l1 2',gift:'M4 8h16v4H4zM12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.500 8a2.500 2.500 0 0 1 0-5C11 3 12 8 12 8s1-5 4.500-5a2.500 2.500 0 0 1 0 5',umb:'M22 12a10 10 0 0 0-20 0zM12 12v8a2 2 0 0 0 4 0M12 2v1',receipt:'M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1zM8 8h8M8 12h8M8 16h5',map:'M14.110 5.550l3.660-1.830A.9.9 0 0 1 21 4.620v12.760a1 1 0 0 1-.550.890l-4.550 2.280a2 2 0 0 1-1.790 0l-4.220-2.110a2 2 0 0 0-1.790 0l-3.660 1.830A1 1 0 0 1 3 19.380V6.620a1 1 0 0 1 .550-.890l4.550-2.280a2 2 0 0 1 1.790 0zM15 5.760v15M9 3.240v15',snow:'M12 2v20M3.300 7l17.400 10M20.700 7L3.300 17M9 4l3 3 3-3M9 20l3-3 3 3',plane:'M17.800 19.200 16 11l3.500-3.500C21 6 21.500 4 21 3c-1-.5-3 0-4.500 1.500L13 8 4.800 6.200c-.5-.1-.9.1-1.100.5l-.3.5c-.2.5-.1 1 .3 1.300L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.500 5.300c.3.4.8.5 1.300.3l.5-.2c.4-.3.6-.7.5-1.200z',moon:'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z',mtn:'M8 3l4 8 5-5 5 15H2z',steam:'M6 16c0-3 3-3 3-6S6 7 6 4M12 16c0-3 3-3 3-6s-3-3-3-6M18 16c0-3 3-3 3-6s-3-3-3-6M3 20h18',boat:'M2 20c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1M4 15l-1-4h18l-2 4M12 11V3l6 5h-6',alert:'M21.730 18l-8-14a2 2 0 0 0-3.460 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.730-3zM12 9v4M12 17h.01',fork:'M3 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2zM21 15v7',glass:'M5 3h14l-1.500 16a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2zM6 11h12'};
const gic=k=>`<i class="gi"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${GI[k]}"/></svg></i>`,GAR='<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
const grow=(k,g)=>`<a class="gr" href="#g-${k}">${gic(g.ic)}<span><b>${esc(g.title)}</b><small>${esc(g.s)}</small></span>${GAR}</a>`;
// 앞부분이 동네 이름이면 그 동네 지도로 이어 준다
const gk1=k=>{const n=k.split(' · ')[0],h=Object.values(HD).find(h=>h.n===n||h.n.split('·')[0]===n);return h?`<a href="#${h.i}">${esc(n)}</a>${esc(k.slice(n.length))}`:esc(k)};
const gdl=L=>`<dl>${L.map(f=>`<dt>${gk1(f.k)}</dt><dd>${esc(f.v)}</dd>`).join('')}</dl>`;
function guide(){
  const h=decodeURIComponent(location.hash.slice(1)),k=h.startsWith('g-')?h.slice(2):'',g=GD[k],K=Object.entries(GD),e=$('#v-guide');
  if(!g){const gs=[...new Set(K.map(([,g])=>g.gr))];
    e.innerHTML=`<h2>꿀팁</h2><p class="sub">궁금한 것을 누르면 그 내용만 나와요. 장소마다의 팁은 지도에서 그 장소를 누르면 있어요.</p>`+gs.map(n=>`<h3 class="gh">${esc(n)}</h3><div class="box gl">${K.filter(([,g])=>g.gr===n).map(([k,g])=>grow(k,g)).join('')}</div>`).join('')+`<div class="act"><a class="btn" href="#events">${C.ev||'1월 이벤트'}</a>${TO.map(t=>`<a class="btn" href="${t.u}" target="_top">${t.n} 지도</a>`).join('')}</div>`;return}
  const f=g.facts||[],w=g.warn||[],sr=(g.src||[]),ch='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',near=K.filter(([q,x])=>x.gr===g.gr&&q!==k);
  e.innerHTML=`<div class="g1"><h2>${gic(g.ic)}${esc(g.title)}</h2><p class="glead">${esc(g.lead)}</p>${g.steps?.length?`<div class="box"><h3>이렇게 하세요</h3><ol>${g.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div>`:''}`+
  (f.length?g.sec?.length?`<h3 class="gh">자세한 내용</h3><div class="box gl">${g.sec.map(([n,L])=>`<details class="gs" open><summary>${esc(n)}${ch}</summary>${gdl(L.map(i=>f[i]))}</details>`).join('')}</div>`:`<div class="box"><h3>알아 둘 것</h3>${gdl(f)}</div>`:'')+
  (w.length?`<div class="box gw"><h3>조심할 것</h3><ul>${w.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:'')+
  (k==='use'?svBtn():'')+
  (g.hd?.length?`<h3 class="gh">지도에서 보기</h3><div class="hs">${g.hd.map(i=>`<a href="#${i}">${esc(HD[i].n)}</a>`).join('')}</div>`:'')+
  (near.length?`<h3 class="gh">같이 보면 좋은 것</h3><div class="box gl">${near.map(([k,g])=>grow(k,g)).join('')}</div>`:'')+
  `<div class="act"><a class="btn" href="#guide">꿀팁 목록</a></div>${sr.length?`<p class="src">자료: ${sr.map(s=>url(s.u)?`<a href="${url(s.u)}" target="_blank" rel="noopener">${esc(s.t)}</a>`:esc(s.t)).join(' · ')}</p>`:''}</div>`;
}

// 지도: 필요한 조각만 불러온다
const packs={},b64=s=>{const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a};
const VER=C.ver;let idb=null;const dbp=new Promise(ok=>{try{const q=indexedDB.open(C.key+'-play',1);q.onupgradeneeded=()=>q.result.createObjectStore('t');q.onsuccess=()=>{idb=q.result;const v=idb.transaction('t','readwrite').objectStore('t'),g=v.get('ver');g.onsuccess=()=>{if(g.result!==VER){v.clear();v.put(VER,'ver')}ok()};g.onerror=ok};q.onerror=q.onblocked=ok;setTimeout(ok,800)}catch{ok()}});
const dbg=k=>new Promise(ok=>{if(!idb)return ok();try{const q=idb.transaction('t').objectStore('t').get(k);q.onsuccess=()=>ok(q.result);q.onerror=()=>ok()}catch{ok()}}),dbs=(k,v)=>{try{idb?.transaction('t','readwrite').objectStore('t').put(v,k)}catch{}};
// 한 번 받은 조각은 이 기기에 남겨 두고 다시 쓴다
const pack=k=>packs[k]??=dbp.then(()=>dbg(k)).then(v=>v||fetch(k==='near'?'data/near.json':`tiles/${k}.json`).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(v=>{dbs(k,v);net(true);return v})).catch(e=>{delete packs[k];net(false);throw e});
let lost=false;function net(ok){const was=lost;lost=!ok||navigator.onLine===false;$('#net').hidden=!lost;if(was&&!lost)map?.getSource('o')?.setTiles(['pk://{z}/{x}/{y}'])}
addEventListener('offline',()=>net(false));addEventListener('online',()=>{lost=true;net(true)});
// 와이파이에서 지도 전체를 이 기기에 저장한다(웹사이트에서만)
let SV=0;const svBtn=()=>!C.web?'':`<div class="box sv"><h3>인터넷 없이 쓰기</h3><p class="sub">${esc(C.name)} 지도를 통째로 이 기기에 저장해요. ${C.mbs}MB쯤이라 와이파이에서 받으세요. 구글 사진과 길찾기는 인터넷이 있어야 나와요.</p><button class="btn pri" type="button" data-sv${SV?' disabled':''}>${localStorage.getItem(C.key+'-off')===VER?'저장했어요. 다시 확인하기':'지도 모두 저장하기'}</button></div>`;
async function saveAll(){if(SV)return;SV=1;const say=t=>document.querySelectorAll('[data-sv]').forEach(b=>{b.textContent=t;b.disabled=!!SV});try{navigator.storage?.persist?.()}catch{}
  try{const L=await(await fetch('data/tl.json')).json(),T=[...L.t.map(k=>[k,1]),...L.h.map(h=>[h,0])];let n=0,bad=0;await dbp;
    const one=async([k,t])=>{try{if(t){if(!idb)throw 0;if(!await dbg(k)){const q=await fetch(k==='near'?'data/near.json':`tiles/${k}.json`);if(!q.ok)throw 0;const v=await q.json();await new Promise((ok,no)=>{const x=idb.transaction('t','readwrite');x.objectStore('t').put(v,k);x.oncomplete=ok;x.onerror=x.onabort=no})}}else{const q=await fetch(`thumb/${k}.jpg`);if(!q.ok)throw 0;await q.blob()}}catch{bad++}n++;if(n%5===0||n===T.length)say(`저장하는 중 ${Math.round(n/T.length*100)}%`)};
    await Promise.all(Array.from({length:6},async()=>{while(T.i=(T.i||0),T.i<T.length)await one(T[T.i++])}));if(window.__keep)bad+=await __keep().catch(()=>1);SV=0;
    if(bad){say(`${bad}개를 못 받았어요. 다시 누르면 이어서 받아요`)}else{try{localStorage.setItem(C.key+'-off',VER)}catch{}say('저장했어요. 다시 확인하기')}
  }catch{SV=0;say('저장하지 못했어요. 인터넷을 확인하고 다시 누르세요')}}
const gun=a=>new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
// 주변 정보: [그림(또는 글자), 색, 보이기 시작하는 확대, 이름]
const POIL=[];
const POI={conv:['m2 7 4.400-4.400A2 2 0 0 1 7.800 2h8.400a2 2 0 0 1 1.400.6L22 7M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M15 22v-6H9v6M2 7h20v3a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z','#0f7a55',15,'편의점'],
exit:['=M','#1f5fae',14.600,'역 출구'],wc:['=WC','#3c6a92',15.500,'화장실'],atm:['=¥','#5a6472',16.200,'은행·ATM'],drug:['m10.500 20.500 10-10a5 5 0 1 0-7-7l-10 10a5 5 0 1 0 7 7zM8.500 8.500l7 7','#c0395b',16,'약국'],
police:['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z','#2b4a8b',15.800,'파출소·경찰'],post:['=〒','#c0392b',16.200,'우체국'],hosp:['M12 5v14M5 12h14','#c0392b',16.300,'병원'],
bus:['M8 6v6M16 6v6M3 12h18M6 18H3V8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v10h-3M9 18h6M6 18v2M18 18v2','#3c6a92',16.800,'버스 정류장'],hotel:['M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9','#b8437a',16.300,'숙소'],
beach:['M2 20c2-1.500 4-1.500 6 0s4 1.500 6 0 4-1.500 6 0M12 17 9 7M3.500 11.500C4 6 8 3 12.500 4.500c4 1 6 4.500 5.500 8z','#0a7fa8',11.500,'해변'],golf:['M8 18V3l9 4-9 4M4 20c3-2.500 13-2.500 16 0','#2f7d32',12,'골프장'],port:['M3 17l1.500 4h15L21 17l-9-3zM6 15V9h12v6M12 9V4','#1f5fae',12.500,'항구'],gas:['M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M4 11h10M14 8l4 3v7a1.800 1.800 0 0 0 3.500 0V9L18 5','#5a6472',14.300,'주유소'],pk:['=P','#2f64b5',15.300,'주차장'],
bike:['M5.500 21a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM18.500 21a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM12 17.500V14l-3-3 4-3 2 3h3','#0f7a55',16.300,'공유 자전거'],locker:['M5 3h14v18H5zM5 12h14M12 7h.01M12 16h.01','#3c6a92',15.500,'짐 보관함'],smoke:['M3 16h13v4H3zM20 16v4M17 12c0-3 3-2 3-5','#6d6a64',16.300,'흡연 구역'],
food:['M3 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2zM21 15v7','#c65a0a',16.200,'음식점'],cafe:['M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zM6 2v2M10 2v2M14 2v2','#8a5a2b',16.200,'카페·빵·디저트'],bar:['M17 11h1a3 3 0 0 1 0 6h-1M9 12v6M13 12v6M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8M4 4h14v4H4z','#8a4b9a',16.600,'술집'],
mart:['M2 3h3l2.700 12.400a2 2 0 0 0 2 1.600h8.700a2 2 0 0 0 2-1.600L22 7H6M9 21h.01M19 21h.01','#0f7a55',16,'마트·잡화'],shop:['M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0','#3a63c4',16.300,'가게'],svc:['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 8v4l3 2','#6b7280',17.600,'생활 서비스'],fun:[CAT.game[2],'#7a4cc0',16.300,'놀이 시설'],
temple:['=卍','#7a6a2a',15.500,'절'],shrine:[CAT.shrine[2],'#a8432b',15.500,'신사'],see:['M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4z','#2f7a5a',15.200,'볼거리'],bath:[CAT.bath[2],'#b4472b',15.500,'목욕탕'],edu:['M22 10 12 5 2 10l10 5zM6 12v5c3 3 9 3 12 0v-5','#6a6a5a',15.500,'학교'],gov:['M4 22V4h10v18M14 9h6v13M8 8h2M8 12h2M8 16h2','#6a6a5a',15.500,'관공서'],park:['M12 22v-6M12 2 5 12h3l-4 5h16l-4-5h3z','#3f7f4f',15.200,'공원']};
POIL.push(...Object.keys(POI).map(k=>'poi-'+k));
// 어두운 화면에서는 지도도 같은 밝기로 맞춘다
const dark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
const DKC={'#cdc6bc':'#4a5160','#94897c':'#7f8a9b','#6a6156':'#c9d1dc','#f6f1e9':'#333f4f','#bfe2b0':'#3b5850','#cfe3c2':'#38514f','#9fd3f0':'#285473','#e9e0d4':'#425064','#cfc1ae':'#56667b','#cdbfae':'#65768d','#b7a58f':'#8091a8','#d9cdbd':'#2a3443','#ecd3a6':'#323c4c','#fff6e2':'#7d8aa0','#f3c98b':'#a3936b','#7d6a58':'#9aabc1','#4a382b':'#ffd9bd','#8a5a3c':'#b9c8dc','#f3ede4':'#242e3c','#4b423b':'#18212c','#fff':'#242e3c'};
const hsl=(x,L,S)=>{const n=x.length<5?[...x.slice(1)].map(c=>parseInt(c+c,16)):[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),[r,g,b]=n.map(v=>v/255),M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m;let h=0;if(d)h=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;const l=(M+m)/2,s=d?d/(1-Math.abs(2*l-1)):0,q=Math.min(s,S),k=q*Math.min(L,1-L),f=n=>{const t=(n+h*2)%12;return Math.round(255*(L-k*Math.max(-1,Math.min(t-3,9-t,1)))).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)};
const PV={};let DK=false;
function cv(l,p,v){if(!DK)return v;const hex=/^#[0-9a-f]{3,6}$/i;
  if(l==='wp'||l==='wps'||p==='fill-opacity'&&(l==='wf'||l==='zf'))return v;
  if(l==='wf'&&p==='fill-color')return['match',['get','col'],...[...new Set(WD.map(w=>w.c))].flatMap(c=>[c,hsl(c,.45,.6)]),'#5a5249'];
  if(!/color/.test(p))return v;
  const w=x=>Array.isArray(x)?x.map(w):typeof x!=='string'||!hex.test(x)?x:p==='text-halo-color'?'#1b2430':p==='text-color'?(x==='#fff'?x:hsl(x,.86,.6)):l==='zf'?hsl(x,.42,.58):['min','ter','srv'].includes(l)&&x==='#fff'?'#5b6a7f':['dot','dte','hc'].includes(l)?x:l==='std'&&p==='circle-color'?'#eff3f8':DKC[x]||x;return w(v)}
function recolor(){const d=dark();if(d===DK||!map)return;DK=d;for(const l in PV)for(const p in PV[l])if(map.getLayer(l))map.__set(l,p,cv(l,p,PV[l][p]))}
async function start(M){
  if(!window.maplibregl)throw Error('no map');
  await Promise.race([Promise.all([document.fonts.load('24px "Pretendard Variable"',PP.concat(EE).map(nm).join('')+Object.values(RD).join('')+Object.values(RL).join('')+M.st.features.map(f=>f.properties.n).join('')+M.lm.features.map(f=>f.properties.n).join('')),document.fonts.load('900 24px "Pretendard Variable"',Object.values(HD).map(h=>h.m).join('')+Object.values(ZN.h).flatMap(h=>h.z.map(q=>q.n)).join('')+WD.map(w=>w.n).join(''))]).catch(()=>{}),new Promise(r=>setTimeout(r,5000))]);
  maplibregl.addProtocol('pk',async q=>{const k=q.url.slice(5).replaceAll('/','-'),z=+k.split('-')[0],b=await pack('base'),n=!b[k]&&b._[k],t=n?(await pack(n))[k]:b[k]||b['~'];return{data:t?await gun(b64(t)):new ArrayBuffer(0)}});
  const cls=(...a)=>['in',['get','class'],['literal',a]],z=(...a)=>['interpolate',['exponential',1.5],['zoom'],...a];
  const ln=(id,f,c,w,o={},m={})=>({id,type:'line',source:'o','source-layer':'transportation',filter:f,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':c,'line-width':w,...o},...m});
  const fl=(id,l,c,o=1,m={})=>({id,type:'fill',source:'o','source-layer':l,paint:{'fill-color':c,'fill-opacity':o},...m});
  const txt=(id,src,f,size,color,o={},m={})=>({id,type:'symbol',source:src,filter:f,layout:{'text-field':['get','n'],'text-font':['Pretendard Variable'],'text-size':TS(size),...o},paint:{'text-color':color,'text-halo-color':'#fff','text-halo-width':1.6},...m});
  const jr=['==',['get','jr'],1];
  DK=dark();const sty=L=>L.map(l=>{PV[l.id]={...l.paint};return{...l,paint:Object.fromEntries(Object.entries(l.paint||{}).map(([p,v])=>[p,cv(l.id,p,v)]))}});
  map=new maplibregl.Map({container:'mapbox',bounds:HOME,fitBoundsOptions:{padding:pad()},minZoom:C.mz,maxZoom:19,maxBounds:C.mb,maxPitch:0,pitchWithRotate:false,attributionControl:false,
   style:{version:8,sources:{o:{type:'vector',tiles:['pk://{z}/{x}/{y}'],minzoom:C.tz,maxzoom:14,bounds:C.tb},r:{type:'geojson',data:M.rail},s:{type:'geojson',data:M.st},l:{type:'geojson',data:M.lm},wd:{type:'geojson',data:M.wd},ha:{type:'geojson',data:M.ha},sk:{type:'geojson',data:M.sk||FC([])},ml:{type:'geojson',data:M.ml||FC([])},wn:{type:'geojson',data:FC([])},rp:{type:'geojson',data:FC([])},zo:{type:'geojson',data:ZN.f},zl:{type:'geojson',data:FC(Object.entries(ZN.h).flatMap(([h,v])=>v.z.map((q,k)=>pt(q.lo,q.la,{h,z:k,n:q.n}))))},mk:{type:'geojson',data:FC([])},hd:{type:'geojson',data:FC([])},pl:{type:'geojson',data:FC([])},pe:{type:'geojson',data:FC([])}},
   layers:sty([{id:'bg',type:'background',paint:{'background-color':'#f6f1e9'}},fl('park','landcover','#bfe2b0',.8),fl('park2','park','#bfe2b0',.5),fl('cem','landuse','#cfe3c2',.8),fl('water','water','#9fd3f0'),
   {id:'river',type:'line',source:'o','source-layer':'waterway',paint:{'line-color':'#9fd3f0','line-width':z(11,1,15,5)}},
   {id:'wf',type:'fill',source:'wd',paint:{'fill-color':['get','col'],'fill-opacity':.5}},{id:'wo',type:'line',source:'wd',layout:{'line-join':'round'},paint:{'line-color':'#fff','line-width':z(10,3,14,7),'line-opacity':.9}},{id:'wp',type:'fill',source:'wd',filter:['==',['get','k'],''],paint:{'fill-color':['get','col'],'fill-opacity':.85}},
   {id:'mlf',type:'fill',source:'ml',paint:{'fill-color':'#cdc6bc','fill-opacity':.72}},{id:'mlo',type:'line',source:'ml',minzoom:10,paint:{'line-color':'#94897c','line-width':1.200,'line-dasharray':[3,2]}},
   {id:'bld',type:'fill',source:'o','source-layer':'building',minzoom:14,paint:{'fill-color':'#e9e0d4','fill-outline-color':'#cfc1ae','fill-opacity':['interpolate',['linear'],['zoom'],14,.5,15.500,1]}},
   {id:'zf',type:'fill',source:'zo',minzoom:C.fz||12,filter:['==',['get','h'],''],paint:{'fill-color':ZX(ZC),'fill-opacity':.78}},fl('water2','water','#9fd3f0',1,{minzoom:12}),
   {id:'foot',type:'line',source:'o','source-layer':'transportation',minzoom:14.500,filter:cls('path'),paint:{'line-color':'#cdbfae','line-width':z(14.500,.8,18,3.500)}},{id:'step',type:'line',source:'o','source-layer':'transportation',minzoom:15,filter:cls('steps'),paint:{'line-color':'#b7a58f','line-width':z(15,1.500,18,7),'line-dasharray':[.4,.3]}},
   ln('minc',cls('minor','service','tertiary','secondary'),'#d9cdbd',z(14,1.500,16,10,19,46),{},{minzoom:14}),ln('srv',cls('service'),'#fff',z(14,.5,16,5,19,22),{},{minzoom:14}),
   ln('min',cls('minor'),'#fff',z(13,.7,16,8,19,42)),ln('ter',cls('tertiary','secondary'),'#fff',z(11,.6,16,12)),
   ln('pric',cls('primary','trunk'),'#ecd3a6',z(11,1.6,16,18)),ln('pri',cls('primary','trunk'),'#fff6e2',z(11,1,16,15)),ln('mot',cls('motorway'),'#f3c98b',z(11,1.2,16,8),{'line-opacity':.75}),
   {id:'sub',type:'line',source:'r',filter:['!',jr],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':['get','color'],'line-width':z(11,1,15,3.500),'line-opacity':z(11,.4,14,.6)}},
   {id:'jrc',type:'line',source:'r',filter:jr,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#fff','line-width':z(11,4.500,15,9)}},
   {id:'jr',type:'line',source:'r',filter:jr,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':['match',['get','id'],'JR-East.Yamanote','#6db52c','JR-East.ChuoSobuLocal','#f2c200',C.jrc||'#f15a22'],'line-width':z(11,2.600,15,5)}},
   txt('lmk','l',['==',['get','w'],0],13,'#2f6b38',{},{minzoom:12}),txt('lmw','l',['==',['get','w'],1],13,'#1b6a9a',{},{minzoom:11}),
   {id:'wo2',type:'line',source:'wd',layout:{'line-join':'round'},paint:{'line-color':'#7d6a58','line-width':z(10,1,14,2.500)}},{id:'wos',type:'line',source:'wd',filter:['==',['get','k'],''],layout:{'line-join':'round'},paint:{'line-color':'#4a382b','line-width':z(10,2,14,3)}},
   {id:'hao',type:'line',source:'ha',filter:false,layout:{'line-join':'round'},paint:{'line-color':'#8a5a3c','line-width':1.800,'line-dasharray':[2,1.500]}},
   {id:'zb',type:'line',source:'zo',minzoom:C.fz||12,filter:['==',['get','h'],''],layout:{'line-join':'round'},paint:{'line-color':'#fff','line-width':z(13,2,16,5)}},
   {id:'mk',type:'fill',source:'mk',paint:{'fill-color':'#f3ede4','fill-opacity':['interpolate',['linear'],['zoom'],(C.fz||12.500)-.6,0,(C.fz||12.500)-.1,.68]}},{id:'mo',type:'line',source:'mk',minzoom:C.fz||12,layout:{'line-join':'round'},paint:{'line-color':'#ef6a3e','line-width':z(13,2,16,4)}},
   {id:'rln',type:'symbol',source:'r',minzoom:13.600,layout:{'symbol-placement':'line','symbol-spacing':420,'text-field':['coalesce',['get',['get','id'],['literal',RL]],''],'text-font':['Pretendard Variable'],'text-size':TS(['interpolate',['linear'],['zoom'],13.600,11.500,17,14]),'text-max-angle':35},paint:{'text-color':'#3f4a55','text-halo-color':'#fff','text-halo-width':2.200}},
   {id:'rn',type:'symbol',source:'o','source-layer':'transportation_name',minzoom:14,filter:['step',['zoom'],['in',['get','c'],['literal',['primary','trunk','secondary']]],15,['in',['get','c'],['literal',['primary','trunk','secondary','tertiary']]],16.300,true],layout:{'symbol-placement':'line','text-field':['step',['zoom'],['coalesce',['get',['get','n'],['literal',RD]],''],16.300,['coalesce',['get',['get','n'],['literal',RD]],['get','n']]],'text-font':['Pretendard Variable'],'text-size':TS(z(14.500,12.500,18,16))},paint:{'text-color':'#7a6650','text-halo-color':'#fff','text-halo-width':2}},
   ...Object.entries(POI).map(([k,v])=>({id:'poi-'+k,type:'symbol',source:'o','source-layer':'poi',minzoom:v[2],filter:['==',['get','t'],k],layout:{'icon-image':'o-'+k,'icon-size':['interpolate',['linear'],['zoom'],14.500,.7,17,.9,19,1.150],'icon-padding':1,'symbol-sort-key':['get','r'],'text-field':['step',['zoom'],'',k==='exit'||k==='see'?15.500:['beach','golf','port'].includes(k)?v[2]+.6:Math.max(16.400,v[2]+.3),k==='exit'?['case',['has','ref'],['get','ref'],['get','n']]:['get','n']],'text-font':['Pretendard Variable'],'text-size':TS(13),'text-anchor':'top','text-offset':[0,.9],'text-max-width':7,'text-optional':true},paint:{'text-color':v[1],'text-halo-color':'#fff','text-halo-width':1.800}})).reverse(),
   {id:'mln',type:'symbol',source:'ml',minzoom:11.200,filter:['!=',['get','n'],''],layout:{'text-field':['concat',['get','n'],'\n들어갈 수 없어요'],'text-font':['Pretendard Variable'],'text-size':TS(12.500),'text-max-width':9},paint:{'text-color':'#6a6156','text-halo-color':'#fff','text-halo-width':1.600}},
   {id:'skr',type:'line',source:'sk',minzoom:11.5,filter:['!=',['get','k'],'lift'],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':['match',['get','k'],'adv','#22262b','mid','#2563c9','#2e9b4f'],'line-width':z(12,1.600,16,7),'line-opacity':.85}},
   {id:'skl',type:'line',source:'sk',minzoom:11.5,filter:['==',['get','k'],'lift'],paint:{'line-color':'#c0392b','line-width':z(12,1,16,3),'line-dasharray':[3,1.500]}},
   {id:'skn',type:'symbol',source:'sk',minzoom:13,filter:['!=',['get','n'],''],layout:{'symbol-placement':'line-center','text-field':['get','n'],'text-font':['Pretendard Variable'],'text-size':TS(13)},paint:{'text-color':'#c0392b','text-halo-color':'#fff','text-halo-width':2}},
   {id:'std',type:'circle',source:'s',minzoom:12.6,paint:{'circle-radius':z(12.600,2.500,16,5),'circle-color':'#fff','circle-stroke-color':'#4b423b','circle-stroke-width':1.800}},
   {id:'wps',type:'line',source:'wd',filter:['==',['get','k'],''],layout:{'line-join':'round'},paint:{'line-color':DK?'#ffffff':'#111a27','line-width':z(9,3,13,5)}},
   txt('stt','s',['==',['get','b'],1],14,'#4b423b',{'text-offset':[0,.9],'text-anchor':'top'},{minzoom:11.4,maxzoom:13.5}),
   txt('stt2','s',true,['interpolate',['linear'],['zoom'],13.500,13,16,17],'#4b423b',{'text-offset':[0,.8],'text-anchor':'top','text-optional':true},{minzoom:13.5}),
   {id:'dot',type:'circle',source:'pl',maxzoom:13.4,layout:{visibility:'none'},paint:{'circle-radius':z(10,2.500,13.400,6),'circle-color':['match',['get','g'],...Object.entries(PIN).flat(),'#888'],'circle-stroke-color':'#fff','circle-stroke-width':1}},
   {id:'dte',type:'circle',source:'pe',maxzoom:14.600,layout:{visibility:'none'},paint:{'circle-radius':z(10,2.500,13.400,6),'circle-color':['match',['get','g'],...Object.entries(PIN).flat(),'#888'],'circle-stroke-color':'#fff','circle-stroke-width':1}},
   {id:'pin',type:'symbol',source:'pl',minzoom:13.4,layout:{'icon-image':['concat','p-',['get','c']],'icon-size':TP(['interpolate',['linear'],['zoom'],12.500,.34,13.200,.42,13.800,.52,14.600,.8,15.200,.95,17,1.250]),'icon-allow-overlap':true,'symbol-sort-key':['get','k'],'text-field':['step',['zoom'],'',13.900,['case',['==',['get','k'],0],['get','n'],'']],'text-font':['Pretendard Variable'],'text-size':TS(['interpolate',['linear'],['zoom'],14,12.500,15.500,14.500,17,17]),'text-variable-anchor':['top','right','left','bottom','top-right','top-left','bottom-right','bottom-left'],'text-radial-offset':1.250,'text-justify':'auto','text-padding':1,'text-max-width':7,'text-optional':true},paint:{'icon-opacity':['case',['==',['get','k'],0],1,.3],'text-color':'#2d2621','text-halo-color':'#fff','text-halo-width':2}},
   {id:'ep',type:'symbol',source:'pe',layout:{'icon-image':['concat','p-',['get','c']],'icon-anchor':'bottom','icon-offset':[0,4],'icon-size':TP(['interpolate',['linear'],['zoom'],9.500,.42,11,.56,13,.76,15,.94,17,1.150]),'icon-allow-overlap':['step',['zoom'],false,14.600,true],'icon-padding':['interpolate',['linear'],['zoom'],10,0,14,2],'symbol-sort-key':['+',['*',['get','k'],10],['get','r']],'text-field':['step',['zoom'],'',12.800,['case',['==',['get','k'],0],['get','n'],'']],'text-font':['Pretendard Variable'],'text-size':TS(['interpolate',['linear'],['zoom'],13,13,17,16]),'text-offset':[0,.35],'text-anchor':'top','text-max-width':7,'text-optional':true},paint:{'icon-opacity':['case',['==',['get','k'],0],1,.35],'text-color':'#2d2621','text-halo-color':'#fff','text-halo-width':2}},
   {id:'hc',type:'circle',source:'hd',maxzoom:13.4,paint:{'circle-radius':z(10,8,13,15),'circle-color':['case',['==',['get','on'],1],'#ef6a3e','#2d2621'],'circle-stroke-color':'#fff','circle-stroke-width':2,'circle-opacity':['case',['==',['get','f'],1],.35,1],'circle-stroke-opacity':['case',['==',['get','f'],1],.4,1]}},
   {id:'hn',type:'symbol',source:'hd',maxzoom:13.4,layout:{'text-field':['get','c'],'text-font':['Pretendard Variable'],'text-size':TS(['interpolate',['linear'],['zoom'],10,10,13,15]),'text-allow-overlap':true,'text-ignore-placement':true},paint:{'text-color':'#fff'}},
   txt('ht','hd',['==',['get','f'],0],['interpolate',['linear'],['zoom'],10.5,14,13,19],'#2d2621',{'text-font':['Pretendard Variable','Bold'],'text-offset':[0,1.150],'text-anchor':'top','symbol-sort-key':['get','s']},{maxzoom:13.4}),
   {id:'rd',type:'symbol',source:'rp',maxzoom:11.7,layout:{'icon-image':'rdot','icon-size':['interpolate',['linear'],['zoom'],9.500,.7,11.500,1],'icon-padding':1,'symbol-sort-key':['get','o'],'text-field':['get','n'],'text-font':['Pretendard Variable','Bold'],'text-size':TS(['interpolate',['linear'],['zoom'],9.500,12.500,11.500,15]),'text-variable-anchor':['top','right','left','bottom'],'text-radial-offset':.55,'text-justify':'auto','text-padding':1,'text-max-width':20},paint:{'text-color':'#4b423b','text-halo-color':'#fff','text-halo-width':2}},
   {id:'rp2',type:'symbol',source:'rp',filter:['all',['==',['get','p'],1],['<',['get','s'],.8]],maxzoom:11.7,layout:{'icon-image':['concat','r-',['get','i']],'icon-size':['interpolate',['linear'],['zoom'],9.500,['*',['get','s'],.52],10.500,['*',['get','s'],.8],11.500,['*',['get','s'],1.050]],'icon-padding':0,'symbol-sort-key':['get','o'],'text-field':['get','n'],'text-font':['Pretendard Variable','Bold'],'text-size':TS(['interpolate',['linear'],['zoom'],9.500,['+',8,['*',['get','s'],5]],10.500,['+',8,['*',['get','s'],8]],11.500,['+',9,['*',['get','s'],10]]]),'text-variable-anchor':['top','right','left','bottom'],'text-radial-offset':['interpolate',['linear'],['zoom'],9.500,1.050,11.500,1.200],'text-justify':'auto','text-padding':0,'text-max-width':20},paint:{'text-color':'#2d2621','text-halo-color':'#fff','text-halo-width':2.200}},
   {id:'wl',type:'symbol',source:'wn',maxzoom:11.7,layout:{'text-field':['get','n'],'text-font':['Pretendard Variable'],'text-size':TS(['interpolate',['linear'],['zoom'],9.500,12,11.500,17]),'text-variable-anchor':['center','top','bottom','left','right'],'text-radial-offset':1.300,'text-padding':1},paint:{'text-color':'#7a5a44','text-halo-color':'#fffaf3','text-halo-width':1.800}},
   {id:'rp',type:'symbol',source:'rp',filter:['all',['==',['get','p'],1],['>',['get','s'],.8]],maxzoom:11.7,layout:{'icon-image':['concat','r-',['get','i']],'icon-size':['interpolate',['linear'],['zoom'],9.500,['*',['get','s'],.52],10.500,['*',['get','s'],.8],11.500,['*',['get','s'],1.050]],'icon-padding':0,'symbol-sort-key':['get','o'],'text-field':['get','n'],'text-font':['Pretendard Variable','Bold'],'text-size':TS(['interpolate',['linear'],['zoom'],9.500,['+',8,['*',['get','s'],5]],10.500,['+',8,['*',['get','s'],8]],11.500,['+',9,['*',['get','s'],10]]]),'text-variable-anchor':['top','right','left','bottom'],'text-radial-offset':['interpolate',['linear'],['zoom'],9.500,1.050,11.500,1.200],'text-justify':'auto','text-padding':0,'text-max-width':20},paint:{'text-color':'#2d2621','text-halo-color':'#fff','text-halo-width':2.200}},
   {id:'zl',type:'symbol',source:'zl',minzoom:C.fz||12.200,filter:['==',['get','h'],''],layout:{'text-field':['get','n'],'text-font':['Pretendard Variable','Bold'],'text-size':TS(['interpolate',['linear'],['zoom'],12.500,13.500,13.200,14.500,14.500,18,16,24]),'text-variable-anchor':['center','top','bottom','left','right'],'text-radial-offset':.7,'text-max-width':8,'text-line-height':1.050,'text-padding':1},paint:{'text-color':ZX(ZT),'text-halo-color':'#fff','text-halo-width':2.600}}])}});
  map.__set=map.setPaintProperty.bind(map);map.setPaintProperty=(l,p,v)=>{(PV[l]??={})[p]=v;return map.__set(l,p,cv(l,p,v))};
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change',recolor);new MutationObserver(recolor).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  compass();
  map.addControl(new maplibregl.NavigationControl({showCompass:false}),'top-right');map.addControl(new maplibregl.AttributionControl({compact:false,customAttribution:'© OpenStreetMap · OpenMapTiles'}));
  map.on('error',e=>lost||console.warn(e.error?.message));map.on('moveend',()=>{if(CUR&&!busy)CUR.cam={c:map.getCenter(),z:map.getZoom(),b:map.getBearing()}});map.on('dragend',()=>{if(S.near&&!S.one){S.at={...mid(),name:''};panel();paint();$('#panel').scrollTop=0}});
  await Promise.all(Object.keys(CAT).map(k=>new Promise(ok=>{const i=new Image;i.onload=()=>{map.addImage('p-'+k,i,{pixelRatio:2});ok()};i.onerror=ok;const e=EAT[k],col=PIN[CAT[k][1]];i.width=e?80:72;i.height=e?96:72;if(e)i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="96" viewBox="0 0 40 48"><path d="M20 46.500C20 46.500 37.500 31 37.500 19A17.500 17.500 0 1 0 2.500 19C2.500 31 20 46.500 20 46.500Z" fill="${col}" stroke="#fff" stroke-width="2"/><circle cx="20" cy="19" r="13.300" fill="#fff"/><g transform="translate(10.400 9.400) scale(.8)" fill="none" stroke="${col}" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${CAT[k][2]}</g></svg>`);else i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 36 36"><circle cx="18" cy="18" r="16" fill="${PIN[CAT[k][1]]}" stroke="#fff" stroke-width="2.500"/><g transform="translate(8.500 8.500) scale(.79)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${CAT[k][2]}</g></svg>`)})));
  await Promise.all(Object.entries(POI).map(([k,v])=>new Promise(ok=>{const g=v[0],t=g[0]==='=',b=t?`<text x="18" y="${g.length>2?22.500:24}" text-anchor="middle" font-family="Pretendard,Apple SD Gothic Neo,Noto Sans JP,sans-serif" font-weight="800" font-size="${g.length>2?13:18}" fill="#fff">${g.slice(1)}</text>`:`<g transform="translate(8.700 8.700) scale(.775)" fill="none" stroke="#fff" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round">${g[0]==='<'?g:`<path d="${g}"/>`}</g>`,i=new Image;
    i.onload=()=>{map.addImage('o-'+k,i,{pixelRatio:2});ok()};i.onerror=ok;i.width=i.height=50;i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 36 36"><circle cx="18" cy="18" r="16.500" fill="${v[1]}" stroke="#fff" stroke-width="2"/>${b}</svg>`)})));
  {const c=document.createElement('canvas'),x=c.getContext('2d');c.width=c.height=24;x.beginPath();x.arc(12,12,10,0,7);x.fillStyle='#fff';x.fill();x.beginPath();x.arc(12,12,6.500,0,7);x.fillStyle='#ef6a3e';x.fill();map.addImage('rdot',x.getImageData(0,0,24,24),{pixelRatio:2})}
  const phs=ks=>Promise.all(ks.map(k=>new Promise(ok=>{const i=new Image;i.onload=()=>{const c=document.createElement('canvas'),x=c.getContext('2d');c.width=c.height=88;x.beginPath();x.arc(44,44,43,0,7);x.fillStyle='#fff';x.fill();x.beginPath();x.arc(44,44,38,0,7);x.clip();x.drawImage(i,4,4,80,80);map.addImage('r-'+k,x.getImageData(0,0,88,88),{pixelRatio:2});ok()};i.onerror=ok;i.src='thumb/'+k+'.jpg'})));const rk=Object.keys(REP);await phs(rk.filter(k=>REP[k][1]<6&&HD[k]?.ph));phs(rk.filter(k=>REP[k][1]>5&&HD[k]?.ph)).then(()=>paint());
  if(navigator.geolocation&&isSecureContext){const g=new maplibregl.GeolocateControl({positionOptions:{enableHighAccuracy:true},trackUserLocation:true});g.options.fitBoundsOptions={maxZoom:16.500,get padding(){return narrow()?{top:70,bottom:26+covered(),left:34,right:34}:60}};const say=t=>{const e=$('#rot');e.textContent=t;e.hidden=false;clearTimeout(say.t);say.t=setTimeout(()=>e.hidden=true,6000)};g.on('outofmaxbounds',()=>say(`지금 계신 곳이 ${C.name} 지도 밖이에요. ${C.name}에 도착하면 내 위치가 보여요.`));g.on('error',e=>say(e.code===1?'위치 사용이 꺼져 있어요. 폰 설정에서 이 브라우저의 위치를 허용해 주세요.':'위치를 찾지 못했어요. 잠시 뒤 다시 눌러 주세요.'));GEO=g;g.on('geolocate',e=>{ME={lo:e.coords.longitude,la:e.coords.latitude,name:'내 위치'};if(g._watchState==='BACKGROUND')return;S.at=ME;if(S.near)draw()});map.addControl(g,'bottom-right')}
  const hv=homeV=()=>{if(stMk){stMk.getElement().classList.toggle('sm',map.getZoom()<14.300);stMk.getElement().style.display=map.getZoom()<(C.fz||12.300)?'none':''}};hv();map.on('zoom',hv);
  const on=()=>{ready=true;$('#mapmsg').hidden=true;paint();S.hood?hoodView():S.ward&&wardView()};map.isStyleLoaded()?on():map.once('load',on);if(CUR)CUR.cam={c:map.getCenter(),z:map.getZoom(),b:map.getBearing()};
  map.on('click',e=>{const r=narrow()?16:8,b=[[e.point.x-r,e.point.y-r],[e.point.x+r,e.point.y+r]],near=a=>a.map(f=>{const q=map.project(f.geometry.coordinates);return[Math.hypot(q.x-e.point.x,q.y-e.point.y),f]}).sort((a,b)=>a[0]-b[0])[0]?.[1];
    let f=S.hood&&!S.near&&S.zn==null&&qr(e.point,['zl'])[0];if(f)return setZone(f.properties.z);
    f=gon()&&near(qr(b,['gnp','ghn']));if(f)return gtap(f.properties);f=near(qr(b,['pin','ep']));if(f)return pick(f.properties.id);
    f=near(qr(b,[...POIL,'stt2','stt']));if(f&&map.getZoom()>13.400)return spot(f);
    f=near(qr(b,['rp','rp2','rd','hc','ht']));if(f)return void(location.hash=H(f.properties.i));
    f=map.getZoom()<13.2&&qr(e.point,['wf'])[0];if(f&&f.properties.k!==S.ward)return void(location.hash=H('w-'+f.properties.k));
    f=S.hood&&!S.near&&!S.one&&map.getZoom()>(C.fz||12.300)&&qr(e.point,['zf'])[0];if(f&&f.properties.z!==S.zn)return setZone(f.properties.z);
    if((S.sel||S.poi)&&!gon()){S.sel=S.poi=null;S.one=false;draw()}if(narrow())sheet('peek')});
  if(matchMedia('(hover:hover)').matches){let t=0;const LS2=['zl','pin','ep','rp','rp2','rd','hc','ht','stt2',...POIL];map.on('mousemove',e=>{if(t||map.isMoving())return;t=setTimeout(()=>{t=0;map.getCanvas().style.cursor=qr(e.point,LS2).length?'pointer':''},60)})}
  if(matchMedia('(hover:hover)').matches){map.on('mousemove',e=>{if(S.hood||S.near||map.isMoving()||map.getZoom()>12.6)return;const f=qr(e.point,['wf'])[0];peek(f&&f.properties.k!==S.ward?f.properties.k:null)});map.on('mouseout',()=>peek(null))}
  window.__map=map;
}
document.addEventListener('click',e=>{const t=e.target.closest('[data-cat],[data-flag],[data-like],[data-go],[data-all],[data-more],[data-day],[data-close],[data-near],[data-sib],[data-ni],[data-fi],[data-nt],[data-around],[data-share],[data-take],[data-m],[data-mode],[data-kind],[data-zn],[data-ew],[data-sv],[data-gt],[data-gn],[data-gh],[data-gs],[data-tee],#near,#all,#wide,#back');if(!t)return;if('sv'in t.dataset)return void saveAll();const d=t.dataset;
  if(t.id==='back')return goBack();if(d.gt||d.gn||d.gh||d.gs||d.tee)return gact(d);if('ew'in d){EW=d.ew;events();$(`[data-ew="${d.ew}"]`).focus({preventScroll:true});return}if(d.m||d.mode)return toMode(d.m||d.mode);if(d.zn)return setZone(+d.zn);if(d.kind){S.cats=new Set([d.kind]);S.one=false;S.poi=null;draw();$('#panel').scrollTop=0;const c=$(`[data-cat=${d.kind}]`);$('#cats').scrollLeft=c.offsetLeft-12;return}
  if(d.cat){S.cats.has(d.cat)?S.cats.delete(d.cat):S.cats.add(d.cat);S.limit=24;S.one=false;S.poi=null;const x=$('#cats').scrollLeft;draw();$('#cats').scrollLeft=x;$(`[data-cat=${d.cat}]`).focus({preventScroll:true})}
  else if(d.flag){S.flags.has(d.flag)?S.flags.delete(d.flag):S.flags.add(d.flag);S.limit=24;const x=$('#flags').scrollLeft;draw();$('#flags').scrollLeft=x;$(`[data-flag=${d.flag}]`).focus({preventScroll:true})}
  else if(d.like){likes.has(d.like)?likes.delete(d.like):likes.add(d.like);try{localStorage.setItem(LS,JSON.stringify([...likes]))}catch{}$$(`[data-like="${d.like}"]`).forEach(b=>b.setAttribute('aria-pressed',likes.has(d.like)));bars();if(S.flags.has('like'))paint()}
  else if('close'in d){const id=S.sel,sp=S.poi;S.sel=S.poi=null;S.one=false;draw();if(sp)return;const e=document.getElementById('p-'+id);if(e)e.scrollIntoView({block:'center'});else $('#panel').scrollTop=0;if(S.hood&&!S.near)hoodView()}
  else if(d.near)pick(d.near);else if(d.sib)spot({properties:SIB[d.sib]});else if(d.ni)spot({properties:NR[d.ni]});else if(d.fi)spot({properties:FND[d.fi]});
  else if(d.nt){S.nt=d.nt;const x=$('.ntabs').scrollLeft;draw();$('.ntabs').scrollLeft=x;$(`[data-nt=${d.nt}]`).focus({preventScroll:true})}
  else if(d.around)around(d.around);
  else if('share'in d){const L=[...likes].filter(i=>ID[i]),m=$('#shm'),t=C.title+' 찜 목록 '+L.length+'곳\n'+L.map(i=>'· '+nm(ID[i])+(HD[ID[i].h]?' ('+HD[ID[i].h].n+')':'')).join('\n')+'\n'+likeUrl();(navigator.clipboard?.writeText(t)||Promise.reject()).then(()=>m.textContent='복사했어요. 카톡에 붙여 넣으세요.',()=>{$('.share input').select();m.textContent='복사가 막혀 있어요. 위 링크를 길게 눌러 복사하세요.'})}
  else if('take'in d){for(const i of S.got)likes.add(i);try{localStorage.setItem(LS,JSON.stringify([...likes]))}catch{}t.textContent='내 찜에 담았어요';t.disabled=true;$$('.heart').forEach(b=>b.setAttribute('aria-pressed',likes.has(b.dataset.like)))}
  else if(t.id==='wide'){S.hood=S.zn=S.ward=null;if(location.hash!=='#'+H('map'))history.pushState(null,'','#'+H('map'));S.sel=S.poi=null;S.one=S.near=false;draw();map?.fitBounds(C.wide,{padding:pad(),duration:smooth()==='auto'?0:800})}
  else if(t.id==='near'){if(S.near){S.at={...mid(),name:''};S.sel=S.poi=null;S.one=false;draw()}else{if(S.q){S.q='';$('#q').value=''}if(ME)S.at=ME;else if(GEO&&!ASK){ASK=1;try{GEO.trigger()}catch{}}location.hash=H('near')}}
  else if(d.go)show(d.go);
  else if('more'in d){S.limit+=24;panel()}
  else if('day'in d){S.day=d.day;events();$(`[data-day="${d.day}"]`).focus({preventScroll:true})}
  else{S.sel=S.poi=null;S.one=false;if(S.hood||S.ward||S.near||S.got)location.hash=H('map');else{S.cats.clear();S.flags.clear();S.q='';$('#q').value='';$('#panel').scrollTop=0;$('#cats').scrollLeft=0;all();draw()}}});
$('#panel').addEventListener('scroll',e=>{if(CUR&&!busy)CUR.y=e.target.scrollTop},{passive:true});addEventListener('scroll',()=>{if(CUR&&!busy&&S.v!=='map')CUR.y=scrollY},{passive:true});
// 폰: 아래에서 올라오는 목록
{const g=$('#grab'),sh=$('#sheet');let y0,h0,mv=0,t0;
 g.addEventListener('pointerdown',e=>{y0=e.clientY;h0=sh.offsetHeight;mv=0;t0=e.timeStamp;g.setPointerCapture(e.pointerId);sh.style.transition='none'});
 g.addEventListener('pointermove',e=>{if(y0==null)return;mv=y0-e.clientY;sh.style.height=Math.max(96,Math.min(innerHeight-70,h0+mv))+'px'});
 const end=e=>{if(y0==null)return;const h=sh.offsetHeight,v=mv/Math.max(1,e.timeStamp-t0);y0=null;sh.style.transition=sh.style.height='';if(Math.abs(mv)<6)return;
  const st=['peek','half','full'],hs=[60,innerHeight*hf(),innerHeight-56];let i=hs.reduce((b,x,k)=>Math.abs(x-h)<Math.abs(hs[b]-h)?k:b,0);if(Math.abs(v)>.5){const c=st.indexOf(S.sh);i=v>0?Math.max(i,Math.min(2,c+1)):Math.min(i,Math.max(0,c-1))}sheet(st[i])};
 g.addEventListener('pointerup',end);g.addEventListener('pointercancel',end);
 g.addEventListener('click',()=>{if(Math.abs(mv)<6)sheet({peek:'half',half:'full',full:'peek'}[S.sh])});
 const mvf=()=>{narrow()?sh.insertBefore($('#flags'),$('#panel')):$('.tools').append($('#flags'));if(P.length)draw();map?.resize()};MQ.addEventListener('change',mvf);mvf();sheet('half')}
$('#all').textContent=C.al||C.name+' 전체';if(C.wide){const w=document.createElement('button');w.id='wide';w.type='button';w.className='mbtn';w.textContent=C.wn;$('#all').after(w)}
let tm;$('#q').addEventListener('input',e=>{clearTimeout(tm);tm=setTimeout(()=>{S.q=e.target.value.trim();S.limit=24;S.one=false;S.poi=null;if(S.q&&narrow())sheet('half');if(S.q&&(S.ward||S.near||S.got)){S.hood=S.zn=S.ward=S.got=null;S.near=false;S.gk='';history.replaceState(null,'','#'+H('map'))}draw()},180)});
$('#q').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key==='Escape')e.target.blur()});
$('#panel').addEventListener('touchstart',()=>document.activeElement===$('#q')&&$('#q').blur(),{passive:true});
$('#q').addEventListener('focus',()=>loadNB(),{once:true});
document.addEventListener('change',e=>{if(e.target.matches('[data-date]')){S.date=e.target.value;const y=$('#panel').scrollTop;draw();$('#panel').scrollTop=y;$('[data-date]')?.focus({preventScroll:true})}});
addEventListener('hashchange',()=>{busy||route()});
(async()=>{
  const J=f=>fetch('data/'+f).then(r=>r.json());
  const [places,hoods,ev,g,m,eat,zn]=await Promise.all([J('places.json'),J('hoods.json'),J('events.json'),J('guide.json'),J('map.json'),J('eat.json'),J('zones.json')]);GL=await J('golf.json').catch(()=>GL);for(const p of places)if(p.c==='golf'&&!GL.c[p.id])p.c='range';for(const p of GL.stay){ID[p.id]=p;p.s=norm([p.ko,p.ja,p.d,p.info,'숙소 호텔 리조트',HD0(hoods,p.h)].join(' '))}for(const p of eat)if(GL.grp[p.id])p.grp=GL.grp[p.id];ZN=zn;BST=await J('best.json').catch(()=>BST);
  WD=hoods.wards;for(const w of WD){WK[w.k]=w;w.c=WPAL[WCOL[w.k]]||w.c}for(const f of m.wd.features)f.properties.col=WK[f.properties.k].c;for(const f of m.ha.features)AR[f.properties.i]=f.geometry.coordinates[0];for(const h of hoods.hoods)HD[h.i]=h;EV=ev;minis(m.wd.features);{const q=m.wd.features.filter(f=>!C.mini||C.mini.includes(f.properties.k)).flatMap(f=>f.geometry.type==='Polygon'?f.geometry.coordinates.flat():f.geometry.coordinates.flat(2)),X=q.map(p=>p[0]),Y=q.map(p=>p[1]);PKB=[[Math.min(...X),Math.min(...Y)],[Math.max(...X),Math.max(...Y)]]}GD=g;STN=m.st.features.map(f=>({t:'station',n:f.properties.n,j:f.properties.j||'',lo:f.geometry.coordinates[0],la:f.geometry.coordinates[1],k:'역',h:'',f:''}));PP=places.filter(p=>!GOLFK.includes(p.c)).concat(EV.filter(e=>e.la));GO=places.filter(p=>GOLFK.includes(p.c)).concat(GL.stay);P=POOL(S.mode);EE=eat;
  for(const p of[...places,...EV]){ID[p.id]=p;p.s=norm([p.ko,p.ja,p.d,p.tip,CAT[p.c][0],HD[p.h]?.n,HD[p.h]?.w].join(' '))}
  for(const p of eat){ID[p.id]=p;p.s=norm([p.ko,p.ja,p.d,p.st,CAT[p.c][0],p.c==='sushi'?'초밥':p.c==='katsu'?'돈까스':p.c==='ramen'?'라면':p.c==='yakiniku'?'고기':'',HD[p.h]?.n,HD[p.h]?.w].join(' '))}
  for(const t of BST.themes){t.items=t.items.filter(x=>ID[x.id]);TH[t.id]=t}for(const[h,b]of Object.entries(BST.best))for(const k of['see','eat']){b[k]=(b[k]||[]).filter(x=>ID[x.id]);for(const x of b[k])BX[x.id]=x.w}
  $('#lead').textContent=`동네 ${hoods.hoods.length}곳, 놀거리 ${PP.length}곳, 먹을 곳 ${EE.length}곳, 골프장 ${Object.keys(GL.c).length}곳. 위 스위치로 바꿔 가며 보세요.`;
  $('#foot').innerHTML=hoods.foot.map(t=>`<p>${esc(t)}</p>`).join('');
  events();guide();route();draw();
  start(m).catch(e=>{console.warn(e);$('#mapmsg').textContent='이 화면에서는 지도를 그리지 못했어요. 목록과 구글 지도 링크로 볼 수 있어요.'});

{const K=C.key+'-fz',R=document.documentElement,b=$('#fzb'),set=v=>{R.dataset.fz=v?'big':'';b.setAttribute('aria-label',v?'글씨를 보통 크기로':'글씨를 더 크게');b.firstChild.textContent=v?'가−':'가+';b.setAttribute('aria-pressed',v)};
 let on=false;try{on=localStorage.getItem(K)==='1'}catch{}set(on);b.addEventListener('click',()=>{on=!on;set(on);try{localStorage.setItem(K,on?'1':'0')}catch{}});
 const D=$('#taxi');document.addEventListener('click',e=>{const t=e.target.closest('[data-taxi]');if(t){const p=ID[t.dataset.taxi];$('#txn').textContent=p.ja;$('#txa').textContent=p.addr||'';$('#txk').textContent=nm(p);D.showModal()}else if(e.target===D||e.target.closest('#txc'))D.close()})}
})();
}
