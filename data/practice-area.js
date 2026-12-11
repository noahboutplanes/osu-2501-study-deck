// Practice area guide (all courses). Edit with edit.html.
// landmarks: [name, what it is, why it matters, photo (img/...), Google Earth search]
// waypoints / airports: [label, lat, lon, landmark # (0-based, -1 none), label side, (airports) note]
window.PRACTICE_AREA=
{
"maps":[
{"k":"Interactive map","live":1},
{"k":"Sectional","src":"img/pa-sectional.jpg","alt":"VFR sectional with the OSU practice area outlined and sub-areas numbered 1 to 7","cap":"The practice area outlined on the sectional, with OSU's sub-areas 1 to 7. Area 7, up to Richwood, is the complex and multi-engine triangle. Figure from OSU's Practice Area ground lesson."},
{"k":"Satellite with landmarks","src":"img/pa-satellite.jpg","alt":"Satellite map northwest of Columbus with OSU landmark waypoints labeled","cap":"Satellite view with OSU's landmark waypoints, from the Practice Area ground lesson. KOSU is at the bottom; the magenta ring is the Columbus Class C."},
{"k":"KOSU departures and arrivals","src":"img/kosu-dep-arr.jpg","alt":"Street map of KOSU departure and arrival routes by runway in use","cap":"Departure and arrival routes by runway in use, from the OSU Procedures Manual."}
],
"landmarks":[
["Zoo and O'Shaughnessy Dam","Columbus Zoo on the east bank of the Scioto; the dam sits just west of it. A big parking lot and the dam's spillway stand out.","Inbound report point when 9L, 9R or 5 is in use. When departing on those runways, avoid flying over it (head toward Powell).","img/lm-zoo-dam.jpg","O'Shaughnessy Dam, Ohio"],
["Powell","Town north-northeast of KOSU, along OH-750 and the Olentangy (OH-315) corridor.","Inbound report point when 27L, 27R or 23 is in use. Avoid flying over it when departing on 27s.","","Powell, Ohio"],
["Square Lakes","Four rectangular water reservoirs between Liberty Rd and OH-315, north of Home Rd.","Easy-to-spot checkpoint north of Powell, east of the Scioto.","img/lm-square-lakes.jpg","Liberty Township, Delaware County, Ohio"],
["Alum Creek Reservoir and North-Alum","Long, narrow reservoir running north-south; North-Alum is its north end near Kilbourne and OH-521.","Eastern boundary: the practice area runs along its west side. The dam's western tip anchors the southeast corner.","img/lm-alum-creek.jpg","Alum Creek Lake, Ohio"],
["Land Bridge","A crossing over the middle of Alum Creek Reservoir, shown on OSU's map just south of US-36.","Eastern-edge checkpoint. Position taken from OSU's map; confirm on a current chart.","","Alum Creek Lake, Ohio"],
["Delaware and KDLZ","City of Delaware, with Delaware Municipal (KDLZ) just west. AWOS 119.025, CTAF 122.7, elevation 945.","Weather or emergency option in the north-central area. Expect pattern and approach traffic; V144 passes overhead.","","Delaware Municipal Airport, Ohio"],
["Delaware Reservoir","Reservoir north of Delaware along US-23.","Northeast checkpoint near the boundary's Route 42 edge.","","Delaware Lake, Ohio"],
["Packer Lake and 5E9","Packer Airport (5E9) near Richwood, CTAF 122.9, elevation 918.","In the complex and multi-engine triangle (area 7).","","Richwood, Ohio"],
["New Bridge","Bridge over the Scioto north of the O'Shaughnessy Dam, per OSU's map.","Checkpoint between KOSU and the central practice area.","","O'Shaughnessy Reservoir, Ohio"],
["The Quarry","Quarry west of the Scioto, between Dublin and Ostrander, per OSU's map.","Central-west checkpoint.","","Ostrander, Ohio"],
["33-42","Where US-33 and US-42 meet, northwest of Dublin.","Checkpoint on the way to the western areas.","","US 33 and US 42, Ohio"],
["Ostrander","Village between Delaware and Marysville.","Central checkpoint dividing the north areas.","","Ostrander, Ohio"],
["Marysville and KMRT","City of Marysville, with Union County Airport (KMRT). AWOS 119.275, CTAF 122.8, elevation 1,021.","Weather or emergency option in the west.","","Union County Airport, Marysville, Ohio"],
["Plain City","Small town at the southwest edge, along US-42.","Boundary corner: the southern edge runs east from here.","","Plain City, Ohio"],
["TRC and Mechanicsburg","Transportation Research Center's 7½-mile oval near East Liberty; Mechanicsburg to the southwest.","Western boundary: TRC, then south of Mechanicsburg.","","Transportation Research Center, East Liberty, Ohio"],
["The Belt (I-270)","River-Belt, 315-Belt and 71-Belt are where the Scioto, OH-315 and I-71 cross the I-270 outerbelt.","OSU's ground lesson uses them on arrivals. Confirm the exact report with your instructor; the Procedures Manual only names the Zoo, the Dam and Powell.","","Interstate 270 and Ohio 315, Columbus"]
],
"waypoints":[
["Powell",40.1578,-83.0752,1,"right"],
["Packer Lake",40.401,-83.2335,7,"right"],
["GUNNE (fix on V144)",40.3635,-83.2325,-1,"right"],
["Delaware Reservoir",40.3644,-83.0674,6,"right"],
["North-Alum",40.325,-82.9487,3,"right"],
["Ostrander",40.2704,-83.2154,11,"right"],
["Land Bridge",40.2424,-82.9719,4,"top"],
["Alum Creek",40.2116,-82.9652,3,"bottom"],
["The Quarry",40.2171,-83.1999,9,"right"],
["Square Lakes",40.2077,-83.071,2,"right"],
["New Bridge",40.2005,-83.1391,8,"left"],
["Zoo",40.1583,-83.1153,0,"bottom"],
["O'Shaughnessy Dam",40.1583,-83.1256,0,"left"],
["33-42",40.165,-83.2319,10,"left"],
["Plain City",40.1116,-83.2654,13,"right"],
["River-Belt",40.1125,-83.1122,15,"top"],
["33N River",40.1026,-83.1101,15,"bottom"],
["315-Belt",40.1157,-83.0348,15,"top"],
["71-Belt",40.1145,-82.977,15,"top"]
],
"major":[
"Powell",
"Zoo",
"Delaware Reservoir",
"Packer Lake",
"North-Alum",
"Plain City",
"Ostrander",
"Land Bridge",
"33-42",
"Square Lakes"
],
"airports":[
["KOSU",40.0795,-83.0732,-1,"right","Ohio State University Airport. Tower 118.8, Ground 121.7, ATIS 121.35."],
["KDLZ",40.2795,-83.1134,5,"right",""],
["KMRT",40.2245,-83.3517,12,"right",""]
],
"freqs":[
["Practice area","122.75"],
["OSU flight school","123.30"],
["KOSU ATIS","121.35"],
["KOSU Ground","121.70"],
["KOSU Tower","118.80"],
["Columbus Approach (north)","125.95"]
],
"rules":[
"Announce location, altitude and intentions on 122.75 regularly. Not everyone is on it.",
"Someone already working an area has the right-of-way there. Find another area.",
"Stay inside the boundary unless training needs or traffic require otherwise.",
"Avoid long stays near airport traffic patterns, and watch approach corridors (KDLZ, KMRT, V144).",
"Leave early enough to get back. If weather drops fast, land at a nearby airport, then call the school.",
"No turns below 500 AGL out of KOSU as a normal procedure. Decline a tower request if it isn't safe.",
"Columbus Class C overlies the east side of KOSU's arrivals and departures.",
"Slow flight and stalls at 2,000 AGL or higher; accelerated stalls 3,000 AGL; ground reference at 1,000 AGL.",
"Simulated engine failures end by 500 AGL; emergency descents end by 1,000 AGL."
],
"drill":[
{"q":"ATIS says runway 27L in use. You're coming back from the practice area. Where do you report?","o":["Over the Zoo","Over Powell","Over the O'Shaughnessy Dam","Over Plain City"],"a":1,"e":"27s in use: report over Powell (OSU PM Sec. 5)."},
{"q":"Departing 9R for the practice area. Which way?","o":["Toward the Zoo","Toward Powell, avoiding the Zoo and Dam","Straight east","Toward Plain City"],"a":1,"e":"9s and 5 departures fly toward Powell and avoid the Zoo/Dam, because inbound traffic reports there."},
{"q":"Departing 27R for the practice area. What should you avoid?","o":["The Zoo","The Dam","Powell","Square Lakes"],"a":2,"e":"27s departures fly toward the Zoo or Dam and avoid Powell, where inbounds report."},
{"q":"You arrive at the area you planned and another OSU airplane is already doing steep turns there.","o":["Work alongside them, it's shared","They have the right-of-way: move to another area and announce on 122.75","Ask them to leave on 123.30","Climb 500 ft above them"],"a":1,"e":"OSU PM: whoever is already in an area has effective right-of-way."},
{"q":"Clouds are lowering fast to the west while you're near Ostrander. Your best option?","o":["Finish the lesson first","Head back now; if it's already bad, land at KDLZ or KMRT and call the school","Climb above the layer","Wait it out in the area"],"a":1,"e":"Plan the return early. Landing nearby and calling OSU is approved."},
{"q":"Which frequency do you use to talk to the OSU flight school from the practice area?","o":["122.75","123.30","121.35","118.80"],"a":1,"e":"122.75 is the practice area advisory frequency; 123.30 reaches the school."},
{"q":"You want to practice in the triangle up to Richwood in a 172S on a normal lesson. OK?","o":["Yes, any time","It's set aside for complex and multi-engine training","Only above 5,000 ft","Only solo"],"a":1,"e":"OSU PM: the triangle north to Richwood is for complex and multi-engine training."},
{"q":"What marks the eastern edge of the practice area?","o":["I-71","The west side of Alum Creek Reservoir","The Scioto River","US-23"],"a":1,"e":"North along the west side of Alum Creek Reservoir up to Route 42."},
{"q":"Engine fails at 3,000 AGL just east of Marysville. Nearest airport option?","o":["KOSU","KMRT (Union County)","5E9 Packer","KCMH"],"a":1,"e":"KMRT sits at Marysville. Know the airports under every part of the area."},
{"q":"You're about to start S-turns. Minimum altitude?","o":["500 AGL","1,000 AGL","2,000 AGL","3,000 AGL"],"a":1,"e":"Ground reference maneuvers at 1,000 AGL (OSU PM Sec. 11)."}
]
};
