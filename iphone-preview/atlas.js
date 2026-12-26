// Reference design shared by the Chromebook preview and the bundled iPhone interface.
const atlasAsset = (name, alt = '', cls = '') => `<img src="assets/atlas/${name}.jpg" alt="${alt}" class="${cls}">`;
const atlasButton = (action, label, contents, cls = '') => `<button data-atlas="${action}" aria-label="${label}" class="${cls}">${contents}</button>`;
const tabs = ['Home','Journeys','Passport','Medals'];
let passportMode = 'map';
const rewardReceipts = new Map();
const earnedMedalGoals=()=>medalGoals.filter(goal=>medalEarned(goal));
const rewardReceiptKey=()=> 'earth-odometer.home-rewards.v2.'+dataMode;
function acknowledgedRewardTitles(){
 const key=rewardReceiptKey();
 if(rewardReceipts.has(key))return rewardReceipts.get(key);
 let titles=[];
 try{titles=JSON.parse(localStorage.getItem(key)||'[]')}catch{}
 if(!Array.isArray(titles)||!titles.length){
  let legacy=0;
  try{legacy=Number(localStorage.getItem('earth-odometer.home-rewards.'+dataMode))||0}catch{}
  titles=medalGoals.filter(goal=>!goal.restored && goal.target<=legacy && medalEarned(goal)).map(goal=>goal.title);
 }
 titles=titles.map(title=>title==='Ultramarathon'?'50K Endurance':title);
 const seen=new Set(titles);rewardReceipts.set(key,seen);return seen;
}
const pendingRewardGoals=()=>earnedMedalGoals().filter(goal=>!acknowledgedRewardTitles().has(goal.title));
function latestRewardNotice(dismiss = false){
 const earned=earnedMedalGoals();
 if(!earned.length)return false;
 if(dismiss){
  const key=rewardReceiptKey(),seen=new Set(earned.map(goal=>goal.title));
  rewardReceipts.set(key,seen);
  try{localStorage.setItem(key,JSON.stringify([...seen]))}catch{}
  return false;
 }
 return pendingRewardGoals().length>0;
}
miles = 0;
const brandHeader = () => `<div class="brand-lockup"><img src="assets/brand.png" alt="Earth Odometer globe and odometer logo"><span>Earth Odometer</span></div>`;
const mark = () => brandHeader();
const line = (value, max) => `<progress value="${value}" max="${max}" aria-label="Distance progress"></progress>`;
const caps = text => `<small class="caps">${text}</small>`;

// New destinations inherit the same postcard, map, and perforated stamp treatment.
const destinations = {
 ...extraJourneys,
 boston: {name:'Virtual Boston Marathon',region:'Boston, Massachusetts, USA',art:'atlas/boston',thumb:'atlas/harbor',stamp:'atlas/stamp',map:'atlas/boston-map',miles:26.2,start:26.2,chapter:'Massachusetts State House',chapterArt:'atlas/chapter'},
 route66: {name:'Route 66',region:'Chicago to Santa Monica',art:'atlas/desert',thumb:'atlas/desert',stamp:'checkpoints/santa-monica',map:'RouteMap',miles:2448,start:842,chapter:'Oklahoma City',chapterArt:'OklahomaStamp'},
};
const placeArt=(file,alt='',cls='')=>`<img class="${cls}" src="assets/${file}.jpg" alt="${alt}">`;
const multiDayWalks = "Multi-day walks";
const journeyInterests = {
  [multiDayWalks]: [],
  "Movie Locations": [
    "savannah"
  ],
  "Music Landmarks": [],
  "Sports Landmarks": [
    "boston"
  ],
  "Roadside Americana": [
    "route66",
    "prairieroad",
    "oklahomaroad",
    "panhandleroad",
    "pacificroad"
  ],
  "Haunted Places & Local Legends": [],
  "Food Trails": [],
  "Lighthouses & Coastal Towns": [
    "monterey",
    "walkmaine",
    "drivemaine",
    "driveoregon"
  ],
  "Caves & Waterfalls": [
    "columbiagorge"
  ],
  "Space & Aviation": [],
  "Bridges & Skylines": [
    "brooklyn",
    "goldengate",
    "chicagoriver",
    "highline"
  ],
  "Seasonal Journeys": [
    "tunneltrees",
    "skylinedrive"
  ],
  "State Lines & Borders": [
    "hooverdrive",
    "hooverwalk"
  ],
  "Wild West & Gold Rush": [],
  "Volcanoes & Hot Springs": [
    "walklavo",
    "eolassen",
    "walkcrla",
    "craterdrive",
    "walkyell"
  ],
  "Dinosaurs & Fossils": [
    "walkpefo"
  ],
  "Railroads & Old Depots": [
    "highline"
  ],
  "Street Art & Murals": [],
  "Civil Rights Landmarks": [],
  "Wildlife & Refuges": [
    "cadescove"
  ],
  "Islands & Harbors": [
    "floridakeys",
    "mauidrive"
  ],
  "Architecture & Design": [
    "hooverwalk",
    "hooverdrive",
    "brooklyn",
    "chicagoriver",
    "savannah"
  ]
};
let selectedInterest = '';
function matchesInterest(key, interest = selectedInterest) {
 if (interest === multiDayWalks) return modeFor(key) === "foot" && destinations[key].miles >= 10;
 return !interest || journeyInterests[interest].includes(key) || Boolean(destinations[key].interests?.includes(interest));
}
const journeyFilterLabel = value => value || 'All journeys';
const journeyFilterButton = (kind, title, value) =>
 '<section class="journey-filter-card"><small>'+title+'</small>'+
 atlasButton('filter-'+kind,'Choose '+title.toLowerCase(),
  '<span><strong>'+journeyFilterLabel(value).replaceAll('&','&amp;')+'</strong><small>'+(value?'Tap to change or clear':'No filter selected')+'</small></span><b aria-hidden="true">›</b>',
  'journey-filter-trigger')+'</section>';
