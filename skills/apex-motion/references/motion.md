# Choosing the effect

## A. Moving between a wide shot and a detail

A camera change needs a common landmark. Mark it in both frames before animating. In No. 27 the landmark is a cream number disc, about 53% from the left and 54% down the first frame.

| Fraction | Visitor sees | Failure to check |
| --- | --- | --- |
| 0 | Whole silhouette and introduction | Ends cut off by the frame |
| 0.25 | Slight change of scale, title cleared | Ghost letters crossing the subject |
| 0.50 | A growing circular opening around the disc | Two copies of the number |
| 0.75 | Close-up with stable controls | Sharp edge passing through a label |
| 1 | Paint, fasteners and lettering | Inaccessible collection below |

The demo uses a 2-screen track minus the header and a sticky panel one screen tall minus the same header. The difference is one viewport of scroll. Map travel to 0–1. Ease the scale locally with p². Start the reveal at 0.35 and finish at 0.80. Keep the skip outside the transformed layer.

## B. A lightweight depth effect

Start with two real elements, a normal-flow detail below the scene, and an anchor link that jumps to it. Import the utility from the folder where you copied it.

```css
.story { height: 185svh; }
.stage { position: sticky; top: 0; height: 100svh; overflow: clip; perspective: 1200px; }
.stage img { width: 100%; height: 100%; object-fit: cover; }
@media (prefers-reduced-motion: reduce) {
  .story, .stage { height: auto; }
  .stage { position: relative; }
}
```

```js
import { attachScene } from './scroll-scene.mjs'
const track = document.querySelector('.story')
const stage = track.querySelector('.stage')
const image = stage.querySelector('img')
const dispose = attachScene(track, stage, (p, still) => {
  image.style.transform = still ? '' : `translateZ(${p * p * 160}px)`
})
// Call dispose() when this view unmounts.
```

A depth transform on a still cannot expose hidden geometry. For products with real inspection tasks, use the next approach.

## C. An actual 3D product viewer

1. Keep an HTML image, caption, product details and feature buttons in the initial document. Give the canvas a reserved size.
2. Load an authorised model with the project's renderer. Set material colour space, scale and camera framing against the reference still. Check silhouette, shadows and reflections at both sizes.
3. Aim the camera at the feature being described. Interpolate position and target together. Keep normal page scrolling available. Give each viewpoint its own accessible button.
4. Limit resolution on weaker hardware, stop drawing when hidden and release textures, listeners and renderer resources on exit. Test context loss, failed asset fetch and a slow device. Restore the poster whenever rendering fails.
5. Compare the real scene with the still fallback on the same device. Keep 3D only when the task benefits.

## Crop check

For object-fit cover, scale = max(boxWidth/imageWidth, boxHeight/imageHeight). With a centred crop, horizontal loss per side = (imageWidth × scale − boxWidth) / 2. If an essential feature falls outside that box, change the crop or fit. For 1536 × 1024 in 375 × 744 this costs 370.5 CSS pixels per side.
