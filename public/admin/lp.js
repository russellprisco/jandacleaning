/* Marketing page renderer. Shared by quote.html (the live page) and the dashboard's page builder preview. */
(function(){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Words: "*colored words*" in a plain string become tokens {w,c,i,s} (color, italic, crossed out). */
function parse(t){const out=[];let on=false;String(t).split(/\s+/).filter(Boolean).forEach(w=>{let st=on;if(w.startsWith('*')){st=true;w=w.slice(1)}let end=false;if(/\*[.,!?]?$/.test(w)){end=true;w=w.replace(/\*([.,!?]?)$/,'$1')}out.push({w,c:st,i:false,s:false});on=st&&!end});return out}
function words(T){return T.map(x=>x.w).join(' ')}
function runs(T,cc){let h='';T.forEach((x,k)=>{let w=esc(x.w);if(x.s)w='<s>'+w+'</s>';if(x.i)w='<i>'+w+'</i>';if(x.c)w='<span class="c-'+(cc||'teal')+'">'+w+'</span>';h+=(k?' ':'')+w});return h.replace(/<\/span> <span class="c-(\w+)">/g,' ')}
const stars='★★★★★';
const ICALL='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.6a1 1 0 01-.25 1z"/></svg>';
const ITEXT='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M4 4h16a2 2 0 012 2v10a2 2 0 01-2 2H8l-4 4V6a2 2 0 012-2z"/></svg>';
const tel=p=>'tel:'+String(p).replace(/\D/g,'');
const sms=p=>'sms:'+String(p).replace(/\D/g,'');

const DEFAULT={name:'Facebook quote page',slug:'quote',logo:true,sticky:true,on:true,blocks:[
 {k:'head',toks:parse('Get a free cleaning quote from a *local cleaner you can trust*'),cc:'teal',al:'left'},
 {k:'sub',toks:parse('Houses, camps and rentals across Houghton and Keweenaw counties. It takes about a minute, and Jess gets back to you herself.'),al:'left'},
 {k:'trust'},
 {k:'form',f:'quick',start:'',btn:'Get my free quote'},
 {k:'photos',t:'Real before and afters from Jess',ids:['oven','shower-stall','kitchen-door3']},
 {k:'reviews',t:'What clients say',mode:'auto',n:3,ids:[]},
 {k:'steps',t:'How it works'},
 {k:'buttons',t:'Rather talk to a person?',b:[{t:'Call Jess',a:'call',c:'teal'},{t:'Text Jess',a:'text',c:'line'}]},
 {k:'areas',t:'Where we clean'}
]};
const TYPES={head:'Headline',sub:'Smaller headline',text:'Paragraph',trust:'Rating and badges',form:'Quote form',photos:'Before and after photos',reviews:'Reviews',steps:'How it works',buttons:'Call and text buttons',areas:'Towns you serve',pic:'One picture'};

function block(b,D,P){
 const al=b.al==='center'?' al-center':'';
 switch(b.k){
 case 'head':return `<h1 class="lp-h${al}">${runs(b.toks,b.cc)}</h1>`;
 case 'sub':return `<p class="lp-s${al}">${runs(b.toks,b.cc)}</p>`;
 case 'text':return `<p class="lp-t${al}">${runs(b.toks,b.cc)}</p>`;
 case 'trust':return `<div class="lp-trust"><span><span class="stars" aria-hidden="true">${stars}</span><b>${esc(D.rating)}</b> on Google</span>${D.badges.map(x=>`<span><span class="ck" aria-hidden="true">✓</span>${esc(x)}</span>`).join('')}</div>`;
 case 'form':return form(b,D,P);
 case 'photos':{const ps=(b.ids||[]).map(id=>D.pairs.find(p=>p.id===id)).filter(Boolean);return `${b.t?`<h2 class="lp-sec">${esc(b.t)}</h2>`:''}<div class="lp-ba">${ps.map(p=>`<div class="lp-pair"><div class="im"><figure><img src="img/${p.id}-before.webp" alt="${esc(p.l)}, before" loading="lazy"><figcaption>Before</figcaption></figure><figure><img src="img/${p.id}-after.webp" alt="${esc(p.l)}, after" loading="lazy"><figcaption>After</figcaption></figure></div><p>${esc(p.l)}</p></div>`).join('')}</div>`}
 case 'reviews':{const R=b.mode==='pick'?(b.ids||[]).map(i=>D.reviews[i]).filter(Boolean):D.reviews.filter(r=>!r.h).slice(0,b.n||3);return `${b.t?`<h2 class="lp-sec">${esc(b.t)}</h2>`:''}<p class="lp-revtop"><span class="n">${esc(D.rating)}</span><span><span class="stars" style="color:#B36200" aria-hidden="true">${stars}</span><br>on Google</span></p><div class="lp-revs">${R.map(r=>`<figure class="lp-rev" style="margin:0"><span class="stars" aria-label="5 stars">${stars}</span><p>${esc(r.t)}</p><b>${esc(r.n)}</b></figure>`).join('')}</div>`}
 case 'steps':return `${b.t?`<h2 class="lp-sec">${esc(b.t)}</h2>`:''}<ol class="lp-steps"><li><span><b>Tell us what you need</b><span>Pick the kind of clean and your town. About a minute.</span></span></li><li><span><b>Jess gets back to you</b><span>By text or call, whichever you pick, with a free quote.</span></span></li><li><span><b>Pick a day that works</b><span>Jess sets up a day and time that works for you.</span></span></li></ol>`;
 case 'buttons':return `${b.t?`<h2 class="lp-sec">${esc(b.t)}</h2>`:''}<div class="lp-btns n${b.b.length}">${b.b.map(x=>btn(x,D)).join('')}</div>`;
 case 'areas':return `${b.t?`<h2 class="lp-sec">${esc(b.t)}</h2>`:''}<p class="lp-areas">${esc(D.areas.join(', '))}. Not sure if we come to you? Just ask in the form.</p>`;
 case 'pic':return b.src?`<div class="lp-pic"><img src="${esc(b.src)}" alt="${esc(b.alt||'')}"></div>`:'';
 }return ''}
function btn(x,D){const cls='lp-btn b-'+(x.c==='orange'?'or':x.c||'teal');
 if(x.a==='call')return `<a class="${cls}" href="${tel(D.phone)}">${ICALL}${esc(x.t)}</a>`;
 if(x.a==='text')return `<a class="${cls}" href="${sms(D.phone)}">${ITEXT}${esc(x.t)}</a>`;
 return `<a class="${cls}" href="#lp-form" data-lp="toform">${esc(x.t)}</a>`}
const QDEF=['svc','town','name','phone','best'];
function form(b,D,P){const Q=(D.forms&&D.forms[b.f])||QDEF,has=k=>Q.includes(k),two=has('svc');
 const st=P._st||(P._st={step:two&&!b.start?1:2,svc:b.start||'',best:'Text',x:[]});const n=two?2:1;
 let h=`<div class="lp-form" id="lp-form" aria-live="polite">`;
 if(st.step===3)return h+`<div class="lp-ok"><p class="big" aria-hidden="true">✅</p><h2>Thanks${st.name?', '+esc(st.name):''}! Jess has your request.</h2><p style="margin-top:8px;color:#2C4850">She'll ${st.best==='Call'?'call':st.best==='Email'?'email':'text'} you${st.phone?' at '+esc(st.phone):''} with your free quote. Want to talk sooner? <a href="${tel(D.phone)}">Call ${esc(D.phone)}</a>.</p><p class="lp-fine">${P.preview?'Preview only: nothing was sent. On the real page, this request lands in Jess\'s dashboard tagged with this page.':'Prototype: nothing was sent.'}</p></div></div>`;
 if(st.step===1)return h+`<p class="lp-step">Step 1 of 2</p><h2>What do you need cleaned?</h2><div class="lp-chips">${D.services.map(s=>`<button type="button" data-lp="svc" data-v="${esc(s)}" aria-pressed="${st.svc===s}">${esc(s)}</button>`).join('')}</div><p class="lp-fine">Free quote. Takes about a minute.</p></div>`;
 const F={
  town:()=>`<div class="lp-f"><label for="lp-town">Town</label><select id="lp-town"><option value="" disabled ${st.town?'':'selected'}>Pick your town</option>${D.towns.map(t=>`<option ${st.town===t?'selected':''}>${esc(t)}</option>`).join('')}<option>Somewhere else</option></select></div>`,
  size:()=>`<div class="lp-f"><label for="lp-size">Size of the place <span style="font-weight:400">(optional)</span></label><input id="lp-size" placeholder="3 bed, 2 bath"></div>`,
  when:()=>`<div class="lp-f"><label for="lp-when">When do you need it?</label><select id="lp-when"><option>As soon as possible</option><option>This week</option><option>This month</option><option>Just planning ahead</option></select></div>`,
  mess:()=>`<div class="lp-f"><label for="lp-mess">How much work is it? (1 is a light touch-up, 10 is a big job)</label><input id="lp-mess" type="range" min="1" max="10" value="5" style="min-height:44px;border:0;padding:0"></div>`,
  extras:()=>`<div class="lp-f"><span style="display:block;font-weight:600;font-size:15px;margin-bottom:4px">Anything extra?</span><div class="lp-chips" style="margin-top:0">${(D.extras||[]).map(x=>`<button type="button" data-lp="x" data-v="${esc(x)}" aria-pressed="${st.x.includes(x)}">${esc(x)}</button>`).join('')}</div></div>`,
  photos:()=>`<div class="lp-f"><label for="lp-ph2">Add photos <span style="font-weight:400">(optional)</span></label><input id="lp-ph2" type="file" accept="image/*" multiple style="padding-top:12px"></div>`,
  name:()=>`<div class="lp-f"><label for="lp-name">Your first name</label><input id="lp-name" autocomplete="given-name" value="${esc(st.name||'')}"></div>`,
  phone:()=>`<div class="lp-f"><label for="lp-ph">Cell phone</label><input id="lp-ph" type="tel" inputmode="tel" autocomplete="tel" placeholder="(906) 555-0100" value="${esc(st.phone||'')}"></div>`,
  email:()=>`<div class="lp-f"><label for="lp-em">Email <span style="font-weight:400">(optional)</span></label><input id="lp-em" type="email" autocomplete="email"></div>`,
  best:()=>`<div class="lp-f"><span style="display:block;font-weight:600;font-size:15px;margin-bottom:4px" id="lp-bl">Best way to reach you</span><div class="lp-seg" role="group" aria-labelledby="lp-bl">${['Text','Call'].concat(has('email')?['Email']:[]).map(x=>`<button type="button" data-lp="best" data-v="${x}" aria-pressed="${st.best===x}">${x}</button>`).join('')}</div></div>`,
  ref:()=>`<div class="lp-f"><label for="lp-ref">Did a current client send you our way? <span style="font-weight:400">(optional)</span></label><input id="lp-ref" placeholder="Their name"></div>`};
 return h+`<p class="lp-step">${n>1?'Step 2 of 2':'Free quote'}</p><h2>${two?'Where should Jess send your quote?':'Get your free quote'}</h2>${two?`<p style="font-size:15px;color:#2C4850;margin-top:4px">For: <b>${esc(st.svc)}</b> <button type="button" class="lp-back" data-lp="back">Change</button></p>`:''}
 ${Q.filter(k=>k!=='svc'&&F[k]).map(k=>F[k]()).join('')}
 <p class="lp-err" id="lp-err" style="color:#B3261E;font-weight:600;margin-top:10px" hidden></p>
 <button type="button" class="lp-btn b-or" data-lp="send">${esc(b.btn||'Get my free quote')}</button>
 <p class="lp-fine">We only use your number about your cleaning. No spam, ever.</p></div>`}

function html(P,D){if(P.formOnly)return `<div class="lp"><div class="lp-w" style="padding:16px 12px">${block(P.blocks[0],D,P)}</div></div>`;const blocks=P.blocks.filter(b=>!b.h);const fi=blocks.findIndex(b=>b.k==='form');const heroEnd=fi>=0?fi+1:Math.min(3,blocks.length);
 const B=blocks.map(b=>`<div class="lp-b">${block(b,D,P)}</div>`);
 return `<div class="lp">
 <header class="lp-top">${P.logo?`<span class="lp-logo">${D.logo?`<img src="${esc(D.logo)}" alt="${esc(D.name)}" width="196" height="34">`:`<b>${esc(D.name)}</b>`}</span>`:''}<span class="lp-sp"></span><a class="lp-topcall" href="${tel(D.phone)}">${ICALL}<span class="n">${esc(D.phone)}</span><span class="c">Call</span></a></header>
 <div class="lp-hero"><div class="lp-w">${B.slice(0,heroEnd).join('')}<div style="height:18px"></div></div></div>
 <div class="lp-w">${B.slice(heroEnd).join('')}</div>
 <footer class="lp-foot"><b>${esc(D.legal||D.name)}</b><br>${esc(D.region)} · <a href="${tel(D.phone)}" style="color:#fff">${esc(D.phone)}</a></footer>
 ${P.sticky&&fi>=0?`<div class="lp-sticky"><a class="lp-btn b-or" href="#lp-form" data-lp="toform">${esc((blocks[fi].btn)||'Get my free quote')}</a><a class="lp-btn b-teal call" href="${tel(D.phone)}" aria-label="Call ${esc(D.phone)}">${ICALL}Call</a></div>`:''}
 </div>`}

function mount(root,P,D){let io;const draw=()=>{root.innerHTML=html(P,D);if(io)io.disconnect();const f=root.querySelector('#lp-form'),sk=root.querySelector('.lp-sticky');if(f&&sk&&window.IntersectionObserver){io=new IntersectionObserver(es=>es.forEach(x=>sk.classList.toggle('away',x.isIntersecting)));io.observe(f)}};draw();
 root.onclick=e=>{const b=e.target.closest('[data-lp]');if(!b)return;const st=P._st,k=b.dataset.lp;
  if(k==='toform'){e.preventDefault();const f=root.querySelector('#lp-form');if(f){f.scrollIntoView({behavior:'smooth',block:'start'});const x=f.querySelector('button,input');if(x)x.focus({preventScroll:true})}return}
  if(k==='svc'){st.svc=b.dataset.v;st.step=2;draw();const n=root.querySelector('#lp-name');if(n)n.focus({preventScroll:true});return}
  if(k==='back'){st.step=1;draw();return}
  if(k==='best'){keep();st.best=b.dataset.v;draw();return}
  if(k==='x'){keep();const v=b.dataset.v;st.x=st.x.includes(v)?st.x.filter(y=>y!==v):st.x.concat(v);draw();return}
  if(k==='send'){keep();const err=root.querySelector('#lp-err');const nn=root.querySelector('#lp-name')&&!st.name,np=root.querySelector('#lp-ph')&&String(st.phone||'').replace(/\D/g,'').length<10;if(nn||np){err.hidden=false;err.textContent=nn?'Please add your first name.':'Please add a 10-digit phone number.';root.querySelector(nn?'#lp-name':'#lp-ph').focus();return}st.step=3;draw();return}
 };
 function keep(){const st=P._st;const n=root.querySelector('#lp-name'),p=root.querySelector('#lp-ph'),t=root.querySelector('#lp-town');if(n)st.name=n.value.trim();if(p)st.phone=p.value.trim();if(t)st.town=t.value}
 return draw}
window.LP={parse,words,runs,html,mount,DEFAULT,TYPES,esc};
})();