function interestPicker(entries) {
 return journeyFilterButton('interest','Browse by Interest',selectedInterest);
}
const stateNames = ["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"];
const journeyStateTags = {
  "vegas": [
    "Nevada"
  ],
  "freedom": [
    "Massachusetts"
  ],
  "centralpark": [
    "New York"
  ],
  "goldengate": [
    "California"
  ],
  "stripdrive": [
    "Nevada"
  ],
  "bostoncommon": [
    "Massachusetts"
  ],
  "northendwalk": [
    "Massachusetts"
  ],
  "landsendwalk": [
    "California"
  ],
  "whitemountainswalk": [
    "New Hampshire",
    "Maine"
  ],
  "prairieroad": [
    "Illinois",
    "Missouri",
    "Kansas",
    "Oklahoma"
  ],
  "oklahomaroad": [
    "Oklahoma"
  ],
  "panhandleroad": [
    "Oklahoma",
    "Texas",
    "New Mexico"
  ],
  "pacificroad": [
    "New Mexico",
    "Arizona",
    "California"
  ],
  "stonyman": [
    "Virginia"
  ],
  "cadescove": [
    "Tennessee"
  ],
  "skylinedrive": [
    "Virginia"
  ],
  "artistsdrive": [
    "California"
  ],
  "brycedrive": [
    "Utah"
  ],
  "archesdrive": [
    "Utah"
  ],
  "craterdrive": [
    "Oregon"
  ],
  "walkarch": [
    "Utah"
  ],
  "walkbadl": [
    "South Dakota"
  ],
  "walkbrca": [
    "Utah"
  ],
  "walkgrca": [
    "Arizona"
  ],
  "walkglac": [
    "Montana"
  ],
  "walkyell": [
    "Wyoming"
  ],
  "walkyose": [
    "California"
  ],
  "walkromo": [
    "Colorado"
  ],
  "walkacad": [
    "Maine"
  ],
  "walkzion": [
    "Utah"
  ],
  "walkjotr": [
    "California"
  ],
  "walksagu": [
    "Arizona"
  ],
  "walkgrte": [
    "Wyoming"
  ],
  "walkpefo": [
    "Arizona"
  ],
  "walkgrba": [
    "Nevada"
  ],
  "walkcany": [
    "Utah"
  ],
  "walkcrla": [
    "Oregon"
  ],
  "walklavo": [
    "California"
  ],
  "walkmora": [
    "Washington"
  ],
  "walkolym": [
    "Washington"
  ],
  "eocadillac": [
    "Maine"
  ],
  "eojenny": [
    "Wyoming"
  ],
  "eosunroad": [
    "Montana"
  ],
  "eofirehole": [
    "Wyoming"
  ],
  "eobearlake": [
    "Colorado"
  ],
  "eoglacierpoint": [
    "California"
  ],
  "eobeargulch": [
    "California"
  ],
  "eokeysview": [
    "California"
  ],
  "eodantesview": [
    "California"
  ],
  "eobadlands": [
    "South Dakota"
  ],
  "eograndview": [
    "Utah"
  ],
  "eofruita": [
    "Utah"
  ],
  "eobluemesa": [
    "Arizona"
  ],
  "eomahogany": [
    "Florida"
  ],
  "eolassen": [
    "California"
  ],
  "eomesatop": [
    "Colorado"
  ],
  "eodesertview": [
    "Arizona"
  ],
  "eochisos": [
    "Texas"
  ],
  "eohurricane": [
    "Washington"
  ],
  "eosunrise": [
    "Washington"
  ],
  "mauidrive": [
    "Hawaii"
  ],
  "missionmurals": [
    "California"
  ],
  "kilaueaiki": [
    "Hawaii"
  ],
  "waimeakalalau": [
    "Hawaii"
  ],
  "chicagostadiums": [
    "Illinois"
  ],
  "riverway": [
    "Utah"
  ],
  "virginiacityghosts": [
    "Nevada"
  ],
  "pittsburghrivers": [
    "Pennsylvania"
  ],
  "walkcapital": [
    "Virginia",
    "Washington, D.C."
  ],
  "walkchesapeake": [
    "Maryland",
    "Washington, D.C."
  ],
  "walkpa": [
    "Pennsylvania",
    "Delaware",
    "Maryland",
    "Washington, D.C."
  ],
  "smithsonianair": [
    "Virginia",
    "Washington, D.C."
  ],
  "canalharpers": [
    "Washington, D.C.",
    "Maryland",
    "West Virginia"
  ],
  "appalachian": [
    "Georgia",
    "North Carolina",
    "Tennessee",
    "Virginia",
    "West Virginia",
    "Maryland",
    "Pennsylvania",
    "New Jersey",
    "New York",
    "Connecticut",
    "Massachusetts",
    "Vermont",
    "New Hampshire",
    "Maine"
  ],
  "drivecarolina": [
    "Georgia",
    "South Carolina",
    "North Carolina"
  ],
  "walkcontinent": [
    "Massachusetts",
    "New York",
    "Pennsylvania",
    "Ohio",
    "Indiana",
    "Illinois",
    "Missouri",
    "Kansas",
    "Colorado",
    "Wyoming",
    "Utah",
    "Nevada",
    "California"
  ],
  "drivecontinent": [
    "Maryland",
    "Washington, D.C.",
    "West Virginia",
    "Ohio",
    "Indiana",
    "Illinois",
    "Missouri",
    "Kansas",
    "Colorado",
    "Utah",
    "Nevada",
    "California"
  ],
  "route66grand": [
    "Illinois",
    "Missouri",
    "Kansas",
    "Oklahoma",
    "Texas",
    "New Mexico",
    "Arizona",
    "California"
  ],
  "route66": [
    "Illinois",
    "Missouri",
    "Kansas",
    "Oklahoma",
    "Texas",
    "New Mexico",
    "Arizona",
    "California"
  ],
  "boston": [
    "Massachusetts"
  ],
  "chilkootus": ["Alaska"],
  "greatsaunter": [
    "New York"
  ],
  "battleroadgrand": [
    "Massachusetts"
  ],
  "neworleansgrand": [
    "Louisiana"
  ],
  "blueridgegrand": [
    "Virginia",
    "North Carolina"
  ],
  "highway1grand": [
    "California"
  ],
  "blackhillsgrand": [
    "South Dakota"
  ],
  "loowitloop": ["Washington"],
  "bigbonefalls": ["Kentucky","Ohio","Indiana"],
  "cumbresdepots": ["New Mexico","Colorado"],
  "rinomurals": ["Colorado"],
  "littlerockcivil": ["Arkansas"],
  "bearriverbirds": ["Utah"],
  "blockislandgreen": ["Rhode Island"],
  "wrightwisconsin": ["Wisconsin"],
  "ghostbusterswalk": ["New York"],
  "zydecobyway": ["Louisiana"],
  "delawarebayshore": ["Delaware"],
  "northbendrail": ["West Virginia"],
  "hotspringscruise": ["South Dakota"],
  "fallriverfreedom": ["South Dakota"]
};
const multiStateLabel = "Multi-state / Cross-country";
let selectedState = "";
function statesFor(key) {
 if (journeyStateTags[key]) return journeyStateTags[key];
 const route = destinations[key] || {};
 let text = [route.region, route.park].filter(Boolean).join(" ");
 const found = [];
 if (/Washington,\s*D\.?C\.?/i.test(text)) {
  found.push("Washington, D.C.");
  text = text.replace(/Washington,\s*D\.?C\.?/ig, "");
 }
 if (/West Virginia/i.test(text)) {
  found.push("West Virginia");
  text = text.replace(/West Virginia/ig, "");
 }
 for (const state of [...stateNames].sort((a,b)=>b.length-a.length)) {
  if (new RegExp("\\b"+state.replaceAll(" ","\\s+")+"\\b","i").test(text)) found.push(state);
 }
 return [...new Set(found)];
}
function matchesState(key, state = selectedState) {
 if (!state) return true;
 const tags = statesFor(key);
 if (state === multiStateLabel) return tags.length > 1;
 return tags.length === 1 && tags[0] === state;
}
function statePicker(entries) {
 const covered = new Set(stateNames.filter(state=>entries.some(([key])=>matchesState(key,state))));
 const missing = stateNames.filter(state=>!covered.has(state));
 return journeyFilterButton('state','Browse by State',selectedState)+
  '<small class="journey-filter-note">'+covered.size+' of 50 states represented'+(missing.length?' · Still open: '+missing.join(", "):' · All 50 covered')+'. Multi-state routes are kept in one section so cards are never duplicated.</small>';
}
function journeyFilterMenu(kind, entries) {
 const interest = kind==='interest';
 const values = interest ? Object.keys(journeyInterests) : [...stateNames,multiStateLabel];
 const selected = interest ? selectedInterest : selectedState;
 const matches = interest ? matchesInterest : matchesState;
 const rows = ['',...values].map(value=>{
  const count = value ? entries.filter(([key])=>matches(key,value)).length : entries.length;
  if(value && !count)return '';
  const encoded=encodeURIComponent(value);
  const label=(value||'All journeys').replaceAll('&','&amp;');
  return '<button class="journey-filter-option'+(selected===value?' selected':'')+'" data-journey-filter="'+kind+'" data-filter-value="'+encoded+'" role="option" aria-selected="'+(selected===value)+'"><span><strong>'+label+'</strong><small>'+count+' '+(count===1?'journey':'journeys')+'</small></span><b aria-hidden="true">'+(selected===value?'✓':'›')+'</b></button>';
 }).join('');
 return '<div class="journey-filter-popout"><p>Choose one '+(interest?'interest':'state')+'. Selecting it clears the other filter.</p><div class="journey-filter-options" role="listbox" aria-label="'+(interest?'Journey interests':'Journey states')+'">'+rows+'</div></div>';
}
function selectJourneyFilter(kind,value) {
 if(kind==='interest'){selectedInterest=value;selectedState='';}
 else if(kind==='state'){selectedState=value;selectedInterest='';}
 else return;
 if(typeof dialog!=='undefined'&&dialog.open)dialog.close();
 render();
}
const modes = ['foot','road'];
const modeLabel = {foot:'Walking & Running',road:'By road'};
const modeFor = key => destinations[key]?.mode || (key==='route66'?'road':'foot');
const byJourneyDistance=([,a],[,b])=>(a.miles??Infinity)-(b.miles??Infinity);
// Keep the original starter catalog stable as new routes join the atlas.
const starterJourneyKeys = [
 'vegas', 'freedom', 'centralpark', 'bostoncommon', 'northendwalk', 'landsendwalk',
 'walkmanhattan', 'stonyman', 'lanternwalk', 'teapartywalk',
 'brooklyn', 'sanantonio', 'hollywoodwalk', 'ferrischicago', 'ghostbusterswalk',
 'stripdrive', 'oklahomaroad',
 'panhandleroad', 'cadescove', 'skylinedrive', 'artistsdrive', 'redrockdrive',
 'brycedrive', 'archesdrive', 'craterdrive',
 'drivearizona', 'district12', 'gooniesastoria', 'muscleshoals', 'blueridgegrand'
];
for (const key of starterJourneyKeys) destinations[key].starter = true;
const activeRuns = {};
const bestMiles = {};
const pausedRuns = {};
let dismissedPausedNotice = '';
// Keep the same token through pauses and resumes. Late Health samples can
// advance a paused route without leaking into the current one.
let footTokens = {}, appliedHealth = {}, lastSentFootToken;
let roadTokens = {}, appliedRoad = {}, lastSentRoadToken;
function newFootToken(){
 return Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(16).padStart(8,'0')).join('');
}
function publishFootSelection(){
 if(!recordedTotals() || !window.webkit?.messageHandlers?.footJourney)return;
 const key=activeRuns.foot?.key;
 const token=key?(footTokens[key]??=newFootToken()):null;
 if(token===lastSentFootToken)return;
 lastSentFootToken=token;
 window.webkit.messageHandlers.footJourney.postMessage({token,at:Date.now()});
}
function publishRoadSelection(){
 if(!recordedTotals() || !window.webkit?.messageHandlers?.roadJourney)return;
 const key=activeRuns.road?.key;
 const token=key?(roadTokens[key]??=newFootToken()):null;
 if(token===lastSentRoadToken)return;
 lastSentRoadToken=token;
 window.webkit.messageHandlers.roadJourney.postMessage({token,at:Date.now()});
}
function routeFinished(key){return !!destinations[key]?.miles && bestMiles[key]>=destinations[key].miles;}
function recordFinish(key,extra){
 lastCompletion={key,extra};
 if(!pendingFinishes.some(f=>f.key===key))pendingFinishes.push(lastCompletion);
}
function applyDeviceMiles(mode,tokens,applied,totals){
 if(!totals)return false;
 let changed=false;
 for(const [key,token] of Object.entries(tokens)){
  const credited=applied[token]||0, miles=totals[token]||0;
  if(miles<=credited || !destinations[key]?.miles)continue;
  const delta=miles-credited;
  if(activeRuns[mode]?.key===key)activeRuns[mode].initialMiles+=delta;
  else if(Object.hasOwn(pausedRuns,key)){
   pausedRuns[key]=Math.min(destinations[key].miles,pausedRuns[key]+delta);
   bestMiles[key]=Math.max(bestMiles[key]||0,pausedRuns[key]);
   if(routeFinished(key)){delete pausedRuns[key];recordFinish(key,0); }
  }
  applied[token]=miles;changed=true;
 }
 return changed;
}
let previewTotals = {foot:0,road:0};
const journeyStorageKey='earth-odometer.journeys.v1';
let journeyStorageAvailable=true;
function modeTotal(mode){
 const native=recordedTotals();
 if(mode==='road' && Number.isFinite(native?.roadLifetime))return native.roadLifetime-(native.watchRoad||0);
 if(mode==='foot' && Number.isFinite(native?.footLifetime))return native.footLifetime-(native.healthFoot||0);
 return native ? native[mode+'Lifetime'] : previewTotals[mode];
}
function resetJourneyDemo(){
 for(const key of Object.keys(bestMiles))delete bestMiles[key];
 for(const key of Object.keys(pausedRuns))delete pausedRuns[key];
 delete activeRuns.foot;
 previewTotals={foot:26.2,road:1221.8};
 activeRuns.road={key:'route66',baseline:previewTotals.road,initialMiles:842};
 Object.assign(bestMiles,{boston:26.2,route66:842});
}
function journeyMiles(d){
 const key=Object.keys(destinations).find(k=>destinations[k]===d),mode=modeFor(key),run=activeRuns[mode];
 if(run?.key!==key)return pausedRuns[key]??bestMiles[key]??0;
 const gain=Math.max(0,(modeTotal(mode)??run.baseline)-run.baseline);
 const raw=run.initialMiles+gain;
 return Math.min(d.miles,Math.round(raw*1e9)/1e9);
}
function updateJourneyProgress(){
 const device=recordedTotals();
 let changed=applyDeviceMiles("foot",footTokens,appliedHealth,device?.healthJourneys);
 if(applyDeviceMiles("road",roadTokens,appliedRoad,device?.roadJourneys))changed=true;
 for(const [mode,run] of Object.entries(activeRuns)){
  const total=modeTotal(mode);
  if(!Number.isFinite(total))continue;
  if(run.baseline==null){run.baseline=total;changed=true;}
  const value=journeyMiles(destinations[run.key]);
  if(value>(bestMiles[run.key]||0)){bestMiles[run.key]=value;changed=true;}
  if(value>=destinations[run.key].miles){
   recordFinish(run.key,Math.max(0,run.initialMiles+total-run.baseline-value));
   delete activeRuns[mode];changed=true;
  }
 }
 if(recordedTotals() && activeRuns.foot && !footTokens[activeRuns.foot.key])changed=true;
 publishRoadSelection();publishFootSelection();
 return changed;
}
function activateJourney(key,initialMiles){
 const mode=modeFor(key);
 if(mode==='road' && recordedTotals() && !Object.hasOwn(pausedRuns,key)){
  if(roadTokens[key])delete appliedRoad[roadTokens[key]];
  roadTokens[key]=newFootToken();
 }
 if(mode==='foot' && recordedTotals() && !Object.hasOwn(pausedRuns,key)){
  if(footTokens[key])delete appliedHealth[footTokens[key]];
  footTokens[key]=newFootToken();
 }
 activeRuns[mode]={key,baseline:modeTotal(mode)??null,initialMiles};
 bestMiles[key]??=0;delete pausedRuns[key];
 publishRoadSelection();publishFootSelection();saveJourneyState();return true;
}
function startJourney(key){
 if(routeFinished(key)||activeRuns[modeFor(key)]||!destinations[key]?.miles||Object.hasOwn(pausedRuns,key)||!canTravel(key))return false;
 return activateJourney(key,0);
}
function saveJourneyState(){
 try{
  const snapshot=JSON.stringify({version:2,startExperienceVersion:2,miles,activeRuns,previewTotals,bestMiles,pausedRuns,dismissedPausedNotice,footTokens,appliedHealth,roadTokens,appliedRoad,dataMode,lastCompletion,pendingFinishes});
  if(recordedTotals())localStorage.setItem(journeyStorageKey+'.recorded',snapshot);
  localStorage.setItem(journeyStorageKey,snapshot);
 }
 catch{journeyStorageAvailable=false;}
}
function restoreJourneyState(storageKey=journeyStorageKey){
 try{
  const state=JSON.parse(localStorage.getItem(storageKey)||'null');
  if(!state||![1,2].includes(state.version)||(state.startExperienceVersion!==2&&state.dataMode!=='fresh'))return;
  miles=state.miles;dataMode=state.dataMode==='fresh'?'fresh':'sample';
  previewTotals=state.previewTotals||{foot:0,road:miles};
  for(const table of [activeRuns,bestMiles,pausedRuns])for(const key of Object.keys(table))delete table[key];
  roadTokens=state.roadTokens||{};appliedRoad=state.appliedRoad||{};
  footTokens=state.footTokens||{};appliedHealth=state.appliedHealth||{};
  Object.assign(bestMiles,state.bestMiles||{});Object.assign(pausedRuns,state.pausedRuns||{});
  let cleaned=false;
  for(const table of [bestMiles,pausedRuns]){
   for(const key of Object.keys(table))if(!destinations[key]?.miles){delete table[key];cleaned=true;}
  }
  for(const [tokens,applied] of [[roadTokens,appliedRoad],[footTokens,appliedHealth]]){
   for(const [key,token] of Object.entries(tokens))if(!destinations[key]?.miles){
    delete applied[token];delete tokens[key];cleaned=true;
   }
  }
  for(const mode of modes){
   const run=state.activeRuns?.[mode];
   if(run&&!destinations[run.key])cleaned=true;
   else if(run&&destinations[run.key]?.miles&&modeFor(run.key)===mode)activeRuns[mode]=run;
  }
  const old=state.activeRun;
  if(state.version===1&&old&&destinations[old.key]?.miles){
   const mode=modeFor(old.key);
   activeRuns[mode]={key:old.key,baseline:modeTotal(mode)??null,initialMiles:Math.min(destinations[old.key].miles,old.initialMiles+Math.max(0,miles-old.odometerAtStart))};
  }
  for(const key of Object.keys(pausedRuns))if(routeFinished(key))delete pausedRuns[key];
  for(const mode of modes)if(routeFinished(activeRuns[mode]?.key))delete activeRuns[mode];
  dismissedPausedNotice=state.dismissedPausedNotice||'';
  lastCompletion=destinations[state.lastCompletion?.key]?.miles?state.lastCompletion:null;
  pendingFinishes=(state.pendingFinishes||[]).filter(f=>routeFinished(f.key));
  const progressChanged=updateJourneyProgress();
  if(cleaned||progressChanged)saveJourneyState();
 }catch{journeyStorageAvailable=false;}
}
function pauseJourney(mode){
 updateJourneyProgress();
 const run=activeRuns[mode];if(!run)return false;
 dismissedPausedNotice='';
 pausedRuns[run.key]=journeyMiles(destinations[run.key]);delete activeRuns[mode];publishRoadSelection();publishFootSelection();
 saveJourneyState();return true;
}
function resumeJourney(key){
 if(routeFinished(key)||activeRuns[modeFor(key)]||!Object.hasOwn(pausedRuns,key)||!canTravel(key))return false;
 return activateJourney(key,pausedRuns[key]);
}
function switchJourney(key){
 const mode=modeFor(key);
 if(routeFinished(key)||!destinations[key]?.miles||activeRuns[mode]?.key===key||!canTravel(key))return false;
 if(activeRuns[mode])pauseJourney(mode);
 return Object.hasOwn(pausedRuns,key)?resumeJourney(key):startJourney(key);
}
function selectionControl(key){
 const activeRun=activeRuns[modeFor(key)];
 const d=destinations[key],paused=Object.hasOwn(pausedRuns,key);
 if(routeFinished(key))return atlasButton('completed-'+key,'View finish stamp','View finish stamp','outline wide');
 if(!canTravel(key)&&activeRun?.key!==key)return '<p class="journey-sequence">Premium journey · Your earned stamps stay saved.</p><button class="pill wide" data-release="premium" data-key="'+key+'">Explore Premium</button>';
 if(!d.miles)return '<p class="journey-sequence">Coming soon · Explore the artwork and field note.</p>';
 if(activeRun?.key===key)return '<p class="journey-sequence"><b>Your active '+modeLabel[modeFor(key)].toLowerCase()+' journey</b> · Matching miles count here.</p>'+atlasButton('pause-'+modeFor(key),'Pause '+d.name,'Pause journey','outline wide')+'<p class="journey-help">Your progress and stamps stay saved. While paused, new miles count only toward your lifetime total and whichever journey is active.</p>';
 const action=paused?'resume-':'start-';
 const label=paused?'Resume journey':'Start journey';
 const saved=paused?'<p class="journey-sequence"><b>Paused at '+pausedRuns[key].toLocaleString()+' mi</b> · Resume from here.</p>':'';
 if(activeRun)return saved+'<p class="journey-sequence">'+destinations[activeRun.key].name+' is active. Switching pauses it and saves its progress.</p>'+atlasButton('switch-'+key,'Pause '+destinations[activeRun.key].name+' and '+(paused?'resume ':'start ')+d.name,'Pause current & '+(paused?'resume':'start')+' this journey','pill wide');
 return saved+atlasButton(action+key,(paused?'Resume ':'Start ')+d.name,label,'pill wide');
}
function destinationCard([key,d], context){
 const inPerson=context==='in-person';
 const completed=!inPerson&&routeFinished(key);
 const locked=!!d.miles&&!canTravel(key)&&!completed;
 const access=d.starter?'Standard':locked?'🔒 Premium':'Premium';
 const progress=activeRuns[modeFor(key)]?.key===key?'Active · ':Object.hasOwn(pausedRuns,key)?'Paused · '+pausedRuns[key].toLocaleString()+' / ':'';
 const stamp=completed?'<b class="journey-completed-stamp"><i aria-hidden="true">✓</i> Completed</b>':'';
 const activity=inPerson?(modeFor(key)==='road'?'Drive in person':'Walk in person'):modeLabel[modeFor(key)];
 const label=(inPerson?activity+' · ':'Explore ')+d.name+(completed?', completed':locked?', locked Premium journey':'');
 return atlasButton((inPerson?'in-person-':'destination-')+key,label,placeArt(d.thumb||d.art,d.name)+'<span><strong>'+d.name+'</strong>'+stamp+'<small>'+d.region+'</small><small>'+(d.miles?(inPerson?'':progress)+d.miles.toLocaleString()+' mi · '+activity+' · '+access:'Upcoming journey')+'</small></span>›','atlas-card strip'+(locked?' journey-locked':''));
}
function journeyPoster(d){
 return '<div class="journey-poster">'+placeArt(d.art,d.name+' illustrated journey')+
 (d===destinations.boston?'':'<div class="poster-label">'+caps('VIRTUAL JOURNEY')+'<strong>'+d.name+'</strong><small>'+d.region+'</small></div>')+'</div>';
}
function journeyPanel(d){
 const v=d.miles?journeyMiles(d):0;
 return journeyPoster(d)+(d.points?journeyRouteMap(d,v):d===destinations.route66?mapArt(v):d===destinations.boston&&v>=d.miles?completedBostonMap():d.map?placeArt(d.map,'Illustrated '+d.name+' route map','atlas-map'):'')+
 (d.miles?`<div class="measure">Progress　<b>${v.toLocaleString('en-US',{maximumFractionDigits:3})} / ${d.miles.toLocaleString()} mi</b><em>${(100*v/d.miles).toFixed(1)}%</em>${line(v,d.miles)}</div>`:'<section class="upcoming-story">'+caps('UPCOMING JOURNEY · FEATURED PLACE')+'<h3>'+d.spotlight+'</h3><p>'+d.intro+'</p></section>');
}
function routeItinerary(){
 const rows=stops.filter(s=>!s.completed&&!s.journey).map(s=>`<li><span>${s.city}</span><b>${s.mile.toLocaleString()} mi</b></li>`).join('');
 return '<details class="route-itinerary"><summary>Route 66 checkpoints</summary><small>Virtual miles from Chicago</small><ol>'+rows+'</ol></details>';
}
async function previewInPersonRoute(key){
 const route=destinations[key];
 const action=modeFor(key)==='road'?'drive':'walk';
 open(route.name,'<div class="atlas" data-route-preview="'+key+'"><p>Loading route map…</p></div>');
 const target=document.querySelector('[data-route-preview="'+key+'"]');
 try {
  const response=await fetch('in-person/'+key+'.json');
  if(!response.ok)throw new Error('map');
  const path=await response.json();
  let south=90,north=-90,west=180,east=-180;
  for(const [lat,lon] of path){
   south=Math.min(south,lat);north=Math.max(north,lat);
   west=Math.min(west,lon);east=Math.max(east,lon);
  }
  const aspect=Math.cos((north+south)*Math.PI/360);
  const scale=Math.min(300/Math.max((east-west)*aspect,0.00001),180/Math.max(north-south,0.00001));
  const xy=([y,x])=>[10+(x-west)*aspect*scale,10+(north-y)*scale].map(n=>n.toFixed(1));
  const points=path.map(p=>xy(p).join(',')).join(' ');
  const [sx,sy]=xy(path[0]),[fx,fy]=xy(path[path.length-1]);
  target.innerHTML='<svg role="img" aria-label="Mapped route with start and finish" viewBox="0 0 320 200"><polyline fill="none" stroke="#28554e" stroke-width="2" points="'+points+'"/><circle cx="'+sx+'" cy="'+sy+'" r="5" fill="#19765c"/><circle cx="'+fx+'" cy="'+fy+'" r="3" fill="#a74a29"/></svg><p>Green marks the start. Rust marks the finish.</p>';
 } catch {
  target.textContent='The route map could not be loaded.';
 }
 target.insertAdjacentHTML('beforeend',(route.parkURL?'<p><a href="'+route.parkURL+'" target="_blank" rel="noopener">Park information and alerts</a></p>':'')+'<p>On iPhone, choose Directions to start for driving directions, then '+action+' this route in person to record your trip and earn its dated stamp. During the outing or from its Passport stamp afterward, use Add photo to take or choose a picture. Tap Share photo to choose where it goes. Remove photo deletes only the app’s saved copy, after confirmation, without changing your stamp or original photo.</p><a href="guide.html#in-person">In-person journey guide</a> · <a href="in-person/SOURCES.md">Map credits</a>');
}
function inPersonJourneyAction(key){
 if(!destinations[key]?.miles)return '';
 const label=modeFor(key)==='road'?'Drive this route in person':'Walk this route in person';
 return atlasButton('in-person-'+key,label,label,'pill wide');
}
function journeyGroup(id, label, count, content, expanded=false){
 return '<details class="journey-group" data-journey-group="'+id+'"'+(expanded?' open':'')+'><summary>'+label+' <span class="group-count">('+count+')</span></summary>'+content+'</details>';
}
function inPersonJourneySection(){
 const routes=Object.entries(destinations).filter(([key,route])=>route.miles>0&&!route.archived&&matchesInterest(key)&&matchesState(key)).sort(byJourneyDistance);
 const groups=modes.map(mode=>{
  const matching=routes.filter(([key])=>modeFor(key)===mode);
  if(!matching.length)return "";
  const links=matching.map(entry=>destinationCard(entry,'in-person')).join('');
  return journeyGroup('in-person-'+mode,mode==='foot'?'Walking &amp; Running':'Driving',matching.length,links);
 }).join('');
 return journeyGroup('in-person','In-person journeys',routes.length,groups);
}
function destinationDetail(key){
 const d=destinations[key];
 open(d.name,'<div class="atlas destination-detail">'+contextShare('journey-'+key,'Share journey')+journeyPanel(d)+(d.intro&&d.miles?'<p>'+d.intro+'</p>':'')+(key==='route66'?routeItinerary():'')+(d.note?journeyFieldNote(d):fieldNote(key==='boston'?'Boston':key==='route66'?'Chicago':d.spotlight))+selectionControl(key)+inPersonJourneyAction(key)+journeyGuide(key)+'<div class="field-heading"><h3>'+(d.miles?'Journey stamp':'Stamp preview')+'</h3>'+inkMark(d.miles&&bestMiles[key]>=d.miles?'Completed':'')+'</div><div class="journey-imprint">'+passportImprint(d.name,'assets/'+d.stamp+'.jpg')+'</div>'+
 (key==='boston'?'<p>Your passport keeps the stamp from your first finish, after you choose another journey.</p>':'')+destinationIllustration(key)+'</div>');
}

