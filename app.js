'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const FLATS=[
 ['Kritenbarg 28','Poppenbüttel',92,1468,1743,4358,'','https://www.immowelt.de/expose/26t82s7bctzv'],
 ['Auf der Koppel 13','Poppenbüttel',105,1500,1850,4200,'','https://www.immobilienscout24.de/expose/400235006'],
 ['Sparda flat','Langenhorn',81,1412.8,1862.8,4238,'','https://www.immowelt.de/expose/ccc764b3-f638-473a-a1cc-e6014751abae'],
 ['Ochsenweberstr. 4b','Langenhorn',91,1567,1868.52,4701,'t18','https://www.immobilienscout24.de/expose/400460766'],
 ['Poppenbütteler Weg 64','Hummelsbüttel',94,1685,2140,5055,'','https://www.immobilienscout24.de/expose/400312103'],
 ['Ground-floor flat','Wellingsbüttel',101,1900,2200,5700,'','https://www.immowelt.de/expose/264msfah1tba'],
 ['New build','Duvenstedt',98,1990,2340,5970,'','https://www.immobilienscout24.de/expose/168904073'],
 ['Engel & Völkers flat','Alsterdorf',96,2000,2350,0,'t24','https://www.immobilienscout24.de/expose/400362124'],
 ['Garden flat','Poppenbüttel',108,1980,2380,0,'tfix','https://www.immobilienscout24.de/expose/172871345']];
const FA_NAMES={'Sparda flat':'آپارتمان Sparda','Ground-floor flat':'آپارتمان همکف','New build':'نوساز','Engel & Völkers flat':'آپارتمان Engel & Völkers','Garden flat':'آپارتمان باغچه‌دار'};
const AVG_COLD=1722.53;
const ITEMS=['movers','clearing','paint','zones','boxes','address','fit'];
const CASES={low:{movers:1500,clearing:500,paint:0,zones:80,boxes:50,address:120,fit:0,second:3000,far:1000},
 likely:{movers:2500,clearing:2000,paint:600,zones:200,boxes:150,address:150,fit:750,second:5000,far:1500}};
