# Earth Odometer website

For every user-facing change, update the affected in-app help, FAQ, step-by-step instructions, public website copy, and interactive iPhone demo as part of the same work. Coordinate changes across mattterry00/earth-odometer and mattterry00/earth-odometer-web. Keep the demo’s screens, artwork, labels, and interactions aligned with the iPhone app. Before marking the change complete, compare the affected flow in the app and the website demo, check the published instructions and links, and identify anything still awaiting deployment or device verification.

Keep iphone-preview/guide.html identical to Preview/guide.html in the app repository. Verify that the website guide opens from Profile & settings → Help on iPhone.

Every journey, including upcoming previews, must have a cover and a visibly different closing illustration. Compare the two scenes side by side for new or changed routes. Use the same pair in the interactive website demo.

Every new playable walking or driving journey requires an ordered, attributed real-world GPS path, matching mode and endpoints, working directions and arrival reminder, and an in-person action below the virtual controls. Verify the route in the iPhone app and website demo. Upcoming concepts need a defined itinerary before they become playable.

The original 50 U.S. walks and 50 U.S. drives were a baseline. Expand both catalogs together, including multi-day walks and ten free starters per mode. Reserve international routes for a later update. Use the original Central Park, Freedom Trail and Golden Gate covers as visual references. Aim for almost photographic depth and architecture with natural light, subtle brushwork and clearly different opening and closing views.

## Medal palette (standing rule)
Every medal, including all lifetime milestones, all endurance distances and the Earth/Moon milestones, must use the same approved deep teal-green enamel and woven green ribbon as `iphone-preview/assets/medals/500-miles.png` (representative enamel midtone #013937 and ribbon #023E3D). Use that actual artwork as a color reference for future medals, not a verbal "green" description alone. Preserve gold artwork, lettering and natural material highlights; do not introduce emerald, olive, blue or desaturated green variants. Before any medal-art release, visually compare the full medal family side-by-side and run `python3 scripts/check-medal-palette.py iphone-preview/assets/medals` (Pillow required). This read-only palette audit checks both ribbon and enamel color against the locked reference while allowing natural texture and shadow variation. Ensure corresponding app and website PNG files are byte-identical, with transparent 464 × 640 canvases. Do not change earned progress or milestone logic for an art-only correction.
When changing medal PNGs, bump the website-only medal image URL version in `iphone-preview/atlas.js` and its script/iframe version so previously cached artwork cannot remain visible. Keep native file/card-art paths unversioned.

Keep the step-length preference available in the phone preview with or without Apple Health selected. Clearly explain that it changes only future iPhone step-based estimates; it never changes Apple Health readings or already recorded miles. Keep the native guide and public copy aligned.

Keep the date selector in the iPhone preview's distance breakdown and Travel history in sync with the app. Yesterday is the prior local day; ranges include both selected dates. Use sample data in the browser only, and never mutate recorded totals when filtering.

The Home Today breakdown shows only Today, Yesterday and Date range; its Date range button spans the row. The separate Home This Year card opens the annual breakdown directly without any period selector, preserving the yearly recap share button.

## Illustrated medal guide and endurance motif
Keep `iphone-preview/medals-guide.html` identical to the app repository's `Preview/medals-guide.html` and update it for every new or redesigned medal. Use the approved 100-Mile Endurance design's left-facing gold winged running shoe and radiating gold lines on all endurance medals, without mountains, roads or other landscapes. Keep lifetime medal artwork unchanged unless requested.

## Gold medal lettering (standing rule)
Every medal, including all lifetime, endurance, Earth and Moon milestones, uses warm metallic gold for every number, unit and word engraved on the medal face. Match the Half Marathon medal’s gold relief and natural highlights; never use flat white, ivory or cream lettering on medal artwork. Keep the existing cream UI nameplates unchanged. Preserve the original motifs, exact titles and thresholds, green enamel, ribbon, gold artwork, transparency and 464 × 640 canvas. Review the full medal family side-by-side before releasing any artwork; keep all app and website images, share cards and illustrated medal guides in sync.
