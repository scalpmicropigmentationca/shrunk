Source for the Dec 29 update: Star Catchers (The Moon), Sports (Jupiter), Driving (Saturn), sea life in Flying.

- game75.js: rules, HUD and controls. Goes right before the "TUCKED IN" section of the page.
- gfx75.js, fly75.js: the 3D parts, in the un-shortened helper names of the build at commit 123269d.
- patch.py: joins them to any newer index.html (base.html = the new build, old.html = index.html at 123269d).

If index.html is rebuilt from another copy of the source, run patch.py on it before pushing, or these games disappear.
