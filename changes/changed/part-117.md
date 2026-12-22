# Changed — Bundle Modifications Report (Part 117 / 134)

- **Updated at**: `2026-12-23T04:51 JST`
- **Part**: `117 / 134` (**401** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 116](part-116.md) · [Part 118 →](part-118.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (txy4so.c1788b14 → 72s1ex.6adffc56 · continued)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (188 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab)

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L240)

```diff
-       }(FF.properties.$snapshot_data), nF(FF.properties), "$screen" === FF.event && String(FF.properties.$screen_name).startsWith("custom: ") && (FF.properties.$screen_name = `custom: ${String(FF.properties.game_analytics_id)}`), nF(FF.properties.$set), nF(FF.properties.$set_once … [truncated]
+       }(II.properties.$snapshot_data), DI(II.properties), "$screen" === II.event && String(II.properties.$screen_name).startsWith("custom: ") && (II.properties.$screen_name = `custom: ${String(II.properties.game_analytics_id)}`), DI(II.properties.$set), DI(II.properties.$set_once … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L242)

```diff
-     const DF = EF.i.map((FF => `.${FF}`)).join(", "),
+     const MI = AI.g.map((II => `.${II}`)).join(", "),
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L265)

```diff
-       return null !== LF && void 0 !== LF && LF.closest(DF) && !LF.closest(WF) ? FF : FF.replace(/\S/g, "*")
+       return null !== LI && void 0 !== LI && LI.closest(MI) && !LI.closest(NI) ? II : II.replace(/\S/g, "*")
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L275)

```diff
-             maskTextFn: FF.showsChat ? BF : null,
+             maskTextFn: II.showsChat ? EI : null,
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L282-L283` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283)

```diff
-             blockSelector: [...zF, (LF = FF.ownOrigins, `img[src^="http"]${LF.map((FF=>`:not([src^="${FF}/"])`)).join("")}`)].join(", "),
-             maskTextSelector: FF.showsChat ? WF : `${WF}, ${DF}`,
+             blockSelector: [...VI, (LI = II.ownOrigins, `img[src^="http"]${LI.map((II=>`:not([src^="${II}/"])`)).join("")}`)].join(", "),
+             maskTextSelector: II.showsChat ? NI : `${NI}, ${MI}`,
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285)

```diff
-             maskInputFn: FF.showsInputs ? mF : null
+             maskInputFn: II.showsInputs ? QI : null
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L360-L373` → after: `L360-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L360-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L373) · [Before (L360-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L373)

```diff
-     var SF = yF(5792),
-       lF = yF(6799),
-       OF = yF(6814),
-       jF = yF(905),
-       YF = yF(909),
-       xF = yF(5771),
-       TF = yF(2309),
-       iF = yF(10424),
-       dF = yF(10415),
-       FL = yF(104),
-       LL = yF(922),
-       yL = yF(1003),
-       EL = yF(930),
-       VL = yF(6834);
+     var rI = eI(5669),
+       RI = eI(6671),
+       qI = eI(6682),
+       tI = eI(929),
+       gI = eI(936),
+       PI = eI(5654),
+       bI = eI(2225),
+       kI = eI(10234),
+       oI = eI(10230),
+       IL = eI(121),
+       LL = eI(946),
+       eL = eI(1042),
+       AL = eI(954),
+       XL = eI(6699);
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L383) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L383)

```diff
-       const LF = (0, LL.b)();
+       const LI = (0, LL.e)();
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L385) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L385)

```diff
-         ["device_pixel_ratio", Math.round(100 * (0, EL.g)()) / 100],
+         ["device_pixel_ratio", Math.round(100 * (0, AL.f)()) / 100],
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L387) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L387)

```diff
-         ["display_gamut", null !== (FF = ["rec2020", "p3"].find((FF => matchMedia(`(color-gamut: ${FF})`).matches))) && void 0 !== FF ? FF : "srgb"],
+         ["display_gamut", null !== (II = ["rec2020", "p3"].find((II => matchMedia(`(color-gamut: ${II})`).matches))) && void 0 !== II ? II : "srgb"],
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L398-L400` → after: `L398-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L398-L400) · [Before (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L398-L400)

```diff
-         ["gpu_family", (0, YF.y)()],
-         ["gpu_class", (0, jF.n)(FF)],
-         ["gpu_model", (0, YF.C)()]
+         ["gpu_family", (0, gI.x)()],
+         ["gpu_class", (0, tI.p)(II)],
+         ["gpu_model", (0, gI.B)()]
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L405) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L405)

```diff
-       return void 0 !== FF && ZL.test(FF) ? FF : null
+       return void 0 !== II && KL.test(II) ? II : null
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L412` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L412) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L412)

```diff
-         Promise.all([(0, dF.d)(), (0, VL.w)()]).then((FF => {
+         Promise.all([(0, oI.c)(), (0, XL.w)()]).then((II => {
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L418` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L418) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L418)

```diff
-               UF = null === FF ? null : (0, iF.e)(FF),
+               aI = null === II ? null : (0, kI.b)(II),
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L420` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L420) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L420)

```diff
-               pF = (0, iF.l)({
+               SI = (0, kI.i)({
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L424-L425` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L424-L425) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L424-L425)

```diff
-                 appIosVersion: yL.m,
-                 hintsPlatformVersion: null !== VF && void 0 !== VF ? VF : void 0
+                 appIosVersion: eL.n,
+                 hintsPlatformVersion: null !== XI && void 0 !== XI ? XI : void 0
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L429-L430` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L429-L430) · [Before (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L429-L430)

```diff
-               ["android_model", (0, VL.b)()],
-               ["cpu_architecture", (0, VL.k)()],
+               ["android_model", (0, XL.c)()],
+               ["cpu_architecture", (0, XL.l)()],
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L432-L435` → after: `L432-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L432-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L432-L435) · [Before (L432-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L432-L435)

```diff
-               ["browser_full_version", null !== UF && null !== ZF ? `${UF.brand.slice(0,40)} ${ZF}` : null],
-               ["real_os_version", null !== (LF = null === uF || void 0 === uF ? void 0 : uF.version) && void 0 !== LF ? LF : null],
-               ["real_os_version_source", null !== (yF = null === uF || void 0 === uF ? void 0 : uF.source) && void 0 !== yF ? yF : null],
-               ["windows_release", "windows" === EF && null !== VF ? (0, iF.n)(VF) : null]
+               ["browser_full_version", null !== aI && null !== KI ? `${aI.brand.slice(0,40)} ${KI}` : null],
+               ["real_os_version", null !== (LI = null === fI || void 0 === fI ? void 0 : fI.version) && void 0 !== LI ? LI : null],
+               ["real_os_version_source", null !== (eI = null === fI || void 0 === fI ? void 0 : fI.source) && void 0 !== eI ? eI : null],
+               ["windows_release", "windows" === AI && null !== XI ? (0, kI.l)(XI) : null]
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L441) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L441)

```diff
-             const yF = null !== (FF = null === (LF = TF.appBridge.appHello) || void 0 === LF ? void 0 : LF.build) && void 0 !== FF ? FF : "";
+             const eI = null !== (II = null === (LI = bI.appBridge.appHello) || void 0 === LI ? void 0 : LI.build) && void 0 !== II ? II : "";
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L443-L444` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L443-L444) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L443-L444)

```diff
-               ["app_version", (0, lF.e)()],
-               ["app_build", UL.test(yF) ? yF : null]
+               ["app_version", (0, RI.d)()],
+               ["app_build", aL.test(eI) ? eI : null]
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L447)

```diff
-         })), (0, xF.o)((FF => {
+         })), (0, PI.l)((II => {
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452)

```diff
-         const LF = (0, SF.i)(FF, "su");
+         const LI = (0, rI.i)(II, "bf");
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L457` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L457) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L457)

```diff
-           ["refresh_hz_band", (0, OF.m)(yF)]
+           ["refresh_hz_band", (0, qI.k)(eI)]
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L464-L465` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L464-L465) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L464-L465)

```diff
-     var AL = yF(705),
-       CL = yF(784);
+     var TL = eI(728),
+       HL = eI(813);
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L491` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L491) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L491)

```diff
-         panel_entry_reason: null !== (LF = yF.recording_reason) && void 0 !== LF ? LF : "unknown",
+         panel_entry_reason: null !== (LI = eI.recording_reason) && void 0 !== LI ? LI : "unknown",
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L509)

```diff
-       for (const [EF, VF] of Object.entries(LF)) yF[`${FF}${EF}`] = VF;
+       for (const [AI, XI] of Object.entries(LI)) eI[`${II}${AI}`] = XI;
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L512-L513` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L512-L513) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L512-L513)

```diff
-     var vL = yF(1153),
-       QL = yF(7273);
+     var hL = eI(1187),
+       pL = eI(7145);
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L525` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L525) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L525)

```diff
-           suppressed: null !== (EF = null === (VF = yF) || void 0 === VF ? void 0 : VF.suppressed) && void 0 !== EF ? EF : 0
+           suppressed: null !== (AI = null === (XI = eI) || void 0 === XI ? void 0 : XI.suppressed) && void 0 !== AI ? AI : 0
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L545)

```diff
-       return EF.pathname = `${EF.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(LF)}`, EF.searchParams.set("timestamp", String(Math.round(yF - 5e3))), EF.toString()
+       return AI.pathname = `${AI.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(LI)}`, AI.searchParams.set("timestamp", String(Math.round(eI - 5e3))), AI.toString()
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L560) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L560)

```diff
-           error_fingerprint: null !== (VF = LF.fingerprint) && void 0 !== VF ? VF : null,
+           error_fingerprint: null !== (XI = LI.fingerprint) && void 0 !== XI ? XI : null,
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L606) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L606)

```diff
-           this.unboundKeyPresses.set(yF, (null !== (LF = this.unboundKeyPresses.get(yF)) && void 0 !== LF ? LF : 0) + EF)
+           this.unboundKeyPresses.set(eI, (null !== (LI = this.unboundKeyPresses.get(eI)) && void 0 !== LI ? LI : 0) + AI)
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L618) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L618)

```diff
-             first_game: null !== (FF = this.gamesJoined[0]) && void 0 !== FF ? FF : "",
+             first_game: null !== (II = this.gamesJoined[0]) && void 0 !== II ? II : "",
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L653-L673` → after: `L653-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L653-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L653-L673) · [Before (L653-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L653-L673)

```diff
-         const yF = null !== (LF = this.firstGame.leftAtMs) && void 0 !== LF ? LF : FF;
-         return null !== yF && yF - this.firstGame.joinedAtMs < EF.s
-       }
-     }
-     var gL = yF(419),
-       fL = yF(716),
-       tL = yF(439),
-       XL = yF(1275),
-       kL = yF(713),
-       PL = yF(15),
-       nL = yF(2639),
-       IL = yF(1768),
-       DL = yF(22),
-       WL = yF(1765),
-       KL = yF(1609),
-       cL = yF(1991),
- ... (5 more removed lines; see GitHub link above)
+         const eI = null !== (LI = this.firstGame.leftAtMs) && void 0 !== LI ? LI : II;
+         return null !== eI && eI - this.firstGame.joinedAtMs < AI.v
+       }
+     }
+     var UL = eI(424),
+       sL = eI(742),
+       WL = eI(441),
+       FL = eI(1285),
+       lL = eI(733),
+       nL = eI(26),
+       DL = eI(2532),
+       OL = eI(1719),
+       ML = eI(29),
+       NL = eI(1713),
+       ZL = eI(1576),
+       jL = eI(1911),
+ ... (5 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L687)

```diff
-             this.captureError("error", FF.message, FF.filename ? `${FF.filename}:${FF.lineno}:${FF.colno}` : null, LF instanceof Error ? LF.name : null, (0, BL.e)(FF))
+             this.captureError("error", II.message, II.filename ? `${II.filename}:${II.lineno}:${II.colno}` : null, LI instanceof Error ? LI.name : null, (0, EL.b)(II))
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L690-L691` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L690-L691) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L690-L691)

```diff
-             this.captureError("unhandled_rejection", LF instanceof Error ? LF.message : String(LF), null, LF instanceof Error ? LF.name : null, (0, BL.e)(FF))
-           })), DL.j.subscribe("unrecoverableError", (FF => {
+             this.captureError("unhandled_rejection", LI instanceof Error ? LI.message : String(LI), null, LI instanceof Error ? LI.name : null, (0, EL.b)(II))
+           })), ML.i.subscribe("unrecoverableError", (II => {
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L702) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L702)

```diff
-                   ZF = !(null !== EF && LF.startTime - EF.endMs < 50) || LF.duration >= 3 * (null !== (yF = null === (VF = EF) || void 0 === VF ? void 0 : VF.durationMs) && void 0 !== yF ? yF : 0);
+                   KI = !(null !== AI && LI.startTime - AI.endMs < 50) || LI.duration >= 3 * (null !== (eI = null === (XI = AI) || void 0 === XI ? void 0 : XI.durationMs) && void 0 !== eI ? eI : 0);
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L708` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L708) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L708)

```diff
-                   mainThreadMs: (0, oL.k)(LF)
+                   mainThreadMs: (0, xL.n)(LI)
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L721) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L721)

```diff
-         const LF = (0, KL.kb)().gameRender();
+         const LI = (0, ZL.lb)().gameRender();
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L729) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L729)

```diff
-         const yF = null !== (FF = LF.contextEvents) && void 0 !== FF ? FF : LF.canvas;
+         const eI = null !== (II = LI.contextEvents) && void 0 !== II ? II : LI.canvas;
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L739` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L739) · [Before (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L739)

```diff
-         const pF = this.errorThrottle.allow(`${FF}:${ZF}`, Date.now());
+         const SI = this.errorThrottle.allow(`${II}:${KI}`, Date.now());
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L744` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L744) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L744)

```diff
-         }), this.replay.addReplayMarker(EF.q.error, {
+         }), this.replay.addReplayMarker(AI.s.error, {
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L756` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L756) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L756)

