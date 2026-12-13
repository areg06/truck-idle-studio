# What mining idle games taught us about Truck Idle

The design question for Quarry Spur was what a dispatcher could notice just by watching the work. We built the first minute around one visible problem. Rock arrives faster than the starter crusher can process it, and the player already has enough freight income to do something about it.

## Three games we studied

| Game and evidence | What we found | What changed in Truck Idle |
| --- | --- | --- |
| Idle Miner Tycoon, Kolibri Games' support guide | An elevator can fill before it reaches the lower shafts. Improving its capacity lets it collect from more shafts. | Drill, crusher and tipper have separate capacities. Raw stone and crushed stock wait in different bays. A bigger drill can fill the first bay without increasing sales. [Kolibri’s elevator guide](https://kolibri-games.helpshift.com/hc/en/3-idle-miner-tycoon/faq/122-the-elevator-won-t-go-down-why/) |
| Egg, Inc., Auxbrain’s US iPhone listing | Players build hen houses, hire drivers and research improvements. Shipping vehicles and growing production share a visible farm. | Give the quarry its own visible tipper. Let the player see the equipment move and the material change while buying upgrades from the same screen. [Auxbrain’s game description](https://apps.apple.com/us/app/egg-inc/id993492744) |
| Universal Paperclips, fresh session in the creator’s browser game | We made 24 clips. Wire fell from 1,000 to 976 inches, unsold inventory reached 24, and the wallet held $0. Seven seconds later 18 clips remained and the wallet held $1.50. Lowering the price from $0.25 to $0.24 changed displayed demand from 32% to 33%. | Keep production and payment separate. Drilling creates stock, crushing prepares it, and only a shipped load pays. Calling the tipper early consumes actual stock. [Play Universal Paperclips](https://www.decisionproblem.com/paperclips/index2.html) |

We also used Anthony Pecorella’s comparison of generator cost and production growth to check which purchase pays back first. His worked examples informed the calculation. The rates and prices below belong to Truck Idle. [The Math of Idle Games, Part I](https://www.gamedeveloper.com/design/the-math-of-idle-games-part-i)

## The first meaningful purchase

Every four seconds, the starter drill can supply two tons of limestone, the crusher can prepare one ton, and the tipper can carry two. With stock flowing, the line sells one ton per cycle at $3. A $28 crusher upgrade raises that to two tons. It earns its price back in ten productive cycles. Buying the $24 drill upgrade first fills the raw bay faster while the crusher still processes one ton.

Copper opens at 12 tons shipped. It sells for $5 per ton and the tipper carries one fewer ton per load. Amethyst opens at 36 tons. It sells for $8 per ton and careful drilling yields one fewer ton per cycle. This gives the player a reason to compare equipment before changing seams. Stock already in the line ships at its original price.

## A measured first minute

We replayed three paths through the shipping rules with a fresh save and a controlled clock. Each path opened the quarry with $30 after three ordinary eight-second deliveries. The clock below starts when the quarry opens. The tipper sold the first load at 12 seconds on every path.

| First purchase | Limestone shipped by 60 s | Quarry sales by 60 s | Copper unlocked | Amethyst unlocked |
| --- | ---: | ---: | ---: | ---: |
| Save the money | 13 t | $39 | 56 s | 152 s |
| $28 crusher | 26 t | $78 | 32 s | 80 s |
| $24 drill | 13 t | $39 | 56 s | 152 s |

These runs stayed on limestone, earned normal freight income, and used automatic shipments. The crusher covered its purchase price by 48 seconds after opening. We used these results to put the limiting stage and tons per cycle on the quarry controls.

Research was recorded on December 13, 2026. We played the browser comparison directly and used the named publisher sources for the two iPhone comparisons. The balance example describes a running limestone line without manual tipper calls. A first-time player study would be needed to tell whether people notice the bottleneck on their own.
