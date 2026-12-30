# Changed — Bundle Modifications Report (Part 096 / 135)

- **Updated at**: `2026-12-30T12:28 JST`
- **Part**: `96 / 135` (**469** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 095](part-095.md) · [Part 097 →](part-097.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/controller.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a · continued)

- **File**: `bundles/bloxd.io/chunks/js/controller.js` (908 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2)

#### 760. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8128` → after: `L8032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8032) · [Before (L8128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8128)

```diff
-           return "linear" === bh ? Bh : Bh * Bh
+           return "linear" === wK ? iK : iK * iK
```

#### 761. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8172` → after: `L8076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8076) · [Before (L8172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8172)

```diff
-         return hh ? this.held ? !!(this.timing && bh >= this.nextFireMs) && (this.nextFireMs = bh + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = bh + (null !== (Bh = null === (xh = this.timing) || void 0 === xh ? void 0 : xh.in … [truncated]
+         return KK ? this.held ? !!(this.timing && wK >= this.nextFireMs) && (this.nextFireMs = wK + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = wK + (null !== (iK = null === (pK = this.timing) || void 0 === pK ? void 0 : pK.in … [truncated]
```

#### 762. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8192` → after: `L8096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8096) · [Before (L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8192)

```diff
-         return hh !== this.direction && (this.timer.reset(), this.direction = hh), this.timer.update(null !== hh, bh) ? hh : null
+         return KK !== this.direction && (this.timer.reset(), this.direction = KK), this.timer.update(null !== KK, wK) ? KK : null
```

#### 763. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8199` → after: `L8103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8103) · [Before (L8199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8199)

```diff
-   13429: (hh, bh, Bh) => {
+   13697: (KK, wK, iK) => {
```

#### 764. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8201-L8202` → after: `L8105-L8106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8105-L8106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8105-L8106) · [Before (L8201-L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8201-L8202)

```diff
-       c: () => Vh,
-       g: () => kh
+       d: () => aK,
+       f: () => AK
```

#### 765. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8210` → after: `L8114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8114) · [Before (L8210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8210)

```diff
-   13389: (hh, bh, Bh) => {
+   13661: (KK, wK, iK) => {
```

#### 766. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8212-L8213` → after: `L8116-L8117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8116-L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8116-L8117) · [Before (L8212-L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8212-L8213)

```diff
-       e: () => Oh,
-       h: () => kh
+       b: () => XK,
+       e: () => AK
```

#### 767. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8215-L8217` → after: `L8119-L8121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8119-L8121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8119-L8121) · [Before (L8215-L8217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8215-L8217)

```diff
-     var xh = Bh(12900),
-       Vh = Bh(12860);
-     const kh = hh => (0, Vh._)(hh, (0, xh.g)().buttonRepeat),
+     var pK = iK(13217),
+       aK = iK(13175);
+     const AK = KK => (0, aK.eb)(KK, (0, pK.g)().buttonRepeat),
```

#### 768. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8220` → after: `L8124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8124) · [Before (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8220)

```diff
-   12909: (hh, bh, Bh) => {
+   13232: (KK, wK, iK) => {
```

#### 769. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8222-L8224` → after: `L8126-L8128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8126-L8128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8126-L8128) · [Before (L8222-L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8222-L8224)

```diff
-       b: () => Zh,
-       d: () => kh,
-       f: () => vh
+       e: () => rK,
+       i: () => AK,
+       j: () => VK
```

#### 770. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8226-L8228` → after: `L8130-L8132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8130-L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8130-L8132) · [Before (L8226-L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8226-L8228)

```diff
-     var xh = Bh(23),
-       Vh = Bh(12900);
-     const kh = (hh, bh) => "OpenShop" === hh ? "shop" === bh : "OpenLobbyLeaderboard" !== hh || "leaderboard" === bh;
+     var pK = iK(29),
+       aK = iK(13217);
+     const AK = (KK, wK) => "OpenShop" === KK ? "shop" === wK : "OpenLobbyLeaderboard" !== KK || "leaderboard" === wK;
```

#### 771. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8231` → after: `L8135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8135) · [Before (L8231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8231)

```diff
-         hh !== Oh && (Oh = hh, xh.i.OW(Vh.b, (0, Vh.g)()))
+         KK !== XK && (XK = KK, pK.m.OU(aK.b, (0, aK.g)()))
```

#### 772. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8235` → after: `L8139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8139) · [Before (L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8235)

```diff
-   12906: (hh, bh, Bh) => {
+   13230: (KK, wK, iK) => {
```

#### 773. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8237-L8240` → after: `L8141-L8145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8141-L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8141-L8145) · [Before (L8237-L8240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8237-L8240)

```diff
-       B: () => lh,
-       D: () => Wh,
-       G: () => Th,
-       K: () => oh,
+       C: () => rK,
+       F: () => VK,
+       I: () => qK,
+       J: () => vK,
+       M: () => sK,
```

#### 774. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8242-L8243` → after: `L8147-L8148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8147-L8148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8147-L8148) · [Before (L8242-L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8242-L8243)

```diff
-       R: () => Rh,
-       S: () => Xh,
+       P: () => YK,
+       Q: () => QK,
```

#### 775. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8245-L8248` → after: `L8150-L8154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8150-L8154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8150-L8154) · [Before (L8245-L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8245-L8248)

```diff
-       W: () => mh,
-       _: () => th,
-       cb: () => fh,
-       d: () => Nh,
+       V: () => hK,
+       X: () => uK,
+       Z: () => tK,
+       ab: () => RK,
+       b: () => OK,
```

#### 776. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8251-L8252` → after: `L8157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8157) · [Before (L8251-L8252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8251-L8252)

```diff
-       g: () => ph,
-       gb: () => Kh,
+       hb: () => PK,
```

#### 777. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8254-L8256` → after: `L8159-L8160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8159-L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8159-L8160) · [Before (L8254-L8256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8254-L8256)

```diff
-       jb: () => Jh,
-       m: () => Qh,
-       mb: () => kh,
+       kb: () => DK,
+       n: () => XK,
```

#### 778. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8259-L8264` → after: `L8163-L8168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8163-L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8163-L8168) · [Before (L8259-L8264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8259-L8264)

```diff
-       ob: () => gh,
-       r: () => Sh,
-       s: () => ah,
-       sb: () => Yh,
-       u: () => nh,
-       v: () => Zh,
+       p: () => IK,
+       qb: () => gK,
+       t: () => JK,
+       tb: () => dK,
+       ub: () => LK,
+       w: () => MK,
```

#### 779. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8267-L8268` → after: `L8171-L8172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8171-L8172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8171-L8172) · [Before (L8267-L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8267-L8268)

```diff
-     var xh = Bh(12898),
-       Vh = Bh(12860);
+     var pK = iK(13213),
+       aK = iK(13175);
```

#### 780. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8300` → after: `L8204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8204) · [Before (L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8300)

```diff
-       oh = hh => `${Math.round(hh)}%`,
+       UK = KK => `${Math.round(KK)}%`,
```

#### 781. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8302` → after: `L8206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8206) · [Before (L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8302)

```diff
-       Th = hh => `${hh.toFixed(1)}\xd7`,
+       sK = KK => `${KK.toFixed(1)}\xd7`,
```

#### 782. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8482` → after: `L8386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8386) · [Before (L8482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8482)

```diff
-       Jh = xh.f.map((hh => {
+       DK = pK.e.map((KK => {
```

#### 783. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8496` → after: `L8400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8400) · [Before (L8496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8496)

```diff
-       Sh = Vh.U.filter((hh => "Home" !== hh)),
+       JK = aK.ab.filter((KK => "Home" !== KK)),
```

#### 784. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8507` → after: `L8411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8411) · [Before (L8507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8507)

```diff
-         const xh = bh - (null !== (Bh = this.startMs) && void 0 !== Bh ? Bh : bh) >= 250;
+         const pK = wK - (null !== (iK = this.startMs) && void 0 !== iK ? iK : wK) >= 250;
```

#### 785. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8560` → after: `L8464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8464) · [Before (L8560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8560)

```diff
-   13460: (hh, bh, Bh) => {
+   13724: (KK, wK, iK) => {
```

#### 786. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8563-L8567` → after: `L8468-L8471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8468-L8471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8468-L8471) · [Before (L8563-L8567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8563-L8567)

```diff
-       f: () => Wh,
-       g: () => Vh.m,
-       h: () => Vh.n,
-       j: () => Vh.r,
-       l: () => Vh.t
+       h: () => aK.h,
+       l: () => aK.i,
+       o: () => aK.j,
+       r: () => aK.m
```

#### 787. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8569-L8570` → after: `L8473-L8474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8473-L8474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8473-L8474) · [Before (L8569-L8570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8569-L8570)

```diff
-     var xh = Bh(3212),
-       Vh = Bh(1559);
+     var pK = iK(3336),
+       aK = iK(1591);
```

#### 788. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8585` → after: `L8489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8489) · [Before (L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8585)

```diff
-             const Bh = (null !== (xh = hh[kh]) && void 0 !== xh ? xh : 0) - (null !== (Vh = bh[kh]) && void 0 !== Vh ? Vh : 0);
+             const iK = (null !== (pK = KK[AK]) && void 0 !== pK ? pK : 0) - (null !== (aK = wK[AK]) && void 0 !== aK ? aK : 0);
```

#### 789. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8598` → after: `L8502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8502) · [Before (L8598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8598)

```diff
-         return null !== (Bh = Oh(hh.root, bh.root)) && void 0 !== Bh ? Bh : hh.order > bh.order
+         return null !== (iK = XK(KK.root, wK.root)) && void 0 !== iK ? iK : KK.order > wK.order
```

#### 790. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8607-L8608` → after: `L8511-L8512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8511-L8512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8511-L8512) · [Before (L8607-L8608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8607-L8608)

```diff
-           Bh = "number" === typeof bh ? bh : null;
-         if (null !== Bh && Bh === nh && oh === (0, Vh.b)()) return Rh;
+           iK = "number" === typeof wK ? wK : null;
+         if (null !== iK && iK === WK && UK === (0, aK.d)()) return QK;
```

#### 791. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8611` → after: `L8515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8515) · [Before (L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8611)

```diff
-           Wh = [...document.querySelectorAll("[data-pad-covers]")].filter(xh.p);
+           vK = [...document.querySelectorAll("[data-pad-covers]")].filter(pK.m);
```

#### 792. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8614` → after: `L8518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8518) · [Before (L8614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8614)

```diff
-             bh = !!hh && (0, xh.p)(hh) && !Zh(hh, Wh);
+             wK = !!KK && (0, pK.m)(KK) && !rK(KK, vK);
```

#### 793. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8623-L8624` → after: `L8527-L8528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8527-L8528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8527-L8528) · [Before (L8623-L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8623-L8624)

```diff
-         Rh = kh, nh = Bh, oh = (0, Vh.b)();
-         for (const xh of Oh)(0, Vh.i)(xh);
+         QK = AK, WK = iK, UK = (0, aK.d)();
+         for (const pK of XK)(0, aK.g)(pK);
```

#### 794. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8632` → after: `L8536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8536) · [Before (L8632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8632)

```diff
-   13590: (hh, bh, Bh) => {
+   13854: (KK, wK, iK) => {
```

#### 795. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8642` → after: `L8546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8546) · [Before (L8642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8642)

```diff
-       d: () => xh
+       e: () => pK
```

#### 796. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8645` → after: `L8549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8549) · [Before (L8645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8645)

```diff
-   13577: (hh, bh, Bh) => {
+   13844: (KK, wK, iK) => {
```