```diff
-         (0, hL.p)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(LF));
+         (0, iL.x)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(LI));
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L759) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L759)

```diff
-           Ou: Math.round(LF),
+           LG: Math.round(LI),
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L766-L768` → after: `L766-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L766-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L766-L768) · [Before (L766-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L766-L768)

```diff
-     var SL = yF(9575),
-       lL = yF(430),
-       OL = yF(1325);
+     var rL = eI(9437),
+       RL = eI(435),
+       qL = eI(1326);
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L841) · [Before (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L841)

```diff
-         LF - (null !== yF && void 0 !== yF ? yF : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && EF && VF && UF && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
+         LI - (null !== eI && void 0 !== eI ? eI : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && AI && XI && aI && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L855-L856` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L855-L856) · [Before (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L855-L856)

```diff
-     const iL = SL.i.indexOf("first_input"),
-       dL = SL.i.indexOf("first_move"),
+     const kL = rL.k.indexOf("first_input"),
+       oL = rL.k.indexOf("first_move"),
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L876) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L876)

```diff
-         this.reachStep("page_loaded"), DL.j.subscribe("sessionReplayStayOpened", (FF => {
+         this.reachStep("page_loaded"), ML.i.subscribe("sessionReplayStayOpened", (II => {
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L878` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L878) · [Before (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L878)

```diff
-         })), DL.j.subscribe("pointerLockUpdate", (FF => {
+         })), ML.i.subscribe("pointerLockUpdate", (II => {
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L880` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L880) · [Before (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L880)

```diff
-         })), DL.j.subscribe("localBlockMined", (() => {
+         })), ML.i.subscribe("localBlockMined", (() => {
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L882) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L882)

```diff
-         })), DL.j.subscribe("blockChangeRefused", (() => {
+         })), ML.i.subscribe("blockChangeRefused", (() => {
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L884` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L884) · [Before (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L884)

```diff
-         })), DL.j.subscribe("controlsTutorialShown", (FF => {
+         })), ML.i.subscribe("controlsTutorialShown", (II => {
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L886` → after: `L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L886) · [Before (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L886)

```diff
-         })), DL.j.subscribe("showShopTouchTutorial", (() => {
+         })), ML.i.subscribe("showShopTouchTutorial", (() => {
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L888) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L888)

```diff
-         })), DL.j.subscribe("appManagerUpdated|menuStack", (FF => {
+         })), ML.i.subscribe("appManagerUpdated|menuStack", (II => {
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L892` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L892) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L892)

```diff
-         })), null === (FF = (0, zL.e)()) || void 0 === FF || FF.onUnboundKey((() => {
+         })), null === (II = (0, VL.c)()) || void 0 === II || II.onUnboundKey((() => {
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L908) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L908)

```diff
-           ladder: new jL(SL.i, "first_move"),
+           ladder: new tL(rL.k, "first_move"),
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L931` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L931) · [Before (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L931)

```diff
-           lastInputAtMs: Math.max(null !== (FF = this.quitContext.getLastInputAtMs()) && void 0 !== FF ? FF : 0, null !== (LF = null === (yF = this.currentStay) || void 0 === yF ? void 0 : yF.playableAtMs) && void 0 !== LF ? LF : 0),
+           lastInputAtMs: Math.max(null !== (II = this.quitContext.getLastInputAtMs()) && void 0 !== II ? II : 0, null !== (LI = null === (eI = this.currentStay) || void 0 === eI ? void 0 : eI.playableAtMs) && void 0 !== LI ? LI : 0),
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L954` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L954) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L954)

```diff
-         const yF = (0, OL.Q)(FF);
+         const eI = (0, qL.D)(II);
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L957` → after: `L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L957) · [Before (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L957)

```diff
-         const EF = "pause" === yF.kind || yF.page === lL.m.SETTINGS;
+         const AI = "pause" === eI.kind || eI.page === RL.r.SETTINGS;
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L964` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L964) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L964)

```diff
-         const LF = `controls_tutorial_${FF}`;
+         const LI = `controls_tutorial_${II}`;
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L973) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L973)

