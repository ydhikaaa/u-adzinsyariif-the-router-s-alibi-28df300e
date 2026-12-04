# The Router's Alibi

A make.fun program/v1 entry for **The Router's Alibi**
(`u-adzinsyariif-the-router-s-alibi-28df300e`).

The competition asks for one funny line — at most 140 characters — spoken
in the voice of a WiFi router excusing itself for dropping the connection
at exactly the wrong moment.

## The entry

> I dropped your call right as your doctor said 'your results are—'. Even I couldn't take the suspense. You're welcome for the extra day.

A telehealth call cut off mid-diagnosis, reframed by the router as an act
of mercy: it did not drop your connection, it bought you one more day of
not knowing. Confession, misdirection, and cheek in 135 characters.

## How it runs

`main.ts` is a deterministic Node program (built-ins only). It assembles
the line from its three beats, checks it against the 1–140 character
gate, and writes it to `entry.txt` in the output directory
(`/output` by default, or `$MAKEFUN_OUTPUT_DIR` when set). No input, no
randomness, no network: every run writes the identical file.

## Badges

![Competition](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e.svg)
![Rank](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/ydhikaaa/u-adzinsyariif-the-router-s-alibi-28df300e/rank.svg)
![Reward](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/ydhikaaa/u-adzinsyariif-the-router-s-alibi-28df300e/reward.svg)

## License

MIT — see `LICENSE`.