#### 797. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8647-L8648` → after: `L8551-L8554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8551-L8554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8551-L8554) · [Before (L8647-L8648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8647-L8648)

```diff
-       C: () => ah,
-       G: () => Ih,
+       A: () => PK,
+       D: () => uK,
+       E: () => jK,
+       F: () => MK,
```

#### 798. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8650-L8651` → after: `L8556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8556) · [Before (L8650-L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8650-L8651)

```diff
-       b: () => fh,
-       c: () => th,
+       L: () => sK,
```

#### 799. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8653` → after: `L8558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8558) · [Before (L8653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8653)

```diff
-       g: () => sh,
+       f: () => tK,
```

#### 800. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8655` → after: `L8560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8560) · [Before (L8655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8655)

```diff
-       m: () => Nh,
+       l: () => eK,
```

#### 801. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8657` → after: `L8562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8562) · [Before (L8657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8657)

```diff
-       p: () => Yh,
+       r: () => OK,
```

#### 802. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8659-L8660` → after: `L8564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8564) · [Before (L8659-L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8659-L8660)

```diff
-       u: () => mh,
-       y: () => Hh
+       x: () => LK
```

#### 803. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8662-L8665` → after: `L8566-L8569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8566-L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8566-L8569) · [Before (L8662-L8665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8662-L8665)

```diff
-     var xh = Bh(23),
-       Vh = Bh(13586),
-       kh = Bh(13590),
-       Oh = Bh(2275);
+     var pK = iK(29),
+       aK = iK(13849),
+       AK = iK(13854),
+       XK = iK(2373);
```

#### 804. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8675` → after: `L8579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8579) · [Before (L8675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8675)

```diff
-         hh >= vh || (hh++, (0, Oh.h)("frame", `${bh} at ${(0,kh.b)(performance.now())} ms${hh===vh?" (last of these lines)":""}`))
+         KK >= VK || (KK++, (0, XK.l)("frame", `${wK} at ${(0,AK.b)(performance.now())} ms${KK===VK?" (last of these lines)":""}`))
```

#### 805. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8685-L8686` → after: `L8589-L8590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8589-L8590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8589-L8590) · [Before (L8685-L8686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8685-L8686)

```diff
-       xh.i.subscribe("cameraZoomSet", (bh => {
-         0 === oh && bh > 0 ? hh(`zoom left first person (to ${bh.toFixed(1)})`) : oh > 0 && 0 === bh && hh("zoom back to first person"), oh = bh
+       pK.m.subscribe("cameraZoomSet", (wK => {
+         0 === UK && wK > 0 ? KK(`zoom left first person (to ${wK.toFixed(1)})`) : UK > 0 && 0 === wK && KK("zoom back to first person"), UK = wK
```

#### 806. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8695-L8696` → after: `L8599-L8600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8599-L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8599-L8600) · [Before (L8695-L8696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8695-L8696)

```diff
-       for (const [Vh, kh] of Object.entries(Bh)) xh.i.subscribe(Vh, (() => {
-         bh(`emote wheel asked for (${kh})`)
+       for (const [aK, AK] of Object.entries(iK)) pK.m.subscribe(aK, (() => {
+         wK(`emote wheel asked for (${AK})`)
```

#### 807. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8701` → after: `L8605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8605) · [Before (L8701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8701)

```diff
-       (0, Oh.m)("frame") && (0, Oh.h)("frame", `${hh} prewarm ${bh} after ${Math.round(Bh)} ms, at ${(0,kh.b)(performance.now())} ms`)
+       (0, XK.p)("frame") && (0, XK.l)("frame", `${KK} prewarm ${wK} after ${Math.round(iK)} ms, at ${(0,AK.b)(performance.now())} ms`)
```

#### 808. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8705` → after: `L8609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8609) · [Before (L8705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8705)

```diff
-       (0, Oh.m)("frame") && (0, Oh.h)("frame", `chat effect prewarm scope ${hh}, worn in the room: [${bh.join(", ")}], at ${(0,kh.b)(performance.now())} ms`)
+       (0, XK.p)("frame") && (0, XK.l)("frame", `chat effect prewarm scope ${KK}, worn in the room: [${wK.join(", ")}], at ${(0,AK.b)(performance.now())} ms`)
```

#### 809. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8709` → after: `L8613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8613) · [Before (L8709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8709)

```diff
-       if ((0, Oh.m)("frame")) {
+       if ((0, XK.p)("frame")) {
```

#### 810. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8711` → after: `L8615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8615) · [Before (L8711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8711)

```diff
-         (0, Oh.h)("frame", `chat effect prewarm drew ${hh} ${xh} after ${Math.round(bh)} ms, at ${(0,kh.b)(performance.now())} ms`)
+         (0, XK.l)("frame", `chat effect prewarm drew ${KK} ${pK} after ${Math.round(wK)} ms, at ${(0,AK.b)(performance.now())} ms`)
```

#### 811. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8716` → after: `L8620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8620) · [Before (L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8716)

```diff
-       (0, Oh.m)("frame") && (0, Oh.h)("frame", `emote wheel drawn closed (opacity ${Bh}) ${hh} after ${Math.round(bh)} ms, at ${(0,kh.b)(performance.now())} ms`)
+       (0, XK.p)("frame") && (0, XK.l)("frame", `emote wheel drawn closed (opacity ${iK}) ${KK} after ${Math.round(wK)} ms, at ${(0,AK.b)(performance.now())} ms`)
```

#### 812. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8720` → after: `L8624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8624) · [Before (L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8720)

```diff
-       (0, Oh.m)("frame") && (0, Oh.h)("frame", `join wait prewarm ${hh} ${bh} after ${Math.round(Bh)} ms, at ${(0,kh.b)(performance.now())} ms`)
+       (0, XK.p)("frame") && (0, XK.l)("frame", `join wait prewarm ${KK} ${wK} after ${Math.round(iK)} ms, at ${(0,AK.b)(performance.now())} ms`)
```

#### 813. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8724` → after: `L8628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8628) · [Before (L8724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8724)

```diff
-       (0, Oh.m)("frame") && (0, Oh.h)("frame", `join wait prewarm off (joinWarm=off), at ${(0,kh.b)(performance.now())} ms`)
+       (0, XK.p)("frame") && (0, XK.l)("frame", `join wait prewarm off (joinWarm=off), at ${(0,AK.b)(performance.now())} ms`)
```

#### 814. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8728` → after: `L8632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8632) · [Before (L8728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8728)

```diff
-       (0, Oh.m)("frame") && (0, Oh.h)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,kh.b)(performance.now())} ms`)
+       (0, XK.p)("frame") && (0, XK.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,AK.b)(performance.now())} ms`)
```

#### 815. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8779-L8782` → after: `L8683-L8686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8683-L8686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8683-L8686) · [Before (L8779-L8782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8779-L8782)

```diff
-         Zh = null !== (hh = bh.closedMs) && void 0 !== hh ? hh : Vh,
-         Rh = `to ${Math.round(Vh-Zh)} ms after its close ${Math.round(Zh-bh.openedMs)} ms in`,
-         nh = 0 === xh ? "no drawn frames counted" : `longest frame ${(0,kh.b)(Bh)} ms of ${xh}`;
-       dh++, (0, Oh.h)("frame", `${bh.text}; ${nh} ${Rh}${dh===vh?" (last of these lines)":""}`)
+         rK = null !== (KK = wK.closedMs) && void 0 !== KK ? KK : aK,
+         QK = `to ${Math.round(aK-rK)} ms after its close ${Math.round(rK-wK.openedMs)} ms in`,
+         WK = 0 === pK ? "no drawn frames counted" : `longest frame ${(0,AK.b)(iK)} ms of ${pK}`;
+       bK++, (0, XK.l)("frame", `${wK.text}; ${WK} ${QK}${bK===VK?" (last of these lines)":""}`)
```

#### 816. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8788` → after: `L8692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8692) · [Before (L8788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8788)

```diff
-       if (gh(), !(0, Oh.m)("frame") || dh >= vh) return;
+       if (dK(), !(0, XK.p)("frame") || bK >= VK) return;
```

#### 817. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8790-L8794` → after: `L8694-L8698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8694-L8698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8694-L8698) · [Before (L8790-L8794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8790-L8794)

```diff
-         oh = (0, Vh.d)(),
-         Wh = [`emote wheel opened (${hh}) at ${(0,kh.b)(Zh)} ms`];
-       null === Lh ? Wh.push("never drawn before", null === oh ? "no render loss" : "a render loss before") : Wh.push(`last drawn ${Math.round(Zh-Lh.atMs)} ms before (${Lh.by})`, Lh.slots === Jh(bh) ? "slots same" : "slots changed", null !== oh && oh >= Lh.atMs ? "a render loss si … [truncated]
-         return null === Rh ? "page not hidden since the frame topic started" : null === nh ? `page hidden ${Math.round(hh-Rh)} ms before, not shown since` : `page last hidden ${Math.round(hh-Rh)} ms before (for ${Math.round(nh-Rh)} ms)`
-       }(Zh), `backend ${Qh}`), ph = {
+         UK = (0, aK.c)(),
+         vK = [`emote wheel opened (${KK}) at ${(0,AK.b)(rK)} ms`];
+       null === hK ? vK.push("never drawn before", null === UK ? "no render loss" : "a render loss before") : vK.push(`last drawn ${Math.round(rK-hK.atMs)} ms before (${hK.by})`, hK.slots === DK(wK) ? "slots same" : "slots changed", null !== UK && UK >= hK.atMs ? "a render loss si … [truncated]
+         return null === QK ? "page not hidden since the frame topic started" : null === WK ? `page hidden ${Math.round(KK-QK)} ms before, not shown since` : `page last hidden ${Math.round(KK-QK)} ms before (for ${Math.round(WK-QK)} ms)`
+       }(rK), `backend ${HK}`), NK = {
```

#### 818. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8811` → after: `L8715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8715) · [Before (L8811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8811)

```diff
-   13471: (hh, bh, Bh) => {
+   13736: (KK, wK, iK) => {
```

#### 819. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8813-L8814` → after: `L8717-L8718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8717-L8718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8717-L8718) · [Before (L8813-L8814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8813-L8814)

```diff
-       c: () => kh,
-       d: () => Vh
+       b: () => AK,
+       e: () => aK
```

#### 820. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8816` → after: `L8720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8720) · [Before (L8816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8816)

```diff
-     var xh = Bh(23);
+     var pK = iK(29);
```

#### 821. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8822` → after: `L8726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8726) · [Before (L8822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8822)

```diff
-           "Air" === vh && xh.i.OW(Vh)
+           "Air" === VK && pK.m.OU(aK)
```

#### 822. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8827` → after: `L8731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8731) · [Before (L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8827)

```diff
-   13667: (hh, bh, Bh) => {
+   13919: (KK, wK, iK) => {
```

#### 823. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8829-L8830` → after: `L8733-L8734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8733-L8734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8733-L8734) · [Before (L8829-L8830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8829-L8830)

```diff
-       b: () => vh,
-       d: () => Zh
+       e: () => VK,
+       i: () => rK
```

#### 824. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8832-L8834` → after: `L8736-L8738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8736-L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8736-L8738) · [Before (L8832-L8834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8832-L8834)

```diff
-     var xh = Bh(19),
-       Vh = Bh(1748),
-       kh = Bh(87);
+     var pK = iK(26),
+       aK = iK(1787),
+       AK = iK(96);
```

#### 825. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8894` → after: `L8798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8798) · [Before (L8894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8894)

```diff
-           Vh = null !== bh && void 0 !== bh ? bh : xh.pattern;
+           aK = null !== wK && void 0 !== wK ? wK : pK.pattern;
```

