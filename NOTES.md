# Build notes

## The hero and nav are the design side's own code

`app/design-all.css` is their `index.html` stylesheet, verbatim, scoped under `.dz`.
Every section that carries `class="dz"` gets it; nothing leaks out. Do not hand-edit
values in that file to "fix" something — if it disagrees with their source, it is wrong.

To check a port: render their page and ours in the same browser at the same viewport
and count differing pixels (`scripts/pixdiff.mjs`, `scripts/secdiff.mjs`). The hero
currently differs by 1 pixel of 1,296,000 at 1440x900 and 2 of 1,316,640 on phone.

## font-feature-settings is load-bearing

Their page sets:

    font-feature-settings:"ss01" 1,"salt" 1

on the body. **Without it, Arabic renders 20-28% narrower** — the headline measured
386 px instead of 489, a nav link 61 instead of 72, the dates 235 instead of 249.
Every text block drifts away from the board, and the wordmark looks so short that it
is tempting to stretch it with `scaleX` or add kashida by hand. Do not. Set the
feature and the type lands where it belongs.

`.dz` carries the same declaration. Any new surface that sets Arabic type should
carry it too.

## The portrait is masked, never cropped

`.hero__portrait img` fades with

    mask-image:linear-gradient(to top,#0000 0%,#000 22%)

plus the `-webkit-` twin. Cropping the file loses his figure; removing the mask shows
the cut-out edge. Both mistakes were made once; the mask is the answer.

## Layer order in the hero

Scene, gold glow, wordmark, portrait, reflection. Portrait above the wordmark, so his
hair sits over the letters.

## Media

Audio lives in `xdeebx1/mounir-media` and is served from jsDelivr. Files above the
20 MB jsDelivr limit come from the `gh-pages` branch of the same repo
(`https://xdeebx1.github.io/mounir-media/...`). Never GitHub Releases.
