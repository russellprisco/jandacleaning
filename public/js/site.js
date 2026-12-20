(function(){
var PHONE='+19063707765', PHONE_TXT='(906) 370-7765', EMAIL='jacleans1@gmail.com';
var TOWNS=['Mohawk','Ahmeek','Allouez','Kearsarge','Calumet','Laurium','Lake Linden','Hubbell','Bootjack','Dollar Bay','Ripley','Hancock','Boston','Paavola','Pewabic','Franklin Mine','Arcadian','Houghton','Dakota Heights','Chassell','Atlantic Mine','South Range','Trimountain','Painesdale','Mill Mine Junction','Eagle River','Eagle Harbor','Copper Harbor','Lac La Belle','Gay'];
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var IC={
 home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
 key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>',
 bldg:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
 sign:'<path d="M4 21V5M4 5h14l-2 4 2 4H4"/>',
 brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
 win:'<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M12 3v18M4 12h16"/>',basket:'<path d="M3 10h18l-2 10H5z"/><path d="M8 10l4-6 4 6"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
 spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
 cabin:'<path d="M2 12l10-8 10 8M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
 apt:'<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"/>',
 shop:'<path d="M3 9l2-5h14l2 5M4 9v11h16V9M3 9h18"/><path d="M9 20v-6h6v6"/>'};
function svg(k,s){return '<svg width="'+(s||22)+'" height="'+(s||22)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+'</svg>';}

/* menu */
var mb=document.getElementById('menu-btn'),nav=document.getElementById('nav');
if(mb){mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',String(o));});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.focus();}});}

/* before / after rails */
document.querySelectorAll('.rail').forEach(function(rail){
 rail.addEventListener('input',function(e){if(e.target.type==='range')e.target.parentNode.style.setProperty('--x',e.target.value+'%');});
 rail.addEventListener('pointerdown',function(e){var k=e.target.closest('.knob');if(!k)return;e.preventDefault();var c=k.parentNode,inp=c.querySelector('input');k.setPointerCapture(e.pointerId);
  function mv(ev){var r=c.getBoundingClientRect(),v=Math.max(0,Math.min(100,(ev.clientX-r.left)/r.width*100));c.style.setProperty('--x',v+'%');inp.value=Math.round(v);}
  function up(){k.removeEventListener('pointermove',mv);k.removeEventListener('pointerup',up);k.removeEventListener('pointercancel',up);}
  k.addEventListener('pointermove',mv);k.addEventListener('pointerup',up);k.addEventListener('pointercancel',up);});
 var nv=rail.nextElementSibling;if(nv&&nv.classList.contains('railnav')){var bs=nv.querySelectorAll('button');
  bs[0].addEventListener('click',function(){rail.scrollBy({left:-rail.clientWidth*.8,behavior:'smooth'});});
  bs[1].addEventListener('click',function(){rail.scrollBy({left:rail.clientWidth*.8,behavior:'smooth'});});}
 if(nv)nv.addEventListener('click',function(){rail.dispatchEvent(new Event('loophold'));});
 makeLoop(rail,'.pair',28);
});
/* nonstop loop: copies the items once so the row glides left forever (no jump back); pauses on hover, touch, focus, and when off screen.
   Returns rebuild() for when the items shown change (gallery filter). */
function makeLoop(el,sel,SPEED,when){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return function(){};
 var hold=0,vis=false,inside=false,pos=0,last=0,first=null;
 function clear(){[].slice.call(el.querySelectorAll(':scope>.clone')).forEach(function(c){c.remove();});}
 function rebuild(){clear();first=null;el.scrollLeft=0;pos=0;if(when&&!when())return;
  var it=[].slice.call(el.querySelectorAll(':scope>'+sel)).filter(function(x){return !x.hidden;});if(it.length<2)return;first=it[0];
  it.forEach(function(p){var c=p.cloneNode(true);c.classList.add('clone');c.setAttribute('aria-hidden','true');c.removeAttribute('id');
   if(c.matches('button,a,input'))c.tabIndex=-1;c.querySelectorAll('button,a,input,[tabindex]').forEach(function(f){f.tabIndex=-1;});el.appendChild(c);});
  el.style.scrollSnapType='none';}
 function wait(){hold=Date.now()+6000;}
 el.addEventListener('mouseenter',function(){inside=true;});el.addEventListener('mouseleave',function(){inside=false;pos=el.scrollLeft;});
 ['pointerdown','touchstart','wheel','keydown','focusin','loophold'].forEach(function(t){el.addEventListener(t,wait,{passive:true});});
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;}).observe(el);else vis=true;
 function loopW(){var f=el.querySelector(':scope>.clone');return f&&first?f.offsetLeft-first.offsetLeft:0;}
 function tick(t){var dt=last?Math.min(t-last,60):0;last=t;
  if(first){var w=loopW();
   if(w>0&&el.scrollLeft>=w){el.scrollLeft-=w;pos=el.scrollLeft;}
   if(vis&&!inside&&Date.now()>=hold&&!document.hidden&&el.scrollWidth>el.clientWidth+4){
    if(Math.abs(el.scrollLeft-pos)>2)pos=el.scrollLeft;
    pos+=SPEED*dt/1000;if(w>0&&pos>=w)pos-=w;el.scrollLeft=pos;}}
  requestAnimationFrame(tick);}
 rebuild();requestAnimationFrame(tick);return rebuild;}

/* bubble scrub (home only) */
(function(){
 var scrub=document.getElementById('scrub');if(!scrub)return;
 var dirt=document.getElementById('dirt'),fx=document.getElementById('fx');
 var dctx=dirt.getContext('2d'),fctx=fx.getContext('2d');
 var tagB=document.getElementById('tagB'),tagA=document.getElementById('tagA'),btnB=document.getElementById('btnB'),btnA=document.getElementById('btnA');
 var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 var dirty=new Image(),W=0,H=0,stamps=[],p=0,shown=-1,mode='scroll',anim=null,holdY=0,bubbles=[],fxOn=false,lastK=0;
 function rnd(s){return function(){s=(s*16807)%2147483647;return(s-1)/2147483646;};}
 function size(){var r=scrub.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);W=r.width;H=r.height;[dirt,fx].forEach(function(c){c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);});dctx.setTransform(dpr,0,0,dpr,0,0);fctx.setTransform(dpr,0,0,dpr,0,0);
  var R=rnd(7),rows=8,rad=W*.16;stamps=[];for(var i=0;i<rows;i++){var y=(i+.5)*H/rows,ltr=i%2===0;for(var j=0;j<=14;j++){var t=j/14,x=(ltr?t:1-t)*(W+rad)-rad/2;stamps.push({x:x+(R()-.5)*rad*.5,y:y+(R()-.5)*rad*.6+Math.sin(t*Math.PI*3)*rad*.25,r:rad*(.85+R()*.4)});}}shown=-1;draw();}
 function cover(img){var iw=img.naturalWidth,ih=img.naturalHeight;if(!iw)return;var s=Math.max(W/iw,H/ih),w=iw*s,h=ih*s;dctx.drawImage(img,(W-w)/2,(H-h)/2,w,h);}
 function draw(){if(!dirty.complete||!W)return;var k=p*stamps.length;if(Math.abs(k-shown)<.01)return;shown=k;dctx.globalCompositeOperation='source-over';dctx.clearRect(0,0,W,H);
  if(p<.995){cover(dirty);dctx.globalCompositeOperation='destination-out';var f=Math.floor(k);for(var i=0;i<=f&&i<stamps.length;i++){var s=stamps[i],a=i<f?1:k-f;if(a<=0)continue;var g=dctx.createRadialGradient(s.x,s.y,s.r*.35,s.x,s.y,s.r);g.addColorStop(0,'rgba(0,0,0,'+a+')');g.addColorStop(1,'rgba(0,0,0,0)');dctx.fillStyle=g;dctx.beginPath();dctx.arc(s.x,s.y,s.r,0,7);dctx.fill();}}
  tagB.style.opacity=String(Math.max(0,1-p*1.6));tagA.style.opacity=String(Math.max(0,(p-.4)*1.7));var af=p>=.5;btnA.setAttribute('aria-pressed',String(af));btnB.setAttribute('aria-pressed',String(!af));}
 function spawn(k,n){if(reduce||!stamps.length)return;for(var i=0;i<n;i++){var s=stamps[Math.min(stamps.length-1,Math.max(0,Math.floor(k)-Math.floor(Math.random()*3)))];bubbles.push({x:s.x+(Math.random()-.5)*s.r*1.4,y:s.y+(Math.random()-.5)*s.r*1.1,r:3+Math.random()*Math.random()*26,vx:(Math.random()-.5)*.6,vy:-(.3+Math.random()*1.1),life:0,max:50+Math.random()*60,h:Math.random()});}if(bubbles.length>220)bubbles.splice(0,bubbles.length-220);run();}
 function bub(b,al){var g=fctx.createRadialGradient(b.x-b.r*.3,b.y-b.r*.35,b.r*.05,b.x,b.y,b.r);g.addColorStop(0,'rgba(255,255,255,'+.85*al+')');g.addColorStop(.25,'rgba(255,255,255,'+.12*al+')');g.addColorStop(.8,(b.h<.5?'rgba(120,220,235,':'rgba(255,190,220,')+.22*al+')');g.addColorStop(1,'rgba(255,255,255,'+.55*al+')');fctx.fillStyle=g;fctx.beginPath();fctx.arc(b.x,b.y,b.r,0,7);fctx.fill();fctx.strokeStyle='rgba(255,255,255,'+.75*al+')';fctx.lineWidth=1;fctx.stroke();}
 function run(){if(fxOn)return;fxOn=true;requestAnimationFrame(tick);}
 function tick(){fctx.clearRect(0,0,W,H);bubbles=bubbles.filter(function(b){b.life++;b.x+=b.vx+Math.sin(b.life*.08)*.3;b.y+=b.vy;return b.life<b.max;});bubbles.forEach(function(b){var t=b.life/b.max;bub(b,t<.15?t/.15:1-Math.pow(t,3));});if(bubbles.length)requestAnimationFrame(tick);else{fxOn=false;fctx.clearRect(0,0,W,H);}}
 function setP(np){np=Math.max(0,Math.min(1,np));var k=np*stamps.length;if(Math.floor(k)!==Math.floor(lastK))spawn(k,np>p?11:4);lastK=k;p=np;draw();}
 var D=scrub.dataset,num=function(v,d){v=parseFloat(v);return isNaN(v)?d:v;};
 function sp(){var r=scrub.getBoundingClientRect(),vh=window.innerHeight,dk=window.innerWidth>860,st=dk?vh*num(D.startDesktop,.35):Math.min(vh-r.height-20,vh*num(D.startMobile,.6)),en=st-vh*(dk?num(D.lengthDesktop,.45):num(D.lengthMobile,.45));return(st-r.top)/(st-en);}
 function onScroll(){if(mode!=='scroll'){if(Math.abs(window.scrollY-holdY)>90){mode='scroll';to(sp());}return;}if(!anim)setP(sp());}
 function to(t){t=Math.max(0,Math.min(1,t));if(anim)cancelAnimationFrame(anim.id);var f=p,t0=performance.now(),dur=reduce?1:750*Math.max(.25,Math.abs(t-f));anim={id:0};(function step(now){var q=Math.min(1,(now-t0)/dur),e=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;setP(f+(t-f)*e);if(q<1)anim.id=requestAnimationFrame(step);else anim=null;})(t0);}
 btnB.addEventListener('click',function(){mode='b';holdY=window.scrollY;to(0);});
 btnA.addEventListener('click',function(){mode='a';holdY=window.scrollY;to(1);});
 dirty.onload=function(){shown=-1;draw();};dirty.src=scrub.getAttribute('data-before');
 window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',function(){size();onScroll();});
 size();p=Math.max(0,Math.min(1,sp()));lastK=p*stamps.length;draw();
})();