```diff
-         null !== FF && FF.unboundKeyPresses < SL.m && (FF.unboundKeyPresses++, this.deps.publishStayProgress({
+         null !== II && II.unboundKeyPresses < rL.o && (II.unboundKeyPresses++, this.deps.publishStayProgress({
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L993) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L993)

```diff
-           furthest_step: null !== (FF = this.ladder.furthest) && void 0 !== FF ? FF : "",
+           furthest_step: null !== (II = this.ladder.furthest) && void 0 !== II ? II : "",
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L998` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L998) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L998)

```diff
-         null !== this.ladder.reach(FF) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(EF.q.step, {
+         null !== this.ladder.reach(II) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(AI.s.step, {
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1006` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1006) · [Before (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1006)

```diff
-           furthestStep: null !== (yF = LF.ladder.furthest) && void 0 !== yF ? yF : void 0,
+           furthestStep: null !== (eI = LI.ladder.furthest) && void 0 !== eI ? eI : void 0,
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1032` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1032) · [Before (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1032)

```diff
-           EF = null !== (FF = null === (LF = this.currentStay) || void 0 === LF ? void 0 : LF.playableAtMs) && void 0 !== FF ? FF : null;
+           AI = null !== (II = null === (LI = this.currentStay) || void 0 === LI ? void 0 : LI.playableAtMs) && void 0 !== II ? II : null;
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1039-L1040` → after: `L1039-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1039-L1040) · [Before (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1039-L1040)

```diff
-         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(EF.q.frustration, {
-           signal: SL.e.indexOf(FF)
+         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(AI.s.frustration, {
+           signal: rL.h.indexOf(II)
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1052` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1052) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1052)

```diff
-         if (0 === this.moveSubscriptions.length && (null !== (FF = null === (LF = this.currentStay) || void 0 === LF ? void 0 : LF.ladder.furthestStepIndex) && void 0 !== FF ? FF : 1 / 0) < dL) {
+         if (0 === this.moveSubscriptions.length && (null !== (II = null === (LI = this.currentStay) || void 0 === LI ? void 0 : LI.ladder.furthestStepIndex) && void 0 !== II ? II : 1 / 0) < oL) {
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1056` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1056) · [Before (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1056)

```diff
-           this.moveSubscriptions = [DL.j.subscribe("usedKeyboard", FF), DL.j.subscribe("stickMoved", FF)]
+           this.moveSubscriptions = [ML.i.subscribe("usedKeyboard", II), ML.i.subscribe("stickMoved", II)]
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1060` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1060) · [Before (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1060)

```diff
-         for (const FF of this.moveSubscriptions) DL.j.unsubscribe(FF);
+         for (const II of this.moveSubscriptions) ML.i.unsubscribe(II);
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1069) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1069)

```diff
-       return null !== (LF = Ey.find((LF => FF.includes(LF)))) && void 0 !== LF ? LF : "none"
+       return null !== (LI = Ae.find((LI => II.includes(LI)))) && void 0 !== LI ? LI : "none"
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1123` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1123) · [Before (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1123)

```diff
-             return Uy(LF.lastHitchAtMs, FF.nowMs, 15e3) && VF.push("quit_after_hitch"), Uy(LF.lastDeathAtMs, FF.nowMs, 15e3) && VF.push("quit_after_death"), FF.loading ? VF.push("quit_during_load") : "page" !== FF.quitFrom || FF.inGame && !FF.menuOpen || VF.push("quit_in_menu"),  … [truncated]
+             return ae(LI.lastHitchAtMs, II.nowMs, 15e3) && XI.push("quit_after_hitch"), ae(LI.lastDeathAtMs, II.nowMs, 15e3) && XI.push("quit_after_death"), II.loading ? XI.push("quit_during_load") : "page" !== II.quitFrom || II.inGame && !II.menuOpen || XI.push("quit_in_menu"),  … [truncated]
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1127` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1127) · [Before (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1127)

```diff
-             return Uy(LF.lastDeathAtMs, FF, 1e4) || Uy(null !== (yF = LF.lastErrorAtMs) && void 0 !== yF ? yF : null, FF, 1e4)
+             return ae(LI.lastDeathAtMs, II, 1e4) || ae(null !== (eI = LI.lastErrorAtMs) && void 0 !== eI ? eI : null, II, 1e4)
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1138-L1139` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1138-L1139) · [Before (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1138-L1139)

```diff
-         LF.includes("quit_during_load") && (EF.last_load_step = null !== (VF = this.lastLoadStep) && void 0 !== VF ? VF : "none");
-         null !== FF.gameName && (EF.game_name_with_variation = FF.gameName, EF.game_name = (0, tL.Cb)(FF.gameName));
+         LI.includes("quit_during_load") && (AI.last_load_step = null !== (XI = this.lastLoadStep) && void 0 !== XI ? XI : "none");
+         null !== II.gameName && (AI.game_name_with_variation = II.gameName, AI.game_name = (0, WL.Ib)(II.gameName));
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1248` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1248) · [Before (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1248)

```diff
-     var uy = yF(9586);
+     var fe = eI(9444);
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1263-L1264` → after: `L1263-L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1263-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1263-L1264) · [Before (L1263-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1263-L1264)

```diff
-             in_game: "inGame" === PL.b.get("gameState"),
-             menu_open: (0, hL.p)(),
+             in_game: "inGame" === nL.e.get("gameState"),
+             menu_open: (0, iL.x)(),
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1267` → after: `L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1267) · [Before (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1267)

```diff
-         })), DL.j.subscribe("leaveGame", (() => {
+         })), ML.i.subscribe("leaveGame", (() => {
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1275` → after: `L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1275) · [Before (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1275)

```diff
-         const EF = (0, WL.b)().gameNameWithVariation;
+         const AI = (0, NL.d)().gameNameWithVariation;
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1277-L1278` → after: `L1277-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1277-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1277-L1278) · [Before (L1277-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1277-L1278)

```diff
-         const VF = null !== (LF = (0, uy.i)(FF)) && void 0 !== LF ? LF : FF;
-         this.counts.set(VF, (null !== (yF = this.counts.get(VF)) && void 0 !== yF ? yF : 0) + 1), this.timer ??= setTimeout((() => {
+         const XI = null !== (LI = (0, fe.h)(II)) && void 0 !== LI ? LI : II;
+         this.counts.set(XI, (null !== (eI = this.counts.get(XI)) && void 0 !== eI ? eI : 0) + 1), this.timer ??= setTimeout((() => {
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1296` → after: `L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1296) · [Before (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1296)

```diff
-           game_name: null === this.game ? null : (0, tL.Cb)(this.game),
+           game_name: null === this.game ? null : (0, WL.Ib)(this.game),
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1302) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1302)

```diff
-     var Ny = yF(683);
+     var ue = eI(707);
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1306` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1306) · [Before (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1306)

```diff
-       return null !== (LF = null === (yF = Ny.q[FF]) || void 0 === yF ? void 0 : yF.toLowerCase()) && void 0 !== LF ? LF : String(FF)
+       return null !== (LI = null === (eI = ue.o[II]) || void 0 === eI ? void 0 : eI.toLowerCase()) && void 0 !== LI ? LI : String(II)
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1351` → after: `L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1351) · [Before (L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1351)

```diff
-     var Cy = yF(736);
+     var He = eI(767);
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1391` → after: `L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391) · [Before (L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391)

```diff
-         const FF = (0, Cy.c)();
+         const II = (0, He.d)();
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1472` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472) · [Before (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472)

```diff
-             load_ms: Math.round(null !== (FF = null === (LF = by()) || void 0 === LF ? void 0 : LF.loadEventStart) && void 0 !== FF ? FF : performance.now())
+             load_ms: Math.round(null !== (II = null === (LI = Be()) || void 0 === LI ? void 0 : LI.loadEventStart) && void 0 !== II ? II : performance.now())
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1482` → after: `L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1482) · [Before (L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1482)

```diff
-         this.replay = FF, this.quitContext = LF, this.settings = PL.b.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
+         this.replay = II, this.quitContext = LI, this.settings = nL.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1485` → after: `L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1485) · [Before (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1485)

```diff
-         DL.j.subscribe("purchaseStarted", (FF => {
+         ML.i.subscribe("purchaseStarted", (II => {
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1492` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1492) · [Before (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1492)

```diff
-         })), DL.j.subscribe("purchaseEnded", (FF => {
+         })), ML.i.subscribe("purchaseEnded", (II => {
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1499` → after: `L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1499) · [Before (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1499)

```diff
-         })), DL.j.subscribe("adRequested", (FF => {
+         })), ML.i.subscribe("adRequested", (II => {
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1509` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1509) · [Before (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1509)

```diff
-         })), DL.j.subscribe("appManagerUpdated|soundOnFromAd", (FF => {
+         })), ML.i.subscribe("appManagerUpdated|soundOnFromAd", (II => {
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1511-L1512` → after: `L1511-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1511-L1512) · [Before (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1511-L1512)

```diff
-         })), DL.j.subscribe("appManagerUpdated|clientEscMenuOptions", (FF => {
-           PL.b.isApplyingDefaults ? this.settings = FF : this.onSettingsChanged(FF)
+         })), ML.i.subscribe("appManagerUpdated|clientEscMenuOptions", (II => {
+           nL.e.isApplyingDefaults ? this.settings = II : this.onSettingsChanged(II)
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1520-L1521` → after: `L1520-L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1520-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1520-L1521) · [Before (L1520-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1520-L1521)

```diff
-           ad_kind: null !== (FF = null === EF || void 0 === EF ? void 0 : EF.adKind) && void 0 !== FF ? FF : "unknown",
-           provider: null !== (LF = null === EF || void 0 === EF ? void 0 : EF.provider) && void 0 !== LF ? LF : null,
+           ad_kind: null !== (II = null === AI || void 0 === AI ? void 0 : AI.adKind) && void 0 !== II ? II : "unknown",
+           provider: null !== (LI = null === AI || void 0 === AI ? void 0 : AI.provider) && void 0 !== LI ? LI : null,
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1538` → after: `L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1538) · [Before (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1538)

```diff
-           in_game: "inGame" === PL.b.get("gameState")
+           in_game: "inGame" === nL.e.get("gameState")
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1556-L1557` → after: `L1556-L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1556-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1556-L1557) · [Before (L1556-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1556-L1557)

```diff
-       switch ((0, gL.j)(FF)) {
-         case fL.d.DISCORD_GUILD:
+       switch ((0, UL.k)(II)) {
+         case sL.c.DISCORD_GUILD:
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1559` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1559) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1559)

```diff
-         case fL.d.DISCORD_DM:
+         case sL.c.DISCORD_DM:
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1580` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580)

```diff
-             DL.j.Hr("sessionReplayGameQuit", {
+             ML.i.zy("sessionReplayGameQuit", {
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1582` → after: `L1582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1582) · [Before (L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1582)

```diff
-               gameName: "string" === typeof EF ? EF : null
+               gameName: "string" === typeof AI ? AI : null
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1585-L1586` → after: `L1585-L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1585-L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1585-L1586) · [Before (L1585-L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1585-L1586)

```diff
-           isMenuOpen: hL.p,
-           isJoinAbandoned: mL.d,
+           isMenuOpen: iL.x,
+           isJoinAbandoned: QL.c,
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1591-L1592` → after: `L1591-L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1591-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1591-L1592) · [Before (L1591-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1591-L1592)

```diff
-             isTouchScreen: () => PL.b.get("isTouchScreen"),
-             getInputDevice: () => PL.b.get("activeInputDevice"),
+             isTouchScreen: () => nL.e.get("isTouchScreen"),
+             getInputDevice: () => nL.e.get("activeInputDevice"),
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1596` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1596) · [Before (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1596)

```diff
-               DL.j.Hr("sessionReplayStayProgress", FF)
+               ML.i.zy("sessionReplayStayProgress", II)
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1602` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1602) · [Before (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1602)

```diff
-         const FF = (0, zL.e)(),
+         const II = (0, VL.c)(),
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1605-L1606` → after: `L1605-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1605-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1605-L1606) · [Before (L1605-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1605-L1606)

```diff
-         const yF = PL.b.get("gameState");
-         "inGame" === yF ? this.joinConnectedGame() : "loadingScreen" !== yF && "findingLobby" !== yF || this.leaves.joinStarted(), this.subscribeToGameFlow(), new Qy(this.replay, this.leaves.quitContext).start(), new Gy(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
+         const eI = nL.e.get("gameState");
+         "inGame" === eI ? this.joinConnectedGame() : "loadingScreen" !== eI && "findingLobby" !== eI || this.leaves.joinStarted(), this.subscribeToGameFlow(), new pe(this.replay, this.leaves.quitContext).start(), new ce(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1609` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1609) · [Before (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1609)

```diff
-           this.rM()
+           this.eC()
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1620` → after: `L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1620) · [Before (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1620)

```diff
-           const EF = null !== (LF = null === (yF = this.flows.stay) || void 0 === yF ? void 0 : yF.playableAtMs) && void 0 !== LF ? LF : null;
+           const AI = null !== (LI = null === (eI = this.flows.stay) || void 0 === eI ? void 0 : eI.playableAtMs) && void 0 !== LI ? LI : null;
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1629` → after: `L1629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1629) · [Before (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1629)

```diff
-         DL.j.subscribe("joinedGame", (FF => {
+         ML.i.subscribe("joinedGame", (II => {
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1634-L1635` → after: `L1634-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1634-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1634-L1635) · [Before (L1634-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1634-L1635)

```diff
-           (0, mL.d)() || this.onJoinedGame(LF, yF)
-         })), DL.j.subscribe("leaveGame", (() => {
+           (0, QL.c)() || this.onJoinedGame(LI, eI)
+         })), ML.i.subscribe("leaveGame", (() => {
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1637` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1637) · [Before (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1637)

```diff
-           const yF = null !== (FF = null === (LF = this.flows.stay) || void 0 === LF ? void 0 : LF.name) && void 0 !== FF ? FF : null;
+           const eI = null !== (II = null === (LI = this.flows.stay) || void 0 === LI ? void 0 : LI.name) && void 0 !== II ? II : null;
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1639` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1639) · [Before (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1639)

```diff
-         })), DL.j.subscribe("replayViewer|replayLoaded", (() => {
+         })), ML.i.subscribe("replayViewer|replayLoaded", (() => {
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1642` → after: `L1642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1642) · [Before (L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1642)

```diff
-         })), DL.j.subscribe("matchmakeAndPlayStepCompleted", (FF => {
+         })), ML.i.subscribe("matchmakeAndPlayStepCompleted", (II => {
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1647` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1647) · [Before (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1647)

```diff
-         })), DL.j.subscribe("leftPlayPage", (() => {
+         })), ML.i.subscribe("leftPlayPage", (() => {
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1649` → after: `L1649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1649) · [Before (L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1649)

```diff
-         })), DL.j.subscribe("joinFailed", (FF => {
+         })), ML.i.subscribe("joinFailed", (II => {
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1657` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1657) · [Before (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1657)

```diff
-             game_name_with_variation: (0, WL.b)().requestedGameNameWithVariation,
+             game_name_with_variation: (0, NL.d)().requestedGameNameWithVariation,
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1660` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1660) · [Before (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1660)

```diff
-         })), DL.j.subscribe("kickedForAfk", (() => {
+         })), ML.i.subscribe("kickedForAfk", (() => {
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1662-L1663` → after: `L1662-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1662-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1662-L1663) · [Before (L1662-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1662-L1663)

```diff
-           this.leaves.kickedForAfk(null !== (FF = null === (LF = this.flows.stay) || void 0 === LF ? void 0 : LF.name) && void 0 !== FF ? FF : null)
-         })), DL.j.subscribe("unwantedLeftGame", (FF => {
+           this.leaves.kickedForAfk(null !== (II = null === (LI = this.flows.stay) || void 0 === LI ? void 0 : LI.name) && void 0 !== II ? II : null)
+         })), ML.i.subscribe("unwantedLeftGame", (II => {
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1670` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1670) · [Before (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1670)

```diff
-         })), DL.j.subscribe("appManagerUpdated|gameState", (FF => {
+         })), ML.i.subscribe("appManagerUpdated|gameState", (II => {
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1672` → after: `L1672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1672) · [Before (L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1672)

```diff
-             entry_source: PL.b.get("gameEntrySource")
+             entry_source: nL.e.get("gameEntrySource")
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1676` → after: `L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1676) · [Before (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1676)

```diff
-         })), DL.j.subscribe("appManagerUpdated|gameEntrySource", (FF => {
+         })), ML.i.subscribe("appManagerUpdated|gameEntrySource", (II => {
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1680` → after: `L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680) · [Before (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680)

```diff
-         })), DL.j.subscribe("sessionReplayPlayerKill", (FF => {
+         })), ML.i.subscribe("sessionReplayPlayerKill", (II => {
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1690` → after: `L1690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1690) · [Before (L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1690)

```diff
-         (0, mL.d)() || (0, WL.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
+         (0, QL.c)() || (0, NL.g)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1696` → after: `L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696) · [Before (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696)

```diff
-         if ((0, WL.f)()) return;
+         if ((0, NL.g)()) return;
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1700` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1700) · [Before (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1700)

```diff
-         } = (0, WL.b)();
+         } = (0, NL.d)();
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1706-L1707` → after: `L1706-L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1706-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1706-L1707) · [Before (L1706-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1706-L1707)

```diff
-           EF = PL.b.get("gameEntrySource");
-         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, FF, "autoReconnect" === EF || "manualReconnect" === EF), "inGame" === PL.b.get("gameState") && this.flows.gamePlayable();
+           AI = nL.e.get("gameEntrySource");
+         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, II, "autoReconnect" === AI || "manualReconnect" === AI), "inGame" === nL.e.get("gameState") && this.flows.gamePlayable();
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1710` → after: `L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1710) · [Before (L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1710)

```diff
-             game_name: (0, tL.Cb)(FF),
+             game_name: (0, WL.Ib)(II),
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1713-L1714` → after: `L1713-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1713-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1713-L1714) · [Before (L1713-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1713-L1714)

```diff
-             game_analytics_id: (0, XL.i)(FF, yF),
-             is_custom_game: (0, kL.e)(FF),
+             game_analytics_id: (0, FL.f)(II, eI),
+             is_custom_game: (0, lL.l)(II),
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1723` → after: `L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1723) · [Before (L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1723)

```diff
-           $screen_name: UF.is_custom_game ? `custom: ${UF.game_analytics_id}` : UF.game_name
+           $screen_name: aI.is_custom_game ? `custom: ${aI.game_analytics_id}` : aI.game_name
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1753` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1753) · [Before (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1753)

```diff
-             }), this.replay.addReplayMarker(EF.q.death, UF)
+             }), this.replay.addReplayMarker(AI.s.death, aI)
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1773` → after: `L1773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1773) · [Before (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1773)

```diff
-         this.flows.Kr();
+         this.flows.gy();
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1775-L1776` → after: `L1775-L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1775-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775-L1776) · [Before (L1775-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775-L1776)

```diff
-         this.replay.addFpsSample(UF && yF && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / LF : null);
-         const ZF = UF ? (0, IL.f)() : null;
+         this.replay.addFpsSample(aI && eI && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / LI : null);
+         const KI = aI ? (0, OL.e)() : null;
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1778` → after: `L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1778) · [Before (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1778)

```diff
-         (null !== ZF && this.replay.addPingSample(ZF), this.framesThisTick = 0, this.lastTickMs = FF, this.ticks++, this.ticks % 2 === 0) && (UF && (this.inputSinceActiveMarker || !0 === (null === (pF = (0, zL.e)()) || void 0 === pF ? void 0 : pF.isHeld())) && this.replay.addRepl … [truncated]
+         (null !== KI && this.replay.addPingSample(KI), this.framesThisTick = 0, this.lastTickMs = II, this.ticks++, this.ticks % 2 === 0) && (aI && (this.inputSinceActiveMarker || !0 === (null === (SI = (0, VL.c)()) || void 0 === SI ? void 0 : SI.isHeld())) && this.replay.addRepl … [truncated]
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1782-L1786` → after: `L1782-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1782-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786) · [Before (L1782-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786)

```diff
-     var ay = yF(42891),
-       Ry = yF(1494),
-       qy = yF(1484),
-       gy = yF(42897),
-       fy = yF(42998);
+     var Ce = eI(42791),
+       we = eI(1464),
+       me = eI(1451),
+       Ue = eI(42796),
+       se = eI(42874);
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1805` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805) · [Before (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805)

```diff
-       return gy.e.fetch(FF, {
+       return Ue.g.fetch(II, {
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1811` → after: `L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811) · [Before (L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811)

```diff
-         signal: (0, Ry.C)(3e4)
+         signal: (0, we.t)(3e4)
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1818` → after: `L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1818) · [Before (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1818)

```diff
-         this.uploadToken = FF, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (LF = … [truncated]
+         this.uploadToken = II, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (LI = … [truncated]
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1851-L1852` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1851-L1852) · [Before (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1851-L1852)

```diff
-           EF = (0, gy.f)(JSON.stringify(yF));
-         yF.properties.length > ay.p || yF.event.length > ay.m || Xy(this.uploadToken) + EF > ay.e ? console.warn(`Session replay timeline event ${yF.event.slice(0,ay.m)} is too large for index-server; dropped.`) : (this.queue.push({
+           AI = (0, Ue.j)(JSON.stringify(eI));
+         eI.properties.length > Ce.i || eI.event.length > Ce.f || Fe(this.uploadToken) + AI > Ce.b ? console.warn(`Session replay timeline event ${eI.event.slice(0,Ce.f)} is too large for index-server; dropped.`) : (this.queue.push({
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1901` → after: `L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1901) · [Before (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1901)

```diff
-         for (; this.queue.length > 0 && LF.length < ay.i && this.queue[0].uploadToken === FF.uploadToken && yF + this.queue[0].bytes <= 32768;) {
+         for (; this.queue.length > 0 && LI.length < Ce.d && this.queue[0].uploadToken === II.uploadToken && eI + this.queue[0].bytes <= 32768;) {
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1918-L1919` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1918-L1919) · [Before (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1918-L1919)

```diff
-         for (const UF of FF.events)(++UF.attempts < 3 ? EF : VF).push(UF);
-         VF.length > 0 && (this.settle(FF, VF), console.error(`Session replay timeline: dropped ${VF.length} events after 3 attempts.`)), this.rejournal(FF, EF), this.retries.push(...EF), this.trimToCap()
+         for (const aI of II.events)(++aI.attempts < 3 ? AI : XI).push(aI);
+         XI.length > 0 && (this.settle(II, XI), console.error(`Session replay timeline: dropped ${XI.length} events after 3 attempts.`)), this.rejournal(II, AI), this.retries.push(...AI), this.trimToCap()
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1930` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1930) · [Before (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1930)

```diff
-           VF = await this.post(this.url, EF, (0, gy.f)(EF), LF), UF = await (0, fy.h)(VF)
+           XI = await this.post(this.url, AI, (0, Ue.j)(AI), LI), aI = await (0, se.f)(XI)
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1934` → after: `L1934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1934) · [Before (L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1934)

```diff
-         return "dropped" === UF.outcome ? console.error(`Session replay timeline upload failed with ${VF.status}; dropped ${FF.events.length} events.`) : "refused" === UF.outcome && console.warn(`Session replay timeline refused: ${UF.reason}; dropping this recording's events.`),  … [truncated]
+         return "dropped" === aI.outcome ? console.error(`Session replay timeline upload failed with ${XI.status}; dropped ${II.events.length} events.`) : "refused" === aI.outcome && console.warn(`Session replay timeline refused: ${aI.reason}; dropping this recording's events.`),  … [truncated]
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1937-L1939` → after: `L1937-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1937-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939) · [Before (L1937-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939)

```diff
-     var Iy = yF(42873),
-       Dy = yF(7246),
-       Wy = yF(1616);
+     var Oe = eI(42774),
+       Me = eI(7111),
+       Ne = eI(1584);
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1979-L1981` → after: `L1979-L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1979-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1979-L1981) · [Before (L1979-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1979-L1981)

```diff
-             showsChat: (0, EF.G)(yF),
-             showsInputs: (0, EF.H)(yF),
-             allowAutomatedBrowsers: (0, Dy.c)((0, Dy.e)(), !1),
+             showsChat: (0, AI.L)(eI),
+             showsInputs: (0, AI.M)(eI),
+             allowAutomatedBrowsers: (0, Me.e)((0, Me.m)(), !1),
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1993` → after: `L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1993) · [Before (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1993)

```diff
-             FF !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${FF} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
+             II !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${II} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2006` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2006) · [Before (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2006)

```diff
-               client_build: AL.d
+               client_build: TL.b
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2019` → after: `L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2019) · [Before (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2019)

```diff
-                   replay_visit_key: (0, QL.c)(FF)
+                   replay_visit_key: (0, pL.f)(II)
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2024` → after: `L2024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2024) · [Before (L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2024)

```diff
-           }(yF.anonymised), this.fpsMonitor = new UF.b({
+           }(eI.anonymised), this.fpsMonitor = new aI.c({
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2028` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2028) · [Before (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2028)

```diff
-               }), DL.j.Hr("sessionReplayLowFps", {
+               }), ML.i.zy("sessionReplayLowFps", {
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2037` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2037) · [Before (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2037)

```diff
-               }), DL.j.Hr("sessionReplayLowFps", {
+               }), ML.i.zy("sessionReplayLowFps", {
```

#### 164. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2042` → after: `L2042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2042) · [Before (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2042)

```diff
-             dashboardHost: null !== (LF = FF.posthog.dashboardHost) && void 0 !== LF ? LF : FF.posthog.apiHost,
+             dashboardHost: null !== (LI = II.posthog.dashboardHost) && void 0 !== LI ? LI : II.posthog.apiHost,
```

#### 165. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2095` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2095) · [Before (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2095)

```diff
-         this.heldMarkers.add(EF.q.videoPaused, {
+         this.heldMarkers.add(AI.s.videoPaused, {
```

#### 166. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2134-L2135` → after: `L2134-L2135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2134-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2134-L2135) · [Before (L2134-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2134-L2135)

```diff
-         this.clockMarked = this.addReplayMarker(EF.q.clock, {
-           epochMs: (0, Iy.e)(),
+         this.clockMarked = this.addReplayMarker(AI.s.clock, {
+           epochMs: (0, Oe.c)(),
```

#### 167. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2197` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2197) · [Before (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2197)

```diff
-   42873: (FF, LF, yF) => {
+   42774: (II, LI, eI) => {
```

#### 168. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2199` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2199) · [Before (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2199)

```diff
-       e: () => UF
+       c: () => aI
```

#### 169. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2210` → after: `L2210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2210) · [Before (L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2210)

```diff
-   42897: (FF, LF, yF) => {
+   42796: (II, LI, eI) => {
```

#### 170. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2213-L2214` → after: `L2213-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2213-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2213-L2214) · [Before (L2213-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2213-L2214)

```diff
-       e: () => ZF,
-       f: () => UF
+       g: () => KI,
+       j: () => aI
```

#### 171. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2216` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2216) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2216)

```diff
-     var EF = yF(2243);
+     var AI = eI(2159);
```

#### 172. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2240` → after: `L2240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2240) · [Before (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2240)

```diff
-           if (ZF(), null !== (uF = LF.signal) && void 0 !== uF && uF.aborted || (0, EF.c)()) throw HF;
+           if (KI(), null !== (fI = LI.signal) && void 0 !== fI && fI.aborted || (0, AI.e)()) throw GI;
```

#### 173. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2247` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247) · [Before (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247)

```diff
-         return (null !== (LF = this.inFlightLabels.get(FF)) && void 0 !== LF ? LF : 0) > 0
+         return (null !== (LI = this.inFlightLabels.get(II)) && void 0 !== LI ? LI : 0) > 0
```

#### 174. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2260` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2260) · [Before (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2260)

```diff
-         void 0 !== FF && this.inFlightLabels.set(FF, (null !== (yF = this.inFlightLabels.get(FF)) && void 0 !== yF ? yF : 0) + LF)
+         void 0 !== II && this.inFlightLabels.set(II, (null !== (eI = this.inFlightLabels.get(II)) && void 0 !== eI ? eI : 0) + LI)
```

#### 175. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2269` → after: `L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2269) · [Before (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2269)

```diff
-   42998: (FF, LF, yF) => {
+   42874: (II, LI, eI) => {
```

#### 176. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2271-L2273` → after: `L2271-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2271-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2271-L2273) · [Before (L2271-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2271-L2273)

```diff
-       e: () => uF,
-       h: () => pF,
-       k: () => ZF
+       b: () => fI,
+       f: () => SI,
+       i: () => KI
```

#### 177. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2275-L2276` → after: `L2275-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2275-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276) · [Before (L2275-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276)

```diff
-     var EF = yF(42897),
-       VF = yF(1494);
+     var AI = eI(42796),
+       XI = eI(1464);
```

#### 178. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2280` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2280) · [Before (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2280)

```diff
-       const UF = (0, EF.f)(JSON.stringify({
+       const aI = (0, AI.j)(JSON.stringify({
```

#### 179. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2289` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2289) · [Before (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2289)

```diff
-         const LF = (0, EF.f)(JSON.stringify(HF)) + 1;
+         const LI = (0, AI.j)(JSON.stringify(GI)) + 1;
```

#### 180. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2315` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2315) · [Before (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2315)

```diff
-       const EF = (0, VF.C)(UF);
+       const AI = (0, XI.t)(aI);
```

#### 181. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2323` → after: `L2323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2323) · [Before (L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2323)

```diff
-             signal: void 0 === yF ? EF : (0, VF.n)([EF, yF])
+             signal: void 0 === eI ? AI : (0, XI.o)([AI, eI])
```

#### 182. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2329` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2329) · [Before (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2329)

```diff
-         return "refused" === ZF || "dropped" === ZF ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==uF&&void 0!==uF?uF:UF.status}`), ZF) : "sent" === ZF ? "uploaded" : "retryLater"
+         return "refused" === KI || "dropped" === KI ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==fI&&void 0!==fI?fI:aI.status}`), KI) : "sent" === KI ? "uploaded" : "retryLater"
```

#### 183. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2335` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2335) · [Before (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2335)

```diff
-   10415: (FF, LF, yF) => {
+   10230: (II, LI, eI) => {
```

#### 184. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2337` → after: `L2337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2337) · [Before (L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2337)

```diff
-       d: () => VF
+       c: () => XI
```

#### 185. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2347` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2347) · [Before (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2347)

```diff
-           return `failed (${String(FF)})`
+           return `failed (${String(II)})`
```

#### 186. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2352` → after: `L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2352) · [Before (L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2352)

```diff
-   42891: (FF, LF, yF) => {
+   42791: (II, LI, eI) => {
```

#### 187. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2354` → after: `L2354-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2354-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2354-L2356) · [Before (L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2354)

```diff
-       e: () => VF,
+       b: () => XI,
+       d: () => aI,
+       f: () => KI,
```

#### 188. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2356-L2358` → after: `L2358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2358) · [Before (L2356-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2356-L2358)

```diff
-       m: () => ZF,
-       p: () => pF,
-       q: () => EF
+       j: () => AI
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (140 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4)

```diff
-   42978: () => {
+   42860: () => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26)

```diff
-           return "symbol" == FF(yF) ? yF : yF + ""
+           return "symbol" == II(eI) ? eI : eI + ""
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114)

```diff
-       new RegExp(`^${GF.source}`, "i"), new RegExp(GF.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${cI.source}`, "i"), new RegExp(cI.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179)

```diff
-         const EF = `${FF}.${String(yF)}`;
+         const AI = `${II}.${String(eI)}`;
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213)

```diff
-               return "function" == typeof FF ? null !== (LF = FF.__rrweb_layer__) && void 0 !== LF ? LF : FF.__posthog_layer__ : void 0
+               return "function" == typeof II ? null !== (LI = II.__rrweb_layer__) && void 0 !== LI ? LI : II.__posthog_layer__ : void 0
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235)

```diff
-             aF = (null == FF ? void 0 : FF.toString().includes("[native code]")) ? FF : null
+             CI = (null == II ? void 0 : II.toString().includes("[native code]")) ? II : null
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306)

```diff
-         }, BF = [], oF = 0, zF = (LF = FF) && LF > 0 ? LF : null, KF = XF(), cF = kF)
+         }, EI = [], xI = 0, VI = (LI = II) && LI > 0 ? LI : null, ZI = FI(), jI = lI)
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317)

```diff
-         } : (WF -= 1) > 0 ? mF : (mF.durationMs = XF() - KF, mF.deferredStylesheetCount = oF, lF.deferredCount += oF, zF = null, DF(mF.durationMs, cF) ? mF : hF = mF)
+         } : (NI -= 1) > 0 ? QI : (QI.durationMs = FI() - ZI, QI.deferredStylesheetCount = xI, RI.deferredCount += xI, VI = null, MI(QI.durationMs, jI) ? QI : iI = QI)
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408)

```diff
-           return "symbol" == EL(LF) ? LF : LF + ""
+           return "symbol" == AL(LI) ? LI : LI + ""
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440)

```diff
-         const yF = ["@import", `url(${JSON.stringify(FF.href)})`];
-         return "" === FF.layerName ? yF.push("layer") : FF.layerName && yF.push(`layer(${FF.layerName})`), FF.supportsText && yF.push(`supports(${FF.supportsText})`), FF.media.length && yF.push(FF.media.mediaText), yF.join(" ") + ";"
+         const eI = ["@import", `url(${JSON.stringify(II.href)})`];
+         return "" === II.layerName ? eI.push("layer") : II.layerName && eI.push(`layer(${II.layerName})`), II.supportsText && eI.push(`supports(${II.supportsText})`), II.media.length && eI.push(II.media.mediaText), eI.join(" ") + ";"
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499)

```diff
-           return FF && null !== (LF = null === (yF = this.getMeta(FF)) || void 0 === yF ? void 0 : yF.id) && void 0 !== LF ? LF : -1
+           return II && null !== (LI = null === (eI = this.getMeta(II)) || void 0 === eI ? void 0 : eI.id) && void 0 !== LI ? LI : -1
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L527) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L527)

```diff
-           const yF = this.Cz(FF);
+           const eI = this.wZ(II);
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566)

```diff
-         return EF ? VF ? ZF && wL.has(ML(yF)) ? EF : "*".repeat(EF.length) : UF ? UF(yF, EF, LF) : EF : EF
+         return AI ? XI ? KI && dL.has(zL(eI)) ? AI : "*".repeat(AI.length) : aI ? aI(eI, AI, LI) : AI : AI
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L588-L590` → after: `L588-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590) · [Before (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590)

```diff
-           if (fL.test(pF) || tL.test(pF)) return `url(${uF}${pF}${uF})`;
-           if (XL.test(pF)) return `url(${uF}${pF}${uF})`;
-           if ("/" === pF[0]) return `url(${uF}${function(FF){let LF="";return LF=FF.indexOf("//")>-1?FF.split("/").slice(0,3).join("/"):FF.split("/")[0],LF=LF.split("?")[0],LF}(LF)+pF}${uF})`;
+           if (sL.test(SI) || WL.test(SI)) return `url(${fI}${SI}${fI})`;
+           if (FL.test(SI)) return `url(${fI}${SI}${fI})`;
+           if ("/" === SI[0]) return `url(${fI}${function(II){let LI="";return LI=II.indexOf("//")>-1?II.split("/").slice(0,3).join("/"):II.split("/")[0],LI=LI.split("?")[0],LI}(LI)+SI}${fI})`;
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595)

```diff
-           return `url(${uF}${HF.join("/")}${uF})`
+           return `url(${fI}${GI.join("/")}${fI})`
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L652-L653` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653)

```diff
-                   const ZF = VF.toDataURL(yF || "image/webp", null != EF ? EF : .4),
-                     pF = LF.length > ZF.length ? ZF : LF;
+                   const KI = XI.toDataURL(eI || "image/webp", null != AI ? AI : .4),
+                     SI = LI.length > KI.length ? KI : LI;
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712)

```diff
-         }(FF, EF) : "style" === yF ? kL(EF, oL(FF)) : "object" === LF && "data" === yF ? BL(FF, EF) : EF : BL(FF, EF)
+         }(II, AI) : "style" === eI ? lL(AI, xL(II)) : "object" === LI && "data" === eI ? EL(II, AI) : AI : EL(II, AI)
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742)

```diff
-               if (VF.closest(`.${LF}`)) return !0
+               if (XI.closest(`.${LI}`)) return !0
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805)

```diff
-         if (PF >= nF) return Ly = !0, Fy || (Fy = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${nF}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
+         if (nI >= DI) return Le = !0, Ie || (Ie = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${DI}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967)

```diff
-                         console.warn(`Cannot inline img src=${EF}! Error: ${FF}`)
+                         console.warn(`Cannot inline img src=${AI}! Error: ${II}`)
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L987-L990` → after: `L987-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L987-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990) · [Before (L987-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990)

```diff
-                     rr_width: `${LF}px`,
-                     rr_height: `${EF}px`,
-                     rr_left: `${Math.floor(VF+((null===(XF=yF.defaultView)||void 0===XF?void 0:XF.scrollX)||0))}px`,
-                     rr_top: `${Math.floor(UF+((null===(kF=yF.defaultView)||void 0===kF?void 0:kF.scrollY)||0))}px`
+                     rr_width: `${LI}px`,
+                     rr_height: `${AI}px`,
+                     rr_left: `${Math.floor(XI+((null===(FI=eI.defaultView)||void 0===FI?void 0:FI.scrollX)||0))}px`,
+                     rr_top: `${Math.floor(aI+((null===(lI=eI.defaultView)||void 0===lI?void 0:lI.scrollY)||0))}px`
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1054` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054)

```diff
-                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${LF}`, FF)
+                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${LI}`, II)
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114)

```diff
-                 return null !== (LF = null == EF ? void 0 : EF[1]) && void 0 !== LF ? LF : null
+                 return null !== (LI = null == AI ? void 0 : AI[1]) && void 0 !== LI ? LI : null
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1413` → after: `L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1413) · [Before (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1413)

```diff
-           Cz: () => (console.warn(Hy), null),
+           wZ: () => (console.warn(Ge), null),
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500)

```diff
-         return FF ? FF.nodeType === FF.ELEMENT_NODE ? FF : tF.parentElement(FF) : null
+         return II ? II.nodeType === II.ELEMENT_NODE ? II : WI.parentElement(II) : null
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554)

```diff
-           return null !== (LF = this.styleIDMap.get(FF)) && void 0 !== LF ? LF : -1
+           return null !== (LI = this.styleIDMap.get(II)) && void 0 !== LI ? LI : -1
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586)

```diff
-         return "boolean" == typeof yF ? yF : function(FF) {
+         return "boolean" == typeof eI ? eI : function(II) {
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631) · [Before (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631)

```diff
-         ny = (FF, LF) => `${FF}@${LF}`,
+         De = (II, LI) => `${II}@${LI}`,
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643)

