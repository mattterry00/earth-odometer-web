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

// Projected start coordinates of the bundled GPS tracks.
const passportRouteStarts={"vegas":[108.2697,178.9032],"freedom":[549.3621,103.735],"centralpark":[520.2329,122.8081],"goldengate":[34.893,158.8008],"appalachian":[418.0618,196.4806],"stripdrive":[108.2697,178.9032],"bostoncommon":[549.3621,103.735],"northendwalk":[549.429,103.6946],"landsendwalk":[34.9383,158.6366],"parkreturn":[520.4256,122.4224],"whitemountainswalk":[543.0972,82.5531],"prairieroad":[383.7557,109.4605],"oklahomaroad":[300.0899,178.2486],"panhandleroad":[284.7007,186.0805],"pacificroad":[193.495,190.987],"stonyman":[476.2405,148.8866],"cadescove":[422.2542,184.722],"skylinedrive":[477.9966,145.1189],"lanternwalk":[549.4681,103.6146],"teapartywalk":[549.4223,103.6954],"artistsdrive":[91.7,176.0409],"redrockdrive":[105.7865,178.4209],"brycedrive":[138.2927,160.3399],"archesdrive":[163.8106,148.6045],"craterdrive":[38.5693,97.0728],"walkarch":[164.6163,147.74],"walkbadl":[240.2569,86.901],"walkbrca":[138.8969,160.0106],"walkgrca":[139.1653,179.3597],"walkglac":[121.8575,27.8822],"walkyell":[156.7228,77.2869],"walkyose":[65.089,158.0096],"walkromo":[203.5429,128.256],"walkacad":[576.7994,81.1941],"walkzion":[130.5938,165.4385],"walkjotr":[98.6406,203.9697],"walksagu":[152.7396,226.0174],"walkgrte":[152.6699,87.6819],"walkpefo":[162.4374,192.7268],"walkgrba":[117.4594,143.8434],"walkcany":[161.4341,152.2781],"walkcrla":[38.5976,97.0845],"walklavo":[44.9426,126.3018],"walkmora":[44.4487,50.377],"walkolym":[20.6578,37.6629],"eocadillac":[577.6876,79.5526],"eojenny":[152.9787,86.5177],"eosunroad":[120.1138,29.7389],"eofirehole":[151.4138,76.3332],"eobearlake":[204.149,127.6093],"eoglacierpoint":[63.3506,160.0292],"eobeargulch":[48.4659,174.1431],"eokeysview":[98.367,204.099],"eodantesview":[92.9082,175.6432],"eobadlands":[240.9492,86.4952],"eograndview":[161.7978,150.4671],"eofruita":[147.3875,152.501],"eobluemesa":[162.1538,192.9417],"eomahogany":[451.8534,307.9021],"eolassen":[44.6628,126.767],"eomesatop":[175.1456,165.903],"eodesertview":[138.9442,179.3722],"eochisos":[227.4359,259.9861],"eohurricane":[25.7496,34.8158],"eosunrise":[44.6419,49.0127],"brooklyn":[519.9549,123.4539],"sanantonio":[275.1122,258.9343],"chicagoriver":[383.637,109.3611],"oldcity":[508.4992,132.6148],"floridakeys":[448.7626,315.5242],"morrobay":[51.349,187.5679],"columbiagorge":[37.5557,65.5271],"monterey":[41.001,172.6136],"tahoe":[60.5073,141.0729],"natchez":[345.9344,233.2938],"hollywoodwalk":[76.733,202.7808],"highline":[519.925,123.1264],"reflectingpool":[489.5033,145.3287],"moonwalk":[359.3628,252.5019],"rainbowrow":[460.7191,218.6922],"pikeplace":[36.5952,40.6942],"savannah":[449.0389,227.1536],"embarcadero":[36.0683,158.4535],"honkytonk":[392.2139,178.0736],"oldport":[557.4642,88.1145],"santafe":[200.6211,183.7564],"threewaters":[459.9734,126.6372],"hooverdrive":[111.6471,180.2618],"oakcreekdrive":[142.415,193.5339],"mauidrive":[37.427,293.0192,true],"palmsdrive":[94.5297,206.1011],"riverway":[164.4921,149.1197],"coquilledrive":[15.6575,94.7349],"capelights":[557.8882,88.5234],"ancientcity":[446.8779,253.2873],"gulfshore":[366.7425,248.2781],"northshore":[339.0682,50.6471],"tunneltrees":[410.1417,66.8356],"walkcontinent":[549.9031,103.942],"walkmanhattan":[519.831,123.5468],"walkchicago":[384.3521,110.8044],"walksf":[36.0683,158.4535],"walkcapital":[489.1253,147.4643],"walkmaine":[557.5071,88.1123],"walkchesapeake":[483.72,140.2675],"walkjersey":[519.5247,123.5502],"walkpa":[508.5005,132.6237],"walkhudson":[522.5172,100.1873],"drivecontinent":[509.1311,152.0027],"drivemiss":[370.977,247.2661],"driveutah":[164.4921,149.1192],"drivemaine":[557.5113,88.1092],"drivearizona":[142.415,193.5341],"driveminn":[339.0682,50.6471],"driveoregon":[16.009,92.3204],"drivecoastca":[36.0619,158.4583],"driveflorida":[446.9296,253.2849],"drivecarolina":[449.0946,227.0219],"boston":[544.82,105.2408],"route66":[383.7557,109.4605]};
// Camera coordinates use the same projection as the bundled US map.
const passportCamera={x:305,y:165,zoom:1};
let passportMapObserver;
let passportDetailLoad;
function loadPassportDetails(){
 if(!passportDetailLoad){
  passportDetailLoad=new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src='passport/map-details.js';
   script.onload=resolve;
   script.onerror=()=>{script.remove();passportDetailLoad=null;reject(new Error('Map detail unavailable'));};
   document.head.append(script);
  });
 }
 return passportDetailLoad;
}
function mapElement(tag,attributes){
 const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
 for(const [name,value] of Object.entries(attributes))node.setAttribute(name,value);
 return node;
}
function makeDetailLayer(pins){
 const layer=mapElement('g',{class:'passport-detail-layer'});
 layer.append(mapElement('rect',{x:0,y:0,width:610,height:330,fill:'#e5f0ee'}));
 const styles=[
  ['states','#e4e9dc','#fafaf5',1],
  ['lakes','#abcddb','none',0],
  ['rivers_lake_centerlines','none','#83b3c5',1],
  ['roads','none','#bcaa86',1]
 ];
 for(const [key,fill,stroke,width] of styles){
  layer.append(mapElement('path',{d:passportGeography[key],fill,stroke,'stroke-width':width,'vector-effect':'non-scaling-stroke','fill-rule':'evenodd'}));
 }
 for(const pin of pins){
  const key=pin.dataset.mapKey,points=passportPaths[key];
  if(!points)continue;
  const route=destinations[key],fraction=Math.min(1,Math.max(0,journeyMiles(route)/route.miles));
  const attrs={points,fill:'none','stroke-linecap':'round','stroke-linejoin':'round','vector-effect':'non-scaling-stroke'};
  if(fraction<1)layer.append(mapElement('polyline',{...attrs,stroke:'#617d72','stroke-width':2.5,'stroke-dasharray':'1 5'}));
  if(fraction>0){
   // Clip at the earned fraction of the mapped line, including part of its last segment.
   let earnedPoints=points;
   if(fraction<1){
    const path=points.split(' ').map(p=>p.split(',').map(Number));
    const lengths=path.slice(1).map(([x,y],i)=>Math.hypot(x-path[i][0],y-path[i][1]));
    let remaining=lengths.reduce((a,b)=>a+b,0)*fraction;
    const earned=[path[0]];
    for(let i=0;i<lengths.length;i++){
     const a=path[i],b=path[i+1],length=lengths[i];
     if(remaining>=length){earned.push(b);remaining-=length;continue;}
     earned.push(a.map((v,j)=>v+(b[j]-v)*remaining/length));break;
    }
    earnedPoints=earned.join(' ');
   }
   layer.append(mapElement('polyline',{...attrs,points:earnedPoints,stroke:'#175d50','stroke-width':3.5}));
  }
 }
 return layer;
}
function bindPassportMap(){
 passportMapObserver?.disconnect();
 const frame=main.querySelector('.passport-map-frame');
 if(!frame)return;
 const svg=frame.querySelector('svg'), layer=frame.querySelector('.passport-pins');
 const pins=[...frame.parentElement.querySelectorAll('[data-map-key]')];
 const camera=passportCamera, pointers=new Map();
 const limit=(value,min,max)=>Math.min(max,Math.max(min,value));
 let detailLayer;
 const labels=mapElement('g',{'aria-hidden':'true'});
 svg.append(labels);
 const legend=frame.parentElement.querySelector('.passport-map-key');
 const detailKey=legend.textContent;
 let loading=false;
 function prepareDetails(){
  if(loading||detailLayer)return;
  loading=true;
  loadPassportDetails().then(()=>{
   if(!frame.isConnected)return;
   detailLayer=makeDetailLayer(pins);
   svg.insertBefore(detailLayer,labels);
   legend.textContent=detailKey;
   draw();
  }).catch(()=>{
   if(!frame.isConnected)return;
   const retry=document.createElement('button');
   retry.className='outline';
   retry.textContent='Retry map detail';
   retry.onclick=()=>{prepareDetails();draw();};
   legend.replaceChildren('Map detail could not load. ',retry);
   legend.hidden=camera.zoom<2;
  }).finally(()=>{loading=false;});
 }
 function draw(){
  const width=610/camera.zoom,height=330/camera.zoom;
  camera.x=limit(camera.x,width/2,610-width/2);
  camera.y=limit(camera.y,height/2,330-height/2);
  svg.setAttribute('viewBox',[camera.x-width/2,camera.y-height/2,width,height].join(' '));
  const groups=[],sx=frame.clientWidth/width,sy=frame.clientHeight/height;
  const detailed=camera.zoom>=2;
  legend.hidden=!detailed;
  if(detailed&&!detailLayer&&loading)legend.textContent='Loading map detail…';
  if(detailLayer){
   detailLayer.style.display=detailed?'':'none';
   legend.hidden=!detailed;
   labels.replaceChildren();
   if(detailed&&sx>0){
    const used=[];
    for(const [x,y,name] of passportCities){
     const px=(x-camera.x+width/2)*sx,py=(y-camera.y+height/2)*sy;
     if(px<4||py<14||px>frame.clientWidth-name.length*6||py>frame.clientHeight-2)continue;
     const right=px+name.length*7+6;
     if(used.some(r=>Math.abs(py-r.y)<17&&px<r.right&&right>r.x))continue;
     const label=mapElement('text',{x,y,class:'passport-city','font-size':11/sx,'stroke-width':2.5/sx});
     label.textContent=name;labels.append(label);used.push({x:px,right,y:py});
    }
   }
  }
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
  tools.querySelector('[data-map-scale="2"]').disabled=camera.zoom>=4096;
  tools.querySelector('[data-map-scale="0.5"]').disabled=camera.zoom<=1;
 }
 function moveView(factor,from,to){
  const before=camera.zoom;
  camera.zoom=limit(before*factor,1,4096);
  camera.x+=610*((from.x-.5)/before-(to.x-.5)/camera.zoom);
  camera.y+=330*((from.y-.5)/before-(to.y-.5)/camera.zoom);
  draw();
 }
 const center={x:.5,y:.5};
 for(const button of frame.parentElement.querySelectorAll('[data-map-scale]')){
  button.onclick=()=>{
   const factor=Number(button.dataset.mapScale)||1/camera.zoom;
   if(camera.zoom===1 && factor>1 && pins.length===1){
    camera.x=Number(pins[0].dataset.x);
    camera.y=Number(pins[0].dataset.y);
   }
   moveView(factor,center,center);
  };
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
 prepareDetails();
 draw();
 passportMapObserver=new ResizeObserver(draw);
 passportMapObserver.observe(frame);
}