/* gallery filter */
document.querySelectorAll('.gchips').forEach(function(g){g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var c=b.getAttribute('data-cat');
 g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});
 document.querySelectorAll('.gi:not(.clone)').forEach(function(i){i.hidden=!(c==='All'||i.getAttribute('data-cat')===c);});
 var gl=g.nextElementSibling;if(gl&&gl.galLoop)gl.galLoop();
 var gal=g.nextElementSibling,st=parseFloat(getComputedStyle(g).top)||0,target=gal.getBoundingClientRect().top+window.scrollY-st-g.offsetHeight-8;if(window.scrollY>target+2)window.scrollTo({top:target,behavior:'smooth'});});
 window.addEventListener('scroll',function(){var t=parseFloat(getComputedStyle(g).top)||0;g.classList.toggle('stuck',g.getBoundingClientRect().top<=t+1&&g.nextElementSibling.getBoundingClientRect().bottom>t+g.offsetHeight);},{passive:true});});
/* gallery: on desktop the photos glide in one nonstop row; phones keep the grid */
document.querySelectorAll('.gal').forEach(function(gal){var dk=matchMedia('(min-width:861px)');
 gal.galLoop=makeLoop(gal,'.gi',32,function(){return dk.matches;});
 (dk.addEventListener?dk.addEventListener('change',gal.galLoop):dk.addListener(gal.galLoop));});
