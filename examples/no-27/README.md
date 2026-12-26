# No. 27
Personal, noncommercial use only. See [the license](../../LICENSE).

Open `index.html` directly for the interactive example. For the measurement tools, serve this folder on localhost with your usual static development server. One option is `npx serve .` in this directory.

| Page | Action |
| --- | --- |
| `index.html?v=a` | Compare equal cards |
| `index.html?v=b` | Inspect the art-directed still |
| `index.html?v=c` | Scroll one viewport from profile to close-up |
| `check.html?w=390&h=844` | Inspect an embedded viewport. Add `&work` or `&open` for other states |
| `index.html?v=c&bench=c1&read=1` | Report LCP in ms, initial CLS, two image transfer sizes and visibility 1.2 seconds after load |
| `lab.html` | Cycle through 12 short synthetic trials. Keep the tab active |

Use a new bench value per image pair and reuse the third pair for the repeat. A zero paint time means no entry was observed. An embedded trial can be throttled. Compare the top-level load records separately. The last timing in the lab is the delay until a second animation callback after a scripted open, not field INP.

[Read the study](../../docs/experiment.md).
