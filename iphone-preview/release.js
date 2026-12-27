// Product flows for the browser preview. Native tracking and billing are not connected.
const preferenceKey='earth-odometer.preferences.v1';
let preferences={units:'mi',introSeen:false,premiumPreview:false,trackingDemo:'off',demoHealth:false,demoStepEnabled:false,demoStepInches:28,demoBadge:false,demoWidget:false,demoLifetimeWidget:false,widgetsTipSeen:false};
try{const p=JSON.parse(localStorage.getItem(preferenceKey)||'null');if(p){preferences.units=p.units==='km'?'km':'mi';preferences.introSeen=!!p.introSeen;preferences.premiumPreview=!!p.premiumPreview;preferences.demoBadge=!!p.demoBadge;preferences.demoWidget=!!p.demoWidget;preferences.demoLifetimeWidget=!!p.demoLifetimeWidget;preferences.widgetsTipSeen=!!p.widgetsTipSeen;preferences.demoHealth=!!p.demoHealth;preferences.demoStepEnabled=!!p.demoStepEnabled;preferences.demoStepInches=Number.isFinite(p.demoStepInches)&&p.demoStepInches>=4&&p.demoStepInches<=72?p.demoStepInches:28;preferences.trackingDemo=['off','permission','issue'].includes(p.trackingDemo)?p.trackingDemo:'off';}}catch{}
const nativeBilling = window.webkit?.messageHandlers?.membershipReady;
let nativePremium = null;
function hasPremium(){return nativeBilling ? nativePremium === true : preferences.premiumPreview;}
window.applyMembership = function(active){
 if(nativePremium === active)return;
 nativePremium = active;
 if(!active){
  for(const [mode,run] of Object.entries(activeRuns))if(run && !destinations[run.key]?.starter)pauseJourney(mode);
 }
 render();
};
let pendingFinishes=[];
let dataMode='fresh',lastCompletion=null,onboardingStep=0;
function savePreferences(){try{localStorage.setItem(preferenceKey,JSON.stringify(preferences))}catch{toast('Settings could not be saved in this browser.')}}
const recordedTotals=()=>dataMode==='fresh'?window.recordedMiles:null;
const lifetimeMiles=()=>recordedTotals()?.lifetime??miles;
const medalMiles=()=>Math.max(0,Number(window.recordedMiles?.lifetime ?? lifetimeMiles()) || 0);
const footMedalMiles=()=>Math.max(0,Number(window.recordedMiles?.footLifetime ?? previewTotals?.foot ?? 0) || 0);
const flightMedalMiles=()=>{const totals=recordedTotals();const raw=totals?(totals.categories?totals.categories.lifetime?.Flying:totals.activityMiles?.flying?.lifetime):previewTotals?.flying;const number=Number(raw);return Number.isFinite(number)&&number>0?number:0;};
const medalMilesFor=goal=>goal?.metric==='flight'?flightMedalMiles():goal?.metric==='foot'?footMedalMiles():medalMiles();
const medalEarned=goal=>goal.firstFlight?medalMilesFor(goal)>0:medalMilesFor(goal)>=goal.target;
const medalProgress=goal=>goal.firstFlight?(medalEarned(goal)?1:0):Math.max(0,Math.min(1,medalMilesFor(goal)/goal.target));
const medalScopeText=goal=>goal?.metric==='flight'?'flying':goal?.metric==='foot'?'walking + running':'lifetime travel';
const medalRequirement=goal=>goal.firstFlight?'First recorded flight':distanceText(goal.target)+(goal.metric==='flight'?' flown':goal.metric==='foot'?' on foot':' traveled');
const medalProgressLabel=goal=>goal.firstFlight?(medalEarned(goal)?'First flight recorded':'Record your first flight'):(displayNumber(medalMilesFor(goal))+' / '+distanceText(goal.target));
const yearMiles=()=>recordedTotals()?.year??miles;
const displayNumber=n=>(preferences.units==='km'?n*1.609344:n).toLocaleString('en-US',{maximumFractionDigits:recordedTotals()?2:1});
const distanceText=n=>displayNumber(n)+' '+preferences.units;
const todayMiles=()=>recordedTotals()?.today??(dataMode==='sample'?32+miles-1248:miles);
function localizeDistances(root){
 if(preferences.units!=='km')return;
 const convert=text=>text.replace(/([\d,]+(?:\.\d+)?)\s*\/\s*([\d,]+(?:\.\d+)?)\s*mi\b/g,(_,a,b)=>displayNumber(Number(a.replaceAll(',','')))+' / '+distanceText(Number(b.replaceAll(',','')))).replace(/([\d,]+(?:\.\d+)?)\s*(?:mi\b|miles\b|mile\b)/g,(_,n)=>distanceText(Number(n.replaceAll(',','')))).replace(/LIFETIME MILES/g,'LIFETIME KILOMETERS');
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
 while(node=walker.nextNode()){if(!node.parentElement.closest('script,style,select,option,.counter,.rollers'))node.textContent=convert(node.textContent)}
 root.querySelectorAll('[aria-label]').forEach(el=>el.setAttribute('aria-label',convert(el.getAttribute('aria-label'))));
}
function trackingStatus(){
 const native=window.webkit?.messageHandlers?.driveTest;
 const missing=native?locationMessage(window.recordedMiles?.needsAlways,window.recordedMiles?.needsPrecision):demoRoad?locationMessage(demoLocation!=='always',!demoPrecise):'';
 if(missing)return '<button class="tracking-status" data-release="'+(native?'location-settings':'demo-home-settings')+'">Finish setup for automatic drives and bike rides. '+missing+' Open Settings ›</button>';
 if(native)return '<button class="tracking-status" data-release="drive-test">Activity tracking &amp; entries ›</button>';
 const state=preferences.trackingDemo;
 const text=state==='permission'?'Preview · permission needed':state==='issue'?'Preview · tracking needs attention':'Preview · automatic tracking off';
 return '<button class="tracking-status" data-release="tracking"><span aria-hidden="true">'+(state==='off'?'○':'!')+'</span>'+text+' <span aria-hidden="true">›</span></button>';
}
// Sample values only, in memory; do not ask for or persist a real height.
let demoGait={mode:'automatic',height:null,manual:28,feet:'',inches:''};
function demoGaitBounds(){const base=demoGait.height==null?28:demoGait.height*.415;return [Math.max(12,base*.8),Math.min(44,base*1.2)];}
function demoComparisonStep(){const [lo,hi]=demoGaitBounds();return demoGait.mode==='manual'?Math.max(lo,Math.min(hi,demoGait.manual)):demoGait.mode==='height'&&demoGait.height!=null?demoGait.height*.415:null;}
function demoComparisonSetting(){return demoComparisonStep()==null?'Apple automatic':demoGait.mode==='manual'?'Manual step length':'Height-based estimate';}
const demoGaitChoices=[['automatic','Automatic','Use iPhone estimates and learn from verified walks.'],['height','Estimate using my height','Start with your height and learn from verified walks.'],['manual','Use my step length','Use a measured walking step length.']];
function demoEditingHeight(){return demoGait.feet!==''||demoGait.inches!=='';}
function demoEnteredHeight(){if(!/^\d+$/.test(demoGait.feet)||!/^\d+$/.test(demoGait.inches))return null;const feet=Number(demoGait.feet),inches=Number(demoGait.inches),height=feet*12+inches;return feet>=3&&feet<=8&&inches>=0&&inches<=11&&height>=36&&height<=96?height:null;}
function demoChoiceDisabled(mode){return (demoEditingHeight()&&demoEnteredHeight()==null)||(mode==='height'&&demoEnteredHeight()==null&&demoGait.height==null);}
function demoChoicePrompt(){return demoEditingHeight()?(demoEnteredHeight()==null?'Enter a valid height in feet and inches.':'Choose an estimate below to save your height and activate that method.'):'Choose how Earth Odometer estimates your distance.';}
function demoChooseGait(mode){if(!demoGaitChoices.some(c=>c[0]===mode)||demoChoiceDisabled(mode))return false;const entered=demoEnteredHeight();if(entered!=null){demoGait.height=entered;demoGait.feet='';demoGait.inches='';}if(mode==='manual'&&demoGait.mode!=='manual')demoGait.manual=demoComparisonStep()??(demoGait.height==null?28:demoGait.height*.415);demoGait.mode=mode;return true;}
function gaitPreviewControls(){
 const [lo,hi]=demoGaitBounds(), walk=demoComparisonStep();
 return '<h3>Height (optional)</h3>'+
 (demoGait.height!=null?'<p>Saved sample: '+Math.floor(demoGait.height/12)+' ft '+demoGait.height%12+' in</p><button class="pill wide" data-release="demo-height-remove" '+(demoEditingHeight()?'disabled':'')+'>Remove height</button>':'')+
 '<label for="demo-height-feet">Feet (sample)</label><input id="demo-height-feet" type="number" min="3" max="8" step="1" placeholder="Feet" value="'+(demoGait.feet===''?'':Number(demoGait.feet))+'"><label for="demo-height-inches">Inches (sample)</label><input id="demo-height-inches" type="number" min="0" max="11" step="1" placeholder="Inches" value="'+(demoGait.inches===''?'':Number(demoGait.inches))+'">'+
 '<p>Height stays in private on-device calibration settings in the app. This preview uses sample values only.</p>'+
 '<button id="demo-height-cancel" class="outline wide" data-release="demo-height-cancel" '+(demoEditingHeight()?'':'hidden')+'>Cancel height entry</button>'+
 '<h3>Distance calibration</h3><p id="demo-gait-prompt" aria-live="polite">'+demoChoicePrompt()+'</p>'+
 demoGaitChoices.map(([k,label,description])=>'<button class="pill wide" type="button" data-release="demo-gait-choice" data-mode="'+k+'" aria-pressed="'+(demoGait.mode===k)+'" '+(demoChoiceDisabled(k)?'disabled':'')+'><strong>'+(demoGait.mode===k?'✓ ':'')+label+'</strong><span style="display:block;font-size:.85em">'+description+(demoGait.mode===k?' · Current selection':'')+'</span></button>').join('')+
 (demoGait.mode==='manual'?'<label for="demo-step-inches">Walking step (inches)</label><input id="demo-step-inches" type="number" min="'+lo+'" max="'+hi+'" step="0.25" value="'+walk.toFixed(2)+'"><p>Allowed range: '+lo.toFixed(1)+'–'+hi.toFixed(1)+' in. Walk 20 natural steps, measure and divide by 20.</p>':'')+
 (walk!=null?'<p>Walking estimate: <strong>'+walk.toFixed(1)+' in</strong><br>Running estimate: <strong>'+(walk*1.30).toFixed(1)+' in</strong></p>':'')+
 (demoGait.mode!=='manual'?'<p>Automatic learning uses several reliable outdoor walks when precise location and Motion &amp; Fitness are available. The browser does not measure walks.</p>':'')+
 '<p>Running starts at 30% above walking step length; it is not separately editable. Inconsistent readings fall back to iPhone estimates. Changes apply only to future iPhone estimates, not Apple Health or already recorded mileage.</p>';
}
function trackingDetails(){
 const state=preferences.trackingDemo;
 open('Tracking status','<div class="release-panel"><h3>'+(state==='permission'?'Location permission needed':state==='issue'?'Tracking needs attention':'Automatic tracking is not connected')+'</h3><p>'+(state==='permission'?'This is a preview of the permission-needed state. In the iPhone app, location and motion permissions will let your miles add up in the background.':state==='issue'?'This is a preview of an interrupted-tracking state. In the iPhone app, this screen will explain the detected issue and how to recover.':'This browser preview does not collect location or motion data. Use the sample-trip controls in Profile to try the experience.')+'</p><p>These preview controls do not record real miles.</p><section class="release-panel"><h3>Walking &amp; Running</h3><label><input type="checkbox" id="demo-health-distance" '+(preferences.demoHealth?'checked':'')+'> Include Apple Health distance</label><p>Your iPhone uses motion sensors to estimate walking and running distance automatically. Apple Health stores this distance and can include readings from an Apple Watch or compatible apps. No Watch or manual step length is required. Earth Odometer compares Health and iPhone Motion &amp; Fitness distance for the same period and uses the larger reading, never adding overlapping miles twice.</p>' + gaitPreviewControls() + '</section><section class="release-panel"><h3>Compare distance estimates</h3><p>In the iPhone app, take any walk and compare Apple automatic distance with the personalized estimate for the same steps. This preview shows a sample only.</p><p>Next comparison: <strong>'+demoComparisonSetting()+'</strong></p>'+(demoComparisonStep()!=null?'<p>Walking step: <strong>'+demoComparisonStep().toFixed(1)+' in</strong></p>':'')+'<button class="pill wide" data-release="gait-comparison-sample" '+(demoEditingHeight()?'disabled':'')+'>Show sample comparison</button></section><p><strong>Journey pause is separate.</strong> Pausing a virtual journey never pauses your lifetime odometer.</p><button class="pill wide" data-release="permissions">View iPhone setup guidance</button></div>');
}
function premiumInfo(key=''){
 if(nativeBilling){
  window.webkit.messageHandlers.driveTest.postMessage({section:'premium',title:'Membership'});
  return;
 }
 const unlocked=hasPremium();
 const title=key?destinations[key].name:unlocked?'All journeys unlocked':'Unlock all journeys';
 open(title,'<div class="release-panel"><p>Standard includes 15 walking or running journeys and 15 driving journeys. Premium unlocks the rest. In the iPhone app, Premium is a monthly auto-renewing subscription; Apple shows the local price before purchase. Manage or cancel through Apple Account subscriptions. This demo does not charge you.</p><button class="pill wide" data-release="premium-enable" data-key="'+key+'">'+(unlocked?'Browse all journeys':key?'Unlock and view this journey':'Unlock all journeys')+'</button></div>');
}
function canTravel(key){return destinations[key]?.starter||hasPremium();}
function showOnboarding(step=0){
 onboardingStep=step;
 const pages=[
  ['Every mile is part of your story.','Walking, running, cycling, driving, rail travel, flying, and cruising all add to one lifetime odometer.','Most medals recognize cumulative travel across all modes. 5K Endurance, 10K Endurance, Half Marathon, Marathon, 50K Endurance, 50-Mile Endurance, 100K Endurance, 100-Mile Endurance, 250-Mile Endurance, 500-Mile Endurance, 750-Mile Endurance, and 1,000-Mile Endurance count walking and running miles only; none requires a single outing or verified race. Flight Milestones count only accumulated flying miles; First Flight requires a successfully recorded flight of any positive distance.'],
  ['Everyday travel. Extraordinary places.','Choose one walking or running journey and one road journey. Matching travel advances each route and unlocks checkpoint stamps. You do not need to visit the destination.','Share a stamp you’ve collected, a medal you’ve earned, today’s miles, or your lifetime distance. Pause anytime. Your progress and stamps stay saved. With no active journey, miles still count toward your totals. Extra miles beyond a finish stay in your totals and are not carried into your next journey.'],
  ['Your first journey starts here.','Standard includes 15 walking or running journeys and 15 driving journeys. Start short, collect your first stamp, and build from there.',window.webkit?.messageHandlers?.driveTest ? 'You control tracking in Profile & settings. Walking and running uses iPhone Motion & Fitness. The optional Include Apple Health distance setting can include Health data from iPhone or Watch without counting overlapping distance twice. Drive tracking uses location when enabled, including in the background for automatic drives.' : 'This is an interactive preview. Automatic tracking, iPhone permissions and purchases are not connected. No location is collected.']
 ];
 const [title,body,detail]=pages[step];
 open('Welcome to Earth Odometer','<div class="onboarding"><div class="onboarding-copy">'+(step===0?'<img src="assets/brand.png" alt="Earth Odometer logo">':'')+'<small>STEP '+(step+1)+' OF 3</small><h3>'+title+'</h3><p>'+body+'</p><p class="muted">'+detail+'</p><div class="onboarding-dots" aria-hidden="true">'+pages.map((_,i)=>'<i class="'+(i===step?'selected':'')+'"></i>').join('')+'</div></div><div class="onboarding-actions">'+(step?'<button class="outline" data-release="intro-back">Back</button>':'')+'<button class="pill wide" data-release="'+(step===2?'intro-finish':'intro-next')+'">'+(step===2?(replayingWalkthrough?'Finish walkthrough':'Start at zero and choose a journey'):'Continue')+'</button><button class="quiet wide" data-release="intro-dismiss">Skip</button></div></div>');
}
function freshStart(){
 if(window.recordedMiles && dataMode==='fresh'){go('Home');return;}
 miles=0;dataMode='fresh';delete activeRuns.road;delete activeRuns.foot;previewTotals={foot:0,road:0};lastCompletion=null;pendingFinishes=[];
 try{sessionStorage.removeItem('earth-odometer.passport.last-stamp')}catch{}
 Object.keys(bestMiles).forEach(k=>delete bestMiles[k]);Object.keys(pausedRuns).forEach(k=>delete pausedRuns[k]);
 if(window.recordedMiles)restoreJourneyState(journeyStorageKey+'.recorded');
 saveJourneyState();go('Home');
}
function addPreviewMiles(amount,mode='road'){
 if(!Number.isFinite(amount)||amount<=0||amount>10000)return;
 const previousCompletion=lastCompletion;
 if(recordedTotals()){toast('Load the sample preview to try sample trips.');return;}
 previewTotals[mode]=(previewTotals[mode]||0)+amount;
 if(mode==='running')previewTotals.foot+=amount;
 miles=Math.round((miles+amount)*1000)/1000;updateJourneyProgress();saveJourneyState();render();
 if(lastCompletion&&lastCompletion!==previousCompletion)showCompletion();else toast(distanceText(amount)+' sample travel added.');
}
function showCompletion(finish=lastCompletion){
 if(!finish)return;
 lastCompletion=finish;
 pendingFinishes=pendingFinishes.filter(f=>f.key!==finish.key);
 saveJourneyState();
 if(!lastCompletion)return;
 const {key,extra}=lastCompletion,d=destinations[key];
 open('Journey complete!','<div class="completion"><span class="tier-tag">FINISH STAMP EARNED</span><h3>'+d.name+'</h3><div class="finish-imprint">'+passportImprint(d.name,'assets/'+d.stamp+'.jpg','JOURNEY FINISH')+'</div><p><strong>'+distanceText(d.miles)+' completed.</strong> Your stamp is saved in your passport.</p>'+(extra>0?'<p>'+distanceText(extra)+' beyond the finish stayed in your lifetime, Today and This Year totals.</p>':'')+'<p class="muted">Your next journey starts at zero. New miles begin counting when you select it.</p>'+contextShare('finish-'+key,'Share your finish')+(Object.keys(destinations).some(k=>modeFor(k)===modeFor(key)&&destinations[k].miles&&!routeFinished(k)&&k!==activeRuns[modeFor(key)]?.key)?atlasButton('choose-'+modeFor(key),'Choose your next journey','Choose your next journey','pill wide'):'')+'<button class="quiet wide" data-release="completion-later">Maybe later</button><button class="outline wide" data-release="completion-passport">View passport</button></div>');
}
const profilePictureKey='earth-odometer.profilePicture.v1';
function approvedPhotoURI(value){return typeof value==='string' && /^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(value) && value.length<800000?value:'';}
function currentProfilePicture(){
 if(window.webkit?.messageHandlers?.driveTest)return approvedPhotoURI(window.eoProfilePhoto);
 try{return approvedPhotoURI(localStorage.getItem(profilePictureKey));}catch{return '';}
}
function installedVersion(){
 if(!window.webkit?.messageHandlers?.driveTest)return 'Website preview';
 const v=window.eoAppVersion;
 const clean=value=>String(value??'Unknown').replace(/[^a-zA-Z0-9._-]/g,'');
 return 'Version '+clean(v?.version)+' (Build '+clean(v?.build)+')';
}
function profilePictureCard(){
 const photo=currentProfilePicture();
 const avatar=photo?'<img class="profile-avatar" src="'+photo+'" alt="Your profile picture">':'<div class="profile-avatar profile-placeholder" role="img" aria-label="No profile picture">'+svg('Profile')+'</div>';
 return '<section class="release-panel profile-picture-card"><div class="profile-picture-row">'+avatar+'<div><h3>Profile picture</h3><p class="muted">Optional · private on this device</p></div></div><button class="pill wide" data-release="profile-picture">'+(photo?'Change profile picture':'Add profile picture')+'</button></section>';
}
function openPreviewProfilePicture(){
 const photo=currentProfilePicture();
 openTravelSettings('Profile picture','<div class="release-panel profile-picture-card"><div class="profile-picture-row">'+(photo?'<img class="profile-avatar" src="'+photo+'" alt="Your profile picture">':'<div class="profile-avatar profile-placeholder" role="img" aria-label="No profile picture">'+svg('Profile')+'</div>')+'<p>Optional. Your picture stays in this browser and is not uploaded.</p></div><input id="profile-photo-input" type="file" accept="image/*" hidden><button class="pill wide" data-release="preview-photo-choose">'+(photo?'Change profile picture':'Choose profile picture')+'</button>'+(photo?'<button class="outline wide" data-release="preview-photo-remove">Remove profile picture</button>':'')+'</div>');
 const input=document.getElementById('profile-photo-input');
 input.onchange=async()=>{
  const file=input.files?.[0];if(!file)return;
  const url=URL.createObjectURL(file);
  try{
   const image=new Image();image.src=url;await image.decode();
   if(!image.naturalWidth||!image.naturalHeight)throw Error('Invalid image');
   const scale=Math.min(1,512/Math.max(image.naturalWidth,image.naturalHeight));
   const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
   canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
   const uri=approvedPhotoURI(canvas.toDataURL('image/jpeg',0.84));if(!uri)throw Error('Invalid image data');
   localStorage.setItem(profilePictureKey,uri);dialog.close();render();toast('Profile picture saved privately in this browser.');
  }catch{toast('This picture could not be saved. Try another photo.');}finally{URL.revokeObjectURL(url);}
 };
}