/* gallery lightbox */
(function(){var lb=document.getElementById('lb');if(!lb||!lb.showModal)return;var im=document.getElementById('lb-img'),cp=document.getElementById('lb-cap');
 document.addEventListener('click',function(e){var g=e.target.closest('.gi');if(g){im.src=g.getAttribute('data-full');im.alt=g.getAttribute('data-cap');cp.textContent=g.getAttribute('data-cap');lb.showModal();}});
 document.getElementById('lb-x').addEventListener('click',function(){lb.close();});
 lb.addEventListener('click',function(e){if(e.target===lb)lb.close();});})();

/* ---------- quote finder ---------- */
var WHO=[
 {k:'home',t:'My home',d:'Regular cleaning, a deep clean, or a one-time refresh',ic:'home'},
 {k:'move',t:"I'm moving",d:'Move-out or move-in cleaning, empty or still packed',ic:'box'},
 {k:'str',t:'Airbnb or vacation rental',d:'Turnovers between guests, laundry and linens',ic:'key'},
 {k:'rental',t:'Landlord or property manager',d:'Between tenants, apartments and long-term rentals',ic:'bldg'},
 {k:'sell',t:'Selling a home',d:'For real estate agents and sellers: listing-ready',ic:'sign'},
 {k:'camp',t:'Camp or cabin opening and closing',d:'Spring opening and fall closing',ic:'cabin'},
 {k:'biz',t:'Business or office',d:'Offices, shops and workspaces, on your schedule',ic:'brief'},
 {k:'laundry',t:'Laundry service',d:'Wash, dry and fold, or linens for rentals',ic:'basket'},
 {k:'windows',t:'Window cleaning',d:'Inside, and outside on the ground floor',ic:'win'}];
