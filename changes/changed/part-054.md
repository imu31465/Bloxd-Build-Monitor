# Changed — Bundle Modifications Report (Part 054 / 134)

- **Updated at**: `2026-12-02T03:48 JST`
- **Part**: `54 / 134` (**331** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 053](part-053.md) · [Part 055 →](part-055.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (1zrnn8.1a81ae0c → 31brog.767ccb17 · continued)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (154 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 53. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L187-L215` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L346-L347) · [Before (L187-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L187-L215)

```diff
-       set(ee, Me, Pe) {
-         return this.FPe(ee, Me, Pe)
-       }
-       XMe(ee) {
-         return this.r = this.g = this.b = ee, this
-       }
-       toHexString() {
-         const ee = Math.round(255 * this.r),
-           Me = Math.round(255 * this.g),
-           Pe = Math.round(255 * this.b);
-         return "#" + (0, Ee.ToHex)(ee) + (0, Ee.ToHex)(Me) + (0, Ee.ToHex)(Pe)
-       }
-       fromHexString(ee) {
-         return "#" !== ee.substring(0, 1) || 7 !== ee.length || (this.r = parseInt(ee.substring(1, 3), 16) / 255, this.g = parseInt(ee.substring(3, 5), 16) / 255, this.b = parseInt(ee.substring(5, 7), 16) / 255), this
-       }
-       toHSV() {
- ... (13 more removed lines; see GitHub link above)
+       normalizeFromLength(rr) {
+         return 0 === rr || 1 === rr ? this : this.scaleInPlace(1 / rr)
```

#### 54. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L217-L218` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L349) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L217-L218)

```diff
-       toLinearSpace() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       normalizeToNew() {
```

#### 55. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L220` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L351) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L220)

```diff
-         return this.toLinearSpaceToRef(Me, ee), Me
+         return this.normalizeToRef(rr), rr
```

#### 56. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L222-L223` → after: `L353-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L353-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L353-L355) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L222-L223)

```diff
-       toLinearSpaceToRef(ee) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ee.r = Fe(this.r), ee.g = Fe(this.g), ee.b = Fe(this.b)) : (ee.r = Qe(this.r), ee.g = Qe(this.g), ee.b = Qe(this.b)), this
+       normalizeToRef(rr) {
+         const Lr = this.length();
+         return 0 === Lr || 1 === Lr ? (rr.x = this.x, rr.y = this.y, rr) : this.scaleToRef(1 / Lr, rr)
```

#### 57. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L225-L228` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L357-L358) · [Before (L225-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L225-L228)

```diff
-       toGammaSpace() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Me = new Ke;
-         return this.toGammaSpaceToRef(Me, ee), Me
+       clone() {
+         return new Nr(this.x, this.y)
```

#### 58. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L230-L231` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L360-L361) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L230-L231)

```diff
-       toGammaSpaceToRef(ee) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ee.r = Ue(this.r), ee.g = Ue(this.g), ee.b = Ue(this.b)) : (ee.r = ge(this.r), ee.g = ge(this.g), ee.b = ge(this.b)), this
+       dot(rr) {
+         return this.x * rr.x + this.y * rr.y
```

#### 59. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L233-L246` → after: `L363-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L363-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L363-L377) · [Before (L233-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L233-L246)

```diff
-       static HSVtoRGBToRef(ee, Me, Pe, Be) {
-         const fe = Pe * Me,
-           Ee = ee / 60,
-           Ne = fe * (1 - Math.abs(Ee % 2 - 1));
-         let Qe = 0,
-           Fe = 0,
-           ge = 0;
-         Ee >= 0 && Ee <= 1 ? (Qe = fe, Fe = Ne) : Ee >= 1 && Ee <= 2 ? (Qe = Ne, Fe = fe) : Ee >= 2 && Ee <= 3 ? (Fe = fe, ge = Ne) : Ee >= 3 && Ee <= 4 ? (Fe = Ne, ge = fe) : Ee >= 4 && Ee <= 5 ? (Qe = Ne, ge = fe) : Ee >= 5 && Ee <= 6 && (Qe = fe, ge = Ne);
-         const Ue = Pe - fe;
-         return Be.r = Qe + Ue, Be.g = Fe + Ue, Be.b = ge + Ue, Be
-       }
-       static FromHSV(ee, Me, Pe) {
-         const Be = new Ke(0, 0, 0);
-         return Ke.HSVtoRGBToRef(ee, Me, Pe, Be), Be
+       static Zero() {
+         return new Nr(0, 0)
+       }
+       static One() {
+         return new Nr(1, 1)
+       }
+       static Random() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return new Nr((0, br.RandomRange)(rr, Lr), (0, br.RandomRange)(rr, Lr))
+       }
+       static RandomToRef() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return (arguments.length > 2 ? arguments[2] : void 0).jtr((0, br.RandomRange)(rr, Lr), (0, br.RandomRange)(rr, Lr))
```

#### 60. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L248-L249` → after: `L379-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L379-L380) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L248-L249)

```diff
-       static FromHexString(ee) {
-         return new Ke(0, 0, 0).fromHexString(ee)
+       static get ZeroReadOnly() {
+         return Nr._ZeroReadOnly
```

#### 61. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L253` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L384) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L253)

```diff
-         return new Ke(ee[Me], ee[Me + 1], ee[Me + 2])
+         return new Nr(rr[Lr], rr[Lr + 1])
```

#### 62. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L255-L258` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L386-L387) · [Before (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L255-L258)

```diff
-       static FromArrayToRef(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Pe = arguments.length > 2 ? arguments[2] : void 0;
-         Pe.r = ee[Me], Pe.g = ee[Me + 1], Pe.b = ee[Me + 2]
+       static FromArrayToRef(rr, Lr, tr) {
+         return tr.x = rr[Lr], tr.y = rr[Lr + 1], tr
```

#### 63. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L260-L261` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L389-L390) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L260-L261)

```diff
-       static FromInts(ee, Me, Pe) {
-         return new Ke(ee / 255, Me / 255, Pe / 255)
+       static FromFloatsToRef(rr, Lr, tr) {
+         return tr.jtr(rr, Lr), tr
```

#### 64. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L263-L265` → after: `L392-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L392-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L392-L397) · [Before (L263-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L263-L265)

```diff
-       static Lerp(ee, Me, Pe) {
-         const Be = new Ke(0, 0, 0);
-         return Ke.LerpToRef(ee, Me, Pe, Be), Be
+       static CatmullRom(rr, Lr, tr, pr, sr) {
+         const Kr = sr * sr,
+           Cr = sr * Kr,
+           br = .5 * (2 * Lr.x + (-rr.x + tr.x) * sr + (2 * rr.x - 5 * Lr.x + 4 * tr.x - pr.x) * Kr + (-rr.x + 3 * Lr.x - 3 * tr.x + pr.x) * Cr),
+           kr = .5 * (2 * Lr.y + (-rr.y + tr.y) * sr + (2 * rr.y - 5 * Lr.y + 4 * tr.y - pr.y) * Kr + (-rr.y + 3 * Lr.y - 3 * tr.y + pr.y) * Cr);
+         return new Nr(br, kr)
```

#### 65. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L267-L268` → after: `L399-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L399-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L399-L405) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L267-L268)

```diff
-       static LerpToRef(ee, Me, Pe, Be) {
-         Be.r = ee.r + (Me.r - ee.r) * Pe, Be.g = ee.g + (Me.g - ee.g) * Pe, Be.b = ee.b + (Me.b - ee.b) * Pe
+       static ClampToRef(rr, Lr, tr, pr) {
+         return pr.x = (0, br.Clamp)(rr.x, Lr.x, tr.x), pr.y = (0, br.Clamp)(rr.y, Lr.y, tr.y), pr
+       }
+       static Clamp(rr, Lr, tr) {
+         const pr = (0, br.Clamp)(rr.x, Lr.x, tr.x),
+           sr = (0, br.Clamp)(rr.y, Lr.y, tr.y);
+         return new Nr(pr, sr)
```

#### 66. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L277-L280` → after: `L414-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L414-L416) · [Before (L277-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L277-L280)

```diff
-           ke = ee.r * Qe + Pe.r * Fe + Me.r * ge + Be.r * Ue,
-           ie = ee.g * Qe + Pe.g * Fe + Me.g * ge + Be.g * Ue,
-           de = ee.b * Qe + Pe.b * Fe + Me.b * ge + Be.b * Ue;
-         return new Ke(ke, ie, de)
+           yr = rr.x * br + tr.x * kr + Lr.x * Sr + pr.x * Rr,
+           qr = rr.y * br + tr.y * kr + Lr.y * Sr + pr.y * Rr;
+         return new Nr(yr, qr)
```

#### 67. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L283-L284` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L419) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L283-L284)

```diff
-         const Ee = Ke.Black();
-         return this.Hermite1stDerivativeToRef(ee, Me, Pe, Be, fe, Ee), Ee
+         return this.Hermite1stDerivativeToRef(rr, Lr, tr, pr, sr, new Nr)
```

#### 68. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L288` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L423) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L288)

```diff
-         Ee.r = 6 * (Ne - fe) * ee.r + (3 * Ne - 4 * fe + 1) * Me.r + 6 * (-Ne + fe) * Pe.r + (3 * Ne - 2 * fe) * Be.r, Ee.g = 6 * (Ne - fe) * ee.g + (3 * Ne - 4 * fe + 1) * Me.g + 6 * (-Ne + fe) * Pe.g + (3 * Ne - 2 * fe) * Be.g, Ee.b = 6 * (Ne - fe) * ee.b + (3 * Ne - 4 * fe + 1 … [truncated]
+         return Kr.x = 6 * (Cr - sr) * rr.x + (3 * Cr - 4 * sr + 1) * Lr.x + 6 * (-Cr + sr) * tr.x + (3 * Cr - 2 * sr) * pr.x, Kr.y = 6 * (Cr - sr) * rr.y + (3 * Cr - 4 * sr + 1) * Lr.y + 6 * (-Cr + sr) * tr.y + (3 * Cr - 2 * sr) * pr.y, Kr
```

#### 69. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L290-L291` → after: `L425-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L425-L426) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L290-L291)

```diff
-       static Red() {
-         return new Ke(1, 0, 0)
+       static Lerp(rr, Lr, tr) {
+         return Nr.LerpToRef(rr, Lr, tr, new Nr)
```

#### 70. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L293-L294` → after: `L428-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L428-L429) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L293-L294)

```diff
-       static Green() {
-         return new Ke(0, 1, 0)
+       static LerpToRef(rr, Lr, tr, pr) {
+         return pr.x = rr.x + (Lr.x - rr.x) * tr, pr.y = rr.y + (Lr.y - rr.y) * tr, pr
```

#### 71. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L296-L297` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L431-L432) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L296-L297)

```diff
-       static Blue() {
-         return new Ke(0, 0, 1)
+       static Dot(rr, Lr) {
+         return rr.x * Lr.x + rr.y * Lr.y
```

#### 72. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L299-L300` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L434-L435) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L299-L300)

```diff
-       static Black() {
-         return new Ke(0, 0, 0)
+       static Normalize(rr) {
+         return Nr.NormalizeToRef(rr, new Nr)
```

#### 73. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L302-L303` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L437-L438) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L302-L303)

```diff
-       static get BlackReadOnly() {
-         return Ke._BlackReadOnly
+       static NormalizeToRef(rr, Lr) {
+         return rr.normalizeToRef(Lr), Lr
```

#### 74. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L305-L306` → after: `L440-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L440-L443) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L305-L306)

```diff
-       static White() {
-         return new Ke(1, 1, 1)
+       static Minimize(rr, Lr) {
+         const tr = rr.x < Lr.x ? rr.x : Lr.x,
+           pr = rr.y < Lr.y ? rr.y : Lr.y;
+         return new Nr(tr, pr)
```

#### 75. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L308-L309` → after: `L445-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L445-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L445-L448) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L308-L309)

```diff
-       static Purple() {
-         return new Ke(.5, 0, .5)
+       static Maximize(rr, Lr) {
+         const tr = rr.x > Lr.x ? rr.x : Lr.x,
+           pr = rr.y > Lr.y ? rr.y : Lr.y;
+         return new Nr(tr, pr)
```

#### 76. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L311-L312` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L450-L451) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L311-L312)

```diff
-       static Magenta() {
-         return new Ke(1, 0, 1)
+       static Transform(rr, Lr) {
+         return Nr.TransformToRef(rr, Lr, new Nr)
```

#### 77. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L314-L315` → after: `L453-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L453-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L453-L457) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L314-L315)

```diff
-       static Yellow() {
-         return new Ke(1, 1, 0)
+       static TransformToRef(rr, Lr, tr) {
+         const pr = Lr.m,
+           sr = rr.x * pr[0] + rr.y * pr[4] + pr[12],
+           Kr = rr.x * pr[1] + rr.y * pr[5] + pr[13];
+         return tr.x = sr, tr.y = Kr, tr
```

#### 78. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L317-L318` → after: `L459-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L459-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L459-L464) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L317-L318)

```diff
-       static Gray() {
-         return new Ke(.5, .5, .5)
+       static PointInTriangle(rr, Lr, tr, pr) {
+         const sr = .5 * (-tr.y * pr.x + Lr.y * (-tr.x + pr.x) + Lr.x * (tr.y - pr.y) + tr.x * pr.y),
+           Kr = sr < 0 ? -1 : 1,
+           Cr = (Lr.y * pr.x - Lr.x * pr.y + (pr.y - Lr.y) * rr.x + (Lr.x - pr.x) * rr.y) * Kr,
+           br = (Lr.x * tr.y - Lr.y * tr.x + (Lr.y - tr.y) * rr.x + (tr.x - Lr.x) * rr.y) * Kr;
+         return Cr > 0 && br > 0 && Cr + br < 2 * sr * Kr
```

#### 79. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L320-L321` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L466-L467) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L320-L321)

```diff
-       static Teal() {
-         return new Ke(0, 1, 1)
+       static Distance(rr, Lr) {
+         return Math.sqrt(Nr.DistanceSquared(rr, Lr))
```

#### 80. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L323-L324` → after: `L469-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L469-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L469-L486) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L323-L324)

```diff
-       static Random() {
-         return new Ke(Math.random(), Math.random(), Math.random())
+       static DistanceSquared(rr, Lr) {
+         const tr = rr.x - Lr.x,
+           pr = rr.y - Lr.y;
+         return tr * tr + pr * pr
+       }
+       static Center(rr, Lr) {
+         return Nr.CenterToRef(rr, Lr, new Nr)
+       }
+       static CenterToRef(rr, Lr, tr) {
+         return tr.jtr((rr.x + Lr.x) / 2, (rr.y + Lr.y) / 2)
+       }
+       static DistanceOfPointFromSegment(rr, Lr, tr) {
+         const pr = Nr.DistanceSquared(Lr, tr);
+         if (0 === pr) return Nr.Distance(rr, Lr);
+         const sr = tr.subtract(Lr),
+           Kr = Math.max(0, Math.min(1, Nr.Dot(rr.subtract(Lr), sr) / pr)),
+ ... (2 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L327` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L489) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L327)

```diff
-     Ke._V8PerformanceHack = new Ke(.5, .5, .5), Ke._BlackReadOnly = Ke.Black();
+     Nr._V8PerformanceHack = new Nr(.5, .5), Nr._ZeroReadOnly = Nr.Zero();
```

#### 82. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L332-L334` → after: `L512-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L512-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L512-L516) · [Before (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L332-L334)

```diff
-           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-         this.r = ee, this.g = Me, this.b = Pe, this.a = Be
+           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this._isDirty = !0, this._x = rr, this._y = Lr, this._z = tr
+       }
+       toString() {
+         return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
```

#### 83. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L336-L337` → after: `L518-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L518-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L518-L526) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L336-L337)

```diff
-       GEe() {
-         return [this.r, this.g, this.b, this.a]
+       getClassName() {
+         return "ra"
+       }
+       getHashCode() {
+         let rr = Rr(this._x);
+         return rr = 397 * rr ^ Rr(this._y), rr = 397 * rr ^ Rr(this._z), rr
+       }
+       VKr() {
+         return [this._x, this._y, this._z]
```

#### 84. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L341` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L530) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L341)

```diff
-         return ee[Me] = this.r, ee[Me + 1] = this.g, ee[Me + 2] = this.b, ee[Me + 3] = this.a, this
+         return rr[Lr] = this._x, rr[Lr + 1] = this._y, rr[Lr + 2] = this._z, this
```

#### 85. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L345` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L534) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L345)

```diff
-         return this.r = ee[Me], this.g = ee[Me + 1], this.b = ee[Me + 2], this.a = ee[Me + 3], this
+         return yr.FromArrayToRef(rr, Lr, this), this
```

#### 86. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L347-L348` → after: `L536-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L536-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L536-L543) · [Before (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L347-L348)

```diff
-       equals(ee) {
-         return ee && this.r === ee.r && this.g === ee.g && this.b === ee.b && this.a === ee.a
+       toQuaternion() {
+         return Br.RotationYawPitchRoll(this._y, this._x, this._z)
+       }
+       addInPlace(rr) {
+         return this._x += rr._x, this._y += rr._y, this._z += rr._z, this._isDirty = !0, this
+       }
+       addInPlaceFromFloats(rr, Lr, tr) {
+         return this._x += rr, this._y += Lr, this._z += tr, this._isDirty = !0, this
```

#### 87. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L351` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L546) · [Before (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L351)

```diff
-         return new ke(this.r + ee.r, this.g + ee.g, this.b + ee.b, this.a + ee.a)
+         return new yr(this._x + rr._x, this._y + rr._y, this._z + rr._z)
```

#### 88. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L354-L357` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L549) · [Before (L354-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L354-L357)

```diff
-         return Me.r = this.r + ee.r, Me.g = this.g + ee.g, Me.b = this.b + ee.b, Me.a = this.a + ee.a, Me
-       }
-       addInPlace(ee) {
-         return this.r += ee.r, this.g += ee.g, this.b += ee.b, this.a += ee.a, this
+         return Lr._x = this._x + rr._x, Lr._y = this._y + rr._y, Lr._z = this._z + rr._z, Lr._isDirty = !0, Lr
```

#### 89. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L359-L360` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L551-L552) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L359-L360)

```diff
-       addInPlaceFromFloats(ee, Me, Pe, Be) {
-         return this.r += ee, this.g += Me, this.b += Pe, this.a += Be, this
+       rSr(rr) {
+         return this._x -= rr._x, this._y -= rr._y, this._z -= rr._z, this._isDirty = !0, this
```

#### 90. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L363` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L555) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L363)

```diff
-         return new ke(this.r - ee.r, this.g - ee.g, this.b - ee.b, this.a - ee.a)
+         return new yr(this._x - rr._x, this._y - rr._y, this._z - rr._z)
```

#### 91. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L366` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L558) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L366)

```diff
-         return Me.r = this.r - ee.r, Me.g = this.g - ee.g, Me.b = this.b - ee.b, Me.a = this.a - ee.a, Me
+         return this.subtractFromFloatsToRef(rr._x, rr._y, rr._z, Lr)
```

#### 92. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L368-L369` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L560-L561) · [Before (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L368-L369)

```diff
-       wFe(ee) {
-         return this.r -= ee.r, this.g -= ee.g, this.b -= ee.b, this.a -= ee.a, this
+       subtractFromFloats(rr, Lr, tr) {
+         return new yr(this._x - rr, this._y - Lr, this._z - tr)
```

#### 93. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L371-L372` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L563-L564) · [Before (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L371-L372)

```diff
-       subtractFromFloats(ee, Me, Pe, Be) {
-         return new ke(this.r - ee, this.g - Me, this.b - Pe, this.a - Be)
+       subtractFromFloatsToRef(rr, Lr, tr, pr) {
+         return pr._x = this._x - rr, pr._y = this._y - Lr, pr._z = this._z - tr, pr._isDirty = !0, pr
```

#### 94. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L374-L375` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L566-L567) · [Before (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L374-L375)

```diff
-       subtractFromFloatsToRef(ee, Me, Pe, Be, fe) {
-         return fe.r = this.r - ee, fe.g = this.g - Me, fe.b = this.b - Pe, fe.a = this.a - Be, fe
+       ta() {
+         return new yr(-this._x, -this._y, -this._z)
```

#### 95. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L377-L378` → after: `L569-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L569-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L569-L573) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L377-L378)

```diff
-       scale(ee) {
-         return new ke(this.r * ee, this.g * ee, this.b * ee, this.a * ee)
+       negateInPlace() {
+         return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
+       }
+       negateToRef(rr) {
+         return rr._x = -1 * this._x, rr._y = -1 * this._y, rr._z = -1 * this._z, rr._isDirty = !0, rr
```

#### 96. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L381` → after: `L576-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L576-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L576-L579) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L381)

```diff
-         return this.r *= ee, this.g *= ee, this.b *= ee, this.a *= ee, this
+         return this._x *= rr, this._y *= rr, this._z *= rr, this._isDirty = !0, this
+       }
+       scale(rr) {
+         return new yr(this._x * rr, this._y * rr, this._z * rr)
```

#### 97. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L384` → after: `L582-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L582-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L582-L611) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L384)

