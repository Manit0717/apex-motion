<p align="center">
  <a href="https://manit0717.github.io/frame-to-flow/no-27/"><img src="docs/media/apex-motion.webp" width="100%" alt="Frame to Flow — a red number 27 prototype racing car on a sunlit track. Open the live demo."></a>
</p>

<p align="center">
  <strong>Two images. Three layouts. Scroll from the whole car to the paint on the door.</strong><br>
  <a href="https://manit0717.github.io/frame-to-flow/no-27/">Try the live demo</a> · <a href="#install">Install</a> · <a href="#direct-your-agent">Prompts</a> · <a href="#move-through-the-scene">Frame explorer</a> · <a href="docs/experiment.md">Case study</a> · <a href="skills/apex-motion/SKILL.md">Read the skill</a>
</p>

# Frame to Flow — 3D Website Research & AI Coding Agent Skill

**Frame to Flow** is an independent 3D website research repository and installable AI coding-agent skill by [@Manit0717](https://github.com/Manit0717). Build interactive, immersive websites using original art direction, CSS perspective, scroll-driven animation and evidence from professional design references. The skill helps Codex, Claude Code, Gemini CLI and OpenCode compare rendered websites, improve responsive layouts and test what visitors actually see.

**[Official Frame to Flow website](https://manit0717.github.io/frame-to-flow/)** · Explore the scroll demo or [calculate how much of a hero image a mobile screen will crop](https://manit0717.github.io/frame-to-flow/3d-website-research.html).

Start with the [3D website research guide](docs/3d-website-research.md) for the methodology, technology selection, scroll animation tests and a reproducible case study.

**17 reference sites** · **50 design comparisons** · **3 runnable layouts** · **20 review checks**

**[Personal use only](LICENSE)** · Free to install for personal, noncommercial work. Commercial and client use require separate permission.

## Install

From your project folder, run the [Skills CLI](https://github.com/vercel-labs/skills) with Node.js and Git installed.

```sh
npx skills add Manit0717/frame-to-flow --skill apex-motion
```

Choose your coding agent and installation scope. Start a fresh agent session and ask it to use **apex-motion**.

<details>
<summary><strong>Choose a specific CLI</strong> · Codex, Claude Code, Gemini CLI or OpenCode</summary>

Run the line for your agent. Add `-g` for a user-wide installation.

```sh
npx skills add Manit0717/frame-to-flow --skill apex-motion -a codex
npx skills add Manit0717/frame-to-flow --skill apex-motion -a claude-code
npx skills add Manit0717/frame-to-flow --skill apex-motion -a gemini-cli
npx skills add Manit0717/frame-to-flow --skill apex-motion -a opencode
```

Check with `npx skills list`. To remove a project installation use `npx skills remove apex-motion`. Match the same scope when removing a global installation.

</details>

<details>
<summary><strong>Install by hand or inspect before installing</strong></summary>

[Download the repository](https://github.com/Manit0717/frame-to-flow/archive/refs/heads/main.zip). Copy the complete [apex-motion folder](skills/apex-motion/) into your agent's skills directory. Keep the references, assets and scripts beside SKILL.md. In a project, use `.agents/skills/apex-motion/` for agents that support the shared path or `.claude/skills/apex-motion/` for Claude Code.

The instructions need no API key. The optional scoring script uses Node.js built-ins. Your chosen agent, browser and image tools have their own requirements.

</details>

## Direct your agent

**Try this first**

> Use apex-motion on this homepage. Keep the existing text and links. Compare the first screen with two relevant professional sites. Improve the crop and typography first. Add one reversible scroll reveal with a skip, then check the result at 390 and 1440 pixels. Show me what you changed.

<details>
<summary><strong>Build a 3D product story</strong></summary>

> Use apex-motion to create a product page that moves from a wide shot to one material detail. Use the provided images, native scroll and CSS perspective. Show two equally sized options below. Keep the call to action visible on mobile. Include a reduced-motion version.

</details>
<details>
<summary><strong>Study a site without copying it</strong></summary>

> Use apex-motion to analyse the public visitor experience at [URL]. Record the main route, focal point, type scale, grid and five stages of one transition. Separate live observations from published evidence. Apply the strongest principle to my own work with original assets.

</details>
<details>
<summary><strong>Review a real 3D scene</strong></summary>

> Use apex-motion to review my existing 3D viewer. Check camera framing, lighting, touch controls, loading and context loss. Preserve the product information if graphics fail. Compare the rendered result to the still poster, fix the biggest issue and repeat the test.

</details>

## Move through the scene

**Try No. 27 in your browser** · [Template](https://manit0717.github.io/frame-to-flow/no-27/?v=a) · [Still](https://manit0717.github.io/frame-to-flow/no-27/?v=b) · [Motion](https://manit0717.github.io/frame-to-flow/no-27/?v=c)

**No. 27** uses two still images. The door number becomes the window into the second shot. Click any frame to inspect it.

| Start | 25% | 50% | 75% | End |
| :---: | :---: | :---: | :---: | :---: |
| [![The complete car](docs/media/m0.webp)](docs/media/m0.webp) | [![The title clears](docs/media/m1.webp)](docs/media/m1.webp) | [![The number opens](docs/media/m2.webp)](docs/media/m2.webp) | [![The paint comes into focus](docs/media/m3.webp)](docs/media/m3.webp) | [![Detail of the racing number](docs/media/m4.webp)](docs/media/m4.webp) |

[Download the interactive demo](https://github.com/Manit0717/frame-to-flow/archive/refs/heads/main.zip) · [Browse the source](examples/no-27/) · [Read the measurements](docs/experiment.md)

To run it offline, extract the ZIP and open `examples/no-27/index.html`. Switch between **Template**, **Still** and **Motion**. Try the index, reverse the scroll, open a project and press Escape. The demo runs locally with no build step.

<details>
<summary><strong>A / Template</strong> · best for immediately comparing choices</summary>

![Two visible project cards](docs/media/template.webp)

Both choices fit on the first desktop screen. The identity of the project receives less space.

</details>
<details>
<summary><strong>B / Still</strong> · best for seeing the whole subject</summary>

![Full-width still image with the number 27 title](docs/media/still.webp)

The silhouette carries the opening. The collection arrives after a normal scroll.

</details>
<details>
<summary><strong>C / Motion</strong> · best for explaining a detail</summary>

![A close-up of the paint and number](docs/media/m4.webp)

The extra viewport of scrolling has a cost. View series skips it. The still version keeps the project reachable without motion.

</details>
<details>
<summary><strong>See a real fix</strong> · the mobile crop</summary>

| Before | After |
| :---: | :---: |
| <img src="docs/media/before27.webp" width="245" alt="Narrow crop cutting off the car"> | <img src="docs/media/after27.webp" width="245" alt="Whole car visible at the same width"> |

A centred cover crop lost 370.5 CSS pixels from each side of the scaled photo. Fitting it by width preserved the whole car. Both frames use a 390 × 844 browser preview.

</details>

## 3D website design research & examples

| Start here | What you get |
| --- | --- |
| [3D website research guide](docs/3d-website-research.md) | How to choose motion techniques, study professional references and evaluate an interactive website |
| [Immersive websites](skills/apex-motion/references/immersive.md) | Ten original references compared with generic templates across five design decisions each |
| [Portfolios and collections](skills/apex-motion/references/portfolio.md) | Ten follow-up records with measurements and limitations. Three sites overlap with the first set |
| [Motion recipes](skills/apex-motion/references/motion.md) | CSS perspective, focal-point reveals and a real 3D fallback strategy |
| [Review playbook](skills/apex-motion/references/verification.md) | A repeatable accessibility, performance and motion review |
| [No. 27 results](docs/experiment.md) | Crop corrections, raw lab samples and the provisional research score |

Run `node --test` from the repository root to check the package. Run `node skills/apex-motion/scripts/score.mjs docs/no27.json` to reproduce the study’s **94/100 research coverage** result. Physical touch and hardware frame timing remain open. The number measures recorded evidence. Design quality still requires human review.

## Frequently asked questions

### What is Frame to Flow?

A personal-use research toolkit and AI agent skill for developing original, visually polished websites. Its documentation connects design decisions with measured examples rather than promising an award.

### Can I build a 3D website without a 3D model?

Yes. The included [No. 27 demonstration](examples/no-27/) uses native scrolling, CSS perspective and layered still images to create a depth effect. A freely movable 3D viewpoint may require a real-time graphics engine. The [research guide](docs/3d-website-research.md#choose-a-technique-for-the-intended-experience) explains when to use each approach.

### What was actually tested?

The [No. 27 case study](docs/experiment.md) documents viewport previews, scroll reversal, cropping corrections and selected keyboard interactions. It separates measured lab evidence from unverified physical-device and hardware behavior. The 94/100 result describes research coverage, not an award or a universal quality score.

### Is the skill free and open source?

It is free to install for personal, noncommercial use under the [license](LICENSE). The public source is available for inspection; commercial and client use are not included in the license.

---

Made by [@Manit0717](https://github.com/Manit0717) · [Contribute](CONTRIBUTING.md) · [Image credits](docs/credits.md) · [Report an issue](https://github.com/Manit0717/frame-to-flow/issues/new/choose)

Independent project. The referenced studios and awards organisations have no implied affiliation. An award depends on the work and the jury.