const START={lang:'fa',uni:'home',end:4,now:3200,next:2200,both:0,dep:2,flat:-1,month:9,...CASES.likely};
let S={...START};
try{S={...S,...JSON.parse(localStorage.getItem('move')||'{}')};}catch{}
const T={
en:{site:'Moving out of Poppenbüttel',qCost:'What the move costs',low:'As cheap as possible',likely:'Likely',qUni:'University is in',uniHome:'Hamburg',uniAway:'Another city',
 scrub:'Slide to a month',hBill:'What moving costs, line by line',billNote:'Type over any figure once you have a real quote. Everything on the page updates.',reset:'Put the original figures back',
 hWhen:'What happens when',leaseEnd:'Old lease ends',hWait:'Go now, or wait for the university results?',waitNote:'Where you would stand at the end of December 2027, compared with never moving.',
 hFlats:'The nine flats',flatsNote:'Choose one to use its rent and deposit in all the figures. Warm rent, without electricity and internet.',
 hAsk:'Find out before you give notice',foot:'Rents and terms were read from the listings on 25 December 2026. Moving costs are estimates, not quotes. This is not financial or legal advice.',
 movers:'Moving company',clearing:'Clearing out what won’t fit',paint:'Painting the old home',paintS:'Doing it yourselves. A painter costs about €7,000 for the walls.',zones:'No-parking zones for the truck',boxes:'Boxes and packing',address:'Changing address, internet, mail',fit:'Lights, curtains, small items',
 both:'Months paying both rents',spend:'Money you spend',dep:'Deposit for the new flat',depS:'You get this back when you leave the new flat.',depM:'Months of cold rent',cash:'Cash you need ready',now:'Warm rent today',next:'New warm rent',second:'Second move, to the other city',rents:'Rent',save:'Less rent each month',
 use:'Use this flat',using:'In use',sqm:'m²',deposit:'deposit',noDep:'deposit not stated',t18:'You must stay at least 1.5 years',t24:'No notice possible for 2 years',tfix:'Fixed term until 31 March 2029',goNow:'Go now',wait:'Wait, then move',ahead:'ahead',behind:'behind',even:'break even',above:'Money gained',under:'Money lost',today:'Today',results:'Results'},
fa:{site:'اسباب‌کشی از پوپن‌بوتل',qCost:'هزینهٔ اسباب‌کشی',low:'ارزان‌ترین حالت',likely:'محتمل',qUni:'دانشگاه کجا باشد',uniHome:'هامبورگ',uniAway:'شهر دیگر',
 scrub:'ماه را انتخاب کنید',hBill:'هزینه‌های اسباب‌کشی، خط به خط',billNote:'هر وقت قیمت واقعی گرفتید، عدد را عوض کنید. کل صفحه به‌روز می‌شود.',reset:'برگرداندن عددهای اولیه',
 hWhen:'چه کاری، چه زمانی',leaseEnd:'پایان قرارداد فعلی',hWait:'حالا برویم یا منتظر نتیجهٔ دانشگاه بمانیم؟',waitNote:'وضعیت شما در پایان دسامبر ۲۰۲۷، در مقایسه با اینکه اصلاً اسباب‌کشی نکنید.',
 hFlats:'نُه آپارتمان',flatsNote:'یکی را انتخاب کنید تا همهٔ حساب‌ها با اجاره و ودیعهٔ آن انجام شود. اجارهٔ گرم، بدون برق و اینترنت.',
 hAsk:'پیش از فسخ قرارداد این‌ها را روشن کنید',foot:'اجاره‌ها و شرایط در ۲۵ دسامبر ۲۰۲۶ از آگهی‌ها خوانده شده‌اند. هزینه‌های اسباب‌کشی تخمینی‌اند، نه پیشنهاد قیمت. این صفحه مشاورهٔ مالی یا حقوقی نیست.',
 movers:'شرکت اسباب‌کشی',clearing:'تخلیهٔ وسایلی که جا نمی‌شوند',paint:'رنگ خانهٔ فعلی',paintS:'اگر خودتان رنگ کنید. نقاش برای دیوارها حدود ۷٬۰۰۰ یورو می‌گیرد.',zones:'رزرو جای پارک کامیون',boxes:'کارتن و بسته‌بندی',address:'تغییر آدرس، اینترنت، پست',fit:'چراغ، پرده، وسایل کوچک',
 both:'ماه‌های پرداخت هر دو اجاره',spend:'پولی که خرج می‌شود',dep:'ودیعهٔ خانهٔ جدید',depS:'هنگام ترک خانهٔ جدید پس می‌گیرید.',depM:'چند ماه اجارهٔ سرد',cash:'پول نقد لازم',now:'اجارهٔ گرم فعلی',next:'اجارهٔ گرم جدید',second:'اسباب‌کشی دوم به شهر دیگر',rents:'اجاره',save:'کاهش اجاره در ماه',
 use:'انتخاب',using:'انتخاب شده',sqm:'متر مربع',deposit:'ودیعه',noDep:'ودیعه ذکر نشده',t18:'دست‌کم ۱٫۵ سال باید بمانید',t24:'تا ۲ سال حق فسخ ندارید',tfix:'قرارداد مدت‌دار تا ۳۱ مارس ۲۰۲۹',goNow:'حالا بروید',wait:'صبر کنید، بعد بروید',ahead:'جلوتر',behind:'عقب‌تر',even:'سربه‌سر',above:'سود',under:'ضرر',today:'امروز',results:'نتیجه‌ها'}};
const MON={en:['January','February','March','April','May','June','July','August','September','October','November','December'],fa:['ژانویه','فوریه','مارس','آوریل','مه','ژوئن','ژوئیه','اوت','سپتامبر','اکتبر','نوامبر','دسامبر']};
const LAST={3:31,4:30,5:31,6:30,7:31,8:31},NOTICE={3:[5,1],4:[3,2],5:[3,3],6:[2,4],7:[5,5],8:[3,6]};
const fa=()=>S.lang==='fa',t=k=>T[S.lang][k];
const n=v=>v.toLocaleString(fa()?'fa-IR':'en-GB'),yr=v=>v.toLocaleString(fa()?'fa-IR':'en-GB',{useGrouping:false});
const raw=v=>(Math.round(v)<0?'−':'')+'€'+n(Math.abs(Math.round(v)));
const eur=v=>`<bdi dir="ltr">${raw(v)}</bdi>`,abs=v=>eur(Math.abs(v));
const mon=(m,short)=>{const i=((m-1)%12+12)%12,x=MON[S.lang][i];return short&&!fa()?x.slice(0,3):x;};
const my=m=>mon(m)+' '+yr(2027+Math.floor((m-1)/12));
const esc=x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;');

