# Verification playbook

Record a dated baseline with the [review sheet](../assets/review.md). Mark live observations, published evidence, proposals and unavailable states separately.

## Fast pass

1. Cover the logo. The hero should still contain a recognisable subject or outcome. If anyone could use the same words, replace them with an actual project, product or decision.
2. Find the work without watching the opening sequence. Compare a text index with image cards. Count actions to the same destination. Repeat after going Back.
3. At 320 px, inspect horizontal overflow and text reflow. Check contrast at rest and across the sequence. Aim for 4.5:1 for ordinary text, 3:1 for large text and 44 px primary controls as a practical design goal.
4. Use Tab, Shift+Tab, Enter and Escape. Restore focus after closing detail views. Repeat with touch and reduced motion. Verify every essential action without hover.
5. Match desktop and mobile crops by subject, not by pixel coordinates. Compare navigation, text density and scope of motion. Add an explicit skip if a transition delays the task.

## Instrumented pass

Measure onset and travel separately. Record viewport-relative distance for scroll sequences and timestamps for timed motion. Sample five positions in each. Check fast reversals, slow pauses and a failed image. Keep an accessible description of anything explained visually.

Record the device, refresh rate, browser version, network, viewport, cache, transferred bytes and largest initial image. Compare three cold loads and one repeat under the same conditions. Note when the cache actually served resources. For each interaction record input, event handling and next paint where supported. A pair of animation callbacks cannot establish INP. Check the trace for long tasks, layout, raster and image decode work. Rerun the same sequence after a change.

The [Web Vitals](https://web.dev/articles/vitals) field targets at the 75th percentile are LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1, split by mobile and desktop. Keep lab trials separate. See [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html), [contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [animation from interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html).

## Optional coverage review

Copy [blank.json](../assets/blank.json) to your project as review.json. Keep IDs and names unchanged. Score each check once. Give 5 for complete reproducible evidence, 2 for partial and 0 for missing evidence. Include a frame path, source or measurement with every nonzero entry. A documented failure can receive full credit for the test itself.

Run `node scripts/score.mjs /path/to/review.json` from the installed skill directory. The six groups are evidence (1–4), visual design (5–8), motion (9–12), usability (13–15), performance (16–17) and application (18–20). A 95+ claim requires evidence in every group, actual motion, performance and physical mobile testing. The calculator cannot judge evidence quality. Keep partial runs provisional.
