function completedBostonMap(assetRoot='assets/'){
 return `<div class="completed-boston-map" role="img" aria-label="Completed virtual Boston Marathon, 26.2 miles. Solid route to the finish flag." style="position:relative;line-height:0;overflow:hidden;border-radius:16px">
 <img src="${assetRoot}atlas/boston-map.jpg" alt="" style="display:block;width:100%;margin:0">
 <svg viewBox="0 0 600 177" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%">
 <path d="M388 77 C412 80 435 96 458 80 C476 65 491 41 524 44" fill="none" stroke="#185654" stroke-width="6" stroke-linecap="round"/>
 <circle cx="388" cy="77" r="13" fill="#185654" stroke="#fffdf3" stroke-width="4"/>
 <path d="m382 77 4 4 8-9" fill="none" stroke="#fffdf3" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
 <circle cx="524" cy="44" r="6" fill="#185654"/>
 </svg></div>`;
}

function completedRoute66Map(assetRoot='assets/'){
 const paths=stops.filter(s=>s.approach).map(s=>'<path d="'+s.approach+'" fill="none" stroke="#00818a" stroke-width="8" stroke-linejoin="round"/>').join('');
 return `<div role="img" aria-label="Completed Route 66 from Chicago to Santa Monica" style="position:relative;line-height:0;overflow:hidden;border-radius:16px"><img src="${assetRoot}RouteMap.jpg" alt="" style="display:block;width:100%"><svg viewBox="0 0 1000 600" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%">${paths}<circle cx="715" cy="216" r="10" fill="#fffdf3" stroke="#00818a" stroke-width="5"/><circle cx="130" cy="396" r="12" fill="#00818a" stroke="#fffdf3" stroke-width="5"/><text x="155" y="435" fill="#185654" font-family="sans-serif" font-size="25" font-weight="bold" stroke="#fffdf3" stroke-width="5" paint-order="stroke">Santa Monica · Finished</text></svg></div>`;
}

// Camera coordinates use the same projection as the bundled US map.
const passportCamera={x:305,y:165,zoom:1};
let passportMapObserver;
function bindPassportMap(){
 passportMapObserver?.disconnect();
 const frame=main.querySelector('.passport-map-frame');
 if(!frame)return;
 const svg=frame.querySelector('svg'), layer=frame.querySelector('.passport-pins');
 const pins=[...frame.parentElement.querySelectorAll('[data-map-key]')];
 const camera=passportCamera, pointers=new Map();
 const limit=(value,min,max)=>Math.min(max,Math.max(min,value));
 function draw(){
  const width=610/camera.zoom,height=330/camera.zoom;
  camera.x=limit(camera.x,width/2,610-width/2);
  camera.y=limit(camera.y,height/2,330-height/2);
  svg.setAttribute('viewBox',[camera.x-width/2,camera.y-height/2,width,height].join(' '));
  const groups=[],sx=frame.clientWidth/width,sy=frame.clientHeight/height;
  for(const pin of pins){
   const x=(Number(pin.dataset.x)-camera.x+width/2)*sx,y=(Number(pin.dataset.y)-camera.y+height/2)*sy;
   const group=groups.find(g=>Math.hypot(g.x-x,g.y-y)<32);
   if(group)group.pins.push(pin);else groups.push({x,y,pins:[pin]});
  }
  layer.replaceChildren();
  for(const {x,y,pins:members} of groups){
   const pin=document.createElement('button');
   pin.className='passport-pin';
   pin.style.left=x+'px';pin.style.top=y+'px';
   pin.textContent=members.length>1?String(members.length):'●';
   pin.setAttribute('aria-label',members.length>1?members.length+' journeys here':members[0].textContent);
   pin.onclick=()=>members.length===1?members[0].click():open('Journeys at this location',members.map(item=>destinationCard([item.dataset.mapKey,destinations[item.dataset.mapKey]])).join(''));
   layer.append(pin);
  }
  const tools=frame.parentElement;
  tools.querySelector('[data-map-scale="2"]').disabled=camera.zoom>=256;
  tools.querySelector('[data-map-scale="0.5"]').disabled=camera.zoom<=1;
 }
 function moveView(factor,from,to){
  const before=camera.zoom;
  camera.zoom=limit(before*factor,1,256);
  camera.x+=610*((from.x-.5)/before-(to.x-.5)/camera.zoom);
  camera.y+=330*((from.y-.5)/before-(to.y-.5)/camera.zoom);
  draw();
 }
 const center={x:.5,y:.5};
 for(const button of frame.parentElement.querySelectorAll('[data-map-scale]')){
  button.onclick=()=>moveView(Number(button.dataset.mapScale)||1/camera.zoom,center,center);
 }
 function gesture(){
  const [a,b]=pointers.values(),rect=frame.getBoundingClientRect();
  return {x:((b?(a.x+b.x)/2:a.x)-rect.left)/rect.width,y:((b?(a.y+b.y)/2:a.y)-rect.top)/rect.height,
   distance:b?Math.hypot(b.x-a.x,b.y-a.y):0};
 }
 let moved=false;
 frame.onpointerdown=e=>{
  if(e.button!==0)return;
  if(!pointers.size)moved=false;
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size>1)moved=true;
 };
 frame.onpointermove=e=>{
  const point=pointers.get(e.pointerId);
  if(!point||(!moved&&Math.hypot(e.clientX-point.x,e.clientY-point.y)<4))return;
  moved=true;frame.setPointerCapture(e.pointerId);
  const before=gesture();point.x=e.clientX;point.y=e.clientY;
  const after=gesture();
  moveView(before.distance&&after.distance?after.distance/before.distance:1,before,after);
 };
 frame.onpointerup=frame.onpointercancel=e=>pointers.delete(e.pointerId);
 frame.onpointerleave=e=>{if(!frame.hasPointerCapture(e.pointerId))pointers.delete(e.pointerId)};
 frame.addEventListener('click',e=>{if(moved&&e.detail){e.stopPropagation();e.preventDefault()}},true);
 draw();
 passportMapObserver=new ResizeObserver(draw);
 passportMapObserver.observe(frame);
}