function model(){
 const spend=ITEMS.reduce((a,k)=>a+S[k],0),dbl=S.both*S.next,cost=spend+dbl,save=S.now-S.next;
 const cold=S.flat>=0?FLATS[S.flat][3]:AVG_COLD,dep=Math.round(cold*S.dep),away=S.uni==='away';
 const start=S.both?S.end-S.both+1:S.end,pts=[0];let v=0;
 for(let m=1;m<=18;m++){if(m===start)v-=spend;if(m>S.end-S.both&&m<=S.end)v-=S.next;if(m>S.end)v+=save;if(away&&m===9)v-=S.second+dbl;pts.push(v);}
 const even=save>0?S.end+Math.max(1,Math.ceil(cost/save)):null;
 const saved=save*(12-S.end),go={home:saved-cost,away:saved-cost-S.second-dbl},wait={home:-cost,away:-cost-S.far};
 return{spend,dbl,cost,save,dep,away,pts,even,go,wait,cash:cost+dep};
}
const word=v=>Math.round(v)===0?t('even'):(v>0?t('ahead'):t('behind'));

function verdict(M){
 const v=Math.round(M.pts[9]),A=abs(v),en=!fa();
 $('#verdict').innerHTML=v===0?(en?'By the end of September, moving has just paid for itself.':'تا پایان سپتامبر، اسباب‌کشی فقط هزینهٔ خودش را درآورده است.')
  :v<0?(en?`By the end of September, moving leaves you ${A} behind.`:`تا پایان سپتامبر، با اسباب‌کشی ${A} عقب‌تر هستید.`)
  :(en?`By the end of September, moving leaves you ${A} ahead.`:`تا پایان سپتامبر، با اسباب‌کشی ${A} جلوتر هستید.`);
 let x;
 if(M.save<=0)x=en?'The new rent is not lower than today’s, so moving never pays for itself.':'اجارهٔ جدید کمتر از اجارهٔ فعلی نیست، پس هزینهٔ اسباب‌کشی هرگز جبران نمی‌شود.';
 else if(M.away)x=en?`This counts a second move of ${eur(S.second)}. Rent in the other city is not known yet, so the line stops there.`:`هزینهٔ اسباب‌کشی دوم، ${eur(S.second)}، حساب شده است. اجارهٔ شهر دیگر هنوز معلوم نیست، پس خط همان‌جا تمام می‌شود.`;
 else x=en?`Rent drops by ${eur(M.save)} a month, and the move has paid for itself during ${my(M.even)}.`:`اجاره ماهی ${eur(M.save)} کمتر می‌شود و هزینهٔ اسباب‌کشی در ${my(M.even)} جبران می‌شود.`;
 $('#verdict2').innerHTML=x+' '+(en?`You need ${eur(M.cash)} in cash to do it.`:`برای این کار ${eur(M.cash)} پول نقد لازم دارید.`);
}