function profile(){
 return '<div class="release-profile">'+brandHeader()+'<h1>Profile & settings</h1><p class="profile-version">'+installedVersion()+'</p>'+profilePictureCard()+'<section class="release-panel"><h3>Distance units</h3><div class="segments">'+['mi','km'].map(u=>'<button data-release="units" data-unit="'+u+'" aria-pressed="'+(preferences.units===u)+'">'+(u==='mi'?'Miles':'Kilometers')+'</button>').join('')+'</div><p class="muted">Changes distance displays and share cards. Medal names and artwork keep their original milestone labels.</p></section><div class="settings-list"><button data-release="home-mileage"><b>Widgets &amp; App Icon Badge</b><span>Home &amp; Lock Screen ›</span></button><button data-release="tracking"><b>Tracking & permissions</b><span>'+(window.webkit?.messageHandlers?.driveTest?'Tracking & entries':preferences.trackingDemo==='off'?'Preview · tracking off':'Preview · needs attention')+' ›</span></button><button data-release="trains"><b>Train</b><span>Station visits and trip history ›</span></button><button data-release="flight-settings"><b>Flight tracking</b><span>Settings and flight history ›</span></button><button data-release="cruises"><b>Cruises</b><span>Ports of call and itineraries ›</span></button><button data-release="missed-flight"><b>Add a missed flight</b><span>Choose airports ›</span></button><button data-release="profile-history"><b>Travel history</b><span>View totals ›</span></button><button data-release="premium"><b>Membership</b><span>'+(nativeBilling && nativePremium === null?'Checking membership…':hasPremium()?'Premium membership':'Standard membership')+' ›</span></button>'+(window.webkit?.messageHandlers?.driveTest ? '<button data-release="preferred-maps"><b>Preferred maps app</b><span>Directions to start ›</span></button><button data-release="travel-backup"><b>Backup &amp; Restore</b><span>Save driving history to iCloud Drive ›</span></button>' : '')+'<button data-release="report-issue"><b>Report an Issue</b><span>Describe a problem or attach a screenshot ›</span></button><button data-release="suggest-improvement"><b>Suggest an Improvement</b><span>Share an idea for Earth Odometer ›</span></button><button data-release="help"><b>How Earth Odometer works</b><span>Help & journey rules ›</span></button><button data-release="privacy"><b>Privacy & saved data</b><span>About this preview ›</span></button><button data-release="intro"><b>Welcome walkthrough</b><span>View again ›</span></button></div><details class="release-panel preview-controls"><summary>Preview controls</summary><button class="outline wide" data-release="award-preview">Preview First Mile celebration</button><p>Sample travel only. These controls do not track real trips.</p><div class="trip-buttons"><button class="outline" data-release="add" data-mode="foot" data-amount="1">Walk 1 mi</button><button class="outline" data-release="add" data-mode="running" data-amount="3">Run 3 mi</button><button class="outline" data-release="add" data-mode="cycling" data-amount="10">Cycle 10 mi</button><button class="outline" data-release="add" data-mode="flying" data-amount="100">Fly 100 mi</button><button class="outline" data-release="add" data-amount="5">Drive 5 mi</button><button class="outline" data-release="add" data-amount="100">Drive 100 mi</button></div><label for="tracking-demo">Tracking message to preview</label><select id="tracking-demo"><option value="off">Tracking off</option><option value="permission">Permission needed</option><option value="issue">Tracking issue</option></select>'+(window.recordedMiles?'<button class="outline wide" data-release="fresh">Use my recorded miles and stamps</button>':'<button class="outline wide" data-release="fresh-confirm">Start a fresh zero-mile preview</button>')+'<button class="outline wide" data-release="sample-confirm">Load populated sample preview</button>'+(!nativeBilling && preferences.premiumPreview?'<button class="quiet wide" data-release="premium-disable">Use starter journeys only</button>':'')+'<p class="muted">'+(journeyStorageAvailable?'Progress is saved in this browser, not synced to an account.':'Browser storage is unavailable. Progress will be lost when this page reloads.')+'</p></details></div>';
}
function openTravelSettings(title, body){
 open(title, body);
 const back = document.getElementById('close');
 const original = back.textContent;
 back.textContent = '‹ Back';
 back.style.order = '-1';
 back.closest('dialog').addEventListener('close', () => {
  back.textContent = original;
  back.style.removeProperty('order');
 }, {once:true});
}
function helpInfo(){open('iPhone guide','<iframe title="Earth Odometer iPhone guide" src="guide.html" style="width:100%;height:65vh;border:0"></iframe>')}
let welcomeContinueTour=false;
let replayingWalkthrough=false;
let welcomeReminderOffered=false;
let demoLocation='never',demoPrecise=true,demoRoad=false,demoWalking=false;
function showWelcomeReminder(tour){
 welcomeContinueTour=tour;
 welcomeReminderOffered=true;
 open('Turn on automatic mileage tracking?', '<p>Earth Odometer can count your miles as you go. You can change which activities you track anytime in Settings.</p><button class="pill wide" data-release="welcome-enable">Turn on tracking</button><button class="quiet wide" data-release="welcome-later">Maybe later</button>');
}
function finishWelcomeChoice(tour){
 preferences.introSeen=true;savePreferences();
 if(tour)showOnboarding(1);else go('Home');
}
function locationMessage(always,precise){
 return [always?'Choose Always for Location access.':'',precise?'Turn on Precise Location.':''].filter(Boolean).join(' ');
}
function showDemoLocation(){
 open('Location access','<p>Simulated iPhone permission</p><label><input id="welcome-precise" type="checkbox" '+(demoPrecise?'checked':'')+'> Precise Location</label>'+
 ['While Using the App','Always','Don’t allow'].map((label,i)=>'<button class="outline wide" data-release="demo-location-'+i+'">'+label+'</button>').join(''));
}
function showDemoReview(){
 const missing=locationMessage(demoLocation!=='always',!demoPrecise);
 open('Automatic tracking','<p>Walking &amp; running '+(demoWalking?'on':'off')+' · Driving and cycling '+(missing?'need setup':'on')+'</p>'+(missing?'<h3>Finish setup for automatic drives and bike rides</h3><p>'+missing+'</p><button class="pill wide" data-release="demo-settings">Open Settings</button>':'')+'<button class="outline wide" data-release="demo-resume">Continue</button>');
}
function offerTrackingSetup(){
 window.webkit?.messageHandlers?.driveTest?.postMessage({section:'tracking-setup'});
}
function finishReleaseSetup(){
 nativeBilling?.postMessage('ready');
 if(nativeBilling){requestDailyBackup();document.addEventListener('visibilitychange',requestDailyBackup);setInterval(requestDailyBackup,3600000);}
 if(!preferences.introSeen)showOnboarding();
 else offerTrackingSetup();
}
document.addEventListener('change',e=>{
 if(['demo-badge','demo-widget','demo-lifetime-widget'].includes(e.target.id)){
  const keys={'demo-badge':'demoBadge','demo-widget':'demoWidget','demo-lifetime-widget':'demoLifetimeWidget'};
  preferences[keys[e.target.id]]=e.target.checked;savePreferences();
  const lifetime=document.getElementById('demo-lifetime-widget');if(lifetime)lifetime.disabled=!preferences.demoWidget;
  const preview=document.getElementById('demo-home-mileage-result');if(preview)preview.textContent=homeMileageResult();
  return;
 }
 if(e.target.id==='demo-health-distance'){preferences.demoHealth=e.target.checked;savePreferences();return;}
 if(e.target.id==='demo-step-inches'){const value=e.target.valueAsNumber,[lo,hi]=demoGaitBounds();if(Number.isFinite(value))demoGait.manual=Math.max(lo,Math.min(hi,value));trackingDetails();return;}
 if(e.target.id==='tracking-demo'){preferences.trackingDemo=e.target.value;savePreferences();toast('Preview tracking message updated.')}});