function pausedJourneyEntries(){
 return Object.entries(destinations).filter(([key,route])=>route.miles && Object.hasOwn(pausedRuns,key) &&
  activeRuns[modeFor(key)]?.key!==key && !routeFinished(key)).sort(byJourneyDistance);
}
function pausedJourneyBanner(){
 if(modes.some(mode=>activeRuns[mode]))return '';
 const keys=pausedJourneyEntries().map(([key])=>key);
 if(!keys.length||dismissedPausedNotice===keys.join(','))return '';
 const one=keys.length===1,key=keys[0],name=destinations[key].name;
 const title=one?'Saved journey: '+name:keys.length+' journeys are paused';
 const saved=one?distanceText(pausedRuns[key])+' saved.':'Your progress and earned stamps are saved.';
 const message='Your lifetime total continues to include all recorded miles.';
 const action=one&&!activeRuns[modeFor(key)]&&canTravel(key)?atlasButton('resume-'+key,'Resume '+name,'Resume journey','outline'):atlasButton('paused-list','View paused journeys','View paused journeys','outline');
 return '<aside class="paused-banner" aria-label="Paused journey notice" style="position:relative;padding-right:3.25rem"><button type="button" data-atlas="dismiss-paused" aria-label="Dismiss paused journey notice" style="position:absolute;right:2px;top:2px;width:44px;height:44px;display:grid;place-items:center;padding:0;border:0;background:transparent;color:inherit;font-size:1.5rem;line-height:1"><span aria-hidden="true">×</span></button><strong>'+title+'</strong><p>'+saved+' '+message+'</p>'+action+'</aside>';
}