```diff
-                 yF = XF() - FF, EF = LF, WF > 0 || DF(yF, null != EF ? EF : kF) || yF > SF.slowestBatchMs && (SF.slowestBatchMs = yF)
+                 eI = FI() - II, AI = LI, NI > 0 || MI(eI, null != AI ? AI : lI) || eI > rI.slowestBatchMs && (rI.slowestBatchMs = eI)
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1815` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815) · [Before (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815)

```diff
-                     ZF = null !== (LF = FF.attributeNamespace) && void 0 !== LF ? LF : null;
+                     KI = null !== (LI = II.attributeNamespace) && void 0 !== LI ? LI : null;
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1820-L1822` → after: `L1820-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1820-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822) · [Before (L1820-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822)

```diff
-                       if ("http://www.w3.org/1999/xlink" === yF) return `xlink:${LF}`;
-                       if ("http://www.w3.org/XML/1998/namespace" === yF) return `xml:${LF}`;
-                       if ("http://www.w3.org/2000/xmlns/" === yF) return "xmlns" === LF ? LF : `xmlns:${LF}`;
+                       if ("http://www.w3.org/1999/xlink" === eI) return `xlink:${LI}`;
+                       if ("http://www.w3.org/XML/1998/namespace" === eI) return `xml:${LI}`;
+                       if ("http://www.w3.org/2000/xmlns/" === eI) return "xmlns" === LI ? LI : `xmlns:${LI}`;
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1824` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824) · [Before (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824)

```diff
-                       return VF ? `${VF}:${LF}` : LF
+                       return XI ? `${XI}:${LI}` : LI
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864) · [Before (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864)

```diff
-                         EF !== LF.style.getPropertyValue(FF) || VF !== LF.style.getPropertyPriority(FF) ? HF.styleDiff[FF] = "" === VF ? EF : [EF, VF] : HF._unchangedStyles[FF] = [EF, VF]
+                         AI !== LI.style.getPropertyValue(II) || XI !== LI.style.getPropertyPriority(II) ? GI.styleDiff[II] = "" === XI ? AI : [AI, XI] : GI._unchangedStyles[II] = [AI, XI]
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2066` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066) · [Before (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066)

```diff
-             const rF = `${HF},${NF}`;
+             const yI = `${GI},${uI}`;
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117)

```diff
-         ZF = yF.getId("#document" === LF.nodeName ? LF : tF.host(LF));
+         KI = eI.getId("#document" === LI.nodeName ? LI : WI.host(LI));
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2383` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383) · [Before (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383)

```diff
-                 "radio" === eF && bF && GF && yF.querySelectorAll(`input[type="radio"][name="${bF}"]`).forEach((FF => {
+                 "radio" === JI && BI && cI && eI.querySelectorAll(`input[type="radio"][name="${BI}"]`).forEach((II => {
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2552` → after: `L2552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552) · [Before (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552)

```diff
-                 return UF.CSSStyleSheet.prototype.insertRule.apply(this, [`${FF} { ${LF} }`, yF])
+                 return aI.CSSStyleSheet.prototype.insertRule.apply(this, [`${II} { ${LI} }`, eI])
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2765` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765) · [Before (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765)

```diff
-                   fontSource: "string" == typeof LF ? LF : JSON.stringify(Array.from(new Uint8Array(LF)))
+                   fontSource: "string" == typeof LI ? LI : JSON.stringify(Array.from(new Uint8Array(LI)))
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2813` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813) · [Before (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813)

```diff
-                 AA: pF
+                 cT: SI
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2832` → after: `L2832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832) · [Before (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832)

```diff
-                   console.warn(`Custom element callback failed for ${LF}`)
+                   console.warn(`Custom element callback failed for ${LI}`)
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838) · [Before (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838)

```diff
-           for (const LF of FF.plugins) rF(`plugin:${LF.name}`, (() => LF.observer(LF.callback, yF, LF.options)))
+           for (const LI of II.plugins) yI(`plugin:${LI.name}`, (() => LI.observer(LI.callback, eI, LI.options)))
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873) · [Before (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873)

```diff
-             return "number" != typeof LF || 0 > LF ? LF : null !== (EF = (yF || this.getLocalIdToRemoteIdMap(FF)).get(LF)) && void 0 !== EF ? EF : -1
+             return "number" != typeof LI || 0 > LI ? LI : null !== (AI = (eI || this.getLocalIdToRemoteIdMap(II)).get(LI)) && void 0 !== AI ? AI : -1
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2906` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906) · [Before (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906)

```diff
-             return null !== (LF = null !== (yF = null === (EF = this.attachedIframes.get(FF)) || void 0 === EF ? void 0 : EF.element) && void 0 !== yF ? yF : this.iframeElementsById.get(FF)) && void 0 !== LF ? LF : null
+             return null !== (LI = null !== (eI = null === (AI = this.attachedIframes.get(II)) || void 0 === AI ? void 0 : AI.element) && void 0 !== eI ? eI : this.iframeElementsById.get(II)) && void 0 !== LI ? LI : null
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3058` → after: `L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058) · [Before (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058)

```diff
-                     return LF.data.AA.forEach((LF => {
+                     return LI.data.cT.forEach((LI => {
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3092` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3092) · [Before (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3092)

```diff
-               yF = (null == LF ? void 0 : LF.element) || this.iframeElementsById.get(FF) || this.mirror.Cz(FF);
+               eI = (null == LI ? void 0 : LI.element) || this.iframeElementsById.get(II) || this.mirror.wZ(II);
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3159` → after: `L3159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159) · [Before (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159)

```diff
-             const UF = null !== (yF = null === (VF = tF.host(FF)) || void 0 === VF ? void 0 : VF.ownerDocument) && void 0 !== yF ? yF : LF,
+             const aI = null !== (eI = null === (XI = WI.host(II)) || void 0 === XI ? void 0 : XI.ownerDocument) && void 0 !== eI ? eI : LI,
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3334` → after: `L3334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334) · [Before (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334)

```diff
-                     return LF && "object" == typeof LF ? LF : null
+                     return LI && "object" == typeof LI ? LI : null
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3343` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343) · [Before (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343)

```diff
-                     usage: "number" == typeof UF.usage ? UF.usage | pF : pF
+                     usage: "number" == typeof aI.usage ? aI.usage | SI : SI
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3440` → after: `L3440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440) · [Before (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440)

```diff
-         console.warn(`[replay] canvas capture: ${FF}`, ...yF)
+         console.warn(`[replay] canvas capture: ${II}`, ...eI)
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3501` → after: `L3501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501) · [Before (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501)

```diff
-               return aE(`disabled because the encode worker did not start. ${wE}`, FF), void uF()
+               return CA(`disabled because the encode worker did not start. ${dA}`, II), void fI()
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3506` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506) · [Before (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506)

```diff
-               AF = !0, aE(`stopped because the encode worker failed. ${wE}`, FF), cancelAnimationFrame(eF), null === (LF = NF.terminate) || void 0 === LF || LF.call(NF), this.resetFrameDedup = null
+               TI = !0, CA(`stopped because the encode worker failed. ${dA}`, II), cancelAnimationFrame(JI), null === (LI = uI.terminate) || void 0 === LI || LI.call(uI), this.resetFrameDedup = null
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3812` → after: `L3812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812) · [Before (L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812)

```diff
-                           if (LF.media && "string" == typeof LF.media.mediaText) return `@media ${LF.media.mediaText} {`;
+                           if (LI.media && "string" == typeof LI.media.mediaText) return `@media ${LI.media.mediaText} {`;
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3816` → after: `L3816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816) · [Before (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816)

```diff
-                             return `${FF.selectorText} {${yF?" "+yF:""}`
+                             return `${II.selectorText} {${eI?" "+eI:""}`
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3818` → after: `L3818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818) · [Before (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818)

```diff
-                           if ("containerName" in LF) return "string" != typeof LF.containerQuery || LF.containerName && !eL.test(LF.containerName) ? null : `@container ${LF.containerName?`${LF.containerName} `:""}${LF.containerQuery} {`;
+                           if ("containerName" in LI) return "string" != typeof LI.containerQuery || LI.containerName && !JL.test(LI.containerName) ? null : `@container ${LI.containerName?`${LI.containerName} `:""}${LI.containerQuery} {`;
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3827` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827) · [Before (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827)

```diff
-                             return "" === EF || "Object" === EF || "CSSSupportsRule" === EF ? `@supports ${LF.conditionText} {` : null
+                             return "" === AI || "Object" === AI || "CSSSupportsRule" === AI ? `@supports ${LI.conditionText} {` : null
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3829` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829) · [Before (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829)

```diff
-                           return "string" == typeof LF.name ? "keyText" in LF.cssRules[0] ? eL.test(LF.name) ? `@keyframes ${LF.name} {` : null : "" === LF.name ? "@layer {" : bL.test(LF.name) ? `@layer ${LF.name} {` : null : null
+                           return "string" == typeof LI.name ? "keyText" in LI.cssRules[0] ? JL.test(LI.name) ? `@keyframes ${LI.name} {` : null : "" === LI.name ? "@layer {" : BL.test(LI.name) ? `@layer ${LI.name} {` : null : null
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3913` → after: `L3913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913) · [Before (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913)

```diff
-                     let ZF = FF > 0 ? FF : 1;
+                     let KI = II > 0 ? II : 1;
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3942` → after: `L3942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942) · [Before (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942)

```diff
-                   text: () => yF ? EF : null,
+                   text: () => eI ? AI : null,
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3981` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981) · [Before (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981)

```diff
-                   NF && this.pendingDeferredSheets.delete(ZF), DF(rF = XF() - uF, null != (AF = HF) ? AF : kF) || (lF.totalMs += rF, rF > lF.slowestSliceMs && (lF.slowestSliceMs = rF))
+                   uI && this.pendingDeferredSheets.delete(KI), MI(yI = FI() - fI, null != (TI = GI) ? TI : lI) || (RI.totalMs += yI, yI > RI.slowestSliceMs && (RI.slowestSliceMs = yI))
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4187` → after: `L4187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187) · [Before (L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187)

```diff
-           } : void 0 !== QF ? QF : {
+           } : void 0 !== pI ? pI : {
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4228` → after: `L4228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4228) · [Before (L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4228)

```diff
-                   const FF = nE.Cz(EF.node.id);
+                   const II = DA.wZ(AI.node.id);
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4562` → after: `L4562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4562) · [Before (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4562)

```diff
-               const yF = nE.Cz(LF);
+               const eI = DA.wZ(LI);
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4712` → after: `L4712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712) · [Before (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712)

```diff
-                 UF = null !== (FF = null !== (LF = null !== (yF = null !== (EF = VF.fullscreenElement) && void 0 !== EF ? EF : VF.webkitFullscreenElement) && void 0 !== yF ? yF : VF.mozFullScreenElement) && void 0 !== LF ? LF : VF.msFullscreenElement) && void 0 !== FF ? FF : null … [truncated]
+                 aI = null !== (II = null !== (LI = null !== (eI = null !== (AI = XI.fullscreenElement) && void 0 !== AI ? AI : XI.webkitFullscreenElement) && void 0 !== eI ? eI : XI.mozFullScreenElement) && void 0 !== LI ? LI : XI.msFullscreenElement) && void 0 !== II ? II : null … [truncated]
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4765` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765) · [Before (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765)

```diff
-       new RegExp(`^${KE.source}`, "i"), new RegExp(KE.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${ZA.source}`, "i"), new RegExp(ZA.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4788` → after: `L4788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788) · [Before (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788)

```diff
-           return "symbol" == mE(LF) ? LF : LF + ""
+           return "symbol" == QA(LI) ? LI : LI + ""
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4804` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804) · [Before (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804)

```diff
-             return this.functionName ? `${this.functionName} (${this.fileName}:${FF}:${LF})` : `${this.fileName}:${FF}:${LF}`
+             return this.functionName ? `${this.functionName} (${this.fileName}:${II}:${LI})` : `${this.fileName}:${II}:${LI}`
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4817` → after: `L4817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817) · [Before (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817)

```diff
-             if (!LF) throw new Error(`Cannot parse given url: ${FF}`);
+             if (!LI) throw new Error(`Cannot parse given url: ${II}`);
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4919` → after: `L4919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919) · [Before (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919)

```diff
-           VF.length > 1 && (yF += `:eq(${VF.indexOf(FF)})`), LF = yF + (LF ? ">" + LF : ""), FF = EF
+           XI.length > 1 && (eI += `:eq(${XI.indexOf(II)})`), LI = eI + (LI ? ">" + LI : ""), II = AI
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4957` → after: `L4957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957) · [Before (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957)

```diff
-             return yF.stringLengthLimit && LF.length > yF.stringLengthLimit && (LF = `${LF.slice(0,yF.stringLengthLimit)}...`), LF
+             return eI.stringLengthLimit && LI.length > eI.stringLengthLimit && (LI = `${LI.slice(0,eI.stringLengthLimit)}...`), LI
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5002` → after: `L5002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002) · [Before (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002)

```diff
-             LF.reason instanceof Error ? (yF = LF.reason, VF = [xE(`Uncaught (in promise) ${yF.name}: ${yF.message}`, EF.stringifyOptions)]) : (yF = new Error, VF = [xE("Uncaught (in promise)", EF.stringifyOptions), xE(LF.reason, EF.stringifyOptions)]), FF({
+             LI.reason instanceof Error ? (eI = LI.reason, XI = [PA(`Uncaught (in promise) ${eI.name}: ${eI.message}`, AI.stringifyOptions)]) : (eI = new Error, XI = [PA("Uncaught (in promise)", AI.stringifyOptions), PA(LI.reason, AI.stringifyOptions)]), II({
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5064` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064)

```diff
-                   return "function" == typeof FF ? null !== (LF = FF.__rrweb_layer__) && void 0 !== LF ? LF : FF.__posthog_layer__ : void 0
+                   return "function" == typeof II ? null !== (LI = II.__rrweb_layer__) && void 0 !== LI ? LI : II.__posthog_layer__ : void 0
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5086` → after: `L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086) · [Before (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086)

```diff
-       const VV = null != dE ? dE : {},
+       const XX = null != oA ? oA : {},
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5104` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104) · [Before (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104)

```diff
-         return LF > yF && (EF.warn("min cannot be greater than max."), LF = yF), GV(FF) ? FF > yF ? (EF.warn(" cannot be  greater than max: " + yF + ". Using max value instead."), yF) : LF > FF ? (EF.warn(" cannot be less than min: " + LF + ". Using min value instead."), LF) : FF … [truncated]
+         return LI > eI && (AI.warn("min cannot be greater than max."), LI = eI), cX(II) ? II > eI ? (AI.warn(" cannot be  greater than max: " + eI + ". Using max value instead."), eI) : LI > II ? (AI.warn(" cannot be less than min: " + LI + ". Using min value instead."), LI) : II … [truncated]
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5146` → after: `L5146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146) · [Before (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146)

```diff
-           }(wV, `Native gzip produced invalid output: ${FF}`)
+           }(dX, `Native gzip produced invalid output: ${II}`)
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5245` → after: `L5245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245) · [Before (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245)

```diff
-               yF.error(`You must initialize PostHog before calling ${FF}`)
+               eI.error(`You must initialize PostHog before calling ${II}`)
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5247` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247)

```diff
-             createLogger: (LF, yF) => kV(`${FF} ${LF}`, yF)
+             createLogger: (LI, eI) => lX(`${II} ${LI}`, eI)
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5266` → after: `L5266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266) · [Before (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266)

```diff
-         } = null != EF ? EF : {};
+         } = null != AI ? AI : {};
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280)

```diff
-           if (HV(FF)) return null !== (LF = FF.__posthog_layer__) && void 0 !== LF ? LF : FF.__rrweb_layer__
+           if (GX(II)) return null !== (LI = II.__posthog_layer__) && void 0 !== LI ? LI : II.__rrweb_layer__
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5347` → after: `L5347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347) · [Before (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347)

```diff
-             return AV(FF) && FF ? FF : LF
+             return TX(II) && II ? II : LI
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5374` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374) · [Before (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374)

```diff
-         return Math.min(TV, null !== (LF = FF.payloadSizeLimitBytes) && void 0 !== LF ? LF : TV)
+         return Math.min(bX, null !== (LI = II.payloadSizeLimitBytes) && void 0 !== LI ? LI : bX)
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5406` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406) · [Before (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406)

```diff
-         return AV(VF) && (VF = parseInt(VF)), VF > yF ? `[SessionRecording] ${EF} body too large to record (${VF} bytes)` : FF
+         return TX(XI) && (XI = parseInt(XI)), XI > eI ? `[SessionRecording] ${AI} body too large to record (${XI} bytes)` : II
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5506` → after: `L5506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506) · [Before (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506)

```diff
-         return eV(ZF) ? ZF : UF(ZF)
+         return JX(KI) ? KI : aI(KI)
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5608` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608) · [Before (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608)

```diff
-         return `${gU}: ${FF}`
+         return `${Ua}: ${II}`
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5612` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612) · [Before (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612)

```diff
-         return `[SessionReplay] Body too large to record (> ${FF} bytes)`
+         return `[SessionReplay] Body too large to record (> ${II} bytes)`
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5739` → after: `L5739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739) · [Before (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739)

```diff
-             if (UF && ZF) return `Content-Type ${UF} is not supported`;
+             if (aI && KI) return `Content-Type ${aI} is not supported`;
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6110` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110) · [Before (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110)

```diff
-         return 0 === LF ? rZ : (null == FF ? void 0 : FF.get_property(yF ? EF + yF : VF)) === UF ? HZ : NZ
+         return 0 === LI ? yK : (null == II ? void 0 : II.get_property(eI ? AI + eI : XI)) === aI ? GK : uK
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6116` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116) · [Before (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116)

```diff
-           return "regex" === LF.matching && (null !== (EF = null == yF ? void 0 : yF.get(LF.url)) && void 0 !== EF ? EF : new RegExp(LF.url)).test(FF)
+           return "regex" === LI.matching && (null !== (AI = null == eI ? void 0 : eI.get(LI.url)) && void 0 !== AI ? AI : new RegExp(LI.url)).test(II)
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6121` → after: `L6121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121) · [Before (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121)

```diff
-         return FF.includes("trigger_activated") ? HZ : FF.includes("trigger_pending") ? NZ : rZ
+         return II.includes("trigger_activated") ? GK : II.includes("trigger_pending") ? uK : yK
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6268` → after: `L6268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268) · [Before (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268)

```diff
-                   UF = eV(LF) ? !0 === LF : yF ? LF === yF : !!LF
+                   aI = JX(LI) ? !0 === LI : eI ? LI === eI : !!LI
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6381` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381) · [Before (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381)

```diff
-         return LF ? VZ : "trigger_activated" === yF ? UZ : "trigger_pending" === yF ? ZZ : !1 === FF.isSampled ? EZ : UZ
+         return LI ? XK : "trigger_activated" === eI ? aK : "trigger_pending" === eI ? KK : !1 === II.isSampled ? AK : aK
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6392` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392) · [Before (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392)

```diff
-         return yF && "trigger_pending" === LF ? ZZ : yF && "trigger_disabled" === LF || EF && !FF.isSampled ? EZ : !0 === FF.isSampled ? VZ : UZ
+         return eI && "trigger_pending" === LI ? KK : eI && "trigger_disabled" === LI || AI && !II.isSampled ? AK : !0 === II.isSampled ? XK : aK
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6520` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520) · [Before (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520)

```diff
-           var EF = new(FF instanceof nZ ? nZ : FF instanceof IZ ? IZ : PZ)(yF - LF);
+           var AI = new(II instanceof DK ? DK : II instanceof OK ? OK : nK)(eI - LI);
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6696` → after: `L6696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6696) · [Before (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6696)

```diff
-           }, this.vt = FF => this._rrweb.mirror.Cz(FF), this.bt = FF => {
+           }, this.vt = II => this._rrweb.mirror.wZ(II), this.bt = II => {
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6698` → after: `L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698) · [Before (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698)

```diff
-             return (null !== (LF = null === (yF = FF.removes) || void 0 === yF ? void 0 : yF.length) && void 0 !== LF ? LF : 0) + (null !== (EF = null === (VF = FF.attributes) || void 0 === VF ? void 0 : VF.length) && void 0 !== EF ? EF : 0) + (null !== (UF = null === (ZF = FF.te … [truncated]
+             return (null !== (LI = null === (eI = II.removes) || void 0 === eI ? void 0 : eI.length) && void 0 !== LI ? LI : 0) + (null !== (AI = null === (XI = II.attributes) || void 0 === XI ? void 0 : XI.length) && void 0 !== AI ? AI : 0) + (null !== (aI = null === (KI = II.te … [truncated]
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6728-L6729` → after: `L6728-L6729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6728-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729) · [Before (L6728-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729)

```diff
-             bucketSize: null !== (yF = this.it.bucketSize) && void 0 !== yF ? yF : 100,
-             refillRate: null !== (EF = this.it.refillRate) && void 0 !== EF ? EF : 10,
+             bucketSize: null !== (eI = this.it.bucketSize) && void 0 !== eI ? eI : 100,
+             refillRate: null !== (AI = this.it.refillRate) && void 0 !== AI ? AI : 10,
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6733` → after: `L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733) · [Before (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733)

```diff
-           }), this.dt = null !== (VF = this.it.bytesBucketSize) && void 0 !== VF ? VF : 0, this.ht = null !== (UF = this.it.bytesRefillRate) && void 0 !== UF ? UF : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
+           }), this.dt = null !== (XI = this.it.bytesBucketSize) && void 0 !== XI ? XI : 0, this.ht = null !== (aI = this.it.bytesRefillRate) && void 0 !== aI ? aI : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6735` → after: `L6735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735) · [Before (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735)

```diff
-           this.xt = GV(ZF) && Number.isFinite(ZF) && ZF > 0 ? ZF : 3e5
+           this.xt = cX(KI) && Number.isFinite(KI) && KI > 0 ? KI : 3e5
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6858` → after: `L6858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858) · [Before (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858)

```diff
-           const EF = "person" === FF.type ? yF : LF,
+           const AI = "person" === II.type ? eI : LI,
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6869` → after: `L6869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869) · [Before (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869)

```diff
-         return LF ? FF : "!" + FF
+         return LI ? II : "!" + II
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6904` → after: `L6904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904) · [Before (L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904)

```diff
-             return GV(yF) ? yF : null
+             return cX(eI) ? eI : null
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6930` → after: `L6930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930) · [Before (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930)

```diff
-             NF && (rF ? this.qt("sampled") : ap.warn(`Sample rate (${yF}) has determined that this sessionId (${FF}) will not be sent to the server.`)), null === (LF = this._instance.persistence) || void 0 === LF || LF.register({
+             uI && (yI ? this.qt("sampled") : dS.warn(`Sample rate (${eI}) has determined that this sessionId (${II}) will not be sent to the server.`)), null === (LI = this._instance.persistence) || void 0 === LI || LI.register({
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7008` → after: `L7008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008) · [Before (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008)

```diff
-               return VF ? VZ : EF ? ZZ : EZ
+               return XI ? XK : AI ? KK : AK
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7069` → after: `L7069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069) · [Before (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069)

```diff
-                 HF = "string" == typeof LF && LF !== FF, NF = GV(yF) && yF !== UF, uF = LF === FF && GV(yF) && yF === UF && eV(EF) ? EF : null
+                 GI = "string" == typeof LI && LI !== II, uI = cX(eI) && eI !== aI, fI = LI === II && cX(eI) && eI === aI && JX(AI) ? AI : null
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7125` → after: `L7125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125) · [Before (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125)

```diff
-             return this.Gt.flatMap((LF => "trigger_pending" !== LF.triggerStatusNoSideEffects(FF) ? [] : LF.getPendingTriggerConditions(FF).map((FF => `trigger group "${LF.group.name}": ${FF}`))))
+             return this.Gt.flatMap((LI => "trigger_pending" !== LI.triggerStatusNoSideEffects(II) ? [] : LI.getPendingTriggerConditions(II).map((II => `trigger group "${LI.group.name}": ${II}`))))
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7280` → after: `L7280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280) · [Before (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280)

```diff
-           VF = 0 > EF ? yF : yF.slice(EF + 1);
+           XI = 0 > AI ? eI : eI.slice(AI + 1);
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7282` → after: `L7282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7282) · [Before (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7282)

```diff
-           return LF(VF) ? VF : void 0
+           return LI(XI) ? XI : void 0
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7306` → after: `L7306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7306) · [Before (L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7306)

```diff
-           return VF.length ? VF : void 0
+           return XI.length ? XI : void 0
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7318` → after: `L7318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318) · [Before (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318)

```diff
-               yF = "string" == typeof FF ? [FF] : uV(FF) ? FF : [],
+               eI = "string" == typeof II ? [II] : fX(II) ? II : [],
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7330` → after: `L7330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330) · [Before (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330)

```diff
-           const EF = "@type" === HF ? UF.length ? "string" == typeof VF ? UF[0] : UF : void 0 : "@id" === HF ? sp(hp(FF, HF), LF) : op(hp(FF, HF), yF.maskUrl);
+           const AI = "@type" === GI ? aI.length ? "string" == typeof XI ? aI[0] : aI : void 0 : "@id" === GI ? xS(QS(II, GI), LI) : ES(QS(II, GI), eI.maskUrl);
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7348` → after: `L7348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348) · [Before (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348)

```diff
-         return rV(uF) || lp(pF, "@graph", uF), Object.keys(pF).length ? pF : null
+         return yX(fI) || rS(SI, "@graph", fI), Object.keys(SI).length ? SI : null
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7534` → after: `L7534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534) · [Before (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534)

```diff
-         return uV(FF) && 0 === FF.length ? (Nu = null !== (LF = Nu) && void 0 !== LF ? LF : pu([]), Nu) : pu(FF)
+         return fX(II) && 0 === II.length ? (Gf = null !== (LI = Gf) && void 0 !== LI ? LI : Kf([]), Gf) : Kf(II)
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7544` → after: `L7544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544) · [Before (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544)

```diff
-           return uV(FF) && 0 === FF.length ? Nu || (ru = null !== (LF = ru) && void 0 !== LF ? LF : uu([]).then((FF => (Nu = FF, FF))).catch((FF => {
+           return fX(II) && 0 === II.length ? Gf || (uf = null !== (LI = uf) && void 0 !== LI ? LI : Sf([]).then((II => (Gf = II, II))).catch((II => {
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7665` → after: `L7665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665) · [Before (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665)

```diff
-           return GV(LF) ? LF : null
+           return cX(LI) ? LI : null
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7669` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669) · [Before (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669)

```diff
-           return null !== (FF = null === (LF = this.re) || void 0 === LF ? void 0 : LF.getMinimumDuration(this.sessionId)) && void 0 !== FF ? FF : null
+           return null !== (II = null === (LI = this.re) || void 0 === LI ? void 0 : LI.getMinimumDuration(this.sessionId)) && void 0 !== II ? II : null
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7712` → after: `L7712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712) · [Before (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712)

```diff
-             return GV(yF) && GV(EF) ? EF - yF : null
+             return cX(eI) && cX(AI) ? AI - eI : null
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7757-L7760` → after: `L7757-L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7757-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760) · [Before (L7757-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760)

```diff
-             rF = null !== (UF = null == NF ? void 0 : NF.maskAllInputs) && void 0 !== UF ? UF : null == HF ? void 0 : HF.maskAllInputs,
-             AF = null !== (ZF = null == NF ? void 0 : NF.maskTextSelector) && void 0 !== ZF ? ZF : null == HF ? void 0 : HF.maskTextSelector,
-             CF = null !== (pF = null == NF ? void 0 : NF.blockSelector) && void 0 !== pF ? pF : null == HF ? void 0 : HF.blockSelector,
-             JF = null !== (uF = null == NF ? void 0 : NF.maskAllElementAttributes) && void 0 !== uF ? uF : null == HF ? void 0 : HF.maskAllElementAttributes;
+             yI = null !== (aI = null == uI ? void 0 : uI.maskAllInputs) && void 0 !== aI ? aI : null == GI ? void 0 : GI.maskAllInputs,
+             TI = null !== (KI = null == uI ? void 0 : uI.maskTextSelector) && void 0 !== KI ? KI : null == GI ? void 0 : GI.maskTextSelector,
+             HI = null !== (SI = null == uI ? void 0 : uI.blockSelector) && void 0 !== SI ? SI : null == GI ? void 0 : GI.blockSelector,
+             vI = null !== (fI = null == uI ? void 0 : uI.maskAllElementAttributes) && void 0 !== fI ? fI : null == GI ? void 0 : GI.maskAllElementAttributes;
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7797-L7799` → after: `L7797-L7799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7797-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799) · [Before (L7797-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799)

```diff
-             HF = null !== (LF = null !== (yF = null == pF ? void 0 : pF.recordCanvas) && void 0 !== yF ? yF : null == uF ? void 0 : uF.enabled) && void 0 !== LF && LF,
-             NF = null !== (EF = null !== (VF = null == pF ? void 0 : pF.canvasFps) && void 0 !== VF ? VF : null == uF ? void 0 : uF.fps) && void 0 !== EF ? EF : 4;
-           let rF = null !== (UF = null !== (ZF = null == pF ? void 0 : pF.canvasQuality) && void 0 !== ZF ? ZF : null == uF ? void 0 : uF.quality) && void 0 !== UF ? UF : .4;
+             GI = null !== (LI = null !== (eI = null == SI ? void 0 : SI.recordCanvas) && void 0 !== eI ? eI : null == fI ? void 0 : fI.enabled) && void 0 !== LI && LI,
+             uI = null !== (AI = null !== (XI = null == SI ? void 0 : SI.canvasFps) && void 0 !== XI ? XI : null == fI ? void 0 : fI.fps) && void 0 !== AI ? AI : 4;
+           let yI = null !== (aI = null !== (KI = null == SI ? void 0 : SI.canvasQuality) && void 0 !== KI ? KI : null == fI ? void 0 : fI.quality) && void 0 !== aI ? aI : .4;
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7814` → after: `L7814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814) · [Before (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814)

```diff
-           return null != yF ? yF : LF
+           return null != eI ? eI : LI
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7827` → after: `L7827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827) · [Before (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827)

```diff
-             HF = !!(eV(pF) ? pF : uF);
+             GI = !!(JX(SI) ? SI : fI);
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7840` → after: `L7840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7840) · [Before (L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7840)

```diff
-           if (this.er && HV(UF))
+           if (this.ly && GX(aI))
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7873` → after: `L7873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873) · [Before (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873)

```diff
-                   return !yF && LF.isInitial ? yF : EF(EF({}, LF), {}, {
+                   return !eI && LI.isInitial ? eI : AI(AI({}, LI), {}, {
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7891` → after: `L7891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7891) · [Before (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7891)

```diff
-                   return JV(ZF) && UF ? (pU.add(UF), UF) : null != ZF ? ZF : void 0
+                   return vX(KI) && aI ? (Sa.add(aI), aI) : null != KI ? KI : void 0
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7901` → after: `L7901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7901) · [Before (L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7901)

```diff
-               })(this._instance.config, this.er, FF)), {}, {
+               })(this._instance.config, this.ly, II)), {}, {
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7937` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937) · [Before (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937)

```diff
-             return null !== (yF = null == EF ? void 0 : EF.name) && void 0 !== yF ? yF : null == EF ? void 0 : EF.url
+             return null !== (eI = null == AI ? void 0 : AI.name) && void 0 !== eI ? eI : null == AI ? void 0 : AI.url
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8007` → after: `L8007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007) · [Before (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007)

```diff
-             return GV(FF) && Number.isFinite(FF) && FF >= 1e3 && 36e5 >= FF ? FF : 6e4
+             return cX(II) && Number.isFinite(II) && II >= 1e3 && 36e5 >= II ? II : 6e4
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8009` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009) · [Before (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009)

```diff
-           return null !== (LF = null === (yF = this._instance.config.session_recording) || void 0 === yF ? void 0 : yF.full_snapshot_interval_millis) && void 0 !== LF ? LF : 3e5
+           return null !== (LI = null === (eI = this._instance.config.session_recording) || void 0 === eI ? void 0 : eI.full_snapshot_interval_millis) && void 0 !== LI ? LI : 3e5
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8039` → after: `L8039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8039) · [Before (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8039)

```diff
-               const yF = "url" === FF ? BU : oU;
+               const eI = "url" === II ? Ea : xa;
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8058` → after: `L8058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058) · [Before (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058)

```diff
-             LF = NV(FF) ? FF : JSON.parse(FF)
+             LI = uX(II) ? II : JSON.parse(II)
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8064` → after: `L8064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064) · [Before (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064)

```diff
-             const EF = null !== (yF = LF.cache_timestamp) && void 0 !== yF ? yF : Date.now();
+             const AI = null !== (eI = LI.cache_timestamp) && void 0 !== eI ? eI : Date.now();
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8186-L8187` → after: `L8186-L8187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187) · [Before (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187)

```diff
-           const yF = `${this.sessionId}:${FF}`;
-           yF !== this.Vn && (this.Vn = yF, Lu.info(`holding buffer: ${FF}. nothing is uploaded until the user interacts with the page`))
+           const eI = `${this.sessionId}:${II}`;
+           eI !== this.Vn && (this.Vn = eI, If.info(`holding buffer: ${II}. nothing is uploaded until the user interacts with the page`))
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8342-L8343` → after: `L8342-L8343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343) · [Before (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343)

```diff
-           const QF = null !== (EF = null !== (VF = null !== (UF = null == eF ? void 0 : eF.currentSessionId) && void 0 !== UF ? UF : null == bF ? void 0 : bF.nextSessionId) && void 0 !== VF ? VF : null == vF ? void 0 : vF.sessionId) && void 0 !== EF ? EF : this.Xt,
-             MF = null !== (ZF = null !== (pF = null !== (uF = null == eF ? void 0 : eF.currentWindowId) && void 0 !== uF ? uF : null == bF ? void 0 : bF.nextWindowId) && void 0 !== pF ? pF : null == vF ? void 0 : vF.windowId) && void 0 !== ZF ? ZF : this.je;
+           const pI = null !== (AI = null !== (XI = null !== (aI = null == JI ? void 0 : JI.currentSessionId) && void 0 !== aI ? aI : null == BI ? void 0 : BI.nextSessionId) && void 0 !== XI ? XI : null == hI ? void 0 : hI.sessionId) && void 0 !== AI ? AI : this.Xt,
+             zI = null !== (KI = null !== (SI = null !== (fI = null == JI ? void 0 : JI.currentWindowId) && void 0 !== fI ? fI : null == BI ? void 0 : BI.nextWindowId) && void 0 !== SI ? SI : null == hI ? void 0 : hI.windowId) && void 0 !== KI ? KI : this.je;
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8436` → after: `L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436) · [Before (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436)

```diff
-           return null !== (FF = null === (LF = this.re) || void 0 === LF ? void 0 : LF.getPendingTriggerConditions(this.sessionId)) && void 0 !== FF ? FF : []
+           return null !== (II = null === (LI = this.re) || void 0 === LI ? void 0 : LI.getPendingTriggerConditions(this.sessionId)) && void 0 !== II ? II : []
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8447` → after: `L8447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447) · [Before (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447)

```diff
-             EF = `${this.sessionId}:${yF}`;
+             AI = `${this.sessionId}:${eI}`;
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8450` → after: `L8450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450) · [Before (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450)

```diff
-           }), Lu.info(`buffering: ${yF}`))
+           }), If.info(`buffering: ${eI}`))
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8649` → after: `L8649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649) · [Before (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649)

```diff
-             const FF = null != rF ? rF : {},
+             const II = null != yI ? yI : {},
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8671` → after: `L8671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671) · [Before (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671)

```diff
-                 return null !== (EF = yF(FF)) && void 0 !== EF ? EF : null
+                 return null !== (AI = eI(II)) && void 0 !== AI ? AI : null
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8676` → after: `L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676) · [Before (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676)

```diff
-           }), this.ln && (LF.maskAllInputs = null === (VF = this.ln.maskAllInputs) || void 0 === VF || VF, LF.maskTextSelector = null !== (UF = this.ln.maskTextSelector) && void 0 !== UF ? UF : void 0, LF.blockSelector = null !== (ZF = this.ln.blockSelector) && void 0 !== ZF ? ZF … [truncated]
+           }), this.ln && (LI.maskAllInputs = null === (XI = this.ln.maskAllInputs) || void 0 === XI || XI, LI.maskTextSelector = null !== (aI = this.ln.maskTextSelector) && void 0 !== aI ? aI : void 0, LI.blockSelector = null !== (KI = this.ln.blockSelector) && void 0 !== KI ? KI … [truncated]
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8679` → after: `L8679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679) · [Before (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679)

```diff
-           this.Bn = null !== (FF = this.Bn) && void 0 !== FF ? FF : new rp(uF, {
+           this.Bn = null !== (II = this.Bn) && void 0 !== II ? II : new uS(fI, {
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8683` → after: `L8683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683) · [Before (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683)

```diff
-               const yF = `Too many mutations on node '${FF}'. Rate limiting. This could be due to SVG animations or something similar`;
+               const eI = `Too many mutations on node '${II}'. Rate limiting. This could be due to SVG animations or something similar`;
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8713` → after: `L8713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713) · [Before (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713)

```diff
-                 return LF.maskAllElementAttributes || LF.maskAttributeFn || (null == yF ? void 0 : yF.length) && !yF.includes("id") ? np : yF => {
+                 return LI.maskAllElementAttributes || LI.maskAttributeFn || (null == eI ? void 0 : eI.length) && !eI.includes("id") ? nS : eI => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (164 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L4)

```diff
-   42845: (FF, LF, yF) => {
+   42746: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L45-L48` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L45-L48) · [Before (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L45-L48)

```diff
-     var ZF = yF(5716),
-       pF = yF(1768),
-       uF = yF(22),
-       HF = yF(39061);
+     var KI = eI(5584),
+       SI = eI(1719),
+       fI = eI(29),
+       GI = eI(38986);
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L50)

```diff
-       rF = ZF.g,
+       yI = KI.f,
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L68)

```diff
-       return FF.type === ZF.d.IncrementalSnapshot ? null === (LF = FF.data) || void 0 === LF ? void 0 : LF.source : void 0
+       return II.type === KI.b.IncrementalSnapshot ? null === (LI = II.data) || void 0 === LI ? void 0 : LI.source : void 0
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L82)

```diff
-           return CF.includes(eF(FF)) || FF.type === ZF.d.Custom && (null === (LF = FF.data) || void 0 === LF ? void 0 : LF.tag) === ZF.q.active
+           return HI.includes(JI(II)) || II.type === KI.b.Custom && (null === (LI = II.data) || void 0 === LI ? void 0 : LI.tag) === KI.s.active
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L87)

```diff
-           if (FF.type === ZF.d.Custom && "$json_ld" === (null === yF || void 0 === yF ? void 0 : yF.tag)) return;
+           if (II.type === KI.b.Custom && "$json_ld" === (null === eI || void 0 === eI ? void 0 : eI.tag)) return;
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L94)

```diff
-         if (FF.type === ZF.d.Plugin && "rrweb/console@1" === (null === EF || void 0 === EF ? void 0 : EF.plugin)) {
+         if (II.type === KI.b.Plugin && "rrweb/console@1" === (null === AI || void 0 === AI ? void 0 : AI.plugin)) {
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L119)

```diff
-         this.firstUrl ??= LF, this.urls.size < HF.k && !this.urls.has(LF) && this.urlsLength + LF.length <= HF.i && (this.urls.add(LF), this.urlsLength += LF.length)
+         this.firstUrl ??= LI, this.urls.size < GI.k && !this.urls.has(LI) && this.urlsLength + LI.length <= GI.j && (this.urls.add(LI), this.urlsLength += LI.length)
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L132)

```diff
-           if (VF = LF ? FF : VF, pF) null !== (UF = EF) && void 0 !== UF && UF.isActive && (yF += Math.max(1, EF.end - EF.start)), EF = {
+           if (XI = LI ? II : XI, SI) null !== (aI = AI) && void 0 !== aI && aI.isActive && (eI += Math.max(1, AI.end - AI.start)), AI = {
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L142)

```diff
-     const vF = HF.h / 3;
+     const hI = GI.g / 3;
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L164)

```diff
-           !this.isEmpty && this.chars + VF.length > this.chunkChars && (EF.push(this.finish()), UF = !1), UF || (this.counter.addMessage(), UF = !0), this.counter.addEvent(FF), this.lines.push(VF), this.chars += VF.length, this.startMs = Math.min(this.startMs, FF.timestamp), this … [truncated]
+           !this.isEmpty && this.chars + XI.length > this.chunkChars && (AI.push(this.finish()), aI = !1), aI || (this.counter.addMessage(), aI = !0), this.counter.addEvent(II), this.lines.push(XI), this.chars += XI.length, this.startMs = Math.min(this.startMs, II.timestamp), this … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L240)

```diff
-       return ZF.byteLength > HF.e || pF > HF.h ? (console.warn(`Session replay: dropped a ${pF}-byte page recording chunk, over the size limits`), null) : {
+       return KI.byteLength > GI.d || SI > GI.g ? (console.warn(`Session replay: dropped a ${SI}-byte page recording chunk, over the size limits`), null) : {
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L248)

```diff
-     var RF = yF(42848);
+     var wI = eI(42750);
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L292) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L292)

```diff
-               return LF.length <= HF.h || (console.warn(`Session replay: dropped a page recording chunk of ${LF.length} characters, over the size limits`), !1)
+               return LI.length <= GI.g || (console.warn(`Session replay: dropped a page recording chunk of ${LI.length} characters, over the size limits`), !1)
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L326)

```diff
-           FF.packed ??= (0, RF.c)(FF.text.text)
+           II.packed ??= (0, wI.e)(II.text.text)
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L377-L385` → after: `L377-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L377-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L377-L385) · [Before (L377-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L377-L385)

```diff
-     var gF = yF(42870),
-       fF = yF(42888),
-       tF = yF(6214),
-       XF = yF(42873),
-       kF = yF(9575),
-       PF = yF(42879),
-       nF = yF(42897),
-       IF = yF(42906),
-       DF = yF(42911);
+     var UI = eI(42772),
+       sI = eI(42783),
+       WI = eI(6043),
+       FI = eI(42774),
+       lI = eI(9437),
+       nI = eI(42778),
+       DI = eI(42796),
+       OI = eI(42802),
+       MI = eI(42805);
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L388) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L388)

```diff
-       return (0, PF.b)().manifestUrl
+       return (0, nI.c)().manifestUrl
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L403` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L403) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L403)

```diff
-         const VF = Math.round((0, XF.e)());
+         const XI = Math.round((0, FI.c)());
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L430` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L430) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L430)

```diff
-         FF > (null !== (yF = null === (EF = this.manifest.still) || void 0 === EF ? void 0 : EF.atMs) && void 0 !== yF ? yF : -1 / 0) && (this.manifest.still = {
+         II > (null !== (eI = null === (AI = this.manifest.still) || void 0 === AI ? void 0 : AI.atMs) && void 0 !== eI ? eI : -1 / 0) && (this.manifest.still = {
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L451` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L451) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L451)

```diff
-           joinedAtMs: Math.round((0, XF.e)()),
+           joinedAtMs: Math.round((0, FI.c)()),
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L469-L471` → after: `L469-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L469-L471) · [Before (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L469-L471)

```diff
-         const UF = (0, kF.o)(VF.furthestStep, FF.furthestStep),
-           ZF = Math.max(null !== (LF = VF.unboundKeyPresses) && void 0 !== LF ? LF : 0, null !== (yF = FF.unboundKeyPresses) && void 0 !== yF ? yF : 0);
-         return (UF !== VF.furthestStep || ZF !== (null !== (EF = VF.unboundKeyPresses) && void 0 !== EF ? EF : 0)) && (void 0 !== UF && (VF.furthestStep = UF), ZF > 0 && (VF.unboundKeyPresses = ZF), !0)
+         const aI = (0, lI.s)(XI.furthestStep, II.furthestStep),
+           KI = Math.max(null !== (LI = XI.unboundKeyPresses) && void 0 !== LI ? LI : 0, null !== (eI = II.unboundKeyPresses) && void 0 !== eI ? eI : 0);
+         return (aI !== XI.furthestStep || KI !== (null !== (AI = XI.unboundKeyPresses) && void 0 !== AI ? AI : 0)) && (void 0 !== aI && (XI.furthestStep = aI), KI > 0 && (XI.unboundKeyPresses = KI), !0)
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L475)

```diff
-         FF && null === FF.leftAtMs && (FF.leftAtMs = Math.round((0, XF.e)()))
+         II && null === II.leftAtMs && (II.leftAtMs = Math.round((0, FI.c)()))
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L487) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L487)

```diff
-         if (this.sending) return void(this.queuedSend = mF(null !== (LF = this.queuedSend) && void 0 !== LF ? LF : [], FF));
+         if (this.sending) return void(this.queuedSend = QI(null !== (LI = this.queuedSend) && void 0 !== LI ? LI : [], II));
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L500` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L500) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L500)

```diff
-           of null !== (LF = this.prepareSend(FF)) && void 0 !== LF ? LF : []) {
+           of null !== (LI = this.prepareSend(II)) && void 0 !== LI ? LI : []) {
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L502) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L502)

```diff
-           nF.e.sendBeacon(WF(), JSON.stringify(yF)) || (0, IF.e)(WF(), yF)
+           DI.g.sendBeacon(NI(), JSON.stringify(eI)) || (0, OI.c)(NI(), eI)
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L511` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L511) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L511)

