# Designing a yard you can read at a glance

In Truck Idle, the player can follow the same freight from the gate to a moving forklift to a departing trailer. Those handoffs answer two questions a dispatcher would ask. Where is freight waiting? Can this truck leave now?

## What we took from other games

| Reference | What the player can see | What it suggested for Truck Idle |
| --- | --- | --- |
| Idle Miner Tycoon | The side view shows workers on separate levels and a lift connecting them. Kolibri’s guide explains that lift capacity determines how many levels it can serve. | Keep the gate, staging area and outbound lane together. Put selection on the equipment so a player can act where pallets are waiting. [Publisher gallery](https://apps.apple.com/us/app/idle-miner-tycoon/id1116645064) · [Kolibri’s capacity guide](https://kolibri-games.helpshift.com/hc/en/3-idle-miner-tycoon/faq/122-the-elevator-won-t-go-down-why/) |
| Egg, Inc. | The publisher’s snowy farm image uses a high, angled camera. A line of small moving characters has a clear path between large, recognizable buildings. | Give the forklift, marshaller and parked trailers enough space to read as a working yard. A reefer and a low-loader should be recognizable by their shape. [Publisher gallery and description](https://apps.apple.com/us/app/egg-inc/id993492744) |
| The Art of Game Design | Jesse Schell’s visible-progress lens asks what a player can actually see changing as they approach a goal. | Show the waiting stock on the ground, lifted cargo on the forks and the rig that earned the fare. Leave exact counts on the dispatch desk. [The Lens of Visible Progress](https://scharloth.w.waseda.jp/game/docs/schell.pdf#page=292) |

## What three taps showed

We played Kolibri’s guided browser demo twice. On the first tap, a worker filled the local bin to 100 and Cash stayed at zero. The second tap moved the 100 into the lift. After the third tap, a surface operator pushed a cart across the screen, returned, and the cash counter finally reached 100. The next upgrade was then highlighted. In Bay 02, staged pallets and loaded pallets are separate counts. The money arrives when the trailer leaves. [Play Kolibri’s tutorial](https://www.idleminertycoon.com/playable)

## The first dispatch decision

After three deliveries, Bay 02 opens beside the original dock. The opening gate stages two pallets per cycle and the forklift loads one. A faster gate alone leaves more work waiting. A $28 forklift upgrade lets the first crew load two pallets per cycle.

We used Anthony Pecorella’s comparison of upgrade cost and income to check the opening choice. In the first minute on the starting schedule, upgrading the forklift sent 26 pallets. Upgrading the gate sent 13. Extra fleet capacity becomes valuable once refrigerated work changes how much a truck can carry. [The Math of Idle Games](https://www.gamedeveloper.com/design/the-math-of-idle-games-part-i)

At the starting capacity, a scheduled partial trailer carrying one groupage pallet pays $3. The dispatcher can wait for a full two-pallet load and earn $8, including a $2 consolidation bonus. The manual release key shows what the truck would earn now.

Refrigerated work opens after 12 shipped pallets. Insulation reduces usable trailer space. Oversized work opens at 36 and takes longer at the forks. When switching customers, the crew clears booked freight at the old rate before accepting the next service.

## Two ideas for the next shift

- **Return loads.** When a tractor is coming home empty, offer a compatible pickup near its return route. The player sees the second load strapped onto the returning rig.
- **Appointment windows.** Let a dispatcher give a supermarket reefer the next dock appointment while a flexible general-freight order waits. Show the truck physically changing its place in line.
