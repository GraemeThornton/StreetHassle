# Street Hassle

Manage a pedestrian shopping street in a contemporary British town. Before opening, spend a limited budget on things that change where people go. Once shoppers arrive, watch how the same attraction delights one person and puts another off. The aim is to increase both happiness and income.

## A day on the high street

1. **Prepare.** Choose a sign, a juggler or a hot dog stand. Move over the paving to preview its reach, then click to place it. Undo returns the last purchase.
2. **Open.** Start the round. People arrive from both ends and the side streets. Give individuals room to move and leave gaps between groups. A queue or a small audience should have a visible cause.
3. **Observe.** A shopper might stop to watch a juggler, notice a bookshop and buy something. A commuter might avoid the audience and miss the shop entirely. Players should be able to tell why their layout worked.
4. **Adjust.** Compare happiness and takings, then try a different arrangement the next day.

## Current browser prototype

The street has 18 businesses in two rows, with two crossing side streets. Start opens the preparation view. The first day begins with £80. A round lasts 30 simulation seconds. Placement is locked during the round.

| Interaction | Placement cost | Income per positive visit |
| --- | ---: | ---: |
| Hot dog stand | £30 | £4 |
| Juggler | £20 | £0 |
| Sign | £10 | £2 |
| Shop | Already present | £6 |

These figures are tuning placeholders. Each shopper considers a nearby attraction once, within four world units. A positive visit adds two points to shared happiness and pauses the shopper for 1.3 seconds. An aversion costs one point and shifts the shopper's route. The displayed cash includes sales. At closing, sales carry into the next budget, placements remain, and happiness resets to 50%.

## What remains to design

The prototype uses sprite and shop indices to approximate preferences. The intended simulation gives each person their own interests, mood and decision to spend. A sign should eventually influence a destination instead of paying out directly. Pathfinding around stalls, queue spacing, individual feedback and saving between sessions are still open. There is no agreed win condition or campaign structure.

For a useful playtest, put a juggler near a side entrance and a stand further down the street. Watch which shoppers stop, turn away or reach the stand. Compare with the same layout reversed. Arrivals are random, so individual rounds will vary.
