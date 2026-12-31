# Frame to Flow launch kit

Copy for sharing Frame to Flow with frontend developers and people using coding agents. These are prepared drafts, not evidence of external publication.

## Project facts

- Repository — https://github.com/Manit0717/frame-to-flow
- Website — https://manit0717.github.io/frame-to-flow/
- Browser demo — https://manit0717.github.io/frame-to-flow/no-27/
- Mobile crop calculator — https://manit0717.github.io/frame-to-flow/3d-website-research.html
- Skill source — https://github.com/Manit0717/frame-to-flow/blob/main/skills/apex-motion/SKILL.md
- License — free personal, noncommercial use. Commercial work and redistribution require separate permission. The repository is source-available.
- Demo assets are AI-generated. The experiment uses two still images, CSS perspective and native scrolling.
- Research includes 17 reference sites, 50 design comparisons, three prototype layouts and 20 review checks. These are project coverage counts, not endorsements or user counts.

## Short announcement

I built Frame to Flow to study what makes an immersive website work on both desktop and mobile.

Try the No. 27 demo and switch between Template, Still and Motion. All three use the same two racing images. The motion version scrolls from the whole car to the paint on its door.

Demo — https://manit0717.github.io/frame-to-flow/no-27/
Source and coding-agent skill — https://github.com/Manit0717/frame-to-flow

Which layout makes the number easiest to find on your phone?

Free for personal, noncommercial use. The images are AI-generated.

## Technical community post

Suggested title — Two images, three layouts — testing a CSS scroll transition on mobile

I made a small comparison using the same two racing images and project content in three layouts.

Template puts both project choices up front. Still gives the car the opening screen. Motion adds a scroll transition from the full silhouette to the detail on the door.

The motion version uses CSS perspective, a circular clip-path and native scrolling. There is a direct link to skip to the series. A reduced-motion preference switches the scene to a still presentation.

The most useful fix came from mobile framing. A 375 × 744 container needs a 3:2 image to render 1,116 pixels wide when filling the height. That crops 370.5 pixels from each side. The revised layout fits the image by width so the silhouette survives.

Try the layouts without installing anything —
- Template — https://manit0717.github.io/frame-to-flow/no-27/?v=a
- Still — https://manit0717.github.io/frame-to-flow/no-27/?v=b
- Motion — https://manit0717.github.io/frame-to-flow/no-27/?v=c

The source and measurements are in https://github.com/Manit0717/frame-to-flow. The repo also contains a coding-agent skill for comparing rendered designs, choosing motion techniques and checking mobile layouts.

Feedback I would find useful —
1. Can you locate both projects without guessing how far to scroll?
2. Does the transition clarify the detail or add too much travel?
3. Which version would you choose at your screen size?

This is a controlled browser experiment using AI-generated images. It has not been validated by a user study. The code and skill are free for personal, noncommercial use under the repository license.

## Directory entry

Name — Frame to Flow

Short description — Research-led web design skill with CSS scroll experiments and mobile checks.

Source — https://github.com/Manit0717/frame-to-flow/tree/main/skills/apex-motion

Demo — https://manit0717.github.io/frame-to-flow/no-27/

Suggested categories — Design, frontend development, coding-agent skills

License — Personal noncommercial use. See the repository LICENSE.

## Release announcement draft

Frame to Flow brings together an installable coding-agent skill, web design research and a runnable browser experiment.

Start with the No. 27 demo. Compare three layouts, inspect the source and use the mobile crop calculator to understand the framing change.

Install from your project directory with Node.js and Git available.

```sh
npx skills add Manit0717/frame-to-flow --skill apex-motion
```

Read the skill before installing and choose the agent and scope when prompted. Your chosen coding agent and external tools have their own requirements.

Frame to Flow is free for personal, noncommercial projects. Commercial and client use require permission under LICENSE. No awards or design results are guaranteed.

## Distribution record

| Destination | Current state |
| --- | --- |
| GitHub README and project website | Demo links published |
| GitHub Pages No. 27 demo | Deployment succeeded on 27 December 2026 |
| GitHub Release | [v1.0.0 published](https://github.com/Manit0717/frame-to-flow/releases/tag/v1.0.0) on 28 December 2026 |
| OpenAgentSkill | Submissions remained closed on 28 December 2026 |
| askill | [Public listing verified](https://askill.sh/skills/gh/Manit0717/apex-motion/@apex-motion) on 28 December 2026, with a repository backlink |
| Developer communities | Drafts prepared, posts not sent |

Before sending a community post, check that community's current rules and use the appropriate showcase category. Keep the technical explanation and ask a specific question. Respect the project's personal-use license in every listing.

Use actual views, unique visitors, clones and referrers from GitHub Traffic to evaluate response. A submitted directory entry is pending until the directory confirms publication. The askill repository backlink is verified. No traffic gains have been verified. Its license metadata shows unknown despite including LICENSE.txt. The repository personal-use license remains authoritative. Do not treat its download counter as verified usage.

Google accepted the No. 27 demo indexing request on 28 December 2026. Indexing remains pending. The sitemap report still showed Couldn’t fetch on that date.
