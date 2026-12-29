const el=s=>document.querySelector(s),viewer=el('dialog'),stage=el('#stage'),title=el('#status'),caption=el('#caption'),tools=el('#controls'),bar=el('#bar')
let timer,mode='',order=[],selected=-1,drag=-1,peeking=false
function prepare(name){
 clearInterval(timer);mode=name;stage.replaceChildren();tools.replaceChildren();bar.style.transform='scaleX(0)';caption.textContent='';title.textContent=name;tools.hidden=false
 if(!viewer.open)viewer.showModal()
}
el('#back').onclick=()=>viewer.close()
viewer.onclose=()=>{clearInterval(timer);mode='';if(location.hash==='#puzzle')history.replaceState(null,'',location.pathname+location.search)}
function full(){
 prepare('2027 · The complete collage');const image=el('#art').cloneNode();image.removeAttribute('id');stage.append(image)
 tools.innerHTML='<button id="watch">Watch the tour ▶</button><button id="play">Try the puzzle →</button>'
 el('#watch').onclick=tour;el('#play').onclick=puzzle
}
el('#zoom').onclick=el('#expand').onclick=full
const slides=[
 ['gallery/dawn.png','A new harbour dawns. Wind turbines join the cranes in the morning fog.'],
 ['gallery/art.webp','Open knowledge. In 2027, a library stays open for the people who finish work at six.','0% 0%'],
 ['gallery/art.webp','Restore nature. Children count the egrets at a bend in the river where their grandparents counted trains.','100% 0%'],
 ['gallery/art.webp','Share a table. Once a month, someone sets an extra place for a neighbour they haven’t met.','0% 100%'],
 ['gallery/art.webp','Make time for art. An empty shop becomes a studio anyone can use after dark.','100% 100%'],
 ['gallery/sunday.png','A Sunday by the river. Thousands of dots make a place we can share.'],
 ['Creation-2027.jpg','The knight looks up. What will we choose to do with the world in our hands?']]
function tour(){
 prepare('Tour');tools.innerHTML='<button id="prev">← Previous</button><button id="pause">Pause</button><button id="next">Next →</button>'
 let ms=0,prev=-1,last=performance.now(),paused=false
 function render(){
 if(ms>=48000){full();return}
 let i=Math.floor(ms*slides.length/48000);bar.style.transform='scaleX('+ms/48000+')'
 if(prev===i)return
 prev=i;const [url,words,pos]=slides[i];caption.textContent=words;title.textContent='Art tour · '+(i+1)+' / '+slides.length
 const layer=document.createElement('div');layer.className='scene'+(pos?' quarter':'');layer.style.backgroundImage='url("'+url+'")'
 if(pos)layer.style.backgroundPosition=pos
 if(!pos){layer.style.backgroundSize='contain';layer.style.backgroundRepeat='no-repeat';layer.style.animation='none'}
 layer.style.animationPlayState=paused?'paused':'running';stage.replaceChildren(layer)
 }
 function seek(delta){ms=Math.max(0,(prev+delta)*48000/slides.length+.001);last=performance.now();prev=-1;render()}
 el('#prev').onclick=()=>seek(-1);el('#next').onclick=()=>seek(1)
 el('#pause').onclick=e=>{paused=!paused;last=performance.now();e.target.textContent=paused?'Resume':'Pause';stage.firstChild.style.animationPlayState=paused?'paused':'running'}
 render();timer=setInterval(()=>{let now=performance.now();if(!paused&&!document.hidden)ms+=now-last;last=now;render()},60)
}
el('#tour').onclick=tour
function puzzle(){
 prepare('12 fragments');selected=drag=-1;peeking=false;order=[6,0,9,8,2,11,5,10,3,7,1,4]
 stage.innerHTML='<div id="pieces"></div>';tools.innerHTML='<button id="peek">Show reference</button><button id="hint">Place one piece</button><button id="reset">Reset</button>'
 const grid=el('#pieces')
 function swap(a,b){
 if(a!==b)[order[a],order[b]]=[order[b],order[a]]
 selected=-1;draw()
 }
 function choose(i){if(peeking)return;if(selected===-1){selected=i;draw()}else swap(selected,i)}
 function draw(){
 const score=order.filter((v,i)=>v===i).length,won=score===12
 grid.className=won?'won':'';title.textContent=score+' / 12 in place'
 caption.textContent=won?'2027 is ours to create.':peeking?'The complete collage':'Drag or select two pieces to swap them. Gold edges mark correct pieces.'
 bar.style.transform='scaleX('+score/12+')'
 order.forEach((v,i)=>{
 let b=grid.children[i]
 if(!b){
 b=document.createElement('button');grid.append(b);b.style.backgroundImage='url("Creation-2027.jpg")'
 b.onpointerdown=e=>{if(peeking)return;drag=i;b.setPointerCapture(e.pointerId)}
 b.onpointercancel=()=>drag=-1
 b.onpointerup=e=>{let j=Array.from(grid.children).indexOf(document.elementFromPoint(e.clientX,e.clientY));if(drag>=0&&j>=0){if(j===drag)choose(j);else swap(drag,j)}drag=-1}
 b.onclick=e=>{if(e.detail===0)choose(i)}
 }
 const id=peeking?i:v;b.style.backgroundPosition=(id%4)*100/3+'% '+Math.floor(id/4)*50+'%'
 b.className=peeking?'':selected===i?'selected':v===i?'match':''
 b.setAttribute('aria-label','Position '+(i+1)+', piece '+(id+1)+(i===v?', correct':''))
 b.setAttribute('aria-pressed',selected===i);b.disabled=won||peeking
 })
 if(won){tools.innerHTML='<button id="again">Play again</button><button id="reward">Open the finished artwork ↗</button>';el('#again').onclick=puzzle;el('#reward').onclick=full}
 }
 el('#reset').onclick=puzzle
 el('#peek').onclick=e=>{peeking=!peeking;e.target.textContent=peeking?'Back to puzzle':'Show reference';el('#hint').disabled=peeking;draw()}
 el('#hint').onclick=()=>{let i=order.findIndex((v,i)=>v!==i);if(i!==-1)swap(i,order.indexOf(i))}
 draw()
}
el('#puzzle').onclick=puzzle
if(location.hash==='#puzzle')puzzle()