function chart(M){
 const box=$('#chart'),W=box.clientWidth,H=box.clientHeight;if(!W||!H)return;
 const last=M.away?9:18,P=M.pts.slice(0,last+1);S.month=Math.min(S.month,last);
 const narrow=W<560,l=narrow?70:80,r=narrow?16:32,top=34,bot=34;
 const all=P.concat(M.away?[M.pts[8]]:[]),hi=Math.max(...all,1500),lo=Math.min(...all,-1500);
 const x=m=>l+m*(W-l-r)/18,y=v=>top+(hi-v)*(H-top-bot)/(hi-lo),z=y(0);
 const step=[1000,2000,5000,10000,20000,50000].find(s=>(hi-lo)/s<=(H<280?4:6))||100000;
 let g='';for(let v=Math.ceil(lo/step)*step;v<=hi;v+=step)g+=`<text x="${l-10}" y="${y(v)+(v===0?-9:4)}" text-anchor="end" class="${v<0?'in':''}">${raw(v)}</text>`+(v===0?'':`<line x1="${l}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="${v<0?'#fff':'#0f2f3a'}" stroke-opacity=".16"/>`);

 let surf=`M0 ${z}`;for(let i=0;i<W;i+=24)surf+=` q6 -4 12 0 t12 0`;
 const ticks=narrow?[3,6,9,12,15]:[2,4,6,9,12,15,18];
 const path=P.map((v,i)=>(i?'L':'M')+x(i)+' '+y(v)).join(''),c=S.month,cv=M.pts[c];
 const end=x(9),lab=t('results');
 box.innerHTML=`<svg width="${W}" height="${H}" role="img" aria-label="${$('#verdict').textContent.replace(/"/g,'')}">
 <path d="${surf} V${H} H0 Z" fill="var(--water)"/>${g}
 <line x1="${end}" x2="${end}" y1="${top-8}" y2="${H-bot+6}" stroke="var(--ink)" stroke-dasharray="3 5" stroke-width="1.5"/>
 <text x="${end}" y="${top-14}" text-anchor="middle">${lab}</text>
 ${ticks.map(m=>`<text class="in" x="${x(m)}" y="${H-10}" text-anchor="middle">${mon(m,true)}</text>`).join('')}
 <path id="ln" d="${path}" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
 <path id="ln2" d="${path}" fill="none" stroke="var(--ink)" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
 <line x1="${x(c)}" x2="${x(c)}" y1="${y(cv)}" y2="${z}" stroke="var(--buoy)" stroke-width="2"/>
 <circle cx="${x(c)}" cy="${y(cv)}" r="10" fill="var(--buoy)" stroke="#fff" stroke-width="3"/></svg>`;
 const svg=box.firstChild,move=e=>{const q=Math.round((e.clientX-svg.getBoundingClientRect().left-l)/((W-l-r)/18)),m=Math.max(0,Math.min(last,q));if(m!==S.month){S.month=m;chart(model());}};
 svg.addEventListener('pointerdown',move);svg.addEventListener('pointermove',move);
 const inp=$('#month');inp.max=last;inp.value=c;
 const when=c?(fa()?'پایان '+my(c):'End of '+my(c)):t('today'),d=c?cv-M.pts[c-1]:0;
 inp.setAttribute('aria-valuetext',when+' '+raw(cv));
 $('#read').innerHTML=`${when}${fa()?'،':','} ${Math.round(cv)===0?t('even'):abs(cv)+' '+word(cv)}<small>${c&&Math.round(d)!==0?(d>0?(fa()?`این ماه ${eur(d)} صرفه‌جویی`:`${eur(d)} saved this month`):(fa()?`این ماه ${abs(d)} هزینه`:`${abs(d)} spent this month`)):(fa()?'هنوز تغییری نیست':'No change yet')}</small>`;
}