var O=function(v,t,d,ic,pop){return{v:v,t:t,d:d,ic:ic,pop:pop};};
var Q={
 who:{h:'What can we help with?',s:'Pick the one that fits best.',one:true,opts:WHO.map(function(w){return O(w.k,w.t,w.d,w.ic);})},
 place:{h:'What kind of place is it?',one:true,opts:[O('House','House',null,'home'),O('Apartment or condo','Apartment or condo',null,'apt'),O('Cabin or camp','Cabin or camp',null,'cabin'),O('Mobile home','Mobile home',null,'home')]},
 beds:{h:'How many bedrooms?',one:true,two:true,opts:[O('Studio or 1','Studio or 1'),O('2','2'),O('3','3'),O('4 or more','4 or more')]},
 baths:{h:'How many bathrooms?',one:true,two:true,opts:[O('1','1'),O('1.5 or 2','1.5 or 2'),O('2.5 or 3','2.5 or 3'),O('More than 3','More than 3')]},
 often:{h:'How often would you like cleaning?',s:'Regular cleanings keep it easy, and usually cost less each visit.',one:true,opts:[O('Every 2 weeks','Every 2 weeks','The sweet spot for most homes','cal','Most popular'),O('Weekly','Weekly','Always company-ready','cal'),O('Monthly','Monthly','A good reset each month','cal'),O('Just once','Just once','A one-time or deep clean','spark')]},
 state:{h:'How does it look right now?',s:'No judgment. It just helps Jess plan the right amount of time.',one:true,opts:[O('Pretty tidy','Pretty tidy','Just needs a good regular clean'),O("It's been a while","It's been a while",'Some build-up in the kitchen and bathrooms'),O('Needs a deep clean','Needs a deep clean','Top to bottom, the works')]},
 side:{h:'Are you moving out or moving in?',one:true,opts:[O('Moving out','Moving out','Get it ready for the landlord or new owners','box'),O('Moving in','Moving in','Start fresh in your new place','home'),O('Both','Both','Clean the old place and the new one','spark')]},
 empty:{h:'Will it be empty when we clean?',one:true,opts:[O('Yes, empty','Yes, empty'),O('Partly packed','Partly packed'),O('Not yet','Not yet, still lived in')]},
 movedate:{h:'When do you need it done?',type:'date',label:'Date (or best guess)'},
 turn:{h:'How often do guests check out?',one:true,opts:[O('After every checkout','After every checkout','Turnovers between each stay','key','Most popular'),O('A few times a month','A few times a month',null,'cal'),O('Weekly','Weekly',null,'cal'),O('Just once','Just once','A deep clean or seasonal reset','spark')]},
 units:{h:'How many properties or units?',one:true,two:true,opts:[O('1','1'),O('2 to 3','2 to 3'),O('4 to 9','4 to 9'),O('10 or more','10 or more')]},
 llneed:{h:'What do you need?',one:true,opts:[O('Between tenants','Between tenants','Turn units over after move-out','box'),O('Regular cleaning','Regular cleaning','Common areas, hallways or furnished units','cal'),O('Both','Both')]},
 role:{h:'Are you the agent or the seller?',one:true,two:true,opts:[O('Real estate agent','Real estate agent'),O('Home seller','Home seller')]},
 sellneed:{h:'What do you need?',s:'Pick all that apply.',opts:[O('Before listing photos','Before listing photos','Deep clean so it shines in the pictures','spark','Most popular'),O('Before showings or an open house','Before showings or an open house','A quick refresh so it stays show-ready','cal'),O('After closing','After closing','Ready for the new owners','home')]},
 biztype:{h:'What kind of space is it?',one:true,opts:[O('Office','Office',null,'brief'),O('Shop or store','Shop or store',null,'shop'),O('Other workspace','Other workspace','Studio, clinic, church, garage and more','bldg')]},
 bizsize:{h:'About how big is it?',one:true,opts:[O('Small','Small','A few rooms'),O('Medium','Medium','A full floor or suite'),O('Large','Large','Multiple floors or a big open space')]},
 bizoften:{h:'How often?',one:true,opts:[O('Daily','Daily'),O('A few times a week','A few times a week'),O('Weekly','Weekly'),O('Every 2 weeks','Every 2 weeks'),O('Monthly','Monthly'),O('Just once','Just once')]},
 bizwhen:{h:'When should we clean?',one:true,two:true,opts:[O('After hours','After hours'),O('During the day','During the day'),O('Either is fine','Either is fine')]},
 loads:{h:'What do you need washed?',opts:[O('Everyday clothes','Everyday clothes',null,'basket'),O('Sheets and towels','Sheets and towels',null,'basket'),O('Rental linens','Rental linens','For Airbnbs and rentals','key')]},
 winside:{h:'Which side of the windows?',one:true,opts:[O('Inside and outside','Inside and outside','Outside on the ground floor','win','Most popular'),O('Inside only','Inside only',null,'win'),O('Outside only','Outside only','Ground floor','win')]},
 wincount:{h:'About how many windows?',one:true,two:true,opts:[O('1 to 10','1 to 10'),O('11 to 20','11 to 20'),O('21 to 30','21 to 30'),O('More than 30','More than 30')]},
 laoften:{h:'How often?',one:true,opts:[O('Weekly','Weekly'),O('Every 2 weeks','Every 2 weeks'),O('Just once','Just once')]},
 pets:{h:'Any pets in the home?',s:'Totally fine. It just helps with planning (and pet hair).',one:true,two:true,opts:[O('No pets','No pets'),O('Dog','Dog'),O('Cat','Cat'),O('Dog and cat','Dog and cat')]},
 extras:{h:'Anything extra?',s:'Add any of these to your clean. Jess will include them in your quote.',opts:null},
 when:{h:'When would you like to start?',one:true,two:true,opts:[O('As soon as possible','As soon as possible'),O('Within 2 weeks','Within 2 weeks'),O('This month','This month'),O('Just getting prices','Just getting prices')]},
 campneed:{h:'What do you need?',one:true,opts:[O('Opening for the season','Opening for the season','Dust, cobwebs, mouse mess, fresh and ready','home'),O('Closing for the season','Closing for the season','Clean and shut down tidy for winter','cabin'),O('Both','Both','Open in spring, close in fall','cal','Most popular')]},
 contact:{h:'Where should Jess send your quote?',type:'contact'}
};
var EX={fridge:['Inside the fridge and freezer','We empty, wipe and clean every shelf'],oven:['Inside the oven','Burnt-on grease and racks'],cabinets:['Inside cabinets and drawers','Great for move-outs'],detail:['Kitchen and bathroom detailing','Grout, fixtures, build-up, the extra scrub'],laundry:['Laundry and linens','Wash, dry, fold and make the beds'],reset:['Property prep and reset','Beds made, towels set, everything staged'],windows:['Window washing','Clear, streak-free glass'],carpets:['Carpet and rug shampooing','Freshen up carpets and rugs'],dishes:['Dishwashing','Dishes washed and put away']};
var EXFOR={camp:[['fridge','Popular for openings'],['laundry','Bedding and towels'],['detail'],['oven']],home:[['detail','Popular for first cleans'],['fridge'],['oven'],['windows'],['carpets'],['dishes'],['laundry']],move:[['fridge','Landlords check this first'],['oven','Landlords check this first'],['cabinets','Popular for moves'],['carpets'],['windows'],['detail']],str:[['laundry','Most hosts add this'],['reset','Guest-ready touches'],['dishes'],['fridge'],['detail']],rental:[['fridge','Popular for turnovers'],['oven'],['cabinets'],['detail']],sell:[['detail','Shines in photos'],['windows','Shines in photos'],['carpets'],['fridge'],['oven'],['reset','Staged for showings']],biz:[['detail'],['windows'],['carpets']]};
var PATHS={camp:['campneed','place','beds','baths','extras','movedate','contact'],home:['place','beds','baths','often','state','pets','extras','when','contact'],move:['side','place','beds','baths','empty','extras','movedate','contact'],str:['place','beds','baths','turn','units','extras','when','contact'],rental:['llneed','units','place','beds','extras','when','contact'],sell:['role','sellneed','place','beds','baths','extras','when','contact'],biz:['biztype','bizsize','bizoften','bizwhen','extras','when','contact'],laundry:['loads','laoften','when','contact'],windows:['place','winside','wincount','when','contact']};
var LABEL={campneed:'Needs',place:'Place',beds:'Bedrooms',baths:'Bathrooms',often:'How often',state:'Right now',side:'Moving',empty:'Empty?',movedate:'Date',turn:'Turnovers',units:'Properties',llneed:'Needs',role:'I am a',sellneed:'Needs',biztype:'Space',bizsize:'Size',bizoften:'How often',bizwhen:'Clean',loads:'Laundry',winside:'Windows',wincount:'How many',laoften:'How often',pets:'Pets',extras:'Extras',when:'Start'};
var WHOT={};WHO.forEach(function(w){WHOT[w.k]=w.t;});
var PAGE_TOWN=document.body.getAttribute('data-town')||'';

