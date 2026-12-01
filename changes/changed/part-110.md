# Changed — Bundle Modifications Report (Part 110 / 168)

- **Updated at**: `2026-12-01T10:41 JST`
- **Part**: `110 / 168` (**429** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 109](part-109.md) · [Part 111 →](part-111.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/91.js` (qj933q.ae719458 → 2goem.1258214c · continued)

- **File**: `bundles/bloxd.io/chunks/js/91.js` (5114 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619)

#### 3489. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25467-L25468` → after: `L26020-L26021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26020-L26021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26020-L26021) · [Before (L25467-L25468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25467-L25468)

```diff
-       const Ts = ss + ws.h - 1;
-       return (fs > 0 ? Ts - Qs : Qs - ss) < 0 ? -1 : Math.max(0, fs > 0 ? ss - Qs : Qs - Ts)
+       const rx = xx + Kx.d - 1;
+       return (Ox > 0 ? rx - Hx : Hx - xx) < 0 ? -1 : Math.max(0, Ox > 0 ? xx - Hx : Hx - rx)
```

#### 3490. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25484` → after: `L26037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26037) · [Before (L25484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25484)

```diff
-       return 0 === ss ? 0 : ss & es || Qs & ys ? ns : Ts || ss & Ds[Qs * ws.i + fs] ? 1 << (1 ^ fs) : 0
+       return 0 === xx ? 0 : xx & fx || Hx & Ax ? Tx : rx || xx & hx[Hx * Kx.g + Ox] ? 1 << (1 ^ Ox) : 0
```

#### 3491. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25490` → after: `L26043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26043) · [Before (L25490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25490)

```diff
-       if (0 === Gs.length && (cs = new Uint8Array((ws.e + 1) * ws.i), Gs = new Uint8Array(ws.e + 1)), !Gs[ss]) {
+       if (0 === zx.length && (Px = new Uint8Array((Kx.c + 1) * Kx.g), zx = new Uint8Array(Kx.c + 1)), !zx[xx]) {
```

#### 3492. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25492` → after: `L26045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26045) · [Before (L25492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25492)

```diff
-         for (let Qs = 0; Qs < ws.i; Qs++) cs[ss * ws.i + Qs] = (0, ws.t)(ss, Qs)
+         for (let Hx = 0; Hx < Kx.g; Hx++) Px[xx * Kx.g + Hx] = (0, Kx.r)(xx, Hx)
```

#### 3493. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25496` → after: `L26049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26049) · [Before (L25496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25496)

```diff
-   39453: (ss, Qs, fs) => {
+   39826: (xx, Hx, Ox) => {
```

#### 3494. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25498` → after: `L26051-L26053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26051-L26053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26051-L26053) · [Before (L25498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25498)

```diff
-       e: () => ws,
+       c: () => Kx,
+       d: () => cx,
+       g: () => rx,
```

#### 3495. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25500-L25501` → after: `L26055-L26056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26055-L26056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26055-L26056) · [Before (L25500-L25501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25500-L25501)

```diff
-       i: () => Ts,
-       k: () => as,
+       l: () => Px,
+       m: () => Nx,
```

#### 3496. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25503-L25505` → after: `L26058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26058) · [Before (L25503-L25505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25503-L25505)

```diff
-       p: () => Ms,
-       q: () => Hs,
-       t: () => Us
+       r: () => Dx
```

#### 3497. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25537` → after: `L26090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26090) · [Before (L25537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25537)

```diff
-     function as() {
+     function ix() {
```

#### 3498. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25561` → after: `L26114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26114) · [Before (L25561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25561)

```diff
-         for (let as = 0; as < Ks; as++)
+         for (let ix = 0; ix < cx; ix++)
```

#### 3499. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25563` → after: `L26116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26116) · [Before (L25563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25563)

```diff
-             for (let Ds = 0; Ds < Ks; Ds++) ws[Hs(as, Ts, Ds)] = ns(ss, Qs, fs, ls, Fs, as * vs, Ts * vs, Ds * vs, vs, Us)
+             for (let hx = 0; hx < cx; hx++) Kx[ox(ix, rx, hx)] = Tx(xx, Hx, Ox, Jx, tx, ix * Sx, rx * Sx, hx * Sx, Sx, Dx)
```

#### 3500. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25571` → after: `L26124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26124) · [Before (L25571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25571)

```diff
-         open: as,
+         open: ix,
```

#### 3501. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25579` → after: `L26132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26132) · [Before (L25579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25579)

```diff
-           const ws = null === Ds ? Bs : Ds[Ts];
+           const Kx = null === hx ? Xx : hx[rx];
```

#### 3502. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25582` → after: `L26135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26135) · [Before (L25582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25582)

```diff
-             for (let Qs = 0; Qs < Fs; Qs++) as[Gs++] = ss;
+             for (let Hx = 0; Hx < tx; Hx++) ix[zx++] = xx;
```

#### 3503. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25589` → after: `L26142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26142) · [Before (L25589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25589)

```diff
-             as[Gs++] = Qs
+             ix[zx++] = Hx
```

#### 3504. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25594` → after: `L26147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26147) · [Before (L25594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25594)

```diff
-           for (let fs = 0; fs < Fs; fs++) ws[Hs(Ks, ss, fs)] = ys(as, As, Ms, es, Ks * ls, ss * ls, fs, ls, Qs, Ns);
+           for (let Ox = 0; Ox < tx; Ox++) Kx[ox(cx, xx, Ox)] = Ax(ix, jx, Nx, fx, cx * Jx, xx * Jx, Ox, Jx, Hx, ax);
```

#### 3505. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25601` → after: `L26154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26154) · [Before (L25601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25601)

```diff
-       return Qs ? Fs.fill(ws) : As(ss, fs, Ts, Ds, Fs, Ks) ? Fs : null
+       return Hx ? tx.fill(Kx) : jx(xx, Ox, rx, hx, tx, cx) ? tx : null
```

#### 3506. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25604` → after: `L26157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26157) · [Before (L25604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25604)

```diff
-     function ys(ss, Qs, fs, Ts, ls, Fs, Us, Hs, as, Bs) {
+     function Ax(xx, Hx, Ox, rx, Jx, tx, Dx, ox, ix, Xx) {
```

#### 3507. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25608` → after: `L26161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26161) · [Before (L25608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25608)

```diff
-         ys = as * Os,
+         Ax = ix * Ix,
```

#### 3508. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25613` → after: `L26166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26166) · [Before (L25613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25613)

```diff
-         for (let Qs = Fs, fs = (ws * as + Fs) * Os + Us; Qs <= Ms; Qs++, fs += Os) Ns |= ss[fs], cs &= ss[fs];
+         for (let Hx = tx, Ox = (Kx * ix + tx) * Ix + Dx; Hx <= Nx; Hx++, Ox += Ix) ax |= xx[Ox], Px &= xx[Ox];
```

#### 3509. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25618` → after: `L26171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26171) · [Before (L25618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25618)

```diff
-         for (let Ks = Fs, Hs = (Ds * as + Fs) * Os + Us; Ks <= Ms; Ks++, Hs += Os) {
+         for (let cx = tx, ox = (hx * ix + tx) * Ix + Dx; cx <= Nx; cx++, ox += Ix) {
```

#### 3510. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25633-L25634` → after: `L26186-L26187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26186-L26187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26186-L26187) · [Before (L25633-L25634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25633-L25634)

```diff
-                 Us = vs / as | 0,
-                 Hs = vs - Us * as;
+                 Dx = Sx / ix | 0,
+                 ox = Sx - Dx * ix;
```

#### 3511. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25660` → after: `L26213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26213) · [Before (L25660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25660)

```diff
-       const as = Ks + Us - 1,
+       const ix = cx + Dx - 1,
```

#### 3512. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25668` → after: `L26221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26221) · [Before (L25668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25668)

```diff
-       for (let es = Ks; es <= as; es++)
+       for (let fx = cx; fx <= ix; fx++)
```

#### 3513. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25680` → after: `L26233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26233) · [Before (L25680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25680)

```diff
-               if (fs === Ks ? es |= 1 : ys(ss - Hs), fs === as ? es |= 2 : ys(ss + Hs), Ts === ls ? es |= 4 : ys(ss - Qs), Ts === Bs ? es |= 8 : ys(ss + Qs), vs === Fs ? es |= 16 : ys(ss - 1), vs === Os ? es |= 32 : ys(ss + 1), 63 === es) return ws
+               if (Ox === cx ? fx |= 1 : Ax(xx - ox), Ox === ix ? fx |= 2 : Ax(xx + ox), rx === Jx ? fx |= 4 : Ax(xx - Hx), rx === Xx ? fx |= 8 : Ax(xx + Hx), Sx === tx ? fx |= 16 : Ax(xx - 1), Sx === Ix ? fx |= 32 : Ax(xx + 1), 63 === fx) return Kx
```

#### 3514. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25695` → after: `L26248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26248) · [Before (L25695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25695)

```diff
-   40414: (ss, Qs, fs) => {
+   40744: (xx, Hx, Ox) => {
```

#### 3515. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25697` → after: `L26250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26250) · [Before (L25697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25697)

```diff
-       c: () => Ks
+       b: () => cx
```

#### 3516. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25699` → after: `L26252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26252) · [Before (L25699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25699)

```diff
-     var Ts = fs(4106),
+     var rx = Ox(4187),
```

#### 3517. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25701` → after: `L26254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26254) · [Before (L25701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25701)

```diff
-       Ds = fs(39737);
+       hx = Ox(40081);
```

#### 3518. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25707` → after: `L26260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26260) · [Before (L25707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25707)

```diff
-         return 32 === ss && Qs.isBloxdWasmReady() ? new Ks(ss, Qs, Qs.getBloxdWasm().HQ.HB(), fs) : Ks.js(ss)
+         return 32 === xx && Hx.isBloxdWasmReady() ? new cx(xx, Hx, Hx.getBloxdWasm().MH.pX(), Ox) : cx.js(xx)
```

#### 3519. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25710` → after: `L26263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26263) · [Before (L25710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25710)

```diff
-         this.size = ss, this.wasm = Qs, this.KH = Ts, this.volume = void 0, this.tH = void 0, this.Vl = new Map, this.unsubscribe = [], this.volume = ss * ss * ss, this.tH = fs, Qs && this.unsubscribe.push(Qs.onBloxdWasmMemoryGrown((ss => {
+         this.size = xx, this.wasm = Hx, this.bo = rx, this.volume = void 0, this.Ki = void 0, this.UJ = new Map, this.unsubscribe = [], this.volume = xx * xx * xx, this.Ki = Ox, Hx && this.unsubscribe.push(Hx.onBloxdWasmMemoryGrown((xx => {
```

#### 3520. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25717` → after: `L26270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26270) · [Before (L25717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25717)

```diff
-         return this.tH
+         return this.Ki
```

#### 3521. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25719-L25720` → after: `L26272-L26273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26272-L26273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26272-L26273) · [Before (L25719-L25720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25719-L25720)

```diff
-       kHs() {
-         return this.tH ? null : this.newArray()
+       Aox() {
+         return this.Ki ? null : this.newArray()
```

#### 3522. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25723` → after: `L26276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26276) · [Before (L25723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25723)

```diff
-         if (ss && (this.Vl.has(ss) || !this.tH)) return ss;
+         if (xx && (this.UJ.has(xx) || !this.Ki)) return xx;
```

#### 3523. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25725` → after: `L26278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26278) · [Before (L25725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25725)

```diff
-           const fs = Qs.Xa(!ss);
+           const Ox = Hx.PX(!xx);
```

#### 3524. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25728` → after: `L26281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26281) · [Before (L25728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25728)

```diff
-             ptr: Qs.LB(fs)
+             ptr: Hx.HI(Ox)
```

#### 3525. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25731` → after: `L26284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26284) · [Before (L25731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25731)

```diff
-         if (!Qs) return null !== ss && void 0 !== ss ? ss : this.newArray();
+         if (!Hx) return null !== xx && void 0 !== xx ? xx : this.newArray();
```

#### 3526. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25735` → after: `L26288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26288) · [Before (L25735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25735)

```diff
-         return this.Vl.set(Ts, Qs), Ts
+         return this.UJ.set(rx, Hx), rx
```

#### 3527. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25738-L25740` → after: `L26291-L26293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26291-L26293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26291-L26293) · [Before (L25738-L25740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25738-L25740)

```diff
-         const Qs = this.Vl.get(ss);
-         return Qs && this.tH ? {
-           tH: this.tH,
+         const Hx = this.UJ.get(xx);
+         return Hx && this.Ki ? {
+           Ki: this.Ki,
```

#### 3528. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25745-L25746` → after: `L26298-L26299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26298-L26299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26298-L26299) · [Before (L25745-L25746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25745-L25746)

```diff
-         if (!this.tH) return null;
-         for (const Qs of this.Vl.values())
+         if (!this.Ki) return null;
+         for (const Hx of this.UJ.values())
```

#### 3529. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25751` → after: `L26304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26304) · [Before (L25751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25751)

```diff
-         const ws = this.Vl.get(Ts);
+         const Kx = this.UJ.get(rx);
```

#### 3530. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25753` → after: `L26306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26306) · [Before (L25753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25753)

```diff
-           Ts.OB(ss, Qs, fs, ws.slot)
+           rx.UX(xx, Hx, Ox, Kx.slot)
```

#### 3531. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25757-L25759` → after: `L26310-L26312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26310-L26312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26310-L26312) · [Before (L25757-L25759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25757-L25759)

```diff
-         const Qs = this.Vl.get(ss);
-         Qs && (this.Vl.delete(ss), ss.data = new Uint16Array(0), this.call("freeing a chunk's slot", (ss => {
-           ss.TB(Qs.slot)
+         const Hx = this.UJ.get(xx);
+         Hx && (this.UJ.delete(xx), xx.data = new Uint16Array(0), this.call("freeing a chunk's slot", (xx => {
+           xx.bX(Hx.slot)
```

#### 3532. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25763-L25765` → after: `L26316-L26318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26316-L26318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26316-L26318) · [Before (L25763-L25765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25763-L25765)

```diff
-         const Qs = this.Vl.get(ss),
-           fs = Qs && this.call("encoding a chunk", (ss => ss.sB(Qs.slot)));
-         return null !== fs && void 0 !== fs ? fs : Ds.encode(ss.data)
+         const Hx = this.UJ.get(xx),
+           Ox = Hx && this.call("encoding a chunk", (xx => xx.uX(Hx.slot)));
+         return null !== Ox && void 0 !== Ox ? Ox : hx.encode(xx.data)
```

#### 3533. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25768` → after: `L26321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26321) · [Before (L25768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25768)

```diff
-         return this.Vl.size
+         return this.UJ.size
```

#### 3534. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25772-L25773` → after: `L26325-L26326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26325-L26326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26325-L26326) · [Before (L25772-L25773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25772-L25773)

```diff
-         const fs = null !== (ss = null === (Qs = this.tH) || void 0 === Qs ? void 0 : Qs.wB()) && void 0 !== ss ? ss : 0;
-         if (fs !== this.Vl.size) throw new Error(`The chunk store holds ${fs} slots for ${this.Vl.size} arrays`)
+         const Ox = null !== (xx = null === (Hx = this.Ki) || void 0 === Hx ? void 0 : Hx.MX()) && void 0 !== xx ? xx : 0;
+         if (Ox !== this.UJ.size) throw new Error(`The chunk store holds ${Ox} slots for ${this.UJ.size} arrays`)
```

#### 3535. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25779` → after: `L26332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26332) · [Before (L25779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25779)

```diff
-         if (!this.tH) return null;
+         if (!this.Ki) return null;
```

#### 3536. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25781` → after: `L26334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26334) · [Before (L25781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25781)

```diff
-           return Qs(this.tH)
+           return Hx(this.Ki)
```

#### 3537. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25785` → after: `L26338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26338) · [Before (L25785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25785)

```diff
-           return this.KH(new Error(`The wasm chunk store failed ${ss} (${Qs}), so chunks are plain arrays from now on`)), null
+           return this.bo(new Error(`The wasm chunk store failed ${xx} (${Hx}), so chunks are plain arrays from now on`)), null
```

#### 3538. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25791` → after: `L26344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26344) · [Before (L25791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25791)

```diff
-           }] of this.Vl) Qs.data = new Uint16Array(ss, fs, this.volume)
+           }] of this.UJ) Hx.data = new Uint16Array(xx, Ox, this.volume)
```

#### 3539. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25794-L25795` → after: `L26347-L26348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26347-L26348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26347-L26348) · [Before (L25794-L25795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25794-L25795)

```diff
-         if (!this.tH) return;
-         this.tH = null;
+         if (!this.Ki) return;
+         this.Ki = null;
```

#### 3540. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25799-L25800` → after: `L26352-L26353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26352-L26353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26352-L26353) · [Before (L25799-L25800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25799-L25800)

```diff
-           }] of this.Vl) Qs.data = new Uint16Array(ss, fs, this.volume).slice();
-         this.Vl.clear();
+           }] of this.UJ) Hx.data = new Uint16Array(xx, Ox, this.volume).slice();
+         this.UJ.clear();
```

#### 3541. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25805` → after: `L26358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26358) · [Before (L25805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25805)

```diff
-   39467: (ss, Qs, fs) => {
+   39844: (xx, Hx, Ox) => {
```

#### 3542. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25810` → after: `L26363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26363) · [Before (L25810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25810)

```diff
-       e: () => Ts
+       b: () => rx
```

#### 3543. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25813` → after: `L26366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26366) · [Before (L25813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25813)

```diff
-   40371: (ss, Qs, fs) => {
+   40699: (xx, Hx, Ox) => {
```

#### 3544. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25815-L25817` → after: `L26368-L26370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26368-L26370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26368-L26370) · [Before (L25815-L25817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25815-L25817)

```diff
-       b: () => Os,
-       f: () => Bs,
-       j: () => as
+       e: () => Ix,
+       g: () => Xx,
+       i: () => ix
```

#### 3545. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25819-L25822` → after: `L26372-L26375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26372-L26375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26372-L26375) · [Before (L25819-L25822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25819-L25822)

```diff
-     var Ts = fs(39484),
-       ws = fs(4140),
-       Ds = fs(39313),
-       Ks = fs(4131);
+     var rx = Ox(39850),
+       Kx = Ox(4222),
+       hx = Ox(39702),
+       cx = Ox(4215);
```

#### 3546. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25828` → after: `L26381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26381) · [Before (L25828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25828)

```diff
-         levels: (0, ws.x)(),
+         levels: (0, Kx.A)(),
```

#### 3547. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25846` → after: `L26399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26399) · [Before (L25846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25846)

```diff
-       Qs.frame = (0, Ds.o)();
+       Hx.frame = (0, hx.r)();
```

#### 3548. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25851` → after: `L26404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26404) · [Before (L25851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25851)

```diff
-     function as(ss, Qs) {
+     function ix(xx, Hx) {
```

#### 3549. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25853` → after: `L26406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26406) · [Before (L25853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25853)

```diff
-       return fs.frame !== (0, Ds.o)() && Hs(ss, fs, ss.YC.oN(Qs)), fs.levels
+       return Ox.frame !== (0, hx.r)() && ox(xx, Ox, xx.kF.fW(Hx)), Ox.levels
```

#### 3550. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25858` → after: `L26411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26411) · [Before (L25858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25858)

```diff
-       if (fs.frame !== (0, Ds.o)()) {
+       if (Ox.frame !== (0, hx.r)()) {
```

#### 3551. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25860-L25861` → after: `L26413-L26414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26413-L26414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26413-L26414) · [Before (L25860-L25861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25860-L25861)

```diff
-         const ws = ss.YC.oN(Qs),
-           Ds = null === (Ts = ss.YC.MTs(Qs)) || void 0 === Ts ? void 0 : Ts.offset;
+         const Kx = xx.kF.fW(Hx),
+           hx = null === (rx = xx.kF.Irx(Hx)) || void 0 === rx ? void 0 : rx.offset;
```

#### 3552. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25871` → after: `L26424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26424) · [Before (L25871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25871)

```diff
-   39484: (ss, Qs, fs) => {
+   39850: (xx, Hx, Ox) => {
```

#### 3553. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25873-L25874` → after: `L26426-L26427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26426-L26427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26426-L26427) · [Before (L25873-L25874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25873-L25874)

```diff
-       c: () => Fs,
-       f: () => Ls,
+       d: () => tx,
+       e: () => dx,
```

#### 3554. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25876-L25877` → after: `L26429-L26430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26429-L26430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26429-L26430) · [Before (L25876-L25877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25876-L25877)

```diff
-       h: () => ds,
-       l: () => vs,
+       j: () => Gx,
+       m: () => Sx,
```

#### 3555. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25880` → after: `L26433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26433) · [Before (L25880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25880)

```diff
-     var Ts = fs(363),
+     var rx = Ox(422),
```

#### 3556. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25882-L25885` → after: `L26435-L26438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26435-L26438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26435-L26438) · [Before (L25882-L25885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25882-L25885)

```diff
-       Ds = fs(4140),
-       Ks = fs(39044),
-       ls = fs(39291);
-     const Fs = (0, Ds.x)().fill(1);
+       hx = Ox(4222),
+       cx = Ox(39424),
+       Jx = Ox(39682);
+     const tx = (0, hx.A)().fill(1);
```

#### 3557. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25890-L25897` → after: `L26443-L26450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26443-L26450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26443-L26450) · [Before (L25890-L25897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25890-L25897)

```diff
-     const Us = (0, Ds.B)(),
-       Hs = (0, Ds.B)(),
-       as = (0, Ds.B)(),
-       Bs = (0, Ds.B)(),
-       Os = (0, Ds.B)(),
-       As = (0, Ds.B)(),
-       Ms = (0, Ds.B)(),
-       ys = (0, Ds.B)(),
+     const Dx = (0, hx.D)(),
+       ox = (0, hx.D)(),
+       ix = (0, hx.D)(),
+       Xx = (0, hx.D)(),
+       Ix = (0, hx.D)(),
+       jx = (0, hx.D)(),
+       Nx = (0, hx.D)(),
+       Ax = (0, hx.D)(),
```

#### 3558. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25901` → after: `L26454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26454) · [Before (L25901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25901)

```diff
-       cs = (0, Ds.x)();
+       Px = (0, hx.A)();
```

#### 3559. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25904-L25908` → after: `L26457-L26461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26457-L26461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26457-L26461) · [Before (L25904-L25908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25904-L25908)

```diff
-       const Ks = ss.yHs(Qs, fs, Ts);
-       if (!Ks || !Ks.BO) return ws[0] = 0, ws[1] = 0, ws[2] = 0, ws[3] = 15, ws;
-       const ls = ss.OH,
-         Fs = ss.aHs(Qs) * ls * ls + ss.aHs(fs) * ls + ss.aHs(Ts);
-       return (0, Ds.J)(Ks.BO, Ks.yO, Fs, ws), ws
+       const cx = xx.Sox(Hx, Ox, rx);
+       if (!cx || !cx.RI) return Kx[0] = 0, Kx[1] = 0, Kx[2] = 0, Kx[3] = 15, Kx;
+       const Jx = xx.Uo,
+         tx = xx.rox(Hx) * Jx * Jx + xx.rox(Ox) * Jx + xx.rox(rx);
+       return (0, hx.P)(cx.RI, cx.LI, tx, Kx), Kx
```

#### 3560. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25916` → after: `L26469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26469) · [Before (L25916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25916)

```diff
-       return ss <= 0 ? Qs : Qs <= 0 ? ss : ss + (Qs - ss) * fs
+       return xx <= 0 ? Hx : Hx <= 0 ? xx : xx + (Hx - xx) * Ox
```

#### 3561. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25921` → after: `L26474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26474) · [Before (L25921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25921)

```diff
-         tH: fs
+         Ki: Ox
```

#### 3562. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25923` → after: `L26476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26476) · [Before (L25923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25923)

```diff
-       Gs(fs, Ks, ls, Fs, Us), Gs(fs, Ks + 1, ls, Fs, Hs), Gs(fs, Ks, ls + 1, Fs, as), Gs(fs, Ks + 1, ls + 1, Fs, Bs), Gs(fs, Ks, ls, Fs + 1, Os), Gs(fs, Ks + 1, ls, Fs + 1, As), Gs(fs, Ks, ls + 1, Fs + 1, Ms), Gs(fs, Ks + 1, ls + 1, Fs + 1, ys), Cs(Hs) && Cs(Os) && As.set(Us), Cs … [truncated]
+       zx(Ox, cx, Jx, tx, Dx), zx(Ox, cx + 1, Jx, tx, ox), zx(Ox, cx, Jx + 1, tx, ix), zx(Ox, cx + 1, Jx + 1, tx, Xx), zx(Ox, cx, Jx, tx + 1, Ix), zx(Ox, cx + 1, Jx, tx + 1, jx), zx(Ox, cx, Jx + 1, tx + 1, Nx), zx(Ox, cx + 1, Jx + 1, tx + 1, Ax), Wx(ox) && Wx(Ix) && jx.set(Dx), Wx … [truncated]
```

#### 3563. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25925` → after: `L26478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26478) · [Before (L25925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25925)

```diff
-         hs = ks(as[0], Bs[0], vs),
+         Fx = Yx(ix[0], Xx[0], Sx),
```

#### 3564. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25932` → after: `L26485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26485) · [Before (L25932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25932)

```diff
-         Is = ks(as[1], Bs[1], vs),
+         mx = Yx(ix[1], Xx[1], Sx),
```

#### 3565. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25939` → after: `L26492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26492) · [Before (L25939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25939)

```diff
-         Es = ks(as[2], Bs[2], vs),
+         Rx = Yx(ix[2], Xx[2], Sx),
```

#### 3566. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25946` → after: `L26499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26499) · [Before (L25946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25946)

```diff
-         Rs = ks(as[3], Bs[3], vs),
+         Zx = Yx(ix[3], Xx[3], Sx),
```

#### 3567. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25957` → after: `L26510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26510) · [Before (L25957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25957)

```diff
-         tH: Ds
+         Ki: hx
```

#### 3568. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25963` → after: `L26516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26516) · [Before (L25963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25963)

```diff
-             jH: Ks
+             yo: cx
```

#### 3569. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25969-L25975` → after: `L26522-L26528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26522-L26528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26522-L26528) · [Before (L25969-L25975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25969-L25975)

```diff
-           let as = null !== (Ts = Ks.skyLightColourOverride) && void 0 !== Ts ? Ts : Ks.iFs,
-             Bs = null !== (Ds = Ks.ambientLightColourOverride) && void 0 !== Ds ? Ds : Ks.VFs;
-           Ks.visionMinLightColour && (as = ws().max(ns, as, Ks.visionMinLightColour), Bs = ws().max(Ns, Bs, Ks.visionMinLightColour));
-           const Os = Math.max(Fs, vs, Us) * ls.g;
-           Fs = Math.max(Fs, Os), vs = Math.max(vs, Os), Us = Math.max(Us, Os), Fs = (0, ls.tb)(Fs), vs = (0, ls.tb)(vs), Us = (0, ls.tb)(Us);
-           const As = (0, ls.tb)(Hs);
-           ws().lerp(fs, Bs, as, As), Fs = (0, ls.s)(Fs, Bs[0]), vs = (0, ls.s)(vs, Bs[1]), Us = (0, ls.s)(Us, Bs[2]), fs[0] = Math.max(Fs, fs[0]), fs[1] = Math.max(vs, fs[1]), fs[2] = Math.max(Us, fs[2])
+           let ix = null !== (rx = cx.skyLightColourOverride) && void 0 !== rx ? rx : cx.btx,
+             Xx = null !== (hx = cx.ambientLightColourOverride) && void 0 !== hx ? hx : cx.Mtx;
+           cx.visionMinLightColour && (ix = Kx().max(Tx, ix, cx.visionMinLightColour), Xx = Kx().max(ax, Xx, cx.visionMinLightColour));
+           const Ix = Math.max(tx, Sx, Dx) * Jx.f;
+           tx = Math.max(tx, Ix), Sx = Math.max(Sx, Ix), Dx = Math.max(Dx, Ix), tx = (0, Jx.yb)(tx), Sx = (0, Jx.yb)(Sx), Dx = (0, Jx.yb)(Dx);
+           const jx = (0, Jx.yb)(ox);
+           Kx().lerp(Ox, Xx, ix, jx), tx = (0, Jx.q)(tx, Xx[0]), Sx = (0, Jx.q)(Sx, Xx[1]), Dx = (0, Jx.q)(Dx, Xx[2]), Ox[0] = Math.max(tx, Ox[0]), Ox[1] = Math.max(Sx, Ox[1]), Ox[2] = Math.max(Dx, Ox[2])
```

#### 3570. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25981` → after: `L26534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26534) · [Before (L25981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25981)

```diff
-       if (ss.jH.rA) {
+       if (xx.yo.cN) {
```

#### 3571. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26004-L26005` → after: `L26557-L26558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26557-L26558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26557-L26558) · [Before (L26004-L26005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26004-L26005)

```diff
-         Ks = ss.YV.aLightLevels;
-       Ks && (0, ls.db)(Ks.x, Ks.y, Ks.z, Ks.w, Qs) && Ks.WQs(fs, Ts, ws, Ds)
+         cx = xx.yV.aLightLevels;
+       cx && (0, Jx.Y)(cx.x, cx.y, cx.z, cx.w, Hx) && cx.BHx(Ox, rx, Kx, hx)
```

#### 3572. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26008` → after: `L26561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26561) · [Before (L26008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26008)

```diff
-   39310: (ss, Qs, fs) => {
+   39699: (xx, Hx, Ox) => {
```

#### 3573. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26011` → after: `L26564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26564) · [Before (L26011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26011)

```diff
-       g: () => Fs,
+       f: () => tx,
```

#### 3574. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26015` → after: `L26568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26568) · [Before (L26015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26015)

```diff
-     var Ts = fs(39212);
+     var rx = Ox(39600);
```

#### 3575. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26032` → after: `L26585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26585) · [Before (L26032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26032)

```diff
-       for (const Qs of Ds) Qs.isFrozen && (Qs.checkReadyOnlyOnce = !1, (0, Ts.db)(Qs, !1), ss.push(Qs)), (0, Ts.Q)(Qs);
+       for (const Hx of hx) Hx.isFrozen && (Hx.checkReadyOnlyOnce = !1, (0, rx.gb)(Hx, !1), xx.push(Hx)), (0, rx.S)(Hx);
```

#### 3576. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26035` → after: `L26588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26588) · [Before (L26035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26035)

```diff
-           for (const Qs of ss) Ds.has(Qs) && (Qs.checkReadyOnlyOnce = !0, (0, Ts.db)(Qs, !0))
+           for (const Hx of xx) hx.has(Hx) && (Hx.checkReadyOnlyOnce = !0, (0, rx.gb)(Hx, !0))
```

#### 3577. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26040` → after: `L26593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26593) · [Before (L26040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26040)

```diff
-   39291: (ss, Qs, fs) => {
+   39682: (xx, Hx, Ox) => {
```

#### 3578. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26042-L26046` → after: `L26595-L26603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26595-L26603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26595-L26603) · [Before (L26042-L26046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26042-L26046)

```diff
-       D: () => cs,
-       H: () => ds,
-       J: () => Cs,
-       N: () => Ls,
-       P: () => ks,
+       $: () => bx,
+       C: () => Gx,
+       E: () => Wx,
+       F: () => dx,
+       G: () => Yx,
+       K: () => Fx,
+       M: () => nx,
+       O: () => Rx,
+       R: () => Lx,
```

#### 3579. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26048-L26053` → after: `L26605-L26607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26605-L26607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26605-L26607) · [Before (L26048-L26053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26048-L26053)

```diff
-       T: () => xs,
-       W: () => Es,
-       _: () => gs,
-       ab: () => ps,
-       bb: () => us,
-       db: () => ls,
+       V: () => Qx,
+       Y: () => Jx,
+       cb: () => Mx,
```

#### 3580. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26055-L26060` → after: `L26609-L26612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26609-L26612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26609-L26612) · [Before (L26055-L26060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26055-L26060)

```diff
-       fb: () => ts,
-       g: () => Us,
-       hb: () => rs,
-       j: () => ms,
-       k: () => qs,
-       kb: () => bs,
+       eb: () => Vx,
+       f: () => Dx,
+       h: () => ex,
+       ib: () => qx,
```

#### 3581. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26063` → after: `L26615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26615) · [Before (L26063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26063)

```diff
-       nb: () => zs,
+       m: () => ux,
```

#### 3582. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26066` → after: `L26618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26618) · [Before (L26066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26066)

```diff
-       qb: () => Ws,
+       q: () => ix,
```

#### 3583. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26068-L26069` → after: `L26620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26620) · [Before (L26068-L26069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26068-L26069)

```diff
-       s: () => as,
-       tb: () => Fs,
+       s: () => Bx,
```

#### 3584. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26073` → after: `L26626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26626) · [Before (L26073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26073)

```diff
-     var Ts = fs(39181);
+     var rx = Ox(39576);
```

#### 3585. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26076` → after: `L26629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26629) · [Before (L26076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26076)

```diff
-       return "vertex" === Qs ? (0, Ts.Nb)(ss, fs) : (0, Ts.bb)(ss, fs)
+       return "vertex" === Hx ? (0, rx.Ib)(xx, Ox) : (0, rx.W)(xx, Ox)
```

#### 3586. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26080` → after: `L26633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26633) · [Before (L26080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26080)

```diff
-       if (!Number.isFinite(ss)) throw new Error(`Cannot emit ${ss} as a shader float literal`);
+       if (!Number.isFinite(xx)) throw new Error(`Cannot emit ${xx} as a shader float literal`);
```

#### 3587. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26082` → after: `L26635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26635) · [Before (L26082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26082)

```diff
-       return /[.e]/.test(Qs) ? Qs : `${Qs}.0`
+       return /[.e]/.test(Hx) ? Hx : `${Hx}.0`
```

#### 3588. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26096` → after: `L26649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26649) · [Before (L26096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26096)

```diff
-       return `{\n        ${(0,Ts.F)(ss,Qs,"base",`${fs} / (3.0 - 2.0 * ${fs})`)}\n        ${(0,Ts.F)(ss,Qs,"dark","1.0 - base")}\n        ${fs} = 1.0 - dark * dark * dark;\n    }`
+       return `{\n        ${(0,rx.C)(xx,Hx,"base",`${Ox} / (3.0 - 2.0 * ${Ox})`)}\n        ${(0,rx.C)(xx,Hx,"dark","1.0 - base")}\n        ${Ox} = 1.0 - dark * dark * dark;\n    }`
```

#### 3589. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26103` → after: `L26656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26656) · [Before (L26103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26103)

```diff
-       return `max(${Qs}, ${(0,Ts.o)(ss,"vec3",`(${fs}) * ${ws}`)})`
+       return `max(${Hx}, ${(0,rx.l)(xx,"vec3",`(${Ox}) * ${Kx}`)})`
```

#### 3590. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26106` → after: `L26659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26659) · [Before (L26106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26106)

```diff
-     function as(ss, Qs) {
+     function ix(xx, Hx) {
```

#### 3591. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26111-L26112` → after: `L26664-L26665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26664-L26665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26664-L26665) · [Before (L26111-L26112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26111-L26112)

```diff
-       const fs = (0, Ts.Gb)(ss, "uAmbientLightColour");
-       return `${fs} + (${Qs}) * (1.0 - ${fs})`
+       const Ox = (0, rx.Ab)(xx, "uAmbientLightColour");
+       return `${Ox} + (${Hx}) * (1.0 - ${Ox})`
```

#### 3592. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26120` → after: `L26673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26673) · [Before (L26120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26120)

```diff
-       return Ns(ss, `heldLight = ${Bs(ss,"heldLight")};\n                ${Qs} = max(${Qs}, heldLight);`)
+       return ax(xx, `heldLight = ${Xx(xx,"heldLight")};\n                ${Hx} = max(${Hx}, heldLight);`)
```

#### 3593. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26124` → after: `L26677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26677) · [Before (L26124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26124)

```diff
-       return Ns(ss, `${fs} = heldLight;\n                heldLight = ${Bs(ss,"heldLight")};\n                ${Qs} = max(${Qs}, heldLight);`)
+       return ax(xx, `${Ox} = heldLight;\n                heldLight = ${Xx(xx,"heldLight")};\n                ${Hx} = max(${Hx}, heldLight);`)
```

#### 3594. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26128-L26132` → after: `L26681-L26685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26681-L26685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26681-L26685) · [Before (L26128-L26132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26128-L26132)

```diff
-       const fs = (0, Ts.Gb)(ss, "uHeldLightColour"),
-         ws = (0, Ts.Gb)(ss, "uHeldLightPos"),
-         Ks = (0, Ts.bb)(ss, "vPositionW"),
-         ls = (0, Ts.M)(ss);
-       return `{\n        ${(0,Ts.F)(ss,"float","maxComponent",`max(${fs}.r, max(${fs}.g, ${fs}.b))`)}\n        if (maxComponent > 0.0) {\n            ${(0,Ts.F)(ss,"float","coneCos",`${ws}.w`)}\n            ${(0,Ts.F)(ss,"float","rangeOverride",`${fs}.a`)}\n\n            ${(0,Ts. … [truncated]
+       const Ox = (0, rx.Ab)(xx, "uHeldLightColour"),
+         Kx = (0, rx.Ab)(xx, "uHeldLightPos"),
+         cx = (0, rx.W)(xx, "vPositionW"),
+         Jx = (0, rx.H)(xx);
+       return `{\n        ${(0,rx.C)(xx,"float","maxComponent",`max(${Ox}.r, max(${Ox}.g, ${Ox}.b))`)}\n        if (maxComponent > 0.0) {\n            ${(0,rx.C)(xx,"float","coneCos",`${Kx}.w`)}\n            ${(0,rx.C)(xx,"float","rangeOverride",`${Ox}.a`)}\n\n            ${(0,rx. … [truncated]
```

#### 3595. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26136` → after: `L26689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26689) · [Before (L26136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26136)

```diff
-       return (0, Ts.fb)(ss) ? "!var finalDiffuse: vec3f=clamp\\(" : "!vec3 finalDiffuse=clamp\\("
+       return (0, rx.ab)(xx) ? "!var finalDiffuse: vec3f=clamp\\(" : "!vec3 finalDiffuse=clamp\\("
```

#### 3596. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26140` → after: `L26693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26693) · [Before (L26140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26140)

```diff
-       return (0, Ts.fb)(ss) ? "var finalDiffuse: vec3f=clamp(" : "vec3 finalDiffuse=clamp("
+       return (0, rx.ab)(xx) ? "var finalDiffuse: vec3f=clamp(" : "vec3 finalDiffuse=clamp("
```

#### 3597. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26153` → after: `L26706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26706) · [Before (L26153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26153)

```diff
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    ${(0,Ts.Jb)(ss,"vTerrainLambert","float","mediump")}\n    #endif\n`
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    ${(0,rx.Bb)(xx,"vTerrainLambert","float","mediump")}\n    #endif\n`
```

#### 3598. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26157-L26159` → after: `L26710-L26712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26710-L26712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26710-L26712) · [Before (L26157-L26159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26157-L26159)

```diff
-       const fs = (0, Ts.Nb)(ss, "vNormalW"),
-         ws = (0, Ts.Gb)(ss, "uDirLights");
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n        ${(0,Ts.Nb)(ss,"vTerrainLambert")} = ${Qs>0?Array.from({length:Qs},((ss,Qs)=>`
+       const Ox = (0, rx.Ib)(xx, "vNormalW"),
+         Kx = (0, rx.Ab)(xx, "uDirLights");
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n        ${(0,rx.Ib)(xx,"vTerrainLambert")} = ${Hx>0?Array.from({length:Hx},((xx,Hx)=>`
```

#### 3599. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26178-L26181` → after: `L26731-L26734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26731-L26734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26731-L26734) · [Before (L26178-L26181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26178-L26181)

```diff
-       const Qs = (0, Ts.Nb)(ss, "vTerrainLambert"),
-         fs = `abs(${(0,Ts.Gb)(ss,"uUnshadedLayers")} - ${(0,Ts.o)(ss,"vec4","atlasIdxIn")})`,
-         ws = (0, Ts.o)(ss, "vec4", "0.5");
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    #ifdef BLOXD_TERRAIN_UNSHADED\n        ${Qs} = 1.0;\n    #else\n    #ifdef BLOXD_PLUGIN_ATLAS_TEXTURE\n        if (${(0,Ts.O)(ss,`any(lessThan(${fs}, ${ws}))`,`any(${fs} < ${ws})`)}) {\n            ${Qs} = 1.0;\n        }\ … [truncated]
+       const Hx = (0, rx.Ib)(xx, "vTerrainLambert"),
+         Ox = `abs(${(0,rx.Ab)(xx,"uUnshadedLayers")} - ${(0,rx.l)(xx,"vec4","atlasIdxIn")})`,
+         Kx = (0, rx.l)(xx, "vec4", "0.5");
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    #ifdef BLOXD_TERRAIN_UNSHADED\n        ${Hx} = 1.0;\n    #else\n    #ifdef BLOXD_PLUGIN_ATLAS_TEXTURE\n        if (${(0,rx.K)(xx,`any(lessThan(${Ox}, ${Kx}))`,`any(${Ox} < ${Kx})`)}) {\n            ${Hx} = 1.0;\n        }\ … [truncated]
```

#### 3600. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26185` → after: `L26738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26738) · [Before (L26185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26185)

```diff
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    diffuseBase += ${(0,Ts.o)(ss,"vec3",(0,Ts.bb)(ss,"vTerrainLambert"))};\n    #endif\n`
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    diffuseBase += ${(0,rx.l)(xx,"vec3",(0,rx.W)(xx,"vTerrainLambert"))};\n    #endif\n`
```

#### 3601. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26189-L26191` → after: `L26742-L26744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26742-L26744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26742-L26744) · [Before (L26189-L26191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26189-L26191)

```diff
-       const Qs = (0, Ts.g)(ss, "aPackedLightLevels", "float", "highp"),
-         fs = (0, Ts.Jb)(ss, "vLightLevels", "vec4", "mediump");
-       return (0, Ts.fb)(ss) ? `\n    #ifdef BLOXD_LIGHT_WORD\n    attribute aPackedLightLevels: u32;\n    #endif\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_LIGHT_WORD\n    ${Qs}\n    #endif\n    ${fs}\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${Qs}\n    ${fs}\n    #en … [truncated]
+       const Hx = (0, rx.d)(xx, "aPackedLightLevels", "float", "highp"),
+         Ox = (0, rx.Bb)(xx, "vLightLevels", "vec4", "mediump");
+       return (0, rx.ab)(xx) ? `\n    #ifdef BLOXD_LIGHT_WORD\n    attribute aPackedLightLevels: u32;\n    #endif\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_LIGHT_WORD\n    ${Hx}\n    #endif\n    ${Ox}\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${Hx}\n    ${Ox}\n    #en … [truncated]
```

#### 3602. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26197-L26198` → after: `L26750-L26751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26750-L26751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26750-L26751) · [Before (L26197-L26198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26197-L26198)

```diff
-             const ws = 1 === fs ? Qs : `floor(${Qs} / ${Ds(fs)})`;
-             return `${(0,Ts.kb)(ss,ws,"16.0")} / 15.0`
+             const Kx = 1 === Ox ? Hx : `floor(${Hx} / ${hx(Ox)})`;
+             return `${(0,rx.gb)(xx,Kx,"16.0")} / 15.0`
```

#### 3603. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26200` → after: `L26753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26753) · [Before (L26200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26200)

```diff
-           return `{\n        ${(0,Ts.F)(ss,"vec4","lightLevels",(0,Ts.o)(ss,"vec4",fs(1),fs(16),fs(256),`floor(${Qs} / 4096.0) / 15.0`))}\n\n        ${(0,Ts.F)(ss,"float","maxComponent","max(lightLevels.r, max(lightLevels.g, lightLevels.b))")}\n        ${(0,Ts.F)(ss,"vec3","block … [truncated]
+           return `{\n        ${(0,rx.C)(xx,"vec4","lightLevels",(0,rx.l)(xx,"vec4",Ox(1),Ox(16),Ox(256),`floor(${Hx} / 4096.0) / 15.0`))}\n\n        ${(0,rx.C)(xx,"float","maxComponent","max(lightLevels.r, max(lightLevels.g, lightLevels.b))")}\n        ${(0,rx.C)(xx,"vec3","block … [truncated]
```

#### 3604. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26202-L26203` → after: `L26755-L26756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26755-L26756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26755-L26756) · [Before (L26202-L26203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26202-L26203)

```diff
-         fs = (0, Ts.Mb)(ss, "aPackedLightLevels");
-       return (0, Ts.fb)(ss) ? `\n    #ifdef BLOXD_LIGHTING\n    #ifdef BLOXD_LIGHT_WORD\n    ${Qs(`f32(${fs} & 0xffffu)`)}\n    #else\n    ${Qs(fs)}\n    #endif\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${Qs(fs)}\n    #endif\n`
+         Ox = (0, rx.Gb)(xx, "aPackedLightLevels");
+       return (0, rx.ab)(xx) ? `\n    #ifdef BLOXD_LIGHTING\n    #ifdef BLOXD_LIGHT_WORD\n    ${Hx(`f32(${Ox} & 0xffffu)`)}\n    #else\n    ${Hx(Ox)}\n    #endif\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${Hx(Ox)}\n    #endif\n`
```

#### 3605. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26207` → after: `L26760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26760) · [Before (L26207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26207)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,Ts.Jb)(ss,"vLightLevels","vec4","mediump")}\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,rx.Bb)(xx,"vLightLevels","vec4","mediump")}\n    #endif\n`
```

#### 3606. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26211` → after: `L26764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26764) · [Before (L26211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26211)

```diff
-       return (0, Ts.mb)(ss, "color", Qs)
+       return (0, rx.hb)(xx, "color", Hx)
```

#### 3607. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26215` → after: `L26768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26768) · [Before (L26215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26215)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${(0,Ts.F)(ss,"vec4","lightLevels",(0,Ts.bb)(ss,"vLightLevels"))}\n        ${vs(ss,"vec4","lightLevels")}\n        ${(0,Ts.F)(ss,"vec3","blockLightContrib",Bs(ss,"lightLevels.rgb"))}\n        ${(0,Ts.F)(ss,"vec3","skyLight … [truncated]
+       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${(0,rx.C)(xx,"vec4","lightLevels",(0,rx.W)(xx,"vLightLevels"))}\n        ${Sx(xx,"vec4","lightLevels")}\n        ${(0,rx.C)(xx,"vec3","blockLightContrib",Xx(xx,"lightLevels.rgb"))}\n        ${(0,rx.C)(xx,"vec3","skyLightC … [truncated]
```

#### 3608. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26219` → after: `L26772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26772) · [Before (L26219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26219)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    {\n        ${(0,Ts.F)(ss,"vec3","lightResult",`${(0,Ts.bb)(ss,"vLightAndOpacity")}.xyz`)}\n        ${es(ss,"lightResult")}\n        ${Is(ss,"lightResult")}\n    }\n    #endif\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    {\n        ${(0,rx.C)(xx,"vec3","lightResult",`${(0,rx.W)(xx,"vLightAndOpacity")}.xyz`)}\n        ${fx(xx,"lightResult")}\n        ${mx(xx,"lightResult")}\n    }\n    #endif\n    #endif\n`
```

#### 3609. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26225` → after: `L26778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26778) · [Before (L26225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26225)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,Ts.F)(ss,"vec4",qs,(0,Ts.bb)(ss,"vLightLevels"))}\n    ${vs(ss,"vec4",qs)}\n    ${(0,Ts.F)(ss,"vec3",ms,(0,Ts.o)(ss,"vec3","0.0"))}\n    {\n        ${(0,Ts.F)(ss,"vec3","blockLightContrib",Bs(ss,`${qs}.rgb`))}\n        ${(0,Ts.F … [truncated]
+       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,rx.C)(xx,"vec4",lx,(0,rx.W)(xx,"vLightLevels"))}\n    ${Sx(xx,"vec4",lx)}\n    ${(0,rx.C)(xx,"vec3",ex,(0,rx.l)(xx,"vec3","0.0"))}\n    {\n        ${(0,rx.C)(xx,"vec3","blockLightContrib",Xx(xx,`${lx}.rgb`))}\n        ${(0,rx.C) … [truncated]
```

#### 3610. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26230` → after: `L26783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26783) · [Before (L26230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26230)

```diff
-       return `${(0,Ts.F)(ss,"float","maxComponent",`max(${Qs}.r, max(${Qs}.g, ${Qs}.b))`)}\n        ${(0,Ts.F)(ss,"vec4","lightLevels",(0,Ts.o)(ss,"vec4",Hs(ss,`${Qs}.rgb`,"maxComponent"),`${Qs}.w`))}\n        ${vs(ss,"vec4","lightLevels")}`
+       return `${(0,rx.C)(xx,"float","maxComponent",`max(${Hx}.r, max(${Hx}.g, ${Hx}.b))`)}\n        ${(0,rx.C)(xx,"vec4","lightLevels",(0,rx.l)(xx,"vec4",ox(xx,`${Hx}.rgb`,"maxComponent"),`${Hx}.w`))}\n        ${Sx(xx,"vec4","lightLevels")}`
```

#### 3611. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26234` → after: `L26787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26787) · [Before (L26234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26234)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${Es(ss,Qs)}\n        ${(0,Ts.Nb)(ss,Vs)} = lightLevels;\n    }\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${Rx(xx,Hx)}\n        ${(0,rx.Ib)(xx,Ex)} = lightLevels;\n    }\n    #endif\n`
```

#### 3612. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26238` → after: `L26791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26791) · [Before (L26238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26238)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    ${(0,Ts.F)(ss,"vec4",qs,(0,Ts.bb)(ss,Vs))}\n    ${(0,Ts.F)(ss,"vec3",ms,(0,Ts.o)(ss,"vec3","0.0"))}\n    {\n        ${(0,Ts.F)(ss,"vec3","lightResult",`${(0,Ts.bb)(ss,"vLightAndOpacity")}.xyz`)}\n        ${ns … [truncated]
+       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    ${(0,rx.C)(xx,"vec4",lx,(0,rx.W)(xx,Ex))}\n    ${(0,rx.C)(xx,"vec3",ex,(0,rx.l)(xx,"vec3","0.0"))}\n    {\n        ${(0,rx.C)(xx,"vec3","lightResult",`${(0,rx.W)(xx,"vLightAndOpacity")}.xyz`)}\n        ${Tx(x … [truncated]
```

#### 3613. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26242` → after: `L26795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26795) · [Before (L26242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26242)

```diff
-       return `\n    #ifndef V_LIGHT_AND_OPACITY\n        #define V_LIGHT_AND_OPACITY\n        ${(0,Ts.Jb)(ss,"vLightAndOpacity","vec4","mediump")}\n    #endif\n`
+       return `\n    #ifndef V_LIGHT_AND_OPACITY\n        #define V_LIGHT_AND_OPACITY\n        ${(0,rx.Bb)(xx,"vLightAndOpacity","vec4","mediump")}\n    #endif\n`
```

#### 3614. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26248` → after: `L26801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26801) · [Before (L26248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26248)

```diff
-       return `\n    #ifdef V_TINT_AND_OPACITY\n        #define BLOXD_OPACITY ${fs}.a\n    #else\n        ${gs(ss)}\n        #define BLOXD_OPACITY ${Ts}.w\n    #endif\n`
+       return `\n    #ifdef V_TINT_AND_OPACITY\n        #define BLOXD_OPACITY ${Ox}.a\n    #else\n        ${Lx(xx)}\n        #define BLOXD_OPACITY ${rx}.w\n    #endif\n`
```

#### 3615. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26252` → after: `L26805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26805) · [Before (L26252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26252)

```diff
-       return `\n    #ifndef V_TINT_AND_OPACITY\n        #define V_TINT_AND_OPACITY\n        ${(0,Ts.Jb)(ss,"vTintAndOpacity","vec4","lowp")}\n    #endif\n`
+       return `\n    #ifndef V_TINT_AND_OPACITY\n        #define V_TINT_AND_OPACITY\n        ${(0,rx.Bb)(xx,"vTintAndOpacity","vec4","lowp")}\n    #endif\n`
```

#### 3616. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26256-L26257` → after: `L26809-L26810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26809-L26810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26809-L26810) · [Before (L26256-L26257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26256-L26257)

```diff
-       const Qs = `\n            ${(0,Ts.F)(ss,"vec2","pos",`floor(${(0,Ts.kb)(ss,"position","4.0")})`)}\n            if (pos.y < 0.5) {\n                     if (pos.x < 0.5) { return  1.0 / 16.0; } \n                else if (pos.x < 1.5) { return  9.0 / 16.0; } \n                … [truncated]
-       return `\n    #ifndef BAYER_DITHER_FN\n        #define BAYER_DITHER_FN\n        ${(0,Ts.z)(ss,"float","bayerDither",[{name:"position",type:"vec2"}],Qs)}\n    #endif\n`
+       const Hx = `\n            ${(0,rx.C)(xx,"vec2","pos",`floor(${(0,rx.gb)(xx,"position","4.0")})`)}\n            if (pos.y < 0.5) {\n                     if (pos.x < 0.5) { return  1.0 / 16.0; } \n                else if (pos.x < 1.5) { return  9.0 / 16.0; } \n                … [truncated]
+       return `\n    #ifndef BAYER_DITHER_FN\n        #define BAYER_DITHER_FN\n        ${(0,rx.v)(xx,"float","bayerDither",[{name:"position",type:"vec2"}],Hx)}\n    #endif\n`
```

#### 3617. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26260` → after: `L26813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26813) · [Before (L26260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26260)

```diff
-   39313: (ss, Qs, fs) => {
+   39702: (xx, Hx, Ox) => {
```

#### 3618. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26262` → after: `L26815-L26817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26815-L26817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26815-L26817) · [Before (L26262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26262)

```diff
-       b: () => ls,
+       B: () => ix,
+       E: () => Px,
+       d: () => Jx,
```

#### 3619. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26266` → after: `L26820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26820) · [Before (L26266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26266)

```diff
-       l: () => As,
+       k: () => ox,
```

#### 3620. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26268-L26269` → after: `L26822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26822) · [Before (L26268-L26269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26268-L26269)

```diff
-       q: () => ns,
-       t: () => Bs,
+       r: () => Nx,
```

#### 3621. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26271` → after: `L26824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26824) · [Before (L26271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26271)

```diff
-       v: () => as,
+       w: () => Xx,
```

#### 3622. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26274` → after: `L26827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26827) · [Before (L26274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26274)

```diff
-     var Ts = fs(39319);
+     var rx = Ox(39705);
```

#### 3623. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26293` → after: `L26846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26846) · [Before (L26293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26293)

```diff
-         const Qs = ss.useUbo ? ss : ss.currentEffect;
+         const Hx = xx.useUbo ? xx : xx.currentEffect;
```

#### 3624. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26324` → after: `L26877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26877) · [Before (L26324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26324)

```diff
-         Qs < 0 ? console.warn(`Terrain unshades 4 atlas layers at most: layer ${ss}'s faces stay shaded`) : (this.values[Qs] = ss, this.version++)
+         Hx < 0 ? console.warn(`Terrain unshades 4 atlas layers at most: layer ${xx}'s faces stay shaded`) : (this.values[Hx] = xx, this.version++)
```

#### 3625. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26344` → after: `L26897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26897) · [Before (L26344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26344)

```diff
-     function as(ss) {
+     function ix(xx) {
```

#### 3626. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26346` → after: `L26899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26899) · [Before (L26346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26346)

```diff
-       for (let fs = 0; fs < ss.lightCount * Ts.e; fs += Ts.e) Qs += ss.lights[fs + Ts.m.kind] === Ts.i.directional ? 1 : 0;
+       for (let Ox = 0; Ox < xx.lightCount * rx.c; Ox += rx.c) Hx += xx.lights[Ox + rx.g.kind] === rx.f.directional ? 1 : 0;
```

#### 3627. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26354` → after: `L26907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26907) · [Before (L26354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26354)

```diff
-       } = ss, Ds = Ts.m;
+       } = xx, hx = rx.g;
```

#### 3628. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26356-L26357` → after: `L26909-L26910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26909-L26910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26909-L26910) · [Before (L26356-L26357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26356-L26357)

```diff
-       for (let ls = 0; ls < ss.lightCount * Ts.e && Ks < 4 * Qs; ls += Ts.e) {
-         if (ws[ls + Ds.kind] !== Ts.i.directional) continue;
+       for (let Jx = 0; Jx < xx.lightCount * rx.c && cx < 4 * Hx; Jx += rx.c) {
+         if (Kx[Jx + hx.kind] !== rx.f.directional) continue;
```

#### 3629. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26362` → after: `L26915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26915) · [Before (L26362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26362)

```diff
-           Us = vs > 0 ? -1 / vs : 0;
+           Dx = Sx > 0 ? -1 / Sx : 0;
```

#### 3630. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26377` → after: `L26930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26930) · [Before (L26377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26377)

```diff
-         this.jH = ss, this.dedup = new Ds
+         this.yo = xx, this.dedup = new hx
```

#### 3631. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26380` → after: `L26933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26933) · [Before (L26380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26380)

```diff
-         this.jH.rA && this.dedup.shouldWrite(ss) && function(ss, Qs) {
+         this.yo.cN && this.dedup.shouldWrite(xx) && function(xx, Hx) {
```

#### 3632. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26383` → after: `L26936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26936) · [Before (L26383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26383)

```diff
-         }(ss, this.jH)
+         }(xx, this.yo)
```

#### 3633. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26390` → after: `L26943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26943) · [Before (L26390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26390)

```diff
-       return Qs || (Qs = new Ks(new Float32Array(17)), es.set(ss, Qs)), Qs.due() && (cs(ss, Qs.values), Qs.values[16] = ss.rA ? 1 : 0, Qs.settle()), Qs.version
+       return Hx || (Hx = new cx(new Float32Array(17)), fx.set(xx, Hx)), Hx.due() && (Px(xx, Hx.values), Hx.values[16] = xx.cN ? 1 : 0, Hx.settle()), Hx.version
```

#### 3634. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26396-L26398` → after: `L26949-L26951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26949-L26951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26949-L26951) · [Before (L26396-L26398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26396-L26398)

```diff
-       Qs[0] = ss.qFs[0], Qs[1] = ss.qFs[1], Qs[2] = ss.qFs[2], Qs[3] = ss.DUs, Qs[4] = ss.mFs[0], Qs[5] = ss.mFs[1], Qs[6] = ss.mFs[2], Qs[7] = ss.TUs;
-       const ws = null !== (fs = ss.skyLightColourOverride) && void 0 !== fs ? fs : ss.iFs,
-         Ds = null !== (Ts = ss.ambientLightColourOverride) && void 0 !== Ts ? Ts : ss.VFs,
+       Hx[0] = xx.dtx[0], Hx[1] = xx.dtx[1], Hx[2] = xx.dtx[2], Hx[3] = xx.CSx, Hx[4] = xx.Gtx[0], Hx[5] = xx.Gtx[1], Hx[6] = xx.Gtx[2], Hx[7] = xx.ZSx;
+       const Kx = null !== (Ox = xx.skyLightColourOverride) && void 0 !== Ox ? Ox : xx.btx,
+         hx = null !== (rx = xx.ambientLightColourOverride) && void 0 !== rx ? rx : xx.Mtx,
```

#### 3635. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26406` → after: `L26959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26959) · [Before (L26406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26406)

```diff
-   39178: (ss, Qs, fs) => {
+   39569: (xx, Hx, Ox) => {
```

#### 3636. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26409` → after: `L26962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26962) · [Before (L26409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26409)

```diff
-         [`BLOXD_PLUGIN_${ss}`]: !0
+         [`BLOXD_PLUGIN_${xx}`]: !0
```

#### 3637. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26413` → after: `L26966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26966) · [Before (L26413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26413)

```diff
-       c: () => Ts
+       d: () => rx
```

#### 3638. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26416` → after: `L26969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26969) · [Before (L26416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26416)

```diff
-   39274: (ss, Qs, fs) => {
+   39663: (xx, Hx, Ox) => {
```

#### 3639. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26418` → after: `L26971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26971) · [Before (L26418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26418)

```diff
-       b: () => Fs
+       d: () => tx
```

#### 3640. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26420` → after: `L26973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26973) · [Before (L26420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26420)

```diff
-     var Ts = fs(39181);
+     var rx = Ox(39576);
```

#### 3641. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26443` → after: `L26996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26996) · [Before (L26443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26443)

```diff
-           if (void 0 === Qs) throw new Error(`Cannot size uniform of type "${ss}" - add it to UNIFORM_COMPONENTS`);
+           if (void 0 === Hx) throw new Error(`Cannot size uniform of type "${xx}" - add it to UNIFORM_COMPONENTS`);
```

#### 3642. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26446-L26447` → after: `L26999-L27000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26999-L27000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26999-L27000) · [Before (L26446-L26447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26446-L26447)

```diff
-         if (ss.arraySize && fs > 4 && 16 !== fs) throw new Error(`Uniform "${ss.name}" cannot be an array of "${ss.type}"`);
-         const ls = (0, Ts.fb)(Qs) ? function(ss) {
+         if (xx.arraySize && Ox > 4 && 16 !== Ox) throw new Error(`Uniform "${xx.name}" cannot be an array of "${xx.type}"`);
+         const Jx = (0, rx.ab)(Hx) ? function(xx) {
```

#### 3643. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26449` → after: `L27002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27002) · [Before (L26449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26449)

```diff
-           if (!Ds.has(Qs)) throw new Error(`Uniform type "${ss}" has no WGSL form - MaterialPluginManager would emit "${Qs}f"`);
+           if (!hx.has(Hx)) throw new Error(`Uniform type "${xx}" has no WGSL form - MaterialPluginManager would emit "${Hx}f"`);
```

#### 3644. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26462` → after: `L27015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27015) · [Before (L26462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26462)

```diff
-       if ((0, Ts.fb)(fs)) return {
+       if ((0, rx.ab)(Ox)) return {
```

#### 3645. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26467-L26468` → after: `L27020-L27021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27020-L27021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27020-L27021) · [Before (L26467-L26468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26467-L26468)

```diff
-           const Qs = ss.arraySize ? `[${ss.arraySize}]` : "";
-           return `uniform ${ss.type} ${ss.name}${Qs};`
+           const Hx = xx.arraySize ? `[${xx.arraySize}]` : "";
+           return `uniform ${xx.type} ${xx.name}${Hx};`
```

#### 3646. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26473` → after: `L27026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27026) · [Before (L26473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26473)

```diff
-         if (Qs) throw new Error(`Fragment uniform "${Qs.name}" must not be highp`)
+         if (Hx) throw new Error(`Fragment uniform "${Hx.name}" must not be highp`)
```

#### 3647. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26488` → after: `L27041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27041) · [Before (L26488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26488)

```diff
-   39237: (ss, Qs, fs) => {
+   39621: (xx, Hx, Ox) => {
```

#### 3648. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26490-L26491` → after: `L27043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27043) · [Before (L26490-L26491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26490-L26491)

```diff
-       A: () => Ls,
-       D: () => Gs,
+       B: () => Xx,
```

#### 3649. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26493-L26494` → after: `L27045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27045) · [Before (L26493-L26494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26493-L26494)

```diff
-       G: () => ps,
-       I: () => Ns,
+       F: () => Px,
```

#### 3650. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26498-L26502` → after: `L27048-L27059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27048-L27059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27048-L27059) · [Before (L26498-L26502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26498-L26502)

```diff
-       Q: () => Zs,
-       d: () => us,
-       g: () => as,
-       k: () => ns,
-       m: () => ys,
+       R: () => Wx,
+       V: () => sx,
+       Y: () => ax,
+       Z: () => bx,
+       bb: () => Mx,
+       db: () => nx,
+       e: () => Qx,
+       fb: () => ux,
+       g: () => ix,
+       h: () => Tx,
+       i: () => Ax,
+       l: () => mx,
```

#### 3651. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26507-L26510` → after: `L27062-L27063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27062-L27063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27062-L27063) · [Before (L26507-L26510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26507-L26510)

```diff
-       t: () => As,
-       u: () => Bs,
-       x: () => es,
-       y: () => cs
+       v: () => Nx,
+       z: () => jx
```

#### 3652. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26512-L26523` → after: `L27065-L27076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27065-L27076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27065-L27076) · [Before (L26512-L26523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26512-L26523)

```diff
-     var Ts = fs(39164),
-       ws = fs(39044),
-       Ds = fs(39195),
-       Ks = fs(39239),
-       ls = fs(39212),
-       Fs = fs(39230),
-       vs = fs(39228),
-       Us = fs(39221),
-       Hs = fs(39248);
- 
-     function as(ss) {
-       const Qs = (0, ls.ab)(ss);
+     var rx = Ox(39549),
+       Kx = Ox(39424),
+       hx = Ox(39585),
+       cx = Ox(39628),
+       Jx = Ox(39600),
+       tx = Ox(39612),
+       Sx = Ox(39610),
+       Dx = Ox(39605),
+       ox = Ox(39635);
+ 
+     function ix(xx) {
+       const Hx = (0, Jx.fb)(xx);
```

#### 3653. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26525` → after: `L27078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27078) · [Before (L26525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26525)

```diff
-       const fs = new ls.l(ss.name);
+       const Ox = new Jx.m(xx.name);
```

#### 3654. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26531` → after: `L27084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27084) · [Before (L26531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26531)

```diff
-         for (const Ts of ls.k) ss[Ts] = Qs[Ts];
+         for (const rx of Jx.i) xx[rx] = Hx[rx];
```

#### 3655. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26534-L26535` → after: `L27087-L27088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27087-L27088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27087-L27088) · [Before (L26534-L26535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26534-L26535)

```diff
-         if (fs) throw new Error(`${Qs.name} has textures adopt does not take`);
-         (0, ls.hb)(ss, "diffuseTexture", Qs.diffuseTexture ? Bs(Qs.diffuseTexture) : null), (0, ls.hb)(ss, "opacityTexture", Qs.opacityTexture ? Bs(Qs.opacityTexture) : null), (0, ls.hb)(ss, "emissiveTexture", Qs.emissiveTexture ? Bs(Qs.emissiveTexture) : null),
+         if (Ox) throw new Error(`${Hx.name} has textures adopt does not take`);
+         (0, Jx.kb)(xx, "diffuseTexture", Hx.diffuseTexture ? Xx(Hx.diffuseTexture) : null), (0, Jx.kb)(xx, "opacityTexture", Hx.opacityTexture ? Xx(Hx.opacityTexture) : null), (0, Jx.kb)(xx, "emissiveTexture", Hx.emissiveTexture ? Xx(Hx.emissiveTexture) : null),
```

#### 3656. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26539-L26540` → after: `L27092-L27093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27092-L27093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27092-L27093) · [Before (L26539-L26540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26539-L26540)

```diff
-             const ws = Ts.getClassName() === Us.b.className,
-               Ks = ws ? Us.b : (0, Ds.k)(Ts.name),
+             const Kx = rx.getClassName() === Dx.c.className,
+               cx = Kx ? Dx.c : (0, hx.o)(rx.name),
```

#### 3657. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26542` → after: `L27095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27095) · [Before (L26542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26542)

```diff
-             if (!Ks || ws && ls) throw new Error(`${Qs.name}'s plugin ${Ts.name} has no model feature`);
+             if (!cx || Kx && Jx) throw new Error(`${Hx.name}'s plugin ${rx.name} has no model feature`);
```

#### 3658. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26557` → after: `L27110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27110) · [Before (L26557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26557)

```diff
-       const Ts = (0, Fs.X)(ss);
+       const rx = (0, tx.S)(xx);
```

#### 3659. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26560` → after: `L27113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27113) · [Before (L26560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26560)

```diff
-         Ds = null !== (Qs = ws.url) && void 0 !== Qs ? Qs : "",
+         hx = null !== (Hx = Kx.url) && void 0 !== Hx ? Hx : "",
```

#### 3660. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26565` → after: `L27118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27118) · [Before (L26565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26565)

```diff
-           data: ArrayBuffer.isView(Ks) ? Ks : null
+           data: ArrayBuffer.isView(cx) ? cx : null
```

#### 3661. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26570` → after: `L27123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27123) · [Before (L26570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26570)

```diff
-         vs = new Fs.l(ss.isCube ? "cube" : ss.is2DArray ? "2d-array" : "2d", ls, {
+         Sx = new tx.p(xx.isCube ? "cube" : xx.is2DArray ? "2d-array" : "2d", Jx, {
```

#### 3662. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26575` → after: `L27128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27128) · [Before (L26575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26575)

```diff
-           invertY: null !== (fs = ss.invertY) && void 0 !== fs ? fs : null
+           invertY: null !== (Ox = xx.invertY) && void 0 !== Ox ? Ox : null
```

#### 3663. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26577` → after: `L27130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27130) · [Before (L26577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26577)

```diff
-       return vs.hasAlpha = ss.hasAlpha, vs.level = ss.level, vs.uvSet = ss.coordinatesIndex, vs.getAlphaFromRGB = ss.getAlphaFromRGB, vs.optimizeUVAllocation = ss.optimizeUVAllocation, vs.invertZ = ss.invertZ, vs.matrix.set(Cs(ss)), (0, Fs.L)(vs, ss), vs
+       return Sx.hasAlpha = xx.hasAlpha, Sx.level = xx.level, Sx.uvSet = xx.coordinatesIndex, Sx.getAlphaFromRGB = xx.getAlphaFromRGB, Sx.optimizeUVAllocation = xx.optimizeUVAllocation, Sx.invertZ = xx.invertZ, Sx.matrix.set(Wx(xx)), (0, tx.I)(Sx, xx), Sx
```

#### 3664. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26583` → after: `L27136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27136) · [Before (L26583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26583)

```diff
-       return null !== (Qs = (0, Fs.W)(ss)) && void 0 !== Qs ? Qs : Ms(ss)
+       return null !== (Hx = (0, tx.R)(xx)) && void 0 !== Hx ? Hx : Nx(xx)
```

#### 3665. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26591` → after: `L27144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27144) · [Before (L26591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26591)

```diff
-       return (0, vs.h)(ss).canvas(ss, Qs, fs)
+       return (0, Sx.d)(xx).canvas(xx, Hx, Ox)
```

#### 3666. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26613` → after: `L27166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27166) · [Before (L26613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26613)

```diff
-       ss.released || ((0, Ks.f)(ss.source.canvas), null === (Ts = ss.mirror) || void 0 === Ts || Ts.update(Qs, fs), (0, Fs.p)(ss, Qs, fs))
+       xx.released || ((0, cx.i)(xx.source.canvas), null === (rx = xx.mirror) || void 0 === rx || rx.update(Hx, Ox), (0, tx.r)(xx, Hx, Ox))
```

#### 3667. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26630-L26631` → after: `L27183-L27184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27183-L27184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27183-L27184) · [Before (L26630-L26631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26630-L26631)

```diff
-       null === fs || void 0 === fs || fs.tO().updateTextureSamplingMode(Qs, fs, !1);
-       const Ts = (0, Fs.X)(ss);
+       null === Ox || void 0 === Ox || Ox.rj().updateTextureSamplingMode(Hx, Ox, !1);
+       const rx = (0, tx.S)(xx);
```

#### 3668. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26641` → after: `L27194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27194) · [Before (L26641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26641)

```diff
-       return Qs._cachedTextureMatrix = void 0, Qs._rowGenerationMatrix = void 0, Qs._cachedUOffset = Number.NaN, Qs.Rm = () => null, Qs.getTextureMatrix().m
+       return Hx._cachedTextureMatrix = void 0, Hx._rowGenerationMatrix = void 0, Hx._cachedUOffset = Number.NaN, Hx.qL = () => null, Hx.getTextureMatrix().m
```

#### 3669. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26644` → after: `L27197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27197) · [Before (L26644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26644)

```diff
-       hs = [ws.rO.Zero(), ws.rO.Zero(), ws.rO.Zero()];
+       Fx = [Kx.hj.Zero(), Kx.hj.Zero(), Kx.hj.Zero()];
```

#### 3670. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26657` → after: `L27210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27210) · [Before (L26657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26657)

```diff
-       const [Us, Hs, as] = hs;
+       const [Dx, ox, ix] = Fx;
```

#### 3671. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26661-L26663` → after: `L27214-L27216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27214-L27216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27214-L27216) · [Before (L26661-L26663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26661-L26663)

```diff
-           [0, 1, as]
-         ]) ws.rO.TransformCoordinatesFromFloatsToRef(Bs * Ds - Fs * Ds, Os * Ks - vs * Ks, -.5, ks, As), As.x += Fs * Ds + fs, As.y += vs * Ks + Ts, As.z += .5;
-       Hs.MFs(Us), as.MFs(Us), ss.set([Hs.x, Hs.y, Hs.z, 0, as.x, as.y, as.z, 0, Us.x, Us.y, Us.z, 0, 0, 0, 0, 1])
+           [0, 1, ix]
+         ]) Kx.hj.TransformCoordinatesFromFloatsToRef(Xx * hx - tx * hx, Ix * cx - Sx * cx, -.5, Yx, jx), jx.x += tx * hx + Ox, jx.y += Sx * cx + rx, jx.z += .5;
+       ox.htx(Dx), ix.htx(Dx), xx.set([ox.x, ox.y, ox.z, 0, ix.x, ix.y, ix.z, 0, Dx.x, Dx.y, Dx.z, 0, 0, 0, 0, 1])
```

#### 3672. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26667` → after: `L27220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27220) · [Before (L26667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26667)

```diff
-       const fs = (0, ls.ab)(ss),
+       const Ox = (0, Jx.fb)(xx),
```

#### 3673. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26671` → after: `L27224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27224) · [Before (L26671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26671)

```diff
-         const ss = (0, Fs.K)(Ts.matrix);
+         const xx = (0, tx.G)(rx.matrix);
```

#### 3674. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26673` → after: `L27226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27226) · [Before (L26673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26673)

```diff
-         if (Ts.optimizeUVAllocation = !1, ws && (ws.optimizeUVAllocation = !1), ss)(0, ls.Y)(fs), null === ws || void 0 === ws || null === (Ds = ws.Rm()) || void 0 === Ds || Ds.markAllMaterialsAsDirty(1, (ss => ss.hasTexture(ws)))
+         if (rx.optimizeUVAllocation = !1, Kx && (Kx.optimizeUVAllocation = !1), xx)(0, Jx.db)(Ox), null === Kx || void 0 === Kx || null === (hx = Kx.qL()) || void 0 === hx || hx.markAllMaterialsAsDirty(1, (xx => xx.hasTexture(Kx)))
```

#### 3675. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26681-L26682` → after: `L27234-L27235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27234-L27235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27234-L27235) · [Before (L26681-L26682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26681-L26682)

```diff
-       (0, ls.B)(ss, Qs), Qs.sV.addOnce((() => {
-         (0, ls.X)(ss)
+       (0, Jx.H)(xx, Hx), Hx.gL.addOnce((() => {
+         (0, Jx.bb)(xx)
```

#### 3676. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26699` → after: `L27252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27252) · [Before (L26699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26699)

```diff
-           ss[Qs] = null !== (ws = null === fs || void 0 === fs ? void 0 : fs.mirror) && void 0 !== ws ? ws : null;
+           xx[Hx] = null !== (Kx = null === Ox || void 0 === Ox ? void 0 : Ox.mirror) && void 0 !== Kx ? Kx : null;
```

#### 3677. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26708` → after: `L27261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27261) · [Before (L26708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26708)

```diff
-         Ts = !fs || fs instanceof Fs.l ? Qs : {
+         rx = !Ox || Ox instanceof tx.p ? Hx : {
```

#### 3678. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26710` → after: `L27263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27263) · [Before (L26710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26710)

```diff
-           diffuseTexture: (0, Fs.x)(ss.Rm(), fs)
+           diffuseTexture: (0, tx.x)(xx.qL(), Ox)
```

#### 3679. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26712-L26713` → after: `L27265-L27266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27265-L27266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27265-L27266) · [Before (L26712-L26713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26712-L26713)

```diff
-         ws = (0, ls.ab)(ss);
-       if (ws)(0, ls.pb)(ws, Ts);
+         Kx = (0, Jx.fb)(xx);
+       if (Kx)(0, Jx.nb)(Kx, rx);
```

#### 3680. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26726` → after: `L27279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27279) · [Before (L26726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26726)

```diff
-       ss.freeze(), (0, ls.db)(ss, !0)
+       xx.freeze(), (0, Jx.gb)(xx, !0)
```

#### 3681. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26730` → after: `L27283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27283) · [Before (L26730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26730)

```diff
-       ss.unfreeze(), (0, ls.db)(ss, !1)
+       xx.unfreeze(), (0, Jx.gb)(xx, !1)
```

#### 3682. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26735` → after: `L27288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27288) · [Before (L26735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26735)

```diff
-       const Ts = null !== (fs = (0, Hs.g)(ss)) && void 0 !== fs ? fs : new Hs.c(ss),
+       const rx = null !== (Ox = (0, ox.f)(xx)) && void 0 !== Ox ? Ox : new ox.d(xx),
```

#### 3683. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26745` → after: `L27298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27298) · [Before (L26745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26745)

```diff
-   39412: (ss, Qs, fs) => {
+   39789: (xx, Hx, Ox) => {
```

#### 3684. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26747` → after: `L27300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27300) · [Before (L26747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26747)

```diff
-       return ss instanceof Float32Array ? ss : new Float32Array(ss)
+       return xx instanceof Float32Array ? xx : new Float32Array(xx)
```

#### 3685. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26751` → after: `L27304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27304) · [Before (L26751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26751)

```diff
-       return ss instanceof Uint16Array ? ss : new Uint16Array(ss)
+       return xx instanceof Uint16Array ? xx : new Uint16Array(xx)
```

#### 3686. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26756` → after: `L27309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27309) · [Before (L26756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26756)

```diff
-         BO: Qs
+         RI: Hx
```

#### 3687. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26760` → after: `L27313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27313) · [Before (L26760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26760)

```diff
-         BO: ws(Qs)
+         RI: Kx(Hx)
```

#### 3688. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26764` → after: `L27317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27317) · [Before (L26764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26764)

```diff
-       d: () => Ts,
+       b: () => rx,
```

#### 3689. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26769` → after: `L27322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27322) · [Before (L26769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26769)

```diff
-   40045: (ss, Qs, fs) => {
+   40381: (xx, Hx, Ox) => {
```

#### 3690. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26771-L26772` → after: `L27324-L27325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27324-L27325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27324-L27325) · [Before (L26771-L26772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26771-L26772)

```diff
-       d: () => Bs,
-       h: () => Os
+       c: () => Xx,
+       f: () => Ix
```

#### 3691. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26774-L26779` → after: `L27327-L27332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27327-L27332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27327-L27332) · [Before (L26774-L26779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26774-L26779)

```diff
-     var Ts = fs(39044),
-       ws = fs(39332),
-       Ds = fs(39340),
-       Ks = fs(39161),
-       ls = fs(39366);
-     const Fs = new ws.i,
+     var rx = Ox(39424),
+       Kx = Ox(39718),
+       hx = Ox(39727),
+       cx = Ox(39542),
+       Jx = Ox(39751);
+     const tx = new Kx.j,
```

#### 3692. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26784` → after: `L27337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27337) · [Before (L26784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26784)

```diff
-       return ss.iA && ss.isEnabled() && !ss.dTs
+       return xx.XN && xx.isEnabled() && !xx.Grx
```

#### 3693. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26787` → after: `L27340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27340) · [Before (L26787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26787)

```diff
-     function as(ss, Qs, fs, Ts) {
+     function ix(xx, Hx, Ox, rx) {
```

#### 3694. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26791-L26792` → after: `L27344-L27345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27344-L27345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27344-L27345) · [Before (L26791-L26792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26791-L26792)

```diff
-       } = ss.model, Fs = null === (ws = ls.parts[fs]) || void 0 === ws ? void 0 : ws.geometry, vs = Fs && (0, Ds.m)(Fs), Us = ls.parts[fs].DM;
-       if (null === Fs || void 0 === Fs || !Fs.live || !vs || (null === (Ks = Qs.material) || void 0 === Ks ? void 0 : Ks.fillMode) > 2) throw new Error(`${Qs.name} is a handle without live parts in a triangle fill mode, which a pick needs`);
+       } = xx.model, tx = null === (Kx = Jx.parts[Ox]) || void 0 === Kx ? void 0 : Kx.geometry, Sx = tx && (0, hx.k)(tx), Dx = Jx.parts[Ox].bN;
+       if (null === tx || void 0 === tx || !tx.live || !Sx || (null === (cx = Hx.material) || void 0 === cx ? void 0 : cx.fillMode) > 2) throw new Error(`${Hx.name} is a handle without live parts in a triangle fill mode, which a pick needs`);
```

#### 3695. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26795-L26796` → after: `L27348-L27349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27348-L27349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27348-L27349) · [Before (L26795-L26796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26795-L26796)

```diff
-         var Hs, as;
-         Ts.DM[2 * Ds] = Us[4 * Ds], Ts.DM[2 * Ds + 1] = Us[4 * Ds] + Us[4 * Ds + 1], Ts.boxes.set(null !== (Hs = null === (as = Qs.partBoxes) || void 0 === as ? void 0 : as.subarray(6 * Ds, 6 * Ds + 6)) && void 0 !== Hs ? Hs : [...Fs.boundsMin, ...Fs.boundsMax], 6 * Ds)
+         var ox, ix;
+         rx.bN[2 * hx] = Dx[4 * hx], rx.bN[2 * hx + 1] = Dx[4 * hx] + Dx[4 * hx + 1], rx.boxes.set(null !== (ox = null === (ix = Hx.partBoxes) || void 0 === ix ? void 0 : ix.subarray(6 * hx, 6 * hx + 6)) && void 0 !== ox ? ox : [...tx.boundsMin, ...tx.boundsMax], 6 * hx)
```

#### 3696. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26802` → after: `L27355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27355) · [Before (L26802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26802)

```diff
-       if (!ss.oO) return ss.qA.pickWithRay(Qs, Hs);
+       if (!xx.Yj) return xx.oN.pickWithRay(Hx, ox);
```

#### 3697. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26807` → after: `L27360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27360) · [Before (L26807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26807)

```diff
-       (0, Ds.b)(Qs, vs);
+       (0, hx.c)(Hx, Sx);
```

#### 3698. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26817-L26818` → after: `L27370-L27371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27370-L27371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27370-L27371) · [Before (L26817-L26818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26817-L26818)

```diff
-         if (!fs.pickable(Ds) || !Hs(Os) || null === (Bs = Os.metadata) || void 0 === Bs || !Bs[ls.i] || Os.metadata[ls.n]) continue;
-         const As = fs.pickRow(Ds, vs, Qs.epsilon, ws, as(ss, Os, Ds, Fs), Us); - 1 !== As && (!Ks.hit || As < Ks.distance || As === Ks.distance && Os.uniqueId < Ks.pickedMesh.uniqueId) && (Ks = {
+         if (!Ox.pickable(hx) || !ox(Ix) || null === (Xx = Ix.metadata) || void 0 === Xx || !Xx[Jx.g] || Ix.metadata[Jx.j]) continue;
+         const jx = Ox.pickRow(hx, Sx, Hx.epsilon, Kx, ix(xx, Ix, hx, tx), Dx); - 1 !== jx && (!cx.hit || jx < cx.distance || jx === cx.distance && Ix.uniqueId < cx.pickedMesh.uniqueId) && (cx = {
```

#### 3699. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26821` → after: `L27374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27374) · [Before (L26821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26821)

```diff
-           pickedPoint: new Ts.rO(Us[0], Us[1], Us[2]),
+           pickedPoint: new rx.hj(Dx[0], Dx[1], Dx[2]),
```

#### 3700. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26833-L26835` → after: `L27386-L27388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27386-L27388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27386-L27388) · [Before (L26833-L26835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26833-L26835)

```diff
-         Fs = Ts.rO.TransformCoordinatesFromFloatsToRef(Ds, ls, -1, ws, new Ts.rO),
-         vs = Ts.rO.TransformCoordinatesFromFloatsToRef(Ds, ls, 1 - 1e-8, ws, new Ts.rO);
-       return new Ks.e(Fs, vs.MFs(Fs).normalize())
+         tx = rx.hj.TransformCoordinatesFromFloatsToRef(hx, Jx, -1, Kx, new rx.hj),
+         Sx = rx.hj.TransformCoordinatesFromFloatsToRef(hx, Jx, 1 - 1e-8, Kx, new rx.hj);
+       return new cx.d(tx, Sx.htx(tx).normalize())
```

#### 3701. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26838` → after: `L27391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27391) · [Before (L26838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26838)

```diff
-   39516: (ss, Qs, fs) => {
+   39879: (xx, Hx, Ox) => {
```

#### 3702. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26840` → after: `L27393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27393) · [Before (L26840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26840)

```diff
-       e: () => ws
+       d: () => Kx
```

#### 3703. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26842` → after: `L27395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27395) · [Before (L26842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26842)

```diff
-     var Ts = fs(39326);
+     var rx = Ox(39712);
```

#### 3704. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26845` → after: `L27398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27398) · [Before (L26845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26845)

```diff
-       (0, Ts.t)(ss, Qs, fs, ws), Ds && ss.cH.set(Ds[0], Ds[1], Ds[2]), Ks && ss.rotation.set(Ks[0], Ks[1], Ks[2])
+       (0, rx.p)(xx, Hx, Ox, Kx), hx && xx.Co.set(hx[0], hx[1], hx[2]), cx && xx.rotation.set(cx[0], cx[1], cx[2])
```

#### 3705. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26848` → after: `L27401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27401) · [Before (L26848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26848)

```diff
-   39525: (ss, Qs, fs) => {
+   39886: (xx, Hx, Ox) => {
```

#### 3706. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26852-L26853` → after: `L27404-L27406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27404-L27406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27404-L27406) · [Before (L26852-L26853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26852-L26853)

```diff
-       h: () => as,
-       j: () => Hs,
+       h: () => tx,
+       i: () => ix,
+       k: () => ox,
```

#### 3707. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26855` → after: `L27408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27408) · [Before (L26855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26855)

```diff
-       p: () => Us
+       m: () => Dx
```

#### 3708. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26857-L26860` → after: `L27410-L27413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27410-L27413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27410-L27413) · [Before (L26857-L26860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26857-L26860)

```diff
-     var Ts = fs(39319),
-       ws = fs(39532),
-       Ds = fs(39212);
-     var Ks = fs(39237);
+     var rx = Ox(39705),
+       Kx = Ox(39888),
+       hx = Ox(39600);
+     var cx = Ox(39621);
```

#### 3709. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26864` → after: `L27417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27417) · [Before (L26864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26864)

```diff
-         Ca: Qs
+         xX: Hx
```

#### 3710. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26868-L26870` → after: `L27421-L27423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27421-L27423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27421-L27423) · [Before (L26868-L26870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26868-L26870)

```diff
-         Qss: Ds
-       } = ss.model.sss, Ks = fs.f4();
-       Ts[0] = Ks[0], Ts[1] = Ks[1], Ts[2] = Ks[2], 0 !== fs.b_ ? (ws[0] = fs.pitch + fs.TM[0] + fs.cameraRotationOffset[0], ws[1] = fs.heading + fs.TM[1] + fs.cameraRotationOffset[1], ws[2] = fs.UH + fs.TM[2] + fs.cameraRotationOffset[2]) : (ws[0] = fs.pitch + fs.TM[0], ws[1] = f … [truncated]
+         Sxx: hx
+       } = xx.model.txx, cx = Ox.N9();
+       rx[0] = cx[0], rx[1] = cx[1], rx[2] = cx[2], 0 !== Ox.p_ ? (Kx[0] = Ox.pitch + Ox.dN[0] + Ox.cameraRotationOffset[0], Kx[1] = Ox.heading + Ox.dN[1] + Ox.cameraRotationOffset[1], Kx[2] = Ox.eo + Ox.dN[2] + Ox.cameraRotationOffset[2]) : (Kx[0] = Ox.pitch + Ox.dN[0], Kx[1] = O … [truncated]
```

#### 3711. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26879` → after: `L27432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27432) · [Before (L26879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26879)

```diff
-       ws.fogMode = 3, ws.fogStart = Qs, ws.fogEnd = fs, ws.fogColour.set(Ts), ss.JFs.setBabylonFog(ss, Qs, fs, Ts)
+       Kx.fogMode = 3, Kx.fogStart = Hx, Kx.fogEnd = Ox, Kx.fogColour.set(rx), xx.Ptx.setBabylonFog(xx, Hx, Ox, rx)
```

#### 3712. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26887` → after: `L27440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27440) · [Before (L26887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26887)

```diff
-         Ds = Ts.m;
+         hx = rx.g;
```

#### 3713. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26889-L26890` → after: `L27442-L27443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27442-L27443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27442-L27443) · [Before (L26889-L26890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26889-L26890)

```diff
-         const ss = Ks * Ts.e;
-         ws.lights[ss + Ds.kind] = Ts.i.directional, ws.lights[ss + Ds.vector] = fs[Ks][0], ws.lights[ss + Ds.vector + 1] = fs[Ks][1], ws.lights[ss + Ds.vector + 2] = fs[Ks][2], ws.lights.fill(vs[Ks], ss + Ds.diffuse, ss + Ds.specular + 3), ws.lights[ss + Ds.range] = Number.MAX_VA … [truncated]
+         const xx = cx * rx.c;
+         Kx.lights[xx + hx.kind] = rx.f.directional, Kx.lights[xx + hx.vector] = Ox[cx][0], Kx.lights[xx + hx.vector + 1] = Ox[cx][1], Kx.lights[xx + hx.vector + 2] = Ox[cx][2], Kx.lights.fill(Sx[cx], xx + hx.diffuse, xx + hx.specular + 3), Kx.lights[xx + hx.range] = Number.MAX_VA … [truncated]
```

#### 3714. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26895-L26896` → after: `L27448-L27449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27448-L27449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27448-L27449) · [Before (L26895-L26896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26895-L26896)

```diff
-     function as(ss, Qs) {
-       ss.Svs = Qs(ss, "camScreen", (0, ws.i)({
+     function ix(xx, Hx) {
+       xx.LSx = Hx(xx, "camScreen", (0, Kx.i)({
```

#### 3715. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26899-L26900` → after: `L27452-L27453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27452-L27453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27452-L27453) · [Before (L26899-L26900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26899-L26900)

```diff
-       })), ss.Svs.JO = !0, ss.Svs.position.set(0, 0, ss.model.sss.near + 1 / 512), ss.Svs.parent = ss.camera, ss.EA(ss.Svs);
-       const fs = (0, Ds.v)("camera_screen_mat", ss.qA);
+       })), xx.LSx.Kj = !0, xx.LSx.position.set(0, 0, xx.model.txx.near + 1 / 512), xx.LSx.parent = xx.camera, xx.jN(xx.LSx);
+       const Ox = (0, hx.w)("camera_screen_mat", xx.oN);
```

#### 3716. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26902` → after: `L27455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27455) · [Before (L26902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26902)

```diff
-       ss.sUs = fs.mirror, (Ts = ss.sUs).uniqueId = Number.MAX_SAFE_INTEGER, (0, Ds.ab)(Ts).uniqueId = Number.MAX_SAFE_INTEGER, (0, Ds.pb)(fs, {
+       xx.VSx = Ox.mirror, (rx = xx.VSx).uniqueId = Number.MAX_SAFE_INTEGER, (0, hx.fb)(rx).uniqueId = Number.MAX_SAFE_INTEGER, (0, hx.nb)(Ox, {
```

#### 3717. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26907` → after: `L27460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27460) · [Before (L26907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26907)

```diff
-       }), ss.Svs.JG(!1), (0, Ks.p)(ss.sUs), ss.Svs.material = ss.sUs
+       }), xx.LSx.aY(!1), (0, cx.l)(xx.VSx), xx.LSx.material = xx.VSx
```

#### 3718. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26910` → after: `L27463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27463) · [Before (L26910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26910)

```diff
-   39326: (ss, Qs, fs) => {
+   39712: (xx, Hx, Ox) => {
```

#### 3719. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26912-L26918` → after: `L27465-L27471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27465-L27471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27465-L27471) · [Before (L26912-L26918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26912-L26918)

```diff
-       e: () => Ms,
-       i: () => Cs,
-       l: () => ys,
-       o: () => Gs,
-       r: () => Ns,
-       t: () => es,
-       x: () => ns
+       c: () => Nx,
+       g: () => Wx,
+       j: () => Ax,
+       m: () => zx,
+       n: () => ax,
+       p: () => fx,
+       q: () => Tx
```

#### 3720. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26920-L26924` → after: `L27473-L27477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27473-L27477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27473-L27477) · [Before (L26920-L26924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26920-L26924)

```diff
-     var Ts = fs(39044),
-       ws = fs(39322),
-       Ds = fs(39350),
-       Ks = fs(39332),
-       ls = fs(39362);
+     var rx = Ox(39424),
+       Kx = Ox(39710),
+       hx = Ox(39737),
+       cx = Ox(39718),
+       Jx = Ox(39748);
```

#### 3721. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26927` → after: `L27480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27480) · [Before (L26927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26927)

```diff
-         this.holderPosition = new Float64Array(3), this.holderRotation = new Float64Array(3), this.Qss = new Float64Array(3), this.fov = .8, this.near = 1 / 32, this.far = 1e4
+         this.holderPosition = new Float64Array(3), this.holderRotation = new Float64Array(3), this.Sxx = new Float64Array(3), this.fov = .8, this.near = 1 / 32, this.far = 1e4
```

#### 3722. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26930-L26933` → after: `L27483-L27486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27483-L27486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27483-L27486) · [Before (L26930-L26933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26930-L26933)

```diff
-     var vs = fs(39319),
-       Us = fs(39357),
-       Hs = fs(39212),
-       as = fs(39230);
+     var Sx = Ox(39705),
+       Dx = Ox(39739),
+       ox = Ox(39600),
+       ix = Ox(39612);
```

#### 3723. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26936` → after: `L27489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27489) · [Before (L26936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26936)

```diff
-         this.view = new vs.o, this.sss = new Fs, this.earthSky = null, this.nodes = new Ds.e, this.meshes = new Ks.m(this.nodes)
+         this.view = new Sx.k, this.txx = new tx, this.earthSky = null, this.nodes = new hx.l, this.meshes = new cx.m(this.nodes)
```

#### 3724. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26943-L26946` → after: `L27496-L27499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27496-L27499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27496-L27499) · [Before (L26943-L26946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26943-L26946)

```diff
-           materials: (0, Hs.F)(),
-           textures: (0, as.N)(),
-           geometries: (0, Us.r)(),
-           batches: (0, ls.d)(),
+           materials: (0, ox.K)(),
+           textures: (0, ix.K)(),
+           geometries: (0, Dx.q)(),
+           batches: (0, Jx.e)(),
```

#### 3725. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26952` → after: `L27505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27505) · [Before (L26952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26952)

```diff
-     var Os = fs(39366);
+     var Ix = Ox(39751);
```

#### 3726. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26959-L26961` → after: `L27512-L27514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27512-L27514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27512-L27514) · [Before (L26959-L26961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26959-L26961)

```diff
-       7: Ds.b.all,
-       2: Ds.b.y,
-       135: Ds.b.usePosition
+       7: hx.d.all,
+       2: hx.d.y,
+       135: hx.d.usePosition
```

#### 3727. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26966` → after: `L27519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27519) · [Before (L26966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26966)

```diff
-       Ts && (0, ws.f)(Ts) && ss.model.nodes.setParent(fs, Ts.row)
+       rx && (0, Kx.h)(rx) && xx.model.nodes.setParent(Ox, rx.row)
```

#### 3728. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26970` → after: `L27523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27523) · [Before (L26970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26970)

```diff
-       ss.position.Dvs(Qs, fs, Ts) || ss.position.set(Qs, fs, Ts)
+       xx.position.Ctx(Hx, Ox, rx) || xx.position.set(Hx, Ox, rx)
```

#### 3729. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26988` → after: `L27541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27541) · [Before (L26988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26988)

```diff
-       Ts.setListed(Qs.row, fs && (0 === (ws.flags[Qs.row] & Ds.d.mesh) || Number.isNaN(Ts.radius[Qs.row]))), Ts.setFlag(Qs.row, Ks.c.visible, fs)
+       rx.setListed(Hx.row, Ox && (0 === (Kx.flags[Hx.row] & hx.h.mesh) || Number.isNaN(rx.radius[Hx.row]))), rx.setFlag(Hx.row, cx.c.visible, Ox)
```

#### 3730. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L26995-L26996` → after: `L27548-L27549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27548-L27549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27548-L27549) · [Before (L26995-L26996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L26995-L26996)

```diff
-       } = ss, ws = Qs.row, Ks = 0 !== (fs.nodes.flags[ws] & Ds.d.mesh);
-       fs.meshes.setListed(ws, !1, Ks), Ts.nodes[ws] = null, Ks && fs.meshes.setParts(ws, null), fs.nodes.dispose(ws), Qs.metadata && (Qs.metadata[Os.G] = void 0)
+       } = xx, Kx = Hx.row, cx = 0 !== (Ox.nodes.flags[Kx] & hx.h.mesh);
+       Ox.meshes.setListed(Kx, !1, cx), rx.nodes[Kx] = null, cx && Ox.meshes.setParts(Kx, null), Ox.nodes.dispose(Kx), Hx.metadata && (Hx.metadata[Ix.z] = void 0)
```

#### 3731. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27002-L27006` → after: `L27555-L27559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27555-L27559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27555-L27559) · [Before (L27002-L27006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27002-L27006)

```diff
-       xws: ss => ss.model.view,
-       sss: ss => ss.model.sss,
-       yV: ws.f,
-       vDs(ss, Qs) {
-         (0, ws.f)(Qs) && function(ss, Qs) {
+       QKx: xx => xx.model.view,
+       txx: xx => xx.model.txx,
+       cV: Kx.h,
+       Khx(xx, Hx) {
+         (0, Kx.h)(Hx) && function(xx, Hx) {
```

#### 3732. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27013` → after: `L27566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27566) · [Before (L27013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27013)

```diff
-           if (null !== ws && void 0 !== ws && ws[Os.F] && !Qs.parent) {
+           if (null !== Kx && void 0 !== Kx && Kx[Ix.y] && !Hx.parent) {
```

#### 3733. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27017` → after: `L27570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27570) · [Before (L27017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27017)

```diff
-             ws[Os.G] = Ds, fs.setRadius(Ts, Ds), fs.setFlag(Ts, Ks.c.textPlane | Ks.c.alwaysSelect, !0)
+             Kx[Ix.z] = hx, Ox.setRadius(rx, hx), Ox.setFlag(rx, cx.c.textPlane | cx.c.alwaysSelect, !0)
```

#### 3734. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27022-L27023` → after: `L27575-L27576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27575-L27576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27575-L27576) · [Before (L27022-L27023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27022-L27023)

```diff
-       hQs(ss, Qs, fs) {
-         (0, ws.f)(Qs) && cs(ss, Qs, fs)
+       FHx(xx, Hx, Ox) {
+         (0, Kx.h)(Hx) && Px(xx, Hx, Ox)
```

#### 3735. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27025` → after: `L27578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27578) · [Before (L27025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27025)

```diff
-       bQs(ss, Qs) {
+       wHx(xx, Hx) {
```

#### 3736. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27034` → after: `L27587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27587) · [Before (L27034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27034)

```diff
-           if (0 !== (Ts.flags[Ks] & Ds.d.mesh) && !(0, Os.B)(ss)) {
+           if (0 !== (rx.flags[cx] & hx.h.mesh) && !(0, Ix.x)(xx)) {
```

#### 3737. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27042` → after: `L27595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27595) · [Before (L27042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27042)

```diff
-   39909: (ss, Qs, fs) => {
+   40266: (xx, Hx, Ox) => {
```

#### 3738. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27044-L27045` → after: `L27597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27597) · [Before (L27044-L27045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27044-L27045)

```diff
-       c: () => Hs,
-       g: () => Bs,
+       d: () => ox,
```

#### 3739. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27050-L27051` → after: `L27600-L27604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27600-L27604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27600-L27604) · [Before (L27050-L27051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27050-L27051)

```diff
-       l: () => Os,
-       n: () => Us
+       m: () => ix,
+       q: () => fx,
+       r: () => Sx,
+       u: () => Ix,
+       v: () => Dx
```

#### 3740. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27053-L27058` → after: `L27606-L27611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27606-L27611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27606-L27611) · [Before (L27053-L27058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27053-L27058)

```diff
-     var Ts = fs(39913),
-       ws = fs(39919),
-       Ds = fs(39322),
-       Ks = fs(39357),
-       ls = fs(39906),
-       Fs = fs(39493);
+     var rx = Ox(40270),
+       Kx = Ox(40274),
+       hx = Ox(39710),
+       cx = Ox(39739),
+       Jx = Ox(40260),
+       tx = Ox(39859);
```

#### 3741. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27061` → after: `L27614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27614) · [Before (L27061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27061)

```diff
-       return ss.oO ? ns(ss, Qs, fs, ws.c) : (0, Fs.e)().meshFromArrays(Qs, fs, ss.Rm())
+       return xx.Yj ? Tx(xx, Hx, Ox, Kx.c) : (0, tx.d)().meshFromArrays(Hx, Ox, xx.qL())
```

#### 3742. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27065` → after: `L27618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27618) · [Before (L27065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27065)

```diff
-       return ss.oO ? vs(ss, Qs, fs) : (0, Fs.e)().plainMeshFromArrays(Qs, fs, ss.Rm(), !0)
+       return xx.Yj ? Sx(xx, Hx, Ox) : (0, tx.d)().plainMeshFromArrays(Hx, Ox, xx.qL(), !0)
```

#### 3743. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27069-L27070` → after: `L27622-L27623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27622-L27623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27622-L27623) · [Before (L27069-L27070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27069-L27070)

```diff
-       if ((0, Ds.f)(ss)) {
-         const fs = (0, Ks.o)(Qs);
+       if ((0, hx.h)(xx)) {
+         const Ox = (0, cx.k)(Hx);
```

#### 3744. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27072` → after: `L27625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27625) · [Before (L27072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27072)

```diff
-       } else Object.assign(new((0, Fs.e)().VertexData), Qs).applyToMesh(ss, !0)
+       } else Object.assign(new((0, tx.d)().VertexData), Hx).applyToMesh(xx, !0)
```

#### 3745. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27075-L27076` → after: `L27628-L27629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27628-L27629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27628-L27629) · [Before (L27075-L27076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27075-L27076)

```diff
-     function as(ss, Qs, fs) {
-       return ss.JFs.linesFromArrays(ss, Qs, fs)
+     function ix(xx, Hx, Ox) {
+       return xx.Ptx.linesFromArrays(xx, Hx, Ox)
```

#### 3746. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27080` → after: `L27633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27633) · [Before (L27080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27080)

```diff
-       return ss.oO ? new ws.c(ss, Qs, ss.Rm().getUniqueId(), null, !1, new Int32Array(0)) : new((0, Fs.e)().Mesh)(Qs, ss.Rm())
+       return xx.Yj ? new Kx.c(xx, Hx, xx.qL().getUniqueId(), null, !1, new Int32Array(0)) : new((0, tx.d)().Mesh)(Hx, xx.qL())
```

#### 3747. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27084` → after: `L27637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27637) · [Before (L27084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27084)

```diff
-       return ss.oO ? (0, Ds.g)(ss, Qs) : new((0, Fs.e)().TransformNode)(Qs, ss.Rm())
+       return xx.Yj ? (0, hx.k)(xx, Hx) : new((0, tx.d)().TransformNode)(Hx, xx.qL())
```

#### 3748. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27109` → after: `L27662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27662) · [Before (L27109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27109)

```diff
-         indices: null !== (Qs = ss.BDs()) && void 0 !== Qs ? Qs : [],
+         indices: null !== (Hx = xx.thx()) && void 0 !== Hx ? Hx : [],
```

#### 3749. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27120` → after: `L27673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27673) · [Before (L27120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27120)

```diff
-       if (!(0, Ds.f)(ss[0])) return (0, Fs.e)().MirroredGeometry.mergeMeshes(ss, !0, fs, null, !1, Qs);
+       if (!(0, hx.h)(xx[0])) return (0, tx.d)().MirroredGeometry.mergeMeshes(xx, !0, Ox, null, !1, Hx);
```

#### 3750. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27124` → after: `L27677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27677) · [Before (L27124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27124)

```diff
-         Hs = Ts.some((ss => ss.wV || ss.sideOrientation !== vs.sideOrientation));
+         ox = rx.some((xx => xx.HV || xx.sideOrientation !== Sx.sideOrientation));
```

#### 3751. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27126` → after: `L27679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27679) · [Before (L27126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27126)

```diff
-       const as = [],
+       const ix = [],
```

#### 3752. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27131` → after: `L27684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27684) · [Before (L27131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27131)

```diff
-           return (null !== (fs = null === (Ts = ss.material) || void 0 === Ts ? void 0 : Ts.uniqueId) && void 0 !== fs ? fs : -1) - (null !== (ws = null === (Ds = Qs.material) || void 0 === Ds ? void 0 : Ds.uniqueId) && void 0 !== ws ? ws : -1)
+           return (null !== (Ox = null === (rx = xx.material) || void 0 === rx ? void 0 : rx.uniqueId) && void 0 !== Ox ? Ox : -1) - (null !== (Kx = null === (hx = Hx.material) || void 0 === hx ? void 0 : hx.uniqueId) && void 0 !== Kx ? Kx : -1)
```

#### 3753. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27139-L27140` → after: `L27692-L27693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27692-L27693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27692-L27693) · [Before (L27139-L27140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27139-L27140)

```diff
-           Qs && !as.includes(Qs) && as.push(Qs);
-           const Ts = Qs ? as.indexOf(Qs) : 0,
+           Hx && !ix.includes(Hx) && ix.push(Hx);
+           const rx = Hx ? ix.indexOf(Hx) : 0,
```

#### 3754. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27142-L27144` → after: `L27695-L27697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27695-L27697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27695-L27697) · [Before (L27142-L27144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27142-L27144)

```diff
-           for (let Qs = 0; Qs < fs.DM.length; Qs += 4) {
-             const [Ds, Ks] = [ws + fs.DM[Qs], fs.DM[Qs + 1]], ls = Bs.length - 4;
-             ls >= 0 && Bs[ls + 2] === Ts && Bs[ls] + Bs[ls + 1] === Ds ? Bs[ls + 1] += Ks : Bs.push(Ds, Ks, Ts, 0), ss = Math.max(ss, Ds + Ks)
+           for (let Hx = 0; Hx < Ox.bN.length; Hx += 4) {
+             const [hx, cx] = [Kx + Ox.bN[Hx], Ox.bN[Hx + 1]], Jx = Xx.length - 4;
+             Jx >= 0 && Xx[Jx + 2] === rx && Xx[Jx] + Xx[Jx + 1] === hx ? Xx[Jx + 1] += cx : Xx.push(hx, cx, rx, 0), xx = Math.max(xx, hx + cx)
```

#### 3755. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27148-L27149` → after: `L27701-L27702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27701-L27702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27701-L27702) · [Before (L27148-L27149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27148-L27149)

```diff
-       const Os = (0, ls.g)(Ts.map((ss => [Ms(ss), ss.getWorldMatrix().m]))),
-         As = `${vs.name}_merged`,
+       const Ix = (0, Jx.d)(rx.map((xx => [Nx(xx), xx.getWorldMatrix().m]))),
+         jx = `${Sx.name}_merged`,
```

#### 3756. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27151-L27152` → after: `L27704-L27705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27704-L27705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27704-L27705) · [Before (L27151-L27152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27151-L27152)

```diff
-         Ns = Int32Array.from(Bs, ((ss, Qs) => Qs % 4 === 2 ? 0 : Qs % 4 === 3 ? es : ss)),
-         cs = ns(vs.jH, As, Os, ws.c, Qs ? Ns : void 0);
+         ax = Int32Array.from(Xx, ((xx, Hx) => Hx % 4 === 2 ? 0 : Hx % 4 === 3 ? fx : xx)),
+         Px = Tx(Sx.yo, jx, Ix, Kx.c, Hx ? ax : void 0);
```

#### 3757. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27158` → after: `L27711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27711) · [Before (L27158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27158)

```diff
-         const [ss, Qs] = (0, Ks.v)(Bs[ws + 1], ((ss, Qs) => Os.positions[3 * Os.indices[Bs[ws] + ss] + Qs]));
+         const [xx, Hx] = (0, cx.t)(Xx[Kx + 1], ((xx, Hx) => Ix.positions[3 * Ix.indices[Xx[Kx] + xx] + Hx]));
```

#### 3758. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27163-L27164` → after: `L27716-L27717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27716-L27717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27716-L27717) · [Before (L27163-L27164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27163-L27164)

```diff
-         uniqueId: vs.Rm().getUniqueId(),
-         zQs: as,
+         uniqueId: Sx.qL().getUniqueId(),
+         qHx: ix,
```

#### 3759. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27172-L27175` → after: `L27725-L27728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27725-L27728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27725-L27728) · [Before (L27172-L27175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27172-L27175)

```diff
-       const ls = (0, Ks.o)(fs);
-       (0, Ks.q)(ls);
-       const Fs = new ws(ss, Qs, ss.Rm().getUniqueId(), ls, !0, Ds);
-       return (0, Ts.e)(), Fs
+       const Jx = (0, cx.k)(Ox);
+       (0, cx.n)(Jx);
+       const tx = new Kx(xx, Hx, xx.qL().getUniqueId(), Jx, !0, hx);
+       return (0, rx.d)(), tx
```

#### 3760. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27178` → after: `L27731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27731) · [Before (L27178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27178)

```diff
-   39181: (ss, Qs, fs) => {
+   39576: (xx, Hx, Ox) => {
```

#### 3761. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27181` → after: `L27735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27735) · [Before (L27181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27181)

```diff
-       Cb: () => vs,
+       C: () => Dx,
```

#### 3762. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27183-L27191` → after: `L27737-L27742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27737-L27742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27737-L27742) · [Before (L27183-L27191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27183-L27191)

```diff
-       F: () => Us,
-       Fb: () => ys,
-       Gb: () => ts,
-       J: () => ks,
-       Jb: () => Ms,
-       Kb: () => ns,
-       M: () => us,
-       Mb: () => Zs,
-       Nb: () => Ls,
+       Db: () => Tx,
+       Gb: () => ux,
+       H: () => Qx,
+       Ib: () => dx,
+       K: () => hx,
+       N: () => nx,
```

#### 3763. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27195-L27201` → after: `L27746-L27752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27746-L27752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27746-L27752) · [Before (L27195-L27201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27195-L27201)

```diff
-       _: () => Ns,
-       bb: () => ds,
-       cb: () => rs,
-       db: () => is,
-       e: () => Ts,
-       fb: () => ws,
-       g: () => As,
+       Y: () => Mx,
+       Z: () => px,
+       ab: () => Kx,
+       b: () => rx,
+       d: () => jx,
+       eb: () => mx,
+       f: () => Fx,
```

#### 3764. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27203-L27205` → after: `L27754-L27758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27754-L27758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27754-L27758) · [Before (L27203-L27205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27203-L27205)

```diff
-       k: () => hs,
-       kb: () => Es,
-       m: () => es,
+       hb: () => qx,
+       ib: () => Wx,
+       j: () => fx,
+       l: () => tx,
+       lb: () => zx,
```

#### 3765. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27207-L27211` → after: `L27760-L27764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27760-L27764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27760-L27764) · [Before (L27207-L27211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27207-L27211)

```diff
-       o: () => Fs,
-       qb: () => Cs,
-       rb: () => Gs,
-       s: () => qs,
-       t: () => ms,
+       nb: () => Lx,
+       p: () => lx,
+       pb: () => Ex,
+       q: () => ex,
+       sb: () => Px,
```

#### 3766. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27213-L27216` → after: `L27766-L27769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27766-L27769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27766-L27769) · [Before (L27213-L27216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27213-L27216)

```diff
-       ub: () => gs,
-       v: () => as,
-       xb: () => Vs,
-       z: () => Bs
+       u: () => ix,
+       v: () => Xx,
+       wb: () => Ax,
+       y: () => ox
```

#### 3767. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27228` → after: `L27781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27781) · [Before (L27228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27228)

```diff
-       return ws(ss) ? fs : Qs
+       return Kx(xx) ? Ox : Hx
```

#### 3768. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27244` → after: `L27797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27797) · [Before (L27244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27244)

```diff
-       if (!fs) throw new Error(`No WGSL name for shader type "${Qs}"`);
+       if (!Ox) throw new Error(`No WGSL name for shader type "${Hx}"`);
```

#### 3769. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27250` → after: `L27803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27803) · [Before (L27250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27250)

```diff
-       return `${ls(ss,Qs)}(${Ts.join(", ")})`
+       return `${Jx(xx,Hx)}(${rx.join(", ")})`
```

#### 3770. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27258` → after: `L27811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27811) · [Before (L27258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27258)

```diff
-       return ws(ss) ? `var ${fs}: ${ls(ss,Qs)} = ${Ts};` : `${Os(ss,Ds)}${Qs} ${fs} = ${Ts};`
+       return Kx(xx) ? `var ${Ox}: ${Jx(xx,Hx)} = ${rx};` : `${Ix(xx,hx)}${Hx} ${Ox} = ${rx};`
```

#### 3771. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27262` → after: `L27815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27815) · [Before (L27262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27262)

```diff
-       return ws(ss) ? `var ${fs}: ${ls(ss,Qs)};` : `${Qs} ${fs};`
+       return Kx(xx) ? `var ${Ox}: ${Jx(xx,Hx)};` : `${Hx} ${Ox};`
```

#### 3772. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27265-L27266` → after: `L27818-L27819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27818-L27819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27818-L27819) · [Before (L27265-L27266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27265-L27266)

```diff
-     function as(ss, Qs, fs, Ts) {
-       return ws(ss) ? `const ${fs}: ${ls(ss,Qs)} = ${Ts};` : `const ${Qs} ${fs} = ${Ts};`
+     function ix(xx, Hx, Ox, rx) {
+       return Kx(xx) ? `const ${Ox}: ${Jx(xx,Hx)} = ${rx};` : `const ${Hx} ${Ox} = ${rx};`
```

#### 3773. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27271` → after: `L27824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27824) · [Before (L27271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27271)

```diff
-         return `fn ${fs}(${Ts.map((Qs=>`${Qs.name}: ${ls(ss,Qs.type)}`)).join(", ")}) -> ${ls(ss,Qs)} {${Ds}}`
+         return `fn ${Ox}(${rx.map((Hx=>`${Hx.name}: ${Jx(xx,Hx.type)}`)).join(", ")}) -> ${Jx(xx,Hx)} {${hx}}`
```

#### 3774. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27273` → after: `L27826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27826) · [Before (L27273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27273)

```diff
-       return `${Qs} ${fs}(${Ts.map((ss=>`${ss.type} ${ss.name}`)).join(", ")}) {${Ds}}`
+       return `${Hx} ${Ox}(${rx.map((xx=>`${xx.type} ${xx.name}`)).join(", ")}) {${hx}}`
```

#### 3775. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27277` → after: `L27830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27830) · [Before (L27277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27277)

```diff
-       return !Qs || ws(ss) ? "" : `${Qs} `
+       return !Hx || Kx(xx) ? "" : `${Hx} `
```

#### 3776. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27281` → after: `L27834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27834) · [Before (L27281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27281)

```diff
-       return ws(ss) ? `attribute ${Qs}: ${ls(ss,fs)};` : `attribute ${Os(ss,Ts)}${fs} ${Qs};`
+       return Kx(xx) ? `attribute ${Hx}: ${Jx(xx,Ox)};` : `attribute ${Ix(xx,rx)}${Ox} ${Hx};`
```

#### 3777. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27285` → after: `L27838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27838) · [Before (L27285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27285)

```diff
-       return ws(ss) ? `varying ${Qs}: ${ls(ss,fs)};` : `varying ${Os(ss,Ts)}${fs} ${Qs};`
+       return Kx(xx) ? `varying ${Hx}: ${Jx(xx,Ox)};` : `varying ${Ix(xx,rx)}${Ox} ${Hx};`
```

#### 3778. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27289` → after: `L27842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27842) · [Before (L27289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27289)

```diff
-       return ws(ss) ? `uniform ${Qs}: ${ls(ss,fs)};` : `uniform ${fs} ${Qs};`
+       return Kx(xx) ? `uniform ${Hx}: ${Jx(xx,Ox)};` : `uniform ${Ox} ${Hx};`
```

#### 3779. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27297` → after: `L27850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27850) · [Before (L27297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27297)

```diff
-       return ws(ss) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${Qs}}` : `void main() {${Qs}}`
+       return Kx(xx) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${Hx}}` : `void main() {${Hx}}`
```

#### 3780. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27301` → after: `L27854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27854) · [Before (L27301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27301)

```diff
-       return ws(ss) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${Qs}}` : `void main() {${Qs}}`
+       return Kx(xx) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${Hx}}` : `void main() {${Hx}}`
```

#### 3781. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27306` → after: `L27859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27859) · [Before (L27306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27306)

```diff
-         return [`var ${Qs}Sampler: sampler;`, `var ${Qs}: ${"2dArray"===fs?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
+         return [`var ${Hx}Sampler: sampler;`, `var ${Hx}: ${"2dArray"===Ox?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
```

#### 3782. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27308` → after: `L27861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27861) · [Before (L27308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27308)

```diff
-       return `uniform highp ${"2dArray"===fs?"sampler2DArray":"sampler2D"} ${Qs};`
+       return `uniform highp ${"2dArray"===Ox?"sampler2DArray":"sampler2D"} ${Hx};`
```

#### 3783. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27312` → after: `L27865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27865) · [Before (L27312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27312)

```diff
-       return ws(ss) ? `textureSample(${Qs}, ${Qs}Sampler, ${fs})` : `texture2D(${Qs}, ${fs})`
+       return Kx(xx) ? `textureSample(${Hx}, ${Hx}Sampler, ${Ox})` : `texture2D(${Hx}, ${Ox})`
```

#### 3784. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27317` → after: `L27870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27870) · [Before (L27317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27317)

```diff
-         return `${Ds?"textureSampleLevel":"textureSample"}(${Qs}, ${Qs}Sampler, ${fs}, ${vs(ss,`round(${Ts})`)}${Ds?`, ${Ds}`:""})`
+         return `${hx?"textureSampleLevel":"textureSample"}(${Hx}, ${Hx}Sampler, ${Ox}, ${Sx(xx,`round(${rx})`)}${hx?`, ${hx}`:""})`
```

#### 3785. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27320` → after: `L27873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27873) · [Before (L27320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27320)

```diff
-       return Ds ? `textureLod(${Qs}, ${Ks}, ${Ds})` : `texture(${Qs}, ${Ks})`
+       return hx ? `textureLod(${Hx}, ${cx}, ${hx})` : `texture(${Hx}, ${cx})`
```

#### 3786. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27336` → after: `L27889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27889) · [Before (L27336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27336)

```diff
-       return ws(ss) ? `vertexInputs.${Qs}` : Qs
+       return Kx(xx) ? `vertexInputs.${Hx}` : Hx
```

#### 3787. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27340` → after: `L27893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27893) · [Before (L27340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27340)

```diff
-       return ws(ss) ? `vertexOutputs.${Qs}` : Qs
+       return Kx(xx) ? `vertexOutputs.${Hx}` : Hx
```

#### 3788. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27344` → after: `L27897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27897) · [Before (L27344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27344)

```diff
-       return ws(ss) ? `fragmentInputs.${Qs}` : Qs
+       return Kx(xx) ? `fragmentInputs.${Hx}` : Hx
```

#### 3789. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27348` → after: `L27901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27901) · [Before (L27348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27348)

```diff
-       return ws(ss) ? `uniforms.${Qs}` : Qs
+       return Kx(xx) ? `uniforms.${Hx}` : Hx
```

#### 3790. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27352` → after: `L27905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27905) · [Before (L27352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27352)

```diff
-       return ws(ss) ? `frame.${Qs}` : fs
+       return Kx(xx) ? `frame.${Hx}` : Ox
```

#### 3791. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27372` → after: `L27925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27925) · [Before (L27372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27372)

```diff
-       return ws(ss) ? `dpdx(${Qs})` : `dFdx(${Qs})`
+       return Kx(xx) ? `dpdx(${Hx})` : `dFdx(${Hx})`
```

#### 3792. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27376` → after: `L27929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27929) · [Before (L27376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27376)

```diff
-       return ws(ss) ? `dpdy(${Qs})` : `dFdy(${Qs})`
+       return Kx(xx) ? `dpdy(${Hx})` : `dFdy(${Hx})`
```

#### 3793. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27380` → after: `L27933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27933) · [Before (L27380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27380)

```diff
-       return ws(ss) ? `inverseSqrt(${Qs})` : `inversesqrt(${Qs})`
+       return Kx(xx) ? `inverseSqrt(${Hx})` : `inversesqrt(${Hx})`
```

#### 3794. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27384` → after: `L27937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27937) · [Before (L27384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27384)

```diff
-       return ws(ss) ? `select(${Ts}, ${fs}, ${Qs})` : `((${Qs}) ? (${fs}) : (${Ts}))`
+       return Kx(xx) ? `select(${rx}, ${Ox}, ${Hx})` : `((${Hx}) ? (${Ox}) : (${rx}))`
```

#### 3795. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27388` → after: `L27941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27941) · [Before (L27388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27388)

```diff
-       return ws(ss) ? `((${Qs}) - (${fs}) * floor((${Qs}) / (${fs})))` : `mod(${Qs}, ${fs})`
+       return Kx(xx) ? `((${Hx}) - (${Ox}) * floor((${Hx}) / (${Ox})))` : `mod(${Hx}, ${Ox})`
```

#### 3796. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27392` → after: `L27945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27945) · [Before (L27392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27392)

```diff
-       return ws(ss) ? `${Qs} = vec4f(${fs}, ${Qs}.a);` : `${Qs}.rgb = ${fs};`
+       return Kx(xx) ? `${Hx} = vec4f(${Ox}, ${Hx}.a);` : `${Hx}.rgb = ${Ox};`
```

#### 3797. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27396` → after: `L27949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27949) · [Before (L27396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27396)

```diff
-       return ws(ss) ? `${Qs} = vec4f(${Qs}.rgb * (${fs}), ${Qs}.a);` : `${Qs}.rgb *= ${fs};`
+       return Kx(xx) ? `${Hx} = vec4f(${Hx}.rgb * (${Ox}), ${Hx}.a);` : `${Hx}.rgb *= ${Ox};`
```

#### 3798. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27400` → after: `L27953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27953) · [Before (L27400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27400)

```diff
-       return ws(ss) ? `${Qs} = vec4f(${fs}, ${Qs}.w);` : `${Qs}.xyz = ${fs};`
+       return Kx(xx) ? `${Hx} = vec4f(${Ox}, ${Hx}.w);` : `${Hx}.xyz = ${Ox};`
```

#### 3799. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27403` → after: `L27956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27956) · [Before (L27403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27403)

```diff
-   39424: (ss, Qs, fs) => {
+   39801: (xx, Hx, Ox) => {
```

#### 3800. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27406-L27407` → after: `L27960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27960) · [Before (L27406-L27407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27406-L27407)

```diff
-       f: () => ws,
-       g: () => Ks
+       f: () => cx
```

#### 3801. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27409` → after: `L27962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27962) · [Before (L27409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27409)

```diff
-     var Ts = fs(39398);
+     var rx = Ox(39778);
```

#### 3802. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27414` → after: `L27967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27967) · [Before (L27414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27414)

```diff
-       return null !== (Qs = ss.vertexCount) && void 0 !== Qs ? Qs : ss.vertices.byteLength / (0, Ts.f)(ss.usesAtlas)
+       return null !== (Hx = xx.vertexCount) && void 0 !== Hx ? Hx : xx.vertices.byteLength / (0, rx.e)(xx.usesAtlas)
```

#### 3803. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27419` → after: `L27972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27972) · [Before (L27419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27419)

```diff
-       return [fs, Qs[0], Qs[1], Qs[2]].map((Qs => ss ? (0, Ts.i)(Qs) : 255))
+       return [Ox, Hx[0], Hx[1], Hx[2]].map((Hx => xx ? (0, rx.h)(Hx) : 255))
```

#### 3804. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27422` → after: `L27975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27975) · [Before (L27422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27422)

```diff
-   39420: (ss, Qs, fs) => {
+   39795: (xx, Hx, Ox) => {
```

#### 3805. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27424-L27425` → after: `L27977-L27978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27977-L27978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27977-L27978) · [Before (L27424-L27425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27424-L27425)

```diff
-       b: () => Fs,
-       d: () => ls
+       e: () => tx,
+       g: () => Jx
```

#### 3806. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27437` → after: `L27990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27990) · [Before (L27437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27437)

```diff
-       (null !== (Qs = null === (fs = ss.getBuffer()) || void 0 === fs ? void 0 : fs.gH) && void 0 !== Qs ? Qs : 0) > 0 && (Ts.add(ss), 0 === ws ? Ks(ss, null) : Ds.add(ss))
+       (null !== (Hx = null === (Ox = xx.getBuffer()) || void 0 === Ox ? void 0 : Ox.ji) && void 0 !== Hx ? Hx : 0) > 0 && (rx.add(xx), 0 === Kx ? cx(xx, null) : hx.add(xx))
```

#### 3807. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27446` → after: `L27999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R27999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L27999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L27999) · [Before (L27446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27446)

```diff
-             for (const ws of Object.values(null !== (fs = null === ss || void 0 === ss ? void 0 : ss.getVertexBuffers()) && void 0 !== fs ? fs : {})) {
+             for (const Kx of Object.values(null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.getVertexBuffers()) && void 0 !== Ox ? Ox : {})) {
```

#### 3808. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27465` → after: `L28018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28018) · [Before (L27465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27465)

```diff
-       if (!Qs || !(Qs.gH > 0)) return;
+       if (!Hx || !(Hx.ji > 0)) return;
```

#### 3809. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27467` → after: `L28020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28020) · [Before (L27467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27467)

```diff
-         Ts = new Uint8Array(Qs.gH);
+         rx = new Uint8Array(Hx.ji);
```

#### 3810. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27471` → after: `L28024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28024) · [Before (L27471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27471)

```diff
-   39432: (ss, Qs, fs) => {
+   39809: (xx, Hx, Ox) => {
```

#### 3811. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27478` → after: `L28031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28031) · [Before (L27478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27478)

```diff
-       n: () => ws,
+       m: () => Kx,
```

#### 3812. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27498` → after: `L28051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28051) · [Before (L27498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27498)

```diff
-   39510: (ss, Qs, fs) => {
+   39873: (xx, Hx, Ox) => {
```

#### 3813. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27500` → after: `L28053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28053) · [Before (L27500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27500)

```diff
-       e: () => ls,
+       c: () => Jx,
```

#### 3814. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27506` → after: `L28059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28059) · [Before (L27506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27506)

```diff
-       for (const ws of null !== (Qs = ss._drawWrappers) && void 0 !== Qs ? Qs : []) {
+       for (const Kx of null !== (Hx = xx._drawWrappers) && void 0 !== Hx ? Hx : []) {
```

#### 3815. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27513` → after: `L28066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28066) · [Before (L27513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27513)

```diff
-       for (const fs of null !== (Qs = ss.Zk) && void 0 !== Qs ? Qs : []) {
+       for (const Ox of null !== (Hx = xx.YG) && void 0 !== Hx ? Hx : []) {
```

#### 3816. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27515` → after: `L28068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28068) · [Before (L27515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27515)

```diff
-         const ss = fs.pO();
+         const xx = Ox.Sj();
```

#### 3817. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27530` → after: `L28083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28083) · [Before (L27530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27530)

```diff
-           if (Qs.bZ()) {
+           if (Hx.pM()) {
```

#### 3818. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27545` → after: `L28098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28098) · [Before (L27545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27545)

```diff
-   39825: (ss, Qs, fs) => {
+   40167: (xx, Hx, Ox) => {
```

#### 3819. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27547` → after: `L28100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28100) · [Before (L27547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27547)

```diff
-       c: () => Bs,
+       b: () => Xx,
```

#### 3820. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27549-L27551` → after: `L28102-L28104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28102-L28104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28102-L28104) · [Before (L27549-L27551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27549-L27551)

```diff
-       f: () => cs,
-       i: () => Ms,
-       k: () => ns
+       h: () => Px,
+       k: () => Nx,
+       n: () => Tx
```

#### 3821. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27553-L27562` → after: `L28106-L28115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28106-L28115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28106-L28115) · [Before (L27553-L27562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27553-L27562)

```diff
-     var Ts = fs(39828),
-       ws = fs(39835),
-       Ds = fs(39839),
-       Ks = fs(39841),
-       ls = fs(39313),
-       Fs = fs(39212),
-       vs = fs(39230),
-       Us = fs(39476),
-       Hs = fs(39849),
-       as = fs(39237);
+     var rx = Ox(40176),
+       Kx = Ox(40179),
+       hx = Ox(40188),
+       cx = Ox(40192),
+       Jx = Ox(39702),
+       tx = Ox(39600),
+       Sx = Ox(39612),
+       Dx = Ox(39847),
+       ox = Ox(40197),
+       ix = Ox(39621);
```

#### 3822. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27565` → after: `L28118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28118) · [Before (L27565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27565)

```diff
-         this.Ca = ss, this._defaultMat = void 0, this.allMaterials = void 0, this._blockMatIDtoTerrainID = void 0, this._idCounter = void 0, this._terrainIDtoMatObject = void 0, this._texURLtoTerrainID = void 0, this._renderMatToTerrainID = void 0, this._defaultMat = Cs(ss, "base … [truncated]
+         this.xX = xx, this._defaultMat = void 0, this.allMaterials = void 0, this._blockMatIDtoTerrainID = void 0, this._idCounter = void 0, this._terrainIDtoMatObject = void 0, this._texURLtoTerrainID = void 0, this._renderMatToTerrainID = void 0, this._defaultMat = Wx(xx, "base … [truncated]
```

#### 3823. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27567` → after: `L28120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28120) · [Before (L27567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27567)

```diff
-       xss(ss) {
+       exx(xx) {
```

#### 3824. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27569-L27570` → after: `L28122-L28123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28122-L28123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28122-L28123) · [Before (L27569-L27570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27569-L27570)

```diff
-         const Qs = this.Ca.FH.UA(ss);
-         "atlasLayer" === es(Qs) && (0, ls.u)(this.Ca.jH).add(Qs.hss);
+         const Hx = this.xX.Qo.pj(xx);
+         "atlasLayer" === fx(Hx) && (0, Jx.y)(this.xX.yo).add(Hx.Gxx);
```

#### 3825. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27572-L27575` → after: `L28125-L28128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28125-L28128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28125-L28128) · [Before (L27572-L27575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27572-L27575)

```diff
-           var fs = ss.Ca.FH.UA(Qs);
-           if (fs.HA) {
-             var Ts = fs.HA;
-             return ss._renderMatToTerrainID.has(Ts) || ((0, as.g)(Ts), ss._renderMatToTerrainID.set(Ts, ss._idCounter++), Ns.add(Ts)), ss._renderMatToTerrainID.get(Ts)
+           var Ox = xx.xX.Qo.pj(Hx);
+           if (Ox.Ej) {
+             var rx = Ox.Ej;
+             return xx._renderMatToTerrainID.has(rx) || ((0, ix.g)(rx), xx._renderMatToTerrainID.set(rx, xx._idCounter++), ax.add(rx)), xx._renderMatToTerrainID.get(rx)
```

#### 3826. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27577-L27579` → after: `L28130-L28132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28130-L28132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28130-L28132) · [Before (L27577-L27579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27577-L27579)

```diff
-           if (fs.Gss.length) {
-             var ws = fs.Gss[0];
-             return (ws = (0, Us.g)(ss.Ca, fs, ws)) in ss._texURLtoTerrainID || (ss._texURLtoTerrainID[ws] = ss._idCounter++), ss._texURLtoTerrainID[ws]
+           if (Ox.Yxx.length) {
+             var Kx = Ox.Yxx[0];
+             return (Kx = (0, Dx.g)(xx.xX, Ox, Kx)) in xx._texURLtoTerrainID || (xx._texURLtoTerrainID[Kx] = xx._idCounter++), xx._texURLtoTerrainID[Kx]
```

#### 3827. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27586` → after: `L28139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28139) · [Before (L27586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27586)

```diff
-               Ca: fs
+               xX: Ox
```

#### 3828. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27588-L27590` → after: `L28141-L28143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28141-L28143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28141-L28143) · [Before (L27588-L27590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27588-L27590)

```diff
-             var Ds = fs.FH.UA(Qs);
-             if (Ds.HA) return Ds.HA;
-             if (0 === Ds.Gss.length) {
+             var hx = Ox.Qo.pj(Hx);
+             if (hx.Ej) return hx.Ej;
+             if (0 === hx.Yxx.length) {
```

#### 3829. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27593` → after: `L28146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28146) · [Before (L27593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27593)

```diff
-                 (0, Fs.pb)(ss, {
+                 (0, tx.nb)(xx, {
```

#### 3830. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27600-L27607` → after: `L28153-L28160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28153-L28160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28153-L28160) · [Before (L27600-L27607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27600-L27607)

```diff
-               const Qs = Ds.Gss,
-                 Ks = Ds.hss >= 0,
-                 ls = Ks && (0, Us.j)(fs, Ds),
-                 vs = !!Ds.Css,
-                 as = !ls && !vs && (Ds.jss || Ks && Qs.some((ss => fs.FH.Yss(ss)))),
-                 Bs = Qs.map((ss => Gs(ss, fs.jH.qA, as))),
-                 Os = ls ? Fs.n.opaque : as ? Fs.n.alphaTest : null;
-               (0, Fs.pb)(ss, {
+               const Hx = hx.Yxx,
+                 cx = hx.Gxx >= 0,
+                 Jx = cx && (0, Dx.k)(Ox, hx),
+                 Sx = !!hx.uxx,
+                 ix = !Jx && !Sx && (hx.Fxx || cx && Hx.some((xx => Ox.Qo.Lxx(xx)))),
+                 Xx = Hx.map((xx => zx(xx, Ox.yo.oN, ix))),
+                 Ix = Jx ? tx.p.opaque : ix ? tx.p.alphaTest : null;
+               (0, tx.nb)(xx, {
```

#### 3831. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27609` → after: `L28162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28162) · [Before (L27609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27609)

```diff
-                 useAlphaFromDiffuseTexture: as,
+                 useAlphaFromDiffuseTexture: ix,
```

#### 3832. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27616` → after: `L28169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28169) · [Before (L27616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27616)

```diff
-                 FM: As
+                 mN: jx
```

#### 3833. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27622-L27623` → after: `L28175-L28176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28175-L28176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28175-L28176) · [Before (L27622-L27623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27622-L27623)

```diff
-                   pixels: null !== (Ms = Ds.Zss) && void 0 !== Ms ? Ms : null,
-                   layerWidth: null !== (ys = Ds.Lss) && void 0 !== ys ? ys : null
+                   pixels: null !== (Nx = hx.bxx) && void 0 !== Nx ? Nx : null,
+                   layerWidth: null !== (Ax = hx.Mxx) && void 0 !== Ax ? Ax : null
```

#### 3834. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27625-L27626` → after: `L28178-L28179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28178-L28179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28178-L28179) · [Before (L27625-L27626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27625-L27626)

```diff
-                 (0, Fs.r)(ss, ws.h, (0, Hs.l)(Ts, Bs, As, fs.jH.wA(), !0))
-               } else As && (0, Fs.r)(ss, Ts.c, (0, Ts.f)(As[0] + 1, As[2]))
+                 (0, tx.s)(xx, Kx.g, (0, ox.m)(rx, Xx, jx, Ox.yo.Qj(), !0))
+               } else jx && (0, tx.s)(xx, rx.b, (0, rx.f)(jx[0] + 1, jx[2]))
```

#### 3835. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27638` → after: `L28191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28191) · [Before (L27638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27638)

```diff
-         return (0, Fs.ab)(this._terrainIDtoMatObject[ss])
+         return (0, tx.fb)(this._terrainIDtoMatObject[xx])
```

#### 3836. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27641-L27643` → after: `L28194-L28196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28194-L28196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28194-L28196) · [Before (L27641-L27643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27641-L27643)

```diff
-         const Qs = (0, Fs.ab)(ss).diffuseTexture;
-         Qs.mirror && (Qs.mirror.hasAlpha = !0), Qs.hasAlpha = !0, (0, as.L)(ss, {
-           transparencyMode: Fs.n.alphaTest,
+         const Hx = (0, tx.fb)(xx).diffuseTexture;
+         Hx.mirror && (Hx.mirror.hasAlpha = !0), Hx.hasAlpha = !0, (0, ix.bb)(xx, {
+           transparencyMode: tx.p.alphaTest,
```

#### 3837. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27650` → after: `L28203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28203) · [Before (L27650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27650)

```diff
-       return !ss.HA && 0 === ss.Gss.length && ss.alpha > 0 && ss.alpha < 1
+       return !xx.Ej && 0 === xx.Yxx.length && xx.alpha > 0 && xx.alpha < 1
```

#### 3838. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27660` → after: `L28213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28213) · [Before (L27660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27660)

```diff
-       return ss.kss ? ss.hss >= 0 ? "atlasLayer" : "ownMaterial" : null
+       return xx.dxx ? xx.Gxx >= 0 ? "atlasLayer" : "ownMaterial" : null
```

#### 3839. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27677` → after: `L28230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28230) · [Before (L27677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27677)

```diff
-         samplingMode: vs.h.nearestNearestMipLinear,
+         samplingMode: Sx.l.nearestNearestMipLinear,
```

#### 3840. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27687-L27689` → after: `L28240-L28242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28240-L28242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28240-L28242) · [Before (L27687-L27689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27687-L27689)

```diff
-         jH: ws
-       } = ss, ls = (0, Fs.v)(Qs, ws.qA);
-       (0, Fs.pb)(ls, as.d), null === fs || void 0 === fs || fs(ls);
+         yo: Kx
+       } = xx, Jx = (0, tx.w)(Hx, Kx.oN);
+       (0, tx.nb)(Jx, ix.e), null === Ox || void 0 === Ox || Ox(Jx);
```

#### 3841. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27691` → after: `L28244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28244) · [Before (L27691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27691)

```diff
-       return Ts && ys.add(vs), (0, Fs.r)(ls, Ks.j, (0, Ks.k)(ws, vs, Ts)), (0, Ds.i)(ls, (0, Us.d)(ss)), (0, as.p)(vs), vs
+       return rx && Ax.add(Sx), (0, tx.s)(Jx, cx.g, (0, cx.k)(Kx, Sx, rx)), (0, hx.i)(Jx, (0, Dx.e)(xx)), (0, ix.l)(Sx), Sx
```

#### 3842. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27694` → after: `L28247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28247) · [Before (L27694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27694)

```diff
-   39392: (ss, Qs, fs) => {
+   39776: (xx, Hx, Ox) => {
```

#### 3843. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27696-L27697` → after: `L28249-L28250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28249-L28250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28249-L28250) · [Before (L27696-L27697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27696-L27697)

```diff
-       e: () => es,
-       g: () => Fs
+       c: () => fx,
+       f: () => tx
```

#### 3844. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27699-L27703` → after: `L28252-L28256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28252-L28256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28252-L28256) · [Before (L27699-L27703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27699-L27703)

```diff
-     var Ts = fs(4140),
-       ws = fs(39398),
-       Ds = fs(39407),
-       Ks = fs(39412),
-       ls = fs(39420);
+     var rx = Ox(4222),
+       Kx = Ox(39778),
+       hx = Ox(39781),
+       cx = Ox(39789),
+       Jx = Ox(39795);
```

#### 3845. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27708` → after: `L28261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28261) · [Before (L27708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27708)

```diff
-       as = new WeakMap;
+       ix = new WeakMap;
```

#### 3846. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27711` → after: `L28264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28264) · [Before (L27711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27711)

```diff
-       const Ts = ss.tO(),
+       const rx = xx.rj(),
```

#### 3847. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27724` → after: `L28277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28277) · [Before (L27724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27724)

```diff
-           return fs ? ss._releaseBuffer(fs.buffer) : ss.dO.addOnce((() => {
+           return Ox ? xx._releaseBuffer(Ox.buffer) : xx.Oj.addOnce((() => {
```

#### 3848. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27726` → after: `L28279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28279) · [Before (L27726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27726)

```diff
-           })), Hs.set(ss, Ks), as.set(Ks.buffer, ws), Ks
+           })), ox.set(xx, cx), ix.set(cx.buffer, Kx), cx
```

#### 3849. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27738` → after: `L28291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28291) · [Before (L27738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27738)

```diff
-       return !!ss && Qs <= ss.gH && ss.gH <= 2 * Qs + 64 * fs
+       return !!xx && Hx <= xx.ji && xx.ji <= 2 * Hx + 64 * Ox
```

#### 3850. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27751` → after: `L28304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28304) · [Before (L27751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27751)

```diff
-         this.terrainMatManager = ss, this.babylon = Qs, this.BH = fs, this.releasesCpuCopies = Ts
+         this.terrainMatManager = xx, this.babylon = Hx, this.Ro = Ox, this.releasesCpuCopies = rx
```

#### 3851. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27757` → after: `L28310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28310) · [Before (L27757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27757)

```diff
-             fs && (0, ls.d)(fs.getWrapperBuffer())
+             Ox && (0, Jx.g)(Ox.getWrapperBuffer())
```

#### 3852. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27763` → after: `L28316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28316) · [Before (L27763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27763)

```diff
-           rO: Qs
+           hj: Hx
```

#### 3853. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27765` → after: `L28318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28318) · [Before (L27765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27765)

```diff
-           BH: fs
+           Ro: Ox
```

#### 3854. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27774` → after: `L28327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28327) · [Before (L27774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27774)

```diff
-           uO: Us,
+           Jj: Dx,
```

#### 3855. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27776` → after: `L28329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28329) · [Before (L27776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27776)

```diff
-           indices: as
+           indices: ix
```

#### 3856. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27778-L27779` → after: `L28331-L28332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28331-L28332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28331-L28332) · [Before (L27778-L27779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27778-L27779)

```diff
-         ss.IO || console.warn(`assignMeshData: chunk mesh "${ss.name}" missing doNotSyncBoundingInfo`), ss.name = `chunk_${Us}_${Hs}`;
-         const Bs = (0, ws.f)(ls),
+         xx.tj || console.warn(`assignMeshData: chunk mesh "${xx.name}" missing doNotSyncBoundingInfo`), xx.name = `chunk_${Dx}_${ox}`;
+         const Xx = (0, Kx.e)(Jx),
```

#### 3857. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27781-L27782` → after: `L28334-L28335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28334-L28335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28334-L28335) · [Before (L27781-L27782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27781-L27782)

```diff
-           As = Qs.BO ? (0, Ks.d)(Qs.BO) : Os > 0 ? function(ss) {
-             return (!vs || vs.length < ss) && (vs = new Float32Array(ss).fill(Ts.m)), vs.subarray(0, ss)
+           jx = Hx.RI ? (0, cx.b)(Hx.RI) : Ix > 0 ? function(xx) {
+             return (!Sx || Sx.length < xx) && (Sx = new Float32Array(xx).fill(rx.k)), Sx.subarray(0, xx)
```

#### 3858. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27784` → after: `L28337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28337) · [Before (L27784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27784)

```diff
-         this.rewriteChunkBuffers(ss, Ds, Bs, Os, as, As) || this.createChunkBuffers(ss, Ds, Bs, Os, ls, as, As), this.releaseCpuCopies(ss);
+         this.rewriteChunkBuffers(xx, hx, Xx, Ix, ix, jx) || this.createChunkBuffers(xx, hx, Xx, Ix, Jx, ix, jx), this.releaseCpuCopies(xx);
```

#### 3859. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27786` → after: `L28339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28339) · [Before (L27786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27786)

```diff
-         ss.material = null !== Ms && void 0 !== Ms ? Ms : this.terrainMatManager.pO(Hs)
+         xx.material = null !== Nx && void 0 !== Nx ? Nx : this.terrainMatManager.Sj(ox)
```

#### 3860. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27797` → after: `L28350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28350) · [Before (L27797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27797)

```diff
-             return Ts ? Ts.getWrapperBuffer() === Fs : !fs
+             return rx ? rx.getWrapperBuffer() === tx : !Ox
```

#### 3861. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27801` → after: `L28354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28354) · [Before (L27801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27801)

```diff
-             ws = as.get(Ts._indexBuffer);
+             Kx = ix.get(rx._indexBuffer);
```

#### 3862. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27809` → after: `L28362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28362) · [Before (L27809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27809)

```diff
-           SU: Fs,
+           Po: tx,
```

#### 3863. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27811` → after: `L28364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28364) · [Before (L27811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27811)

```diff
-         } = this.babylon, Hs = ss.tO(), as = function(ss) {
+         } = this.babylon, ox = xx.rj(), ix = function(xx) {
```

#### 3864. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27813` → after: `L28366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28366) · [Before (L27813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27813)

```diff
-         }(Ts), Os = new Fs(Hs, Ms(new Uint8Array(Qs), as * fs), Us, fs, !1, !1, !0), As = (ss, Qs, Ts, ws, Ds) => new vs(Hs, Os, ss, {
+         }(rx), Ix = new tx(ox, Nx(new Uint8Array(Hx), ix * Ox), Dx, Ox, !1, !1, !0), jx = (xx, Hx, rx, Kx, hx) => new Sx(ox, Ix, xx, {
```

#### 3865. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27823` → after: `L28376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28376) · [Before (L27823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27823)

```diff
-           Dw: ys,
+           HK: Ax,
```

#### 3866. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27833` → after: `L28386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28386) · [Before (L27833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27833)

```diff
-         Gs.useBoundingInfoFromGeometry || (Gs.useBoundingInfoFromGeometry = !0, Gs._boundingInfo = this.newChunkBoundingInfo()), ss.setVerticesBuffer(As("position", ys, 3, vs.FLOAT, !1), !0, Ts), Bs(ss, Ts, Ks.length), ss.xO(), ls && ss.setVerticesData("aPackedLightLevels", Ms(ls … [truncated]
+         zx.useBoundingInfoFromGeometry || (zx.useBoundingInfoFromGeometry = !0, zx._boundingInfo = this.newChunkBoundingInfo()), xx.setVerticesBuffer(jx("position", Ax, 3, Sx.FLOAT, !1), !0, rx), Xx(xx, rx, cx.length), xx.Dj(), Jx && xx.setVerticesData("aPackedLightLevels", Nx(Jx … [truncated]
```

#### 3867. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27837` → after: `L28390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28390) · [Before (L27837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27837)

```diff
-   39381: (ss, Qs, fs) => {
+   39761: (xx, Hx, Ox) => {
```

#### 3868. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27839-L27842` → after: `L28392-L28395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28392-L28395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28392-L28395) · [Before (L27839-L27842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27839-L27842)

```diff
-       d: () => is,
-       g: () => rs,
-       k: () => us,
-       o: () => ts
+       b: () => px,
+       f: () => Mx,
+       h: () => Qx,
+       l: () => bx
```

#### 3869. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27846` → after: `L28399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28399) · [Before (L27846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27846)

```diff
-         this.Wa = new Float64Array(54), this.useSeed = !1, this.seed = null
+         this.aX = new Float64Array(54), this.useSeed = !1, this.seed = null
```

#### 3870. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27858` → after: `L28411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28411) · [Before (L27858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27858)

```diff
-         Wa: ss.Wa,
+         aX: xx.aX,
```

#### 3871. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27865` → after: `L28418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28418) · [Before (L27865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27865)

```diff
-         this.enabled = !0, this.QH = new WeakMap, this.inFlight = new WeakMap
+         this.enabled = !0, this.Wo = new WeakMap, this.inFlight = new WeakMap
```

#### 3872. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27868-L27871` → after: `L28421-L28424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28421-L28424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28421-L28424) · [Before (L27868-L27871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27868-L27871)

```diff
-         const Ts = this.QH.get(ss);
-         return !!Ts && (Ts.BO !== Qs ? (this.QH.delete(ss), !1) : this.enabled && function(ss, Qs) {
-           const fs = ss.Wa,
-             Ts = Qs.Wa;
+         const rx = this.Wo.get(xx);
+         return !!rx && (rx.RI !== Hx ? (this.Wo.delete(xx), !1) : this.enabled && function(xx, Hx) {
+           const Ox = xx.aX,
+             rx = Hx.aX;
```

#### 3873. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27884-L27885` → after: `L28437-L28438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28437-L28438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28437-L28438) · [Before (L27884-L27885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27884-L27885)

```diff
-         const fs = this.QH.get(ss);
-         if (fs && fs.BO === Qs) return fs.inputs.seed
+         const Ox = this.Wo.get(xx);
+         if (Ox && Ox.RI === Hx) return Ox.inputs.seed
```

#### 3874. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27896` → after: `L28449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28449) · [Before (L27896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27896)

```diff
-           if (this.inFlight.delete(ss), "clientBfs" === fs) return void this.QH.set(ss, {
+           if (this.inFlight.delete(xx), "clientBfs" === Ox) return void this.Wo.set(xx, {
```

#### 3875. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27898` → after: `L28451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28451) · [Before (L27898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27898)

```diff
-             BO: Ts
+             RI: rx
```

#### 3876. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27900-L27901` → after: `L28453-L28454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28453-L28454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28453-L28454) · [Before (L27900-L27901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27900-L27901)

```diff
-           const Qs = this.QH.get(ss);
-           if ("reused" === fs && Qs) return void this.QH.set(ss, {
+           const Hx = this.Wo.get(xx);
+           if ("reused" === Ox && Hx) return void this.Wo.set(xx, {
```

#### 3877. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27903` → after: `L28456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28456) · [Before (L27903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27903)

```diff
-             BO: Ts
+             RI: rx
```

#### 3878. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27906` → after: `L28459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28459) · [Before (L27906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27906)

```diff
-         this.QH.delete(ss)
+         this.Wo.delete(xx)
```

#### 3879. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27909-L27911` → after: `L28462-L28464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28462-L28464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28462-L28464) · [Before (L27909-L27911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27909-L27911)

```diff
-     var Ks = fs(4131),
-       ls = fs(4140),
-       Fs = fs(39389);
+     var cx = Ox(4215),
+       Jx = Ox(4222),
+       tx = Ox(39767);
```

#### 3880. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27924-L27926` → after: `L28477-L28479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28477-L28479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28477-L28479) · [Before (L27924-L27926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27924-L27926)

```diff
-     var Us = fs(39392),
-       Hs = fs(39412),
-       as = fs(39424);
+     var Dx = Ox(39776),
+       ox = Ox(39789),
+       ix = Ox(39801);
```

#### 3881. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27930` → after: `L28483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28483) · [Before (L27930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27930)

```diff
-         this.material = null, this.visibility = 1, this.vertexCount = 0, this.metadata = {}, this.Zk = Bs, this.nO = !1
+         this.material = null, this.visibility = 1, this.vertexCount = 0, this.metadata = {}, this.YG = Xx, this.wI = !1
```

#### 3882. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27933` → after: `L28486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28486) · [Before (L27933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27933)

```diff
-         return this.nO
+         return this.wI
```

#### 3883. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27936` → after: `L28489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28489) · [Before (L27936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27936)

```diff
-         this.nO = !0
+         this.wI = !0
```

#### 3884. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L27939-L27940` → after: `L28492-L28493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28492-L28493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28492-L28493) · [Before (L27939-L27940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L27939-L27940)

```diff
-     var As = fs(39432),
-       Ms = fs(39441);
+     var jx = Ox(39809),
+       Nx = Ox(39817);
```

#### 3885. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28014-L28017` → after: `L28567-L28570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28567-L28570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28567-L28570) · [Before (L28014-L28017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28014-L28017)

```diff
-     var es = fs(39453),
-       ns = fs(39460);
-     var Ns = fs(39467),
-       cs = fs(39476);
+     var fx = Ox(39826),
+       Tx = Ox(39835);
+     var ax = Ox(39844),
+       Px = Ox(39847);
```

#### 3886. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28022` → after: `L28575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28575) · [Before (L28022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28022)

```diff
-         this.budget = ss, this.Vl = new Map, this.heldBytes = 0, this.jobs = 0, this.forgotten = [], this.forgetAll = !1
+         this.budget = xx, this.UJ = new Map, this.heldBytes = 0, this.jobs = 0, this.forgotten = [], this.forgetAll = !1
```

#### 3887. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28038-L28041` → after: `L28591-L28594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28591-L28594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28591-L28594) · [Before (L28038-L28041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28038-L28041)

```diff
-           const Hs = Fs.WO;
-           let as = this.Vl.get(Us);
-           if ((null === (ls = as) || void 0 === ls ? void 0 : ls.version) === Hs) {
-             as.used = Ts;
+           const ox = tx.aj;
+           let ix = this.UJ.get(Dx);
+           if ((null === (Jx = ix) || void 0 === Jx ? void 0 : Jx.version) === ox) {
+             ix.used = rx;
```

#### 3888. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28045` → after: `L28598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28598) · [Before (L28045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28045)

```diff
-           as ? this.heldBytes -= as.bytes : (as = {
+           ix ? this.heldBytes -= ix.bytes : (ix = {
```

#### 3889. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28049` → after: `L28602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28602) · [Before (L28049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28049)

```diff
-           }, this.Vl.set(Us, as)), as.version = Hs, as.bytes = Bs.byteLength, as.used = Ts, this.heldBytes += Bs.byteLength, Ds.push(Us), Ks.push(Bs)
+           }, this.UJ.set(Dx, ix)), ix.version = ox, ix.bytes = Xx.byteLength, ix.used = rx, this.heldBytes += Xx.byteLength, hx.push(Dx), cx.push(Xx)
```

#### 3890. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28051` → after: `L28604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28604) · [Before (L28051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28051)

```diff
-         this.heldBytes > this.budget && this.Vl.size > Gs && this.forgetOldest(Ts);
+         this.heldBytes > this.budget && this.UJ.size > zx && this.forgetOldest(rx);
```

#### 3891. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28062` → after: `L28615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28615) · [Before (L28062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28062)

```diff
-         const Qs = [...this.Vl].sort(((ss, Qs) => {
+         const Hx = [...this.UJ].sort(((xx, Hx) => {
```

#### 3892. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28071` → after: `L28624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28624) · [Before (L28071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28071)

```diff
-           this.Vl.delete(fs), this.heldBytes -= Ts, this.forgotten.push(fs)
+           this.UJ.delete(Ox), this.heldBytes -= rx, this.forgotten.push(Ox)
```

#### 3893. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28075-L28076` → after: `L28628-L28629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28628-L28629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28628-L28629) · [Before (L28075-L28076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28075-L28076)

```diff
-         const Qs = this.Vl.get(ss);
-         Qs && (this.Vl.delete(ss), this.heldBytes -= Qs.bytes, this.forgotten.push(ss))
+         const Hx = this.UJ.get(xx);
+         Hx && (this.UJ.delete(xx), this.heldBytes -= Hx.bytes, this.forgotten.push(xx))
```

#### 3894. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28079` → after: `L28632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28632) · [Before (L28079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28079)

```diff
-         this.Vl.clear(), this.heldBytes = 0, this.forgotten = [], this.forgetAll = !0
+         this.UJ.clear(), this.heldBytes = 0, this.forgotten = [], this.forgetAll = !0
```

#### 3895. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28082` → after: `L28635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28635) · [Before (L28082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28082)

```diff
-         return this.Vl.size
+         return this.UJ.size
```

#### 3896. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28091` → after: `L28644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28644) · [Before (L28091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28091)

```diff
-         this.gH = ss, this.Vl = new Map, this.job = 1, this.forgotten = [], this.forgetAll = !1
+         this.ji = xx, this.UJ = new Map, this.job = 1, this.forgotten = [], this.forgetAll = !1
```

#### 3897. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28094` → after: `L28647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28647) · [Before (L28094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28094)

```diff
-         const fs = this.Vl.get(ss);
+         const Ox = this.UJ.get(xx);
```

#### 3898. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28104-L28106` → after: `L28657-L28659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28657-L28659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28657-L28659) · [Before (L28104-L28106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28104-L28106)

```diff
-           }] of this.Vl) {
-           if (this.Vl.size <= this.gH) break;
-           ws !== this.job && (this.Vl.delete(Ts), this.forgotten.push(Ts))
+           }] of this.UJ) {
+           if (this.UJ.size <= this.ji) break;
+           Kx !== this.job && (this.UJ.delete(rx), this.forgotten.push(rx))
```

#### 3899. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28115` → after: `L28668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28668) · [Before (L28115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28115)

```diff
-         Qs.job = this.job, this.Vl.delete(ss), this.Vl.set(ss, Qs)
+         Hx.job = this.job, this.UJ.delete(xx), this.UJ.set(xx, Hx)
```

#### 3900. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28118` → after: `L28671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28671) · [Before (L28118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28118)

```diff
-         this.Vl.delete(ss) && this.forgotten.push(ss)
+         this.UJ.delete(xx) && this.forgotten.push(xx)
```

#### 3901. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28122` → after: `L28675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28675) · [Before (L28122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28122)

```diff
-         (null === (fs = this.Vl.get(ss)) || void 0 === fs ? void 0 : fs.tag) === Qs && this.drop(ss)
+         (null === (Ox = this.UJ.get(xx)) || void 0 === Ox ? void 0 : Ox.tag) === Hx && this.drop(xx)
```

#### 3902. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28125` → after: `L28678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28678) · [Before (L28125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28125)

```diff
-         this.Vl.clear(), this.forgotten = [], this.forgetAll = !0
+         this.UJ.clear(), this.forgotten = [], this.forgetAll = !0
```

#### 3903. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28128` → after: `L28681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28681) · [Before (L28128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28128)

```diff
-         return this.Vl.size
+         return this.UJ.size
```

#### 3904. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28174` → after: `L28727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28727) · [Before (L28174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28174)

```diff
-         return null !== (ss = null === (Qs = this.busynessTracker) || void 0 === Qs ? void 0 : Qs.totalInFlightCount) && void 0 !== ss ? ss : 0
+         return null !== (xx = null === (Hx = this.busynessTracker) || void 0 === Hx ? void 0 : Hx.totalInFlightCount) && void 0 !== xx ? xx : 0
```

#### 3905. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28190` → after: `L28743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28743) · [Before (L28190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28190)

```diff
-         this.Ca = ss, this.terrainMatManager = Qs, this.babylon = fs, this.opts = Ts, this.allTerrainMaterials = void 0, this._defaultMaterial = void 0, this.meshBuilder = void 0, this.workers = [], this.busynessTracker = null, this.workersStopped = !1, this.workerScanStartIndex  … [truncated]
+         this.xX = xx, this.terrainMatManager = Hx, this.babylon = Ox, this.opts = rx, this.allTerrainMaterials = void 0, this._defaultMaterial = void 0, this.meshBuilder = void 0, this.workers = [], this.busynessTracker = null, this.workersStopped = !1, this.workerScanStartIndex  … [truncated]
```

#### 3906. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28193` → after: `L28746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28746) · [Before (L28193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28193)

```diff
-             return !(null === (Qs = this.currentChunkOf(ss)) || void 0 === Qs || !Qs.XO)
+             return !(null === (Hx = this.currentChunkOf(xx)) || void 0 === Hx || !Hx.Pj)
```

#### 3907. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28206` → after: `L28759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28759) · [Before (L28206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28206)

```diff
-           uO: null,
+           Jj: null,
```

#### 3908. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28208-L28211` → after: `L28761-L28764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28761-L28764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28761-L28764) · [Before (L28208-L28211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28208-L28211)

```diff
-           MO: !1,
-           HO: !1,
-           EB: null,
-           NO: null
+           qI: !1,
+           pI: !1,
+           II: null,
+           BI: null
```

#### 3909. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28215-L28217` → after: `L28768-L28770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28768-L28770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28768-L28770) · [Before (L28215-L28217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28215-L28217)

```diff
-           return (null === (Qs = fs) || void 0 === Qs ? void 0 : Qs.version) !== ss.WO && (fs = {
-             version: ss.WO,
-             runs: this.Ca.tH.PO.encode(ss.Wa)
+           return (null === (Hx = Ox) || void 0 === Hx ? void 0 : Hx.version) !== xx.aj && (Ox = {
+             version: xx.aj,
+             runs: this.xX.Ki.Wj.encode(xx.aX)
```

#### 3910. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28219` → after: `L28772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28772) · [Before (L28219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28219)

```diff
-         }, this.allTerrainMaterials = Qs.allMaterials, this._defaultMaterial = Qs._defaultMat, this.BH = null !== (ws = Ts.BH) && void 0 !== ws ? ws : 32
+         }, this.allTerrainMaterials = Hx.allMaterials, this._defaultMaterial = Hx._defaultMat, this.Ro = null !== (Kx = rx.Ro) && void 0 !== Kx ? Kx : 32
```

#### 3911. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28225-L28239` → after: `L28778-L28792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28778-L28792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28778-L28792) · [Before (L28225-L28239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28225-L28239)

```diff
-           FH: ws,
-           jH: Ds
-         } = this.Ca;
-         this.chunkStandIns = !(null === (ss = Ds.oO) || void 0 === ss || !ss.terrain);
-         const Ks = ws.kB,
-           ls = Ds.SO,
-           Fs = Ds.ZO === Ds.hO[0],
-           vs = ws.sA,
-           Hs = ws.QA,
-           as = this.terrainMatManager._blockMatIDtoTerrainID,
-           Bs = Ds.hO,
-           Os = Ds.ZO,
-           Ms = ws.fA,
-           ys = ws.TA,
-           es = this.Ca.UO ? function(ss, Qs) {
+           Qo: Kx,
+           yo: hx
+         } = this.xX;
+         this.chunkStandIns = !(null === (xx = hx.Yj) || void 0 === xx || !xx.terrain);
+         const cx = Kx.yX,
+           Jx = hx.Fj,
+           tx = hx.xj === hx.vI[0],
+           Sx = Kx.uj,
+           ox = Kx.Gj,
+           ix = this.terrainMatManager._blockMatIDtoTerrainID,
+           Xx = hx.vI,
+           Ix = hx.xj,
+           Nx = Kx.bj,
+           Ax = Kx.Mj,
+           fx = this.xX.eI ? function(xx, Hx) {
```

#### 3912. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28248-L28250` → after: `L28801-L28803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28801-L28803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28801-L28803) · [Before (L28248-L28250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28248-L28250)

```diff
-           }(Hs, ws.VO) : null,
-           Ns = (Ds.oO ? !(null === (Qs = Ds.oO.terrain) || void 0 === Qs || !Qs.faceGroups) : Ds.wA()) ? this.listFaceGroupTerrainIds(as) : [],
-           cs = Ds.oO ? As.n : As.c;
+           }(ox, Kx.Ij) : null,
+           ax = (hx.Yj ? !(null === (Hx = hx.Yj.terrain) || void 0 === Hx || !Hx.faceGroups) : hx.Qj()) ? this.listFaceGroupTerrainIds(ix) : [],
+           Px = hx.Yj ? jx.m : jx.c;
```

#### 3913. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28252-L28254` → after: `L28805-L28807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28805-L28807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28805-L28807) · [Before (L28252-L28254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28252-L28254)

```diff
-         (Ds.oO ? !(null === (fs = Ds.oO.terrain) || void 0 === fs || !fs.visibilityGraph) : Ds.wA()) && (Gs = this.listVisOccluders(vs, Hs, as), this.visibility = new ns.d(Gs, vs, ((ss, Qs, fs, Ts) => this.settledAirStamp(ss, Qs, fs, Ts)), this.visAirSource()), this.visibility.bu … [truncated]
-         const Cs = Ds.oO ? null : Ds.engine,
-           ks = !!Cs && (null !== (Ts = Cs.DA) && void 0 !== Ts ? Ts : 0) >= 2;
+         (hx.Yj ? !(null === (Ox = hx.Yj.terrain) || void 0 === Ox || !Ox.visibilityGraph) : hx.Qj()) && (zx = this.listVisOccluders(Sx, ox, ix), this.visibility = new Tx.e(zx, Sx, ((xx, Hx, Ox, rx) => this.settledAirStamp(xx, Hx, Ox, rx)), this.visAirSource()), this.visibility.bu … [truncated]
+         const Wx = hx.Yj ? null : hx.engine,
+           Yx = !!Wx && (null !== (rx = Wx.mj) && void 0 !== rx ? rx : 0) >= 2;
```

#### 3914. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28266` → after: `L28819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28819) · [Before (L28266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28266)

```diff
-         this.meshBuilder = new Us.e(this.terrainMatManager, this.babylon, this.BH, ks);
+         this.meshBuilder = new Dx.c(this.terrainMatManager, this.babylon, this.Ro, Yx);
```

#### 3915. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28268-L28270` → after: `L28821-L28823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28821-L28823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28821-L28823) · [Before (L28268-L28270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28268-L28270)

```diff
-           KA: hs,
-           lA: Zs,
-           FA: Ls
+           sj: Fx,
+           nj: ux,
+           lj: dx
```

#### 3916. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28272` → after: `L28825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28825) · [Before (L28272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28272)

```diff
-           BH: this.BH,
+           Ro: this.Ro,
```

#### 3917. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L28278-L28280` → after: `L28831-L28833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R28831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L28831-L28833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L28831-L28833) · [Before (L28278-L28280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L28278-L28280)

```diff
-           matIdToTerrainId: as,
-           hO: Bs,
-           ZO: Os,
+           matIdToTerrainId: ix,
+           vI: Xx,
+           xj: Ix,
```
