// Recaps use the recorded activity breakdown when the native bridge is available.
function inkIcon(name) {
 const paths = {
  share:'M12 15V3m-4 4 4-4 4 4M6 10H4v11h16V10h-2',
  sunrise:'M2 16h20M4 20h16M7 16a5 5 0 0 1 10 0M12 3v4M3 9l3 2m15-2-3 2',
  calendar:'M4 6h16v15H4zM4 10h16M8 3v5m8-5v5m-9 6h3m3 0h3m-9 3h3'
 };
 return '<svg class="ink-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>';
}
const modeLabels={Walking:'Walk',Running:'Run',Cycling:'Cycle',Driving:'Drive',Train:'Train',Flying:'Fly',Cruising:'Cruise'};
const betaTransportTracking=()=>globalThis.eoBetaTransportTracking===true;
// Existing confirmed beta trips stay visible and included in totals after installing the public app.
const supportedTransportRows=(rows,recorded=false)=>rows.filter(([label,value])=>betaTransportTracking()||!['Train','Cruise'].includes(label)||(recorded&&value>0));
function travelModes(period) {
 const year=period==='year', totals=recordedTotals();
 if(totals){
  if(totals.categories){
   const amounts=totals.categories[period]||{};
   return supportedTransportRows(Object.entries(modeLabels).map(([key,label])=>[label,amounts[key]||0]),true);
  }
  const activity=totals.activityMiles||{};
  const running=activity.running?.[period]||0;
  const cycling=activity.cycling?.[period]||0;
  const flying=activity.flying?.[period]||0;
  const train=activity.train?.[period]||0;
  const cruising=activity.cruising?.[period]||0;
  const foot=(year?totals.walkYear:totals.walkToday)||0;
  const total=year?yearMiles():todayMiles();
  return supportedTransportRows([['Walk',Math.max(0,foot-running)],['Run',running],['Cycle',cycling],
          ['Drive',Math.max(0,total-foot-cycling-flying-cruising-train)],['Train',train],['Fly',flying],['Cruise',cruising]],true);
 }
 const sample=dataMode==='sample';
 const addedFoot=previewTotals.foot-(sample?26.2:0);
 const addedRoad=previewTotals.road-(sample?1221.8:0);
 const running=previewTotals.running||0;
 const walking=(sample?(year?40:4.2):0)+addedFoot-running;
 // Keep the illustrative sample total unchanged without displaying unreleased modes.
 const driving=(sample?(year?198:19.8):0)+addedRoad+(sample&&!betaTransportTracking()?(year?30:8):0);
 return supportedTransportRows([['Walk',Math.max(0,walking)],['Run',running],['Cycle',previewTotals.cycling||0],
         ['Drive',Math.max(0,driving)],['Train',sample?(year?24:8):0],['Fly',(sample&&year?980:0)+(previewTotals.flying||0)],['Cruise',sample&&year?6:0]]);
}
function onFootMiles(period){
 return travelModes(period).filter(([label])=>label==='Walk'||label==='Run').reduce((sum,[,value])=>sum+value,0);
}
// Use local calendar components, never UTC ISO conversion, for date-only keys.
function localDayKey(date=new Date()){
 return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
}
function offsetDayKey(days,now=new Date()){
 const day=new Date(now.getFullYear(),now.getMonth(),now.getDate()+days);
 return localDayKey(day);
}
function readableDay(key){
 const [y,m,d]=key.split('-').map(Number);
 return new Date(y,m-1,d).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'});
}
function sumRecordedRange(days,from,through,today=localDayKey()){
 const amounts={};
 if(!from||!through||from>through||from>today)return amounts;
 const last=through<today?through:today;
 for(const [date,values] of Object.entries(days||{})){
  if(date<from||date>last)continue;
  for(const [mode,value] of Object.entries(values)){
   if(Object.hasOwn(modeLabels,mode)&&Number.isFinite(value)&&value>0)amounts[mode]=(amounts[mode]||0)+value;
  }
 }
 return amounts;
}
function historyDailyCategories(){
 const native=recordedTotals();
 if(native){
  if(native.dailyCategories)return native.dailyCategories;
  // Older/debug bridges provide today only. Never invent historical records.
  return {[localDayKey()]:Object.fromEntries(Object.entries(modeLabels).map(([key,label])=>[key,travelModes('today').find(([name])=>name===label)?.[1]||0]))};
 }
 const today=Object.fromEntries(Object.entries(modeLabels).map(([key,label])=>[key,travelModes('today').find(([name])=>name===label)?.[1]||0]));
 const days={[localDayKey()]:today};
 if(dataMode==='sample'){
  // Relative demonstration history, not data from the visitor's device.
  [{Walking:2,Driving:38},{Walking:2,Driving:8},{Walking:3,Driving:23},{Walking:5,Driving:29},{Walking:4,Driving:24},{Walking:2,Driving:10}].forEach((day,i)=>{days[offsetDayKey(-i-1)]=day;});
 }
 return days;
}
let distancePeriod='today',rangeFrom='',rangeThrough='';
function distanceHistoryRows(period,from,through){
 if(period==='today'||period==='year')return travelModes(period);
 const totals=sumRecordedRange(historyDailyCategories(),from,through);
 return supportedTransportRows(Object.entries(modeLabels).map(([mode,label])=>[label,totals[mode]||0]),!!recordedTotals());
}
function refreshDistanceHistory(){
 const root=document.querySelector('#distance-history');
 if(!root||!dialog.open)return;
 const today=localDayKey(),yesterday=offsetDayKey(-1);
 const from=distancePeriod==='today'?today:distancePeriod==='yesterday'?yesterday:distancePeriod==='year'?today.slice(0,4)+'-01-01':rangeFrom;
 const through=distancePeriod==='yesterday'?yesterday:distancePeriod==='range'?rangeThrough:today;
 const fromInput=root.querySelector('#history-from'),throughInput=root.querySelector('#history-through');
 if(fromInput){fromInput.max=today;throughInput.max=today;}
 const result=root.querySelector('#history-results');
 if(!from||!through||from>through||through>today){
  result.innerHTML='<p role="status" class="history-validation">Choose a valid date range ending today or earlier.</p>';return;
 }
 const rows=distanceHistoryRows(distancePeriod,from,through);
 const primary=['Walk','Run','Drive'];
 const other=rows.filter(([label])=>!primary.includes(label));
 const visible=primary.map(label=>rows.find(([name])=>name===label)).concat(other.filter(([,value])=>value>0));
 const hidden=other.filter(([,value])=>!(value>0));
 const renderRows=items=>items.map(([label,value])=>'<p class="mode-detail"><b>'+label+'</b>'+distanceText(value)+'</p>').join('');
 const total=distancePeriod==='today'?todayMiles():distancePeriod==='year'?yearMiles():rows.reduce((sum,[,value])=>sum+value,0);
 const expanded=result.querySelector('.more-activities')?.open;
 result.innerHTML='<p class="history-date">'+(from===through?readableDay(from):readableDay(from)+' – '+readableDay(through))+'</p>'+
  '<div class="history-total" aria-live="polite"><small>Total distance</small><strong>'+distanceText(total)+'</strong></div>'+
  (total===0?'<p class="muted">No distance recorded for this period.</p>':'')+
  renderRows(visible)+(hidden.length?'<details class="more-activities" '+(expanded?'open':'')+'><summary>More activities</summary>'+renderRows(hidden)+'</details>':'')+
  (recordedTotals()?'<p class="muted">Walk includes short or uncertain segments on foot. Recognized runs and miles you classify as running appear under Run.</p>':'<p class="muted">Sample travel history · No real trips are recorded in this preview.</p>')+
  (distancePeriod==='today'||distancePeriod==='year'?'<button data-card="'+distancePeriod+'" class="primary full">'+(distancePeriod==='year'?'Share yearly recap':'Share my miles')+'</button>':'');
}
// The annual card is its own report; the Today card offers only daily history.
function distancePeriodChoices(period){
 return period==='year'?[]:[['today','Today'],['yesterday','Yesterday'],['range','Date range']];
}
function showModes(period){
 distancePeriod=['today','yesterday','year','range'].includes(period)?period:'today';
 const today=localDayKey();
 if(!rangeFrom||!rangeThrough){rangeFrom=offsetDayKey(-1);rangeThrough=rangeFrom;}
 const choices=distancePeriodChoices(distancePeriod);
 const controls=choices.length?'<div class="distance-periods" role="group" aria-label="Distance period">'+
  choices.map(([key,label])=>'<button class="'+(key===distancePeriod?'pill':'outline')+'" data-distance-period="'+key+'" aria-pressed="'+(key===distancePeriod)+'">'+label+'</button>').join('')+
  '</div>':'';
 open(distancePeriod==='year'?'This Year':'Distance breakdown','<section id="distance-history">'+controls+(distancePeriod==='range'?'<div class="distance-date-fields"><label for="history-from">From<input id="history-from" type="date" max="'+today+'" value="'+rangeFrom+'"></label><label for="history-through">Through<input id="history-through" type="date" max="'+today+'" value="'+rangeThrough+'"></label></div>':'')+'<div id="history-results"></div></section>');
 const root=document.querySelector('#distance-history');
 root.querySelectorAll('[data-distance-period]').forEach(button=>button.addEventListener('click',()=>showModes(button.dataset.distancePeriod)));
 const from=root.querySelector('#history-from'),through=root.querySelector('#history-through');
 if(from){
  from.addEventListener('change',()=>{rangeFrom=from.value;if(rangeFrom&&rangeThrough&&rangeFrom>rangeThrough){rangeThrough=rangeFrom;through.value=rangeThrough;}refreshDistanceHistory();});
  through.addEventListener('change',()=>{rangeThrough=through.value;if(rangeThrough&&rangeFrom&&rangeThrough<rangeFrom){rangeFrom=rangeThrough;from.value=rangeFrom;}refreshDistanceHistory();});
 }
 refreshDistanceHistory();
}
const contextShare=(key,label)=>'<button class="context-share" data-card="'+key+'">'+inkIcon('share')+' '+label+'</button>';
const earthPercent=()=>(100*miles/24901).toLocaleString('en-US',{maximumFractionDigits:1})+'%';
function cardContent(kind) {
 const miles=lifetimeMiles();
 const unitName=preferences.units==='km'?'kilometers':'miles';
 if(kind==='lifetime')return ['LIFETIME ODOMETER','My lifetime '+unitName,displayNumber(miles),(miles/24901).toFixed(2)+' Earth laps','All modes of travel · '+preferences.units];
 if(kind==='earth')return ['EARTH LAP PROGRESS','Around the Earth',earthLapProgress().percent+'%','toward your '+earthLapProgress().label+' Earth lap',distanceText(miles)+' traveled · '+distanceText(24901)+' per lap'];
 if(kind==='streak'){
  const streak=movementStreakSummary();
  return ['MOVEMENT STREAK','Movement streak',String(streak.current),streak.current===1?'consecutive day':'consecutive days','Longest streak · '+streak.longest+' '+(streak.longest===1?'day':'days')];
 }
 if(kind.startsWith('checkpoint-')){
  const stop=stops[Number(kind.slice(11))];
  return ['VIRTUAL CHECKPOINT',stop.city,distanceText(stop.mile),stop.mile?'Checkpoint reached':'Journey started',destinations[stop.completed?'boston':stop.journey||'route66'].name+' · '+stop.state];
 }
 if(kind.startsWith('journey-')||kind.startsWith('finish-')){
  const d=destinations[kind.split('-')[1]],value=kind.startsWith('finish-')?d.miles:journeyMiles(d);
  return ['VIRTUAL JOURNEY',d.name,d.miles?distanceText(value):'Coming up',d.miles?(d.miles===value?'Journey completed':'of '+distanceText(d.miles)):d.spotlight,d.region];
 }
 if(kind.startsWith('medal-')){
  const g=medalGoals[Number(kind.slice(6))],miles=medalMilesFor(g),earned=medalEarned(g),onFoot=g.metric==='foot';
  return ['MEDAL CASE',g.title,earned?'Earned':(100*medalProgress(g)).toFixed(1)+'%',medalRequirement(g),g.firstFlight?(earned?'First recorded flight':'Record your first flight'):earned?(g.metric==='flight'?'Cumulative flying distance':onFoot?'Walking + running distance':'Lifetime travel distance'):distanceText(miles)+(g.metric==='flight'?' flown so far':onFoot?' on foot so far':' traveled so far')];
 }
 if(kind==='year')return [new Date().getFullYear()+'   /   YEAR IN REVIEW','My year in '+unitName,displayNumber(yearMiles()),(yearMiles()/24901).toFixed(2)+' Earth laps',distanceText(onFootMiles('year'))+' walking & running'];
 return ['FIELD NOTES   /   TODAY','My '+unitName+' today',displayNumber(todayMiles()),distanceText(onFootMiles('today'))+' walking & running','Walking, riding and everything between.'];
}
function recap(){share('year')}
async function loadCardArtwork(path) {
 const image = new Image();
 if (location.protocol === 'file:' && window.webkit?.messageHandlers?.share) {
  // A local script supplies image bytes without tainting the exported canvas.
  const script = document.createElement('script');
  script.src = 'card-art/' + path.slice('assets/'.length) + '.js';
  try {
   await new Promise((resolve, reject) => {
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
   });
   if (!script.artwork) throw new Error('Empty artwork');
   image.src = script.artwork;
  } finally {
   script.remove();
  }
 } else {
  image.src = path;
 }
 await image.decode();
 return image;
}
// The app export and the marketing samples share this canvas layout.
function drawTravelCard(canvas, card, art) {
 const x=canvas.getContext('2d'), h=canvas.height;
 const dark=card.layout==='counter'||card.layout==='medal'||card.layout==='streak';
 const paper='#f8f2e3', ink='#103d3d', gold='#c4a36a', fg=dark?paper:ink;
 x.save();
 x.fillStyle=dark?'#103233':paper; x.fillRect(0,0,1080,h);
 x.strokeStyle=gold; x.lineWidth=3; x.strokeRect(32,32,1016,h-64);
 function label(str,y,size,serif=false,color=fg,max=910) {
  x.font=(serif?'bold '+size+'px Georgia':'600 '+size+'px sans-serif');
  x.textAlign='center'; x.fillStyle=color; x.fillText(str,540,h*y,max);
 }
 function picture(top,bottom,cover=false) {
  const height=h*(bottom-top),width=920;
  const scale=(cover?Math.max:Math.min)(width/art.width,height/art.height);
  x.save(); x.beginPath(); x.rect(80,h*top,width,height); x.clip();
  x.drawImage(art,(1080-art.width*scale)/2,h*top+(height-art.height*scale)/2,art.width*scale,art.height*scale);
  x.restore();
 }
 function rule(y,left=75,right=1005) {
  x.strokeStyle=gold;x.lineWidth=3;x.beginPath();x.moveTo(left,h*y);x.lineTo(right,h*y);x.stroke();
 }
 function masthead(){
  label('E A R T H',.075,38,true);label('O D O M E T E R',.111,38,true);
  rule(.089,75,295);rule(.089,785,1005);
 }
 if(card.layout==='counter'){
  masthead();
  const chars=Array.from(card.value.replace(/,/g,''));
  const top=h*.165,height=h*.20,left=64,width=952;
  const brass=x.createLinearGradient(0,top,0,top+height);
  for(const [stop,color] of [[0,'#ebcb83'],[.13,'#876127'],[.52,'#573c19'],[.92,'#b2833b'],[1,'#edcd8c']])brass.addColorStop(stop,color);
  x.fillStyle=brass;x.beginPath();x.roundRect(left,top,width,height,44);x.fill();
  x.fillStyle='#161a17';x.beginPath();x.roundRect(left+27,top+20,width-54,height-40,25);x.fill();
  const unit=(width-96)/chars.length;
  chars.forEach((ch,i)=>{
   const start=left+48+i*unit, drum=x.createLinearGradient(0,top,0,top+height);
   drum.addColorStop(0,'#111611');drum.addColorStop(.35,'#484840');drum.addColorStop(.67,'#252923');drum.addColorStop(1,'#10140f');
   x.fillStyle=drum;x.fillRect(start,top+25,unit-3,height-50);
   x.font='bold '+Math.min(unit*1.36,height*.72)+'px Georgia';x.fillStyle=paper;
   x.textBaseline='middle';x.fillText(ch,start+unit/2,top+height/2,unit*.94);
  });
  x.textBaseline='alphabetic';label('Lifetime '+card.unit,.444,63,true);
  if(card.firstMile)label(card.firstMile,.482,30,false,gold);
  picture(card.firstMile ? .51 : .47,.845);rule(.86);label(card.detail,.907,44,true);
 }else if(card.layout==='streak'){
  label('E A R T H   O D O M E T E R',.082,38,true);
  label('WALKING + RUNNING',.148,29,false,gold);
  const centerY=h*.42,radius=Math.min(265,h*.19);
  const glow=x.createRadialGradient(540,centerY-radius*.35,15,540,centerY,radius);
  glow.addColorStop(0,'#2d756d');glow.addColorStop(.7,'#174b47');glow.addColorStop(1,'#0d302f');
  x.fillStyle=glow;x.beginPath();x.arc(540,centerY,radius,0,Math.PI*2);x.fill();
  x.strokeStyle=gold;x.lineWidth=8;x.stroke();
  x.strokeStyle='#f8f2e355';x.lineWidth=2;x.beginPath();x.arc(540,centerY,radius-18,0,Math.PI*2);x.stroke();
  const digitFont='bold '+Math.min(230,h*.125)+'px Georgia';
  const unitFont='600 '+Math.round(radius*.14)+'px sans-serif';
  const unit=card.value==='1'?'DAY':'DAYS';
  x.textAlign='center';x.textBaseline='alphabetic';
  x.font=digitFont;
  const digits=x.measureText(card.value);
  x.font=unitFont;
  const unitInk=x.measureText(unit);
  const gap=radius*.09;
  const blockHeight=digits.actualBoundingBoxAscent+digits.actualBoundingBoxDescent+
    gap+unitInk.actualBoundingBoxAscent+unitInk.actualBoundingBoxDescent;
  const top=centerY-blockHeight/2;
  x.font=digitFont;x.fillStyle=paper;
  x.fillText(card.value,540,top+digits.actualBoundingBoxAscent,radius*1.6);
  x.font=unitFont;x.fillStyle=gold;
  x.fillText(unit,540,top+blockHeight-unitInk.actualBoundingBoxDescent);
  label(card.status,.69,67,true);
  rule(.75,120,960);
  label(card.today,.81,35,false,paper);
  label(card.detail,.865,38,true,gold);
 }else if(card.layout==='medal'){
  label('E A R T H   O D O M E T E R',.092,38,true);
  label(card.status,.175,31,false,gold);picture(.215,.69);
  label(card.title,.78,79,true);label(card.detail,.86,39);
 }else if(card.layout==='postcard'){
  x.fillStyle=ink;x.fillRect(33,h*.022,1014,h*.167);
  label('E A R T H   O D O M E T E R',.071,34,true,paper);
  label(card.value,.153,65,true,paper);
  const isStamp=card.status.includes('STAMP')||card.status.includes('CHECKPOINT');
  picture(.197,.715,!isStamp);
  label(card.status,.757,29);label(card.title,.821,66,true);
  label(card.detail,.877,35,true);
  if(Number.isFinite(card.progress)){
   x.fillStyle='#d9d6c6';x.fillRect(92,h*.901,896,12);
   x.fillStyle=ink;x.fillRect(92,h*.901,896*Math.min(1,Math.max(0,card.progress)),12);
  }
 }else if(card.layout==='annual'){
  // A dated cover and a ruled activity ledger frame the globe in both export sizes.
  x.fillStyle=ink;x.fillRect(33,33,1014,h*.28-33);
  label('EARTH ODOMETER',.071,32,false,paper);
  label(card.title,.145,66,true,paper);
  label(card.value,.239,102,true,paper);
  rule(.28,33,1047);
  const rows=card.rows||[];
  picture(.305,rows.length ? .65 : .84);
  if(rows.length){
   const columns=2, lines=Math.ceil(rows.length/columns);
   const step=Math.min(h*.058,h*.177/lines);
   rows.forEach(([name,amount],i)=>{
    const left=i%columns?555:85, y=h*.69+Math.floor(i/columns)*step;
    x.strokeStyle=gold;x.lineWidth=2;x.beginPath();x.moveTo(left,y);x.lineTo(left+440,y);x.stroke();
    x.font='32px Georgia';x.textAlign='left';x.fillStyle=ink;
    x.fillText(name,left,y+step*.73,215);
    x.font='bold 34px Georgia';x.textAlign='right';x.fillText(amount,left+440,y+step*.73,220);
   });
  }
  rule(.884);label(card.detail,.923,38,true);
 }else{
  masthead();
  label(card.title,.19,48,true);label(card.value,.295,117,true);
  const rows=(card.rows||[]).filter(row=>parseFloat(row[1])>0);
  picture(.317,rows.length ? .73 : .825);
  const step=Math.min(.03,.12/Math.max(1,Math.ceil(rows.length/2)));
  rows.forEach((row,i)=>{
   const y=h*(.755+Math.floor(i/2)*step),left=i%2?561:93;
   x.font='30px Georgia';x.fillStyle=ink;x.textAlign='left';x.fillText(row[0],left,y,200);
   x.textAlign='right';x.fillText(row[1],left+424,y,211);
  });
  rule(.889);label(card.detail,.926,36,true);
 }
 label(card.footer,.954,24,false,dark?'#d5c39d':'#526966');
 x.restore();
}