var sheet=document.getElementById('sheet'),body=document.getElementById('sh-body'),foot=document.getElementById('sh-foot'),prog=document.getElementById('sh-prog'),sub=document.getElementById('sh-s'),back=document.getElementById('sh-back'),lastFocus=null,S;
function fresh(who){return{who:who||null,i:0,a:{},nudge:false,contact:{name:'',town:PAGE_TOWN,sqft:'',notes:'',ref:'',refPhone:'',refOpen:false}};}
function steps(){return S.who?['who'].concat(PATHS[S.who]):['who'];}
function cur(){return steps()[S.i];}
function optsFor(k){if(k==='extras')return EXFOR[S.who].map(function(x){return O(x[0],EX[x[0]][0],EX[x[0]][1],null,x[1]);});return Q[k].opts;}
function val(k){return S.a[k];}
function render(){
 var st=steps(),k=cur(),q=Q[k],n=S.who?st.length:9;
 prog.style.width=Math.round(S.i/n*100)+'%';
 back.style.visibility=S.i>0?'visible':'hidden';
 sub.textContent=S.who&&S.i>0?'Step '+S.i+' of '+(st.length-1)+' · '+WHOT[S.who]:'About a minute';
 var h='<h3>'+esc(q.h)+'</h3>'+(q.s?'<p class="sub">'+esc(q.s)+'</p>':'');
 if(q.type==='date'){h+='<div class="fld"><label for="f-date">'+q.label+'</label><input id="f-date" type="date" value="'+esc(val(k)||'')+'"></div><button class="opt" data-v="Not sure yet" aria-pressed="'+(val(k)==='Not sure yet')+'"><span class="ot"><b>Not sure yet</b></span></button>';}
 else if(q.type==='contact'){var c=S.contact;h+='<div class="fld"><label for="f-name">Your name</label><input id="f-name" autocomplete="given-name" value="'+esc(c.name)+'"></div>'+
  '<div class="fld"><label for="f-town">Town</label><select id="f-town">'+[''].concat(TOWNS,['Somewhere else']).map(function(t){return '<option'+(t===c.town?' selected':'')+' value="'+t+'">'+(t||'Pick your town')+'</option>';}).join('')+'</select></div>'+
  '<div class="fld"><label for="f-sqft">Square feet <span style="font-weight:400;color:var(--soft)">(if you know)</span></label><input id="f-sqft" inputmode="numeric" placeholder="For example, 1,400" value="'+esc(c.sqft||'')+'"></div>'+
  '<div class="fld"><label for="f-notes">Anything else Jess should know? <span style="font-weight:400;color:var(--soft)">(optional)</span></label><textarea id="f-notes" placeholder="Gate code, problem spots, best days...">'+esc(c.notes)+'</textarea></div>'+
  '<div class="refbox"><p><b>Did someone refer you?</b> If a current J&amp;A client sent you our way, you get <b>$20 off your first clean</b>, and they get $20 off their next one.</p>'+
  '<button type="button" class="btn btn-ghost refbtn" id="f-refbtn" aria-expanded="'+c.refOpen+'" aria-controls="f-ref">'+(c.refOpen?'Someone referred me ✓':'Someone referred me')+'</button>'+
  '<div id="f-ref"'+(c.refOpen?'':' hidden')+'><div class="fld"><label for="f-refname">Their name</label><input id="f-refname" autocomplete="off" value="'+esc(c.ref)+'"></div>'+
  '<div class="fld"><label for="f-refphone">Their phone <span style="font-weight:400;color:var(--soft)">(optional)</span></label><input id="f-refphone" type="tel" inputmode="tel" autocomplete="off" value="'+esc(c.refPhone)+'"></div>'+
  '<p class="refsmall">Jess checks with them, then takes $20 off your first clean.</p></div></div>';}
 else{var multi=!q.one,os=optsFor(k),cv=val(k)||(multi?[]:null);
  h+='<div class="opts'+(q.two?' two':'')+'">'+os.map(function(o){var on=multi?cv.indexOf(o.v)>-1:cv===o.v;
   return '<button class="opt" data-v="'+esc(o.v)+'" aria-pressed="'+on+'">'+(o.ic?'<span class="oi">'+svg(o.ic,20)+'</span>':'')+'<span class="ot"><b>'+esc(o.t)+'</b>'+(o.d?'<span>'+esc(o.d)+'</span>':'')+(o.pop?'<span class="pop">'+esc(o.pop)+'</span>':'')+'</span>'+(multi?'<span class="ck"></span>':'')+'</button>';}).join('')+'</div>';}
 h+=reviewHtml(k);
 body.innerHTML=h;body.scrollTop=0;
 var ready=q.type==='contact'?!!S.contact.name.trim():(q.type==='date'?!!val(k):(!q.one||!!val(k)));
 var lbl=q.type==='contact'?'See my quote request':(!q.one&&q.type!=='date'?((val(k)||[]).length?'Next':'Skip'):'Next');
 foot.innerHTML=(q.one&&q.type!=='date'&&q.type!=='contact')?'':'<button class="btn btn-or" id="f-next"'+(ready?'':' disabled')+'>'+lbl+'</button>';
 if(q.type==='contact'){var rb=document.getElementById('f-refbtn');rb.addEventListener('click',function(){S.contact.refOpen=!S.contact.refOpen;rb.setAttribute('aria-expanded',String(S.contact.refOpen));rb.textContent=S.contact.refOpen?'Someone referred me ✓':'Someone referred me';document.getElementById('f-ref').hidden=!S.contact.refOpen;if(S.contact.refOpen)document.getElementById('f-refname').focus();});
 ['f-name','f-town','f-sqft','f-notes','f-refname','f-refphone'].forEach(function(id){document.getElementById(id).addEventListener('input',function(){var ro=S.contact.refOpen;S.contact={name:document.getElementById('f-name').value,town:document.getElementById('f-town').value,sqft:document.getElementById('f-sqft').value,notes:document.getElementById('f-notes').value,ref:document.getElementById('f-refname').value,refPhone:document.getElementById('f-refphone').value,refOpen:ro};var nb=document.getElementById('f-next');if(nb)nb.disabled=!S.contact.name.trim();});});}
 if(q.type==='date'){document.getElementById('f-date').addEventListener('input',function(e){S.a[k]=e.target.value;document.getElementById('f-next').disabled=!e.target.value;body.querySelector('.opt').setAttribute('aria-pressed','false');});}
}
/* real reviews shown inside the finder, matched to what was tapped */
var RV=[
 {n:'Jason M.',q:'Jessica is a true professional with her attention to detail. She cleans our short term rentals. 5 Star!',t:['str','camp']},
 {n:'Kelly H.',q:'Jessica was great to work with! I needed an apartment cleaned between tenants and she took it on with very short notice! ... I highly recommend! Thank you Jessica!',t:['rental','move','moveout']},
 {n:'Amy S.',q:'Jess did a great job cleaning my folks house to prepare it for selling!',t:['sell','deep','move']},
 {n:'Danielle A.',q:'Jess has been cleaning my house on a twice monthly basis since May and has been great to work with! She is a very efficient and thorough cleaner.',t:['home','regular']},
 {n:'Misty M.',q:'Jess does a phenomenal job and always cleans to expectations and takes her time. She will go above and beyond what is asked of her.',t:['home','deep','detail']},
 {n:'Danielle A.',q:'My house is always tidied, refreshed and clean after J&A visits. J&A also does a good job communicating scheduling plans.',t:['home','regular'],g:1},
 {n:'Rowan K.',q:'Jessica is so kind and does a great job! Her communication is great and I\'m so glad I found her.',t:['home','general'],g:1},
 {n:'Vianna M.',q:'Highly recommend using J&A! Always prompt and done well! Very good with customer communication as well!',t:['general','biz','laundry'],g:1},
 {n:'Mutti H.',q:'Thorough and professional. Highly recommend.',t:['general','biz','deep']},
 {n:'Joe Z.',q:'Amazing work! It was a pleasure working with you.',t:['general'],g:1}];