```diff
-           const FF = await (0, IF.e)(WF(), LF);
+           const II = await (0, OI.c)(NI(), LI);
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L532` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L532) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L532)

```diff
-         this.manifest.endedAtMs = Math.round((0, XF.e)());
+         this.manifest.endedAtMs = Math.round((0, FI.c)());
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L537` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L537) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L537)

```diff
-         }), (0, DF.d)(this.requestBase(this.manifest.endedAtMs), LF)
+         }), (0, MI.b)(this.requestBase(this.manifest.endedAtMs), LI)
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L648) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L648)

```diff
-         const UF = this.manifest.requestBase(Math.max(Math.round((0, XF.e)()), VF.endMs)),
+         const aI = this.manifest.requestBase(Math.max(Math.round((0, FI.c)()), XI.endMs)),
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L658` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L658) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L658)

```diff
-             domChunks: [(0, tF.i)(new Uint8Array(FF.bytes))]
+             domChunks: [(0, WI.h)(new Uint8Array(II.bytes))]
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L660` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L660) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L660)

```diff
-         (0, IF.e)(WF(), ZF).then((LF => {
+         (0, OI.c)(NI(), KI).then((LI => {
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L669-L673` → after: `L669-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L669-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L669-L673) · [Before (L669-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L669-L673)

```diff
-     var zF = yF(5861),
-       BF = yF(104),
-       oF = yF(113),
-       sF = yF(36),
-       SF = yF(7246);
+     var VI = eI(5726),
+       EI = eI(121),
+       xI = eI(131),
+       YI = eI(42),
+       rI = eI(7111);
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L680) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L680)

```diff
-       return "number" === typeof LF && Number.isFinite(LF) ? LF : null
+       return "number" === typeof LI && Number.isFinite(LI) ? LI : null
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L690)

```diff
-       return "stream" === LF ? [(0, zF.e)()] : "videoFrame" === LF || "bitmap" === LF ? [] : FF
+       return "stream" === LI ? [(0, VI.d)()] : "videoFrame" === LI || "bitmap" === LI ? [] : II
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L692-L695` → after: `L692-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L692-L695) · [Before (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L692-L695)

```diff
-     var xF = yF(39056),
-       TF = yF(1494),
-       iF = yF(42919),
-       dF = yF(42927);
+     var PI = eI(38984),
+       bI = eI(1464),
+       kI = eI(42807),
+       oI = eI(42813);
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L698` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L698) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L698)

```diff
-       return `replayJoiner/${FF}`
+       return `replayJoiner/${II}`
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L702) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L702)

```diff
-         let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nF.e;
+         let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DI.g;
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L706-L708` → after: `L706-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L706-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L706-L708) · [Before (L706-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L706-L708)

```diff
-         const yF = (0, iF.d)(FF, LF),
-           EF = xF.o + (0, xF.v)(yF.size);
-         return this.post(xF.g, yF, yF.size, EF, FF.sequence)
+         const eI = (0, kI.c)(II, LI),
+           AI = PI.s + (0, PI.x)(eI.size);
+         return this.post(PI.j, eI, eI.size, AI, II.sequence)
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L712)

```diff
-         return this.post(xF.d, LF, (0, nF.f)(LF), 2 * xF.o, FF.sequence)
+         return this.post(PI.d, LI, (0, DI.j)(LI), 2 * PI.s, II.sequence)
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L715` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L715) · [Before (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L715)

```diff
-         return !this.keepalive.isInFlight(FL(FF.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${xF.l}`, JSON.stringify(FF))
+         return !this.keepalive.isInFlight(IL(II.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${PI.o}`, JSON.stringify(II))
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L718` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L718) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L718)

```diff
-         const UF = `${this.baseUrl}${FF}`,
+         const aI = `${this.baseUrl}${II}`,
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L725` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L725) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L725)