#### 826. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8897` → after: `L8801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8801) · [Before (L8897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8897)

```diff
-         kh - this.lastAnyAt < 40 && xh.priority < this.playingPriority || kh - (null !== (Bh = this.lastAt.get(hh)) && void 0 !== Bh ? Bh : -1 / 0) < xh.minGapMs || kh < this.playingUntil && xh.priority < this.playingPriority || (this.lastAt.set(hh, kh), this.lastAnyAt = kh, this … [truncated]
+         AK - this.lastAnyAt < 40 && pK.priority < this.playingPriority || AK - (null !== (iK = this.lastAt.get(KK)) && void 0 !== iK ? iK : -1 / 0) < pK.minGapMs || AK < this.playingUntil && pK.priority < this.playingPriority || (this.lastAt.set(KK, AK), this.lastAnyAt = AK, this … [truncated]
```

#### 827. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8904` → after: `L8808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8808) · [Before (L8904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8904)

```diff
-       enabled: () => vh() && xh.d.get("isTouchScreen") && xh.d.get("clientEscMenuOptions").vibration && !(0, Vh.e)()
+       enabled: () => VK() && pK.e.get("isTouchScreen") && pK.e.get("clientEscMenuOptions").vibration && !(0, aK.f)()
```

#### 828. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8907` → after: `L8811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8811) · [Before (L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8907)

```diff
-   13452: (hh, bh, Bh) => {
+   13721: (KK, wK, iK) => {
```

#### 829. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8911` → after: `L8815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8815) · [Before (L8911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8911)

```diff
-     var xh = Bh(1519);
+     var pK = iK(1545);
```

#### 830. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8926` → after: `L8830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8830) · [Before (L8926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8926)

```diff
-   13504: (hh, bh, Bh) => {
+   13782: (KK, wK, iK) => {
```

#### 831. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8947` → after: `L8851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8851) · [Before (L8947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8947)

```diff
-       const Vh = null !== (xh = Bh.excludedPlayers) && void 0 !== xh ? xh : [bh];
+       const aK = null !== (pK = iK.excludedPlayers) && void 0 !== pK ? pK : [wK];
```

#### 832. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8952-L8954` → after: `L8857-L8858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8857-L8858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8857-L8858) · [Before (L8952-L8954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8952-L8954)

```diff
-       f: () => Vh,
-       h: () => Oh,
-       i: () => xh
+       e: () => XK,
+       g: () => pK
```

#### 833. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8957` → after: `L8861-L8957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8861-L8957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8861-L8957) · [Before (L8957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8957)

```diff
-   12946: (hh, bh, Bh) => {
+   13253: (KK, wK, iK) => {
+     var pK = {
+       "./nintendo/A.svg": 13256,
+       "./nintendo/B.svg": 13258,
+       "./nintendo/Down.svg": 13265,
+       "./nintendo/Home.svg": 13267,
+       "./nintendo/LB.svg": 13272,
+       "./nintendo/LS.svg": 13276,
+       "./nintendo/LT.svg": 13285,
+       "./nintendo/Left.svg": 13287,
+       "./nintendo/LeftStick.svg": 13293,
+       "./nintendo/Menu.svg": 13296,
+       "./nintendo/RB.svg": 13302,
+       "./nintendo/RS.svg": 13307,
+       "./nintendo/RT.svg": 13311,
+       "./nintendo/Right.svg": 13318,
+ ... (81 more added lines; see GitHub link above)
```

#### 834. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8960` → after: `L8960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8960) · [Before (L8960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8960)

```diff
-   12950: (hh, bh, Bh) => {
+   13258: (KK, wK, iK) => {
```

#### 835. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8963` → after: `L8963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8963) · [Before (L8963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8963)

```diff
-   12953: (hh, bh, Bh) => {
+   13265: (KK, wK, iK) => {
```

#### 836. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8966` → after: `L8966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8966) · [Before (L8966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8966)

```diff
-   12962: (hh, bh, Bh) => {
+   13267: (KK, wK, iK) => {
```

#### 837. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8969` → after: `L8969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8969) · [Before (L8969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8969)

```diff
-   12971: (hh, bh, Bh) => {
+   13272: (KK, wK, iK) => {
```

#### 838. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8972` → after: `L8972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8972) · [Before (L8972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8972)

```diff
-   12977: (hh, bh, Bh) => {
+   13276: (KK, wK, iK) => {
```

#### 839. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8975` → after: `L8975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8975) · [Before (L8975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8975)

```diff
-   12984: (hh, bh, Bh) => {
+   13285: (KK, wK, iK) => {
```

#### 840. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8978` → after: `L8978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8978) · [Before (L8978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8978)

```diff
-   12992: (hh, bh, Bh) => {
+   13287: (KK, wK, iK) => {
```

#### 841. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8981` → after: `L8981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8981) · [Before (L8981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8981)

```diff
-   12997: (hh, bh, Bh) => {
+   13293: (KK, wK, iK) => {
```

#### 842. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8984` → after: `L8984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8984) · [Before (L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8984)

```diff
-   13001: (hh, bh, Bh) => {
+   13296: (KK, wK, iK) => {
```

#### 843. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8987` → after: `L8987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8987) · [Before (L8987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8987)

```diff
-   13007: (hh, bh, Bh) => {
+   13302: (KK, wK, iK) => {
```

#### 844. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8990` → after: `L8990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8990) · [Before (L8990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8990)

```diff
-   13015: (hh, bh, Bh) => {
+   13307: (KK, wK, iK) => {
```

#### 845. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8993` → after: `L8993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8993) · [Before (L8993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8993)

```diff
-   13024: (hh, bh, Bh) => {
+   13311: (KK, wK, iK) => {
```

#### 846. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8996` → after: `L8996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8996) · [Before (L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8996)

```diff
-   13030: (hh, bh, Bh) => {
+   13318: (KK, wK, iK) => {
```

#### 847. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8999` → after: `L8999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L8999) · [Before (L8999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L8999)

```diff
-   13035: (hh, bh, Bh) => {
+   13325: (KK, wK, iK) => {
```

#### 848. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9002` → after: `L9002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9002) · [Before (L9002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9002)

```diff
-   13041: (hh, bh, Bh) => {
+   13334: (KK, wK, iK) => {
```

#### 849. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9005` → after: `L9005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9005) · [Before (L9005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9005)

```diff
-   13043: (hh, bh, Bh) => {
+   13339: (KK, wK, iK) => {
```

#### 850. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9008` → after: `L9008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9008) · [Before (L9008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9008)

```diff
-   13045: (hh, bh, Bh) => {
+   13348: (KK, wK, iK) => {
```

#### 851. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9011` → after: `L9011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9011) · [Before (L9011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9011)

```diff
-   13048: (hh, bh, Bh) => {
+   13357: (KK, wK, iK) => {
```

#### 852. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9014` → after: `L9014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9014) · [Before (L9014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9014)

```diff
-   13057: (hh, bh, Bh) => {
+   13359: (KK, wK, iK) => {
```

#### 853. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9017` → after: `L9017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9017) · [Before (L9017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9017)

```diff
-   13065: (hh, bh, Bh) => {
+   13368: (KK, wK, iK) => {
```

#### 854. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9020` → after: `L9020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9020) · [Before (L9020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9020)

```diff
-   13067: (hh, bh, Bh) => {
+   13373: (KK, wK, iK) => {
```

#### 855. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9023` → after: `L9023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9023) · [Before (L9023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9023)

```diff
-   13073: (hh, bh, Bh) => {
+   13378: (KK, wK, iK) => {
```

#### 856. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9026` → after: `L9026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9026) · [Before (L9026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9026)

```diff
-   13080: (hh, bh, Bh) => {
+   13386: (KK, wK, iK) => {
```

#### 857. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9029` → after: `L9029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9029) · [Before (L9029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9029)

```diff
-   13088: (hh, bh, Bh) => {
+   13393: (KK, wK, iK) => {
```

#### 858. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9032` → after: `L9032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9032) · [Before (L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9032)

```diff
-   13090: (hh, bh, Bh) => {
+   13398: (KK, wK, iK) => {
```

#### 859. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9035` → after: `L9035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9035) · [Before (L9035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9035)

```diff
-   13099: (hh, bh, Bh) => {
+   13400: (KK, wK, iK) => {
```

#### 860. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9038` → after: `L9038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9038) · [Before (L9038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9038)

```diff
-   13107: (hh, bh, Bh) => {
+   13405: (KK, wK, iK) => {
```

#### 861. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9041` → after: `L9041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9041) · [Before (L9041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9041)

```diff
-   13114: (hh, bh, Bh) => {
+   13407: (KK, wK, iK) => {
```

#### 862. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9044` → after: `L9044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9044) · [Before (L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9044)

```diff
-   13116: (hh, bh, Bh) => {
+   13415: (KK, wK, iK) => {
```

#### 863. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9047` → after: `L9047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9047) · [Before (L9047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9047)

```diff
-   13120: (hh, bh, Bh) => {
+   13424: (KK, wK, iK) => {
```

#### 864. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9050` → after: `L9050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9050) · [Before (L9050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9050)

```diff
-   13122: (hh, bh, Bh) => {
+   13426: (KK, wK, iK) => {
```

#### 865. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9053` → after: `L9053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9053) · [Before (L9053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9053)

```diff
-   13124: (hh, bh, Bh) => {
+   13431: (KK, wK, iK) => {
```

#### 866. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9056` → after: `L9056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9056) · [Before (L9056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9056)

```diff
-   13126: (hh, bh, Bh) => {
+   13434: (KK, wK, iK) => {
```

#### 867. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9059` → after: `L9059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9059) · [Before (L9059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9059)

```diff
-   13134: (hh, bh, Bh) => {
+   13442: (KK, wK, iK) => {
```

#### 868. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9062` → after: `L9062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9062) · [Before (L9062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9062)

```diff
-   13136: (hh, bh, Bh) => {
+   13451: (KK, wK, iK) => {
```

#### 869. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9065` → after: `L9065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9065) · [Before (L9065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9065)

```diff
-   13145: (hh, bh, Bh) => {
+   13457: (KK, wK, iK) => {
```

#### 870. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9068` → after: `L9068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9068) · [Before (L9068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9068)

```diff
-   13151: (hh, bh, Bh) => {
+   13465: (KK, wK, iK) => {
```

#### 871. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9071` → after: `L9071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9071) · [Before (L9071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9071)

```diff
-   13154: (hh, bh, Bh) => {
+   13471: (KK, wK, iK) => {
```

#### 872. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9074` → after: `L9074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9074) · [Before (L9074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9074)

```diff
-   13158: (hh, bh, Bh) => {
+   13477: (KK, wK, iK) => {
```

#### 873. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9077` → after: `L9077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9077) · [Before (L9077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9077)

```diff
-   13162: (hh, bh, Bh) => {
+   13482: (KK, wK, iK) => {
```

#### 874. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9080` → after: `L9080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9080) · [Before (L9080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9080)

```diff
-   13171: (hh, bh, Bh) => {
+   13484: (KK, wK, iK) => {
```

#### 875. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9083` → after: `L9083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9083) · [Before (L9083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9083)

```diff
-   13177: (hh, bh, Bh) => {
+   13488: (KK, wK, iK) => {
```

#### 876. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9086` → after: `L9086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9086) · [Before (L9086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9086)

```diff
-   13179: (hh, bh, Bh) => {
+   13495: (KK, wK, iK) => {
```

#### 877. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9089` → after: `L9089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9089) · [Before (L9089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9089)

```diff
-   13185: (hh, bh, Bh) => {
+   13499: (KK, wK, iK) => {
```

#### 878. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9092` → after: `L9092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9092) · [Before (L9092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9092)