function tagList(){var t=[],a=S.a;
 if(a.extras)a.extras.forEach(function(x){t.push(x);});
 if(a.state==='Needs a deep clean'||a.state==="It's been a while"||a.often==='Just once')t.push('deep');
 if(a.often&&a.often!=='Just once')t.push('regular');
 if(a.side==='Moving out'||a.side==='Both')t.push('moveout');
 if(a.llneed)t.push('rental');
 t.push(S.who);t.push('general');return t;}
function pickReview(){S.seen=S.seen||{};var tags=tagList();
 for(var i=0;i<tags.length;i++)for(var j=0;j<RV.length;j++){if(RV[j].t.indexOf(tags[i])>-1&&!S.seen[j])return j;}
 for(j=0;j<RV.length;j++)if(!S.seen[j])return j;
 S.seen={};return pickReview();}
function reviewHtml(k){if(!S.who||S.i<1||k==='contact')return '';S.rv=S.rv||{};var j=S.rv[k];
 if(j==null){j=pickReview();S.seen[j]=1;S.rv[k]=j;}var r=RV[j];
 return '<figure class="frv"><div class="st" role="img" aria-label="5 out of 5 stars">★★★★★</div><q>'+esc(r.q)+'</q><small>'+esc(r.n)+(r.g?' · Google review':' · J&amp;A client')+'</small></figure>';}
