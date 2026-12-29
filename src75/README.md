Source for the Dec 29 update: Star Catchers (The Moon), Sports (Jupiter), Driving (Saturn), sea life in Flying.

- game75.js: rules, HUD and controls. Goes right before the "TUCKED IN" section of the page.
- gfx75.js, fly75.js: the 3D parts, in the un-shortened helper names of the build at commit 123269d.
- patch.py: joins them to any newer index.html (base.html = the new build, old.html = index.html at 123269d).

If index.html is rebuilt from another copy of the source, run patch.py on it before pushing, or these games disappear.

Second Dec 29 update: Bay Area places everywhere, the San Francisco driving map, island people, Chatterbox (Pluto), Night Shift back on the Moon, controller pairing.

- folk76.js: the people on the Flying islands. bay76.js: bridges, landmarks, signs, cable car, Pluto.
- city76.js: roads, deliveries and sights of the San Francisco map.
- where76.js: the place-name banner. talk76.js: Chatterbox. pad76.js: pairing help for controllers.
- patch76.py with hooks76.py: puts all of it into ../index.html, after patch.py and src76/patch76.py. Run it once, on an index.html that does not have it yet.
- recess76.js, ball76.js: Dodgeball and Kickball on Vesta (rules and drawing). They use the Sports field and seats.