```diff
-   13192: (hh, bh, Bh) => {
+   13502: (KK, wK, iK) => {
```

#### 879. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9095` → after: `L9095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9095) · [Before (L9095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9095)

```diff
-   13201: (hh, bh, Bh) => {
+   13508: (KK, wK, iK) => {
```

#### 880. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9098` → after: `L9098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9098) · [Before (L9098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9098)

```diff
-   13209: (hh, bh, Bh) => {
+   13514: (KK, wK, iK) => {
```

#### 881. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9101` → after: `L9101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9101) · [Before (L9101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9101)

```diff
-   13213: (hh, bh, Bh) => {
+   13518: (KK, wK, iK) => {
```

#### 882. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9104` → after: `L9104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9104) · [Before (L9104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9104)

```diff
-   13221: (hh, bh, Bh) => {
+   13521: (KK, wK, iK) => {
```

#### 883. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9107` → after: `L9107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9107) · [Before (L9107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9107)

```diff
-   13227: (hh, bh, Bh) => {
+   13528: (KK, wK, iK) => {
```

#### 884. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9110` → after: `L9110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9110) · [Before (L9110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9110)

```diff
-   13233: (hh, bh, Bh) => {
+   13531: (KK, wK, iK) => {
```

#### 885. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9113` → after: `L9113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9113) · [Before (L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9113)

```diff
-   13242: (hh, bh, Bh) => {
+   13534: (KK, wK, iK) => {
```

#### 886. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9116` → after: `L9116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9116) · [Before (L9116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9116)

```diff
-   13249: (hh, bh, Bh) => {
+   13543: (KK, wK, iK) => {
```

#### 887. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9119` → after: `L9119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9119) · [Before (L9119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9119)

```diff
-   13253: (hh, bh, Bh) => {
+   13552: (KK, wK, iK) => {
```

#### 888. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9122` → after: `L9122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9122) · [Before (L9122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9122)

```diff
-   13261: (hh, bh, Bh) => {
+   13555: (KK, wK, iK) => {
```

#### 889. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9125` → after: `L9125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9125) · [Before (L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9125)

```diff
-   13263: (hh, bh, Bh) => {
+   13557: (KK, wK, iK) => {
```

#### 890. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9128` → after: `L9128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9128) · [Before (L9128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9128)

```diff
-   13269: (hh, bh, Bh) => {
+   13566: (KK, wK, iK) => {
```

#### 891. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9131` → after: `L9131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9131) · [Before (L9131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9131)

```diff
-   13277: (hh, bh, Bh) => {
+   13570: (KK, wK, iK) => {
```

#### 892. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9134` → after: `L9134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9134) · [Before (L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9134)

```diff
-   13283: (hh, bh, Bh) => {
+   13572: (KK, wK, iK) => {
```

#### 893. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9137` → after: `L9137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9137) · [Before (L9137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9137)

```diff
-   13292: (hh, bh, Bh) => {
+   13575: (KK, wK, iK) => {
```

#### 894. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9140` → after: `L9140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9140) · [Before (L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9140)

```diff
-   13296: (hh, bh, Bh) => {
+   13584: (KK, wK, iK) => {
```

#### 895. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9143` → after: `L9143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9143) · [Before (L9143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9143)

```diff
-   13304: (hh, bh, Bh) => {
+   13590: (KK, wK, iK) => {
```

#### 896. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9146` → after: `L9146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9146) · [Before (L9146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9146)

```diff
-   13310: (hh, bh, Bh) => {
+   13596: (KK, wK, iK) => {
```

#### 897. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9149` → after: `L9149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9149) · [Before (L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9149)

```diff
-   13319: (hh, bh, Bh) => {
+   13600: (KK, wK, iK) => {
```

#### 898. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9152` → after: `L9152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9152) · [Before (L9152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9152)

```diff
-   13325: (hh, bh, Bh) => {
+   13603: (KK, wK, iK) => {
```

#### 899. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9155` → after: `L9155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9155) · [Before (L9155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9155)

```diff
-   13331: (hh, bh, Bh) => {
+   13610: (KK, wK, iK) => {
```

#### 900. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9158` → after: `L9158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9158) · [Before (L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9158)

```diff
-   13337: (hh, bh, Bh) => {
+   13617: (KK, wK, iK) => {
```

#### 901. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9161` → after: `L9161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9161) · [Before (L9161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9161)

```diff
-   13345: (hh, bh, Bh) => {
+   13622: (KK, wK, iK) => {
```

#### 902. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9164` → after: `L9164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9164) · [Before (L9164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9164)

```diff
-   13353: (hh, bh, Bh) => {
+   13626: (KK, wK, iK) => {
```

#### 903. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9167` → after: `L9167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9167) · [Before (L9167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9167)

```diff
-   13355: (hh, bh, Bh) => {
+   13632: (KK, wK, iK) => {
```

#### 904. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9170` → after: `L9170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9170) · [Before (L9170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9170)

```diff
-   13358: (hh, bh, Bh) => {
+   13638: (KK, wK, iK) => {
```

#### 905. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9173` → after: `L9173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9173) · [Before (L9173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9173)

```diff
-   13363: (hh, bh, Bh) => {
+   13642: (KK, wK, iK) => {
```

#### 906. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9176` → after: `L9176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9176) · [Before (L9176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9176)

```diff
-   13368: (hh, bh, Bh) => {
+   13648: (KK, wK, iK) => {
```

#### 907. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9179` → after: `L9179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9179) · [Before (L9179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9179)

```diff
-   13373: (hh, bh, Bh) => {
+   13653: (KK, wK, iK) => {
```

#### 908. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L9182` → after: `L9182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/controller.js#L9182) · [Before (L9182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/controller.js#L9182)

```diff
-   13377: (hh, bh, Bh) => {
+   13656: (KK, wK, iK) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00)

#### 1. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L4)

```diff
-   14175: (hh, bh, Bh) => {
+   14413: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L9-L15` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L9-L15) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L9-L15)

```diff
-     var xh = Bh(2510),
-       Vh = Bh(87),
-       kh = Bh(810),
-       Oh = Bh(777),
-       vh = Bh(14179),
-       Zh = Bh(1043),
-       Rh = Bh(14184);
+     var pK = iK(2578),
+       aK = iK(96),
+       AK = iK(775),
+       XK = iK(746),
+       VK = iK(14420),
+       rK = iK(1036),
+       QK = iK(14429);
```

#### 3. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L22-L25` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L22-L25) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L22-L25)

```diff
-       const hh = (0, Oh.C)(),
-         bh = null !== hh && void 0 !== hh ? hh : (0, Oh.o)(),
-         Bh = (0, Oh.k)();
-       return [bh ? `webgl ${bh.vendor} / ${bh.renderer} (${hh?"the renderer's context":"a probe"})` : "webgl ?", Bh ? `webgpu adapter ${Bh.vendor||"?"}/${Bh.architecture||"?"}` : "webgpu adapter ?"].join("; ")
+       const KK = (0, XK.p)(),
+         wK = null !== KK && void 0 !== KK ? KK : (0, XK.j)(),
+         iK = (0, XK.i)();
+       return [wK ? `webgl ${wK.vendor} / ${wK.renderer} (${KK?"the renderer's context":"a probe"})` : "webgl ?", iK ? `webgpu adapter ${iK.vendor||"?"}/${iK.architecture||"?"}` : "webgpu adapter ?"].join("; ")
```

#### 4. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L32)

```diff
-         th = (0, Rh.i)({
+         tK = (0, QK.l)({
```

#### 5. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L36)

```diff
-           appIosVersion: Zh.p,
+           appIosVersion: rK.l,
```

#### 6. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L39-L40` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L39-L40) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L39-L40)