```diff
-             signal: (0, TF.C)(EF)
+             signal: (0, bI.t)(AI)
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L728` → after: `L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L728) · [Before (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L728)

```diff
-         if (!pF.ok) throw new dF.b(`Part joiner ${FF} failed with ${pF.status}`, pF.status);
+         if (!SI.ok) throw new oI.b(`Part joiner ${II} failed with ${SI.status}`, SI.status);
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L735` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L735) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L735)

```diff
-         releaseUrl: `${FF.url}${xF.l}`,
+         releaseUrl: `${II.url}${PI.o}`,
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L738-L739` → after: `L738-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L738-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L738-L739) · [Before (L738-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L738-L739)

```diff
-           url: `${FF.url}${xF.h}`,
-           maxBytes: xF.f
+           url: `${II.url}${PI.m}`,
+           maxBytes: PI.h
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L743` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L743) · [Before (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L743)

```diff
-     var EL = yF(7256);
+     var AL = eI(7120);
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L765` → after: `L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L765) · [Before (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L765)

```diff
-           lateUploadUntilMs: LF.expiresAtMs + fF.d,
+           lateUploadUntilMs: LI.expiresAtMs + sI.f,
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L769` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L769) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L769)

```diff
-         }, null === (VF = navigator.locks) || void 0 === VF || VF.request((0, EL.r)(LF.recordingId), (() => new Promise((() => {})))), this.putRecording()
+         }, null === (XI = navigator.locks) || void 0 === XI || XI.request((0, AL.u)(LI.recordingId), (() => new Promise((() => {})))), this.putRecording()
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L823` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L823) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L823)

```diff
-         this.record.nextDomSequence = Math.max(null !== (VF = this.record.nextDomSequence) && void 0 !== VF ? VF : 0, FF + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
+         this.record.nextDomSequence = Math.max(null !== (XI = this.record.nextDomSequence) && void 0 !== XI ? XI : 0, II + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L861` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L861) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L861)

```diff
-         sF.g.setItem(EL.j, !0)
+         YI.g.setItem(AL.m, !0)
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L925` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L925) · [Before (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L925)

```diff
-     var pL = yF(41546),
+     var SL = eI(41428),
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L929` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L929) · [Before (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L929)

```diff
-       return uL()('/*! For license information please see sessionReplayVideo.worker.25197818.worker.js.LICENSE.txt */\n(()=>{var FF={7:()=>{}},LF={};function yF(EF){var VF=LF[EF];if(void 0!==VF)return VF.exports;var UF=LF[EF]={exports:{}};return FF[EF](UF,UF.exports,yF),UF.export … [truncated]
+       return fL()('/*! For license information please see sessionReplayVideo.worker.7f868dce.worker.js.LICENSE.txt */\n(()=>{var II={17:()=>{}},LI={};function eI(AI){var XI=LI[AI];if(void 0!==XI)return XI.exports;var aI=LI[AI]={exports:{}};return II[AI](aI,aI.exports,eI),aI.expor … [truncated]
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L982` → after: `L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L982) · [Before (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L982)

```diff
-         this.requester = "requestFrame" in EF ? EF : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(yF), this.video.requestVideoFrameCallback(this.onVideoFrame)
+         this.requester = "requestFrame" in AI ? AI : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(eI), this.video.requestVideoFrameCallback(this.onVideoFrame)
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1009` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1009) · [Before (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1009)

```diff
-             this.stream === LF && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${FF instanceof Error?FF.message:String(FF)}`))
+             this.stream === LI && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${II instanceof Error?II.message:String(II)}`))
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1034` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1034) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1034)