```diff
-         return Me.r = this.r * ee, Me.g = this.g * ee, Me.b = this.b * ee, Me.a = this.a * ee, Me
+         return Lr._x = this._x * rr, Lr._y = this._y * rr, Lr._z = this._z * rr, Lr._isDirty = !0, Lr
+       }
+       getNormalToRef(rr) {
+         const Lr = this.length();
+         let tr = Math.acos(this._y / Lr);
+         const pr = Math.atan2(this._z, this._x);
+         tr > Math.PI / 2 ? tr -= Math.PI / 2 : tr += Math.PI / 2;
+         const sr = Lr * Math.sin(tr) * Math.cos(pr),
+           Kr = Lr * Math.cos(tr),
+           Cr = Lr * Math.sin(tr) * Math.sin(pr);
+         return rr.set(sr, Kr, Cr), rr
+       }
+       applyRotationQuaternionToRef(rr, Lr) {
+         const tr = this._x,
+           pr = this._y,
+           sr = this._z,
+ ... (14 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L387` → after: `L614-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L614-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L614-L631) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L387)

```diff
-         return Me.r += this.r * ee, Me.g += this.g * ee, Me.b += this.b * ee, Me.a += this.a * ee, Me
+         return Lr._x += this._x * rr, Lr._y += this._y * rr, Lr._z += this._z * rr, Lr._isDirty = !0, Lr
+       }
+       projectOnPlane(rr, Lr) {
+         return this.projectOnPlaneToRef(rr, Lr, new yr)
+       }
+       projectOnPlaneToRef(rr, Lr, tr) {
+         const pr = rr.normal,
+           sr = rr.d,
+           Kr = er.ra[0];
+         this.subtractToRef(Lr, Kr), Kr.normalize();
+         const Cr = yr.Dot(Kr, pr);
+         if (Math.abs(Cr) < 1e-10) tr.ILr(1 / 0);
+         else {
+           const rr = -(yr.Dot(Lr, pr) + sr) / Cr,
+             br = Kr.scaleInPlace(rr);
+           Lr.addToRef(br, tr)
+ ... (2 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L389-L393` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L633-L634) · [Before (L389-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L389-L393)

```diff
-       clampToRef() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           Pe = arguments.length > 2 ? arguments[2] : void 0;
-         return Pe.r = (0, Ee.Clamp)(this.r, ee, Me), Pe.g = (0, Ee.Clamp)(this.g, ee, Me), Pe.b = (0, Ee.Clamp)(this.b, ee, Me), Pe.a = (0, Ee.Clamp)(this.a, ee, Me), Pe
+       equals(rr) {
+         return rr && this._x === rr._x && this._y === rr._y && this._z === rr._z
```

#### 100. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L395-L396` → after: `L636-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L636-L638) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L395-L396)

```diff
-       multiply(ee) {
-         return new ke(this.r * ee.r, this.g * ee.g, this.b * ee.b, this.a * ee.a)
+       equalsWithEpsilon(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr.b;
+         return rr && (0, br.WithinEpsilon)(this._x, rr._x, Lr) && (0, br.WithinEpsilon)(this._y, rr._y, Lr) && (0, br.WithinEpsilon)(this._z, rr._z, Lr)
```

#### 101. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L398-L399` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L640-L641) · [Before (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L398-L399)

```diff
-       multiplyToRef(ee, Me) {
-         return Me.r = this.r * ee.r, Me.g = this.g * ee.g, Me.b = this.b * ee.b, Me.a = this.a * ee.a, Me
+       FSr(rr, Lr, tr) {
+         return this._x === rr && this._y === Lr && this._z === tr
```

#### 102. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L402` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L644) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L402)

```diff
-         return this.r *= ee.r, this.g *= ee.g, this.b *= ee.b, this.a *= ee.a, this
+         return this._x *= rr._x, this._y *= rr._y, this._z *= rr._z, this._isDirty = !0, this
```

#### 103. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L404-L405` → after: `L646-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L646-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L646-L653) · [Before (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L404-L405)

```diff
-       multiplyByFloats(ee, Me, Pe, Be) {
-         return new ke(this.r * ee, this.g * Me, this.b * Pe, this.a * Be)
+       multiply(rr) {
+         return this.multiplyByFloats(rr._x, rr._y, rr._z)
+       }
+       multiplyToRef(rr, Lr) {
+         return Lr._x = this._x * rr._x, Lr._y = this._y * rr._y, Lr._z = this._z * rr._z, Lr._isDirty = !0, Lr
+       }
+       multiplyByFloats(rr, Lr, tr) {
+         return new yr(this._x * rr, this._y * Lr, this._z * tr)
```

#### 104. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L408` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L656) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L408)

```diff
-         throw new ReferenceError("Can not divide a color")
+         return new yr(this._x / rr._x, this._y / rr._y, this._z / rr._z)
```

#### 105. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L411` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L659) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L411)

```diff
-         throw new ReferenceError("Can not divide a color")
+         return Lr._x = this._x / rr._x, Lr._y = this._y / rr._y, Lr._z = this._z / rr._z, Lr._isDirty = !0, Lr
```

#### 106. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L414` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L662) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L414)

```diff
-         throw new ReferenceError("Can not divide a color")
+         return this._x = this._x / rr._x, this._y = this._y / rr._y, this._z = this._z / rr._z, this._isDirty = !0, this
```

#### 107. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L417` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L665) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L417)

```diff
-         return this.r = Math.min(this.r, ee.r), this.g = Math.min(this.g, ee.g), this.b = Math.min(this.b, ee.b), this.a = Math.min(this.a, ee.a), this
+         return this.minimizeInPlaceFromFloats(rr._x, rr._y, rr._z)
```

#### 108. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L420` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L668) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L420)

```diff
-         return this.r = Math.max(this.r, ee.r), this.g = Math.max(this.g, ee.g), this.b = Math.max(this.b, ee.b), this.a = Math.max(this.a, ee.a), this
+         return this.maximizeInPlaceFromFloats(rr._x, rr._y, rr._z)
```

#### 109. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L422-L423` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L670-L671) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L422-L423)

```diff
-       minimizeInPlaceFromFloats(ee, Me, Pe, Be) {
-         return this.r = Math.min(ee, this.r), this.g = Math.min(Me, this.g), this.b = Math.min(Pe, this.b), this.a = Math.min(Be, this.a), this
+       minimizeInPlaceFromFloats(rr, Lr, tr) {
+         return rr < this._x && (this.x = rr), Lr < this._y && (this.y = Lr), tr < this._z && (this.z = tr), this
```

#### 110. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L425-L426` → after: `L673-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L673-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L673-L686) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L425-L426)

```diff
-       maximizeInPlaceFromFloats(ee, Me, Pe, Be) {
-         return this.r = Math.max(ee, this.r), this.g = Math.max(Me, this.g), this.b = Math.max(Pe, this.b), this.a = Math.max(Be, this.a), this
+       maximizeInPlaceFromFloats(rr, Lr, tr) {
+         return rr > this._x && (this.x = rr), Lr > this._y && (this.y = Lr), tr > this._z && (this.z = tr), this
+       }
+       isNonUniformWithinEpsilon(rr) {
+         const Lr = Math.abs(this._x),
+           tr = Math.abs(this._y);
+         if (!(0, br.WithinEpsilon)(Lr, tr, rr)) return !0;
+         const pr = Math.abs(this._z);
+         return !(0, br.WithinEpsilon)(Lr, pr, rr) || !(0, br.WithinEpsilon)(tr, pr, rr)
+       }
+       get isNonUniform() {
+         const rr = Math.abs(this._x);
+         if (rr !== Math.abs(this._y)) return !0;
+         return rr !== Math.abs(this._z)
```

#### 111. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L429` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L689) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L429)

```diff
-         throw new ReferenceError("Can not floor a color")
+         return rr._x = Math.floor(this._x), rr._y = Math.floor(this._y), rr._z = Math.floor(this._z), rr._isDirty = !0, rr
```

#### 112. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L432` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L692) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L432)

```diff
-         throw new ReferenceError("Can not floor a color")
+         return new yr(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
```

#### 113. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L435` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L695) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L435)

```diff
-         throw new ReferenceError("Can not fract a color")
+         return rr._x = this._x - Math.floor(this._x), rr._y = this._y - Math.floor(this._y), rr._z = this._z - Math.floor(this._z), rr._isDirty = !0, rr
```

#### 114. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L438` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L698) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L438)

```diff
-         throw new ReferenceError("Can not fract a color")
+         return new yr(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
```

#### 115. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L440-L441` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L700-L701) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L440-L441)

```diff
-       ei() {
-         throw new ReferenceError("Can not negate a color")
+       length() {
+         return Math.sqrt(this.lengthSquared())
```

#### 116. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L443-L444` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L703-L704) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L443-L444)

```diff
-       negateInPlace() {
-         throw new ReferenceError("Can not negate a color")
+       lengthSquared() {
+         return this._x * this._x + this._y * this._y + this._z * this._z
```

#### 117. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L446-L447` → after: `L706-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L706-L707) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L446-L447)

```diff
-       negateToRef(ee) {
-         throw new ReferenceError("Can not negate a color")
+       get hasAZeroComponent() {
+         return this._x * this._y * this._z === 0
```

#### 118. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L449-L451` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L709-L710) · [Before (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L449-L451)

```diff
-       equalsWithEpsilon(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe.e;
-         return (0, Ee.WithinEpsilon)(this.r, ee.r, Me) && (0, Ee.WithinEpsilon)(this.g, ee.g, Me) && (0, Ee.WithinEpsilon)(this.b, ee.b, Me) && (0, Ee.WithinEpsilon)(this.a, ee.a, Me)
+       normalize() {
+         return this.normalizeFromLength(this.length())
```

#### 119. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L453-L454` → after: `L712-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L712-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L712-L715) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L453-L454)

```diff
-       Fge(ee, Me, Pe, Be) {
-         return this.r === ee && this.g === Me && this.b === Pe && this.a === Be
+       reorderInPlace(rr) {
+         if ("xyz" === (rr = rr.toLowerCase())) return this;
+         const Lr = er.ra[0].gJ(this);
+         return this.x = Lr[rr[0]], this.y = Lr[rr[1]], this.z = Lr[rr[2]], this
```

#### 120. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L456-L457` → after: `L717-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L717-L718) · [Before (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L456-L457)

```diff
-       toString() {
-         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
+       rotateByQuaternionToRef(rr, Lr) {
+         return rr.toRotationMatrix(er.Matrix[0]), yr.TransformCoordinatesToRef(this, er.Matrix[0], Lr), Lr
```

#### 121. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L459-L460` → after: `L720-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L720-L721) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L459-L460)

```diff
-       getClassName() {
-         return "Color4"
+       rotateByQuaternionAroundPointToRef(rr, Lr, tr) {
+         return this.subtractToRef(Lr, er.ra[0]), er.ra[0].rotateByQuaternionToRef(rr, er.ra[0]), Lr.addToRef(er.ra[0], tr), tr
```

#### 122. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L462-L464` → after: `L723-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L723-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L723-L734) · [Before (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L462-L464)

```diff
-       getHashCode() {
-         let ee = 255 * this.r | 0;
-         return ee = 397 * ee ^ 255 * this.g, ee = 397 * ee ^ 255 * this.b, ee = 397 * ee ^ 255 * this.a, ee
+       cross(rr) {
+         return yr.CrossToRef(this, rr, new yr)
+       }
+       normalizeFromLength(rr) {
+         return 0 === rr || 1 === rr ? this : this.scaleInPlace(1 / rr)
+       }
+       normalizeToNew() {
+         return this.normalizeToRef(new yr)
+       }
+       normalizeToRef(rr) {
+         const Lr = this.length();
+         return 0 === Lr || 1 === Lr ? (rr._x = this._x, rr._y = this._y, rr._z = this._z, rr._isDirty = !0, rr) : this.scaleToRef(1 / Lr, rr)
```

#### 123. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L467` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L737) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L467)

```diff
-         return (new ke).tV(this)
+         return new yr(this._x, this._y, this._z)
```

#### 124. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L470` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L740) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L470)

```diff
-         return this.r = ee.r, this.g = ee.g, this.b = ee.b, this.a = ee.a, this
+         return this.jtr(rr._x, rr._y, rr._z)
```

#### 125. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L472-L473` → after: `L742-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L742-L743) · [Before (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L472-L473)

```diff
-       FPe(ee, Me, Pe, Be) {
-         return this.r = ee, this.g = Me, this.b = Pe, this.a = Be, this
+       jtr(rr, Lr, tr) {
+         return this._x = rr, this._y = Lr, this._z = tr, this._isDirty = !0, this
```

#### 126. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L475-L476` → after: `L745-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L745-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L745-L804) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L475-L476)

```diff
-       set(ee, Me, Pe, Be) {
-         return this.FPe(ee, Me, Pe, Be)
+       set(rr, Lr, tr) {
+         return this.jtr(rr, Lr, tr)
+       }
+       ILr(rr) {
+         return this._x = this._y = this._z = rr, this._isDirty = !0, this
+       }
+       static GetClipFactor(rr, Lr, tr, pr) {
+         const sr = yr.Dot(rr, tr);
+         return (sr - pr) / (sr - yr.Dot(Lr, tr))
+       }
+       static GetAngleBetweenVectors(rr, Lr, tr) {
+         const pr = rr.normalizeToRef(er.ra[1]),
+           sr = Lr.normalizeToRef(er.ra[2]);
+         let Kr = yr.Dot(pr, sr);
+         Kr = (0, br.Clamp)(Kr, -1, 1);
+         const Cr = Math.acos(Kr),
+ ... (44 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L478-L479` → after: `L806-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L806-L808) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L478-L479)

```diff
-       XMe(ee) {
-         return this.r = this.g = this.b = this.a = ee, this
+       static FromArray(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return new yr(rr[Lr], rr[Lr + 1], rr[Lr + 2])
```

#### 128. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L481-L488` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L810-L811) · [Before (L481-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L481-L488)

```diff
-       toHexString() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Me = Math.round(255 * this.r),
-           Pe = Math.round(255 * this.g),
-           Be = Math.round(255 * this.b);
-         if (ee) return "#" + (0, Ee.ToHex)(Me) + (0, Ee.ToHex)(Pe) + (0, Ee.ToHex)(Be);
-         const fe = Math.round(255 * this.a);
-         return "#" + (0, Ee.ToHex)(Me) + (0, Ee.ToHex)(Pe) + (0, Ee.ToHex)(Be) + (0, Ee.ToHex)(fe)
+       static FromFloatArray(rr, Lr) {
+         return yr.FromArray(rr, Lr)
```

#### 129. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L490-L491` → after: `L813-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L813-L814) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L490-L491)

```diff
-       fromHexString(ee) {
-         return "#" !== ee.substring(0, 1) || 9 !== ee.length && 7 !== ee.length || (this.r = parseInt(ee.substring(1, 3), 16) / 255, this.g = parseInt(ee.substring(3, 5), 16) / 255, this.b = parseInt(ee.substring(5, 7), 16) / 255, 9 === ee.length && (this.a = parseInt(ee.substrin … [truncated]
+       static FromArrayToRef(rr, Lr, tr) {
+         return tr._x = rr[Lr], tr._y = rr[Lr + 1], tr._z = rr[Lr + 2], tr._isDirty = !0, tr
```

#### 130. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L493-L496` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L816-L817) · [Before (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L493-L496)

```diff
-       toLinearSpace() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Me = new ke;
-         return this.toLinearSpaceToRef(Me, ee), Me
+       static FromFloatArrayToRef(rr, Lr, tr) {
+         return yr.FromArrayToRef(rr, Lr, tr)
```

#### 131. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L498-L499` → after: `L819-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L819-L820) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L498-L499)

```diff
-       toLinearSpaceToRef(ee) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ee.r = Fe(this.r), ee.g = Fe(this.g), ee.b = Fe(this.b)) : (ee.r = Qe(this.r), ee.g = Qe(this.g), ee.b = Qe(this.b)), ee.a = this.a, this
+       static FromFloatsToRef(rr, Lr, tr, pr) {
+         return pr.jtr(rr, Lr, tr), pr
```

#### 132. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L501-L504` → after: `L822-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L822-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L822-L826) · [Before (L501-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L501-L504)

```diff
-       toGammaSpace() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Me = new ke;
-         return this.toGammaSpaceToRef(Me, ee), Me
+       static Zero() {
+         return new yr(0, 0, 0)
+       }
+       static One() {
+         return new yr(1, 1, 1)
```

#### 133. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L506-L507` → after: `L828-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L828-L829) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L506-L507)

```diff
-       toGammaSpaceToRef(ee) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ee.r = Ue(this.r), ee.g = Ue(this.g), ee.b = Ue(this.b)) : (ee.r = ge(this.r), ee.g = ge(this.g), ee.b = ge(this.b)), ee.a = this.a, this
+       static Up() {
+         return new yr(0, 1, 0)
```

#### 134. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L509-L510` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L831-L832) · [Before (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L509-L510)

```diff
-       static FromHexString(ee) {
-         return "#" !== ee.substring(0, 1) || 9 !== ee.length && 7 !== ee.length ? new ke(0, 0, 0, 0) : new ke(0, 0, 0, 1).fromHexString(ee)
+       static get UpReadOnly() {
+         return yr._UpReadOnly
```

#### 135. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L512-L513` → after: `L834-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L834-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L834-L835) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L512-L513)

```diff
-       static Lerp(ee, Me, Pe) {
-         return ke.LerpToRef(ee, Me, Pe, new ke)
+       static get DownReadOnly() {
+         return yr._DownReadOnly
```

#### 136. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L515-L516` → after: `L837-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L837-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L837-L933) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L515-L516)

```diff
-       static LerpToRef(ee, Me, Pe, Be) {
-         return Be.r = ee.r + (Me.r - ee.r) * Pe, Be.g = ee.g + (Me.g - ee.g) * Pe, Be.b = ee.b + (Me.b - ee.b) * Pe, Be.a = ee.a + (Me.a - ee.a) * Pe, Be
+       static get RightReadOnly() {
+         return yr._RightReadOnly
+       }
+       static get LeftReadOnly() {
+         return yr._LeftReadOnly
+       }
+       static get LeftHandedForwardReadOnly() {
+         return yr._LeftHandedForwardReadOnly
+       }
+       static get RightHandedForwardReadOnly() {
+         return yr._RightHandedForwardReadOnly
+       }
+       static get LeftHandedBackwardReadOnly() {
+         return yr._LeftHandedBackwardReadOnly
+       }
+       static get RightHandedBackwardReadOnly() {
+ ... (81 more added lines; see GitHub link above)
```

#### 137. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L525-L529` → after: `L942-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L942-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L942-L945) · [Before (L525-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L525-L529)

```diff
-           Ke = ee.r * Qe + Pe.r * Fe + Me.r * ge + Be.r * Ue,
-           ie = ee.g * Qe + Pe.g * Fe + Me.g * ge + Be.g * Ue,
-           de = ee.b * Qe + Pe.b * Fe + Me.b * ge + Be.b * Ue,
-           me = ee.a * Qe + Pe.a * Fe + Me.a * ge + Be.a * Ue;
-         return new ke(Ke, ie, de, me)
+           Nr = rr._x * br + tr._x * kr + Lr._x * Sr + pr._x * Rr,
+           qr = rr._y * br + tr._y * kr + Lr._y * Sr + pr._y * Rr,
+           Br = rr._z * br + tr._z * kr + Lr._z * Sr + pr._z * Rr;
+         return new yr(Nr, qr, Br)
```

#### 138. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L537` → after: `L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L953) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L537)

```diff
-         Ee.r = 6 * (Ne - fe) * ee.r + (3 * Ne - 4 * fe + 1) * Me.r + 6 * (-Ne + fe) * Pe.r + (3 * Ne - 2 * fe) * Be.r, Ee.g = 6 * (Ne - fe) * ee.g + (3 * Ne - 4 * fe + 1) * Me.g + 6 * (-Ne + fe) * Pe.g + (3 * Ne - 2 * fe) * Be.g, Ee.b = 6 * (Ne - fe) * ee.b + (3 * Ne - 4 * fe + 1 … [truncated]
+         return Kr._x = 6 * (Cr - sr) * rr._x + (3 * Cr - 4 * sr + 1) * Lr._x + 6 * (-Cr + sr) * tr._x + (3 * Cr - 2 * sr) * pr._x, Kr._y = 6 * (Cr - sr) * rr._y + (3 * Cr - 4 * sr + 1) * Lr._y + 6 * (-Cr + sr) * tr._y + (3 * Cr - 2 * sr) * pr._y, Kr._z = 6 * (Cr - sr) * rr._z + ( … [truncated]
```

#### 139. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L539-L541` → after: `L955-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L955-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L955-L957) · [Before (L539-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L539-L541)

```diff
-       static FromColor3(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         return new ke(ee.r, ee.g, ee.b, Me)
+       static Lerp(rr, Lr, tr) {
+         const pr = new yr(0, 0, 0);
+         return yr.LerpToRef(rr, Lr, tr, pr), pr
```

#### 140. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L543-L545` → after: `L959-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L959-L960) · [Before (L543-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L543-L545)

```diff
-       static FromArray(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return new ke(ee[Me], ee[Me + 1], ee[Me + 2], ee[Me + 3])
+       static LerpToRef(rr, Lr, tr, pr) {
+         return pr._x = rr._x + (Lr._x - rr._x) * tr, pr._y = rr._y + (Lr._y - rr._y) * tr, pr._z = rr._z + (Lr._z - rr._z) * tr, pr._isDirty = !0, pr
```

#### 141. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L547-L548` → after: `L962-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L962-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L962-L1333) · [Before (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L547-L548)

```diff
-       static FromArrayToRef(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+       static Dot(rr, Lr) {
+         return rr._x * Lr._x + rr._y * Lr._y + rr._z * Lr._z
+       }
+       dot(rr) {
+         return this._x * rr._x + this._y * rr._y + this._z * rr._z
+       }
+       static Cross(rr, Lr) {
+         const tr = new yr;
+         return yr.CrossToRef(rr, Lr, tr), tr
+       }
+       static CrossToRef(rr, Lr, tr) {
+         const pr = rr._y * Lr._z - rr._z * Lr._y,
+           sr = rr._z * Lr._x - rr._x * Lr._z,
+           Kr = rr._x * Lr._y - rr._y * Lr._x;
+         return tr.jtr(pr, sr, Kr), tr
+       }
+ ... (356 more added lines; see GitHub link above)
```

#### 142. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L550` → after: `L1335-L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L1335-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L1335-L2166) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L550)

```diff
-         Pe.r = ee[Me], Pe.g = ee[Me + 1], Pe.b = ee[Me + 2], Pe.a = ee[Me + 3]
+         return tr.x = (0, br.RandomRange)(rr, Lr), tr.y = (0, br.RandomRange)(rr, Lr), tr.z = (0, br.RandomRange)(rr, Lr), tr.w = (0, br.RandomRange)(rr, Lr), tr
+       }
+       static Clamp(rr, Lr, tr) {
+         return qr.ClampToRef(rr, Lr, tr, new qr)
+       }
+       static ClampToRef(rr, Lr, tr, pr) {
+         return pr.x = (0, br.Clamp)(rr.x, Lr.x, tr.x), pr.y = (0, br.Clamp)(rr.y, Lr.y, tr.y), pr.z = (0, br.Clamp)(rr.z, Lr.z, tr.z), pr.w = (0, br.Clamp)(rr.w, Lr.w, tr.w), pr
+       }
+       static CheckExtends(rr, Lr, tr) {
+         Lr.minimizeInPlace(rr), tr.maximizeInPlace(rr)
+       }
+       static get ZeroReadOnly() {
+         return qr._ZeroReadOnly
+       }
+       static Normalize(rr) {
+         return qr.NormalizeToRef(rr, new qr)
+ ... (816 more added lines; see GitHub link above)
```

#### 143. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L552-L553` → after: `L2168-L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2168-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L2168-L2169) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L552-L553)

```diff
-       static FromInts(ee, Me, Pe, Be) {
-         return new ke(ee / 255, Me / 255, Pe / 255, Be / 255)
+       ta() {
+         return this.negateToRef(new ar)
```

#### 144. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L555-L562` → after: `L2171-L2264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2171-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L2171-L2264) · [Before (L555-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L555-L562)

```diff
-       static CheckColors4(ee, Me) {
-         if (ee.length === 3 * Me) {
-           const Me = [];
-           for (let Pe = 0; Pe < ee.length; Pe += 3) {
-             const Be = Pe / 3 * 4;
-             Me[Be] = ee[Pe], Me[Be + 1] = ee[Pe + 1], Me[Be + 2] = ee[Pe + 2], Me[Be + 3] = 1
-           }
-           return Me
+       negateInPlace() {
+         const rr = this._m;
+         for (let Lr = 0; Lr < 16; Lr++) rr[Lr] = -rr[Lr];
+         return this.markAsUpdated(), this
+       }
+       negateToRef(rr) {
+         const Lr = this._m,
+           tr = rr._m;
+         for (let pr = 0; pr < 16; pr++) tr[pr] = -Lr[pr];
+         return rr.markAsUpdated(), rr
+       }
+       equals(rr) {
+         const Lr = rr;
+         if (!Lr) return !1;
+         if ((this._isIdentity || Lr._isIdentity) && !this._isIdentityDirty && !Lr._isIdentityDirty) return this._isIdentity && Lr._isIdentity;
+         const tr = this.m,
+ ... (78 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L567` → after: `L2736-L2738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2736-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L2736-L2738) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L567)

```diff
-     ke._V8PerformanceHack = new ke(.5, .5, .5, .5);
+     ar._IdentityReadOnly = ar.Identity();
+     class er {}
+     er.ra = (0, sr.e)(11, yr.Zero), er.Matrix = (0, sr.e)(2, ar.Identity), er.Quaternion = (0, sr.e)(3, Br.Zero);
```

#### 146. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L569` → after: `L2740-L2741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2740-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L2740-L2741) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L569)

```diff
-     ie.Color3 = (0, Be.c)(3, Ke.Black), ie.Color4 = (0, Be.c)(3, (() => new ke(0, 0, 0, 0)));
+     Zr.Vector2 = (0, sr.e)(3, Nr.Zero), Zr.ra = (0, sr.e)(13, yr.Zero), Zr.Vector4 = (0, sr.e)(3, qr.Zero), Zr.Quaternion = (0, sr.e)(3, Br.Zero), Zr.Matrix = (0, sr.e)(8, ar.Identity);
+     const vr = ar.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
```

#### 147. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L587` → after: `L2766-L2780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2766-L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L2766-L2780) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L587)

```diff
-       }), (0, Ne.h)("BABYLON.Color3", Ke), (0, Ne.h)("BABYLON.Color4", ke))
+       }), Object.defineProperties(Br.prototype, {
+         dimension: {
+           value: [4]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(ar.prototype, {
+         dimension: {
+           value: [4, 4]
+         },
+         rank: {
+           value: 2
+         }
+       }), (0, Sr.h)("BABYLON.Vector2", Nr), (0, Sr.h)("BABYLON.Vector3", yr), (0, Sr.h)("BABYLON.Vector4", qr), (0, Sr.h)("BABYLON.Matrix", ar))
```

#### 148. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L590` → after: `L2783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L2783) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L590)

```diff
-   39558: (ee, Me, Pe) => {
+   39312: (rr, Lr, tr) => {
```

#### 149. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L592-L594` → after: `L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L2785) · [Before (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L592-L594)

```diff
-       e: () => Ee,
-       g: () => Be,
-       i: () => fe
+       c: () => Cr
```

#### 150. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L596-L754` → after: `L2787-L2800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2787-L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L2787-L2800) · [Before (L596-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L596-L754)

```diff
-     const Be = 1 / 2.2,
-       fe = 2.2;
-     Math.sqrt(5);
-     let Ee = .001
-   },
-   39582: (ee, Me, Pe) => {
-     function Be(ee) {
-       return parseInt(ee.toString().replace(/\W/g, ""))
-     }
- 
-     function fe(ee, Me) {
-       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(ee - Me) <= Pe
-     }
- 
-     function Ee(ee, Me, Pe) {
- ... (143 more removed lines; see GitHub link above)
+     const pr = "undefined" !== typeof WeakRef;
+     class sr {
+       constructor(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           tr = arguments.length > 2 ? arguments[2] : void 0,
+           pr = arguments.length > 3 ? arguments[3] : void 0;
+         this.initialize(rr, Lr, tr, pr)
+       }
+       initialize(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           tr = arguments.length > 2 ? arguments[2] : void 0,
+           pr = arguments.length > 3 ? arguments[3] : void 0;
+         return this.mask = rr, this.skipNextObservers = Lr, this.target = tr, this.currentTarget = pr, this
+       }
```

#### 151. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L756-L758` → after: `L2802-L2810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2802-L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L2802-L2810) · [Before (L756-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L756-L758)

```diff
- 
-     function fe(ee, Me) {
-       return Be(ee, Me)
+     class Kr {
+       constructor(rr, Lr) {
+         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         this.callback = rr, this.mask = Lr, this.scope = tr, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
+       }
+       remove() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this._remove && this._remove(rr)
+       }
```

#### 152. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L760-L774` → after: `L2812-L2836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2812-L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L2812-L2836) · [Before (L760-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L760-L774)

```diff
-     Pe.d(Me, {
-       c: () => Be,
-       d: () => fe,
-       f: () => Ne
-     });
-     const Ee = ["push", "splice", "pop", "shift", "unshift"];
- 
-     function Ne(ee, Me) {
-       const Pe = Ee.map((Pe => function(ee, Me, Pe) {
-         const Be = ee[Me];
-         if ("function" !== typeof Be) return null;
-         const fe = function() {
-           const Be = ee.length,
-             Ee = fe.previous.apply(ee, arguments);
-           return Pe(Me, Be), Ee
+     class Cr {
+       static FromPromise(rr, Lr) {
+         const tr = new Cr;
+         return rr.then((rr => {
+           tr.notifyObservers(rr)
+         })).catch((rr => {
+           if (!Lr) throw rr;
+           Lr.notifyObservers(rr)
+         })), tr
+       }
+       get observers() {
+         return this._observers
+       }
+       constructor(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this.notifyIfTriggered = Lr, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new sr(0), rr && (this._onObserverAdded = rr)
+ ... (9 more added lines; see GitHub link above)
```

#### 153. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L776-L780` → after: `L2838-L2855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2838-L2855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L2838-L2855) · [Before (L776-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L776-L780)

```diff
-         return Be.next = fe, fe.previous = Be, ee[Me] = fe, () => {
-           const Pe = fe.previous;
-           if (!Pe) return;
-           const Be = fe.next;
-           Be ? (Pe.next = Be, Be.previous = Pe) : (Pe.next = void 0, ee[Me] = Pe), fe.next = void 0, fe.previous = void 0
+         return sr._remove = function() {
+           let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           const Lr = Cr.deref();
+           Lr && (rr ? Lr.remove(sr) : Lr._remove(sr))
+         }, sr
+       }
+       addOnce(rr) {
+         return this.add(rr, void 0, void 0, void 0, !0)
+       }
+       remove(rr) {
+         if (!rr) return !1;
+         rr._remove = null;
+         return -1 !== this._observers.indexOf(rr) && (this._deferUnregister(rr), !0)
+       }
+       removeCallback(rr, Lr) {
+         for (let tr = 0; tr < this._observers.length; tr++) {
+ ... (2 more added lines; see GitHub link above)
```

#### 154. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L782-L784` → after: `L2857-L2915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2857-L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/278.js#L2857-L2915) · [Before (L782-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/278.js#L782-L784)

```diff
-       }(ee, Pe, Me)));
-       return () => {
-         for (const ee of Pe) ee?.()
+         return !1
+       }
+       _deferUnregister(rr) {
+         rr._willBeUnregistered || (this._numObserversMarkedAsDeleted++, rr.unregisterOnNextCall = !1, rr._willBeUnregistered = !0, setTimeout((() => {
+           this._remove(rr)
+         }), 0))
+       }
+       _remove(rr) {
+         let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (!rr) return !1;
+         const tr = this._observers.indexOf(rr);
+         return -1 !== tr && (Lr && this._numObserversMarkedAsDeleted--, this._observers.splice(tr, 1), !0)
+       }
+       makeObserverTopPriority(rr) {
+         this._remove(rr, !1), this._observers.unshift(rr)
+       }
+ ... (43 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/279.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/279.js#L4)

```diff
-   39574: (ee, Me, Pe) => {
+   39406: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/279.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/279.js#L6)

```diff
-       c: () => fe
+       d: () => Nr,
+       f: () => yr,
+       j: () => ar,
+       k: () => qr
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L8` → after: `L11-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L11-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/279.js#L11-L30) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/279.js#L8)

```diff
-     var Be = Pe(39579);
+     var pr = tr(39296),
+       sr = tr(39287),
+       Kr = tr(39319),
+       Cr = tr(39332);
+ 
+     function br(rr) {
+       return Math.pow(rr, sr.f)
+     }
+ 
+     function kr(rr) {
+       return rr <= .04045 ? .0773993808 * rr : Math.pow(.947867299 * (rr + .055), 2.4)
+     }
+ 
+     function Sr(rr) {
+       return Math.pow(rr, sr.d)
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L10-L17` → after: `L32-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L32-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/279.js#L32-L588) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/279.js#L10-L17)

```diff
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     fe.Instances = [], fe.OnEnginesDisposedObservable = new Be.d, fe._LastCreatedScene = null, fe.UseFallbackTexture = !0, fe.FallbackTexture = ""
+       constructor() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.r = rr, this.g = Lr, this.b = tr
+       }
+       toString() {
+         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
+       }
+       getClassName() {
+         return "Color3"
+       }
+       getHashCode() {
+         let rr = 255 * this.r | 0;
+         return rr = 397 * rr ^ 255 * this.g, rr = 397 * rr ^ 255 * this.b, rr
+       }
+ ... (541 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L19` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/279.js#L590) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/279.js#L19)

```diff
-   41285: (ee, Me, Pe) => {
+   39287: (rr, Lr, tr) => {
```

#### 6. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L21` → after: `L592-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/279.js#L592-L594) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/279.js#L21)

```diff
-       c: () => Ee
+       b: () => Kr,
+       d: () => pr,
+       f: () => sr
```

#### 7. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L23-L60` → after: `L596-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L596-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/279.js#L596-L599) · [Before (L23-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/279.js#L23-L60)

```diff
-     var Be = Pe(41287);
-     const fe = (ee, Me, Pe) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : Pe && "object" === typeof ee ? {
-       ...ee
-     } : null : ee.clone(Me) : null;
-     class Ee {
-       static DeepCopy(ee, Me, Pe, Ee) {
-         let Ne = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const Qe = function(ee) {
-           const Me = [];
-           do {
-             const Pe = Object.getOwnPropertyNames(ee);
-             for (const ee of Pe) - 1 === Me.indexOf(ee) && Me.push(ee)
-           } while (ee = Object.getPrototypeOf(ee));
-           return Me
-         }(ee);
-         for (const ge of Qe) {
- ... (22 more removed lines; see GitHub link above)
+     const pr = 1 / 2.2,
+       sr = 2.2;
+     Math.sqrt(5);
+     let Kr = .001
```

#### 8. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L62-L70` → after: `L601-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L601-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/279.js#L601-L747) · [Before (L62-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/279.js#L62-L70)

```diff
-   40391: (ee, Me, Pe) => {
-     function Be() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
-         const Me = 16 * Math.random() | 0;
-         return ("x" === ee ? Me : 3 & Me | 8).toString(16)
-       }))
-     }
-     Pe.d(Me, {
-       e: () => Be
+   39319: (rr, Lr, tr) => {
+     function pr(rr) {
+       return parseInt(rr.toString().replace(/\W/g, ""))
+     }
+ 
+     function sr(rr, Lr) {
+       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(rr - Lr) <= tr
+     }
+ 
+     function Kr(rr, Lr, tr) {
+       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return rr < Lr - pr || rr > tr + pr
+     }
+ 
+     function Cr(rr, Lr) {
+ ... (131 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L73` → after: `L750-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L750-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/279.js#L750-L759) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/279.js#L73)

```diff
-   41287: (ee, Me, Pe) => {
+   39296: (rr, Lr, tr) => {
+     function pr(rr, Lr) {
+       const tr = [];
+       for (let pr = 0; pr < rr; ++pr) tr.push(Lr());
+       return tr
+     }
+ 
+     function sr(rr, Lr) {
+       return pr(rr, Lr)
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L75` → after: `L761-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L761-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/279.js#L761-L763) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/279.js#L75)

```diff
-       d: () => Be
+       d: () => pr,
+       e: () => sr,
+       i: () => Cr
```

#### 11. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L77-L142` → after: `L765-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L765-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/279.js#L765-L786) · [Before (L77-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/279.js#L77-L142)

```diff
-     class Be {
-       static _CheckLimit(ee, Me) {
-         let Pe = Be._LogLimitOutputs[ee];
-         return Pe ? Pe.current++ : (Pe = {
-           limit: Me,
-           current: 1
-         }, Be._LogLimitOutputs[ee] = Pe), Pe.current <= Pe.limit
-       }
-       static _GenerateLimitMessage(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const Pe = Be._LogLimitOutputs[ee];
-         if (!Pe || !Be.MessageLimitReached) return;
-         const fe = this._Levels[Me];
-         Pe.current === Pe.limit && Be[fe.name](Be.MessageLimitReached.replace(/%LIMIT%/g, "" + Pe.limit).replace(/%TYPE%/g, fe.name ?? ""))
-       }
-       static _AddLogEntry(ee) {
- ... (50 more removed lines; see GitHub link above)
+     const Kr = ["push", "splice", "pop", "shift", "unshift"];
+ 
+     function Cr(rr, Lr) {
+       const tr = Kr.map((tr => function(rr, Lr, tr) {
+         const pr = rr[Lr];
+         if ("function" !== typeof pr) return null;
+         const sr = function() {
+           const pr = rr.length,
+             Kr = sr.previous.apply(rr, arguments);
+           return tr(Lr, pr), Kr
+         };
+         return pr.next = sr, sr.previous = pr, rr[Lr] = sr, () => {
+           const tr = sr.previous;
+           if (!tr) return;
+           const pr = sr.next;
+           pr ? (tr.next = pr, pr.previous = tr) : (tr.next = void 0, rr[Lr] = tr), sr.next = void 0, sr.previous = void 0
+ ... (6 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L144` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/279.js#L788) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/279.js#L144)

```diff
-   39579: (ee, Me, Pe) => {
+   39332: (rr, Lr, tr) => {
```

#### 13. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L146-L292` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/279.js#L790) · [Before (L146-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/279.js#L146-L292)

```diff
-       d: () => Ne
-     });
-     const Be = "undefined" !== typeof WeakRef;
-     class fe {
-       constructor(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Pe = arguments.length > 2 ? arguments[2] : void 0,
-           Be = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(ee, Me, Pe, Be)
-       }
-       initialize(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Pe = arguments.length > 2 ? arguments[2] : void 0,
-           Be = arguments.length > 3 ? arguments[3] : void 0;
-         return this.mask = ee, this.skipNextObservers = Me, this.target = Pe, this.currentTarget = Be, this
-       }
- ... (131 more removed lines; see GitHub link above)
+       d: () => Kr,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4` → after: `L4-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/280.js#L4-L290) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/280.js#L4)

```diff
-   39623: (ee, Me, Pe) => {
+   39303: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       c: () => sr
+     });
+     var pr = tr(39312);
+     class sr {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     sr.Instances = [], sr.OnEnginesDisposedObservable = new pr.c, sr._LastCreatedScene = null, sr.UseFallbackTexture = !0, sr.FallbackTexture = ""
+   },
+   41024: (rr, Lr, tr) => {
+ ... (271 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L7-L65` → after: `L293-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L293-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/280.js#L293-L295) · [Before (L7-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/280.js#L7-L65)

```diff
-       f: () => Ne,
-       g: () => fe
-     });
-     const Be = 1024,
-       fe = 16,
-       Ee = 36e4;
-     class Ne {
-       constructor(ee) {
-         this.boneCount = ee, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * ee), this.position = new Float64Array(3 * ee), this.scale = new Float64Array(3 * ee).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let ee = 0; ee < this.boneCount; ee++)
-           if (0 !== this.touched[ee])
-             for (let Me = 3 * ee; Me < 3 * ee + 3; Me++) {
-               const ee = this.rotation[Me],
-                 Pe = this.position[Me],
- ... (43 more removed lines; see GitHub link above)
+       h: () => sr
+     });
+     const pr = {};
```

#### 3. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L68-L80` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/280.js#L298-L299) · [Before (L68-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/280.js#L68-L80)

```diff
-       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(ee) ? Pe : Math.min(Me, Math.max(-Me, ee))
-     }
-   },
-   39621: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => Fe,
-       h: () => Qe
-     });
-     var Be = Pe(39608),
-       fe = Pe(349),
-       Ee = Pe(2239),
-       Ne = Pe(39623);
+       pr[rr] = Lr
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L83-L390` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/280.js#L302-L303) · [Before (L83-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/280.js#L83-L390)

```diff
-       if ("cE" in ee) return ve.createAnimationScript(ee);
-       return new Ue(ee).createAnimationScript()
-     }
- 
-     function Fe(ee, Me, Pe, fe) {
-       const Ee = ee.cE <= 0 ? 1 : Me + Pe * Math.max(0, fe) / ee.cE;
-       return ee.jE === Be.l.LoopOnLastFrame ? Ee % 1 : ee.jE === Be.l.NoLoop && Ee >= 1 ? null : Math.min(1, Ee)
-     }
-     class ge {
-       createAnimationScript(ee) {
-         const {
-           cE: Me,
-           loop: Pe,
-           sE: Be
-         } = ee;
-         return {
- ... (292 more removed lines; see GitHub link above)
+       return pr[rr]
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/281.js#L4)

```diff
-   39666: (ee, Me, Pe) => {
+   39360: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/281.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/281.js#L6-L7)

```diff
-       Color3: () => Be.b,
-       d: () => Be.c
+       c: () => br,
+       g: () => Cr,
+       j: () => sr
```

#### 3. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L9-L10` → after: `L10-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L10-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/281.js#L10-L390) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/281.js#L9-L10)

```diff
-     var Be = Pe(39674);
-     (0, Be.e)()
+     const pr = 1024,
+       sr = 16,
+       Kr = 36e4;
+     class Cr {
+       constructor(rr) {
+         this.boneCount = rr, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * rr), this.position = new Float64Array(3 * rr), this.scale = new Float64Array(3 * rr).fill(1), this.touched = new Uint8Arra … [truncated]
+       }
+       clampToLimits() {
+         for (let rr = 0; rr < this.boneCount; rr++)
+           if (0 !== this.touched[rr])
+             for (let Lr = 3 * rr; Lr < 3 * rr + 3; Lr++) {
+               const rr = this.rotation[Lr],
+                 tr = this.position[Lr],
+                 Cr = this.scale[Lr];
+               rr >= -36e4 && rr <= Kr || (this.rotation[Lr] = kr(rr, Kr)), tr >= -1024 && tr <= pr || (this.position[Lr] = kr(tr, pr)), Cr >= -sr && Cr <= sr || (this.scale[Lr] = kr(Cr, sr, 1))
+             }
+ ... (365 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/282.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/282.js#L4-L7)

```diff
-   66014: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       DEVTOOLS_SHADERS: () => Ee,
-       registerDevtoolsShader: () => Ne
+   39402: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       Color3: () => pr.d,
+       d: () => pr.f
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9-L280` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/282.js#L9-L10) · [Before (L9-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/282.js#L9-L280)

```diff
-     var Be = Pe(42872),
-       fe = Pe(39686);
-     const Ee = {
-       devtoolsNormal: function(ee) {
-         return {
-           vertex: `\n\t\t\t${(0,fe.e)(ee,"position","vec3")}\n\t\t\t${(0,fe.e)(ee,"normal","vec3")}\n\t\t\t${(0,fe.xb)(ee,"worldViewProjection","mat4")}\n\t\t\t${(0,fe.xb)(ee,"world","mat4")}\n\t\t\t${(0,fe.Ab)(ee,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,fe.Eb)(ee,`\n\t\t\t\t${ … [truncated]
-           fragment: `\n\t\t\t${(0,fe.Ab)(ee,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,fe.P)(ee,`\n\t\t\t\t\n\t\t\t\t${(0,fe.A)(ee,"vec3","normalColor",`abs(${(0,fe.S)(ee,"vNormal")})`)}\n\t\t\t\t${(0,fe.J)(ee)} = ${(0,fe.m)(ee,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
-         }
-       },
-       devtoolsWhite: function(ee) {
-         return {
-           vertex: `\n\t\t\t${(0,fe.e)(ee,"position","vec3")}\n\t\t\t${(0,fe.xb)(ee,"worldViewProjection","mat4")}\n\n\t\t\t${(0,fe.Eb)(ee,`\n\t\t\t\t${(0,fe.l)(ee)} = ${(0,fe.yb)(ee,"worldViewProjection")} * ${(0,fe.m)(ee,"vec4",(0,fe.Ib)(ee,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
-           fragment: `\n\t\t\t${(0,fe.P)(ee,`\n\t\t\t\t${(0,fe.J)(ee)} = ${(0,fe.m)(ee,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
-         }
-       },
-       devtoolsDepth: function(ee) {
- ... (256 more removed lines; see GitHub link above)
+     var pr = tr(39406);
+     (0, pr.j)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/283.js#L4-L40) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/283.js#L4)

```diff
-   43867: (ee, Me, Pe) => {
+   65515: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       DEVTOOLS_SHADERS: () => Kr,
+       registerDevtoolsShader: () => Cr
+     });
+     var pr = tr(42634),
+       sr = tr(39423);
+     const Kr = {
+       devtoolsNormal: function(rr) {
+         return {
+           vertex: `\n\t\t\t${(0,sr.h)(rr,"position","vec3")}\n\t\t\t${(0,sr.h)(rr,"normal","vec3")}\n\t\t\t${(0,sr.Ab)(rr,"worldViewProjection","mat4")}\n\t\t\t${(0,sr.Ab)(rr,"world","mat4")}\n\t\t\t${(0,sr.Db)(rr,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,sr.Gb)(rr,`\n\t\t\t\t${ … [truncated]
+           fragment: `\n\t\t\t${(0,sr.Db)(rr,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,sr.O)(rr,`\n\t\t\t\t\n\t\t\t\t${(0,sr.z)(rr,"vec3","normalColor",`abs(${(0,sr.S)(rr,"vNormal")})`)}\n\t\t\t\t${(0,sr.I)(rr)} = ${(0,sr.p)(rr,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsWhite: function(rr) {
+         return {
+ ... (21 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L6` → after: `L42-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L42-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/283.js#L42-L78) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/283.js#L6)

```diff
-       noaDevTools: () => Ke
+       $: () => nr,
+       A: () => lr,
+       Ab: () => Zr,
+       Bb: () => Yr,
+       D: () => ir,
+       Db: () => er,
+       E: () => Kr,
+       Gb: () => wr,
+       I: () => Tr,
+       Jb: () => ur,
+       Lb: () => Hr,
+       M: () => Dr,
+       O: () => xr,
+       S: () => Er,
+       W: () => Fr,
+       X: () => Pr,
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8-L251` → after: `L80-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L80-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/283.js#L80-L262) · [Before (L8-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/283.js#L8-L251)

```diff
-     var Be = Pe(39926),
-       fe = Pe(39907),
-       Ee = Pe(2595),
-       Ne = Pe(2034),
-       Qe = Pe(43795);
- 
-     function Fe(ee) {
-       const {
-         SK: Me
-       } = ee, Pe = Me.engine, Be = {
-         width: Pe.getRenderWidth(),
-         height: Pe.getRenderHeight()
-       };
-       return {
-         canvas: Pe.getRenderingCanvas(),
-         maxTextureSize: Pe.getCaps().maxTextureSize,
- ... (228 more removed lines; see GitHub link above)
+     const pr = {
+       GLSL: 0,
+       WGSL: 1
+     };
+ 
+     function sr(rr) {
+       return rr === pr.WGSL
+     }
+ 
+     function Kr(rr, Lr, tr) {
+       return sr(rr) ? tr : Lr
+     }
+     const Cr = new Map([
+       ["int", "i32"],
+       ["float", "f32"],
+       ["vec2", "vec2f"],
+ ... (167 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L254` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/283.js#L265) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/283.js#L254)

```diff
-   43795: (ee, Me, Pe) => {
+   42634: (rr, Lr, tr) => {
```

#### 5. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L256-L258` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/283.js#L267) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/283.js#L256-L258)

```diff
-       e: () => Qe,
-       g: () => ge,
-       i: () => Fe
+       b: () => pr
```

#### 6. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L391-L604` → after: `L270-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L270-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/283.js#L270-L280) · [Before (L391-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/283.js#L391-L604)

```diff
-       constructor(ee, Me) {
-         this.UK = ee, this.engine = Me, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
-       }
-       apply(ee, Me) {
-         if (!Me) return;
-         const Pe = Me.getProjectionMatrix().m,
-           Ne = 0 === Ee && 0 === Pe[15],
-           Qe = Me.globalPosition,
-           {
-             engine: ge
-           } = this,
-           Ue = Ne ? (0, fe.b)(Pe, ge.getRenderWidth(), ge.getRenderHeight()) : 0;
-         Qe.x === this.eyeX && Qe.y === this.eyeY && Qe.z === this.eyeZ && Ue === this.focalPx && Ne === this.culling || (this.epoch++, this.eyeX = Qe.x, this.eyeY = Qe.y, this.eyeZ = Qe.z, this.focalPx = Ue, this.culling = Ne);
-         const {
-           epoch: Ke,
-           range: ke
- ... (198 more removed lines; see GitHub link above)
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.ShadersRepository : pr.ShadersRepositoryWGSL
+       }
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.ShadersStore : pr.ShadersStoreWGSL
+       }
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.IncludesShadersStore : pr.IncludesShadersStoreWGSL
+       }
+     }
+     pr.ShadersRepository = "src/Shaders/", pr.ShadersStore = {}, pr.IncludesShadersStore = {}, pr.ShadersRepositoryWGSL = "src/ShadersWGSL/", pr.ShadersStoreWGSL = {}, pr.IncludesShadersStoreWGSL = {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L2)

```diff
- export const ids = [284, 285];
+ export const ids = [284];
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L4)

```diff
-   43260: (ee, Me, Pe) => {
+   43656: (rr, Lr, tr) => {
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L6-L7)

```diff
-       c: () => Ue,
-       d: () => ke
+       noaDevTools: () => Nr
```

#### 4. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L9-L92` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L8-L12) · [Before (L9-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L9-L92)

```diff
-     var Be = Pe(43010),
-       fe = Pe(43017),
-       Ee = Pe(39549),
-       Ne = Pe(39674),
-       Qe = Pe(43268),
-       Fe = Pe(43225),
-       ge = Pe(39593);
-     let Ue = (() => {
-         var ee;
-         let Me, Pe, Fe = Qe.e,
-           ge = [],
-           Ue = [],
-           Ke = [],
-           ke = [];
-         return ee = class extends Fe {
-           constructor(ee, Me, Pe, fe) {
- ... (68 more removed lines; see GitHub link above)
+     var pr = tr(39693),
+       sr = tr(39677),
+       Kr = tr(2600),
+       Cr = tr(1995),
+       br = tr(43582);
```

#### 5. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L94-L139` → after: `L14-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L14-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L14-L38) · [Before (L94-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L94-L139)

```diff
-     function ke() {
-       Ke || (Ke = !0, Fe.c.AddNodeConstructor("Light_Type_3", ((ee, Me) => () => new Ue(ee, Ee.v.Zero(), Me))), (0, ge.h)("BABYLON.HemisphericLight", Ue))
-     }
-   },
-   40247: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => fe
-     });
-     var Be = Pe(40253);
-     class fe {
-       static GetPlanes(ee) {
-         const Me = [];
-         for (let Pe = 0; Pe < 6; Pe++) Me.push(new Be.d(0, 0, 0, 0));
-         return fe.GetPlanesToRef(ee, Me), Me
-       }
-       static GetNearPlaneToRef(ee, Me) {
- ... (30 more removed lines; see GitHub link above)
+     function kr(rr) {
+       const {
+         PN: Lr
+       } = rr, tr = Lr.engine, pr = {
+         width: tr.getRenderWidth(),
+         height: tr.getRenderHeight()
+       };
+       return {
+         canvas: tr.getRenderingCanvas(),
+         maxTextureSize: tr.getCaps().maxTextureSize,
+         DN: () => !rr.oN,
+         resize: (rr, Lr) => {
+           tr.setSize(rr, Lr)
+         },
+         restoreSize: () => {
+           tr.setSize(pr.width, pr.height), Lr.resize()
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L142-L224` → after: `L41-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L41-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L41-L229) · [Before (L142-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L142-L224)

```diff
-   },
-   40253: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => fe
-     });
-     var Be = Pe(39549);
-     class fe {
-       constructor(ee, Me, Pe, fe) {
-         this.normal = new Be.v(ee, Me, Pe), this.d = fe
-       }
-       GEe() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new fe(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
- ... (67 more removed lines; see GitHub link above)
+     var Sr = tr(35808);
+ 
+     function Rr(rr, Lr) {
+       let {
+         width: Sr,
+         height: Rr,
+         colouring: Nr
+       } = Lr;
+       const yr = "normals" === Nr,
+         qr = "depth" === Nr;
+       return new Promise((Lr => {
+         try {
+           const Br = (0, Kr.g)();
+           if (Br.PN.ja) return "screenshot" !== rr || null !== Nr ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void Lr()) : void(0, br.f)(kr(Br), Sr, Rr).finally(Lr);
+           const ar = Br.PN.engine,
+             er = Br.PN.rM(),
+ ... (173 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L226-L234` → after: `L231-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L231-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L231-L236) · [Before (L226-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L226-L234)

```diff
-     fe._TmpMatrix = Be.e.Identity()
-   },
-   40608: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       b: () => Be
-     });
-     class Be {
-       constructor(ee, Me, Pe, Be) {
-         this.x = ee, this.y = Me, this.width = Pe, this.height = Be
+     const Nr = new class {
+       constructor() {
+         this.tools = Sr.ALL_DEV_TOOLS
+       }
+       downloadScene(rr, Lr) {
+         return Rr(rr, Lr)
```

#### 8. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L236-L237` → after: `L238-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L238-L242) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L236-L237)

```diff
-       toGlobal(ee, Me) {
-         return new Be(this.x * ee, this.y * Me, this.width * ee, this.height * Me)
+       async setAmbientLightIntensity(rr) {
+         const {
+           Color3: Lr
+         } = await Promise.all([tr.e(279), tr.e(282)]).then((() => tr(39402)));
+         (0, Kr.g)().PN.rM().ambientColor = Lr.FromArray([rr, rr, rr])
```

#### 9. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L239-L240` → after: `L244-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L244-L247) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L239-L240)

```diff
-       toGlobalToRef(ee, Me, Pe) {
-         return Pe.x = this.x * ee, Pe.y = this.y * Me, Pe.width = this.width * ee, Pe.height = this.height * Me, this
+       capturePhoto(rr, Lr, tr) {
+         return function(rr, Lr, tr, pr) {
+           return (0, br.c)(kr(rr), Lr, tr, pr)
+         }((0, Kr.g)(), rr, Lr, tr)
```

#### 10. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L242-L243` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L249-L250) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L242-L243)

```diff
-       clone() {
-         return new Be(this.x, this.y, this.width, this.height)
+       snapshotNextFrame() {
+         return (0, br.i)(kr((0, Kr.g)()))
```

#### 11. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L247` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L254) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L247)

```diff
-   41285: (ee, Me, Pe) => {
+   43582: (rr, Lr, tr) => {
```

#### 12. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L249` → after: `L256-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L256-L258) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L249)

```diff
-       c: () => Ee
+       c: () => br,
+       f: () => Sr,
+       i: () => kr
```

#### 13. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L251-L282` → after: `L260-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L260-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L260-L279) · [Before (L251-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L251-L282)

```diff
-     var Be = Pe(41287);
-     const fe = (ee, Me, Pe) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : Pe && "object" === typeof ee ? {
-       ...ee
-     } : null : ee.clone(Me) : null;
-     class Ee {
-       static DeepCopy(ee, Me, Pe, Ee) {
-         let Ne = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const Qe = function(ee) {
-           const Me = [];
-           do {
-             const Pe = Object.getOwnPropertyNames(ee);
-             for (const ee of Pe) - 1 === Me.indexOf(ee) && Me.push(ee)
-           } while (ee = Object.getPrototypeOf(ee));
-           return Me
-         }(ee);
-         for (const ge of Qe) {
- ... (16 more removed lines; see GitHub link above)
+     var pr = tr(2017);
+     const sr = 33177600,
+       Kr = 3e4;
+     let Cr = !1;
+ 
+     function br(rr, Lr, tr) {
+       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const {
+         scale: br = 1,
+         type: kr = "image/png",
+         quality: Sr
+       } = pr;
+       return rr.DN() ? Cr ? Promise.reject(new Error("A screenshot is already being taken")) : (Cr = !0, new Promise(((pr, Rr) => {
+         let Nr, yr = 2,
+           qr = null;
+         const Br = () => {
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L284` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L281) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L284)

```diff
-             Be.d.Warn(Fe.message)
+             console.error("A screenshot couldn't size the canvas back", tr)
```

#### 15. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L287` → after: `L301-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L301-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L301-L330) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L287)

```diff
-       }
+         qr = rr.onFrameDrawn((() => {
+           if (yr--, yr > 0) return;
+           const {
+             canvas: Lr
+           } = rr, tr = {
+             width: Lr.width,
+             height: Lr.height
+           };
+           try {
+             "toBlob" in Lr ? Lr.toBlob((rr => {
+               rr ? pr({
+                 blob: rr,
+                 ...tr
+               }) : Rr(new Error("The canvas gave no image"))
+             }), kr, Sr) : Lr.convertToBlob({
+               type: kr,
+ ... (14 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L289-L295` → after: `L332-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L332-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L332-L342) · [Before (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L289-L295)

```diff
-   },
-   40391: (ee, Me, Pe) => {
-     function Be() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
-         const Me = 16 * Math.random() | 0;
-         return ("x" === ee ? Me : 3 & Me | 8).toString(16)
-       }))
+ 
+     function kr(rr) {
+       return rr.DN() ? new Promise(((Lr, tr) => {
+         let pr;
+         const sr = rr.onFrameDrawn((() => {
+           sr(), clearTimeout(pr), createImageBitmap(rr.canvas).then(Lr, tr)
+         }));
+         pr = setTimeout((() => {
+           sr(), tr(new Error("No frame was drawn to take"))
+         }), Kr)
+       })) : Promise.reject(new Error("No game is drawing"))
```

#### 17. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L297-L355` → after: `L344-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L344-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L344-L349) · [Before (L297-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L297-L355)

```diff
-     Pe.d(Me, {
-       e: () => Be
-     })
-   },
-   41287: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => Be
-     });
-     class Be {
-       static _CheckLimit(ee, Me) {
-         let Pe = Be._LogLimitOutputs[ee];
-         return Pe ? Pe.current++ : (Pe = {
-           limit: Me,
-           current: 1
-         }, Be._LogLimitOutputs[ee] = Pe), Pe.current <= Pe.limit
-       }
- ... (43 more removed lines; see GitHub link above)
+     async function Sr(rr, Lr, tr) {
+       try {
+         const sr = await br(rr, Lr, tr);
+         (0, pr.b)(sr.blob, `bloxd-screenshot-${sr.width}x${sr.height}-${Date.now()}.png`)
+       } catch (sr) {
+         console.error("Error taking screenshot:", sr)
```

#### 18. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L372-L381` → after: `L353-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L353-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L353-L357) · [Before (L372-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L372-L381)

```diff
-   65991: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       CreateScreenshot: () => Ve,
-       CreateScreenshotAsync: () => ye,
-       CreateScreenshotForFrameGraphAsync: () => Ye,
-       CreateScreenshotUsingRenderTarget: () => Ce,
-       CreateScreenshotUsingRenderTargetAsync: () => We,
-       CreateScreenshotWithResizeAsync: () => Le,
-       RegisterScreenshotTools: () => qe,
-       ScreenshotTools: () => xe
+   39693: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => Sr,
+       i: () => br,
+       j: () => Cr
```

#### 19. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L383-L476` → after: `L359-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L359-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L359-L367) · [Before (L383-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L383-L476)

```diff
-     var Be = Pe(43489),
-       fe = Pe(55482),
-       Ee = Pe(55465),
-       Ne = Pe(43032),
-       Qe = Pe(55468),
-       Fe = Pe(39574),
-       ge = Pe(39549);
-     class Ue extends Qe.e {
-       static _GetDefines(ee) {
-         if (!ee) return null;
-         return ee.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
-       }
-       _gatherImports(ee, Me) {
-         ee ? (this._webGPUReady = !0, Me.push(Promise.all([Pe.e(708).then((() => Pe(66218))), Pe.e(709).then((() => Pe(66226)))]))) : Me.push(Promise.all([Pe.e(710).then((() => Pe(66233))), Pe.e(711).then((() => Pe(66236)))]))
-       }
-       constructor(ee) {
- ... (78 more removed lines; see GitHub link above)
+     var pr = tr(39691),
+       sr = tr(39696);
+     let Kr = 0;
+ 
+     function Cr(rr, Lr) {
+       const tr = rr;
+       tr._noaFaceGroups = null !== Lr && void 0 !== Lr ? Lr : null, tr._noaFaceEpoch = -1, tr._noaFaceMask = -1, tr._noaFaceCount = -1, tr._noaFaceMaterial = null;
+       const pr = rr.hY;
+       pr && 1 === pr.length && (pr[0].indexStart = 0, pr[0].indexCount = rr.getTotalIndices())
```

#### 20. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L478-L494` → after: `L369-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L369-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L369-L377) · [Before (L478-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L478-L494)

```diff
-     class Ze extends ue {
-       static IsObjectListPass(ee) {
-         return void 0 !== ee.setObjectList
-       }
-       get objectList() {
-         return this._objectList
-       }
-       setObjectList(ee) {
-         this._objectList = ee
-       }
-       constructor(ee, Me, Pe, Be) {
-         super(ee, Me, Pe), this._engine = Be
-       }
-       _isValid() {
-         const ee = super._isValid();
-         return ee || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
- ... (1 more removed lines; see GitHub link above)
+ 
+     function br(rr, Lr) {
+       if (Lr) {
+         Kr++;
+         for (const Lr of rr) {
+           const rr = Lr._noaFaceGroups;
+           rr && Cr(Lr, rr)
+         }
+       } else Kr = Math.max(0, Kr - 1)
```

#### 21. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L496-L549` → after: `L379-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L379-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L379-L386) · [Before (L496-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L496-L549)

```diff
-     class Se extends ue {
-       static IsRenderPass(ee) {
-         return void 0 !== ee.setRenderTarget
-       }
-       get renderTarget() {
-         return this._renderTarget
-       }
-       get renderTargetDepth() {
-         return this._renderTargetDepth
-       }
-       get frameGraphRenderTarget() {
-         return this._frameGraphRenderTarget
-       }
-       constructor(ee, Me, Pe, Be) {
-         super(ee, Me, Pe), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = Be
-       }
- ... (38 more removed lines; see GitHub link above)
+ 
+     function kr(rr, Lr, tr) {
+       let sr = -1,
+         Kr = 0;
+       for (let Cr = 0; Cr < pr.c; Cr++) {
+         const tr = rr[Cr],
+           br = rr[Cr + 1];
+         br > tr && Lr & 1 << pr.b[Cr] && (sr < 0 && (sr = tr), Kr = br)
```

#### 22. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L585-L628` → after: `L392-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L392-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L392-L432) · [Before (L585-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L585-L628)

```diff
-         this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new re.d, this.onBeforeTaskExecute = new re.d, this.onAfterTaskExecute = new re.d, this.name = ee, this._frameGraph = Me, this._reset()
-       }
-       _reset() {
-         for (const ee of this._passes) ee._dispose();
-         for (const ee of this._passesDisabled) ee._dispose();
-         this._passes.length = 0, this._passesDisabled.length = 0
-       }
-       _addPass(ee, Me) {
-         Me ? this._passesDisabled.push(ee) : this._passes.push(ee)
-       }
-       _checkTask() {
-         let ee, Me = null,
-           Pe = null;
-         for (const Qe of this._passes) {
-           const Be = Qe._isValid();
-           if (Be) throw new Error(`Pass "${Qe.name}" is not valid. ${Be}`);
- ... (28 more removed lines; see GitHub link above)
+         this.EN = rr, this.engine = Lr, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
+       }
+       apply(rr, Lr) {
+         if (!Lr) return;
+         const tr = Lr.getProjectionMatrix().m,
+           Cr = 0 === Kr && 0 === tr[15],
+           br = Lr.globalPosition,
+           {
+             engine: Sr
+           } = this,
+           Rr = Cr ? (0, sr.d)(tr, Sr.getRenderWidth(), Sr.getRenderHeight()) : 0;
+         br.x === this.eyeX && br.y === this.eyeY && br.z === this.eyeZ && Rr === this.focalPx && Cr === this.culling || (this.epoch++, this.eyeX = br.x, this.eyeY = br.y, this.eyeZ = br.z, this.focalPx = Rr, this.culling = Cr);
+         const {
+           epoch: Nr,
+           range: yr
+         } = this, qr = this.EN / 2, Br = qr * Math.sqrt(3), ar = rr.data, er = rr.length;
+ ... (25 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L630-L650` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L434) · [Before (L630-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L630-L650)

```diff
-           if (Pe !== Ne && null !== Ne) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
-           if (ee !== Be && null !== Be) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
-         }
-       }
-       _execute() {
-         const ee = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
-         this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const Me of ee) Me._execute()
-         } finally {
-           this._frameGraph.engine._debugPopGroup?.()
-         }
-         this.onAfterTaskExecute.notifyObservers(this)
-       }
-       _initializePasses() {
-         this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
- ... (5 more removed lines; see GitHub link above)
+           Lr && 0 === rr._noaFaceCount || (ar[Zr++] = rr)
```

#### 24. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L652-L658` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L436) · [Before (L652-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L652-L658)

```diff
-       }
-       _checkSameRenderTarget(ee, Me) {
-         if (null === ee || null === Me) return ee === Me;
-         if (ee.length !== Me.length) return !1;
-         for (let Pe = 0; Pe < ee.length; Pe++)
-           if (ee[Pe] !== Me[Pe]) return !1;
-         return !0
+         rr.length = Zr
```

#### 25. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L661-L722` → after: `L439-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L439-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L439-L450) · [Before (L661-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L661-L722)

```diff
-     class De extends Ie {
-       get alphaMode() {
-         return this.postProcess.alphaMode
-       }
-       set alphaMode(ee) {
-         this.postProcess.alphaMode = ee
-       }
-       get drawWrapper() {
-         return this._postProcessDrawWrapper
-       }
-       constructor(ee, Me, Pe) {
-         super(ee, Me), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = Pe, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
-       }
-       isReady() {
-         return this.postProcess.isReady()
-       }
- ... (46 more removed lines; see GitHub link above)
+   },
+   39677: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       d: () => kr,
+       h: () => br
+     });
+     const pr = new WeakSet;
+     let sr = 0;
+     const Kr = new Set;
+ 
+     function Cr(rr, Lr) {
+       rr._data = Lr
```

#### 26. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L724-L731` → after: `L452-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L452-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L452-L455) · [Before (L724-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L724-L731)

```diff
-     var ve = Pe(55490);
-     class ne extends De {
-       constructor(ee, Me, Pe) {
-         super(ee, Me, Pe || new ve.f(ee, Me.engine))
-       }
-       getClassName() {
-         return "FrameGraphPassTask"
-       }
+ 
+     function br(rr) {
+       var Lr, tr;
+       (null !== (Lr = null === (tr = rr.getBuffer()) || void 0 === tr ? void 0 : tr.Ky) && void 0 !== Lr ? Lr : 0) > 0 && (pr.add(rr), 0 === sr ? Cr(rr, null) : Kr.add(rr))
```

#### 27. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L733-L797` → after: `L457-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L457-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L457-L468) · [Before (L733-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L733-L797)

```diff
-     var Ae = Pe(43100),
-       ae = Pe(43177),
-       oe = Pe(43142),
-       we = Pe(43260),
-       Je = Pe(39674);
-     class Xe {
-       getRenderCamera(ee) {
-         if (this._renderCamera) return this._renderCamera;
-         {
-           let Me;
-           return Me = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, ee && Me && Me.isRigCamera ? Me.rigParent : Me
-         }
-       }
-       setRenderCamera(ee) {
-         this._renderCamera = ee
-       }
- ... (49 more removed lines; see GitHub link above)
+ 
+     function kr(rr) {
+       sr++;
+       for (const tr of function(rr) {
+           const Lr = new Set;
+           for (const sr of rr) {
+             const rr = sr.geometry;
+             for (const sr of Object.values(null !== (tr = null === rr || void 0 === rr ? void 0 : rr.getVertexBuffers()) && void 0 !== tr ? tr : {})) {
+               var tr;
+               const rr = sr.getWrapperBuffer();
+               pr.has(rr) && Lr.add(rr)
+             }
```

#### 28. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L799-L812` → after: `L470-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L470-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L470-L476) · [Before (L799-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L799-L812)

```diff
-         })), this._originalPointerObserver && ee.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, Pe || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((ee => {
-           this.shouldRender && ee == this.getRenderCamera() && this.render()
-         }))), this._sceneDisposeObserver = this.originalScene.zW.add((() => {
-           this.dispose()
-         })), this._updateCamera()
-       }
-       _notifyObservers(ee, Me, Pe) {
-         ee.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new ae.e(ee.type, ee.event, Me), ee.type), this._lastPointerEvents[Pe.pointerId] = !0)
-       }
-       render() {
-         if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
-           const ee = this.utilityLayerScene.activeCamera.oW(),
-             Me = this.utilityLayerScene.activeCamera;
-           Me._scene = this.utilityLayerScene, Me.leftCamera && (Me.leftCamera._scene = this.utilityLayerScene), Me.rightCamera && (Me.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), Me._scene = ee, Me.leftCamera && (Me.leftCamera._scene = ee), Me. … [truncated]
+           return Lr
+         }(rr)) tr.getData() || Sr(tr), Kr.add(tr);
+       let Lr = !0;
+       return () => {
+         if (Lr && (Lr = !1, sr--, 0 === sr)) {
+           for (const rr of Kr) Cr(rr, null);
+           Kr.clear()
```

#### 29. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L847-L886` → after: `L481-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L481-L486) · [Before (L847-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L847-L886)

```diff
-     function Ve(ee, Me, Pe, Be) {
-       let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Ne = arguments.length > 6 ? arguments[6] : void 0,
-         Qe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         Fe = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-       const {
-         height: ge,
-         width: Ue
-       } = Te(ee, Me, Pe);
-       if (!ge || !Ue) return void ke.d.Error("Invalid 'size' parameter !");
-       const Ke = Me.oW();
-       let de = Ke.activeCamera !== Me;
-       if (Ke.frameGraph) {
-         const ee = le.FindMainObjectRenderer(Ke.frameGraph);
-         ee && (de = ee.camera !== Me)
- ... (24 more removed lines; see GitHub link above)
+     function Sr(rr) {
+       const Lr = rr.getBuffer();
+       if (!Lr || !(Lr.Ky > 0)) return;
+       const tr = rr._engine,
+         pr = new Uint8Array(Lr.Ky);
+       tr.bindArrayBuffer(Lr), tr._gl.getBufferSubData(tr._gl.ARRAY_BUFFER, 0, pr), tr._resetVertexBufferBinding(), Cr(rr, pr)
```

#### 30. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L888-L898` → after: `L488-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L488-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L488-L513) · [Before (L888-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L888-L898)

```diff
-     async function ye(ee, Me, Pe) {
-       let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         fe = arguments.length > 4 ? arguments[4] : void 0,
-         Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         Qe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       return await new Promise(((Fe, ge) => {
-         Ve(ee, Me, Pe, (ee => {
-           "undefined" !== typeof ee ? Fe(ee) : ge(new Error("Data is undefined"))
-         }), Be, Qe, fe, Ee, Ne)
-       }))
+   },
+   39691: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       b: () => Cr,
+       c: () => Kr,
+       g: () => kr,
+       k: () => pr,
+       n: () => br,
+       r: () => sr,
+       u: () => Sr
+     });
+     const pr = 6,
+       sr = [0, 2, 4, 1, 3, 5, 0, 2],
+       Kr = 6,
+       Cr = [1, 0, 3, 2, 5, 4];
+     for (let Rr = Kr; Rr < sr.length; Rr++)
+ ... (10 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L900-L911` → after: `L515-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L515-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L515-L531) · [Before (L900-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L900-L911)

```diff
-     async function Le(ee, Me, Pe, Be) {
-       let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         Ee = arguments.length > 5 ? arguments[5] : void 0,
-         Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-       return await new Promise((Qe => {
-         Ve(ee, Me, {
-           width: Pe,
-           height: Be
-         }, (() => {
-           Qe()
-         }), fe, !0, Ee, Ne)
-       }))
+   },
+   39696: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       d: () => br,
+       h: () => kr,
+       i: () => Rr,
+       m: () => Sr,
+       q: () => Br
+     });
+     var pr = tr(39691);
+     const sr = 1 / 16,
+       Kr = 1 / 64,
+       Cr = 2048;
+     pr.k;
+ 
+     function br(rr, Lr, tr) {
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L914-L986` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L534-L535) · [Before (L914-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L914-L986)

```diff
-     function Ce(ee, Me, Ee, Ne) {
-       let Qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         Fe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
-         ge = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         Ue = arguments.length > 7 ? arguments[7] : void 0,
-         ie = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         Re = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         ue = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
-         Ze = arguments.length > 11 ? arguments[11] : void 0,
-         Se = arguments.length > 12 ? arguments[12] : void 0,
-         re = arguments.length > 13 ? arguments[13] : void 0,
-         Ie = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
-         De = arguments.length > 15 ? arguments[15] : void 0;
-       const be = Me.oW();
-       if (be.frameGraph) return void Ye(be.frameGraph, Me, Ee, Qe, Fe, ge, Ue, Ze, re, !Ne).then((ee => {
-         Ne && Ne(ee)
- ... (57 more removed lines; see GitHub link above)
+     function kr(rr, Lr) {
+       return sr + Kr * rr * rr / Lr
```

#### 33. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L988-L1003` → after: `L537-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L537-L540) · [Before (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L988-L1003)

```diff
-     async function We(ee, Me, Pe) {
-       let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Ne = arguments.length > 6 ? arguments[6] : void 0,
-         Qe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         Fe = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         ge = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
-         Ue = arguments.length > 10 ? arguments[10] : void 0,
-         Ke = arguments.length > 11 ? arguments[11] : void 0,
-         ke = arguments.length > 12 ? arguments[12] : void 0;
-       return await new Promise(((ie, de) => {
-         Ce(ee, Me, Pe, (ee => {
-           "undefined" !== typeof ee ? ie(ee) : de(new Error("Data is undefined"))
-         }), Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke)
-       }))
+ 
+     function Sr(rr, Lr, tr, sr, Kr) {
+       const Cr = pr.n;
+       return Rr(rr[Cr], rr[Cr + 1], rr[Cr + 2], rr[Cr + 3], rr[Cr + 4], rr[Cr + 5], Lr, tr, sr, Kr)
```

#### 34. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1005-L1092` → after: `L542-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L542-L544) · [Before (L1005-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L1005-L1092)

```diff
-     async function Ye(ee, Me, Pe) {
-       let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Ne = arguments.length > 6 ? arguments[6] : void 0,
-         Qe = arguments.length > 7 ? arguments[7] : void 0,
-         Fe = arguments.length > 8 ? arguments[8] : void 0,
-         ge = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         Ue = arguments.length > 10 ? arguments[10] : void 0;
-       const Ke = ee.engine,
-         ke = ee.textureManager,
-         {
-           height: ie,
-           width: me,
-           finalWidth: Oe,
-           finalHeight: ue
- ... (72 more removed lines; see GitHub link above)
+ 
+     function Rr(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
+       return (Cr <= rr - Sr ? 0 : 1) | (Cr >= Lr + Sr ? 0 : 2) | (br <= tr - Sr ? 0 : 4) | (br >= pr + Sr ? 0 : 8) | (kr <= sr - Sr ? 0 : 16) | (kr >= Kr + Sr ? 0 : 32)
```

#### 35. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1095-L1109` → after: `L564-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L564-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L564-L566) · [Before (L1095-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L1095-L1109)

```diff
-     function Te(ee, Me, Pe) {
-       let Be = 0,
-         fe = 0,
-         Ee = 0,
-         Ne = 0;
-       if ("object" === typeof Pe) {
-         const Qe = Pe.precision ? Math.abs(Pe.precision) : 1;
-         Pe.width && Pe.height ? (Be = Pe.height * Qe, fe = Pe.width * Qe) : Pe.width && !Pe.height ? (fe = Pe.width * Qe, Be = Math.round(fe / ee.getAspectRatio(Me))) : Pe.height && !Pe.width ? (Be = Pe.height * Qe, fe = Math.round(Be * ee.getAspectRatio(Me))) : (fe = Math.round( … [truncated]
-       } else isNaN(Pe) || (Be = Pe, fe = Pe, Ee = Pe, Ne = Pe);
-       return fe && (fe = Math.floor(fe)), Be && (Be = Math.floor(Be)), Ee && (Ee = Math.floor(Ee)), Ne && (Ne = Math.floor(Ne)), {
-         height: 0 | Be,
-         width: 0 | fe,
-         finalWidth: 0 | Ee,
-         finalHeight: 0 | Ne
-       }
+     function qr(rr, Lr) {
+       const tr = pr.g[Lr];
+       return rr[tr + 1] - rr[tr]
```

#### 36. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1121-L1124` → after: `L569-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L569-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/284.js#L569-L603) · [Before (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/284.js#L1121-L1124)

```diff
-     function qe() {
-       if (He) return;
-       He = !0;
-       ie.f.CreateScreenshot = Ve, ie.f.CreateScreenshotAsync = ye, ie.f.CreateScreenshotUsingRenderTarget = Ce, ie.f.CreateScreenshotUsingRenderTargetAsync = We
+     function Br(rr, Lr, tr) {
+       let sr = 0;
+       for (let Cr = 0; Cr < pr.k; Cr++) qr(rr, Cr) > 0 && (sr |= 1 << Cr);
+       if (0 === (Lr &= sr)) return 0;
+       if (Lr === sr) return tr[0] = 0, tr[1] = rr[pr.c], 1;
+       let Kr = null,
+         br = 1 / 0;
+       for (const Sr of function(rr) {
+           let Lr = yr[rr];
+           if (Lr) return Lr;
+           const tr = new Map,
+             pr = (rr, Lr) => {
+               const pr = 4 * rr + Lr.length / 2;
+               tr.has(pr) || tr.set(pr, {
+                 Lr: rr,
+                 windows: Lr
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L2)

```diff
- export const ids = [285];
+ export const ids = [285, 286];
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L4)

```diff
-   40247: (ee, Me, Pe) => {
+   43036: (rr, Lr, tr) => {
```

#### 3. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L6)

```diff
-       d: () => fe
+       c: () => Rr,
+       f: () => yr
```

#### 4. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L8` → after: `L9-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L9-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L9-L102) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L8)

```diff
-     var Be = Pe(40253);
+     var pr = tr(42778),
+       sr = tr(42784),
+       Kr = tr(39282),
+       Cr = tr(39406),
+       br = tr(43042),
+       kr = tr(42988),
+       Sr = tr(39332);
+     let Rr = (() => {
+         var rr;
+         let Lr, tr, kr = br.e,
+           Sr = [],
+           Rr = [],
+           Nr = [],
+           yr = [];
+         return rr = class extends kr {
+           constructor(rr, Lr, tr, sr) {
+ ... (78 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L12` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L106) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L12)

```diff
-         for (let Pe = 0; Pe < 6; Pe++) Me.push(new Be.d(0, 0, 0, 0));
+         for (let tr = 0; tr < 6; tr++) Lr.push(new pr.e(0, 0, 0, 0));
```

#### 6. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L49` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L143) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L49)

```diff
-   40253: (ee, Me, Pe) => {
+   39997: (rr, Lr, tr) => {
```

#### 7. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L51` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L145) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L51)

```diff
-       d: () => fe
+       e: () => sr
```

#### 8. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L53` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L147) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L53)

```diff
-     var Be = Pe(39549);
+     var pr = tr(39282);
```

#### 9. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L56` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L150) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L56)

```diff
-         this.normal = new Be.v(ee, Me, Pe), this.d = fe
+         this.normal = new pr.r(rr, Lr, tr), this.d = sr
```

#### 10. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L58` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L152) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L58)

```diff
-       GEe() {
+       VKr() {
```

#### 11. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L105` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L199) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L105)

```diff
-         return ie = 0 !== ke ? 1 / ke : 0, this.normal.x = ge * ie, this.normal.y = Ue * ie, this.normal.z = Ke * ie, this.d = -(this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z), this
+         return qr = 0 !== yr ? 1 / yr : 0, this.normal.x = Sr * qr, this.normal.y = Rr * qr, this.normal.z = Nr * qr, this.d = -(this.normal.x * rr.x + this.normal.y * rr.y + this.normal.z * rr.z), this
```

#### 12. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L108` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L202) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L108)

```diff
-         return Be.v.Dot(this.normal, ee) <= Me
+         return pr.r.Dot(this.normal, rr) <= Lr
```

#### 13. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L111` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L205) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L111)

```diff
-         return Be.v.Dot(ee, this.normal) + this.d
+         return pr.r.Dot(rr, this.normal) + this.d
```

#### 14. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L125` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L219) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L125)

```diff
-         return Pe.normal.tV(Me), Pe.normal.normalize(), Pe.d = -ee.dot(Pe.normal), Pe
+         return tr.normal.gJ(Lr), tr.normal.normalize(), tr.d = -rr.dot(tr.normal), tr
```

#### 15. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L129` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L223) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L129)

```diff
-         return Be.v.Dot(Pe, Me) + fe
+         return pr.r.Dot(tr, Lr) + sr
```

#### 16. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L132` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L226) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L132)

```diff
-     fe._TmpMatrix = Be.e.Identity()
+     sr._TmpMatrix = pr.c.Identity()
```

#### 17. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L134` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L228) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L134)

```diff
-   41285: (ee, Me, Pe) => {
+   40320: (rr, Lr, tr) => {
```

#### 18. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L136` → after: `L230-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L230-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L230-L249) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L136)

```diff
-       c: () => Ee
+       b: () => pr
+     });
+     class pr {
+       constructor(rr, Lr, tr, pr) {
+         this.x = rr, this.y = Lr, this.width = tr, this.height = pr
+       }
+       toGlobal(rr, Lr) {
+         return new pr(this.x * rr, this.y * Lr, this.width * rr, this.height * Lr)
+       }
+       toGlobalToRef(rr, Lr, tr) {
+         return tr.x = this.x * rr, tr.y = this.y * Lr, tr.width = this.width * rr, tr.height = this.height * Lr, this
+       }
+       clone() {
+         return new pr(this.x, this.y, this.width, this.height)
+       }
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L138` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L251) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L138)

```diff
-     var Be = Pe(41287);
+     var pr = tr(41029);
```

#### 20. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L171` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L284) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L171)

```diff
-             Be.d.Warn(Fe.message)
+             pr.b.Warn(kr.message)
```

#### 21. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L177` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L290) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L177)

```diff
-   40391: (ee, Me, Pe) => {
+   40150: (rr, Lr, tr) => {
```

#### 22. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L181` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L294) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L181)

```diff
-         return ("x" === ee ? Me : 3 & Me | 8).toString(16)
+         return ("x" === rr ? Lr : 3 & Lr | 8).toString(16)
```

#### 23. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L185` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L298) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L185)

```diff
-       e: () => Be
+       d: () => pr
```

#### 24. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L188` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L301) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L188)

```diff
-   41287: (ee, Me, Pe) => {
+   41029: (rr, Lr, tr) => {
```

#### 25. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L190` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L303) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L190)

```diff
-       d: () => Be
+       b: () => pr
```

#### 26. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L211` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L324) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L211)

```diff
-         const Me = ee => ee < 10 ? "0" + ee : "" + ee,
+         const Lr = rr => rr < 10 ? "0" + rr : "" + rr,
```

#### 27. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L226` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/285.js#L339) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/285.js#L226)

```diff
-         const Fe = `<div style='color:${Ne.color}'>${Ee}</div><br>`;
+         const kr = `<div style='color:${Cr.color}'>${Kr}</div><br>`;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/286.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/286.js#L2)

```diff
- export const ids = [285, 286];
+ export const ids = [286];
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L4-L20` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/286.js#L4-L8) · [Before (L4-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/286.js#L4-L20)

```diff
-   65995: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       RegisterShaderMaterial: () => Be.b,
-       ShaderMaterial: () => Be.l,
-       ShaderMaterialCreateFromSnippetAsync: () => Be.d,
-       ShaderMaterialParse: () => Be.j,
-       ShaderMaterialParseFromFileAsync: () => Be.g,
-       ShaderMaterialParseFromSnippetAsync: () => Be.h
-     });
-     var Be = Pe(43480);
-     (0, Be.b)()
-   },
-   40247: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => fe
-     });
- ... (1 more removed lines; see GitHub link above)
+   39991: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       c: () => sr
+     });
+     var pr = tr(39997);
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L24` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/286.js#L12) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/286.js#L24)

```diff
-         for (let Pe = 0; Pe < 6; Pe++) Me.push(new Be.d(0, 0, 0, 0));
+         for (let tr = 0; tr < 6; tr++) Lr.push(new pr.e(0, 0, 0, 0));
```

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L61-L65` → after: `L49-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/286.js#L49-L53) · [Before (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/286.js#L61-L65)

```diff
-   40253: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => fe
-     });
-     var Be = Pe(39549);
+   39997: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => sr
+     });
+     var pr = tr(39282);
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L68-L70` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/286.js#L56-L58) · [Before (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/286.js#L68-L70)

```diff
-         this.normal = new Be.v(ee, Me, Pe), this.d = fe
-       }
-       GEe() {
+         this.normal = new pr.r(rr, Lr, tr), this.d = sr
+       }
+       VKr() {
```

#### 6. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L117` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/286.js#L105) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/286.js#L117)

```diff
-         return ie = 0 !== ke ? 1 / ke : 0, this.normal.x = ge * ie, this.normal.y = Ue * ie, this.normal.z = Ke * ie, this.d = -(this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z), this
+         return qr = 0 !== yr ? 1 / yr : 0, this.normal.x = Sr * qr, this.normal.y = Rr * qr, this.normal.z = Nr * qr, this.d = -(this.normal.x * rr.x + this.normal.y * rr.y + this.normal.z * rr.z), this
```

#### 7. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L120` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/286.js#L108) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/286.js#L120)

```diff
-         return Be.v.Dot(this.normal, ee) <= Me
+         return pr.r.Dot(this.normal, rr) <= Lr
```

#### 8. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L123` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/286.js#L111) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/286.js#L123)

```diff
-         return Be.v.Dot(ee, this.normal) + this.d
+         return pr.r.Dot(rr, this.normal) + this.d
```

#### 9. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L137` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/286.js#L125) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/286.js#L137)

```diff
-         return Pe.normal.tV(Me), Pe.normal.normalize(), Pe.d = -ee.dot(Pe.normal), Pe
+         return tr.normal.gJ(Lr), tr.normal.normalize(), tr.d = -rr.dot(tr.normal), tr
```

#### 10. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L141-L150` → after: `L129-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L129-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/286.js#L129-L138) · [Before (L141-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/286.js#L141-L150)

```diff
-         return Be.v.Dot(Pe, Me) + fe
-       }
-     }
-     fe._TmpMatrix = Be.e.Identity()
-   },
-   41285: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       c: () => Ee
-     });
-     var Be = Pe(41287);
+         return pr.r.Dot(tr, Lr) + sr
+       }
+     }
+     sr._TmpMatrix = pr.c.Identity()
+   },
+   41024: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => Kr
+     });
+     var pr = tr(41029);
```

#### 11. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L183` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/286.js#L171) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/286.js#L183)

```diff
-             Be.d.Warn(Fe.message)
+             pr.b.Warn(kr.message)
```

#### 12. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L189` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/286.js#L177) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/286.js#L189)

```diff
-   40391: (ee, Me, Pe) => {
+   40150: (rr, Lr, tr) => {
```

#### 13. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L193` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/286.js#L181) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/286.js#L193)

```diff
-         return ("x" === ee ? Me : 3 & Me | 8).toString(16)
+         return ("x" === rr ? Lr : 3 & Lr | 8).toString(16)
```

#### 14. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L197` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/286.js#L185) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/286.js#L197)

```diff
-       e: () => Be
+       d: () => pr
```

#### 15. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L200-L202` → after: `L188-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/286.js#L188-L190) · [Before (L200-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/286.js#L200-L202)

```diff
-   41287: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => Be
+   41029: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       b: () => pr
```

#### 16. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L223` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/286.js#L211) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/286.js#L223)

```diff
-         const Me = ee => ee < 10 ? "0" + ee : "" + ee,
+         const Lr = rr => rr < 10 ? "0" + rr : "" + rr,
```

#### 17. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L238` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/286.js#L226) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/286.js#L238)

```diff
-         const Fe = `<div style='color:${Ne.color}'>${Ee}</div><br>`;
+         const kr = `<div style='color:${Cr.color}'>${Kr}</div><br>`;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/287.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/287.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1)

#### 1. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L2)

```diff
- export const ids = [287];
+ export const ids = [286, 287];
```

#### 2. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L4-L16554` → after: `L4-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L4-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L4-L20) · [Before (L4-L16554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L4-L16554)

```diff
-   41061: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       b: () => Ne
-     });
-     var Be = Pe(41067);
-     const fe = [0, 0, 0];
-     class Ee {
-       constructor(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe;
-         this.pool = ee, this.origin = Me, this.count = 0, this.free = []
-       }
-       take() {
-         var ee;
-         const Me = null !== (ee = this.free.pop()) && void 0 !== ee ? ee : this.count++;
-         return Me >= this.pool.TK && this.pool.grow(Math.max(2 * this.pool.TK, Me + 1)), this.hide(Me), Me
-       }
- ... (16535 more removed lines; see GitHub link above)
+   65501: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       RegisterShaderMaterial: () => pr.e,
+       ShaderMaterial: () => pr.s,
+       ShaderMaterialCreateFromSnippetAsync: () => pr.f,
+       ShaderMaterialParse: () => pr.o,
+       ShaderMaterialParseFromFileAsync: () => pr.j,
+       ShaderMaterialParseFromSnippetAsync: () => pr.k
+     });
+     var pr = tr(43248);
+     (0, pr.e)()
+   },
+   39991: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       c: () => sr
+     });
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L16556-L16582` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L22) · [Before (L16556-L16582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L16556-L16582)

```diff
-       constructor() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XR;
-         this.style = ee, this.particles = null, this.points = new Float32Array(800), this.budget = JR, this.lastMs = 0
-       }
-       static blade() {
-         return new VR(lR)
-       }
-       WO(ee, Me) {
-         const Pe = Math.min(Me.arcStruck, Me.arcPoints.length);
-         this.draw(ee, [Me.arcFrom, ...Me.arcPoints], Me.arcPoints.slice(0, Pe))
-       }
-       onBlade(ee, Me) {
-         const [Pe, Be, fe] = Me.bladeCentre, [Ee, Ne] = Me.bladeFacing, Qe = Pe - 1.5 * Ee, Fe = fe - 1.5 * Ne, ge = Math.atan2(Ne, Ee), Ue = [];
-         for (let Ke = 0; Ke <= 8; Ke++) {
-           const ee = ge - GR / 2 + GR * Ke / 8;
-           Ue.push([Qe + 2.5 * Math.cos(ee), Be, Fe + 2.5 * Math.sin(ee)])
- ... (11 more removed lines; see GitHub link above)
+       static GetPlanes(rr) {
```

#### 4. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L16584-L16717` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L24-L25) · [Before (L16584-L16717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L16584-L16717)

```diff
-         let Ee = 0,
-           Ne = Me[0];
-         for (const Re of Me.slice(1)) {
-           const ee = Math.min(48, Math.round(Math.hypot(Re[0] - Ne[0], Re[1] - Ne[1], Re[2] - Ne[2]) * this.style.perBlock));
-           fe.push([Ne, Re, ee]), Ee += ee, Ne = Re
-         }
-         const Qe = Pe.length;
-         Ee += 10 * Qe;
-         const Fe = Ee > this.budget ? this.budget / Ee : 1;
-         if (0 === Ee || Fe * Ee < 1) return;
-         const ge = Me[0],
-           [Ue, Ke, ke] = ge,
-           ie = this.points;
-         let de = 0;
-         const me = (ee, Me, Pe, Be) => {
-           const fe = 4 * de;
- ... (118 more removed lines; see GitHub link above)
+         for (let tr = 0; tr < 6; tr++) Lr.push(new pr.e(0, 0, 0, 0));
+         return sr.GetPlanesToRef(rr, Lr), Lr
```

#### 5. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L16719-L16724` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L27-L29) · [Before (L16719-L16724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L16719-L16724)

```diff
-       onAfterRender(ee, Me) {
-         const Pe = performance.now(),
-           Be = this.hold.lit(this.selfThrusting(ee, Me), Pe);
-         for (const [fe, Ee] of this.flames)(fe === Me ? Be : this.lit.has(fe)) || this.setEmitting(Ee, !1), fe === Me || ee.getPositionView(fe) ? !Ee.emitting && Pe - Ee.offAt >= 1300 && (Ee.particles.stop(), this.flames.delete(fe)) : (Ee.particles.dispose(), this.flames.delete(f … [truncated]
-         Be && this.draw(ee, Me, Me);
-         for (const fe of this.lit) this.draw(ee, Me, fe)
+       static GetNearPlaneToRef(rr, Lr) {
+         const tr = rr.m;
+         Lr.normal.x = tr[3] + tr[2], Lr.normal.y = tr[7] + tr[6], Lr.normal.z = tr[11] + tr[10], Lr.d = tr[15] + tr[14], Lr.normalize()
```

#### 6. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L16726-L16728` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L31-L33) · [Before (L16726-L16728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L16726-L16728)

```diff
-       dispose() {
-         for (const ee of this.flames.values()) ee.particles.dispose();
-         this.flames.clear(), this.lit.clear()
+       static GetFarPlaneToRef(rr, Lr) {
+         const tr = rr.m;
+         Lr.normal.x = tr[3] - tr[2], Lr.normal.y = tr[7] - tr[6], Lr.normal.z = tr[11] - tr[10], Lr.d = tr[15] - tr[14], Lr.normalize()
```

#### 7. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L16730-L16753` → after: `L35-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L35-L37) · [Before (L16730-L16753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L16730-L16753)

```diff
-       selfThrusting(ee, Me) {
-         var Pe;
-         const Be = ee.getLocalPlayerMovement();
-         return !!Be && (null !== (fe = {
-           option: null !== (Pe = ee.getClientOption(Me, "jumpHoldThrust")) && void 0 !== Pe ? Pe : null,
-           jumping: Be.jumpHeld,
-           onGround: Be.onGround,
-           alive: ee.isAlive(Me)
-         }).option && fe.option.maxUpSpeed >= 0 && fe.jumping && !fe.onGround && fe.alive);
-         var fe
-       }
-       draw(ee, Me, Pe) {
-         var Be, fe;
-         const Ee = this.pos;
-         if (!ee.readDrawnPosition(Pe, Ee)) return;
-         const Ne = ee.readDrawnPosition(Me, this.camera) ? this.camera : Ee;
- ... (8 more removed lines; see GitHub link above)
+       static GetLeftPlaneToRef(rr, Lr) {
+         const tr = rr.m;
+         Lr.normal.x = tr[3] + tr[0], Lr.normal.y = tr[7] + tr[4], Lr.normal.z = tr[11] + tr[8], Lr.d = tr[15] + tr[12], Lr.normalize()
```

#### 8. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L16755-L16756` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L39-L41) · [Before (L16755-L16756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L16755-L16756)

```diff
-       setEmitting(ee, Me) {
-         ee.emitting !== Me && (ee.emitting = Me, Me || (ee.offAt = performance.now()), ee.particles.setEmitRate(Me ? 60 : 0))
+       static GetRightPlaneToRef(rr, Lr) {
+         const tr = rr.m;
+         Lr.normal.x = tr[3] - tr[0], Lr.normal.y = tr[7] - tr[4], Lr.normal.z = tr[11] - tr[8], Lr.d = tr[15] - tr[12], Lr.normalize()
```

#### 9. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L16758-L16767` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L43-L45) · [Before (L16758-L16767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L16758-L16767)

```diff
-       create(ee, Me, Pe) {
-         const Be = {
-           particles: ee.createParticles(xR, {
-             pos: Pe,
-             half: TR
-           }),
-           emitting: !1,
-           offAt: performance.now()
-         };
-         return this.flames.set(Me, Be), Be
+       static GetTopPlaneToRef(rr, Lr) {
+         const tr = rr.m;
+         Lr.normal.x = tr[3] - tr[1], Lr.normal.y = tr[7] - tr[5], Lr.normal.z = tr[11] - tr[9], Lr.d = tr[15] - tr[13], Lr.normalize()
```

#### 10. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L16769-L16792` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L47-L49) · [Before (L16769-L16792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L16769-L16792)

```diff
-     }
- 
-     function qR(ee) {
-       return "Reactor Frame" === BB("reactor", ee)
-     }
- 
-     function zR(ee) {
-       return LP("reactor", ee) && !qR(ee) && (ee.startsWith("Reactor Glass") || ee.startsWith("Reactor Port"))
-     }
-     const pR = "baf2Goal";
-     class cR {
-       constructor() {
-         this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [Jf.i.subscribe("setDirectionArrow", (ee => {
-           let {
-             id: Me,
-             position: Pe
- ... (8 more removed lines; see GitHub link above)
+       static GetBottomPlaneToRef(rr, Lr) {
+         const tr = rr.m;
+         Lr.normal.x = tr[3] + tr[1], Lr.normal.y = tr[7] + tr[5], Lr.normal.z = tr[11] + tr[9], Lr.d = tr[15] + tr[13], Lr.normalize()
```

#### 11. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L16794-L16795` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L51-L52) · [Before (L16794-L16795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L16794-L16795)

```diff
-       dispose() {
-         for (const ee of this.subs) Jf.i.unsubscribe(ee)
+       static GetPlanesToRef(rr, Lr) {
+         sr.GetNearPlaneToRef(rr, Lr[0]), sr.GetFarPlaneToRef(rr, Lr[1]), sr.GetLeftPlaneToRef(rr, Lr[2]), sr.GetRightPlaneToRef(rr, Lr[3]), sr.GetTopPlaneToRef(rr, Lr[4]), sr.GetBottomPlaneToRef(rr, Lr[5])
```

#### 12. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L16797-L16819` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L54-L57) · [Before (L16797-L16819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L16797-L16819)

```diff
-       sideOf(ee, Me, Pe, Be) {
-         const fe = this.goal;
-         if (!fe) return 0;
-         Pe - this.checkedAt > 1e3 && (this.checkedAt = Pe, this.open = function(ee, Me) {
-           const [Pe, Be, fe] = ee.map(Math.floor);
-           if (!zR(Me(Pe, Be, fe))) return null;
-           for (const [Ee, Ne] of [
-               [1, 0],
-               [0, 1]
-             ]) {
-             const ee = Me(Pe + Ee, Be, fe + Ne),
-               Qe = Me(Pe - Ee, Be, fe - Ne);
-             if (qR(Qe) && zR(ee)) return [Ee, 0, Ne];
-             if (qR(ee) && zR(Qe)) return [0 - Ee, 0, 0 - Ne]
-           }
-           return null
- ... (7 more removed lines; see GitHub link above)
+       static IsPointInFrustum(rr, Lr) {
+         for (let tr = 0; tr < 6; tr++)
+           if (Lr[tr].dotCoordinate(rr) < 0) return !1;
+         return !0
```

#### 13. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L16823-L16968` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L67-L68) · [Before (L16823-L16968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L16823-L16968)

```diff
-       constructor() {
-         this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), th … [truncated]
-           this.boxStale = !0
-         }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.nS = () => {
-           this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
-         }, this.sizes = new ResizeObserver((ee => {
-           for (const Me of ee) Me.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(Me.target, Me.borderBoxSize[0].inlineSize / 2)
-         })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
-           this.queued = !1, this.Jd || this.clear()
-         }, window.addEventListener("resize", this.nS)
-       }
-       onAfterRender(ee, Me) {
-         var Pe;
-         this.api = ee, this.project = null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.projectWorldPosToScreenPos) && void 0 !== Pe ? Pe : null, this.queued || this.Jd || (this.queued = !0, queueMicrotask(this.run))
-       }
-       dispose() {
- ... (130 more removed lines; see GitHub link above)
+       constructor(rr, Lr, tr, sr) {
+         this.normal = new pr.r(rr, Lr, tr), this.d = sr
```

#### 14. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L16970-L17014` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L70-L71) · [Before (L16970-L17014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L16970-L17014)

```diff
-       extentOf(ee) {
-         let Me = this.em,
-           Pe = !1;
-         for (let Be = 0; Be < ee.children.length; Be++) {
-           const fe = ee.children[Be],
-             Ee = fe.classList.contains("DirectionArrowLabel");
-           Pe ||= Ee, (Ee || fe.classList.contains("DirectionArrowDistance")) && (Me = Math.max(Me, this.halfWidthOf(fe)))
-         }
-         return {
-           halfWidth: Me,
-           labelled: Pe
-         }
-       }
-       halfWidthOf(ee) {
-         let Me = this.halfWidths.get(ee);
-         return void 0 === Me && (Me = ee.offsetWidth / 2, this.halfWidths.set(ee, Me), this.sizes.observe(ee), this.labels.add(ee)), Me
- ... (29 more removed lines; see GitHub link above)
+       VKr() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 15. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L17016-L17018` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L73-L74) · [Before (L17016-L17018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L17016-L17018)

```diff
-       open(ee, Me, Pe) {
-         const Be = hR(Me, ee);
-         null !== Be && this.ki(ee, Be, Pe)
+       clone() {
+         return new sr(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 16. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L17020-L17028` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L76-L77) · [Before (L17020-L17028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L17020-L17028)

```diff
-       follow(ee, Me) {
-         if (Qe())
-           for (const [Pe, {
-               item: Be,
-               had: fe
-             }] of this.picks) {
-             const Ee = hR(ee, Pe);
-             Ee !== Be && (null !== Ee && Me(Be) > fe ? this.ki(Pe, Ee, Me) : this.picks.delete(Pe))
-           } else this.picks.clear()
+       getClassName() {
+         return "Plane"
```

#### 17. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L17030-L17031` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L79-L81) · [Before (L17030-L17031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L17030-L17031)

```diff
-       clear() {
-         this.picks.clear()
+       getHashCode() {
+         let rr = this.normal.getHashCode();
+         return rr = 397 * rr ^ this.d, rr
```

#### 18. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L17033-L17042` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L83-L84) · [Before (L17033-L17042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L17033-L17042)

```diff
-       ki(ee, Me, Pe) {
-         this.picks.set(ee, {
-           item: Me,
-           had: Pe(Me)
-         }), this.select(ee, Me)
-       }
-     }(Xf.u);
- 
-     function eu(ee) {
-       return Me => {
+       normalize() {
+         const rr = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
```

#### 19. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L17044-L17116` → after: `L86-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L86-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L86-L153) · [Before (L17044-L17116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L17044-L17116)

```diff
-         for (const Be of ee.getInventoryItems())(null === Be || void 0 === Be ? void 0 : Be.name) === Me && (Pe += null === Be.amount ? 1 : Math.max(Be.amount, 0));
-         return Pe
-       }
-     }
- 
-     function Mu(ee, Me, Pe, Be) {
-       ee.getClientOption(Me, "canCraft") && "inventory" !== uf.d.get("openInGameMenuName") && (tR.open(Pe, Be.get(), eu(ee)), Jf.i.cU("toggleMenu", `inventory|${Pe}`))
-     }
-     let Pu = null,
-       Bu = !1;
- 
-     function fu(ee) {
-       const Me = (0, uE.e)();
-       ee === Pu && Me === Bu || (Pu = ee, Bu = Me, (0, Xf.x)(function(ee, Me) {
-         const Pe = new Map;
-         for (let Be = ee + 1; Be <= fe.length; Be++) {
- ... (57 more removed lines; see GitHub link above)
+         return 0 !== rr && (Lr = 1 / rr), this.normal.x *= Lr, this.normal.y *= Lr, this.normal.z *= Lr, this.d *= Lr, this
+       }
+       transform(rr) {
+         const Lr = sr._TmpMatrix;
+         rr.invertToRef(Lr);
+         const tr = Lr.m,
+           pr = this.normal.x,
+           Kr = this.normal.y,
+           Cr = this.normal.z,
+           br = this.d,
+           kr = pr * tr[0] + Kr * tr[1] + Cr * tr[2] + br * tr[3],
+           Sr = pr * tr[4] + Kr * tr[5] + Cr * tr[6] + br * tr[7],
+           Rr = pr * tr[8] + Kr * tr[9] + Cr * tr[10] + br * tr[11],
+           Nr = pr * tr[12] + Kr * tr[13] + Cr * tr[14] + br * tr[15];
+         return new sr(kr, Sr, Rr, Nr)
+       }
+ ... (52 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L17118-L17224` → after: `L155-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L155-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L155-L162) · [Before (L17118-L17224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L17118-L17224)

```diff
-       constructor(ee) {
-         this.show = ee, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
-       }
-       onMining(ee, Me, Pe) {
-         var Be;
-         if (!Me) return this.started = null, void this.gatedThisHold.clear();
-         if (!ee) return void(this.started = null);
-         const fe = `${ee.x},${ee.y},${ee.z},${ee.Gg}`;
-         if (fe === this.started) return;
-         this.started = fe;
-         const Ee = GB(ee.y) ? ER(ee.block, ee.Gg, ee.level) : null;
-         if (null === Ee || this.gatedThisHold.has(fe)) return;
-         this.gatedThisHold.add(fe);
-         const Ne = ee.block.split("|")[0];
-         Pe - (null !== (Be = this.hintedAt.get(Ne)) && void 0 !== Be ? Be : -1 / 0) < 5e3 || (this.hintedAt.set(Ne, Pe), this.show({
-           baf2ToastText: NR(Ee, ee.block),
- ... (91 more removed lines; see GitHub link above)
+       static DeepCopy(rr, Lr, tr, Kr) {
+         let Cr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const br = function(rr) {
+           const Lr = [];
+           do {
+             const tr = Object.getOwnPropertyNames(rr);
+             for (const rr of tr) - 1 === Lr.indexOf(rr) && Lr.push(rr)
+           } while (rr = Object.getPrototypeOf(rr));
```

#### 21. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L17226-L17476` → after: `L164-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L164-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L164-L181) · [Before (L17226-L17476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L17226-L17476)

```diff
-         }(Oe, ee)), Pm(Re)),
-         We = new km(Ve, Pm(Re)),
-         Ye = new gm,
-         He = (ee, Me) => {
-           let [Pe, Be, fe] = ee;
-           Ye.answered(Me) || re.show({
-             baf2ToastText: [(0, le.fe)({
-               translationKey: "buildAFactory2Game:rxSizeNotTaken",
-               params: {
-                 w: Pe,
-                 h: Be,
-                 d: fe
-               }
-             }, le.D.whiteUiText)],
-             baf2ToastMs: 4e3,
-             baf2ToastStyle: "baf2ToastWarn"
- ... (235 more removed lines; see GitHub link above)
+         }(rr);
+         for (const Sr of br) {
+           if ("_" === Sr[0] && (!Kr || -1 === Kr.indexOf(Sr))) continue;
+           if (Sr.endsWith("Observable")) continue;
+           if (tr && -1 !== tr.indexOf(Sr)) continue;
+           const br = rr[Sr],
+             Rr = typeof br;
+           if ("function" !== Rr) try {
+             if ("object" === Rr)
+               if (br instanceof Uint8Array) Lr[Sr] = Uint8Array.from(br);
+               else if (br instanceof Array) {
+               if (Lr[Sr] = [], br.length > 0)
+                 if ("object" == typeof br[0])
+                   for (let rr = 0; rr < br.length; rr++) {
+                     const tr = sr(br[rr], Lr, Cr); - 1 === Lr[Sr].indexOf(tr) && Lr[Sr].push(tr)
+                   } else Lr[Sr] = br.slice(0)
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L17478` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L183) · [Before (L17478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L17478)

```diff
-             console.error("Error drawing BAF2 jet flames", ge)
+             pr.b.Warn(kr.message)
```

#### 23. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L17810-L17826` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L189) · [Before (L17810-L17826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L17810-L17826)

```diff
-   41041: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       e: () => Ee,
-       h: () => Qe,
-       l: () => Ne
-     });
-     var Be = Pe(869);
-     const fe = "(max-height: 420px), (max-width: 650px)";
- 
-     function Ee() {
-       return (0, Be.d)(fe)
-     }
- 
-     function Ne(ee) {
-       return (0, Be.l)(fe, ee)
-     }
- ... (1 more removed lines; see GitHub link above)
+   40150: (rr, Lr, tr) => {
```

#### 24. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L17828` → after: `L191-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L191-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L191-L194) · [Before (L17828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L17828)

```diff
-       return (0, Be.h)(fe)
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (rr => {
+         const Lr = 16 * Math.random() | 0;
+         return ("x" === rr ? Lr : 3 & Lr | 8).toString(16)
+       }))
```

#### 25. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L17831` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L200) · [Before (L17831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L17831)

```diff
-   41046: (ee, Me, Pe) => {
+   41029: (rr, Lr, tr) => {
```

#### 26. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L17833-L17834` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L202) · [Before (L17833-L17834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L17833-L17834)

```diff
-       c: () => Ne,
-       g: () => Ee
+       b: () => pr
```

#### 27. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L17836-L17854` → after: `L204-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L204-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/287.js#L204-L255) · [Before (L17836-L17854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/287.js#L17836-L17854)

```diff
-     const Be = new WeakMap;
- 
-     function fe(ee) {
-       let Me = Be.get(ee);
-       return Me || (Me = {
-         hidden: ee.hidden,
-         x: NaN,
-         y: NaN
-       }, Be.set(ee, Me)), Me
-     }
- 
-     function Ee(ee, Me) {
-       const Pe = fe(ee);
-       Pe.hidden !== Me && (Pe.hidden = Me, ee.hidden = Me)
-     }
- 
- ... (3 more removed lines; see GitHub link above)
+     class pr {
+       static _CheckLimit(rr, Lr) {
+         let tr = pr._LogLimitOutputs[rr];
+         return tr ? tr.current++ : (tr = {
+           limit: Lr,
+           current: 1
+         }, pr._LogLimitOutputs[rr] = tr), tr.current <= tr.limit
+       }
+       static _GenerateLimitMessage(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const tr = pr._LogLimitOutputs[rr];
+         if (!tr || !pr.MessageLimitReached) return;
+         const sr = this._Levels[Lr];
+         tr.current === tr.limit && pr[sr.name](pr.MessageLimitReached.replace(/%LIMIT%/g, "" + tr.limit).replace(/%TYPE%/g, sr.name ?? ""))
+       }
+       static _AddLogEntry(rr) {
+ ... (36 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 1. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4` → after: `L4-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L4-L118) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L4)

```diff
-   54947: (ee, Me, Pe) => {
+   40780: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       d: () => Cr
+     });
+     var pr = tr(40787);
+     const sr = [0, 0, 0];
+     class Kr {
+       constructor(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sr;
+         this.pool = rr, this.origin = Lr, this.count = 0, this.free = []
+       }
+       take() {
+         var rr;
+         const Lr = null !== (rr = this.free.pop()) && void 0 !== rr ? rr : this.count++;
+         return Lr >= this.pool.Ky && this.pool.grow(Math.max(2 * this.pool.Ky, Lr + 1)), this.hide(Lr), Lr
+       }
+ ... (99 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L120) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L6)

```diff
-       PostMatchWinners: () => me
+       default: () => yv
```

#### 3. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8-L18` → after: `L122-L15990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L122-L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L122-L15990) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L8-L18)

```diff
-     var Be = Pe(59),
-       fe = Pe(1251),
-       Ee = Pe.n(fe),
-       Ne = Pe(36198),
-       Qe = Pe(54953),
-       Fe = Pe(54957),
-       ge = Pe(2306),
-       Ue = Pe(1355),
-       Ke = Pe(39151),
-       ke = Pe(39160),
-       ie = Pe(1456);
+     var pr = tr(72);
+     const sr = [{
+         nameKey: "tierBurner",
+         cost: [],
+         islandRadius: 11.5,
+         machineAllowance: 16,
+         beltAllowance: 64,
+         newDeposits: [],
+         unlocks: [],
+         reward: null
+       }, {
+         nameKey: "tierCurrent",
+         cost: [{
+           item: "Iron Bar",
+           amount: 40
+         }, {
+ ... (15853 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L21` → after: `L15993-L16259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R15993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L15993-L16259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L15993-L16259) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L21)

```diff
-       return Ne.i.openMobLineup(ee)
+       return rr.endsWith(" Ore")
+     }
+     const bZ = {
+         mode: null,
+         detail: null,
+         next: null,
+         nextState: null
+       },
+       kZ = [],
+       SZ = {
+         info: null,
+         visible: !1,
+         tool: null,
+         live: null,
+         wrench: bZ,
+         plan: null,
+ ... (251 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L26` → after: `L16265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L16265) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L26)

```diff
-         view: fe
+         store: sr
```

#### 6. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L30-L44` → after: `L16269-L16293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16269-L16293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L16269-L16293) · [Before (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L30-L44)

```diff
-       } = (0, Ue.A)(), me = (0, ge.h)("players"), Oe = (0, Be.useRef)(null), Re = fe.winners.slice(0, (0, Ke.m)(fe)), ue = fe.winners.length - Re.length, Ze = (0, Be.useMemo)((() => Re.map((ee => ({
-         cosmetics: (0, Ke.c)(ee, me.byId),
-         size: .8,
-         eJ: null,
-         animation: Qe.l
-       })))), [fe.BK]), Se = (0, Be.useMemo)((() => ({
-         figures: Ze,
-         shown: Ze.map((() => !0))
-       })), [Ze]);
-       return (0, Fe.d)(Oe, de, Se), (0, ie.jsxs)("div", {
-         className: "PostMatchWinners",
-         style: {
-           "--figures": Re.length,
-           "--teamColour": null !== (Me = null === (Pe = Re[0]) || void 0 === Pe ? void 0 : Pe.colour) && void 0 !== Me ? Me : void 0
-         },
+       } = (0, Hs.z)(), [Cr, br] = (0, pr.useState)((() => sr.get()));
+       (0, pr.useEffect)((() => (br(sr.get()), sr.subscribe((() => {
+         br(sr.get())
+       })))), [sr]);
+       const {
+         openInGameMenuName: kr,
+         openEverythingMenuName: Sr,
+         isTouchScreen: Rr
+       } = (0, ws.q)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
+         info: Nr,
+         tool: yr,
+         live: qr,
+         wrench: Br,
+         atomic: ar
+       } = Cr, er = Cr.visible && null === kr && null === Sr, [Zr, vr] = (0, pr.useState)(null);
+       if ((0, Gq.f)(er ? Zr : null), null === Nr) return null;
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L46-L55` → after: `L16295-L16340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16295-L16340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L16295-L16340) · [Before (L46-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L46-L55)

```diff
-           className: "PostMatchWinnersTitle SmallTextBold",
-           children: void 0 !== fe.winningGroup && "coop" !== fe.BK.outcome ? (0, ie.jsx)(ke.j, {
-             BK: fe.BK,
-             group: fe.winningGroup
-           }) : Ne(1 === fe.winners.length ? "postMatch:winner" : "postMatch:winners")
-         }), (0, ie.jsx)("div", {
-           className: "PostMatchWinnersStage",
-           children: (0, ie.jsx)("div", {
-             className: "PostMatchWinnersFigures MobPreview",
-             ref: Oe
+           className: "Baf2LookTargetName SmallTextBold",
+           children: Kr(Nr.name)
+         }), null !== Cr.plan && (0, jK.jsx)("div", {
+           className: "Baf2LookTargetDetail",
+           children: Kr(Cr.plan.key, {
+             kind: Kr(Cr.plan.kindKey),
+             w: String(Cr.plan.w),
+             h: String(Cr.plan.h),
+             d: String(Cr.plan.d),
+             count: String(Cr.plan.count)
+           })
+         }), void 0 !== (null === (tr = Cr.plan) || void 0 === tr ? void 0 : tr.why) && (0, jK.jsx)("div", {
+           className: "Baf2LookTargetDetail Warning",
+           children: Kr(Cr.plan.why)
+         }), null !== Br.mode && (0, jK.jsx)("div", {
+           className: "Baf2LookTargetDetail",
+ ... (30 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L75-L82` → after: `L16344-L16359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16344-L16359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L16344-L16359) · [Before (L75-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L75-L82)

```diff
-     }))
-   },
-   54957: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => Ee
-     });
-     var Be = Pe(59),
-       fe = Pe(4009);
+     }));
+     var eZ = tr(40800);
+     const ZZ = [],
+       vZ = [
+         [0, -1, 0]
+       ];
+ 
+     function wZ(rr) {
+       const Lr = [rr];
+       for (let tr = 1; tr <= 4; tr++) tr > 1 && Lr.push(`${rr}|meta|rot${tr}`), Lr.push(`${rr}|meta|rot${tr}|Running`);
+       return Lr
+     }
+ 
+     function xZ(rr, Lr) {
+       return [Math.floor(rr[0] / Lr), Math.floor(rr[1] / Lr), Math.floor(rr[2] / Lr)]
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L85-L93` → after: `L16362-L16455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16362-L16455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L16362-L16455) · [Before (L85-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L85-L93)

```diff
-       const Ee = (0, Be.useRef)(null),
-         {
-           width: Ne,
-           height: Qe
-         } = (0, fe.b)(ee);
-       (0, Be.useEffect)((() => {
-         const Pe = Me(ee.current);
-         return Ee.current = Pe, () => {
-           Pe.close(), Ee.current = null
+       return `${rr},${Lr},${tr}`
+     }
+ 
+     function gZ(rr) {
+       const Lr = rr.split("|")[0];
+       if (!St(Lr)) return ZZ;
+       const tr = DL[Lr];
+       if (Lt(tr)) return vZ;
+       const pr = xe(rr);
+       return tt(tr) ? [
+         [-pr[0], -pr[1], -pr[2]]
+       ] : ls(tr) ? function(rr, Lr) {
+         const tr = rr[0] - 2 * Lr[0],
+           pr = rr[2] - 2 * Lr[2],
+           sr = [];
+         for (let Kr = -1; Kr <= 1; Kr++)
+ ... (78 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L95-L99` → after: `L16457-L16532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16457-L16532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L16457-L16532) · [Before (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L95-L99)

```diff
-       }), [ee, Me]), (0, Be.useEffect)((() => {
-         Ne <= 0 || Qe <= 0 || Ee.current.resize(Ne, Qe)
-       }), [Ne, Qe]), (0, Be.useEffect)((() => {
-         Ee.current.show(Pe)
-       }), [Pe])
+         return Lr.length > 0
+       }
+       scan(rr, Lr, tr) {
+         let [pr, sr, Kr] = tr;
+         const Cr = yB.i.EN,
+           br = this.hits;
+         br.length = 0;
+         const kr = rr.scanBlocks(pr, sr, Kr, pr + Cr, sr + Cr, Kr + Cr, this.offsetsIndexById, br),
+           Sr = [];
+         for (let Rr = 0; Rr < br.length; Rr += 4) Sr.push({
+           pos: [br[Rr], br[Rr + 1], br[Rr + 2]],
+           offsets: this.offsetsList[this.offsetsIndexById[br[Rr + 3]] - 1]
+         });
+         return Lr.machines = Sr, Lr.cellChunks = function(rr, Lr) {
+           const tr = new Set,
+             pr = [];
+ ... (60 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L101-L109` → after: `L16534-L17006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R16534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L16534-L17006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L16534-L17006) · [Before (L101-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L101-L109)

```diff
-   },
-   54953: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => ke,
-       h: () => Ke,
-       l: () => Fe
-     });
-     var Be = Pe(39621),
-       fe = Pe(41247);
+     const HZ = 1 / .6,
+       EZ = 200,
+       YZ = {
+         colours: [
+           [127, 233, 255],
+           [180, 140, 255]
+         ],
+         life: [.12, .22],
+         size: [.12, .2],
+         perBlock: 3
+       },
+       FZ = {
+         colours: [
+           [120, 255, 150],
+           [200, 255, 120]
+         ],
+ ... (457 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L112-L117` → after: `L17009-L17065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R17009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L17009-L17065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L17009-L17065) · [Before (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L112-L117)

```diff
-       let [Pe, Be, fe] = ee;
-       return [0, .5, 1].map((ee => ({
-         timeFraction: ee,
-         rotation: {
-           eN: "catmull-rom-spline",
-           point: [Pe, Be, fe + (.5 === ee ? Me : 0)]
+       const tr = rr.rows.find((rr => rr.current));
+       return nr(rr.tutorial) && null !== tr && void 0 !== tr && tr.item && Ms(tr) && Er(tr.item).includes(Lr) ? tr.item : null
+     }
+     const QZ = new class {
+       constructor(rr) {
+         this.select = rr, this.picks = new Map
+       }
+       open(rr, Lr, tr) {
+         const pr = GZ(Lr, rr);
+         null !== pr && this.iq(rr, pr, tr)
+       }
+       follow(rr, Lr) {
+         if (br())
+           for (const [tr, {
+               item: pr,
+               had: sr
+ ... (41 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L119` → after: `L17067-L17074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R17067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L17067-L17074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L17067-L17074) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L119)

```diff
-       })))
+         return tr
+       }(rr, Lr)))
+     }
+ 
+     function tv() {
+       return (0, Ts.B)(OK(Object.keys(Hr), TK)), () => {
+         (0, Ts.B)([])
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L124-L132` → after: `L17161-L17237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R17161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L17161-L17237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L17161-L17237) · [Before (L124-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L124-L132)

```diff
-         cE: 3200,
-         loop: !0,
-         sE: {
-           Root: {
-             timeline: [0, .5, 1].map((ee => ({
-               timeFraction: ee,
-               position: {
-                 eN: "catmull-rom-spline",
-                 point: [0, .5 === ee ? .18 : 0, 0]
+         message: rr,
+         itemNames: Lr([...new Set(tr)])
+       }
+     }
+     const Rv = "baf2MultiblockGuide";
+     const Nv = new Map;
+     const yv = function(rr, Lr, tr, sr) {
+       let {
+         localPlayerId: Kr
+       } = sr;
+       const Cr = new yb,
+         br = new Lq,
+         Sr = new kq,
+         Rr = new Cq(Sr),
+         Nr = (rr, Lr) => {
+           Lr ? Rr.observe(rr) : Rr.unobserve(rr)
+ ... (61 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L134-L141` → after: `L17239-L17264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R17239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L17239-L17264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L17239-L17264) · [Before (L134-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L134-L141)

```diff
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((ee => ({
-               timeFraction: ee,
-               rotation: {
-                 eN: "catmull-rom-spline",
-                 point: [0, .25 === ee ? .12 : .75 === ee ? -.12 : 0, 0]
+             }, Dr.P.whiteUiText)],
+             baf2ToastMs: 4e3,
+             baf2ToastStyle: "baf2ToastWarn"
+           })
+         };
+       or.onSizeNotTaken(Xr), Or.onSizeNotTaken(Xr);
+       const Mr = new Ba,
+         hr = new ma(Jr),
+         Gr = new Qa,
+         Qr = new be(Gr),
+         Vr = new ve,
+         Ur = new Fe,
+         rL = new Ae(Ur),
+         LL = new ze(Ur),
+         tL = Ur.lookSource(),
+         pL = new qZ({
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L143-L149` → after: `L17266-L17473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R17266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L17266-L17473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L17266-L17473) · [Before (L143-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L143-L149)

```diff
-             })))
-           },
-           ArmLeftMesh: {
-             timeline: Ee(ee, Pe)
-           },
-           ArmRightMesh: {
-             timeline: Ee(Me, -Pe)
+             }
+           }(er, Hr, Lr) : tL.line(rr, Lr),
+           version: () => tL.version() + Hr.version()
+         }, (rr => IB(Jr.all(), rr, (rr => nB(er, rr)))), (() => xr.get().tier)),
+         sL = new ia,
+         KL = new uZ,
+         CL = new nZ,
+         bL = nZ.blade(),
+         kL = new AZ,
+         SL = new zq,
+         RL = new hZ,
+         yL = new WZ,
+         qL = new JZ;
+       let BL = -1 / 0,
+         aL = 0,
+         eL = -1 / 0,
+ ... (192 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L154-L159` → after: `L17784-L17786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R17784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L17784-L17786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L17784-L17786) · [Before (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L154-L159)

```diff
-     const Qe = Ne([0, 0, 0], [0, 0, 0], .07),
-       Fe = (0, fe.c)((0, Be.h)(Qe), "mobIdle"),
-       ge = Ne([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       Ue = Ne([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       Ke = (0, fe.c)((0, Be.h)(ge), "gunReady"),
-       ke = (0, fe.c)((0, Be.h)(Ue), "gunAimed")
+     tr.d(Lr, {
+       c: () => pr
+     })
```

#### 18. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L161` → after: `L17788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R17788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L17788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L17788) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L161)

```diff
-   41247: (ee, Me, Pe) => {
+   40773: (rr, Lr, tr) => {
```

#### 19. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L169` → after: `L17848-L17849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R17848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L17848-L17849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L17848-L17849) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L169)

```diff
-       return Be.set(ee, Me), ee
+       const tr = sr(rr);
+       tr.hidden !== Lr && (tr.hidden = Lr, rr.hidden = Lr)
```

#### 20. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L172-L174` → after: `L17852-L17854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R17852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L17852-L17854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/288.js#L17852-L17854) · [Before (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/288.js#L172-L174)

```diff
-     function Ee(ee) {
-       var Me;
-       return null !== (Me = Be.get(ee)) && void 0 !== Me ? Me : null
+     function Cr(rr, Lr, tr) {
+       const pr = sr(rr);
+       pr.x === Lr && pr.y === tr || (pr.x = Lr, pr.y = tr, rr.style.translate = `${Lr}vw ${tr}vh`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4-L150` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/289.js#L4-L6) · [Before (L4-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/289.js#L4-L150)

```diff
-   55281: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       e: () => Ee
-     });
-     var Be = Pe(43112),
-       fe = Pe(55290);
-     class Ee {
-       constructor(ee, Me) {
-         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = Pe, this.vFe = [], this._maxBlockCapacity = Me || 64, this._selectionContent = new Be.c(1024), this._creationFunc = ee
-       }
-       update(ee, Me, Pe) {
-         fe.b._CreateBlocks(ee, Me, Pe, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
-       }
-       JEe(ee) {
-         for (let Me = 0; Me < this.blocks.length; Me++) {
- ... (131 more removed lines; see GitHub link above)
+   54596: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       PostMatchWinners: () => ar
```

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L152-L222` → after: `L8-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L8-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/289.js#L8-L75) · [Before (L152-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/289.js#L152-L222)

```diff
-     var Be = Pe(43100),
-       fe = Pe(39549),
-       Ee = Pe(43445),
-       Ne = Pe(55230),
-       Qe = Pe(43174),
-       Fe = Pe(39574),
-       ge = Pe(55281);
-     class Ue {
-       constructor(ee) {
-         this.name = Qe.d.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Ne.E(fe.v.Zero(), new fe.v(1, 1, 1)), (ee = ee || Fe.c.LastCreatedScene) && (this.PO = ee, this.PO.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.PO.getActiveSubMeshCandidat … [truncated]
-       }
-       register() {
-         this.PO.onMeshRemovedObservable.add((ee => {
-           const Me = this.PO.selectionOctree;
-           if (void 0 !== Me && null !== Me) {
-             const Pe = Me.vFe.indexOf(ee); - 1 !== Pe && Me.vFe.splice(Pe, 1)
- ... (55 more removed lines; see GitHub link above)
+     var pr = tr(72),
+       sr = tr(1218),
+       Kr = tr.n(sr),
+       Cr = tr(36010),
+       br = tr(54598),
+       kr = tr(54603),
+       Sr = tr(2282),
+       Rr = tr(1317),
+       Nr = tr(38851),
+       yr = tr(38857),
+       qr = tr(1423);
+ 
+     function Br(rr) {
+       return Cr.i.openMobLineup(rr)
+     }
+     const ar = (0, pr.memo)((function(rr) {
+ ... (52 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L224` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/289.js#L77) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/289.js#L224)

```diff
-   55230: (ee, Me, Pe) => {
+   54603: (rr, Lr, tr) => {
```

#### 4. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L226-L235` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/289.js#L79) · [Before (L226-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/289.js#L226-L235)

```diff
-       A: () => be,
-       E: () => Ke,
-       e: () => oe,
-       i: () => me,
-       j: () => de,
-       m: () => ie,
-       q: () => Ae,
-       u: () => ne,
-       v: () => De,
-       w: () => ve
+       d: () => Kr
```

#### 5. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L237-L455` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/289.js#L81-L82) · [Before (L237-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/289.js#L237-L455)

```diff
-     var Be = Pe(39558),
-       fe = Pe(39549),
-       Ee = Pe(39564),
-       Ne = Pe(43304),
-       Qe = Pe(43142),
-       Fe = Pe(39574),
-       ge = Pe(43192);
-     const Ue = {
-       internalPickerForMesh: void 0
-     };
-     class Ke {
-       constructor(ee, Me) {
-         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
-           fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Be.e;
-         this.origin = ee, this.direction = Me, this.length = Pe, this.epsilon = fe
-       }
- ... (203 more removed lines; see GitHub link above)
+     var pr = tr(72),
+       sr = tr(4122);
```

#### 6. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L457-L467` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/289.js#L84-L85) · [Before (L457-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/289.js#L457-L467)

```diff
-     function de(ee, Me, Pe, Be) {
-       const fe = Ke.Zero();
-       return me(ee, Me, Pe, fe, Be), fe
-     }
- 
-     function me(ee, Me, Pe, Be, Ee) {
-       if (!Qe.e) return ee;
-       const Ne = ee.xd();
-       if (!Ee && !(Ee = ee.activeCamera) && !(Ee = ee.cameraToUseForPointers)) throw new Error("Active camera not set");
-       const Fe = Ee.viewport,
-         ge = Ne.getRenderHeight(),
+     function Kr(rr, Lr, tr) {
+       const Kr = (0, pr.useRef)(null),
```

#### 7. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L473-L485` → after: `L89-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L89-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/289.js#L89-L99) · [Before (L473-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/289.js#L473-L485)

```diff
-         } = Fe.toGlobal(Ne.getRenderWidth(), ge),
-         de = fe.e.Identity(),
-         me = 1 / Ne.getHardwareScalingLevel();
-       return Me = Me * me - Ue, Pe = Pe * me - (ge - Ke - ie), Be.update(Me, Pe, ke, ie, de, de, Ee.getProjectionMatrix()), ee
-     }
- 
-     function Oe(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
-       return Re(ee, Pe, Be, Me(Be, Pe.enableDistantPicking), fe, Ee, Ne, Qe)
-     }
- 
-     function Re(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
-       const Fe = Me.intersects(Be, fe, Ne, Ee, Pe, Qe);
-       return Fe && Fe.hit ? !fe && null != ee && Fe.distance >= ee.distance ? null : Fe : null
+         } = (0, sr.c)(rr);
+       (0, pr.useEffect)((() => {
+         const tr = Lr(rr.current);
+         return Kr.current = tr, () => {
+           tr.close(), Kr.current = null
+         }
+       }), [rr, Lr]), (0, pr.useEffect)((() => {
+         Cr <= 0 || br <= 0 || Kr.current.resize(Cr, br)
+       }), [Cr, br]), (0, pr.useEffect)((() => {
+         Kr.current.show(tr)
+       }), [tr])
```

#### 8. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L489` → after: `L112-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/289.js#L112-L119) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/289.js#L489)

```diff
-       return "InstancedLinesMesh" === ee || "LinesMesh" === ee ? Me.intersectionThreshold : 0
+       let [tr, pr, sr] = rr;
+       return [0, .5, 1].map((rr => ({
+         timeFraction: rr,
+         rotation: {
+           RC: "catmull-rom-spline",
+           point: [tr, pr, sr + (.5 === rr ? Lr : 0)]
+         }
+       })))
```

#### 9. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L492-L498` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/289.js#L122) · [Before (L492-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/289.js#L492-L498)

```diff
-     function Ze(ee) {
-       const Me = ee.getClassName();
-       if ("GreasedLineMesh" === Me) return {
-         rawBoundingInfo: null,
-         intersectionThreshold: 0
-       };
-       const Pe = ee.rawBoundingInfo;
+     function Cr(rr, Lr, tr) {
```

#### 10. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L500-L541` → after: `L124-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L124-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/289.js#L124-L132) · [Before (L500-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/289.js#L500-L541)

```diff
-         rawBoundingInfo: Pe,
-         intersectionThreshold: Pe ? ue(Me, ee) : 0
-       }
-     }
- 
-     function Se(ee, Me, Pe, Be, fe) {
-       const Ee = ee(Pe, Me.enableDistantPicking);
-       return Ee.intersectsSphere(Be.GFe, fe) && Ee.intersectsBox(Be.boundingBox, fe) ? Ee : null
-     }
- 
-     function re(ee, Me, Pe, Be, Ee, Ne) {
-       let Fe = null;
-       const ge = !!(ee.activeCameras && ee.activeCameras.length > 1 && ee.cameraToUseForPointers !== ee.activeCamera),
-         Ke = ee.cameraToUseForPointers || ee.activeCamera,
-         ke = Ue.internalPickerForMesh || Oe,
-         ie = ke === Oe;
- ... (26 more removed lines; see GitHub link above)
+         KC: 3200,
+         loop: !0,
+         bC: {
+           Root: {
+             timeline: [0, .5, 1].map((rr => ({
+               timeFraction: rr,
+               position: {
+                 RC: "catmull-rom-spline",
+                 point: [0, .5 === rr ? .18 : 0, 0]
```

#### 11. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L543-L583` → after: `L134-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L134-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/289.js#L134-L141) · [Before (L543-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/289.js#L543-L583)

```diff
-             }
-           }
-         } else {
-           const ee = ke(Fe, Me, Ue, me, Be, Ee, Ne);
-           if (ee && (Fe = ee, Be)) return Fe
-         }
-       }
-       return Fe || new Qe.e
-     }
- 
-     function Ie(ee, Me, Pe, Be) {
-       if (!Qe.e) return null;
-       const Ee = [],
-         Ne = !!(ee.activeCameras && ee.activeCameras.length > 1 && ee.cameraToUseForPointers !== ee.activeCamera),
-         Fe = ee.cameraToUseForPointers || ee.activeCamera,
-         ge = Ue.internalPickerForMesh || Oe,
- ... (25 more removed lines; see GitHub link above)
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((rr => ({
+               timeFraction: rr,
+               rotation: {
+                 RC: "catmull-rom-spline",
+                 point: [0, .25 === rr ? .12 : .75 === rr ? -.12 : 0, 0]
```

#### 12. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L585` → after: `L143-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L143-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/289.js#L143-L149) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/289.js#L585)

```diff
-             }
+             })))
+           },
+           ArmLeftMesh: {
+             timeline: Kr(rr, tr)
+           },
+           ArmRightMesh: {
+             timeline: Kr(Lr, -tr)
```

#### 13. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L642-L904` → after: `L154-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/289.js#L154-L159) · [Before (L642-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/289.js#L642-L904)

```diff
-     Ke._TmpVector3 = (0, Ee.c)(6, fe.v.Zero), Ke._RayDistant = Ke.Zero(), Ke._Smallnum = 1e-8, Ke._Rayl = 1e9
-   },
-   55222: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       e: () => Ee.E
-     });
-     var Be = Pe(43100),
-       fe = Pe(43218),
-       Ee = Pe(55230);
-     let Ne = !1;
-     Ne || (Ne = !0, (0, Ee.e)(Be.d, fe.d), Be.d.prototype.createPickingRayToRef = function(ee, Me, Pe, Be, fe) {
-       let Ne = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Qe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-       return (0, Ee.m)(this, ee, Me, Pe, Be, fe, Ne, Qe)
-     }, Be.d.prototype.createPickingRayInCameraSpace = function(ee, Me, Pe) {
-       return (0, Ee.j)(this, ee, Me, Pe)
- ... (247 more removed lines; see GitHub link above)
+     const br = Cr([0, 0, 0], [0, 0, 0], .07),
+       kr = (0, sr.e)((0, pr.f)(br), "mobIdle"),
+       Sr = Cr([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       Rr = Cr([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       Nr = (0, sr.e)((0, pr.f)(Sr), "gunReady"),
+       yr = (0, sr.e)((0, pr.f)(Rr), "gunAimed")
```

#### 14. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L906` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/289.js#L161) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/289.js#L906)

```diff
-   41314: (ee, Me, Pe) => {
+   40987: (rr, Lr, tr) => {
```

#### 15. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L909-L952` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/289.js#L164) · [Before (L909-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/289.js#L909-L952)

```diff
-       f: () => Ee,
-       g: () => Ne,
-       i: () => Qe
-     });
-     var Be = Pe(39674);
-     class fe {
-       constructor(ee, Me, Pe) {
-         this.gradient = ee, this.color1 = Me, this.color2 = Pe
-       }
-       getColorToRef(ee) {
-         this.color2 ? Be.c.LerpToRef(this.color1, this.color2, Math.random(), ee) : ee.tV(this.color1)
-       }
-     }
-     class Ee {
-       constructor(ee, Me) {
-         this.gradient = ee, this.color = Me
- ... (28 more removed lines; see GitHub link above)
+       f: () => Kr
```

#### 16. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L954-L1145` → after: `L166-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L166-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/289.js#L166-L169) · [Before (L954-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/289.js#L954-L1145)

```diff
-     var Be = Pe(39549),
-       fe = Pe(39582),
-       Ee = Pe(41285);
-     class Ne {
-       constructor() {
-         this.direction1 = new Be.v(0, 1, 0), this.direction2 = new Be.v(0, 1, 0), this.minEmitBox = new Be.v(-.5, -.5, -.5), this.maxEmitBox = new Be.v(.5, .5, .5)
-       }
-       startDirectionFunction(ee, Me, Pe, Ee) {
-         const Ne = (0, fe.RandomRange)(this.direction1.x, this.direction2.x),
-           Qe = (0, fe.RandomRange)(this.direction1.y, this.direction2.y),
-           Fe = (0, fe.RandomRange)(this.direction1.z, this.direction2.z);
-         if (Ee) return Me.x = Ne, Me.y = Qe, void(Me.z = Fe);
-         Be.v.TransformNormalFromFloatsToRef(Ne, Qe, Fe, ee, Me)
-       }
-       startPositionFunction(ee, Me, Pe, Ee) {
-         const Ne = (0, fe.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
- ... (176 more removed lines; see GitHub link above)
+     const pr = new WeakMap;
+ 
+     function sr(rr, Lr) {
+       return pr.set(rr, Lr), rr
```

#### 17. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1147-L1193` → after: `L171-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/289.js#L171-L174) · [Before (L1147-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/289.js#L1147-L1193)

```diff
-     class me {
-       constructor() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.radius = ee, this.radiusRange = Me, this.directionRandomizer = Pe
-       }
-       startDirectionFunction(ee, Me, Pe, Be) {
-         const fe = Pe.position.subtract(ee.getTranslation()).normalize(),
-           Ne = (0, ie.RandomRange)(0, this.directionRandomizer),
-           Qe = (0, ie.RandomRange)(0, this.directionRandomizer),
-           Fe = (0, ie.RandomRange)(0, this.directionRandomizer);
-         fe.x += Ne, fe.y += Qe, fe.z += Fe, fe.normalize(), Be ? Me.tV(fe) : Ee.v.TransformNormalFromFloatsToRef(fe.x, fe.y, fe.z, ee, Me)
-       }
-       startPositionFunction(ee, Me, Pe, Be) {
-         const fe = this.radius - (0, ie.RandomRange)(0, this.radius * this.radiusRange),
- ... (31 more removed lines; see GitHub link above)
+ 
+     function Kr(rr) {
+       var Lr;
+       return null !== (Lr = pr.get(rr)) && void 0 !== Lr ? Lr : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L4)

```diff
-   43894: (ee, Me, Pe) => {
+   54898: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L6-L8)

```diff
-       c: () => Ne,
-       e: () => Ue,
-       h: () => ge
+       e: () => Kr
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L10-L28` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L8-L9) · [Before (L10-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L10-L28)

```diff
-     var Be, fe = Pe(39582),
-       Ee = Pe(39549);
-     ! function(ee) {
-       ee[ee.CW = 0] = "CW", ee[ee.CCW = 1] = "CCW"
-     }(Be || (Be = {}));
-     class Ne {
-       static Interpolate(ee, Me, Pe, Be, fe) {
-         if (0 === ee) return 0;
-         const Ee = 1 - 3 * Be + 3 * Me,
-           Ne = 3 * Be - 6 * Me,
-           Qe = 3 * Me;
-         let Fe = ee;
-         for (let ge = 0; ge < 5; ge++) {
-           const Me = Fe * Fe;
-           Fe -= (Ee * (Me * Fe) + Ne * Me + Qe * Fe - ee) * (1 / (3 * Ee * Me + 2 * Ne * Fe + Qe)), Fe = Math.min(1, Math.max(0, Fe))
-         }
- ... (3 more removed lines; see GitHub link above)
+     var pr = tr(42879),
+       sr = tr(54901);
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L30-L31` → after: `L11-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L11-L13) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L30-L31)

```diff
-       constructor(ee) {
-         this._radians = ee, this._radians < 0 && (this._radians += 2 * Math.PI)
+       constructor(rr, Lr) {
+         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.maxDepth = tr, this.Gkr = [], this._maxBlockCapacity = Lr || 64, this._selectionContent = new pr.b(1024), this._creationFunc = rr
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L33-L34` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L15-L16) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L33-L34)

```diff
-       degrees() {
-         return 180 * this._radians / Math.PI
+       update(rr, Lr, tr) {
+         sr.e._CreateBlocks(rr, Lr, tr, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
```

#### 6. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L36-L37` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L18-L21) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L36-L37)

```diff
-       radians() {
-         return this._radians
+       mKr(rr) {
+         for (let Lr = 0; Lr < this.blocks.length; Lr++) {
+           this.blocks[Lr].addEntry(rr)
+         }
```

#### 7. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L39-L42` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L23-L26) · [Before (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L39-L42)

```diff
-       static BetweenTwoPoints(ee, Me) {
-         const Pe = Me.subtract(ee),
-           Be = Math.atan2(Pe.y, Pe.x);
-         return new Qe(Be)
+       Tm(rr) {
+         for (let Lr = 0; Lr < this.blocks.length; Lr++) {
+           this.blocks[Lr].removeEntry(rr)
+         }
```

#### 8. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L44-L51` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L28-L33) · [Before (L44-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L44-L51)

```diff
-       static BetweenTwoVectors(ee, Me) {
-         let Pe = ee.lengthSquared() * Me.lengthSquared();
-         if (0 === Pe) return new Qe(Math.PI / 2);
-         Pe = Math.sqrt(Pe);
-         let Be = ee.dot(Me) / Pe;
-         Be = (0, fe.Clamp)(Be, -1, 1);
-         const Ee = Math.acos(Be);
-         return new Qe(Ee)
+       select(rr, Lr) {
+         this._selectionContent.reset();
+         for (let tr = 0; tr < this.blocks.length; tr++) {
+           this.blocks[tr].select(rr, this._selectionContent, Lr)
+         }
+         return Lr ? this._selectionContent.concat(this.Gkr) : this._selectionContent.concatWithNoDuplicate(this.Gkr), this._selectionContent
```

#### 9. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L53-L54` → after: `L35-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L35-L40) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L53-L54)

```diff
-       static FromRadians(ee) {
-         return new Qe(ee)
+       intersects(rr, Lr, tr) {
+         this._selectionContent.reset();
+         for (let pr = 0; pr < this.blocks.length; pr++) {
+           this.blocks[pr].intersects(rr, Lr, this._selectionContent, tr)
+         }
+         return tr ? this._selectionContent.concat(this.Gkr) : this._selectionContent.concatWithNoDuplicate(this.Gkr), this._selectionContent
```

#### 10. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L56-L57` → after: `L42-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L42-L47) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L56-L57)

```diff
-       static FromDegrees(ee) {
-         return new Qe(ee * Math.PI / 180)
+       intersectsRay(rr) {
+         this._selectionContent.reset();
+         for (let Lr = 0; Lr < this.blocks.length; Lr++) {
+           this.blocks[Lr].intersectsRay(rr, this._selectionContent)
+         }
+         return this._selectionContent.concatWithNoDuplicate(this.Gkr), this._selectionContent
```

#### 11. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L60-L72` → after: `L50-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L50-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L50-L54) · [Before (L60-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L60-L72)

```diff
-     class Fe {
-       constructor(ee, Me, Pe) {
-         this.startPoint = ee, this.midPoint = Me, this.endPoint = Pe;
-         const Be = Math.pow(Me.x, 2) + Math.pow(Me.y, 2),
-           fe = (Math.pow(ee.x, 2) + Math.pow(ee.y, 2) - Be) / 2,
-           Ne = (Be - Math.pow(Pe.x, 2) - Math.pow(Pe.y, 2)) / 2,
-           Fe = (ee.x - Me.x) * (Me.y - Pe.y) - (Me.x - Pe.x) * (ee.y - Me.y);
-         this.centerPoint = new Ee.s((fe * (Me.y - Pe.y) - Ne * (ee.y - Me.y)) / Fe, ((ee.x - Me.x) * Ne - (Me.x - Pe.x) * fe) / Fe), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = Qe.BetweenTwoPoints(this.centerPoint, this.startPoint);
-         const ge = this.startAngle.degrees();
-         let Ue = Qe.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
-           Ke = Qe.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
-         Ue - ge > 180 && (Ue -= 360), Ue - ge < -180 && (Ue += 360), Ke - Ue > 180 && (Ke -= 360), Ke - Ue < -180 && (Ke += 360), this.orientation = Ue - ge < 0 ? 0 : 1, this.angle = Qe.FromDegrees(0 === this.orientation ? ge - Ke : Ke - ge)
-       }
+     Kr.CreationFuncForMeshes = (rr, Lr) => {
+       const tr = rr.YG();
+       !rr.isBlocked && tr.boundingBox.intersectsMinMax(Lr.Akr, Lr.Okr) && Lr.entries.push(rr)
+     }, Kr.CreationFuncForSubMeshes = (rr, Lr) => {
+       rr.YG().boundingBox.intersectsMinMax(Lr.Akr, Lr.Okr) && Lr.entries.push(rr)
```

#### 12. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L75-L99` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L64-L65) · [Before (L75-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L75-L99)

```diff
-       constructor(ee, Me) {
-         this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new Ee.s(ee, Me))
-       }
-       addLineTo(ee, Me) {
-         if (this.closed) return this;
-         const Pe = new Ee.s(ee, Me),
-           Be = this._points[this._points.length - 1];
-         return this._points.push(Pe), this._length += Pe.subtract(Be).length(), this
-       }
-       addArcTo(ee, Me, Pe, Be) {
-         let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
-         if (this.closed) return this;
-         const Ne = this._points[this._points.length - 1],
-           Qe = new Ee.s(ee, Me),
-           ge = new Ee.s(Pe, Be),
-           Ue = new Fe(Ne, Qe, ge);
- ... (9 more removed lines; see GitHub link above)
+       constructor(rr, Lr, tr, pr, sr, Kr) {
+         this.entries = [], this.Qkr = new Array, this._capacity = tr, this._depth = pr, this._maxDepth = sr, this._creationFunc = Kr, this._minPoint = rr, this._maxPoint = Lr, this.Qkr.push(rr.clone()), this.Qkr.push(Lr.clone()), this.Qkr.push(rr.clone()), this.Qkr[2].x = Lr.x, t … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L101-L110` → after: `L67-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L67-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L67-L87) · [Before (L101-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L101-L110)

```diff
-       addQuadraticCurveTo(ee, Me, Pe, Be) {
-         let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
-         if (this.closed) return this;
-         const Ee = (ee, Me, Pe, Be) => (1 - ee) * (1 - ee) * Me + 2 * ee * (1 - ee) * Pe + ee * ee * Be,
-           Ne = this._points[this._points.length - 1];
-         for (let Qe = 0; Qe <= fe; Qe++) {
-           const Fe = Qe / fe,
-             ge = Ee(Fe, Ne.x, ee, Pe),
-             Ue = Ee(Fe, Ne.y, Me, Be);
-           this.addLineTo(ge, Ue)
+       get Ky() {
+         return this._capacity
+       }
+       get Akr() {
+         return this._minPoint
+       }
+       get Okr() {
+         return this._maxPoint
+       }
+       addEntry(rr) {
+         if (this.blocks)
+           for (let Lr = 0; Lr < this.blocks.length; Lr++) {
+             this.blocks[Lr].addEntry(rr)
+           } else this._creationFunc(rr, this), this.entries.length > this.Ky && this._depth < this._maxDepth && this.createInnerBlocks()
+       }
+       removeEntry(rr) {
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L112` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L89-L90) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L112)

```diff
-         return this
+         const Lr = this.entries.indexOf(rr);
+         Lr > -1 && this.entries.splice(Lr, 1)
```

#### 15. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L114-L123` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L92-L95) · [Before (L114-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L114-L123)

```diff
-       addBezierCurveTo(ee, Me, Pe, Be, fe, Ee) {
-         let Ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
-         if (this.closed) return this;
-         const Qe = (ee, Me, Pe, Be, fe) => (1 - ee) * (1 - ee) * (1 - ee) * Me + 3 * ee * (1 - ee) * (1 - ee) * Pe + 3 * ee * ee * (1 - ee) * Be + ee * ee * ee * fe,
-           Fe = this._points[this._points.length - 1];
-         for (let ge = 0; ge <= Ne; ge++) {
-           const Ue = ge / Ne,
-             Ke = Qe(Ue, Fe.x, ee, Pe, fe),
-             ke = Qe(Ue, Fe.y, Me, Be, Ee);
-           this.addLineTo(Ke, ke)
+       addEntries(rr) {
+         for (let Lr = 0; Lr < rr.length; Lr++) {
+           const tr = rr[Lr];
+           this.addEntry(tr)
```

#### 16. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L127-L142` → after: `L98-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L98-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L98-L102) · [Before (L127-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L127-L142)

```diff
-       isPointInside(ee) {
-         let Me = !1;
-         const Pe = this._points.length;
-         for (let Be = Pe - 1, fe = 0; fe < Pe; Be = fe++) {
-           let Pe = this._points[Be],
-             Ee = this._points[fe],
-             Ne = Ee.x - Pe.x,
-             Qe = Ee.y - Pe.y;
-           if (Math.abs(Qe) > Number.EPSILON) {
-             if (Qe < 0 && (Pe = this._points[fe], Ne = -Ne, Ee = this._points[Be], Qe = -Qe), ee.y < Pe.y || ee.y > Ee.y) continue;
-             if (ee.y === Pe.y && ee.x === Pe.x) return !0;
-             {
-               const Be = Qe * (ee.x - Pe.x) - Ne * (ee.y - Pe.y);
-               if (0 === Be) return !0;
-               if (Be < 0) continue;
-               Me = !Me
+       select(rr, Lr, tr) {
+         if (sr.c.IsInFrustum(this.Qkr, rr)) {
+           if (this.blocks) {
+             for (let pr = 0; pr < this.blocks.length; pr++) {
+               this.blocks[pr].select(rr, Lr, tr)
```

#### 17. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L144-L146` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L104) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L144-L146)

```diff
-           } else {
-             if (ee.y !== Pe.y) continue;
-             if (Ee.x <= ee.x && ee.x <= Pe.x || Pe.x <= ee.x && ee.x <= Ee.x) return !0
+             return
```

#### 18. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L151-L152` → after: `L109-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L109-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L109-L118) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L151-L152)

```diff
-       close() {
-         return this.closed = !0, this
+       intersects(rr, Lr, tr, pr) {
+         if (sr.c.IntersectsSphere(this._minPoint, this._maxPoint, rr, Lr)) {
+           if (this.blocks) {
+             for (let sr = 0; sr < this.blocks.length; sr++) {
+               this.blocks[sr].intersects(rr, Lr, tr, pr)
+             }
+             return
+           }
+           pr ? tr.concat(this.entries) : tr.concatWithNoDuplicate(this.entries)
+         }
```

#### 19. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L154-L158` → after: `L120-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L120-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L120-L128) · [Before (L154-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L154-L158)

```diff
-       length() {
-         let ee = this._length;
-         if (this.closed) {
-           const Me = this._points[this._points.length - 1];
-           ee += this._points[0].subtract(Me).length()
+       intersectsRay(rr, Lr) {
+         if (rr.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
+           if (this.blocks) {
+             for (let tr = 0; tr < this.blocks.length; tr++) {
+               this.blocks[tr].intersectsRay(rr, Lr)
+             }
+             return
+           }
+           Lr.concatWithNoDuplicate(this.entries)
```

#### 20. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L162-L166` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L131-L132) · [Before (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L162-L166)

```diff
-       area() {
-         const ee = this._points.length;
-         let Me = 0;
-         for (let Pe = ee - 1, Be = 0; Be < ee; Pe = Be++) Me += this._points[Pe].x * this._points[Be].y - this._points[Be].x * this._points[Pe].y;
-         return .5 * Me
+       createInnerBlocks() {
+         Kr._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
```

#### 21. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L168-L169` → after: `L134-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L134-L144) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L168-L169)

```diff
-       getPoints() {
-         return this._points
+       static _CreateBlocks(rr, Lr, tr, sr, Cr, br, kr, Sr) {
+         kr.blocks = new Array;
+         const Rr = new pr.r((Lr.x - rr.x) / 2, (Lr.y - rr.y) / 2, (Lr.z - rr.z) / 2);
+         for (let pr = 0; pr < 2; pr++)
+           for (let Lr = 0; Lr < 2; Lr++)
+             for (let Nr = 0; Nr < 2; Nr++) {
+               const yr = rr.add(Rr.multiplyByFloats(pr, Lr, Nr)),
+                 qr = rr.add(Rr.multiplyByFloats(pr + 1, Lr + 1, Nr + 1)),
+                 Br = new Kr(yr, qr, sr, Cr + 1, br, Sr);
+               Br.addEntries(tr), kr.blocks.push(Br)
+             }
```

#### 22. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L171-L183` → after: `L146-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L146-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L146-L167) · [Before (L171-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L171-L183)

```diff
-       getPointAtLengthPosition(ee) {
-         if (ee < 0 || ee > 1) return Ee.s.Zero();
-         const Me = ee * this.length();
-         let Pe = 0;
-         for (let Be = 0; Be < this._points.length; Be++) {
-           const ee = (Be + 1) % this._points.length,
-             fe = this._points[Be],
-             Ne = this._points[ee].subtract(fe),
-             Qe = Ne.length() + Pe;
-           if (Me >= Pe && Me <= Qe) {
-             const ee = Ne.normalize(),
-               Be = Me - Pe;
-             return new Ee.s(fe.x + ee.x * Be, fe.y + ee.y * Be)
+     }
+   },
+   54908: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       d: () => Rr
+     });
+     var pr = tr(42863),
+       sr = tr(39282),
+       Kr = tr(43219),
+       Cr = tr(54847),
+       br = tr(42935),
+       kr = tr(39303),
+       Sr = tr(54898);
+     class Rr {
+       constructor(rr) {
+         this.name = br.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Cr.F(sr.r.Zero(), new sr.r(1, 1, 1)), (rr = rr || kr.c.LastCreatedScene) && (this.Se = rr, this.Se.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.Se.getActiveSubMeshCandidat … [truncated]
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L185` → after: `L169-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L169-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L169-L179) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L185)

```diff
-           Pe = Qe
+         })), this.Se.onMeshImportedObservable.add((rr => {
+           const Lr = this.Se.selectionOctree;
+           void 0 !== Lr && null !== Lr && Lr.mKr(rr)
+         }))
+       }
+       getActiveMeshCandidates() {
+         return this.Se.tSr?.select(this.Se.frustumPlanes) || this.Se._getDefaultMeshCandidates()
+       }
+       getActiveSubMeshCandidates(rr) {
+         if (rr._submeshesOctree && rr.useOctreeForRenderingSelection) {
+           return rr._submeshesOctree.select(this.Se.frustumPlanes)
```

#### 24. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L187` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L181) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L187)

```diff
-         return Ee.s.Zero()
+         return this.Se._getDefaultSubMeshCandidates(rr)
```

#### 25. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L189-L190` → after: `L183-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L183-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L183-L195) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L189-L190)

```diff
-       static StartingAt(ee, Me) {
-         return new ge(ee, Me)
+       getIntersectingSubMeshCandidates(rr, Lr) {
+         if (rr._submeshesOctree && rr.useOctreeForPicking) {
+           Cr.F.TransformToRef(Lr, rr.getWorldMatrix(), this._tempRay);
+           return rr._submeshesOctree.intersectsRay(this._tempRay)
+         }
+         return this.Se._getDefaultSubMeshCandidates(rr)
+       }
+       getCollidingSubMeshCandidates(rr, Lr) {
+         if (rr._submeshesOctree && rr.useOctreeForCollisions) {
+           const tr = Lr._velocityWorldLength + Math.max(Lr._radius.x, Lr._radius.y, Lr._radius.z);
+           return rr._submeshesOctree.intersects(Lr._basePointWorld, tr)
+         }
+         return this.Se._getDefaultSubMeshCandidates(rr)
```

#### 26. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L194-L199` → after: `L248-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L248-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L248-L251) · [Before (L194-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L194-L199)

```diff
-       static CreateQuadraticBezier(ee, Me, Pe, Be) {
-         Be = Be > 2 ? Be : 3;
-         const fe = [],
-           Ne = (ee, Me, Pe, Be) => (1 - ee) * (1 - ee) * Me + 2 * ee * (1 - ee) * Pe + ee * ee * Be;
-         for (let Qe = 0; Qe <= Be; Qe++) fe.push(new Ee.v(Ne(Qe / Be, ee.x, Me.x, Pe.x), Ne(Qe / Be, ee.y, Me.y, Pe.y), Ne(Qe / Be, ee.z, Me.z, Pe.z)));
-         return new Ue(fe)
+       constructor(rr, Lr) {
+         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
+           sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pr.b;
+         this.origin = rr, this.direction = Lr, this.length = tr, this.epsilon = sr
```

#### 27. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L201-L206` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L253-L254) · [Before (L201-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L201-L206)

```diff
-       static CreateCubicBezier(ee, Me, Pe, Be, fe) {
-         fe = fe > 3 ? fe : 4;
-         const Ne = [],
-           Qe = (ee, Me, Pe, Be, fe) => (1 - ee) * (1 - ee) * (1 - ee) * Me + 3 * ee * (1 - ee) * (1 - ee) * Pe + 3 * ee * ee * (1 - ee) * Be + ee * ee * ee * fe;
-         for (let Fe = 0; Fe <= fe; Fe++) Ne.push(new Ee.v(Qe(Fe / fe, ee.x, Me.x, Pe.x, Be.x), Qe(Fe / fe, ee.y, Me.y, Pe.y, Be.y), Qe(Fe / fe, ee.z, Me.z, Pe.z, Be.z)));
-         return new Ue(Ne)
+       clone() {
+         return new Nr(this.origin.clone(), this.direction.clone(), this.length)
```

#### 28. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L208-L212` → after: `L256-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L256-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L256-L271) · [Before (L208-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L208-L212)

```diff
-       static CreateHermiteSpline(ee, Me, Pe, Be, fe) {
-         const Ne = [],
-           Qe = 1 / fe;
-         for (let Fe = 0; Fe <= fe; Fe++) Ne.push(Ee.v.Hermite(ee, Me, Pe, Be, Fe * Qe));
-         return new Ue(Ne)
+       intersectsBoxMinMax(rr, Lr) {
+         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const pr = Nr._TmpVector3[0].jtr(rr.x - tr, rr.y - tr, rr.z - tr),
+           sr = Nr._TmpVector3[1].jtr(Lr.x + tr, Lr.y + tr, Lr.z + tr);
+         let Kr, Cr, br, kr, Sr = 0,
+           Rr = Number.MAX_VALUE;
+         if (Math.abs(this.direction.x) < 1e-7) {
+           if (this.origin.x < pr.x || this.origin.x > sr.x) return !1
+         } else if (Kr = 1 / this.direction.x, Cr = (pr.x - this.origin.x) * Kr, br = (sr.x - this.origin.x) * Kr, br === -1 / 0 && (br = 1 / 0), Cr > br && (kr = Cr, Cr = br, br = kr), Sr = Math.max(Cr, Sr), Rr = Math.min(br, Rr), Sr > Rr) return !1;
+         if (Math.abs(this.direction.y) < 1e-7) {
+           if (this.origin.y < pr.y || this.origin.y > sr.y) return !1
+         } else if (Kr = 1 / this.direction.y, Cr = (pr.y - this.origin.y) * Kr, br = (sr.y - this.origin.y) * Kr, br === -1 / 0 && (br = 1 / 0), Cr > br && (kr = Cr, Cr = br, br = kr), Sr = Math.max(Cr, Sr), Rr = Math.min(br, Rr), Sr > Rr) return !1;
+         if (Math.abs(this.direction.z) < 1e-7) {
+           if (this.origin.z < pr.z || this.origin.z > sr.z) return !1
+         } else if (Kr = 1 / this.direction.z, Cr = (pr.z - this.origin.z) * Kr, br = (sr.z - this.origin.z) * Kr, br === -1 / 0 && (br = 1 / 0), Cr > br && (kr = Cr, Cr = br, br = kr), Sr = Math.max(Cr, Sr), Rr = Math.min(br, Rr), Sr > Rr) return !1;
+         return !0
```

#### 29. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L214-L222` → after: `L273-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L273-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L273-L323) · [Before (L214-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L214-L222)

```diff
-       static CreateCatmullRomSpline(ee, Me, Pe) {
-         const Be = [],
-           fe = 1 / Me;
-         let Ne = 0;
-         if (Pe) {
-           const Pe = ee.length;
-           for (let Qe = 0; Qe < Pe; Qe++) {
-             Ne = 0;
-             for (let Fe = 0; Fe < Me; Fe++) Be.push(Ee.v.CatmullRom(ee[Qe % Pe], ee[(Qe + 1) % Pe], ee[(Qe + 2) % Pe], ee[(Qe + 3) % Pe], Ne)), Ne += fe
+       intersectsBox(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this.intersectsBoxMinMax(rr.minimum, rr.maximum, Lr)
+       }
+       intersectsSphere(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const tr = rr.center.x - this.origin.x,
+           pr = rr.center.y - this.origin.y,
+           sr = rr.center.z - this.origin.z,
+           Kr = tr * tr + pr * pr + sr * sr,
+           Cr = rr.radius + Lr,
+           br = Cr * Cr;
+         if (Kr <= br) return !0;
+         const kr = tr * this.direction.x + pr * this.direction.y + sr * this.direction.z;
+         if (kr < 0) return !1;
+         return Kr - kr * kr <= br
+ ... (35 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L224-L231` → after: `L325-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L325-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L325-L331) · [Before (L224-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L224-L231)

```diff
-           Be.push(Be[0])
-         } else {
-           const Pe = [];
-           Pe.push(ee[0].clone()), Pe.push(...ee), Pe.push(ee[ee.length - 1].clone());
-           let Qe = 0;
-           for (; Qe < Pe.length - 3; Qe++) {
-             Ne = 0;
-             for (let ee = 0; ee < Me; ee++) Be.push(Ee.v.CatmullRom(Pe[Qe], Pe[Qe + 1], Pe[Qe + 2], Pe[Qe + 3], Ne)), Ne += fe
+           case "x": {
+             const rr = (this.origin.x - Lr) / this.direction.x;
+             return rr > 0 ? null : new sr.r(Lr, this.origin.y + this.direction.y * -rr, this.origin.z + this.direction.z * -rr)
+           }
+           case "z": {
+             const rr = (this.origin.z - Lr) / this.direction.z;
+             return rr > 0 ? null : new sr.r(this.origin.x + this.direction.x * -rr, this.origin.y + this.direction.y * -rr, Lr)
```

#### 31. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L233` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L333-L334) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L233)

```diff
-           Qe--, Be.push(Ee.v.CatmullRom(Pe[Qe], Pe[Qe + 1], Pe[Qe + 2], Pe[Qe + 3], Ne))
+           default:
+             return null
```

#### 32. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L237-L239` → after: `L337-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L337-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L337-L339) · [Before (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L237-L239)

```diff
-       static ArcThru3Points(ee, Me, Pe) {
-         let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
-           fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+       xSr(rr, Lr, tr) {
+         let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           Kr = arguments.length > 4 ? arguments[4] : void 0,
```

#### 33. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L241-L269` → after: `L341-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L341-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L341-L348) · [Before (L241-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L241-L269)

```diff
-         const Qe = [],
-           Fe = Me.subtract(ee),
-           ge = Pe.subtract(Me),
-           Ke = ee.subtract(Pe),
-           ke = Ee.v.Cross(Fe, ge),
-           ie = ke.length();
-         if (ie < Math.pow(10, -8)) return new Ue(Qe);
-         const de = Fe.lengthSquared(),
-           me = ge.lengthSquared(),
-           Oe = Ke.lengthSquared(),
-           Re = ke.lengthSquared(),
-           ue = .5 * Fe.length() * ge.length() * Ke.length() / ie,
-           Ze = -.5 * me * Ee.v.Dot(Fe, Ke) / Re,
-           Se = -.5 * Oe * Ee.v.Dot(Fe, ge) / Re,
-           re = -.5 * de * Ee.v.Dot(ge, Ke) / Re,
-           Ie = ee.scale(Ze).add(Me.scale(Se)).add(Pe.scale(re)),
- ... (13 more removed lines; see GitHub link above)
+         const br = sr.k.Matrix[0];
+         return rr.getWorldMatrix().invertToRef(br), this._tmpRay ? Nr.TransformToRef(this, br, this._tmpRay) : this._tmpRay = Nr.Transform(this, br), rr.intersects(this._tmpRay, Lr, tr, pr, Kr, Cr)
+       }
+       intersectsMeshes(rr, Lr, tr) {
+         tr ? tr.length = 0 : tr = [];
+         for (let pr = 0; pr < rr.length; pr++) {
+           const sr = this.xSr(rr[pr], Lr);
+           sr.hit && tr.push(sr)
```

#### 34. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L271` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L350) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L271)

```diff
-         return new Ue(Qe)
+         return tr.sort(this._comparePickingInfo), tr
```

#### 35. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L273-L274` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L352-L353) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L273-L274)

```diff
-       constructor(ee) {
-         this._length = 0, this._points = ee, this._length = this._computeLength(ee)
+       _comparePickingInfo(rr, Lr) {
+         return rr.distance < Lr.distance ? -1 : rr.distance > Lr.distance ? 1 : 0
```

#### 36. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L276-L277` → after: `L355-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L355-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L355-L379) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L276-L277)

```diff
-       getPoints() {
-         return this._points
+       intersectionSegment(rr, Lr, tr) {
+         const pr = this.origin,
+           Kr = sr.k.ra[0],
+           Cr = sr.k.ra[1],
+           br = sr.k.ra[2],
+           kr = sr.k.ra[3];
+         Lr.subtractToRef(rr, Kr), this.direction.scaleToRef(Nr._Rayl, br), pr.addToRef(br, Cr), rr.subtractToRef(pr, kr);
+         const Sr = sr.r.Dot(Kr, Kr),
+           Rr = sr.r.Dot(Kr, br),
+           yr = sr.r.Dot(br, br),
+           qr = sr.r.Dot(Kr, kr),
+           Br = sr.r.Dot(br, kr),
+           ar = Sr * yr - Rr * Rr;
+         let er, Zr, vr = ar,
+           wr = ar;
+         ar < Nr._Smallnum ? (er = 0, vr = 1, Zr = Br, wr = yr) : (er = Rr * Br - yr * qr, Zr = Sr * Br - Rr * qr, er < 0 ? (er = 0, Zr = Br, wr = yr) : er > vr && (er = vr, Zr = Br + Rr, wr = yr)), Zr < 0 ? (Zr = 0, -qr < 0 ? er = 0 : -qr > Sr ? er = vr : (er = -qr, vr = Sr)) : Z … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L279-L280` → after: `L381-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L381-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L381-L387) · [Before (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L279-L280)

```diff
-       length() {
-         return this._length
+       update(rr, Lr, tr, pr, Kr, Cr, br) {
+         if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
+           Nr._RayDistant || (Nr._RayDistant = Nr.Zero()), Nr._RayDistant.unprojectRayToRef(rr, Lr, tr, pr, sr.c.IdentityReadOnly, Cr, br);
+           const kr = sr.k.Matrix[0];
+           Kr.invertToRef(kr), Nr.TransformToRef(Nr._RayDistant, kr, this)
+         } else this.unprojectRayToRef(rr, Lr, tr, pr, Kr, Cr, br);
+         return this
```

#### 38. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L282-L287` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L389-L390) · [Before (L282-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L282-L287)

```diff
-       continue (ee) {
-         const Me = this._points[this._points.length - 1],
-           Pe = this._points.slice(),
-           Be = ee.getPoints();
-         for (let fe = 1; fe < Be.length; fe++) Pe.push(Be[fe].subtract(Be[0]).add(Me));
-         return new Ue(Pe)
+       static Zero() {
+         return new Nr(sr.r.Zero(), sr.r.Zero())
```

#### 39. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L289-L291` → after: `L392-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L392-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L392-L418) · [Before (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L289-L291)

```diff
-       _computeLength(ee) {
-         let Me = 0;
-         for (let Pe = 1; Pe < ee.length; Pe++) Me += ee[Pe].subtract(ee[Pe - 1]).length();
+       static CreateNew(rr, Lr, tr, pr, sr, Kr, Cr) {
+         return Nr.Zero().update(rr, Lr, tr, pr, sr, Kr, Cr)
+       }
+       static CreateNewFromTo(rr, Lr) {
+         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sr.c.IdentityReadOnly;
+         const pr = new Nr(new sr.r(0, 0, 0), new sr.r(0, 0, 0));
+         return Nr.CreateFromToToRef(rr, Lr, pr, tr)
+       }
+       static CreateFromToToRef(rr, Lr, tr) {
+         let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sr.c.IdentityReadOnly;
+         tr.origin.gJ(rr);
+         const Kr = Lr.subtractToRef(rr, tr.direction),
+           Cr = Math.sqrt(Kr.x * Kr.x + Kr.y * Kr.y + Kr.z * Kr.z);
+         return tr.length = Cr, tr.direction.normalize(), Nr.TransformToRef(tr, pr, tr)
+       }
+       static Transform(rr, Lr) {
+ ... (11 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L296` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L673) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L296)

```diff
-   41285: (ee, Me, Pe) => {
+   54855: (rr, Lr, tr) => {
```

#### 41. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L300-L303` → after: `L677-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L677-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L677-L913) · [Before (L300-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L300-L303)

```diff
-     var Be = Pe(41287);
-     const fe = (ee, Me, Pe) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : Pe && "object" === typeof ee ? {
-       ...ee
-     } : null : ee.clone(Me) : null;
+     var pr = tr(42778),
+       sr = tr(42784),
+       Kr = tr(39282),
+       Cr = tr(43042),
+       br = tr(54862),
+       kr = tr(42988),
+       Sr = tr(39332);
+     let Rr = (() => {
+         var rr;
+         let Lr, tr, kr, Sr, Rr, Nr, yr, qr, Br = br.e,
+           ar = [],
+           er = [],
+           Zr = [],
+           vr = [],
+           wr = [],
+           xr = [],
+ ... (221 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L305-L318` → after: `L915-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L915-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L915-L938) · [Before (L305-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L305-L318)

```diff
-       static DeepCopy(ee, Me, Pe, Ee) {
-         let Ne = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const Qe = function(ee) {
-           const Me = [];
-           do {
-             const Pe = Object.getOwnPropertyNames(ee);
-             for (const ee of Pe) - 1 === Me.indexOf(ee) && Me.push(ee)
-           } while (ee = Object.getPrototypeOf(ee));
-           return Me
-         }(ee);
-         for (const ge of Qe) {
-           if ("_" === ge[0] && (!Ee || -1 === Ee.indexOf(ge))) continue;
-           if (ge.endsWith("Observable")) continue;
-           if (Pe && -1 !== Pe.indexOf(ge)) continue;
+       constructor(rr, Lr, tr) {
+         this.gradient = rr, this.color1 = Lr, this.color2 = tr
+       }
+       getColorToRef(rr) {
+         this.color2 ? pr.f.LerpToRef(this.color1, this.color2, Math.random(), rr) : rr.gJ(this.color1)
+       }
+     }
+     class Kr {
+       constructor(rr, Lr) {
+         this.gradient = rr, this.color = Lr
+       }
+     }
+     class Cr {
+       constructor(rr, Lr, tr) {
+         this.gradient = rr, this.factor1 = Lr, this.factor2 = tr
+       }
+ ... (8 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L320-L333` → after: `L940-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L940-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L940-L942) · [Before (L320-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L320-L333)

```diff
-             Ue = typeof Qe;
-           if ("function" !== Ue) try {
-             if ("object" === Ue)
-               if (Qe instanceof Uint8Array) Me[ge] = Uint8Array.from(Qe);
-               else if (Qe instanceof Array) {
-               if (Me[ge] = [], Qe.length > 0)
-                 if ("object" == typeof Qe[0])
-                   for (let ee = 0; ee < Qe.length; ee++) {
-                     const Pe = fe(Qe[ee], Me, Ne); - 1 === Me[ge].indexOf(Pe) && Me[ge].push(Pe)
-                   } else Me[ge] = Qe.slice(0)
-             } else Me[ge] = fe(Qe, Me, Ne);
-             else Me[ge] = Qe
-           } catch (Fe) {
-             Be.d.Warn(Fe.message)
+             Kr = Lr[sr + 1];
+           if (rr >= pr.gradient && rr <= Kr.gradient) {
+             return void tr(pr, Kr, (rr - pr.gradient) / (Kr.gradient - pr.gradient))
```

#### 44. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L339` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L950) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L339)

```diff
-   41287: (ee, Me, Pe) => {
+   41064: (rr, Lr, tr) => {
```

#### 45. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L341` → after: `L952-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L952-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L952-L1003) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L341)

```diff
-       d: () => Be
+       e: () => Cr
+     });
+     var pr = tr(39282),
+       sr = tr(39319),
+       Kr = tr(41024);
+     class Cr {
+       constructor() {
+         this.direction1 = new pr.r(0, 1, 0), this.direction2 = new pr.r(0, 1, 0), this.minEmitBox = new pr.r(-.5, -.5, -.5), this.maxEmitBox = new pr.r(.5, .5, .5)
+       }
+       startDirectionFunction(rr, Lr, tr, Kr) {
+         const Cr = (0, sr.RandomRange)(this.direction1.x, this.direction2.x),
+           br = (0, sr.RandomRange)(this.direction1.y, this.direction2.y),
+           kr = (0, sr.RandomRange)(this.direction1.z, this.direction2.z);
+         if (Kr) return Lr.x = Cr, Lr.y = br, void(Lr.z = kr);
+         pr.r.TransformNormalFromFloatsToRef(Cr, br, kr, rr, Lr)
+       }
+ ... (36 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L344-L367` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L1009) · [Before (L344-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L344-L367)

```diff
-       static _CheckLimit(ee, Me) {
-         let Pe = Be._LogLimitOutputs[ee];
-         return Pe ? Pe.current++ : (Pe = {
-           limit: Me,
-           current: 1
-         }, Be._LogLimitOutputs[ee] = Pe), Pe.current <= Pe.limit
-       }
-       static _GenerateLimitMessage(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const Pe = Be._LogLimitOutputs[ee];
-         if (!Pe || !Be.MessageLimitReached) return;
-         const fe = this._Levels[Me];
-         Pe.current === Pe.limit && Be[fe.name](Be.MessageLimitReached.replace(/%LIMIT%/g, "" + Pe.limit).replace(/%TYPE%/g, fe.name ?? ""))
-       }
-       static _AddLogEntry(ee) {
-         Be._LogCache = ee + Be._LogCache, Be.OnNewCacheEntry && Be.OnNewCacheEntry(ee)
- ... (8 more removed lines; see GitHub link above)
+       constructor() {
```

#### 47. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L369-L408` → after: `L1011-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1011-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/290.js#L1011-L4594) · [Before (L369-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/290.js#L369-L408)

```diff
-           Me = arguments.length > 1 ? arguments[1] : void 0,
-           Pe = arguments.length > 2 ? arguments[2] : void 0;
-         const fe = Array.isArray(Me) ? Me[0] : Me;
-         if (void 0 !== Pe && !Be._CheckLimit(fe, Pe)) return;
-         const Ee = Be._FormatMessage(fe),
-           Ne = this._Levels[ee],
-           Qe = Array.isArray(Me) ? Me.slice(1) : [];
-         Ne.logFunc && Ne.logFunc("BJS - " + Ee, ...Qe);
-         const Fe = `<div style='color:${Ne.color}'>${Ee}</div><br>`;
-         Be._AddLogEntry(Fe), Be._GenerateLimitMessage(fe, ee)
-       }
-       static get LogCache() {
-         return Be._LogCache
-       }
-       static ClearLogCache() {
-         Be._LogCache = "", Be._LogLimitOutputs = {}, Be.errorsCount = 0
- ... (24 more removed lines; see GitHub link above)
+           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.radius = rr, this.height = Lr, this.radiusRange = tr, this.directionRandomizer = sr, this._tempVector = pr.r.Zero()
+       }
+       startDirectionFunction(rr, Lr, tr, Kr, Cr) {
+         tr.position.subtractToRef(rr.getTranslation(), this._tempVector), this._tempVector.normalize(), pr.r.TransformNormalToRef(this._tempVector, Cr, this._tempVector);
+         const br = (0, sr.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
+         let kr = Math.atan2(this._tempVector.x, this._tempVector.z);
+         kr += (0, sr.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = br, this._tempVector.x = Math.sin(kr), this._tempVector.z = Math.cos(kr), this._tempVector.normalize(), Kr ? Lr.gJ(this._tempVector) : pr.r.TransformNormalFromFloatsToRef … [truncated]
+       }
+       startPositionFunction(rr, Lr, tr, Kr) {
+         const Cr = (0, sr.RandomRange)(-this.height / 2, this.height / 2),
+           br = (0, sr.RandomRange)(0, 2 * Math.PI),
+           kr = (0, sr.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
+           Sr = Math.sqrt(kr) * this.radius,
+ ... (3568 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4-L61` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L4) · [Before (L4-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L4-L61)

```diff
-   41399: (ee, Me, Pe) => {
-     var Be = {
-       "./cape_cow_cream.png": 29561,
-       "./cape_cow_normal.png": 29567,
-       "./cape_creator_level1.png": 29569,
-       "./cape_creator_level2.png": 29574,
-       "./cape_creator_level3.png": 29577,
-       "./cape_none.png": 29586,
-       "./cape_pig.png": 29590,
-       "./cape_sheep.png": 29594,
-       "./cape_super.png": 29602,
-       "./cape_super_inverted.png": 29604,
-       "./cape_youtuber.png": 29613
-     };
- 
-     function fe(ee) {
- ... (42 more removed lines; see GitHub link above)
+   43691: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L63-L69` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L6-L8) · [Before (L63-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L63-L69)

```diff
-       d: () => fe
-     })
-   },
-   41745: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       e: () => fe,
-       f: () => Be
+       b: () => Cr,
+       f: () => Rr,
+       h: () => Sr
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L71-L217` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L10-L24) · [Before (L71-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L71-L217)

```diff
-     const Be = 130,
-       fe = {
-         hat: {
-           hat_0_0: 141,
-           hat_0_1: 141,
-           hat_0_2: 141,
-           hat_0_3: 141,
-           hat_0_4: 141,
-           hat_0_5: 141,
-           hat_0_6: 141,
-           hat_13_0: 148,
-           hat_13_1: 148,
-           hat_13_2: 148,
-           hat_13_3: 148,
-           hat_13_4: 148,
-           hat_13_5: 148,
- ... (131 more removed lines; see GitHub link above)
+     var pr, sr = tr(39319),
+       Kr = tr(39282);
+     ! function(rr) {
+       rr[rr.CW = 0] = "CW", rr[rr.CCW = 1] = "CCW"
+     }(pr || (pr = {}));
+     class Cr {
+       static Interpolate(rr, Lr, tr, pr, sr) {
+         if (0 === rr) return 0;
+         const Kr = 1 - 3 * pr + 3 * Lr,
+           Cr = 3 * pr - 6 * Lr,
+           br = 3 * Lr;
+         let kr = rr;
+         for (let Sr = 0; Sr < 5; Sr++) {
+           const Lr = kr * kr;
+           kr -= (Kr * (Lr * kr) + Cr * Lr + br * kr - rr) * (1 / (3 * Kr * Lr + 2 * Cr * kr + br)), kr = Math.min(1, Math.max(0, kr))
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L257-L264` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L30-L31) · [Before (L257-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L257-L264)

```diff
-       constructor() {
-         this.pose = {
-           pos: [0, 0, 0],
-           yaw: 0,
-           mode: "flying",
-           seated: !1,
-           clip: void 0
-         }, this.SO = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
+       constructor(rr) {
+         this._radians = rr, this._radians < 0 && (this._radians += 2 * Math.PI)
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L266-L297` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L33-L34) · [Before (L266-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L266-L297)

```diff
-       step(ee) {
-         var Me;
-         const {
-           feet: Pe,
-           heading: Be,
-           tuning: fe
-         } = ee, Ee = Math.min(Math.max(ee.dt, 0), .1), {
-           pose: Ne,
-           SO: Qe,
-           target: ge
-         } = this;
-         if (this.started && Ee > 0) {
-           const ee = Math.hypot(Pe[0] - this.lastFeet[0], Pe[1] - this.lastFeet[1], Pe[2] - this.lastFeet[2]);
-           this.speed += (ee / Ee - this.speed) * Math.min(Ee / .15, 1)
-         }
-         this.lastFeet[0] = Pe[0], this.lastFeet[1] = Pe[1], this.lastFeet[2] = Pe[2], this.stillS = this.speed > .3 ? 0 : this.stillS + Ee;
- ... (16 more removed lines; see GitHub link above)
+       degrees() {
+         return 180 * this._radians / Math.PI
```

#### 6. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L299-L300` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L36-L37) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L299-L300)

```diff
-       reset() {
-         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
+       radians() {
+         return this._radians
```

#### 7. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L302-L303` → after: `L39-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L39-L42) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L302-L303)

```diff
-       qE(ee) {
-         return "perched" === ee ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
+       static BetweenTwoPoints(rr, Lr) {
+         const tr = Lr.subtract(rr),
+           pr = Math.atan2(tr.y, tr.x);
+         return new br(pr)
```

#### 8. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L305-L317` → after: `L44-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L44-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L44-L51) · [Before (L305-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L305-L317)

```diff
-     }
- 
-     function Fe(ee, Me) {
-       return ee.bobAmplitude * Math.sin(2 * Math.PI * ee.bobHz * Me)
-     }
- 
-     function ge(ee, Me) {
-       let Pe = Ee.f;
-       for (const Qe of Ne) {
-         const Ne = ee[Qe];
-         if (void 0 === Ne) continue;
-         const Fe = (0, Be.c)(Ee.e[Qe], Ne);
-         void 0 !== Fe && Fe > Pe && !Ue((0, Be.c)(fe.h[Qe], Ne), Me) && (Pe = Fe)
+       static BetweenTwoVectors(rr, Lr) {
+         let tr = rr.lengthSquared() * Lr.lengthSquared();
+         if (0 === tr) return new br(Math.PI / 2);
+         tr = Math.sqrt(tr);
+         let pr = rr.dot(Lr) / tr;
+         pr = (0, sr.Clamp)(pr, -1, 1);
+         const Kr = Math.acos(pr);
+         return new br(Kr)
```

#### 9. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L319-L435` → after: `L53-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L53-L57) · [Before (L319-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L319-L435)

```diff
-       return (Pe - Ee.f) / 64
-     }
- 
-     function Ue(ee, Me) {
-       var Pe;
-       const Be = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.attachments) && void 0 !== Pe ? Pe : [];
-       return Be.length > 0 && Be.every((ee => {
-         var Pe, Be;
-         return null !== (Pe = null === (Be = ee.hideOnArmourPartsEquip) || void 0 === Be ? void 0 : Be.some(Me)) && void 0 !== Pe && Pe
-       }))
-     }
- 
-     function Ke(ee, Me, Pe, Be, fe) {
-       const [Ee, Ne, Qe] = Pe;
-       ee[0] = Me[0] + Ee * fe + Qe * Be, ee[1] = Me[1] + Ne, ee[2] = Me[2] - Ee * Be + Qe * fe
-     }
- ... (101 more removed lines; see GitHub link above)
+       static FromRadians(rr) {
+         return new br(rr)
+       }
+       static FromDegrees(rr) {
+         return new br(rr * Math.PI / 180)
```

#### 10. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L438-L621` → after: `L60-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L60-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/291.js#L60-L72) · [Before (L438-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/291.js#L438-L621)

```diff
- 
-     function re() {
-       return Promise.all([Pe.e(302), Pe.e(303), Pe.e(300), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(312), Pe.e(322), Pe.e(311), Pe.e(305), Pe.e(306), Pe.e(289), Pe.e(0)]).then((() => Pe(55215)))
-     }
-     async function Ie() {
-       return (await re()).createSceneParticleSystem
-     }
-     async function De() {
-       Promise.all([Pe.e(302), Pe.e(638)]).then((() => Pe(55307))).then((ee => {
-         ee.installImageBitmapTextureLoader()
-       })).catch((() => {}));
-       const [ee, Me] = await Promise.all([re(), Promise.all([Pe.e(302), Pe.e(303), Pe.e(300), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(312), Pe.e(322), Pe.e(311), Pe.e(305), Pe.e(306), Pe.e(289), Pe.e(0)]).then((() => Pe(55314))), Promise.all([Pe.e(302), Pe.e(3 … [truncated]
-       return (0, Qe.g)(Me.SkyMaterial), ee.default
-     }
- 
-     function be(ee) {
- ... (168 more removed lines; see GitHub link above)
+     class kr {
+       constructor(rr, Lr, tr) {
+         this.startPoint = rr, this.midPoint = Lr, this.endPoint = tr;
+         const pr = Math.pow(Lr.x, 2) + Math.pow(Lr.y, 2),
+           sr = (Math.pow(rr.x, 2) + Math.pow(rr.y, 2) - pr) / 2,
+           Cr = (pr - Math.pow(tr.x, 2) - Math.pow(tr.y, 2)) / 2,
+           kr = (rr.x - Lr.x) * (Lr.y - tr.y) - (Lr.x - tr.x) * (rr.y - Lr.y);
+         this.centerPoint = new Kr.n((sr * (Lr.y - tr.y) - Cr * (rr.y - Lr.y)) / kr, ((rr.x - Lr.x) * Cr - (Lr.x - tr.x) * sr) / kr), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = br.BetweenTwoPoints(this.centerPoint, this.startPoint);
+         const Sr = this.startAngle.degrees();
+         let Rr = br.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
+           Nr = br.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
+         Rr - Sr > 180 && (Rr -= 360), Rr - Sr < -180 && (Rr += 360), Nr - Rr > 180 && (Nr -= 360), Nr - Rr < -180 && (Nr += 360), this.orientation = Rr - Sr < 0 ? 0 : 1, this.angle = br.FromDegrees(0 === this.orientation ? Sr - Nr : Nr - Sr)
+       }
```