document.addEventListener('input',e=>{
 if(e.target.id!=='demo-height-feet'&&e.target.id!=='demo-height-inches')return;
 demoGait[e.target.id==='demo-height-feet'?'feet':'inches']=e.target.value;
 const prompt=document.getElementById('demo-gait-prompt');if(prompt)prompt.textContent=demoChoicePrompt();
 const cancel=document.getElementById('demo-height-cancel');if(cancel)cancel.hidden=!demoEditingHeight();
 document.querySelectorAll('[data-release="demo-gait-choice"]').forEach(choice=>choice.disabled=demoChoiceDisabled(choice.dataset.mode));
 document.querySelectorAll('[data-release="gait-comparison-sample"],[data-release="demo-height-remove"]').forEach(button=>button.disabled=demoEditingHeight());
});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-release]');if(!b)return;const action=b.dataset.release;
 if(action==='demo-gait-choice'){if(demoChooseGait(b.dataset.mode))trackingDetails();return;}
 if(action==='demo-height-cancel'){demoGait.feet='';demoGait.inches='';trackingDetails();return;}
 if(action==='demo-height-remove'){demoGait.height=null;demoGait.feet='';demoGait.inches='';if(demoGait.mode==='height')demoGait.mode='automatic';trackingDetails();return;}
 if(action==='profile-picture'){
  const native=window.webkit?.messageHandlers?.driveTest;
  if(native){native.postMessage({section:'profile-picture'});return;}
  openPreviewProfilePicture();return;
 }
 if(action==='preview-photo-choose'){document.getElementById('profile-photo-input')?.click();return;}
 if(action==='preview-photo-remove'){
  try{localStorage.removeItem(profilePictureKey);dialog.close();render();toast('Profile picture removed.');}catch{toast('The picture could not be removed.');}return;
 }
 if(['home-mileage','widget-tip-open','widget-tip-dismiss'].includes(action)){
  preferences.widgetsTipSeen=true;savePreferences();
  if(action==='widget-tip-dismiss'){render();return;}
  const native=window.webkit?.messageHandlers?.driveTest;
  if(native){render();native.postMessage({section:'home-mileage'});return;}
  openTravelSettings('Widgets & App Icon Badge',widgetSettingsPreview());return;
 }
 if(action==='intro'){replayingWalkthrough=true;welcomeReminderOffered=true;showOnboarding(0);return;}
 if(!welcomeReminderOffered && onboardingStep===0 && ['intro-next','intro-dismiss'].includes(action)){showWelcomeReminder(action==='intro-next');return;}
 if(action==='welcome-enable'||action==='welcome-later'){
  const native=window.webkit?.messageHandlers?.driveTest;
  if(action==='welcome-later'){finishWelcomeChoice(false);native?.postMessage({section:'defer-welcome-tracking'});return;}
  if(native){finishWelcomeChoice(welcomeContinueTour);native.postMessage({section:'enable-welcome-tracking'});return;}
  open('Motion & Fitness access','<p>Simulated permission for walking and running.</p><button class="pill wide" data-release="demo-motion-allow">Allow</button><button class="outline wide" data-release="demo-motion-deny">Don’t allow</button>');return;
 }
 if(action.startsWith('demo-motion-')){demoWalking=action==='demo-motion-allow';showDemoLocation();return;}
 if(action.startsWith('demo-location-')){
  demoLocation=['while','always','never'][Number(action.slice(-1))];demoRoad=true;
  demoPrecise=document.getElementById('welcome-precise').checked;
  if(demoLocation==='always' && demoPrecise)finishWelcomeChoice(welcomeContinueTour);else showDemoReview();return;
 }
 if(action==='demo-settings'||action==='demo-home-settings'){
  if(action==='demo-home-settings')welcomeContinueTour=false;
  open('Simulated iPhone Settings','<label>Location access <select id="welcome-access">'+['never','while','always'].map((value,i)=>'<option value="'+value+'" '+(demoLocation===value?'selected':'')+'>'+['Never','While Using the App','Always'][i]+'</option>').join('')+'</select></label><label><input type="checkbox" id="welcome-precise" '+(demoPrecise?'checked':'')+'> Precise Location</label><button class="pill wide" data-release="demo-return">Return to Earth Odometer</button>');return;
 }
 if(action==='demo-return'){demoLocation=document.getElementById('welcome-access').value;demoPrecise=document.getElementById('welcome-precise').checked;showDemoReview();return;}
 if(action==='demo-resume'){finishWelcomeChoice(welcomeContinueTour);return;}
 if(action==='location-settings'){window.webkit.messageHandlers.driveTest.postMessage({section:'open-location-settings'});return;}
 if(action==='travel-backup'){
  if(!recordedTotals()){toast('Return to recorded travel to manage backups.');return;}
  window.webkit.messageHandlers.driveTest.postMessage({section:action});return;
 }
 if(action==='help' && !window.webkit?.messageHandlers?.driveTest){helpInfo();return;}
 if(b.closest('.settings-list') && window.webkit?.messageHandlers?.driveTest){
  const section=action==='profile-history'?'history':action;
  const payload={section,title:b.querySelector('b').textContent,premium:hasPremium()};
  if(section==='history'){
   payload.totals=[['Today',distanceText(todayMiles())],['This year',distanceText(yearMiles())],['Lifetime',distanceText(lifetimeMiles())]];
   payload.modes=travelModes('today').filter(([,n])=>n>0).map(([label,n])=>[label,distanceText(n)]);
   if(dataMode==='sample') payload.periods=Object.fromEntries(Object.entries(historyPeriods()).map(([key,row])=>[key,row.labels.map((label,i)=>[label,distanceText(row.values[i])])]));
  }
  window.webkit.messageHandlers.driveTest.postMessage(payload);return;
 }
 if(action==='trains'){
  openTravelSettings('Train','<p>On iPhone, review a possible train trip before its miles count. Station-to-station estimates cover gaps on supported Amtrak and Boston MBTA routes.</p><p>Sample trip · Harvard → Park Street</p><p id="demo-rail-review"><b>Did you take this train?</b> <button class="pill wide" id="demo-rail-yes">Yes, count this trip</button> <button class="pill wide" id="demo-rail-no">Dismiss suggestion</button></p>');
  const review=document.getElementById('demo-rail-review');
  document.getElementById('demo-rail-yes').onclick=()=>{review.textContent='Confirmed sample train trip.';};
  document.getElementById('demo-rail-no').onclick=()=>{review.textContent='Suggestion dismissed.';};
  return;
 }
 if(action==='cruises'){
  openTravelSettings('Cruises','<p>Once you confirm your cruise, the app automatically adds the ports of call it detects to your itinerary. You can include the same port again on the return.</p><label>Sample itinerary <select id="demo-cruise"><option value="one">Miami → Nassau</option><option value="round">Miami → Nassau → Miami</option></select></label><p id="demo-cruise-total"></p>');
  const select=document.getElementById('demo-cruise'),total=document.getElementById('demo-cruise-total');
  const update=()=>{total.textContent=(select.value==='one'?'183':'367')+' estimated port-to-port mi';};select.onchange=update;update();return;
 }
 if(action==='flight-settings'||action==='missed-flight'){
  openTravelSettings(action==='flight-settings'?'Flight tracking':'Add a missed flight','<p>On iPhone, clear airport visits and flight timing can record each flight leg automatically. Review uncertain trips or edit a missed connection in Flight history.</p><p>Sample itinerary: LAS to RAP.</p><label>Did you fly nonstop? <select id="demo-flight-route"><option value="">Choose</option><option value="yes">Yes</option><option value="no">No</option></select></label><div id="demo-flight-result"></div>');
  const result=document.getElementById('demo-flight-result');
  const places={LAS:[36.0801,-115.1522],RAP:[44.0453,-103.0574],DEN:[39.8617,-104.6732],SLC:[40.7884,-111.9778],ORD:[41.9742,-87.9073],PHX:[33.4342,-112.0116],MSP:[44.882,-93.2218]};
  const names={DEN:'Denver',SLC:'Salt Lake City',ORD:'Chicago',PHX:'Phoenix',MSP:'Minneapolis'};
  const rad=n=>n*Math.PI/180;
  const milesBetween=(a,b)=>{const [lat1,lon1]=places[a].map(rad),[lat2,lon2]=places[b].map(rad);const h=Math.sin((lat2-lat1)/2)**2+Math.cos(lat1)*Math.cos(lat2)*Math.sin((lon2-lon1)/2)**2;return 3958.76*2*Math.asin(Math.min(1,Math.sqrt(h)));};
  let stops=[''], saved=false;
  const draw=()=>{
   const mode=document.getElementById('demo-flight-route').value;
   if(!mode){result.innerHTML='';return;}
   const codes=['LAS',...(mode==='no'?stops:[]),'RAP'];
   const valid=codes.every(c=>places[c])&&new Set(codes).size===codes.length;
   const total=valid?codes.slice(1).reduce((sum,code,i)=>sum+milesBetween(codes[i],code),0):0;
   result.innerHTML=(mode==='no'?'<p>Select each connection in the order you flew.</p>'+stops.map((stop,i)=>'<label>Connection airport '+(i+1)+' <select data-demo-stop="'+i+'"><option value="">Choose</option>'+Object.keys(names).map(code=>'<option value="'+code+'" '+(stop===code?'selected':'')+'>'+names[code]+' ('+code+')</option>').join('')+'</select></label>'+(stops.length>1?'<button class="outline wide" data-demo-remove="'+i+'">Remove connection '+(i+1)+'</button>':'')).join('')+'<button class="pill wide" id="demo-add-connection">Add connection</button>':'')+(valid?'<p>'+codes.join(' → ')+' · about '+Math.round(total)+' estimated mi</p>':'<p>Choose distinct airports.</p>')+'<button class="pill wide" id="demo-save-flight" '+(!valid?'disabled':'')+'>Save flight</button><p id="demo-flight-message" role="status"></p><p class="muted">Sample only. In the app, possible overlaps are blocked; review existing flights or add only missing legs.</p>';
   result.querySelectorAll('[data-demo-stop]').forEach(select=>select.onchange=()=>{stops[Number(select.dataset.demoStop)]=select.value;draw();});
   result.querySelectorAll('[data-demo-remove]').forEach(button=>button.onclick=()=>{stops.splice(Number(button.dataset.demoRemove),1);draw();});
   const add=result.querySelector('#demo-add-connection');if(add)add.onclick=()=>{stops.push('');draw();};
   result.querySelector('#demo-save-flight').onclick=()=>{result.querySelector('#demo-flight-message').textContent=saved?'Possible overlap: no miles added. Review the existing flight instead.':'Sample itinerary saved. No real miles added.';saved=true;};
  };
  document.getElementById('demo-flight-route').onchange=draw;return;
 }
 if(action==='profile-history'){go('History');return;}
 if(action==='award-preview'){celebrateMedals([medalGoals.find(g=>g.title==='First Mile')],true);return;}
 if(action==='units'){preferences.units=b.dataset.unit;savePreferences();render();return;}
 if(action==='add'){addPreviewMiles(Number(b.dataset.amount),b.dataset.mode);return;}
 if(action==='intro-next'||action==='intro-back'){showOnboarding(onboardingStep+(action==='intro-next'?1:-1));return;}
 if(action==='intro-finish'||action==='intro-dismiss'){if(replayingWalkthrough){replayingWalkthrough=false;dialog.close();return;}preferences.introSeen=true;savePreferences();go(action==='intro-finish'?'Journeys':'Home');return;}
 if(action==='drive-test'){window.webkit.messageHandlers.driveTest.postMessage('open');return;}
 if(action==='gait-comparison-sample'){if(demoEditingHeight())return;const step=demoComparisonStep(),baseline=.45,custom=step==null?baseline:1000*step*.0254/1609.344,personalized=custom>=baseline*.8&&custom<=baseline*1.2?custom:baseline,diff=(personalized/baseline-1)*100;open('Compare distance estimates','<div class="release-panel"><p>Sample only · no real miles recorded</p><p>Setting used at start: <strong>'+demoComparisonSetting()+'</strong></p>'+(step!=null?'<p>Walking step at start: '+step.toFixed(1)+' in</p>':'')+'<h3>Steps: 1,000</h3><p>Apple automatic: 0.450 mi</p><p>Personalized: '+personalized.toFixed(3)+' mi</p><p>Difference: '+(diff>=0?'+':'')+diff.toFixed(1)+'%</p><p>These are two estimates of the same walk, not additional mileage.</p><button class="pill wide" data-release="tracking">Back to tracking</button></div>');return;}if(action==='tracking'){if(window.webkit?.messageHandlers?.driveTest)window.webkit.messageHandlers.driveTest.postMessage('open');else trackingDetails();return;}
 if(action==='permissions'){open('iPhone setup guidance','<p>When the native iPhone app is available, enable the location and motion permissions it requests for background travel tracking. This browser preview cannot request or verify those permissions.</p><p>If tracking stops, the app should show the specific permission or device issue here. No live tracking check is running in this preview.</p>');return;}
 if(action==='premium'){premiumInfo(b.dataset.key||'');return;}
 if(action==='premium-enable'){if(nativeBilling){premiumInfo();return;}preferences.premiumPreview=true;savePreferences();if(b.dataset.key)destinationDetail(b.dataset.key);else go('Journeys');toast('All journeys unlocked.');return;}
 if(action==='premium-disable'){for(const [mode,run] of Object.entries(activeRuns))if(!destinations[run.key].starter)pauseJourney(mode);preferences.premiumPreview=false;savePreferences();render();return;}
 if(action==='completion'){showCompletion();return;}
 if(action==='completion-later'){dialog.close();return;}
 if(action==='completion-passport'){go('Passport');return;}
 if(action==='fresh-confirm'||action==='sample-confirm'){const fresh=action==='fresh-confirm';open(fresh?'Start fresh?':'Load sample progress?','<p>'+(window.recordedMiles?'Your recorded miles and earned stamps stay saved while you explore the sample.':'This replaces your saved preview miles, journey progress and stamps.')+'</p><button class="pill wide" data-release="'+(fresh?'fresh':'sample')+'">'+(fresh?'Start at zero':'Load sample preview')+'</button><button class="outline wide" data-release="cancel-reset">Keep current progress</button>');return;}
 if(action==='cancel-reset'){dialog.close();return;}
 if(action==='fresh'){freshStart();return;}
 if(action==='sample'){if(recordedTotals())saveJourneyState();miles=1248;dataMode='sample';lastCompletion=null;pendingFinishes=[];preferences.premiumPreview=true;savePreferences();resetJourneyDemo();saveJourneyState();go('Home');return;}
 if(action==='suggest-improvement'){window.location.href='mailto:earthodometer@gmail.com?subject=Earth%20Odometer%20suggestion';return;}
 if(action==='report-issue'){window.location.href='mailto:earthodometer@gmail.com?subject=Earth%20Odometer%20issue';return;}
 if(action==='privacy' && window.webkit?.messageHandlers?.driveTest){open('Privacy & saved data','<p>The drive test uses location only after you start it and grant permission. Drive dates and distances stay on this iPhone. The other screens use separate preview data.</p>');return;}
 if(action==='privacy'){open('Privacy & saved data','<div class="release-panel"><h3>No location collected here.</h3><p>This preview stores sample miles, journey progress, settings and your optional profile picture locally in this browser. Your photo is not transmitted. It does not connect to Health, Motion & Fitness, GPS or iCloud. Clearing browser data removes this progress.</p><p>Sharing or saving a card happens only when you choose it. Cards identify their data as a design preview.</p><p>A production privacy policy and native permission disclosures still need to be provided before the real iPhone app launches.</p><button class="outline wide" data-release="fresh-confirm">Reset preview progress</button></div>');}
});

