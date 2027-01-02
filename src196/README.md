# 196: inside the castle

Joe, 1 Jan 2027: "make the castle experience and then just leave it as is so when we walk to any door that belongs to a castle it goes to the place you build and the exit where they came in from like Luigi's mansion".

* One castle for the whole world. Doors outside (`C196.set`): the two of the castle in the Big Park and the front door of every Castle on the map (place kind 14), in all four big lands. A new castle outside: add its door there.
* Going in swaps `TM.vs` for the castle (`Q76.castl.enter`), the land waits untouched in `V.par`. The front door (`leave`) puts everybody back at the door they used. No planet of its own.
* Rooms (`RM196`): Great Hall, Royal Kitchen, Armory, Music Gallery, Dress-Up Room, Royal Bedroom, The Tower. One room at a time, `S.seed` changes with it so the wool is built new. Everybody goes through a door together.
* To do: throne, snacks, pick a weapon (`PF.wq143`, goes along), piano floor, clothes (the same as Dress-Up), jump on the bed, fireworks and a bell.
* A royal jewel in every room. Finding it lights the candles. Skills: place words (`pos`, little, new), clues that only together leave one place (`clu2`, big, comes back). All seven: the crown, 20 coins, and new hiding places the next time you come in. Saved in `PF.cs196`.
* Our own rooms and wool. No ghosts and nothing that hurts.

Build: `python3 patch196.py in.html out.html`, after patch195 and patch183.
