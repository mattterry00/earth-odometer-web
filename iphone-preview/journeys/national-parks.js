// Each park journey also has a matching ordered path in in-person/.
const nationalParkJourneys = [
  {
    "id": "walkarch",
    "name": "Double Arch",
    "park": "Arches National Park",
    "mode": "foot",
    "miles": 0.5,
    "art": "journeys/parks/walkarch-cover",
    "closingArt": "journeys/parks/walkarch-closing",
    "intro": "A sandy path in the Windows Section ends beneath two sandstone spans. Return across the open ground to the trailhead.",
    "points": [
      ["Double Arch trailhead", 0],
      ["Double Arch", 0.25],
      ["Double Arch trailhead finish", 0.5]
    ],
    "parkURL": "https://www.nps.gov/arch/index.htm",
    "location": [-109.538372, 38.688332],
    "guide": [
      ["Two arches, one foundation", "From the approach the two openings overlap. Closer to the base, their separate curves become clear, with one end of each span joining the same mass of rock."],
      ["Looking up", "The taller opening rises 112 feet. The short approach gives a sense of that height well before the rock fills your view."]
    ]
  },
  {
    "id": "walkbadl",
    "name": "Saddle Pass",
    "park": "Badlands National Park",
    "mode": "foot",
    "miles": 0.7,
    "art": "journeys/parks/walkbadl-cover",
    "closingArt": "journeys/parks/walkbadl-closing",
    "intro": "Climb the Badlands Wall from the prairie to Saddle Pass, then retrace the slope toward the White River Valley.",
    "points": [
      ["Saddle Pass trailhead", 0],
      ["Castle and Medicine Root junction", 0.35],
      ["Saddle Pass trailhead finish", 0.7]
    ],
    "parkURL": "https://www.nps.gov/badl/index.htm",
    "location": [-101.974314, 43.758252],
    "guide": [
      ["A wall made of layers", "The steep face of the Badlands Wall separates two levels of prairie. The view changes quickly as the trail rises through bands of exposed sediment."],
      ["At the saddle", "The Castle and Medicine Root trails meet near the top. This journey turns back here, looking down over the valley it started in."]
    ]
  },
  {
    "id": "walkbrca",
    "name": "Water Canyon on the Mossy Cave Trail",
    "park": "Bryce Canyon National Park",
    "mode": "foot",
    "miles": 0.6,
    "art": "journeys/parks/walkbrca-cover",
    "closingArt": "journeys/parks/walkbrca-closing",
    "intro": "Follow the creek upstream below orange hoodoos, then return along the same path. This shorter edition turns around in Water Canyon before the grotto spur.",
    "points": [
      ["Mossy Cave trailhead", 0],
      ["Water Canyon turnaround", 0.3],
      ["Mossy Cave trailhead finish", 0.6]
    ],
    "parkURL": "https://www.nps.gov/brca/index.htm",
    "location": [-112.110307, 37.665787],
    "guide": [
      ["A different view of Bryce", "Many Bryce trails begin on a high rim. This approach starts down in a drainage, so the rock towers appear overhead during the climb."],
      ["The Tropic Ditch", "Settlers directed irrigation water through Water Canyon in the 1890s. The flowing water gives this stretch of Bryce a different sound and a greener creek corridor."]
    ]
  },
  {
    "id": "walkgrca",
    "name": "South Kaibab to Ooh Aah Point",
    "park": "Grand Canyon National Park",
    "mode": "foot",
    "miles": 1.7,
    "art": "journeys/parks/walkgrca-cover",
    "closingArt": "journeys/parks/walkgrca-closing",
    "intro": "Descend the South Rim switchbacks to Ooh Aah Point, then climb the same trail back to the rim.",
    "points": [
      ["South Kaibab trailhead", 0],
      ["Ooh Aah Point", 0.85],
      ["South Kaibab trailhead finish", 1.7]
    ],
    "parkURL": "https://www.nps.gov/grca/index.htm",
    "location": [-112.083469, 36.053359],
    "guide": [
      ["Walking below the rim", "The switchbacks at the start put the trail against the canyon wall. Elevation lost on the way to the viewpoint becomes the climb on the return."],
      ["The view opens", "At Ooh Aah Point the canyon opens out from beside the trail. The South Kaibab continues much farther downhill, but this itinerary turns at the overlook."]
    ]
  },
  {
    "id": "walkglac",
    "name": "Avalanche Lake Shore",
    "park": "Glacier National Park",
    "mode": "foot",
    "miles": 5.1,
    "art": "journeys/parks/walkglac-cover",
    "closingArt": "journeys/parks/walkglac-closing",
    "intro": "Follow the Avalanche Lake Trail through forest to the water, continue along the shore to the end of the mapped trail, then return.",
    "points": [
      ["Avalanche Lake Trail junction on Trail of the Cedars", 0],
      ["Far shore of Avalanche Lake", 2.55],
      ["Avalanche Lake Trail junction on Trail of the Cedars finish", 5.1]
    ],
    "parkURL": "https://www.nps.gov/glac/index.htm",
    "location": [-113.814248, 48.676484],
    "guide": [
      ["From the cedars", "The Avalanche Lake Trail leaves the Trail of the Cedars and climbs through old-growth forest. The journey begins at that junction, reached on foot from the developed area."],
      ["Across the water", "Waterfalls mark the high slopes across the lake. Following the shore changes the angle of the view, with fallen timber framing the near water."]
    ]
  },
  {
    "id": "walkyell",
    "name": "Indian Pond to Storm Point",
    "park": "Yellowstone National Park",
    "mode": "foot",
    "miles": 2.0,
    "art": "journeys/parks/walkyell-cover",
    "closingArt": "journeys/parks/walkyell-closing",
    "intro": "Walk from Indian Pond to the windswept point on Yellowstone Lake. This edition returns along the same shoreward path.",
    "points": [
      ["Storm Point trailhead at Indian Pond", 0],
      ["Storm Point", 1.0],
      ["Storm Point trailhead at Indian Pond finish", 2.0]
    ],
    "parkURL": "https://www.nps.gov/yell/index.htm",
    "location": [-110.327722, 44.559424],
    "guide": [
      ["Meadow to lake", "The trail begins beside open meadow and a small pond. As the land gives way to Yellowstone Lake, the shoreline and open water take over the view."],
      ["Life on the point", "Yellow-bellied marmots live among the rocks near Storm Point. The exposed headland makes a striking contrast to the lodgepole woods nearby."]
    ]
  },
  {
    "id": "walkyose",
    "name": "May Lake",
    "park": "Yosemite National Park",
    "mode": "foot",
    "miles": 2.2,
    "art": "journeys/parks/walkyose-cover",
    "closingArt": "journeys/parks/walkyose-closing",
    "intro": "Climb from the May Lake parking area over granite and through conifers to a High Sierra lake, then retrace the trail.",
    "points": [
      ["May Lake parking area", 0],
      ["May Lake", 1.1],
      ["May Lake parking area finish", 2.2]
    ],
    "parkURL": "https://www.nps.gov/yose/index.htm",
    "location": [-119.491097, 37.832533],
    "guide": [
      ["Crossing the granite", "Trees give way to open slabs along the climb. Gaps in the forest reveal the shapes of distant granite summits, including Clouds Rest."],
      ["Below Mount Hoffmann", "May Lake lies beneath Mount Hoffmann. The lake is the turnaround on this outing, at the edge of a much larger network of high-country trails."]
    ]
  },
  {
    "id": "walkromo",
    "name": "Bear Lake Loop",
    "park": "Rocky Mountain National Park",
    "mode": "foot",
    "miles": 0.7,
    "art": "journeys/parks/walkromo-cover",
    "closingArt": "journeys/parks/walkromo-closing",
    "intro": "Circle Bear Lake and return to the entrance. The shifting reflections give each side of this short loop a different view.",
    "points": [
      ["Bear Lake trail entrance", 0],
      ["Bear Lake trail entrance finish", 0.7]
    ],
    "parkURL": "https://www.nps.gov/romo/index.htm",
    "location": [-105.645712, 40.311999],
    "guide": [
      ["A lake at elevation", "Bear Lake sits roughly 9,500 feet above sea level. Its forested shore offers a close view of the trees that grow high in the Rockies."],
      ["Looking across the lake", "The shoreline curves in and out beneath the trees. A few steps can change the view from nearby branches and rocks to a broad sweep of mountain skyline."]
    ]
  },
  {
    "id": "walkacad",
    "name": "Wonderland Coast",
    "park": "Acadia National Park",
    "mode": "foot",
    "miles": 1.5,
    "art": "journeys/parks/walkacad-cover",
    "closingArt": "journeys/parks/walkacad-closing",
    "intro": "Walk through coastal forest to the rocky Atlantic shore, then return to Seawall Road.",
    "points": [
      ["Wonderland trailhead on Seawall Road", 0],
      ["Wonderland shore", 0.75],
      ["Wonderland trailhead on Seawall Road finish", 1.5]
    ],
    "parkURL": "https://www.nps.gov/acad/index.htm",
    "location": [-68.320063, 44.233824],
    "guide": [
      ["Where the forest ends", "On the way out, tree cover gives way to a broad expanse of shore. The contrast is sharpest where the last branches frame the open water."],
      ["A world between tides", "Rockweed, barnacles and marine snails can occupy the same patch of shore. The retreating tide reveals pools where some of that life is easier to see."]
    ]
  },
  {
    "id": "walkzion",
    "name": "Canyon Overlook",
    "park": "Zion National Park",
    "mode": "foot",
    "miles": 1.0,
    "art": "journeys/parks/walkzion-cover",
    "closingArt": "journeys/parks/walkzion-closing",
    "intro": "Follow the trail from the east side of the Zion–Mount Carmel Tunnel to the overlook above Pine Creek Canyon and back.",
    "points": [
      ["Canyon Overlook trailhead", 0],
      ["Canyon Overlook", 0.5],
      ["Canyon Overlook trailhead finish", 1.0]
    ],
    "parkURL": "https://www.nps.gov/zion/index.htm",
    "location": [-112.940619, 37.213462],
    "guide": [
      ["Beside the tunnel", "The walk begins near the tunnel’s eastern entrance. While the road travels through rock, the trail stays outside on the canyon wall."],
      ["Above Pine Creek", "From the overlook, Pine Creek Canyon opens toward lower Zion Canyon. The out-and-back route retraces the rock ledges to the trailhead."]
    ]
  },
  {
    "id": "walkjotr",
    "name": "Ryan Mountain",
    "park": "Joshua Tree National Park",
    "mode": "foot",
    "miles": 2.8,
    "art": "journeys/parks/walkjotr-cover",
    "closingArt": "journeys/parks/walkjotr-closing",
    "intro": "Climb from the desert floor to the open summit of Ryan Mountain, then return down the same trail.",
    "points": [
      ["Ryan Mountain trailhead", 0],
      ["Ryan Mountain summit", 1.4],
      ["Ryan Mountain trailhead finish", 2.8]
    ],
    "parkURL": "https://www.nps.gov/jotr/index.htm",
    "location": [-116.135938, 34.002529],
    "guide": [
      ["Striped rock on the slope", "Pinto gneiss on Ryan Mountain has contrasting light and dark bands. It looks quite different from the rounded, lighter granite boulders for which the park is known."],
      ["At the summit", "The summit offers an all-around view over desert basins and distant ranges. Look for the irregular maze of outcrops known as the Wonderland of Rocks."]
    ]
  },
  {
    "id": "walksagu",
    "name": "Freeman Homestead Loop",
    "park": "Saguaro National Park",
    "mode": "foot",
    "miles": 1.1,
    "art": "journeys/parks/walksagu-cover",
    "closingArt": "journeys/parks/walksagu-closing",
    "intro": "Follow the desert loop past the old homestead site and through a sandy wash in the Rincon Mountain District.",
    "points": [
      ["Freeman Homestead trailhead", 0],
      ["Freeman Homestead trailhead finish", 1.1]
    ],
    "parkURL": "https://www.nps.gov/sagu/index.htm",
    "location": [-110.726038, 32.165213],
    "guide": [
      ["The homestead site", "An interpretive stop marks a homestead from the 1930s. Its setting places a chapter of local family history alongside the park’s saguaros."],
      ["Reading the wash", "The channel may be dry, but the sandy floor shows where water moves through the desert. Trees along the wash create patches of shelter for wildlife."]
    ]
  },
  {
    "id": "walkgrte",
    "name": "Taggart Lake Out and Back",
    "park": "Grand Teton National Park",
    "mode": "foot",
    "miles": 3.2,
    "art": "journeys/parks/walkgrte-cover",
    "closingArt": "journeys/parks/walkgrte-closing",
    "intro": "Cross sagebrush country and a wooded glacial moraine to the shore of Taggart Lake, then return to the trailhead.",
    "points": [
      ["Taggart Lake trailhead", 0],
      ["Taggart Lake shore", 1.6],
      ["Taggart Lake trailhead finish", 3.2]
    ],
    "parkURL": "https://www.nps.gov/grte/index.htm",
    "location": [-110.733005, 43.693179],
    "guide": [
      ["A ridge left by ice", "The trail climbs across debris piled up by a glacier. Aspen and lodgepole pines now grow on that moraine between the open flats and the lake."],
      ["At Avalanche Canyon", "Taggart Lake sits at the foot of Avalanche Canyon. The lake is one of several at the base of the Tetons whose position records the work of ice."]
    ]
  },
  {
    "id": "walkpefo",
    "name": "Blue Mesa Loop",
    "park": "Petrified Forest National Park",
    "mode": "foot",
    "miles": 1.0,
    "art": "journeys/parks/walkpefo-cover",
    "closingArt": "journeys/parks/walkpefo-closing",
    "intro": "Descend from the mesa, circle through banded badlands and climb back to the sun shelter.",
    "points": [
      ["Blue Mesa sun shelter", 0],
      ["Blue Mesa sun shelter finish", 1.0]
    ],
    "parkURL": "https://www.nps.gov/pefo/index.htm",
    "location": [-109.756264, 34.939434],
    "guide": [
      ["Bands of clay", "The blue and purple hills contain bentonite clay. From the trail, additional bands of peach and gray interrupt the colors that gave the mesa its name."],
      ["Beneath the rim", "Walking down from the shelter changes the scale of the formations. The same hills that appeared small from the rim rise above the path on the loop below."]
    ]
  },
  {
    "id": "walkgrba",
    "name": "Lehman Creek Ascent",
    "park": "Great Basin National Park",
    "mode": "foot",
    "miles": 3.2,
    "art": "journeys/parks/walkgrba-cover",
    "closingArt": "journeys/parks/walkgrba-closing",
    "intro": "Follow Lehman Creek uphill from Upper Lehman Creek Campground to the Wheeler Peak Campground area. This edition measures the one-way ascent.",
    "points": [
      ["Upper Lehman Creek Campground trailhead", 0],
      ["Wheeler Peak Campground area", 3.2]
    ],
    "parkURL": "https://www.nps.gov/grba/index.htm",
    "location": [-114.254061, 39.01305],
    "guide": [
      ["Along Lehman Creek", "The route gains elevation through meadow and aspen forest. Patches of open ground give way to denser stands as the creek draws the path up the mountain."],
      ["From campground to campground", "The upper trail ends near Wheeler Peak Campground, about 2,000 feet above the start. A return trip to the lower trailhead adds a second leg outside this journey."]
    ]
  },
  {
    "id": "walkcany",
    "name": "Grand View Point Rim Walk",
    "park": "Canyonlands National Park",
    "mode": "foot",
    "miles": 1.7,
    "art": "journeys/parks/walkcany-cover",
    "closingArt": "journeys/parks/walkcany-closing",
    "intro": "Follow the Island in the Sky rim beyond the first overlook to the end of the point, then retrace the stone path.",
    "points": [
      ["Grand View Point overlook", 0],
      ["End of the Grand View Point rim trail", 0.85],
      ["Grand View Point overlook finish", 1.7]
    ],
    "parkURL": "https://www.nps.gov/cany/index.htm",
    "location": [-109.856593, 38.310158],
    "guide": [
      ["Layers below the island", "The mesa stands above a series of shelves and deep cuts. The pale White Rim bench makes a visible step between the upper mesa and the canyons below."],
      ["The second viewpoint", "Grand View Point offers a broad view even at the first overlook. The rim walk continues out along the mesa for another angle on the canyon country."]
    ]
  },
  {
    "id": "walkcrla",
    "name": "Garfield Peak",
    "park": "Crater Lake National Park",
    "mode": "foot",
    "miles": 3.3,
    "art": "journeys/parks/walkcrla-cover",
    "closingArt": "journeys/parks/walkcrla-closing",
    "intro": "Climb from the Rim Village end of the Garfield Peak Trail to the summit overlooking the lake, then return.",
    "points": [
      ["Garfield Peak trail near Crater Lake Lodge", 0],
      ["Garfield Peak summit", 1.65],
      ["Garfield Peak trail near Crater Lake Lodge finish", 3.3]
    ],
    "parkURL": "https://www.nps.gov/crla/index.htm",
    "location": [-122.140236, 42.909622],
    "guide": [
      ["Leaving Rim Village", "The approach starts east of Crater Lake Lodge. As the trail climbs, views along the caldera rim spread out beyond the developed village."],
      ["Above the caldera", "From high on the rim, the shape of the basin is easier to read. The steep walls surround a lake that filled the volcanic depression after Mount Mazama collapsed."]
    ]
  },
  {
    "id": "walklavo",
    "name": "Lassen Peak",
    "park": "Lassen Volcanic National Park",
    "mode": "foot",
    "miles": 5.0,
    "art": "journeys/parks/walklavo-cover",
    "closingArt": "journeys/parks/walklavo-closing",
    "intro": "Follow the switchbacks up the volcanic dome to the summit area and return to the trailhead.",
    "points": [
      ["Lassen Peak trailhead", 0],
      ["Lassen Peak summit area", 2.5],
      ["Lassen Peak trailhead finish", 5.0]
    ],
    "parkURL": "https://www.nps.gov/lavo/index.htm",
    "location": [-121.505736, 40.474854],
    "guide": [
      ["A mountain built of thick lava", "Lassen Peak is a dome made of dacite. Viscous lava piled up around its vent, helping give the mountain the steep profile visible from the trail."],
      ["The summit crater", "Eruptions between 1914 and 1917 opened and enlarged a crater near the top. The summit landscape records those comparatively recent changes to a much older dome."]
    ]
  },
  {
    "id": "walkmora",
    "name": "Shriner Peak Lookout",
    "park": "Mount Rainier National Park",
    "mode": "foot",
    "miles": 7.9,
    "art": "journeys/parks/walkmora-cover",
    "closingArt": "journeys/parks/walkmora-closing",
    "intro": "Climb through forest to the exposed ridge and historic fire lookout on Shriner Peak, then descend by the same route.",
    "points": [
      ["Shriner Peak trailhead on State Route 123", 0],
      ["Shriner Peak fire lookout", 3.95],
      ["Shriner Peak trailhead on State Route 123 finish", 7.9]
    ],
    "parkURL": "https://www.nps.gov/mora/index.htm",
    "location": [-121.555134, 46.801918],
    "guide": [
      ["From shade to ridgeline", "The forest cover changes as the trail rises to a sun-exposed ridge. From the upper slopes Mount Rainier comes into view across the park’s eastern wilderness."],
      ["A lookout with a purpose", "Shriner Peak is one of the park’s historic fire lookout sites. Its wide field of view once helped observers watch for smoke across the surrounding terrain."]
    ]
  },
  {
    "id": "walkolym",
    "name": "Hall of Mosses",
    "park": "Olympic National Park",
    "mode": "foot",
    "miles": 0.9,
    "art": "journeys/parks/walkolym-cover",
    "closingArt": "journeys/parks/walkolym-closing",
    "intro": "Follow the signed Hall of Mosses path into a loop of moss-hung trees in the Hoh Rain Forest, then return to the junction.",
    "points": [
      ["Hall of Mosses signed trail junction", 0],
      ["Hall of Mosses signed trail junction finish", 0.9]
    ],
    "parkURL": "https://www.nps.gov/olym/index.htm",
    "location": [-123.934218, 47.861426],
    "guide": [
      ["Bigleaf maples", "The curving limbs of bigleaf maples support curtains of moss. The moss grows on the branches, catching moisture from the humid forest air."],
      ["Under the canopy", "As the trail circles the grove, look down as well as up. Ferns cover parts of the forest floor beneath branches that hold an entirely different layer of green."]
    ]
  },
  {
    "id": "eocadillac",
    "name": "Cadillac Summit Road",
    "park": "Acadia National Park",
    "mode": "road",
    "miles": 2.9,
    "art": "journeys/parks/eocadillac-cover",
    "closingArt": "journeys/parks/eocadillac-closing",
    "intro": "Climb through the evergreen woods of Mount Desert Island to an open granite summit above Frenchman Bay.",
    "points": [
      ["Park Loop Road turnoff", 0],
      ["Cadillac summit parking", 2.9]
    ],
    "parkURL": "https://www.nps.gov/acad/index.htm",
    "location": [-68.231238, 44.370618],
    "guide": [
      ["Pink granite", "Cadillac’s pale pink granite began as molten rock underground. Erosion exposed it, and glacial ice later scraped the surface. The open ledges around the summit reveal both parts of that history."],
      ["Islands in the bay", "From the summit area, the Porcupine Islands rise from Frenchman Bay beyond Bar Harbor. The drive ends at the parking area, where a separate footpath follows the granite crest."]
    ]
  },
  {
    "id": "eojenny",
    "name": "Jenny Lake Scenic Drive",
    "park": "Grand Teton National Park",
    "mode": "road",
    "miles": 4.0,
    "art": "journeys/parks/eojenny-cover",
    "closingArt": "journeys/parks/eojenny-closing",
    "intro": "Turn toward the jagged Teton skyline, pass the Cathedral Group Turnout and follow the wooded eastern side of Jenny Lake.",
    "points": [
      ["North Jenny Lake Junction", 0],
      ["Jenny Lake Overlook", 3.0],
      ["Teton Park Road near South Jenny Lake", 4.0]
    ],
    "parkURL": "https://www.nps.gov/grte/index.htm",
    "location": [-110.702127, 43.790194],
    "guide": [
      ["Across the flats", "The Cathedral Group Turnout faces the high peaks across a broad, comparatively flat valley. With little foreground relief, the steep rise of the Teton Range is especially easy to see."],
      ["A lake below the peaks", "Ice flowing from Cascade Canyon carved the basin that holds Jenny Lake. The scenic drive follows the wooded lakeshore before returning to Teton Park Road near South Jenny Lake."]
    ]
  },
  {
    "id": "eosunroad",
    "name": "Going-to-the-Sun Road",
    "park": "Glacier National Park",
    "mode": "road",
    "miles": 48.0,
    "art": "journeys/parks/eosunroad-cover",
    "closingArt": "journeys/parks/eosunroad-closing",
    "intro": "Cross Glacier from the Lake McDonald side to St. Mary, winding above the tree line at Logan Pass.",
    "points": [
      ["Apgar Visitor Center junction", 0],
      ["The Loop", 22.2],
      ["St. Mary at US 89", 48.0]
    ],
    "parkURL": "https://www.nps.gov/glac/index.htm",
    "location": [-113.988616, 48.521758],
    "guide": [
      ["The Loop", "On the western climb, the road doubles back at The Loop. Higher up, views open across the valley toward Bird Woman Falls and the slopes beneath the Garden Wall."],
      ["Across the divide", "At Logan Pass the road crosses the Continental Divide. The eastern descent trades the Lake McDonald drainage for a series of views along the length of St. Mary Lake."]
    ]
  },
  {
    "id": "eofirehole",
    "name": "Firehole Canyon Drive",
    "park": "Yellowstone National Park",
    "mode": "road",
    "miles": 2.2,
    "art": "journeys/parks/eofirehole-cover",
    "closingArt": "journeys/parks/eofirehole-closing",
    "intro": "Follow the Firehole River upstream on the one-way canyon road past volcanic cliffs and Firehole Falls.",
    "points": [
      ["Northern entrance near Madison Junction", 0],
      ["Southern exit to Grand Loop Road", 2.2]
    ],
    "parkURL": "https://www.nps.gov/yell/index.htm",
    "location": [-110.85862, 44.638898],
    "guide": [
      ["A canyon in lava", "The river cuts through lava flows as it approaches Madison Junction. From the road, dark canyon walls frame a stretch of white water quite unlike the nearby broad geyser basins."],
      ["Firehole Falls", "At Firehole Falls the river drops abruptly over a rock ledge. The one-way drive continues upstream and rejoins the main park road at the southern end of the canyon."]
    ]
  },
  {
    "id": "eobearlake",
    "name": "Bear Lake Road",
    "park": "Rocky Mountain National Park",
    "mode": "road",
    "miles": 9.2,
    "art": "journeys/parks/eobearlake-cover",
    "closingArt": "journeys/parks/eobearlake-closing",
    "intro": "Travel from the open meadows of the eastern park into the steep, forested basin that holds Bear Lake.",
    "points": [
      ["Beaver Meadows road junction", 0],
      ["Bear Lake parking approach", 9.2]
    ],
    "parkURL": "https://www.nps.gov/romo/index.htm",
    "location": [-105.585102, 40.365892],
    "guide": [
      ["Moraine Park", "Glaciers carried rock and sediment down from the high country. The long accumulation of debris along the valley helps explain why this broad meadow carries the name Moraine Park."],
      ["A lake at road’s end", "Spruce and fir surround Bear Lake beneath the high summits. The parking area is the finish of the drive and the beginning of several separate walking routes."]
    ]
  },
  {
    "id": "eoglacierpoint",
    "name": "Badger Pass to Glacier Point",
    "park": "Yosemite National Park",
    "mode": "road",
    "miles": 10.7,
    "art": "journeys/parks/eoglacierpoint-cover",
    "closingArt": "journeys/parks/eoglacierpoint-closing",
    "intro": "Leave Badger Pass and follow the forested Glacier Point Road to the cliff above Yosemite Valley.",
    "points": [
      ["Badger Pass Ski Area junction", 0],
      ["Mono Meadow Trailhead", 5.3],
      ["Glacier Point parking", 10.7]
    ],
    "parkURL": "https://www.nps.gov/yose/index.htm",
    "location": [-119.664941, 37.66423],
    "guide": [
      ["Forest between the overlooks", "Most of this high-country approach passes through forest. Trailheads along the road lead toward meadows and granite domes long before the final overlook opens the view into Yosemite Valley."],
      ["Looking across the valley", "From the Glacier Point overlook, Half Dome stands across the valley and Yosemite Falls spills down the opposite wall when water is flowing. A short walk connects parking with the overlook."]
    ]
  },
  {
    "id": "eobeargulch",
    "name": "Bear Gulch Road",
    "park": "Pinnacles National Park",
    "mode": "road",
    "miles": 2.7,
    "art": "journeys/parks/eobeargulch-cover",
    "closingArt": "journeys/parks/eobeargulch-closing",
    "intro": "Enter Pinnacles from the east and wind into Bear Gulch, where cliffs and boulder-filled passages rise above the woodland.",
    "points": [
      ["East entrance road near Bench Trailhead", 0],
      ["Moses Spring parking at Bear Gulch", 2.7]
    ],
    "parkURL": "https://www.nps.gov/pinn/index.htm",
    "location": [-121.153406, 36.488079],
    "guide": [
      ["Pieces of a volcano", "The pinnacles are remnants of an ancient volcanic landscape. Erosion has left towers, walls and narrow gullies visible on the east side of the park around Bear Gulch."],
      ["A roof of boulders", "At Bear Gulch, fallen boulders wedged into a narrow canyon helped form a talus cave. The drive ends at the Moses Spring parking area before the trail toward the cave."]
    ]
  },
  {
    "id": "eokeysview",
    "name": "Keys View Road",
    "park": "Joshua Tree National Park",
    "mode": "road",
    "miles": 5.4,
    "art": "journeys/parks/eokeysview-cover",
    "closingArt": "journeys/parks/eokeysview-closing",
    "intro": "Cross Joshua tree country to a desert mountain crest overlooking the Coachella Valley.",
    "points": [
      ["Park Boulevard turnoff", 0],
      ["Keys View parking", 5.4]
    ],
    "parkURL": "https://www.nps.gov/jotr/index.htm",
    "location": [-116.1633, 33.991748],
    "guide": [
      ["From plateau to ridge", "The approach through the park’s high desert gives little warning of the drop beyond the ridge. Keys View stands on the crest of the Little San Bernardino Mountains."],
      ["Reading the valley", "From the overlook, the Coachella Valley spreads out below, with the San Andreas Fault running along its length. On clear days, distant mountain ranges outline the far side."]
    ]
  },
  {
    "id": "eodantesview",
    "name": "Dantes View Road",
    "park": "Death Valley National Park",
    "mode": "road",
    "miles": 13.2,
    "art": "journeys/parks/eodantesview-cover",
    "closingArt": "journeys/parks/eodantesview-closing",
    "intro": "Climb from the Highway 190 junction into the Black Mountains for a view down to the salt flats of Badwater Basin.",
    "points": [
      ["Highway 190 turnoff", 0],
      ["Dantes View overlook parking", 13.2]
    ],
    "parkURL": "https://www.nps.gov/deva/index.htm",
    "location": [-116.709179, 36.36307],
    "guide": [
      ["Looking into the basin", "Seen from above, the white salt flats on the valley floor mark places where water collected and evaporated. Badwater Basin lies far below the overlook in the Black Mountains."],
      ["Across Death Valley", "The Panamint Range forms the western wall of the valley. From this high viewpoint, its dark slopes and the bright salt flats fit together in one wide view."]
    ]
  },
  {
    "id": "eobadlands",
    "name": "Badlands Loop Road",
    "park": "Badlands National Park",
    "mode": "road",
    "miles": 27.7,
    "art": "journeys/parks/eobadlands-cover",
    "closingArt": "journeys/parks/eobadlands-closing",
    "intro": "Follow Highway 240 across the North Unit, weaving between layered rock walls and open stretches of mixed-grass prairie.",
    "points": [
      ["Northeast park entrance", 0],
      ["Pinnacles park entrance", 27.7]
    ],
    "parkURL": "https://www.nps.gov/badl/index.htm",
    "location": [-101.905083, 43.792063],
    "guide": [
      ["A striped landscape", "Rain and wind wear away the exposed sedimentary rock of the Badlands. Successive layers show up as contrasting bands across the spires, ridges and deeply cut slopes."],
      ["Yellow Mounds", "The Yellow Mounds add mustard, red and violet tones to the drive. Their colors tell a different chapter of the landscape’s history, including soils that developed on ancient surfaces."]
    ]
  },
  {
    "id": "eograndview",
    "name": "Island in the Sky to Grand View Point",
    "park": "Canyonlands National Park",
    "mode": "road",
    "miles": 12.1,
    "art": "journeys/parks/eograndview-cover",
    "closingArt": "journeys/parks/eograndview-closing",
    "intro": "Travel south along the top of Island in the Sky to the broad canyon panorama at Grand View Point.",
    "points": [
      ["Island in the Sky Visitor Center junction", 0],
      ["Mesa Arch turnoff", 6.2],
      ["Grand View Point parking entrance", 12.1]
    ],
    "parkURL": "https://www.nps.gov/cany/index.htm",
    "location": [-109.820219, 38.461078],
    "guide": [
      ["The mesa top", "Between overlooks, the route crosses a deceptively level mesa. A short distance beyond the road, the land drops in a succession of benches and cliffs toward the rivers below."],
      ["A white rim", "At Grand View Point a pale shelf traces the contours of the canyons below. That sandstone bench gives the winding White Rim backcountry road its name."]
    ]
  },
  {
    "id": "eofruita",
    "name": "Fruita to Capitol Gorge",
    "park": "Capitol Reef National Park",
    "mode": "road",
    "miles": 8.0,
    "art": "journeys/parks/eofruita-cover",
    "closingArt": "journeys/parks/eofruita-closing",
    "intro": "Leave the orchards of Fruita and follow the paved Scenic Drive along the tilted sandstone of Capitol Reef.",
    "points": [
      ["Fruita Visitor Center junction", 0],
      ["Slickrock Divide", 5.9],
      ["Capitol Gorge road junction", 8.0]
    ],
    "parkURL": "https://www.nps.gov/care/index.htm",
    "location": [-111.261246, 38.291583],
    "guide": [
      ["Water and orchards", "In Fruita, irrigation made orchards possible at the meeting of desert waterways. Beyond the settled valley, bare cliffs and rubble slopes increasingly dominate the view from the road."],
      ["At the fold", "The Waterpocket Fold bends rock layers across the landscape. Washes and gorges cut into those tilted layers, and the paved journey ends where the road toward Capitol Gorge begins."]
    ]
  },
  {
    "id": "eobluemesa",
    "name": "Blue Mesa Approach",
    "park": "Petrified Forest National Park",
    "mode": "road",
    "miles": 1.7,
    "art": "journeys/parks/eobluemesa-cover",
    "closingArt": "journeys/parks/eobluemesa-closing",
    "intro": "Turn east from the main park road and climb to the start of the Blue Mesa scenic loop.",
    "points": [
      ["Petrified Forest Road junction", 0],
      ["Blue Mesa scenic loop entrance", 1.7]
    ],
    "parkURL": "https://www.nps.gov/pefo/index.htm",
    "location": [-109.78462, 34.921524],
    "guide": [
      ["A change in color", "Blue Mesa takes its name from the cool colors of its badlands. Gray, lavender and blue bands contrast with the warmer red terrain elsewhere in Petrified Forest."],
      ["At the loop entrance", "This journey covers the shared approach to the loop. Beyond the finish, the circuit reaches the Blue Mesa trailhead, where a footpath descends among the banded hills."]
    ]
  },
  {
    "id": "eomahogany",
    "name": "Mahogany Hammock Road",
    "park": "Everglades National Park",
    "mode": "road",
    "miles": 1.8,
    "art": "journeys/parks/eomahogany-cover",
    "closingArt": "journeys/parks/eomahogany-closing",
    "intro": "Leave the open wetlands for the edge of a subtropical hardwood forest on the Mahogany Hammock spur.",
    "points": [
      ["Main Park Road turnoff", 0],
      ["Mahogany Hammock trail parking", 1.8]
    ],
    "parkURL": "https://www.nps.gov/ever/index.htm",
    "location": [-80.814655, 25.341489],
    "guide": [
      ["An island of trees", "In the Everglades, even a small rise can change which plants thrive. A hardwood hammock grows on slightly higher ground amid the lower, wetter surrounding landscape."],
      ["Under the canopy", "The road ends beside a boardwalk into the hammock. Mahogany and gumbo-limbo trees form part of its canopy, with air plants perched above the forest floor."]
    ]
  },
  {
    "id": "eolassen",
    "name": "Lassen Volcanic Highway",
    "park": "Lassen Volcanic National Park",
    "mode": "road",
    "miles": 28.0,
    "art": "journeys/parks/eolassen-cover",
    "closingArt": "journeys/parks/eolassen-closing",
    "intro": "Cross the volcanic highlands from the southwest station to Manzanita Lake, passing Lake Helen beneath Lassen Peak.",
    "points": [
      ["Southwest Entrance Station", 0],
      ["Kings Creek Falls Trailhead", 12.1],
      ["Manzanita Lake Entrance Station", 28.0]
    ],
    "parkURL": "https://www.nps.gov/lavo/index.htm",
    "location": [-121.533723, 40.436085],
    "guide": [
      ["Road around the lake", "The highway curves around the shore of Lake Helen beneath Lassen Peak. A high basin holds the water amid slopes shaped by volcanic activity and glacial ice."],
      ["Toward Manzanita Lake", "The route winds down from the high volcanic terrain toward forest near Manzanita Lake. Seasonal snow can close the mountain crossing even when the entrance areas remain accessible."]
    ]
  },
  {
    "id": "eomesatop",
    "name": "Mesa Top Archaeology Loop",
    "park": "Mesa Verde National Park",
    "mode": "road",
    "miles": 3.2,
    "art": "journeys/parks/eomesatop-cover",
    "closingArt": "journeys/parks/eomesatop-closing",
    "intro": "Follow the one-way portion of Mesa Top Loop Road through a landscape of early homes, pueblos and canyon overlooks.",
    "points": [
      ["One-way loop entrance on Chapin Mesa", 0],
      ["Sun Point Pueblo", 1.6],
      ["Return to the loop junction", 3.2]
    ],
    "parkURL": "https://www.nps.gov/meve/index.htm",
    "location": [-108.485439, 37.174749],
    "guide": [
      ["Homes on the mesa", "Early pithouses built partly below ground are among the sites featured on this drive. Later stone pueblos show how Ancestral Pueblo people changed the way they built on the mesa."],
      ["Looking across the canyon", "Sun Point View and the area near Sun Temple offer different angles across the canyon toward cliff dwellings. Roadside stops connect the story of the mesa top with homes tucked under rock ledges."]
    ]
  },
  {
    "id": "eodesertview",
    "name": "Desert View Drive",
    "park": "Grand Canyon National Park",
    "mode": "road",
    "miles": 24.6,
    "art": "journeys/parks/eodesertview-cover",
    "closingArt": "journeys/parks/eodesertview-closing",
    "intro": "Take the South Rim road east past canyon overlooks and the Desert View area to the park boundary.",
    "points": [
      ["South Rim village road junction", 0],
      ["Moran Point turnoff", 14.6],
      ["East park boundary on State Route 64", 24.6]
    ],
    "parkURL": "https://www.nps.gov/grca/index.htm",
    "location": [-112.105576, 36.05232],
    "guide": [
      ["Changes along the rim", "From one overlook to the next, projecting rock formations cut off one view and open another. Farther east, the broad sweep of the Colorado River becomes easier to pick out."],
      ["Desert View Watchtower", "Mary Colter designed the stone Watchtower at Desert View, drawing on ancestral Puebloan architecture. The drive continues beyond the Desert View turnoff to the eastern park boundary."]
    ]
  },
  {
    "id": "eochisos",
    "name": "Chisos Basin Road",
    "park": "Big Bend National Park",
    "mode": "road",
    "miles": 6.4,
    "art": "journeys/parks/eochisos-cover",
    "closingArt": "journeys/parks/eochisos-closing",
    "intro": "Climb out of the Chihuahuan Desert, cross into the Chisos Mountains and descend into the mountain basin.",
    "points": [
      ["Basin Road junction", 0],
      ["Chisos Basin lodge parking", 6.4]
    ],
    "parkURL": "https://www.nps.gov/bibe/index.htm",
    "location": [-103.256409, 29.33449],
    "guide": [
      ["A mountain island", "With elevation, the desert scrub gives way to woodland. The Chisos are an island of cooler mountain habitat surrounded on every side by the hotter Chihuahuan Desert."],
      ["The Window", "The basin is enclosed by peaks except for openings such as the Window, a notch through which runoff escapes. From near the finish, the notch frames distant desert terrain."]
    ]
  },
  {
    "id": "eohurricane",
    "name": "Hurricane Ridge Road",
    "park": "Olympic National Park",
    "mode": "road",
    "miles": 17.4,
    "art": "journeys/parks/eohurricane-cover",
    "closingArt": "journeys/parks/eohurricane-closing",
    "intro": "Climb from Port Angeles through the forest at Heart O’ the Hills to the open subalpine country of Hurricane Ridge.",
    "points": [
      ["Port Angeles Visitor Center junction", 0],
      ["Heart O’ the Hills", 5.3],
      ["Hurricane Ridge parking", 17.4]
    ],
    "parkURL": "https://www.nps.gov/olym/index.htm",
    "location": [-123.425041, 48.098685],
    "guide": [
      ["Through the forest", "The road passes the Heart O’ the Hills area before winding higher. As the climb continues, breaks in the trees begin to reveal the scale of the mountains beyond."],
      ["The ridge opens up", "Near the upper parking area, subalpine meadows replace stretches of dense forest. On clear days the ridgeline offers a long view into the interior of the Olympic Mountains."]
    ]
  },
  {
    "id": "eosunrise",
    "name": "Sunrise Road",
    "park": "Mount Rainier National Park",
    "mode": "road",
    "miles": 15.3,
    "art": "journeys/parks/eosunrise-cover",
    "closingArt": "journeys/parks/eosunrise-closing",
    "intro": "Follow the eastern approach to Sunrise, climbing from the White River country to the high slopes facing Mount Rainier.",
    "points": [
      ["State Route 410 junction", 0],
      ["Wonderland Trail crossing", 4.2],
      ["Sunrise parking", 15.3]
    ],
    "parkURL": "https://www.nps.gov/mora/index.htm",
    "location": [-121.535814, 46.915612],
    "guide": [
      ["From river to ridge", "The White River drains the eastern side of Mount Rainier. The road climbs away from its valley through forest and increasingly broad turns toward Sunrise Point."],
      ["At Sunrise", "The parking area sits below Sourdough Ridge in open subalpine terrain. Nearby viewpoints look toward the Emmons Glacier and the broad valley that carries meltwater away from the mountain."]
    ]
  }
];

for (const park of nationalParkJourneys) {
 const {id, park: region, location, ...route} = park;
 extraJourneys[id] = {
  ...route, region, collection: 'National Parks', roadBook: true,
  stamp: route.closingArt, scene: {location},
  checkpointArt: route.points.slice(1).map((_, index) =>
   index === route.points.length - 2 ? route.closingArt : route.art)
 };
}
