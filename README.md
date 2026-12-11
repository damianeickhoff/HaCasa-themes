# HaCasa themes

Themes for [HaCasa Nova](https://github.com/damianeickhoff/HaCasa). Every file in [`themes/`](themes) shows up in the Gallery tab of the theme editor (**Settings → Appearance → Custom theme → Gallery**), where you can try it on your own dashboard before you keep it.

A theme is one plain `.css` file: colours, glass, corners, spacing, and if you like some of your own CSS on top. No JavaScript, and nothing gets loaded from the internet. The [Themes page](https://damianeickhoff.github.io/HaCasa/themes/) explains what you can set.

## Add your theme

1. Make it in the editor and hit **Download .css** on the Share tab.
2. Give the file a short name with dashes, like `warm-evening.css`, and put it in `themes/`.
3. Open a pull request. A quick check runs on it; if something's off it tells you what.

The header at the top of the file is what the gallery shows, so fill in a name and your name or GitHub handle:

```css
/* HaCasa theme
   name:    Warm evening
   author:  your name
   version: 1
   base:    nova
*/
```

`base` is the look underneath: `nova`, `nova-light`, `classic` or `classic-dark`. When you change your theme later, bump `version`.

## What gets merged

- It has to pass the check: no `@import`, no `url()` other than an image written in as `data:`, nothing script-like.
- If your theme has its own CSS (anything after the `:host { … }` block), I read it before it goes in. Please target the part names like `[part~="card"]` and not HaCasa's internal class names, those change between updates and your theme would quietly break.
- Text should stay readable. The editor shows a readability check, and anything well under 4.5:1 on cards I'll probably ask you to tweak.
- Nothing offensive, and only things you made yourself (or with credit and permission).

By adding a theme you're fine with it being shared under the MIT license of this repo.

Questions or ideas? There's a thread on the [HaCasa Discord](https://discord.gg/2Xgtqm8Xmw), or open an issue here.