function earthLapProgress(total=lifetimeMiles()){
 const distance=24901,completed=Math.floor(total/distance),current=total%distance;
 return {completed,current,remaining:Math.ceil(distance-current),percent:Math.floor(current/distance*100),label:completed?'next':'first'};
}
function earthLapRemaining(p){return p.remaining.toLocaleString()+' miles to your '+p.label+' Earth lap';}
function journeyChoices(){
 const cards=modes.map(mode=>{
  const run=activeRuns[mode];
  const label=modeLabel[mode];
  if(!run){
   const prompt=mode==='foot'?'Choose a walking or running journey':'Choose a driving journey';
   return atlasButton('choose-'+mode,prompt,caps(label)+'<strong>'+prompt+'　›</strong>','atlas-card active');
  }
  const route=destinations[run.key];
  const progress=journeyMiles(route);
  return atlasButton('destination-'+run.key,'Open '+route.name,caps(label)+'<strong>'+route.name+'</strong><b>'+distanceText(progress)+' of '+distanceText(route.miles)+'</b>'+line(progress,route.miles),'atlas-card active');
 }).join('');
 const hint=modes.some(mode=>activeRuns[mode])?'':'<p class="subtitle">Choose either journey or both. With tracking enabled, your walks, runs, and drives count automatically.</p>';
 return hint+'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,19rem),1fr));gap:.5rem">'+cards+'</div>';
}
function movementStreakSummary(){
 const native=recordedTotals()?.footStreak;
 if(native)return {
  current:Math.max(0,Number(native.current)||0),
  longest:Math.max(0,Number(native.longest)||0),
  todayMiles:Math.max(0,Number(native.todayMiles)||0),
  goalMiles:Math.max(0.01,Number(native.goalMiles)||1)
 };
 if(dataMode==='sample')return {current:6,longest:14,todayMiles:1.4,goalMiles:1};
 return {current:0,longest:0,todayMiles:0,goalMiles:1};
}
function movementStreakCard(){
 const streak=movementStreakSummary(),complete=streak.todayMiles>=streak.goalMiles;
 const progress=displayNumber(streak.todayMiles)+' / '+distanceText(streak.goalMiles);
 const remaining=Math.max(0,streak.goalMiles-streak.todayMiles);
 const status=complete?'Today’s mile is complete':distanceText(remaining)+' to keep it going';
 return `<div class="pair streak-row"><button class="movement-streak" data-atlas="streak">
  ${inkIcon('calendar')}<span>Movement streak<b>${streak.current} ${streak.current===1?'day':'days'}</b><small>Walking + running today · ${progress}</small><small>${status}</small></span>
 </button></div>`;
}
function movementStreakDetail(){
 const streak=movementStreakSummary(),complete=streak.todayMiles>=streak.goalMiles;
 const remaining=Math.max(0,streak.goalMiles-streak.todayMiles);
 const today=complete?'You reached today’s one-mile goal.':distanceText(remaining)+' remains before local midnight to keep the streak going.';
 open('Movement streak',`<div class="streak-detail"><span class="streak-seal"><b>${streak.current}</b><small>${streak.current===1?'DAY':'DAYS'}</small></span><h3>${streak.current?streak.current+(streak.current===1?' consecutive day':' consecutive days'):'Your next streak starts today'}</h3><p>${today}</p>${contextShare("streak","Share movement streak")}<div class="streak-facts"><span><small>Today</small><strong>${distanceText(streak.todayMiles)} / ${distanceText(streak.goalMiles)}</strong></span><span><small>Longest</small><strong>${streak.longest} ${streak.longest===1?'day':'days'}</strong></span></div>${line(Math.min(streak.todayMiles,streak.goalMiles),streak.goalMiles)}<p class="muted">A day qualifies when your corrected Walking and Running total reaches at least one mile. Driving, cycling and other travel never count. If yesterday qualified, the streak stays active while you work toward today’s mile.</p></div>`);
}
function firstMileCaption(today=new Date()){
 const sample=dataMode==='sample';
 const day=sample?'2026-01-01':recordedTotals()?.firstMileDate;
 if(!day)return '';
 const date=new Date(day+'T12:00:00');
 if(!Number.isFinite(date.getTime()))return '';
 // Compare local calendar dates across daylight-saving changes.
 const calendarDay=d=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
 const days=calendarDay(today)-calendarDay(date)+1;
 if(days<1)return '';
 const formatted=date.toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'});
 return (sample?'Sample first mile':'First mile recorded')+' · '+formatted+' · '+days.toLocaleString()+(days===1?' day':' days');
}

