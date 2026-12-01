# Changed — Bundle Modifications Report (Part 105 / 168)

- **Updated at**: `2026-12-01T10:41 JST`
- **Part**: `105 / 168` (**352** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 104](part-104.md) · [Part 106 →](part-106.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/91.js` (qj933q.ae719458 → 2goem.1258214c · continued)

- **File**: `bundles/bloxd.io/chunks/js/91.js` (5114 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619)

#### 1596. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12233-L12234` → after: `L12146-L12147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12146-L12147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12146-L12147) · [Before (L12233-L12234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12233-L12234)

```diff
-       const Vs = null !== (Bs = null === (Os = ss.YC.mTs(Qs.tV)) || void 0 === Os ? void 0 : Os.isReplayLocalPlayer) && void 0 !== Bs && Bs;
-       if (Qs.tV === ss.qm || Vs) {
+       const Ex = null !== (Xx = null === (Ix = xx.kF.erx(Hx.zV)) || void 0 === Ix ? void 0 : Ix.isReplayLocalPlayer) && void 0 !== Xx && Xx;
+       if (Hx.zV === xx.sL || Ex) {
```

#### 1597. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12236-L12237` → after: `L12149-L12150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12149-L12150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12149-L12150) · [Before (L12236-L12237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12236-L12237)

```diff
-           qFs: fs
-         } = ss.jH, {
+           dtx: Ox
+         } = xx.yo, {
```

#### 1598. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12241-L12249` → after: `L12154-L12162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12154-L12162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12154-L12162) · [Before (L12241-L12249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12241-L12249)

```diff
-         } = ss.aG;
-         ws().copy(ss.jH.wUs, null !== is && void 0 !== is ? is : ws().ZERO);
-         const Fs = ns ? Ts : null,
-           vs = ns && "number" === typeof Ks ? Ks : null,
-           Us = ns && "number" === typeof ls ? ls : null,
-           as = ns && (!Fs || null !== Us) ? function(ss, Qs) {
-             const fs = Qs && !(0, Ds.A)(Qs.type) ? Of(Qs) : null,
-               Ts = (0, ps.m)(ss),
-               Ks = Ts ? Of(Ds.C[Ts]) : null;
+         } = xx.rY;
+         Kx().copy(xx.yo.gSx, null !== px && void 0 !== px ? px : Kx().ZERO);
+         const tx = Tx ? rx : null,
+           Sx = Tx && "number" === typeof cx ? cx : null,
+           Dx = Tx && "number" === typeof Jx ? Jx : null,
+           ix = Tx && (!tx || null !== Dx) ? function(xx, Hx) {
+             const Ox = Hx && !(0, hx.s)(Hx.type) ? iO(Hx) : null,
+               rx = (0, sx.o)(xx),
+               cx = rx ? iO(hx.u[rx]) : null;
```

#### 1599. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12257-L12259` → after: `L12170-L12172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12170-L12172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12170-L12172) · [Before (L12257-L12259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12257-L12259)

```diff
-           }(Qs.tV, As) : null;
-         if (as ? (ss.jH.DUs = null !== vs && void 0 !== vs ? vs : as.range, ss.jH.TUs = null !== Us ? Uf(Us) : as.coneCos) : (ss.jH.DUs = null !== vs && void 0 !== vs ? vs : 0, ss.jH.TUs = 0), Fs) ws().scale(fs, (0, Hs.V)(Fs), 15);
-         else if (as) ws().copy(fs, as.colour);
+           }(Hx.zV, jx) : null;
+         if (ix ? (xx.yo.CSx = null !== Sx && void 0 !== Sx ? Sx : ix.range, xx.yo.ZSx = null !== Dx ? tO(Dx) : ix.coneCos) : (xx.yo.CSx = null !== Sx && void 0 !== Sx ? Sx : 0, xx.yo.ZSx = 0), tx) Kx().scale(Ox, (0, ox.T)(tx), 15);
+         else if (ix) Kx().copy(Ox, ix.colour);
```

#### 1600. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12262-L12263` → after: `L12175-L12176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12175-L12176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12175-L12176) · [Before (L12262-L12263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12262-L12263)

```diff
-             wUs: Qs
-           } = ss.jH;
+             gSx: Hx
+           } = xx.yo;
```

#### 1601. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12271` → after: `L12184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12184) · [Before (L12271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12271)

```diff
-       if (!ss || void 0 === ss.spotlightRange || !ss.CO) return null;
+       if (!xx || void 0 === xx.spotlightRange || !xx.kI) return null;
```

#### 1602. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12274` → after: `L12187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12187) · [Before (L12274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12274)

```diff
-         colour: ss.CO,
+         colour: xx.kI,
```

#### 1603. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12280` → after: `L12193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12193) · [Before (L12280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12280)

```diff
-   40391: (ss, Qs, fs) => {
+   40715: (xx, Hx, Ox) => {
```

#### 1604. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12282-L12283` → after: `L12195-L12196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12195-L12196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12195-L12196) · [Before (L12282-L12283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12282-L12283)

```diff
-       b: () => ts,
-       d: () => rs
+       d: () => bx,
+       h: () => Mx
```

#### 1605. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12285-L12290` → after: `L12198-L12203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12198-L12203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12198-L12203) · [Before (L12285-L12290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12285-L12290)

```diff
-     var Ts = fs(40069),
-       ws = fs(39795),
-       Ds = fs(39884),
-       Ks = fs(2421),
-       ls = fs(192),
-       Fs = fs(363),
+     var rx = Ox(40401),
+       Kx = Ox(40133),
+       hx = Ox(40234),
+       cx = Ox(2631),
+       Jx = Ox(212),
+       tx = Ox(422),
```

#### 1606. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12292-L12302` → after: `L12205-L12215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12205-L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12205-L12215) · [Before (L12292-L12302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12292-L12302)

```diff
-       Us = fs(40042),
-       Hs = fs(38435),
-       as = fs(38428),
-       Bs = fs(39927),
-       Os = fs(351),
-       As = fs(28),
-       Ms = fs(2438),
-       ys = fs(4e4),
-       es = fs(40189),
-       ns = fs(40183),
-       Ns = fs(40394);
+       Dx = Ox(40372),
+       ox = Ox(38772),
+       ix = Ox(38770),
+       Xx = Ox(40276),
+       Ix = Ox(409),
+       jx = Ox(21),
+       Nx = Ox(2650),
+       Ax = Ox(40340),
+       fx = Ox(40513),
+       Tx = Ox(40507),
+       ax = Ox(40722);
```

#### 1607. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12308` → after: `L12221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12221) · [Before (L12308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12308)

```diff
-         return null === this.estimatedEndTime ? 0 : Math.min(1, Math.max(0, ss - this.startTime) / Os.f.timeTillMaxMomentum)
+         return null === this.estimatedEndTime ? 0 : Math.min(1, Math.max(0, xx - this.startTime) / Ix.e.timeTillMaxMomentum)
```

#### 1608. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12311` → after: `L12224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12224) · [Before (L12311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12311)

```diff
-         return null !== this.estimatedEndTime && ss - this.estimatedEndTime < Ns.d
+         return null !== this.estimatedEndTime && xx - this.estimatedEndTime < ax.b
```

#### 1609. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12320-L12322` → after: `L12233-L12235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12233-L12235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12233-L12235) · [Before (L12320-L12322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12320-L12322)

```diff
-     var Gs = fs(2504),
-       Cs = fs(2536),
-       ks = fs(1303);
+     var zx = Ox(2715),
+       Wx = Ox(2760),
+       Yx = Ox(1399);
```

#### 1610. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12324` → after: `L12237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12237) · [Before (L12324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12324)

```diff
-     const Zs = ["length", 0, 140, 1, 2, "b", 112, void 0, 5, !1, "d", !0, 7, 3, 60, 71, "a", 85, 4, null, 63, 6, 78, 8];
+     const ux = ["length", 0, 1, 33554432, 67108864, 2, 4, "a", 223, 120, 81, 5, void 0, null, 236, 7, 3, 150];
```

#### 1611. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12331-L12364` → after: `L12244-L12272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12244-L12272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12244-L12272) · [Before (L12331-L12364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12331-L12364)

```diff
-     "nguhrIg" in Ls && function(...ss) {
-       ds(ss[Zs[0]] = Zs[1], ss[Zs[12]] = function(...Qs) {
-         return Qs[Zs[0]] = Zs[4], ss[Zs[2]]({}, Qs[Zs[1]], Qs[Zs[3]])
-       }, ss[Zs[2]] = function(...Qs) {
-         if (ds(Qs[Zs[0]] = Zs[13], Qs[-Zs[6]] = {}), Qs[Zs[1]][Qs[Zs[3]] + Qs[Zs[4]]] !== Zs[7]) return Qs[Zs[1]][Qs[Zs[3]] + Qs[Zs[4]]];
-         if (Qs[Zs[3]] === Qs[Zs[4]]) return Zs[11];
-         for (Qs[Zs[5]] = Zs[1]; Qs[Zs[5]] < Qs[Zs[3]].length; Qs[Zs[5]]++) Qs[-Zs[6]][Qs[Zs[3]][Qs[Zs[5]]]] === Zs[7] && (Qs[-Zs[6]][Qs[Zs[3]][Qs[Zs[5]]]] = Zs[1]), Qs[-Zs[6]][Qs[Zs[4]][Qs[Zs[5]]]] === Zs[7] && (Qs[-Zs[6]][Qs[Zs[4]][Qs[Zs[5]]]] = Zs[1]), ds(Qs[-Zs[6]][Qs[Zs[3]][Q … [truncated]
-         for (Qs[Zs[8]] in Qs[-Zs[6]])
-           if (Qs[-Zs[6]][Qs[Zs[8]]] !== Zs[1]) return Qs[Zs[1]][Qs[Zs[3]] + Qs[Zs[4]]] = Zs[9], Zs[9];
-         for (Qs[Zs[10]] = Zs[3]; Qs[Zs[10]] < Qs[Zs[3]].length; Qs[Zs[10]]++)
-           if (ss[Zs[2]](Qs[Zs[1]], Qs[Zs[3]].substr(Zs[1], Qs[Zs[10]]), Qs[Zs[4]].substr(Zs[1], Qs[Zs[10]])) && ss[Zs[2]](Qs[Zs[1]], Qs[Zs[3]].substr(Qs[Zs[10]]), Qs[Zs[4]].substr(Qs[Zs[10]])) || ss[Zs[2]](Qs[Zs[1]], Qs[Zs[3]].substr(Zs[1], Qs[Zs[10]]), Qs[Zs[4]].substr(Qs[Zs[4]] … [truncated]
-         return Qs[Zs[1]][Qs[Zs[3]] + Qs[Zs[4]]] = Zs[9], Zs[9]
-       }, console.log(ss[Zs[12]]))
-     }(), hs = (...ss) => {
-       ss[Zs[0]] = Zs[18], "zpNNqOY" in Ls && function(...ss) {
-         ds(ss[Zs[0]] = Zs[1], ss[Zs[5]] = function(...Qs) {
- ... (18 more removed lines; see GitHub link above)
+     Fx = (...xx) => {
+       xx[ux[0]] = ux[6], "HtRqJez" in dx && function(...xx) {
+         function Hx(...xx) {
+           return xx[ux[0]] = ux[2], xx[ux[1]][ux[2]] * ux[4] + (xx[ux[1]][ux[1]] < ux[1] ? ux[3] | xx[ux[1]][ux[1]] : xx[ux[1]][ux[1]])
+         }
+ 
+         function Ox(...xx) {
+           switch (xx[ux[0]] = ux[2], ((xx[ux[1]] & ux[3]) !== ux[1]) * ux[2] + (xx[ux[1]] < ux[1]) * ux[5]) {
+             case ux[1]:
+               return [xx[ux[1]] % ux[3], Math.trunc(xx[ux[1]] / ux[4])];
+             case ux[2]:
+               return [xx[ux[1]] % ux[3] - ux[3], Math.trunc(xx[ux[1]] / ux[4]) + ux[2]];
+             case ux[5]:
+               return [((xx[ux[1]] + ux[3]) % ux[3] + ux[3]) % ux[3], Math.round(xx[ux[1]] / ux[4])];
+             case ux[16]:
+               return [xx[ux[1]] % ux[3], Math.trunc(xx[ux[1]] / ux[4])]
+ ... (13 more added lines; see GitHub link above)
```

#### 1612. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12369` → after: `L12277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12277) · [Before (L12369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12369)

```diff
-         super(ss, Qs, fs, Ts), this.toolType = null, this.toolHarvestLevel = null, this.toolMultiplier = 1, this.attemptingToBreak = !1, this.targetedPosition = null, this.currBreakingMesh = null, this.currBreakingStage = null, this.targetedStartTime = 0, this.anyBreakingStartTim … [truncated]
+         super(xx, Hx, Ox, rx), this.toolType = null, this.toolHarvestLevel = null, this.toolMultiplier = 1, this.attemptingToBreak = !1, this.targetedPosition = null, this.currBreakingMesh = null, this.currBreakingStage = null, this.targetedStartTime = 0, this.anyBreakingStartTim … [truncated]
```

#### 1613. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12381` → after: `L12289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12289) · [Before (L12381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12381)

```diff
-         super.reset(), this.heldItemState.tV === this.Ca.qm && this.breakingParticles.kH(!1), this.resetTargetedBlock(Date.now()), this.attemptingToBreak = !1, this.targetedPosition = null, this.currBreakingMesh = null, this.currBreakingStage = null, this.targetedStartTime = 0, t … [truncated]
+         super.reset(), this.heldItemState.zV === this.xX.sL && this.breakingParticles.xi(!1), this.resetTargetedBlock(Date.now()), this.attemptingToBreak = !1, this.targetedPosition = null, this.currBreakingMesh = null, this.currBreakingStage = null, this.targetedStartTime = 0, t … [truncated]
```

#### 1614. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12383` → after: `L12291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12291) · [Before (L12383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12383)

```diff
-       Yws() {
+       EKx() {
```

#### 1615. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12385` → after: `L12293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12293) · [Before (L12385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12385)

```diff
-         const ws = super.Yws(),
+         const Kx = super.EKx(),
```

#### 1616. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12390-L12392` → after: `L12298-L12300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12298-L12300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12298-L12300) · [Before (L12390-L12392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12390-L12392)

```diff
-             pY: Fs
-           } = this.xHs();
-         if (Ks && !ws.preventAttack) return this.Gls(Ds, Ks, ls, Fs), this.qHs(Ds, Ks), {
+             zC: tx
+           } = this.Qox();
+         if (cx && !Kx.preventAttack) return this.NJx(hx, cx, Jx, tx), this.mox(hx, cx), {
```

#### 1617. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12396-L12399` → after: `L12304-L12307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12304-L12307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12304-L12307) · [Before (L12396-L12399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12396-L12399)

```diff
-         const vs = null !== (ss = null === (Qs = this.Ca.Cfs) || void 0 === Qs ? void 0 : Qs.position) && void 0 !== ss ? ss : null,
-           Us = null !== (fs = null === (Ts = this.Ca.Cfs) || void 0 === Ts ? void 0 : Ts.nss) && void 0 !== fs ? fs : null,
-           Hs = this.Ca.YC.jTs(this.Ca.qm);
-         if (!Hs || !this.Ca.aG.canAltAction) return {
+         const Sx = null !== (xx = null === (Hx = this.xX.WOx) || void 0 === Hx ? void 0 : Hx.position) && void 0 !== xx ? xx : null,
+           Dx = null !== (Ox = null === (rx = this.xX.WOx) || void 0 === rx ? void 0 : rx.zxx) && void 0 !== Ox ? Ox : null,
+           ox = this.xX.kF.zrx(this.xX.sL);
+         if (!ox || !this.xX.rY.canAltAction) return {
```

#### 1618. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12403-L12404` → after: `L12311-L12312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12311-L12312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12311-L12312) · [Before (L12403-L12404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12403-L12404)

```diff
-         const as = Hs.selectedItem,
-           Bs = new es.e(this, null, null, vs, Us, as).performPrimaryFire();
+         const ix = ox.selectedItem,
+           Xx = new fx.c(this, null, null, Sx, Dx, ix).performPrimaryFire();
```

#### 1619. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12407` → after: `L12315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12315) · [Before (L12407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12407)

```diff
-       gws() {
+       RKx() {
```

#### 1620. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12412-L12414` → after: `L12320-L12322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12320-L12322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12320-L12322) · [Before (L12412-L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12412-L12414)

```diff
-           pY: Ts
-         } = this.xHs(), ws = super.gws();
-         return Qs && !ws.preventAttack && (this.Gls(ss, Qs, fs, Ts), this.Ca.YC.GTs(this.heldItemState.tV).setArmsAreSwinging()), ws
+           zC: rx
+         } = this.Qox(), Kx = super.RKx();
+         return Hx && !Kx.preventAttack && (this.NJx(xx, Hx, Ox, rx), this.xX.kF.Prx(this.heldItemState.zV).setArmsAreSwinging()), Kx
```

#### 1621. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12416` → after: `L12324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12324) · [Before (L12416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12416)

```diff
-       Ews() {
+       eKx() {
```

#### 1622. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12420-L12421` → after: `L12328-L12329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12328-L12329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12328-L12329) · [Before (L12420-L12421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12420-L12421)

```diff
-         } = this.xHs();
-         return Qs ? this.qHs(ss, Qs) : this.breakingStart(), !0
+         } = this.Qox();
+         return Hx ? this.mox(xx, Hx) : this.breakingStart(), !0
```

#### 1623. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12428-L12430` → after: `L12336-L12338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12336-L12338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12336-L12338) · [Before (L12428-L12430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12428-L12430)

```diff
-           pY: Ts
-         } = this.xHs();
-         return !(!Qs || !this.canAttack(Qs)) && (this.Ca.YC.GTs(this.heldItemState.tV).setArmsAreSwinging(), this.Gls(ss, Qs, fs, Ts), !0)
+           zC: rx
+         } = this.Qox();
+         return !(!Hx || !this.canAttack(Hx)) && (this.xX.kF.Prx(this.heldItemState.zV).setArmsAreSwinging(), this.NJx(xx, Hx, Ox, rx), !0)
```

#### 1624. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12435` → after: `L12343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12343) · [Before (L12435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12435)

```diff
-           Ca: Ts
+           xX: rx
```

#### 1625. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12437` → after: `L12345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12345) · [Before (L12437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12437)

```diff
-         return null !== (Qs = null === (fs = Ts.pM[Ts.qm][ss]) || void 0 === fs ? void 0 : fs.canAttack) && void 0 !== Qs && Qs
+         return null !== (Hx = null === (Ox = rx.OA[rx.sL][xx]) || void 0 === Ox ? void 0 : Ox.canAttack) && void 0 !== Hx && Hx
```

#### 1626. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12439` → after: `L12347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12347) · [Before (L12439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12439)

```diff
-       Gls(ss, Qs, fs, Ts) {
+       NJx(xx, Hx, Ox, rx) {
```

#### 1627. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12441` → after: `L12349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12349) · [Before (L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12441)

```diff
-           Ca: ws
+           xX: Kx
```

#### 1628. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12443` → after: `L12351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12351) · [Before (L12443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12443)

```diff
-         this.canAttack(Qs) && (hs(Qs, fs, ss, ws), this.bloxd.client.triggerGameCallback("onPlayerAttackEntity", ws.qm, Qs, [Ts[0], Ts[1], Ts[2]]))
+         this.canAttack(Hx) && (Fx(Hx, Ox, xx, Kx), this.bloxd.client.triggerGameCallback("onPlayerAttackEntity", Kx.sL, Hx, [rx[0], rx[1], rx[2]]))
```

#### 1629. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12445` → after: `L12353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12353) · [Before (L12445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12445)

```diff
-       xHs() {
+       Qox() {
```

#### 1630. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12447-L12449` → after: `L12355-L12357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12355-L12357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12355-L12357) · [Before (L12447-L12449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12447-L12449)

```diff
-         const Ts = null !== (ss = this.Ca.Efs) && void 0 !== ss ? ss : this.Ca.camera.W8(),
-           ws = null !== (Qs = null === (fs = this.Ca.YC.jTs(this.Ca.qm)) || void 0 === fs ? void 0 : fs.inventory.getItemAtSelectedSlot()) && void 0 !== Qs ? Qs : null,
-           Ds = this.bloxd.getAttackRangeFromHeldItem(this.Ca.qm, ws),
+         const rx = null !== (xx = this.xX.UOx) && void 0 !== xx ? xx : this.xX.camera.Z5(),
+           Kx = null !== (Hx = null === (Ox = this.xX.kF.zrx(this.xX.sL)) || void 0 === Ox ? void 0 : Ox.inventory.getItemAtSelectedSlot()) && void 0 !== Hx ? Hx : null,
+           hx = this.bloxd.getAttackRangeFromHeldItem(this.xX.sL, Kx),
```

#### 1631. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12456` → after: `L12364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12364) · [Before (L12456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12456)

```diff
-         return Ks === Us.c.HIT_ENTITY ? {
+         return cx === Dx.e.HIT_ENTITY ? {
```

#### 1632. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12460` → after: `L12368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12368) · [Before (L12460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12460)

```diff
-           pY: Fs
+           zC: tx
```

#### 1633. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12465` → after: `L12373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12373) · [Before (L12465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12465)

```diff
-           pY: null
+           zC: null
```

#### 1634. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12468` → after: `L12376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12376) · [Before (L12468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12468)

```diff
-       qHs(ss, Qs) {
+       mox(xx, Hx) {
```

#### 1635. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12471` → after: `L12379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12379) · [Before (L12471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12471)

```diff
-           Ca: Ds
+           xX: hx
```

#### 1636. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12473-L12476` → after: `L12381-L12384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12381-L12384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12381-L12384) · [Before (L12473-L12476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12473-L12476)

```diff
-         (0, Ks.sendColyMessage)(Cs.ag, {
-           bl: Qs,
-           PK: ss,
-           Wl: null !== (fs = null === (Ts = Ds.YC.jTs(Ds.qm)) || void 0 === Ts || null === (ws = Ts.inventory.getItemAtSelectedSlot()) || void 0 === ws ? void 0 : ws.name) && void 0 !== fs ? fs : null
+         (0, cx.sendColyMessage)(Wx.ng, {
+           BJ: Hx,
+           yc: xx,
+           ZJ: null !== (Ox = null === (rx = hx.kF.zrx(hx.sL)) || void 0 === rx || null === (Kx = rx.inventory.getItemAtSelectedSlot()) || void 0 === Kx ? void 0 : Kx.name) && void 0 !== Ox ? Ox : null
```

#### 1637. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12480-L12482` → after: `L12388-L12390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12388-L12390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12388-L12390) · [Before (L12480-L12482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12480-L12482)

```diff
-         const ss = this.Ca.Lfs;
-         ss && !(0, Ms.e)().posSatisfiesModifyConstraints(this.Ca.qm, ss.position[0], ss.position[1], ss.position[2]) && (this.Ca.aG.canChange || this.Ca.aG.cantBreakError || "You cannot modify this block" !== this.Ca.aG.cantChangeError) && As.k.oU("showBottomMessage", {
-           message: this.Ca.aG.cantBreakError || this.Ca.aG.cantChangeError,
+         const xx = this.xX.GOx;
+         xx && !(0, Nx.b)().posSatisfiesModifyConstraints(this.xX.sL, xx.position[0], xx.position[1], xx.position[2]) && (this.xX.rY.canChange || this.xX.rY.cantBreakError || "You cannot modify this block" !== this.xX.rY.cantChangeError) && jx.j.ao("showBottomMessage", {
+           message: this.xX.rY.cantBreakError || this.xX.rY.cantChangeError,
```

#### 1638. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12487` → after: `L12395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12395) · [Before (L12487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12487)

```diff
-         if (this.heldItemState.tV !== this.Ca.qm) return !1;
+         if (this.heldItemState.zV !== this.xX.sL) return !1;
```

#### 1639. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12489` → after: `L12397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12397) · [Before (L12489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12489)

```diff
-         return this.attemptingToBreak && (fs = this.breakBlock(Qs)), this.breakingParticles.kH(fs), this.successfullyBreakingBlockLastTick = fs, fs
+         return this.attemptingToBreak && (Ox = this.breakBlock(Hx)), this.breakingParticles.xi(Ox), this.successfullyBreakingBlockLastTick = Ox, Ox
```

#### 1640. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12496-L12498` → after: `L12404-L12406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12404-L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12404-L12406) · [Before (L12496-L12498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12496-L12498)

```diff
-         let Ts = ws.C[ss].ttb;
-         const Ds = (0, Ms.e)().getBlockTypeIsHarvestable(this.Ca.qm, ss);
-         return Ds || (Ts *= 2.5), this.toolType === this.bloxd.getItemStat(this.Ca.qm, ss, "harvestType") && Ds && (Ts *= 1 / this.toolMultiplier), Ts *= Os.f.getBreakSpeedMultiplier(Qs), null !== fs && (Ts *= Os.f.getMomentumMultiplier(Qs, fs)), Ts
+         let rx = Kx.u[xx].ttb;
+         const hx = (0, Nx.b)().getBlockTypeIsHarvestable(this.xX.sL, xx);
+         return hx || (rx *= 2.5), this.toolType === this.bloxd.getItemStat(this.xX.sL, xx, "harvestType") && hx && (rx *= 1 / this.toolMultiplier), rx *= Ix.e.getBreakSpeedMultiplier(Hx), null !== Ox && (rx *= Ix.e.getMomentumMultiplier(Hx, Ox)), rx
```

#### 1641. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12500-L12501` → after: `L12408-L12409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12408-L12409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12408-L12409) · [Before (L12500-L12501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12500-L12501)

```diff
-       Vws() {
-         super.Vws();
+       nKx() {
+         super.nKx();
```

#### 1642. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12509` → after: `L12417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12417) · [Before (L12509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12509)

```diff
-         this.targetedPosition = null, this.targetedStartTime = ss, this.lastBreakingSoundTime = Math.min(ss - 150, this.lastBreakingSoundTime), this.currBreakingStage = -1, this.currBreakingMesh && (this.currBreakingMesh.JG(!1), this.currBreakingMesh = null)
+         this.targetedPosition = null, this.targetedStartTime = xx, this.lastBreakingSoundTime = Math.min(xx - 150, this.lastBreakingSoundTime), this.currBreakingStage = -1, this.currBreakingMesh && (this.currBreakingMesh.aY(!1), this.currBreakingMesh = null)
```

#### 1643. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12513` → after: `L12421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12421) · [Before (L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12513)

```diff
-         const fs = (0, Ms.e)().getInvenHeldItem(this.Ca.qm);
+         const Ox = (0, Nx.b)().getInvenHeldItem(this.xX.sL);
```

#### 1644. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12515-L12519` → after: `L12423-L12427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12423-L12427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12423-L12427) · [Before (L12515-L12519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12515-L12519)

```diff
-         const ls = null === (Qs = this.Ca.Lfs) || void 0 === Qs ? void 0 : Qs.position;
-         if (!ls || !(0, Ms.e)().posSatisfiesModifyConstraints(this.Ca.qm, ls[0], ls[1], ls[2])) return this.resetTargetedBlock(ss), !1;
-         this.Ca.YC.GTs(this.heldItemState.tV).setArmsAreSwinging();
-         const Fs = (0, Ms.e)().getMetaInfo(this.Ca.pN(ls)).rootId;
-         if (!this.targetedPosition !== !ls || !vs().exactEquals(this.targetedPosition, ls)) return this.resetTargetedBlock(ss), this.targetedPosition = vs().copy(this._targetedPosition, ls), this.momentum.startBreak(ss, this.survivalTimeToBreak(Fs, fs, null)), (0, Ks.sendColyMess … [truncated]
+         const Jx = null === (Hx = this.xX.GOx) || void 0 === Hx ? void 0 : Hx.position;
+         if (!Jx || !(0, Nx.b)().posSatisfiesModifyConstraints(this.xX.sL, Jx[0], Jx[1], Jx[2])) return this.resetTargetedBlock(xx), !1;
+         this.xX.kF.Prx(this.heldItemState.zV).setArmsAreSwinging();
+         const tx = (0, Nx.b)().getMetaInfo(this.xX.oW(Jx)).rootId;
+         if (!this.targetedPosition !== !Jx || !Sx().exactEquals(this.targetedPosition, Jx)) return this.resetTargetedBlock(xx), this.targetedPosition = Sx().copy(this._targetedPosition, Jx), this.momentum.startBreak(xx, this.survivalTimeToBreak(tx, Ox, null)), (0, cx.sendColyMess … [truncated]
```

#### 1645. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12521-L12522` → after: `L12429-L12430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12429-L12430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12429-L12430) · [Before (L12521-L12522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12521-L12522)

```diff
-         if (this.Ca.aG.creative) {
-           Us = ws.C[Fs].ttb;
+         if (this.xX.rY.creative) {
+           Dx = Kx.u[tx].ttb;
```

#### 1646. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12524` → after: `L12432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12432) · [Before (L12524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12524)

```diff
-           Qs > 20 * Ds.g ? Us *= 1 / 6 : Qs > 6 * Ds.g ? Us *= 1 / 3 : Qs > 4 * Ds.g ? Us *= .5 : Qs > 2 * Ds.g && (Us *= 2 / 3)
+           Hx > 20 * hx.d ? Dx *= 1 / 6 : Hx > 6 * hx.d ? Dx *= 1 / 3 : Hx > 4 * hx.d ? Dx *= .5 : Hx > 2 * hx.d && (Dx *= 2 / 3)
```

#### 1647. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12530-L12531` → after: `L12438-L12439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12438-L12439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12438-L12439) · [Before (L12530-L12531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12530-L12531)

```diff
-           const Qs = (0, Hs.f)(`step_${(0,ys.d)(Fs,!1)}`);
-           as.d.play(Qs, .3).rate(.5)
+           const Hx = (0, ox.f)(`step_${(0,Ax.c)(tx,!1)}`);
+           ix.b.play(Hx, .3).rate(.5)
```

#### 1648. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12533` → after: `L12441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12441) · [Before (L12533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12533)

```diff
-         return this.currBreakingMesh && Os === this.currBreakingStage || (this.currBreakingMesh && this.currBreakingMesh.JG(!1), Os < 10 ? (this.currBreakingMesh = (0, Ts.c)(this.Ca, this.targetedPosition, Os), this.currBreakingStage = Os) : ((0, ws.k)(ls), this.resetTargetedBloc … [truncated]
+         return this.currBreakingMesh && Ix === this.currBreakingStage || (this.currBreakingMesh && this.currBreakingMesh.aY(!1), Ix < 10 ? (this.currBreakingMesh = (0, rx.d)(this.xX, this.targetedPosition, Ix), this.currBreakingStage = Ix) : ((0, Kx.j)(Jx), this.resetTargetedBloc … [truncated]
```

#### 1649. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12545` → after: `L12453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12453) · [Before (L12545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12545)

```diff
-   40183: (ss, Qs, fs) => {
+   40507: (xx, Hx, Ox) => {
```

#### 1650. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12549-L12566` → after: `L12457-L12474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12457-L12474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12457-L12474) · [Before (L12549-L12566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12549-L12566)

```diff
-     var Ts = fs(40222),
-       ws = fs(1303),
-       Ds = fs(40236),
-       Ks = fs(10707),
-       ls = fs(10664),
-       Fs = fs(192),
-       vs = fs(39484),
-       Us = fs(40189),
-       Hs = fs(39616),
-       as = fs(28),
-       Bs = fs(2438),
-       Os = fs(1461),
-       As = fs(40211),
-       Ms = fs(39626),
-       ys = fs(39611),
-       es = fs(40374),
- ... (2 more removed lines; see GitHub link above)
+     var rx = Ox(40540),
+       Kx = Ox(1399),
+       hx = Ox(40550),
+       cx = Ox(10818),
+       Jx = Ox(10785),
+       tx = Ox(212),
+       Sx = Ox(39850),
+       Dx = Ox(40513),
+       ox = Ox(39968),
+       ix = Ox(21),
+       Xx = Ox(2650),
+       Ix = Ox(1602),
+       jx = Ox(40532),
+       Nx = Ox(39983),
+       Ax = Ox(39964),
+       fx = Ox(40704),
+ ... (2 more added lines; see GitHub link above)
```

#### 1651. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12570` → after: `L12478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12478) · [Before (L12570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12570)

```diff
-         this.Ca = void 0, this.heldItemState = void 0, this.itemZoomer = void 0, this.bloxd = (0, Bs.e)(), this.pickActionHelper = void 0, this.typeObj = null, this.mfs = !0, this._doneFirstMeshSetup = !1, this._modelLoadedSub = null, this._newBloxdSub = null, this.thirdPersonThi … [truncated]
+         this.xX = void 0, this.heldItemState = void 0, this.itemZoomer = void 0, this.bloxd = (0, Xx.b)(), this.pickActionHelper = void 0, this.typeObj = null, this.EOx = !0, this._doneFirstMeshSetup = !1, this._modelLoadedSub = null, this._newBloxdSub = null, this.thirdPersonThi … [truncated]
```

#### 1652. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12575` → after: `L12483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12483) · [Before (L12575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12575)

```diff
-         this.Ca.Zfs(!0), this.typeObj = ss, this.enchantmentTier = Qs
+         this.xX.dOx(!0), this.typeObj = xx, this.enchantmentTier = Hx
```

#### 1653. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12577` → after: `L12485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12485) · [Before (L12577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12577)

```diff
-       rHs() {
+       uox() {
```

#### 1654. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12580` → after: `L12488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12488) · [Before (L12580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12580)

```diff
-       uHs() {}
+       dox() {}
```

#### 1655. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12588` → after: `L12496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12496) · [Before (L12588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12588)

```diff
-         return void 0 !== this.heldItemState.replayUseFirstPersonMesh ? this.heldItemState.replayUseFirstPersonMesh : this.heldItemState.tV === this.Ca.qm && this.Ca.camera.Y_ <= 1 && !Hs.c.isCameraDetachedFromPlayer(this.Ca)
+         return void 0 !== this.heldItemState.replayUseFirstPersonMesh ? this.heldItemState.replayUseFirstPersonMesh : this.heldItemState.zV === this.xX.sL && this.xX.camera.e_ <= 1 && !ox.e.isCameraDetachedFromPlayer(this.xX)
```

#### 1656. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12591` → after: `L12499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12499) · [Before (L12591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12591)

```diff
-         return this.isFirstPersonLocalPlayer() || this.heldItemState.tV === this.Ca.qm && Hs.c.isCameraDetachedFromPlayer(this.Ca)
+         return this.isFirstPersonLocalPlayer() || this.heldItemState.zV === this.xX.sL && ox.e.isCameraDetachedFromPlayer(this.xX)
```

#### 1657. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12593-L12594` → after: `L12501-L12502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12501-L12502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12501-L12502) · [Before (L12593-L12594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12593-L12594)

```diff
-       Yws() {
-         return Gs.clearSecondaryDownFireTimeout(), this.Ca.YC.GTs(this.heldItemState.tV).setArmsAreSwinging(), {
+       EKx() {
+         return zx.clearSecondaryDownFireTimeout(), this.xX.kF.Prx(this.heldItemState.zV).setArmsAreSwinging(), {
```

#### 1658. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12602` → after: `L12510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12510) · [Before (L12602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12602)

```diff
-       Vws() {
+       nKx() {
```

#### 1659. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12608` → after: `L12516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12516) · [Before (L12608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12608)

```diff
-       pHs() {
+       Mox() {
```

#### 1660. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12614` → after: `L12522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12522) · [Before (L12614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12614)

```diff
-               this.IHs().once || Qs()
+               this.Gox().once || Hx()
```

#### 1661. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12618` → after: `L12526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12526) · [Before (L12618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12618)

```diff
-         const fs = this.IHs();
+         const Ox = this.Gox();
```

#### 1662. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12621` → after: `L12529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12529) · [Before (L12621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12621)

```diff
-       IHs() {
+       Gox() {
```

#### 1663. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12624` → after: `L12532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12532) · [Before (L12624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12624)

```diff
-       mws() {
+       sKx() {
```

#### 1664. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12633-L12635` → after: `L12541-L12543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12541-L12543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12541-L12543) · [Before (L12633-L12635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12633-L12635)

```diff
-           Ca: fs
-         } = this, Ds = fs.aG.canUseDevCreativeItems, Ks = null === (Qs = this.bloxd.getItemStat(fs.qm, ss, "showInCreativeInven")) || void 0 === Qs || Qs;
-         return !(0, Ts.h)(ss, (0, ws.P)((0, Os.e)().lobbyName), Ks, Ds)
+           xX: Ox
+         } = this, hx = Ox.rY.canUseDevCreativeItems, cx = null === (Hx = this.bloxd.getItemStat(Ox.sL, xx, "showInCreativeInven")) || void 0 === Hx || Hx;
+         return !(0, rx.e)(xx, (0, Kx.I)((0, Ix.c)().lobbyName), cx, hx)
```

#### 1665. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12637` → after: `L12545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12545) · [Before (L12637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12637)

```diff
-       mHs() {
+       sox() {
```

#### 1666. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12640` → after: `L12548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12548) · [Before (L12640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12640)

```diff
-           Ca: ss
+           xX: xx
```

#### 1667. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12642-L12645` → after: `L12550-L12553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12550-L12553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12550-L12553) · [Before (L12642-L12645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12642-L12645)

```diff
-         if (ss.aG.creative && ss.aG.canPickBlocks && ss.YC.qfs(ss.qm, "inventory") && null !== ss.Cfs) {
-           const fs = ss.Cfs.nss,
-             ws = (0, Ds.j)(fs) ? Ks.p : this.bloxd.getMetaInfo(fs).rootName,
-             ls = Ts.e.indexOf(ws);
+         if (xx.rY.creative && xx.rY.canPickBlocks && xx.kF.pOx(xx.sL, "inventory") && null !== xx.WOx) {
+           const Ox = xx.WOx.zxx,
+             Kx = (0, hx.f)(Ox) ? cx.n : this.bloxd.getMetaInfo(Ox).rootName,
+             Jx = rx.c.indexOf(Kx);
```

#### 1668. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12647` → after: `L12555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12555) · [Before (L12647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12647)

```diff
-             const fs = ss.YC.kTs(ss.qm),
+             const Ox = xx.kF.Yrx(xx.sL),
```

#### 1669. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12649` → after: `L12557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12557) · [Before (L12649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12649)

```diff
-               Ds = this.Ca.YC.jTs(this.Ca.qm);
+               hx = this.xX.kF.zrx(this.xX.sL);
```

#### 1670. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12654` → after: `L12562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12562) · [Before (L12654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12654)

```diff
-               if ((null === (Qs = Ks[ss]) || void 0 === Qs ? void 0 : Qs.name) === ws) return as.k.oU("setSelectedInventorySlotI", ss, !0), !0
+               if ((null === (Hx = cx[xx]) || void 0 === Hx ? void 0 : Hx.name) === Kx) return ix.j.ao("setSelectedInventorySlotI", xx, !0), !0
```

#### 1671. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12656` → after: `L12564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12564) · [Before (L12656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12656)

```diff
-             return As.d.swapPosClient(fs, fs.playerInventory.getSelectedSlotIndex(), Ts), !0
+             return jx.e.swapPosClient(Ox, Ox.playerInventory.getSelectedSlotIndex(), rx), !0
```

#### 1672. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12665` → after: `L12573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12573) · [Before (L12665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12665)

```diff
-       gws() {
+       RKx() {
```

#### 1673. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12667` → after: `L12575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12575) · [Before (L12667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12667)

```diff
-         return this.Ca.YC.GTs(this.heldItemState.tV).setArmsAreSwinging(), ss
+         return this.xX.kF.Prx(this.heldItemState.zV).setArmsAreSwinging(), xx
```

#### 1674. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12670-L12671` → after: `L12578-L12579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12578-L12579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12578-L12579) · [Before (L12670-L12671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12670-L12671)

```diff
-         const ss = this.pws();
-         return ss.tookAction && this.Ca.YC.GTs(this.heldItemState.tV).setArmsAreSwinging(), ss
+         const xx = this.MKx();
+         return xx.tookAction && this.xX.kF.Prx(this.heldItemState.zV).setArmsAreSwinging(), xx
```

#### 1675. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12674-L12675` → after: `L12582-L12583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12582-L12583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12582-L12583) · [Before (L12674-L12675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12674-L12675)

```diff
-         const ss = this.Ca.YC.jTs(this.Ca.qm);
-         if (!ss || !this.Ca.aG.canAltAction) return {
+         const xx = this.xX.kF.zrx(this.xX.sL);
+         if (!xx || !this.xX.rY.canAltAction) return {
```

#### 1676. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12679-L12680` → after: `L12587-L12588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12587-L12588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12587-L12588) · [Before (L12679-L12680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12679-L12680)

```diff
-         const Qs = this.Ca.Cfs;
-         if ("preventAction" === this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.Ca.qm, null === Qs || void 0 === Qs ? void 0 : Qs.position[0], null === Qs || void 0 === Qs ? void 0 : Qs.position[1], null === Qs || void 0 === Qs ? void 0 : Qs.position[2], Qs … [truncated]
+         const Hx = this.xX.WOx;
+         if ("preventAction" === this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.xX.sL, null === Hx || void 0 === Hx ? void 0 : Hx.position[0], null === Hx || void 0 === Hx ? void 0 : Hx.position[1], null === Hx || void 0 === Hx ? void 0 : Hx.position[2], Hx … [truncated]
```

#### 1677. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12684-L12685` → after: `L12592-L12593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12592-L12593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12592-L12593) · [Before (L12684-L12685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12684-L12685)

```diff
-         const fs = new Us.e(this, null, null, null, null, ss.selectedItem).performGliderBoost();
-         return fs.tookAction && this.Ca.YC.GTs(this.heldItemState.tV).setArmsAreSwinging(), fs
+         const Ox = new Dx.c(this, null, null, null, null, xx.selectedItem).performGliderBoost();
+         return Ox.tookAction && this.xX.kF.Prx(this.heldItemState.zV).setArmsAreSwinging(), Ox
```

#### 1678. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12689-L12690` → after: `L12597-L12598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12597-L12598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12597-L12598) · [Before (L12689-L12690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12689-L12690)

```diff
-         if (!this.Ca.Cfs) return !1;
-         const Qs = this.Ca.Cfs.nss;
+         if (!this.xX.WOx) return !1;
+         const Hx = this.xX.WOx.zxx;
```

#### 1679. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12693` → after: `L12601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12601) · [Before (L12693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12693)

```diff
-       pws() {
+       MKx() {
```

#### 1680. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12695-L12696` → after: `L12603-L12604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12603-L12604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12603-L12604) · [Before (L12695-L12696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12695-L12696)

```diff
-         const Ts = this.Ca.YC.jTs(this.Ca.qm);
-         if (!Ts || !this.Ca.aG.canAltAction) return {
+         const rx = this.xX.kF.zrx(this.xX.sL);
+         if (!rx || !this.xX.rY.canAltAction) return {
```

#### 1681. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12700` → after: `L12608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12608) · [Before (L12700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12700)

```diff
-         if (Ts.opWrapper.vs) return as.k.oU("toggleMenu", "inventory"), {
+         if (rx.opWrapper.ox) return ix.j.ao("toggleMenu", "inventory"), {
```

#### 1682. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12706` → after: `L12614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12614) · [Before (L12706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12706)

```diff
-         if ((0, Ns.d)(null === ws || void 0 === ws ? void 0 : ws.typeObj.type) && this.Ca.YC.GTs(this.heldItemState.tV).crouching) return {
+         if ((0, ax.e)(null === Kx || void 0 === Kx ? void 0 : Kx.typeObj.type) && this.xX.kF.Prx(this.heldItemState.zV).crouching) return {
```

#### 1683. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12710` → after: `L12618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12618) · [Before (L12710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12710)

```diff
-         const Ds = null !== (ss = this.Ca.Efs) && void 0 !== ss ? ss : this.Ca.camera.W8(),
+         const hx = null !== (xx = this.xX.UOx) && void 0 !== xx ? xx : this.xX.camera.Z5(),
```

#### 1684. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12715` → after: `L12623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12623) · [Before (L12715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12715)

```diff
-             mY: Bs,
+             WC: Xx,
```

#### 1685. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12718-L12721` → after: `L12626-L12629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12626-L12629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12626-L12629) · [Before (L12718-L12721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12718-L12721)

```diff
-           As = null === (Qs = this.Ca.Cfs) || void 0 === Qs ? void 0 : Qs.nss,
-           Ms = null === (fs = this.Ca.Cfs) || void 0 === fs ? void 0 : fs.position,
-           ys = null !== Ks && void 0 !== Ks ? Ks : null,
-           es = this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.Ca.qm, null === Ms || void 0 === Ms ? void 0 : Ms[0], null === Ms || void 0 === Ms ? void 0 : Ms[1], null === Ms || void 0 === Ms ? void 0 : Ms[2], As ? (0, ls.g)(As) : "Air", ys);
+           jx = null === (Hx = this.xX.WOx) || void 0 === Hx ? void 0 : Hx.zxx,
+           Nx = null === (Ox = this.xX.WOx) || void 0 === Ox ? void 0 : Ox.position,
+           Ax = null !== cx && void 0 !== cx ? cx : null,
+           fx = this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.xX.sL, null === Nx || void 0 === Nx ? void 0 : Nx[0], null === Nx || void 0 === Nx ? void 0 : Nx[1], null === Nx || void 0 === Nx ? void 0 : Nx[2], jx ? (0, Jx.f)(jx) : "Air", Ax);
```

#### 1686. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12727` → after: `L12635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12635) · [Before (L12727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12727)

```diff
-           cs = new Us.e(this, ys, vs, Ms, As, ws).performAltAction(!ns);
+           Px = new Dx.c(this, Ax, Sx, Nx, jx, Kx).performAltAction(!Tx);
```

#### 1687. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12733` → after: `L12641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12641) · [Before (L12733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12733)

```diff
-       Ews() {
+       eKx() {
```

#### 1688. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12742` → after: `L12650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12650) · [Before (L12742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12742)

```diff
-         Qs <= 1.2 && ss > 1.2 ? (this.Ca.camera.b_ = 0, this.Ca.camera.Y_ = 0, this.itemZoomer.forceXyOffsetToZero(), this.rHs()) : 0 === Qs && (this.itemZoomer.forceXyOffsetToZero(), this.rHs()), Qs > .001 && ss < .001 && (this.Ca.camera.b_ = 1.2, this.rHs())
+         Hx <= 1.2 && xx > 1.2 ? (this.xX.camera.p_ = 0, this.xX.camera.e_ = 0, this.itemZoomer.forceXyOffsetToZero(), this.uox()) : 0 === Hx && (this.itemZoomer.forceXyOffsetToZero(), this.uox()), Hx > .001 && xx < .001 && (this.xX.camera.p_ = 1.2, this.uox())
```

#### 1689. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12758` → after: `L12666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12666) · [Before (L12758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12758)

```diff
-         as.k.unsubscribe(this._modelLoadedSub), this.heldItemState.tV === this.Ca.qm && Gs.clearSecondaryDownFireTimeout(), this._doneFirstMeshSetup = void 0 !== this.Ca.YC.MTs(this.heldItemState.tV)
+         ix.j.unsubscribe(this._modelLoadedSub), this.heldItemState.zV === this.xX.sL && zx.clearSecondaryDownFireTimeout(), this._doneFirstMeshSetup = void 0 !== this.xX.kF.Irx(this.heldItemState.zV)
```

#### 1690. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12761` → after: `L12669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12669) · [Before (L12761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12761)

```diff
-         as.k.unsubscribe(this._newBloxdSub)
+         ix.j.unsubscribe(this._newBloxdSub)
```

#### 1691. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12764` → after: `L12672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12672) · [Before (L12764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12764)

```diff
-         if (this.uHs(), this._doneFirstMeshSetup) return;
+         if (this.dox(), this._doneFirstMeshSetup) return;
```

#### 1692. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12766-L12768` → after: `L12674-L12676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12674-L12676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12674-L12676) · [Before (L12766-L12768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12766-L12768)

```diff
-         const ss = this.heldItemState.tV;
-         this.Ca.YC.MTs(ss) || (this._modelLoadedSub = as.k.subscribe(`lifeformSetupFinished|${ss}`, (() => {
-           this.uHs()
+         const xx = this.heldItemState.zV;
+         this.xX.kF.Irx(xx) || (this._modelLoadedSub = ix.j.subscribe(`lifeformSetupFinished|${xx}`, (() => {
+           this.dox()
```

#### 1693. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12779` → after: `L12687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12687) · [Before (L12779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12779)

```diff
-         return null === ss || this.Ca.jH.KV.has(ss) ? ss : (this.thirdPersonThinObjectId = null, null)
+         return null === xx || this.xX.yo.rV.has(xx) ? xx : (this.thirdPersonThinObjectId = null, null)
```

#### 1694. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12783-L12786` → after: `L12691-L12694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12691-L12694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12691-L12694) · [Before (L12783-L12786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12783-L12786)

```diff
-           cH: Qs
-         } = this.thirdPersonPose, fs = Qs.x * this.heldPoseScaleY() * Qs.z < 0, Ts = ss.thinInstMgr.getNodeWorldMatrix(ss.lV, ss.nodeIndex).determinant() < 0, ws = (0, Ms.f)(fs, Ts);
-         if (this.thirdPersonFlippedWinding === ws && this.thirdPersonAttachedToId === ss.lV && this.thirdPersonAttachedToNode === ss.nodeIndex && (null === this.thirdPersonThinObjectId || null !== this.liveThirdPersonThinObjectId())) return void this.applyThirdPersonPose();
-         this.releaseThirdPersonThinObject(), this.thirdPersonFlippedWinding = ws, this.thirdPersonAttachedToId = ss.lV, this.thirdPersonAttachedToNode = ss.nodeIndex;
+           Co: Hx
+         } = this.thirdPersonPose, Ox = Hx.x * this.heldPoseScaleY() * Hx.z < 0, rx = xx.thinInstMgr.getNodeWorldMatrix(xx.KV, xx.nodeIndex).determinant() < 0, Kx = (0, Nx.h)(Ox, rx);
+         if (this.thirdPersonFlippedWinding === Kx && this.thirdPersonAttachedToId === xx.KV && this.thirdPersonAttachedToNode === xx.nodeIndex && (null === this.thirdPersonThinObjectId || null !== this.liveThirdPersonThinObjectId())) return void this.applyThirdPersonPose();
+         this.releaseThirdPersonThinObject(), this.thirdPersonFlippedWinding = Kx, this.thirdPersonAttachedToId = xx.KV, this.thirdPersonAttachedToNode = xx.nodeIndex;
```

#### 1695. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12789` → after: `L12697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12697) · [Before (L12789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12789)

```diff
-           Vl: !0,
+           UJ: !0,
```

#### 1696. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12792-L12793` → after: `L12700-L12701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12700-L12701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12700-L12701) · [Before (L12792-L12793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12792-L12793)

```diff
-           const fs = this.Ca.jH.KV;
-           Ds === this.thirdPersonRequestId && fs.has(ss.lV) ? (this.thirdPersonThinObjectId = Qs, fs.attachThinObject(Qs, ss.lV, ss.nodeIndex), fs.set(Qs, "aOpacity", (0, ys.holderAttachmentOpacity)(this.Ca, this.heldItemState.tV)), (0, ys.invalidateAttachmentProximityFade)(this. … [truncated]
+           const Ox = this.xX.yo.rV;
+           hx === this.thirdPersonRequestId && Ox.has(xx.KV) ? (this.thirdPersonThinObjectId = Hx, Ox.attachThinObject(Hx, xx.KV, xx.nodeIndex), Ox.set(Hx, "aOpacity", (0, Ax.holderAttachmentOpacity)(this.xX, this.heldItemState.zV)), (0, Ax.invalidateAttachmentProximityFade)(this. … [truncated]
```

#### 1697. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12797` → after: `L12705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12705) · [Before (L12797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12797)

```diff
-         return Ms.e * this.thirdPersonPose.cH.y
+         return Nx.d * this.thirdPersonPose.Co.y
```

#### 1698. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12803` → after: `L12711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12711) · [Before (L12803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12803)

```diff
-         const Qs = this.Ca.jH.KV,
+         const Hx = this.xX.yo.rV,
```

#### 1699. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12807` → after: `L12715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12715) · [Before (L12807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12807)

```diff
-             cH: ws,
+             Co: Kx,
```

#### 1700. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12816` → after: `L12724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12724) · [Before (L12816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12816)

```diff
-           } = (0, es.e)(fs, Ks ? Ds : Ts, ls, this.typeObj.heldModelOffsetY());
+           } = (0, fx.c)(Ox, cx ? hx : rx, Jx, this.typeObj.heldModelOffsetY());
```

#### 1701. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12822` → after: `L12730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12730) · [Before (L12822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12822)

```diff
-         null !== ss && (this.Ca.jH.KV.delete(ss), this.thirdPersonThinObjectId = null)
+         null !== xx && (this.xX.yo.rV.delete(xx), this.thirdPersonThinObjectId = null)
```

#### 1702. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12826` → after: `L12734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12734) · [Before (L12826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12826)

```diff
-           Ca: ss,
+           xX: xx,
```

#### 1703. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12829-L12831` → after: `L12737-L12739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12737-L12739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12737-L12739) · [Before (L12829-L12831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12829-L12831)

```diff
-         if (!ss.YC.qfs(Qs.tV, "humanoidMesh")) return null;
-         const fs = ss.YC.RTs(Qs.tV),
-           Ts = ss.jH.KV,
+         if (!xx.kF.pOx(Hx.zV, "humanoidMesh")) return null;
+         const Ox = xx.kF.Brx(Hx.zV),
+           rx = xx.yo.rV,
```

#### 1704. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12833` → after: `L12741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12741) · [Before (L12833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12833)

```diff
-             lV: ws
+             KV: Kx
```

#### 1705. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12840` → after: `L12748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12748) · [Before (L12840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12840)

```diff
-           lV: ws,
+           KV: Kx,
```

#### 1706. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12849` → after: `L12757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12757) · [Before (L12849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12849)

```diff
-           lV: ss.lV,
+           KV: xx.KV,
```

#### 1707. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12854` → after: `L12762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12762) · [Before (L12854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12854)

```diff
-           Ca: Qs,
+           xX: Hx,
```

#### 1708. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12857-L12859` → after: `L12765-L12767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12765-L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12765-L12767) · [Before (L12857-L12859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12857-L12859)

```diff
-         if (!Qs.YC.qfs(fs.tV, "fourLeggedMesh")) return null;
-         const Ts = Qs.YC.PTs(fs.tV),
-           ws = Qs.jH.KV,
+         if (!Hx.kF.pOx(Ox.zV, "fourLeggedMesh")) return null;
+         const rx = Hx.kF.Zrx(Ox.zV),
+           Kx = Hx.yo.rV,
```

#### 1709. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12861` → after: `L12769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12769) · [Before (L12861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12861)

```diff
-             lV: Ds
+             KV: hx
```

#### 1710. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12868` → after: `L12776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12776) · [Before (L12868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12868)

```diff
-           lV: Ds,
+           KV: hx,
```

#### 1711. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12874` → after: `L12782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12782) · [Before (L12874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12874)

```diff
-         if (!this.Ca.jH.rA) return;
+         if (!this.xX.yo.cN) return;
```

#### 1712. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12876` → after: `L12784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12784) · [Before (L12876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12876)

```diff
-         if (null !== ss) return void this.Ca.jH.KV.set(ss, "aLightLevels", this.heldItemLightLevels());
+         if (null !== xx) return void this.xX.yo.rV.set(xx, "aLightLevels", this.heldItemLightLevels());
```

#### 1713. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12879-L12881` → after: `L12787-L12789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12787-L12789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12787-L12789) · [Before (L12879-L12881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12879-L12881)

```diff
-         if (this.lightTargetsForMesh !== Qs && (this.lightTargetsForMesh = Qs, this.Gvs = [], this.lightTargetsBuilt = !1), !this.lightTargetsBuilt) {
-           const ss = (0, vs.h)(Qs);
-           for (const Qs of ss) Qs.YV && "aLightLevels" in Qs.YV && this.Gvs.push(Qs);
+         if (this.lightTargetsForMesh !== Hx && (this.lightTargetsForMesh = Hx, this.ISx = [], this.lightTargetsBuilt = !1), !this.lightTargetsBuilt) {
+           const xx = (0, Sx.j)(Hx);
+           for (const Hx of xx) Hx.yV && "aLightLevels" in Hx.yV && this.ISx.push(Hx);
```

#### 1714. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12884` → after: `L12792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12792) · [Before (L12884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12884)

```diff
-         if (0 === this.Gvs.length) return;
+         if (0 === this.ISx.length) return;
```

#### 1715. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12886` → after: `L12794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12794) · [Before (L12886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12886)

```diff
-         for (const Ts of this.Gvs)(0, vs.p)(Ts, fs)
+         for (const rx of this.ISx)(0, Sx.p)(rx, Ox)
```

#### 1716. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12889` → after: `L12797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12797) · [Before (L12889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12889)

```diff
-         return this.Ca.YC.mTs(this.heldItemState.tV)._lightLevels
+         return this.xX.kF.erx(this.heldItemState.zV)._lightLevels
```

#### 1717. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12893` → after: `L12801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12801) · [Before (L12893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12893)

```diff
-   40382: (ss, Qs, fs) => {
+   40707: (xx, Hx, Ox) => {
```

#### 1718. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12895` → after: `L12803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12803) · [Before (L12895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12895)

```diff
-       d: () => Os,
+       c: () => Ix,
```

#### 1719. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12897-L12898` → after: `L12805-L12806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12805-L12806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12805-L12806) · [Before (L12897-L12898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12897-L12898)

```diff
-       k: () => Bs,
-       o: () => Ks
+       j: () => Xx,
+       l: () => cx
```

#### 1720. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12900-L12902` → after: `L12808-L12810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12808-L12810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12808-L12810) · [Before (L12900-L12902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12900-L12902)

```diff
-     var Ts = fs(39044),
-       ws = fs(39501),
-       Ds = fs(5520);
+     var rx = Ox(39424),
+       Kx = Ox(39866),
+       hx = Ox(5570);
```

#### 1721. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12906-L12908` → after: `L12814-L12816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12814-L12816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12814-L12816) · [Before (L12906-L12908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12906-L12908)

```diff
-         position: new Ts.rO,
-         rotation: new Ts.rO,
-         cH: new Ts.rO,
+         position: new rx.hj,
+         rotation: new rx.hj,
+         Co: new rx.hj,
```

#### 1722. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12913-L12915` → after: `L12821-L12823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12821-L12823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12821-L12823) · [Before (L12913-L12915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12913-L12915)

```diff
-     const ls = new Ts.rO(-.18, -.66, .48),
-       Fs = new Ts.rO(.4, 1.25, Math.PI + .9),
-       vs = new Ts.rO(-.12, .12, .12),
+     const Jx = new rx.hj(-.18, -.66, .48),
+       tx = new rx.hj(.4, 1.25, Math.PI + .9),
+       Sx = new rx.hj(-.12, .12, .12),
```

#### 1723. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12918` → after: `L12826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12826) · [Before (L12918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12918)

```diff
-       as = Ts.Matrix.Identity();
+       ix = rx.Matrix.Identity();
```

#### 1724. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12921` → after: `L12829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12829) · [Before (L12921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12921)

```diff
-       return Ts.Matrix.RotationYawPitchRollToRef(ss.y, ss.x, ss.z, Us), Ts.Matrix.RotationYawPitchRollToRef(Qs[1], Qs[0], Qs[2], Hs), ws.d.matMulToRef(Hs, Us, as), Ts.Quaternion.FromRotationMatrixToRef(as, fs)
+       return rx.Matrix.RotationYawPitchRollToRef(xx.y, xx.x, xx.z, Dx), rx.Matrix.RotationYawPitchRollToRef(Hx[1], Hx[0], Hx[2], ox), Kx.b.matMulToRef(ox, Dx, ix), rx.Quaternion.FromRotationMatrixToRef(ix, Ox)
```

#### 1725. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12933` → after: `L12841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12841) · [Before (L12933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12933)

```diff
-         cH: Ks
+         Co: cx
```

#### 1726. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12935-L12937` → after: `L12843-L12845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12843-L12845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12843-L12845) · [Before (L12935-L12937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12935-L12937)

```diff
-       if (fs.usesQuaternion = !1, "Gun" === ss.type) return Ts.RJ(ls), ws.RJ(Fs), void Ks.RJ(vs);
-       const [Us, Hs, as] = null !== Qs && void 0 !== Qs ? Qs : [0, 0, 0], Bs = (0, Ds.c)(ss.type), As = Bs ? 2.25 : 1.35, Ms = Bs ? 0 : .08;
-       if ("TwoDTool" === ss.type || ss.holdAsAiming) Ts.WQs(Us, -.48 + Hs, .24 + as + Ms), Ks.WQs(.19 * As, -.19 * As, .19 * As), ss.holdAsAiming ? ws.WQs(.4 + Math.PI, 1.25, Math.PI / 2) : ws.WQs(Math.PI, Math.PI / 2, .35 * Math.PI);
+       if (Ox.usesQuaternion = !1, "Gun" === xx.type) return rx.xR(Jx), Kx.xR(tx), void cx.xR(Sx);
+       const [Dx, ox, ix] = null !== Hx && void 0 !== Hx ? Hx : [0, 0, 0], Xx = (0, hx.c)(xx.type), jx = Xx ? 2.25 : 1.35, Nx = Xx ? 0 : .08;
+       if ("TwoDTool" === xx.type || xx.holdAsAiming) rx.BHx(Dx, -.48 + ox, .24 + ix + Nx), cx.BHx(.19 * jx, -.19 * jx, .19 * jx), xx.holdAsAiming ? Kx.BHx(.4 + Math.PI, 1.25, Math.PI / 2) : Kx.BHx(Math.PI, Math.PI / 2, .35 * Math.PI);
```

#### 1727. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12939` → after: `L12847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12847) · [Before (L12939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12939)

```diff
-         Ts.WQs(Us, -.72 + Hs, .18 + as + Ms);
+         rx.BHx(Dx, -.72 + ox, .18 + ix + Nx);
```

#### 1728. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12941` → after: `L12849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12849) · [Before (L12941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12941)

```diff
-         Ks.WQs(ss, ss, ss), ws.WQs(Bs ? 0 : Math.PI, Math.PI / 2, -Math.PI / 2)
+         cx.BHx(xx, xx, xx), Kx.BHx(Xx ? 0 : Math.PI, Math.PI / 2, -Math.PI / 2)
```

#### 1729. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12946` → after: `L12854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12854) · [Before (L12946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12946)

```diff
-   40374: (ss, Qs, fs) => {
+   40704: (xx, Hx, Ox) => {
```

#### 1730. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12948` → after: `L12856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12856) · [Before (L12948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12948)

```diff
-       e: () => Ks
+       c: () => cx
```

#### 1731. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12950` → after: `L12858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12858) · [Before (L12950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12950)

```diff
-     var Ts = fs(39044);
+     var rx = Ox(39424);
```

#### 1732. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12952` → after: `L12860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12860) · [Before (L12952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12952)

```diff
-       Ds = new Ts.rO;
+       hx = new rx.hj;
```

#### 1733. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12956` → after: `L12864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12864) · [Before (L12956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12956)

```diff
-       const ls = Qs instanceof Ts.Quaternion ? Qs : Ts.Quaternion.RotationYawPitchRollToRef(Qs.y, Qs.x, Qs.z, ws);
+       const Jx = Hx instanceof rx.Quaternion ? Hx : rx.Quaternion.RotationYawPitchRollToRef(Hx.y, Hx.x, Hx.z, Kx);
```

#### 1734. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12960` → after: `L12868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12868) · [Before (L12960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12960)

```diff
-   39036: (ss, Qs, fs) => {
+   39413: (xx, Hx, Ox) => {
```

#### 1735. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12970-L12974` → after: `L12878-L12882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12878-L12882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12878-L12882) · [Before (L12970-L12974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12970-L12974)

```diff
-     var Ts = fs(39038),
-       ws = fs(2438),
-       Ds = fs(641),
-       Ks = fs(1303),
-       ls = fs(28);
+     var rx = Ox(39417),
+       Kx = Ox(2650),
+       hx = Ox(730),
+       cx = Ox(1399),
+       Jx = Ox(21);
```

#### 1736. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12989` → after: `L12897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12897) · [Before (L12989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12989)

```diff
-         if (null !== ws.lV)
+         if (null !== Kx.KV)
```

#### 1737. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L12998` → after: `L12906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12906) · [Before (L12998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L12998)

```diff
-         if (null === ws.lV || null === (Ts = ws.hideOnArmourPartsEquip) || void 0 === Ts || !Ts.length) continue;
+         if (null === Kx.KV || null === (rx = Kx.hideOnArmourPartsEquip) || void 0 === rx || !rx.length) continue;
```

#### 1738. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13000` → after: `L12908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12908) · [Before (L13000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13000)

```diff
-         ss.setVisibility(ws.lV, !Ds)
+         xx.setVisibility(Kx.KV, !hx)
```

#### 1739. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13003-L13009` → after: `L12911-L12917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12911-L12917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12911-L12917) · [Before (L13003-L13009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13003-L13009)

```diff
-     var Hs = fs(39484),
-       as = fs(351),
-       Bs = fs(39133),
-       Os = fs(39279),
-       As = fs(39539),
-       Ms = fs(39604),
-       ys = fs(39611);
+     var ox = Ox(39850),
+       ix = Ox(409),
+       Xx = Ox(39515),
+       Ix = Ox(39669),
+       jx = Ox(39892),
+       Nx = Ox(39962),
+       Ax = Ox(39964);
```

#### 1740. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13014` → after: `L12922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12922) · [Before (L13014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13014)

```diff
-         this.attachments = [], this.animatedAttachments = [], this.zIndexSub = void 0, this.personFullBody = !1, this.tV = void 0
+         this.attachments = [], this.animatedAttachments = [], this.zIndexSub = void 0, this.personFullBody = !1, this.zV = void 0
```

#### 1741. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13022` → after: `L12930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12930) · [Before (L13022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13022)

```diff
-       } = Ts, ls = (0, Os.h)(Ds, Ks);
+       } = rx, Jx = (0, Ix.g)(hx, cx);
```

#### 1742. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13024-L13025` → after: `L12932-L12933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12932-L12933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12932-L12933) · [Before (L13024-L13025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13024-L13025)

```diff
-       const Fs = (0, Bs.h)(Ds, Ks);
-       es.has(Fs) || (es.add(Fs), (0, Os.d)(ss, Ds, Ks, {
+       const tx = (0, Xx.m)(hx, cx);
+       fx.has(tx) || (fx.add(tx), (0, Ix.e)(xx, hx, cx, {
```

#### 1743. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13030-L13032` → after: `L12938-L12940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12938-L12940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12938-L12940) · [Before (L13030-L13032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13030-L13032)

```diff
-           const Ts = (0, ws.h)(),
-             Ds = Ts.jH.KV,
-             Ks = Ts.YC.hV(Ts.YC.names.meshAttachments);
+           const rx = (0, Kx.f)(),
+             hx = rx.yo.rV,
+             cx = rx.kF.XV(rx.kF.names.meshAttachments);
```

#### 1744. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13035` → after: `L12943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12943) · [Before (L13035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13035)

```diff
-             const Ks = null !== (ls = null === (Fs = Ts.YC.MTs(ws.tV)) || void 0 === Fs ? void 0 : Fs.lV) && void 0 !== ls ? ls : null;
+             const cx = null !== (Jx = null === (tx = rx.kF.Irx(Kx.zV)) || void 0 === tx ? void 0 : tx.KV) && void 0 !== Jx ? Jx : null;
```

#### 1745. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13037` → after: `L12945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12945) · [Before (L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13037)

```diff
-               for (const Ts of ws.attachments) Ts.modelGlb === Qs && Ts.texture === fs && null === Ts.lV && Gs(ws, Ks, ss, Ts);
+               for (const rx of Kx.attachments) rx.modelGlb === Hx && rx.texture === Ox && null === rx.KV && zx(Kx, cx, xx, rx);
```

#### 1746. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13039` → after: `L12947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12947) · [Before (L13039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13039)

```diff
-             } else console.error(`Loaded ${(0,Bs.h)(Qs,fs)} but theres no thinObjectId ${Ks} for parent entity ${ws.tV}`)
+             } else console.error(`Loaded ${(0,Xx.m)(Hx,Ox)} but theres no thinObjectId ${cx} for parent entity ${Kx.zV}`)
```

#### 1747. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13043` → after: `L12951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12951) · [Before (L13043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13043)

```diff
-         console.error(`Failed to load ${Ds}:`, ss.stack)
+         console.error(`Failed to load ${hx}:`, xx.stack)
```

#### 1748. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13049-L13051` → after: `L12957-L12959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12957-L12959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12957-L12959) · [Before (L13049-L13051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13049-L13051)

```diff
-       const ls = (0, ws.h)(),
-         Fs = ls.jH.KV,
-         vs = `${(0,Bs.h)(Ts.modelGlb,Ts.texture)}|${Ts.modelNode}`;
+       const Jx = (0, Kx.f)(),
+         tx = Jx.yo.rV,
+         Sx = `${(0,Xx.m)(rx.modelGlb,rx.texture)}|${rx.modelNode}`;
```

#### 1749. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13054` → after: `L12962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12962) · [Before (L13054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13054)

```diff
-         if (!ss) return void console.error(`Node ${Ts.modelNode} not found in container ${Ts.modelGlb}`);
+         if (!xx) return void console.error(`Node ${rx.modelNode} not found in container ${rx.modelGlb}`);
```

#### 1750. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13056` → after: `L12964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12964) · [Before (L13056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13056)

```diff
-           gH: 4,
+           ji: 4,
```

#### 1751. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13065-L13066` → after: `L12973-L12974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12973-L12974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12973-L12974) · [Before (L13065-L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13065-L13066)

```diff
-         }), void 0 !== Ts.animation && (0, Bs.p)(fs), Fs.setPickableForType(vs, !0);
-         for (const Qs of [ss, ...ss.getChildMeshes()]) Qs.material && ls.jH.GV(Qs)
+         }), void 0 !== rx.animation && (0, Xx.t)(Ox), tx.setPickableForType(Sx, !0);
+         for (const Hx of [xx, ...xx.getChildMeshes()]) Hx.material && Jx.yo.oV(Hx)
```

#### 1752. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13072-L13075` → after: `L12980-L12983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12980-L12983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12980-L12983) · [Before (L13072-L13075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13072-L13075)

```diff
-       Fs.setEntityId(Us, es), Fs.setPickable(Us, ss.personFullBody && (0, Ms.f)(es)), Fs.set(Us, "aOpacity", (0, ys.holderAttachmentOpacity)(ls, es));
-       const Ns = ls.pM[ls.qm][es];
-       if (Fs.setRenderingGroupId(Us, null !== (Ds = null === Ns || void 0 === Ns ? void 0 : Ns.zIndex) && void 0 !== Ds ? Ds : 0), null !== Ns && void 0 !== Ns && Ns.overlayColour) {
-         const [ss, Qs, fs] = (0, as.Z)(Ns.overlayColour);
+       tx.setEntityId(Dx, fx), tx.setPickable(Dx, xx.personFullBody && (0, Nx.l)(fx)), tx.set(Dx, "aOpacity", (0, Ax.holderAttachmentOpacity)(Jx, fx));
+       const ax = Jx.OA[Jx.sL][fx];
+       if (tx.setRenderingGroupId(Dx, null !== (hx = null === ax || void 0 === ax ? void 0 : ax.zIndex) && void 0 !== hx ? hx : 0), null !== ax && void 0 !== ax && ax.overlayColour) {
+         const [xx, Hx, Ox] = (0, ix.U)(ax.overlayColour);
```

#### 1753. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13078-L13079` → after: `L12986-L12987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12986-L12987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12986-L12987) · [Before (L13078-L13079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13078-L13079)

```diff
-       const cs = ls.YC.mTs(es);
-       if (Fs.set(Us, "aLightLevels", null !== (Ks = null === cs || void 0 === cs ? void 0 : cs._lightLevels) && void 0 !== Ks ? Ks : Hs.c), Ts.overlayColour) {
+       const Px = Jx.kF.erx(fx);
+       if (tx.set(Dx, "aLightLevels", null !== (cx = null === Px || void 0 === Px ? void 0 : Px._lightLevels) && void 0 !== cx ? cx : ox.d), rx.overlayColour) {
```

#### 1754. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13083` → after: `L12991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12991) · [Before (L13083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13083)

```diff
-       if (Ts.lV = Us, void 0 !== Ts.animation) {
+       if (rx.KV = Dx, void 0 !== rx.animation) {
```

#### 1755. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13085` → after: `L12993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12993) · [Before (L13085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13085)

```diff
-         void 0 === Qs && (Qs = As.d.fromRests(Fs, vs, Ts.animation, (0, As.p)(Fs, Us)), ns.set(vs, Qs)), Ts.clipPose = Qs, null !== Qs && ss.animatedAttachments.push(Ts)
+         void 0 === Hx && (Hx = jx.e.fromRests(tx, Sx, rx.animation, (0, jx.m)(tx, Dx)), Tx.set(Sx, Hx)), rx.clipPose = Hx, null !== Hx && xx.animatedAttachments.push(rx)
```

#### 1756. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13090` → after: `L12998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R12998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L12998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L12998) · [Before (L13090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13090)

```diff
-       const Ts = ss.YC.getState(Qs, ss.YC.names.meshAttachments);
+       const rx = xx.kF.getState(Hx, xx.kF.names.meshAttachments);
```

#### 1757. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13092` → after: `L13000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13000) · [Before (L13092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13092)

```diff
-         for (const ws of Ts.attachments) null !== ws.lV && ss.jH.KV.setPickable(ws.lV, fs)
+         for (const Kx of rx.attachments) null !== Kx.KV && xx.yo.rV.setPickable(Kx.KV, Ox)
```

#### 1758. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13100-L13102` → after: `L13008-L13010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13008-L13010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13008-L13010) · [Before (L13100-L13102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13100-L13102)

```diff
-         zC: function(Qs, fs) {
-           fs.zIndexSub = ls.k.subscribe(`otherEntitySettingsClientifiedEId|${Qs}|zIndex`, (Qs => {
-             for (const Ts of fs.attachments) null !== Ts.lV && ss.jH.KV.setRenderingGroupId(Ts.lV, Qs)
+         lF: function(Hx, Ox) {
+           Ox.zIndexSub = Jx.j.subscribe(`otherEntitySettingsClientifiedEId|${Hx}|zIndex`, (Hx => {
+             for (const rx of Ox.attachments) null !== rx.KV && xx.yo.rV.setRenderingGroupId(rx.KV, Hx)
```

#### 1759. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13105-L13107` → after: `L13013-L13015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13013-L13015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13013-L13015) · [Before (L13105-L13107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13105-L13107)

```diff
-         Bx: function(Qs, fs) {
-           ls.k.unsubscribe(fs.zIndexSub);
-           const Ts = ss.jH.KV;
+         aU: function(Hx, Ox) {
+           Jx.j.unsubscribe(Ox.zIndexSub);
+           const rx = xx.yo.rV;
```

#### 1760. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13109-L13110` → after: `L13017-L13018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13017-L13018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13017-L13018) · [Before (L13109-L13110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13109-L13110)

```diff
-             if (null !== ss.lV && Ts.has(ss.lV)) try {
-               Ts.delete(ss.lV)
+             if (null !== xx.KV && rx.has(xx.KV)) try {
+               rx.delete(xx.KV)
```

#### 1761. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13112` → after: `L13020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13020) · [Before (L13112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13112)

```diff
-               console.error(`Failed to cleanup attachment ${ss.lV} of entity ${Qs}:`, ws.stack)
+               console.error(`Failed to cleanup attachment ${xx.KV} of entity ${Hx}:`, Kx.stack)
```

#### 1762. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13116` → after: `L13024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13024) · [Before (L13116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13116)

```diff
-         gC: function(Qs, fs) {
+         xG: function(Hx, Ox) {
```

#### 1763. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13120-L13121` → after: `L13028-L13029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13028-L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13028-L13029) · [Before (L13120-L13121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13120-L13121)

```diff
-             const Qs = null !== (ws = null === (Ds = ss.YC.MTs(Ks.tV)) || void 0 === Ds ? void 0 : Ds.lV) && void 0 !== ws ? ws : null;
-             null === Qs || (0, Ts.pausesOutOfView)(ss, Ks.tV, Qs) || Zs(ss, Ks)
+             const Hx = null !== (Kx = null === (hx = xx.kF.Irx(cx.zV)) || void 0 === hx ? void 0 : hx.KV) && void 0 !== Kx ? Kx : null;
+             null === Hx || (0, rx.pausesOutOfView)(xx, cx.zV, Hx) || ux(xx, cx)
```

#### 1764. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13128` → after: `L13036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13036) · [Before (L13128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13128)

```diff
-       const fs = ss.YC.getState(Qs, ss.YC.names.meshAttachments);
+       const Ox = xx.kF.getState(Hx, xx.kF.names.meshAttachments);
```

#### 1765. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13133-L13135` → after: `L13041-L13043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13041-L13043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13041-L13043) · [Before (L13133-L13135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13133-L13135)

```diff
-       const fs = ss.jH.KV,
-         Ts = ss.kp / 1e3;
-       for (const ws of Qs.animatedAttachments) ws.clipPose.write(fs, ws.lV, Ts)
+       const Ox = xx.yo.rV,
+         rx = xx.gR / 1e3;
+       for (const Kx of Hx.animatedAttachments) Kx.clipPose.write(Ox, Kx.KV, rx)
```

#### 1766. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13139` → after: `L13047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13047) · [Before (L13139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13139)

```diff
-       const Ts = ss.YC.getState(Qs, ss.YC.names.meshAttachments);
+       const rx = xx.kF.getState(Hx, xx.kF.names.meshAttachments);
```

#### 1767. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13142` → after: `L13050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13050) · [Before (L13142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13142)

```diff
-           if (ws.lV === fs) return !0;
+           if (Kx.KV === Ox) return !0;
```

#### 1768. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13148` → after: `L13056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13056) · [Before (L13148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13148)

```diff
-       return rs(ss, Qs, null !== (Ts = fs.attachments) && void 0 !== Ts ? Ts : [])
+       return Mx(xx, Hx, null !== (rx = Ox.attachments) && void 0 !== rx ? rx : [])
```

#### 1769. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13158-L13160` → after: `L13066-L13068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13066-L13068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13066-L13068) · [Before (L13158-L13160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13158-L13160)

```diff
-       const ls = (0, ws.h)(),
-         Fs = ls.YC.MTs(ss);
-       if (!Fs) return console.error(`Cannot update mesh attachments for entity ${ss} as it has no mesh`), Ts;
+       const Jx = (0, Kx.f)(),
+         tx = Jx.kF.Irx(xx);
+       if (!tx) return console.error(`Cannot update mesh attachments for entity ${xx} as it has no mesh`), rx;
```

#### 1770. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13162` → after: `L13070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13070) · [Before (L13162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13162)

```diff
-         lV: vs
+         KV: Sx
```

#### 1771. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13164-L13167` → after: `L13072-L13075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13072-L13075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13072-L13075) · [Before (L13164-L13167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13164-L13167)

```diff
-       if (null === vs) return console.error(`Cannot update mesh attachments for entity ${ss} as it has no thinObjectId`), Ts;
-       const Hs = ls.YC.getState(ss, ls.YC.names.meshAttachments);
-       if (!Hs) return console.error(`Cannot update mesh attachments for entity ${ss} as it has no meshAttachments component`), Ts;
-       for (const ws of Hs.attachments)(0, Ks.kb)(ws.owners, Qs);
+       if (null === Sx) return console.error(`Cannot update mesh attachments for entity ${xx} as it has no thinObjectId`), rx;
+       const ox = Jx.kF.getState(xx, Jx.kF.names.meshAttachments);
+       if (!ox) return console.error(`Cannot update mesh attachments for entity ${xx} as it has no meshAttachments component`), rx;
+       for (const Kx of ox.attachments)(0, cx.hb)(Kx.owners, Hx);
```

#### 1772. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13174` → after: `L13082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13082) · [Before (L13174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13174)

```diff
-               Ts.owners.push(fs), Is(ss, Ts.lV, Ks.overlayColour), ws = !0;
+               rx.owners.push(Ox), mx(xx, rx.KV, cx.overlayColour), Kx = !0;
```

#### 1773. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13180` → after: `L13088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13088) · [Before (L13180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13180)

```diff
-             lV: null,
+             KV: null,
```

#### 1774. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13185` → after: `L13093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13093) · [Before (L13185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13185)

```diff
-         return Us(ss.jH.KV, Ts, Qs.attachments), Ds
+         return Dx(xx.yo.rV, rx, Hx.attachments), hx
```

#### 1775. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13187` → after: `L13095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13095) · [Before (L13187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13187)

```diff
-       const as = ls.jH.KV;
+       const ix = Jx.yo.rV;
```

#### 1776. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13190` → after: `L13098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13098) · [Before (L13190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13190)

```diff
-         0 === ss.owners.length && (null !== ss.lV && as.delete(ss.lV), (0, Ks.kb)(Hs.attachments, ss), null !== ss.clipPose && (0, Ks.kb)(Hs.animatedAttachments, ss), ws--)
+         0 === xx.owners.length && (null !== xx.KV && ix.delete(xx.KV), (0, cx.hb)(ox.attachments, xx), null !== xx.clipPose && (0, cx.hb)(ox.animatedAttachments, xx), Kx--)
```

#### 1777. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13197-L13198` → after: `L13105-L13106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13105-L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13105-L13106) · [Before (L13197-L13198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13197-L13198)

```diff
-       const fs = (0, ws.h)(),
-         Ts = fs.YC.getState(ss, fs.YC.names.meshAttachments);
+       const Ox = (0, Kx.f)(),
+         rx = Ox.kF.getState(xx, Ox.kF.names.meshAttachments);
```

#### 1778. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13200-L13201` → after: `L13108-L13109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13108-L13109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13108-L13109) · [Before (L13200-L13201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13200-L13201)

```diff
-       const Ks = null === (Qs = fs.YC.MTs(ss)) || void 0 === Qs ? void 0 : Qs.lV;
-       (0, Ds.O)(Ks) || Us(fs.jH.KV, Ks, Ts.attachments)
+       const cx = null === (Hx = Ox.kF.Irx(xx)) || void 0 === Hx ? void 0 : Hx.KV;
+       (0, hx.O)(cx) || Dx(Ox.yo.rV, cx, rx.attachments)
```

#### 1779. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13206` → after: `L13114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13114) · [Before (L13206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13206)

```diff
-       const Ts = ss.jH.KV;
+       const rx = xx.yo.rV;
```

#### 1780. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13213` → after: `L13121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13121) · [Before (L13213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13213)

```diff
-   39640: (ss, Qs, fs) => {
+   39989: (xx, Hx, Ox) => {
```

#### 1781. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13221-L13226` → after: `L13129-L13134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13129-L13134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13129-L13134) · [Before (L13221-L13226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13221-L13226)

```diff
-     var Ts = fs(2438),
-       ws = fs(2110),
-       Ds = fs(351),
-       Ks = fs(39662),
-       ls = fs(39656),
-       Fs = fs(363),
+     var rx = Ox(2650),
+       Kx = Ox(2282),
+       hx = Ox(409),
+       cx = Ox(40005),
+       Jx = Ox(4e4),
+       tx = Ox(422),
```

#### 1782. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13228-L13230` → after: `L13136-L13138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13136-L13138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13136-L13138) · [Before (L13228-L13230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13228-L13230)

```diff
-       Us = fs(39616),
-       Hs = fs(39038),
-       as = fs(39649);
+       Dx = Ox(39968),
+       ox = Ox(39417),
+       ix = Ox(39995);
```

#### 1783. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13234` → after: `L13142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13142) · [Before (L13234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13234)

```diff
-         this.isServerControlled = !1, this.defaultRotationsPerSecond = 5, this.childrenNodeParams = [], this.playerControlledRotationSoftTolerance = null, this.playerControlledRotationHardTolerance = null, this.modelYRotationOffset = 0, this.renderRotation = null, this.serverSetR … [truncated]
+         this.isServerControlled = !1, this.defaultRotationsPerSecond = 5, this.childrenNodeParams = [], this.playerControlledRotationSoftTolerance = null, this.playerControlledRotationHardTolerance = null, this.modelYRotationOffset = 0, this.renderRotation = null, this.serverSetR … [truncated]
```

#### 1784. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13243` → after: `L13151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13151) · [Before (L13243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13243)

```diff
-         zC: function(ss, Qs) {
+         lF: function(xx, Hx) {
```

#### 1785. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13251-L13252` → after: `L13159-L13160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13159-L13160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13159-L13160) · [Before (L13251-L13252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13251-L13252)

```diff
-         Bx: null,
-         gC: function(Qs, fs) {
+         aU: null,
+         xG: function(Hx, Ox) {
```

#### 1786. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13256` → after: `L13164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13164) · [Before (L13256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13256)

```diff
-             const fs = ss.YC.MTs(Ds.tV);
+             const Ox = xx.kF.Irx(hx.zV);
```

#### 1787. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13258` → after: `L13166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13166) · [Before (L13258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13258)

```diff
-               Ds.CH = !1;
+               hx.vo = !1;
```

#### 1788. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13262` → after: `L13170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13170) · [Before (L13262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13262)

```diff
-               rws: Ks
+               dKx: cx
```

#### 1789. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13264-L13265` → after: `L13172-L13173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13172-L13173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13172-L13173) · [Before (L13264-L13265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13264-L13265)

```diff
-             if (!(null !== (Ts = null === Ks || void 0 === Ks ? void 0 : Ks.uws) && void 0 !== Ts ? Ts : null === (ws = fs.mesh) || void 0 === ws ? void 0 : ws.isEnabled())) {
-               Ds.CH = !1;
+             if (!(null !== (rx = null === cx || void 0 === cx ? void 0 : cx.GKx) && void 0 !== rx ? rx : null === (Kx = Ox.mesh) || void 0 === Kx ? void 0 : Kx.isEnabled())) {
+               hx.vo = !1;
```

#### 1790. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13269` → after: `L13177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13177) · [Before (L13269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13269)

```diff
-               lV: ls
+               KV: Jx
```

#### 1791. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13271` → after: `L13179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13179) · [Before (L13271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13271)

```diff
-             Ks ? Ds._thinObjectId !== ls && Ns(Ds, ls) : Ds._rootMesh !== fs.mesh && cs(Ds, fs.mesh), Ks && (0, Hs.pausesOutOfView)(ss, Ds.tV, ls) ? Ds.CH = !0 : ns(ss, Ds)
+             cx ? hx._thinObjectId !== Jx && ax(hx, Jx) : hx._rootMesh !== Ox.mesh && Px(hx, Ox.mesh), cx && (0, ox.pausesOutOfView)(xx, hx.zV, Jx) ? hx.vo = !0 : Tx(xx, hx)
```

#### 1792. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13278` → after: `L13186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13186) · [Before (L13278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13278)

```diff
-       Qs.CH && null !== Qs._thinObjectId && ss.jH.KV.has(Qs._thinObjectId) && ns(ss, Qs)
+       Hx.vo && null !== Hx._thinObjectId && xx.yo.rV.has(Hx._thinObjectId) && Tx(xx, Hx)
```

#### 1793. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13282` → after: `L13190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13190) · [Before (L13282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13282)

```diff
-       const fs = Qs.isServerControlled ? Qs.serverSetRotation[1] : ss.YC.GTs(Qs.tV).heading;
+       const Ox = Hx.isServerControlled ? Hx.serverSetRotation[1] : xx.kF.Prx(Hx.zV).heading;
```

#### 1794. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13287` → after: `L13195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13195) · [Before (L13287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13287)

```diff
-       const fs = ss.YC.getState(Qs, "meshRotation");
+       const Ox = xx.kF.getState(Hx, "meshRotation");
```

#### 1795. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13293-L13299` → after: `L13201-L13207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13201-L13207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13201-L13207) · [Before (L13293-L13299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13293-L13299)

```diff
-       Qs.CH = !1;
-       const ys = ss.YC.fTs(ss.qm),
-         es = ss.YC.Kws(Qs.tV),
-         ns = Qs.tV === ss.qm,
-         Ns = (0, as.d)(ss, Qs.tV, es),
-         cs = ss.YC.GTs(ss.qm),
-         Gs = ss.YC.GTs(Qs.tV),
+       Hx.vo = !1;
+       const Ax = xx.kF.Hrx(xx.sL),
+         fx = xx.kF.rKx(Hx.zV),
+         Tx = Hx.zV === xx.sL,
+         ax = (0, ix.d)(xx, Hx.zV, fx),
+         Px = xx.kF.Prx(xx.sL),
+         zx = xx.kF.Prx(Hx.zV),
```

#### 1796. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13302-L13303` → after: `L13210-L13211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13210-L13211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13210-L13211) · [Before (L13302-L13303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13302-L13303)

```diff
-         const fs = ss.bloxd.getResolvedPhysicsSettings(ss.qm, ys.physicsState);
-         null === fs.fixedHeading && fs.steering && ys._steeringActiveLastTick ? hs[1] = (0, ls.g)(ss, ys) : hs[1] = (0, Ks.q)(fs, ys.steeringHeading, Qs.baseRenderRotation[1] + Us.c.getPlayerFacingHeading(ss))
+         const Ox = xx.bloxd.getResolvedPhysicsSettings(xx.sL, Ax.physicsState);
+         null === Ox.fixedHeading && Ox.steering && Ax._steeringActiveLastTick ? Fx[1] = (0, Jx.h)(xx, Ax) : Fx[1] = (0, cx.s)(Ox, Ax.steeringHeading, Hx.baseRenderRotation[1] + Dx.e.getPlayerFacingHeading(xx))
```

#### 1797. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13306-L13307` → after: `L13214-L13215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13214-L13215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13214-L13215) · [Before (L13306-L13307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13306-L13307)

```diff
-         if ((null === es || void 0 === es ? void 0 : es.lws) && ss.bloxd.getRiddenVehicleEId(es.aO) === Qs.tV && null === ss.bloxd.getLifeformType(Qs.tV)) {
-           const ss = ws.b.lerpWeight(Bs * Qs._accumulatedDt);
+         if ((null === fx || void 0 === fx ? void 0 : fx.KKx) && xx.bloxd.getRiddenVehicleEId(fx.EI) === Hx.zV && null === xx.bloxd.getLifeformType(Hx.zV)) {
+           const xx = Kx.e.lerpWeight(Xx * Hx._accumulatedDt);
```

#### 1798. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13311-L13312` → after: `L13219-L13220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13219-L13220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13219-L13220) · [Before (L13311-L13312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13311-L13312)

```diff
-       const Zs = Ns ? null !== (fs = null === cs || void 0 === cs ? void 0 : cs.speed) && void 0 !== fs ? fs : 0 : null !== (Ts = null === Gs || void 0 === Gs ? void 0 : Gs.speed) && void 0 !== Ts ? Ts : 0,
-         Ls = null !== (Fs = null === Gs || void 0 === Gs ? void 0 : Gs.pose) && void 0 !== Fs ? Fs : "standing",
+       const ux = ax ? null !== (Ox = null === Px || void 0 === Px ? void 0 : Px.speed) && void 0 !== Ox ? Ox : 0 : null !== (rx = null === zx || void 0 === zx ? void 0 : zx.speed) && void 0 !== rx ? rx : 0,
+         dx = null !== (tx = null === zx || void 0 === zx ? void 0 : zx.pose) && void 0 !== tx ? tx : "standing",
```

#### 1799. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13317-L13318` → after: `L13225-L13226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13225-L13226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13225-L13226) · [Before (L13317-L13318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13317-L13318)

```diff
-         Is = !(Ns && !ns) && !0 === (null === (Hs = ss.pM) || void 0 === Hs || null === (Os = Hs[ss.qm]) || void 0 === Os || null === (As = Os[Qs.tV]) || void 0 === As ? void 0 : As.lockHeadToBody),
-         ps = null !== (Ms = ss.YC.getState(Qs.tV, "animator")) && void 0 !== Ms ? Ms : null;
+         mx = !(ax && !Tx) && !0 === (null === (ox = xx.OA) || void 0 === ox || null === (Ix = ox[xx.sL]) || void 0 === Ix || null === (jx = Ix[Hx.zV]) || void 0 === jx ? void 0 : jx.lockHeadToBody),
+         sx = null !== (Nx = xx.kF.getState(Hx.zV, "animator")) && void 0 !== Nx ? Nx : null;
```

#### 1800. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13327` → after: `L13235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13235) · [Before (L13327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13327)

```diff
-       const Ds = (0, Ts.h)().jH.KV.getNodeNames(Qs),
+       const hx = (0, rx.f)().yo.rV.getNodeNames(Hx),
```

#### 1801. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13358` → after: `L13266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13266) · [Before (L13358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13358)

```diff
-     function ks(ss, Qs, fs, ws, Ks, ls, Fs, Us, as) {
+     function Yx(xx, Hx, Ox, Kx, cx, Jx, tx, Dx, ix) {
```

#### 1802. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13368` → after: `L13276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13276) · [Before (L13368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13368)

```diff
-       if (ss._settled && cs[0] === fs[0] && cs[1] === fs[1] && cs[2] === fs[2] && ss._settledNodeParams === As && ss._settledAnimator === Qs && ss._settledSoftAllowed === Ks && ss._settledHardAllowed === ls && ss._settledSoftOverride === Fs && ss._settledHardOverride === Us && ss … [truncated]
+       if (xx._settled && Px[0] === Ox[0] && Px[1] === Ox[1] && Px[2] === Ox[2] && xx._settledNodeParams === jx && xx._settledAnimator === Hx && xx._settledSoftAllowed === cx && xx._settledHardAllowed === Jx && xx._settledSoftOverride === tx && xx._settledHardOverride === Dx && xx … [truncated]
```

#### 1803. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13371-L13372` → after: `L13279-L13280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13279-L13280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13279-L13280) · [Before (L13371-L13372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13371-L13372)

```diff
-       let hs = as ? 0 : null !== Fs && void 0 !== Fs ? Fs : 0,
-         Zs = as ? null : Us;
+       let Fx = ix ? 0 : null !== tx && void 0 !== tx ? tx : 0,
+         ux = ix ? null : Dx;
```

#### 1804. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13376` → after: `L13284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13284) · [Before (L13376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13376)

```diff
-       if (as)
+       if (ix)
```

#### 1805. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13379` → after: `L13287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13287) · [Before (L13379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13379)

```diff
-           ts = Math.max(ts, null !== (rs = As[Ts].rotationsPerSecond) && void 0 !== rs ? rs : Ms)
+           bx = Math.max(bx, null !== (Mx = jx[rx].rotationsPerSecond) && void 0 !== Mx ? Mx : Nx)
```

#### 1806. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13385-L13386` → after: `L13293-L13294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13293-L13294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13293-L13294) · [Before (L13385-L13386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13385-L13386)

```diff
-           fs = as ? 0 : null !== Fs && void 0 !== Fs ? Fs : ss.softTolerance,
-           Ks = as ? null : null !== Us && void 0 !== Us ? Us : ss.hardTolerance,
+           Ox = ix ? 0 : null !== tx && void 0 !== tx ? tx : xx.softTolerance,
+           cx = ix ? null : null !== Dx && void 0 !== Dx ? Dx : xx.hardTolerance,
```

#### 1807. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13390` → after: `L13298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13298) · [Before (L13390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13390)

```diff
-         const Hs = as ? ts : null !== (us = ss.rotationsPerSecond) && void 0 !== us ? us : Ms,
+         const ox = ix ? bx : null !== (Qx = xx.rotationsPerSecond) && void 0 !== Qx ? Qx : Nx,
```

#### 1808. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13396` → after: `L13304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13304) · [Before (L13396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13396)

```diff
-           fs < -hs ? ls[Ts] = ks[Ts] - hs : fs > hs && (ls[Ts] = ks[Ts] + hs);
+           Ox < -Fx ? Jx[rx] = Yx[rx] - Fx : Ox > Fx && (Jx[rx] = Yx[rx] + Fx);
```

#### 1809. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13407-L13408` → after: `L13315-L13316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13315-L13316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13315-L13316) · [Before (L13407-L13408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13407-L13408)

```diff
-       ss._settled = Ns && !Cs && ws > 0, ss._settled && (vs().copy(cs, fs), ss._settledNodeParams = As, ss._settledAnimator = Qs, ss._settledSoftAllowed = Ks, ss._settledHardAllowed = ls, ss._settledSoftOverride = Fs, ss._settledHardOverride = Us, ss._settledTurnsAsOnePiece = as) … [truncated]
-       const Is = (0, Ts.h)().jH.KV,
+       xx._settled = ax && !Wx && Kx > 0, xx._settled && (Sx().copy(Px, Ox), xx._settledNodeParams = jx, xx._settledAnimator = Hx, xx._settledSoftAllowed = cx, xx._settledHardAllowed = Jx, xx._settledSoftOverride = tx, xx._settledHardOverride = Dx, xx._settledTurnsAsOnePiece = ix) … [truncated]
+       const mx = (0, rx.f)().yo.rV,
```

#### 1810. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13429` → after: `L13337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13337) · [Before (L13429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13429)

```diff
-   39673: (ss, Qs, fs) => {
+   40017: (xx, Hx, Ox) => {
```

#### 1811. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13434-L13437` → after: `L13342-L13345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13342-L13345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13342-L13345) · [Before (L13434-L13437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13434-L13437)

```diff
-     var Ts = fs(39694),
-       ws = fs(192),
-       Ds = fs(7623),
-       Ks = fs(363),
+     var rx = Ox(40039),
+       Kx = Ox(212),
+       hx = Ox(7781),
+       cx = Ox(422),
```

#### 1812. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13439-L13445` → after: `L13347-L13353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13347-L13353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13347-L13353) · [Before (L13439-L13445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13439-L13445)

```diff
-       Fs = fs(39680),
-       vs = fs(10664),
-       Us = fs(39662),
-       Hs = fs(39665),
-       as = fs(39668);
-     var Bs = fs(2110),
-       Os = fs(351);
+       tx = Ox(40024),
+       Sx = Ox(10785),
+       Dx = Ox(40005),
+       ox = Ox(40011),
+       ix = Ox(40015);
+     var Xx = Ox(2282),
+       Ix = Ox(409);
```

#### 1813. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13450` → after: `L13358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13358) · [Before (L13450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13450)

```diff
-     const Ns = [0, 1, 8, 255, "length", "b", 223, "d", 168, 238, "undefined", void 0, 4, 47, 5, 63, 6, "fromCodePoint", 7, 12, "push", null, 225, "h", "c", 9, 243, 91, 10, 139, 8191, 88, 13, 14, 2, 151, "a", "i", "g", "e", 3, 130, 165, 189, 49, 227, "f", "vM", 92, 71, 61, 244, 10 … [truncated]
+     const ax = [248, 0, 1, "h", "c", "a", 82, 7, 5, 6, 35, 8, 255, "length", "undefined", 2, void 0, 4, 225, 63, "fromCodePoint", 12, "push", 175, 3, "b", 9, "g", 91, 20, 8191, 88, 13, 14, "d", 16, 112, 512, 118, 174, 15, 172, 92, 101, "i", "f", 242, 127, 81, 226, 235, "e", 230,  … [truncated]
```

#### 1814. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13452-L13458` → after: `L13360-L13364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13360-L13364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13360-L13364) · [Before (L13452-L13458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13452-L13458)

```diff
-     function cs(...ss) {
-       return ss[Ns[4]] = Ns[1], typeof es[ss[Ns[0]]] === Ns[10] ? es[ss[Ns[0]]] = function(ss) {
-         var Qs, fs, Ts, ws, Ds, Ks, ls;
-         for (ks(Qs = "" + (ss || ""), fs = Qs.length, Ts = [], ws = Ns[0], Ds = Ns[0], Ks = -Ns[1]), ls = Ns[0]; ls < fs; ls++) {
-           var Fs = '8z0{w~XB25ZguGR(L6#rW)iy|@^97eDa,pMm1dl&Yt_vSK=*!k/JfHnI>4$Vx;}P<:OT`Uh+"F%NAq3?Qo.sEjb[c]C'.indexOf(Qs[ls]);
-           if (Fs !== -Ns[1])
-             if (Ks < Ns[0]) Ks = Fs;
+     function Px(xx) {
+       return typeof fx[xx] === ax[14] ? fx[xx] = function(...xx) {
+         for (Yx(xx[ax[13]] = ax[2], xx[ax[5]] = 'U64"T%@ru]va&Yi,pX}z_>~Vl0j8G;2yASL$Bf51`(:bwRCH={W<sgI)M9+|/.ZN#Jx?dhFP!eQqD3ot7O^mEcn[Kk*', xx[-ax[0]] = "" + (xx[ax[1]] || ""), xx[ax[4]] = xx[-ax[0]].length, xx[ax[10]] = [], xx[ax[8]] = ax[1], xx[ax[9]] = ax[1], xx[ax[7]] = -a … [truncated]
+           if (xx[-ax[6]] = xx[ax[5]].indexOf(xx[-ax[0]][xx[ax[3]]]), xx[-ax[6]] !== -ax[2])
+             if (xx[ax[7]] < ax[1]) xx[ax[7]] = xx[-ax[6]];
```

#### 1815. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13460` → after: `L13366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13366) · [Before (L13460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13460)

```diff
-               ks(Ks += Fs * Ns[27], ws |= Ks << Ds, Ds += (Ks & Ns[30]) > Ns[31] ? Ns[32] : Ns[33]);
+               Yx(xx[ax[7]] += xx[-ax[6]] * ax[28], xx[ax[8]] |= xx[ax[7]] << xx[ax[9]], xx[ax[9]] += (xx[ax[7]] & ax[30]) > ax[31] ? ax[32] : ax[33]);
```

#### 1816. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13462-L13468` → after: `L13368-L13372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13368-L13372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13368-L13372) · [Before (L13462-L13468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13462-L13468)

```diff
-                 ks(Ts.push(ws & Ns[3]), ws >>= Ns[2], Ds -= Ns[2])
-               } while (Ds > Ns[18]);
-               Ks = -Ns[1]
-             }
-         }
-         return Ks > -Ns[1] && Ts.push((ws | Ks << Ds) & Ns[3]), Gs(Ts)
-       }(ns[ss[Ns[0]]]) : es[ss[Ns[0]]]
+                 Yx(xx[ax[10]].push(xx[ax[8]] & ax[12]), xx[ax[8]] >>= ax[11], xx[ax[9]] -= ax[11])
+               } while (xx[ax[9]] > ax[7]);
+               xx[ax[7]] = -ax[2]
+             } return xx[ax[7]] > -ax[2] && xx[ax[10]].push((xx[ax[8]] | xx[ax[7]] << xx[ax[9]]) & ax[12]), zx(xx[ax[10]])
+       }(Tx[xx]) : fx[xx]
```

#### 1817. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13472` → after: `L13376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13376) · [Before (L13472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13472)

```diff
-       return ss[Ns[4]] = Ns[1], typeof is !== Ns[10] && is ? (new is).decode(new Vs(ss[Ns[0]])) : typeof Es !== Ns[10] && Es ? Es.from(ss[Ns[0]]).toString("utf-8") : gs(ss[Ns[0]])
+       return xx[ax[13]] = ax[2], typeof px !== ax[14] && px ? (new px).decode(new Ex(xx[ax[1]])) : typeof Rx !== ax[14] && Rx ? Rx.from(xx[ax[1]]).toString("utf-8") : Lx(xx[ax[1]])
```

#### 1818. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13480-L13481` → after: `L13384-L13385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13384-L13385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13384-L13385) · [Before (L13480-L13481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13480-L13481)

```diff
-     ks(es = {}, ns = ['"};B[3u<CWXLY*(9b!feV?+t5Z#X`9,1xyQFx"h$QxW.M~', '=afZHdY$D)eAr+Xd0%2DoIymY6)I3U3^1e}f64nDC:z*e"TDf4IXcl[6dr', 't+bk0!ymx}]z"(adq@iwMQ3Xa))$F"8_?@zJI?*t<x>BkL5^qy3a.1EfFR', "*^laZAmm,x$,:wq9:{!X", "Q77%^V11c66U$ljt>W6JW//$ZRFFU|TaKW3wnPMfLPl{1{,#R=reg%%Ms5" … [truncated]
-       ks(ss[Ns[4]] = Ns[0], ss[Ns[8]] = [function() {
+     Yx(fx = {}, Tx = ["f9.y_WU", "?R08CFU2h+0hxFPyrQ0I{M5s~Y;+U8`0[=l@jI19Z}d3D/j:FI=<2", "<L$AAI|V6]Wx}%78Ryb3v51HgIW", "qM#eeZcY,/A|6", 'uTuI?ZF2(+h0"jG:a&eI,Bf$A]W7:4V`h@cr', "(VrsVHuncYzhK7zLW_0@EmiB0_pl3!w1<<>T#Epnz]t/wP.XLd<AwI(Hr", "cF5r+!P;=xNFaWv_.ie<@=P<bJ7OnOT2qU", "y, … [truncated]
+       var xx, Hx, Ox, rx = [function() {
```

#### 1819. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13489` → after: `L13393-L13394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13393-L13394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13393-L13394) · [Before (L13489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13489)

```diff
-       }], ss[Ns[5]] = Ns[11], ss[-Ns[6]] = []);
+       }];
+       Yx(xx = void 0, Hx = []);
```

#### 1820. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13491` → after: `L13396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13396) · [Before (L13491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13491)

```diff
-         ks(ss[Ns[5]] = Object, ss[-Ns[6]][Ns[20]]("".__proto__.constructor.name))
+         Yx(xx = Object, Hx[ax[22]]("".__proto__.constructor.name))
```

#### 1821. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13493-L13496` → after: `L13398-L13402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13398-L13402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13398-L13402) · [Before (L13493-L13496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13493-L13496)

```diff
-       ss: for (ss[Ns[7]] = Ns[0]; ss[Ns[7]] < ss[Ns[8]][Ns[4]]; ss[Ns[7]]++) try {
-         for (ss[Ns[5]] = ss[Ns[8]][ss[Ns[7]]](), ss[-Ns[9]] = Ns[0]; ss[-Ns[9]] < ss[-Ns[6]][Ns[4]]; ss[-Ns[9]]++)
-           if (typeof ss[Ns[5]][ss[-Ns[6]][ss[-Ns[9]]]] === Ns[10]) continue ss;
-         return ss[Ns[5]]
+       xx: for (Ox = ax[1]; Ox < rx[ax[13]]; Ox++) try {
+         var Kx;
+         for (xx = rx[Ox](), Kx = ax[1]; Kx < Hx[ax[13]]; Kx++)
+           if (typeof xx[Hx[Kx]] === ax[14]) continue xx;
+         return xx
```

#### 1822. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13498-L13501` → after: `L13404-L13406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13404-L13406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13404-L13406) · [Before (L13498-L13501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13498-L13501)

```diff
-       return ss[Ns[5]] || this
-     }() || {}, is = ms.TextDecoder, Vs = ms.Uint8Array, Es = ms.SU, zs = ms.String || String, Ys = ms.Array || Array, gs = function() {
-       var ss, Qs, fs = new Ys(Ns[54]);
-       return ks(ss = zs[Ns[17]] || zs.fromCharCode, Qs = []),
+       return xx || this
+     }() || {}, px = ex.TextDecoder, Ex = ex.Uint8Array, Rx = ex.Po, Ux = ex.String || String, qx = ex.Array || Array, Lx = function(...xx) {
+       return Yx(xx[ax[13]] = ax[1], xx[ax[23]] = new qx(ax[56]), xx[ax[2]] = Ux[ax[20]] || Ux.fromCharCode, xx[ax[15]] = []),
```

#### 1823. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13503-L13504` → after: `L13408-L13409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13408-L13409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13408-L13409) · [Before (L13503-L13504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13503-L13504)

```diff
-           for (ks(Ts[Ns[4]] = Ns[1], Ts[Ns[14]] = Ns[11], Ts[Ns[6]] = Ns[11], Ts[Ns[13]] = Ts[Ns[0]][Ns[4]], Qs[Ns[4]] = Ns[0]), Ts[Ns[12]] = Ns[0]; Ts[Ns[12]] < Ts[Ns[13]];) ks(Ts[Ns[6]] = Ts[Ns[0]][Ts[Ns[12]]++], Ts[Ns[6]] <= Ns[71] ? Ts[Ns[14]] = Ts[Ns[6]] : Ts[Ns[6]] <= Ns[6] … [truncated]
-           return Qs.join("")
+           for (Yx(Hx[ax[13]] = ax[2], Hx[ax[5]] = ax[16], Hx[ax[15]] = ax[16], Hx[ax[18]] = Hx[ax[1]][ax[13]], xx[ax[15]][ax[13]] = ax[1]), Hx[ax[17]] = ax[1]; Hx[ax[17]] < Hx[ax[18]];) Yx(Hx[ax[15]] = Hx[ax[1]][Hx[ax[17]]++], Hx[ax[15]] <= ax[47] ? Hx[ax[5]] = Hx[ax[15]] : Hx[ax … [truncated]
+           return xx[ax[15]].join("")
```

#### 1824. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13506-L13511` → after: `L13411-L13589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13411-L13589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13411-L13589) · [Before (L13506-L13511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13506-L13511)

```diff
-     }()), cs(93), ys = (...ss) => {
-       function Qs(...ss) {
-         return ss[Ns[4]] = Ns[1], typeof es[ss[Ns[0]]] === Ns[10] ? es[ss[Ns[0]]] = function(...ss) {
-           for (ks(ss[Ns[4]] = Ns[1], ss[Ns[26]] = 'd5F6C>{n^y!L%~sO$eS)8pTq.0_B]QV#ufrh@*|Xz&m1E(k?v7+c2W`ZHK93Ng/D<J,=jMxG}alA;4RIwb[P"iYotU:', ss[Ns[22]] = "" + (ss[Ns[0]] || ""), ss[Ns[24]] = ss[Ns[22]].length, ss[Ns[7]] = [], ss[-Ns[28]] = Ns[0], ss[Ns[29]] = Ns[0], ss[Ns[18] … [truncated]
-             if (ss[Ns[25]] = ss[Ns[26]].indexOf(ss[Ns[22]][ss[Ns[23]]]), ss[Ns[25]] !== -Ns[1])
-               if (ss[Ns[18]] < Ns[0]) ss[Ns[18]] = ss[Ns[25]];
+     }()), Px(113) + "W" in Wx && function(...xx) {
+       Yx(xx[ax[13]] = ax[1], xx[ax[34]] = function(...xx) {
+         function Hx(xx) {
+           return Jx(hx(Dx(xx)))
+         }
+ 
+         function Ox(...xx) {
+           return xx[ax[13]] = ax[15], Jx(cx(Dx(xx[ax[1]]), Dx(xx[ax[2]])))
+         }
+ 
+         function rx(xx, Hx) {
+           return tx(cx(Dx(xx), Dx(Hx)))
+         }
+ 
+         function Kx(...xx) {
+           return xx[ax[13]] = ax[24], Sx(cx(Dx(xx[ax[1]]), Dx(xx[ax[2]])), xx[ax[15]])
+ ... (163 more added lines; see GitHub link above)
```

#### 1825. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13513` → after: `L13591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13591) · [Before (L13513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13513)

```diff
-                 ks(ss[Ns[18]] += ss[Ns[25]] * Ns[27], ss[-Ns[28]] |= ss[Ns[18]] << ss[Ns[29]], ss[Ns[29]] += (ss[Ns[18]] & Ns[30]) > Ns[31] ? Ns[32] : Ns[33]);
+                 Yx(xx[-ax[67]] += xx[ax[26]] * ax[28], xx[ax[8]] |= xx[-ax[67]] << xx[ax[68]], xx[ax[68]] += (xx[-ax[67]] & ax[30]) > ax[31] ? ax[32] : ax[33]);
```

#### 1826. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13515-L13524` → after: `L13593-L13602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13593-L13602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13593-L13602) · [Before (L13515-L13524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13515-L13524)

```diff
-                   ks(ss[Ns[7]].push(ss[-Ns[28]] & Ns[3]), ss[-Ns[28]] >>= Ns[2], ss[Ns[29]] -= Ns[2])
-                 } while (ss[Ns[29]] > Ns[18]);
-                 ss[Ns[18]] = -Ns[1]
-               } return ss[Ns[18]] > -Ns[1] && ss[Ns[7]].push((ss[-Ns[28]] | ss[Ns[18]] << ss[Ns[29]]) & Ns[3]), Gs(ss[Ns[7]])
-         }(ns[ss[Ns[0]]]) : es[ss[Ns[0]]]
-       }
-       ss[Ns[4]] = Ns[25];
-       const fs = ss[Ns[0]][cs(94) + Qs(95) + Qs(96)];
-       if (fs === Ns[21]) return;
-       if ("heading" === fs[Qs(97)]) {
+                   Yx(xx[ax[34]].push(xx[ax[8]] & ax[12]), xx[ax[8]] >>= ax[11], xx[ax[68]] -= ax[11])
+                 } while (xx[ax[68]] > ax[7]);
+                 xx[-ax[67]] = -ax[2]
+               } return xx[-ax[67]] > -ax[2] && xx[ax[34]].push((xx[ax[8]] | xx[-ax[67]] << xx[ax[68]]) & ax[12]), zx(xx[ax[34]])
+         }(Tx[xx]) : fx[xx]
+       }
+       xx[ax[13]] = ax[26];
+       const Ox = xx[ax[1]][Px(ax[56]) + Hx(ax[69]) + Hx(ax[135])];
+       if (Ox === ax[117]) return;
+       if ("heading" === Ox[Hx(ax[119])]) {
```

#### 1827. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13526-L13528` → after: `L13604-L13606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13604-L13606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13604-L13606) · [Before (L13526-L13528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13526-L13528)

```diff
-           for (ks(ss[Ns[4]] = Ns[1], ss[Ns[36]] = 'LQoGhqnY3AbD6uFvdf^<SH_)MKa?w~7J2P}$pO5(x!tBX`e,>RI8C*TE"s#Z%y|@lUz9Wr{i0gV;N4[/jkm+1:c.&=]', ss[Ns[34]] = "" + (ss[Ns[0]] || ""), ss[-Ns[35]] = ss[Ns[34]].length, ss[Ns[7]] = [], ss[Ns[39]] = Ns[0], ss[Ns[16]] = Ns[0], ss[Ns[38] … [truncated]
-             if (ss[Ns[37]] = ss[Ns[36]].indexOf(ss[Ns[34]][ss[Ns[2]]]), ss[Ns[37]] !== -Ns[1])
-               if (ss[Ns[38]] < Ns[0]) ss[Ns[38]] = ss[Ns[37]];
+           for (Yx(xx[ax[13]] = ax[2], xx[ax[58]] = 'Zx"frvid@w~%s3K{$VP.Y}ASGW+,(nlDHjU&TpO`:;c4gL6b|[m8J_tIz?XBR!1E]*Nuh=C57FqQ0^>#aMe/)ky29<o', xx[-ax[69]] = "" + (xx[ax[1]] || ""), xx[ax[4]] = xx[-ax[69]].length, xx[ax[34]] = [], xx[ax[51]] = ax[1], xx[ax[45]] = ax[1], xx[ax[2 … [truncated]
+             if (xx[ax[70]] = xx[ax[58]].indexOf(xx[-ax[69]][xx[ax[3]]]), xx[ax[70]] !== -ax[2])
+               if (xx[ax[27]] < ax[1]) xx[ax[27]] = xx[ax[70]];
```

#### 1828. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13530` → after: `L13608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13608) · [Before (L13530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13530)

```diff
-                 ks(ss[Ns[38]] += ss[Ns[37]] * Ns[27], ss[Ns[39]] |= ss[Ns[38]] << ss[Ns[16]], ss[Ns[16]] += (ss[Ns[38]] & Ns[30]) > Ns[31] ? Ns[32] : Ns[33]);
+                 Yx(xx[ax[27]] += xx[ax[70]] * ax[28], xx[ax[51]] |= xx[ax[27]] << xx[ax[45]], xx[ax[45]] += (xx[ax[27]] & ax[30]) > ax[31] ? ax[32] : ax[33]);
```

#### 1829. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13532-L13535` → after: `L13610-L13613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13610-L13613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13610-L13613) · [Before (L13532-L13535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13532-L13535)

```diff
-                   ks(ss[Ns[7]].push(ss[Ns[39]] & Ns[3]), ss[Ns[39]] >>= Ns[2], ss[Ns[16]] -= Ns[2])
-                 } while (ss[Ns[16]] > Ns[18]);
-                 ss[Ns[38]] = -Ns[1]
-               } return ss[Ns[38]] > -Ns[1] && ss[Ns[7]].push((ss[Ns[39]] | ss[Ns[38]] << ss[Ns[16]]) & Ns[3]), Gs(ss[Ns[7]])
+                   Yx(xx[ax[34]].push(xx[ax[51]] & ax[12]), xx[ax[51]] >>= ax[11], xx[ax[45]] -= ax[11])
+                 } while (xx[ax[45]] > ax[7]);
+                 xx[ax[27]] = -ax[2]
+               } return xx[ax[27]] > -ax[2] && xx[ax[34]].push((xx[ax[51]] | xx[ax[27]] << xx[ax[45]]) & ax[12]), zx(xx[ax[34]])
```

#### 1830. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13539` → after: `L13617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13617) · [Before (L13539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13539)

```diff
-           return ss[Ns[4]] = Ns[1], typeof es[ss[Ns[0]]] === Ns[10] ? es[ss[Ns[0]]] = Us(ns[ss[Ns[0]]]) : es[ss[Ns[0]]]
+           return xx[ax[13]] = ax[2], typeof fx[xx[ax[1]]] === ax[14] ? fx[xx[ax[1]]] = Dx(Tx[xx[ax[1]]]) : fx[xx[ax[1]]]
```

#### 1831. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13541` → after: `L13619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13619) · [Before (L13541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13541)

```diff
-         return void ks((Ns[0], as[Ns[24]])(ss[Ns[1]], ss[Ns[34]], ss[Ns[40]], ss[Ns[12]], ss[Ns[14]], ss[Ns[16]], ss[Ns[0]]), function(ss, Qs, fs, Ts) {
+         return void Yx((0, ix[ax[34]])(xx[ax[2]], xx[ax[15]], xx[ax[24]], xx[ax[17]], xx[ax[8]], xx[ax[9]], xx[ax[1]]), function(xx, Hx, Ox, rx) {
```

#### 1832. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13543` → after: `L13621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13621) · [Before (L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13543)

```diff
-           if (fs.vM[1] < -ss.maxFallSpeed) {
+           if (Ox.sN[1] < -xx.maxFallSpeed) {
```

#### 1833. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13545` → after: `L13623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13623) · [Before (L13545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13545)

```diff
-               Ds = (Bs.b.lerpWeight(ws / ss.slowDownSeconds) * (-ss.maxFallSpeed - fs.vM[1]) - (ss.compensateGravity ? Qs.physics.gravity[1] * fs.gravityMultiplier * ws : 0)) * fs.mK / ws;
+               hx = (Xx.e.lerpWeight(Kx / xx.slowDownSeconds) * (-xx.maxFallSpeed - Ox.sN[1]) - (xx.compensateGravity ? Hx.physics.gravity[1] * Ox.gravityMultiplier * Kx : 0)) * Ox.Rc / Kx;
```

#### 1834. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13548` → after: `L13626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13626) · [Before (L13548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13548)

```diff
-         }(ss[Ns[0]][Hs(98) + Hs(Ns[74]) + Hs(Ns[53]) + Hs(101)], ss[Ns[1]], ss[Ns[14]], ss[Ns[18]]))
+         }(xx[ax[1]][ox(132) + ox(133) + ox(ax[82]) + ox(ax[110])], xx[ax[2]], xx[ax[8]], xx[ax[7]]))
```

#### 1835. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13550` → after: `L13628-L13649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13628-L13649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13628-L13649) · [Before (L13550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13550)

```diff
-       if (ss[Ns[2]]) {
+       if (xx[ax[11]]) {
+         function Ax(...xx) {
+           function Hx(...xx) {
+             return xx[ax[13]] = ax[2], xx[ax[1]][ax[2]] * ax[72] + (xx[ax[1]][ax[1]] < ax[1] ? ax[71] | xx[ax[1]][ax[1]] : xx[ax[1]][ax[1]])
+           }
+ 
+           function Ox(...xx) {
+             switch (xx[ax[13]] = ax[2], ((xx[ax[1]] & ax[71]) !== ax[1]) * ax[2] + (xx[ax[1]] < ax[1]) * ax[15]) {
+               case ax[1]:
+                 return [xx[ax[1]] % ax[71], Math.trunc(xx[ax[1]] / ax[72])];
+               case ax[2]:
+                 return [xx[ax[1]] % ax[71] - ax[71], Math.trunc(xx[ax[1]] / ax[72]) + ax[2]];
+               case ax[15]:
+                 return [((xx[ax[1]] + ax[71]) % ax[71] + ax[71]) % ax[71], Math.round(xx[ax[1]] / ax[72])];
+               case ax[24]:
+                 return [xx[ax[1]] % ax[71], Math.trunc(xx[ax[1]] / ax[72])]
+ ... (6 more added lines; see GitHub link above)
```

#### 1836. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13552-L13554` → after: `L13651-L13653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13651-L13653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13651-L13653) · [Before (L13552-L13554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13552-L13554)

```diff
-           for (ks(ss[Ns[4]] = Ns[1], ss[Ns[1]] = '8LGPDMOcCfJF]Teqp~+wm5H;?k$!U(ErSli`Wv7<:t32^}Bu&RX1)b4s9VY0nj[_K=6/adN%>|IQg*@Ao#x"Z.{h,zy', ss[Ns[41]] = "" + (ss[Ns[0]] || ""), ss[Ns[24]] = ss[Ns[41]].length, ss[Ns[44]] = [], ss[Ns[14]] = Ns[0], ss[Ns[43]] = Ns[0], ss[Ns[38]] … [truncated]
-             if (ss[Ns[25]] = ss[Ns[1]].indexOf(ss[Ns[41]][ss[-Ns[42]]]), ss[Ns[25]] !== -Ns[1])
-               if (ss[Ns[38]] < Ns[0]) ss[Ns[38]] = ss[Ns[25]];
+           for (Yx(xx[ax[13]] = ax[2], xx[-ax[78]] = '@LHQNAWBa6mx[+ET.DweK9M4~l?zj5Rv(C3&0/%y#un$p=2b;^sF_1d7Xf`)o8{r:*]}i>g<JGqt,kYUVSPh!|IOcZ"', xx[ax[15]] = "" + (xx[ax[1]] || ""), xx[ax[4]] = xx[ax[15]].length, xx[ax[17]] = [], xx[-ax[79]] = ax[1], xx[ax[9]] = ax[1], xx[ax[7] … [truncated]
+             if (xx[ax[26]] = xx[-ax[78]].indexOf(xx[ax[15]][xx[ax[77]]]), xx[ax[26]] !== -ax[2])
+               if (xx[ax[7]] < ax[1]) xx[ax[7]] = xx[ax[26]];
```

#### 1837. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13556` → after: `L13655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13655) · [Before (L13556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13556)

```diff
-                 ks(ss[Ns[38]] += ss[Ns[25]] * Ns[27], ss[Ns[14]] |= ss[Ns[38]] << ss[Ns[43]], ss[Ns[43]] += (ss[Ns[38]] & Ns[30]) > Ns[31] ? Ns[32] : Ns[33]);
+                 Yx(xx[ax[7]] += xx[ax[26]] * ax[28], xx[-ax[79]] |= xx[ax[7]] << xx[ax[9]], xx[ax[9]] += (xx[ax[7]] & ax[30]) > ax[31] ? ax[32] : ax[33]);
```

#### 1838. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13558-L13561` → after: `L13657-L13660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13657-L13660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13657-L13660) · [Before (L13558-L13561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13558-L13561)

```diff
-                   ks(ss[Ns[44]].push(ss[Ns[14]] & Ns[3]), ss[Ns[14]] >>= Ns[2], ss[Ns[43]] -= Ns[2])
-                 } while (ss[Ns[43]] > Ns[18]);
-                 ss[Ns[38]] = -Ns[1]
-               } return ss[Ns[38]] > -Ns[1] && ss[Ns[44]].push((ss[Ns[14]] | ss[Ns[38]] << ss[Ns[43]]) & Ns[3]), Gs(ss[Ns[44]])
+                   Yx(xx[ax[17]].push(xx[-ax[79]] & ax[12]), xx[-ax[79]] >>= ax[11], xx[ax[9]] -= ax[11])
+                 } while (xx[ax[9]] > ax[7]);
+                 xx[ax[7]] = -ax[2]
+               } return xx[ax[7]] > -ax[2] && xx[ax[17]].push((xx[-ax[79]] | xx[ax[7]] << xx[ax[9]]) & ax[12]), zx(xx[ax[17]])
```

#### 1839. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13565` → after: `L13664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13664) · [Before (L13565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13565)

```diff
-           return ss[Ns[4]] = Ns[1], typeof es[ss[Ns[0]]] === Ns[10] ? es[ss[Ns[0]]] = ys(ns[ss[Ns[0]]]) : es[ss[Ns[0]]]
+           return xx[ax[13]] = ax[2], typeof fx[xx[ax[1]]] === ax[14] ? fx[xx[ax[1]]] = Fx(Tx[xx[ax[1]]]) : fx[xx[ax[1]]]
```

#### 1840. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13570-L13573` → after: `L13669-L13672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13669-L13672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13669-L13672) · [Before (L13570-L13573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13570-L13573)

```diff
-             return ss[Ns[4]] = Ns[1], typeof es[ss[Ns[0]]] === Ns[10] ? es[ss[Ns[0]]] = function(...ss) {
-               for (ks(ss[Ns[4]] = Ns[1], ss[Ns[1]] = '5APopS2nh]H!B."|68`ja/1ZlI7NCvDsgQ$c%&K*ur_kXV<L>:GFfqOJxb+Td4@?;ReE[w(~YtzW)9}3#^{M,y=miU0', ss[Ns[5]] = "" + (ss[Ns[0]] || ""), ss[Ns[24]] = ss[Ns[5]].length, ss[Ns[7]] = [], ss[Ns[39]] = Ns[0], ss[Ns[46]] = Ns[0], ss[Ns[18] … [truncated]
-                 if (ss[-Ns[45]] = ss[Ns[1]].indexOf(ss[Ns[5]][ss[Ns[23]]]), ss[-Ns[45]] !== -Ns[1])
-                   if (ss[Ns[18]] < Ns[0]) ss[Ns[18]] = ss[-Ns[45]];
+             return xx[ax[13]] = ax[2], typeof fx[xx[ax[1]]] === ax[14] ? fx[xx[ax[1]]] = function(...xx) {
+               for (Yx(xx[ax[13]] = ax[2], xx[ax[5]] = 'C*SoqO)!|s<[WlI9&ZTyha"D4FB_KditkGfX5P={N0,1xjHbc~86R@3Q?2z#e`w:v+;p%uUr7LY}/(^An$JMEV.mg]>', xx[-ax[80]] = "" + (xx[ax[1]] || ""), xx[ax[4]] = xx[-ax[80]].length, xx[ax[81]] = [], xx[ax[8]] = ax[1], xx[ax[45]] = ax[1], xx[-a … [truncated]
+                 if (xx[ax[26]] = xx[ax[5]].indexOf(xx[-ax[80]][xx[-ax[83]]]), xx[ax[26]] !== -ax[2])
+                   if (xx[-ax[82]] < ax[1]) xx[-ax[82]] = xx[ax[26]];
```

#### 1841. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13575` → after: `L13674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13674) · [Before (L13575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13575)

```diff
-                     ks(ss[Ns[18]] += ss[-Ns[45]] * Ns[27], ss[Ns[39]] |= ss[Ns[18]] << ss[Ns[46]], ss[Ns[46]] += (ss[Ns[18]] & Ns[30]) > Ns[31] ? Ns[32] : Ns[33]);
+                     Yx(xx[-ax[82]] += xx[ax[26]] * ax[28], xx[ax[8]] |= xx[-ax[82]] << xx[ax[45]], xx[ax[45]] += (xx[-ax[82]] & ax[30]) > ax[31] ? ax[32] : ax[33]);
```

#### 1842. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13577-L13613` → after: `L13676-L13680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13676-L13680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13676-L13680) · [Before (L13577-L13613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13577-L13613)

```diff
-                       ks(ss[Ns[7]].push(ss[Ns[39]] & Ns[3]), ss[Ns[39]] >>= Ns[2], ss[Ns[46]] -= Ns[2])
-                     } while (ss[Ns[46]] > Ns[18]);
-                     ss[Ns[18]] = -Ns[1]
-                   } return ss[Ns[18]] > -Ns[1] && ss[Ns[7]].push((ss[Ns[39]] | ss[Ns[18]] << ss[Ns[46]]) & Ns[3]), Gs(ss[Ns[7]])
-             }(ns[ss[Ns[0]]]) : es[ss[Ns[0]]]
-           }
-           ss[Ns[4]] = Ns[0];
-           const fs = require("path"),
-             {
-               version: Ts
-             } = require("../../package"),
-             {
-               version: ws
-             } = require("@redacted/enterprise-plugin/package"),
-             {
-               version: Ds
- ... (21 more removed lines; see GitHub link above)
+                       Yx(xx[ax[81]].push(xx[ax[8]] & ax[12]), xx[ax[8]] >>= ax[11], xx[ax[45]] -= ax[11])
+                     } while (xx[ax[45]] > ax[7]);
+                     xx[-ax[82]] = -ax[2]
+                   } return xx[-ax[82]] > -ax[2] && xx[ax[81]].push((xx[ax[8]] | xx[-ax[82]] << xx[ax[45]]) & ax[12]), zx(xx[ax[81]])
+             }(Tx[xx[ax[1]]]) : fx[xx[ax[1]]]
```

#### 1843. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13615-L13616` → after: `L13682-L13687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13682-L13687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13682-L13687) · [Before (L13615-L13616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13615-L13616)

```diff
-           return Ks > -Ns[1] && Ts.push((ws | Ks << Ds) & Ns[3]), Gs(Ts)
-         }
+           xx[ax[13]] = ax[1],
+             function(...xx) {
+               function Hx(...xx) {
+                 for (Yx(xx[ax[13]] = ax[2], xx[ax[5]] = [], xx[ax[25]] = ax[1], xx[ax[4]] = xx[ax[1]].length, xx[ax[84]] = ax[16], xx[ax[8]] = ax[16]); xx[ax[25]] < xx[ax[4]];) Yx(xx[ax[84]] = xx[ax[1]].charCodeAt(xx[ax[25]]++), xx[ax[84]] >= ax[85] && xx[ax[84]] <= ax[86] && xx[ … [truncated]
+                 return xx[ax[5]]
+               }
```

#### 1844. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13618-L13620` → after: `L13689-L13706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13689-L13706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13689-L13706) · [Before (L13618-L13620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13618-L13620)

```diff
-         function ds(...ss) {
-           return ss[Ns[4]] = Ns[1], typeof es[ss[Ns[0]]] === Ns[10] ? es[ss[Ns[0]]] = Ls(ns[ss[Ns[0]]]) : es[ss[Ns[0]]]
-         }
+               function Ox(...xx) {
+                 if (xx[ax[13]] = ax[2], xx[ax[1]] >= ax[85] && xx[ax[1]] <= ax[89]) {
+                   function Hx(xx) {
+                     var Hx, Ox, rx, Kx, hx, cx, Jx;
+                     for (Yx(Hx = "" + (xx || ""), Ox = Hx.length, rx = [], Kx = ax[1], hx = ax[1], cx = -ax[2]), Jx = ax[1]; Jx < Ox; Jx++) {
+                       var tx = 'H6cq&@Gg`fbI<s$MlL+.~U:J?r*A3B7ZvS,4%zVP8{utW9YwO0(aF)R5NhC1n[p2jEX=|e_oi"dQmy]!xk}DT^#K>/;'.indexOf(Hx[Jx]);
+                       if (tx !== -ax[2])
+                         if (cx < ax[1]) cx = tx;
+                         else {
+                           Yx(cx += tx * ax[28], Kx |= cx << hx, hx += (cx & ax[30]) > ax[31] ? ax[32] : ax[33]);
+                           do {
+                             Yx(rx.push(Kx & ax[12]), Kx >>= ax[11], hx -= ax[11])
+                           } while (hx > ax[7]);
+                           cx = -ax[2]
+                         }
+                     }
+ ... (2 more added lines; see GitHub link above)
```

#### 1845. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13622-L13632` → after: `L13708-L13802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13708-L13802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13708-L13802) · [Before (L13622-L13632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13622-L13632)

```diff
-         function ts(...ss) {
-           ks(ss[Ns[4]] = Ns[0], ss[Ns[36]] = function(...ss) {
-             if (ks(ss[Ns[4]] = Ns[1], ss[Ns[1]] = ss[Ns[0]].length), ss[Ns[1]] < Ns[34]) return Ns[0];
-             if (ks(ss[Ns[34]] = Math.max(...ss[Ns[0]]), ss[Ns[48]] = Math.min(...ss[Ns[0]])), ss[Ns[34]] === ss[Ns[48]]) return Ns[0];
-             for (ks(ss[Ns[7]] = Array(ss[Ns[1]] - Ns[1]).fill(Number.MAX_SAFE_INTEGER), ss[Ns[50]] = Array(ss[Ns[1]] - Ns[1]).fill(Number.MIN_SAFE_INTEGER), ss[Ns[49]] = Math.ceil((ss[Ns[34]] - ss[Ns[48]]) / (ss[Ns[1]] - Ns[1])), ss[Ns[38]] = Ns[0]), ss[Ns[2]] = Ns[0]; ss[Ns[2]]  … [truncated]
-             for (ks(ss[Ns[37]] = Number.MIN_SAFE_INTEGER, ss[Ns[28]] = ss[Ns[48]]), ss[Ns[51]] = Ns[0]; ss[Ns[51]] < ss[Ns[1]] - Ns[1]; ss[Ns[51]]++) ss[Ns[7]][ss[Ns[51]]] === Number.MAX_SAFE_INTEGER && ss[Ns[50]][ss[Ns[51]]] === Number.MIN_SAFE_INTEGER || ks(ss[Ns[37]] = Math.ma … [truncated]
-             return ss[Ns[37]] = Math.max(ss[Ns[37]], ss[Ns[34]] - ss[Ns[28]]), ss[Ns[37]]
-           }, console.log(ss[Ns[36]]))
-         }
-         ds(Ns[67]) in Cs && ts();
-         if (!(ss[Ns[14]][ds(Ns[52]) + Ns[38]][Ns[0]] !== Ns[0] || ss[Ns[14]][ds(Ns[52]) + Ns[38]][Ns[1]] !== Ns[0] || ss[Ns[14]][ds(Ns[52]) + Ns[38]][Ns[34]] !== Ns[0])) {
+                   function Ox(...xx) {
+                     return xx[ax[13]] = ax[2], typeof fx[xx[ax[1]]] === ax[14] ? fx[xx[ax[1]]] = Hx(Tx[xx[ax[1]]]) : fx[xx[ax[1]]]
+                   }
+                   throw Error(ux(140) + Ox(141) + Ox(142) + xx[ax[1]].toString(ax[35]).toUpperCase() + (Ox(143) + Ox(144) + Ox(145) + Ox(146)))
+                 }
+               }
+ 
+               function rx(Hx, Ox) {
+                 return xx[ax[2]](Hx >> Ox & ax[19] | ax[56])
+               }
+ 
+               function Kx(...Hx) {
+                 return Hx[ax[13]] = ax[2], (Hx[ax[1]] & ax[136]) == ax[1] ? xx[ax[2]](Hx[ax[1]]) : (Hx[-ax[90]] = "", (Hx[ax[1]] & ax[137]) == ax[1] ? Hx[-ax[90]] = xx[ax[2]](Hx[ax[1]] >> ax[9] & ax[55] | ax[91]) : (Hx[ax[1]] & ax[138]) == ax[1] ? Yx(Ox(Hx[ax[1]]), Hx[-ax[90]] =  … [truncated]
+               }
+ 
+               function hx(...Hx) {
+ ... (79 more added lines; see GitHub link above)
```

#### 1846. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13634-L13636` → after: `L13804-L13806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13804-L13806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13804-L13806) · [Before (L13634-L13636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13634-L13636)

```diff
-             for (ks(ss[Ns[4]] = Ns[1], ss[Ns[55]] = 'feMvS0hBJPrWkqx]IO<?%u"GZD2E;F:&yH{|d1b_~tj7>V+Qnsc@!.[/iUw$LYmN8)l#5RK*=4`paXg6C(o,39zAT^}', ss[Ns[34]] = "" + (ss[Ns[0]] || ""), ss[Ns[53]] = ss[Ns[34]].length, ss[Ns[7]] = [], ss[Ns[57]] = Ns[0], ss[Ns[46]] = Ns[0], ss[-Ns[5 … [truncated]
-               if (ss[-Ns[54]] = ss[Ns[55]].indexOf(ss[Ns[34]][ss[Ns[23]]]), ss[-Ns[54]] !== -Ns[1])
-                 if (ss[-Ns[56]] < Ns[0]) ss[-Ns[56]] = ss[-Ns[54]];
+             for (Yx(xx[ax[13]] = ax[2], xx[ax[2]] = 'H,0}:[x^@(8BUEfIQ>7wa14oq)ZCX3#%MmyV`Nt~j!Wd2=.b5|vDARr]/lku_69zYe<LF+P&h;Tc$Jn{*GgiKSOs"p?', xx[ax[25]] = "" + (xx[ax[1]] || ""), xx[ax[24]] = xx[ax[25]].length, xx[ax[17]] = [], xx[ax[8]] = ax[1], xx[ax[9]] = ax[1], xx[ax[7]] … [truncated]
+               if (xx[ax[26]] = xx[ax[2]].indexOf(xx[ax[25]][xx[ax[3]]]), xx[ax[26]] !== -ax[2])
+                 if (xx[ax[7]] < ax[1]) xx[ax[7]] = xx[ax[26]];
```

#### 1847. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13638` → after: `L13808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13808) · [Before (L13638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13638)

```diff
-                   ks(ss[-Ns[56]] += ss[-Ns[54]] * Ns[27], ss[Ns[57]] |= ss[-Ns[56]] << ss[Ns[46]], ss[Ns[46]] += (ss[-Ns[56]] & Ns[30]) > Ns[31] ? Ns[32] : Ns[33]);
+                   Yx(xx[ax[7]] += xx[ax[26]] * ax[28], xx[ax[8]] |= xx[ax[7]] << xx[ax[9]], xx[ax[9]] += (xx[ax[7]] & ax[30]) > ax[31] ? ax[32] : ax[33]);
```

#### 1848. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13640-L13643` → after: `L13810-L13817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13810-L13817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13810-L13817) · [Before (L13640-L13643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13640-L13643)

```diff
-                     ks(ss[Ns[7]].push(ss[Ns[57]] & Ns[3]), ss[Ns[57]] >>= Ns[2], ss[Ns[46]] -= Ns[2])
-                   } while (ss[Ns[46]] > Ns[18]);
-                   ss[-Ns[56]] = -Ns[1]
-                 } return ss[-Ns[56]] > -Ns[1] && ss[Ns[7]].push((ss[Ns[57]] | ss[-Ns[56]] << ss[Ns[46]]) & Ns[3]), Gs(ss[Ns[7]])
+                     Yx(xx[ax[17]].push(xx[ax[8]] & ax[12]), xx[ax[8]] >>= ax[11], xx[ax[9]] -= ax[11])
+                   } while (xx[ax[9]] > ax[7]);
+                   xx[ax[7]] = -ax[2]
+                 } return xx[ax[7]] > -ax[2] && xx[ax[17]].push((xx[ax[8]] | xx[ax[7]] << xx[ax[9]]) & ax[12]), zx(xx[ax[17]])
+           }
+ 
+           function bx(xx) {
+             return typeof fx[xx] === ax[14] ? fx[xx] = Gx(Tx[xx]) : fx[xx]
```

#### 1849. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13647` → after: `L13821-L13837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13821-L13837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13821-L13837) · [Before (L13647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13647)

```diff
-             return ss[Ns[4]] = Ns[1], typeof es[ss[Ns[0]]] === Ns[10] ? es[ss[Ns[0]]] = rs(ns[ss[Ns[0]]]) : es[ss[Ns[0]]]
+             function Hx(...xx) {
+               return xx[ax[13]] = ax[2], xx[ax[1]][ax[2]] * ax[72] + (xx[ax[1]][ax[1]] < ax[1] ? ax[71] | xx[ax[1]][ax[1]] : xx[ax[1]][ax[1]])
+             }
+ 
+             function Ox(...xx) {
+               switch (xx[ax[13]] = ax[2], ((xx[ax[1]] & ax[71]) !== ax[1]) * ax[2] + (xx[ax[1]] < ax[1]) * ax[15]) {
+                 case ax[1]:
+                   return [xx[ax[1]] % ax[71], Math.trunc(xx[ax[1]] / ax[72])];
+                 case ax[2]:
+                   return [xx[ax[1]] % ax[71] - ax[71], Math.trunc(xx[ax[1]] / ax[72]) + ax[2]];
+                 case ax[15]:
+                   return [((xx[ax[1]] + ax[71]) % ax[71] + ax[71]) % ax[71], Math.round(xx[ax[1]] / ax[72])];
+                 case ax[24]:
+                   return [xx[ax[1]] % ax[71], Math.trunc(xx[ax[1]] / ax[72])]
+               }
+             }
+ ... (1 more added lines; see GitHub link above)
```

#### 1850. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13649-L13650` → after: `L13839-L13841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13839-L13841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13839-L13841) · [Before (L13649-L13650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13649-L13650)

```diff
-           const Is = ls()[us(109) + "t"](ss[Ns[14]][Ns[47]], ss[Ns[40]][Ns[58]]);
-           if (Is > Ns[12] * fs[us(Ns[59]) + us(Ns[60]) + Ns[39]] * fs[us(Ns[59]) + us(Ns[60]) + Ns[39]]) {
+           bx(156) + "w" in Wx && Mx();
+           const Qx = Jx()[bx(ax[116]) + "t"](xx[ax[8]][ax[76]], xx[ax[24]][ax[113]]);
+           if (Qx > ax[17] * Ox[bx(ax[95]) + bx(ax[114]) + ax[51]] * Ox[bx(ax[95]) + bx(ax[114]) + ax[51]]) {
```

#### 1851. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13652-L13654` → after: `L13843-L13845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13843-L13845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13843-L13845) · [Before (L13652-L13654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13652-L13654)

```diff
-               for (ks(ss[Ns[4]] = Ns[1], ss[Ns[1]] = 'f6d_8^2P1Om%jot(c#vr<pCeX{gW3TbBJ;S>5?uw$kL]xn~M9+|7D)!,Q}y`/H&4Z.aNVq*@:z=F0["GhEUlKsYAiRI', ss[Ns[5]] = "" + (ss[Ns[0]] || ""), ss[Ns[24]] = ss[Ns[5]].length, ss[Ns[7]] = [], ss[-Ns[52]] = Ns[0], ss[-Ns[62]] = Ns[0], ss[Ns[3 … [truncated]
-                 if (ss[-Ns[61]] = ss[Ns[1]].indexOf(ss[Ns[5]][ss[Ns[6]]]), ss[-Ns[61]] !== -Ns[1])
-                   if (ss[Ns[38]] < Ns[0]) ss[Ns[38]] = ss[-Ns[61]];
+               for (Yx(xx[ax[13]] = ax[2], xx[ax[115]] = '.dcOHVEmz!L%Cto9M=XKSPnhBx*<vu?5|a"Aw2kqINRy[6r;jT)3&1]Q{GWlgf0>}:/ep4U7$YFiDJ~,(8#+`Zb_^@s', xx[ax[15]] = "" + (xx[ax[1]] || ""), xx[ax[4]] = xx[ax[15]].length, xx[ax[34]] = [], xx[ax[51]] = ax[1], xx[ax[45]] = ax[1], xx[a … [truncated]
+                 if (xx[ax[44]] = xx[ax[115]].indexOf(xx[ax[15]][xx[ax[11]]]), xx[ax[44]] !== -ax[2])
+                   if (xx[ax[27]] < ax[1]) xx[ax[27]] = xx[ax[44]];
```

#### 1852. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13656` → after: `L13847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13847) · [Before (L13656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13656)

```diff
-                     ks(ss[Ns[38]] += ss[-Ns[61]] * Ns[27], ss[-Ns[52]] |= ss[Ns[38]] << ss[-Ns[62]], ss[-Ns[62]] += (ss[Ns[38]] & Ns[30]) > Ns[31] ? Ns[32] : Ns[33]);
+                     Yx(xx[ax[27]] += xx[ax[44]] * ax[28], xx[ax[51]] |= xx[ax[27]] << xx[ax[45]], xx[ax[45]] += (xx[ax[27]] & ax[30]) > ax[31] ? ax[32] : ax[33]);
```

#### 1853. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13658-L13661` → after: `L13849-L13856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13849-L13856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13849-L13856) · [Before (L13658-L13661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13658-L13661)

```diff
-                       ks(ss[Ns[7]].push(ss[-Ns[52]] & Ns[3]), ss[-Ns[52]] >>= Ns[2], ss[-Ns[62]] -= Ns[2])
-                     } while (ss[-Ns[62]] > Ns[18]);
-                     ss[Ns[38]] = -Ns[1]
-                   } return ss[Ns[38]] > -Ns[1] && ss[Ns[7]].push((ss[-Ns[52]] | ss[Ns[38]] << ss[-Ns[62]]) & Ns[3]), Gs(ss[Ns[7]])
+                       Yx(xx[ax[34]].push(xx[ax[51]] & ax[12]), xx[ax[51]] >>= ax[11], xx[ax[45]] -= ax[11])
+                     } while (xx[ax[45]] > ax[7]);
+                     xx[ax[27]] = -ax[2]
+                   } return xx[ax[27]] > -ax[2] && xx[ax[34]].push((xx[ax[51]] | xx[ax[27]] << xx[ax[45]]) & ax[12]), zx(xx[ax[34]])
+             }
+ 
+             function sx(...xx) {
+               return xx[ax[13]] = ax[2], typeof fx[xx[ax[1]]] === ax[14] ? fx[xx[ax[1]]] = mx(Tx[xx[ax[1]]]) : fx[xx[ax[1]]]
```

#### 1854. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13665` → after: `L13860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13860) · [Before (L13665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13665)

```diff
-               return ss[Ns[4]] = Ns[1], typeof es[ss[Ns[0]]] === Ns[10] ? es[ss[Ns[0]]] = ps(ns[ss[Ns[0]]]) : es[ss[Ns[0]]]
+               xx[ax[13]] = ax[1]
```

#### 1855. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13667` → after: `L13862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13862) · [Before (L13667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13667)

```diff
-             ks(ss[Ns[40]][xs(112)] = Ns[0], ss[Ns[40]][Ns[63]] = Math[xs(113)](Is))
+             sx(160) + "B" in Wx && nx(), Yx(xx[ax[24]][sx(161)] = ax[1], xx[ax[24]][ax[118]] = Math[sx(162)](Qx))
```

#### 1856. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13671` → after: `L13866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13866) · [Before (L13671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13671)

```diff
-       if (ss[Ns[36]] = Ns[1], ss[Ns[40]][Ns[63]] > Ns[0]) {
+       if (xx[ax[57]] = ax[2], xx[ax[24]][ax[118]] > ax[1]) {
```

#### 1857. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13673-L13675` → after: `L13868-L13870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13868-L13870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13868-L13870) · [Before (L13673-L13675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13673-L13675)

```diff
-           for (ks(ss[Ns[4]] = Ns[1], ss[Ns[65]] = ':FjcKkLomiA+H16~BY$?3h4w,vPx[fg75(/yMp!RrsDCl2{nuG%0Q_TXe*@])>`U";NS9O#db&JEWIz8V.=aq^}t|Z<', ss[Ns[34]] = "" + (ss[Ns[0]] || ""), ss[Ns[64]] = ss[Ns[34]].length, ss[Ns[12]] = [], ss[Ns[39]] = Ns[0], ss[-Ns[55]] = Ns[0], ss[Ns[18 … [truncated]
-             if (ss[Ns[25]] = ss[Ns[65]].indexOf(ss[Ns[34]][ss[Ns[2]]]), ss[Ns[25]] !== -Ns[1])
-               if (ss[Ns[18]] < Ns[0]) ss[Ns[18]] = ss[Ns[25]];
+           for (Yx(xx[ax[13]] = ax[2], xx[-ax[122]] = 'M,AqrWsS@e`ct]$_pUulmfOT!D1=3G{gaCE.Hv7PQ|>6[I#+YkN}(obzj5"ZXy8Bxw*?hVLKnR&J~dFi09);4%</2:^', xx[ax[15]] = "" + (xx[ax[1]] || ""), xx[-ax[121]] = xx[ax[15]].length, xx[ax[17]] = [], xx[ax[8]] = ax[1], xx[ax[119]] = ax[1], xx[a … [truncated]
+             if (xx[ax[26]] = xx[-ax[122]].indexOf(xx[ax[15]][xx[-ax[120]]]), xx[ax[26]] !== -ax[2])
+               if (xx[ax[7]] < ax[1]) xx[ax[7]] = xx[ax[26]];
```

#### 1858. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13677` → after: `L13872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13872) · [Before (L13677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13677)

```diff
-                 ks(ss[Ns[18]] += ss[Ns[25]] * Ns[27], ss[Ns[39]] |= ss[Ns[18]] << ss[-Ns[55]], ss[-Ns[55]] += (ss[Ns[18]] & Ns[30]) > Ns[31] ? Ns[32] : Ns[33]);
+                 Yx(xx[ax[7]] += xx[ax[26]] * ax[28], xx[ax[8]] |= xx[ax[7]] << xx[ax[119]], xx[ax[119]] += (xx[ax[7]] & ax[30]) > ax[31] ? ax[32] : ax[33]);
```

#### 1859. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13679-L13682` → after: `L13874-L13877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13874-L13877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13874-L13877) · [Before (L13679-L13682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13679-L13682)

```diff
-                   ks(ss[Ns[12]].push(ss[Ns[39]] & Ns[3]), ss[Ns[39]] >>= Ns[2], ss[-Ns[55]] -= Ns[2])
-                 } while (ss[-Ns[55]] > Ns[18]);
-                 ss[Ns[18]] = -Ns[1]
-               } return ss[Ns[18]] > -Ns[1] && ss[Ns[12]].push((ss[Ns[39]] | ss[Ns[18]] << ss[-Ns[55]]) & Ns[3]), Gs(ss[Ns[12]])
+                   Yx(xx[ax[17]].push(xx[ax[8]] & ax[12]), xx[ax[8]] >>= ax[11], xx[ax[119]] -= ax[11])
+                 } while (xx[ax[119]] > ax[7]);
+                 xx[ax[7]] = -ax[2]
+               } return xx[ax[7]] > -ax[2] && xx[ax[17]].push((xx[ax[8]] | xx[ax[7]] << xx[ax[119]]) & ax[12]), zx(xx[ax[17]])
```

#### 1860. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13686` → after: `L13881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13881) · [Before (L13686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13686)

```diff
-           return ss[Ns[4]] = Ns[1], typeof es[ss[Ns[0]]] === Ns[10] ? es[ss[Ns[0]]] = qs(ns[ss[Ns[0]]]) : es[ss[Ns[0]]]
+           return xx[ax[13]] = ax[2], typeof fx[xx[ax[1]]] === ax[14] ? fx[xx[ax[1]]] = lx(Tx[xx[ax[1]]]) : fx[xx[ax[1]]]
```

#### 1861. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13688-L13725` → after: `L13883-L13887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13883-L13887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13883-L13887) · [Before (L13688-L13725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13688-L13725)

```diff
- 
-         function is(...ss) {
-           var Qs;
-           ks(ss[Ns[4]] = Ns[0], Qs = function(...ss) {
-             ks(ss[Ns[4]] = Ns[1], this.gH = ss[Ns[0]], this.length = Ns[0], this.map = {}, this.head = Ns[21], this.tail = Ns[21])
-           }, Qs.prototype.get = function(...ss) {
-             var Qs;
-             return ks(ss[Ns[4]] = Ns[1], Qs = this.map[ss[Ns[0]]]), Qs ? (this.remove(Qs), this.insert(Qs.key, Qs.val), Qs.val) : -Ns[1]
-           }, Qs.prototype.put = function(...ss) {
-             ks(ss[Ns[4]] = Ns[34], this.map[ss[Ns[0]]] ? (this.remove(this.map[ss[Ns[0]]]), this.insert(ss[Ns[0]], ss[Ns[1]])) : this.length === this.gH ? (this.remove(this.head), this.insert(ss[Ns[0]], ss[Ns[1]])) : (this.insert(ss[Ns[0]], ss[Ns[1]]), this.length++))
-           }, Qs.prototype.remove = function(...ss) {
-             ks(ss[Ns[4]] = Ns[1], ss[Ns[36]] = ss[Ns[0]].prev, ss[-Ns[66]] = ss[Ns[0]].next), ss[-Ns[66]] && (ss[-Ns[66]].prev = ss[Ns[36]]), ss[Ns[36]] && (ss[Ns[36]].next = ss[-Ns[66]]), this.head === ss[Ns[0]] && (this.head = ss[-Ns[66]]), this.tail === ss[Ns[0]] && (this.tail … [truncated]
-           }, Qs.prototype.insert = function(...ss) {
-             ks(ss[Ns[4]] = Ns[34], ss[Ns[16]] = new List(ss[Ns[0]], ss[Ns[1]]), this.tail ? (this.tail.next = ss[Ns[16]], ss[Ns[16]].prev = this.tail, this.tail = ss[Ns[16]]) : (this.tail = ss[Ns[16]], this.head = ss[Ns[16]]), this.map[ss[Ns[0]]] = ss[Ns[16]])
-           }, console.log(Qs))
-         }
- ... (22 more removed lines; see GitHub link above)
+         xx[ax[17]][Hx(ax[124])] < ax[1] && (xx[ax[57]] = ax[24]), xx[ax[24]][ax[118]] -= Ox[ex(164) + ex(165) + ex(ax[75]) + ex(167) + "ck"]
+       }
+       const rx = Ox[Hx(168) + ax[125]] + xx[ax[24]][Hx(169)];
+       Yx(xx[ax[110]] = Jx()[Hx(ax[123])](xx[ax[24]][ax[113]]) + xx[ax[17]][Hx(ax[124])] * rx * Ox[Hx(170)] * xx[ax[57]], xx[ax[110]] = Ix[ax[25]][Hx(171)](xx[ax[110]], Ox[Hx(ax[41]) + ax[125]], rx), xx[ax[24]][Hx(ax[115])]++);
+       const hx = xx[ax[7]] / 1e3,
```

#### 1862. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13727` → after: `L13889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13889) · [Before (L13727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13727)

```diff
-       if (ks(ls()[Qs(129)](Ks, ss[Ns[12]][Qs(Ns[41])]), ls()[Qs(Ns[84]) + Qs(Ns[85])](Ks, Ks), ls()[Qs(Ns[83])](Ks, Ks, ss[Ns[5]]), ss[-Ns[78]] = Ns[1]), ss[Ns[40]][Qs(Ns[54])] < fs[Qs(Ns[86]) + Qs(Ns[87]) + Qs(Ns[88])]) {
+       if (Yx(Jx()[Hx(ax[126])](cx, xx[ax[17]][Hx(ax[39])]), Jx()[Hx(ax[23]) + Hx(ax[153])](cx, cx), Jx()[Hx(ax[152])](cx, cx, xx[ax[110]]), xx[-ax[79]] = ax[2]), xx[ax[24]][Hx(ax[115])] < Ox[Hx(ax[154]) + Hx(ax[143]) + Hx(ax[155])]) {
```

#### 1863. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13729-L13731` → after: `L13891-L13893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13891-L13893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13891-L13893) · [Before (L13729-L13731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13729-L13731)

```diff
-           for (ks(ss[Ns[4]] = Ns[1], ss[-Ns[73]] = 'ZuKNYjcEOqQko8[*T|^A;{.e`V>4!)t1_=hJ(F?]LlS<}v65w"g@&br$nzBCpW~R#:GxX%7d3aim,H9+/yIfP2sMDU0', ss[-Ns[12]] = "" + (ss[Ns[0]] || ""), ss[Ns[74]] = ss[-Ns[12]].length, ss[Ns[7]] = [], ss[Ns[75]] = Ns[0], ss[Ns[76]] = Ns[0], ss[Ns[1 … [truncated]
-             if (ss[Ns[37]] = ss[-Ns[73]].indexOf(ss[-Ns[12]][ss[Ns[2]]]), ss[Ns[37]] !== -Ns[1])
-               if (ss[Ns[18]] < Ns[0]) ss[Ns[18]] = ss[Ns[37]];
+           for (Yx(xx[ax[13]] = ax[2], xx[ax[2]] = 'Y9ZonmNLKBIAWQkhEUigqjD~d0]v=aw2X?;s#l$b>tu_V/r%S{"p<fJx}Pe):,8!+`7[|T@c*4MFC.yz65G&3^RO1H(', xx[ax[15]] = "" + (xx[ax[1]] || ""), xx[ax[24]] = xx[ax[15]].length, xx[ax[17]] = [], xx[ax[8]] = ax[1], xx[-ax[17]] = ax[1], xx[ax[7]] … [truncated]
+             if (xx[ax[26]] = xx[ax[2]].indexOf(xx[ax[15]][xx[ax[3]]]), xx[ax[26]] !== -ax[2])
+               if (xx[ax[7]] < ax[1]) xx[ax[7]] = xx[ax[26]];
```

#### 1864. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13733` → after: `L13895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13895) · [Before (L13733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13733)

```diff
-                 ks(ss[Ns[18]] += ss[Ns[37]] * Ns[27], ss[Ns[75]] |= ss[Ns[18]] << ss[Ns[76]], ss[Ns[76]] += (ss[Ns[18]] & Ns[30]) > Ns[31] ? Ns[32] : Ns[33]);
+                 Yx(xx[ax[7]] += xx[ax[26]] * ax[28], xx[ax[8]] |= xx[ax[7]] << xx[-ax[17]], xx[-ax[17]] += (xx[ax[7]] & ax[30]) > ax[31] ? ax[32] : ax[33]);
```

#### 1865. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13735-L13738` → after: `L13897-L13900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13897-L13900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13897-L13900) · [Before (L13735-L13738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13735-L13738)

```diff
-                   ks(ss[Ns[7]].push(ss[Ns[75]] & Ns[3]), ss[Ns[75]] >>= Ns[2], ss[Ns[76]] -= Ns[2])
-                 } while (ss[Ns[76]] > Ns[18]);
-                 ss[Ns[18]] = -Ns[1]
-               } return ss[Ns[18]] > -Ns[1] && ss[Ns[7]].push((ss[Ns[75]] | ss[Ns[18]] << ss[Ns[76]]) & Ns[3]), Gs(ss[Ns[7]])
+                   Yx(xx[ax[17]].push(xx[ax[8]] & ax[12]), xx[ax[8]] >>= ax[11], xx[-ax[17]] -= ax[11])
+                 } while (xx[-ax[17]] > ax[7]);
+                 xx[ax[7]] = -ax[2]
+               } return xx[ax[7]] > -ax[2] && xx[ax[17]].push((xx[ax[8]] | xx[ax[7]] << xx[-ax[17]]) & ax[12]), zx(xx[ax[17]])
```

#### 1866. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13741-L13742` → after: `L13903-L13904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13903-L13904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13903-L13904) · [Before (L13741-L13742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13741-L13742)

```diff
-         function zs(...ss) {
-           return ss[Ns[4]] = Ns[1], typeof es[ss[Ns[0]]] === Ns[10] ? es[ss[Ns[0]]] = Es(ns[ss[Ns[0]]]) : es[ss[Ns[0]]]
+         function Ex(xx) {
+           return typeof fx[xx] === ax[14] ? fx[xx] = px(Tx[xx]) : fx[xx]
```

#### 1867. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13763-L13774` → after: `L13923-L13924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13923-L13924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13923-L13924) · [Before (L13763-L13774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13763-L13774)

```diff
-               return ss[Ns[4]] = Ns[1], typeof es[ss[Ns[0]]] === Ns[10] ? es[ss[Ns[0]]] = function(...ss) {
-                 for (ks(ss[Ns[4]] = Ns[1], ss[Ns[1]] = 'uGPeHpsAWDXkLJZbEBrx`:^i3V1v(6)/.}79&"wYFfI@n!jy|<5C~QOa0gUl]*$tdK%mS>=Rc;q2hTN#{8?[o4_z+M,', ss[Ns[79]] = "" + (ss[Ns[0]] || ""), ss[Ns[40]] = ss[Ns[79]].length, ss[Ns[12]] = [], ss[Ns[39]] = Ns[0], ss[Ns[82]] = Ns[0], ss[N … [truncated]
-                   if (ss[Ns[81]] = ss[Ns[1]].indexOf(ss[Ns[79]][ss[Ns[80]]]), ss[Ns[81]] !== -Ns[1])
-                     if (ss[Ns[38]] < Ns[0]) ss[Ns[38]] = ss[Ns[81]];
-                     else {
-                       ks(ss[Ns[38]] += ss[Ns[81]] * Ns[27], ss[Ns[39]] |= ss[Ns[38]] << ss[Ns[82]], ss[Ns[82]] += (ss[Ns[38]] & Ns[30]) > Ns[31] ? Ns[32] : Ns[33]);
-                       do {
-                         ks(ss[Ns[12]].push(ss[Ns[39]] & Ns[3]), ss[Ns[39]] >>= Ns[2], ss[Ns[82]] -= Ns[2])
-                       } while (ss[Ns[82]] > Ns[18]);
-                       ss[Ns[38]] = -Ns[1]
-                     } return ss[Ns[38]] > -Ns[1] && ss[Ns[12]].push((ss[Ns[39]] | ss[Ns[38]] << ss[Ns[82]]) & Ns[3]), Gs(ss[Ns[12]])
-               }(ns[ss[Ns[0]]]) : es[ss[Ns[0]]]
+               for (Yx(xx[ax[13]] = ax[2], xx[ax[133]] = [], xx[ax[130]] = ax[1], xx[ax[42]] = xx[ax[1]].length, xx[ax[131]] = ax[16], xx[ax[51]] = ax[16]); xx[ax[130]] < xx[ax[42]];) Yx(xx[ax[131]] = xx[ax[1]].charCodeAt(xx[ax[130]]++), xx[ax[131]] >= ax[85] && xx[ax[131]] <= ax[ … [truncated]
+               return xx[ax[133]]
```

#### 1868. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13778-L13783` → after: `L13928-L13946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13928-L13946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13928-L13946) · [Before (L13778-L13783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13778-L13783)

```diff
-               if (ss[Ns[4]] = Ns[1], !ss[Ns[0]]) return -Ns[1];
-               const Qs = fs(ss[Ns[0]].left),
-                 Ts = fs(ss[Ns[0]].right),
-                 ws = Math.abs(Qs - Ts);
-               if (Qs === 1 / 0 || Ts === 1 / 0 || ws > Ns[1]) return 1 / 0;
-               return Math.max(Qs, Ts) + Ns[1]
+               if (xx[ax[13]] = ax[2], xx[ax[1]] >= ax[85] && xx[ax[1]] <= ax[89]) {
+                 function Ox(...xx) {
+                   for (Yx(xx[ax[13]] = ax[2], xx[-ax[84]] = 'YerDLbJA1R%O)}+W,`|=w.7kzu6N3Qa@<K/h&p!9jG5#sHI?:VX[T(d$PflZxmEgSBt];*n4_^"c>CoF{i~Uqyv20M8', xx[-ax[135]] = "" + (xx[ax[1]] || ""), xx[ax[24]] = xx[-ax[135]].length, xx[ax[34]] = [], xx[ax[51]] = ax[1], xx[ax[45]] = ax … [truncated]
+                     if (xx[ax[73]] = xx[-ax[84]].indexOf(xx[-ax[135]][xx[ax[11]]]), xx[ax[73]] !== -ax[2])
+                       if (xx[ax[130]] < ax[1]) xx[ax[130]] = xx[ax[73]];
+                       else {
+                         Yx(xx[ax[130]] += xx[ax[73]] * ax[28], xx[ax[51]] |= xx[ax[130]] << xx[ax[45]], xx[ax[45]] += (xx[ax[130]] & ax[30]) > ax[31] ? ax[32] : ax[33]);
+                         do {
+                           Yx(xx[ax[34]].push(xx[ax[51]] & ax[12]), xx[ax[51]] >>= ax[11], xx[ax[45]] -= ax[11])
+                         } while (xx[ax[45]] > ax[7]);
+                         xx[ax[130]] = -ax[2]
+                       } return xx[ax[130]] > -ax[2] && xx[ax[34]].push((xx[ax[51]] | xx[ax[130]] << xx[ax[45]]) & ax[12]), zx(xx[ax[34]])
+                 }
+ 
+                 function rx(...xx) {
+                   return xx[ax[13]] = ax[2], typeof fx[xx[ax[1]]] === ax[14] ? fx[xx[ax[1]]] = Ox(Tx[xx[ax[1]]]) : fx[xx[ax[1]]]
+ ... (3 more added lines; see GitHub link above)
```

#### 1869. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13785-L13803` → after: `L13948-L13950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13948-L13950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13948-L13950) · [Before (L13785-L13803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13785-L13803)

```diff
-             ss[Ns[4]] = Ns[0], window[Qs(144) + Qs(145) + Qs(146) + "_"] = {
-               buildCharacterMap: function(...ss) {
-                 ss[Ns[4]] = Ns[1];
-                 const Qs = {};
-                 for (let fs of ss[Ns[0]].replace(/[^w]/g, "").toLowerCase()) Qs[fs] = Qs[fs] + Ns[1] || Ns[1];
-                 return Qs
-               },
-               isAnagrams: function(...ss) {
-                 ss[Ns[4]] = Ns[34];
-                 const Qs = buildCharMap(ss[Ns[0]]),
-                   fs = buildCharMap(ss[Ns[1]]);
-                 for (let Ts in Qs)
-                   if (Qs[Ts] !== fs[Ts]) return Ns[68];
-                 return Object.keys(Qs).length !== Object.keys(fs).length ? Ns[68] : Ns[69]
-               },
-               isBalanced: function(...ss) {
- ... (3 more removed lines; see GitHub link above)
+ 
+             function Kx(Hx, Ox) {
+               return xx[-ax[49]](Hx >> Ox & ax[19] | ax[56])
```

#### 1870. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13805-L13806` → after: `L13952-L14029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R13952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L13952-L14029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L13952-L14029) · [Before (L13805-L13806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13805-L13806)

```diff
-           }
-           zs(143) + "v" in Cs && gs(), ks(ss[-Ns[78]] = Ns[1], ss[Ns[40]][zs(147)] = 1e5)
+ 
+             function hx(...Hx) {
+               return Hx[ax[13]] = ax[2], (Hx[ax[1]] & ax[136]) == ax[1] ? xx[-ax[49]](Hx[ax[1]]) : (Hx[ax[5]] = "", (Hx[ax[1]] & ax[137]) == ax[1] ? Hx[ax[5]] = xx[-ax[49]](Hx[ax[1]] >> ax[9] & ax[55] | ax[91]) : (Hx[ax[1]] & ax[138]) == ax[1] ? Yx(rx(Hx[ax[1]]), Hx[ax[5]] = xx[- … [truncated]
+             }
+ 
+             function cx(...Ox) {
+               if (Ox[ax[13]] = ax[1], xx[ax[25]] >= xx[ax[4]]) throw Error(Hx(ax[145]));
+               if (Yx(Ox[ax[5]] = xx[ax[34]][xx[ax[25]]] & ax[12], xx[ax[25]]++), (Ox[ax[5]] & ax[91]) == ax[56]) return Ox[ax[5]] & ax[19];
+               throw Error(function(...xx) {
+                 return xx[ax[13]] = ax[2], typeof fx[xx[ax[1]]] === ax[14] ? fx[xx[ax[1]]] = function(...xx) {
+                   for (Yx(xx[ax[13]] = ax[2], xx[ax[5]] = 'W<,8O]%mBj?uZDx@GA4}"26[f$SUe)5.NsV`Qp~rdzk=9Mt!3^/{EJX#;H>L+|nhCw1KFv&loybq:g_(P7c*RaTYiI0', xx[ax[25]] = "" + (xx[ax[1]] || ""), xx[ax[4]] = xx[ax[25]].length, xx[ax[34]] = [], xx[ax[8]] = ax[1], xx[ax[131]] = ax[1], xx … [truncated]
+                     if (xx[ax[140]] = xx[ax[5]].indexOf(xx[ax[25]][xx[ax[11]]]), xx[ax[140]] !== -ax[2])
+                       if (xx[ax[27]] < ax[1]) xx[ax[27]] = xx[ax[140]];
+                       else {
+                         Yx(xx[ax[27]] += xx[ax[140]] * ax[28], xx[ax[8]] |= xx[ax[27]] << xx[ax[131]], xx[ax[131]] += (xx[ax[27]] & ax[30]) > ax[31] ? ax[32] : ax[33]);
+                         do {
+ ... (62 more added lines; see GitHub link above)
```

#### 1871. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13810` → after: `L14034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14034) · [Before (L13810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13810)

```diff
-       ks(ls()[Qs(148)](Fs, Ks, ss[Ns[14]][Ns[47]]), ls()[Qs(Ns[83])](Fs, Fs, ss[Ns[14]][Ns[93]] * ss[-Ns[78]] / Ds), ss[Ns[14]][Qs(Ns[94]) + Qs(Ns[95])](Fs), ls()[Qs(Ns[35])](ss[Ns[40]][Ns[58]], ss[Ns[14]][Ns[47]], Ks, ss[-Ns[78]]));
+       Yx(Jx()[Hx(ax[112])](tx, cx, xx[ax[8]][ax[76]]), Jx()[Hx(ax[152])](tx, tx, xx[ax[8]][ax[156]] * xx[-ax[79]] / hx), xx[ax[8]][Hx(ax[107]) + Hx(ax[157])](tx), Jx()[Hx(204)](xx[ax[24]][ax[113]], xx[ax[8]][ax[76]], cx, xx[-ax[79]]));
```

#### 1872. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13812-L13816` → after: `L14036-L14042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14036-L14042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14036-L14042) · [Before (L13812-L13816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13812-L13816)

```diff
-       if (ks(ls()[Qs(Ns[84]) + Qs(Ns[85])](vs, ss[Ns[40]][Ns[58]]), ls()[Qs(Ns[83])](vs, vs, fs[Qs(Ns[92]) + Qs(153) + Ns[39]])), ss[Ns[40]][Qs(Ns[54])] > fs[Qs(Ns[86]) + Qs(Ns[87]) + Qs(Ns[88])]) {
-         function bs(...ss) {
-           for (ks(ss[Ns[4]] = Ns[1], ss[Ns[90]] = '9}%=0z!_6";<2:+`?17)^$,|yjgLo4B*Vu@QRX.8(aT~>vwP{xIritcdKUlCbGHeNFYkDZqpnMf3]SJE[5hW/&sOA#m', ss[Ns[34]] = "" + (ss[Ns[0]] || ""), ss[Ns[18]] = ss[Ns[34]].length, ss[-Ns[91]] = [], ss[-Ns[89]] = Ns[0], ss[Ns[46]] = Ns[0], ss[Ns[3 … [truncated]
-             if (ss[Ns[37]] = ss[Ns[90]].indexOf(ss[Ns[34]][ss[Ns[23]]]), ss[Ns[37]] !== -Ns[1])
-               if (ss[Ns[38]] < Ns[0]) ss[Ns[38]] = ss[Ns[37]];
+       if (Yx(Jx()[Hx(ax[23]) + Hx(ax[153])](Sx, xx[ax[24]][ax[113]]), Jx()[Hx(ax[152])](Sx, Sx, Ox[Hx(ax[67]) + Hx(206) + ax[51]])), xx[ax[24]][Hx(ax[115])] > Ox[Hx(ax[154]) + Hx(ax[143]) + Hx(ax[155])]) {
+         function Ux(xx) {
+           var Hx, Ox, rx, Kx, hx, cx, Jx;
+           for (Yx(Hx = "" + (xx || ""), Ox = Hx.length, rx = [], Kx = ax[1], hx = ax[1], cx = -ax[2]), Jx = ax[1]; Jx < Ox; Jx++) {
+             var tx = '(/}v0x"!:><$z.7*,?3&^AP8=G9QByRhIZdVrCc+6#~_]u|qXW[L2N1KHwYD;og)Jsl`p4ET5UbSF@nfMj%i{Otaemk'.indexOf(Hx[Jx]);
+             if (tx !== -ax[2])
+               if (cx < ax[1]) cx = tx;
```

#### 1873. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13818` → after: `L14044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14044) · [Before (L13818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13818)

```diff
-                 ks(ss[Ns[38]] += ss[Ns[37]] * Ns[27], ss[-Ns[89]] |= ss[Ns[38]] << ss[Ns[46]], ss[Ns[46]] += (ss[Ns[38]] & Ns[30]) > Ns[31] ? Ns[32] : Ns[33]);
+                 Yx(cx += tx * ax[28], Kx |= cx << hx, hx += (cx & ax[30]) > ax[31] ? ax[32] : ax[33]);
```

#### 1874. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13820-L13823` → after: `L14046-L14051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14046-L14051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14046-L14051) · [Before (L13820-L13823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13820-L13823)

```diff
-                   ks(ss[-Ns[91]].push(ss[-Ns[89]] & Ns[3]), ss[-Ns[89]] >>= Ns[2], ss[Ns[46]] -= Ns[2])
-                 } while (ss[Ns[46]] > Ns[18]);
-                 ss[Ns[38]] = -Ns[1]
-               } return ss[Ns[38]] > -Ns[1] && ss[-Ns[91]].push((ss[-Ns[89]] | ss[Ns[38]] << ss[Ns[46]]) & Ns[3]), Gs(ss[-Ns[91]])
+                   Yx(rx.push(Kx & ax[12]), Kx >>= ax[11], hx -= ax[11])
+                 } while (hx > ax[7]);
+                 cx = -ax[2]
+               }
+           }
+           return cx > -ax[2] && rx.push((Kx | cx << hx) & ax[12]), zx(rx)
```

#### 1875. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13826-L13827` → after: `L14054-L14055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14054-L14055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14054-L14055) · [Before (L13826-L13827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13826-L13827)

```diff
-         function Ws(ss) {
-           return typeof es[ss] === Ns[10] ? es[ss] = bs(ns[ss]) : es[ss]
+         function qx(...xx) {
+           return xx[ax[13]] = ax[2], typeof fx[xx[ax[1]]] === ax[14] ? fx[xx[ax[1]]] = Ux(Tx[xx[ax[1]]]) : fx[xx[ax[1]]]
```

#### 1876. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13829` → after: `L14057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14057) · [Before (L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13829)

```diff
-         vs[Ns[1]] = -fs[Qs(Ns[92]) + Ws(154) + Ns[39]]
+         Sx[ax[2]] = -Ox[Hx(ax[67]) + qx(207) + ax[51]]
```

#### 1877. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13831` → after: `L14059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14059) · [Before (L13831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13831)

```diff
-       ks(ls()[Qs(Ns[83])](vs, vs, ss[Ns[14]][Ns[93]] / Ds), ss[Ns[14]][Qs(Ns[94]) + Qs(Ns[95])](vs), ss[Ns[14]][Qs(Ns[81]) + Ns[96]] = fs[Qs(Ns[81]) + Ns[96]])
+       Yx(Jx()[Hx(ax[152])](Sx, Sx, xx[ax[8]][ax[156]] / hx), xx[ax[8]][Hx(ax[107]) + Hx(ax[157])](Sx), xx[ax[8]][Hx(ax[105]) + ax[158]] = Ox[Hx(ax[105]) + ax[158]])
```

#### 1878. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13833-L13836` → after: `L14061-L14064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14061-L14064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14061-L14064) · [Before (L13833-L13836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13833-L13836)

```diff
-     var hs = fs(39656),
-       Zs = fs(7614),
-       Ls = fs(1319),
-       ds = fs(39691);
+     var Fx = Ox(4e4),
+       ux = Ox(7779),
+       dx = Ox(1419),
+       Gx = Ox(40031);
```

#### 1879. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13843` → after: `L14071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14071) · [Before (L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13843)

```diff
-     const Xs = [200, 0, 1, 6, 3, "a", 83, "g", "e", 48, 226, 8, 255, "length", "b", "c", "d", 123, 229, "undefined", 2, 63, "fromCodePoint", 7, 12, "push", 28, 204, 205, 91, 5, 8191, 88, 13, 14, 10, 87, null, 184, 9, 217, "f", 4, !1, 231, 142, 245, "i", 98, 77, 148, 33554432, 671 … [truncated]
+     const Bx = [2, 0, 1, 199, 75, 94, 9, "g", 23, 6, 4, 8, 255, "length", "d", 35, "e", "undefined", void 0, 153, "b", "a", 63, "fromCodePoint", 7, 12, "push", 121, "c", 3, "h", "i", 91, 30, 8191, 88, 13, 14, 45, "f", 154, !1, 164, 209, 142, 201, 5, 178, 109, 127, 103, 105, 81, 2 … [truncated]
```

#### 1880. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13846-L13848` → after: `L14074-L14076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14074-L14076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14074-L14076) · [Before (L13846-L13848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13846-L13848)

```diff
-       return ss[Xs[13]] = Xs[2], typeof xs[ss[Xs[1]]] === Xs[19] ? xs[ss[Xs[1]]] = function(...ss) {
-         for (vQ(ss[Xs[13]] = Xs[2], ss[Xs[5]] = 'E<]?gi1|pA"w[G0Q,2J!7h;V(=4HlYcUxOn^_+9I@%:`TWRF3yStev{#zBau6.CsX>d8$}Pb*)q5DM&~/rZmNKkfoLj', ss[Xs[0]] = "" + (ss[Xs[1]] || ""), ss[Xs[4]] = ss[Xs[0]].length, ss[Xs[10]] = [], ss[Xs[8]] = Xs[1], ss[Xs[9]] = Xs[1], ss[Xs[7]] = -Xs[ … [truncated]
-           if (ss[Xs[6]] = ss[Xs[5]].indexOf(ss[Xs[0]][ss[Xs[3]]]), ss[Xs[6]] !== -Xs[2])
+       return xx[Bx[13]] = Bx[2], typeof nx[xx[Bx[1]]] === Bx[17] ? nx[xx[Bx[1]]] = function(...xx) {
+         for (tH(xx[Bx[13]] = Bx[2], xx[-Bx[5]] = '5ZPcG)9J7Q4M=lyshmjg(e0?zACdLuT$/Y+6x<8I1SkntW^rN%fO>Va_`~;o|&*KXR#]F"vB2UH3q@!{wb}.i[ED,:p', xx[Bx[0]] = "" + (xx[Bx[1]] || ""), xx[Bx[4]] = xx[Bx[0]].length, xx[Bx[10]] = [], xx[-Bx[8]] = Bx[1], xx[Bx[9]] = Bx[1], xx[Bx[7]] = -B … [truncated]
+           if (xx[Bx[6]] = xx[-Bx[5]].indexOf(xx[Bx[0]][xx[Bx[3]]]), xx[Bx[6]] !== -Bx[2])
```

#### 1881. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13851` → after: `L14079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14079) · [Before (L13851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13851)

```diff
-               vQ(ss[Xs[7]] += ss[Xs[6]] * Xs[29], ss[Xs[8]] |= ss[Xs[7]] << ss[Xs[9]], ss[Xs[9]] += (ss[Xs[7]] & Xs[31]) > Xs[32] ? Xs[33] : Xs[34]);
+               tH(xx[Bx[7]] += xx[Bx[6]] * Bx[32], xx[-Bx[8]] |= xx[Bx[7]] << xx[Bx[9]], xx[Bx[9]] += (xx[Bx[7]] & Bx[34]) > Bx[35] ? Bx[36] : Bx[37]);
```

#### 1882. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13853-L13854` → after: `L14081-L14082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14081-L14082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14081-L14082) · [Before (L13853-L13854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13853-L13854)

```diff
-                 vQ(ss[Xs[10]].push(ss[Xs[8]] & Xs[12]), ss[Xs[8]] >>= Xs[11], ss[Xs[9]] -= Xs[11])
-               } while (ss[Xs[9]] > Xs[23]);
+                 tH(xx[Bx[10]].push(xx[-Bx[8]] & Bx[12]), xx[-Bx[8]] >>= Bx[11], xx[Bx[9]] -= Bx[11])
+               } while (xx[Bx[9]] > Bx[24]);
```

#### 1883. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13856` → after: `L14084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14084) · [Before (L13856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13856)

```diff
-             } return ss[Xs[7]] > -Xs[2] && ss[Xs[10]].push((ss[Xs[8]] | ss[Xs[7]] << ss[Xs[9]]) & Xs[12]), Ps(ss[Xs[10]])
+             } return xx[Bx[7]] > -Bx[2] && xx[Bx[10]].push((xx[-Bx[8]] | xx[Bx[7]] << xx[Bx[9]]) & Bx[12]), gx(xx[Bx[10]])
```

#### 1884. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13861` → after: `L14089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14089) · [Before (L13861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13861)

```diff
-       return ss[Xs[13]] = Xs[2], typeof is !== Xs[19] && is ? (new is).decode(new Vs(ss[Xs[1]])) : typeof Es !== Xs[19] && Es ? Es.from(ss[Xs[1]]).toString("utf-8") : gs(ss[Xs[1]])
+       return xx[Bx[13]] = Bx[2], typeof px !== Bx[17] && px ? (new px).decode(new Ex(xx[Bx[1]])) : typeof Rx !== Bx[17] && Rx ? Rx.from(xx[Bx[1]]).toString("utf-8") : Lx(xx[Bx[1]])
```

#### 1885. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13866` → after: `L14094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14094) · [Before (L13866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13866)

```diff
-     function Ss(ss, Qs, fs, Ts = {}, ws, Ds, Ks, ls, Fs) {
+     function kx(xx, Hx, Ox, rx = {}, Kx, hx, cx, Jx) {
```

#### 1886. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13868-L13878` → after: `L14096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14096) · [Before (L13868-L13878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13868-L13878)

```diff
-           vQ(ss[Xs[13]] = Xs[1], ss[Xs[5]] = function(...Qs) {
-             return vQ(Qs[Xs[13]] = Xs[20], Qs[Xs[20]] = [], Qs[Xs[4]] = Qs[Xs[1]].length, Qs[Xs[1]].sort(((ss, Qs) => ss - Qs)), ss[-Xs[36]](Qs[Xs[20]], [], Xs[1], Qs[Xs[4]], Qs[Xs[1]], Qs[Xs[2]])), Qs[Xs[20]]
-           }, ss[-Xs[36]] = function(Qs, fs, Ts, ws, Ds, Ks) {
-             var ls, Fs = Xs[37];
-             if (!(Ks < Xs[1])) {
-               if (Ks === Xs[1]) return Qs.push(fs);
-               for (ls = Ts; ls < ws && !(Ds[ls] > Ks); ls++) ls > Ts && Ds[ls] === Ds[ls - Xs[2]] || vQ(Fs = Array.from(fs), Fs.push(Ds[ls]), ss[-Xs[36]](Qs, Fs, ls + Xs[2], ws, Ds, Ks - Ds[ls]))
-             }
-           }, console.log(ss[Xs[5]]))
-         }), Ds || (Ds = function(...ss) {
-           return ss[Xs[13]] = Xs[2], typeof xs[ss[Xs[1]]] === Xs[19] ? xs[ss[Xs[1]]] = ws(qs[ss[Xs[1]]]) : xs[ss[Xs[1]]]
+           return xx[Bx[13]] = Bx[2], typeof nx[xx[Bx[1]]] === Bx[17] ? nx[xx[Bx[1]]] = Kx(lx[xx[Bx[1]]]) : nx[xx[Bx[1]]]
```

#### 1887. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13880-L13882` → after: `L14098-L14100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14098-L14100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14098-L14100) · [Before (L13880-L13882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13880-L13882)

```diff
-           for (vQ(ss[Xs[13]] = Xs[2], ss[Xs[27]] = 'BLt)`9T.;ezx&AWhcpSN*a,Qo4G]8D^[R+3wM@vi~rqO2$y|uIP=6H>Jf?#1FEC(jXVK_g<b!lkmY%U{0Z5}d/"7:sn', ss[-Xs[26]] = "" + (ss[Xs[1]] || ""), ss[Xs[15]] = ss[-Xs[26]].length, ss[-Xs[35]] = [], ss[Xs[30]] = Xs[1], ss[Xs[3]] = Xs[1], ss[Xs[ … [truncated]
-             if (ss[-Xs[28]] = ss[Xs[27]].indexOf(ss[-Xs[26]][ss[Xs[11]]]), ss[-Xs[28]] !== -Xs[2])
-               if (ss[Xs[7]] < Xs[1]) ss[Xs[7]] = ss[-Xs[28]];
+           for (tH(xx[Bx[13]] = Bx[2], xx[Bx[21]] = '@sNMEjA[hL`4%oz.F<{c_$rQP)endWqHua+D!3v&mV1k(=#U;I,*XC562w]lxt7T~yB}:^/pGig|Sf0b>"?KRJOZ8Y9', xx[Bx[20]] = "" + (xx[Bx[1]] || ""), xx[Bx[29]] = xx[Bx[20]].length, xx[Bx[10]] = [], xx[Bx[16]] = Bx[1], xx[Bx[33]] = Bx[1], xx[Bx[7] … [truncated]
+             if (xx[Bx[31]] = xx[Bx[21]].indexOf(xx[Bx[20]][xx[Bx[30]]]), xx[Bx[31]] !== -Bx[2])
+               if (xx[Bx[7]] < Bx[1]) xx[Bx[7]] = xx[Bx[31]];
```

#### 1888. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13884` → after: `L14102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14102) · [Before (L13884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13884)

```diff
-                 vQ(ss[Xs[7]] += ss[-Xs[28]] * Xs[29], ss[Xs[30]] |= ss[Xs[7]] << ss[Xs[3]], ss[Xs[3]] += (ss[Xs[7]] & Xs[31]) > Xs[32] ? Xs[33] : Xs[34]);
+                 tH(xx[Bx[7]] += xx[Bx[31]] * Bx[32], xx[Bx[16]] |= xx[Bx[7]] << xx[Bx[33]], xx[Bx[33]] += (xx[Bx[7]] & Bx[34]) > Bx[35] ? Bx[36] : Bx[37]);
```

#### 1889. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13886-L13887` → after: `L14104-L14105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14104-L14105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14104-L14105) · [Before (L13886-L13887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13886-L13887)

```diff
-                   vQ(ss[-Xs[35]].push(ss[Xs[30]] & Xs[12]), ss[Xs[30]] >>= Xs[11], ss[Xs[3]] -= Xs[11])
-                 } while (ss[Xs[3]] > Xs[23]);
+                   tH(xx[Bx[10]].push(xx[Bx[16]] & Bx[12]), xx[Bx[16]] >>= Bx[11], xx[Bx[33]] -= Bx[11])
+                 } while (xx[Bx[33]] > Bx[24]);
```

#### 1890. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13889-L13891` → after: `L14107-L14109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14107-L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14107-L14109) · [Before (L13889-L13891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13889-L13891)

```diff
-               } return ss[Xs[7]] > -Xs[2] && ss[-Xs[35]].push((ss[Xs[30]] | ss[Xs[7]] << ss[Xs[3]]) & Xs[12]), Ps(ss[-Xs[35]])
-         }), Rs(76) + "D" in os && Ks(), vQ(ls = void 0, Fs = {
-           [Rs(Xs[49])]: function(...ss) {
+               } return xx[Bx[7]] > -Bx[2] && xx[Bx[10]].push((xx[Bx[16]] | xx[Bx[7]] << xx[Bx[33]]) & Bx[12]), gx(xx[Bx[10]])
+         }), tH(cx = void 0, Jx = {
+           [hx(113)]: function(...xx) {
```

#### 1891. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13893-L13898` → after: `L14111-L14114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14111-L14114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14111-L14114) · [Before (L13893-L13898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13893-L13898)

```diff
-               return ss[Xs[13]] = Xs[2], typeof xs[ss[Xs[1]]] === Xs[19] ? xs[ss[Xs[1]]] = function(ss) {
-                 var Qs, fs, Ts, ws, Ds, Ks, ls;
-                 for (vQ(Qs = "" + (ss || ""), fs = Qs.length, Ts = [], ws = Xs[1], Ds = Xs[1], Ks = -Xs[2]), ls = Xs[1]; ls < fs; ls++) {
-                   var Fs = 'R/G4U=A;:,XSuCmvwr%69!@ka`]~)xOc[>H|.oy2F<35Vn^P#LI(Nbh?Ej"MzZ8egs+7l0_$iTJ&1d{W*D}YQfBKptq'.indexOf(Qs[ls]);
-                   if (Fs !== -Xs[2])
-                     if (Ks < Xs[1]) Ks = Fs;
+               return xx[Bx[13]] = Bx[2], typeof nx[xx[Bx[1]]] === Bx[17] ? nx[xx[Bx[1]]] = function(...xx) {
+                 for (tH(xx[Bx[13]] = Bx[2], xx[Bx[21]] = 'hu6{]x>}[1%|<^)=.JOz"w#m*iRdAp&M24b/`sK+0FjGI:cVTZUo;(D!7Xga,QCk~89nPl?3E$LWvrfSNHBye@q5Yt_', xx[Bx[20]] = "" + (xx[Bx[1]] || ""), xx[Bx[28]] = xx[Bx[20]].length, xx[Bx[10]] = [], xx[Bx[38]] = Bx[1], xx[Bx[39]] = Bx[1], xx … [truncated]
+                   if (xx[Bx[6]] = xx[Bx[21]].indexOf(xx[Bx[20]][xx[Bx[30]]]), xx[Bx[6]] !== -Bx[2])
+                     if (xx[Bx[7]] < Bx[1]) xx[Bx[7]] = xx[Bx[6]];
```

#### 1892. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13900` → after: `L14116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14116) · [Before (L13900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13900)

```diff
-                       vQ(Ks += Fs * Xs[29], ws |= Ks << Ds, Ds += (Ks & Xs[31]) > Xs[32] ? Xs[33] : Xs[34]);
+                       tH(xx[Bx[7]] += xx[Bx[6]] * Bx[32], xx[Bx[38]] |= xx[Bx[7]] << xx[Bx[39]], xx[Bx[39]] += (xx[Bx[7]] & Bx[34]) > Bx[35] ? Bx[36] : Bx[37]);
```

#### 1893. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13902-L13907` → after: `L14118-L14121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14118-L14121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14118-L14121) · [Before (L13902-L13907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13902-L13907)

```diff
-                         vQ(Ts.push(ws & Xs[12]), ws >>= Xs[11], Ds -= Xs[11])
-                       } while (Ds > Xs[23]);
-                       Ks = -Xs[2]
-                     }
-                 }
-                 return Ks > -Xs[2] && Ts.push((ws | Ks << Ds) & Xs[12]), Ps(Ts)
+                         tH(xx[Bx[10]].push(xx[Bx[38]] & Bx[12]), xx[Bx[38]] >>= Bx[11], xx[Bx[39]] -= Bx[11])
+                       } while (xx[Bx[39]] > Bx[24]);
+                       xx[Bx[7]] = -Bx[2]
+                     } return xx[Bx[7]] > -Bx[2] && xx[Bx[10]].push((xx[Bx[38]] | xx[Bx[7]] << xx[Bx[39]]) & Bx[12]), gx(xx[Bx[10]])
```

#### 1894. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13909-L13912` → after: `L14123-L14128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14123-L14128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14123-L14128) · [Before (L13909-L13912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13909-L13912)

```diff
-             }
-             Qs(Xs[140]) in os && (module.exports = async (ss = () => {
-               throw new Error(Qs(Xs[88]))
-             }) => {
+             } [
+               [xx[Bx[40]], xx[Bx[2]], xx[Bx[28]]], xx[Bx[29]]
+             ] = wx;
+             const Ox = xx[Bx[40]][hx(Bx[57])];
+             if (Ox[Hx(Bx[120]) + Bx[58]]) Ox[Hx(120) + Hx(Bx[27]) + Hx(Bx[136]) + "es"](xx[Bx[2]], xx[Bx[28]]);
+             else {
```

#### 1895. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13914-L13916` → after: `L14130-L14132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14130-L14132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14130-L14132) · [Before (L13914-L13916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13914-L13916)

```diff
-                 for (vQ(ss[Xs[13]] = Xs[2], ss[Xs[38]] = 'AeazV"B^Xv)=&|J!ct]g?kM6L(jx:l7.nmpquEFoD}S*T2,GU_4b@Py>1%hWYwC0`$~OQ9/#d85KZ;3[fIsH<{+RrNi', ss[Xs[20]] = "" + (ss[Xs[1]] || ""), ss[Xs[15]] = ss[Xs[20]].length, ss[Xs[42]] = [], ss[Xs[40]] = Xs[1], ss[Xs[41]] = Xs[1], ss … [truncated]
-                   if (ss[Xs[39]] = ss[Xs[38]].indexOf(ss[Xs[20]][ss[Xs[11]]]), ss[Xs[39]] !== -Xs[2])
-                     if (ss[Xs[23]] < Xs[1]) ss[Xs[23]] = ss[Xs[39]];
+                 for (tH(xx[Bx[13]] = Bx[2], xx[Bx[2]] = 'eSVfoDhkXbOMrgWv1.^pKw|C0BALlaR~+J3#txUH*iq8,7NE?j`czPm;d!}_":F=(n)IG&6]T[$QYsu@52>9y4/{%<Z', xx[Bx[20]] = "" + (xx[Bx[1]] || ""), xx[Bx[29]] = xx[Bx[20]].length, xx[Bx[14]] = [], xx[Bx[16]] = Bx[1], xx[Bx[39]] = Bx[1], xx[ … [truncated]
+                   if (xx[Bx[31]] = xx[Bx[2]].indexOf(xx[Bx[20]][xx[Bx[30]]]), xx[Bx[31]] !== -Bx[2])
+                     if (xx[Bx[7]] < Bx[1]) xx[Bx[7]] = xx[Bx[31]];
```

#### 1896. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13918` → after: `L14134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14134) · [Before (L13918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13918)

```diff
-                       vQ(ss[Xs[23]] += ss[Xs[39]] * Xs[29], ss[Xs[40]] |= ss[Xs[23]] << ss[Xs[41]], ss[Xs[41]] += (ss[Xs[23]] & Xs[31]) > Xs[32] ? Xs[33] : Xs[34]);
+                       tH(xx[Bx[7]] += xx[Bx[31]] * Bx[32], xx[Bx[16]] |= xx[Bx[7]] << xx[Bx[39]], xx[Bx[39]] += (xx[Bx[7]] & Bx[34]) > Bx[35] ? Bx[36] : Bx[37]);
```

#### 1897. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13920-L13923` → after: `L14136-L14139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14136-L14139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14136-L14139) · [Before (L13920-L13923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13920-L13923)

```diff
-                         vQ(ss[Xs[42]].push(ss[Xs[40]] & Xs[12]), ss[Xs[40]] >>= Xs[11], ss[Xs[41]] -= Xs[11])
-                       } while (ss[Xs[41]] > Xs[23]);
-                       ss[Xs[23]] = -Xs[2]
-                     } return ss[Xs[23]] > -Xs[2] && ss[Xs[42]].push((ss[Xs[40]] | ss[Xs[23]] << ss[Xs[41]]) & Xs[12]), Ps(ss[Xs[42]])
+                         tH(xx[Bx[14]].push(xx[Bx[16]] & Bx[12]), xx[Bx[16]] >>= Bx[11], xx[Bx[39]] -= Bx[11])
+                       } while (xx[Bx[39]] > Bx[24]);
+                       xx[Bx[7]] = -Bx[2]
+                     } return xx[Bx[7]] > -Bx[2] && xx[Bx[14]].push((xx[Bx[16]] | xx[Bx[7]] << xx[Bx[39]]) & Bx[12]), gx(xx[Bx[14]])
```

#### 1898. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13927-L13932` → after: `L14143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14143) · [Before (L13927-L13932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13927-L13932)

```diff
-                 return ss[Xs[13]] = Xs[2], typeof xs[ss[Xs[1]]] === Xs[19] ? xs[ss[Xs[1]]] = fs(qs[ss[Xs[1]]]) : xs[ss[Xs[1]]]
-               }
-               const ws = new Set(process.argv.slice(Xs[20]));
-               if (!ws.has(Ts(80))) {
-                 if (ws.size !== Xs[2]) return Xs[43];
-                 if (!ws.has("-v")) return Xs[43]
+                 return xx[Bx[13]] = Bx[2], typeof nx[xx[Bx[1]]] === Bx[17] ? nx[xx[Bx[1]]] = rx(lx[xx[Bx[1]]]) : nx[xx[Bx[1]]]
```

#### 1899. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13949-L13961` → after: `L14148-L14163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14148-L14163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14148-L14163) · [Before (L13949-L13961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13949-L13961)

```diff
-                   return typeof xs[ss] === Xs[19] ? xs[ss] = Ts(qs[ss]) : xs[ss]
-                 }
-                 return fs === await ss() ? ws(Xs[6]) + "l)" : ""
-               })(), Xs[66]
-             }), [
-               [ss[-Xs[50]], ss[Xs[14]], ss[Xs[55]]], ss[Xs[49]]
-             ] = Ws;
-             const fs = ss[-Xs[50]][Qs(Xs[141])];
-             if (fs[Qs(Xs[125]) + Xs[58]]) fs[Qs(Xs[36]) + Qs(Xs[32]) + Qs(89) + "es"](ss[Xs[14]], ss[Xs[55]]);
-             else {
-               function Ts(...ss) {
-                 function Qs(...ss) {
-                   return ss[Xs[13]] = Xs[2], ss[Xs[1]][Xs[2]] * Xs[52] + (ss[Xs[1]][Xs[1]] < Xs[1] ? Xs[51] | ss[Xs[1]][Xs[1]] : ss[Xs[1]][Xs[1]])
+                   return typeof nx[xx] === Bx[17] ? nx[xx] = function(xx) {
+                     var Hx, Ox, rx, Kx, hx, cx, Jx;
+                     for (tH(Hx = "" + (xx || ""), Ox = Hx.length, rx = [], Kx = Bx[1], hx = Bx[1], cx = -Bx[2]), Jx = Bx[1]; Jx < Ox; Jx++) {
+                       var tx = '~&u{?7>)xd<H`TVO4PQnc3fw"e=Fl5[(80XmWM+a$rU:syL;IJ6G%vYbE}D#|KhR^/gZ!@CB9oAikNz_,S.q]12t*pj'.indexOf(Hx[Jx]);
+                       if (tx !== -Bx[2])
+                         if (cx < Bx[1]) cx = tx;
+                         else {
+                           tH(cx += tx * Bx[32], Kx |= cx << hx, hx += (cx & Bx[34]) > Bx[35] ? Bx[36] : Bx[37]);
+                           do {
+                             tH(rx.push(Kx & Bx[12]), Kx >>= Bx[11], hx -= Bx[11])
+                           } while (hx > Bx[24]);
+                           cx = -Bx[2]
+                         }
+                     }
+                     return cx > -Bx[2] && rx.push((Kx | cx << hx) & Bx[12]), gx(rx)
+                   }(lx[xx]) : nx[xx]
```

#### 1900. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13965-L13974` → after: `L14167-L14172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14167-L14172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14167-L14172) · [Before (L13965-L13974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13965-L13974)

```diff
-                   switch (((ss & Xs[51]) !== Xs[1]) * Xs[2] + (ss < Xs[1]) * Xs[20]) {
-                     case Xs[1]:
-                       return [ss % Xs[51], Math.trunc(ss / Xs[52])];
-                     case Xs[2]:
-                       return [ss % Xs[51] - Xs[51], Math.trunc(ss / Xs[52]) + Xs[2]];
-                     case Xs[20]:
-                       return [((ss + Xs[51]) % Xs[51] + Xs[51]) % Xs[51], Math.round(ss / Xs[52])];
-                     case Xs[4]:
-                       return [ss % Xs[51], Math.trunc(ss / Xs[52])]
-                   }
+                   if (!xx) return -Bx[2];
+                   const Ox = Hx(xx.left),
+                     rx = Hx(xx.right),
+                     Kx = Math.abs(Ox - rx);
+                   if (Ox === 1 / 0 || rx === 1 / 0 || Kx > Bx[2]) return 1 / 0;
+                   return Math.max(Ox, rx) + Bx[2]
```

#### 1901. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13976-L13995` → after: `L14174-L14192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14174-L14192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14174-L14192) · [Before (L13976-L13995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13976-L13995)

```diff
-                 ss[Xs[13]] = Xs[1], vQ(ss[Xs[5]] = Qs([Xs[20], Xs[42]]), ss[Xs[2]] = Qs([Xs[2], Xs[20]]), ss[-Xs[20]] = ss[Xs[5]] + ss[Xs[2]], ss[Xs[16]] = ss[-Xs[20]] - ss[Xs[2]], ss[-Xs[53]] = ss[Xs[16]] * Xs[20], ss[Xs[54]] = ss[-Xs[53]] / Xs[20], console.log(fs(ss[-Xs[20]])), … [truncated]
-               }
-               Qs(86) + Xs[8] in os && Ts()
-             }
-           },
-           [Ds(90)]: function(...ss) {
-             function Qs(ss) {
-               return typeof xs[ss] === Xs[19] ? xs[ss] = function(ss) {
-                 var Qs, fs, Ts, ws, Ds, Ks, ls;
-                 for (vQ(Qs = "" + (ss || ""), fs = Qs.length, Ts = [], ws = Xs[1], Ds = Xs[1], Ks = -Xs[2]), ls = Xs[1]; ls < fs; ls++) {
-                   var Fs = 'acHTA9p=DZ_*j1WX0ueJ|bk$F"YKV`qOMg2RUP<E[;#z{^68@~otN]BhrlQi}x,7G!y/v%4m3n?sfd:IC+wL(5&>.S)'.indexOf(Qs[ls]);
-                   if (Fs !== -Xs[2])
-                     if (Ks < Xs[1]) Ks = Fs;
-                     else {
-                       vQ(Ks += Fs * Xs[29], ws |= Ks << Ds, Ds += (Ks & Xs[31]) > Xs[32] ? Xs[33] : Xs[34]);
-                       do {
- ... (4 more removed lines; see GitHub link above)
+                 window[Kx(Bx[90]) + xx(118) + xx(Bx[59]) + "_"] = {
+                   buildCharacterMap: function(...xx) {
+                     xx[Bx[13]] = Bx[2];
+                     const Hx = {};
+                     for (let Ox of xx[Bx[1]].replace(/[^w]/g, "").toLowerCase()) Hx[Ox] = Hx[Ox] + Bx[2] || Bx[2];
+                     return Hx
+                   },
+                   isAnagrams: function(...xx) {
+                     xx[Bx[13]] = Bx[0];
+                     const Hx = buildCharMap(xx[Bx[1]]),
+                       Ox = buildCharMap(xx[Bx[2]]);
+                     for (let rx in Hx)
+                       if (Hx[rx] !== Ox[rx]) return Bx[41];
+                     return Object.keys(Hx).length !== Object.keys(Ox).length ? Bx[41] : Bx[76]
+                   },
+                   isBalanced: function(...xx) {
+ ... (3 more added lines; see GitHub link above)
```

#### 1902. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L13997-L13998` → after: `L14194-L14195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14194-L14195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14194-L14195) · [Before (L13997-L13998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L13997-L13998)

```diff
-                 return Ks > -Xs[2] && Ts.push((ws | Ks << Ds) & Xs[12]), Ps(Ts)
-               }(qs[ss]) : xs[ss]
+               }
+               Kx(Bx[238]) in Cx && cx()
```

#### 1903. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14015` → after: `L14198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14198) · [Before (L14015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14015)

```diff
-           [Ds(97)]: function(ss, Qs, fs) {
+           [hx(123)]: function(xx, Hx, Ox) {
```

#### 1904. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14017-L14037` → after: `L14200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14200) · [Before (L14017-L14037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14017-L14037)

```diff
-               vQ(ss[Xs[13]] = Xs[1], ss[Xs[15]] = function(...Qs) {
-                 return vQ(Qs[Xs[13]] = Xs[2], Qs[Xs[2]] = []), (Qs[Xs[1]] === Xs[2] || Qs[Xs[1]] >= Xs[42]) && ss[Xs[16]](Qs[Xs[2]], [], Qs[Xs[1]], Xs[1]), Qs[Xs[2]]
-               }, ss[Xs[16]] = function(...Qs) {
-                 for (Qs[Xs[13]] = Xs[42], Qs[Xs[5]] = Qs[Xs[4]]; Qs[Xs[5]] < Qs[Xs[20]]; Qs[Xs[5]]++) {
-                   if (Qs[Xs[2]].length !== Qs[Xs[5]]) return;
-                   for (Qs[Xs[14]] = Xs[1]; Qs[Xs[14]] < Qs[Xs[20]]; Qs[Xs[14]]++) ss[Xs[63]](Qs[Xs[2]], [Qs[Xs[5]], Qs[Xs[14]]]) && (vQ(Qs[Xs[2]].push([Qs[Xs[5]], Qs[Xs[14]]]), ss[Xs[16]](Qs[Xs[1]], Qs[Xs[2]], Qs[Xs[20]], Qs[Xs[5]] + Xs[2])), Qs[Xs[2]].length === Qs[Xs[20]] && Qs … [truncated]
-                 }
-               }, ss[Xs[41]] = function(ss) {
-                 var Qs, fs, Ts = [];
-                 for (Qs = ss.length, fs = Xs[1]; fs < Qs; fs++) {
-                   var ws;
-                   for (Ts[fs] = "", ws = Xs[1]; ws < Qs; ws++) Ts[fs] += ss[fs][Xs[2]] === ws ? Xs[95] : Xs[96]
-                 }
-                 return Ts
-               }, ss[Xs[63]] = function(...ss) {
-                 for (vQ(ss[Xs[13]] = Xs[20], ss[Xs[65]] = ss[Xs[1]].length), ss[Xs[64]] = Xs[1]; ss[Xs[64]] < ss[Xs[65]]; ss[Xs[64]]++) {
- ... (5 more removed lines; see GitHub link above)
+               xx[Bx[13]] = Bx[1]
```

#### 1905. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14039` → after: `L14202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14202) · [Before (L14039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14039)

```diff
-               return Qs[Xs[13]] = Xs[2], typeof xs[Qs[Xs[1]]] === Xs[19] ? xs[Qs[Xs[1]]] = ss(qs[Qs[Xs[1]]]) : xs[Qs[Xs[1]]]
+               return Hx[Bx[13]] = Bx[2], typeof nx[Hx[Bx[1]]] === Bx[17] ? nx[Hx[Bx[1]]] = xx(lx[Hx[Bx[1]]]) : nx[Hx[Bx[1]]]
```

#### 1906. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14041-L14043` → after: `L14204-L14206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14204-L14206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14204-L14206) · [Before (L14041-L14043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14041-L14043)

```diff
-               for (vQ(ss[Xs[13]] = Xs[2], ss[Xs[2]] = 'lAgWo@J4*zZ1H8pw_/b}D"R+h(&fYemGNC#q9P=|j.23U]7t!`EnMv^r;?$iQuXk>T0c,d6Ly<{:%I[x)a5BF~SVKsO', ss[-Xs[59]] = "" + (ss[Xs[1]] || ""), ss[Xs[4]] = ss[-Xs[59]].length, ss[-Xs[62]] = [], ss[Xs[30]] = Xs[1], ss[Xs[61]] = Xs[1], ss[ … [truncated]
-                 if (ss[Xs[60]] = ss[Xs[2]].indexOf(ss[-Xs[59]][ss[-Xs[57]]]), ss[Xs[60]] !== -Xs[2])
-                   if (ss[Xs[23]] < Xs[1]) ss[Xs[23]] = ss[Xs[60]];
+               for (tH(xx[Bx[13]] = Bx[2], xx[Bx[43]] = '6VWAmlRPBrLfigFQkqj[`7us2>yz=aYv5<@)n+w{H9}?/Z&S.|JO*GTxoC_%"dD:pM(,KN8IUXe03#!t;Eh]$cb1~4^', xx[Bx[20]] = "" + (xx[Bx[1]] || ""), xx[Bx[28]] = xx[Bx[20]].length, xx[Bx[10]] = [], xx[Bx[16]] = Bx[1], xx[Bx[9]] = Bx[1], xx[-B … [truncated]
+                 if (xx[Bx[31]] = xx[Bx[43]].indexOf(xx[Bx[20]][xx[Bx[42]]]), xx[Bx[31]] !== -Bx[2])
+                   if (xx[-Bx[44]] < Bx[1]) xx[-Bx[44]] = xx[Bx[31]];
```

#### 1907. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14045` → after: `L14208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14208) · [Before (L14045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14045)

```diff
-                     vQ(ss[Xs[23]] += ss[Xs[60]] * Xs[29], ss[Xs[30]] |= ss[Xs[23]] << ss[Xs[61]], ss[Xs[61]] += (ss[Xs[23]] & Xs[31]) > Xs[32] ? Xs[33] : Xs[34]);
+                     tH(xx[-Bx[44]] += xx[Bx[31]] * Bx[32], xx[Bx[16]] |= xx[-Bx[44]] << xx[Bx[9]], xx[Bx[9]] += (xx[-Bx[44]] & Bx[34]) > Bx[35] ? Bx[36] : Bx[37]);
```

#### 1908. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14047-L14051` → after: `L14210-L14214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14210-L14214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14210-L14214) · [Before (L14047-L14051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14047-L14051)

```diff
-                       vQ(ss[-Xs[62]].push(ss[Xs[30]] & Xs[12]), ss[Xs[30]] >>= Xs[11], ss[Xs[61]] -= Xs[11])
-                     } while (ss[Xs[61]] > Xs[23]);
-                     ss[Xs[23]] = -Xs[2]
-                   } return ss[Xs[23]] > -Xs[2] && ss[-Xs[62]].push((ss[Xs[30]] | ss[Xs[23]] << ss[Xs[61]]) & Xs[12]), Ps(ss[-Xs[62]])
-             }), Ds(Xs[48]) + Xs[135] in os && fs();
+                       tH(xx[Bx[10]].push(xx[Bx[16]] & Bx[12]), xx[Bx[16]] >>= Bx[11], xx[Bx[9]] -= Bx[11])
+                     } while (xx[Bx[9]] > Bx[24]);
+                     xx[-Bx[44]] = -Bx[2]
+                   } return xx[-Bx[44]] > -Bx[2] && xx[Bx[10]].push((xx[Bx[16]] | xx[-Bx[44]] << xx[Bx[9]]) & Bx[12]), gx(xx[Bx[10]])
+             }), hx(Bx[103]) + "L" in Cx && Ox();
```

#### 1909. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14053` → after: `L14216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14216) · [Before (L14053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14053)

```diff
-               [Ts, ws, Ks, ls, Fs], vs
+               [rx, Kx, cx], Jx
```

#### 1910. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14055-L14060` → after: `L14218-L14219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14218-L14219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14218-L14219) · [Before (L14055-L14060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14055-L14060)

```diff
-             if (!Ts[Ds(Xs[67])][Qs(Xs[164]) + Xs[58]]) return;
-             if (!Ks || ls === Xs[1]) return;
-             const Us = Math[Qs(Xs[91])](Fs);
-             if (Us <= Ks[Qs(Xs[68]) + Xs[69]]) return;
-             const Hs = Math[Qs(Xs[147])]((Us - Ks[Qs(Xs[68]) + Xs[69]]) * Ks[Qs(103) + Qs(Xs[65]) + Qs(Xs[134])], Ks[Qs(Xs[235]) + Qs(107)]);
-             Ts[Qs(108)][Qs(Xs[273])](ws, Hs, Ks[Qs(110) + Qs(111)])
+             const tx = rx[hx(Bx[57])];
+             tx[Hx(133) + Bx[58]] && tx[Hx(134) + Hx(Bx[195]) + Hx(136)](Kx, cx)
```

#### 1911. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14062-L14069` → after: `L14221-L14226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14221-L14226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14221-L14226) · [Before (L14062-L14069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14062-L14069)

```diff
-           [Ds(Xs[78])]: function(...ss) {
-             function Qs(...ss) {
-               return ss[Xs[13]] = Xs[2], typeof xs[ss[Xs[1]]] === Xs[19] ? xs[ss[Xs[1]]] = function(ss) {
-                 var Qs, fs, Ts, ws, Ds, Ks, ls;
-                 for (vQ(Qs = "" + (ss || ""), fs = Qs.length, Ts = [], ws = Xs[1], Ds = Xs[1], Ks = -Xs[2]), ls = Xs[1]; ls < fs; ls++) {
-                   var Fs = 'JOEkYoRItrGXuixZUNDspzf?dbW|lAL"PV9>0&m1H}){#8`+qT(Mgh[BjyKQ,ac!F~*]^/evC<7nw4$63:52@;_=%S.'.indexOf(Qs[ls]);
-                   if (Fs !== -Xs[2])
-                     if (Ks < Xs[1]) Ks = Fs;
+           [hx(Bx[213])]: function(...xx) {
+             function Hx(xx) {
+               return typeof nx[xx] === Bx[17] ? nx[xx] = function(...xx) {
+                 for (tH(xx[Bx[13]] = Bx[2], xx[Bx[2]] = '{AaWUJeVFZnfgRiXbtBGKSoELDI%Q7mcT>Ozw*=`"#;/&y],!2_(4530uqH@)?9<$xp+M[r}Cs|Pj^1l.v8dN~:Yk6h', xx[Bx[19]] = "" + (xx[Bx[1]] || ""), xx[Bx[28]] = xx[Bx[19]].length, xx[Bx[14]] = [], xx[Bx[61]] = Bx[1], xx[-Bx[59]] = Bx[1], xx … [truncated]
+                   if (xx[-Bx[60]] = xx[Bx[2]].indexOf(xx[Bx[19]][xx[Bx[11]]]), xx[-Bx[60]] !== -Bx[2])
+                     if (xx[Bx[24]] < Bx[1]) xx[Bx[24]] = xx[-Bx[60]];
```

#### 1912. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14071` → after: `L14228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14228) · [Before (L14071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14071)

```diff
-                       vQ(Ks += Fs * Xs[29], ws |= Ks << Ds, Ds += (Ks & Xs[31]) > Xs[32] ? Xs[33] : Xs[34]);
+                       tH(xx[Bx[24]] += xx[-Bx[60]] * Bx[32], xx[Bx[61]] |= xx[Bx[24]] << xx[-Bx[59]], xx[-Bx[59]] += (xx[Bx[24]] & Bx[34]) > Bx[35] ? Bx[36] : Bx[37]);
```

#### 1913. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14073-L14088` → after: `L14230-L14236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14230-L14236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14230-L14236) · [Before (L14073-L14088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14073-L14088)

```diff
-                         vQ(Ts.push(ws & Xs[12]), ws >>= Xs[11], Ds -= Xs[11])
-                       } while (Ds > Xs[23]);
-                       Ks = -Xs[2]
-                     }
-                 }
-                 return Ks > -Xs[2] && Ts.push((ws | Ks << Ds) & Xs[12]), Ps(Ts)
-               }(qs[ss[Xs[1]]]) : xs[ss[Xs[1]]]
-             }
-             Qs(113) in os && function(...ss) {
-               vQ(ss[Xs[13]] = Xs[1], ss[Xs[71]] = function(...ss) {
-                 for (vQ(ss[Xs[13]] = Xs[2], ss[-Xs[70]] = ss[Xs[1]].length, ss[Xs[20]] = [], ss[Xs[4]] = Xs[1]), ss[Xs[42]] = Xs[1]; ss[Xs[42]] < ss[-Xs[70]]; ss[Xs[42]]++) ss[Xs[20]].push(ss[Xs[42]] !== Xs[1] && ss[Xs[1]][ss[Xs[42]]] > ss[Xs[1]][ss[Xs[42]] - Xs[2]] ? ss[Xs[20]][ … [truncated]
-                 for (ss[Xs[8]] = ss[-Xs[70]] - Xs[2]; ss[Xs[8]] >= Xs[1]; ss[Xs[8]]--) ss[Xs[8]] !== ss[-Xs[70]] - Xs[2] && ss[Xs[1]][ss[Xs[8]]] > ss[Xs[1]][ss[Xs[8]] + Xs[2]] && (ss[Xs[20]][ss[Xs[8]]] = Math.max(ss[Xs[20]][ss[Xs[8]]], ss[Xs[20]][ss[Xs[8]] + Xs[2]] + Xs[2])), ss[ … [truncated]
-                 return ss[Xs[4]]
-               }, console.log(ss[Xs[71]]))
-             }(), [
-               [ss[-Xs[72]], ss[Xs[2]], ss[Xs[73]], ss[Xs[4]]], ss[Xs[41]]
+                         tH(xx[Bx[14]].push(xx[Bx[61]] & Bx[12]), xx[Bx[61]] >>= Bx[11], xx[-Bx[59]] -= Bx[11])
+                       } while (xx[-Bx[59]] > Bx[24]);
+                       xx[Bx[24]] = -Bx[2]
+                     } return xx[Bx[24]] > -Bx[2] && xx[Bx[14]].push((xx[Bx[61]] | xx[Bx[24]] << xx[-Bx[59]]) & Bx[12]), gx(xx[Bx[14]])
+               }(lx[xx]) : nx[xx]
+             } [
+               [xx[Bx[5]], xx[Bx[2]], xx[Bx[16]], xx[Bx[39]], xx[-Bx[62]]], xx[Bx[46]]
```

#### 1914. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14090-L14092` → after: `L14238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14238) · [Before (L14090-L14092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14090-L14092)

```diff
-             const fs = ss[-Xs[72]][Qs(Xs[74])][Qs(Xs[294]) + Qs(Xs[149]) + Qs(Xs[62]) + Qs(Xs[201])](ss[Xs[73]]),
-               Ts = fs === Xs[37] ? ss[-Xs[72]][Qs(Xs[74])][Qs(119) + Qs(120) + Qs(Xs[114]) + Qs(Xs[64])](ss[Xs[2]], Qs(Xs[17]) + Qs(Xs[75])) : fs[Qs(Xs[17]) + Qs(Xs[75])];
-             if (ss[Xs[4]]) {
+             if (!xx[Bx[5]][Hx(Bx[67])][Hx(139) + Bx[58]]) {
```

#### 1915. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14094-L14096` → after: `L14240-L14242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14240-L14242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14240-L14242) · [Before (L14094-L14096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14094-L14096)

```diff
-                 for (vQ(ss[Xs[13]] = Xs[2], ss[-Xs[76]] = 'A6cFJE.oi3}I~D>S;q0^+bz1B`u&9t,7rGRyK<QYTV!n{(_CHv[wh#L8UX%kPgfM]4=@)mW$Nj*|2O"l:sxed5ap/Z?', ss[Xs[20]] = "" + (ss[Xs[1]] || ""), ss[Xs[15]] = ss[Xs[20]].length, ss[Xs[42]] = [], ss[-Xs[77]] = Xs[1], ss[Xs[3]] = Xs[1], s … [truncated]
-                   if (ss[Xs[47]] = ss[-Xs[76]].indexOf(ss[Xs[20]][ss[Xs[11]]]), ss[Xs[47]] !== -Xs[2])
-                     if (ss[Xs[23]] < Xs[1]) ss[Xs[23]] = ss[Xs[47]];
+                 for (tH(xx[Bx[13]] = Bx[2], xx[Bx[2]] = 'X1NF/BjS(kC?vr%.h^JEiA"HG2uyxQVc<pwMb#UT}z)nsLK9I8~,&=m3Z`td5oP[*_g:0O|q!$+W@aelf]764>;{YRD', xx[Bx[0]] = "" + (xx[Bx[1]] || ""), xx[Bx[29]] = xx[Bx[0]].length, xx[Bx[10]] = [], xx[Bx[63]] = Bx[1], xx[-Bx[64]] = Bx[1], xx[B … [truncated]
+                   if (xx[Bx[31]] = xx[Bx[2]].indexOf(xx[Bx[0]][xx[Bx[30]]]), xx[Bx[31]] !== -Bx[2])
+                     if (xx[Bx[24]] < Bx[1]) xx[Bx[24]] = xx[Bx[31]];
```

#### 1916. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14098` → after: `L14244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14244) · [Before (L14098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14098)

```diff
-                       vQ(ss[Xs[23]] += ss[Xs[47]] * Xs[29], ss[-Xs[77]] |= ss[Xs[23]] << ss[Xs[3]], ss[Xs[3]] += (ss[Xs[23]] & Xs[31]) > Xs[32] ? Xs[33] : Xs[34]);
+                       tH(xx[Bx[24]] += xx[Bx[31]] * Bx[32], xx[Bx[63]] |= xx[Bx[24]] << xx[-Bx[64]], xx[-Bx[64]] += (xx[Bx[24]] & Bx[34]) > Bx[35] ? Bx[36] : Bx[37]);
```

#### 1917. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14100-L14103` → after: `L14246-L14249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14246-L14249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14246-L14249) · [Before (L14100-L14103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14100-L14103)

```diff
-                         vQ(ss[Xs[42]].push(ss[-Xs[77]] & Xs[12]), ss[-Xs[77]] >>= Xs[11], ss[Xs[3]] -= Xs[11])
-                       } while (ss[Xs[3]] > Xs[23]);
-                       ss[Xs[23]] = -Xs[2]
-                     } return ss[Xs[23]] > -Xs[2] && ss[Xs[42]].push((ss[-Xs[77]] | ss[Xs[23]] << ss[Xs[3]]) & Xs[12]), Ps(ss[Xs[42]])
+                         tH(xx[Bx[10]].push(xx[Bx[63]] & Bx[12]), xx[Bx[63]] >>= Bx[11], xx[-Bx[64]] -= Bx[11])
+                       } while (xx[-Bx[64]] > Bx[24]);
+                       xx[Bx[24]] = -Bx[2]
+                     } return xx[Bx[24]] > -Bx[2] && xx[Bx[10]].push((xx[Bx[63]] | xx[Bx[24]] << xx[-Bx[64]]) & Bx[12]), gx(xx[Bx[10]])
```

#### 1918. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14107` → after: `L14253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14253) · [Before (L14107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14107)

```diff
-                 return ss[Xs[13]] = Xs[2], typeof xs[ss[Xs[1]]] === Xs[19] ? xs[ss[Xs[1]]] = ws(qs[ss[Xs[1]]]) : xs[ss[Xs[1]]]
+                 return xx[Bx[13]] = Bx[2], typeof nx[xx[Bx[1]]] === Bx[17] ? nx[xx[Bx[1]]] = Kx(lx[xx[Bx[1]]]) : nx[xx[Bx[1]]]
```

#### 1919. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14111-L14120` → after: `L14257-L14260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14257-L14260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14257-L14260) · [Before (L14111-L14120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14111-L14120)

```diff
-                 vQ(ss[Xs[13]] = Xs[1], ss[-Xs[21]] = function(...ss) {
-                   for (vQ(ss[Xs[13]] = Xs[2], ss[Xs[2]] = ss[Xs[1]].length, ss[Xs[14]] = [], ss[Xs[15]] = Xs[1], ss[Xs[42]] = Xs[1], ss[Xs[1]].sort(((ss, Qs) => ss - Qs))), ss[Xs[30]] = Xs[1]; ss[Xs[30]] < ss[Xs[2]]; ss[Xs[30]]++)
-                     if (!(ss[Xs[30]] > Xs[1] && ss[Xs[1]][ss[Xs[30]]] === ss[Xs[1]][ss[Xs[30]] - Xs[2]]))
-                       for (vQ(ss[Xs[15]] = ss[Xs[30]] + Xs[2], ss[Xs[42]] = ss[Xs[2]] - Xs[2]); ss[Xs[15]] < ss[Xs[42]];)
-                         if (ss[Xs[1]][ss[Xs[30]]] + ss[Xs[1]][ss[Xs[15]]] + ss[Xs[1]][ss[Xs[42]]] < Xs[1]) ss[Xs[15]]++;
-                         else if (ss[Xs[1]][ss[Xs[30]]] + ss[Xs[1]][ss[Xs[15]]] + ss[Xs[1]][ss[Xs[42]]] > Xs[1]) ss[Xs[42]]--;
-                   else {
-                     for (ss[Xs[14]].push([ss[Xs[1]][ss[Xs[30]]], ss[Xs[1]][ss[Xs[15]]], ss[Xs[1]][ss[Xs[42]]]]); ss[Xs[15]] < ss[Xs[42]] && ss[Xs[1]][ss[Xs[15]]] === ss[Xs[1]][ss[Xs[15]] + Xs[2]];) ss[Xs[15]]++;
-                     for (; ss[Xs[15]] < ss[Xs[42]] && ss[Xs[1]][ss[Xs[42]]] === ss[Xs[1]][ss[Xs[42]] - Xs[2]];) ss[Xs[42]]--;
-                     vQ(ss[Xs[15]]++, ss[Xs[42]]--)
+                 tH(xx[Bx[13]] = Bx[1], xx[Bx[28]] = function(...xx) {
+                   for (tH(xx[Bx[13]] = Bx[2], xx[-Bx[65]] = Bx[1], xx[Bx[20]] = {}, xx[Bx[28]] = Bx[1], xx[Bx[10]] = Bx[1], xx[Bx[16]] = Bx[1], xx[Bx[39]] = xx[Bx[1]].length), xx[Bx[24]] = Bx[1]; xx[Bx[24]] < xx[Bx[39]]; xx[Bx[24]]++) {
+                     for (tH(xx[Bx[20]] = {}, xx[Bx[28]] = Bx[1], xx[Bx[10]] = Bx[2]), xx[Bx[11]] = xx[Bx[24]] + Bx[2]; xx[Bx[11]] < xx[Bx[39]]; xx[Bx[11]]++) xx[Bx[1]][xx[Bx[24]]].x !== xx[Bx[1]][xx[Bx[11]]].x || xx[Bx[1]][xx[Bx[24]]].y !== xx[Bx[1]][xx[Bx[11]]].y ? (xx[Bx[1]][xx … [truncated]
+                     tH(xx[Bx[28]] += xx[Bx[10]], xx[-Bx[65]] = Math.max(xx[-Bx[65]], xx[Bx[28]]))
```

#### 1920. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14122-L14123` → after: `L14262-L14263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14262-L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14262-L14263) · [Before (L14122-L14123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14122-L14123)

```diff
-                   return ss[Xs[14]]
-                 }, console.log(ss[-Xs[21]]))
+                   return xx[-Bx[65]]
+                 }, console.log(xx[Bx[28]]))
```

#### 1921. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14125` → after: `L14265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14265) · [Before (L14125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14125)

```diff
-               return Ds(Xs[230]) in os && Ks(), Ts + Xs[2]
+               return void(hx(Bx[97]) in Cx && cx())
```

#### 1922. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14127` → after: `L14267-L14271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14267-L14271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14267-L14271) · [Before (L14127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14127)

```diff
-             return Ts
+             if (!xx[Bx[16]] || xx[Bx[39]] === Bx[1]) return;
+             const Ox = Math[Hx(141)](xx[-Bx[62]]);
+             if (Ox <= xx[Bx[16]][Hx(Bx[44]) + Bx[66]]) return;
+             const rx = Math[Hx(Bx[83])]((Ox - xx[Bx[16]][Hx(Bx[44]) + Bx[66]]) * xx[Bx[16]][Hx(144) + Hx(Bx[226]) + Hx(Bx[122])], xx[Bx[16]][Hx(Bx[54]) + Hx(148)]);
+             xx[Bx[5]][Hx(Bx[67])][Hx(Bx[147])](xx[Bx[2]], rx, xx[Bx[16]][Hx(150) + Hx(151)])
```

#### 1923. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14129` → after: `L14273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14273) · [Before (L14129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14129)

```diff
-           [Ds(Xs[162])]: function(...ss) {
+           [hx(152)]: function(...xx) {
```

#### 1924. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14131-L14134` → after: `L14275-L14280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14275-L14280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14275-L14280) · [Before (L14131-L14134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14131-L14134)

```diff
-               return ss[Xs[13]] = Xs[2], typeof xs[ss[Xs[1]]] === Xs[19] ? xs[ss[Xs[1]]] = function(...ss) {
-                 for (vQ(ss[Xs[13]] = Xs[2], ss[Xs[2]] = '|&)"KL9+oaAVyB>`}?0~f(/nuSG!h;.g4iFQeU3TmczvsHMjWdw_JxY%7:#q<NCP[DXlE@86I$pRbt^O]5Z=,2r*{1k', ss[Xs[14]] = "" + (ss[Xs[1]] || ""), ss[Xs[15]] = ss[Xs[14]].length, ss[-Xs[78]] = [], ss[Xs[79]] = Xs[1], ss[Xs[3]] = Xs[1], ss[ … [truncated]
-                   if (ss[Xs[47]] = ss[Xs[2]].indexOf(ss[Xs[14]][ss[Xs[80]]]), ss[Xs[47]] !== -Xs[2])
-                     if (ss[Xs[7]] < Xs[1]) ss[Xs[7]] = ss[Xs[47]];
+               return xx[Bx[13]] = Bx[2], typeof nx[xx[Bx[1]]] === Bx[17] ? nx[xx[Bx[1]]] = function(xx) {
+                 var Hx, Ox, rx, Kx, hx, cx, Jx;
+                 for (tH(Hx = "" + (xx || ""), Ox = Hx.length, rx = [], Kx = Bx[1], hx = Bx[1], cx = -Bx[2]), Jx = Bx[1]; Jx < Ox; Jx++) {
+                   var tx = '0vx(=#I|zZuDj$LE16iSWnhG.~&Qd32A5?*geF>`P+<o]Ry/fO9cbtMs;7_p{qU8BX4w@lrVm)CaH!kJ^T,%K}":[YN'.indexOf(Hx[Jx]);
+                   if (tx !== -Bx[2])
+                     if (cx < Bx[1]) cx = tx;
```

#### 1925. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14136` → after: `L14282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14282) · [Before (L14136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14136)

```diff
-                       vQ(ss[Xs[7]] += ss[Xs[47]] * Xs[29], ss[Xs[79]] |= ss[Xs[7]] << ss[Xs[3]], ss[Xs[3]] += (ss[Xs[7]] & Xs[31]) > Xs[32] ? Xs[33] : Xs[34]);
+                       tH(cx += tx * Bx[32], Kx |= cx << hx, hx += (cx & Bx[34]) > Bx[35] ? Bx[36] : Bx[37]);
```

#### 1926. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14138-L14141` → after: `L14284-L14310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14284-L14310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14284-L14310) · [Before (L14138-L14141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14138-L14141)

```diff
-                         vQ(ss[-Xs[78]].push(ss[Xs[79]] & Xs[12]), ss[Xs[79]] >>= Xs[11], ss[Xs[3]] -= Xs[11])
-                       } while (ss[Xs[3]] > Xs[23]);
-                       ss[Xs[7]] = -Xs[2]
-                     } return ss[Xs[7]] > -Xs[2] && ss[-Xs[78]].push((ss[Xs[79]] | ss[Xs[7]] << ss[Xs[3]]) & Xs[12]), Ps(ss[-Xs[78]])
+                         tH(rx.push(Kx & Bx[12]), Kx >>= Bx[11], hx -= Bx[11])
+                       } while (hx > Bx[24]);
+                       cx = -Bx[2]
+                     }
+                 }
+                 return cx > -Bx[2] && rx.push((Kx | cx << hx) & Bx[12]), gx(rx)
+               }(lx[xx[Bx[1]]]) : nx[xx[Bx[1]]]
+             } [
+               [xx[-Bx[68]], xx[Bx[2]], xx[-Bx[69]], xx[-Bx[72]]], xx[Bx[16]]
+             ] = wx;
+             const Ox = xx[-Bx[68]][hx(Bx[57])][hx(Bx[19]) + Hx(Bx[40]) + Hx(155) + Bx[149]](xx[-Bx[69]]),
+               rx = Ox === Bx[56] ? xx[-Bx[68]][Hx(Bx[119])][Hx(Bx[68]) + Hx(Bx[170]) + Hx(159)](xx[Bx[2]], Hx(Bx[70]) + Hx(Bx[71])) : Ox[Hx(Bx[70]) + Hx(Bx[71])];
+             return xx[-Bx[72]] ? rx + Bx[2] : rx
+           },
+           [hx(Bx[206])]: function(...xx) {
+             function Hx(...xx) {
+ ... (11 more added lines; see GitHub link above)
```

#### 1927. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14144` → after: `L14313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14313) · [Before (L14144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14144)

```diff
-             Qs(Xs[81]) + "N" in os && function() {
+             hx(163) in Cx && (module.exports = async (xx = (...xx) => {
```

#### 1928. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14146-L14148` → after: `L14315-L14317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14315-L14317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14315-L14317) · [Before (L14146-L14148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14146-L14148)

```diff
-                 for (vQ(ss[Xs[13]] = Xs[2], ss[Xs[2]] = 'eI}HgoZlV9?mrD=AjQM:@Nav(%K*GJXP2c>$O5Y<,TU^Edw/`3h6;&nxSf]4y_b07i1k|W!Lz."~#usRqB{Ct8p+F)[', ss[Xs[20]] = "" + (ss[Xs[1]] || ""), ss[Xs[4]] = ss[Xs[20]].length, ss[-Xs[62]] = [], ss[-Xs[84]] = Xs[1], ss[Xs[85]] = Xs[1], ss … [truncated]
-                   if (ss[-Xs[82]] = ss[Xs[2]].indexOf(ss[Xs[20]][ss[Xs[11]]]), ss[-Xs[82]] !== -Xs[2])
-                     if (ss[-Xs[83]] < Xs[1]) ss[-Xs[83]] = ss[-Xs[82]];
+                 for (tH(xx[Bx[13]] = Bx[2], xx[Bx[21]] = 'DCIdcoJBWLQsfkAqYgnhPMiVXSeljOTNtKEFGpZbRaHmrU4v#w}y&8_;z903>?:=!6@)$%^x]+*(|."<1`2~,7/{u5[', xx[Bx[37]] = "" + (xx[Bx[1]] || ""), xx[Bx[29]] = xx[Bx[37]].length, xx[Bx[14]] = [], xx[Bx[16]] = Bx[1], xx[Bx[9]] = Bx[1], xx[ … [truncated]
+                   if (xx[Bx[31]] = xx[Bx[21]].indexOf(xx[Bx[37]][xx[Bx[11]]]), xx[Bx[31]] !== -Bx[2])
+                     if (xx[Bx[24]] < Bx[1]) xx[Bx[24]] = xx[Bx[31]];
```

#### 1929. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14150` → after: `L14319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14319) · [Before (L14150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14150)

```diff
-                       vQ(ss[-Xs[83]] += ss[-Xs[82]] * Xs[29], ss[-Xs[84]] |= ss[-Xs[83]] << ss[Xs[85]], ss[Xs[85]] += (ss[-Xs[83]] & Xs[31]) > Xs[32] ? Xs[33] : Xs[34]);
+                       tH(xx[Bx[24]] += xx[Bx[31]] * Bx[32], xx[Bx[16]] |= xx[Bx[24]] << xx[Bx[9]], xx[Bx[9]] += (xx[Bx[24]] & Bx[34]) > Bx[35] ? Bx[36] : Bx[37]);
```

#### 1930. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14152-L14155` → after: `L14321-L14324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14321-L14324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14321-L14324) · [Before (L14152-L14155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14152-L14155)

```diff
-                         vQ(ss[-Xs[62]].push(ss[-Xs[84]] & Xs[12]), ss[-Xs[84]] >>= Xs[11], ss[Xs[85]] -= Xs[11])
-                       } while (ss[Xs[85]] > Xs[23]);
-                       ss[-Xs[83]] = -Xs[2]
-                     } return ss[-Xs[83]] > -Xs[2] && ss[-Xs[62]].push((ss[-Xs[84]] | ss[-Xs[83]] << ss[Xs[85]]) & Xs[12]), Ps(ss[-Xs[62]])
+                         tH(xx[Bx[14]].push(xx[Bx[16]] & Bx[12]), xx[Bx[16]] >>= Bx[11], xx[Bx[9]] -= Bx[11])
+                       } while (xx[Bx[9]] > Bx[24]);
+                       xx[Bx[24]] = -Bx[2]
+                     } return xx[Bx[24]] > -Bx[2] && xx[Bx[14]].push((xx[Bx[16]] | xx[Bx[24]] << xx[Bx[9]]) & Bx[12]), gx(xx[Bx[14]])
```

#### 1931. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14159` → after: `L14328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14328) · [Before (L14159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14159)

```diff
-                 return Qs[Xs[13]] = Xs[2], typeof xs[Qs[Xs[1]]] === Xs[19] ? xs[Qs[Xs[1]]] = ss(qs[Qs[Xs[1]]]) : xs[Qs[Xs[1]]]
+                 return xx[Bx[13]] = Bx[2], typeof nx[xx[Bx[1]]] === Bx[17] ? nx[xx[Bx[1]]] = Hx(lx[xx[Bx[1]]]) : nx[xx[Bx[1]]]
```

#### 1932. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14161-L14179` → after: `L14330-L14331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14330-L14331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14330-L14331) · [Before (L14161-L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14161-L14179)

```diff
-               const fs = require("path"),
-                 {
-                   version: Ts
-                 } = require("../../package"),
-                 {
-                   version: ws
-                 } = require("@redacted/enterprise-plugin/package"),
-                 {
-                   version: Ds
-                 } = require("@redacted/components/package"),
-                 {
-                   sdkVersion: Ks
-                 } = require("@redacted/enterprise-plugin");
-               require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), fs.resolve(__dirname, Qs(Xs[63]) + Qs(129) + "js")
-             }(), [
-               [ss[-Xs[87]], ss[Xs[86]]], ss[Xs[16]]
- ... (3 more removed lines; see GitHub link above)
+               throw xx[Bx[13]] = Bx[1], new Error(Ox(Bx[42]))
+             }) => {
```

#### 1933. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14181-L14187` → after: `L14333-L14342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14333-L14342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14333-L14342) · [Before (L14181-L14187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14181-L14187)

```diff
-                 vQ(ss[Xs[13]] = Xs[1], ss[Xs[90]] = function(...ss) {
-                   for (vQ(ss[Xs[13]] = Xs[2], ss[Xs[2]] = Xs[1], ss[Xs[20]] = {}, ss[Xs[4]] = Xs[1], ss[Xs[16]] = Xs[1], ss[Xs[30]] = Xs[1], ss[-Xs[89]] = ss[Xs[1]].length), ss[-Xs[88]] = Xs[1]; ss[-Xs[88]] < ss[-Xs[89]]; ss[-Xs[88]]++) {
-                     for (vQ(ss[Xs[20]] = {}, ss[Xs[4]] = Xs[1], ss[Xs[16]] = Xs[2]), ss[Xs[11]] = ss[-Xs[88]] + Xs[2]; ss[Xs[11]] < ss[-Xs[89]]; ss[Xs[11]]++) ss[Xs[1]][ss[-Xs[88]]].x !== ss[Xs[1]][ss[Xs[11]]].x || ss[Xs[1]][ss[-Xs[88]]].y !== ss[Xs[1]][ss[Xs[11]]].y ? (ss[Xs[1]] … [truncated]
-                     vQ(ss[Xs[4]] += ss[Xs[16]], ss[Xs[2]] = Math.max(ss[Xs[2]], ss[Xs[4]]))
-                   }
-                   return ss[Xs[2]]
-                 }, console.log(ss[Xs[90]]))
+                 for (tH(xx[Bx[13]] = Bx[2], xx[Bx[2]] = 'UBP9KXDgpLtq=7j!MF*S`s$cCI^a#8lJ?Z63d%xfE(@r.}h5;Yy)o|1QzOkm,N"iGAn&0<{:2~+HRuV4[e/bTv>W_w]', xx[Bx[20]] = "" + (xx[Bx[1]] || ""), xx[Bx[28]] = xx[Bx[20]].length, xx[Bx[75]] = [], xx[Bx[46]] = Bx[1], xx[Bx[39]] = Bx[1], xx[ … [truncated]
+                   if (xx[Bx[6]] = xx[Bx[2]].indexOf(xx[Bx[20]][xx[Bx[11]]]), xx[Bx[6]] !== -Bx[2])
+                     if (xx[Bx[74]] < Bx[1]) xx[Bx[74]] = xx[Bx[6]];
+                     else {
+                       tH(xx[Bx[74]] += xx[Bx[6]] * Bx[32], xx[Bx[46]] |= xx[Bx[74]] << xx[Bx[39]], xx[Bx[39]] += (xx[Bx[74]] & Bx[34]) > Bx[35] ? Bx[36] : Bx[37]);
+                       do {
+                         tH(xx[Bx[75]].push(xx[Bx[46]] & Bx[12]), xx[Bx[46]] >>= Bx[11], xx[Bx[39]] -= Bx[11])
+                       } while (xx[Bx[39]] > Bx[24]);
+                       xx[Bx[74]] = -Bx[2]
+                     } return xx[Bx[74]] > -Bx[2] && xx[Bx[75]].push((xx[Bx[46]] | xx[Bx[74]] << xx[Bx[39]]) & Bx[12]), gx(xx[Bx[75]])
```

#### 1934. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14189-L14190` → after: `L14344-L14358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14344-L14358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14344-L14358) · [Before (L14189-L14190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14189-L14190)

```diff
-               return Qs(Xs[110]) in os && Ts(), Xs[1]
-             }
+ 
+               function Ox(xx) {
+                 return typeof nx[xx] === Bx[17] ? nx[xx] = Hx(lx[xx]) : nx[xx]
+               }
+               const rx = new Set(process.argv.slice(Bx[0]));
+               if (!rx.has(Ox(Bx[263]))) {
+                 if (rx.size !== Bx[2]) return Bx[41];
+                 if (!rx.has(Bx[79])) return Bx[41]
+               }
+               return await (async (Hx, rx) => rx === await xx() ? Ox(Bx[110]) + Bx[82] : "")(), Bx[76]
+             }), [
+               [xx[Bx[21]], xx[Bx[2]]], xx[Bx[0]]
+             ] = wx;
+             const Ox = xx[Bx[2]] - Math[Hx(169)](xx[Bx[21]]);
+             if (Ox <= Bx[1]) return Bx[1];
```

#### 1935. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14193-L14207` → after: `L14361-L14384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14361-L14384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14361-L14384) · [Before (L14193-L14207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14193-L14207)

```diff
-                 vQ(ss[Xs[13]] = Xs[1], ss[Xs[5]] = function(...Qs) {
-                   return vQ(Qs[Xs[13]] = Xs[2], Qs[-Xs[20]] = []), (Qs[Xs[1]] === Xs[2] || Qs[Xs[1]] >= Xs[42]) && ss[Xs[2]](Qs[-Xs[20]], [], Qs[Xs[1]], Xs[1]), Qs[-Xs[20]]
-                 }, ss[Xs[2]] = function(...Qs) {
-                   for (Qs[Xs[13]] = Xs[42], Qs[-Xs[91]] = Qs[Xs[4]]; Qs[-Xs[91]] < Qs[Xs[20]]; Qs[-Xs[91]]++) {
-                     if (Qs[Xs[2]].length !== Qs[-Xs[91]]) return;
-                     for (Qs[Xs[92]] = Xs[1]; Qs[Xs[92]] < Qs[Xs[20]]; Qs[Xs[92]]++) ss[Xs[20]](Qs[Xs[2]], [Qs[-Xs[91]], Qs[Xs[92]]]) && (vQ(Qs[Xs[2]].push([Qs[-Xs[91]], Qs[Xs[92]]]), ss[Xs[2]](Qs[Xs[1]], Qs[Xs[2]], Qs[Xs[20]], Qs[-Xs[91]] + Xs[2])), Qs[Xs[2]].length === Qs[Xs[20] … [truncated]
-                   }
-                 }, ss[Xs[16]] = function(...ss) {
-                   for (vQ(ss[Xs[13]] = Xs[2], ss[Xs[64]] = [], ss[Xs[20]] = ss[Xs[1]].length), ss[Xs[93]] = Xs[1]; ss[Xs[93]] < ss[Xs[20]]; ss[Xs[93]]++)
-                     for (ss[Xs[64]][ss[Xs[93]]] = "", ss[Xs[94]] = Xs[1]; ss[Xs[94]] < ss[Xs[20]]; ss[Xs[94]]++) ss[Xs[64]][ss[Xs[93]]] += ss[Xs[1]][ss[Xs[93]]][Xs[2]] === ss[Xs[94]] ? Xs[95] : Xs[96];
-                   return ss[Xs[64]]
-                 }, ss[Xs[20]] = function(...ss) {
-                   for (vQ(ss[Xs[13]] = Xs[20], ss[Xs[5]] = ss[Xs[1]].length), ss[Xs[14]] = Xs[1]; ss[Xs[14]] < ss[Xs[5]]; ss[Xs[14]]++) {
-                     if (ss[Xs[1]][ss[Xs[14]]][Xs[1]] === ss[Xs[2]][Xs[1]] || ss[Xs[1]][ss[Xs[14]]][Xs[2]] === ss[Xs[2]][Xs[2]]) return Xs[43];
-                     if (Math.abs((ss[Xs[1]][ss[Xs[14]]][Xs[1]] - ss[Xs[2]][Xs[1]]) / (ss[Xs[1]][ss[Xs[14]]][Xs[2]] - ss[Xs[2]][Xs[2]])) === Xs[2]) return Xs[43]
+                 for (tH(xx[Bx[13]] = Bx[2], xx[Bx[78]] = 'eKk[z,f/`MTxZhAs%n]m}G".v|RB{Fqpg^$SO?U*~W)c&9u42<L+#VtN0C=@yDaHlYdi58;:73>_Jr1!w(EXjIQobP6', xx[Bx[0]] = "" + (xx[Bx[1]] || ""), xx[Bx[77]] = xx[Bx[0]].length, xx[Bx[10]] = [], xx[Bx[16]] = Bx[1], xx[Bx[9]] = Bx[1], xx[Bx … [truncated]
+                   if (xx[Bx[31]] = xx[Bx[78]].indexOf(xx[Bx[0]][xx[Bx[11]]]), xx[Bx[31]] !== -Bx[2])
+                     if (xx[Bx[7]] < Bx[1]) xx[Bx[7]] = xx[Bx[31]];
+                     else {
+                       tH(xx[Bx[7]] += xx[Bx[31]] * Bx[32], xx[Bx[16]] |= xx[Bx[7]] << xx[Bx[9]], xx[Bx[9]] += (xx[Bx[7]] & Bx[34]) > Bx[35] ? Bx[36] : Bx[37]);
+                       do {
+                         tH(xx[Bx[10]].push(xx[Bx[16]] & Bx[12]), xx[Bx[16]] >>= Bx[11], xx[Bx[9]] -= Bx[11])
+                       } while (xx[Bx[9]] > Bx[24]);
+                       xx[Bx[7]] = -Bx[2]
+                     } return xx[Bx[7]] > -Bx[2] && xx[Bx[10]].push((xx[Bx[16]] | xx[Bx[7]] << xx[Bx[9]]) & Bx[12]), gx(xx[Bx[10]])
+               }
+ 
+               function Kx(...xx) {
+                 return xx[Bx[13]] = Bx[2], typeof nx[xx[Bx[1]]] === Bx[17] ? nx[xx[Bx[1]]] = rx(lx[xx[Bx[1]]]) : nx[xx[Bx[1]]]
+               }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 1936. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14209-L14210` → after: `L14386-L14403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14386-L14403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14386-L14403) · [Before (L14209-L14210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14209-L14210)

```diff
-                   return Xs[66]
-                 }, console.log(ss[Xs[5]]))
+                   return await (async () => {
+                     function Hx(...xx) {
+                       return xx[Bx[13]] = Bx[2], typeof nx[xx[Bx[1]]] === Bx[17] ? nx[xx[Bx[1]]] = function(...xx) {
+                         for (tH(xx[Bx[13]] = Bx[2], xx[Bx[54]] = 'haeLpEFSfNYBGDIkAC%Ki)Qu#l:JMcRsVg2on+Ht5"j|]?X(`ZW8m{O=dTqr>UP!^7v91yz,~;4w6[$0}.@<3x/&_b*', xx[Bx[0]] = "" + (xx[Bx[1]] || ""), xx[Bx[28]] = xx[Bx[0]].length, xx[Bx[14]] = [], xx[Bx[16]] = Bx[1], xx[Bx[39]] = Bx[ … [truncated]
+                           if (xx[Bx[6]] = xx[Bx[54]].indexOf(xx[Bx[0]][xx[Bx[80]]]), xx[Bx[6]] !== -Bx[2])
+                             if (xx[Bx[7]] < Bx[1]) xx[Bx[7]] = xx[Bx[6]];
+                             else {
+                               tH(xx[Bx[7]] += xx[Bx[6]] * Bx[32], xx[Bx[16]] |= xx[Bx[7]] << xx[Bx[39]], xx[Bx[39]] += (xx[Bx[7]] & Bx[34]) > Bx[35] ? Bx[36] : Bx[37]);
+                               do {
+                                 tH(xx[Bx[14]].push(xx[Bx[16]] & Bx[12]), xx[Bx[16]] >>= Bx[11], xx[Bx[39]] -= Bx[11])
+                               } while (xx[Bx[39]] > Bx[24]);
+                               xx[Bx[7]] = -Bx[2]
+                             } return xx[Bx[7]] > -Bx[2] && xx[Bx[14]].push((xx[Bx[16]] | xx[Bx[7]] << xx[Bx[39]]) & Bx[12]), gx(xx[Bx[14]])
+                       }(lx[xx[Bx[1]]]) : nx[xx[Bx[1]]]
+                     }
+                     return void 0 === await xx() ? Hx(Bx[84]) + Bx[82] : ""
+ ... (2 more added lines; see GitHub link above)
```

#### 1937. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14212` → after: `L14405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14405) · [Before (L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14212)

```diff
-               return Qs(Xs[300]) + "O" in os && ws(), ss[Xs[16]][Qs(Xs[97]) + Xs[98]] * fs
+               return Kx(170) + Bx[271] in Cx && cx(), xx[Bx[0]][Kx(176)] * Ox
```

#### 1938. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14214-L14241` → after: `L14407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14407) · [Before (L14214-L14241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14214-L14241)

```diff
-             return ss[Xs[16]][Qs(Xs[97]) + Xs[98]]
-           },
-           [Ds(Xs[163])]: function(ss, Qs, fs) {
-             fs || (fs = function(...ss) {
-               vQ(ss[Xs[13]] = Xs[1], ss[Xs[5]] = function(...Qs) {
-                 return vQ(Qs[Xs[13]] = Xs[4], Qs[Xs[5]] = {}), Qs[Xs[20]].length !== Qs[Xs[1]].length + Qs[Xs[2]].length ? Xs[43] : ss[Xs[11]](Qs[Xs[1]], Qs[Xs[2]], Qs[Xs[20]], Xs[1], Xs[1], Xs[1], Qs[Xs[5]])
-               }, ss[Xs[11]] = function(...Qs) {
-                 return vQ(Qs[Xs[13]] = Xs[23], Qs[Xs[5]] = Xs[43]), Qs[Xs[30]] >= Qs[Xs[20]].length ? Xs[66] : Qs[Xs[3]]["" + Qs[Xs[4]] + Qs[Xs[42]] + Qs[Xs[30]]] !== Xs[101] ? Qs[Xs[3]]["" + Qs[Xs[4]] + Qs[Xs[42]] + Qs[Xs[30]]] : (Qs[Xs[20]][Qs[Xs[30]]] === Qs[Xs[1]][Qs[Xs[4]]]  … [truncated]
-               }, console.log(ss[Xs[5]]))
-             }), Qs || (Qs = function(...Qs) {
-               return Qs[Xs[13]] = Xs[2], typeof xs[Qs[Xs[1]]] === Xs[19] ? xs[Qs[Xs[1]]] = ss(qs[Qs[Xs[1]]]) : xs[Qs[Xs[1]]]
-             }), ss || (ss = function(...ss) {
-               for (vQ(ss[Xs[13]] = Xs[2], ss[Xs[5]] = 'c8HJROjgFlUbNeSQZIsiqoWfLEXDphTGnCYkMVBdraP+<6_"AtmK3wu$y*(^52[&7{|4x091%:@/#,`=}v.!z>?~);]', ss[Xs[99]] = "" + (ss[Xs[1]] || ""), ss[Xs[15]] = ss[Xs[99]].length, ss[-Xs[100]] = [], ss[Xs[30]] = Xs[1], ss[Xs[46]] = Xs[1], ss[ … [truncated]
-                 if (ss[Xs[47]] = ss[Xs[5]].indexOf(ss[Xs[99]][ss[Xs[11]]]), ss[Xs[47]] !== -Xs[2])
-                   if (ss[Xs[23]] < Xs[1]) ss[Xs[23]] = ss[Xs[47]];
-                   else {
- ... (12 more removed lines; see GitHub link above)
+             return xx[Bx[0]][Hx(Bx[73])]
```

#### 1939. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14243-L14259` → after: `L14409-L14427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14409-L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14409-L14427) · [Before (L14243-L14259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14243-L14259)

```diff
-           [Ds(Xs[150])]: function(ss, Qs) {
-             Qs || (Qs = function(Qs) {
-               return typeof xs[Qs] === Xs[19] ? xs[Qs] = ss(qs[Qs]) : xs[Qs]
-             }), ss || (ss = function(...ss) {
-               for (vQ(ss[Xs[13]] = Xs[2], ss[Xs[2]] = '.2_;@kA5E1sgh`zoDB,MQO(:a#Iu7jT4=+|}%SNimWUdFb!X$*~/<Glp0^3xnHr{ePVf>L]wZv"&Kyqt9[Yc)CR?J86', ss[-Xs[106]] = "" + (ss[Xs[1]] || ""), ss[Xs[107]] = ss[-Xs[106]].length, ss[Xs[16]] = [], ss[Xs[30]] = Xs[1], ss[Xs[41]] = Xs[1],  … [truncated]
-                 if (ss[Xs[47]] = ss[Xs[2]].indexOf(ss[-Xs[106]][ss[Xs[80]]]), ss[Xs[47]] !== -Xs[2])
-                   if (ss[Xs[7]] < Xs[1]) ss[Xs[7]] = ss[Xs[47]];
-                   else {
-                     vQ(ss[Xs[7]] += ss[Xs[47]] * Xs[29], ss[Xs[30]] |= ss[Xs[7]] << ss[Xs[41]], ss[Xs[41]] += (ss[Xs[7]] & Xs[31]) > Xs[32] ? Xs[33] : Xs[34]);
-                     do {
-                       vQ(ss[Xs[16]].push(ss[Xs[30]] & Xs[12]), ss[Xs[30]] >>= Xs[11], ss[Xs[41]] -= Xs[11])
-                     } while (ss[Xs[41]] > Xs[23]);
-                     ss[Xs[7]] = -Xs[2]
-                   } return ss[Xs[7]] > -Xs[2] && ss[Xs[16]].push((ss[Xs[30]] | ss[Xs[7]] << ss[Xs[41]]) & Xs[12]), Ps(ss[Xs[16]])
-             });
-             var [
- ... (1 more removed lines; see GitHub link above)
+           [hx(Bx[47])]: function(...xx) {
+             function Hx(...xx) {
+               return xx[Bx[13]] = Bx[2], typeof nx[xx[Bx[1]]] === Bx[17] ? nx[xx[Bx[1]]] = function(...xx) {
+                 for (tH(xx[Bx[13]] = Bx[2], xx[-Bx[83]] = 'CB7y,RFx"P1f!|Wa=sD@Z]w;8}r:5q+{LKn3vb&tlgz#$Y>j?4M[c`mN~J0T6</2Hip.^*ku_(E)9%IShXAGOodUVeQ', xx[Bx[20]] = "" + (xx[Bx[1]] || ""), xx[Bx[28]] = xx[Bx[20]].length, xx[Bx[10]] = [], xx[Bx[46]] = Bx[1], xx[-Bx[84]] = Bx[1],  … [truncated]
+                   if (xx[-Bx[85]] = xx[-Bx[83]].indexOf(xx[Bx[20]][xx[Bx[11]]]), xx[-Bx[85]] !== -Bx[2])
+                     if (xx[Bx[24]] < Bx[1]) xx[Bx[24]] = xx[-Bx[85]];
+                     else {
+                       tH(xx[Bx[24]] += xx[-Bx[85]] * Bx[32], xx[Bx[46]] |= xx[Bx[24]] << xx[-Bx[84]], xx[-Bx[84]] += (xx[Bx[24]] & Bx[34]) > Bx[35] ? Bx[36] : Bx[37]);
+                       do {
+                         tH(xx[Bx[10]].push(xx[Bx[46]] & Bx[12]), xx[Bx[46]] >>= Bx[11], xx[-Bx[84]] -= Bx[11])
+                       } while (xx[-Bx[84]] > Bx[24]);
+                       xx[Bx[24]] = -Bx[2]
+                     } return xx[Bx[24]] > -Bx[2] && xx[Bx[10]].push((xx[Bx[46]] | xx[Bx[24]] << xx[-Bx[84]]) & Bx[12]), gx(xx[Bx[10]])
+               }(lx[xx[Bx[1]]]) : nx[xx[Bx[1]]]
+             }
+             hx(Bx[198]) in Cx && function(...xx) {
+ ... (3 more added lines; see GitHub link above)
```

#### 1940. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14261-L14262` → after: `L14429-L14430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14429-L14430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14429-L14430) · [Before (L14261-L14262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14261-L14262)

```diff
-             const Ks = fs[Qs(Xs[50])][Qs(Xs[301]) + Qs(Xs[89]) + Qs(Xs[253]) + Qs(152)](ws);
-             return Ks === Xs[37] ? fs[Qs(Xs[50])][Qs(Xs[195]) + Qs(154) + Qs(Xs[210]) + Qs(Xs[204])](Ts, Qs(Xs[108]) + Qs(Xs[109])) : Ks[Qs(Xs[108]) + Qs(Xs[109])]
+             const Ox = xx[Bx[21]][Hx(Bx[92])][Hx(Bx[246]) + Hx(Bx[61]) + Hx(Bx[131]) + Hx(Bx[218])](xx[-Bx[91]]);
+             return Ox === Bx[56] ? xx[Bx[21]][Hx(Bx[92])][Hx(194) + Hx(195) + Hx(Bx[270]) + Hx(Bx[87])](xx[-Bx[93]], Hx(Bx[94]) + Hx(Bx[3]) + Hx(Bx[95])) : Ox[Hx(Bx[94]) + Hx(Bx[3]) + Hx(Bx[95])]
```

#### 1941. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14264` → after: `L14432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14432) · [Before (L14264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14264)

```diff
-         }), Qs === Ds(159) + Ds(160)) {
+         }), Hx === hx(Bx[45]) + hx(Bx[239])) {
```

#### 1942. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14266-L14268` → after: `L14434-L14436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14434-L14436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14434-L14436) · [Before (L14266-L14268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14266-L14268)

```diff
-           for (vQ(ss[Xs[13]] = Xs[2], ss[Xs[111]] = 'PiMV7>m5$!)BDWgz|1_4OostdL?KSA;+l*#XT,@IHbR~2u]{E%kN(e9Y}[^Q"cvFr=xJa.:w&`/y8GfCq30Z<6jUnph', ss[Xs[20]] = "" + (ss[Xs[1]] || ""), ss[Xs[4]] = ss[Xs[20]].length, ss[-Xs[113]] = [], ss[Xs[30]] = Xs[1], ss[-Xs[112]] = Xs[1], ss[X … [truncated]
-             if (ss[-Xs[110]] = ss[Xs[111]].indexOf(ss[Xs[20]][ss[Xs[80]]]), ss[-Xs[110]] !== -Xs[2])
-               if (ss[Xs[7]] < Xs[1]) ss[Xs[7]] = ss[-Xs[110]];
+           for (tH(xx[Bx[13]] = Bx[2], xx[Bx[21]] = 'RT|EWIsXLtfmBkUFAwD7MynSQ1~2)?ro<jaC6gG^x#P9]4*N!/&Kh%lH{5qzpZY}.v`=id>c_J;(:"[V$0ub@+Oe38,', xx[Bx[20]] = "" + (xx[Bx[1]] || ""), xx[Bx[42]] = xx[Bx[20]].length, xx[-Bx[96]] = [], xx[Bx[99]] = Bx[1], xx[-Bx[24]] = Bx[1], xx[-Bx … [truncated]
+             if (xx[-Bx[97]] = xx[Bx[21]].indexOf(xx[Bx[20]][xx[Bx[11]]]), xx[-Bx[97]] !== -Bx[2])
+               if (xx[-Bx[98]] < Bx[1]) xx[-Bx[98]] = xx[-Bx[97]];
```

#### 1943. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14270` → after: `L14438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14438) · [Before (L14270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14270)

```diff
-                 vQ(ss[Xs[7]] += ss[-Xs[110]] * Xs[29], ss[Xs[30]] |= ss[Xs[7]] << ss[-Xs[112]], ss[-Xs[112]] += (ss[Xs[7]] & Xs[31]) > Xs[32] ? Xs[33] : Xs[34]);
+                 tH(xx[-Bx[98]] += xx[-Bx[97]] * Bx[32], xx[Bx[99]] |= xx[-Bx[98]] << xx[-Bx[24]], xx[-Bx[24]] += (xx[-Bx[98]] & Bx[34]) > Bx[35] ? Bx[36] : Bx[37]);
```

#### 1944. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14272-L14275` → after: `L14440-L14447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14440-L14447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14440-L14447) · [Before (L14272-L14275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14272-L14275)

```diff
-                   vQ(ss[-Xs[113]].push(ss[Xs[30]] & Xs[12]), ss[Xs[30]] >>= Xs[11], ss[-Xs[112]] -= Xs[11])
-                 } while (ss[-Xs[112]] > Xs[23]);
-                 ss[Xs[7]] = -Xs[2]
-               } return ss[Xs[7]] > -Xs[2] && ss[-Xs[113]].push((ss[Xs[30]] | ss[Xs[7]] << ss[-Xs[112]]) & Xs[12]), Ps(ss[-Xs[113]])
+                   tH(xx[-Bx[96]].push(xx[Bx[99]] & Bx[12]), xx[Bx[99]] >>= Bx[11], xx[-Bx[24]] -= Bx[11])
+                 } while (xx[-Bx[24]] > Bx[24]);
+                 xx[-Bx[98]] = -Bx[2]
+               } return xx[-Bx[98]] > -Bx[2] && xx[-Bx[96]].push((xx[Bx[99]] | xx[-Bx[98]] << xx[-Bx[24]]) & Bx[12]), gx(xx[-Bx[96]])
+         }
+ 
+         function Sx(xx) {
+           return typeof nx[xx] === Bx[17] ? nx[xx] = tx(lx[xx]) : nx[xx]
```

#### 1945. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14279` → after: `L14451-L14469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14451-L14469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14451-L14469) · [Before (L14279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14279)

```diff
-           return ss[Xs[13]] = Xs[2], typeof xs[ss[Xs[1]]] === Xs[19] ? xs[ss[Xs[1]]] = vs(qs[ss[Xs[1]]]) : xs[ss[Xs[1]]]
+           function Hx(xx) {
+             return typeof nx[xx] === Bx[17] ? nx[xx] = function(xx) {
+               var Hx, Ox, rx, Kx, hx, cx, Jx;
+               for (tH(Hx = "" + (xx || ""), Ox = Hx.length, rx = [], Kx = Bx[1], hx = Bx[1], cx = -Bx[2]), Jx = Bx[1]; Jx < Ox; Jx++) {
+                 var tx = '0F<9UGvZw#P*.AsbSj$r=(g3@T+,)LCK>o]|qkD~y21x^}i?cY%emROB4luHndI:f&{W_8VEpQzhNaX[`tM76!"5/;J'.indexOf(Hx[Jx]);
+                 if (tx !== -Bx[2])
+                   if (cx < Bx[1]) cx = tx;
+                   else {
+                     tH(cx += tx * Bx[32], Kx |= cx << hx, hx += (cx & Bx[34]) > Bx[35] ? Bx[36] : Bx[37]);
+                     do {
+                       tH(rx.push(Kx & Bx[12]), Kx >>= Bx[11], hx -= Bx[11])
+                     } while (hx > Bx[24]);
+                     cx = -Bx[2]
+                   }
+               }
+               return cx > -Bx[2] && rx.push((Kx | cx << hx) & Bx[12]), gx(rx)
+ ... (3 more added lines; see GitHub link above)
```

#### 1946. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14281` → after: `L14471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14471) · [Before (L14281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14281)

```diff
-         Us(Xs[304]), Ws = []
+         Sx(Bx[199]) + "v" in Cx && Dx(), wx = []
```

#### 1947. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L14283` → after: `L14473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R14473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L14473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L14473) · [Before (L14283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L14283)

```diff
-       if (Qs === Ds(Xs[118]) + Ds(Xs[55])) {
+       if (Hx === hx(218) + hx(219)) {
```