```diff
-           AN: {
+           eT: {
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1066` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1066) · [Before (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1066)

```diff
-             const EF = LF.width * LF.height < FF.width * FF.height ? LF : FF;
+             const AI = LI.width * LI.height < II.width * II.height ? LI : II;
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1084` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1084) · [Before (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1084)

```diff
-           }(0 === yF.width ? LF.AN : yF, LF.AN, this.grab.maxMacroblocks);
+           }(0 === eI.width ? LI.eT : eI, LI.eT, this.grab.maxMacroblocks);
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1119` → after: `L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1119) · [Before (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1119)

```diff
-           AN: LF.AN,
+           eT: LI.eT,
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1134` → after: `L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1134) · [Before (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1134)

```diff
-         !(FF instanceof DOMException && "InvalidStateError" === FF.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${FF instanceof Error?FF.message:String(FF)}`))
+         !(II instanceof DOMException && "InvalidStateError" === II.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${II instanceof Error?II.message:String(II)}`))
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1147` → after: `L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1147) · [Before (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1147)

```diff
-     var eL = yF(1609);
+     var JL = eI(1576);
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1160` → after: `L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1160) · [Before (L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1160)

```diff
-         const LF = (0, eL.kb)().gameRender();
+         const LI = (0, JL.lb)().gameRender();
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1163` → after: `L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1163) · [Before (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1163)

```diff
-         return this.canvas = LF.canvas, this.observe(LF.canvas, null !== (FF = LF.contextEvents) && void 0 !== FF ? FF : LF.canvas), yF ? this.events.onCanvasSwapped(LF) : this.events.onFirstCanvas(LF), LF
+         return this.canvas = LI.canvas, this.observe(LI.canvas, null !== (II = LI.contextEvents) && void 0 !== II ? II : LI.canvas), eI ? this.events.onCanvasSwapped(LI) : this.events.onFirstCanvas(LI), LI
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1276` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1276) · [Before (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1276)

```diff
-             console.warn(`Session replay part joiner failed on video segment ${LF.sequence}; uploading ${EF?"every held segment":"it"} straight to storage.`, FF), "unreachable" === yF && (this.downUntilMs = this.options.nowMs() + QL);
+             console.warn(`Session replay part joiner failed on video segment ${LI.sequence}; uploading ${AI?"every held segment":"it"} straight to storage.`, II), "unreachable" === eI && (this.downUntilMs = this.options.nowMs() + pL);
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1302) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1302)

