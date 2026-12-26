# No. 27 · a controlled comparison

26 December 2026 · [Run the example](../examples/no-27/) · [Reference notes](../skills/apex-motion/references/portfolio.md)

<img src="media/template.webp" width="31%" alt="A / Template · both choices visible"> <img src="media/still.webp" width="31%" alt="B / Still · one subject"> <img src="media/m2.webp" width="31%" alt="C / Motion · halfway to detail">

These are three treatments of a fictional motorsport portfolio. Both pictures are AI-generated. The page uses the same titles, project descriptions, destinations and images in each treatment. A is a purpose-built generic template. The comparison can show design differences, but it cannot establish who made another website or how quickly a first-time visitor will use it.

## How much should change?

### Give the subject a clear silhouette.

<img src="media/m0.webp" width="45%" alt="Apex / number at about 53% across, 55% down the source">

Dennis places a personal introduction around a face. In this concept the car plays that role. Its wing and nose sit near the edges. The 191 px title uses the trees above the roof, with a 166 px line box. At 390 px the title fits on one line at about 101/88 px. This tests an image-led introduction. A personal portrait and real work still need their own review.

### Break the grid only when the content changes rank.

<img src="media/endM.webp" width="45%" alt="Apex / two equal studies">

Pentagram uses 425 and 863 px frames on one grid. Neither No. 27 study outranks the other. Each preview gets 620 × 376 px with a 16 px gutter and approximately 46 px outside margins, or 3.4% of the opening width. Align the title baselines so the eye can compare the subjects first.

### Keep one thing in place as the rest moves.

<img src="media/m4.webp" width="45%" alt="Apex / same number, close view">

Apple changes the subject of a close-up through a selector. Here a scroll changes the scale of one detail. The visitor can also open In the pits directly. A visible Index handles quick lookup without guessing scroll speed.

### Five points along the same route

Brittany Chiang’s name stays at y96 while the right column advances. Its measured offsets were 0, 496, 992, 1488 and 1984 px. The five prototype frames below keep the panel fixed at y74.

<img src="media/m0.webp" width="18%" alt="0% · 0 px"> <img src="media/m1.webp" width="18%" alt="25% · 234 px"> <img src="media/m2.webp" width="18%" alt="50% · 468 px"> <img src="media/m3.webp" width="18%" alt="75% · 702 px"> <img src="media/m4.webp" width="18%" alt="100% · 936 px">

Reference travel was 1,984 px, or 2.12 screen heights. The prototype begins at the top of the page and releases after 936 px, one screen height. Its title fades between 2% and 23%. A circular mask expands from the number between 35% and 80%. CSS perspective changes the scale of the two stills. The wheel stays native and there is no timer or 3D model.

The paused and initial midpoint screenshots were byte-identical. A quick reverse from 936 px restored the original opening capture exactly. A three-screen wheel input reached the grid at y1799. The Still tab removes the extra scroll distance. The operating system’s reduced-motion preference also disables the scene in C.

## What broke in the first pass?

### The bodywork disappeared on narrow screens.

<img src="media/before27.webp" width="45%" alt="Before / 390 × 844"> <img src="media/after27.webp" width="45%" alt="Revised / 390 × 844">

With a 15 px browser scrollbar, the opening frame measured 375 × 744 px. Filling that shape with a 3:2 image required a width of 1,116 px. The browser removed about 371 px on each side. Fitting the image by width brought the horizontal crop to zero. The car is smaller, but both ends survive. A second pass at 320 × 640 and 768 × 1024 also reported zero side crop.

### The number appeared twice.

<img src="media/c50.webp" width="45%" alt="Before / two scales blended at 468 px"> <img src="media/m2.webp" width="45%" alt="After / a single circular window at 468 px">

Two transparent layers made a ghost image. A single opaque window separates the scales and follows the shape of the door marking. The headline clears before the window opens. The trade-off is a visible edge during the reveal.

### One route in each layout

In A, B and C, activating View series and opening On the straight took two selections. Close received focus. Escape returned focus to the original project button in all three. The template also lets a desktop visitor select the first image directly. These are navigation checks by one reviewer, without user timing data.

<img src="media/focusc.webp" width="45%" alt="C / focus after Escape">

The Still link originally measured 26 × 44 px. After setting a minimum width it measured 44 × 44 px. The dark text on the cream header has a contrast ratio of about 16.6 to 1. The small frame label uses white on solid near-black to stay legible as the background changes. These tests cover selected states only.

With View series active, Tab twice, Enter and Escape kept the page at y349 in A, y862 in B and y1798 in C. Directly targeting a button in an earlier test repositioned the page slightly. The keyboard sequence above kept it steady. In a separate pointer pass the text index opened the second project, restored focus after closing it and switched back to Grid.

