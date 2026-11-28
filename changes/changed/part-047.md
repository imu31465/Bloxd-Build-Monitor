# Changed — Bundle Modifications Report (Part 047 / 155)

- **Updated at**: `2026-11-29T03:52 JST`
- **Part**: `47 / 155` (**416** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 046](part-046.md) · [Part 048 →](part-048.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/237.js` (2ftl9.b431fc5e → 75ii39.2d2d305d · continued)

- **File**: `bundles/bloxd.io/chunks/js/237.js` (483 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3)

#### 113. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2345-L2347` → after: `L2345-L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2345-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2345-L2347) · [Before (L2345-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2345-L2347)

```diff
-           (0, dt.q)(Ct) ? (Vt = Ct.colourPrimaries, It = Ct.transferCharacteristics, Tt = Ct.matrixCoefficients, ot = Ct.videoFullRangeFlag) : (Vt = Kt?.primaries ? qt.g[Kt.primaries] : 1, It = Kt?.transfer ? qt.s[Kt.transfer] : 1, Tt = Kt?.matrix ? qt.n[Kt.matrix] : 1, ot = Kt?. … [truncated]
-           let rt = `av01.${jt}.${bt}${Wt}.${Dt}`;
-           return rt += `.${Qt}.${Jt.toString().padStart(3,"0")}`, rt += `.${Vt.toString().padStart(2,"0")}`, rt += `.${It.toString().padStart(2,"0")}`, rt += `.${Tt.toString().padStart(2,"0")}`, rt += `.${ot}`, rt.endsWith(nt) && (rt = rt.slice(0, -17)), rt
+           (0, eJ.r)(FJ) ? (hJ = FJ.colourPrimaries, RJ = FJ.transferCharacteristics, CJ = FJ.matrixCoefficients, gJ = FJ.videoFullRangeFlag) : (hJ = nJ?.primaries ? sJ.f[nJ.primaries] : 1, RJ = nJ?.transfer ? sJ.x[nJ.transfer] : 1, CJ = nJ?.matrix ? sJ.p[nJ.matrix] : 1, gJ = nJ?. … [truncated]
+           let pJ = `av01.${ZJ}.${cJ}${WJ}.${PJ}`;
+           return pJ += `.${xJ}.${iJ.toString().padStart(3,"0")}`, pJ += `.${hJ.toString().padStart(2,"0")}`, pJ += `.${RJ.toString().padStart(2,"0")}`, pJ += `.${CJ.toString().padStart(2,"0")}`, pJ += `.${gJ}`, pJ.endsWith(tJ) && (pJ = pJ.slice(0, -17)), pJ
```

#### 114. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2350` → after: `L2350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2350) · [Before (L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2350)

```diff
-         throw null !== jt && (0, qt.G)(jt), new TypeError(`Unhandled codec '${jt}'.`)
+         throw null !== ZJ && (0, sJ.H)(ZJ), new TypeError(`Unhandled codec '${ZJ}'.`)
```

#### 115. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2362` → after: `L2362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2362) · [Before (L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2362)

```diff
-         throw new TypeError(`Unhandled codec '${tt}'.`)
+         throw new TypeError(`Unhandled codec '${JJ}'.`)
```

#### 116. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2367` → after: `L2367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2367) · [Before (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2367)

```diff
-         if ((0, qt.H)(Wt.includes(tt)), "ulaw" === tt) return {
+         if ((0, sJ.L)(WJ.includes(JJ)), "ulaw" === JJ) return {
```

#### 117. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2381` → after: `L2381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2381) · [Before (L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2381)

```diff
-         (0, qt.H)(jt), bt = "u" === jt[1] ? "unsigned" : "s" === jt[1] ? "signed" : "float";
+         (0, sJ.L)(ZJ), cJ = "u" === ZJ[1] ? "unsigned" : "s" === ZJ[1] ? "signed" : "float";
```

#### 118. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2389` → after: `L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2389) · [Before (L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2389)

```diff
-       St = tt => tt.startsWith("avc1") || tt.startsWith("avc3") ? "avc" : tt.startsWith("hev1") || tt.startsWith("hvc1") ? "hevc" : "vp8" === tt ? "vp8" : tt.startsWith("vp09") ? "vp9" : tt.startsWith("av01") ? "av1" : ot.includes(tt) ? "prores" : "mp3" === tt || "mp4a.69" === tt … [truncated]
+       aJ = JJ => JJ.startsWith("avc1") || JJ.startsWith("avc3") ? "avc" : JJ.startsWith("hev1") || JJ.startsWith("hvc1") ? "hevc" : "vp8" === JJ ? "vp8" : JJ.startsWith("vp09") ? "vp9" : JJ.startsWith("av01") ? "av1" : gJ.includes(JJ) ? "prores" : "mp3" === JJ || "mp4a.69" === JJ … [truncated]
```

#### 119. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2425` → after: `L2425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2425) · [Before (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2425)

```diff
-         if (void 0 !== tt.decoderConfig.description && !(0, qt.ob)(tt.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
+         if (void 0 !== JJ.decoderConfig.description && !(0, sJ.Cb)(JJ.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
```

#### 120. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2431-L2436` → after: `L2431-L2436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2431-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2431-L2436) · [Before (L2431-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2431-L2436)

```diff
-           const bt = Object.keys(qt.g);
-           if (null != jt.primaries && !bt.includes(jt.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${bt.join(", ")}.`);
-           const dt = Object.keys(qt.s);
-           if (null != jt.transfer && !dt.includes(jt.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${dt.join(", ")}.`);
-           const Kt = Object.keys(qt.n);
-           if (null != jt.matrix && !Kt.includes(jt.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Kt.join(", ")}.`);
+           const cJ = Object.keys(sJ.f);
+           if (null != ZJ.primaries && !cJ.includes(ZJ.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${cJ.join(", ")}.`);
+           const eJ = Object.keys(sJ.x);
+           if (null != ZJ.transfer && !eJ.includes(ZJ.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${eJ.join(", ")}.`);
+           const nJ = Object.keys(sJ.p);
+           if (null != ZJ.matrix && !nJ.includes(ZJ.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${nJ.join(", ")}.`);
```

#### 121. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2449-L2450` → after: `L2449-L2450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2449-L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2449-L2450) · [Before (L2449-L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2449-L2450)

```diff
-         } else if (ot.some((jt => tt.decoderConfig.codec.startsWith(jt))) && !ot.some((jt => tt.decoderConfig.codec === jt))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${ot.join(", … [truncated]
-         if (null !== jt && St(tt.decoderConfig.codec) !== jt) throw new TypeError(`Video chunk metadata decoder configuration codec string '${tt.decoderConfig.codec}' does not fit to the track codec '${jt}'.`)
+         } else if (gJ.some((ZJ => JJ.decoderConfig.codec.startsWith(ZJ))) && !gJ.some((ZJ => JJ.decoderConfig.codec === ZJ))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${gJ.join(", … [truncated]
+         if (null !== ZJ && aJ(JJ.decoderConfig.codec) !== ZJ) throw new TypeError(`Video chunk metadata decoder configuration codec string '${JJ.decoderConfig.codec}' does not fit to the track codec '${ZJ}'.`)
```

#### 122. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2462` → after: `L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2462) · [Before (L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2462)

```diff
-         if (void 0 !== tt.decoderConfig.description && !(0, qt.ob)(tt.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
+         if (void 0 !== JJ.decoderConfig.description && !(0, sJ.Cb)(JJ.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
```

#### 123. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2482-L2484` → after: `L2482-L2484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2482-L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2482-L2484) · [Before (L2482-L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2482-L2484)

```diff
-           if (!rt.includes(tt.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${rt.join(", ")}.`)
-         } else if ((tt.decoderConfig.codec.startsWith("pcm") || tt.decoderConfig.codec.startsWith("ulaw") || tt.decoderConfig.codec.startsWith("alaw")) && !Wt.includes(tt.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM mu … [truncated]
-         if (null !== jt && St(tt.decoderConfig.codec) !== jt) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${tt.decoderConfig.codec}' does not fit to the track codec '${jt}'.`)
+           if (!pJ.includes(JJ.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${pJ.join(", ")}.`)
+         } else if ((JJ.decoderConfig.codec.startsWith("pcm") || JJ.decoderConfig.codec.startsWith("ulaw") || JJ.decoderConfig.codec.startsWith("alaw")) && !WJ.includes(JJ.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM mu … [truncated]
+         if (null !== ZJ && aJ(JJ.decoderConfig.codec) !== ZJ) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${JJ.decoderConfig.codec}' does not fit to the track codec '${ZJ}'.`)
```

#### 124. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2494` → after: `L2494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2494) · [Before (L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2494)

```diff
-   41446: (tt, jt, bt) => {
+   41604: (JJ, ZJ, cJ) => {
```

#### 125. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2498-L2500` → after: `L2497-L2499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2497-L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2497-L2499) · [Before (L2498-L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2498-L2500)

```diff
-       i: () => rt,
-       l: () => Qt,
-       m: () => it,
+       h: () => hJ,
+       k: () => pJ,
+       o: () => xJ,
```

#### 126. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2502` → after: `L2501-L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2501-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2501-L2502) · [Before (L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2502)

```diff
-       r: () => Wt
+       t: () => FJ,
+       x: () => WJ
```

#### 127. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2504-L2506` → after: `L2504-L2506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2504-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2504-L2506) · [Before (L2504-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2504-L2506)

```diff
-     var dt = bt(41393),
-       qt = bt(41372),
-       Kt = bt(41449);
+     var eJ = cJ(41549),
+       sJ = cJ(41520),
+       nJ = cJ(41610);
```

#### 128. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2510` → after: `L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2510) · [Before (L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2510)

```diff
-         if (!dt.o.includes(tt.codec)) throw new TypeError(`Invalid video codec '${tt.codec}'. Must be one of: ${dt.o.join(", ")}.`);
+         if (!eJ.t.includes(JJ.codec)) throw new TypeError(`Invalid video codec '${JJ.codec}'. Must be one of: ${eJ.t.join(", ")}.`);
```

#### 129. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2527` → after: `L2527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2527) · [Before (L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2527)

```diff
-           if (void 0 !== tt.transform.crop && (0, Kt.p)(tt.transform.crop, "config.transform."), void 0 !== tt.transform.process && "function" !== typeof tt.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
+           if (void 0 !== JJ.transform.crop && (0, nJ.m)(JJ.transform.crop, "config.transform."), void 0 !== JJ.transform.process && "function" !== typeof JJ.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
```

#### 130. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2543` → after: `L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2543) · [Before (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2543)

```diff
-         if (void 0 !== jt.fullCodecString && (0, dt.M)(jt.fullCodecString) !== tt) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${tt}).`);
+         if (void 0 !== ZJ.fullCodecString && (0, eJ.U)(ZJ.fullCodecString) !== JJ) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${JJ}).`);
```

#### 131. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2552` → after: `L2552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2552) · [Before (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2552)

```diff
-             codec: tt.fullCodecString ?? (0, dt.y)(tt.codec, tt.width, tt.height, qt, "keep" === tt.alpha),
+             codec: JJ.fullCodecString ?? (0, eJ.C)(JJ.codec, JJ.width, JJ.height, sJ, "keep" === JJ.alpha),
```

#### 132. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2565` → after: `L2565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2565) · [Before (L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2565)

```diff
-             ...(0, dt.K)(tt.codec)
+             ...(0, eJ.S)(JJ.codec)
```

#### 133. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2574` → after: `L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2574) · [Before (L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2574)

```diff
-         }), (0, qt.H)(Wt.length > 0), Wt
+         }), (0, sJ.L)(WJ.length > 0), WJ
```

#### 134. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2578` → after: `L2578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2578) · [Before (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2578)

```diff
-         if (!dt.d.includes(tt.codec)) throw new TypeError(`Invalid audio codec '${tt.codec}'. Must be one of: ${dt.d.join(", ")}.`);
+         if (!eJ.c.includes(JJ.codec)) throw new TypeError(`Invalid audio codec '${JJ.codec}'. Must be one of: ${eJ.c.join(", ")}.`);
```

#### 135. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2580` → after: `L2580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2580) · [Before (L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2580)

```diff
-         if (void 0 === tt.quality && void 0 === jt && !dt.j.includes(tt.codec) && "flac" !== tt.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
+         if (void 0 === JJ.quality && void 0 === ZJ && !eJ.o.includes(JJ.codec) && "flac" !== JJ.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
```

#### 136. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2601` → after: `L2601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2601) · [Before (L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2601)

```diff
-         if (void 0 !== jt.fullCodecString && (0, dt.M)(jt.fullCodecString) !== tt) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${tt}).`)
+         if (void 0 !== ZJ.fullCodecString && (0, eJ.U)(ZJ.fullCodecString) !== JJ) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${JJ}).`)
```

#### 137. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2606` → after: `L2606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2606) · [Before (L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2606)

```diff
-           codec: tt.fullCodecString ?? (0, dt.w)(tt.codec, tt.numberOfChannels, tt.sampleRate),
+           codec: JJ.fullCodecString ?? (0, eJ.y)(JJ.codec, JJ.numberOfChannels, JJ.sampleRate),
```

#### 138. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2611` → after: `L2611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2611) · [Before (L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2611)

```diff
-           ...(0, dt.I)(tt.codec)
+           ...(0, eJ.O)(JJ.codec)
```

#### 139. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2641` → after: `L2641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2641) · [Before (L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2641)

```diff
-               if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${tt}'; must be between ${Kt.min} and ${Kt.max}.`)
+               if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${JJ}'; must be between ${nJ.min} and ${nJ.max}.`)
```

#### 140. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2643-L2644` → after: `L2643-L2644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2643-L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2643-L2644) · [Before (L2643-L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2643-L2644)

```diff
-           else if (void 0 === this._bitrate) throw new Error(`Codec '${tt}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
-         } else void 0 === this._bitrate && Kt && !this._preferBitrate && ((0, qt.H)(void 0 !== this._quality), Dt = (0, qt.R)(Math.round((0, qt.Yb)(Kt.worst, Kt.best, this._quality)), Kt.min, Kt.max));
+           else if (void 0 === this._bitrate) throw new Error(`Codec '${JJ}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
+         } else void 0 === this._bitrate && nJ && !this._preferBitrate && ((0, sJ.L)(void 0 !== this._quality), PJ = (0, sJ.Y)(Math.round((0, sJ.pc)(nJ.worst, nJ.best, this._quality)), nJ.min, nJ.max));
```

#### 141. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2648` → after: `L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2648) · [Before (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2648)

```diff
-           void 0 === dt && ((0, qt.H)(null !== Dt && Kt), dt = (0, qt.R)((Dt - Kt.worst) / (Kt.best - Kt.worst), 0, 1)), Wt = ot(tt, jt, bt, nt(dt))
+           void 0 === eJ && ((0, sJ.L)(null !== PJ && nJ), eJ = (0, sJ.Y)((PJ - nJ.worst) / (nJ.best - nJ.worst), 0, 1)), WJ = gJ(JJ, ZJ, cJ, tJ(eJ))
```

#### 142. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2657` → after: `L2657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2657) · [Before (L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2657)

```diff
-         return void 0 !== this._bitrate ? this._bitrate : ((0, qt.H)(void 0 !== this._quality), ot(tt, jt, bt, nt(this._quality)))
+         return void 0 !== this._bitrate ? this._bitrate : ((0, sJ.L)(void 0 !== this._quality), gJ(JJ, ZJ, cJ, tJ(this._quality)))
```

#### 143. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2660` → after: `L2660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2660) · [Before (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2660)

```diff
-         if (dt.j.includes(tt) || "flac" === tt) return;
+         if (eJ.o.includes(JJ) || "flac" === JJ) return;
```

#### 144. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2673` → after: `L2673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2673) · [Before (L2673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2673)

```diff
-         if (!bt) throw new Error(`Unhandled codec: ${tt}`);
+         if (!cJ) throw new Error(`Unhandled codec: ${JJ}`);
```

#### 145. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2676` → after: `L2676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2676) · [Before (L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2676)

```diff
-           qt = [96e3, 128e3, 16e4, 192e3].reduce(((tt, jt) => Math.abs(jt - qt) < Math.abs(tt - qt) ? jt : tt))
+           sJ = [96e3, 128e3, 16e4, 192e3].reduce(((JJ, ZJ) => Math.abs(ZJ - sJ) < Math.abs(JJ - sJ) ? ZJ : JJ))
```

#### 146. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2679` → after: `L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2679) · [Before (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2679)

```diff
-           qt = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((tt, jt) => Math.abs(jt - qt) < Math.abs(tt - qt) ? jt : tt))
+           sJ = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((JJ, ZJ) => Math.abs(ZJ - sJ) < Math.abs(JJ - sJ) ? ZJ : JJ))
```

#### 147. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2747-L2748` → after: `L2747-L2748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2747-L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2747-L2748) · [Before (L2747-L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2747-L2748)

```diff
-       } : void(0, qt.H)(!1),
-       it = (tt, jt) => void 0 !== tt ? tt : void 0 !== jt ? jt instanceof pt ? jt : new pt({
+       } : void(0, sJ.L)(!1),
+       qJ = (JJ, ZJ) => void 0 !== JJ ? JJ : void 0 !== ZJ ? ZJ instanceof SJ ? ZJ : new SJ({
```

#### 148. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2752` → after: `L2752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2752) · [Before (L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2752)

```diff
-   41406: (tt, jt, bt) => {
+   41562: (JJ, ZJ, cJ) => {
```

#### 149. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2754` → after: `L2754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2754) · [Before (L2754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2754)

```diff
-       d: () => Kt
+       e: () => nJ
```

#### 150. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2756` → after: `L2756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2756) · [Before (L2756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2756)

```diff
-     var dt, qt = bt(41372);
+     var eJ, sJ = cJ(41520);
```

#### 151. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2770` → after: `L2770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2770) · [Before (L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2770)

```diff
-         return Kt._emitterInstance ??= new qt.k
+         return nJ._emitterInstance ??= new sJ.j
```

#### 152. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2790` → after: `L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2790) · [Before (L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2790)

```diff
-   41457: (tt, jt, bt) => {
+   41617: (JJ, ZJ, cJ) => {
```

#### 153. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2792-L2793` → after: `L2792-L2793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2792-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2792-L2793) · [Before (L2792-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2792-L2793)

```diff
-       d: () => Ct,
-       f: () => Jt,
+       e: () => FJ,
+       h: () => iJ,
```

#### 154. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2795-L2796` → after: `L2795-L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2795-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2795-L2796) · [Before (L2795-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2795-L2796)

```diff
-       k: () => Vt,
-       o: () => Wt
+       l: () => hJ,
+       p: () => WJ
```

#### 155. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2798-L2803` → after: `L2798-L2803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2798-L2803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2798-L2803) · [Before (L2798-L2803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2798-L2803)

```diff
-     bt(41381);
-     var dt = bt(41393);
-     bt(41372), bt(41419);
-     var qt = bt(41439);
-     bt(41449), bt(41446);
-     bt(41401), bt(41406), "function" === typeof SuppressedError && SuppressedError;
+     cJ(41535);
+     var eJ = cJ(41549);
+     cJ(41520), cJ(41573);
+     var sJ = cJ(41595);
+     cJ(41610), cJ(41604);
+     cJ(41556), cJ(41562), "function" === typeof SuppressedError && SuppressedError;
```

#### 156. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2834` → after: `L2834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2834) · [Before (L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2834)

```diff
-         if (super(), !dt.o.includes(tt)) throw new TypeError(`Invalid video codec '${tt}'. Must be one of: ${dt.o.join(", ")}.`);
+         if (super(), !eJ.t.includes(JJ)) throw new TypeError(`Invalid video codec '${JJ}'. Must be one of: ${eJ.t.join(", ")}.`);
```

#### 157. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2846` → after: `L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2846) · [Before (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2846)

```diff
-         if (!(tt instanceof qt.b)) throw new TypeError("packet must be an EncodedPacket.");
+         if (!(JJ instanceof sJ.c)) throw new TypeError("packet must be an EncodedPacket.");
```

#### 158. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2854` → after: `L2854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2854) · [Before (L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2854)

```diff
-         if (super(), !dt.d.includes(tt)) throw new TypeError(`Invalid audio codec '${tt}'. Must be one of: ${dt.d.join(", ")}.`);
+         if (super(), !eJ.c.includes(JJ)) throw new TypeError(`Invalid audio codec '${JJ}'. Must be one of: ${eJ.c.join(", ")}.`);
```

#### 159. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2863` → after: `L2863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2863) · [Before (L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2863)

```diff
-         if (!(tt instanceof qt.b)) throw new TypeError("packet must be an EncodedPacket.");
+         if (!(JJ instanceof sJ.c)) throw new TypeError("packet must be an EncodedPacket.");
```

#### 160. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2871` → after: `L2871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2871) · [Before (L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2871)

```diff
-         if (super(), !dt.l.includes(tt)) throw new TypeError(`Invalid subtitle codec '${tt}'. Must be one of: ${dt.l.join(", ")}.`);
+         if (super(), !eJ.r.includes(JJ)) throw new TypeError(`Invalid subtitle codec '${JJ}'. Must be one of: ${eJ.r.join(", ")}.`);
```

#### 161. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2876` → after: `L2876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2876) · [Before (L2876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2876)

```diff
-   41376: (tt, jt, bt) => {
+   41526: (JJ, ZJ, cJ) => {
```

#### 162. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2878` → after: `L2878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2878) · [Before (L2878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2878)

```diff
-       d: () => Kt,
+       c: () => nJ,
```

#### 163. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2880` → after: `L2880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2880) · [Before (L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2880)

```diff
-       k: () => qt,
+       h: () => sJ,
```

#### 164. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2882-L2883` → after: `L2882-L2883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2882-L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2882-L2883) · [Before (L2882-L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2882-L2883)

```diff
-       o: () => Wt,
-       r: () => Ct
+       p: () => WJ,
+       s: () => FJ
```

#### 165. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2885` → after: `L2885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2885) · [Before (L2885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2885)

```diff
-     var dt = bt(41372);
+     var eJ = cJ(41520);
```

#### 166. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2928` → after: `L2928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2928) · [Before (L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2928)

```diff
-             if (null !== jt && "string" !== typeof jt && (!Array.isArray(jt) || !jt.every((tt => "string" === typeof tt))) && !(jt instanceof Uint8Array) && !(jt instanceof qt) && !(jt instanceof Kt) && !(0, dt.Hb)(jt)) throw new TypeError("Each value in tags.raw must be a string … [truncated]
+             if (null !== ZJ && "string" !== typeof ZJ && (!Array.isArray(ZJ) || !ZJ.every((JJ => "string" === typeof JJ))) && !(ZJ instanceof Uint8Array) && !(ZJ instanceof sJ) && !(ZJ instanceof nJ) && !(0, eJ.Tb)(ZJ)) throw new TypeError("Each value in tags.raw must be a string … [truncated]
```

#### 167. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2952` → after: `L2952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2952) · [Before (L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2952)

```diff
-   41372: (tt, jt, bt) => {
+   41520: (JJ, ZJ, cJ) => {
```

#### 168. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2957-L2962` → after: `L2957-L2961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2957-L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2957-L2961) · [Before (L2957-L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2957-L2962)

```diff
-       $: () => Wj,
-       A: () => ft,
-       Ab: () => it,
-       B: () => Oj,
-       Bc: () => It,
-       Dc: () => xj,
+       C: () => HZ,
+       Cb: () => kJ,
+       Cc: () => LZ,
+       Db: () => SZ,
+       E: () => EZ,
```

#### 169. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2964-L2965` → after: `L2963-L2965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2963-L2965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2963-L2965) · [Before (L2964-L2965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2964-L2965)

```diff
-       F: () => vj,
-       G: () => ut,
+       Ec: () => ZZ,
+       Fb: () => iZ,
+       Gc: () => OJ,
```

#### 170. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2971-L2972` → after: `L2968-L2970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2968-L2970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2968-L2970) · [Before (L2971-L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2971-L2972)

```diff
-       J: () => zj,
-       Kb: () => oj,
+       Jb: () => eZ,
+       Jc: () => IJ,
+       Kc: () => YJ,
```

#### 171. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2974-L2976` → after: `L2972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2972) · [Before (L2974-L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2974-L2976)

```diff
-       Mb: () => rt,
-       Mc: () => Xt,
-       N: () => Qt,
+       Nb: () => vJ,
```

#### 172. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2983-L2986` → after: `L2981-L2982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2981-L2982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2981-L2982) · [Before (L2983-L2986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2983-L2986)

```diff
-       Tc: () => Pj,
-       U: () => hj,
-       Ub: () => ij,
-       Uc: () => Yt,
+       Sc: () => RJ,
+       Tb: () => NZ,
```

#### 173. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2988-L2991` → after: `L2984-L2986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2984-L2986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2984-L2986) · [Before (L2988-L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2988-L2991)

```diff
-       W: () => mt,
-       X: () => nt,
-       Xb: () => ot,
-       Yb: () => Lt,
+       Vb: () => gZ,
+       Wc: () => YZ,
+       Y: () => rJ,
```

#### 174. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2993-L2997` → after: `L2988-L2995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2988-L2995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2988-L2995) · [Before (L2993-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L2993-L2997)

```diff
-       ac: () => Ij,
-       ad: () => lj,
-       bb: () => Ct,
-       cc: () => kt,
-       d: () => Ut,
+       Z: () => uZ,
+       Zb: () => pJ,
+       Zc: () => BJ,
+       ab: () => pZ,
+       bc: () => xZ,
+       bd: () => yJ,
+       c: () => dJ,
+       cd: () => aZ,
```

#### 175. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3002` → after: `L2998-L2999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2998-L2999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L2998-L2999) · [Before (L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3002)

```diff
-       g: () => Ht,
+       f: () => zJ,
+       fc: () => bZ,
```

#### 176. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3006` → after: `L3002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3002) · [Before (L3006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3006)

```diff
-       hc: () => Bj,
+       hb: () => FJ,
```

#### 177. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3008` → after: `L3004-L3005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3004-L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3004-L3005) · [Before (L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3008)

```diff
-       jb: () => jj,
+       id: () => aJ,
+       j: () => lZ,
```

#### 178. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3011-L3013` → after: `L3008-L3010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3008-L3010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3008-L3010) · [Before (L3011-L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3011-L3013)

```diff
-       k: () => uj,
-       lc: () => Zt,
-       m: () => Dt,
+       kb: () => KJ,
+       mc: () => gJ,
+       md: () => AJ,
```

#### 179. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3016-L3017` → after: `L3013-L3014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3013-L3014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3013-L3014) · [Before (L3016-L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3016-L3017)

```diff
-       o: () => Kt,
-       ob: () => et,
+       nd: () => LJ,
+       p: () => VJ,
```

#### 180. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3019-L3024` → after: `L3016-L3022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3016-L3022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3016-L3022) · [Before (L3019-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3019-L3024)

```diff
-       qb: () => pj,
-       r: () => Kj,
-       rc: () => zt,
-       s: () => ct,
-       tb: () => Tj,
-       tc: () => xt,
+       pd: () => wZ,
+       qc: () => RZ,
+       rb: () => NJ,
+       rd: () => vZ,
+       sc: () => fJ,
+       t: () => nJ,
+       u: () => sZ,
```

#### 181. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3027-L3029` → after: `L3025-L3027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3025-L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3025-L3027) · [Before (L3027-L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3027-L3029)

```diff
-       vb: () => qj,
-       w: () => vt,
-       xc: () => At,
+       ud: () => OZ,
+       x: () => QJ,
+       y: () => EJ,
```

#### 182. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3031` → after: `L3029-L3031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3029-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3029-L3031) · [Before (L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3031)

```diff
-       yc: () => wt
+       yc: () => WJ,
+       yd: () => wJ,
+       z: () => XJ
```

#### 183. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3038` → after: `L3038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3038) · [Before (L3038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3038)

```diff
-         throw new Error(`Invalid rotation ${tt}.`)
+         throw new Error(`Invalid rotation ${JJ}.`)
```

#### 184. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3046` → after: `L3046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3046) · [Before (L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3046)

```diff
-         const [jt, bt] = tt, dt = Math.atan2(bt, Jt(tt) ? -jt : jt);
+         const [ZJ, cJ] = JJ, eJ = Math.atan2(cJ, iJ(JJ) ? -ZJ : ZJ);
```

#### 185. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3068` → after: `L3068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3068) · [Before (L3068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3068)

```diff
-         rotation: Wt(tt + (jt ? -bt : bt)),
+         rotation: WJ(JJ + (ZJ ? -cJ : cJ)),
```

#### 186. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3092-L3093` → after: `L3092-L3093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3092-L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3092-L3093) · [Before (L3092-L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3092-L3093)

```diff
-       Bt = tt => tt.constructor === Uint8Array ? tt : ArrayBuffer.isView(tt) ? new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength) : new Uint8Array(tt),
-       Yt = tt => tt.constructor === DataView ? tt : ArrayBuffer.isView(tt) ? new DataView(tt.buffer, tt.byteOffset, tt.byteLength) : new DataView(tt),
+       LJ = JJ => JJ.constructor === Uint8Array ? JJ : ArrayBuffer.isView(JJ) ? new Uint8Array(JJ.buffer, JJ.byteOffset, JJ.byteLength) : new Uint8Array(JJ),
+       AJ = JJ => JJ.constructor === DataView ? JJ : ArrayBuffer.isView(JJ) ? new DataView(JJ.buffer, JJ.byteOffset, JJ.byteLength) : new DataView(JJ),
```

#### 187. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3122` → after: `L3122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3122) · [Before (L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3122)

```diff
-             if ("utf-16be" !== jt) throw new RangeError(`The encoding label provided ('${tt}') is invalid.`);
+             if ("utf-16be" !== ZJ) throw new RangeError(`The encoding label provided ('${JJ}') is invalid.`);
```

#### 188. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3252` → after: `L3252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3252) · [Before (L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3252)

```diff
-         throw new Error(`Unexpected value: ${tt}`)
+         throw new Error(`Unexpected value: ${JJ}`)
```

#### 189. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3320` → after: `L3320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3320) · [Before (L3320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3320)

```diff
-     const Qj = () => null !== aj ? aj : aj = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
+     const xZ = () => null !== PZ ? PZ : PZ = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
```

#### 190. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3322` → after: `L3322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3322) · [Before (L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3322)

```diff
-     const Jj = () => null !== Cj ? Cj : Cj = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
+     const iZ = () => null !== FZ ? FZ : FZ = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
```

#### 191. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3324-L3325` → after: `L3324-L3325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3324-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3324-L3325) · [Before (L3324-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3324-L3325)

```diff
-     const pj = () => null !== Vj ? Vj : Vj = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
-     const Ij = tt => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${tt} is not available in this environment.` : `${tt} is not available in this environment; this may be because this page is running in an insecure context. Try serving your pa … [truncated]
+     const SZ = () => null !== hZ ? hZ : hZ = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
+     const RZ = JJ => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${JJ} is not available in this environment.` : `${JJ} is not available in this environment; this may be because this page is running in an insecure context. Try serving your pa … [truncated]
```

#### 192. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3329` → after: `L3329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3329) · [Before (L3329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3329)

```diff
-       rj = (tt, jt) => -1 !== tt ? tt : jt,
+       pZ = (JJ, ZJ) => -1 !== JJ ? JJ : ZJ,
```

#### 193. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3391` → after: `L3391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3391) · [Before (L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3391)

```diff
-             bt = -1 === qt ? tt + jt : tt.slice(0, qt) + jt
+             cJ = -1 === sJ ? JJ + ZJ : JJ.slice(0, sJ) + ZJ
```

#### 194. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3395` → after: `L3395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3395) · [Before (L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3395)

```diff
-           bt = -1 === dt ? jt : tt.slice(0, dt + 1) + jt
+           cJ = -1 === eJ ? ZJ : JJ.slice(0, eJ + 1) + ZJ
```

#### 195. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3440-L3444` → after: `L3440-L3444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3440-L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3440-L3444) · [Before (L3440-L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3440-L3444)

```diff
-         if ("object" !== typeof tt || !tt) throw new TypeError(`${jt} must be an object.`);
-         if (!Number.isInteger(tt.left) || tt.left < 0) throw new TypeError(`${jt}.left must be a non-negative integer.`);
-         if (!Number.isInteger(tt.top) || tt.top < 0) throw new TypeError(`${jt}.top must be a non-negative integer.`);
-         if (!Number.isInteger(tt.width) || tt.width < 0) throw new TypeError(`${jt}.width must be a non-negative integer.`);
-         if (!Number.isInteger(tt.height) || tt.height < 0) throw new TypeError(`${jt}.height must be a non-negative integer.`)
+         if ("object" !== typeof JJ || !JJ) throw new TypeError(`${ZJ} must be an object.`);
+         if (!Number.isInteger(JJ.left) || JJ.left < 0) throw new TypeError(`${ZJ}.left must be a non-negative integer.`);
+         if (!Number.isInteger(JJ.top) || JJ.top < 0) throw new TypeError(`${ZJ}.top must be a non-negative integer.`);
+         if (!Number.isInteger(JJ.width) || JJ.width < 0) throw new TypeError(`${ZJ}.width must be a non-negative integer.`);
+         if (!Number.isInteger(JJ.height) || JJ.height < 0) throw new TypeError(`${ZJ}.height must be a non-negative integer.`)
```

#### 196. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3490` → after: `L3490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3490) · [Before (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3490)

```diff
-         const tt = `(${Uj.toString()})();`,
+         const JJ = `(${dZ.toString()})();`,
```

#### 197. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3524` → after: `L3524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3524) · [Before (L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3524)

```diff
-       Pj = tt => Array.isArray(tt) ? tt : [tt];
+       KZ = JJ => Array.isArray(JJ) ? JJ : [JJ];
```

#### 198. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3532` → after: `L3532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3532) · [Before (L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3532)

```diff
-           qJ: jt,
+           bh: ZJ,
```

#### 199. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3545` → after: `L3545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3545) · [Before (L3545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3545)

```diff
-               Dt.qJ(qt)
+               PJ.bh(sJ)
```

#### 200. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3555` → after: `L3555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3555) · [Before (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3555)

```diff
-   41379: (tt, jt, bt) => {
+   41533: (JJ, ZJ, cJ) => {
```

#### 201. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3559-L3561` → after: `L3561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3561) · [Before (L3559-L3561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3559-L3561)

```diff
-       j: () => Ub,
-       k: () => mb,
-       m: () => Zb
+       k: () => Oc
```

#### 202. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3563-L3564` → after: `L3563-L3564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3563-L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3563-L3564) · [Before (L3563-L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3563-L3564)

```diff
-     var dt = bt(41381),
-       qt = bt(41393);
+     var eJ = cJ(41535),
+       sJ = cJ(41549);
```

#### 203. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3569-L3570` → after: `L3569-L3570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3569-L3570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3569-L3570) · [Before (L3569-L3570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3569-L3570)

```diff
-     var Wt = bt(41406),
-       Dt = bt(41372);
+     var WJ = cJ(41562),
+       PJ = cJ(41520);
```

#### 204. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3576` → after: `L3576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3576) · [Before (L3576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3576)

```diff
-         return new Qt(tt, (0, Dt.Uc)(tt), 0, 0, tt.length)
+         return new xJ(JJ, (0, PJ.md)(JJ), 0, 0, JJ.length)
```

#### 205. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3600` → after: `L3600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3600) · [Before (L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3600)

```diff
-         if (tt.filePos < tt.start || tt.filePos + jt > tt.end) throw new RangeError(`Tried reading [${tt.filePos}, ${tt.filePos+jt}), but slice is [${tt.start}, ${tt.end}). This is likely an internal error, please report it alongside the file that caused it.`)
+         if (JJ.filePos < JJ.start || JJ.filePos + ZJ > JJ.end) throw new RangeError(`Tried reading [${JJ.filePos}, ${JJ.filePos+ZJ}), but slice is [${JJ.start}, ${JJ.end}). This is likely an internal error, please report it alongside the file that caused it.`)
```

#### 206. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3614` → after: `L3614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3614) · [Before (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3614)

```diff
-     var It = bt(41376);
+     var RJ = cJ(41526);
```

#### 207. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3617` → after: `L3617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3617) · [Before (L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3617)

```diff
-         this.mutex = new Dt.d, this.trackTimestampInfo = new WeakMap, this.output = tt
+         this.mutex = new PJ.c, this.trackTimestampInfo = new WeakMap, this.output = JJ
```

#### 208. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3623` → after: `L3623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3623) · [Before (L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3623)

```diff
-           if (bt && (dt.maxTimestampBeforeLastKeyPacket = dt.maxTimestamp), null !== dt.maxTimestampBeforeLastKeyPacket && jt < dt.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a ke … [truncated]
+           if (cJ && (eJ.maxTimestampBeforeLastKeyPacket = eJ.maxTimestamp), null !== eJ.maxTimestampBeforeLastKeyPacket && ZJ < eJ.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a ke … [truncated]
```

#### 209. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3634-L3637` → after: `L3634-L3637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3634-L3637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3634-L3637) · [Before (L3634-L3637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3634-L3637)

```diff
-     var nt = bt(41401),
-       ot = bt(41387);
-     var rt = bt(41419),
-       it = bt(41412);
+     var tJ = cJ(41556),
+       gJ = cJ(41542);
+     var pJ = cJ(41573),
+       qJ = cJ(41564);
```

#### 210. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3671` → after: `L3671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3671) · [Before (L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3671)

```diff
-         (0, Dt.H)(void 0 !== jt);
+         (0, PJ.L)(void 0 !== ZJ);
```

#### 211. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3734-L3736` → after: `L3734-L3736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3734-L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3734-L3736) · [Before (L3734-L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3734-L3736)

```diff
-           qt = !(0, Dt.Mb)(tt) || !(0, Dt.Mb)(bt),
-           Kt = qt ? Mt : Ot;
-         return ht("mvhd", +qt, 0, [Kt(tt), Kt(tt), Ot(Jb), Kt(bt), st(1), ct(1), Array(10).fill(0), Gt(Dt.m), Array(24).fill(0), Ot(dt)])
+           sJ = !(0, PJ.Zb)(JJ) || !(0, PJ.Zb)(cJ),
+           nJ = sJ ? vJ : HJ;
+         return uJ("mvhd", +sJ, 0, [nJ(JJ), nJ(JJ), HJ(ic), nJ(cJ), VJ(1), QJ(1), Array(10).fill(0), MJ(PJ.n), Array(24).fill(0), HJ(eJ)])
```

#### 212. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3741` → after: `L3741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3741) · [Before (L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3741)

```diff
-         return xt("trak", void 0, [Ft(tt, jt), dt ? yt(tt) : null, Lt(tt, jt), void 0 !== bt.name ? xt("udta", void 0, [xt("name", [...Dt.Qc.encode(bt.name)])]) : null])
+         return YJ("trak", void 0, [BJ(JJ, ZJ), eJ ? rJ(JJ) : null, mJ(JJ, ZJ), void 0 !== cJ.name ? YJ("udta", void 0, [YJ("name", [...PJ.id.encode(cJ.name)])]) : null])
```

#### 213. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3745-L3746` → after: `L3745-L3746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3745-L3746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3745-L3746) · [Before (L3745-L3746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3745-L3746)

```diff
-           dt = !(0, Dt.Mb)(jt) || !(0, Dt.Mb)(bt),
-           qt = dt ? Mt : Ot;
+           eJ = !(0, PJ.Zb)(ZJ) || !(0, PJ.Zb)(cJ),
+           sJ = eJ ? vJ : HJ;
```

#### 214. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3753-L3755` → after: `L3753-L3755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3753-L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3753-L3755) · [Before (L3753-L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3753-L3755)

```diff
-           } = tt.track.metadata, dt = (0, Dt.dc)((0, Dt.uc)(jt ?? 0), (0, Dt.Bc)(bt ? -1 : 1, 1));
-           Kt = (0, Dt.N)(dt, tt.info.width, tt.info.height)
-         } else Kt = Dt.m;
+           } = JJ.track.metadata, eJ = (0, PJ.uc)((0, PJ.Nc)(ZJ ?? 0), (0, PJ.Sc)(cJ ? -1 : 1, 1));
+           nJ = (0, PJ.V)(eJ, JJ.info.width, JJ.info.height)
+         } else nJ = PJ.n;
```

#### 215. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3758` → after: `L3758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3758) · [Before (L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3758)

```diff
-         const Qt = "video" === tt.type ? 0 : "audio" === tt.type ? 1 : "subtitle" === tt.type ? 2 : (0, Dt.G)(tt);
+         const xJ = "video" === JJ.type ? 0 : "audio" === JJ.type ? 1 : "subtitle" === JJ.type ? 2 : (0, PJ.H)(JJ);
```

#### 216. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3763` → after: `L3763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3763) · [Before (L3763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3763)

```diff
-         if ((0, Dt.H)(null !== jt), jt > 0) {
+         if ((0, PJ.L)(null !== ZJ), ZJ > 0) {
```

#### 217. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3766-L3768` → after: `L3766-L3768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3766-L3768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3766-L3768) · [Before (L3766-L3768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3766-L3768)

```diff
-             qt = !(0, Dt.Mb)(bt) || !(0, Dt.Mb)(dt),
-             Kt = qt ? Mt : Ot,
-             Wt = qt ? Ht : St;
+             sJ = !(0, PJ.Zb)(cJ) || !(0, PJ.Zb)(eJ),
+             nJ = sJ ? vJ : HJ,
+             WJ = sJ ? zJ : aJ;
```

#### 218. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3773-L3775` → after: `L3773-L3775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3773-L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3773-L3775) · [Before (L3773-L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3773-L3775)

```diff
-             qt = !(0, Dt.Ab)(bt) || !(0, Dt.Mb)(dt),
-             Kt = qt ? Mt : Ot,
-             Wt = qt ? Ht : St;
+             sJ = !(0, PJ.Pb)(cJ) || !(0, PJ.Zb)(eJ),
+             nJ = sJ ? vJ : HJ,
+             WJ = sJ ? zJ : aJ;
```

#### 219. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3782-L3784` → after: `L3782-L3784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3782-L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3782-L3784) · [Before (L3782-L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3782-L3784)

```diff
-           dt = !(0, Dt.Mb)(jt) || !(0, Dt.Mb)(bt),
-           qt = dt ? Mt : Ot;
-         return ht("mdhd", +dt, 0, [qt(jt), qt(jt), Ot(tt.timescale), qt(bt), Yt(Db(tt.track.metadata.languageCode ?? Dt.A)), Yt(0)])
+           eJ = !(0, PJ.Zb)(ZJ) || !(0, PJ.Zb)(cJ),
+           sJ = eJ ? vJ : HJ;
+         return uJ("mdhd", +eJ, 0, [sJ(ZJ), sJ(ZJ), HJ(JJ.timescale), sJ(cJ), AJ(Wc(JJ.track.metadata.languageCode ?? PJ.z)), AJ(0)])
```

#### 220. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3818` → after: `L3818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3818) · [Before (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3818)

```diff
-           (0, Dt.H)(bt), jt = Vj(bt, tt)
+           (0, PJ.L)(cJ), ZJ = hZ(cJ, JJ)
```

#### 221. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3820` → after: `L3820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3820) · [Before (L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3820)

```diff
-         return (0, Dt.H)(jt), ht("stsd", 0, 0, [Ot(1)], [jt])
+         return (0, PJ.L)(ZJ), uJ("stsd", 0, 0, [HJ(1)], [ZJ])
```

#### 222. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3822` → after: `L3822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3822) · [Before (L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3822)

```diff
-       Dj = (tt, jt) => xt(tt, [Array(6).fill(0), Yt(1), Yt(0), Yt(0), Array(12).fill(0), Yt(jt.info.width), Yt(jt.info.height), Ot(4718592), Ot(4718592), Ot(0), Yt(1), Bt(it.c.length), Ut(it.c), Array(31 - it.c.length).fill(0), Yt(jt.info.hasAlphaChannel ? 32 : 24), Nt(65535)], [ … [truncated]
+       WZ = (JJ, ZJ) => YJ(JJ, [Array(6).fill(0), AJ(1), AJ(0), AJ(0), Array(12).fill(0), AJ(ZJ.info.width), AJ(ZJ.info.height), HJ(4718592), HJ(4718592), HJ(0), AJ(1), LJ(qJ.d.length), dJ(qJ.d), Array(31 - qJ.d.length).fill(0), AJ(ZJ.info.hasAlphaChannel ? 32 : 24), bJ(65535)], [ … [truncated]
```

#### 223. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3827` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3827) · [Before (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3827)

```diff
-         return xt("colr", [Ut(tt.muxer.isQuickTime ? "nclc" : "nclx"), Yt(null != jt?.primaries ? Dt.g[jt.primaries] : 2), Yt(null != jt?.transfer ? Dt.s[jt.transfer] : 2), Yt(null != jt?.matrix ? Dt.n[jt.matrix] : 2), tt.muxer.isQuickTime ? [] : Bt((jt?.fullRange ? 1 : 0) << 7)] … [truncated]
+         return YJ("colr", [dJ(JJ.muxer.isQuickTime ? "nclc" : "nclx"), AJ(null != ZJ?.primaries ? PJ.f[ZJ.primaries] : 2), AJ(null != ZJ?.transfer ? PJ.x[ZJ.transfer] : 2), AJ(null != ZJ?.matrix ? PJ.p[ZJ.matrix] : 2), JJ.muxer.isQuickTime ? [] : LJ((ZJ?.fullRange ? 1 : 0) << 7)] … [truncated]
```

#### 224. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3836-L3838` → after: `L3836-L3838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3836-L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3836-L3838) · [Before (L3836-L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3836-L3838)

```diff
-           Wt = bt[5] ? Number(bt[5]) : jt.colorSpace?.primaries ? Dt.g[jt.colorSpace.primaries] : 1,
-           Qt = bt[6] ? Number(bt[6]) : jt.colorSpace?.transfer ? Dt.s[jt.colorSpace.transfer] : 1,
-           Ct = bt[7] ? Number(bt[7]) : jt.colorSpace?.matrix ? Dt.n[jt.colorSpace.matrix] : 1;
+           WJ = cJ[5] ? Number(cJ[5]) : ZJ.colorSpace?.primaries ? PJ.f[ZJ.colorSpace.primaries] : 1,
+           xJ = cJ[6] ? Number(cJ[6]) : ZJ.colorSpace?.transfer ? PJ.x[ZJ.colorSpace.transfer] : 1,
+           FJ = cJ[7] ? Number(cJ[7]) : ZJ.colorSpace?.matrix ? PJ.p[ZJ.colorSpace.matrix] : 1;
```

#### 225. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3844` → after: `L3844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3844) · [Before (L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3844)

```diff
-         const Wt = qt.j.includes(jt.track.source._codec);
+         const WJ = sJ.o.includes(ZJ.track.source._codec);
```

#### 226. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3849` → after: `L3849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3849) · [Before (L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3849)

```diff
-             } = (0, qt.N)(tt);
+             } = (0, sJ.V)(JJ);
```

#### 227. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3872` → after: `L3872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3872) · [Before (L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3872)

```diff
-             throw new Error(`Unhandled audio codec: ${tt.track.source._codec}`)
+             throw new Error(`Unhandled audio codec: ${JJ.track.source._codec}`)
```

#### 228. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3876` → after: `L3876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3876) · [Before (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3876)

```diff
-           const jt = (0, Dt.Yc)(tt.info.decoderConfig.description);
+           const ZJ = (0, PJ.nd)(JJ.info.decoderConfig.description);
```

#### 229. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3886` → after: `L3886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3886) · [Before (L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3886)

```diff
-         } = (0, qt.N)(tt.track.source._codec);
+         } = (0, sJ.V)(JJ.track.source._codec);
```

#### 230. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3898-L3900` → after: `L3898-L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3898-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3898-L3900) · [Before (L3898-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3898-L3900)

```diff
-           (0, Dt.H)(Qt.byteLength >= 18);
-           const tt = (0, Dt.Yc)(Qt),
-             Ct = (0, nt.ib)(tt);
+           (0, PJ.L)(xJ.byteLength >= 18);
+           const JJ = (0, PJ.nd)(xJ),
+             FJ = (0, tJ.rb)(JJ);
```

#### 231. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3907-L3908` → after: `L3907-L3908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3907-L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3907-L3908) · [Before (L3907-L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3907-L3908)

```diff
-         (0, Dt.H)(jt);
-         const bt = (0, Dt.Yc)(jt);
+         (0, PJ.L)(ZJ);
+         const cJ = (0, PJ.nd)(ZJ);
```

#### 232. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3915` → after: `L3915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3915) · [Before (L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3915)

```diff
-         } = (0, qt.N)(tt.track.source._codec);
+         } = (0, sJ.V)(JJ.track.source._codec);
```

#### 233. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3919-L3920` → after: `L3919-L3920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3919-L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3919-L3920) · [Before (L3919-L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3919-L3920)

```diff
-         (0, Dt.H)(tt.info.primingPacket);
-         const jt = (0, nt._)(tt.info.primingPacket.data);
+         (0, PJ.L)(JJ.info.primingPacket);
+         const ZJ = (0, tJ.eb)(JJ.info.primingPacket.data);
```

#### 234. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3927-L3928` → after: `L3927-L3928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3927-L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3927-L3928) · [Before (L3927-L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3927-L3928)

```diff
-         (0, Dt.H)(tt.info.primingPacket);
-         const jt = (0, nt.bb)(tt.info.primingPacket.data);
+         (0, PJ.L)(JJ.info.primingPacket);
+         const ZJ = (0, tJ.mb)(JJ.info.primingPacket.data);
```

#### 235. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3940-L3941` → after: `L3940-L3941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3940-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3940-L3941) · [Before (L3940-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3940-L3941)

```diff
-         (0, Dt.H)(tt.info.primingPacket);
-         const jt = (0, nt.ab)(tt.info.primingPacket.data);
+         (0, PJ.L)(JJ.info.primingPacket);
+         const ZJ = (0, tJ.ib)(JJ.info.primingPacket.data);
```

#### 236. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3943` → after: `L3943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3943) · [Before (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3943)

```diff
-         return xt("ddts", [...(0, nt.s)(jt)])
+         return YJ("ddts", [...(0, tJ.t)(ZJ)])
```

#### 237. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3963` → after: `L3963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3963) · [Before (L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3963)

```diff
-           } = (0, qt.N)(tt.track.source._codec);
+           } = (0, sJ.V)(JJ.track.source._codec);
```

#### 238. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3968` → after: `L3968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3968) · [Before (L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3968)

```diff
-       Sj = tt => tt.finalizedChunks.length > 0 && (0, Dt.Xb)(tt.finalizedChunks).offset >= 2 ** 32 ? ht("co64", 0, 0, [Ot(tt.finalizedChunks.length), tt.finalizedChunks.map((tt => Mt(tt.offset)))]) : ht("stco", 0, 0, [Ot(tt.finalizedChunks.length), tt.finalizedChunks.map((tt => O … [truncated]
+       aZ = JJ => JJ.finalizedChunks.length > 0 && (0, PJ.mc)(JJ.finalizedChunks).offset >= 2 ** 32 ? uJ("co64", 0, 0, [HJ(JJ.finalizedChunks.length), JJ.finalizedChunks.map((JJ => vJ(JJ.offset)))]) : uJ("stco", 0, 0, [HJ(JJ.finalizedChunks.length), JJ.finalizedChunks.map((JJ => H … [truncated]
```

#### 239. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3975` → after: `L3975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3975) · [Before (L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3975)

```diff
-         (0, Dt.H)(tt.compositionTimeOffsetTable.length > 0), (0, Dt.H)(tt.samples.length > 0);
+         (0, PJ.L)(JJ.compositionTimeOffsetTable.length > 0), (0, PJ.L)(JJ.samples.length > 0);
```

#### 240. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L3999` → after: `L3999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R3999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L3999) · [Before (L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L3999)

```diff
-         (0, Dt.H)(tt.currentChunk);
+         (0, PJ.L)(JJ.currentChunk);
```

#### 241. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4010` → after: `L4010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4010) · [Before (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4010)

```diff
-       hj = tt => ((0, Dt.H)(tt.currentChunk), ht("tfdt", 1, 0, [Mt(pb(tt.currentChunk.startTimestamp, tt.timescale))])),
+       uZ = JJ => ((0, PJ.L)(JJ.currentChunk), uJ("tfdt", 1, 0, [vJ(Sc(JJ.currentChunk.startTimestamp, JJ.timescale))])),
```

#### 242. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4012` → after: `L4012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4012) · [Before (L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4012)

```diff
-         (0, Dt.H)(tt.currentChunk);
+         (0, PJ.L)(JJ.currentChunk);
```

#### 243. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4032-L4033` → after: `L4032-L4033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4032-L4033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4032-L4033) · [Before (L4032-L4033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4032-L4033)

```diff
-       Xj = (tt, jt, bt, dt, qt) => xt("vttc", void 0, [null !== qt ? xt("vsid", [St(qt)]) : null, null !== bt ? xt("iden", [...Dt.Qc.encode(bt)]) : null, null !== jt ? xt("ctim", [...Dt.Qc.encode((0, rt.i)(jt))]) : null, null !== dt ? xt("sttg", [...Dt.Qc.encode(dt)]) : null, xt( … [truncated]
-       Ej = tt => xt("vtta", [...Dt.Qc.encode(tt)]),
+       yZ = (JJ, ZJ, cJ, eJ, sJ) => YJ("vttc", void 0, [null !== sJ ? YJ("vsid", [aJ(sJ)]) : null, null !== cJ ? YJ("iden", [...PJ.id.encode(cJ)]) : null, null !== ZJ ? YJ("ctim", [...PJ.id.encode((0, pJ.c)(ZJ))]) : null, null !== eJ ? YJ("sttg", [...PJ.id.encode(eJ)]) : null, YJ( … [truncated]
+       DZ = JJ => YJ("vtta", [...PJ.id.encode(JJ)]),
```

#### 244. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4052` → after: `L4052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4052) · [Before (L4052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4052)

```diff
-           of(0, Dt.Ub)(jt)) switch (bt) {
+           of(0, PJ.jc)(ZJ)) switch (cJ) {
```

#### 245. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4089` → after: `L4089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4089) · [Before (L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4089)

```diff
-             (0, Dt.G)(bt)
+             (0, PJ.H)(cJ)
```

#### 246. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4098` → after: `L4098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4098) · [Before (L4098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4098)

```diff
-         const bt = Dt.Qc.encode(jt);
+         const cJ = PJ.id.encode(ZJ);
```

#### 247. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4112` → after: `L4112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4112) · [Before (L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4112)

```diff
-           of(0, Dt.Ub)(tt)) switch (dt) {
+           of(0, PJ.jc)(JJ)) switch (eJ) {
```

#### 248. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4181` → after: `L4181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4181) · [Before (L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4181)

```diff
-               const jt = void 0 !== tt.tracksTotal ? `${qt}/${tt.tracksTotal}` : qt.toString();
+               const ZJ = void 0 !== JJ.tracksTotal ? `${sJ}/${JJ.tracksTotal}` : sJ.toString();
```

#### 249. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4202` → after: `L4202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4202) · [Before (L4202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4202)

```diff
-             (0, Dt.G)(dt)
+             (0, PJ.H)(eJ)
```

#### 250. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4213` → after: `L4213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4213) · [Before (L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4213)

```diff
-             }) : qt instanceof It.k && bt.push({
+             }) : sJ instanceof RJ.h && cJ.push({
```

#### 251. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4226` → after: `L4226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4226) · [Before (L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4226)

```diff
-         return 0 === jt.length ? null : xt("meta", void 0, [At(!1, "mdta", ""), ht("keys", 0, 0, [Ot(jt.length)], jt.map((tt => xt("mdta", [...Dt.Qc.encode(tt.key)])))), xt("ilst", void 0, jt.map(((tt, jt) => {
+         return 0 === ZJ.length ? null : YJ("meta", void 0, [TJ(!1, "mdta", ""), uJ("keys", 0, 0, [HJ(ZJ.length)], ZJ.map((JJ => YJ("mdta", [...PJ.id.encode(JJ.key)])))), YJ("ilst", void 0, ZJ.map(((JJ, ZJ) => {
```

#### 252. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4231` → after: `L4231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4231) · [Before (L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4231)

```diff
-       tb = tt => xt("data", [Ot(1), Ot(0), ...Dt.Qc.encode(tt)]),
+       oZ = JJ => YJ("data", [HJ(1), HJ(0), ...PJ.id.encode(JJ)]),
```

#### 253. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4249-L4250` → after: `L4249-L4250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4249-L4250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4249-L4250) · [Before (L4249-L4250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4249-L4250)

```diff
-         avc: tt => tt.info.decoderConfig && xt("avcC", [...(0, Dt.Yc)(tt.info.decoderConfig.description)]),
-         hevc: tt => tt.info.decoderConfig && xt("hvcC", [...(0, Dt.Yc)(tt.info.decoderConfig.description)]),
+         avc: JJ => JJ.info.decoderConfig && YJ("avcC", [...(0, PJ.nd)(JJ.info.decoderConfig.description)]),
+         hevc: JJ => JJ.info.decoderConfig && YJ("hvcC", [...(0, PJ.nd)(JJ.info.decoderConfig.description)]),
```

#### 254. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4253` → after: `L4253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4253) · [Before (L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4253)

```diff
-         av1: tt => xt("av1C", (0, qt.D)(tt.info.decoderConfig.codec)),
+         av1: JJ => YJ("av1C", (0, sJ.H)(JJ.info.decoderConfig.codec)),
```

#### 255. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4359` → after: `L4359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4359) · [Before (L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4359)

```diff
-         webvtt: tt => xt("vttC", [...Dt.Qc.encode(tt.info.config.description)])
+         webvtt: JJ => YJ("vttC", [...PJ.id.encode(JJ.info.config.description)])
```

#### 256. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4362` → after: `L4362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4362) · [Before (L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4362)

```diff
-         (0, Dt.H)(3 === tt.length);
+         (0, PJ.L)(3 === JJ.length);
```

#### 257. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4367-L4368` → after: `L4367-L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4367-L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4367-L4368) · [Before (L4367-L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4367-L4368)

```diff
-     var ab = bt(41426),
-       Qb = bt(41428);
+     var Pc = cJ(41576),
+       xc = cJ(41580);
```

#### 258. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4421` → after: `L4421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4421) · [Before (L4421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4421)

```diff
-         super(tt), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new Qb.d, this.auxWriter = new ab.e(this.auxTarget, !1), this.auxBoxWriter = new Rt(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trac … [truncated]
+         super(JJ), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new xc.b, this.auxWriter = new Pc.b(this.auxTarget, !1), this.auxBoxWriter = new jJ(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trac … [truncated]
```

#### 259. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4427` → after: `L4427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4427) · [Before (L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4427)

```diff
-         if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((tt => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : tt instanceof Qb.d)), this.boxWriter = new Rt(this. … [truncated]
+         if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((JJ => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : JJ instanceof xc.b)), this.boxWriter = new jJ(this. … [truncated]
```

#### 260. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4430` → after: `L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4430) · [Before (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4430)

```diff
-             jt = new ab.e(tt, !0);
+             ZJ = new Pc.b(JJ, !0);
```

#### 261. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4436` → after: `L4436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4436) · [Before (L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4436)

```diff
-           if ((0, Dt.H)(tt), this.formatOptions.onFtyp && tt.writer.startTrackingWrites(), tt.writeBox((tt => {
+           if ((0, PJ.L)(JJ), this.formatOptions.onFtyp && JJ.writer.startTrackingWrites(), JJ.writeBox((JJ => {
```

#### 262. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4457` → after: `L4457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4457) · [Before (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4457)

```diff
-         } else this.isFragmented || ((0, Dt.H)(this.writer), (0, Dt.H)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = ut(!0), this.boxWriter.writeBox(this.mdat));
+         } else this.isFragmented || ((0, PJ.L)(this.writer), (0, PJ.L)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = lJ(!0), this.boxWriter.writeBox(this.mdat));
```

#### 263. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4482` → after: `L4482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4482) · [Before (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4482)

```diff
-           tt.codecStrings.length > 0 && (jt += `; codecs="${[...new Set(tt.codecStrings)].join(", ")}"`);
+           JJ.codecStrings.length > 0 && (ZJ += `; codecs="${[...new Set(JJ.codecStrings)].join(", ")}"`);
```

#### 264. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4494` → after: `L4494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4494) · [Before (L4494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4494)

```diff
-         (0, qt.W)(bt, tt.source._codec), (0, Dt.H)(bt), (0, Dt.H)(bt.decoderConfig);
+         (0, sJ.db)(cJ, JJ.source._codec), (0, PJ.L)(cJ), (0, PJ.L)(cJ.decoderConfig);
```

#### 265. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4498` → after: `L4498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4498) · [Before (L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4498)

```diff
-         (0, Dt.H)(void 0 !== Kt.codedWidth), (0, Dt.H)(void 0 !== Kt.codedHeight);
+         (0, PJ.L)(void 0 !== nJ.codedWidth), (0, PJ.L)(void 0 !== nJ.codedHeight);
```

#### 266. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4503` → after: `L4503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4503) · [Before (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4503)

```diff
-             const tt = (0, nt.P)(jt.data);
+             const JJ = (0, tJ.U)(ZJ.data);
```

#### 267. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4505` → after: `L4505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4505) · [Before (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4505)

```diff
-             Kt.description = (0, nt.qb)(tt), Wt = !0
+             nJ.description = (0, tJ.zb)(JJ), WJ = !0
```

#### 268. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4509` → after: `L4509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4509) · [Before (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4509)

```diff
-           const tt = (0, nt.I)(jt.data);
+           const JJ = (0, tJ.M)(ZJ.data);
```

#### 269. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4511` → after: `L4511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4511) · [Before (L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4511)

```diff
-           Kt.description = (0, nt.ob)(tt), Wt = !0
+           nJ.description = (0, tJ.yb)(JJ), WJ = !0
```

#### 270. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4513` → after: `L4513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4513) · [Before (L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4513)

```diff
-         const Qt = (0, Dt.$)(1 / (tt.metadata.frameRate ?? Jb), 1e6).den,
+         const xJ = (0, PJ.gb)(1 / (JJ.metadata.frameRate ?? ic), 1e6).den,
```

#### 271. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4519` → after: `L4519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4519) · [Before (L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4519)

```diff
-           } : (0, Dt.Nc)({
+           } : (0, PJ.cd)({
```

#### 272. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4557` → after: `L4557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4557) · [Before (L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4557)

```diff
-         (0, qt.R)(bt, tt.source._codec), (0, Dt.H)(bt), (0, Dt.H)(bt.decoderConfig);
+         (0, sJ.Z)(cJ, JJ.source._codec), (0, PJ.L)(cJ), (0, PJ.L)(cJ.decoderConfig);
```

#### 273. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4566-L4567` → after: `L4566-L4567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4566-L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4566-L4567) · [Before (L4566-L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4566-L4567)

```diff
-           const bt = dt.f[tt.samplingFrequencyIndex],
-             qt = dt.b[tt.channelConfiguration];
+           const cJ = eJ.e[JJ.samplingFrequencyIndex],
+             sJ = eJ.d[JJ.channelConfiguration];
```

#### 274. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4569` → after: `L4569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4569) · [Before (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4569)

```diff
-           Wt.description = (0, dt.j)({
+           WJ.description = (0, eJ.f)({
```

#### 275. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4587` → after: `L4587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4587) · [Before (L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4587)

```diff
-             requiresPcmTransformation: !this.isFragmented && qt.j.includes(tt.source._codec),
+             requiresPcmTransformation: !this.isFragmented && sJ.o.includes(JJ.source._codec),
```

#### 276. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4613` → after: `L4613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4613) · [Before (L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4613)

```diff
-         (0, qt.V)(jt), (0, Dt.H)(jt), (0, Dt.H)(jt.config);
+         (0, sJ.$)(ZJ), (0, PJ.L)(ZJ), (0, PJ.L)(ZJ.config);
```

#### 277. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4649` → after: `L4649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4649) · [Before (L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4649)

```diff
-             const tt = [...(0, nt.W)(qt)].map((tt => qt.subarray(tt.offset, tt.offset + tt.length)));
+             const JJ = [...(0, tJ.cb)(sJ)].map((JJ => sJ.subarray(JJ.offset, JJ.offset + JJ.length)));
```

#### 278. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4651` → after: `L4651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4651) · [Before (L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4651)

```diff
-             qt = (0, nt.y)(tt, 4)
+             sJ = (0, tJ.x)(JJ, 4)
```

#### 279. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4675` → after: `L4675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4675) · [Before (L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4675)

```diff
-             const tt = (0, qt.N)(dt.info.decoderConfig.codec).sampleSize * dt.info.numberOfChannels;
+             const JJ = (0, sJ.V)(eJ.info.decoderConfig.codec).sampleSize * eJ.info.numberOfChannels;
```

#### 280. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4698` → after: `L4698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4698) · [Before (L4698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4698)

```diff
-           } = (0, qt.N)(tt.info.decoderConfig.codec), Dt = dt * tt.info.numberOfChannels, Qt = new Uint8Array(Kt * Dt).fill(Wt), Ct = this.createSampleForTrack(tt, new Uint8Array(Qt.buffer), jt, bt, "key");
+           } = (0, sJ.V)(JJ.info.decoderConfig.codec), PJ = eJ * JJ.info.numberOfChannels, xJ = new Uint8Array(nJ * PJ).fill(WJ), FJ = this.createSampleForTrack(JJ, new Uint8Array(xJ.buffer), ZJ, cJ, "key");
```

#### 281. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4716` → after: `L4716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4716) · [Before (L4716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4716)

```diff
-           for (const Ct of tt.cueQueue)(0, Dt.H)(Ct.timestamp <= jt), (0, Dt.H)(tt.lastCueEndTimestamp <= Ct.timestamp + Ct.duration), bt.add(Math.max(Ct.timestamp, tt.lastCueEndTimestamp)), bt.add(Ct.timestamp + Ct.duration);
+           for (const FJ of JJ.cueQueue)(0, PJ.L)(FJ.timestamp <= ZJ), (0, PJ.L)(JJ.lastCueEndTimestamp <= FJ.timestamp + FJ.duration), cJ.add(Math.max(FJ.timestamp, JJ.lastCueEndTimestamp)), cJ.add(FJ.timestamp + FJ.duration);
```

#### 282. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4733-L4734` → after: `L4733-L4734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4733-L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4733-L4734) · [Before (L4733-L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4733-L4734)

```diff
-             rt.j.lastIndex = 0;
-             const dt = rt.j.test(bt.text),
+             pJ.f.lastIndex = 0;
+             const eJ = pJ.f.test(cJ.text),
```

#### 283. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4741` → after: `L4741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4741) · [Before (L4741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4741)

```diff
-             const Qt = Xj(bt.text, dt ? qt : null, bt.identifier ?? null, bt.settings ?? null, Dt ?? null);
+             const xJ = yZ(cJ.text, eJ ? sJ : null, cJ.identifier ?? null, cJ.settings ?? null, PJ ?? null);
```

#### 284. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4763` → after: `L4763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4763) · [Before (L4763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4763)

```diff
-           (0, Dt.H)(!this.isFragmented), tt.startTimestampOffset ??= tt.timestampProcessingQueue[0].timestamp;
+           (0, PJ.L)(!this.isFragmented), JJ.startTimestampOffset ??= JJ.timestampProcessingQueue[0].timestamp;
```

#### 285. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4774` → after: `L4774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4774) · [Before (L4774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4774)

```diff
-             (0, Dt.Xb)(tt.timeToSampleTable).sampleCount += jt
+             (0, PJ.mc)(JJ.timeToSampleTable).sampleCount += ZJ
```

#### 286. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4786` → after: `L4786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4786) · [Before (L4786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4786)

```diff
-             (0, Dt.H)(tt.lastSample);
+             (0, PJ.L)(JJ.lastSample);
```

#### 287. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4789-L4791` → after: `L4789-L4791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4789-L4791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4789-L4791) · [Before (L4789-L4791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4789-L4791)

```diff
-             if ((0, Dt.H)(dt >= 0), tt.lastTimescaleUnits += dt, tt.lastSample.timescaleUnitsToNextSample = dt, !this.isFragmented) {
-               let jt = (0, Dt.Xb)(tt.timeToSampleTable);
-               if ((0, Dt.H)(jt), 1 === jt.sampleCount) {
+             if ((0, PJ.L)(eJ >= 0), JJ.lastTimescaleUnits += eJ, JJ.lastSample.timescaleUnitsToNextSample = eJ, !this.isFragmented) {
+               let ZJ = (0, PJ.mc)(JJ.timeToSampleTable);
+               if ((0, PJ.L)(ZJ), 1 === ZJ.sampleCount) {
```

#### 288. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4803-L4804` → after: `L4803-L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4803-L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4803-L4804) · [Before (L4803-L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4803-L4804)

```diff
-               const bt = (0, Dt.Xb)(tt.compositionTimeOffsetTable);
-               (0, Dt.H)(bt), bt.sampleCompositionTimeOffset === qt ? bt.sampleCount++ : tt.compositionTimeOffsetTable.push({
+               const cJ = (0, PJ.mc)(JJ.compositionTimeOffsetTable);
+               (0, PJ.L)(cJ), cJ.sampleCompositionTimeOffset === sJ ? cJ.sampleCount++ : JJ.compositionTimeOffsetTable.push({
```

#### 289. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4818-L4819` → after: `L4818-L4819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4818-L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4818-L4819) · [Before (L4818-L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4818-L4819)

```diff
-         if (tt.timestampProcessingQueue.length = 0, (0, Dt.H)(tt.lastSample), (0, Dt.H)(null !== tt.lastTimescaleUnits), void 0 !== jt && 0 === tt.lastSample.timescaleUnitsToNextSample) {
-           (0, Dt.H)("key" === jt.type);
+         if (JJ.timestampProcessingQueue.length = 0, (0, PJ.L)(JJ.lastSample), (0, PJ.L)(null !== JJ.lastTimescaleUnits), void 0 !== ZJ && 0 === JJ.lastSample.timescaleUnitsToNextSample) {
+           (0, PJ.L)("key" === ZJ.type);
```

#### 290. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4831` → after: `L4831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4831) · [Before (L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4831)

```diff
-           if ((0, Dt.H)(void 0 !== jt), tt.samples.length > jt) throw new Error(`Track #${tt.track.id} has already reached the maximum packet count (${jt}). Either add less packets or increase the maximum packet count.`)
+           if ((0, PJ.L)(void 0 !== ZJ), JJ.samples.length > ZJ) throw new Error(`Track #${JJ.track.id} has already reached the maximum packet count (${ZJ}). Either add less packets or increase the maximum packet count.`)
```

#### 291. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4852` → after: `L4852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4852) · [Before (L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4852)

```diff
-         }), (0, Dt.H)(tt.currentChunk), tt.currentChunk.samples.push(jt), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, jt.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, jt.timestamp + jt.duration), this.minWr … [truncated]
+         }), (0, PJ.L)(JJ.currentChunk), JJ.currentChunk.samples.push(ZJ), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, ZJ.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, ZJ.timestamp + ZJ.duration), this.minWr … [truncated]
```

#### 292. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4855` → after: `L4855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4855) · [Before (L4855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4855)

```diff
-         if ((0, Dt.H)(!this.isFragmented), (0, Dt.H)(this.writer), !tt.currentChunk) return;
+         if ((0, PJ.L)(!this.isFragmented), (0, PJ.L)(this.writer), !JJ.currentChunk) return;
```

#### 293. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4858` → after: `L4858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4858) · [Before (L4858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4858)

```diff
-         if ("audio" === tt.type && tt.info.requiresPcmTransformation && (jt = tt.currentChunk.samples.reduce(((jt, bt) => jt + pb(bt.duration, tt.timescale)), 0)), 0 !== tt.compactlyCodedChunkTable.length && (0, Dt.Xb)(tt.compactlyCodedChunkTable).samplesPerChunk === jt || tt.com … [truncated]
+         if ("audio" === JJ.type && JJ.info.requiresPcmTransformation && (ZJ = JJ.currentChunk.samples.reduce(((ZJ, cJ) => ZJ + Sc(cJ.duration, JJ.timescale)), 0)), 0 !== JJ.compactlyCodedChunkTable.length && (0, PJ.mc)(JJ.compactlyCodedChunkTable).samplesPerChunk === ZJ || JJ.com … [truncated]
```

#### 294. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4863` → after: `L4863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4863) · [Before (L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4863)

```diff
-           for (const jt of tt.currentChunk.samples)(0, Dt.H)(jt.data), this.writer.write(jt.data), jt.data = null;
+           for (const ZJ of JJ.currentChunk.samples)(0, PJ.L)(ZJ.data), this.writer.write(ZJ.data), ZJ.data = null;
```

#### 295. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4869` → after: `L4869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4869) · [Before (L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4869)

```diff
-         if ((0, Dt.H)(this.isFragmented), tt || this.allTracksAreKnown()) tt: for (;;) {
+         if ((0, PJ.L)(this.isFragmented), JJ || this.allTracksAreKnown()) JJ: for (;;) {
```

#### 296. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4883` → after: `L4883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4883) · [Before (L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4883)

```diff
-         if ((0, Dt.H)(this.isFragmented), !this.wroteFragmentedHeader) {
+         if ((0, PJ.L)(this.isFragmented), !this.wroteFragmentedHeader) {
```

#### 297. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4886` → after: `L4886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4886) · [Before (L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4886)

```diff
-           (0, Dt.H)(tt), this.formatOptions.onMoov && tt.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
+           (0, PJ.L)(JJ), this.formatOptions.onMoov && JJ.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
```

#### 298. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4896` → after: `L4896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4896) · [Before (L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4896)

```diff
-             (0, Dt.H)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new Rt(this.writer);
+             (0, PJ.L)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new jJ(this.writer);
```

#### 299. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4901` → after: `L4901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4901) · [Before (L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4901)

```diff
-         }(0, Dt.H)(this.writer), (0, Dt.H)(this.boxWriter);
+         }(0, PJ.L)(this.writer), (0, PJ.L)(this.boxWriter);
```

#### 300. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4912` → after: `L4912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4912) · [Before (L4912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4912)

```diff
-           (0, Dt.H)(tt.currentChunk), (0, Dt.H)(null !== tt.startTimestampOffset), tt.currentChunk.offset = Wt, tt.currentChunk.moofOffset = qt, tt.currentChunk.trafIndex = It, tt.currentChunk.startTimestamp -= tt.startTimestampOffset;
+           (0, PJ.L)(JJ.currentChunk), (0, PJ.L)(null !== JJ.startTimestampOffset), JJ.currentChunk.offset = WJ, JJ.currentChunk.moofOffset = sJ, JJ.currentChunk.trafIndex = RJ, JJ.currentChunk.startTimestamp -= JJ.startTimestampOffset;
```

#### 301. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4928` → after: `L4928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4928) · [Before (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4928)

```diff
-         }(0, Dt.H)(this.writer.getPos() === Kt), this.formatOptions.onMdat && this.writer.startTrackingWrites();
+         }(0, PJ.L)(this.writer.getPos() === nJ), this.formatOptions.onMdat && this.writer.startTrackingWrites();
```

#### 302. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4947` → after: `L4947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4947) · [Before (L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4947)

```diff
-         (0, Dt.H)(this.writer), (0, Dt.H)(this.boxWriter), this.ensureOneEnabledTrack();
+         (0, PJ.L)(this.writer), (0, PJ.L)(this.boxWriter), this.ensureOneEnabledTrack();
```

#### 303. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4950` → after: `L4950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4950) · [Before (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4950)

```diff
-         (0, Dt.H)(null !== this.ftypSize), this.writer.seek(this.ftypSize + jt), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = ut(!0), this.boxWriter.writeBox(this.mdat);
+         (0, PJ.L)(null !== this.ftypSize), this.writer.seek(this.ftypSize + ZJ), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = lJ(!0), this.boxWriter.writeBox(this.mdat);
```

#### 304. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4957` → after: `L4957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4957) · [Before (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4957)

```diff
-         (0, Dt.H)("reserve" === this.fastStart);
+         (0, PJ.L)("reserve" === this.fastStart);
```

#### 305. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4961` → after: `L4961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4961) · [Before (L4961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4961)

```diff
-           (0, Dt.H)(void 0 !== bt), tt += 8 * Math.ceil(2 / 3 * bt), tt += 4 * bt, tt += 8 * Math.ceil(2 / 3 * bt), tt += 12 * Math.ceil(2 / 3 * bt), tt += 4 * bt, tt += 8 * bt
+           (0, PJ.L)(void 0 !== cJ), JJ += 8 * Math.ceil(2 / 3 * cJ), JJ += 4 * cJ, JJ += 8 * Math.ceil(2 / 3 * cJ), JJ += 12 * Math.ceil(2 / 3 * cJ), JJ += 4 * cJ, JJ += 8 * cJ
```

#### 306. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4984` → after: `L4984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L4984) · [Before (L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L4984)

```diff
-         (0, Dt.H)(this.isFragmented);
+         (0, PJ.L)(this.isFragmented);
```

#### 307. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5021` → after: `L5021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5021) · [Before (L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5021)

```diff
-         if ((0, Dt.H)(this.writer), (0, Dt.H)(this.boxWriter), "in-memory" === this.fastStart) {
+         if ((0, PJ.L)(this.writer), (0, PJ.L)(this.boxWriter), "in-memory" === this.fastStart) {
```

#### 308. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5034` → after: `L5034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5034) · [Before (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5034)

```diff
-                 of qt.samples)(0, Dt.H)(jt), dt += jt.byteLength, tt += jt.byteLength
+                 of sJ.samples)(0, PJ.L)(ZJ), eJ += ZJ.byteLength, JJ += ZJ.byteLength
```

#### 309. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5050` → after: `L5050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5050) · [Before (L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5050)

```diff
-             for (const tt of bt.samples)(0, Dt.H)(tt.data), this.writer.write(tt.data), tt.data = null;
+             for (const JJ of cJ.samples)(0, PJ.L)(JJ.data), this.writer.write(JJ.data), JJ.data = null;
```

#### 310. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5070` → after: `L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5070) · [Before (L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5070)

```diff
-           (0, Dt.H)(this.mdat);
+           (0, PJ.L)(this.mdat);
```

#### 311. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5072` → after: `L5072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5072) · [Before (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5072)

```diff
-           (0, Dt.H)(void 0 !== tt);
+           (0, PJ.L)(void 0 !== JJ);
```

#### 312. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5083` → after: `L5083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5083) · [Before (L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5083)

```diff
-             (0, Dt.H)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(bt);
+             (0, PJ.L)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(cJ);
```

#### 313. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5240` → after: `L5240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5240) · [Before (L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5240)

```diff
-           const jt = Dt.Qc.encode(tt.data.value);
+           const ZJ = PJ.id.encode(JJ.data.value);
```

#### 314. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5242` → after: `L5242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5242) · [Before (L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5242)

```diff
-         } else(0, Dt.G)(tt.data)
+         } else(0, PJ.H)(JJ.data)
```

#### 315. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5278` → after: `L5278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5278) · [Before (L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5278)

```diff
-         super(tt), this.trackDatas = [], this.allTracksKnown = (0, Dt.lc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this … [truncated]
+         super(JJ), this.trackDatas = [], this.allTracksKnown = (0, PJ.Gc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this … [truncated]
```

#### 316. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5401` → after: `L5401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5401) · [Before (L5401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5401)

```diff
-             data: it.c
+             data: qJ.d
```

#### 317. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5404` → after: `L5404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5404) · [Before (L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5404)

```diff
-             data: it.c
+             data: qJ.d
```

#### 318. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5417` → after: `L5417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5417) · [Before (L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5417)

```diff
-           (0, Dt.H)(bt), "audio" === jt.type && "dts" === jt.track.source._codec && ("dtse" === jt.info.decoderConfig.codec ? bt = "A_DTS/EXPRESS" : "dtsl" === jt.info.decoderConfig.codec && (bt = "A_DTS/LOSSLESS"));
+           (0, PJ.L)(cJ), "audio" === ZJ.type && "dts" === ZJ.track.source._codec && ("dtse" === ZJ.info.decoderConfig.codec ? cJ = "A_DTS/EXPRESS" : "dtsl" === ZJ.info.decoderConfig.codec && (cJ = "A_DTS/LOSSLESS"));
```

#### 319. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5423-L5425` → after: `L5423-L5425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5423-L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5423-L5425) · [Before (L5423-L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5423-L5425)

```diff
-               const jt = (0, Dt.Yc)(tt),
-                 bt = (0, nt.ib)(jt);
-               dt = Math.round(bt.preSkip / qt.i * 1e9)
+               const ZJ = (0, PJ.nd)(JJ),
+                 cJ = (0, tJ.rb)(ZJ);
+               eJ = Math.round(cJ.preSkip / sJ.l * 1e9)
```

#### 320. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5462` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5462) · [Before (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5462)

```diff
-               data: jt.track.metadata.languageCode ?? Dt.A
+               data: ZJ.track.metadata.languageCode ?? PJ.z
```

#### 321. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5468` → after: `L5468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5468) · [Before (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5468)

```diff
-               data: (0, Dt.Yc)(jt.codecPrivate)
+               data: (0, PJ.nd)(ZJ.codecPrivate)
```

#### 322. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5489-L5491` → after: `L5489-L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5489-L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5489-L5491) · [Before (L5489-L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5489-L5491)

```diff
-           qt = (0, Dt.bb)(bt);
-           const tt = (0, Dt.dc)((0, Dt.uc)(-qt), bt);
-           Kt = Math.sign(tt[0]), Wt = Math.sign(tt[4]), -1 === Wt && (Wt = 1, Kt = -Kt, qt = (0, Dt.gc)(qt + 180))
+           sJ = (0, PJ.hb)(cJ);
+           const JJ = (0, PJ.uc)((0, PJ.Nc)(-sJ), cJ);
+           nJ = Math.sign(JJ[0]), WJ = Math.sign(JJ[4]), -1 === WJ && (WJ = 1, nJ = -nJ, sJ = (0, PJ.yc)(sJ + 180))
```

#### 323. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5493-L5495` → after: `L5493-L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5493-L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5493-L5495) · [Before (L5493-L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5493-L5495)

```diff
-         const Qt = qt ? (0, Dt.gc)(-1 === Kt ? qt : -qt) : 0,
-           Ct = Math.round(Math.acos(Kt) * Dt.o),
-           Jt = Math.round(Math.acos(Wt) * Dt.o),
+         const xJ = sJ ? (0, PJ.yc)(-1 === nJ ? sJ : -sJ) : 0,
+           FJ = Math.round(Math.acos(nJ) * PJ.t),
+           iJ = Math.round(Math.acos(WJ) * PJ.t),
```

#### 324. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5518` → after: `L5518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5518) · [Before (L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5518)

```diff
-             } : null, (0, Dt.W)(pt) ? null : {
+             } : null, (0, PJ.db)(SJ) ? null : {
```

#### 325. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5522` → after: `L5522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5522) · [Before (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5522)

```diff
-                 data: null != pt?.matrix ? Dt.n[pt.matrix] : 2
+                 data: null != SJ?.matrix ? PJ.p[SJ.matrix] : 2
```

#### 326. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5525` → after: `L5525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5525) · [Before (L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5525)

```diff
-                 data: null != pt?.transfer ? Dt.s[pt.transfer] : 2
+                 data: null != SJ?.transfer ? PJ.x[SJ.transfer] : 2
```

#### 327. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5528` → after: `L5528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5528) · [Before (L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5528)

```diff
-                 data: null != pt?.primaries ? Dt.g[pt.primaries] : 2
+                 data: null != SJ?.primaries ? PJ.f[SJ.primaries] : 2
```

#### 328. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5553` → after: `L5553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5553) · [Before (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5553)

```diff
-         const jt = qt.j.includes(tt.track.source._codec) ? (0, qt.N)(tt.track.source._codec) : null;
+         const ZJ = sJ.o.includes(JJ.track.source._codec) ? (0, sJ.V)(JJ.track.source._codec) : null;
```

#### 329. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5594` → after: `L5594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5594) · [Before (L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5594)

```diff
-           of(0, Dt.Ub)(bt)) switch (qt) {
+           of(0, PJ.jc)(cJ)) switch (sJ) {
```

#### 330. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5626` → after: `L5626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5626) · [Before (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5626)

```diff
-             jt("PART_NUMBER", void 0 !== bt.tracksTotal ? `${Kt}/${bt.tracksTotal}` : Kt.toString()), dt.add("PART_NUMBER");
+             ZJ("PART_NUMBER", void 0 !== cJ.tracksTotal ? `${nJ}/${cJ.tracksTotal}` : nJ.toString()), eJ.add("PART_NUMBER");
```

#### 331. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5629` → after: `L5629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5629) · [Before (L5629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5629)

```diff
-             jt("DISC", void 0 !== bt.discsTotal ? `${Kt}/${bt.discsTotal}` : Kt.toString()), dt.add("DISC");
+             ZJ("DISC", void 0 !== cJ.discsTotal ? `${nJ}/${cJ.discsTotal}` : nJ.toString()), eJ.add("DISC");
```

#### 332. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5637` → after: `L5637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5637) · [Before (L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5637)

```diff
-             (0, Dt.G)(qt)
+             (0, PJ.H)(sJ)
```

#### 333. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5669` → after: `L5669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5669) · [Before (L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5669)

```diff
-             dt = ("coverFront" === qt.kind ? "cover" : "coverBack" === qt.kind ? "back" : "image") + ((0, Dt.nb)(qt.mimeType) ?? "")
+             eJ = ("coverFront" === sJ.kind ? "cover" : "coverBack" === sJ.kind ? "back" : "image") + ((0, PJ.yb)(sJ.mimeType) ?? "")
```

#### 334. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5697-L5698` → after: `L5697-L5698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5697-L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5697-L5698) · [Before (L5697-L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5697-L5698)

```diff
-           if (!(Kt instanceof It.d)) continue;
-           /^\d+$/.test(qt) && (dt.find((tt => tt.mimeType === Kt.mimeType && (0, Dt.ad)(tt.data, Kt.data))) || jt.push({
+           if (!(nJ instanceof RJ.c)) continue;
+           /^\d+$/.test(sJ) && (eJ.find((JJ => JJ.mimeType === nJ.mimeType && (0, PJ.pd)(JJ.data, nJ.data))) || ZJ.push({
```

#### 335. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5745` → after: `L5745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5745) · [Before (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5745)

```diff
-         return (0, Dt.H)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
+         return (0, PJ.L)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
```

#### 336. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5763` → after: `L5763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5763) · [Before (L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5763)

```diff
-           tt.codecStrings.length > 0 && (jt += `; codecs="${[...new Set(tt.codecStrings.filter(Boolean))].join(", ")}"`);
+           JJ.codecStrings.length > 0 && (ZJ += `; codecs="${[...new Set(JJ.codecStrings.filter(Boolean))].join(", ")}"`);
```

#### 337. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5775` → after: `L5775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5775) · [Before (L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5775)

```diff
-         (0, qt.W)(bt, tt.source._codec), (0, Dt.H)(bt), (0, Dt.H)(bt.decoderConfig), (0, Dt.H)(void 0 !== bt.decoderConfig.codedWidth), (0, Dt.H)(void 0 !== bt.decoderConfig.codedHeight);
+         (0, sJ.db)(cJ, JJ.source._codec), (0, PJ.L)(cJ), (0, PJ.L)(cJ.decoderConfig), (0, PJ.L)(void 0 !== cJ.decoderConfig.codedWidth), (0, PJ.L)(void 0 !== cJ.decoderConfig.codedHeight);
```

#### 338. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5778` → after: `L5778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5778) · [Before (L5778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5778)

```diff
-           Qt = void 0 === Kt || void 0 === Wt ? null : (0, Dt.Nc)({
+           xJ = void 0 === nJ || void 0 === WJ ? null : (0, PJ.cd)({
```

#### 339. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5797` → after: `L5797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5797) · [Before (L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5797)

```diff
-         return "vp9" === tt.source._codec ? Ct.codecPrivate = new Uint8Array((0, qt.F)(Ct.info.decoderConfig.codec)) : "av1" === tt.source._codec ? Ct.codecPrivate = new Uint8Array((0, qt.D)(Ct.info.decoderConfig.codec)) : "prores" === tt.source._codec && (Ct.codecPrivate = Dt.Qc … [truncated]
+         return "vp9" === JJ.source._codec ? FJ.codecPrivate = new Uint8Array((0, sJ.L)(FJ.info.decoderConfig.codec)) : "av1" === JJ.source._codec ? FJ.codecPrivate = new Uint8Array((0, sJ.H)(FJ.info.decoderConfig.codec)) : "prores" === JJ.source._codec && (FJ.codecPrivate = PJ.id … [truncated]
```

#### 340. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5802` → after: `L5802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5802) · [Before (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5802)

```diff
-         (0, qt.R)(bt, tt.source._codec), (0, Dt.H)(bt), (0, Dt.H)(bt.decoderConfig);
+         (0, sJ.Z)(cJ, JJ.source._codec), (0, PJ.L)(cJ), (0, PJ.L)(cJ.decoderConfig);
```

#### 341. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5811-L5812` → after: `L5811-L5812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5811-L5812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5811-L5812) · [Before (L5811-L5812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5811-L5812)

```diff
-           const bt = dt.f[tt.samplingFrequencyIndex],
-             qt = dt.b[tt.channelConfiguration];
+           const cJ = eJ.e[JJ.samplingFrequencyIndex],
+             sJ = eJ.d[JJ.channelConfiguration];
```

#### 342. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5814` → after: `L5814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5814) · [Before (L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5814)

```diff
-           Wt.description = (0, dt.j)({
+           WJ.description = (0, eJ.f)({
```

#### 343. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5839` → after: `L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5839) · [Before (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5839)

```diff
-         (0, qt.V)(jt), (0, Dt.H)(jt), (0, Dt.H)(jt.config);
+         (0, sJ.$)(ZJ), (0, PJ.L)(ZJ), (0, PJ.L)(ZJ.config);
```

#### 344. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5848` → after: `L5848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5848) · [Before (L5848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5848)

```diff
-           codecPrivate: Dt.Qc.encode(jt.config.description),
+           codecPrivate: PJ.id.encode(ZJ.config.description),
```

#### 345. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5867` → after: `L5867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5867) · [Before (L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5867)

```diff
-           void 0 !== tt.metadata.frameRate && (Wt = (0, Dt.xc)(Wt, tt.metadata.frameRate), Qt = (0, Dt.xc)(Qt, tt.metadata.frameRate));
+           void 0 !== JJ.metadata.frameRate && (WJ = (0, PJ.Oc)(WJ, JJ.metadata.frameRate), xJ = (0, PJ.Oc)(xJ, JJ.metadata.frameRate));
```

#### 346. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5901-L5903` → after: `L5901-L5903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5901-L5903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5901-L5903) · [Before (L5901-L5903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5901-L5903)

```diff
-           rt.j.lastIndex = 0, qt = qt.replace(rt.j, (tt => {
-             const jt = (0, rt.k)(tt.slice(1, -1)) - Kt;
-             return `<${(0,rt.i)(jt)}>`
+           pJ.f.lastIndex = 0, sJ = sJ.replace(pJ.f, (JJ => {
+             const ZJ = (0, pJ.g)(JJ.slice(1, -1)) - nJ;
+             return `<${(0,pJ.c)(ZJ)}>`
```

#### 347. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5905-L5907` → after: `L5905-L5907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5905-L5907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5905-L5907) · [Before (L5905-L5907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5905-L5907)

```diff
-           const Wt = Dt.Qc.encode(qt),
-             Qt = `${jt.settings??""}\n${jt.identifier??""}\n${jt.notes??""}`,
-             Ct = this.createInternalChunk(Wt, jt.timestamp, jt.duration, "key", Qt.trim() ? Dt.Qc.encode(Qt) : null);
+           const WJ = PJ.id.encode(sJ),
+             xJ = `${ZJ.settings??""}\n${ZJ.identifier??""}\n${ZJ.notes??""}`,
+             FJ = this.createInternalChunk(WJ, ZJ.timestamp, ZJ.duration, "key", xJ.trim() ? PJ.id.encode(xJ) : null);
```

#### 348. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5916` → after: `L5916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5916) · [Before (L5916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5916)

```diff
-           tt: for (;;) {
+           JJ: for (;;) {
```

#### 349. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5949` → after: `L5949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5949) · [Before (L5949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5949)

```diff
-         (0, Dt.jd)(jt.data, bt.pos, bt.pos + 3, Kt)
+         (0, PJ.yd)(ZJ.data, cJ.pos, cJ.pos + 3, nJ)
```

#### 350. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5970` → after: `L5970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5970) · [Before (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5970)

```diff
-           (0, Dt.H)(null !== this.currentClusterStartMsTimestamp), (0, Dt.H)(null !== this.currentClusterMaxMsTimestamp);
+           (0, PJ.L)(null !== this.currentClusterStartMsTimestamp), (0, PJ.L)(null !== this.currentClusterMaxMsTimestamp);
```

#### 351. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L5979` → after: `L5979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L5979) · [Before (L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L5979)

```diff
-             Wt.d._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${tt}.`), this.warnedAboutTooNegativeTimestamp = !0
+             WJ.e._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${JJ}.`), this.warnedAboutTooNegativeTimestamp = !0
```

#### 352. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6037` → after: `L6037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6037) · [Before (L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6037)

```diff
-         if ((0, Dt.H)(this.currentCluster), !this.format._options.appendOnly) {
+         if ((0, PJ.L)(this.currentCluster), !this.format._options.appendOnly) {
```

#### 353. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6043` → after: `L6043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6043) · [Before (L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6043)

```diff
-           (0, Dt.H)(null !== this.currentClusterStartMsTimestamp);
+           (0, PJ.L)(null !== this.currentClusterStartMsTimestamp);
```

#### 354. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6056` → after: `L6056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6056) · [Before (L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6056)

```diff
-         for (const [dt, qt] of bt)(0, Dt.H)(this.cues), this.cues.data.push({
+         for (const [eJ, sJ] of cJ)(0, PJ.L)(this.cues), this.cues.data.push({
```

#### 355. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6082` → after: `L6082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6082) · [Before (L6082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6082)

```diff
-         if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, Dt.H)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
+         if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, PJ.L)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
```

#### 356. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6086` → after: `L6086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6086) · [Before (L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6086)

```diff
-           this.segmentDuration.data = new ob(jt), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, Dt.H)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead … [truncated]
+           this.segmentDuration.data = new gc(ZJ), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, PJ.L)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead … [truncated]
```

#### 357. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6114` → after: `L6114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6114) · [Before (L6114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6114)

```diff
-       const tt = (0, Dt.Uc)(cb);
+       const JJ = (0, PJ.md)(Qc);
```

#### 358. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6118` → after: `L6118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6118) · [Before (L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6118)

```diff
-     bt(41439);
+     cJ(41595);
```

#### 359. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6122` → after: `L6122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6122) · [Before (L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6122)

```diff
-     bt(41446), bt(41457), bt(41367);
+     cJ(41604), cJ(41617), cJ(41511);
```

#### 360. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6128` → after: `L6128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6128) · [Before (L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6128)

```diff
-         return this.getSupportedCodecs().filter((tt => qt.o.includes(tt)))
+         return this.getSupportedCodecs().filter((JJ => sJ.t.includes(JJ)))
```

#### 361. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6131` → after: `L6131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6131) · [Before (L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6131)

```diff
-         return this.getSupportedCodecs().filter((tt => qt.d.includes(tt)))
+         return this.getSupportedCodecs().filter((JJ => sJ.c.includes(JJ)))
```

#### 362. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6134` → after: `L6134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6134) · [Before (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6134)

```diff
-         return this.getSupportedCodecs().filter((tt => qt.l.includes(tt)))
+         return this.getSupportedCodecs().filter((JJ => sJ.r.includes(JJ)))
```

#### 363. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6148` → after: `L6148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6148) · [Before (L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6148)

```diff
-         if (void 0 !== tt.minimumFragmentDuration && (!(0, Dt.Eb)(tt.minimumFragmentDuration) || tt.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
+         if (void 0 !== JJ.minimumFragmentDuration && (!(0, PJ.Rb)(JJ.minimumFragmentDuration) || JJ.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
```

#### 364. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6207` → after: `L6207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6207) · [Before (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6207)

```diff
-         return [...qt.o, ...qt.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...qt.l]
+         return [...sJ.t, ...sJ.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...sJ.r]
```

#### 365. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6227` → after: `L6227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6227) · [Before (L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6227)

```diff
-         return [...qt.o, ...qt.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...qt.l]
+         return [...sJ.t, ...sJ.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...sJ.r]
```

#### 366. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6244` → after: `L6244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6244) · [Before (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6244)

```diff
-         return [...qt.o, ...qt.d]
+         return [...sJ.t, ...sJ.c]
```

#### 367. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6255` → after: `L6255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6255) · [Before (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6255)

```diff
-         if (void 0 !== tt.minimumClusterDuration && (!(0, Dt.Eb)(tt.minimumClusterDuration) || tt.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
+         if (void 0 !== JJ.minimumClusterDuration && (!(0, PJ.Rb)(JJ.minimumClusterDuration) || JJ.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
```

#### 368. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6295` → after: `L6295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6295) · [Before (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6295)

```diff
-         return [...qt.o, ...qt.h, ...qt.j.filter((tt => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(tt))), ...qt.l]
+         return [...sJ.t, ...sJ.h, ...sJ.o.filter((JJ => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(JJ))), ...sJ.r]
```

#### 369. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6312` → after: `L6312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6312) · [Before (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6312)

```diff
-         return [...qt.o.filter((tt => ["vp8", "vp9", "av1"].includes(tt))), ...qt.d.filter((tt => ["opus", "vorbis"].includes(tt))), ...qt.l]
+         return [...sJ.t.filter((JJ => ["vp8", "vp9", "av1"].includes(JJ))), ...sJ.c.filter((JJ => ["opus", "vorbis"].includes(JJ))), ...sJ.r]
```

#### 370. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6328` → after: `L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6328) · [Before (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6328)

```diff
-   41367: (tt, jt, bt) => {
+   41511: (JJ, ZJ, cJ) => {
```

#### 371. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6330` → after: `L6330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6330) · [Before (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6330)

```diff
-       c: () => Rt
+       b: () => jJ
```

#### 372. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6332-L6340` → after: `L6332-L6340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6332-L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6332-L6340) · [Before (L6332-L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6332-L6340)

```diff
-     var dt = bt(41372),
-       qt = bt(41376),
-       Kt = bt(41379),
-       Wt = bt(41457),
-       Dt = bt(41428),
-       Qt = bt(41426),
-       Ct = bt(41406),
-       Jt = bt(41439),
-       Vt = bt(41393);
+     var eJ = cJ(41520),
+       sJ = cJ(41526),
+       nJ = cJ(41533),
+       WJ = cJ(41617),
+       PJ = cJ(41580),
+       xJ = cJ(41576),
+       FJ = cJ(41562),
+       iJ = cJ(41595),
+       hJ = cJ(41549);
```

#### 373. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6358-L6359` → after: `L6358-L6359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6358-L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6358-L6359) · [Before (L6358-L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6358-L6359)

```diff
-         const jt = (0, dt.Tc)(this.metadata.group),
-           bt = (0, dt.Tc)(tt.metadata.group);
+         const ZJ = (0, eJ.jd)(this.metadata.group),
+           cJ = (0, eJ.jd)(JJ.metadata.group);
```

#### 374. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6394` → after: `L6394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6394) · [Before (L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6394)

```diff
-       if (void 0 !== tt.languageCode && !(0, dt.vb)(tt.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
+       if (void 0 !== JJ.languageCode && !(0, eJ.Jb)(JJ.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
```

#### 375. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6396` → after: `L6396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6396) · [Before (L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6396)

```diff
-       if (void 0 !== tt.disposition && (0, qt.r)(tt.disposition), void 0 !== tt.maximumPacketCount && (!Number.isInteger(tt.maximumPacketCount) || tt.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
+       if (void 0 !== JJ.disposition && (0, sJ.s)(JJ.disposition), void 0 !== JJ.maximumPacketCount && (!Number.isInteger(JJ.maximumPacketCount) || JJ.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
```

#### 376. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6401` → after: `L6401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6401) · [Before (L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6401)

```diff
-     class Rt extends dt.k {
+     class jJ extends eJ.j {
```

#### 377. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6406` → after: `L6406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6406) · [Before (L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6406)

```diff
-         if ((0, dt.Kb)(jt)) throw new TypeError(tt);
+         if ((0, eJ.Vb)(ZJ)) throw new TypeError(JJ);
```

#### 378. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6410-L6413` → after: `L6410-L6413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6410-L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6410-L6413) · [Before (L6410-L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6410-L6413)

```diff
-         if (super(), this.state = "pending", this.defaultTrackGroup = new rt, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._ … [truncated]
-         if (!(tt.format instanceof Kt.k)) throw new TypeError("options.format must be an OutputFormat.");
-         if (!(tt.target instanceof Dt.k || tt.target instanceof Dt.j)) throw new TypeError("options.target must be a Target or a PathedTarget.");
-         if (tt.target instanceof Dt.k && this._rememberTarget(tt.target), void 0 !== tt.initTarget && !(tt.initTarget instanceof Dt.k) && "function" !== typeof tt.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolv … [truncated]
+         if (super(), this.state = "pending", this.defaultTrackGroup = new pJ, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._ … [truncated]
+         if (!(JJ.format instanceof nJ.i)) throw new TypeError("options.format must be an OutputFormat.");
+         if (!(JJ.target instanceof PJ.l || JJ.target instanceof PJ.h)) throw new TypeError("options.target must be a Target or a PathedTarget.");
+         if (JJ.target instanceof PJ.l && this._rememberTarget(JJ.target), void 0 !== JJ.initTarget && !(JJ.initTarget instanceof PJ.l) && "function" !== typeof JJ.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolv … [truncated]
```

#### 379. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6415` → after: `L6415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6415) · [Before (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6415)

```diff
-         this.format = tt.format, this.YJ = tt.target, this._onFinalize = tt.onFinalize ?? null, this._initTarget = tt.initTarget ?? null, this._initTarget instanceof Dt.k && this._rememberTarget(this._initTarget), this._muxer = tt.format._createMuxer(this)
+         this.format = JJ.format, this.mh = JJ.target, this._onFinalize = JJ.onFinalize ?? null, this._initTarget = JJ.initTarget ?? null, this._initTarget instanceof PJ.l && this._rememberTarget(this._initTarget), this._muxer = JJ.format._createMuxer(this)
```

#### 380. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6418-L6419` → after: `L6418-L6419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6418-L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6418-L6419) · [Before (L6418-L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6418-L6419)

```diff
-         (0, dt.H)(this.YJ instanceof Dt.j);
-         const jt = this.YJ.getTarget(tt),
+         (0, eJ.L)(this.mh instanceof PJ.h);
+         const ZJ = this.mh.getTarget(JJ),
```

#### 381. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6421` → after: `L6421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6421) · [Before (L6421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6421)

```diff
-             if (!(tt instanceof Dt.k)) throw new TypeError("getTarget must return a Target.");
+             if (!(JJ instanceof PJ.l)) throw new TypeError("getTarget must return a Target.");
```

#### 382. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6424` → after: `L6424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6424) · [Before (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6424)

```diff
-         return (0, dt.Kb)(jt) ? jt.then(bt) : bt(jt)
+         return (0, eJ.Vb)(ZJ) ? ZJ.then(cJ) : cJ(ZJ)
```

#### 383. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6427` → after: `L6427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6427) · [Before (L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6427)

```diff
-         (0, dt.H)(this.YJ instanceof Dt.j);
+         (0, eJ.L)(this.mh instanceof PJ.h);
```

#### 384. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6441` → after: `L6441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6441) · [Before (L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6441)

```diff
-         if ((0, dt.H)(null !== this._initTarget), this._initTarget instanceof Dt.k) return this._initTarget;
+         if ((0, eJ.L)(null !== this._initTarget), this._initTarget instanceof PJ.l) return this._initTarget;
```

#### 385. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6451-L6452` → after: `L6451-L6452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6451-L6452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6451-L6452) · [Before (L6451-L6452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6451-L6452)

```diff
-         if (this.YJ instanceof Dt.k) return this._emit("target", {
-           target: this.YJ,
+         if (this.mh instanceof PJ.l) return this._emit("target", {
+           target: this.mh,
```

#### 386. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6455` → after: `L6455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6455) · [Before (L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6455)

```diff
-         }), this._rootTarget = this.YJ, this.YJ;
+         }), this._rootTarget = this.mh, this.mh;
```

#### 387. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6457` → after: `L6457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6457) · [Before (L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6457)

```diff
-             path: this.YJ.rootPath,
+             path: this.mh.rootPath,
```

#### 388. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6467` → after: `L6467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6467) · [Before (L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6467)

```diff
-         return (0, dt.Kb)(jt) ? this._rootTargetPromise = jt.then(bt) : bt(jt)
+         return (0, eJ.Vb)(ZJ) ? this._rootTargetPromise = ZJ.then(cJ) : cJ(ZJ)
```

#### 389. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6472` → after: `L6472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6472) · [Before (L6472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6472)

```diff
-             bt = new Qt.e(jt, "boolean" === typeof tt ? tt : tt(jt));
+             cJ = new xJ.b(ZJ, "boolean" === typeof JJ ? JJ : JJ(ZJ));
```

#### 390. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6478-L6479` → after: `L6478-L6479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6478-L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6478-L6479) · [Before (L6478-L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6478-L6479)

```diff
-         if (!(tt instanceof Wt.o)) throw new TypeError("source must be a VideoSource.");
-         if (it(jt), void 0 !== jt.rotation && ![0, 90, 180, 270].includes(jt.rotation)) throw new TypeError(`Invalid video rotation: ${jt.rotation}. Has to be 0, 90, 180 or 270.`);
+         if (!(JJ instanceof WJ.p)) throw new TypeError("source must be a VideoSource.");
+         if (qJ(ZJ), void 0 !== ZJ.rotation && ![0, 90, 180, 270].includes(ZJ.rotation)) throw new TypeError(`Invalid video rotation: ${ZJ.rotation}. Has to be 0, 90, 180 or 270.`);
```

#### 391. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6482` → after: `L6482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6482) · [Before (L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6482)

```diff
-         if (void 0 !== jt.frameRate && (!Number.isFinite(jt.frameRate) || jt.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${jt.frameRate}. Must be a positive number.`);
+         if (void 0 !== ZJ.frameRate && (!Number.isFinite(ZJ.frameRate) || ZJ.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${ZJ.frameRate}. Must be a positive number.`);
```

#### 392. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6485` → after: `L6485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6485) · [Before (L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6485)

```diff
-         if (void 0 !== jt.decoderConfig && (0, Vt.W)({
+         if (void 0 !== ZJ.decoderConfig && (0, hJ.db)({
```

#### 393. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6488` → after: `L6488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6488) · [Before (L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6488)

```diff
-           if (!(jt.primingPacket instanceof Jt.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
+           if (!(ZJ.primingPacket instanceof iJ.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
```

#### 394. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6498-L6499` → after: `L6498-L6499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6498-L6499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6498-L6499) · [Before (L6498-L6499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6498-L6499)

```diff
-         if (!(tt instanceof Wt.d)) throw new TypeError("source must be an AudioSource.");
-         if (it(jt), void 0 !== jt.decoderConfig && (0, Vt.R)({
+         if (!(JJ instanceof WJ.e)) throw new TypeError("source must be an AudioSource.");
+         if (qJ(ZJ), void 0 !== ZJ.decoderConfig && (0, hJ.Z)({
```

#### 395. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6502` → after: `L6502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6502) · [Before (L6502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6502)

```diff
-           if (!(jt.primingPacket instanceof Jt.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
+           if (!(ZJ.primingPacket instanceof iJ.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
```

#### 396. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6512` → after: `L6512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6512) · [Before (L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6512)

```diff
-         if (!(tt instanceof Wt.k)) throw new TypeError("source must be a SubtitleSource.");
+         if (!(JJ instanceof WJ.l)) throw new TypeError("source must be a SubtitleSource.");
```

#### 397. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6520` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6520) · [Before (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6520)

```diff
-         if ((0, qt.o)(tt), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
+         if ((0, sJ.p)(JJ), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
```

#### 398. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6529` → after: `L6529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6529) · [Before (L6529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6529)

```diff
-         if (bt === dt) throw new Error(0 === dt ? `${this.format._name} does not support ${tt.type} tracks.` : `${this.format._name} does not support more than ${dt} ${tt.type} track` + (1 === dt ? "" : "s") + ".");
+         if (cJ === eJ) throw new Error(0 === eJ ? `${this.format._name} does not support ${JJ.type} tracks.` : `${this.format._name} does not support more than ${eJ} ${JJ.type} track` + (1 === eJ ? "" : "s") + ".");
```

#### 399. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6531` → after: `L6531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6531) · [Before (L6531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6531)

```diff
-         if (this.tracks.length === qt) throw new Error(`${this.format._name} does not support more than ${qt} tracks` + (1 === qt ? "" : "s") + " in total.");
+         if (this.tracks.length === sJ) throw new Error(`${this.format._name} does not support more than ${sJ} tracks` + (1 === sJ ? "" : "s") + " in total.");
```

#### 400. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6535` → after: `L6535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6535) · [Before (L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6535)

```diff
-           if (!jt.includes(tt.source._codec)) throw new Error(`Codec '${tt.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${jt.map((tt=>`'${tt}'`)).join(", ")}.` + this.format._codecUnsupportedHint(tt.source._codec))
+           if (!ZJ.includes(JJ.source._codec)) throw new Error(`Codec '${JJ.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${ZJ.map((JJ=>`'${JJ}'`)).join(", ")}.` + this.format._codecUnsupportedHint(JJ.source._codec))
```

#### 401. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6539` → after: `L6539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6539) · [Before (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6539)

```diff
-           if (!jt.includes(tt.source._codec)) throw new Error(`Codec '${tt.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${jt.map((tt=>`'${tt}'`)).join(", ")}.` + this.format._codecUnsupportedHint(tt.source._codec))
+           if (!ZJ.includes(JJ.source._codec)) throw new Error(`Codec '${JJ.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${ZJ.map((JJ=>`'${JJ}'`)).join(", ")}.` + this.format._codecUnsupportedHint(JJ.source._codec))
```

#### 402. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6543` → after: `L6543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6543) · [Before (L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6543)

```diff
-           if (!jt.includes(tt.source._codec)) throw new Error(`Codec '${tt.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${jt.map((tt=>`'${tt}'`)).join(", ")}.` + this.format._codecUnsupportedHint(tt.source._codec))
+           if (!ZJ.includes(JJ.source._codec)) throw new Error(`Codec '${JJ.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${ZJ.map((JJ=>`'${JJ}'`)).join(", ")}.` + this.format._codecUnsupportedHint(JJ.source._codec))
```

#### 403. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6560` → after: `L6560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6560) · [Before (L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6560)

```diff
-           if (jt < dt) throw new Error(dt === tt[bt].max ? `${this.format._name} requires exactly ${dt} ${bt} track${1===dt?"":"s"}.` : `${this.format._name} requires at least ${dt} ${bt} track${1===dt?"":"s"}.`)
+           if (ZJ < eJ) throw new Error(eJ === JJ[cJ].max ? `${this.format._name} requires exactly ${eJ} ${cJ} track${1===eJ?"":"s"}.` : `${this.format._name} requires at least ${eJ} ${cJ} track${1===eJ?"":"s"}.`)
```

#### 404. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6563` → after: `L6563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6563) · [Before (L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6563)

```diff
-         if (this.tracks.length < jt) throw new Error(jt === tt.total.max ? `${this.format._name} requires exactly ${jt} track` + (1 === jt ? "" : "s") + "." : `${this.format._name} requires at least ${jt} track` + (1 === jt ? "" : "s") + ".");
+         if (this.tracks.length < ZJ) throw new Error(ZJ === JJ.total.max ? `${this.format._name} requires exactly ${ZJ} track` + (1 === ZJ ? "" : "s") + "." : `${this.format._name} requires at least ${ZJ} track` + (1 === ZJ ? "" : "s") + ".");
```

#### 405. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6565` → after: `L6565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6565) · [Before (L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6565)

```diff
-         return this._startPromise ? (Ct.d._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
+         return this._startPromise ? (FJ.e._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
```

#### 406. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6590` → after: `L6590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6590) · [Before (L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6590)

```diff
-         })() : void("finalized" === this.state && Ct.d._warn("Output has already been finalized."))
+         })() : void("finalized" === this.state && FJ.e._warn("Output has already been finalized."))
```

#### 407. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6595` → after: `L6595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6595) · [Before (L6595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6595)

```diff
-         return this._finalizePromise ? (Ct.d._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
+         return this._finalizePromise ? (FJ.e._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
```

#### 408. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6614` → after: `L6614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6614) · [Before (L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6614)

```diff
-   41439: (tt, jt, bt) => {
+   41595: (JJ, ZJ, cJ) => {
```

#### 409. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6616-L6617` → after: `L6616-L6617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6616-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6616-L6617) · [Before (L6616-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6616-L6617)

```diff
-       b: () => Kt,
-       d: () => qt
+       c: () => nJ,
+       f: () => sJ
```

#### 410. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6619` → after: `L6619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6619) · [Before (L6619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6619)

```diff
-     var dt = bt(41372);
+     var eJ = cJ(41520);
```

#### 411. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6642` → after: `L6642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6642) · [Before (L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6642)

```diff
-         return Math.trunc(dt.r * this.timestamp)
+         return Math.trunc(eJ.u * this.timestamp)
```

#### 412. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6645` → after: `L6645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6645) · [Before (L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6645)

```diff
-         return Math.trunc(dt.r * this.duration)
+         return Math.trunc(eJ.u * this.duration)
```

#### 413. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6696` → after: `L6696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6696) · [Before (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6696)

```diff
-   41449: (tt, jt, bt) => {
+   41610: (JJ, ZJ, cJ) => {
```

#### 414. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6698-L6702` → after: `L6698-L6702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6698-L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6698-L6702) · [Before (L6698-L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6698-L6702)

```diff
-       e: () => st,
-       i: () => It,
-       l: () => Pt,
-       n: () => ht,
-       p: () => lt
+       b: () => VJ,
+       d: () => RJ,
+       f: () => KJ,
+       j: () => uJ,
+       m: () => wJ
```

#### 415. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6704-L6705` → after: `L6704-L6705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6704-L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6704-L6705) · [Before (L6704-L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6704-L6705)

```diff
-     var dt = bt(41372),
-       qt = bt(41406),
+     var eJ = cJ(41520),
+       sJ = cJ(41562),
```

#### 416. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6761` → after: `L6761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6761) · [Before (L6761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6761)

```diff
-     (0, dt.hc)();
+     (0, eJ.Cc)();
```

#### 417. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6767` → after: `L6767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6767) · [Before (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6767)

```diff
-       "video" === tt.type ? (jt - Dt >= 1e3 && (qt.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Dt = jt), "undefined" !== typeof V … [truncated]
+       "video" === JJ.type ? (ZJ - PJ >= 1e3 && (sJ.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), PJ = ZJ), "undefined" !== typeof V … [truncated]
```

#### 418. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6790` → after: `L6790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6790) · [Before (L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6790)

```diff
-         return Math.trunc(dt.r * this.timestamp)
+         return Math.trunc(eJ.u * this.timestamp)
```

#### 419. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6793` → after: `L6793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6793) · [Before (L6793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6793)

```diff
-         return Math.trunc(dt.r * this.duration)
+         return Math.trunc(eJ.u * this.duration)
```

#### 420. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6816` → after: `L6816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6816) · [Before (L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6816)

```diff
-           if (void 0 !== jt.visibleRect && (0, dt.dd)(jt.visibleRect, "init.visibleRect"), void 0 !== jt.displayWidth && (!Number.isInteger(jt.displayWidth) || jt.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
+           if (void 0 !== ZJ.visibleRect && (0, eJ.rd)(ZJ.visibleRect, "init.visibleRect"), void 0 !== ZJ.displayWidth && (!Number.isInteger(ZJ.displayWidth) || ZJ.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
```

#### 421. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6837` → after: `L6837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6837) · [Before (L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6837)

```diff
-           }, void 0 !== jt.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? jt.displayWidth : jt.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? jt.displayHeight : jt.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squa … [truncated]
+           }, void 0 !== ZJ.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? ZJ.displayWidth : ZJ.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? ZJ.displayHeight : ZJ.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squa … [truncated]
```

#### 422. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6843` → after: `L6843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6843) · [Before (L6843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6843)

```diff
-           void 0 !== jt?.visibleRect && (0, dt.dd)(jt.visibleRect, "init.visibleRect"), this._data = tt, this._layout = null, this.format = tt.format, this.visibleRect = {
+           void 0 !== ZJ?.visibleRect && (0, eJ.rd)(ZJ.visibleRect, "init.visibleRect"), this._data = JJ, this._layout = null, this.format = JJ.format, this.visibleRect = {
```

#### 423. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6855-L6857` → after: `L6855-L6857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6855-L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6855-L6857) · [Before (L6855-L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6855-L6857)

```diff
-           if (void 0 !== jt.visibleRect && (0, dt.dd)(jt.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new It(new VideoFrame(tt, {
-             timestamp: Math.trunc(jt.timestamp * dt.r),
-             duration: Math.trunc((jt.duration ?? 0) * dt.r) || void 0,
+           if (void 0 !== ZJ.visibleRect && (0, eJ.rd)(ZJ.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new RJ(new VideoFrame(JJ, {
+             timestamp: Math.trunc(ZJ.timestamp * eJ.u),
+             duration: Math.trunc((ZJ.duration ?? 0) * eJ.u) || void 0,
```

#### 424. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6876` → after: `L6876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6876) · [Before (L6876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6876)

```diff
-               alpha: (0, dt.ub)(),
+               alpha: (0, eJ.Fb)(),
```

#### 425. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6910` → after: `L6910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6910) · [Before (L6910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6910)

```diff
-         this.encodeOptions = jt?.encodeOptions ?? {}, this.pixelAspectRatio = (0, dt.Nc)({
+         this.encodeOptions = ZJ?.encodeOptions ?? {}, this.pixelAspectRatio = (0, eJ.cd)({
```

#### 426. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6920` → after: `L6920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6920) · [Before (L6920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6920)

```diff
-         return (0, dt.H)(null !== this._data), this._data instanceof Jt ? new It(this._data, {
+         return (0, eJ.L)(null !== this._data), this._data instanceof iJ ? new RJ(this._data, {
```

#### 427. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6932` → after: `L6932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6932) · [Before (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6932)

```diff
-         }) : this._data instanceof Uint8Array ? ((0, dt.H)(this._layout), new It(this._data, {
+         }) : this._data instanceof Uint8Array ? ((0, eJ.L)(this._layout), new RJ(this._data, {
```

#### 428. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6974` → after: `L6974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6974) · [Before (L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6974)

```diff
-         if (!(0, dt.ob)(tt)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
+         if (!(0, eJ.Cb)(JJ)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
```

#### 429. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6977` → after: `L6977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6977) · [Before (L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6977)

```diff
-         if ((0, dt.H)(null !== this._data), Rt(this._data)) return this._data.copyTo(tt, jt);
+         if ((0, eJ.L)(null !== this._data), jJ(this._data)) return this._data.copyTo(JJ, ZJ);
```

#### 430. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6998` → after: `L6998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L6998) · [Before (L6998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L6998)

```diff
-               if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(dt.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${dt.format}' instead.`);
+               if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(eJ.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${eJ.format}' instead.`);
```

#### 431. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7008-L7010` → after: `L7008-L7010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7008-L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7008-L7010) · [Before (L7008-L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7008-L7010)

```diff
-         (0, dt.H)(this.format);
-         const qt = (0, dt.Yc)(tt);
-         if (qt.byteLength < bt.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${bt.allocationSize}, Available: ${qt.byteLength}`);
+         (0, eJ.L)(this.format);
+         const sJ = (0, eJ.nd)(JJ);
+         if (sJ.byteLength < cJ.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${cJ.allocationSize}, Available: ${sJ.byteLength}`);
```

#### 432. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7015` → after: `L7015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7015) · [Before (L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7015)

```diff
-           if ((0, dt.Kb)(tt) && (tt = await tt), !Array.isArray(tt) || tt.some((tt => !(tt.data instanceof Uint8Array) || !Number.isInteger(tt.stride) || tt.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a  … [truncated]
+           if ((0, eJ.Vb)(JJ) && (JJ = await JJ), !Array.isArray(JJ) || JJ.some((JJ => !(JJ.data instanceof Uint8Array) || !Number.isInteger(JJ.stride) || JJ.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a  … [truncated]
```

#### 433. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7017` → after: `L7017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7017) · [Before (L7017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7017)

```diff
-         } else if (this._data instanceof Uint8Array)(0, dt.H)(this._layout), (0, dt.H)(this._layout.length === Dt.length), Qt = this._layout.map(((tt, jt) => {
+         } else if (this._data instanceof Uint8Array)(0, eJ.L)(this._layout), (0, eJ.L)(this._layout.length === PJ.length), xJ = this._layout.map(((JJ, ZJ) => {
```

#### 434. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7026` → after: `L7026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7026) · [Before (L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7026)

```diff
-           (0, dt.H)(tt);
+           (0, eJ.L)(JJ);
```

#### 435. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7029` → after: `L7029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7029) · [Before (L7029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7029)

```diff
-             data: (0, dt.Yc)(jt.data),
+             data: (0, eJ.nd)(ZJ.data),
```

#### 436. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7072` → after: `L7072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7072) · [Before (L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7072)

```diff
-         if ((0, dt.H)(null !== this._data), this._data instanceof Jt) {
+         if ((0, eJ.L)(null !== this._data), this._data instanceof iJ) {
```

#### 437. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7075` → after: `L7075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7075) · [Before (L7075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7075)

```diff
-           if ((0, dt.Kb)(tt)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
+           if ((0, eJ.Vb)(JJ)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
```

#### 438. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7100` → after: `L7100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7100) · [Before (L7100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7100)

```diff
-         }) : this._data instanceof Uint8Array ? ((0, dt.H)(this._layout), new VideoFrame(this._data, {
+         }) : this._data instanceof Uint8Array ? ((0, eJ.L)(this._layout), new VideoFrame(this._data, {
```

#### 439. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7223` → after: `L7223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7223) · [Before (L7223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7223)

```diff
-         if ((0, dt.H)(null !== this._data), this._data instanceof Jt || this._data instanceof Uint8Array) {
+         if ((0, eJ.L)(null !== this._data), this._data instanceof iJ || this._data instanceof Uint8Array) {
```

#### 440. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7242` → after: `L7242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7242) · [Before (L7242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7242)

```diff
-         } = (0, dt.X)(this.rotation, this.flip, tt.rotate ?? 0, tt.flip ?? !1), [qt, Kt] = jt % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
+         } = (0, eJ.eb)(this.rotation, this.flip, JJ.rotate ?? 0, JJ.flip ?? !1), [sJ, nJ] = ZJ % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
```

#### 441. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7249` → after: `L7249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7249) · [Before (L7249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7249)

```diff
-         void 0 !== tt.width && void 0 === tt.height ? (Jt = tt.width, Vt = Jt / Ct) : void 0 === tt.width && void 0 !== tt.height ? (Vt = tt.height, Jt = Vt * Ct) : void 0 !== tt.width && void 0 !== tt.height ? (Jt = tt.width, Vt = tt.height) : (Jt = Dt, Vt = Qt), Jt = (0, dt.yc) … [truncated]
+         void 0 !== JJ.width && void 0 === JJ.height ? (iJ = JJ.width, hJ = iJ / FJ) : void 0 === JJ.width && void 0 !== JJ.height ? (hJ = JJ.height, iJ = hJ * FJ) : void 0 !== JJ.width && void 0 !== JJ.height ? (iJ = JJ.width, hJ = JJ.height) : (iJ = PJ, hJ = xJ), iJ = (0, eJ.Qc) … [truncated]
```

#### 442. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7266` → after: `L7266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7266) · [Before (L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7266)

```diff
-           if ((0, dt.Kb)(tt) && (tt = await tt), null !== tt) return tt
+           if ((0, eJ.Vb)(JJ) && (JJ = await JJ), null !== JJ) return JJ
```

#### 443. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7331` → after: `L7331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7331) · [Before (L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7331)

```diff
-       return nt.length >= 3 && nt.splice((0, dt.F)(nt, (tt => tt.age)), 1), nt.push({
+       return tJ.length >= 3 && tJ.splice((0, eJ.E)(tJ, (JJ => JJ.age)), 1), tJ.push({
```

#### 444. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7345-L7350` → after: `L7345-L7350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7345-L7350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7345-L7350) · [Before (L7345-L7350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7345-L7350)

```diff
-           const jt = Object.keys(dt.g);
-           if (null != tt.primaries && !jt.includes(tt.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${jt.join(", ")}.`);
-           const bt = Object.keys(dt.s);
-           if (null != tt.transfer && !bt.includes(tt.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${bt.join(", ")}.`);
-           const qt = Object.keys(dt.n);
-           if (null != tt.matrix && !qt.includes(tt.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${qt.join(", ")}.`);
+           const ZJ = Object.keys(eJ.f);
+           if (null != JJ.primaries && !ZJ.includes(JJ.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${ZJ.join(", ")}.`);
+           const cJ = Object.keys(eJ.x);
+           if (null != JJ.transfer && !cJ.includes(JJ.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${cJ.join(", ")}.`);
+           const sJ = Object.keys(eJ.p);
+           if (null != JJ.matrix && !sJ.includes(JJ.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${sJ.join(", ")}.`);
```

#### 445. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7370` → after: `L7370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7370) · [Before (L7370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7370)

```diff
-         return (0, dt.H)(Wt >= 0), (0, dt.H)(Dt >= 0), {
+         return (0, eJ.L)(WJ >= 0), (0, eJ.L)(PJ >= 0), {
```

#### 446. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7492` → after: `L7492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7492) · [Before (L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7492)

```diff
-             (0, dt.G)(tt), (0, dt.H)(!1)
+             (0, eJ.H)(JJ), (0, eJ.L)(!1)
```

#### 447. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7540` → after: `L7540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7540) · [Before (L7540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7540)

```diff
-         if (void 0 !== bt && bt.length !== qt) throw new TypeError(`Layout must have ${qt} planes.`);
+         if (void 0 !== cJ && cJ.length !== sJ) throw new TypeError(`Layout must have ${sJ} planes.`);
```

#### 448. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7559` → after: `L7559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7559) · [Before (L7559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7559)

```diff
-             if (tt.stride < Vt.sourceWidthBytes) throw new TypeError(`Stride for plane ${Qt} is too small.`);
+             if (JJ.stride < hJ.sourceWidthBytes) throw new TypeError(`Stride for plane ${xJ} is too small.`);
```

#### 449. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7584` → after: `L7584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7584) · [Before (L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7584)

```diff
-         return Math.trunc(dt.r * this.timestamp)
+         return Math.trunc(eJ.u * this.timestamp)
```

#### 450. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7587` → after: `L7587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7587) · [Before (L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7587)

```diff
-         return Math.trunc(dt.r * this.duration)
+         return Math.trunc(eJ.u * this.duration)
```

#### 451. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7639` → after: `L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7639) · [Before (L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7639)

```diff
-         return (Kt ? dt : dt * this.numberOfChannels) * qt
+         return (nJ ? eJ : eJ * this.numberOfChannels) * sJ
```

#### 452. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7642` → after: `L7642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7642) · [Before (L7642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7642)

```diff
-         if (!(0, dt.ob)(tt)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
+         if (!(0, eJ.Cb)(JJ)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
```

#### 453. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7663` → after: `L7663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7663) · [Before (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7663)

```diff
-         const pt = void 0 !== qt ? qt : Ct - Vt;
+         const SJ = void 0 !== sJ ? sJ : FJ - hJ;
```

#### 454. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7669` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7669) · [Before (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7669)

```diff
-         const nt = (Tt ? pt : pt * Jt) * It;
+         const tJ = (CJ ? SJ : SJ * iJ) * RJ;
```

#### 455. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7671` → after: `L7671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7671) · [Before (L7671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7671)

```diff
-         const ot = (0, dt.Uc)(tt),
+         const gJ = (0, eJ.md)(JJ),
```

#### 456. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7674` → after: `L7674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7674) · [Before (L7674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7674)

```diff
-           if ((0, dt.Pb)() && Jt > 2 && Qt !== Dt) return void Zt(this._data, ot, Dt, Qt, Jt, Wt, Vt, pt);
+           if ((0, eJ.bc)() && iJ > 2 && xJ !== PJ) return void OJ(this._data, gJ, PJ, xJ, iJ, WJ, hJ, SJ);
```

#### 457. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7696` → after: `L7696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7696) · [Before (L7696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7696)

```diff
-             if (jt.byteLength !== bt) throw new TypeError(`Data plane ${tt} has invalid size. Expected exactly ${bt} bytes, got ${jt.byteLength} bytes.`);
+             if (ZJ.byteLength !== cJ) throw new TypeError(`Data plane ${JJ} has invalid size. Expected exactly ${cJ} bytes, got ${ZJ.byteLength} bytes.`);
```

#### 458. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7710` → after: `L7710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7710) · [Before (L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7710)

```diff
-         else if ((0, dt.H)("f32-planar" === Dt), Tt) lt = new Uint8Array(this._data.allocationSize({
+         else if ((0, eJ.L)("f32-planar" === PJ), CJ) wJ = new Uint8Array(this._data.allocationSize({
```

#### 459. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7727` → after: `L7727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7727) · [Before (L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7727)

```diff
-         const Bt = (0, dt.Uc)(lt);
+         const LJ = (0, eJ.md)(wJ);
```

#### 460. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7731` → after: `L7731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7731) · [Before (L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7731)

```diff
-             tt = zt ? (Wt * Ct + (dt + Vt)) * Rt : ((dt + Vt) * Jt + Wt) * Rt;
+             JJ = IJ ? (WJ * FJ + (eJ + hJ)) * jJ : ((eJ + hJ) * iJ + WJ) * jJ;
```

#### 461. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7736` → after: `L7736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7736) · [Before (L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7736)

```diff
-               jt = zt ? (tt * Ct + (dt + Vt)) * Rt : ((dt + Vt) * Jt + tt) * Rt;
+               ZJ = IJ ? (JJ * FJ + (eJ + hJ)) * jJ : ((eJ + hJ) * iJ + JJ) * jJ;
```

#### 462. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7963` → after: `L7963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7963) · [Before (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7963)

```diff
-             return (tt, jt, bt) => tt.setUint8(jt, (0, dt.R)(Math.round(128 * bt) + 128, 0, 255));
+             return (JJ, ZJ, cJ) => JJ.setUint8(ZJ, (0, eJ.Y)(Math.round(128 * cJ) + 128, 0, 255));
```

#### 463. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7966` → after: `L7966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7966) · [Before (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7966)

```diff
-             return (tt, jt, bt) => tt.setInt16(jt, (0, dt.R)(Math.round(32768 * bt), -32768, 32767), !0);
+             return (JJ, ZJ, cJ) => JJ.setInt16(ZJ, (0, eJ.Y)(Math.round(32768 * cJ), -32768, 32767), !0);
```

#### 464. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7969` → after: `L7969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7969) · [Before (L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7969)

```diff
-             return (tt, jt, bt) => tt.setInt32(jt, (0, dt.R)(Math.round(2147483648 * bt), -2147483648, 2147483647), !0);
+             return (JJ, ZJ, cJ) => JJ.setInt32(ZJ, (0, eJ.Y)(Math.round(2147483648 * cJ), -2147483648, 2147483647), !0);
```

#### 465. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L7999` → after: `L7999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R7999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L7999) · [Before (L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L7999)

```diff
-               Kt = (0, dt.Uc)(qt);
+               nJ = (0, eJ.md)(sJ);
```

#### 466. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L8011` → after: `L8011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R8011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L8011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L8011) · [Before (L8011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L8011)

```diff
-               It = (0, dt.Uc)(qt);
+               RJ = (0, eJ.md)(sJ);
```

#### 467. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L8024` → after: `L8024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R8024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L8024) · [Before (L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L8024)

```diff
-             Wt = (0, dt.Uc)(qt);
+             WJ = (0, eJ.md)(sJ);
```

#### 468. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L8038` → after: `L8038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R8038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L8038) · [Before (L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L8038)

```diff
-             Wt = (0, dt.Uc)(qt);
+             WJ = (0, eJ.md)(sJ);
```

#### 469. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L8071` → after: `L8071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R8071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L8071) · [Before (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L8071)

```diff
-   41419: (tt, jt, bt) => {
+   41573: (JJ, ZJ, cJ) => {
```

#### 470. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L8073-L8076` → after: `L8073-L8076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R8073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L8073-L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L8073-L8076) · [Before (L8073-L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L8073-L8076)

```diff
-       e: () => Wt,
-       i: () => Ct,
-       j: () => Kt,
-       k: () => Qt
+       b: () => WJ,
+       c: () => FJ,
+       f: () => nJ,
+       g: () => xJ
```

#### 471. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L8134` → after: `L8134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R8134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L8134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L8134) · [Before (L8134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L8134)

```diff
-   41428: (tt, jt, bt) => {
+   41580: (JJ, ZJ, cJ) => {
```

#### 472. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L8137-L8140` → after: `L8137-L8140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R8137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L8137-L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L8137-L8140) · [Before (L8137-L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L8137-L8140)

```diff
-       d: () => Ct,
-       g: () => Jt,
-       j: () => pt,
-       k: () => Wt
+       b: () => FJ,
+       f: () => iJ,
+       h: () => SJ,
+       l: () => WJ
```

#### 473. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L8142-L8143` → after: `L8142-L8143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R8142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L8142-L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L8142-L8143) · [Before (L8142-L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L8142-L8143)

```diff
-     var qt = bt(41437),
-       Kt = bt(41372);
+     var sJ = cJ(41587),
+       nJ = cJ(41520);
```

#### 474. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L8145` → after: `L8145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R8145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L8145) · [Before (L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L8145)

```diff
-     class Wt extends Kt.k {
+     class WJ extends nJ.j {
```

#### 475. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L8242` → after: `L8242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L8242) · [Before (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L8242)

```diff
-   41412: (tt, jt, bt) => {
+   41564: (JJ, ZJ, cJ) => {
```

#### 476. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L8244` → after: `L8244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R8244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L8244) · [Before (L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L8244)

```diff
-       c: () => dt
+       d: () => eJ
```

#### 477. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L8248` → after: `L8248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R8248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L8248) · [Before (L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L8248)

```diff
-   41426: (tt, jt, bt) => {
+   41576: (JJ, ZJ, cJ) => {
```

#### 478. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L8250` → after: `L8250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R8250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L8250) · [Before (L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L8250)

```diff
-       e: () => qt
+       b: () => sJ
```

#### 479. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L8252` → after: `L8252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R8252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L8252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L8252) · [Before (L8252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L8252)

```diff
-     var dt = bt(41372);
+     var eJ = cJ(41520);
```

#### 480. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L8259` → after: `L8259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R8259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L8259) · [Before (L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L8259)

```diff
-         (0, dt.H)(!this.started), this.target._start(), this.started = !0
+         (0, eJ.L)(!this.started), this.target._start(), this.started = !0
```

#### 481. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L8262` → after: `L8262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R8262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L8262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L8262) · [Before (L8262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L8262)

```diff
-         (0, dt.H)(this.started && !this.finalized), this.maybeTrackWrites(tt), this.target._write(tt, this.pos), this.pos += tt.byteLength
+         (0, eJ.L)(this.started && !this.finalized), this.maybeTrackWrites(JJ), this.target._write(JJ, this.pos), this.pos += JJ.byteLength
```

#### 482. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L8271` → after: `L8271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R8271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L8271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L8271) · [Before (L8271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L8271)

```diff
-         return (0, dt.H)(this.started && !this.finalized), this.target._flush()
+         return (0, eJ.L)(this.started && !this.finalized), this.target._flush()
```

#### 483. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L8274` → after: `L8274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R8274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/237.js#L8274) · [Before (L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/237.js#L8274)

```diff
-         (0, dt.H)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
+         (0, eJ.L)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/238.js` (2ftl9.b431fc5e → 75ii39.2d2d305d)

- **File**: `bundles/bloxd.io/chunks/js/238.js` (113 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf)

#### 1. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L4)

```diff
-   53874: (tt, jt, bt) => {
+   54084: (JJ, ZJ, cJ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L9-L11)

```diff
-     var dt = bt(39409),
-       qt = bt(111),
-       Kt = bt(1218);
+     var eJ = cJ(39407),
+       sJ = cJ(119),
+       nJ = cJ(1220);
```

#### 3. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L14)

```diff
-       return (0, qt.isDiscordClient)() ? `https://${Kt.d.discordDomain}/${tt.href}` : tt.href
+       return (0, sJ.isDiscordClient)() ? `https://${nJ.e.discordDomain}/${JJ.href}` : JJ.href
```

#### 4. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L17-L18` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L17-L18) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L17-L18)

```diff
-       scriptUrl: Wt(new bt.U(bt(53878))),
-       wasmBinaryUrl: Wt(new bt.U(bt(53880)))
+       scriptUrl: WJ(new cJ.U(cJ(54089))),
+       wasmBinaryUrl: WJ(new cJ.U(cJ(54098)))
```

#### 5. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L20-L21)

```diff
-     var Qt = bt(2404),
-       Ct = bt(37523),
+     var xJ = cJ(2414),
+       FJ = cJ(37563),
```

#### 6. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L25)

```diff
-       return Jt()('(()=>{class tt extends Error{}function jt(jt,bt){const dt=jt._malloc(bt);if(0===dt)throw new tt(`Draco: the decoder\'s heap refused ${bt} bytes`);return dt}function bt(bt,dt,qt,Kt){let Wt=null,Dt=null,Qt=null;try{Wt=new bt.Decoder,Dt=new bt.DecoderBuffer,Dt.Ini … [truncated]
+       return iJ()('(()=>{class JJ extends Error{}function ZJ(ZJ,cJ){const eJ=ZJ._malloc(cJ);if(0===eJ)throw new JJ(`Draco: the decoder\'s heap refused ${cJ} bytes`);return eJ}function cJ(cJ,eJ,sJ,nJ){let WJ=null,PJ=null,xJ=null;try{WJ=new cJ.Decoder,PJ=new cJ.DecoderBuffer,PJ.Ini … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L27-L29` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L27-L29) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L27-L29)

```diff
-     var pt = bt(75),
-       It = bt(5130),
-       Tt = bt(307);
+     var SJ = cJ(80),
+       RJ = cJ(5180),
+       CJ = cJ(336);
```

#### 8. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L52)

```diff
-       })), Bt.workersStarted++, Promise.all([it, (0, Tt.n)()]).then((jt => {
+       })), LJ.workersStarted++, Promise.all([qJ, (0, CJ.p)()]).then((ZJ => {
```

#### 9. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L57)

```diff
-             qt.onmessage = null, qt.onerror = null, qt.terminate(), dt(new Error("Draco: the decode worker failed to start" + (tt.message ? `: ${tt.message}` : " (its script did not load)")))
+             sJ.onmessage = null, sJ.onerror = null, sJ.terminate(), eJ(new Error("Draco: the decode worker failed to start" + (JJ.message ? `: ${JJ.message}` : " (its script did not load)")))
```

#### 10. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L62)

```diff
-             qt.onmessage = null, qt.onerror = null, "initDone" === bt.id ? jt(qt) : (qt.terminate(), dt(new Error(`Draco: ${"initError"===bt.id?bt.message:"the worker did not start"}`)))
+             sJ.onmessage = null, sJ.onerror = null, "initDone" === cJ.id ? ZJ(sJ) : (sJ.terminate(), eJ(new Error(`Draco: ${"initError"===cJ.id?cJ.message:"the worker did not start"}`)))
```

#### 11. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L105` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L105) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L105)

```diff
-           bt.onmessage = null, bt.onerror = null, bt.terminate(), jt.reject(new Error(`Draco: the decode worker failed: ${dt.message}`)), vt(tt)
+           cJ.onmessage = null, cJ.onerror = null, cJ.terminate(), ZJ.reject(new Error(`Draco: the decode worker failed: ${eJ.message}`)), EJ(JJ)
```

#### 12. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L116)

```diff
-         jt.reject(bt instanceof Error ? bt : new Error(String(bt))), vt(tt)
+         ZJ.reject(cJ instanceof Error ? cJ : new Error(String(cJ))), EJ(JJ)
```

#### 13. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L150-L153` → after: `L150-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L150-L153) · [Before (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L150-L153)

```diff
-     var Ht = bt(38844),
-       ct = bt(38853),
-       st = bt(35573),
-       mt = bt(35564);
+     var zJ = cJ(38878),
+       QJ = cJ(38889),
+       VJ = cJ(35561),
+       GJ = cJ(35555);
```

#### 14. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L163-L164` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L163-L164) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L163-L164)

```diff
-       const jt = (0, mt.j)(tt.byteLength);
-       if (jt) throw new st.o(jt);
+       const ZJ = (0, GJ.i)(JJ.byteLength);
+       if (ZJ) throw new VJ.q(ZJ);
```

#### 15. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L168-L169` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L168-L169) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L168-L169)

```diff
-       } = (0, st.A)(tt), qt = (0, mt.i)(bt, dt);
-       if (qt) throw new st.o(qt);
+       } = (0, VJ.G)(JJ), sJ = (0, GJ.f)(cJ, eJ);
+       if (sJ) throw new VJ.q(sJ);
```

#### 16. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L179)

```diff
-                   Wt = null !== (qt = Kt.byteOffset) && void 0 !== qt ? qt : 0;
+                   WJ = null !== (sJ = nJ.byteOffset) && void 0 !== sJ ? sJ : 0;
```

#### 17. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L198)

```diff
-                   numComponents: st.s[qt.type],
+                   numComponents: VJ.u[sJ.type],
```

#### 18. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L210) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L210)

```diff
-             Bt = (null !== (qt = tt.meshes) && void 0 !== qt ? qt : []).map(((jt, bt) => {
+             LJ = (null !== (sJ = JJ.meshes) && void 0 !== sJ ? sJ : []).map(((ZJ, cJ) => {
```

#### 19. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L228) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L228)

```diff
-                   for (const [dt, qt] of st.h) {
+                   for (const [eJ, sJ] of VJ.m) {
```

#### 20. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L234)

```diff
-                     if (void 0 !== Qt) Dt.normalized[qt] = null !== (Ct = tt.accessors[Qt].normalized) && void 0 !== Ct && Ct, bt.components[qt] = st.s[tt.accessors[Qt].type]
+                     if (void 0 !== xJ) PJ.normalized[sJ] = null !== (FJ = JJ.accessors[xJ].normalized) && void 0 !== FJ && FJ, cJ.components[sJ] = VJ.u[JJ.accessors[xJ].type]
```

#### 21. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L237)

```diff
-                   for (const [tt, Jt] of st.h) {
+                   for (const [JJ, iJ] of VJ.m) {
```

#### 22. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L247) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L247)

```diff
-                   mode: null !== (qt = jt.mode) && void 0 !== qt ? qt : 4,
+                   mode: null !== (sJ = ZJ.mode) && void 0 !== sJ ? sJ : 4,
```

#### 23. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L251` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L251) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L251)

```diff
-                   material: null !== (Kt = jt.material) && void 0 !== Kt ? Kt : null,
+                   material: null !== (nJ = ZJ.material) && void 0 !== nJ ? nJ : null,
```

#### 24. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L262) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L262)

```diff
-             Yt = (null !== (Kt = tt.nodes) && void 0 !== Kt ? Kt : []).map(((tt, jt) => {
+             AJ = (null !== (nJ = JJ.nodes) && void 0 !== nJ ? nJ : []).map(((JJ, ZJ) => {
```

#### 25. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L267-L268` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L267-L268) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L267-L268)

```diff
-                 children: null !== (bt = tt.children) && void 0 !== bt ? bt : [],
-                 mesh: null !== (dt = tt.mesh) && void 0 !== dt ? dt : null,
+                 children: null !== (cJ = JJ.children) && void 0 !== cJ ? cJ : [],
+                 mesh: null !== (eJ = JJ.mesh) && void 0 !== eJ ? eJ : null,
```

#### 26. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L278)

```diff
-             Ot = (null !== (Jt = tt.materials) && void 0 !== Jt ? Jt : []).map(((tt, jt) => {
+             HJ = (null !== (iJ = JJ.materials) && void 0 !== iJ ? iJ : []).map(((JJ, ZJ) => {
```

#### 27. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L297)

```diff
-                 alphaMode: null !== (qt = tt.alphaMode) && void 0 !== qt ? qt : "OPAQUE",
+                 alphaMode: null !== (sJ = JJ.alphaMode) && void 0 !== sJ ? sJ : "OPAQUE",
```

#### 28. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L302)

```diff
-             St = (null !== (Vt = tt.textures) && void 0 !== Vt ? Vt : []).map(((jt, bt) => {
+             aJ = (null !== (hJ = JJ.textures) && void 0 !== hJ ? hJ : []).map(((ZJ, cJ) => {
```

#### 29. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L304` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L304) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L304)

```diff
-               const Kt = void 0 === jt.sampler ? et : {
+               const nJ = void 0 === ZJ.sampler ? kJ : {
```

#### 30. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L317)

```diff
-                 image: null !== (qt = jt.source) && void 0 !== qt ? qt : -1
+                 image: null !== (sJ = ZJ.source) && void 0 !== sJ ? sJ : -1
```

#### 31. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L320) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L320)

```diff
-             Mt = (null !== (pt = tt.images) && void 0 !== pt ? pt : []).map(((tt, jt) => ({
+             vJ = (null !== (SJ = JJ.images) && void 0 !== SJ ? SJ : []).map(((JJ, ZJ) => ({
```

#### 32. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L326)

```diff
-             Ht = null !== (It = (0, st.x)(tt)) && void 0 !== It ? It : 0;
+             zJ = null !== (RJ = (0, VJ.D)(JJ)) && void 0 !== RJ ? RJ : 0;
```

#### 33. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L329)

```diff
-             rootNodes: null !== (Tt = null === (nt = tt.scenes) || void 0 === nt || null === (ot = nt[Ht]) || void 0 === ot ? void 0 : ot.nodes) && void 0 !== Tt ? Tt : [],
+             rootNodes: null !== (CJ = null === (tJ = JJ.scenes) || void 0 === tJ || null === (gJ = tJ[zJ]) || void 0 === gJ ? void 0 : gJ.nodes) && void 0 !== CJ ? CJ : [],
```

#### 34. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L338)

```diff
-         throw Kt instanceof st.l ? Kt : new st.l(`reading the GLB failed: ${Kt instanceof Error?Kt.message:String(Kt)}`)
+         throw nJ instanceof VJ.o ? nJ : new VJ.o(`reading the GLB failed: ${nJ instanceof Error?nJ.message:String(nJ)}`)
```

#### 35. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L344)

```diff
-       if (!qt) throw new st.l("not a Draco primitive");
+       if (!sJ) throw new VJ.o("not a Draco primitive");
```

#### 36. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L349` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L349) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L349)

```diff
-         throw new st.l(`Draco decoding failed: ${Ct instanceof Error?Ct.message:String(Ct)}`)
+         throw new VJ.o(`Draco decoding failed: ${FJ instanceof Error?FJ.message:String(FJ)}`)
```

#### 37. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L356)

```diff
-       if (Kt.totalVertices !== Wt || (null !== (bt = null === (dt = Kt.indices) || void 0 === dt ? void 0 : dt.length) && void 0 !== bt ? bt : 0) !== Dt || Kt.attributes.some((tt => tt.size !== Qt[tt.kind] || tt.data.length !== Wt * tt.size))) throw new st.l("Draco decoding gave  … [truncated]
+       if (nJ.totalVertices !== WJ || (null !== (cJ = null === (eJ = nJ.indices) || void 0 === eJ ? void 0 : eJ.length) && void 0 !== cJ ? cJ : 0) !== PJ || nJ.attributes.some((JJ => JJ.size !== xJ[JJ.kind] || JJ.data.length !== WJ * JJ.size))) throw new VJ.o("Draco decoding gave  … [truncated]
```

#### 38. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L367) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L367)

```diff
-       const dt = null !== (bt = xt.get(tt)) && void 0 !== bt ? bt : jt(tt);
+       const eJ = null !== (cJ = YJ.get(JJ)) && void 0 !== cJ ? cJ : ZJ(JJ);
```

#### 39. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L387-L388` → after: `L387-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L387-L388) · [Before (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L387-L388)

```diff
-         dt = bt ? (0, ct.k)(bt, tt.count) : new Float32Array(0);
-       return (0, ct.v)(dt.length / 3, ((tt, jt) => dt[3 * tt + jt]))
+         eJ = cJ ? (0, QJ.i)(cJ, JJ.count) : new Float32Array(0);
+       return (0, QJ.p)(eJ.length / 3, ((JJ, ZJ) => eJ[3 * JJ + ZJ]))
```

#### 40. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L413` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L413) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L413)

```diff
-           const Dt = null !== (jt = Kt.byteStride) && void 0 !== jt ? jt : Wt * st.c[qt.componentType];
+           const PJ = null !== (ZJ = nJ.byteStride) && void 0 !== ZJ ? ZJ : WJ * VJ.e[sJ.componentType];
```

#### 41. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L417) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L417)

```diff
-             offset: null !== (bt = qt.byteOffset) && void 0 !== bt ? bt : 0,
+             offset: null !== (cJ = sJ.byteOffset) && void 0 !== cJ ? cJ : 0,
```

#### 42. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L427) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L427)

```diff
-       return new ct.g(jt, dt, qt.count, ...Pt(qt, jt))
+       return new QJ.h(ZJ, eJ, sJ.count, ...KJ(sJ, ZJ))
```

#### 43. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L451` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L451) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L451)

```diff
-       return new ct.g(bt, jt.indices, jt.totalVertices, ...Pt(tt.position, bt))
+       return new QJ.h(cJ, ZJ.indices, ZJ.totalVertices, ...KJ(JJ.position, cJ))
```

#### 44. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L456` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L456) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L456)

```diff
-       return jt < 0 ? tt : tt.substring(jt + 1)
+       return ZJ < 0 ? JJ : JJ.substring(ZJ + 1)
```

#### 45. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L465` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/238.js#L465) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/238.js#L465)

```diff
-       return tt.name || `node${tt.index}`
+       return JJ.name || `node${JJ.index}`
```
