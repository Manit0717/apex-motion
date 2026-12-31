# 3D Website Research Guide | Frame to Flow

[Frame to Flow repository](../README.md) · [Install the AI coding-agent skill](../README.md#install) · [Run the No. 27 experiment](../examples/no-27/)

A practical guide to researching and building immersive, interactive websites. It explains how to evaluate professional examples, choose an appropriate 3D technique, and measure the result without mistaking visual polish for usability.

## What makes a good 3D website?

Depth is useful when it tells the visitor something. A product close-up can explain a material, a layered portfolio can establish hierarchy, and a camera movement can describe a space. An animated background that never changes the meaning of the page may be attractive but is not evidence of a useful interaction.

Start with a readable, complete page. Identify the audience, primary action, focal subject and essential content. Then select the simplest motion technique that serves those requirements.

## Choose a technique for the intended experience

| Technique | Use it when | Verify before publishing |
| --- | --- | --- |
| CSS perspective and layered imagery | The effect needs depth but not a freely movable viewpoint | Readable text at every angle; responsive crops; no inaccessible controls |
| Scroll-driven image or video sequence | A predetermined cinematic sequence explains a product or story | Reversible playback; clear loading state; static poster and reduced-motion path |
| Parallax | Near and far layers clarify a scene | Legibility, clipping and motion sensitivity |
| Real-time WebGL / Three.js | The visitor needs to change viewpoint, inspect geometry or manipulate a scene | Touch, keyboard alternatives, loading, graphics failure and performance |
| Static imagery | A still communicates the information more directly | Image sizing, focal point, text contrast and mobile crops |

This table is design guidance, not a claim that every technology has been benchmarked in this repository. The included No. 27 prototype uses two still images, CSS perspective and native scrolling rather than a video or a 3D model.

## Research professional websites with an evidence record

1. Pick two references relevant to the actual visitor task, not just its genre.
2. Capture their composition, typography, navigation and motion at a known viewport. Document whether the observation came from a live page or published material.
3. Identify a specific principle to transfer, using original content and assets rather than copying the reference.
4. Define a testable failure condition. For example, a narrow-screen crop must retain the full product silhouette.
5. Implement a complete still version, then a motion version. Compare them with the same content and destination.
6. Retest the repaired state after identifying the biggest concrete problem.

The repository contains 17 unique reference sites across two studies, with 50 design comparisons in the immersive study. For specific observations, sources and limitations, read [immersive website comparisons](../skills/apex-motion/references/immersive.md) and [portfolio research](../skills/apex-motion/references/portfolio.md). These are independent studies; a reference's inclusion does not imply endorsement or affiliation.

## Reproducible example: No. 27

The fictional motorsport page compares a generic layout, a still layout, and a scroll-driven motion layout. The image assets are AI-generated.

![Opening frame showing a red prototype racing car](media/m0.webp)

![Midpoint of a circular scroll reveal](media/m2.webp)

The experiment found that a centered cover image on a 390 × 844 browser preview cropped roughly 371 CSS pixels from each side of the scaled photo. Fitting the image to the available width eliminated that side crop. An overlapping reveal also produced a ghost image; replacing the overlap with an opaque circular window fixed that visual problem in the recorded frames.

These are measurements from the documented prototype, not universal performance claims or real-user research. See the [full case study](experiment.md), including test conditions and unresolved physical-device checks.

## How to evaluate a scroll animation

- Capture the initial, quarter, middle, three-quarter and final positions.
- Pause at the midpoint. The scene should stop if it is controlled by scroll.
- Reverse the scroll. The visual state should return smoothly.
- Scroll quickly past the sequence and confirm the destination remains reachable.
- Test keyboard navigation, focus restoration, a skip control and the reduced-motion mode.
- Check 320, 390, 768 and desktop viewport widths, and test actual touch hardware when available.

Read the [motion implementation recipes](../skills/apex-motion/references/motion.md) and [verification playbook](../skills/apex-motion/references/verification.md) for more detailed review criteria.

Further technical reading: [MDN CSS perspective](https://developer.mozilla.org/en-US/docs/Web/CSS/perspective), [MDN prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion), and [Three.js documentation](https://threejs.org/docs/).

## Use the research with an AI coding agent

With Node.js and Git installed, run:

```sh
npx skills add Manit0717/frame-to-flow --skill apex-motion
```

Ask the agent to use Frame to Flow to compare your rendered website against two relevant professional references, correct the most significant issue, and report the actual before/after evidence. The skill is an instruction package, not an AI model or a hosted website builder.

## Scope and attribution

Maintained by [@Manit0717](https://github.com/Manit0717). The [source skill](../skills/apex-motion/SKILL.md), reference notes, original demo, review criteria and [image credits](credits.md) are available for inspection. Report reproducible errors through [GitHub issues](https://github.com/Manit0717/frame-to-flow/issues). Installation and personal noncommercial use are permitted under the [repository license](../LICENSE); commercial use requires separate permission.