For a conservative check at rest, I sampled the brightest point under the desktop title box, approximately 470 × 166 px starting at (35, 34) in the opening image. Scaling the source to 1,348 px wide, centre cropping it to 862 px high and applying the black gradient gives an estimated minimum of 6.3 to 1 against #f8f6ed. That estimate excludes the intentional fade out. It does not certify every device or frame.

## What the browser measured

Remote desktop Chrome, 1363 × 936 CSS px, local preview and no added network throttling. The first three loads used distinct image URLs. The repeat reused the third pair. Both files transferred again, so there is no cached-load claim. Each row shows largest contentful paint in milliseconds. Observers sampled the first 1.2 seconds after load.

| View | Runs 1–3 (ms) | Median | Range | Repeat |
| --- | --- | --- | --- | --- |
| A | 116, 116, 68 | 116 | 68–116 | 128 |
| B | 124, 120, 128 | 124 | 120–128 | 132 |
| C | 116, 100, 104 | 104 | 100–116 | 140 |

Initial layout shift was 0.0000 on all 12 loads. The hero and detail transferred 207,368 and 398,428 bytes respectively, including response overhead. Both loaded before opening a project. These small local samples cannot predict live visitor speeds. The largest file is the detail, so test a smaller phone version first if transfer becomes a problem.

**Smoothness remains unverified.** In a separate embedded trial, the longest frame interval was 1,017 ms for every variant, including the static page. The browser reported the tab visible. Missing paint events were discarded and replaced by the full-page tests above. The last column below measures milliseconds from scripted opening until the second animation callback. It cannot establish INP. There was no hardware trace or physical phone test.

```text
Run   lower median   max   gaps over 25 ms   open proxy (ms)
A1       1016       1017          11             1893
B1         17       1017           5              583
C1       1016       1017          12             2033
A2       1016       1017          12             2034
B2       1016       1017          12             2034
C2       1016       1017          12             2034
A3       1016       1017          12             2033
B3       1016       1017           9               33
C3       1016       1017          11             2033
A4       1016       1017           8               30
B4        300       1017           7             2034
C4        717       1017           8             2033
```

## 94/100 · provisional

This score measures research coverage under the planned rubric. Each complete check earns 5 points, partial evidence earns 2 and missing evidence earns 0. No design jury or independent reviewers rated the prototype. The previous estimate used a different method.

[Raw scorecard](no27.json) · The first study and follow-up examined 17 distinct sites. This public edition links to third-party references and includes original demo captures.

| Check | Points | Evidence in the original review |
|---|---|---|
| 1. Ten dated visits | 5 | Contact sheet with original site links. |
| 2. Matched comparison frames | 5 | Three comparisons at the same desktop viewport. |
| 3. Evidence labels | 5 | Live and published captures are separated. |
| 4. Limitations | 5 | Each partial result states what was missing. |
| 5. Crop and focal point | 5 | Door position and the 390 px crop retest. |
| 6. Type and line breaks | 5 | Single-line hero and two-line Work heading. |
| 7. Contrast and hierarchy | 5 | Header colour pair and opening photo estimate. |
| 8. Equal and unequal grids | 5 | 620 px pair vs 425 and 863 px tracks. |
| 9. Five-stage inspection | 5 | Both strips have five labelled positions. |
| 10. Trigger and travel | 5 | Top to 936 px with reveal boundaries. |
| 11. Pause, reverse and skip | 5 | Matched captures and fast arrival at the grid. |
| 12. Effects off | 5 | Still and Motion compared at 468 px. |
| 13. Open and return | 5 | Two selections and Escape in A, B and C. |
| 14. Keyboard focus | 5 | Tab through the controls and restore the selected item. |
| 15. Phone and reflow | 2 | Narrow widths tested. No physical touch device. |
| 16. Loading and stability | 5 | Twelve top-level trials with transfer sizes and CLS. |
| 17. Interaction and frames | 2 | Cloud intervals varied widely. No hardware trace or field INP. |
| 18. Runnable variants | 5 | Same images, descriptions and destinations. |
| 19. Evidence-led change | 5 | The width fit corrects the measured side loss. |
| 20. Repeat comparison | 5 | Before and after at 390 px and the halfway point. |

## Build the still page first.

Choose a photograph whose subject is clear at phone width. Use one headline, one clear route to the work and equal space for comparable projects. Show the full subject before zooming. If a close-up adds information, connect it to a visible detail and give visitors a skip. Keep the still version for people who want to read quickly.

