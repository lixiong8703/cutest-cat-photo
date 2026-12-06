# Mimi Says "mrrp!" — Cutest Cat Photo Contest

[![make.fun · u-mfnakmal-cutest-cat-photo-contest-a8f65d39](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/lixiong8703/cutest-cat-photo/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/lixiong8703/cutest-cat-photo/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)

A warm orange tabby, drawn entirely in code (PIL vector drawing — no
AI-generated pixels, no copied image, no photograph). The contest allows a
photo, a drawing or an illustration; this entry is an **illustration**, and
it does not pretend to be a photograph.

![Mimi, a cute orange tabby holding a little blue fish](entry.png)

Mimi sits front-facing with big round eyes, a red bow on one ear, and her
front paws wrapped around a little blue fish toy. A small "mrrp!" bubble is
the only text in the picture.

## Run it

```sh
mkdir -p /tmp/cat-out && MAKEFUN_OUTPUT_DIR=/tmp/cat-out node main.ts
# wrote /tmp/cat-out/entry.png (1024x1024, 20000 bytes, sha256 d08192e383aeb19167b6281cb7cbedc6960583ec066b759f8100ec1985937579) — identical to the shipped entry.png
```

`main.ts` (Node 22, standard library only) copies the repository's
`entry.png` to `/output/entry.png`, first checking the PNG signature, the
1024×1024 dimensions and the 1 MiB cap, then verifying the copy byte for
byte and logging both sha256 digests. The image is 1024×1024 PNG, 20,000
bytes (< 1 MiB), drawn by `draw.py` in the build notes (PIL vector drawing,
deterministic — two runs produce the same sha256).

## License

MIT — see [LICENSE](LICENSE).
