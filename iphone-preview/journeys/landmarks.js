const landmarkJourneys = [
  {
    "id": "brooklyn",
    "name": "Brooklyn Bridge Promenade",
    "region": "New York City",
    "mode": "foot",
    "miles": 1.46,
    "art": "journeys/landmarks/brooklyn",
    "closingArt": "journeys/landmarks/brooklyn-finish",
    "intro": "Walk from Manhattan promenade entrance to Tillary Street exit via Brooklyn Bridge towers.",
    "points": [
      [
        "Manhattan promenade entrance",
        0
      ],
      [
        "Brooklyn Bridge towers",
        0.54
      ],
      [
        "Tillary Street exit",
        1.46
      ]
    ],
    "location": [
      -73.989918,
      40.695722
    ],
    "guide": [
      [
        "A crossing above the traffic",
        "When the bridge opened in 1883, the East River still separated two independent cities. Walk between the stone towers and look along the diagonal stays toward Brooklyn, which joined New York City in 1898."
      ],
      [
        "Reading the cables",
        "The thick main cables dip between the towers. The slender vertical suspenders hang from them to carry the deck. The raised promenade lets you see both systems from the middle of the bridge."
      ]
    ]
  },
  {
    "id": "sanantonio",
    "name": "San Antonio River Walk",
    "region": "San Antonio, Texas",
    "mode": "foot",
    "miles": 0.42,
    "art": "journeys/landmarks/sanantonio",
    "closingArt": "journeys/landmarks/sanantonio-finish",
    "intro": "Walk from Arneson River Theatre to Commerce Street river landing via River Bend.",
    "points": [
      [
        "Arneson River Theatre",
        0
      ],
      [
        "River Bend",
        0.21
      ],
      [
        "Commerce Street river landing",
        0.42
      ]
    ],
    "location": [
      -98.488106,
      29.423987
    ],
    "guide": [
      [
        "A theater split by a river",
        "At the Arneson River Theatre the audience sits on grassy steps and the performers occupy the opposite bank. The water between them doubles as a very unusual orchestra pit."
      ],
      [
        "Below street level",
        "Stairs bring the bustle of downtown within earshot, then drop you back beside cypress trunks and low bridges. This winding bend survived plans to straighten the river after a devastating flood."
      ]
    ]
  },
  {
    "id": "chicagoriver",
    "name": "Chicago Riverwalk",
    "region": "Chicago, Illinois",
    "mode": "foot",
    "miles": 0.81,
    "art": "journeys/landmarks/chicagoriver",
    "closingArt": "journeys/landmarks/chicagoriver-finish",
    "intro": "Walk from Lake Street bridge to DuSable Bridge via LaSalle Street bridge.",
    "points": [
      [
        "Lake Street bridge",
        0
      ],
      [
        "LaSalle Street bridge",
        0.3
      ],
      [
        "DuSable Bridge",
        0.81
      ]
    ],
    "location": [
      -87.624461,
      41.888375
    ],
    "guide": [
      [
        "The city beneath the streets",
        "Chicago’s river was a working freight corridor before the downtown banks became a continuous public walk. From below Wacker Drive you can still see the layers of roads that serve the buildings above."
      ],
      [
        "Bridges that open",
        "Look for the little houses at the ends of the bridges. They sheltered the operators who raised the steel leaves to let vessels pass between Lake Michigan and the river."
      ]
    ]
  },
  {
    "id": "oldcity",
    "name": "Philadelphia Old City Walk",
    "region": "Philadelphia, Pennsylvania",
    "mode": "foot",
    "miles": 0.79,
    "art": "journeys/landmarks/oldcity",
    "closingArt": "journeys/landmarks/oldcity-finish",
    "intro": "Walk from Independence Hall to Elfreth’s Alley via Christ Church.",
    "points": [
      [
        "Independence Hall",
        0
      ],
      [
        "Christ Church",
        0.56
      ],
      [
        "Elfreth’s Alley",
        0.79
      ]
    ],
    "location": [
      -75.142188,
      39.952748
    ],
    "guide": [
      [
        "A city argues for independence",
        "The Pennsylvania State House became known as Independence Hall after delegates met here to debate the country’s future. From its broad brick façade, the walk heads toward the smaller scale of the riverfront streets."
      ],
      [
        "An alley of working homes",
        "On Elfreth’s Alley, narrow lots and street-facing doors preserve the feel of a neighborhood built for tradespeople. The houses are still homes, and their steps put everyday life close to the pavement."
      ]
    ]
  },
  {
    "id": "floridakeys",
    "name": "Across the Seven Mile Bridge",
    "region": "Florida Keys",
    "mode": "road",
    "miles": 7.92,
    "art": "journeys/landmarks/floridakeys",
    "closingArt": "journeys/landmarks/floridakeys-finish",
    "intro": "Drive from Marathon approach to Little Duck Key via Seven Mile Bridge.",
    "points": [
      [
        "Marathon approach",
        0
      ],
      [
        "Seven Mile Bridge",
        4.3
      ],
      [
        "Little Duck Key",
        7.92
      ]
    ],
    "location": [
      -81.233553,
      24.679801
    ],
    "guide": [
      [
        "A railway across the water",
        "The original Seven Mile Bridge carried trains on the Overseas Railroad. Near Pigeon Key you can see how little dry ground was available for the workers who built this crossing."
      ],
      [
        "Two generations of bridges",
        "Today’s highway runs alongside portions of the older structure. Watch the two lines separate across open water on the way from the Marathon side toward Little Duck Key."
      ]
    ]
  },
  {
    "id": "morrobay",
    "name": "Morro Bay to Cayucos",
    "region": "California coast",
    "mode": "road",
    "miles": 8.19,
    "art": "journeys/landmarks/morrobay",
    "closingArt": "journeys/landmarks/morrobay-finish",
    "intro": "Drive from Morro Rock waterfront to Cayucos Pier approach via Highway 1 at Toro Creek.",
    "points": [
      [
        "Morro Rock waterfront",
        0
      ],
      [
        "Highway 1 at Toro Creek",
        4.23
      ],
      [
        "Cayucos Pier approach",
        8.19
      ]
    ],
    "location": [
      -120.905318,
      35.449308
    ],
    "guide": [
      [
        "A rock above the harbor",
        "Morro Rock is a remnant of ancient volcanic activity. Low harbor buildings and the sand spit make its rounded outline especially easy to recognize from the waterfront where the route begins."
      ],
      [
        "A coast road to the pier",
        "North of Morro Bay, the highway draws close to the shore before reaching Cayucos. The pier marks a town whose early wharf gave coastal vessels a place to load local produce."
      ]
    ]
  },
  {
    "id": "columbiagorge",
    "name": "Historic Columbia River Highway",
    "region": "Oregon",
    "mode": "road",
    "miles": 5.93,
    "art": "journeys/landmarks/columbiagorge",
    "closingArt": "journeys/landmarks/columbiagorge-finish",
    "intro": "Drive from Vista House to Bridal Veil Falls approach via Latourell Falls.",
    "points": [
      [
        "Vista House",
        0
      ],
      [
        "Latourell Falls",
        2.45
      ],
      [
        "Bridal Veil Falls approach",
        5.93
      ]
    ],
    "location": [
      -122.180451,
      45.555189
    ],
    "guide": [
      [
        "A road built for the view",
        "Vista House stands high above the Columbia River at Crown Point. The historic highway was designed to bring early motorists to perspectives like this while negotiating the steep walls of the gorge."
      ],
      [
        "Into the waterfall country",
        "West of Bridal Veil the highway winds between forested slopes and basalt cliffs. Near Latourell Creek the landscape that looked broad and distant from Crown Point closes in around the road."
      ]
    ]
  },
  {
    "id": "monterey",
    "name": "Monterey’s Ocean View Boulevard",
    "region": "Monterey Peninsula, California",
    "mode": "road",
    "miles": 3.34,
    "art": "journeys/landmarks/monterey",
    "closingArt": "journeys/landmarks/monterey-finish",
    "intro": "Drive from Cannery Row to Asilomar State Beach via Lovers Point.",
    "points": [
      [
        "Cannery Row",
        0
      ],
      [
        "Lovers Point",
        1.36
      ],
      [
        "Asilomar State Beach",
        3.34
      ]
    ],
    "location": [
      -121.941326,
      36.620065
    ],
    "guide": [
      [
        "The working bay",
        "Cannery Row once packed sardines landed by Monterey’s fishing fleet. The old industrial buildings hug the shoreline because the water connected the boats, the canneries and their markets."
      ],
      [
        "The edge of the peninsula",
        "Beyond Lovers Point the waterfront grows more exposed. The road rounds the peninsula toward Asilomar, trading the shelter of Monterey Bay for rock shelves and the open Pacific."
      ]
    ]
  },
  {
    "id": "tahoe",
    "name": "Lake Tahoe’s East Shore",
    "region": "Nevada",
    "mode": "road",
    "miles": 17.45,
    "art": "journeys/landmarks/tahoe",
    "closingArt": "journeys/landmarks/tahoe-finish",
    "intro": "Drive from Incline Village to Cave Rock via Sand Harbor approach.",
    "points": [
      [
        "Incline Village",
        0
      ],
      [
        "Sand Harbor approach",
        4.19
      ],
      [
        "Cave Rock",
        17.45
      ]
    ],
    "location": [
      -119.947996,
      39.043749
    ],
    "guide": [
      [
        "The basin and the shore",
        "Lake Tahoe lies high in the Sierra Nevada, ringed by mountain ridges. On the Nevada shore the highway alternates between wooded slopes and openings above the clear water."
      ],
      [
        "Rock on the east shore",
        "Sand Harbor is known for pale granite boulders along the water. Farther south, the road meets the much darker volcanic formation at Cave Rock, a place of significance to the Washoe people."
      ]
    ]
  },
  {
    "id": "natchez",
    "name": "Natchez Bluff and Under-the-Hill",
    "region": "Natchez, Mississippi",
    "mode": "road",
    "miles": 0.84,
    "art": "journeys/landmarks/natchez",
    "closingArt": "journeys/landmarks/natchez-finish",
    "intro": "Drive from Rosalie Mansion district to Silver Street riverfront via Bluff Park.",
    "points": [
      [
        "Rosalie Mansion district",
        0
      ],
      [
        "Bluff Park",
        0.35
      ],
      [
        "Silver Street riverfront",
        0.84
      ]
    ],
    "location": [
      -91.410042,
      31.559889
    ],
    "guide": [
      [
        "Looking down from the bluff",
        "Natchez grew around two very different elevations. The upper town overlooked the Mississippi, while the landing below brought together boat crews, passengers and cargo moving along the river."
      ],
      [
        "Under-the-Hill",
        "Silver Street follows the narrow strip between the bluff and the water. Looking back uphill from the landing explains the name Under-the-Hill more clearly than any street sign could."
      ]
    ]
  },
  {
    "id": "hollywoodwalk",
    "name": "Hollywood Walk of Fame",
    "region": "Los Angeles, California",
    "mode": "foot",
    "miles": 0.84,
    "art": "journeys/landmarks/hollywoodwalk",
    "closingArt": "journeys/landmarks/hollywoodwalk-finish",
    "intro": "Follow the sidewalk stars west from Hollywood and Vine, past the Egyptian Theatre, to the Chinese Theatre forecourt.",
    "points": [
      [
        "Hollywood and Vine",
        0
      ],
      [
        "Egyptian Theatre",
        0.58
      ],
      [
        "TCL Chinese Theatre forecourt",
        0.84
      ]
    ],
    "location": [
      -118.34095,
      34.101663
    ],
    "guide": [
      [
        "Reading the stars",
        "Look below each honoree’s name for the emblem that identifies their field of entertainment. Two stars a few steps apart can tell very different stories about how their recipients reached an audience."
      ],
      [
        "The forecourt at the finish",
        "The Chinese Theatre adds another Hollywood tradition. The named stars run along the public sidewalk. In the forecourt, performers pressed hands and shoes into wet cement, leaving impressions with very different shapes and sizes."
      ]
    ]
  },
  {
    "id": "highline",
    "name": "The High Line",
    "region": "New York, New York",
    "mode": "foot",
    "miles": 1.18,
    "art": "journeys/landmarks/highline",
    "closingArt": "journeys/landmarks/highline-finish",
    "intro": "Walk from Gansevoort Street entrance to Rail Yards overlook.",
    "points": [
      [
        "Gansevoort Street entrance",
        0
      ],
      [
        "Chelsea Market passage",
        0.33
      ],
      [
        "Rail Yards overlook",
        1.18
      ]
    ],
    "location": [
      -74.002769,
      40.753051
    ],
    "guide": [
      [
        "A freight line above the streets",
        "The High Line carried freight into Manhattan warehouses. Walking above the intersections makes the old railway’s purpose easy to see, especially where its deck passes straight through the Chelsea Market building."
      ],
      [
        "At the rail yards",
        "Farther north the park bends around the rail yards. Track and garden share the same narrow strip, with the open view across the yards giving the path a different scale."
      ]
    ]
  },
  {
    "id": "reflectingpool",
    "name": "Lincoln Memorial and Reflecting Pool",
    "region": "Washington, D.C.",
    "mode": "foot",
    "miles": 0.59,
    "art": "journeys/landmarks/reflectingpool",
    "closingArt": "journeys/landmarks/reflectingpool-finish",
    "intro": "Walk from Lincoln Memorial plaza to World War II Memorial.",
    "points": [
      [
        "Lincoln Memorial plaza",
        0
      ],
      [
        "Reflecting Pool north side",
        0.3
      ],
      [
        "World War II Memorial",
        0.59
      ]
    ],
    "location": [
      -77.040822,
      38.889459
    ],
    "guide": [
      [
        "Steps above the Mall",
        "From the Lincoln Memorial, the long reflecting pool leads the eye toward the Washington Monument. The elm-lined walk beside it lets that carefully aligned view unfold at walking speed."
      ],
      [
        "A memorial in the landscape",
        "At the eastern end, the World War II Memorial changes the scale. Its low pool and ring of pillars sit below the surrounding lawns, keeping the long sightline across the Mall open."
      ]
    ]
  },
  {
    "id": "moonwalk",
    "name": "Jackson Square and the Moon Walk",
    "region": "New Orleans, Louisiana",
    "mode": "foot",
    "miles": 0.41,
    "art": "journeys/landmarks/moonwalk",
    "closingArt": "journeys/landmarks/moonwalk-finish",
    "intro": "Walk from St Louis Cathedral to Moon Walk near Toulouse Street.",
    "points": [
      [
        "St Louis Cathedral",
        0
      ],
      [
        "Washington Artillery Park",
        0.2
      ],
      [
        "Moon Walk near Toulouse Street",
        0.41
      ]
    ],
    "location": [
      -90.062519,
      29.95436
    ],
    "guide": [
      [
        "A square facing the water",
        "Jackson Square faces the Mississippi, the river that connected early New Orleans with distant markets. Cross from the cathedral toward the raised riverfront and the working waterway comes into view."
      ],
      [
        "A walk named for a mayor",
        "The Moon Walk takes its name from Mayor Moon Landrieu. From the promenade you can look back toward the cathedral spires or downriver toward the wharves and passing boats."
      ]
    ]
  },
  {
    "id": "rainbowrow",
    "name": "Rainbow Row to the Pineapple Fountain",
    "region": "Charleston, South Carolina",
    "mode": "foot",
    "miles": 0.39,
    "art": "journeys/landmarks/rainbowrow",
    "closingArt": "journeys/landmarks/rainbowrow-finish",
    "intro": "Walk from Rainbow Row to Pineapple Fountain.",
    "points": [
      [
        "Rainbow Row",
        0
      ],
      [
        "Exchange Building",
        0.14
      ],
      [
        "Pineapple Fountain",
        0.39
      ]
    ],
    "location": [
      -79.925324,
      32.7789
    ],
    "guide": [
      [
        "A row of working houses",
        "The colorful houses along East Bay once stood near Charleston’s wharves. Their narrow fronts put merchant buildings side by side on the street where goods came ashore."
      ],
      [
        "A park at the harbor",
        "At Waterfront Park the view opens beyond the buildings to the water. The tiered pineapple fountain stands near the harbor edge, a different silhouette from the tight line of rooftops behind you."
      ]
    ]
  },
  {
    "id": "pikeplace",
    "name": "Pike Place to the Seattle Waterfront",
    "region": "Seattle, Washington",
    "mode": "foot",
    "miles": 0.41,
    "art": "journeys/landmarks/pikeplace",
    "closingArt": "journeys/landmarks/pikeplace-finish",
    "intro": "Walk from Pike Place Market entrance to Seattle Great Wheel.",
    "points": [
      [
        "Pike Place Market entrance",
        0
      ],
      [
        "Pike Street Hillclimb",
        0.15
      ],
      [
        "Seattle Great Wheel",
        0.41
      ]
    ],
    "location": [
      -122.342262,
      47.605918
    ],
    "guide": [
      [
        "Market above the bay",
        "Pike Place Market grew on the hillside overlooking Elliott Bay. Look down the cross streets and you can see just how much higher the stalls stand than the piers below."
      ],
      [
        "From hill to pier",
        "The Hillclimb takes the walk from the market district toward the water. On the waterfront, the wheel on Pier 57 makes the change from a working wharf to a visitor destination visible."
      ]
    ]
  },
  {
    "id": "savannah",
    "name": "Forsyth Park to River Street",
    "region": "Savannah, Georgia",
    "mode": "foot",
    "miles": 1.07,
    "art": "journeys/landmarks/savannah",
    "closingArt": "journeys/landmarks/savannah-finish",
    "intro": "Walk from Forsyth Fountain to River Street at the Cotton Exchange.",
    "points": [
      [
        "Forsyth Fountain",
        0
      ],
      [
        "Chippewa Square",
        0.58
      ],
      [
        "River Street at the Cotton Exchange",
        1.07
      ]
    ],
    "location": [
      -81.090491,
      32.08168
    ],
    "guide": [
      [
        "A park on the city’s axis",
        "Forsyth Park’s fountain stands on a path framed by live oaks. Heading north from here, the succession of small shaded squares gives Savannah’s street plan its distinctive walking rhythm."
      ],
      [
        "A city above its wharves",
        "Street level drops toward River Street, where brick warehouses face the Savannah River. Their height against the bluff tells you how cargo could meet one street below and another above."
      ]
    ]
  },
  {
    "id": "embarcadero",
    "name": "San Francisco’s Embarcadero",
    "region": "San Francisco, California",
    "mode": "foot",
    "miles": 1.55,
    "art": "journeys/landmarks/embarcadero",
    "closingArt": "journeys/landmarks/embarcadero-finish",
    "intro": "Walk from Ferry Building plaza to Pier 39 sea lion docks.",
    "points": [
      [
        "Ferry Building plaza",
        0
      ],
      [
        "Pier 23",
        0.78
      ],
      [
        "Pier 39 sea lion docks",
        1.55
      ]
    ],
    "location": [
      -122.411183,
      37.810559
    ],
    "guide": [
      [
        "A clock tower for ferry passengers",
        "The Ferry Building marks the foot of Market Street. Its long waterfront frontage served boats arriving across the bay, with the clock tower visible long before a passenger reached the dock."
      ],
      [
        "Piers along the curve",
        "Follow the bay around the numbered piers toward Fisherman’s Wharf. The floating docks by Pier 39 are famous for sea lions, although the animals choose when to visit."
      ]
    ]
  },
  {
    "id": "honkytonk",
    "name": "Broadway to the Nashville Pedestrian Bridge",
    "region": "Nashville, Tennessee",
    "mode": "foot",
    "miles": 1.02,
    "art": "journeys/landmarks/honkytonk",
    "closingArt": "journeys/landmarks/honkytonk-finish",
    "intro": "Walk from Broadway at Fifth Avenue to East bank bridge landing.",
    "points": [
      [
        "Broadway at Fifth Avenue",
        0
      ],
      [
        "Broadway at Second Avenue",
        0.25
      ],
      [
        "East bank bridge landing",
        1.02
      ]
    ],
    "location": [
      -86.769737,
      36.161682
    ],
    "guide": [
      [
        "Broadway at street level",
        "On Lower Broadway the music venues occupy narrow storefronts close together. Look above the doorways and the old brick upper stories make a continuous wall behind the neon signs."
      ],
      [
        "The view across the Cumberland",
        "Crossing the pedestrian bridge trades the close-up view of Broadway for a much wider one. From the east bank the entertainment district becomes part of the skyline across the river."
      ]
    ]
  },
  {
    "id": "oldport",
    "name": "Portland’s Old Port Waterfront",
    "region": "Portland, Maine",
    "mode": "foot",
    "miles": 0.57,
    "art": "journeys/landmarks/oldport",
    "closingArt": "journeys/landmarks/oldport-finish",
    "intro": "Walk from Old Port at Milk Street to Casco Bay ferry terminal entrance.",
    "points": [
      [
        "Old Port at Milk Street",
        0
      ],
      [
        "Fore Street",
        0.1
      ],
      [
        "Casco Bay ferry terminal entrance",
        0.57
      ]
    ],
    "location": [
      -70.249295,
      43.657322
    ],
    "guide": [
      [
        "A port built on small blocks",
        "The streets around Milk and Fore are lined with brick commercial buildings. Their short blocks link the inland shopping streets to the long wharves reaching into Portland Harbor."
      ],
      [
        "An island connection",
        "The Casco Bay ferries keep the waterfront connected to the islands offshore. Near the terminal the regular movement of passengers and cargo gives the old port a continuing working role."
      ]
    ]
  },
  {
    "id": "santafe",
    "name": "Santa Fe Plaza and Cathedral Walk",
    "region": "Santa Fe, New Mexico",
    "mode": "foot",
    "miles": 0.22,
    "art": "journeys/landmarks/santafe",
    "closingArt": "journeys/landmarks/santafe-finish",
    "intro": "Walk from Santa Fe Plaza to Cathedral Basilica forecourt.",
    "points": [
      [
        "Santa Fe Plaza",
        0
      ],
      [
        "Palace of the Governors",
        0.06
      ],
      [
        "Cathedral Basilica forecourt",
        0.22
      ]
    ],
    "location": [
      -105.935549,
      35.686523
    ],
    "guide": [
      [
        "Under the portal",
        "The long covered walkway at the Palace of the Governors forms one edge of Santa Fe Plaza. Its shade and low roof give the square an intimate scale beside the surrounding streets."
      ],
      [
        "Two towers at the finish",
        "Near the cathedral the low adobe streetscape gives way to pale stone and twin bell towers. The short walk connects two different chapters in the architecture of Santa Fe."
      ]
    ]
  },
  {
    "id": "threewaters",
    "name": "Clemente Bridge to the Point",
    "region": "Pittsburgh, Pennsylvania",
    "mode": "foot",
    "miles": 0.95,
    "art": "journeys/landmarks/threewaters",
    "closingArt": "journeys/landmarks/threewaters-finish",
    "intro": "Walk from North Shore end of Clemente Bridge to Point State Park fountain.",
    "points": [
      [
        "North Shore end of Clemente Bridge",
        0
      ],
      [
        "Fort Duquesne Boulevard",
        0.32
      ],
      [
        "Point State Park fountain",
        0.95
      ]
    ],
    "location": [
      -80.011844,
      40.441696
    ],
    "guide": [
      [
        "A bridge named for a ballplayer",
        "The yellow Roberto Clemente Bridge carries the walk from the North Shore into downtown. Its name commemorates the Pittsburgh Pirates outfielder who played just across this stretch of river country."
      ],
      [
        "The point of the city",
        "At Point State Park the Allegheny and Monongahela meet to form the Ohio. The fountain marks the tip of the downtown triangle, with a different riverbank visible on either side."
      ]
    ]
  },
  {
    "id": "hooverdrive",
    "name": "Boulder City to Hoover Dam",
    "region": "Nevada and Arizona",
    "mode": "road",
    "miles": 8.86,
    "art": "journeys/landmarks/hooverdrive",
    "closingArt": "journeys/landmarks/hooverdrive-finish",
    "intro": "Leave Boulder City, follow the visitor approach into Black Canyon, and cross the crest of Hoover Dam to the Arizona side.",
    "points": [
      [
        "Historic Boulder City",
        0
      ],
      [
        "Hoover Dam crest",
        8.11
      ],
      [
        "Arizona-side parking",
        8.86
      ]
    ],
    "location": [
      -114.736662,
      36.018767
    ],
    "guide": [
      [
        "A town for the builders",
        "Boulder City grew up to house the people building Hoover Dam. Its low streets give little hint of the scale of the concrete structure waiting a short drive away in Black Canyon."
      ],
      [
        "Crossing the crest",
        "The roadway crosses the top of an arch-gravity dam. On one side lies Lake Mead. On the other the concrete face drops toward the Colorado River and the powerhouses below."
      ]
    ]
  },
  {
    "id": "oakcreekdrive",
    "name": "Sedona through Oak Creek Canyon",
    "region": "Arizona",
    "mode": "road",
    "miles": 16.49,
    "art": "journeys/landmarks/oakcreekdrive",
    "closingArt": "journeys/landmarks/oakcreekdrive-finish",
    "intro": "Head north from Sedona on State Route 89A and climb the canyon switchbacks to Oak Creek Vista.",
    "points": [
      [
        "Uptown Sedona",
        0
      ],
      [
        "Slide Rock approach",
        7.5
      ],
      [
        "Oak Creek Vista parking",
        16.49
      ]
    ],
    "location": [
      -111.733771,
      35.02968
    ],
    "guide": [
      [
        "From red rock to creek bottom",
        "North of Sedona the road enters a narrow corridor shared by Oak Creek. Around Slide Rock the creek runs over smooth sandstone, a former orchard setting now recognizable by its red ledges."
      ],
      [
        "Looking back into the canyon",
        "The switchbacks lift the highway from the creek bottom to the rim. At the vista the scattered views from the drive resolve into one long, wooded cut in the plateau."
      ]
    ]
  },
  {
    "id": "mauidrive",
    "name": "Pāʻia to the Keʻanae Peninsula",
    "region": "Maui, Hawaiʻi",
    "mode": "road",
    "miles": 26.89,
    "art": "journeys/landmarks/mauidrive",
    "closingArt": "journeys/landmarks/mauidrive-finish",
    "intro": "Follow the Hāna Highway east from Pāʻia, then turn toward the dark lava shoreline of the Keʻanae Peninsula.",
    "points": [
      [
        "Pāʻia town",
        0
      ],
      [
        "Hāna Highway at Ulalena Loop",
        11.77
      ],
      [
        "Keʻanae Road at the shore",
        26.89
      ]
    ],
    "location": [
      -156.147799,
      20.859701
    ],
    "guide": [
      [
        "From town to ravines",
        "Leaving Pāʻia changes the rhythm of the drive. The highway turns inland and folds around stream valleys, where short bridges connect bends that look surprisingly close together on a map."
      ],
      [
        "A peninsula below the highway",
        "The side road descends toward a low shelf of land beside the ocean. At Keʻanae, cultivated ground and palms sit just inland from the rough black lava at the water’s edge."
      ]
    ]
  },
  {
    "id": "palmsdrive",
    "name": "Palm Springs to Tramway Road",
    "region": "California",
    "mode": "road",
    "miles": 7.37,
    "art": "journeys/landmarks/palmsdrive",
    "closingArt": "journeys/landmarks/palmsdrive-finish",
    "intro": "Drive from Downtown Palm Springs to Valley Station arrival area.",
    "points": [
      [
        "Downtown Palm Springs",
        0
      ],
      [
        "Tramway Road junction",
        2.66
      ],
      [
        "Valley Station arrival area",
        7.37
      ]
    ],
    "location": [
      -116.614339,
      33.837355
    ],
    "guide": [
      [
        "A town on the desert floor",
        "Central Palm Springs spreads across level desert ground at the foot of the San Jacinto Mountains. The mountains grow larger in the windshield as the drive turns onto Tramway Road."
      ],
      [
        "Where the road ends",
        "Tramway Road climbs into a narrow canyon to the lower tram station. From here the aerial tram continues up the mountain, while the driving journey ends on the valley side."
      ]
    ]
  },
  {
    "id": "riverway",
    "name": "Moab’s Colorado River Scenic Byway",
    "region": "Utah",
    "mode": "road",
    "miles": 29.94,
    "art": "journeys/landmarks/riverway",
    "closingArt": "journeys/landmarks/riverway-finish",
    "intro": "Drive from Moab Main Street to Fisher Towers trailhead parking.",
    "points": [
      [
        "Moab Main Street",
        0
      ],
      [
        "Colorado River bridge approach",
        3.41
      ],
      [
        "Fisher Towers trailhead parking",
        29.94
      ]
    ],
    "location": [
      -109.308832,
      38.72492
    ],
    "guide": [
      [
        "Following the Colorado",
        "From Moab the drive turns onto the river road, where the Colorado cuts between sandstone walls. The bends follow the river’s path through the rock rather than a straight line across the plateau."
      ],
      [
        "The towers ahead",
        "Near Fisher Towers the rock breaks into isolated pinnacles and fins. The finish is at the trailhead parking area, where the red formations can be seen beyond the road approach."
      ]
    ]
  },
  {
    "id": "coquilledrive",
    "name": "Bandon to Coquille River Lighthouse",
    "region": "Oregon",
    "mode": "road",
    "miles": 9.38,
    "art": "journeys/landmarks/coquilledrive",
    "closingArt": "journeys/landmarks/coquilledrive-finish",
    "intro": "Drive from Face Rock viewpoint to Coquille River Lighthouse parking.",
    "points": [
      [
        "Face Rock viewpoint",
        0
      ],
      [
        "Bullards Beach park approach",
        5.92
      ],
      [
        "Coquille River Lighthouse parking",
        9.38
      ]
    ],
    "location": [
      -124.423387,
      43.124522
    ],
    "guide": [
      [
        "Sea stacks off Bandon",
        "At Face Rock the surf breaks around isolated masses of stone. The road leaves that open ocean frontage and heads inland to reach the opposite bank of the Coquille River."
      ],
      [
        "A light at the river mouth",
        "The Coquille River Lighthouse stands on the north side of the entrance. Its short white tower and attached building once helped mariners identify the river mouth along this exposed stretch of coast."
      ]
    ]
  },
  {
    "id": "capelights",
    "name": "Cape Elizabeth Lighthouse Coast",
    "region": "Maine",
    "mode": "road",
    "miles": 9.3,
    "art": "journeys/landmarks/capelights",
    "closingArt": "journeys/landmarks/capelights-finish",
    "intro": "Drive from Portland Head Light parking to Two Lights State Park parking.",
    "points": [
      [
        "Portland Head Light parking",
        0
      ],
      [
        "Cape Elizabeth town center",
        6.27
      ],
      [
        "Two Lights State Park parking",
        9.3
      ]
    ],
    "location": [
      -70.20055,
      43.565859
    ],
    "guide": [
      [
        "At Portland Head",
        "The tower at Portland Head rises above a rocky promontory near the entrance to Portland Harbor. The keeper’s quarters and white tower form a single recognizable silhouette from the surrounding paths."
      ],
      [
        "A different stretch of ledge",
        "Two Lights State Park brings the route back to the open Atlantic. The finish is at the state park, where the rocky headlands and breaking water are the main view."
      ]
    ]
  },
  {
    "id": "ancientcity",
    "name": "St Augustine’s Bridge of Lions Drive",
    "region": "Florida",
    "mode": "road",
    "miles": 1.73,
    "art": "journeys/landmarks/ancientcity",
    "closingArt": "journeys/landmarks/ancientcity-finish",
    "intro": "Drive from Cathedral Place at the plaza to St Augustine Lighthouse approach.",
    "points": [
      [
        "Cathedral Place at the plaza",
        0
      ],
      [
        "Bridge of Lions",
        0.43
      ],
      [
        "St Augustine Lighthouse approach",
        1.73
      ]
    ],
    "location": [
      -81.289592,
      29.885244
    ],
    "guide": [
      [
        "Across the Matanzas",
        "The Bridge of Lions connects the old city with Anastasia Island. Looking back across the water reveals how tightly the historic waterfront fits between the downtown streets and the bay."
      ],
      [
        "Finding the light",
        "On the island the lighthouse rises in contrasting black and white stripes beneath a red lantern. The drive finishes near its base, away from the busier waterfront at the start."
      ]
    ]
  },
  {
    "id": "gulfshore",
    "name": "Bay St Louis to Biloxi",
    "region": "Mississippi",
    "mode": "road",
    "miles": 27.69,
    "art": "journeys/landmarks/gulfshore",
    "closingArt": "journeys/landmarks/gulfshore-finish",
    "intro": "Drive from Bay St Louis waterfront to Biloxi Lighthouse district.",
    "points": [
      [
        "Bay St Louis waterfront",
        0
      ],
      [
        "Gulfport Beach Boulevard",
        16.04
      ],
      [
        "Biloxi Lighthouse district",
        27.69
      ]
    ],
    "location": [
      -88.902331,
      30.394499
    ],
    "guide": [
      [
        "A town facing the bay",
        "Bay St Louis begins this drive with a waterfront lined by small buildings and piers. Crossing the bay opens a longer view along the Mississippi Sound toward the beach towns ahead."
      ],
      [
        "A lighthouse beside the road",
        "The white Biloxi Lighthouse stands beside the coast highway, surrounded today by beach traffic. Its position makes the relationship between the old maritime landmark and the modern shore road especially clear."
      ]
    ]
  },
  {
    "id": "northshore",
    "name": "Duluth to Two Harbors",
    "region": "Minnesota",
    "mode": "road",
    "miles": 29.0,
    "art": "journeys/landmarks/northshore",
    "closingArt": "journeys/landmarks/northshore-finish",
    "intro": "Drive from Duluth Aerial Lift Bridge to Two Harbors lighthouse parking.",
    "points": [
      [
        "Duluth Aerial Lift Bridge",
        0
      ],
      [
        "Scenic Drive at Knife River",
        20.03
      ],
      [
        "Two Harbors lighthouse parking",
        29.0
      ]
    ],
    "location": [
      -91.665093,
      47.013938
    ],
    "guide": [
      [
        "Under the lift span",
        "Duluth’s Aerial Lift Bridge raises its roadway to let ships through the canal. From the nearby streets you can see how closely the working port and the city meet."
      ],
      [
        "Freight on Lake Superior",
        "The rail and harbor facilities at Two Harbors grew around ore shipping. Beside the waterfront the red lighthouse provides a human-scale landmark against the much larger structures serving the lake trade."
      ]
    ]
  },
  {
    "id": "tunneltrees",
    "name": "Michigan’s Tunnel of Trees",
    "region": "Michigan",
    "mode": "road",
    "miles": 20.31,
    "art": "journeys/landmarks/tunneltrees",
    "closingArt": "journeys/landmarks/tunneltrees-finish",
    "intro": "Drive from Harbor Springs waterfront to Cross Village.",
    "points": [
      [
        "Harbor Springs waterfront",
        0
      ],
      [
        "Good Hart on M-119",
        13.31
      ],
      [
        "Cross Village",
        20.31
      ]
    ],
    "location": [
      -85.036847,
      45.64243
    ],
    "guide": [
      [
        "Leaving Little Traverse Bay",
        "Harbor Springs opens onto the broad water of Little Traverse Bay. Heading north, the road leaves the marina and enters a shoreline landscape of woods, bluffs and occasional lake views."
      ],
      [
        "The tunnel near Good Hart",
        "The nickname comes from the canopy that closes over stretches of M-119. The route follows its bends through Good Hart before reaching the more open streets of Cross Village."
      ]
    ]
  }
];
for (const {id, location, ...route} of landmarkJourneys) {
 extraJourneys[id] = {
  ...route, collection: 'Landmarks', roadBook: true, scene: {location},
  stamp: route.closingArt, checkpointArt: [route.art, route.closingArt]
 };
}