```diff
-             if (void 0 === yF) throw new ML("missing", `the joiner asked for part ${LF} of ${FF.parts.length}`);
+             if (void 0 === eI) throw new zL("missing", `the joiner asked for part ${LI} of ${II.parts.length}`);
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1325` → after: `L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1325) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1325)

```diff
-         if ("refused" === FF.outcome) return this.refused = !0, new ML("refused", `refused: ${FF.reason}`);
+         if ("refused" === II.outcome) return this.refused = !0, new zL("refused", `refused: ${II.reason}`);
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1327` → after: `L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1327) · [Before (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1327)

```diff
-         return new ML(LF, `answered ${FF.outcome}`)
+         return new zL(LI, `answered ${II.outcome}`)
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1484` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1484) · [Before (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1484)

```diff
-             return null !== VF && VF >= this.nextTelemetrySequence() && (null !== (UF = null === (ZF = this.telemetry) || void 0 === ZF ? void 0 : ZF.sequence) && void 0 !== UF ? UF : -1) <= VF && void 0 !== yF.telemetryTarget && (this.telemetry = {
+             return null !== XI && XI >= this.nextTelemetrySequence() && (null !== (aI = null === (KI = this.telemetry) || void 0 === KI ? void 0 : KI.sequence) && void 0 !== aI ? aI : -1) <= XI && void 0 !== eI.telemetryTarget && (this.telemetry = {
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1510` → after: `L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1510) · [Before (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1510)

```diff
-       return `${FF}:${LF}`
+       return `${II}:${LI}`
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1541` → after: `L1541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1541) · [Before (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1541)

```diff
-           return null !== (FF = this.nextSequence.get("telemetry")) && void 0 !== FF ? FF : 0
+           return null !== (II = this.nextSequence.get("telemetry")) && void 0 !== II ? II : 0
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1585` → after: `L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1585) · [Before (L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1585)

```diff
-         const VF = null !== (LF = null !== (yF = null === (EF = FF.part) || void 0 === EF ? void 0 : EF.sequence) && void 0 !== yF ? yF : FF.sequence) && void 0 !== LF ? LF : null;
+         const XI = null !== (LI = null !== (eI = null === (AI = II.part) || void 0 === AI ? void 0 : AI.sequence) && void 0 !== eI ? eI : II.sequence) && void 0 !== LI ? LI : null;
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1591` → after: `L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1591) · [Before (L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1591)

```diff
-             sequence: null !== VF && void 0 !== VF ? VF : this.takeSequence(FF.kind)
+             sequence: null !== XI && void 0 !== XI ? XI : this.takeSequence(II.kind)
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1602` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1602) · [Before (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1602)

```diff
-         const yF = null !== (LF = this.nextSequence.get(FF)) && void 0 !== LF ? LF : 0;
+         const eI = null !== (LI = this.nextSequence.get(II)) && void 0 !== LI ? LI : 0;
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1640` → after: `L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1640) · [Before (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1640)

```diff
-             this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= FF.bytes.byteLength, "uploaded" !== LF.type ? (this.callbacks.onDropped(FF, LF.reason, FF.sequence), this.segmentBroken(FF), "refused" !== LF.type || this.stopped || "telemetry" !== FF.kind || (console. … [truncated]
+             this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= II.bytes.byteLength, "uploaded" !== LI.type ? (this.callbacks.onDropped(II, LI.reason, II.sequence), this.segmentBroken(II), "refused" !== LI.type || this.stopped || "telemetry" !== II.kind || (console. … [truncated]
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1657` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1657) · [Before (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1657)

```diff
-                 throw new Error(`rejected for now: ${yF.reason}`)
+                 throw new Error(`rejected for now: ${eI.reason}`)
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1664` → after: `L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1664) · [Before (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1664)

```diff
-               if (EF instanceof dF.b && null !== EF.status && EF.status < 500 && !IL.has(EF.status) && (null === EF.storageCode || !DL.has(EF.storageCode))) return console.warn(`Session replay ${FF.kind} segment ${FF.sequence} refused by storage:`, EF), {
+               if (AI instanceof oI.b && null !== AI.status && AI.status < 500 && !OL.has(AI.status) && (null === AI.storageCode || !ML.has(AI.storageCode))) return console.warn(`Session replay ${II.kind} segment ${II.sequence} refused by storage:`, AI), {
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1675-L1676` → after: `L1675-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1675-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1675-L1676) · [Before (L1675-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1675-L1676)

```diff
-               UF = void 0 === FF.part ? "" : ` part ${FF.part.index}`;
-             if (console.warn(`Session replay ${FF.kind} segment ${FF.sequence}${UF} upload failed:`, EF), EF instanceof dF.b && (403 === EF.status && (LF = null, void 0 !== FF.part && this.targets.expire(FF.kind, FF.sequence, FF.part.index)), ++yF >= this.options.maxAttempts)) re … [truncated]
+               aI = void 0 === II.part ? "" : ` part ${II.part.index}`;
+             if (console.warn(`Session replay ${II.kind} segment ${II.sequence}${aI} upload failed:`, AI), AI instanceof oI.b && (403 === AI.status && (LI = null, void 0 !== II.part && this.targets.expire(II.kind, II.sequence, II.part.index)), ++eI >= this.options.maxAttempts)) re … [truncated]
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1694` → after: `L1694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1694) · [Before (L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1694)

```diff
-           return "rejected" in yF ? yF : {
+           return "rejected" in eI ? eI : {
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1717` → after: `L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1717) · [Before (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1717)

```diff
-         return "rejected" in VF ? VF : {
+         return "rejected" in XI ? XI : {
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1835` → after: `L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1835) · [Before (L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1835)

```diff
-           }, null !== (EF = FF.completeUntilIndex) && void 0 !== EF ? EF : 0)
+           }, null !== (AI = II.completeUntilIndex) && void 0 !== AI ? AI : 0)
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1863-L1865` → after: `L1863-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1863-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1863-L1865) · [Before (L1863-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1863-L1865)

```diff
-     var mL = yF(7270),
-       hL = yF(7262),
-       zL = yF(7237);
+     var QL = eI(7138),
+       iL = eI(7128),
+       VL = eI(7106);
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1869` → after: `L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1869) · [Before (L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1869)

```diff
-       maxBytes: (oL = 64, sL = fF.i, 9 + oL * KL(sL))
+       maxBytes: (xL = 64, YL = sI.j, 9 + xL * ZL(YL))
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1884` → after: `L1884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1884) · [Before (L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1884)

```diff
-             void 0 === FF.noVideo ? this.attachToCanvas(FF) : (0, hL.p)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = FF.noVideo, this.setVideoStatus("unsupported", null))
+             void 0 === II.noVideo ? this.attachToCanvas(II) : (0, iL.q)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = II.noVideo, this.setVideoStatus("unsupported", null))
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1916` → after: `L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1916) · [Before (L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1916)

```diff
-           console.warn(`Session replay couldn't start its ${EF}; recording DOM and events without it.`, VF), this.videoUnavailable(`${EF} couldn't start: ${VF instanceof Error?VF.message:String(VF)}`)
+           console.warn(`Session replay couldn't start its ${AI}; recording DOM and events without it.`, XI), this.videoUnavailable(`${AI} couldn't start: ${XI instanceof Error?XI.message:String(XI)}`)
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1922` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1922) · [Before (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1922)

```diff
-           ZF = (0, fF.l)(LF),
+           KI = (0, sI.n)(LI),
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1930` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1930) · [Before (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1930)

```diff
-         this.beginCapture(UF, HF), this.joiner = uF, this.deps.debug.joiner = null !== (yF = null === uF || void 0 === uF ? void 0 : uF.stats) && void 0 !== yF ? yF : null;
+         this.beginCapture(aI, GI), this.joiner = fI, this.deps.debug.joiner = null !== (eI = null === fI || void 0 === fI ? void 0 : fI.stats) && void 0 !== eI ? eI : null;
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1932` → after: `L1932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1932) · [Before (L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1932)

```diff
-           rF = (0, zF.e)();
+           yI = (0, VI.d)();
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1946` → after: `L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1946) · [Before (L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1946)

```diff
-           journalRecordingId: null !== (EF = null === (VF = this.deps.journal) || void 0 === VF ? void 0 : VF.recordingId) && void 0 !== EF ? EF : null
+           journalRecordingId: null !== (AI = null === (XI = this.deps.journal) || void 0 === XI ? void 0 : XI.recordingId) && void 0 !== AI ? AI : null
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1994` → after: `L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1994) · [Before (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1994)

```diff
-           console.error("Session replay video worker error.", LF.message), this.worker === FF && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${LF.message||"it didn't load"}`))
+           console.error("Session replay video worker error.", LI.message), this.worker === II && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${LI.message||"it didn't load"}`))
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2028` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2028) · [Before (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2028)

```diff
-               atMs: (0, XF.e)(),
+               atMs: (0, FI.c)(),
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2032` → after: `L2032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2032) · [Before (L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2032)

```diff
-             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${FF.level} (${FF.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
+             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${II.level} (${II.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2043` → after: `L2043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2043) · [Before (L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2043)

```diff
-         (0, hL.p)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = LF, "stopped_error" === FF && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(FF, LF))
+         (0, iL.q)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = LI, "stopped_error" === II && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(II, LI))
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2046` → after: `L2046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2046) · [Before (L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2046)

```diff
-         this.videoStatus = FF, (0, hL.p)(FF) || (0, mL.i)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, zL.m)(FF, LF)
+         this.videoStatus = II, (0, iL.q)(II) || (0, QL.m)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, VL.n)(II, LI)
```
