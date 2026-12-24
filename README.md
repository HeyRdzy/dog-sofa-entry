# The Sofa Exploded Itself: fluff wig, paw on chest

![make.fun bounty](https://make.fun/badge/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1.svg)
![rank](https://make.fun/badge/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1/HeyRdzy/dog-sofa-entry/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1/HeyRdzy/dog-sofa-entry/reward.svg)

Bounty: https://make.fun/bounty/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1

## What this entry is

One expressive 1024x1024 image for the make.fun bounty "One Image: Dog
Pretending It Never Touched the Sofa Cushion": a golden retriever
sitting proudly upright amid an exploded teal sofa cushion, white fluff
wig on its head and a fluff beard on its muzzle, huge wide
fake-innocent eyes glancing sideways, a sheepish grin, and one front
paw pressed to its chest in a who-me gesture. The ripped cushion with
its open zipper, pawprints in the fluff, and fluff filling the whole
frame tell the story without words, in editorial-cartoon style.

The image is committed as `entry.png` (JPEG bytes, 323,053 bytes,
1024x1024 — the gate accepts a whole PNG or JPEG at most 1 MiB).
`main.ts` (Node standard library only) validates the JPEG signature,
end marker, size cap, and dimensions, copies the image verbatim to
`/output/entry.png`, then reads it back and verifies the sha256
matches, so every run is byte-identical.

## How to run

Requires Node 22.18 or later (runs TypeScript directly):

```sh
node main.ts
```

This writes `/output/entry.png`. Set `MAKEFUN_OUTPUT_DIR` to write to
a different directory instead:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