function fmtDate(v){if(!v||v==='Not sure yet')return v;var d=new Date(v+'T12:00');return d.toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'});}
function recText(){var a=S.a;
 if(S.who==='home'){if(a.often==='Just once')return['A deep clean to start','We\'ll plan a top-to-bottom clean so everything gets caught up at once.'];
  return['Start with a deep clean, then '+a.often.toLowerCase(),(a.state==='Pretty tidy'?'Your first visit sets the standard, then ':'The first visit catches up the build-up, then ')+a.often.toLowerCase()+' visits keep it that way, and they go quicker.'];}
 if(S.who==='move')return['A full move-'+(a.side==='Moving in'?'in':'out')+' clean','Kitchen, bathrooms, floors and every surface'+((a.extras||[]).length?', plus your extras':'')+'. Book early, move dates fill up fast.'];
 if(S.who==='str')return['Turnovers between guests','Cleaned, reset and ready for the next check-in'+((a.extras||[]).indexOf('laundry')>-1?', with linens washed and beds made.':'.')];
 if(S.who==='rental')return['Unit turnovers you can count on','Insured, with a COI for your records, so units are rent-ready between tenants.'];
 if(S.who==='sell')return['Listing-ready, inside and out','A deep clean so it shines in photos and stays show-ready for buyers.'];
 if(S.who==='biz')return['A clean workspace, '+(a.bizoften||'').toLowerCase(),'Scheduled '+(a.bizwhen==='During the day'?'during the day':'around your hours')+', insured, with a COI if you need one.'];
 if(S.who==='camp')return['Camp ready, then closed up right','Opened up fresh for the season'+(a.campneed==='Closing for the season'?'':' and closed up clean when it\'s time')+'.'];
 if(S.who==='windows')return['Clear, streak-free windows',(a.winside||'Inside and outside')+', '+((a.wincount||'').toLowerCase()||'all')+' windows. Jess will confirm the details with you.'];
 return['Laundry, done for you','Washed, dried and folded.'];}
function nudgeFor(){var a=S.a;
 if(S.who==='home'&&a.often==='Just once')return['Want to keep it this clean?','Ask Jess for every-2-weeks pricing too. Regular visits usually cost less each time.'];
 if(S.who==='move'&&a.side!=='Both')return[a.side==='Moving out'?'Need your new place cleaned too?':'Need your old place cleaned too?','Get both done in one quote.'];
 if(S.who==='sell'&&(a.sellneed||[]).indexOf('Before showings or an open house')<0)return['Keep it show-ready','Add a quick refresh before showings or the open house.'];
 if(S.who==='str'&&(a.extras||[]).indexOf('laundry')<0)return['Add laundry and linens?','Most hosts have us wash linens and make the beds so turnovers are one less thing.'];
 if(S.who==='camp'&&a.campneed!=='Both')return['Book both now?','Get your opening and closing on the calendar in one quote.'];
 if(S.who==='rental')return['Want a COI sent over?','Jess can email a certificate of insurance for your records.'];
 return null;}
function lines(){var out=[],a=S.a;PATHS[S.who].forEach(function(k){if(k==='contact')return;var v=a[k];if(v==null||(Array.isArray(v)&&!v.length))return;if(k==='extras')v=v.map(function(x){return EX[x][0];}).join(', ');else if(Array.isArray(v))v=v.join(', ');else if(k==='movedate')v=fmtDate(v);out.push([LABEL[k],v]);});return out;}
function message(){var c=S.contact,L=lines(),nd=nudgeFor();
 var m='Hi Jess! I\'d like a quote.\n\n'+WHOT[S.who]+'\n'+L.map(function(l){return '- '+l[0]+': '+l[1];}).join('\n');
 if(S.nudge&&nd)m+='\n- Also: '+nd[0].replace(/\?$/,'');
 if(c.town)m+='\n- Town: '+c.town;if((c.sqft||'').trim())m+='\n- Square feet: '+c.sqft.trim();if(c.notes.trim())m+='\n- Notes: '+c.notes.trim();
 if(c.refOpen&&(c.ref||'').trim())m+='\n- Referred by: '+c.ref.trim()+((c.refPhone||'').trim()?' ('+c.refPhone.trim()+')':'')+' ($20 off first clean once confirmed)';
 return m+'\n\nThanks! '+c.name.trim();}
function isDesk(){return window.matchMedia('(hover: hover) and (pointer: fine)').matches;}
function renderSum(){var r=recText(),nd=nudgeFor(),L=lines(),first=esc(S.contact.name.trim().split(' ')[0]);
 prog.style.width='100%';back.style.visibility='visible';sub.textContent='Ready to send';
 body.innerHTML='<h3>Almost done, '+first+'!</h3><p class="sub">'+(isDesk()?'This opens an email to Jess with your answers filled in.':'This opens a text to Jess with your answers filled in. Just hit send.')+'</p>'+
 (nd?'<button class="nudge" id="nudge" aria-pressed="'+S.nudge+'"><span class="ck"></span><span><b>'+esc(nd[0])+'</b><span>'+esc(nd[1])+'</span></span></button>':'')+
 '<div class="rec"><b>'+esc(r[0])+'</b><p>'+esc(r[1])+'</p></div>'+
 '<details class="ans"><summary>Your answers ('+(L.length+1)+')</summary><dl class="sum"><div><dt>Cleaning for</dt><dd>'+esc(WHOT[S.who])+'</dd></div>'+L.map(function(l){return '<div><dt>'+esc(l[0])+'</dt><dd>'+esc(l[1])+'</dd></div>';}).join('')+(S.contact.town?'<div><dt>Town</dt><dd>'+esc(S.contact.town)+'</dd></div>':'')+(S.contact.refOpen&&S.contact.ref.trim()?'<div><dt>Referred by</dt><dd>'+esc(S.contact.ref.trim())+'</dd></div>':'')+'</dl></details>'+(S.contact.refOpen&&S.contact.ref.trim()?'<div class="rec"><b>$20 off your first clean</b><p>Thanks to '+esc(S.contact.ref.trim().split(" ")[0])+'. Jess will confirm and take it off your first clean.</p></div>':'');
 var nb=document.getElementById('nudge');if(nb)nb.addEventListener('click',function(){S.nudge=!S.nudge;nb.setAttribute('aria-pressed',String(S.nudge));setLinks();});
 foot.innerHTML='<a class="btn btn-or" id="go-send">Request my free estimate</a><p class="qs">Questions first? Call Jess at <a href="tel:'+PHONE+'" class="nowrap">'+PHONE_TXT+'</a></p>';
 setLinks();
 document.getElementById('go-send').addEventListener('click',function(){setTimeout(function(){S.sent=true;render2();},600);});}
function setLinks(){var m=message(),t=document.getElementById('go-send');if(!t)return;
 t.href=isDesk()?'mailto:'+EMAIL+'?subject='+encodeURIComponent('Estimate request: '+WHOT[S.who])+'&body='+encodeURIComponent(m):'sms:'+PHONE+'?&body='+encodeURIComponent(m);}
function renderThanks(){var first=esc(S.contact.name.trim().split(' ')[0]),m=message();
 prog.style.width='100%';back.style.visibility='hidden';sub.textContent='Request ready';
 body.innerHTML='<div class="thx"><div class="thx-ic" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg></div>'+
 '<h3>Thanks, '+first+'!</h3><p>Once your message goes through, Jess will review everything and reach out to set a time. For some jobs she\'ll set up a free walkthrough first so your estimate is exact.</p>'+
 '<ol class="mini-steps"><li><b>Jess reviews your request</b></li><li><b>She reaches out</b> to talk it through and set a time</li><li><b>Your place gets cleaned</b> and you come home to clean</li></ol>'+
 '<p class="qs">Questions? Call or text <a href="tel:'+PHONE+'" class="nowrap">'+PHONE_TXT+'</a></p></div>';
 foot.innerHTML='<button class="btn btn-ghost" id="go-again">Didn\'t send? Copy my request</button><div class="copied" id="copied" aria-live="polite"></div><button class="btn btn-or" data-close>Back to the site</button>';
 document.getElementById('go-again').onclick=function(){var d=document.getElementById('copied');(navigator.clipboard?navigator.clipboard.writeText(m):Promise.reject()).then(function(){d.textContent='Copied! Paste it in a text to '+PHONE_TXT+'.';},function(){d.textContent='Text '+PHONE_TXT+' or email '+EMAIL+'.';});};}
function go(dir){var st=steps();S.i=Math.max(0,Math.min(st.length,S.i+dir));render2();}
function render2(){if(S.sent){renderThanks();return;}if(S.i>=steps().length){renderSum();return;}render();}
body.addEventListener('click',function(e){var b=e.target.closest('.opt');if(!b)return;var k=cur(),q=Q[k],v=b.dataset.v;
 if(k==='who'){S.who=v;S.a={};S.rv={};S.seen={};S.i=1;render2();return;}
 if(q.type==='date'){S.a[k]=v;var di=document.getElementById('f-date');if(di)di.value='';b.setAttribute('aria-pressed','true');setTimeout(function(){go(1);},160);return;}
 if(q.one){S.a[k]=v;body.querySelectorAll('.opt').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});setTimeout(function(){go(1);},170);return;}
 var arr=S.a[k]||[];var i=arr.indexOf(v);if(i>-1)arr.splice(i,1);else arr.push(v);S.a[k]=arr;b.setAttribute('aria-pressed',String(i<0));var nb=document.getElementById('f-next');if(nb)nb.textContent=arr.length?'Next':'Skip';});