```diff
-         fh = (0, xh.o)(navigator.platform, navigator.maxTouchPoints, kh.siteUsed, (0, Vh.getWebGpuSupported)());
-       return [`os ${Hh} ${th}; user agent's ${null!==(hh=Th.os.name)&&void 0!==hh?hh:"?"} ${null!==(bh=Th.os.version)&&void 0!==bh?bh:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,Vh.getPlatformType)()}`, `browser ${null!==(Bh=Th.browser.nam … [truncated]
+         RK = (0, pK.s)(navigator.platform, navigator.maxTouchPoints, AK.siteUsed, (0, aK.getWebGpuSupported)());
+       return [`os ${jK} ${tK}; user agent's ${null!==(KK=sK.os.name)&&void 0!==KK?KK:"?"} ${null!==(wK=sK.os.version)&&void 0!==wK?wK:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,aK.getPlatformType)()}`, `browser ${null!==(iK=sK.browser.nam … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L43)

```diff
-   14184: (hh, bh, Bh) => {
+   14429: (KK, wK, iK) => {
```

#### 8. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L45-L48` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L45-L48) · [Before (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L45-L48)

```diff
-       c: () => nh,
-       e: () => oh,
-       i: () => vh,
-       m: () => Oh,
+       d: () => WK,
+       h: () => UK,
+       l: () => VK,
+       n: () => XK,
```

#### 9. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L51)

```diff
-     var xh = Bh(1032);
+     var pK = iK(1026);
```

#### 10. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L92)

```diff
-           why: `the user agent says ${kh}, frozen from iOS 26`
+           why: `the user agent says ${AK}, frozen from iOS 26`
```

#### 11. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L111-L113` → after: `L111-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L111-L113) · [Before (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L111-L113)

```diff
-       if ("none" === bh.source) return bh.why ? `? (${bh.why})` : "?";
-       const Bh = "client_hints" === bh.source && "windows" === hh.os ? `${Zh(bh.version)}, ` : "";
-       return `${bh.version} (${Bh}${kh[bh.source]})`
+       if ("none" === wK.source) return wK.why ? `? (${wK.why})` : "?";
+       const iK = "client_hints" === wK.source && "windows" === KK.os ? `${rK(wK.version)}, ` : "";
+       return `${wK.version} (${iK}${AK[wK.source]})`
```

#### 12. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L123)

```diff
-       return (null !== (bh = hh.fullVersionList) && void 0 !== bh ? bh : []).filter((hh => {
+       return (null !== (wK = KK.fullVersionList) && void 0 !== wK ? wK : []).filter((KK => {
```

#### 13. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L139-L140` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L139-L140) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L139-L140)

```diff
-         }))) && void 0 !== bh ? bh : Bh[0];
-       return null !== xh && void 0 !== xh ? xh : null
+         }))) && void 0 !== wK ? wK : iK[0];
+       return null !== pK && void 0 !== pK ? pK : null
```

#### 14. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L149)

```diff
-         return `${bh} ${Bh}`
+         return `${wK} ${iK}`
```

#### 15. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L151)

```diff
-       return `${hh.platform} ${hh.platformVersion||"?"}, ${bh.join(", ")||"?"}, ${hh.architecture||"?"} ${hh.bitness||"?"}-bit, model ${hh.model||"?"}, mobile ${hh.mobile}`
+       return `${KK.platform} ${KK.platformVersion||"?"}, ${wK.join(", ")||"?"}, ${KK.architecture||"?"} ${KK.bitness||"?"}-bit, model ${KK.model||"?"}, mobile ${KK.mobile}`
```

#### 16. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L154)

```diff
-   14179: (hh, bh, Bh) => {
+   14420: (KK, wK, iK) => {
```

#### 17. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L166)

```diff
-           return `failed (${String(hh)})`
+           return `failed (${String(KK)})`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (4630 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064)

#### 1. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4-L4929` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4) · [Before (L4-L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4-L4929)

```diff
-   33920: (hh, bh, Bh) => {
-     var xh = {
-       "./Player_Atlas.png": 32806,
-       "./astro_set_1_attachable.png": 32811,
-       "./astro_set_2_attachable.png": 32816,
-       "./astro_set_3_attachable.png": 32819,
-       "./astro_set_4_attachable.png": 32823,
-       "./beaver_lumberjack.png": 32829,
-       "./bee_set_1_attachable.png": 32831,
-       "./bee_set_2_attachable.png": 32837,
-       "./bee_set_3_attachable_blue.png": 32846,
-       "./bee_set_3_attachable_green.png": 32849,
-       "./bee_set_3_attachable_red.png": 32855,
-       "./bee_set_4_attachable.png": 32858,
-       "./bubbles_attachables.png": 32866,
-       "./bubbles_leg.png": 32872,
- ... (4910 more removed lines; see GitHub link above)
+   14440: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4931` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L6) · [Before (L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4931)

```diff
-       blockMetadata: () => Oh.l,
+       blockMetadata: () => XK.k,
```

#### 3. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4935` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L10) · [Before (L4935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4935)

```diff
-       textureNameToIndex: () => Oh.t
+       textureNameToIndex: () => XK.s
```

#### 4. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4937-L4941` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L12-L16) · [Before (L4937-L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4937-L4941)

```diff
-     var xh = Bh(6669),
-       Vh = Bh(39388),
-       kh = Bh(1473),
-       Oh = Bh(10287),
-       vh = Bh(410);
+     var pK = iK(6795),
+       aK = iK(39405),
+       AK = iK(1505),
+       XK = iK(10591),
+       VK = iK(425);
```

#### 5. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4943-L4944` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L18-L19) · [Before (L4943-L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4943-L4944)

```diff
-       block: hh => Bh(14209)(`./${hh}.png`),
-       item: hh => Bh(21913)(`./${hh}.png`)
+       block: KK => iK(14449)(`./${KK}.png`),
+       item: KK => iK(22048)(`./${KK}.png`)
```

#### 6. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4950-L4951` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L25-L26) · [Before (L4950-L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4950-L4951)

```diff
-         if (bh === xh.f.BLOCK) Vh = {
-           type: xh.g.BASE64,
+         if (wK === pK.i.BLOCK) aK = {
+           type: pK.m.BASE64,
```

#### 7. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4954-L4955` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L29-L30) · [Before (L4954-L4955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4954-L4955)

```diff
-         else if (bh === xh.f.ITEM) Vh = {
-           type: xh.g.BASE64,
+         else if (wK === pK.i.ITEM) aK = {
+           type: pK.m.BASE64,
```

#### 8. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4958-L4960` → after: `L33-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L33-L35) · [Before (L4958-L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4958-L4960)

```diff
-         else if (bh === xh.f.ICON) Vh = {
-           type: xh.g.BASE64,
-           url: Bh(31615)(`./${hh}.png`)
+         else if (wK === pK.i.ICON) aK = {
+           type: pK.m.BASE64,
+           url: iK(31445)(`./${KK}.png`)
```

#### 9. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4962` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L37) · [Before (L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4962)

```diff
-         else if (bh === xh.f.LIFEFORM_ATLAS) {
+         else if (wK === pK.i.LIFEFORM_ATLAS) {
```

#### 10. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4964` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L39) · [Before (L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4964)

```diff
-           for (const Bh of vh.h)
+           for (const iK of VK.i)
```

#### 11. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4969-L4970` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L44-L45) · [Before (L4969-L4970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4969-L4970)

```diff
-             type: xh.g.BASE64,
-             url: Bh(32115)(`./${bh}/${hh}.png`)
+             type: pK.m.BASE64,
+             url: iK(31959)(`./${wK}/${KK}.png`)
```

#### 12. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4972-L4974` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L47-L49) · [Before (L4972-L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4972-L4974)

```diff
-         } else bh === xh.f.PLAYER_ASSET && (Vh = {
-           type: xh.g.BASE64,
-           url: Bh(33920)(`./${hh}.png`)
+         } else wK === pK.i.PLAYER_ASSET && (aK = {
+           type: pK.m.BASE64,
+           url: iK(33861)(`./${KK}.png`)
```

#### 13. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4977` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L52) · [Before (L4977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4977)

```diff
-         throw new Error(`Default texture for ${hh} not found`)
+         throw new Error(`Default texture for ${KK} not found`)
```

#### 14. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4986` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L61) · [Before (L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4986)

```diff
-           const bh = Bh(33924)(`./${hh}.glb`);
+           const wK = iK(33863)(`./${KK}.glb`);
```

#### 15. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4988` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L63) · [Before (L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4988)

```diff
-             type: xh.g.BASE64,
+             type: pK.m.BASE64,
```

#### 16. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4992-L4993` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L67-L68) · [Before (L4992-L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4992-L4993)

```diff
-           type: xh.g.HTTP,
-           url: `${kh.clientSideServerUrls.staticUrl}/models/${hh}.glb`
+           type: pK.m.HTTP,
+           url: `${AK.clientSideServerUrls.staticUrl}/models/${KK}.glb`
```

#### 17. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4996` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L71) · [Before (L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4996)

```diff
-           const bh = Bh(38418)(`./${hh}.glb`);
+           const wK = iK(38496)(`./${KK}.glb`);
```

#### 18. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4998` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L73) · [Before (L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4998)

```diff
-             type: xh.g.BASE64,
+             type: pK.m.BASE64,
```

#### 19. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5003` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L78) · [Before (L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5003)

```diff
-         throw new Error(`Default model for ${hh} not found`)
+         throw new Error(`Default model for ${KK} not found`)
```

#### 20. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5009` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L84) · [Before (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5009)

```diff
-       return Vh.j[hh]
+       return aK.q[KK]
```

#### 21. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5012` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L87) · [Before (L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5012)

```diff
-   39388: (hh, bh, Bh) => {
+   39405: (KK, wK, iK) => {
```

#### 22. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5015-L5018` → after: `L90-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L90-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L90-L93) · [Before (L5015-L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5015-L5018)

```diff
-       c: () => vh,
-       d: () => Oh,
-       g: () => Vh,
-       j: () => xh
+       f: () => VK,
+       j: () => XK,
+       n: () => aK,
+       q: () => pK
```

#### 23. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5112` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L187) · [Before (L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5112)

```diff
-   10422: (hh, bh, Bh) => {
+   10730: (KK, wK, iK) => {
```

#### 24. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5114-L5115` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L189-L190) · [Before (L5114-L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5114-L5115)

```diff
-       d: () => Vh,
-       g: () => kh
+       b: () => aK,
+       f: () => AK
```

#### 25. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5117` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L192) · [Before (L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5117)

```diff
-     var xh = Bh(10324);
+     var pK = iK(10646);
```

#### 26. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5119` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L194) · [Before (L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5119)

```diff
-       kh = new xh.d(Vh, 0, "", (0, xh.m)(""))
+       AK = new pK.f(aK, 0, "", (0, pK.l)(""))
```

#### 27. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5121` → after: `L196-L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L196-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L196-L5121) · [Before (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5121)

```diff
-   32118: hh => {
+   33861: (KK, wK, iK) => {
+     var pK = {
+       "./Player_Atlas.png": 32737,
+       "./astro_set_1_attachable.png": 32744,
+       "./astro_set_2_attachable.png": 32752,
+       "./astro_set_3_attachable.png": 32757,
+       "./astro_set_4_attachable.png": 32759,
+       "./beaver_lumberjack.png": 32761,
+       "./bee_set_1_attachable.png": 32770,
+       "./bee_set_2_attachable.png": 32776,
+       "./bee_set_3_attachable_blue.png": 32781,
+       "./bee_set_3_attachable_green.png": 32783,
+       "./bee_set_3_attachable_red.png": 32792,
+       "./bee_set_4_attachable.png": 32801,
+       "./bubbles_attachables.png": 32810,
+       "./bubbles_leg.png": 32814,
+ ... (4910 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5124` → after: `L5124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5124) · [Before (L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5124)

```diff
-   38425: hh => {
+   38500: KK => {
```

#### 29. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5127` → after: `L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5127) · [Before (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5127)

```diff
-   38432: hh => {
+   38503: KK => {
```

#### 30. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5130` → after: `L5130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5130) · [Before (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5130)

```diff
-   32126: hh => {
+   31971: KK => {
```

#### 31. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5133` → after: `L5133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5133) · [Before (L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5133)

```diff
-   32131: hh => {
+   31979: KK => {
```

#### 32. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5136` → after: `L5136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5136) · [Before (L5136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5136)

```diff
-   38440: hh => {
+   38510: KK => {
```

#### 33. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5139` → after: `L5139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5139) · [Before (L5139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5139)

```diff
-   38448: hh => {
+   38518: KK => {
```

#### 34. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5142` → after: `L5142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5142) · [Before (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5142)

```diff
-   32134: hh => {
+   31988: KK => {
```

#### 35. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5145` → after: `L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5145) · [Before (L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5145)

```diff
-   32142: hh => {
+   31996: KK => {
```

#### 36. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5148` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5148) · [Before (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5148)

```diff
-   32151: hh => {
+   32002: KK => {
```

#### 37. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5151` → after: `L5151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5151) · [Before (L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5151)

```diff
-   38452: hh => {
+   38522: KK => {
```

#### 38. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5154` → after: `L5154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5154) · [Before (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5154)

```diff
-   32158: hh => {
+   32008: KK => {
```

#### 39. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5157` → after: `L5157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5157) · [Before (L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5157)

```diff
-   32161: hh => {
+   32013: KK => {
```

#### 40. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5160` → after: `L5160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5160) · [Before (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5160)

```diff
-   38461: hh => {
+   38525: KK => {
```

#### 41. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5163` → after: `L5163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5163) · [Before (L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5163)

```diff
-   38469: hh => {
+   38527: KK => {
```

#### 42. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5166` → after: `L5166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5166) · [Before (L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5166)

```diff
-   32169: hh => {
+   32020: KK => {
```

#### 43. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5169` → after: `L5169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5169) · [Before (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5169)

```diff
-   32172: hh => {
+   32029: KK => {
```

#### 44. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5172` → after: `L5172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5172) · [Before (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5172)

```diff
-   32181: hh => {
+   32031: KK => {
```

#### 45. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5175` → after: `L5175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5175) · [Before (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5175)

```diff
-   32184: hh => {
+   32038: KK => {
```

#### 46. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5178` → after: `L5178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5178) · [Before (L5178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5178)

```diff
-   38472: hh => {
+   38534: KK => {
```

#### 47. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5181` → after: `L5181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5181) · [Before (L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5181)

```diff
-   32191: hh => {
+   32047: KK => {
```

#### 48. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5184` → after: `L5184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5184) · [Before (L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5184)

```diff
-   32196: hh => {
+   32056: KK => {
```

#### 49. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5187` → after: `L5187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5187) · [Before (L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5187)

```diff
-   32200: hh => {
+   32064: KK => {
```

#### 50. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5190` → after: `L5190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5190) · [Before (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5190)

```diff
-   38477: hh => {
+   38543: KK => {
```

#### 51. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5193` → after: `L5193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5193) · [Before (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5193)

```diff
-   38483: hh => {
+   38551: KK => {
```

#### 52. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5196` → after: `L5196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5196) · [Before (L5196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5196)

```diff
-   32202: hh => {
+   32073: KK => {
```

#### 53. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5199` → after: `L5199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5199) · [Before (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5199)

```diff
-   32210: hh => {
+   32080: KK => {
```

#### 54. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5202` → after: `L5202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5202) · [Before (L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5202)

```diff
-   38486: hh => {
+   38557: KK => {
```

#### 55. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5205` → after: `L5205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5205) · [Before (L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5205)

```diff
-   32216: hh => {
+   32087: KK => {
```

#### 56. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5208` → after: `L5208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5208) · [Before (L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5208)

```diff
-   32223: hh => {
+   32091: KK => {
```

#### 57. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5211` → after: `L5211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5211) · [Before (L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5211)

```diff
-   32231: hh => {
+   32096: KK => {
```

#### 58. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5214` → after: `L5214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5214) · [Before (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5214)

```diff
-   32233: hh => {
+   32102: KK => {
```

#### 59. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5217` → after: `L5217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5217) · [Before (L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5217)

```diff
-   38495: hh => {
+   38559: KK => {
```

#### 60. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5220` → after: `L5220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5220) · [Before (L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5220)

```diff
-   32235: hh => {
+   32110: KK => {
```

#### 61. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5223` → after: `L5223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5223) · [Before (L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5223)

```diff
-   32241: hh => {
+   32114: KK => {
```

#### 62. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5226` → after: `L5226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5226) · [Before (L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5226)

```diff
-   32243: hh => {
+   32123: KK => {
```

#### 63. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5229` → after: `L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5229) · [Before (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5229)

```diff
-   38501: hh => {
+   38561: KK => {
```

#### 64. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5232` → after: `L5232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5232) · [Before (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5232)

```diff
-   32247: hh => {
+   32130: KK => {
```

#### 65. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5235` → after: `L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5235) · [Before (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5235)

```diff
-   32253: hh => {
+   32137: KK => {
```

#### 66. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5238` → after: `L5238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5238) · [Before (L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5238)

```diff
-   32258: hh => {
+   32143: KK => {
```

#### 67. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5241` → after: `L5241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5241) · [Before (L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5241)

```diff
-   38507: hh => {
+   38563: KK => {
```

#### 68. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5244` → after: `L5244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5244) · [Before (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5244)

```diff
-   32261: hh => {
+   32145: KK => {
```

#### 69. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5247` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5247) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5247)

```diff
-   32270: hh => {
+   32151: KK => {
```

#### 70. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5250` → after: `L5250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5250) · [Before (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5250)

```diff
-   38512: hh => {
+   38567: KK => {
```

#### 71. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5253` → after: `L5253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5253) · [Before (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5253)

```diff
-   32278: hh => {
+   32156: KK => {
```

#### 72. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5256` → after: `L5256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5256) · [Before (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5256)

```diff
-   32282: hh => {
+   32163: KK => {
```

#### 73. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5259` → after: `L5259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5259) · [Before (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5259)

```diff
-   32287: hh => {
+   32168: KK => {
```

#### 74. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5262` → after: `L5262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5262) · [Before (L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5262)

```diff
-   32289: hh => {
+   32177: KK => {
```

#### 75. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5265` → after: `L5265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5265) · [Before (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5265)

```diff
-   32292: hh => {
+   32183: KK => {
```

#### 76. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5268` → after: `L5268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5268) · [Before (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5268)

```diff
-   32294: hh => {
+   32187: KK => {
```

#### 77. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5271` → after: `L5271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5271) · [Before (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5271)

```diff
-   32303: hh => {
+   32190: KK => {
```

#### 78. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5274` → after: `L5274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5274) · [Before (L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5274)

```diff
-   32305: hh => {
+   32199: KK => {
```

#### 79. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5277` → after: `L5277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5277) · [Before (L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5277)

```diff
-   32311: hh => {
+   32204: KK => {
```

#### 80. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5280) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5280)

```diff
-   38517: hh => {
+   38570: KK => {
```

#### 81. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5283` → after: `L5283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5283) · [Before (L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5283)

```diff
-   38523: hh => {
+   38573: KK => {
```

#### 82. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5286` → after: `L5286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5286) · [Before (L5286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5286)

```diff
-   32315: hh => {
+   32210: KK => {
```

#### 83. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5289` → after: `L5289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5289) · [Before (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5289)

```diff
-   32323: hh => {
+   32214: KK => {
```

#### 84. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5292` → after: `L5292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5292) · [Before (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5292)

```diff
-   32327: hh => {
+   32217: KK => {
```

#### 85. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5295` → after: `L5295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5295) · [Before (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5295)

```diff
-   32329: hh => {
+   32224: KK => {
```

#### 86. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5298` → after: `L5298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5298) · [Before (L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5298)

```diff
-   32333: hh => {
+   32228: KK => {
```

#### 87. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5301` → after: `L5301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5301) · [Before (L5301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5301)

```diff
-   38532: hh => {
+   38582: KK => {
```

#### 88. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5304` → after: `L5304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5304) · [Before (L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5304)

```diff
-   32338: hh => {
+   32236: KK => {
```

#### 89. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5307` → after: `L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5307) · [Before (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5307)

```diff
-   32342: hh => {
+   32245: KK => {
```

#### 90. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5310` → after: `L5310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5310) · [Before (L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5310)

```diff
-   38541: hh => {
+   38585: KK => {
```

#### 91. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5313` → after: `L5313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5313) · [Before (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5313)

```diff
-   32351: hh => {
+   32248: KK => {
```

#### 92. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5316` → after: `L5316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5316) · [Before (L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5316)

```diff
-   32353: hh => {
+   32257: KK => {
```

#### 93. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5319` → after: `L5319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5319) · [Before (L5319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5319)

```diff
-   38546: hh => {
+   38589: KK => {
```

#### 94. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5322` → after: `L5322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5322) · [Before (L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5322)

```diff
-   32356: hh => {
+   32260: KK => {
```

#### 95. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5325` → after: `L5325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5325) · [Before (L5325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5325)

```diff
-   32358: hh => {
+   32266: KK => {
```

#### 96. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5328` → after: `L5328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5328) · [Before (L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5328)

```diff
-   38551: hh => {
+   38598: KK => {
```

#### 97. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5331` → after: `L5331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5331) · [Before (L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5331)

```diff
-   32361: hh => {
+   32273: KK => {
```

#### 98. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5334` → after: `L5334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5334) · [Before (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5334)

```diff
-   32367: hh => {
+   32278: KK => {
```

#### 99. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5337` → after: `L5337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5337) · [Before (L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5337)

```diff
-   38560: hh => {
+   38601: KK => {
```

#### 100. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5340` → after: `L5340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5340) · [Before (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5340)

```diff
-   32373: hh => {
+   32287: KK => {
```

#### 101. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5343` → after: `L5343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5343) · [Before (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5343)

```diff
-   32375: hh => {
+   32290: KK => {
```

#### 102. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5346` → after: `L5346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5346) · [Before (L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5346)

```diff
-   32382: hh => {
+   32292: KK => {
```

#### 103. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5349` → after: `L5349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5349) · [Before (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5349)

```diff
-   32386: hh => {
+   32299: KK => {
```

#### 104. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5352` → after: `L5352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5352) · [Before (L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5352)

```diff
-   32392: hh => {
+   32302: KK => {
```

#### 105. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5355` → after: `L5355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5355) · [Before (L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5355)

```diff
-   32394: hh => {
+   32306: KK => {
```

#### 106. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5358` → after: `L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5358) · [Before (L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5358)

```diff
-   32396: hh => {
+   32313: KK => {
```

#### 107. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5361` → after: `L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5361) · [Before (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5361)

```diff
-   32400: hh => {
+   32316: KK => {
```

#### 108. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5364` → after: `L5364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5364) · [Before (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5364)

```diff
-   32408: hh => {
+   32325: KK => {
```

#### 109. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5367` → after: `L5367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5367) · [Before (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5367)

```diff
-   32410: hh => {
+   32328: KK => {
```

#### 110. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5370` → after: `L5370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5370) · [Before (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5370)

```diff
-   32415: hh => {
+   32332: KK => {
```

#### 111. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5373` → after: `L5373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5373) · [Before (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5373)

```diff
-   32421: hh => {
+   32341: KK => {
```

#### 112. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5376` → after: `L5376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5376) · [Before (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5376)

```diff
-   38566: hh => {
+   38610: KK => {
```

#### 113. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5379` → after: `L5379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5379) · [Before (L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5379)

```diff
-   32428: hh => {
+   32346: KK => {
```

#### 114. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5382` → after: `L5382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5382) · [Before (L5382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5382)

```diff
-   32431: hh => {
+   32350: KK => {
```

#### 115. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5385` → after: `L5385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5385) · [Before (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5385)

```diff
-   32434: hh => {
+   32352: KK => {
```

#### 116. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5388` → after: `L5388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5388) · [Before (L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5388)

```diff
-   32436: hh => {
+   32357: KK => {
```

#### 117. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5391` → after: `L5391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5391) · [Before (L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5391)

```diff
-   32438: hh => {
+   32360: KK => {
```

#### 118. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5394` → after: `L5394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5394) · [Before (L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5394)

```diff
-   32445: hh => {
+   32366: KK => {
```

#### 119. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5397` → after: `L5397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5397) · [Before (L5397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5397)

```diff
-   38571: hh => {
+   38613: KK => {
```

#### 120. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5400` → after: `L5400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5400) · [Before (L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5400)

```diff
-   32453: hh => {
+   32373: KK => {
```

#### 121. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5403` → after: `L5403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5403) · [Before (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5403)

```diff
-   32457: hh => {
+   32378: KK => {
```

#### 122. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5406` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5406) · [Before (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5406)

```diff
-   32464: hh => {
+   32382: KK => {
```

#### 123. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5409` → after: `L5409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5409) · [Before (L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5409)

```diff
-   32470: hh => {
+   32385: KK => {
```

#### 124. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5412` → after: `L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5412) · [Before (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5412)

```diff
-   32477: hh => {
+   32389: KK => {
```

#### 125. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5415` → after: `L5415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5415) · [Before (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5415)

```diff
-   32484: hh => {
+   32394: KK => {
```

#### 126. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5418` → after: `L5418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5418) · [Before (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5418)

```diff
-   32486: hh => {
+   32396: KK => {
```

#### 127. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5421` → after: `L5421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5421) · [Before (L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5421)

```diff
-   32490: hh => {
+   32399: KK => {
```

#### 128. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5424` → after: `L5424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5424) · [Before (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5424)

```diff
-   32498: hh => {
+   32402: KK => {
```

#### 129. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5427` → after: `L5427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5427) · [Before (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5427)

```diff
-   38578: hh => {
+   38622: KK => {
```

#### 130. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5430` → after: `L5430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5430) · [Before (L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5430)

```diff
-   38586: hh => {
+   38625: KK => {
```

#### 131. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5433` → after: `L5433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5433) · [Before (L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5433)

```diff
-   32504: hh => {
+   32409: KK => {
```

#### 132. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5436` → after: `L5436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5436) · [Before (L5436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5436)

```diff
-   32511: hh => {
+   32415: KK => {
```

#### 133. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5439` → after: `L5439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5439) · [Before (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5439)

```diff
-   38591: hh => {
+   38634: KK => {
```

#### 134. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5442` → after: `L5442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5442) · [Before (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5442)

```diff
-   38596: hh => {
+   38641: KK => {
```

#### 135. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5445` → after: `L5445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5445) · [Before (L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5445)

```diff
-   32515: hh => {
+   32421: KK => {
```

#### 136. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5448` → after: `L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5448) · [Before (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5448)

```diff
-   32523: hh => {
+   32429: KK => {
```

#### 137. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5451` → after: `L5451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5451) · [Before (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5451)

```diff
-   38600: hh => {
+   38648: KK => {
```

#### 138. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5454` → after: `L5454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5454) · [Before (L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5454)

```diff
-   38608: hh => {
+   38656: KK => {
```

#### 139. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5457` → after: `L5457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5457) · [Before (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5457)

```diff
-   32529: hh => {
+   32438: KK => {
```

#### 140. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5460` → after: `L5460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5460) · [Before (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5460)

```diff
-   32536: hh => {
+   32441: KK => {
```

#### 141. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5463` → after: `L5463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5463) · [Before (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5463)

```diff
-   32542: hh => {
+   32448: KK => {
```

#### 142. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5466` → after: `L5466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5466) · [Before (L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5466)

```diff
-   32544: hh => {
+   32453: KK => {
```

#### 143. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5469` → after: `L5469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5469) · [Before (L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5469)

```diff
-   32553: hh => {
+   32458: KK => {
```

#### 144. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5472` → after: `L5472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5472) · [Before (L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5472)

```diff
-   32558: hh => {
+   32467: KK => {
```

#### 145. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5475` → after: `L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5475) · [Before (L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5475)

```diff
-   32561: hh => {
+   32475: KK => {
```

#### 146. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5478` → after: `L5478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5478) · [Before (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5478)

```diff
-   32564: hh => {
+   32484: KK => {
```

#### 147. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5481` → after: `L5481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5481) · [Before (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5481)

```diff
-   32573: hh => {
+   32491: KK => {
```

#### 148. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5484` → after: `L5484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5484) · [Before (L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5484)

```diff
-   38613: hh => {
+   38659: KK => {
```

#### 149. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5487` → after: `L5487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5487) · [Before (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5487)

```diff
-   38616: hh => {
+   38667: KK => {
```

#### 150. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5490` → after: `L5490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5490) · [Before (L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5490)

```diff
-   32576: hh => {
+   32496: KK => {
```

#### 151. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5493` → after: `L5493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5493) · [Before (L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5493)

```diff
-   32578: hh => {
+   32501: KK => {
```

#### 152. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5496` → after: `L5496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5496) · [Before (L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5496)

```diff
-   32584: hh => {
+   32508: KK => {
```

#### 153. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5499` → after: `L5499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5499) · [Before (L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5499)

```diff
-   32589: hh => {
+   32512: KK => {
```

#### 154. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5502` → after: `L5502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5502) · [Before (L5502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5502)

```diff
-   32592: hh => {
+   32514: KK => {
```

#### 155. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5505` → after: `L5505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5505) · [Before (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5505)

```diff
-   32595: hh => {
+   32520: KK => {
```

#### 156. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5508` → after: `L5508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5508) · [Before (L5508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5508)

```diff
-   38625: hh => {
+   38670: KK => {
```

#### 157. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5511` → after: `L5511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5511) · [Before (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5511)

```diff
-   32602: hh => {
+   32529: KK => {
```

#### 158. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5514` → after: `L5514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5514) · [Before (L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5514)

```diff
-   32607: hh => {
+   32533: KK => {
```

#### 159. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5517` → after: `L5517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5517) · [Before (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5517)

```diff
-   32616: hh => {
+   32540: KK => {
```

#### 160. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5520` → after: `L5520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5520) · [Before (L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5520)

```diff
-   38627: hh => {
+   38677: KK => {
```

#### 161. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5523` → after: `L5523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5523) · [Before (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5523)

```diff
-   32618: hh => {
+   32545: KK => {
```

#### 162. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5526` → after: `L5526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5526) · [Before (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5526)

```diff
-   32627: hh => {
+   32547: KK => {
```

#### 163. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5529` → after: `L5529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5529) · [Before (L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5529)

```diff
-   32631: hh => {
+   32554: KK => {
```

#### 164. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5532` → after: `L5532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5532) · [Before (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5532)

```diff
-   32639: hh => {
+   32560: KK => {
```

#### 165. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5535` → after: `L5535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5535) · [Before (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5535)

```diff
-   32642: hh => {
+   32565: KK => {
```

#### 166. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5538` → after: `L5538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5538) · [Before (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5538)

```diff
-   32645: hh => {
+   32567: KK => {
```

#### 167. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5541` → after: `L5541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5541) · [Before (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5541)

```diff
-   32654: hh => {
+   32569: KK => {
```

#### 168. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5544` → after: `L5544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5544) · [Before (L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5544)

```diff
-   38634: hh => {
+   38685: KK => {
```

#### 169. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5547` → after: `L5547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5547) · [Before (L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5547)

```diff
-   32660: hh => {
+   32572: KK => {
```

#### 170. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5550` → after: `L5550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5550) · [Before (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5550)

```diff
-   32664: hh => {
+   32577: KK => {
```

#### 171. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5553` → after: `L5553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5553) · [Before (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5553)

```diff
-   32669: hh => {
+   32579: KK => {
```

#### 172. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5556` → after: `L5556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5556) · [Before (L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5556)

```diff
-   32673: hh => {
+   32583: KK => {
```

#### 173. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5559` → after: `L5559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5559) · [Before (L5559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5559)

```diff
-   32677: hh => {
+   32591: KK => {
```

#### 174. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5562` → after: `L5562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5562) · [Before (L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5562)

```diff
-   32685: hh => {
+   32597: KK => {
```

#### 175. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5565` → after: `L5565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5565) · [Before (L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5565)

```diff
-   32694: hh => {
+   32604: KK => {
```

#### 176. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5568` → after: `L5568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5568) · [Before (L5568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5568)

```diff
-   38641: hh => {
+   38690: KK => {
```

#### 177. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5571` → after: `L5571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5571) · [Before (L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5571)

```diff
-   38649: hh => {
+   38692: KK => {
```

#### 178. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5574` → after: `L5574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5574) · [Before (L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5574)

```diff
-   32700: hh => {
+   32612: KK => {
```

#### 179. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5577` → after: `L5577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5577) · [Before (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5577)

```diff
-   32708: hh => {
+   32614: KK => {
```

#### 180. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5580` → after: `L5580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5580) · [Before (L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5580)

```diff
-   38657: hh => {
+   38694: KK => {
```

#### 181. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5583` → after: `L5583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5583) · [Before (L5583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5583)

```diff
-   38662: hh => {
+   38698: KK => {
```

#### 182. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5586` → after: `L5586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5586) · [Before (L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5586)

```diff
-   32710: hh => {
+   32623: KK => {
```

#### 183. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5589` → after: `L5589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5589) · [Before (L5589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5589)

```diff
-   32715: hh => {
+   32629: KK => {
```

#### 184. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5592` → after: `L5592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5592) · [Before (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5592)

```diff
-   38668: hh => {
+   38704: KK => {
```

#### 185. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5595` → after: `L5595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5595) · [Before (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5595)

```diff
-   38677: hh => {
+   38710: KK => {
```

#### 186. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5598` → after: `L5598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5598) · [Before (L5598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5598)

```diff
-   32722: hh => {
+   32637: KK => {
```

#### 187. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5601` → after: `L5601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5601) · [Before (L5601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5601)

```diff
-   32730: hh => {
+   32643: KK => {
```

#### 188. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5604` → after: `L5604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5604) · [Before (L5604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5604)

```diff
-   32733: hh => {
+   32647: KK => {
```

#### 189. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5607` → after: `L5607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5607) · [Before (L5607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5607)

```diff
-   32740: hh => {
+   32653: KK => {
```

#### 190. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5610` → after: `L5610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5610) · [Before (L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5610)

```diff
-   38683: hh => {
+   38713: KK => {
```

#### 191. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5613` → after: `L5613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5613) · [Before (L5613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5613)

```diff
-   32744: hh => {
+   32658: KK => {
```

#### 192. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5616` → after: `L5616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5616) · [Before (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5616)

```diff
-   32748: hh => {
+   32666: KK => {
```

#### 193. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5619` → after: `L5619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5619) · [Before (L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5619)

```diff
-   32752: hh => {
+   32673: KK => {
```

#### 194. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5622` → after: `L5622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5622) · [Before (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5622)

```diff
-   32757: hh => {
+   32679: KK => {
```

#### 195. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5625` → after: `L5625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5625) · [Before (L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5625)

```diff
-   32762: hh => {
+   32685: KK => {
```

#### 196. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5628` → after: `L5628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5628) · [Before (L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5628)

```diff
-   32767: hh => {
+   32694: KK => {
```

#### 197. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5631` → after: `L5631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5631) · [Before (L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5631)

```diff
-   32773: hh => {
+   32697: KK => {
```

#### 198. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5634` → after: `L5634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5634) · [Before (L5634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5634)

```diff
-   32780: hh => {
+   32699: KK => {
```

#### 199. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5637` → after: `L5637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5637) · [Before (L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5637)

```diff
-   32782: hh => {
+   32704: KK => {
```

#### 200. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5640` → after: `L5640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5640) · [Before (L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5640)

```diff
-   38692: hh => {
+   38717: KK => {
```

#### 201. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5643` → after: `L5643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5643) · [Before (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5643)

```diff
-   38694: hh => {
+   38726: KK => {
```

#### 202. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5646` → after: `L5646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5646) · [Before (L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5646)

```diff
-   32788: hh => {
+   32707: KK => {
```

#### 203. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5649` → after: `L5649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5649) · [Before (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5649)

```diff
-   32790: hh => {
+   32715: KK => {
```

#### 204. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5652` → after: `L5652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5652) · [Before (L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5652)

```diff
-   38699: hh => {
+   38730: KK => {
```

#### 205. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5655` → after: `L5655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5655) · [Before (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5655)

```diff
-   38708: hh => {
+   38732: KK => {
```

#### 206. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5658` → after: `L5658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5658) · [Before (L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5658)

```diff
-   32793: hh => {
+   32718: KK => {
```

#### 207. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5661` → after: `L5661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5661) · [Before (L5661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5661)

```diff
-   32797: hh => {
+   32726: KK => {
```

#### 208. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5664` → after: `L5664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5664) · [Before (L5664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5664)

```diff
-   38714: hh => {
+   38740: KK => {
```

#### 209. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5667` → after: `L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5667) · [Before (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5667)

```diff
-   32804: hh => {
+   32735: KK => {
```

#### 210. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5670` → after: `L5670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5670) · [Before (L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5670)

```diff
-   32806: hh => {
+   32737: KK => {
```

#### 211. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5673` → after: `L5673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5673) · [Before (L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5673)

```diff
-   38721: hh => {
+   38747: KK => {
```

#### 212. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5676` → after: `L5676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5676) · [Before (L5676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5676)

```diff
-   38724: hh => {
+   38751: KK => {
```

#### 213. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5679` → after: `L5679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5679) · [Before (L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5679)

```diff
-   38733: hh => {
+   38757: KK => {
```

#### 214. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5682` → after: `L5682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5682) · [Before (L5682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5682)

```diff
-   32811: hh => {
+   32744: KK => {
```

#### 215. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5685` → after: `L5685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5685) · [Before (L5685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5685)

```diff
-   38739: hh => {
+   38761: KK => {
```

#### 216. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5688` → after: `L5688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5688) · [Before (L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5688)

```diff
-   32816: hh => {
+   32752: KK => {
```

#### 217. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5691` → after: `L5691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5691) · [Before (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5691)

```diff
-   38746: hh => {
+   38766: KK => {
```

#### 218. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5694` → after: `L5694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5694) · [Before (L5694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5694)

```diff
-   32819: hh => {
+   32757: KK => {
```

#### 219. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5697` → after: `L5697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5697) · [Before (L5697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5697)

```diff
-   38752: hh => {
+   38774: KK => {
```

#### 220. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5700` → after: `L5700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5700) · [Before (L5700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5700)

```diff
-   32823: hh => {
+   32759: KK => {
```

#### 221. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5703` → after: `L5703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5703) · [Before (L5703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5703)

```diff
-   38760: hh => {
+   38778: KK => {
```

#### 222. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5706` → after: `L5706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5706) · [Before (L5706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5706)

```diff
-   32829: hh => {
+   32761: KK => {
```

#### 223. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5709` → after: `L5709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5709) · [Before (L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5709)

```diff
-   38763: hh => {
+   38787: KK => {
```

#### 224. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5712` → after: `L5712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5712) · [Before (L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5712)

```diff
-   32831: hh => {
+   32770: KK => {
```

#### 225. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5715` → after: `L5715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5715) · [Before (L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5715)

```diff
-   38772: hh => {
+   38789: KK => {
```

#### 226. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5718` → after: `L5718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5718) · [Before (L5718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5718)

```diff
-   32837: hh => {
+   32776: KK => {
```

#### 227. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5721` → after: `L5721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5721) · [Before (L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5721)

```diff
-   38775: hh => {
+   38795: KK => {
```

#### 228. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5724` → after: `L5724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5724) · [Before (L5724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5724)

```diff
-   32846: hh => {
+   32781: KK => {
```

#### 229. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5727` → after: `L5727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5727) · [Before (L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5727)

```diff
-   32849: hh => {
+   32783: KK => {
```

#### 230. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5730` → after: `L5730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5730) · [Before (L5730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5730)

```diff
-   32855: hh => {
+   32792: KK => {
```

#### 231. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5733` → after: `L5733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5733) · [Before (L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5733)

```diff
-   38781: hh => {
+   38798: KK => {
```

#### 232. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5736` → after: `L5736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5736) · [Before (L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5736)

```diff
-   32858: hh => {
+   32801: KK => {
```

#### 233. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5739` → after: `L5739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5739) · [Before (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5739)

```diff
-   38784: hh => {
+   38806: KK => {
```

#### 234. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5742` → after: `L5742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5742) · [Before (L5742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5742)

```diff
-   32866: hh => {
+   32810: KK => {
```

#### 235. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5745` → after: `L5745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5745) · [Before (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5745)

```diff
-   38792: hh => {
+   38813: KK => {
```

#### 236. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5748` → after: `L5748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5748) · [Before (L5748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5748)

```diff
-   38801: hh => {
+   38817: KK => {
```

#### 237. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5751` → after: `L5751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5751) · [Before (L5751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5751)

```diff
-   32872: hh => {
+   32814: KK => {
```

#### 238. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5754` → after: `L5754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5754) · [Before (L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5754)

```diff
-   38809: hh => {
+   38823: KK => {
```

#### 239. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5757` → after: `L5757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5757) · [Before (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5757)

```diff
-   32874: hh => {
+   32822: KK => {
```

#### 240. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5760` → after: `L5760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5760) · [Before (L5760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5760)

```diff
-   32879: hh => {
+   32826: KK => {
```

#### 241. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5763` → after: `L5763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5763) · [Before (L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5763)

```diff
-   32882: hh => {
+   32832: KK => {
```

#### 242. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5766` → after: `L5766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5766) · [Before (L5766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5766)

```diff
-   32889: hh => {
+   32835: KK => {
```

#### 243. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5769` → after: `L5769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5769) · [Before (L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5769)

```diff
-   32895: hh => {
+   32840: KK => {
```

#### 244. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5772` → after: `L5772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5772) · [Before (L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5772)

```diff
-   32897: hh => {
+   32845: KK => {
```

#### 245. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5775` → after: `L5775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5775) · [Before (L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5775)

```diff
-   32905: hh => {
+   32848: KK => {
```

#### 246. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5778` → after: `L5778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5778) · [Before (L5778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5778)

```diff
-   32913: hh => {
+   32854: KK => {
```

#### 247. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5781` → after: `L5781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5781) · [Before (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5781)

```diff
-   32916: hh => {
+   32862: KK => {
```

#### 248. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5784` → after: `L5784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5784) · [Before (L5784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5784)

```diff
-   32924: hh => {
+   32867: KK => {
```

#### 249. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5787` → after: `L5787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5787) · [Before (L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5787)

```diff
-   32928: hh => {
+   32872: KK => {
```

#### 250. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5790` → after: `L5790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5790) · [Before (L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5790)

```diff
-   32932: hh => {
+   32874: KK => {
```

#### 251. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5793` → after: `L5793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5793) · [Before (L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5793)

```diff
-   32941: hh => {
+   32882: KK => {
```

#### 252. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5796` → after: `L5796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5796) · [Before (L5796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5796)

```diff
-   38817: hh => {
+   38827: KK => {
```

#### 253. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5799` → after: `L5799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5799) · [Before (L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5799)

```diff
-   38822: hh => {
+   38831: KK => {
```

#### 254. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5802` → after: `L5802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5802) · [Before (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5802)

```diff
-   32946: hh => {
+   32889: KK => {
```

#### 255. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5805` → after: `L5805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5805) · [Before (L5805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5805)

```diff
-   38824: hh => {
+   38840: KK => {
```

#### 256. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5808` → after: `L5808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5808) · [Before (L5808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5808)

```diff
-   32950: hh => {
+   32898: KK => {
```

#### 257. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5811` → after: `L5811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5811) · [Before (L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5811)

```diff
-   38827: hh => {
+   38848: KK => {
```

#### 258. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5814` → after: `L5814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5814) · [Before (L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5814)

```diff
-   38834: hh => {
+   38852: KK => {
```

#### 259. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5817` → after: `L5817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5817) · [Before (L5817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5817)

```diff
-   32952: hh => {
+   32901: KK => {
```

#### 260. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5820` → after: `L5820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5820) · [Before (L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5820)

```diff
-   38837: hh => {
+   38861: KK => {
```

#### 261. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5823` → after: `L5823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5823) · [Before (L5823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5823)

```diff
-   32955: hh => {
+   32905: KK => {
```

#### 262. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5826` → after: `L5826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5826) · [Before (L5826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5826)

```diff
-   38839: hh => {
+   38869: KK => {
```

#### 263. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5829` → after: `L5829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5829) · [Before (L5829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5829)

```diff
-   32960: hh => {
+   32914: KK => {
```

#### 264. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5832` → after: `L5832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5832) · [Before (L5832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5832)

```diff
-   38843: hh => {
+   38873: KK => {
```

#### 265. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5835` → after: `L5835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5835) · [Before (L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5835)

```diff
-   32962: hh => {
+   32922: KK => {
```

#### 266. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5838` → after: `L5838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5838) · [Before (L5838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5838)

```diff
-   38851: hh => {
+   38878: KK => {
```

#### 267. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5841` → after: `L5841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5841) · [Before (L5841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5841)

```diff
-   32971: hh => {
+   32930: KK => {
```

#### 268. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5844` → after: `L5844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5844) · [Before (L5844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5844)

```diff
-   38860: hh => {
+   38881: KK => {
```

#### 269. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5847` → after: `L5847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5847) · [Before (L5847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5847)

```diff
-   32975: hh => {
+   32936: KK => {
```

#### 270. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5850` → after: `L5850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5850) · [Before (L5850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5850)

```diff
-   38867: hh => {
+   38890: KK => {
```

#### 271. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5853` → after: `L5853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5853) · [Before (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5853)

```diff
-   32983: hh => {
+   32945: KK => {
```

#### 272. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5856` → after: `L5856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5856) · [Before (L5856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5856)

```diff
-   38872: hh => {
+   38899: KK => {
```

#### 273. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5859` → after: `L5859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5859) · [Before (L5859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5859)

```diff
-   32989: hh => {
+   32948: KK => {
```

#### 274. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5862` → after: `L5862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5862) · [Before (L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5862)

```diff
-   38879: hh => {
+   38903: KK => {
```

#### 275. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5865` → after: `L5865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5865) · [Before (L5865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5865)

```diff
-   32998: hh => {
+   32955: KK => {
```

#### 276. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5868` → after: `L5868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5868) · [Before (L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5868)

```diff
-   38886: hh => {
+   38909: KK => {
```

#### 277. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5871` → after: `L5871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5871) · [Before (L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5871)

```diff
-   33e3: hh => {
+   32960: KK => {
```

#### 278. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5874` → after: `L5874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5874) · [Before (L5874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5874)

```diff
-   38891: hh => {
+   38913: KK => {
```

#### 279. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5877` → after: `L5877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5877) · [Before (L5877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5877)

```diff
-   33003: hh => {
+   32965: KK => {
```

#### 280. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5880` → after: `L5880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5880) · [Before (L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5880)

```diff
-   38893: hh => {
+   38922: KK => {
```

#### 281. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5883` → after: `L5883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5883) · [Before (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5883)

```diff
-   33006: hh => {
+   32972: KK => {
```

#### 282. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5886` → after: `L5886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5886) · [Before (L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5886)

```diff
-   38897: hh => {
+   38931: KK => {
```

#### 283. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5889` → after: `L5889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5889) · [Before (L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5889)

```diff
-   33014: hh => {
+   32980: KK => {
```

#### 284. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5892` → after: `L5892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5892) · [Before (L5892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5892)

```diff
-   38904: hh => {
+   38938: KK => {
```

#### 285. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5895` → after: `L5895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5895) · [Before (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5895)

```diff
-   33020: hh => {
+   32985: KK => {
```

#### 286. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5898` → after: `L5898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5898) · [Before (L5898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5898)

```diff
-   38910: hh => {
+   38943: KK => {
```

#### 287. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5901` → after: `L5901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5901) · [Before (L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5901)

```diff
-   33027: hh => {
+   32988: KK => {
```

#### 288. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5904` → after: `L5904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5904) · [Before (L5904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5904)

```diff
-   38913: hh => {
+   38945: KK => {
```

#### 289. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5907` → after: `L5907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5907) · [Before (L5907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5907)

```diff
-   33035: hh => {
+   32990: KK => {
```

#### 290. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5910` → after: `L5910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5910) · [Before (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5910)

```diff
-   38922: hh => {
+   38954: KK => {
```

#### 291. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5913` → after: `L5913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5913) · [Before (L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5913)

```diff
-   33043: hh => {
+   32993: KK => {
```

#### 292. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5916` → after: `L5916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5916) · [Before (L5916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5916)

```diff
-   38929: hh => {
+   38957: KK => {
```

#### 293. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5919` → after: `L5919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5919) · [Before (L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5919)

```diff
-   33049: hh => {
+   33001: KK => {
```

#### 294. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5922` → after: `L5922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5922) · [Before (L5922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5922)

```diff
-   38931: hh => {
+   38965: KK => {
```

#### 295. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5925` → after: `L5925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5925) · [Before (L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5925)

```diff
-   33053: hh => {
+   33007: KK => {
```

#### 296. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5928` → after: `L5928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5928) · [Before (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5928)

```diff
-   38934: hh => {
+   38967: KK => {
```

#### 297. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5931` → after: `L5931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5931) · [Before (L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5931)

```diff
-   33056: hh => {
+   33012: KK => {
```

#### 298. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5934` → after: `L5934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5934) · [Before (L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5934)

```diff
-   38943: hh => {
+   38973: KK => {
```

#### 299. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5937` → after: `L5937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5937) · [Before (L5937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5937)

```diff
-   33065: hh => {
+   33017: KK => {
```

#### 300. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5940` → after: `L5940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5940) · [Before (L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5940)

```diff
-   38945: hh => {
+   38977: KK => {
```

#### 301. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5943` → after: `L5943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5943) · [Before (L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5943)

```diff
-   33074: hh => {
+   33021: KK => {
```

#### 302. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5946` → after: `L5946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5946) · [Before (L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5946)

```diff
-   38952: hh => {
+   38985: KK => {
```

#### 303. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5949` → after: `L5949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5949) · [Before (L5949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5949)

```diff
-   33076: hh => {
+   33029: KK => {
```