async function share(kind='today',format='story',mode='All modes') {
 const year=kind==='year',contextual=!['today','year','lifetime'].includes(kind);
 const [eyebrow,title,value,stat,detail]=cardContent(kind);
 const rows=['today','year'].includes(kind)?travelModes(kind):null;
 const selected=rows?.find(([label])=>label===mode);
 const milesText=distanceText;
 const selector=rows?'<label class="share-mode-label">Miles to share<select id="share-mode"><option value="All modes">Full breakdown · '+value+' '+preferences.units+'</option>'+rows.map(([label,n])=>'<option value="'+label+'">'+label+' · '+milesText(n)+'</option>').join('')+'</select></label>':'';
 const medal=kind==='earth'?medalGoals.find(g=>g.title==='Earth Lap'):kind.startsWith('medal-')?medalGoals[Number(kind.slice(6))]:null;
 open(contextual?'Share '+title:year?'Share your yearly recap':'Share my miles','<div class="card-picker"><label>Size<select id="card-size"><option value="story">Story · 9:16</option><option value="feed">Feed · 4:5</option></select></label></div>'+selector+'<canvas id="mile-card" width="1080" height="'+(format==='story'?1920:1350)+'" aria-label="Earth Odometer sample mileage card"></canvas><div class="export-actions"><button class="primary" id="send-card" disabled>Share image</button><button class="outline" id="save-card" disabled>Save image</button></div><p id="export-help" role="status">Choose an app in Share, or save the image to add it to Instagram, Facebook or TikTok.</p>');
 const sizeInput=document.querySelector('#card-size');
 sizeInput.value=format;
 const modeInput=document.querySelector('#share-mode');
 if(modeInput){modeInput.value=mode;modeInput.onchange=()=>share(kind,format,modeInput.value)}
 sizeInput.onchange=()=>share(kind,sizeInput.value,mode);
 const c=document.querySelector('#mile-card');
 const journey=kind.startsWith('journey-')||kind.startsWith('finish-')?destinations[kind.split('-')[1]]:null;
 const checkpoint=kind.startsWith('checkpoint-')?stops[Number(kind.slice(11))]:null;
 const routeArt=journey&&(kind.startsWith('finish-')?journey.stamp:journey.art);
 const artPath=medal?medalImagePath(medal):kind==='lifetime'?'assets/share/odometer-map.jpg':(rows||kind==='streak')?'assets/share/globe.jpg':
  'assets/'+(checkpoint?.image||routeArt||'atlas/globe')+'.jpg';
 let art;
 try{
  art=await loadCardArtwork(artPath);
 }catch{
  if(!c.isConnected)return;
  const help=document.querySelector('#export-help');
  help.textContent='Artwork could not load. ';
  const retry=document.createElement('button');
  retry.textContent='Try again';
  retry.onclick=()=>share(kind,format,mode);
  help.append(retry);
  return;
 }
 if(!c.isConnected)return;
 const card={title,value,detail,footer:recordedTotals()?'EARTH ODOMETER  ·  RECORDED DISTANCE':'EARTH ODOMETER  ·  SAMPLE DISTANCE'};
 if(kind==='lifetime'){
  Object.assign(card,{layout:'counter',firstMile:firstMileCaption(),unit:preferences.units==='km'?'kilometers':'miles',detail:lifetimeMiles()>=24901?stat:distanceText(24901-lifetimeMiles())+' to first Earth lap'});
 }else if(kind==='streak'){
  const streak=movementStreakSummary(),complete=streak.todayMiles>=streak.goalMiles;
  Object.assign(card,{layout:'streak',status:streak.current?stat:'START YOUR STREAK',value:String(streak.current),
   today:complete?'TODAY’S MILE COMPLETE':distanceText(Math.max(0,streak.goalMiles-streak.todayMiles))+' TO TODAY’S GOAL',
   detail:'Longest streak · '+streak.longest+' '+(streak.longest===1?'day':'days'),
   footer:'EARTH ODOMETER  ·  1 MILE WALKING OR RUNNING EACH DAY'});
 }else if(medal){
  const medalProgress=medalMilesFor(medal),earned=medalEarned(medal),onFoot=medal.metric==='foot';
  Object.assign(card,{layout:'medal',title:medal.title,status:earned?'EARNED MEDAL':'MILESTONE PROGRESS',
   detail:medal.firstFlight?(earned?'First recorded flight':'Record your first flight'):earned?medalRequirement(medal):distanceText(medalProgress)+' of '+medalRequirement(medal)});
 }else if(journey||checkpoint){
  const finish=kind.startsWith('finish-'), progress=journey?.miles?(finish?1:journeyMiles(journey)/journey.miles):null;
  Object.assign(card,{layout:'postcard',status:finish?'VIRTUAL JOURNEY  ·  FINISH STAMP':eyebrow,
   value:journey&&progress!==null?(progress>=1?distanceText(journey.miles)+' completed':value+' of '+distanceText(journey.miles)):value,
   detail:progress===null?detail:Math.min(100,Math.floor(100*progress))+'% complete  ·  '+detail,progress});
 }else{
  Object.assign(card,{layout:year?'annual':'globe',title:(year?new Date().getFullYear()+' in review':'Today')+(selected?'  ·  '+mode:''),
   value:selected?milesText(selected[1]):value+' '+preferences.units,
   rows:selected?null:(year?rows.filter(([,n])=>n>0):rows).map(([name,n])=>[name,milesText(n)]),detail:selected?'Total '+(year?'this year':'today')+'  ·  '+value+' '+preferences.units:year?distanceText(lifetimeMiles())+' lifetime':distanceText(yearMiles())+' this year'});
 }
 drawTravelCard(c,card,art);
 const cardName=kind.startsWith('medal-')?medal.title+' medal share card':(rows?(year?'This year':'Today'):card.title)+' illustrated share card';
 c.setAttribute('aria-label',[cardName,card.status,card.value,card.detail,...(card.rows||[]).map(row=>row.join(' '))].filter(Boolean).join(' · '));
 const url=c.toDataURL('image/png'),fileName='earth-odometer-'+kind+(selected?'-'+mode.toLowerCase().replaceAll(' ','-'):'')+'-'+format+'.png';
 const preview = new Image();
 preview.id = 'mile-card';
 preview.alt = c.getAttribute('aria-label');
 preview.src = url;
 await preview.decode();
 if (!c.isConnected) return;
 c.replaceWith(preview);
 const bytes=Uint8Array.from(atob(url.split(',')[1]),v=>v.charCodeAt(0));
 const file=new File([bytes],fileName,{type:'image/png'});
 const help=document.querySelector('#export-help');
 const download=()=>{
  const a=document.createElement('a'),objectURL=URL.createObjectURL(file);
  a.href=objectURL;a.download=fileName;document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(objectURL),60000);
  help.textContent='Use the downloaded PNG, or press and hold the card to save it.';
 };
 const native=window.webkit?.messageHandlers?.share;
 const send=document.querySelector('#send-card');
 const save=()=>native?native.postMessage({action:'save',png:url.split(',')[1]}):download();
 document.querySelector('#save-card').onclick=save;
 const systemShare=async()=>{
  if(native){native.postMessage({action:'share',png:url.split(',')[1]});return}
  if(!navigator.canShare?.({files:[file]})){download();return}
  try{await navigator.share({files:[file]})}catch(error){if(error.name!=='AbortError')help.textContent='Sharing is unavailable here. Select Save image, then open your social app.'}
 };
 send.onclick=systemShare;
 help.textContent='Choose an app to share the card.';
 send.disabled=false;
 document.querySelector('#save-card').disabled=false;
}