dialog.addEventListener('close',()=>{if(!preferences.introSeen && document.querySelector('#dialog-title').textContent==='Welcome to Earth Odometer'){showWelcomeReminder(false);}});

function roadBackupState(){
 if(!recordedTotals())return null;
 const progress={};
 for(const [key,route] of Object.entries(destinations)){
  if(modeFor(key)!=='road'||!route.miles)continue;
  if(Object.hasOwn(bestMiles,key)||Object.hasOwn(pausedRuns,key)||activeRuns.road?.key===key)
   progress[key]=Math.max(bestMiles[key]||0,journeyMiles(route));
 }
 return {progress,usesKilometers:preferences.units==='km',active:!!activeRuns.road};
}
function restoreRoadBackup(progress,km){
 if(!recordedTotals() || activeRuns.road)throw Error('Pause your active road journey before restoring.');
 for(const [key,value] of Object.entries(progress)){
  const route=destinations[key];
  if(!route?.miles||modeFor(key)!=='road'||!Number.isFinite(value)||value<0)continue;
  const miles=Math.min(route.miles,Math.max(bestMiles[key]||0,pausedRuns[key]||0,value));
  bestMiles[key]=miles;
  if(miles<route.miles)pausedRuns[key]=miles;
  else delete pausedRuns[key];
 }
 preferences.units=km?'km':'mi';
 savePreferences();saveJourneyState();render();
}
function requestDailyBackup(){
 if(!document.hidden && recordedTotals())window.webkit?.messageHandlers?.driveTest?.postMessage({section:'daily-backup'});
}

