const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const {food,sections,drinks,offers,seats,nights}=house
const img=k=>'img/'+k+'.webp', pic=(k,alt='')=>`<img loading="lazy" src="${img(k)}" alt="${alt}">`, asset=i=>food[i][6]??i
const money=n=>'₹'+n.toLocaleString('en-IN'), num=n=>String(n).padStart(2,'0')
const bg=k=>`linear-gradient(transparent 35%,#20040099),url(${img(k)}) center/cover`
const clamp=n=>Math.max(0,Math.min(1,n)), wrap=(i,n=8)=>(i%n+n)%n
const buttons=(sel,items,fn)=>{$(sel).innerHTML=items.map((x,i)=>`<button type="button" data-i="${i}">${x}</button>`).join('');all(sel+' button').forEach((b,i)=>b.onclick=()=>fn(i,b))}
function active(sel,n){all(sel+' button').forEach((b,i)=>b.classList.toggle('active',i===n))}
const modal=$('dialog')
$('#close').onclick=()=>modal.close()
$('#burger').onclick=()=>$('nav').classList.toggle('open')
$('nav').onclick=()=>$('nav').classList.remove('open')
$('footer div').innerHTML=[...house.news,...house.news].map(x=>'<small>'+x+'</small>').join('')
let index=2, rotation=0, drag, moved=false
const spin=$('#spin')
spin.innerHTML=food.slice(0,8).map(([name],i)=>`<button class="plate" aria-label="${name}" style="--a:${-151+(i-2)*45}deg"><img draggable="false" src="${img('s'+i)}" alt=""></button>`).join('')
all('.plate').forEach((b,i)=>{
 b.onclick=e=>{if(moved&&e.detail)return;i===index?detail(i):go(i)}
 const hi=new Image();hi.src=img(i);hi.decode().then(()=>b.firstChild.src=hi.src)
})
buttons('#dots',Array(8).fill(''),go)
all('#dots button').forEach((b,i)=>b.ariaLabel=food[i][0])
function turn(d){spin.style.transform='rotate('+d+'deg)';spin.style.setProperty('--turn',d+'deg')}
function go(i){
 let diff=i-index;if(Math.abs(diff)>4)diff-=Math.sign(diff)*8
 rotation-=diff*45;index=wrap(i);turn(rotation);active('#dots',index)
 let [name,price,c,,,desc]=food[index],words=name.split(' '),end=words.splice([0,4,7].includes(index)?1:-1).join(' ')
 $('#info').innerHTML=`<div class="meta"><b>${num(index+1)}</b> &nbsp;/ 08<i></i>${sections[c]}</div><h1 class="${name.length>15?'long':''}">${words.join(' ')}<em>${end}</em></h1><p>${desc}</p><div class="cost">${money(price)}<button>View the dish &nbsp;→</button></div>`
 $('#info button').onclick=()=>detail(index)
}
go(2)
$('#next').onclick=()=>go(index+1)
$('#back').onclick=()=>go(index-1)
const wheel=$('#wheel')
wheel.onpointerdown=e=>{moved=false;drag=e.clientX}
wheel.onpointermove=e=>{if(drag==null)return;let dx=e.clientX-drag;if(Math.abs(dx)>6){moved=true;wheel.setPointerCapture(e.pointerId);spin.style.transition='none';turn(rotation+dx/4)}}
wheel.onpointerup=e=>{if(drag==null)return;spin.style.transition='';if(moved)go(index-Math.round((e.clientX-drag)/120));drag=null}
wheel.onpointercancel=()=>{drag=null;spin.style.transition='';turn(rotation)}
function detail(i){
 let [name,price,,,,desc]=food[i]
 $('#detail').innerHTML=`<div class="scene"><img class="dish" src="${img(asset(i))}" alt="${name}">${[0,1,2,3].map(k=>pic('prop'+k)).join('')}</div><h3>${name}</h3><p>${desc}</p><button class="cta">Add to table · ${money(price)}</button>`
 $('#detail button').onclick=()=>{change(i,1);modal.close();location.hash='build'}
 modal.showModal()
}
let order=new Map()
function category(n){
 active('#cats',n)
 $('#list').innerHTML=food.map(([name,price,c,,,desc],i)=>c===n?`<div class="item">${pic(asset(i))}<div><strong>${name}</strong><p>${desc}</p></div><b>${money(price)}</b><button aria-label="Add ${name}" data-add="${i}">+</button></div>`:'').join('')
 all('[data-add]').forEach(b=>b.onclick=()=>change(+b.dataset.add,1))
}
buttons('#cats',sections.slice(0,5),category);category(0)
function change(i,amount){
 let qty=(order.get(i)||0)+amount
 if(qty>0)order.set(i,qty);else order.delete(i)
 let total=0,lines='',plates='',summary=[]
 const size=order.size
 let j=0
 for(let [id,q] of order){
  let [name,price]=food[id];total+=price*q;summary.push(q+' × '+name)
  lines+=`<div class="line">${q} × ${name}<b>${money(price*q)}</b><button data-remove="${id}" aria-label="Remove one ${name}">−</button></div>`
  let inner=size>9&&j>=9,angle=(inner?(j-9)/(size-9):j/Math.min(9,size))*Math.PI*2,r=size===1?0:inner?(size===10?0:17):size<6?29:35
  plates+=`<div class="${id===i?'drop':''}" style="width:${size<6?32:size<10?22:18}%;left:${50+Math.sin(angle)*r}%;top:${50-Math.cos(angle)*r}%">${pic(asset(id),name)}${q>1?'<b>×'+q+'</b>':''}</div>`;j++
 }
 $('#platter').innerHTML=plates
 $('#ticket').innerHTML=(lines||'<p>Tap + to add your first dish.</p>')+'<div class="line total">Total <b>'+money(total)+'</b></div>'
 all('[data-remove]').forEach(b=>b.onclick=()=>change(+b.dataset.remove,-1))
 $('#pre').textContent=size?'Pre-order · '+money(total)+' · '+summary.join(', '):''
 $('output').textContent=''
}
change(0,0)
buttons('#combos',house.combos.map(([id,tag,old,rating])=>`${pic(asset(id))}<b>${tag} · ★ ${rating}</b><h3>${food[id][0]}</h3><p><s>${money(old)}</s> &nbsp;${money(food[id][1])} &nbsp;<span>Save ${money(old-food[id][1])}</span></p>`),i=>detail(house.combos[i][0]))
let tapped=-Infinity
buttons('#strips',house.dining.map(([n])=>'<span>'+n+'</span>'),i=>{active('#strips',i);tapped=scrollY})
all('#strips button').forEach((b,i)=>{b.style.background=bg(house.dining[i][1]);b.onpointerenter=e=>{if(e.pointerType==='mouse')active('#strips',i)}})
active('#strips',1)
$('#track').innerHTML=drinks.map((name,i)=>`<article style="background:${bg(['p1','b0','b1','b2','b3','p0','p3','p2'][i])};--tilt:${i%2?3:-3}deg"><b>${num(i+1)}</b>${name}</article>`).join('')
let word=0,len=6,dir=-1
function typing(){
 let words=['Wildly','Seriously','Deliciously']
 len+=dir
 $('#typed').textContent=words[word].slice(0,len)||'\u00a0'
 if(!len){word=(word+1)%3;dir=1}
 if(len===words[word].length){dir=-1;setTimeout(typing,1800)}else setTimeout(typing,110)
}
setTimeout(typing,1900)
$('#ribbon').textContent=(drinks.join('   ✦   ')+'   ✦   ').toUpperCase().repeat(7)
let pointer=-500
$('#cocktails svg').onpointermove=e=>pointer=e.clientX
$('#cocktails svg').onpointerleave=()=>pointer=-500
function sway(t){
 if(visible($('#cocktails'))){
 let d=''
 for(let x=-2200;x<innerWidth+80;x+=35)d+=(d?'L':'M')+x+' '+(50+12*Math.sin(x/200+t/1000)-16*Math.exp(-(((pointer-x)/100)**2)))
 $('#wave').setAttribute('d',d);$('#ribbon').setAttribute('startOffset',1900-t*.045%1850)
 }
 if(!manual&&visible($('#fire')))wipe(50+24*Math.sin(t/1800))
 requestAnimationFrame(sway)
}
let offer=0
function showOffer(i){
 offer=wrap(i,offers.length);active('#offers',offer)
 let [tag,n,day,save,k]=offers[offer]
 $('#offer').innerHTML=`<div><i>${tag}</i><h2>${n}</h2><p>${day}</p><a class="cta" href="#book">Book now ↗</a></div>${pic(k,n)}<b>${save}</b>`
}
buttons('#offers',offers.map(()=>''),showOffer);all('#offers button').forEach((b,i)=>b.ariaLabel=offers[i][1])
$('#prevOffer').onclick=()=>showOffer(offer-1);$('#nextOffer').onclick=()=>showOffer(offer+1);showOffer(0)
let manual=false
function wipe(v){$('#compare').style.setProperty('--x',v+'%');$('#wipe').value=v}
$('#wipe').onpointerdown=()=>manual=true
$('#wipe').oninput=e=>{manual=true;wipe(e.target.value)}
buttons('#nights',[...nights,...nights].map(([n,day,desc,k])=>`${pic(k)}<b>${day}</b><h3>${n}</h3><p>When · ${day}<br>${desc}</p>`),(i,b)=>active('#nights',b.classList.contains('active')?-1:i))
all('#nights button').forEach((b,i)=>{b.onpointerenter=e=>{if(e.pointerType==='mouse')active('#nights',i)};b.onpointerleave=e=>{if(e.pointerType==='mouse'){active('#nights',-1);b.blur()}}})
const chapters=['Cover','Dim sum',...sections.slice(1)], menu=$('#menu'),spread=$('#spread')
let page=-1
function jump(i){window.scrollTo({top:menu.offsetTop+i/7*(menu.offsetHeight-innerHeight),behavior:'instant'})}
buttons('#chapters',chapters,jump)
function book(i){
 if(page===i)return
 let forward=i>page;page=i;active('#chapters',i)
 if(!i){spread.innerHTML='<button>The Wok<small>Chinese kitchen by the sea<br>Open menu ↗</small></button>';spread.firstChild.onclick=()=>jump(1);return}
 let rows=food.filter(f=>f[2]===i-1)
 if(i===6)rows=rows.concat(drinks.map(n=>[n,house.barPrice,5,true,'鸡尾酒']))
 spread.innerHTML=`<div style="background:${bg(['steam','c2','c1','p7',7,'p0','c0'][i-1])}"><h3>${chapters[i]}</h3></div><div class="page"><h3>${chapters[i]}</h3>${rows.map(([n,p,,veg,cn])=>`<div class="line"><strong aria-label="${veg?'Vegetarian':'Non-vegetarian'}" style="color:${veg?'green':'brown'}">◉</strong>${n}<i></i><b>${money(p)}</b></div><small>${cn}</small>`).join('')}</div>`
 let leaf=spread.lastChild.cloneNode(true)
 leaf.setAttribute('aria-hidden','true');leaf.style.cssText='position:absolute;right:0;height:100%;pointer-events:none;backface-visibility:hidden'
 spread.append(leaf)
 leaf.animate([{transform:'rotateY(0)',filter:'brightness(1)'},{transform:'translateZ(28px) rotateY(-82deg) skewY(-4deg)',filter:'brightness(.6)'},{transform:'rotateY(-180deg)'}],{duration:560,direction:forward?'normal':'reverse',easing:'ease-in-out'}).onfinish=()=>leaf.remove()
}
const now=()=>new Date(new Date().toLocaleString('en-US',{timeZone:house.zone}))
const clock=d=>num(d.getHours())+':'+num(d.getMinutes())
function status(){
 let date=now(),hours=house.hours[date.getDay()],time=clock(date)
 $('#hours').textContent=hours&&time>=hours[0]&&time<hours[1]?'Open now · until '+hours[1]:hours&&time<hours[0]?'Closed · opens '+hours[0]:'Closed now'
}
status();setInterval(status,30000)
let guests=2,zone=1,day=0,time,slide=0
let days=Array.from({length:8},(_,i)=>{let d=now();d.setDate(d.getDate()+i);return d})
function slots(d){
 let hours=house.hours[d.getDay()],result=[]
 if(hours)for(let m=0;m<1440;m+=30){
 let s=num(Math.floor(m/60))+':'+num(m%60)
 if(s>=hours[0]&&s<hours[1]&&(d.toDateString()!==now().toDateString()||s>clock(now())))result.push(s)
 }
 return result
}
const label=d=>d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})
function summary(){
 $('#qty').textContent=guests
 $('#summary').textContent=label(days[day])+' · '+time+' · '+guests+(guests===1?' guest':' guests')+' · '+seats[zone]
 $('output').textContent=''
}
function chooseDay(i){
 day=i;active('#dates',i);let options=slots(days[i])
 time=options.find(x=>x>='19:00')||options[0]
 buttons('#times',options,k=>{time=options[k];active('#times',k);summary()})
 active('#times',options.indexOf(time));summary()
}
buttons('#dates',days.map((d,i)=>i?label(d):'Today'),chooseDay)
all('#dates button').forEach((b,i)=>b.disabled=!slots(days[i]).length)
chooseDay(days.findIndex(d=>slots(d).length))
function cover(i){$('#photo').style.background='linear-gradient(#16000070,transparent),url('+img('p'+(8+i))+') center/cover'}
function seat(i){zone=slide=i;cover(i);active('#zones',i);summary()}
buttons('#zones',seats.map((n,i)=>pic('p'+(8+i))+n),seat);seat(1)
setInterval(()=>{if(visible($('#book')))cover(++slide%4)},5200)
$('#more').onclick=()=>{guests=Math.min(20,guests+1);summary()}
$('#less').onclick=()=>{guests=Math.max(1,guests-1);summary()}
$('form').oninput=summary
$('form').onsubmit=e=>{
 e.preventDefault()
 if(!slots(days[day]).includes(time)||days[day].toDateString()!==now().toDateString()&&days[day]<now()){$('output').textContent='Please select a future slot.';return}
 if($('input[type=tel]').value.replace(/\D/g,'').length<7){$('output').textContent='Enter a valid phone number.';return}
 $('output').textContent='Requested · Demo only. No booking sent.'
}
all('[data-map]').forEach(b=>b.onclick=()=>{
 $('#detail').innerHTML='<h3>Pick your seat</h3><p>Sea-facing side</p><div id="room"></div>Kitchen entrance'
 buttons('#room',seats,i=>{seat(i);modal.close();location.hash='book'})
 all('#room button').forEach((b,i)=>b.style.background=bg('p'+(8+i)))
 modal.showModal()
})
const visible=e=>{let r=e.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0}
const progress=e=>clamp(-e.getBoundingClientRect().top/(e.offsetHeight-innerHeight))
let last=0,timer
function scrollUpdate(){
 let reel=$('#cocktails')
 if(visible(reel)){
 let p=progress(reel),track=$('#track')
 track.style.transform='translateX('+(-p*(track.scrollWidth-innerWidth))+'px)'
 track.style.setProperty('--speed',Math.max(-5,Math.min(5,(p-last)*180))+'deg');last=p
 clearTimeout(timer);timer=setTimeout(()=>track.style.setProperty('--speed','0deg'),160)
 $('progress').value=p*7;$('#count').textContent=num(Math.round(p*7)+1)+' / 08'
 }
 book(Math.round(progress(menu)*7))
 if(innerWidth<=760&&visible($('#strips'))&&Math.abs(scrollY-tapped)>innerHeight/3){
 let r=$('#strips').getBoundingClientRect()
 active('#strips',Math.min(8,Math.floor(9*clamp((innerHeight*.55-r.top)/r.height))))
 }
 let current=['home','kitchen','cocktails','menu'].filter(id=>$('#'+id).getBoundingClientRect().top<=innerHeight*.3).pop()
 all('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+current))
}
addEventListener('scroll',scrollUpdate,{passive:true});addEventListener('resize',scrollUpdate);scrollUpdate();requestAnimationFrame(sway)
// Use supplied clips when available and retain the photos as posters.
for(const [key,selector] of Object.entries({kitchen:'.banner',fire:'.flame',steam:'.steam'})){
 const target=$(selector),files=house.clips[key]
 if(files?.[0]){
 const video=document.createElement('video')
 video.muted=true;video.loop=true;video.playsInline=true;target.prepend(video)
 const near=new IntersectionObserver(([entry])=>{
 if(entry.isIntersecting){video.src=(innerWidth<700||navigator.connection?.saveData)&&files[1]||files[0];near.disconnect()}
 },{rootMargin:'600px'})
 near.observe(target)
 new IntersectionObserver(([entry])=>{
 if(entry.intersectionRatio>=.15)video.play().catch(()=>{});else video.pause()
 },{threshold:[0,.15]}).observe(target)
 }else{
 for(let i=0;i<12;i++){
 const spark=document.createElement('i');spark.className=key==='steam'?'mist':'spark'
 spark.style.cssText='left:'+(25+Math.random()*50)+'%;animation-delay:-'+Math.random()*4+'s;animation-duration:'+(2+Math.random()*3)+'s'
 target.append(spark)
 }
 new IntersectionObserver(([entry])=>target.classList.toggle('still',!entry.isIntersecting)).observe(target)
 }
}
