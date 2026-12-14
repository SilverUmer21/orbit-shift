# Orbit Radio · first set

A 48-second flight turns one melody into four playable arrangements. Open radio.html from the review server. The original and redesigned campaigns keep their controls, music and saves. This prototype has separate scores and timing settings.

## Why this version

Google Play listing observations, without installing the games or measuring their timing windows

- [Piano Tiles 2 by Kooapps](https://play.google.com/store/apps/details?id=com.kooapps.pianotiles2gp) showed 10M+ downloads. The tile metaphor suggests a useful first test. Can a newcomer see the target and when to act without reading a tutorial?
- [Magic Tiles 3 by Amanotes](https://play.google.com/store/apps/details?id=com.youmusic.magictiles) showed 500M+ downloads. Its listing describes cascading black tiles, a stop on a miss and a large licensed catalog. This experiment keeps playing after a miss so a player can learn a whole phrase. Original arrangements let us place the gates while composing the score.
- [A Dance of Fire and Ice by 7th Beat Games](https://play.google.com/store/apps/details?id=com.fizzd.connectedworlds) showed 1M+ downloads. It links one-button timing to orbital motion and geometry, with short tutorials and automatic and manual calibration. Orbit Radio uses a single paper courier trading places between inner and outer paths. A player's successful taps draw the route, and missing one leaves the next gate reachable from either lane.

Store counts are thresholds displayed during research. They give no estimate of demand for Orbit Shift. The main hypothesis is that viewers can see a tap change the flight path and hear the same phrase change genre.

## How to play

Tap anywhere on the flight canvas or press Space when the glider meets a gold gate. Each hit shifts lanes. The next gate spans both orbits. The shrinking circle, two inward arrowheads and bright opening show when to tap. The opening bar lets you hear the tempo. The four-bar break gives a chance to recover before the ending. The player can pause or retry. A hidden page pauses the soundtrack.

| Episode | Gates | Listen for |
| --- | ---: | --- |
| Airmail | 47 | Long spaces between the opening bell notes |
| Bloom | 64 | Plucked strings and a three-tap answer |
| Ember | 72 | Offbeats over a laid-back drum pattern |
| Ascension | 80 | Faster pairs following the synth bass |

All four use D major in 6/8, with a dotted quarter every 750 ms. One revolution takes two bars. The game reads the Web Audio output clock when supported and places gates on the score's 125 ms grid. Taps within 56 ms score full credit. Taps within 118 ms score 70%. Additional taps outside the timing window break the streak and cost 35% of one gate. A player can shift gate timing from −200 to +400 ms. These are tuning choices for the first trial.

## Next playtest

1. Start with phone speakers. Have a first-time player try Airmail without help. Record when they first switch lanes and whether they understand a miss.
2. Repeat with Bluetooth headphones. Use the result's signed timing feedback to adjust delay, then compare median error across at least ten gates. Verify pause, audio interruptions and slow frames on physical Android hardware.
3. Compare short vertical clips using the same eight bars in Bloom and Ascension. Start on a gate and cut between instruments at a bar boundary. Measure completion and replays before expanding the series. Keep original composition and chart files together for future releases.

Run node tests/radio.cjs for timing bounds and spacing. From a scratch directory, run python with the absolute path to scripts/arrange.py and the argument Bloom, Ember or Ascension to render the corresponding WAV master. The game uses compressed listening mixes.