function widgetDiscoveryTip(){
 if(preferences.widgetsTipSeen)return '';
 return '<section class="widget-discovery"><b>See miles without opening the app</b><p>Add a Home or Lock Screen widget, or show whole miles on your app icon badge.</p><button class="pill" data-release="widget-tip-open">Explore widgets</button> <button class="quiet" data-release="widget-tip-dismiss">Not now</button></section>';
}
function homeMileageResult(){
 return (preferences.demoBadge?'Icon badge: '+Math.floor(todayMiles())+' whole miles. ':'')+(preferences.demoWidget?'Today: '+Number(todayMiles()).toFixed(2)+' mi. '+(preferences.demoLifetimeWidget?'Lifetime: '+Math.floor(lifetimeMiles())+' mi.':''):'')||'Both displays off in the preview.';
}
function widgetSettingsPreview(){
 return '<div class="release-panel"><h3>App icon badge</h3><label><input id="demo-badge" type="checkbox" '+(preferences.demoBadge?'checked':'')+'> Show whole miles today</label><p>Optional red iOS badge; zero hides it.</p><h3>Home Screen</h3><label><input id="demo-widget" type="checkbox" '+(preferences.demoWidget?'checked':'')+'> Allow Today mileage in widget</label><label><input id="demo-lifetime-widget" type="checkbox" '+(preferences.demoLifetimeWidget?'checked':'')+' '+(preferences.demoWidget?'':'disabled')+'> Include lifetime miles in medium widget</label><p>Touch and hold Home → Edit → Add Widget → Earth Odometer → Today Mileage. Choose small or medium.</p><div class="widget-examples"><div class="widget-sample small"><small>TODAY</small><strong>12.84</strong><small>MILES</small></div><div class="widget-sample medium"><span><small>TODAY</small><strong>12.84</strong></span><span><small>LIFETIME</small><strong>2,486</strong></span></div></div><h3>Lock Screen</h3><p>Touch and hold the Lock Screen → Customize → Lock Screen → widget area → Earth Odometer. Choose circular or rectangular. Mileage may be visible while locked; iOS controls privacy and refresh timing.</p><div class="widget-examples"><div class="widget-lock-circle"><strong>12.84</strong><small>MI TODAY</small></div><div class="widget-lock-rect"><small>TODAY MILES</small><strong>12.84</strong><small>Updated 10:42</small></div></div><p class="muted">Illustrative previews. No actual iPhone settings change on the website.</p><p id="demo-home-mileage-result" aria-live="polite">'+homeMileageResult()+'</p></div>';
}