foot.addEventListener('click',function(e){if(e.target.closest('#f-next'))go(1);});
back.addEventListener('click',function(){if(S.i===1){S.who=null;S.a={};S.i=0;}else S.i=Math.max(0,S.i-1);render2();});
function open(who){lastFocus=document.activeElement;S=fresh(who);if(who)S.i=1;sheet.hidden=false;render2();requestAnimationFrame(function(){sheet.classList.add('open');var f=sheet.querySelector('.sh-body button, .sh-body input');if(f)f.focus({preventScroll:true});});document.documentElement.style.overflow='hidden';}
function close(){sheet.classList.remove('open');document.documentElement.style.overflow='';setTimeout(function(){sheet.hidden=true;if(lastFocus)lastFocus.focus();},320);}
document.addEventListener('click',function(e){var s=e.target.closest('[data-start]');if(s){e.preventDefault();open(s.getAttribute('data-start')||null);}});
sheet.addEventListener('click',function(e){if(e.target.closest('[data-close]'))close();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!sheet.hidden)close();
 if(e.key==='Tab'&&!sheet.hidden){var f=sheet.querySelectorAll('button:not([disabled]),a[href],input,select,textarea');if(!f.length)return;var first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
})();
/* homepage before/after tabs */
(function(){var tl=document.querySelector('.hometabs');if(!tl)return;var ts=[].slice.call(tl.querySelectorAll('[role=tab]'));
function sel(t,f){ts.forEach(function(b){var on=b===t;b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!on;});if(f)t.focus();}
ts.forEach(function(b,i){b.addEventListener('click',function(){sel(b);});b.addEventListener('keydown',function(e){var j=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:e.key==='Home'?0:e.key==='End'?ts.length-1:null;if(j===null)return;e.preventDefault();sel(ts[(j+ts.length)%ts.length],true);});});})();
/* phones: show the referral bar right under the first section of the page */
(function(){var r=document.querySelector('body>.refer'),m=document.querySelector('main');if(!r||!m)return;var s=m.querySelector(':scope>section');if(!s)return;
 var c=r.cloneNode(true);c.classList.add('refer-in');s.insertAdjacentElement('afterend',c);})();