let firstMileMidnightTimer;
function refreshFirstMileCaption(){
 clearTimeout(firstMileMidnightTimer);
 if(document.hidden)return;
 const caption=document.getElementById('first-mile-caption');
 if(caption)caption.textContent=firstMileCaption();
 const now=new Date();
 const midnight=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
 firstMileMidnightTimer=setTimeout(refreshFirstMileCaption,midnight-now+50);
}
document.addEventListener('visibilitychange',refreshFirstMileCaption);
window.addEventListener('pageshow',refreshFirstMileCaption);
function atlasHome(){
 const miles=lifetimeMiles();
 const lap=earthLapProgress();
 const firstMile=firstMileCaption();

 const rollers=String(Math.floor(preferences.units==='km'?miles*1.609344:miles)).padStart(7,'0').split('').map(d=>`<b>${d}</b>`).join('');
 return brandHeader()+trackingStatus()+
 `<div class="card-actions home-share">${atlasButton('share','Share lifetime miles',inkIcon('share')+' Share my miles','context-share')}</div>
 <p class="odometer-label">LIFETIME ${preferences.units==='km'?'KILOMETERS':'MILES'}</p><div class="counter" aria-label="Lifetime odometer ${miles} miles"><div>${rollers}</div></div>
 ${firstMile?`<p id="first-mile-caption" style="text-align:center;color:#45645d;margin:8px 0;font-size:13px">${firstMile}</p>`:''}
 <div class="pair"><button data-atlas="today-modes">${inkIcon('sunrise')}<span>Today<b>${todayMiles().toLocaleString(undefined,{maximumFractionDigits:2})} mi</b><small>See breakdown</small></span></button><button data-atlas="year-modes">${inkIcon('calendar')}<span>This Year<b>${yearMiles().toLocaleString(undefined,{maximumFractionDigits:2})} mi</b><small>See breakdown</small></span></button></div>
 ${movementStreakCard()}
 ${widgetDiscoveryTip()}
 <button class="earth-link" data-atlas="earth" aria-label="Earth lap progress"><span class="orb">${atlasAsset('globe','Teal globe with orbital ring')}<span class="earth-lap-total">Earth laps<b>${(miles/24901).toFixed(2)}</b><small>View progress　›</small></span></span><span class="earth-lap-remaining">${earthLapRemaining(lap)}</span><progress value="${lap.current}" max="24901" aria-label="Progress toward your ${lap.label} Earth lap"></progress></button>`+
 pausedJourneyBanner()+
 (miles===0?'<div class="empty-note"><strong>A lifetime of miles starts here.</strong><p>Choose a Standard journey to start collecting stamps. Your first medal unlocks at 1 mile.</p></div>':'')+
 journeyChoices()+
 (latestRewardNotice()?`<div class="reward atlas-card"><span aria-hidden="true">✦</span><div>In your medal case<strong>Your latest medals</strong>${atlasButton('rewards','View rewards','View rewards','pill')} ${atlasButton('later','Dismiss','Dismiss','outline')}</div></div>`:'')+
 `<small class="sample-caption">Design preview · ${dataMode==='fresh'?'Fresh start':'Sample travel data'}</small>`;
}
function routeCheckpoint(){
 const current=journeyMiles(destinations.route66);
 return stops.find(s=>!s.completed&&!s.journey && s.mile>current)||stops.find(s=>s.finish&&!s.journey);
}
function activeCheckpoint(activeRun){
 if(!activeRun)return null;
 const value=journeyMiles(destinations[activeRun.key]);
 return stops.find(s=>!s.completed&&(s.journey||'route66')===activeRun.key&&s.mile>value);
}
const historyJourneys = new Set(['freedom','bostoncommon','northendwalk','route66','prairieroad','oklahomaroad','panhandleroad','pacificroad']);
function journeyCollection(key, route){
 return route.collection || (historyJourneys.has(key) ? 'History' : 'American Classics');
}
function journeyGroupControls(){
 return '<div class="journey-group-controls">'+atlasButton('expand-groups','Expand all journey groups','Expand all','pill')+atlasButton('collapse-groups','Collapse all journey groups','Collapse all','pill')+'</div>';
}
function catalogSection(entries, starter){
 const available=entries.filter(([,route])=>Boolean(route.starter)===starter);
 if(!available.length)return '';
 const cards=list=>list.map(([key,route])=>'<div data-catalog-mode="'+modeFor(key)+'">'+destinationCard([key,route])+'</div>').join('');
 const title=starter?'Standard journeys':'Premium journeys';
 const tier=starter?'free':'premium';
 const groups=['Landmarks','National Parks','History','American Classics'].map(name=>{
  const group=available.filter(([key,route])=>journeyCollection(key,route)===name);
  return group.length?journeyGroup(tier+'-'+name,name,group.length,cards(group)):'';
 }).join('');
 return journeyGroup(tier,title,available.length,groups,true);
}
function atlasJourneys(){
 const current=modes.map(mode=>{
  const run=activeRuns[mode];
  if(!run)return '';
  const d=destinations[run.key],stop=activeCheckpoint(run);
  return '<h2>'+modeLabel[mode]+'</h2>'+atlasButton('destination-'+run.key,'Open '+d.name,journeyPanel(d),'atlas-card scenic')+
   (stop?atlasButton('chapter-'+mode,stop.city,placeArt(stop.image,stop.city)+'<span>'+caps('NEXT CHECKPOINT')+'<strong>'+stop.city+'</strong></span>','atlas-card strip'):'')+
   atlasButton('pause-'+mode,'Pause '+d.name,'Pause journey','outline wide');
 }).join('');
 const available=Object.entries(destinations).filter(([,d])=>d.miles&&!d.archived).sort(byJourneyDistance);
 const paused=pausedJourneyEntries();
 const filtered=available.filter(([key])=>matchesInterest(key)&&matchesState(key));
 const pausedSection=paused.length?'<section><h2>Paused journeys ('+paused.length+')</h2>'+paused.map(destinationCard).join('')+'</section>':'';
 return mark()+'<h1>Journeys</h1>'+journeyChoices()+pausedSection+current+interestPicker(available)+statePicker(available)+journeyGroupControls()+catalogSection(filtered,true)+catalogSection(filtered,false)+inPersonJourneySection();
}
function completedJourneyRecords(){
 const records=Object.keys(bestMiles).map(key=>[key,destinations[key]]).filter(([key,d])=>d?.miles&&bestMiles[key]>=d.miles);
 const cards=records.map(([key,d])=>
 atlasButton('completed-'+key,'View completed '+d.name,'<div class="summary-imprint">'+passportImprint(d.name,'assets/'+d.stamp+'.jpg','JOURNEY FINISH')+'</div><span><strong>'+d.name+'</strong><small class="chip">✓　Journey completed</small><small>'+d.miles.toLocaleString()+' virtual miles</small></span>','atlas-card stamp-record')).join('');
 return records.length?journeyGroup('passport-completed','Completed journeys',records.length,cards):'';
}
function completedJourneyDetail(key){
 const d=destinations[key];
 const map=d.points?journeyRouteMap(d,d.miles):key==='boston'?completedBostonMap():completedRoute66Map();
 open(d.name+' · Completed',inPersonJourneyAction(key)+placeArt(d.art,d.name+' illustration','detail-art')+map+'<div class="field-heading"><h3>'+d.name+'</h3>'+inkMark('Completed')+'</div>'+contextShare('finish-'+key,'Share completed journey')+'<p>'+d.miles.toLocaleString()+' virtual miles completed. This finish stays in your passport.</p>'+journeyGuide(key)+destinationIllustration(key));
}
function earnedStampCount(){return stops.filter(stop=>stampEarned(stop,bestMiles)).length;}
function personalJourneyMap(){
 const keys=new Set([...Object.keys(bestMiles),...Object.keys(pausedRuns),...Object.values(activeRuns).map(run=>run.key)]);
 const places=[];
 for(const key of keys){
  if(!passportRouteStarts[key] || !destinations[key]?.miles)continue;
  const [x,y,hawaii]=passportRouteStarts[key];
  places.push({key,x,y,hawaii,complete:routeFinished(key)});
 }
 if(!places.length)return '<p class="journey-sequence">Start a journey to add its location to your map.</p>';
 const inset=places.some(p=>p.hawaii)?'<rect x="12" y="266" width="90" height="58" rx="5" fill="#edf4f1" stroke="#70958f"/><text x="55" y="318" text-anchor="middle" font-size="11">Hawaiʻi</text>':'';
 const links=places.map(({key,x,y,complete})=>`<button class="outline" data-map-progress="${journeyMiles(destinations[key])}" data-map-key="${key}" data-map-complete="${complete}" data-x="${x}" data-y="${y}" data-atlas="destination-${key}">${destinations[key].name}</button>`).join('');
 return '<section class="passport-map"><div class="passport-map-frame" role="group" aria-label="Interactive map of the contiguous United States with state boundaries and journey locations"><svg viewBox="0 0 610 330" aria-hidden="true"><image href="assets/journey-map.svg" width="610" height="330"/>'+inset+'</svg><div class="passport-pins"></div></div><div class="passport-map-controls"><button class="outline" data-map-scale="0.5" aria-label="Zoom out">−</button><button class="outline" data-map-scale="2" aria-label="Zoom in">+</button><button class="outline" data-map-scale="0">Reset map</button></div><p class="passport-map-key">This vintage field-atlas view keeps the accurate state boundaries clean and readable. Green pins mark completed journeys; dark teal pins are still in progress. Pin numbers group nearby journeys.</p><details><summary>Journeys on the map ('+places.length+')</summary><div class="journey-map-legend">'+links+'</div></details></section>';

}
function markCompletedPassportPins(){
 const entries=[...main.querySelectorAll('.journey-map-legend [data-map-key]')].map(button=>({
  key:button.dataset.mapKey,x:Number(button.dataset.x),y:Number(button.dataset.y),complete:button.dataset.mapComplete==='true'
 }));
 for(const pin of main.querySelectorAll('.passport-pin')){
  const direct=(pin.dataset.mapKeys||pin.dataset.mapKey||pin.dataset.key||'').split(',').filter(Boolean);
  let related=direct.length?entries.filter(entry=>direct.includes(entry.key)):[];
  if(!related.length){
   let x=Number(pin.dataset.x),y=Number(pin.dataset.y);
   if(!Number.isFinite(x)&&pin.style.left.endsWith('%'))x=parseFloat(pin.style.left)*6.1;
   if(!Number.isFinite(y)&&pin.style.top.endsWith('%'))y=parseFloat(pin.style.top)*3.3;
   if(Number.isFinite(x)&&Number.isFinite(y))related=entries.filter(entry=>Math.hypot(entry.x-x,entry.y-y)<24);
  }
  pin.classList.toggle('is-complete',related.length>0&&related.every(entry=>entry.complete));
 }
}
function atlasPassport(){
 const map=passportMode==='map';
 const count=earnedStampCount();
 const summary='<p class="subtitle">'+count+' of '+stops.length+' stamps earned'+(dataMode==='sample'?' · Sample progress':'')+'</p>';
 return `<div class="passport-head">${mark()}${atlasAsset('compass','','compass')}<h1>Passport</h1></div>${summary}
 <div class="switch">${['map','book'].map((v,i)=>`<button data-atlas="${v}" aria-pressed="${v===passportMode}">${['Journey map','Stamp book'][i]}</button>`).join('')}</div>`+
 (window.webkit?.messageHandlers?.driveTest?atlasButton('local-stamps','In-person stamps','In-person stamps','outline wide'):'')+(map?personalJourneyMap():'')+
 (map?completedJourneyRecords()+
 (Object.values(activeRuns).map(activeRun=>'<p class="journey-sequence"><b>Active · '+destinations[activeRun.key].name+'</b><br>'+journeyMiles(destinations[activeRun.key]).toLocaleString()+' / '+destinations[activeRun.key].miles.toLocaleString()+' virtual miles</p>').join('')||'<p class="journey-sequence">Choose your next journey from Journeys.</p>')+
 atlasButton('book','View stamp book','View stamp book　›','pill wide'):
 `<iframe class="field-book" title="Journey stamp book" scrolling="no" src="passport/book.html?mi=${bestMiles.route66||0}&progress=${encodeURIComponent(JSON.stringify(bestMiles))}&active=${Object.values(activeRuns).map(run=>run.key).join(',')}&paused=${encodeURIComponent(JSON.stringify(Object.keys(pausedRuns)))}&units=${preferences.units}"></iframe>`);


}
const medalDistance = goal => goal.target.toLocaleString('en-US',{maximumFractionDigits:1});
function medalImagePath(goal){
 return 'assets/medals/'+(goal.art||goal.title.toLowerCase().replaceAll(',','').replaceAll(' ','-')+'.png')+(location.protocol==='file:'?'':'?v=flight-medals-2');
}
function medalArt(goal){
 return '<img class="specimen" src="'+medalImagePath(goal)+'" alt="'+goal.title+' medal">';
}
function medalPortrait(goal){
 const earned=medalEarned(goal);
 return '<figure class="medal-portrait">'+medalArt(goal)+'<figcaption>'+(earned?'Earned medal':'Locked milestone')+'</figcaption></figure>';
}
function earnedTile(goal){
 const distanceRule=goal.metric==='foot'?'on foot':'traveled';
 return `<button class="case-tile" data-medal="${medalGoals.indexOf(goal)}" aria-label="${goal.title}">${medalArt(goal)}<span class="nameplate"><b>${goal.title}</b><small>${medalRequirement(goal)}</small></span></button>`;
}
function milestoneShelf(title,action){
 const goal=medalGoals.find(g=>g.title===title),miles=medalMilesFor(goal),earned=medalEarned(goal);
 return `<button class="horizon-medal" ${action?`data-atlas="${action}"`:`data-medal="${medalGoals.indexOf(goal)}"`} aria-label="${title} progress">${medalArt(goal)}<span><small>${earned?'EARNED':'UPCOMING'}</small><strong>${title}</strong><span>${medalProgressLabel(goal)}</span>${goal.firstFlight?'':line(miles,goal.target)}</span></button>`;
}
function fullMedalCase(){
 const earned=earnedMedalGoals();
 open('Earned medal case',`<p class="case-intro">${earned.length} earned · Cumulative distance by medal rule</p><div class="case-grid" tabindex="0" aria-label="Scrollable earned medals">${earned.map(earnedTile).join('')}</div>`);
 requestAnimationFrame(bindMedalSwing);
}
function atlasMedals(){
 const miles=medalMiles();
 const earned=earnedMedalGoals();
 const totals=recordedTotals();
 const activity=totals?.activityMiles||{};
 const running=activity.running?.lifetime||0;
 const breakdown=(totals?.categories?Object.entries(totals.categories.lifetime||{}).map(([type,value])=>[type.toLowerCase(),value]):[['walking',Math.max(0,(totals?.footLifetime||0)-running)],['running',running],
                  ['cycling',activity.cycling?.lifetime||0],['driving',totals?.roadLifetime||0],
                  ['train',activity.train?.lifetime||0], ['flying',activity.flying?.lifetime||0], ['cruising',activity.cruising?.lifetime||0]]).filter(([,value])=>value>0);
 const mileage=totals&&breakdown.length?breakdown.map(([label,value])=>distanceText(value)+' '+label).join(' + '):
  distanceText(miles)+(!totals&&dataMode==='sample'?' · Sample progress':' total');
 return mark()+atlasAsset('laurels','Medals · Every mile counts.','laurels')+'<p class="medal-explainer">'+earned.length+' of '+medalGoals.length+' medals earned · '+mileage+'.</p>'+
 '<p class="journey-sequence"><b>Endurance Milestones:</b> 5K Endurance, 10K Endurance, Half Marathon, Marathon, 50K Endurance, 50-Mile Endurance, 100K Endurance, 100-Mile Endurance, 250-Mile Endurance, 500-Mile Endurance, 750-Mile Endurance, and 1,000-Mile Endurance use cumulative walking + running miles only. Flight Milestones use recorded flying miles only. Other medals use lifetime travel. Already-qualified medals appear automatically.</p>'+ 
 atlasButton('medal-guide','Medal guide','View illustrated medal guide','outline wide')+
 (earned.length?`<section class="collection"><div class="rail-heading"><button data-slide="-1" aria-label="Previous earned medals">‹</button><h2>Earned</h2><button data-slide="1" aria-label="Next earned medals">›</button></div>
 <div class="medal-rail" tabindex="0" aria-label="Swipe earned medals">${earned.map(earnedTile).join('')}</div>
 ${atlasButton('fullCase','View all earned medals','View all earned ('+earned.length+')　›','case-open')}</section>`:'<p class="journey-sequence">Your first medal unlocks at 1 recorded mile.</p>')+
 ` <section class="horizons"><h2>Lifetime Distance Milestones</h2>${medalGoals.filter(g=>g.metric!=='flight'&&g.metric!=='foot'&&!medalEarned(g)).map(g=>milestoneShelf(g.title,g.title==='Earth Lap'?'earth':g.title==='Moon Landing'?'moon':null)).join('')||'<p>Every lifetime distance medal earned.</p>'}</section>`+
 `<section class="horizons"><h2>Endurance Milestones</h2><p class="journey-sequence">${distanceText(footMedalMiles())} on foot · ${medalGoals.filter(g=>g.metric==='foot'&&medalEarned(g)).length} of ${medalGoals.filter(g=>g.metric==='foot').length} earned.</p>${medalGoals.filter(g=>g.metric==='foot').map(g=>milestoneShelf(g.title)).join('')}</section>`+
 `<section class="horizons"><h2>Flight Milestones</h2><p class="journey-sequence">${distanceText(flightMedalMiles())} flown · ${medalGoals.filter(g=>g.metric==='flight'&&medalEarned(g)).length} of 12 earned.</p>${medalGoals.filter(g=>g.metric==='flight').map(g=>milestoneShelf(g.title)).join('')}</section>`;
}
// Hanging medals react to the same gesture that moves their surface, then settle
// with a short damped swing. Nothing moves on its own.
let cleanUpMedalSwing=()=>{};
function bindMedalSwing(){
 cleanUpMedalSwing();
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const bindings=[];
 const attach=(scroller,axis,receiver,sensitivity)=>{
  if(!scroller||!receiver)return;
  let frame=0,lastPosition=scroller[axis],lastScroll=0,lastFrame=0,angle=0,velocity=0,target=0;
  const stop=()=>{cancelAnimationFrame(frame);frame=0;angle=0;velocity=0;target=0;receiver.style.removeProperty('--medal-swing');};
  const tick=now=>{
   if(!scroller.isConnected||!receiver.isConnected||reduced.matches){stop();return;}
   const dt=Math.min(2,Math.max(.25,(now-lastFrame)/16.667));lastFrame=now;
   const pull=now-lastScroll<110?target:0;
   velocity+=(pull-angle)*.028*dt;velocity*=Math.pow(.955,dt);
   angle=Math.max(-12,Math.min(12,angle+velocity*dt));
   receiver.style.setProperty('--medal-swing',angle.toFixed(3)+'deg');
   if(now-lastScroll<110||Math.abs(angle)>.025||Math.abs(velocity)>.025)frame=requestAnimationFrame(tick);
   else stop();
  };
  const scroll=()=>{
   const position=scroller[axis],delta=position-lastPosition;lastPosition=position;
   if(reduced.matches||Math.abs(delta)<.1)return;
   target=Math.max(-10,Math.min(10,-delta*sensitivity));lastScroll=performance.now();
   if(!frame){lastFrame=lastScroll;frame=requestAnimationFrame(tick);}
  };
  scroller.addEventListener('scroll',scroll,{passive:true});
  bindings.push({stop,remove:()=>scroller.removeEventListener('scroll',scroll)});
 };
 attach(main.querySelector('.medal-rail'),'scrollLeft',main.querySelector('.medal-rail'),.5);
 main.querySelectorAll('.horizons').forEach(section=>attach(main,'scrollTop',section,.28));
 const caseGrid=dialog.querySelector('.case-grid');
 attach(caseGrid,'scrollTop',caseGrid,.45);
 const change=()=>{if(reduced.matches)bindings.forEach(binding=>binding.stop());};
 reduced.addEventListener('change',change);
 cleanUpMedalSwing=()=>{bindings.forEach(binding=>{binding.stop();binding.remove();});reduced.removeEventListener('change',change);};
}
// Let the app own vertical scrolling so the stamp book never traps its final
// lines behind the bottom navigation. The bundled passport is same-origin.
let cleanUpFieldBookFit=()=>{};
function bindFieldBookFit(){
 cleanUpFieldBookFit();
 const book=main.querySelector('.field-book');if(!book)return;
 let observer;
 const fit=()=>{
  try{
   const page=book.contentDocument?.querySelector('.book');
   if(!page)return;
   const height=Math.ceil(page.offsetTop+page.scrollHeight+14);
   if(height>0)book.style.height=height+'px';
  }catch{ /* The fixed-height fallback remains available outside the bundled origin. */ }
 };
 const watch=()=>{
  observer?.disconnect();fit();
  const page=book.contentDocument?.querySelector('.book');
  if(page&&typeof ResizeObserver==='function'){
   observer=new ResizeObserver(fit);observer.observe(page);
  }
 };
 book.addEventListener('load',watch);
 if(book.contentDocument?.readyState==='complete')watch();
 cleanUpFieldBookFit=()=>{book.removeEventListener('load',watch);observer?.disconnect();};
}
let profileOrigin = 'Home';
const journeyGroupState = new Map();
let lastJourneyMarkup = null;
let lastJourneyUnits = null;
let lastPassportMarkup = null;
let lastPassportUnits = null;
function render(){
 const journeyMarkup = tab === 'Journeys' ? atlasJourneys() : null;
 const refreshingJourneys = journeyMarkup !== null && lastJourneyMarkup !== null;
 if (refreshingJourneys && journeyMarkup === lastJourneyMarkup && preferences.units === lastJourneyUnits) return;
 const refreshingPassport = tab === 'Passport' && main.classList.contains('passport');
 const passportMarkup = tab === 'Passport' ? atlasPassport() : null;
 // A native status refresh can arrive while the first pinch is in progress.
 if (refreshingPassport && passportMarkup === lastPassportMarkup && preferences.units === lastPassportUnits) return;
 lastPassportMarkup = passportMarkup;
 lastPassportUnits = preferences.units;
 const scrollOffset = refreshingJourneys || refreshingPassport ? main.scrollTop : 0;
 for (const group of main.querySelectorAll('[data-journey-group]')) journeyGroupState.set(group.dataset.journeyGroup,group.open);
 lastJourneyMarkup = journeyMarkup;
 lastJourneyUnits = preferences.units;
 const legacy=tab==='Profile'||tab==='History';
 nav.innerHTML=tabs.map(n=>`<button data-tab="${n}" ${tab===n?'aria-current="page"':''}>${svg(n)}<span>${n}</span></button>`).join('');
 main.className=legacy?'':'atlas '+tab.toLowerCase();
 const backTarget=tab==='History'?'Profile':profileOrigin;
 const backLabel='Back to '+backTarget;
 main.innerHTML=(legacy?atlasButton('account-back',backLabel,'<span aria-hidden="true"></span>','account-chevron'):atlasButton('profile','Open profile',svg('Profile'),'profile-access'))+(journeyMarkup ?? passportMarkup ?? ({Home:atlasHome,Passport:atlasPassport,Medals:atlasMedals,Profile:profile,History:history})[tab]());
 for (const group of main.querySelectorAll('[data-journey-group]')) {
  if (journeyGroupState.has(group.dataset.journeyGroup)) group.open=journeyGroupState.get(group.dataset.journeyGroup);
 }
 bindPassportMap();markCompletedPassportPins();requestAnimationFrame(markCompletedPassportPins);
 localizeDistances(main);
 main.scrollTop = scrollOffset;
 const tracking=document.querySelector('#tracking-demo');if(tracking)tracking.value=preferences.trackingDemo;bindMedalSwing();bindFieldBookFit();
}
icons.Medals='m8 3 4 6 4-6M7 3h10l-2 7m-6 0L7 3m5 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12m-2 11-1 3 3-1 3 1-1-3';
function go(n){dialog.close();tab=n;render()}
function bostonDetail(){open('Marathon finish stamp',completedBostonMap()+'<div class="field-heading"><h3>Virtual Boston Marathon</h3>'+inkMark('Completed')+'</div>'+contextShare('finish-boston','Share journey')+fieldNote('Boston')+'<p>You completed the 26.2-mile virtual journey on Nov 2, 2026. Your next journey began at mile zero of Route 66 in Chicago.</p>')}
document.addEventListener('click',event=>{
 const b=event.target.closest('button');if(!b)return;
 if(b.dataset.journeyFilter){
  selectJourneyFilter(b.dataset.journeyFilter,decodeURIComponent(b.dataset.filterValue||''));
  return;
 }
 const action=b.dataset.atlas||'';
 if(b.dataset.card){share(b.dataset.card);return}
 if(action==='filter-interest'||action==='filter-state'){
  const available=Object.entries(destinations).filter(([,d])=>d.miles&&!d.archived).sort(byJourneyDistance);
  const kind=action.slice(7);
  open(kind==='interest'?'Browse by Interest':'Browse by State',journeyFilterMenu(kind,available));
  return;
 }
 if(action==='expand-groups'||action==='collapse-groups'){
  const scope=b.closest('.journey-picker')||main;
  for(const group of scope.querySelectorAll('[data-journey-group]'))group.open=action==='expand-groups';
  return;
 }
 if(action==='choose-foot'||action==='choose-road'){
  const mode=action.slice(7);
  const choices=Object.entries(destinations).filter(([key,d])=>d.miles && !d.archived && modeFor(key)===mode && !routeFinished(key) && activeRuns[mode]?.key!==key).sort(byJourneyDistance);
  open(mode==='foot'?'Choose a walking or running journey':'Choose a driving journey',
   '<div class="atlas journey-picker">'+(choices.length?journeyGroupControls()+catalogSection(choices,true)+catalogSection(choices,false): '<p>You have completed every available journey of this type.</p>')+'</div>');
  return;
 }
 if(action.startsWith('pause-')){pauseJourney(action.slice(6));go('Journeys');toast('Journey paused. Your progress is saved.');return}
 if(action.startsWith('resume-')){if(resumeJourney(action.slice(7)))go('Journeys');return}
 if(action.startsWith('switch-')){if(switchJourney(action.slice(7)))go('Journeys');return}
 if(action.startsWith('start-')){if(startJourney(action.slice(6)))go('Journeys');return}
 if(action.startsWith('completed-')){completedJourneyDetail(action.slice(10));return}
 if(action.startsWith('in-person-')){
  const key=action.slice('in-person-'.length);
  if(!destinations[key]?.miles)return;
  const bridge=window.webkit?.messageHandlers?.driveTest;
  if(!bridge){
   previewInPersonRoute(key);
  } else if(canTravel(key)){
   bridge.postMessage({section:'in-person',route:key});
  } else {
   premiumInfo(key);
  }
  return;
 }
 if(action.startsWith('destination-')){destinationDetail(action.slice(12));return}
 if(action.startsWith('chapter-')){
  const activeRun=activeRuns[action.slice(8)];
  const stop=activeCheckpoint(activeRun);if(!stop)return;
  const d=destinations[activeRun.key],remaining=Math.max(0,stop.mile-journeyMiles(d));
  open(stop.city,placeArt(stop.image,stop.city+' virtual journey illustration','detail-art')+'<h3>'+stop.city+'</h3><p>'+d.name+' · Mile '+stop.mile.toLocaleString()+' · '+remaining.toLocaleString()+' mi to go</p>'+(d.note?journeyFieldNote(d):fieldNote(stop.city)));
  return;
 }
 if(b.dataset.slide){const rail=main.querySelector('.medal-rail');rail.scrollBy({left:Number(b.dataset.slide)*rail.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return}
 if(action==='fullCase'){fullMedalCase();return}
 if(action==='backToCase'){fullMedalCase();return}
 if(b.dataset.medal!==undefined){const goal=medalGoals[Number(b.dataset.medal)],miles=medalMilesFor(goal),onFoot=goal.metric==='foot';open(goal.title,medalPortrait(goal)+contextShare('medal-'+medalGoals.indexOf(goal),'Share medal')+'<p>'+medalRequirement(goal)+'</p><p>'+(goal.firstFlight?'Earned on your first successfully recorded flight, regardless of distance.':goal.metric==='flight'?'Earned from cumulative recorded flying miles only, across as many flights as needed.':onFoot?'Earned from cumulative walking and running miles only. Driving, cycling, flying, and other travel do not count. It does not need to be completed in one outing and is not a verified race finish.':'Earned across all travel modes. This is a cumulative distance milestone.')+'</p>'+(!medalEarned(goal)?(goal.firstFlight?'<p>Record your first flight to unlock this medal.</p>':'<p>'+(100*medalProgress(goal)).toFixed(1)+'% complete · '+distanceText(Math.max(0,goal.target-miles))+' to go</p>'+line(miles,goal.target)):'')+(b.closest('.case-grid')?atlasButton('backToCase','Back to medal case','← Back to medal case','outline'):''));return}
 switch(b.dataset.atlas){
 case 'local-stamps':{
  window.webkit?.messageHandlers?.driveTest?.postMessage({section:'in-person',route:''});
  break;
 }
 case 'map':case 'book':passportMode=b.dataset.atlas;render();break;
 case 'dismiss-paused':
  dismissedPausedNotice=pausedJourneyEntries().map(([key])=>key).join(',');
  saveJourneyState();render();break;
 case 'paused-list':open('Paused journeys',pausedJourneyEntries().map(destinationCard).join('')||'<p>No paused journeys.</p>');break;
 case 'journeys':go('Journeys');break;
 case 'boston':destinationDetail('boston');break;
 case 'bostonStamp':bostonDetail();break;
 case 'route66':destinationDetail('route66');break;
 case 'rewards':{
  const recent=pendingRewardGoals().slice(-2);
  latestRewardNotice(true);go('Medals');
  const shelf=main.querySelector('.medal-rail');
  if(shelf)shelf.scrollLeft=shelf.scrollWidth;
  toast(recent.length?'Latest medals: '+recent.map(g=>g.title).join(' and ')+'.':'Your medals are up to date.');
  break;
 }
 case 'later':latestRewardNotice(true);render();toast('Your rewards are saved in Medals.');break;
 case 'medal-guide':open('Medal guide','<iframe title="Illustrated medal guide" src="medals-guide.html" style="width:100%;height:65vh;border:0"></iframe>');break;
 case 'earth':{const lap=earthLapProgress();open('Earth Lap',medalPortrait(medalGoals.find(g=>g.title==='Earth Lap'))+contextShare('earth','Share Earth progress')+'<h3>'+lap.percent+'% complete toward your '+lap.label+' Earth lap</h3><p>'+earthLapRemaining(lap)+'</p><p>'+lap.completed+' completed Earth '+(lap.completed===1?'lap':'laps')+' · '+lifetimeMiles().toLocaleString()+' lifetime miles</p>'+line(lap.current,24901));break;}
 case 'moon':open('Moon Landing',medalPortrait(medalGoals.find(g=>g.title==='Moon Landing'))+contextShare('medal-'+medalGoals.findIndex(g=>g.title==='Moon Landing'),'Share Moon progress')+'<h3>238,855 miles</h3><p>'+lifetimeMiles().toLocaleString()+' lifetime miles · '+(lifetimeMiles()/238855*100).toFixed(1)+'% of the way to the Moon</p>');break;
 case 'recap':recap();break;
 case 'share':share('lifetime');break;
 case 'streak':movementStreakDetail();break;
 case 'today-modes':showModes('today');break;
 case 'year-modes':showModes('year');break;
 case 'more':open('More',atlasButton('history','Travel history','Travel history','pill wide')+atlasButton('profile','Profile and demo controls','Profile & demo controls','outline wide'));break;
 case 'account-back':go(tab==='History'?'Profile':profileOrigin);break;
 case 'history':go('History');break;
 case 'profile':if(tabs.includes(tab))profileOrigin=tab;go('Profile');break;
 }
});
restoreJourneyState();
if(window.recordedMiles && dataMode==='sample')freshStart();
saveJourneyState();
render();
finishReleaseSetup();
checkMedalAwards();

window.addEventListener('message',event=>{
 const book=document.querySelector('.field-book');
 if(!book||event.source!==book.contentWindow)return;
 const passportHeight=Number(event.data?.passportHeight);
 if(Number.isFinite(passportHeight)&&passportHeight>0){
  book.style.height=Math.min(12000,Math.max(350,Math.ceil(passportHeight)+4))+'px';
  if(event.data?.passportPageChanged)requestAnimationFrame(()=>{
   const top=main.scrollTop+book.getBoundingClientRect().top-main.getBoundingClientRect().top-12;
   main.scrollTo({top:Math.max(0,top),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  });
  return;
 }
 const index=event.data?.shareStamp;
 if(!Number.isInteger(index)||!stops[index])return;
 const stop=stops[index];
 if(stampEarned(stop,bestMiles))share(stop.completed?'finish-boston':stop.finish?'finish-'+(stop.journey||'route66'):'checkpoint-'+index);
});

window.addEventListener('storage',event=>{
 if(event.key!==journeyStorageKey)return;
 restoreJourneyState();
 dialog.close();render();
});


