// Place notes are ordered along each virtual journey.
const journeyGuides = {
  stripdrive: [
    ["The southern resort corridor", "The gold towers at Mandalay Bay put a bright marker at the southern end of this drive. Moving north, the Luxor pyramid and the turrets of Excalibur appear in quick succession. Look at how much sky separates each landmark from its neighbors. The individual shapes are designed to hold together even at boulevard scale."],
    ["Reading the boulevard through the windshield", "From the boulevard, resorts announce themselves high above the traffic. Watch how the pyramid, the Eiffel Tower and the Venetian bell tower each give a driver something recognizable in silhouette. The fountains work differently. Bellagio pulls the building back and leaves a long, open view across water where you might expect another wall of signs."],
    ["The tower at the north end", "Beyond the busiest cluster of themed resorts, The STRAT becomes easier to pick out. Its slim shaft carries an observation pod high above the surrounding blocks. From the south the resort looked like a point on the skyline. At its base you can finally see how far that point stands above the boulevard."]
  ],
  "artistsdrive": [
    ["Volcanic colors", "The colors at Artists Palette come from minerals in volcanic deposits. Iron compounds and chlorite help paint bands of red, yellow and green across the otherwise pale hills."],
    ["Why the color follows the folds", "Pick one green or rusty band and trace it across several gullies. The color can disappear behind a ridge and come back at much the same level. That continuity is a clue that the material belongs to a layer within the hill. Erosion has cut a series of windows into it, exposing fresh surfaces at different angles to the light."],
    ["Inside the Black Mountains", "The one-way road winds between eroded slopes before returning to Badwater Road. Water has carved deep folds into these desert hills, revealing differently colored layers around each bend."]
  ],
  "redrockdrive": [
    ["Calico Hills", "Just west of Las Vegas, red and buff sandstone rises above the desert floor. The road brings the tilted bands of the Calico Hills into view early in the loop."],
    ["Sand that remembers the wind", "Look for fine lines that run diagonally across a much taller sandstone face. Ancient dunes shifted as wind rolled grains over their crests. Sand sliding down the far side settled on a slant. Once the dunes hardened into rock, those sloping layers survived, so the cliffs outside Las Vegas preserve something as fleeting as the motion of wind."],
    ["The canyon loop", "The scenic road makes a one-way sweep around the conservation area. As the road curves, the foreground shifts from low desert vegetation to sandstone and tall limestone cliffs."]
  ],
  "brycedrive": [
    ["Above the amphitheater", "Beyond the first three miles of the main park road, the route continues south along the plateau. Openings in the forest reveal deeply eroded slopes below the rim."],
    ["Why the view changes from the rim", "From one overlook a row of hoodoos may look like a solid wall. Moving along the rim lets daylight show through the gaps. Water works into joints in the rock, and repeated freezing can force those openings wider. The freestanding towers are one stage in the wearing away of a much broader edge of plateau."],
    ["The southern rim", "Rainbow Point and nearby Yovimpa Point share the high southern end of the park road. They look out in different directions from the same forested plateau."]
  ],
  "archesdrive": [
    ["Balanced Rock", "Nine miles into the park, Balanced Rock marks a change in scale. From the road, its rounded boulder stands out above the narrower rock that supports it."],
    ["From a wall to a window", "At Devils Garden, think of a narrow sandstone fin as a wall left standing while rock wore away on either side. An opening can grow along a weak spot in that wall. Seen broadside it may frame blue sky, while from the end the same formation can almost disappear into the thickness of the fin."],
    ["Devils Garden", "The road reaches its endpoint at the Devils Garden trailhead. Landscape Arch lies farther along a foot trail, one of the stone spans sheltered among the sandstone fins."]
  ],
  "craterdrive": [
    ["The caldera rim", "Rim Drive circles the lake along a volcanic caldera. Watch the relationship between Wizard Island and the far shore change as the journey moves around the rim."],
    ["An island inside a volcano", "Wizard Island gives the lake a second volcanic silhouette. Mount Mazama’s collapse left the great basin, and later eruptions built the smaller cone inside it. As the road changes your angle on the island, try separating those events in your mind. The rim on the horizon and the cone rising out of the water belong to different chapters."],
    ["A road of overlooks", "Thirty overlooks give the loop its rhythm. The road slips into forest and meadow between lake views, following the contours so it recedes into the landscape from across the water."]
  ],
  stonyman: [
    ["Two trails to the summit", "The hike starts near Skyline Drive at milepost 41.7. Its first stretch shares the Appalachian Trail before blue blazes mark the turn toward Stony Man’s rocky viewpoint."],
    ["Finding the valley floor", "From the outcrop, look for the abrupt change between the wooded slope and the patchwork below. Fields, roads and settlements are much easier to pick out on the gentler valley floor. Follow one field edge with your eye, then look back at the uneven stones underfoot. The view explains why the trail and the farms occupy such different ground."],
    ["Reading the valley", "At the overlook, the wooded ridge drops away to the Shenandoah Valley. Massanutten Mountain rises across the valley floor. Turn back toward the woods to complete the second half of the loop."]
  ],
  cadescove: [
    ["Entering the cove", "In the Smokies, a cove can mean an open valley enclosed by mountains. The one-way loop traces the edges of that open ground, passing fields, woods and former homes."],
    ["The mill’s source of power", "At Cable Mill, follow the path water had to take to reach the wheel. A mill needed a steady supply delivered to the right spot, a much more specific requirement than simply having a creek nearby. The open fields elsewhere in the cove take on another meaning here. A harvest of grain still needed work before it became flour."],
    ["Cable Mill", "About halfway around the loop, the mill and the Becky Cable house give two views of working life in the valley. Imagine the sound of the grinding stones beside the quieter rooms of a family home."]
  ],
  skylinedrive: [
    ["Front Royal to Thornton Gap", "Starting at Front Royal, follow the ridge south to Thornton Gap. Gaps are low places where roads can cross a mountain ridge. Here the crossroad meets a drive that follows the ridge lengthwise."],
    ["Reading the gaps", "A gap is a low place in a ridge, and several of the names on this drive mark just such crossings. Think of the two journeys that meet there. Skyline Drive follows the crest lengthwise, while a traveler coming up from one valley wants the shortest practical way through to the other. The same terrain suggests two very different roads."],
    ["Swift Run to Rockfish Gap", "Swift Run Gap marks the start of the southern district. From there the drive winds another forty miles along the Blue Ridge before your final stamp at Rockfish Gap."]
  ],
  lanternwalk: [
    ["Old North Church", "The signal needed someone on the other side of the river to see it. Two lanterns appeared high in the church tower on April 18, 1775, carrying a message to watchers in Charlestown."],
    ["A message meant for the other shore", "At street level, buildings interrupt the view within a block. The church steeple rises clear of those obstructions. For a signal seen from Charlestown, that height mattered more than the size of either lantern. From nearby Copp’s Hill you can better picture the geography of a warning sent over water in the dark."],
    ["Copp’s Hill", "The burying ground dates to 1660. Among the North End residents buried here are a church caretaker and a merchant whose names are tied to those lanterns, Robert Newman and John Pulling Jr."]
  ],
  teapartywalk: [
    ["The Old State House", "Begin at the building where colonial officials governed Massachusetts. Walking from this seat of authority to the meeting house places two different kinds of political power within a few city blocks."],
    ["How a crowd could change the story", "The short distance between the Old State House and Old South Meeting House puts two kinds of power within a few minutes’ walk. Officials could act from one building. At the other, a crowd could hear arguments, demand answers and decide what to do next. The protest remembered for the tea in the harbor began with people gathering inland."],
    ["Old South Meeting House", "Bostonians gathered here to debate what should happen to the tea waiting in the harbor. On December 16, 1773, the meeting ended and the protest moved to the waterfront."]
  ],

  bostoncommon: [
    ["On Boston Common", "Before downtown grew around it, this open ground served as pasture and a place for military training. The red line of the Freedom Trail now leads from the Common into narrow streets where buildings crowd close to the sidewalk."],
    ["Two kinds of public space", "Leaving the paths of the Common for downtown changes who can see whom. On the lawn a group can spread out in every direction. At the Old State House, the street focuses attention upward toward a single balcony. Imagine hearing news of independence here before newspapers could carry the words beyond the city."],
    ["The Old State House balcony", "At the end of this short route, look above the street. Bostonians heard the Declaration of Independence read from the Old State House balcony in 1776. A single elevated doorway turned a government building into a public stage."]
  ],
  northendwalk: [
    ["Old North’s signal", "On April 18, 1775, Robert Newman and John Pulling climbed the bell tower and briefly hung two lanterns. For watchers in Charlestown, the signal answered a precise question: British troops were crossing the Charles River on their way west."],
    ["Why cross the Charles?", "From the North End, Charlestown looks close. In 1775 the water between them mattered as much as the distance. A light high in a steeple could carry a message across the river before a person could make the crossing. The modern walk joins the two shores that made the lantern signal useful."],
    ["The hill behind the name", "Across the river, the granite obelisk gives the skyline a second unmistakable landmark. Although the battle is remembered as Bunker Hill, much of the fighting took place on neighboring Breed’s Hill. That is where the monument stands."]
  ],
  parkreturn: [
    ['A forest inside the street grid', 'Central Park’s North Woods covers about forty acres. Its winding paths, ravine and rock were composed to evoke the Adirondacks and Catskills. A bend that hides a city street from view is doing exactly what the landscape designers intended.'],
    ['Where the stream begins', 'At the Pool, a boulder grotto conceals a pipe carrying water from the Reservoir. On the way south, the open water and long skyline views offer a clue to how much engineering lies behind the apparently wild northern end of the park.']
  ],
  landsendwalk: [
    ["An ocean-fed bathhouse", "The concrete walls beside the surf at Lands End once supported Sutro Baths. Under a vast glass roof, swimmers could move among seven pools of different temperatures. The Pacific did some of the plumbing: at high tide, seawater could fill the pools."],
    ["Finding the entrance from the water", "Look at the headlands on either side of the Golden Gate. To a ship approaching from offshore they describe a narrow opening in an otherwise steep coast. The trail gradually turns around that opening. The shift from waves breaking on an exposed bluff to views across the entrance explains why the bridge seems to move as you walk."],
    ["Baker Beach to the bridge", "As the coast turns toward Baker Beach, the bridge comes into view from the ocean side. Golden Gate is the name of the narrow passage between the Pacific and San Francisco Bay. The strait gave the bridge its name long before its towers became the more familiar landmark."]
  ],
  whitemountainswalk: [
    ["A mile measured in boulders", "After the exposed ridges of New Hampshire, the trail enters western Maine. In Mahoosuc Notch, fallen boulders force hikers to scramble over blocks and squeeze through gaps. A single mile here can take much longer than a map suggests."],
    ["The long approach through Maine", "Farther north, the Hundred-Mile Wilderness carries the trail through woods and past ponds. Here a break in the trees can tell you more than another mile marker. Seen across open water, Katahdin begins to stand apart from the lower ridges. The mountain that appears on the horizon is the same one the trail eventually climbs above treeline."],
    ["Katahdin", "Beyond Maine’s lake and forest country, the route reaches Katahdin in Baxter State Park. It is the northern end of the Appalachian Trail. For the Penobscot people the mountain is sacred, a relationship far older than the footpath or the summit sign."]
  ],
  prairieroad: [
    ["A highway through Illinois", "Leaving Chicago, Route 66 connected farming towns with drivers bound for the Mississippi. Filling stations, diners and motor courts gave those towns a second main street. Their signs were meant to be read through a windshield, often with only seconds to catch a traveler’s eye."],
    ["A road that once went through town", "Picture arriving at a town square along its main street. A café owner could put a sign in the window and reach a traveler simply because the highway passed the door. An interstate exit moves that decision miles away. That difference helps explain why a surviving stretch of Route 66 can feel like a chain of neighborhoods."],
    ["A bend over the Mississippi", "Near St. Louis, the old Chain of Rocks Bridge makes a conspicuous turn partway across the river. From above, its steel spans look almost like two bridges meeting at an angle. West of the crossing, the journey trades Illinois prairie for the rolling country on the way to Tulsa."]
  ],
  oklahomaroad: [
    ["Tulsa above street level", "Tulsa’s oil-era skyline makes a good place to look up. Art Deco towers use stepped outlines and geometric ornament that read clearly from a distance. Leaving downtown, the architecture changes scale from office towers to the low buildings built to serve passing motorists."],
    ["What a round barn tells a traveler", "In open country a curved roof makes an unmistakable silhouette. Arcadia’s barn was a farm building before it became a roadside landmark. Think about the two audiences for the structure: the people working inside it and the motorists who might know the whole town by the few seconds its roof spent in their windshield."],
    ["Arcadia’s round barn", "Approaching Oklahoma City, a red barn in Arcadia breaks the rhythm of rectangular roadside buildings. Its curved walls and domed roof made a working farm building a Route 66 landmark. Local volunteers helped preserve it long after highway traffic moved on."]
  ],
  panhandleroad: [
    ["A tower in Shamrock", "West of Oklahoma City, the road crosses into the Texas Panhandle. At Shamrock, the 1936 Tower Station and U-Drop Inn paired fuel and food under one roof. The tall Art Deco tower advertised both from farther away than a sign in a café window could."],
    ["When a sign becomes a landmark", "On the Panhandle horizon a tall tower is visible well before you can read lettering at its base. In a city, competing storefronts demand a different approach. Compare the outline of the Shamrock building against the sky with the bright signs farther west on Central Avenue. Both catch a traveler’s eye at the speed of a passing car."],
    ["Central Avenue after dark", "After Amarillo, the journey continues to Albuquerque. Central Avenue carried Route 66 through the city, bringing motorists past motels and restaurants. Their neon signs served a practical purpose after sunset: a driver could spot a bed or a meal before the building itself came into view."]
  ],
  pacificroad: [
    ["The road across the Painted Desert", "In Arizona’s Petrified Forest National Park, a roadside pullout marks the old Route 66 alignment. Look for the line of weathered telephone poles: they help trace the road across ground where the pavement is hard to distinguish."],
    ["A forest on the way to the desert", "Flagstaff can come as a surprise after New Mexico and eastern Arizona. Ponderosa trunks rise above a highway that has spent so much time under open sky. Elevation helps explain that change. As the road descends westward, the trees thin again, and the broad spaces between towns become part of the story of reaching California."],
    ["Pines before the Pacific", "Flagstaff interrupts a drive often pictured as all desert. Ponderosa pines and high country give way to dry basins farther west. At Santa Monica, the Pacific turns a westward journey into something you can see from the pier: open water beyond the last city blocks."]
  ],
  freedom: [
    ["Boston Common", "The trail begins on an open sweep of grass. The Common once served as a pasture and a military training ground. From here the red line slips into a much denser Boston, where a burial ground or an old meeting house can occupy the same block as a modern office tower. The red line links buildings that once served quite different purposes. The Old State House was a seat of government, while a meetinghouse gave a crowd somewhere to assemble and debate. Their proximity helps explain how quickly news could move between an official balcony and people gathered in the street."],
    ["Old State House and Old North Church", "Look for the balcony on the Old State House, where the Declaration of Independence was read to Bostonians in 1776. Farther north, the signal came from much higher up. Two lanterns hung in the Old North Church steeple in April 1775 to warn that British troops were crossing the water."],
    ["Charlestown", "Across the river, the streets climb toward a granite obelisk. The Bunker Hill Monument stands on Breed’s Hill, where much of the fighting actually took place. It makes an unusual finish to a trail named for events that were still far from settled."]
  ],
  vegas: [
    ["Mandalay Bay to the fountains", "Start beneath the gold towers at the south end of the Strip. The Luxor pyramid gives way to the turrets of Excalibur and then the skyline of New York-New York. At Bellagio the buildings suddenly step back from the boulevard, leaving a broad lake between the sidewalk and the hotel. Look back at the pyramid from a pedestrian bridge. From across the boulevard its dark glass makes one clean triangle. At ground level the entrances, palms and traffic break that shape into pieces. That change of scale explains a peculiarity of walking the Strip: a landmark can look close for a surprisingly long time."],
    ["The Venetian", "The next stretch trades open water for canals. A bell tower and the arches of a Venetian palace frame the resort entrance. Compare the scale of the bridges here with the fountains you just passed. Both use water to draw people off the sidewalk, in entirely different ways."],
    ["North to The STRAT", "Beyond the central resorts, the tower becomes an easy landmark to follow. Its narrow shaft looks almost detached from the observation pod overhead. Reaching its base completes the virtual route that began at Mandalay Bay."]
  ],
  centralpark: [
    ["South end and East Drive", "At the southern edge, Manhattan’s towers rise almost directly out of the trees. As the loop turns north, the long open lawn of Sheep Meadow gives way to rolling terrain. Farther up the east side, the Reservoir opens a stretch of sky rarely visible at street level."],
    ["The north end", "The park changes character around the Harlem Meer and North Woods. Water, rock outcrops and thick trees replace the broad lawns of the south. Harlem Hill gives this part of the drives a climb that is easy to miss on a flat map. Watch what happens to the skyline as the drive dips behind a rock outcrop or a belt of trees. The buildings are still close, but a small shift in elevation can hide an entire row of towers. Then a stretch of open water brings the city back into view across the park."],
    ["West Drive and the return", "Heading south puts the reservoir on the other side of the loop. The skyline gradually fills the view again. The finish is the same south end you started from, after a circuit of two remarkably different halves of one park."]
  ],
  goldengate: [
    ["Ocean Beach", "The opening scene is a long, straight Pacific horizon. Ocean Beach faces the open sea. Near its northern end, the coastline changes from a broad strip of sand to rock and headlands around the old Sutro Baths site."],
    ["Lands End", "The headland bends the route away from the open coast and toward the mouth of the bay. Cypress trees frame glimpses of the water. The bridge appears across the inlet in pieces between the trees before you get a clear view of its full span. From Lands End the gap between the headlands looks small enough to frame with your hands. Water from the bay passes through that opening on every ebb tide. The bridge takes its name from this passage, the Golden Gate, which already had a name long before anyone put a tower on either shore."],
    ["Baker Beach and the bridge", "At Baker Beach the southern tower rises beyond the rocks at the end of the sand. The final stretch brings you up into the Presidio and close to the bridge approach. The same tower that fit inside a distant postcard view now fills it."]
  ],
  appalachian: [
    ["Springer Mountain and the Smokies", "The northbound story starts on a wooded Georgia summit. By the Smokies, the trail follows the high country along the Tennessee–North Carolina line. On the highest ridges the forest changes to dark spruce and fir, a different world from the hardwood slopes below."],
    ["Shenandoah", "In Virginia the footpath shares the long Blue Ridge with Skyline Drive. A road overlook and a quiet patch of forest can lie surprisingly close together. Gaps in the trees reveal layer after layer of parallel ridges. On a map the Appalachians can look like a single mountain chain. On foot the trail repeatedly loses height at a gap and earns it back on the next ridge. Those gaps are also where roads can cross the mountains. A low point in a hiker’s day can be the most practical crossing for an entire valley."],
    ["White Mountains to Katahdin", "New Hampshire takes the trail above the trees onto exposed rock. Maine brings it back through forest and lake country before the climb on Katahdin. The northern finish is on the mountain itself, high above the woods that define so much of the journey."]
  ],
  boston: [
    ["Hopkinton to Wellesley", "The real race begins west of Boston on Main Street in Hopkinton. The early miles descend through Ashland and continue through Framingham and Natick. At Wellesley College, spectators form the cheering section runners call the Scream Tunnel. The road out of Hopkinton gives back elevation early. A downhill mile can feel easy on the lungs even while leg muscles work to slow each landing. That makes the timing of the Newton climbs especially interesting. Their height alone tells only part of the story when the runner has already spent so many miles descending and then crossing rolling ground."],
    ["The Newton hills", "By Newton, nearly two thirds of the distance is behind you and the course starts asking a different question. A series of climbs breaks up Commonwealth Avenue. Heartbreak Hill comes late in the series, when a modest rise can feel anything but modest."],
    ["Brookline to Boylston Street", "Beacon Street leads through Brookline toward Kenmore Square. The finish has two turns worth remembering, right onto Hereford and left onto Boylston. The last straightaway takes runners toward the Boston Public Library in Copley Square."]
  ],
  route66: [
    ["Chicago and St. Louis", "Picture the trip beginning among the tall buildings of Chicago. Southwest through Illinois, the old highway tied small towns to a much larger stream of travelers. A café, a filling station and a few motel rooms could make a family business out of one patch of roadside. St. Louis marks the Mississippi River crossing."],
    ["Tulsa and Oklahoma City", "Tulsa brings the road into a city shaped by oil, with Art Deco towers downtown. Across Oklahoma, stretches of older pavement, motor courts and signs still tell the story at car-window height. By Oklahoma City you have crossed much of the country your first roadside map would have unfolded to show."],
    ["Amarillo and Albuquerque", "The Texas Panhandle opens the view around Amarillo until even a single roadside sign stands out. In Albuquerque, Central Avenue carries the Route 66 story through the city. Old motel signs take on a second life after sunset, when their neon is easier to pick out. Think of a traveler arriving in town after sunset, when the buildings themselves fade from view. A motel vacancy sign, a café arrow and the glowing outline of a filling station supplied practical information as well as decoration. By the time you reach the Pacific, the surviving signs along the way amount to a roadside history of how Americans learned to travel by car."],
    ["Flagstaff to Santa Monica", "Flagstaff interrupts the desert picture with ponderosa pines and mountain air. Farther west, the Mojave stretches the gaps between towns before the road reaches metropolitan Los Angeles. Your virtual finish is at Santa Monica, where there is finally more ocean than highway ahead."]
  ]
};

function guideChapters(key) {
  return extraJourneys[key]?.guide || journeyGuides[key];
 }
function journeyGuide(key) {
  const chapters=guideChapters(key);
  if (!chapters) return '';
  return '<section class="journey-guide"><h3>Along the way</h3>' +
    chapters.map(([place, story]) => '<h4>' + place + '</h4><p>' + story + '</p>').join('') + '</section>';
}
