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
    "id": "royalmile",
    "name": "Edinburgh Royal Mile",
    "region": "Edinburgh, Scotland",
    "mode": "foot",
    "miles": 1.14,
    "art": "journeys/landmarks/royalmile",
    "closingArt": "journeys/landmarks/royalmile-finish",
    "intro": "Walk from Castle Esplanade to Holyrood Palace gates via St Giles’ Cathedral.",
    "points": [
      [
        "Castle Esplanade",
        0
      ],
      [
        "St Giles’ Cathedral",
        0.39
      ],
      [
        "Holyrood Palace gates",
        1.14
      ]
    ],
    "location": [
      -3.173706,
      55.952316
    ],
    "guide": [
      [
        "From castle to palace",
        "The Old Town grew along the ridge running downhill from Edinburgh Castle. Today several differently named streets form the Royal Mile, linking the old fortress with the Palace of Holyroodhouse."
      ],
      [
        "Look down a close",
        "Narrow passages called closes lead off the main street. From the ridge, some reveal a sudden drop and a glimpse of the neighborhoods packed onto the slopes below."
      ]
    ]
  },
  {
    "id": "seine",
    "name": "Along the Seine to Notre-Dame",
    "region": "Paris, France",
    "mode": "foot",
    "miles": 0.82,
    "art": "journeys/landmarks/seine",
    "closingArt": "journeys/landmarks/seine-finish",
    "intro": "Walk from Pont des Arts to Notre-Dame forecourt via Pont Neuf.",
    "points": [
      [
        "Pont des Arts",
        0
      ],
      [
        "Pont Neuf",
        0.32
      ],
      [
        "Notre-Dame forecourt",
        0.82
      ]
    ],
    "location": [
      2.348403,
      48.853456
    ],
    "guide": [
      [
        "A misleading name",
        "Pont Neuf means new bridge, yet it is the oldest surviving bridge across the Seine in Paris. Its two spans meet at the western tip of Île de la Cité."
      ],
      [
        "The cathedral island",
        "From the river edge the cathedral is part of an island skyline. The route finishes on the forecourt, where the twin towers frame the carved portals above the west doors."
      ]
    ]
  },
  {
    "id": "charlesbridge",
    "name": "Charles Bridge to Kampa",
    "region": "Prague, Czechia",
    "mode": "foot",
    "miles": 0.56,
    "art": "journeys/landmarks/charlesbridge",
    "closingArt": "journeys/landmarks/charlesbridge-finish",
    "intro": "Walk from Old Town Bridge Tower to Kampa riverfront via Lesser Town bridge towers.",
    "points": [
      [
        "Old Town Bridge Tower",
        0
      ],
      [
        "Lesser Town bridge towers",
        0.31
      ],
      [
        "Kampa riverfront",
        0.56
      ]
    ],
    "location": [
      14.408478,
      50.084833
    ],
    "guide": [
      [
        "Between the bridge towers",
        "Charles IV commissioned the stone crossing in the fourteenth century. The statues along its parapets came later, giving a medieval route across the Vltava the appearance of a long outdoor gallery."
      ],
      [
        "Below the bridge",
        "Kampa brings you down beside the water on the Lesser Town bank. From here the arches supporting the busy crossing are easier to pick out than they were from the deck."
      ]
    ]
  },
  {
    "id": "venice",
    "name": "Rialto to Piazza San Marco",
    "region": "Venice, Italy",
    "mode": "foot",
    "miles": 0.38,
    "art": "journeys/landmarks/venice",
    "closingArt": "journeys/landmarks/venice-finish",
    "intro": "Walk from Rialto Bridge to Piazza San Marco via Campo San Salvador.",
    "points": [
      [
        "Rialto Bridge",
        0
      ],
      [
        "Campo San Salvador",
        0.16
      ],
      [
        "Piazza San Marco",
        0.38
      ]
    ],
    "location": [
      12.338352,
      45.434313
    ],
    "guide": [
      [
        "At the bend of the Grand Canal",
        "Rialto was a center of trade long before the present stone bridge crossed the canal. The shops on its span continue the close connection between doing business and crossing the water."
      ],
      [
        "Arriving at the piazza",
        "After a succession of narrow lanes, Piazza San Marco opens abruptly. The basilica and freestanding campanile mark a civic and religious center that served Venice through centuries as a maritime republic."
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
    "id": "lisbon",
    "name": "Lisbon’s Tagus Waterfront",
    "region": "Lisbon, Portugal",
    "mode": "foot",
    "miles": 0.56,
    "art": "journeys/landmarks/lisbon",
    "closingArt": "journeys/landmarks/lisbon-finish",
    "intro": "Walk from Praça do Comércio to Cais do Sodré via Ribeira das Naus.",
    "points": [
      [
        "Praça do Comércio",
        0
      ],
      [
        "Ribeira das Naus",
        0.26
      ],
      [
        "Cais do Sodré",
        0.56
      ]
    ],
    "location": [
      -9.144416,
      38.70557
    ],
    "guide": [
      [
        "A square open to the Tagus",
        "Praça do Comércio occupies the waterfront site of the royal palace destroyed in the 1755 earthquake. The rebuilt square opens toward the river, where visitors and goods once arrived by water."
      ],
      [
        "Where the ships took shape",
        "Ribeira das Naus recalls the shipyards along this stretch of the Tagus. The modern promenade turns that working edge into a place to look across the broad estuary."
      ]
    ]
  },
  {
    "id": "canalring",
    "name": "Amsterdam Canal Ring Walk",
    "region": "Amsterdam, Netherlands",
    "mode": "foot",
    "miles": 1.05,
    "art": "journeys/landmarks/canalring",
    "closingArt": "journeys/landmarks/canalring-finish",
    "intro": "Walk from Westerkerk to Seven Bridges viewpoint via Leidsegracht.",
    "points": [
      [
        "Westerkerk",
        0
      ],
      [
        "Leidsegracht",
        0.56
      ],
      [
        "Seven Bridges viewpoint",
        1.05
      ]
    ],
    "location": [
      4.893875,
      52.363838
    ],
    "guide": [
      [
        "A planned expansion",
        "Amsterdam’s seventeenth-century expansion laid out concentric waterways around the older city. Follow a canal for a while and its gentle bend reveals a different arrangement of bridges, gables and reflections."
      ],
      [
        "Counting the arches",
        "At the meeting of Reguliersgracht and the canal belt, successive bridge openings line up along the water. The view depends on your angle, so it changes again as you cross."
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
    "id": "highlands",
    "name": "Inverness to Fort Augustus",
    "region": "Scottish Highlands",
    "mode": "road",
    "miles": 33.86,
    "art": "journeys/landmarks/highlands",
    "closingArt": "journeys/landmarks/highlands-finish",
    "intro": "Drive from Inverness Castle district to Fort Augustus canal via Drumnadrochit.",
    "points": [
      [
        "Inverness Castle district",
        0
      ],
      [
        "Drumnadrochit",
        14.97
      ],
      [
        "Fort Augustus canal",
        33.86
      ]
    ],
    "location": [
      -4.680918,
      57.144055
    ],
    "guide": [
      [
        "A route through the Great Glen",
        "Loch Ness occupies part of the long geological fault valley called the Great Glen. Traveling southwest from Inverness, the road follows the loch between steep Highland slopes."
      ],
      [
        "A staircase for boats",
        "At Fort Augustus, locks lift and lower boats between the Caledonian Canal and Loch Ness. From the village, the lock gates make the change in water level visible in a single view."
      ]
    ]
  },
  {
    "id": "romanticroad",
    "name": "Rothenburg to Dinkelsbühl",
    "region": "Bavaria, Germany",
    "mode": "road",
    "miles": 29.51,
    "art": "journeys/landmarks/romanticroad",
    "closingArt": "journeys/landmarks/romanticroad-finish",
    "intro": "Drive from Rothenburg city gates to Dinkelsbühl town gates via Feuchtwangen.",
    "points": [
      [
        "Rothenburg city gates",
        0
      ],
      [
        "Feuchtwangen",
        21.95
      ],
      [
        "Dinkelsbühl town gates",
        29.51
      ]
    ],
    "location": [
      10.320779,
      49.072082
    ],
    "guide": [
      [
        "Three Bavarian towns",
        "Rothenburg, Feuchtwangen and Dinkelsbühl sit along Germany’s Romantic Road. This edition links their historic centers through the surrounding countryside, beginning and ending beside the old town gates."
      ],
      [
        "Reading the walls",
        "Dinkelsbühl’s towers rise above a ring of surviving defenses. Notice how the approaches narrow at the gates, where travelers and goods once passed through controlled entrances into town."
      ]
    ]
  },
  {
    "id": "amalfi",
    "name": "Amalfi Coast Road",
    "region": "Campania, Italy",
    "mode": "road",
    "miles": 10.82,
    "art": "journeys/landmarks/amalfi",
    "closingArt": "journeys/landmarks/amalfi-finish",
    "intro": "Drive from Positano’s upper road to Amalfi waterfront via Praiano.",
    "points": [
      [
        "Positano’s upper road",
        0
      ],
      [
        "Praiano",
        4.72
      ],
      [
        "Amalfi waterfront",
        10.82
      ]
    ],
    "location": [
      14.6015,
      40.633519
    ],
    "guide": [
      [
        "A coast built in terraces",
        "Around Positano and Praiano, houses, gardens and stairways occupy strips of land between cliff and sea. The coastal road crosses valleys that footpaths once connected through long climbs."
      ],
      [
        "Amalfi from the water’s edge",
        "Amalfi was a medieval maritime trading power. From the waterfront, the town seems to climb straight into its valley, with the cathedral and its broad staircase tucked behind the harbor."
      ]
    ]
  },
  {
    "id": "rhine",
    "name": "Bacharach to Boppard",
    "region": "Middle Rhine, Germany",
    "mode": "road",
    "miles": 17.44,
    "art": "journeys/landmarks/rhine",
    "closingArt": "journeys/landmarks/rhine-finish",
    "intro": "Drive from Bacharach riverfront to Boppard waterfront via Sankt Goar.",
    "points": [
      [
        "Bacharach riverfront",
        0
      ],
      [
        "Sankt Goar",
        8.17
      ],
      [
        "Boppard waterfront",
        17.44
      ]
    ],
    "location": [
      7.591803,
      50.232455
    ],
    "guide": [
      [
        "Town, vineyard and river",
        "Bacharach developed along a narrow strip between the Rhine and the vineyard slopes. From the road, the river keeps reappearing between compact towns hemmed in by the valley walls."
      ],
      [
        "Castles above the shipping lane",
        "Castles overlooking the Middle Rhine remind travelers that passage along the river once meant revenue and power. The route through Sankt Goar and Boppard still shares the valley with busy river traffic."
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
  }
];
for (const {id, location, ...route} of landmarkJourneys) {
 extraJourneys[id] = {
  ...route, collection: 'Landmarks', roadBook: true, scene: {location},
  stamp: route.closingArt, checkpointArt: [route.art, route.closingArt]
 };
}