const field=k=>`<span class="money"><span aria-hidden="true">€</span><input type="number" inputmode="numeric" min="0" max="99999" step="10" data-f="${k}" id="f-${k}" value="${S[k]}"></span>`;
const line=(k,extra)=>`<div><dt><label for="f-${k}">${t(k)}</label>${extra?`<small>${extra}</small>`:''}</dt><dd>${field(k)}</dd></div>`;
const seg=(key,opts)=>`<span class="seg" role="group" aria-label="${t(key==='dep'?'depM':'both')}">${opts.map(o=>`<button type="button" data-set="${key}" data-v="${o}" aria-pressed="${S[key]===o}">${n(o)}</button>`).join('')}</span>`;
function ledger(){
 $('#ledger').innerHTML=ITEMS.map(k=>line(k,k==='paint'?t('paintS'):'')).join('')
 +`<div><dt>${t('both')}<small id="o-dbl"></small></dt><dd>${seg('both',[0,1,2])}</dd></div>
 <div class="sum"><dt>${t('spend')}</dt><dd id="o-cost"></dd></div>
 <div><dt>${t('dep')}<small>${t('depS')}</small></dt><dd id="o-dep"></dd></div>
 <div><dt>${t('depM')}</dt><dd>${seg('dep',[2,3])}</dd></div>
 <div class="total"><dt>${t('cash')}</dt><dd id="o-cash"></dd></div>
 <div style="margin-top:1.25rem"><dt><label for="f-now">${t('now')}</label></dt><dd>${field('now')}</dd></div>${line('next')}
 <div><dt>${t('save')}</dt><dd id="o-save"></dd></div>`+(S.uni==='away'?line('second'):'');
}
function sums(M){
 const p=(id,v)=>{const e=$(id);if(e)e.innerHTML=v;};
 p('#o-cost',eur(M.cost));p('#o-dep',eur(M.dep));p('#o-cash',eur(M.cash));p('#o-save',eur(M.save));p('#o-dbl',M.dbl?eur(M.dbl):'');
}
function when(M){
 const [d,nm]=NOTICE[S.end],E=S.end,en=!fa(),D=(a,b)=>en?`${a} ${mon(b)}`:`${n(a)} ${mon(b)}`;
 const L=[[en?`By ${D(d,nm)}`:`تا ${D(d,nm)}`,en?'Your written notice has to reach the landlord. Sign the new lease first.':'نامهٔ کتبی فسخ باید به دست صاحب‌خانه برسد. اول قرارداد جدید را امضا کنید.',1],
 [en?`Until ${mon(E)}`:`تا ${mon(E)}`,en?'Get two or three moving quotes, sell or give away what won’t fit, book the movers.':'دو یا سه پیشنهاد قیمت بگیرید، وسایل اضافی را بفروشید یا ببخشید و شرکت اسباب‌کشی را رزرو کنید.'],
 [en?`End of ${mon(E)}`:`پایان ${mon(E)}`,(en?`Move, hand over the keys. You need ${eur(M.cash)} by now.`:`اسباب‌کشی و تحویل کلید. تا این زمان ${eur(M.cash)} لازم دارید.`)+(E===4?(en?' 1 May is a Saturday and a public holiday, so ask for the new keys a few days early.':' اول مه شنبه و تعطیل رسمی است؛ بخواهید کلید جدید را چند روز زودتر بدهند.'):''),1],
 [en?`From ${mon(E+1)}`:`از ${mon(E+1)}`,M.save>0?(en?`Rent is ${eur(M.save)} lower every month.`:`اجاره هر ماه ${eur(M.save)} کمتر است.`):(en?'You pay the new rent.':'اجارهٔ جدید را می‌پردازید.')],
 [en?`${my(E+3)} to ${my(E+6)}`:`${my(E+3)} تا ${my(E+6)}`,en?`The old deposit of ${eur(10000)} usually comes back, minus repairs or unpaid utilities.`:`معمولاً ودیعهٔ قبلی، ${eur(10000)}، پس داده می‌شود؛ منهای خسارت یا هزینه‌های جانبی پرداخت‌نشده.`],
 [en?'September 2027':'سپتامبر ۲۰۲۷',en?'The university results arrive.':'نتیجهٔ دانشگاه معلوم می‌شود.']];
 $('#when').innerHTML=L.map(([a,b,k])=>`<li${k?' class="key"':''}><b>${a}</b>${b}</li>`).join('');
}
function waiting(M){
 const max=Math.max(...['home','away'].flatMap(k=>[Math.abs(M.go[k]),Math.abs(M.wait[k])]),1),en=!fa();
 const bar=(a,v)=>`<div class="bar"><span>${a}</span><b class="${v<0?'neg':'pos'}">${Math.round(v)===0?t('even'):abs(v)+' '+word(v)}</b><i style="width:${Math.abs(v)/max*100}%;background:var(--${v<0?'buoy':'gain'})"></i></div>`;
 const res=k=>{const d=Math.round(M.go[k]-M.wait[k]);return d===0?(en?'No difference.':'فرقی ندارد.'):d>0?(en?`Going now is ${eur(d)} better.`:`رفتنِ حالا ${eur(d)} بهتر است.`):(en?`Waiting is ${abs(d)} better.`:`صبر کردن ${abs(d)} بهتر است.`);};
 $('#wait').innerHTML=`<div class="verdicts">${['home','away'].map(k=>`<div><h3>${k==='home'?(en?'If the university is in Hamburg':'اگر دانشگاه در هامبورگ باشد'):(en?'If it is in another city and you all go':'اگر در شهر دیگری باشد و همه بروید')}</h3>${bar(t('goNow'),M.go[k])}${bar(t('wait'),M.wait[k])}<p><b>${res(k)}</b></p></div>`).join('')}</div>
 <p class="say2">${en?'This only applies if you will move either way. Staying where you are costs nothing extra. It also assumes the new lease lets you leave with three months’ notice.':'این مقایسه فقط وقتی درست است که در هر حال اسباب‌کشی کنید. ماندن در خانهٔ فعلی هزینهٔ اضافه‌ای ندارد. همچنین فرض شده که قرارداد جدید با سه ماه مهلت قابل فسخ است.'}</p>`;
}
function flats(){
 $('#flats').innerHTML=FLATS.map((f,i)=>{const [nm,ar,q,,w,dp,tie,url]=f,on=S.flat===i,name=fa()&&FA_NAMES[nm]||nm;
 return `<li class="${on?'on':''}"><span class="name"><a href="${url}" target="_blank" rel="noopener noreferrer"><bdi>${esc(name)}</bdi></a></span><span class="meta"><bdi>${ar}</bdi>${fa()?'،':','} ${n(q)} ${t('sqm')}${fa()?'،':','} ${dp?t('deposit')+' '+eur(dp):t('noDep')}${tie?`<span class="tie">${t(tie)}</span>`:''}</span><span class="rent">${eur(w)}</span><button type="button" data-flat="${i}" aria-pressed="${on}" aria-label="${t(on?'using':'use')}: ${esc(name)}">${t(on?'using':'use')}</button></li>`;}).join('');
}
function ask(){
 $('#ask').innerHTML=(fa()?['آیا قرارداد فعلی می‌گوید هنگام رفتن باید خانه را رنگ کنید؟','آیا قرارداد فعلی حداقل مدت دارد؟','ودیعهٔ خانهٔ جدید دو ماه است یا سه ماه؟ آگهی‌هایی که ودیعه را نوشته‌اند حدود سه ماه می‌خواهند.','آیا می‌توانید زودتر از سه ماه از خانهٔ جدید بروید یا قرارداد شما را نگه می‌دارد؟','فر آسیب‌دیده مال صاحب‌خانه است؟ ممکن است هزینهٔ آن را از ودیعه کم کند.']
 :['Does the current lease say you must paint when you leave?','Does the current lease have a minimum term?','Is the new deposit two months or three? The listings that state one ask for about three.','Can you leave the new flat with three months’ notice, or does the lease tie you in?','Does the damaged oven belong to the landlord? They may take the cost from your deposit.']).map(x=>`<li>${x}</li>`).join('');
}
function update(){ // figures only: keeps the field being typed in
 const M=model();verdict(M);chart(M);sums(M);when(M);waiting(M);
 $$('[data-case]').forEach(b=>b.setAttribute('aria-pressed',Object.entries(CASES[b.dataset.case]).every(([k,v])=>S[k]===v)));
 $$('[data-uni]').forEach(b=>b.setAttribute('aria-pressed',S.uni===b.dataset.uni));
 $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',S.lang===b.dataset.lang));
 $$('[data-set]').forEach(b=>b.setAttribute('aria-pressed',S[b.dataset.set]===+b.dataset.v));
 try{localStorage.setItem('move',JSON.stringify(S));}catch{}
}
function render(){
 const h=document.documentElement;h.lang=S.lang;h.dir=fa()?'rtl':'ltr';document.title=t('site');
 $$('[data-t]').forEach(e=>{e.textContent=t(e.dataset.t);});
 $('#leaseEnd').innerHTML=[3,4,5,6,7,8].map(m=>`<option value="${m}"${m===S.end?' selected':''}>${n(LAST[m])} ${my(m)}</option>`).join('');
 ledger();flats();ask();update();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;let sel='';
 if(d.lang)S.lang=d.lang;else if(d.case)Object.assign(S,CASES[d.case]);else if(d.uni)S.uni=d.uni;else if(d.set)S[d.set]=+d.v;
 else if(d.flat){const i=+d.flat;if(S.flat===i){S.flat=-1;S.next=START.next;}else{S.flat=i;S.next=Math.round(FLATS[i][4]);}sel=`[data-flat="${i}"]`;}
 else if(b.id==='reset')S={...START,lang:S.lang};else return;
 if(d.set)return update();
 render();if(sel)$(sel).focus({preventScroll:true});
});
document.addEventListener('input',e=>{
 const f=e.target.dataset.f;
 if(f){const v=Number(e.target.value);if(e.target.value===''||!e.target.validity.valid&&!e.target.validity.stepMismatch)return;S[f]=v;if(f==='next'&&S.flat>=0){S.flat=-1;flats();}update();}
 else if(e.target.id==='month'){S.month=+e.target.value;chart(model());}
});
document.addEventListener('focusout',e=>{const f=e.target.dataset&&e.target.dataset.f;if(f)e.target.value=S[f];});
$('#leaseEnd').addEventListener('change',e=>{S.end=+e.target.value;update();});
render();
new ResizeObserver(()=>chart(model())).observe($('#chart'));
