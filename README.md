# Oilstick UI

![Four controls going from calm to unleashed](media/demo.gif)

Four native HTML controls, drawn in oil stick by one script. No images, no fonts, no dependencies.

**[Live demo](https://seymurglv.github.io/oilstick-ui/)**

## What's in it

| Control | At rest | Unleashed |
|---|---|---|
| `<button>` | A black block with a hand-lettered label | The block turns out to be the mouth of a head with teeth |
| `<input type="range">` | A line and an eye for a thumb | Two scribbles push against the eye; old values get crossed out |
| `<progress>` | An empty frame that says WAIT | Fills in scrubbed paint; at 100% WAIT is struck and DONE gets a halo |
| `<input type="checkbox">` | An empty, crooked square that says NO | A furious red cross, NO struck out, YES next to it |

Every stroke is generated in the browser, so no two controls on a page are drawn the same way. While a control is hovered or busy, its lines are redrawn ten times a second, like hand-drawn animation shot on twos.

## Use it

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/seymurglv/oilstick-ui/oilstick.css">
<script src="https://cdn.jsdelivr.net/gh/seymurglv/oilstick-ui/oilstick.js" defer></script>

<button class="oil">Unleash</button>
<input class="oil" type="range" value="50">
<progress class="oil" value="35" max="100"></progress>
<label><input class="oil" type="checkbox"> Overdrive</label>
```

Or copy `oilstick.js` and `oilstick.css` into your project. That's the whole kit.

## Good to know

- **They are still the real elements.** Forms, labels, keyboard, focus and screen readers work as usual. The drawing sits on top and is hidden from assistive tech.
- **Reduced motion is respected.** With `prefers-reduced-motion`, nothing boils; a control jumps to its unleashed drawing and settles back.
- **Sizing.** The button follows its own `font-size` and `padding`. The others follow the size of their wrapper: `.oil-wrap.oil-range`, `.oil-wrap.oil-progress`, `.oil-wrap.oil-check`.
- **Elements added later.** Call `Oilstick.mount()` after inserting them.
- **Frameworks.** Inputs and `<progress>` get wrapped in `<span class="oil-wrap">`. If a framework owns your DOM, render that wrapper yourself and the script will use it instead of moving your element.
- **Pinning the loud state.** Put `data-oil-hold` on a button, or on the wrapper of the other controls, to keep it unleashed.
- **Styling hook.** Each control carries `data-oil="rest"` or `data-oil="unleashed"`.

## Limits

- The painted words (CALM, WAIT, DONE, NO, YES) are part of the drawing and are English only.
- Button labels are lettered from a built-in stroke alphabet: A–Z, 0–9 and `! . -`. Other characters are skipped in the drawing (the real text is still there for screen readers).
- One palette, no themes.
- Tested in Chrome. Firefox and Safari have not been checked yet.

## Credits

Inspired by neo-expressionist painting. Not affiliated with any artist or estate: every mark is original and generated in code.

## Licence

[MIT](LICENSE)
