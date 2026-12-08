# Changed — Bundle Modifications Report (Part 021 / 085)

- **Updated at**: `2026-12-09T00:35 JST`
- **Part**: `21 / 85` (**325** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/298.js` (c6caxy.bad429cd → i61msn.7a9e44af · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/298.js` (154 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f)

#### 50. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L175-L176` → after: `L332-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L332-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L332-L335) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L175-L176)

```diff
-       subtractFromFloatsToRef(bb, Lb, Qb, Yb) {
-         return Yb.r = this.r - bb, Yb.g = this.g - Lb, Yb.b = this.b - Qb, Yb
+       rotateToRef(PP, JP) {
+         const RP = Math.cos(PP),
+           AP = Math.sin(PP);
+         return JP.x = RP * this.x - AP * this.y, JP.y = AP * this.x + RP * this.y, JP
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L178-L179` → after: `L337-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L337-L338) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L178-L179)

```diff
-       clone() {
-         return new Fb(this.r, this.g, this.b)
+       length() {
+         return Math.sqrt(this.x * this.x + this.y * this.y)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L181-L182` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L340-L341) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L181-L182)

```diff
-       qD(bb) {
-         return this.r = bb.r, this.g = bb.g, this.b = bb.b, this
+       lengthSquared() {
+         return this.x * this.x + this.y * this.y
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L184-L185` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L343-L344) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L184-L185)

```diff
-       vYb(bb, Lb, Qb) {
-         return this.r = bb, this.g = Lb, this.b = Qb, this
+       normalize() {
+         return this.normalizeFromLength(this.length())
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L187-L215` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L346-L347) · [Before (L187-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L187-L215)

```diff
-       set(bb, Lb, Qb) {
-         return this.vYb(bb, Lb, Qb)
-       }
-       sYb(bb) {
-         return this.r = this.g = this.b = bb, this
-       }
-       toHexString() {
-         const bb = Math.round(255 * this.r),
-           Lb = Math.round(255 * this.g),
-           Qb = Math.round(255 * this.b);
-         return "#" + (0, Hb.ToHex)(bb) + (0, Hb.ToHex)(Lb) + (0, Hb.ToHex)(Qb)
-       }
-       fromHexString(bb) {
-         return "#" !== bb.substring(0, 1) || 7 !== bb.length || (this.r = parseInt(bb.substring(1, 3), 16) / 255, this.g = parseInt(bb.substring(3, 5), 16) / 255, this.b = parseInt(bb.substring(5, 7), 16) / 255), this
-       }
-       toHSV() {
- ... (13 more removed lines; see GitHub link above)
+       normalizeFromLength(PP) {
+         return 0 === PP || 1 === PP ? this : this.scaleInPlace(1 / PP)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L217-L218` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L349) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L217-L218)

```diff
-       toLinearSpace() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       normalizeToNew() {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L220` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L351) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L220)

```diff
-         return this.toLinearSpaceToRef(Lb, bb), Lb
+         return this.normalizeToRef(PP), PP
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L222-L223` → after: `L353-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L353-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L353-L355) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L222-L223)

```diff
-       toLinearSpaceToRef(bb) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (bb.r = fb(this.r), bb.g = fb(this.g), bb.b = fb(this.b)) : (bb.r = rb(this.r), bb.g = rb(this.g), bb.b = rb(this.b)), this
+       normalizeToRef(PP) {
+         const JP = this.length();
+         return 0 === JP || 1 === JP ? (PP.x = this.x, PP.y = this.y, PP) : this.scaleToRef(1 / JP, PP)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L225-L228` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L357-L358) · [Before (L225-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L225-L228)

```diff
-       toGammaSpace() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Lb = new Fb;
-         return this.toGammaSpaceToRef(Lb, bb), Lb
+       clone() {
+         return new gP(this.x, this.y)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L230-L231` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L360-L361) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L230-L231)

```diff
-       toGammaSpaceToRef(bb) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (bb.r = Ab(this.r), bb.g = Ab(this.g), bb.b = Ab(this.b)) : (bb.r = mb(this.r), bb.g = mb(this.g), bb.b = mb(this.b)), this
+       dot(PP) {
+         return this.x * PP.x + this.y * PP.y
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L233-L246` → after: `L363-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L363-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L363-L377) · [Before (L233-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L233-L246)

```diff
-       static HSVtoRGBToRef(bb, Lb, Qb, Yb) {
-         const Vb = Qb * Lb,
-           Hb = bb / 60,
-           Sb = Vb * (1 - Math.abs(Hb % 2 - 1));
-         let rb = 0,
-           fb = 0,
-           mb = 0;
-         Hb >= 0 && Hb <= 1 ? (rb = Vb, fb = Sb) : Hb >= 1 && Hb <= 2 ? (rb = Sb, fb = Vb) : Hb >= 2 && Hb <= 3 ? (fb = Vb, mb = Sb) : Hb >= 3 && Hb <= 4 ? (fb = Sb, mb = Vb) : Hb >= 4 && Hb <= 5 ? (rb = Sb, mb = Vb) : Hb >= 5 && Hb <= 6 && (rb = Vb, mb = Sb);
-         const Ab = Qb - Vb;
-         return Yb.r = rb + Ab, Yb.g = fb + Ab, Yb.b = mb + Ab, Yb
-       }
-       static FromHSV(bb, Lb, Qb) {
-         const Yb = new Fb(0, 0, 0);
-         return Fb.HSVtoRGBToRef(bb, Lb, Qb, Yb), Yb
+       static Zero() {
+         return new gP(0, 0)
+       }
+       static One() {
+         return new gP(1, 1)
+       }
+       static Random() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return new gP((0, GP.RandomRange)(PP, JP), (0, GP.RandomRange)(PP, JP))
+       }
+       static RandomToRef() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return (arguments.length > 2 ? arguments[2] : void 0).nAP((0, GP.RandomRange)(PP, JP), (0, GP.RandomRange)(PP, JP))
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L248-L249` → after: `L379-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L379-L380) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L248-L249)

```diff
-       static FromHexString(bb) {
-         return new Fb(0, 0, 0).fromHexString(bb)
+       static get ZeroReadOnly() {
+         return gP._ZeroReadOnly
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L253` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L384) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L253)

```diff
-         return new Fb(bb[Lb], bb[Lb + 1], bb[Lb + 2])
+         return new gP(PP[JP], PP[JP + 1])
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L255-L258` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L386-L387) · [Before (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L255-L258)

```diff
-       static FromArrayToRef(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Qb = arguments.length > 2 ? arguments[2] : void 0;
-         Qb.r = bb[Lb], Qb.g = bb[Lb + 1], Qb.b = bb[Lb + 2]
+       static FromArrayToRef(PP, JP, RP) {
+         return RP.x = PP[JP], RP.y = PP[JP + 1], RP
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L260-L261` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L389-L390) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L260-L261)

```diff
-       static FromInts(bb, Lb, Qb) {
-         return new Fb(bb / 255, Lb / 255, Qb / 255)
+       static FromFloatsToRef(PP, JP, RP) {
+         return RP.nAP(PP, JP), RP
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L263-L265` → after: `L392-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L392-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L392-L397) · [Before (L263-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L263-L265)

```diff
-       static Lerp(bb, Lb, Qb) {
-         const Yb = new Fb(0, 0, 0);
-         return Fb.LerpToRef(bb, Lb, Qb, Yb), Yb
+       static CatmullRom(PP, JP, RP, AP, fP) {
+         const sP = fP * fP,
+           SP = fP * sP,
+           GP = .5 * (2 * JP.x + (-PP.x + RP.x) * fP + (2 * PP.x - 5 * JP.x + 4 * RP.x - AP.x) * sP + (-PP.x + 3 * JP.x - 3 * RP.x + AP.x) * SP),
+           lP = .5 * (2 * JP.y + (-PP.y + RP.y) * fP + (2 * PP.y - 5 * JP.y + 4 * RP.y - AP.y) * sP + (-PP.y + 3 * JP.y - 3 * RP.y + AP.y) * SP);
+         return new gP(GP, lP)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L267-L268` → after: `L399-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L399-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L399-L405) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L267-L268)

```diff
-       static LerpToRef(bb, Lb, Qb, Yb) {
-         Yb.r = bb.r + (Lb.r - bb.r) * Qb, Yb.g = bb.g + (Lb.g - bb.g) * Qb, Yb.b = bb.b + (Lb.b - bb.b) * Qb
+       static ClampToRef(PP, JP, RP, AP) {
+         return AP.x = (0, GP.Clamp)(PP.x, JP.x, RP.x), AP.y = (0, GP.Clamp)(PP.y, JP.y, RP.y), AP
+       }
+       static Clamp(PP, JP, RP) {
+         const AP = (0, GP.Clamp)(PP.x, JP.x, RP.x),
+           fP = (0, GP.Clamp)(PP.y, JP.y, RP.y);
+         return new gP(AP, fP)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L277-L280` → after: `L414-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L414-L416) · [Before (L277-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L277-L280)

```diff
-           wb = bb.r * rb + Qb.r * fb + Lb.r * mb + Yb.r * Ab,
-           Xb = bb.g * rb + Qb.g * fb + Lb.g * mb + Yb.g * Ab,
-           Gb = bb.b * rb + Qb.b * fb + Lb.b * mb + Yb.b * Ab;
-         return new Fb(wb, Xb, Gb)
+           jP = PP.x * GP + RP.x * lP + JP.x * wP + AP.x * IP,
+           vP = PP.y * GP + RP.y * lP + JP.y * wP + AP.y * IP;
+         return new gP(jP, vP)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L283-L284` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L419) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L283-L284)

```diff
-         const Hb = Fb.Black();
-         return this.Hermite1stDerivativeToRef(bb, Lb, Qb, Yb, Vb, Hb), Hb
+         return this.Hermite1stDerivativeToRef(PP, JP, RP, AP, fP, new gP)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L288` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L423) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L288)

```diff
-         Hb.r = 6 * (Sb - Vb) * bb.r + (3 * Sb - 4 * Vb + 1) * Lb.r + 6 * (-Sb + Vb) * Qb.r + (3 * Sb - 2 * Vb) * Yb.r, Hb.g = 6 * (Sb - Vb) * bb.g + (3 * Sb - 4 * Vb + 1) * Lb.g + 6 * (-Sb + Vb) * Qb.g + (3 * Sb - 2 * Vb) * Yb.g, Hb.b = 6 * (Sb - Vb) * bb.b + (3 * Sb - 4 * Vb + 1 … [truncated]
+         return sP.x = 6 * (SP - fP) * PP.x + (3 * SP - 4 * fP + 1) * JP.x + 6 * (-SP + fP) * RP.x + (3 * SP - 2 * fP) * AP.x, sP.y = 6 * (SP - fP) * PP.y + (3 * SP - 4 * fP + 1) * JP.y + 6 * (-SP + fP) * RP.y + (3 * SP - 2 * fP) * AP.y, sP
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L290-L291` → after: `L425-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L425-L426) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L290-L291)

```diff
-       static Red() {
-         return new Fb(1, 0, 0)
+       static Lerp(PP, JP, RP) {
+         return gP.LerpToRef(PP, JP, RP, new gP)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L293-L294` → after: `L428-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L428-L429) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L293-L294)

```diff
-       static Green() {
-         return new Fb(0, 1, 0)
+       static LerpToRef(PP, JP, RP, AP) {
+         return AP.x = PP.x + (JP.x - PP.x) * RP, AP.y = PP.y + (JP.y - PP.y) * RP, AP
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L296-L297` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L431-L432) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L296-L297)

```diff
-       static Blue() {
-         return new Fb(0, 0, 1)
+       static Dot(PP, JP) {
+         return PP.x * JP.x + PP.y * JP.y
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L299-L300` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L434-L435) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L299-L300)

```diff
-       static Black() {
-         return new Fb(0, 0, 0)
+       static Normalize(PP) {
+         return gP.NormalizeToRef(PP, new gP)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L302-L303` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L437-L438) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L302-L303)

```diff
-       static get BlackReadOnly() {
-         return Fb._BlackReadOnly
+       static NormalizeToRef(PP, JP) {
+         return PP.normalizeToRef(JP), JP
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L305-L306` → after: `L440-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L440-L443) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L305-L306)

```diff
-       static White() {
-         return new Fb(1, 1, 1)
+       static Minimize(PP, JP) {
+         const RP = PP.x < JP.x ? PP.x : JP.x,
+           AP = PP.y < JP.y ? PP.y : JP.y;
+         return new gP(RP, AP)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L308-L309` → after: `L445-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L445-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L445-L448) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L308-L309)

```diff
-       static Purple() {
-         return new Fb(.5, 0, .5)
+       static Maximize(PP, JP) {
+         const RP = PP.x > JP.x ? PP.x : JP.x,
+           AP = PP.y > JP.y ? PP.y : JP.y;
+         return new gP(RP, AP)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L311-L312` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L450-L451) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L311-L312)

```diff
-       static Magenta() {
-         return new Fb(1, 0, 1)
+       static Transform(PP, JP) {
+         return gP.TransformToRef(PP, JP, new gP)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L314-L315` → after: `L453-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L453-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L453-L457) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L314-L315)

```diff
-       static Yellow() {
-         return new Fb(1, 1, 0)
+       static TransformToRef(PP, JP, RP) {
+         const AP = JP.m,
+           fP = PP.x * AP[0] + PP.y * AP[4] + AP[12],
+           sP = PP.x * AP[1] + PP.y * AP[5] + AP[13];
+         return RP.x = fP, RP.y = sP, RP
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L317-L318` → after: `L459-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L459-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L459-L464) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L317-L318)

```diff
-       static Gray() {
-         return new Fb(.5, .5, .5)
+       static PointInTriangle(PP, JP, RP, AP) {
+         const fP = .5 * (-RP.y * AP.x + JP.y * (-RP.x + AP.x) + JP.x * (RP.y - AP.y) + RP.x * AP.y),
+           sP = fP < 0 ? -1 : 1,
+           SP = (JP.y * AP.x - JP.x * AP.y + (AP.y - JP.y) * PP.x + (JP.x - AP.x) * PP.y) * sP,
+           GP = (JP.x * RP.y - JP.y * RP.x + (JP.y - RP.y) * PP.x + (RP.x - JP.x) * PP.y) * sP;
+         return SP > 0 && GP > 0 && SP + GP < 2 * fP * sP
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L320-L321` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L466-L467) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L320-L321)

```diff
-       static Teal() {
-         return new Fb(0, 1, 1)
+       static Distance(PP, JP) {
+         return Math.sqrt(gP.DistanceSquared(PP, JP))
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L323-L324` → after: `L469-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L469-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L469-L486) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L323-L324)

```diff
-       static Random() {
-         return new Fb(Math.random(), Math.random(), Math.random())
+       static DistanceSquared(PP, JP) {
+         const RP = PP.x - JP.x,
+           AP = PP.y - JP.y;
+         return RP * RP + AP * AP
+       }
+       static Center(PP, JP) {
+         return gP.CenterToRef(PP, JP, new gP)
+       }
+       static CenterToRef(PP, JP, RP) {
+         return RP.nAP((PP.x + JP.x) / 2, (PP.y + JP.y) / 2)
+       }
+       static DistanceOfPointFromSegment(PP, JP, RP) {
+         const AP = gP.DistanceSquared(JP, RP);
+         if (0 === AP) return gP.Distance(PP, JP);
+         const fP = RP.subtract(JP),
+           sP = Math.max(0, Math.min(1, gP.Dot(PP.subtract(JP), fP) / AP)),
+ ... (2 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L327` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L489) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L327)

```diff
-     Fb._V8PerformanceHack = new Fb(.5, .5, .5), Fb._BlackReadOnly = Fb.Black();
+     gP._V8PerformanceHack = new gP(.5, .5), gP._ZeroReadOnly = gP.Zero();
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L332-L334` → after: `L512-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L512-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L512-L523) · [Before (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L332-L334)

```diff
-           Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-         this.r = bb, this.g = Lb, this.b = Qb, this.a = Yb
+           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this._isDirty = !0, this._x = PP, this._y = JP, this._z = RP
+       }
+       toString() {
+         return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
+       }
+       getClassName() {
+         return "Cy"
+       }
+       getHashCode() {
+         let PP = IP(this._x);
+         return PP = 397 * PP ^ IP(this._y), PP = 397 * PP ^ IP(this._z), PP
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L336-L337` → after: `L525-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L525-L526) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L336-L337)

```diff
-       hrb() {
-         return [this.r, this.g, this.b, this.a]
+       sGP() {
+         return [this._x, this._y, this._z]
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L341` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L530) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L341)

```diff
-         return bb[Lb] = this.r, bb[Lb + 1] = this.g, bb[Lb + 2] = this.b, bb[Lb + 3] = this.a, this
+         return PP[JP] = this._x, PP[JP + 1] = this._y, PP[JP + 2] = this._z, this
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L345` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L534) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L345)

```diff
-         return this.r = bb[Lb], this.g = bb[Lb + 1], this.b = bb[Lb + 2], this.a = bb[Lb + 3], this
+         return jP.FromArrayToRef(PP, JP, this), this
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L347-L348` → after: `L536-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L536-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L536-L543) · [Before (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L347-L348)

```diff
-       equals(bb) {
-         return bb && this.r === bb.r && this.g === bb.g && this.b === bb.b && this.a === bb.a
+       toQuaternion() {
+         return yP.RotationYawPitchRoll(this._y, this._x, this._z)
+       }
+       addInPlace(PP) {
+         return this._x += PP._x, this._y += PP._y, this._z += PP._z, this._isDirty = !0, this
+       }
+       addInPlaceFromFloats(PP, JP, RP) {
+         return this._x += PP, this._y += JP, this._z += RP, this._isDirty = !0, this
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L351` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L546) · [Before (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L351)

```diff
-         return new wb(this.r + bb.r, this.g + bb.g, this.b + bb.b, this.a + bb.a)
+         return new jP(this._x + PP._x, this._y + PP._y, this._z + PP._z)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L354-L357` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L549) · [Before (L354-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L354-L357)

```diff
-         return Lb.r = this.r + bb.r, Lb.g = this.g + bb.g, Lb.b = this.b + bb.b, Lb.a = this.a + bb.a, Lb
-       }
-       addInPlace(bb) {
-         return this.r += bb.r, this.g += bb.g, this.b += bb.b, this.a += bb.a, this
+         return JP._x = this._x + PP._x, JP._y = this._y + PP._y, JP._z = this._z + PP._z, JP._isDirty = !0, JP
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L359-L360` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L551-L552) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L359-L360)

```diff
-       addInPlaceFromFloats(bb, Lb, Qb, Yb) {
-         return this.r += bb, this.g += Lb, this.b += Qb, this.a += Yb, this
+       DIP(PP) {
+         return this._x -= PP._x, this._y -= PP._y, this._z -= PP._z, this._isDirty = !0, this
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L363` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L555) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L363)

```diff
-         return new wb(this.r - bb.r, this.g - bb.g, this.b - bb.b, this.a - bb.a)
+         return new jP(this._x - PP._x, this._y - PP._y, this._z - PP._z)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L366` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L558) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L366)

```diff
-         return Lb.r = this.r - bb.r, Lb.g = this.g - bb.g, Lb.b = this.b - bb.b, Lb.a = this.a - bb.a, Lb
+         return this.subtractFromFloatsToRef(PP._x, PP._y, PP._z, JP)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L368-L369` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L560-L561) · [Before (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L368-L369)

```diff
-       EAb(bb) {
-         return this.r -= bb.r, this.g -= bb.g, this.b -= bb.b, this.a -= bb.a, this
+       subtractFromFloats(PP, JP, RP) {
+         return new jP(this._x - PP, this._y - JP, this._z - RP)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L371-L372` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L563-L564) · [Before (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L371-L372)

```diff
-       subtractFromFloats(bb, Lb, Qb, Yb) {
-         return new wb(this.r - bb, this.g - Lb, this.b - Qb, this.a - Yb)
+       subtractFromFloatsToRef(PP, JP, RP, AP) {
+         return AP._x = this._x - PP, AP._y = this._y - JP, AP._z = this._z - RP, AP._isDirty = !0, AP
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L374-L375` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L566-L567) · [Before (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L374-L375)

```diff
-       subtractFromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
-         return Vb.r = this.r - bb, Vb.g = this.g - Lb, Vb.b = this.b - Qb, Vb.a = this.a - Yb, Vb
+       By() {
+         return new jP(-this._x, -this._y, -this._z)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L377-L378` → after: `L569-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L569-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L569-L573) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L377-L378)

```diff
-       scale(bb) {
-         return new wb(this.r * bb, this.g * bb, this.b * bb, this.a * bb)
+       negateInPlace() {
+         return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
+       }
+       negateToRef(PP) {
+         return PP._x = -1 * this._x, PP._y = -1 * this._y, PP._z = -1 * this._z, PP._isDirty = !0, PP
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L381` → after: `L576-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L576-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L576-L579) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L381)

```diff
-         return this.r *= bb, this.g *= bb, this.b *= bb, this.a *= bb, this
+         return this._x *= PP, this._y *= PP, this._z *= PP, this._isDirty = !0, this
+       }
+       scale(PP) {
+         return new jP(this._x * PP, this._y * PP, this._z * PP)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L384` → after: `L582-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L582-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L582-L611) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L384)

```diff
-         return Lb.r = this.r * bb, Lb.g = this.g * bb, Lb.b = this.b * bb, Lb.a = this.a * bb, Lb
+         return JP._x = this._x * PP, JP._y = this._y * PP, JP._z = this._z * PP, JP._isDirty = !0, JP
+       }
+       getNormalToRef(PP) {
+         const JP = this.length();
+         let RP = Math.acos(this._y / JP);
+         const AP = Math.atan2(this._z, this._x);
+         RP > Math.PI / 2 ? RP -= Math.PI / 2 : RP += Math.PI / 2;
+         const fP = JP * Math.sin(RP) * Math.cos(AP),
+           sP = JP * Math.cos(RP),
+           SP = JP * Math.sin(RP) * Math.sin(AP);
+         return PP.set(fP, sP, SP), PP
+       }
+       applyRotationQuaternionToRef(PP, JP) {
+         const RP = this._x,
+           AP = this._y,
+           fP = this._z,
+ ... (14 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L387` → after: `L614-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L614-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L614-L631) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L387)

```diff
-         return Lb.r += this.r * bb, Lb.g += this.g * bb, Lb.b += this.b * bb, Lb.a += this.a * bb, Lb
+         return JP._x += this._x * PP, JP._y += this._y * PP, JP._z += this._z * PP, JP._isDirty = !0, JP
+       }
+       projectOnPlane(PP, JP) {
+         return this.projectOnPlaneToRef(PP, JP, new jP)
+       }
+       projectOnPlaneToRef(PP, JP, RP) {
+         const AP = PP.normal,
+           fP = PP.d,
+           sP = pP.Cy[0];
+         this.subtractToRef(JP, sP), sP.normalize();
+         const SP = jP.Dot(sP, AP);
+         if (Math.abs(SP) < 1e-10) RP.BRP(1 / 0);
+         else {
+           const PP = -(jP.Dot(JP, AP) + fP) / SP,
+             GP = sP.scaleInPlace(PP);
+           JP.addToRef(GP, RP)
+ ... (2 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L389-L393` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L633-L634) · [Before (L389-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L389-L393)

```diff
-       clampToRef() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           Qb = arguments.length > 2 ? arguments[2] : void 0;
-         return Qb.r = (0, Hb.Clamp)(this.r, bb, Lb), Qb.g = (0, Hb.Clamp)(this.g, bb, Lb), Qb.b = (0, Hb.Clamp)(this.b, bb, Lb), Qb.a = (0, Hb.Clamp)(this.a, bb, Lb), Qb
+       equals(PP) {
+         return PP && this._x === PP._x && this._y === PP._y && this._z === PP._z
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L395-L396` → after: `L636-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L636-L638) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L395-L396)

```diff
-       multiply(bb) {
-         return new wb(this.r * bb.r, this.g * bb.g, this.b * bb.b, this.a * bb.a)
+       equalsWithEpsilon(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AP.e;
+         return PP && (0, GP.WithinEpsilon)(this._x, PP._x, JP) && (0, GP.WithinEpsilon)(this._y, PP._y, JP) && (0, GP.WithinEpsilon)(this._z, PP._z, JP)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L398-L399` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L640-L641) · [Before (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L398-L399)

```diff
-       multiplyToRef(bb, Lb) {
-         return Lb.r = this.r * bb.r, Lb.g = this.g * bb.g, Lb.b = this.b * bb.b, Lb.a = this.a * bb.a, Lb
+       GgP(PP, JP, RP) {
+         return this._x === PP && this._y === JP && this._z === RP
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L402` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L644) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L402)

```diff
-         return this.r *= bb.r, this.g *= bb.g, this.b *= bb.b, this.a *= bb.a, this
+         return this._x *= PP._x, this._y *= PP._y, this._z *= PP._z, this._isDirty = !0, this
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L404-L405` → after: `L646-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L646-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L646-L653) · [Before (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L404-L405)

```diff
-       multiplyByFloats(bb, Lb, Qb, Yb) {
-         return new wb(this.r * bb, this.g * Lb, this.b * Qb, this.a * Yb)
+       multiply(PP) {
+         return this.multiplyByFloats(PP._x, PP._y, PP._z)
+       }
+       multiplyToRef(PP, JP) {
+         return JP._x = this._x * PP._x, JP._y = this._y * PP._y, JP._z = this._z * PP._z, JP._isDirty = !0, JP
+       }
+       multiplyByFloats(PP, JP, RP) {
+         return new jP(this._x * PP, this._y * JP, this._z * RP)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L408` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L656) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L408)

```diff
-         throw new ReferenceError("Can not divide a color")
+         return new jP(this._x / PP._x, this._y / PP._y, this._z / PP._z)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L411` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L659) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L411)

```diff
-         throw new ReferenceError("Can not divide a color")
+         return JP._x = this._x / PP._x, JP._y = this._y / PP._y, JP._z = this._z / PP._z, JP._isDirty = !0, JP
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L414` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L662) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L414)

```diff
-         throw new ReferenceError("Can not divide a color")
+         return this._x = this._x / PP._x, this._y = this._y / PP._y, this._z = this._z / PP._z, this._isDirty = !0, this
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L417` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L665) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L417)

```diff
-         return this.r = Math.min(this.r, bb.r), this.g = Math.min(this.g, bb.g), this.b = Math.min(this.b, bb.b), this.a = Math.min(this.a, bb.a), this
+         return this.minimizeInPlaceFromFloats(PP._x, PP._y, PP._z)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L420` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L668) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L420)

```diff
-         return this.r = Math.max(this.r, bb.r), this.g = Math.max(this.g, bb.g), this.b = Math.max(this.b, bb.b), this.a = Math.max(this.a, bb.a), this
+         return this.maximizeInPlaceFromFloats(PP._x, PP._y, PP._z)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L422-L423` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L670-L671) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L422-L423)

```diff
-       minimizeInPlaceFromFloats(bb, Lb, Qb, Yb) {
-         return this.r = Math.min(bb, this.r), this.g = Math.min(Lb, this.g), this.b = Math.min(Qb, this.b), this.a = Math.min(Yb, this.a), this
+       minimizeInPlaceFromFloats(PP, JP, RP) {
+         return PP < this._x && (this.x = PP), JP < this._y && (this.y = JP), RP < this._z && (this.z = RP), this
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L425-L426` → after: `L673-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L673-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L673-L686) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L425-L426)

```diff
-       maximizeInPlaceFromFloats(bb, Lb, Qb, Yb) {
-         return this.r = Math.max(bb, this.r), this.g = Math.max(Lb, this.g), this.b = Math.max(Qb, this.b), this.a = Math.max(Yb, this.a), this
+       maximizeInPlaceFromFloats(PP, JP, RP) {
+         return PP > this._x && (this.x = PP), JP > this._y && (this.y = JP), RP > this._z && (this.z = RP), this
+       }
+       isNonUniformWithinEpsilon(PP) {
+         const JP = Math.abs(this._x),
+           RP = Math.abs(this._y);
+         if (!(0, GP.WithinEpsilon)(JP, RP, PP)) return !0;
+         const AP = Math.abs(this._z);
+         return !(0, GP.WithinEpsilon)(JP, AP, PP) || !(0, GP.WithinEpsilon)(RP, AP, PP)
+       }
+       get isNonUniform() {
+         const PP = Math.abs(this._x);
+         if (PP !== Math.abs(this._y)) return !0;
+         return PP !== Math.abs(this._z)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L429` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L689) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L429)

```diff
-         throw new ReferenceError("Can not floor a color")
+         return PP._x = Math.floor(this._x), PP._y = Math.floor(this._y), PP._z = Math.floor(this._z), PP._isDirty = !0, PP
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L432` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L692) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L432)

```diff
-         throw new ReferenceError("Can not floor a color")
+         return new jP(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L435` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L695) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L435)

```diff
-         throw new ReferenceError("Can not fract a color")
+         return PP._x = this._x - Math.floor(this._x), PP._y = this._y - Math.floor(this._y), PP._z = this._z - Math.floor(this._z), PP._isDirty = !0, PP
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L438` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L698) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L438)

```diff
-         throw new ReferenceError("Can not fract a color")
+         return new jP(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L440-L441` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L700-L701) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L440-L441)

```diff
-       dT() {
-         throw new ReferenceError("Can not negate a color")
+       length() {
+         return Math.sqrt(this.lengthSquared())
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L443-L444` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L703-L704) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L443-L444)

```diff
-       negateInPlace() {
-         throw new ReferenceError("Can not negate a color")
+       lengthSquared() {
+         return this._x * this._x + this._y * this._y + this._z * this._z
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L446-L447` → after: `L706-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L706-L707) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L446-L447)

```diff
-       negateToRef(bb) {
-         throw new ReferenceError("Can not negate a color")
+       get hasAZeroComponent() {
+         return this._x * this._y * this._z === 0
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L449-L451` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L709-L710) · [Before (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L449-L451)

```diff
-       equalsWithEpsilon(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vb.b;
-         return (0, Hb.WithinEpsilon)(this.r, bb.r, Lb) && (0, Hb.WithinEpsilon)(this.g, bb.g, Lb) && (0, Hb.WithinEpsilon)(this.b, bb.b, Lb) && (0, Hb.WithinEpsilon)(this.a, bb.a, Lb)
+       normalize() {
+         return this.normalizeFromLength(this.length())
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L453-L454` → after: `L712-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L712-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L712-L715) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L453-L454)

```diff
-       wFb(bb, Lb, Qb, Yb) {
-         return this.r === bb && this.g === Lb && this.b === Qb && this.a === Yb
+       reorderInPlace(PP) {
+         if ("xyz" === (PP = PP.toLowerCase())) return this;
+         const JP = pP.Cy[0].Wk(this);
+         return this.x = JP[PP[0]], this.y = JP[PP[1]], this.z = JP[PP[2]], this
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L456-L457` → after: `L717-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L717-L718) · [Before (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L456-L457)

```diff
-       toString() {
-         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
+       rotateByQuaternionToRef(PP, JP) {
+         return PP.toRotationMatrix(pP.Matrix[0]), jP.TransformCoordinatesToRef(this, pP.Matrix[0], JP), JP
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L459-L460` → after: `L720-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L720-L721) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L459-L460)

```diff
-       getClassName() {
-         return "Color4"
+       rotateByQuaternionAroundPointToRef(PP, JP, RP) {
+         return this.subtractToRef(JP, pP.Cy[0]), pP.Cy[0].rotateByQuaternionToRef(PP, pP.Cy[0]), JP.addToRef(pP.Cy[0], RP), RP
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L462-L464` → after: `L723-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L723-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L723-L734) · [Before (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L462-L464)

```diff
-       getHashCode() {
-         let bb = 255 * this.r | 0;
-         return bb = 397 * bb ^ 255 * this.g, bb = 397 * bb ^ 255 * this.b, bb = 397 * bb ^ 255 * this.a, bb
+       cross(PP) {
+         return jP.CrossToRef(this, PP, new jP)
+       }
+       normalizeFromLength(PP) {
+         return 0 === PP || 1 === PP ? this : this.scaleInPlace(1 / PP)
+       }
+       normalizeToNew() {
+         return this.normalizeToRef(new jP)
+       }
+       normalizeToRef(PP) {
+         const JP = this.length();
+         return 0 === JP || 1 === JP ? (PP._x = this._x, PP._y = this._y, PP._z = this._z, PP._isDirty = !0, PP) : this.scaleToRef(1 / JP, PP)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L467` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L737) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L467)

```diff
-         return (new wb).qD(this)
+         return new jP(this._x, this._y, this._z)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L470` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L740) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L470)

```diff
-         return this.r = bb.r, this.g = bb.g, this.b = bb.b, this.a = bb.a, this
+         return this.nAP(PP._x, PP._y, PP._z)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L472-L473` → after: `L742-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L742-L743) · [Before (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L472-L473)

```diff
-       vYb(bb, Lb, Qb, Yb) {
-         return this.r = bb, this.g = Lb, this.b = Qb, this.a = Yb, this
+       nAP(PP, JP, RP) {
+         return this._x = PP, this._y = JP, this._z = RP, this._isDirty = !0, this
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L475-L476` → after: `L745-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L745-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L745-L808) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L475-L476)

```diff
-       set(bb, Lb, Qb, Yb) {
-         return this.vYb(bb, Lb, Qb, Yb)
+       set(PP, JP, RP) {
+         return this.nAP(PP, JP, RP)
+       }
+       BRP(PP) {
+         return this._x = this._y = this._z = PP, this._isDirty = !0, this
+       }
+       static GetClipFactor(PP, JP, RP, AP) {
+         const fP = jP.Dot(PP, RP);
+         return (fP - AP) / (fP - jP.Dot(JP, RP))
+       }
+       static GetAngleBetweenVectors(PP, JP, RP) {
+         const AP = PP.normalizeToRef(pP.Cy[1]),
+           fP = JP.normalizeToRef(pP.Cy[2]);
+         let sP = jP.Dot(AP, fP);
+         sP = (0, GP.Clamp)(sP, -1, 1);
+         const SP = Math.acos(sP),
+ ... (48 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L478-L479` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L810-L811) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L478-L479)

```diff
-       sYb(bb) {
-         return this.r = this.g = this.b = this.a = bb, this
+       static FromFloatArray(PP, JP) {
+         return jP.FromArray(PP, JP)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L481-L488` → after: `L813-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L813-L814) · [Before (L481-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L481-L488)

```diff
-       toHexString() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Lb = Math.round(255 * this.r),
-           Qb = Math.round(255 * this.g),
-           Yb = Math.round(255 * this.b);
-         if (bb) return "#" + (0, Hb.ToHex)(Lb) + (0, Hb.ToHex)(Qb) + (0, Hb.ToHex)(Yb);
-         const Vb = Math.round(255 * this.a);
-         return "#" + (0, Hb.ToHex)(Lb) + (0, Hb.ToHex)(Qb) + (0, Hb.ToHex)(Yb) + (0, Hb.ToHex)(Vb)
+       static FromArrayToRef(PP, JP, RP) {
+         return RP._x = PP[JP], RP._y = PP[JP + 1], RP._z = PP[JP + 2], RP._isDirty = !0, RP
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L490-L491` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L816-L817) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L490-L491)

```diff
-       fromHexString(bb) {
-         return "#" !== bb.substring(0, 1) || 9 !== bb.length && 7 !== bb.length || (this.r = parseInt(bb.substring(1, 3), 16) / 255, this.g = parseInt(bb.substring(3, 5), 16) / 255, this.b = parseInt(bb.substring(5, 7), 16) / 255, 9 === bb.length && (this.a = parseInt(bb.substrin … [truncated]
+       static FromFloatArrayToRef(PP, JP, RP) {
+         return jP.FromArrayToRef(PP, JP, RP)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L493-L496` → after: `L819-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L819-L820) · [Before (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L493-L496)

```diff
-       toLinearSpace() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Lb = new wb;
-         return this.toLinearSpaceToRef(Lb, bb), Lb
+       static FromFloatsToRef(PP, JP, RP, AP) {
+         return AP.nAP(PP, JP, RP), AP
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L498-L499` → after: `L822-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L822-L823) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L498-L499)

```diff
-       toLinearSpaceToRef(bb) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (bb.r = fb(this.r), bb.g = fb(this.g), bb.b = fb(this.b)) : (bb.r = rb(this.r), bb.g = rb(this.g), bb.b = rb(this.b)), bb.a = this.a, this
+       static Zero() {
+         return new jP(0, 0, 0)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L501-L504` → after: `L825-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L825-L826) · [Before (L501-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L501-L504)

```diff
-       toGammaSpace() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Lb = new wb;
-         return this.toGammaSpaceToRef(Lb, bb), Lb
+       static One() {
+         return new jP(1, 1, 1)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L506-L507` → after: `L828-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L828-L829) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L506-L507)

```diff
-       toGammaSpaceToRef(bb) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (bb.r = Ab(this.r), bb.g = Ab(this.g), bb.b = Ab(this.b)) : (bb.r = mb(this.r), bb.g = mb(this.g), bb.b = mb(this.b)), bb.a = this.a, this
+       static Up() {
+         return new jP(0, 1, 0)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L509-L510` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L831-L832) · [Before (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L509-L510)

```diff
-       static FromHexString(bb) {
-         return "#" !== bb.substring(0, 1) || 9 !== bb.length && 7 !== bb.length ? new wb(0, 0, 0, 0) : new wb(0, 0, 0, 1).fromHexString(bb)
+       static get UpReadOnly() {
+         return jP._UpReadOnly
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L512-L513` → after: `L834-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L834-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L834-L835) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L512-L513)

```diff
-       static Lerp(bb, Lb, Qb) {
-         return wb.LerpToRef(bb, Lb, Qb, new wb)
+       static get DownReadOnly() {
+         return jP._DownReadOnly
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L515-L516` → after: `L837-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L837-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L837-L933) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L515-L516)

```diff
-       static LerpToRef(bb, Lb, Qb, Yb) {
-         return Yb.r = bb.r + (Lb.r - bb.r) * Qb, Yb.g = bb.g + (Lb.g - bb.g) * Qb, Yb.b = bb.b + (Lb.b - bb.b) * Qb, Yb.a = bb.a + (Lb.a - bb.a) * Qb, Yb
+       static get RightReadOnly() {
+         return jP._RightReadOnly
+       }
+       static get LeftReadOnly() {
+         return jP._LeftReadOnly
+       }
+       static get LeftHandedForwardReadOnly() {
+         return jP._LeftHandedForwardReadOnly
+       }
+       static get RightHandedForwardReadOnly() {
+         return jP._RightHandedForwardReadOnly
+       }
+       static get LeftHandedBackwardReadOnly() {
+         return jP._LeftHandedBackwardReadOnly
+       }
+       static get RightHandedBackwardReadOnly() {
+ ... (81 more added lines; see GitHub link above)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L525-L529` → after: `L942-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L942-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L942-L945) · [Before (L525-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L525-L529)

```diff
-           Fb = bb.r * rb + Qb.r * fb + Lb.r * mb + Yb.r * Ab,
-           Xb = bb.g * rb + Qb.g * fb + Lb.g * mb + Yb.g * Ab,
-           Gb = bb.b * rb + Qb.b * fb + Lb.b * mb + Yb.b * Ab,
-           Tb = bb.a * rb + Qb.a * fb + Lb.a * mb + Yb.a * Ab;
-         return new wb(Fb, Xb, Gb, Tb)
+           gP = PP._x * GP + RP._x * lP + JP._x * wP + AP._x * IP,
+           vP = PP._y * GP + RP._y * lP + JP._y * wP + AP._y * IP,
+           yP = PP._z * GP + RP._z * lP + JP._z * wP + AP._z * IP;
+         return new jP(gP, vP, yP)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L537` → after: `L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L953) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L537)

```diff
-         Hb.r = 6 * (Sb - Vb) * bb.r + (3 * Sb - 4 * Vb + 1) * Lb.r + 6 * (-Sb + Vb) * Qb.r + (3 * Sb - 2 * Vb) * Yb.r, Hb.g = 6 * (Sb - Vb) * bb.g + (3 * Sb - 4 * Vb + 1) * Lb.g + 6 * (-Sb + Vb) * Qb.g + (3 * Sb - 2 * Vb) * Yb.g, Hb.b = 6 * (Sb - Vb) * bb.b + (3 * Sb - 4 * Vb + 1 … [truncated]
+         return sP._x = 6 * (SP - fP) * PP._x + (3 * SP - 4 * fP + 1) * JP._x + 6 * (-SP + fP) * RP._x + (3 * SP - 2 * fP) * AP._x, sP._y = 6 * (SP - fP) * PP._y + (3 * SP - 4 * fP + 1) * JP._y + 6 * (-SP + fP) * RP._y + (3 * SP - 2 * fP) * AP._y, sP._z = 6 * (SP - fP) * PP._z + ( … [truncated]
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L539-L541` → after: `L955-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L955-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L955-L957) · [Before (L539-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L539-L541)

```diff
-       static FromColor3(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         return new wb(bb.r, bb.g, bb.b, Lb)
+       static Lerp(PP, JP, RP) {
+         const AP = new jP(0, 0, 0);
+         return jP.LerpToRef(PP, JP, RP, AP), AP
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L543-L545` → after: `L959-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L959-L960) · [Before (L543-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L543-L545)

```diff
-       static FromArray(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return new wb(bb[Lb], bb[Lb + 1], bb[Lb + 2], bb[Lb + 3])
+       static LerpToRef(PP, JP, RP, AP) {
+         return AP._x = PP._x + (JP._x - PP._x) * RP, AP._y = PP._y + (JP._y - PP._y) * RP, AP._z = PP._z + (JP._z - PP._z) * RP, AP._isDirty = !0, AP
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L547-L550` → after: `L962-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L962-L963) · [Before (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L547-L550)

```diff
-       static FromArrayToRef(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Qb = arguments.length > 2 ? arguments[2] : void 0;
-         Qb.r = bb[Lb], Qb.g = bb[Lb + 1], Qb.b = bb[Lb + 2], Qb.a = bb[Lb + 3]
+       static Dot(PP, JP) {
+         return PP._x * JP._x + PP._y * JP._y + PP._z * JP._z
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L552-L553` → after: `L965-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L965-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L965-L966) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L552-L553)

```diff
-       static FromInts(bb, Lb, Qb, Yb) {
-         return new wb(bb / 255, Lb / 255, Qb / 255, Yb / 255)
+       dot(PP) {
+         return this._x * PP._x + this._y * PP._y + this._z * PP._z
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L555-L564` → after: `L968-L2733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L968-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L968-L2733) · [Before (L555-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L555-L564)

```diff
-       static CheckColors4(bb, Lb) {
-         if (bb.length === 3 * Lb) {
-           const Lb = [];
-           for (let Qb = 0; Qb < bb.length; Qb += 3) {
-             const Yb = Qb / 3 * 4;
-             Lb[Yb] = bb[Qb], Lb[Yb + 1] = bb[Qb + 1], Lb[Yb + 2] = bb[Qb + 2], Lb[Yb + 3] = 1
-           }
-           return Lb
-         }
-         return bb
+       static Cross(PP, JP) {
+         const RP = new jP;
+         return jP.CrossToRef(PP, JP, RP), RP
+       }
+       static CrossToRef(PP, JP, RP) {
+         const AP = PP._y * JP._z - PP._z * JP._y,
+           fP = PP._z * JP._x - PP._x * JP._z,
+           sP = PP._x * JP._y - PP._y * JP._x;
+         return RP.nAP(AP, fP, sP), RP
+       }
+       static Normalize(PP) {
+         const JP = jP.Zero();
+         return jP.NormalizeToRef(PP, JP), JP
+       }
+       static NormalizeToRef(PP, JP) {
+         return PP.normalizeToRef(JP), JP
+ ... (1750 more added lines; see GitHub link above)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L567` → after: `L2736-L2738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR2736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L2736-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L2736-L2738) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L567)

```diff
-     wb._V8PerformanceHack = new wb(.5, .5, .5, .5);
+     zP._IdentityReadOnly = zP.Identity();
+     class pP {}
+     pP.Cy = (0, fP.e)(11, jP.Zero), pP.Matrix = (0, fP.e)(2, zP.Identity), pP.Quaternion = (0, fP.e)(3, yP.Zero);
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L569` → after: `L2740-L2741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR2740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L2740-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L2740-L2741) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L569)

```diff
-     Xb.Color3 = (0, Yb.b)(3, Fb.Black), Xb.Color4 = (0, Yb.b)(3, (() => new wb(0, 0, 0, 0)));
+     xP.Vector2 = (0, fP.e)(3, gP.Zero), xP.Cy = (0, fP.e)(13, jP.Zero), xP.Vector4 = (0, fP.e)(3, vP.Zero), xP.Quaternion = (0, fP.e)(3, yP.Zero), xP.Matrix = (0, fP.e)(8, zP.Identity);
+     const LP = zP.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L587` → after: `L2766-L2780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR2766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L2766-L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L2766-L2780) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L587)

```diff
-       }), (0, Sb.e)("BABYLON.Color3", Fb), (0, Sb.e)("BABYLON.Color4", wb))
+       }), Object.defineProperties(yP.prototype, {
+         dimension: {
+           value: [4]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(zP.prototype, {
+         dimension: {
+           value: [4, 4]
+         },
+         rank: {
+           value: 2
+         }
+       }), (0, wP.f)("BABYLON.Vector2", gP), (0, wP.f)("BABYLON.Vector3", jP), (0, wP.f)("BABYLON.Vector4", vP), (0, wP.f)("BABYLON.Matrix", zP))
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L590` → after: `L2783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR2783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L2783) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L590)

```diff
-   40630: (bb, Lb, Qb) => {
+   40997: (PP, JP, RP) => {
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L592-L594` → after: `L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR2785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L2785) · [Before (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L592-L594)

```diff
-       b: () => Hb,
-       f: () => Yb,
-       i: () => Vb
+       b: () => SP
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L596-L754` → after: `L2787-L2800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L2787-L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L2787-L2800) · [Before (L596-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L596-L754)

```diff
-     const Yb = 1 / 2.2,
-       Vb = 2.2;
-     Math.sqrt(5);
-     let Hb = .001
-   },
-   40659: (bb, Lb, Qb) => {
-     function Yb(bb) {
-       return parseInt(bb.toString().replace(/\W/g, ""))
-     }
- 
-     function Vb(bb, Lb) {
-       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(bb - Lb) <= Qb
-     }
- 
-     function Hb(bb, Lb, Qb) {
- ... (143 more removed lines; see GitHub link above)
+     const AP = "undefined" !== typeof WeakRef;
+     class fP {
+       constructor(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           RP = arguments.length > 2 ? arguments[2] : void 0,
+           AP = arguments.length > 3 ? arguments[3] : void 0;
+         this.initialize(PP, JP, RP, AP)
+       }
+       initialize(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           RP = arguments.length > 2 ? arguments[2] : void 0,
+           AP = arguments.length > 3 ? arguments[3] : void 0;
+         return this.mask = PP, this.skipNextObservers = JP, this.target = RP, this.currentTarget = AP, this
+       }
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L756-L758` → after: `L2802-L2810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR2802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L2802-L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L2802-L2810) · [Before (L756-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L756-L758)

```diff
- 
-     function Vb(bb, Lb) {
-       return Yb(bb, Lb)
+     class sP {
+       constructor(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         this.callback = PP, this.mask = JP, this.scope = RP, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
+       }
+       remove() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this._remove && this._remove(PP)
+       }
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L760-L774` → after: `L2812-L2836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR2812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L2812-L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L2812-L2836) · [Before (L760-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L760-L774)

```diff
-     Qb.d(Lb, {
-       b: () => Yb,
-       c: () => Vb,
-       e: () => Sb
-     });
-     const Hb = ["push", "splice", "pop", "shift", "unshift"];
- 
-     function Sb(bb, Lb) {
-       const Qb = Hb.map((Qb => function(bb, Lb, Qb) {
-         const Yb = bb[Lb];
-         if ("function" !== typeof Yb) return null;
-         const Vb = function() {
-           const Yb = bb.length,
-             Hb = Vb.previous.apply(bb, arguments);
-           return Qb(Lb, Yb), Hb
+     class SP {
+       static FromPromise(PP, JP) {
+         const RP = new SP;
+         return PP.then((PP => {
+           RP.notifyObservers(PP)
+         })).catch((PP => {
+           if (!JP) throw PP;
+           JP.notifyObservers(PP)
+         })), RP
+       }
+       get observers() {
+         return this._observers
+       }
+       constructor(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this.notifyIfTriggered = JP, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new fP(0), PP && (this._onObserverAdded = PP)
+ ... (9 more added lines; see GitHub link above)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L776-L780` → after: `L2838-L2855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L2838-L2855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L2838-L2855) · [Before (L776-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L776-L780)

```diff
-         return Yb.next = Vb, Vb.previous = Yb, bb[Lb] = Vb, () => {
-           const Qb = Vb.previous;
-           if (!Qb) return;
-           const Yb = Vb.next;
-           Yb ? (Qb.next = Yb, Yb.previous = Qb) : (Qb.next = void 0, bb[Lb] = Qb), Vb.next = void 0, Vb.previous = void 0
+         return fP._remove = function() {
+           let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           const JP = SP.deref();
+           JP && (PP ? JP.remove(fP) : JP._remove(fP))
+         }, fP
+       }
+       addOnce(PP) {
+         return this.add(PP, void 0, void 0, void 0, !0)
+       }
+       remove(PP) {
+         if (!PP) return !1;
+         PP._remove = null;
+         return -1 !== this._observers.indexOf(PP) && (this._deferUnregister(PP), !0)
+       }
+       removeCallback(PP, JP) {
+         for (let RP = 0; RP < this._observers.length; RP++) {
+ ... (2 more added lines; see GitHub link above)
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L782-L784` → after: `L2857-L2915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR2857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L2857-L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/298.js#L2857-L2915) · [Before (L782-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/298.js#L782-L784)

```diff
-       }(bb, Qb, Lb)));
-       return () => {
-         for (const bb of Qb) bb?.()
+         return !1
+       }
+       _deferUnregister(PP) {
+         PP._willBeUnregistered || (this._numObserversMarkedAsDeleted++, PP.unregisterOnNextCall = !1, PP._willBeUnregistered = !0, setTimeout((() => {
+           this._remove(PP)
+         }), 0))
+       }
+       _remove(PP) {
+         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (!PP) return !1;
+         const RP = this._observers.indexOf(PP);
+         return -1 !== RP && (JP && this._numObserversMarkedAsDeleted--, this._observers.splice(RP, 1), !0)
+       }
+       makeObserverTopPriority(PP) {
+         this._remove(PP, !1), this._observers.unshift(PP)
+       }
+ ... (43 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/299.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/299.js#L4)

```diff
-   40647: (bb, Lb, Qb) => {
+   41088: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/299.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/299.js#L6)

```diff
-       e: () => Vb
+       c: () => gP,
+       g: () => jP,
+       h: () => zP,
+       i: () => vP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8` → after: `L11-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/299.js#L11-L30) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/299.js#L8)

```diff
-     var Yb = Qb(40655);
+     var AP = RP(40981),
+       fP = RP(40976),
+       sP = RP(41003),
+       SP = RP(41014);
+ 
+     function GP(PP) {
+       return Math.pow(PP, fP.j)
+     }
+ 
+     function lP(PP) {
+       return PP <= .04045 ? .0773993808 * PP : Math.pow(.947867299 * (PP + .055), 2.4)
+     }
+ 
+     function wP(PP) {
+       return Math.pow(PP, fP.h)
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L10-L17` → after: `L32-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L32-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/299.js#L32-L588) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/299.js#L10-L17)

```diff
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     Vb.Instances = [], Vb.OnEnginesDisposedObservable = new Yb.c, Vb._LastCreatedScene = null, Vb.UseFallbackTexture = !0, Vb.FallbackTexture = ""
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.r = PP, this.g = JP, this.b = RP
+       }
+       toString() {
+         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
+       }
+       getClassName() {
+         return "Color3"
+       }
+       getHashCode() {
+         let PP = 255 * this.r | 0;
+         return PP = 397 * PP ^ 255 * this.g, PP = 397 * PP ^ 255 * this.b, PP
+       }
+ ... (541 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L19` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/299.js#L590) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/299.js#L19)

```diff
-   42357: (bb, Lb, Qb) => {
+   40976: (PP, JP, RP) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L21` → after: `L592-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/299.js#L592-L594) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/299.js#L21)

```diff
-       d: () => Hb
+       e: () => sP,
+       h: () => AP,
+       j: () => fP
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L23-L60` → after: `L596-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L596-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/299.js#L596-L599) · [Before (L23-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/299.js#L23-L60)

```diff
-     var Yb = Qb(42366);
-     const Vb = (bb, Lb, Qb) => bb ? bb.getClassName && "Mesh" === bb.getClassName() ? null : !bb.getClassName || "SubMesh" !== bb.getClassName() && "PhysicsBody" !== bb.getClassName() ? bb.clone ? bb.clone() : Array.isArray(bb) ? bb.slice() : Qb && "object" === typeof bb ? {
-       ...bb
-     } : null : bb.clone(Lb) : null;
-     class Hb {
-       static DeepCopy(bb, Lb, Qb, Hb) {
-         let Sb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const rb = function(bb) {
-           const Lb = [];
-           do {
-             const Qb = Object.getOwnPropertyNames(bb);
-             for (const bb of Qb) - 1 === Lb.indexOf(bb) && Lb.push(bb)
-           } while (bb = Object.getPrototypeOf(bb));
-           return Lb
-         }(bb);
-         for (const mb of rb) {
- ... (22 more removed lines; see GitHub link above)
+     const AP = 1 / 2.2,
+       fP = 2.2;
+     Math.sqrt(5);
+     let sP = .001
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L62-L70` → after: `L601-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L601-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/299.js#L601-L747) · [Before (L62-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/299.js#L62-L70)

```diff
-   41507: (bb, Lb, Qb) => {
-     function Yb() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (bb => {
-         const Lb = 16 * Math.random() | 0;
-         return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
-       }))
-     }
-     Qb.d(Lb, {
-       b: () => Yb
+   41003: (PP, JP, RP) => {
+     function AP(PP) {
+       return parseInt(PP.toString().replace(/\W/g, ""))
+     }
+ 
+     function fP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(PP - JP) <= RP
+     }
+ 
+     function sP(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return PP < JP - AP || PP > RP + AP
+     }
+ 
+     function SP(PP, JP) {
+ ... (131 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L73` → after: `L750-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L750-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/299.js#L750-L759) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/299.js#L73)

```diff
-   42366: (bb, Lb, Qb) => {
+   40981: (PP, JP, RP) => {
+     function AP(PP, JP) {
+       const RP = [];
+       for (let AP = 0; AP < PP; ++AP) RP.push(JP());
+       return RP
+     }
+ 
+     function fP(PP, JP) {
+       return AP(PP, JP)
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L75` → after: `L761-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L761-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/299.js#L761-L763) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/299.js#L75)

```diff
-       d: () => Yb
+       b: () => AP,
+       e: () => fP,
+       g: () => SP
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L77-L142` → after: `L765-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L765-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/299.js#L765-L786) · [Before (L77-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/299.js#L77-L142)

```diff
-     class Yb {
-       static _CheckLimit(bb, Lb) {
-         let Qb = Yb._LogLimitOutputs[bb];
-         return Qb ? Qb.current++ : (Qb = {
-           limit: Lb,
-           current: 1
-         }, Yb._LogLimitOutputs[bb] = Qb), Qb.current <= Qb.limit
-       }
-       static _GenerateLimitMessage(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const Qb = Yb._LogLimitOutputs[bb];
-         if (!Qb || !Yb.MessageLimitReached) return;
-         const Vb = this._Levels[Lb];
-         Qb.current === Qb.limit && Yb[Vb.name](Yb.MessageLimitReached.replace(/%LIMIT%/g, "" + Qb.limit).replace(/%TYPE%/g, Vb.name ?? ""))
-       }
-       static _AddLogEntry(bb) {
- ... (50 more removed lines; see GitHub link above)
+     const sP = ["push", "splice", "pop", "shift", "unshift"];
+ 
+     function SP(PP, JP) {
+       const RP = sP.map((RP => function(PP, JP, RP) {
+         const AP = PP[JP];
+         if ("function" !== typeof AP) return null;
+         const fP = function() {
+           const AP = PP.length,
+             sP = fP.previous.apply(PP, arguments);
+           return RP(JP, AP), sP
+         };
+         return AP.next = fP, fP.previous = AP, PP[JP] = fP, () => {
+           const RP = fP.previous;
+           if (!RP) return;
+           const AP = fP.next;
+           AP ? (RP.next = AP, AP.previous = RP) : (RP.next = void 0, PP[JP] = RP), fP.next = void 0, fP.previous = void 0
+ ... (6 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L144-L290` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/299.js#L788) · [Before (L144-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/299.js#L144-L290)

```diff
-   40655: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Sb
-     });
-     const Yb = "undefined" !== typeof WeakRef;
-     class Vb {
-       constructor(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Qb = arguments.length > 2 ? arguments[2] : void 0,
-           Yb = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(bb, Lb, Qb, Yb)
-       }
-       initialize(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Qb = arguments.length > 2 ? arguments[2] : void 0,
-           Yb = arguments.length > 3 ? arguments[3] : void 0;
- ... (131 more removed lines; see GitHub link above)
+   41014: (PP, JP, RP) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L293` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/299.js#L791) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/299.js#L293)

```diff
-       e: () => Vb
+       f: () => fP
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/300.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/300.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L4-L12` → after: `L4-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L4-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/300.js#L4-L148) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/300.js#L4-L12)

```diff
-   40697: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => rb,
-       e: () => Sb,
-       g: () => Vb
-     });
-     const Yb = 1024,
-       Vb = 16,
-       Hb = 36e4;
+   40988: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => fP
+     });
+     var AP = RP(40997);
+     class fP {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     fP.Instances = [], fP.OnEnginesDisposedObservable = new AP.b, fP._LastCreatedScene = null, fP.UseFallbackTexture = !0, fP.FallbackTexture = ""
+   },
+   42694: (PP, JP, RP) => {
+ ... (129 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L15-L35` → after: `L151-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L151-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/300.js#L151-L185) · [Before (L15-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/300.js#L15-L35)

```diff
-         this.boneCount = bb, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * bb), this.position = new Float64Array(3 * bb), this.scale = new Float64Array(3 * bb).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let bb = 0; bb < this.boneCount; bb++)
-           if (0 !== this.touched[bb])
-             for (let Lb = 3 * bb; Lb < 3 * bb + 3; Lb++) {
-               const bb = this.rotation[Lb],
-                 Qb = this.position[Lb],
-                 Sb = this.scale[Lb];
-               bb >= -36e4 && bb <= Hb || (this.rotation[Lb] = fb(bb, Hb)), Qb >= -1024 && Qb <= Yb || (this.position[Lb] = fb(Qb, Yb)), Sb >= -Vb && Sb <= Vb || (this.scale[Lb] = fb(Sb, Vb, 1))
-             }
-       }
-       reset() {
-         for (let bb = 0; bb < this.boneCount; bb++)
-           if (0 !== this.touched[bb]) {
-             this.touched[bb] = 0;
- ... (5 more removed lines; see GitHub link above)
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           RP = arguments.length > 2 ? arguments[2] : void 0,
+           AP = arguments.length > 3 ? arguments[3] : void 0;
+         this.initialize(PP, JP, RP, AP)
+       }
+       initialize(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           RP = arguments.length > 2 ? arguments[2] : void 0,
+           AP = arguments.length > 3 ? arguments[3] : void 0;
+         return this.mask = PP, this.skipNextObservers = JP, this.target = RP, this.currentTarget = AP, this
+       }
+     }
+     class sP {
+       constructor(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         this.callback = PP, this.mask = JP, this.scope = RP, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L37-L54` → after: `L187-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L187-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/300.js#L187-L216) · [Before (L37-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/300.js#L37-L54)

```diff
-         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * bb), this.position = new Float64Arra … [truncated]
-       }
-       touch(bb, Lb, Qb) {
-         0 === this.touched[bb] && (this.touched[bb] = 1, this.touchedBones[this.touchedCount++] = bb), this.boneWeight[bb] += Lb, Qb && (this.overrides[bb] = 1)
-       }
-       applyTo(bb, Lb, Qb) {
-         let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         for (let Vb = 0; Vb < this.touchedCount; Vb++) {
-           const Hb = this.touchedBones[Vb],
-             Sb = this.boneWeight[Hb];
-           if (Qb || 1 === this.overrides[Hb]) {
-             const Qb = Lb * Math.min(1, Sb);
-             for (let Lb = 3 * Hb; Lb < 3 * Hb + 3; Lb++) bb.rotation[Lb] += (this.rotation[Lb] / Sb - bb.rotation[Lb]) * Qb, bb.position[Lb] += (this.position[Lb] / Sb - bb.position[Lb]) * Qb, bb.scale[Lb] += (1 + this.scaleDelta[Lb] / Sb - bb.scale[Lb]) * Qb
-           } else {
-             const Qb = Yb && Sb > 1 ? Lb / Sb : Lb;
-             for (let Lb = 3 * Hb; Lb < 3 * Hb + 3; Lb++) bb.rotation[Lb] += this.rotation[Lb] * Qb, bb.position[Lb] += this.position[Lb] * Qb, bb.scale[Lb] *= 1 + this.scaleDelta[Lb] * Qb
- ... (2 more removed lines; see GitHub link above)
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this.notifyIfTriggered = JP, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new fP(0), PP && (this._onObserverAdded = PP)
+       }
+       add(PP) {
+         let JP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           RP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if (!PP) return null;
+         const fP = new sP(PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
+         fP.unregisterOnNextCall = RP, JP ? this._observers.unshift(fP) : this._observers.push(fP), this._onObserverAdded && this._onObserverAdded(fP), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(fP, this._lastNotifiedValue);
+         const SP = AP ? new WeakRef(this) : {
+           deref: () => this
+         };
+         return fP._remove = function() {
+           let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           const JP = SP.deref();
+           JP && (PP ? JP.remove(fP) : JP._remove(fP))
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L58-L61` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/300.js#L259-L261) · [Before (L58-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/300.js#L58-L61)

```diff
-         for (let bb = 0; bb < this.touchedCount; bb++) {
-           const Lb = this.touchedBones[bb];
-           this.touched[Lb] = 0, this.overrides[Lb] = 0, this.boneWeight[Lb] = 0;
-           for (let bb = 3 * Lb; bb < 3 * Lb + 3; bb++) this.rotation[bb] = 0, this.position[bb] = 0, this.scaleDelta[bb] = 0
+         for (; this._observers.length;) {
+           const PP = this._observers.pop();
+           PP && (PP._remove = null)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L63-L65` → after: `L263-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L263-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/300.js#L263-L295) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/300.js#L63-L65)

```diff
-         this.touchedCount = 0
-       }
-     }
+         this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
+       }
+       cleanLastNotifiedState() {
+         this._hasNotified = !1, this._lastNotifiedValue = void 0
+       }
+       clone() {
+         const PP = new SP;
+         return PP._observers = this._observers.slice(0), PP
+       }
+       hasSpecificMask() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
+         for (const JP of this._observers)
+           if (JP.mask & PP || JP.mask === PP) return !0;
+         return !1
+       }
+     }
+ ... (17 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L68-L80` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/300.js#L298-L299) · [Before (L68-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/300.js#L68-L80)

```diff
-       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(bb) ? Qb : Math.min(Lb, Math.max(-Lb, bb))
-     }
-   },
-   40692: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => fb,
-       g: () => rb
-     });
-     var Yb = Qb(40680),
-       Vb = Qb(445),
-       Hb = Qb(2364),
-       Sb = Qb(40697);
+       AP[PP] = JP
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L83-L390` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/300.js#L302-L303) · [Before (L83-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/300.js#L83-L390)

```diff
-       if ("HV" in bb) return gb.createAnimationScript(bb);
-       return new Ab(bb).createAnimationScript()
-     }
- 
-     function fb(bb, Lb, Qb, Vb) {
-       const Hb = bb.HV <= 0 ? 1 : Lb + Qb * Math.max(0, Vb) / bb.HV;
-       return bb.SV === Yb.n.LoopOnLastFrame ? Hb % 1 : bb.SV === Yb.n.NoLoop && Hb >= 1 ? null : Math.min(1, Hb)
-     }
-     class mb {
-       createAnimationScript(bb) {
-         const {
-           HV: Lb,
-           loop: Qb,
-           rV: Yb
-         } = bb;
-         return {
- ... (292 more removed lines; see GitHub link above)
+       return AP[PP]
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/301.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/301.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/301.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/301.js#L4)

```diff
-   40741: (bb, Lb, Qb) => {
+   41043: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/301.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/301.js#L6-L7)

```diff
-       Color3: () => Yb.c,
-       c: () => Yb.e
+       c: () => GP,
+       f: () => SP,
+       h: () => fP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L9-L10` → after: `L10-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L10-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/301.js#L10-L390) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/301.js#L9-L10)

```diff
-     var Yb = Qb(40749);
-     (0, Yb.h)()
+     const AP = 1024,
+       fP = 16,
+       sP = 36e4;
+     class SP {
+       constructor(PP) {
+         this.boneCount = PP, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * PP), this.position = new Float64Array(3 * PP), this.scale = new Float64Array(3 * PP).fill(1), this.touched = new Uint8Arra … [truncated]
+       }
+       clampToLimits() {
+         for (let PP = 0; PP < this.boneCount; PP++)
+           if (0 !== this.touched[PP])
+             for (let JP = 3 * PP; JP < 3 * PP + 3; JP++) {
+               const PP = this.rotation[JP],
+                 RP = this.position[JP],
+                 SP = this.scale[JP];
+               PP >= -36e4 && PP <= sP || (this.rotation[JP] = lP(PP, sP)), RP >= -1024 && RP <= AP || (this.position[JP] = lP(RP, AP)), SP >= -fP && SP <= fP || (this.scale[JP] = lP(SP, fP, 1))
+             }
+ ... (365 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/302.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/302.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L7)

```diff
-   68042: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       DEVTOOLS_SHADERS: () => Hb,
-       registerDevtoolsShader: () => Sb
+   41084: (PP, JP, RP) => {
+     RP.d(JP, {
+       Color3: () => AP.c,
+       c: () => AP.g
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L9-L280` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/302.js#L9-L10) · [Before (L9-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/302.js#L9-L280)

```diff
-     var Yb = Qb(44028),
-       Vb = Qb(40765);
-     const Hb = {
-       devtoolsNormal: function(bb) {
-         return {
-           vertex: `\n\t\t\t${(0,Vb.g)(bb,"position","vec3")}\n\t\t\t${(0,Vb.g)(bb,"normal","vec3")}\n\t\t\t${(0,Vb.sb)(bb,"worldViewProjection","mat4")}\n\t\t\t${(0,Vb.sb)(bb,"world","mat4")}\n\t\t\t${(0,Vb.xb)(bb,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Vb.yb)(bb,`\n\t\t\t\t${ … [truncated]
-           fragment: `\n\t\t\t${(0,Vb.xb)(bb,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Vb.K)(bb,`\n\t\t\t\t\n\t\t\t\t${(0,Vb.A)(bb,"vec3","normalColor",`abs(${(0,Vb.L)(bb,"vNormal")})`)}\n\t\t\t\t${(0,Vb.G)(bb)} = ${(0,Vb.p)(bb,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
-         }
-       },
-       devtoolsWhite: function(bb) {
-         return {
-           vertex: `\n\t\t\t${(0,Vb.g)(bb,"position","vec3")}\n\t\t\t${(0,Vb.sb)(bb,"worldViewProjection","mat4")}\n\n\t\t\t${(0,Vb.yb)(bb,`\n\t\t\t\t${(0,Vb.l)(bb)} = ${(0,Vb.ub)(bb,"worldViewProjection")} * ${(0,Vb.p)(bb,"vec4",(0,Vb.Ab)(bb,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
-           fragment: `\n\t\t\t${(0,Vb.K)(bb,`\n\t\t\t\t${(0,Vb.G)(bb)} = ${(0,Vb.p)(bb,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
-         }
-       },
-       devtoolsDepth: function(bb) {
- ... (256 more removed lines; see GitHub link above)
+     var AP = RP(41088);
+     (0, AP.h)()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 1. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/303.js#L4-L40) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/303.js#L4)

```diff
-   45164: (bb, Lb, Qb) => {
+   68249: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       DEVTOOLS_SHADERS: () => sP,
+       registerDevtoolsShader: () => SP
+     });
+     var AP = RP(44399),
+       fP = RP(41104);
+     const sP = {
+       devtoolsNormal: function(PP) {
+         return {
+           vertex: `\n\t\t\t${(0,fP.g)(PP,"position","vec3")}\n\t\t\t${(0,fP.g)(PP,"normal","vec3")}\n\t\t\t${(0,fP.Mb)(PP,"worldViewProjection","mat4")}\n\t\t\t${(0,fP.Mb)(PP,"world","mat4")}\n\t\t\t${(0,fP.Qb)(PP,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,fP.Ub)(PP,`\n\t\t\t\t${ … [truncated]
+           fragment: `\n\t\t\t${(0,fP.Qb)(PP,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,fP.T)(PP,`\n\t\t\t\t\n\t\t\t\t${(0,fP.C)(PP,"vec3","normalColor",`abs(${(0,fP.X)(PP,"vNormal")})`)}\n\t\t\t\t${(0,fP.O)(PP)} = ${(0,fP.q)(PP,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsWhite: function(PP) {
+         return {
+ ... (21 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L6` → after: `L42-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L42-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/303.js#L42-L78) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/303.js#L6)

```diff
-       noaDevTools: () => Fb
+       $: () => kP,
+       A: () => gP,
+       Bb: () => BP,
+       C: () => IP,
+       F: () => hP,
+       Fb: () => qP,
+       Gb: () => nP,
+       I: () => rP,
+       Ib: () => wP,
+       L: () => sP,
+       Mb: () => xP,
+       Nb: () => mP,
+       O: () => NP,
+       Qb: () => pP,
+       S: () => oP,
+       T: () => ZP,
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L8-L251` → after: `L80-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L80-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/303.js#L80-L262) · [Before (L8-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/303.js#L8-L251)

```diff
-     var Yb = Qb(41008),
-       Vb = Qb(40994),
-       Hb = Qb(2962),
-       Sb = Qb(2169),
-       rb = Qb(44961);
- 
-     function fb(bb) {
-       const {
-         eF: Lb
-       } = bb, Qb = Lb.engine, Yb = {
-         width: Qb.getRenderWidth(),
-         height: Qb.getRenderHeight()
-       };
-       return {
-         canvas: Qb.getRenderingCanvas(),
-         maxTextureSize: Qb.getCaps().maxTextureSize,
- ... (228 more removed lines; see GitHub link above)
+     const AP = {
+       GLSL: 0,
+       WGSL: 1
+     };
+ 
+     function fP(PP) {
+       return PP === AP.WGSL
+     }
+ 
+     function sP(PP, JP, RP) {
+       return fP(PP) ? RP : JP
+     }
+     const SP = new Map([
+       ["int", "i32"],
+       ["float", "f32"],
+       ["vec2", "vec2f"],
+ ... (167 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L254` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/303.js#L265) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/303.js#L254)

```diff
-   44961: (bb, Lb, Qb) => {
+   44399: (PP, JP, RP) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L256-L258` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/303.js#L267) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/303.js#L256-L258)

```diff
-       d: () => rb,
-       e: () => mb,
-       i: () => fb
+       c: () => AP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L391-L604` → after: `L270-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L270-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/303.js#L270-L280) · [Before (L391-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/303.js#L391-L604)

```diff
-       constructor(bb, Lb) {
-         this.aF = bb, this.engine = Lb, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
-       }
-       apply(bb, Lb) {
-         if (!Lb) return;
-         const Qb = Lb.getProjectionMatrix().m,
-           Sb = 0 === Hb && 0 === Qb[15],
-           rb = Lb.globalPosition,
-           {
-             engine: mb
-           } = this,
-           Ab = Sb ? (0, Vb.e)(Qb, mb.getRenderWidth(), mb.getRenderHeight()) : 0;
-         rb.x === this.eyeX && rb.y === this.eyeY && rb.z === this.eyeZ && Ab === this.focalPx && Sb === this.culling || (this.epoch++, this.eyeX = rb.x, this.eyeY = rb.y, this.eyeZ = rb.z, this.focalPx = Ab, this.culling = Sb);
-         const {
-           epoch: Fb,
-           range: wb
- ... (198 more removed lines; see GitHub link above)
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.ShadersRepository : AP.ShadersRepositoryWGSL
+       }
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.ShadersStore : AP.ShadersStoreWGSL
+       }
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.IncludesShadersStore : AP.IncludesShadersStoreWGSL
+       }
+     }
+     AP.ShadersRepository = "src/Shaders/", AP.ShadersStore = {}, AP.IncludesShadersStore = {}, AP.ShadersRepositoryWGSL = "src/ShadersWGSL/", AP.ShadersStoreWGSL = {}, AP.IncludesShadersStoreWGSL = {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/304.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/304.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L2)

```diff
- export const ids = [304, 305];
+ export const ids = [304];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L4)

```diff
-   44444: (bb, Lb, Qb) => {
+   45569: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L6-L7)

```diff
-       b: () => Ab,
-       e: () => wb
+       noaDevTools: () => gP
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L9-L92` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L8-L12) · [Before (L9-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L9-L92)

```diff
-     var Yb = Qb(44185),
-       Vb = Qb(44189),
-       Hb = Qb(40628),
-       Sb = Qb(40749),
-       rb = Qb(44450),
-       fb = Qb(44415),
-       mb = Qb(40674);
-     let Ab = (() => {
-         var bb;
-         let Lb, Qb, fb = rb.e,
-           mb = [],
-           Ab = [],
-           Fb = [],
-           wb = [];
-         return bb = class extends fb {
-           constructor(bb, Lb, Qb, Vb) {
- ... (68 more removed lines; see GitHub link above)
+     var AP = RP(41353),
+       fP = RP(41343),
+       sP = RP(3016),
+       SP = RP(2160),
+       GP = RP(45348);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L94-L139` → after: `L14-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L14-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L14-L38) · [Before (L94-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L94-L139)

```diff
-     function wb() {
-       Fb || (Fb = !0, fb.d.AddNodeConstructor("Light_Type_3", ((bb, Lb) => () => new Ab(bb, Hb.l.Zero(), Lb))), (0, mb.e)("BABYLON.HemisphericLight", Ab))
-     }
-   },
-   41345: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Vb
-     });
-     var Yb = Qb(41349);
-     class Vb {
-       static GetPlanes(bb) {
-         const Lb = [];
-         for (let Qb = 0; Qb < 6; Qb++) Lb.push(new Yb.e(0, 0, 0, 0));
-         return Vb.GetPlanesToRef(bb, Lb), Lb
-       }
-       static GetNearPlaneToRef(bb, Lb) {
- ... (30 more removed lines; see GitHub link above)
+     function lP(PP) {
+       const {
+         og: JP
+       } = PP, RP = JP.engine, AP = {
+         width: RP.getRenderWidth(),
+         height: RP.getRenderHeight()
+       };
+       return {
+         canvas: RP.getRenderingCanvas(),
+         maxTextureSize: RP.getCaps().maxTextureSize,
+         mg: () => !PP.Ng,
+         resize: (PP, JP) => {
+           RP.setSize(PP, JP)
+         },
+         restoreSize: () => {
+           RP.setSize(AP.width, AP.height), JP.resize()
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L142-L224` → after: `L41-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L41-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L41-L229) · [Before (L142-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L142-L224)

```diff
-   },
-   41349: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Vb
-     });
-     var Yb = Qb(40628);
-     class Vb {
-       constructor(bb, Lb, Qb, Vb) {
-         this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
-       }
-       hrb() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new Vb(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
- ... (67 more removed lines; see GitHub link above)
+     var wP = RP(36940);
+ 
+     function IP(PP, JP) {
+       let {
+         width: wP,
+         height: IP,
+         colouring: gP
+       } = JP;
+       const jP = "normals" === gP,
+         vP = "depth" === gP;
+       return new Promise((JP => {
+         try {
+           const yP = (0, sP.h)();
+           if (yP.og.jz) return "screenshot" !== PP || null !== gP ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void JP()) : void(0, GP.g)(lP(yP), wP, IP).finally(JP);
+           const zP = yP.og.engine,
+             pP = yP.og.YM(),
+ ... (173 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L226-L234` → after: `L231-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L231-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L231-L236) · [Before (L226-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L226-L234)

```diff
-     Vb._TmpMatrix = Yb.c.Identity()
-   },
-   41678: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Yb
-     });
-     class Yb {
-       constructor(bb, Lb, Qb, Yb) {
-         this.x = bb, this.y = Lb, this.width = Qb, this.height = Yb
+     const gP = new class {
+       constructor() {
+         this.tools = wP.ALL_DEV_TOOLS
+       }
+       downloadScene(PP, JP) {
+         return IP(PP, JP)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L236-L237` → after: `L238-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L238-L242) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L236-L237)

```diff
-       toGlobal(bb, Lb) {
-         return new Yb(this.x * bb, this.y * Lb, this.width * bb, this.height * Lb)
+       async setAmbientLightIntensity(PP) {
+         const {
+           Color3: JP
+         } = await Promise.all([RP.e(299), RP.e(302)]).then((() => RP(41084)));
+         (0, sP.h)().og.YM().ambientColor = JP.FromArray([PP, PP, PP])
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L239-L240` → after: `L244-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L244-L247) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L239-L240)

```diff
-       toGlobalToRef(bb, Lb, Qb) {
-         return Qb.x = this.x * bb, Qb.y = this.y * Lb, Qb.width = this.width * bb, Qb.height = this.height * Lb, this
+       capturePhoto(PP, JP, RP) {
+         return function(PP, JP, RP, AP) {
+           return (0, GP.e)(lP(PP), JP, RP, AP)
+         }((0, sP.h)(), PP, JP, RP)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L242-L243` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L249-L250) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L242-L243)

```diff
-       clone() {
-         return new Yb(this.x, this.y, this.width, this.height)
+       snapshotNextFrame() {
+         return (0, GP.k)(lP((0, sP.h)()))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L247` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L254) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L247)

```diff
-   42357: (bb, Lb, Qb) => {
+   45348: (PP, JP, RP) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L249` → after: `L256-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L256-L258) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L249)

```diff
-       d: () => Hb
+       e: () => GP,
+       g: () => wP,
+       k: () => lP
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L251-L282` → after: `L260-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L260-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L260-L279) · [Before (L251-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L251-L282)

```diff
-     var Yb = Qb(42366);
-     const Vb = (bb, Lb, Qb) => bb ? bb.getClassName && "Mesh" === bb.getClassName() ? null : !bb.getClassName || "SubMesh" !== bb.getClassName() && "PhysicsBody" !== bb.getClassName() ? bb.clone ? bb.clone() : Array.isArray(bb) ? bb.slice() : Qb && "object" === typeof bb ? {
-       ...bb
-     } : null : bb.clone(Lb) : null;
-     class Hb {
-       static DeepCopy(bb, Lb, Qb, Hb) {
-         let Sb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const rb = function(bb) {
-           const Lb = [];
-           do {
-             const Qb = Object.getOwnPropertyNames(bb);
-             for (const bb of Qb) - 1 === Lb.indexOf(bb) && Lb.push(bb)
-           } while (bb = Object.getPrototypeOf(bb));
-           return Lb
-         }(bb);
-         for (const mb of rb) {
- ... (16 more removed lines; see GitHub link above)
+     var AP = RP(2179);
+     const fP = 33177600,
+       sP = 3e4;
+     let SP = !1;
+ 
+     function GP(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const {
+         scale: GP = 1,
+         type: lP = "image/png",
+         quality: wP
+       } = AP;
+       return PP.mg() ? SP ? Promise.reject(new Error("A screenshot is already being taken")) : (SP = !0, new Promise(((AP, IP) => {
+         let gP, jP = 2,
+           vP = null;
+         const yP = () => {
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L284` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L281) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L284)

```diff
-             Yb.d.Warn(fb.message)
+             console.error("A screenshot couldn't size the canvas back", RP)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L287` → after: `L301-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L301-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L301-L330) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L287)

```diff
-       }
+         vP = PP.onFrameDrawn((() => {
+           if (jP--, jP > 0) return;
+           const {
+             canvas: JP
+           } = PP, RP = {
+             width: JP.width,
+             height: JP.height
+           };
+           try {
+             "toBlob" in JP ? JP.toBlob((PP => {
+               PP ? AP({
+                 blob: PP,
+                 ...RP
+               }) : IP(new Error("The canvas gave no image"))
+             }), lP, wP) : JP.convertToBlob({
+               type: lP,
+ ... (14 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L289-L295` → after: `L332-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L332-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L332-L342) · [Before (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L289-L295)

```diff
-   },
-   41507: (bb, Lb, Qb) => {
-     function Yb() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (bb => {
-         const Lb = 16 * Math.random() | 0;
-         return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
-       }))
+ 
+     function lP(PP) {
+       return PP.mg() ? new Promise(((JP, RP) => {
+         let AP;
+         const fP = PP.onFrameDrawn((() => {
+           fP(), clearTimeout(AP), createImageBitmap(PP.canvas).then(JP, RP)
+         }));
+         AP = setTimeout((() => {
+           fP(), RP(new Error("No frame was drawn to take"))
+         }), sP)
+       })) : Promise.reject(new Error("No game is drawing"))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L297-L355` → after: `L344-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L344-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L344-L349) · [Before (L297-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L297-L355)

```diff
-     Qb.d(Lb, {
-       b: () => Yb
-     })
-   },
-   42366: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Yb
-     });
-     class Yb {
-       static _CheckLimit(bb, Lb) {
-         let Qb = Yb._LogLimitOutputs[bb];
-         return Qb ? Qb.current++ : (Qb = {
-           limit: Lb,
-           current: 1
-         }, Yb._LogLimitOutputs[bb] = Qb), Qb.current <= Qb.limit
-       }
- ... (43 more removed lines; see GitHub link above)
+     async function wP(PP, JP, RP) {
+       try {
+         const fP = await GP(PP, JP, RP);
+         (0, AP.e)(fP.blob, `bloxd-screenshot-${fP.width}x${fP.height}-${Date.now()}.png`)
+       } catch (fP) {
+         console.error("Error taking screenshot:", fP)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L372-L381` → after: `L353-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L353-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L353-L357) · [Before (L372-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L372-L381)

```diff
-   68027: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       CreateScreenshot: () => Ob,
-       CreateScreenshotAsync: () => Bb,
-       CreateScreenshotForFrameGraphAsync: () => qb,
-       CreateScreenshotUsingRenderTarget: () => tb,
-       CreateScreenshotUsingRenderTargetAsync: () => Cb,
-       CreateScreenshotWithResizeAsync: () => hb,
-       RegisterScreenshotTools: () => Wb,
-       ScreenshotTools: () => cb
+   41353: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => wP,
+       d: () => GP,
+       g: () => SP
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L383-L476` → after: `L359-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L359-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L359-L367) · [Before (L383-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L383-L476)

```diff
-     var Yb = Qb(44671),
-       Vb = Qb(57432),
-       Hb = Qb(57417),
-       Sb = Qb(44202),
-       rb = Qb(57420),
-       fb = Qb(40647),
-       mb = Qb(40628);
-     class Ab extends rb.f {
-       static _GetDefines(bb) {
-         if (!bb) return null;
-         return bb.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
-       }
-       _gatherImports(bb, Lb) {
-         bb ? (this._webGPUReady = !0, Lb.push(Promise.all([Qb.e(735).then((() => Qb(68267))), Qb.e(736).then((() => Qb(68272)))]))) : Lb.push(Promise.all([Qb.e(737).then((() => Qb(68275))), Qb.e(738).then((() => Qb(68282)))]))
-       }
-       constructor(bb) {
- ... (78 more removed lines; see GitHub link above)
+     var AP = RP(41350),
+       fP = RP(41361);
+     let sP = 0;
+ 
+     function SP(PP, JP) {
+       const RP = PP;
+       RP._noaFaceGroups = null !== JP && void 0 !== JP ? JP : null, RP._noaFaceEpoch = -1, RP._noaFaceMask = -1, RP._noaFaceCount = -1, RP._noaFaceMaterial = null;
+       const AP = PP.wW;
+       AP && 1 === AP.length && (AP[0].indexStart = 0, AP[0].indexCount = PP.getTotalIndices())
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L478-L494` → after: `L369-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L369-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L369-L377) · [Before (L478-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L478-L494)

```diff
-     class lb extends ab {
-       static IsObjectListPass(bb) {
-         return void 0 !== bb.setObjectList
-       }
-       get objectList() {
-         return this._objectList
-       }
-       setObjectList(bb) {
-         this._objectList = bb
-       }
-       constructor(bb, Lb, Qb, Yb) {
-         super(bb, Lb, Qb), this._engine = Yb
-       }
-       _isValid() {
-         const bb = super._isValid();
-         return bb || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
- ... (1 more removed lines; see GitHub link above)
+ 
+     function GP(PP, JP) {
+       if (JP) {
+         sP++;
+         for (const JP of PP) {
+           const PP = JP._noaFaceGroups;
+           PP && SP(JP, PP)
+         }
+       } else sP = Math.max(0, sP - 1)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L496-L549` → after: `L379-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L379-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L379-L386) · [Before (L496-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L496-L549)

```diff
-     class Nb extends ab {
-       static IsRenderPass(bb) {
-         return void 0 !== bb.setRenderTarget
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
-       constructor(bb, Lb, Qb, Yb) {
-         super(bb, Lb, Qb), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = Yb
-       }
- ... (38 more removed lines; see GitHub link above)
+ 
+     function lP(PP, JP, RP) {
+       let fP = -1,
+         sP = 0;
+       for (let SP = 0; SP < AP.f; SP++) {
+         const RP = PP[SP],
+           GP = PP[SP + 1];
+         GP > RP && JP & 1 << AP.c[SP] && (fP < 0 && (fP = RP), sP = GP)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L585-L628` → after: `L392-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L392-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L392-L432) · [Before (L585-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L585-L628)

```diff
-         this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new sb.c, this.onBeforeTaskExecute = new sb.c, this.onAfterTaskExecute = new sb.c, this.name = bb, this._frameGraph = Lb, this._reset()
-       }
-       _reset() {
-         for (const bb of this._passes) bb._dispose();
-         for (const bb of this._passesDisabled) bb._dispose();
-         this._passes.length = 0, this._passesDisabled.length = 0
-       }
-       _addPass(bb, Lb) {
-         Lb ? this._passesDisabled.push(bb) : this._passes.push(bb)
-       }
-       _checkTask() {
-         let bb, Lb = null,
-           Qb = null;
-         for (const rb of this._passes) {
-           const Yb = rb._isValid();
-           if (Yb) throw new Error(`Pass "${rb.name}" is not valid. ${Yb}`);
- ... (28 more removed lines; see GitHub link above)
+         this.hg = PP, this.engine = JP, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
+       }
+       apply(PP, JP) {
+         if (!JP) return;
+         const RP = JP.getProjectionMatrix().m,
+           SP = 0 === sP && 0 === RP[15],
+           GP = JP.globalPosition,
+           {
+             engine: wP
+           } = this,
+           IP = SP ? (0, fP.e)(RP, wP.getRenderWidth(), wP.getRenderHeight()) : 0;
+         GP.x === this.eyeX && GP.y === this.eyeY && GP.z === this.eyeZ && IP === this.focalPx && SP === this.culling || (this.epoch++, this.eyeX = GP.x, this.eyeY = GP.y, this.eyeZ = GP.z, this.focalPx = IP, this.culling = SP);
+         const {
+           epoch: gP,
+           range: jP
+         } = this, vP = this.hg / 2, yP = vP * Math.sqrt(3), zP = PP.data, pP = PP.length;
+ ... (25 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L630-L650` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L434) · [Before (L630-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L630-L650)

```diff
-           if (Qb !== Sb && null !== Sb) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
-           if (bb !== Yb && null !== Yb) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
-         }
-       }
-       _execute() {
-         const bb = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
-         this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const Lb of bb) Lb._execute()
-         } finally {
-           this._frameGraph.engine._debugPopGroup?.()
-         }
-         this.onAfterTaskExecute.notifyObservers(this)
-       }
-       _initializePasses() {
-         this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
- ... (5 more removed lines; see GitHub link above)
+           JP && 0 === PP._noaFaceCount || (zP[xP++] = PP)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L652-L658` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L436) · [Before (L652-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L652-L658)

```diff
-       }
-       _checkSameRenderTarget(bb, Lb) {
-         if (null === bb || null === Lb) return bb === Lb;
-         if (bb.length !== Lb.length) return !1;
-         for (let Qb = 0; Qb < bb.length; Qb++)
-           if (bb[Qb] !== Lb[Qb]) return !1;
-         return !0
+         PP.length = xP
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L661-L722` → after: `L439-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L439-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L439-L450) · [Before (L661-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L661-L722)

```diff
-     class zb extends xb {
-       get alphaMode() {
-         return this.postProcess.alphaMode
-       }
-       set alphaMode(bb) {
-         this.postProcess.alphaMode = bb
-       }
-       get drawWrapper() {
-         return this._postProcessDrawWrapper
-       }
-       constructor(bb, Lb, Qb) {
-         super(bb, Lb), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = Qb, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
-       }
-       isReady() {
-         return this.postProcess.isReady()
-       }
- ... (46 more removed lines; see GitHub link above)
+   },
+   41343: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => lP,
+       d: () => GP
+     });
+     const AP = new WeakSet;
+     let fP = 0;
+     const sP = new Set;
+ 
+     function SP(PP, JP) {
+       PP._data = JP
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L724-L731` → after: `L452-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L452-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L452-L455) · [Before (L724-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L724-L731)

```diff
-     var gb = Qb(57440);
-     class Jb extends zb {
-       constructor(bb, Lb, Qb) {
-         super(bb, Lb, Qb || new gb.f(bb, Lb.engine))
-       }
-       getClassName() {
-         return "FrameGraphPassTask"
-       }
+ 
+     function GP(PP) {
+       var JP, RP;
+       (null !== (JP = null === (RP = PP.getBuffer()) || void 0 === RP ? void 0 : RP.capacity) && void 0 !== JP ? JP : 0) > 0 && (AP.add(PP), 0 === fP ? SP(PP, null) : sP.add(PP))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L733-L797` → after: `L457-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L457-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L457-L468) · [Before (L733-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L733-L797)

```diff
-     var eb = Qb(44283),
-       Kb = Qb(44382),
-       pb = Qb(44333),
-       Mb = Qb(44444),
-       ob = Qb(40749);
-     class jb {
-       getRenderCamera(bb) {
-         if (this._renderCamera) return this._renderCamera;
-         {
-           let Lb;
-           return Lb = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, bb && Lb && Lb.isRigCamera ? Lb.rigParent : Lb
-         }
-       }
-       setRenderCamera(bb) {
-         this._renderCamera = bb
-       }
- ... (49 more removed lines; see GitHub link above)
+ 
+     function lP(PP) {
+       fP++;
+       for (const RP of function(PP) {
+           const JP = new Set;
+           for (const fP of PP) {
+             const PP = fP.geometry;
+             for (const fP of Object.values(null !== (RP = null === PP || void 0 === PP ? void 0 : PP.getVertexBuffers()) && void 0 !== RP ? RP : {})) {
+               var RP;
+               const PP = fP.getWrapperBuffer();
+               AP.has(PP) && JP.add(PP)
+             }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L799-L812` → after: `L470-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L470-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L470-L476) · [Before (L799-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L799-L812)

```diff
-         })), this._originalPointerObserver && bb.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, Qb || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((bb => {
-           this.shouldRender && bb == this.getRenderCamera() && this.render()
-         }))), this._sceneDisposeObserver = this.originalScene.x_.add((() => {
-           this.dispose()
-         })), this._updateCamera()
-       }
-       _notifyObservers(bb, Lb, Qb) {
-         bb.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new Kb.f(bb.type, bb.event, Lb), bb.type), this._lastPointerEvents[Qb.pointerId] = !0)
-       }
-       render() {
-         if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
-           const bb = this.utilityLayerScene.activeCamera.N_(),
-             Lb = this.utilityLayerScene.activeCamera;
-           Lb._scene = this.utilityLayerScene, Lb.leftCamera && (Lb.leftCamera._scene = this.utilityLayerScene), Lb.rightCamera && (Lb.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), Lb._scene = bb, Lb.leftCamera && (Lb.leftCamera._scene = bb), Lb. … [truncated]
+           return JP
+         }(PP)) RP.getData() || wP(RP), sP.add(RP);
+       let JP = !0;
+       return () => {
+         if (JP && (JP = !1, fP--, 0 === fP)) {
+           for (const PP of sP) SP(PP, null);
+           sP.clear()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L847-L886` → after: `L481-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L481-L486) · [Before (L847-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L847-L886)

```diff
-     function Ob(bb, Lb, Qb, Yb) {
-       let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Sb = arguments.length > 6 ? arguments[6] : void 0,
-         rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-       const {
-         height: mb,
-         width: Ab
-       } = ub(bb, Lb, Qb);
-       if (!mb || !Ab) return void wb.d.Error("Invalid 'size' parameter !");
-       const Fb = Lb.N_();
-       let Gb = Fb.activeCamera !== Lb;
-       if (Fb.frameGraph) {
-         const bb = Ib.FindMainObjectRenderer(Fb.frameGraph);
-         bb && (Gb = bb.camera !== Lb)
- ... (24 more removed lines; see GitHub link above)
+     function wP(PP) {
+       const JP = PP.getBuffer();
+       if (!JP || !(JP.capacity > 0)) return;
+       const RP = PP._engine,
+         AP = new Uint8Array(JP.capacity);
+       RP.bindArrayBuffer(JP), RP._gl.getBufferSubData(RP._gl.ARRAY_BUFFER, 0, AP), RP._resetVertexBufferBinding(), SP(PP, AP)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L888-L898` → after: `L488-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L488-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L488-L513) · [Before (L888-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L888-L898)

```diff
-     async function Bb(bb, Lb, Qb) {
-       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         Vb = arguments.length > 4 ? arguments[4] : void 0,
-         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       return await new Promise(((fb, mb) => {
-         Ob(bb, Lb, Qb, (bb => {
-           "undefined" !== typeof bb ? fb(bb) : mb(new Error("Data is undefined"))
-         }), Yb, rb, Vb, Hb, Sb)
-       }))
+   },
+   41350: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => SP,
+       f: () => sP,
+       g: () => lP,
+       i: () => AP,
+       k: () => GP,
+       l: () => fP,
+       n: () => wP
+     });
+     const AP = 6,
+       fP = [0, 2, 4, 1, 3, 5, 0, 2],
+       sP = 6,
+       SP = [1, 0, 3, 2, 5, 4];
+     for (let IP = sP; IP < fP.length; IP++)
+ ... (10 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L900-L911` → after: `L515-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L515-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L515-L531) · [Before (L900-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L900-L911)

```diff
-     async function hb(bb, Lb, Qb, Yb) {
-       let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         Hb = arguments.length > 5 ? arguments[5] : void 0,
-         Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-       return await new Promise((rb => {
-         Ob(bb, Lb, {
-           width: Qb,
-           height: Yb
-         }, (() => {
-           rb()
-         }), Vb, !0, Hb, Sb)
-       }))
+   },
+   41361: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => GP,
+       f: () => lP,
+       i: () => IP,
+       j: () => wP,
+       m: () => yP
+     });
+     var AP = RP(41350);
+     const fP = 1 / 16,
+       sP = 1 / 64,
+       SP = 2048;
+     AP.i;
+ 
+     function GP(PP, JP, RP) {
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L914-L986` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L534-L535) · [Before (L914-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L914-L986)

```diff
-     function tb(bb, Lb, Hb, Sb) {
-       let rb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         fb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
-         mb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         Ab = arguments.length > 7 ? arguments[7] : void 0,
-         Xb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         ib = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         ab = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
-         lb = arguments.length > 11 ? arguments[11] : void 0,
-         Nb = arguments.length > 12 ? arguments[12] : void 0,
-         sb = arguments.length > 13 ? arguments[13] : void 0,
-         xb = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
-         zb = arguments.length > 15 ? arguments[15] : void 0;
-       const Pb = Lb.N_();
-       if (Pb.frameGraph) return void qb(Pb.frameGraph, Lb, Hb, rb, fb, mb, Ab, lb, sb, !Sb).then((bb => {
-         Sb && Sb(bb)
- ... (57 more removed lines; see GitHub link above)
+     function lP(PP, JP) {
+       return fP + sP * PP * PP / JP
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L988-L1003` → after: `L537-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L537-L540) · [Before (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L988-L1003)

```diff
-     async function Cb(bb, Lb, Qb) {
-       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Sb = arguments.length > 6 ? arguments[6] : void 0,
-         rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         mb = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
-         Ab = arguments.length > 10 ? arguments[10] : void 0,
-         Fb = arguments.length > 11 ? arguments[11] : void 0,
-         wb = arguments.length > 12 ? arguments[12] : void 0;
-       return await new Promise(((Xb, Gb) => {
-         tb(bb, Lb, Qb, (bb => {
-           "undefined" !== typeof bb ? Xb(bb) : Gb(new Error("Data is undefined"))
-         }), Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb)
-       }))
+ 
+     function wP(PP, JP, RP, fP, sP) {
+       const SP = AP.k;
+       return IP(PP[SP], PP[SP + 1], PP[SP + 2], PP[SP + 3], PP[SP + 4], PP[SP + 5], JP, RP, fP, sP)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1005-L1092` → after: `L542-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L542-L544) · [Before (L1005-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L1005-L1092)

```diff
-     async function qb(bb, Lb, Qb) {
-       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Sb = arguments.length > 6 ? arguments[6] : void 0,
-         rb = arguments.length > 7 ? arguments[7] : void 0,
-         fb = arguments.length > 8 ? arguments[8] : void 0,
-         mb = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         Ab = arguments.length > 10 ? arguments[10] : void 0;
-       const Fb = bb.engine,
-         wb = bb.textureManager,
-         {
-           height: Xb,
-           width: Tb,
-           finalWidth: kb,
-           finalHeight: ab
- ... (72 more removed lines; see GitHub link above)
+ 
+     function IP(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
+       return (SP <= PP - wP ? 0 : 1) | (SP >= JP + wP ? 0 : 2) | (GP <= RP - wP ? 0 : 4) | (GP >= AP + wP ? 0 : 8) | (lP <= fP - wP ? 0 : 16) | (lP >= sP + wP ? 0 : 32)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1095-L1109` → after: `L564-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L564-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L564-L566) · [Before (L1095-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L1095-L1109)

```diff
-     function ub(bb, Lb, Qb) {
-       let Yb = 0,
-         Vb = 0,
-         Hb = 0,
-         Sb = 0;
-       if ("object" === typeof Qb) {
-         const rb = Qb.precision ? Math.abs(Qb.precision) : 1;
-         Qb.width && Qb.height ? (Yb = Qb.height * rb, Vb = Qb.width * rb) : Qb.width && !Qb.height ? (Vb = Qb.width * rb, Yb = Math.round(Vb / bb.getAspectRatio(Lb))) : Qb.height && !Qb.width ? (Yb = Qb.height * rb, Vb = Math.round(Yb * bb.getAspectRatio(Lb))) : (Vb = Math.round( … [truncated]
-       } else isNaN(Qb) || (Yb = Qb, Vb = Qb, Hb = Qb, Sb = Qb);
-       return Vb && (Vb = Math.floor(Vb)), Yb && (Yb = Math.floor(Yb)), Hb && (Hb = Math.floor(Hb)), Sb && (Sb = Math.floor(Sb)), {
-         height: 0 | Yb,
-         width: 0 | Vb,
-         finalWidth: 0 | Hb,
-         finalHeight: 0 | Sb
-       }
+     function vP(PP, JP) {
+       const RP = AP.g[JP];
+       return PP[RP + 1] - PP[RP]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1121-L1124` → after: `L569-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L569-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/304.js#L569-L603) · [Before (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/304.js#L1121-L1124)

```diff
-     function Wb() {
-       if (yb) return;
-       yb = !0;
-       Xb.g.CreateScreenshot = Ob, Xb.g.CreateScreenshotAsync = Bb, Xb.g.CreateScreenshotUsingRenderTarget = tb, Xb.g.CreateScreenshotUsingRenderTargetAsync = Cb
+     function yP(PP, JP, RP) {
+       let fP = 0;
+       for (let SP = 0; SP < AP.i; SP++) vP(PP, SP) > 0 && (fP |= 1 << SP);
+       if (0 === (JP &= fP)) return 0;
+       if (JP === fP) return RP[0] = 0, RP[1] = PP[AP.f], 1;
+       let sP = null,
+         GP = 1 / 0;
+       for (const wP of function(PP) {
+           let JP = jP[PP];
+           if (JP) return JP;
+           const RP = new Map,
+             AP = (PP, JP) => {
+               const AP = 4 * PP + JP.length / 2;
+               RP.has(AP) || RP.set(AP, {
+                 yJ: PP,
+                 windows: JP
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L2)

```diff
- export const ids = [305];
+ export const ids = [305, 306];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L4)

```diff
-   41345: (bb, Lb, Qb) => {
+   44805: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L6)

```diff
-       c: () => Vb
+       c: () => IP,
+       f: () => jP
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L8` → after: `L9-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L9-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L9-L102) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L8)

```diff
-     var Yb = Qb(41349);
+     var AP = RP(44547),
+       fP = RP(44553),
+       sP = RP(40968),
+       SP = RP(41088),
+       GP = RP(44813),
+       lP = RP(44769),
+       wP = RP(41014);
+     let IP = (() => {
+         var PP;
+         let JP, RP, lP = GP.d,
+           wP = [],
+           IP = [],
+           gP = [],
+           jP = [];
+         return PP = class extends lP {
+           constructor(PP, JP, RP, fP) {
+ ... (78 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L12` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L106) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L12)

```diff
-         for (let Qb = 0; Qb < 6; Qb++) Lb.push(new Yb.e(0, 0, 0, 0));
+         for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L49` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L143) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L49)

```diff
-   41349: (bb, Lb, Qb) => {
+   41688: (PP, JP, RP) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L51` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L145) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L51)

```diff
-       e: () => Vb
+       b: () => fP
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L53` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L147) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L53)

```diff
-     var Yb = Qb(40628);
+     var AP = RP(40968);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L56` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L150) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L56)

```diff
-         this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
+         this.normal = new AP.s(PP, JP, RP), this.d = fP
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L58` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L152) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L58)

```diff
-       hrb() {
+       sGP() {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L105` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L199) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L105)

```diff
-         return Xb = 0 !== wb ? 1 / wb : 0, this.normal.x = mb * Xb, this.normal.y = Ab * Xb, this.normal.z = Fb * Xb, this.d = -(this.normal.x * bb.x + this.normal.y * bb.y + this.normal.z * bb.z), this
+         return vP = 0 !== jP ? 1 / jP : 0, this.normal.x = wP * vP, this.normal.y = IP * vP, this.normal.z = gP * vP, this.d = -(this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z), this
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L108` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L202) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L108)

```diff
-         return Yb.l.Dot(this.normal, bb) <= Lb
+         return AP.s.Dot(this.normal, PP) <= JP
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L111` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L205) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L111)

```diff
-         return Yb.l.Dot(bb, this.normal) + this.d
+         return AP.s.Dot(PP, this.normal) + this.d
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L125` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L219) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L125)

```diff
-         return Qb.normal.qD(Lb), Qb.normal.normalize(), Qb.d = -bb.dot(Qb.normal), Qb
+         return RP.normal.Wk(JP), RP.normal.normalize(), RP.d = -PP.dot(RP.normal), RP
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L129` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L223) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L129)

```diff
-         return Yb.l.Dot(Qb, Lb) + Vb
+         return AP.s.Dot(RP, JP) + fP
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L132` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L226) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L132)

```diff
-     Vb._TmpMatrix = Yb.c.Identity()
+     fP._TmpMatrix = AP.d.Identity()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L134` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L228) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L134)

```diff
-   42357: (bb, Lb, Qb) => {
+   42036: (PP, JP, RP) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L136` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L230) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L136)

```diff
-       d: () => Hb
+       b: () => AP
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L138` → after: `L232-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L232-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L232-L251) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L138)

```diff
-     var Yb = Qb(42366);
+     class AP {
+       constructor(PP, JP, RP, AP) {
+         this.x = PP, this.y = JP, this.width = RP, this.height = AP
+       }
+       toGlobal(PP, JP) {
+         return new AP(this.x * PP, this.y * JP, this.width * PP, this.height * JP)
+       }
+       toGlobalToRef(PP, JP, RP) {
+         return RP.x = this.x * PP, RP.y = this.y * JP, RP.width = this.width * PP, RP.height = this.height * JP, this
+       }
+       clone() {
+         return new AP(this.x, this.y, this.width, this.height)
+       }
+     }
+   },
+   42694: (PP, JP, RP) => {
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L171` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L284) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L171)

```diff
-             Yb.d.Warn(fb.message)
+             AP.e.Warn(lP.message)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L177` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L290) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L177)

```diff
-   41507: (bb, Lb, Qb) => {
+   41835: (PP, JP, RP) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L181` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L294) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L181)

```diff
-         return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
+         return ("x" === PP ? JP : 3 & JP | 8).toString(16)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L185` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L298) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L185)

```diff
-       b: () => Yb
+       e: () => AP
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L188` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L301) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L188)

```diff
-   42366: (bb, Lb, Qb) => {
+   42702: (PP, JP, RP) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L190` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L303) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L190)

```diff
-       d: () => Yb
+       e: () => AP
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L211` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L324) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L211)

```diff
-         const Lb = bb => bb < 10 ? "0" + bb : "" + bb,
+         const JP = PP => PP < 10 ? "0" + PP : "" + PP,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L226` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/305.js#L339) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/305.js#L226)

```diff
-         const fb = `<div style='color:${Sb.color}'>${Hb}</div><br>`;
+         const lP = `<div style='color:${SP.color}'>${sP}</div><br>`;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/306.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/306.js#L2)

```diff
- export const ids = [305, 306];
+ export const ids = [306];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L20` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/306.js#L4-L8) · [Before (L4-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/306.js#L4-L20)

```diff
-   68029: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       RegisterShaderMaterial: () => Yb.e,
-       ShaderMaterial: () => Yb.n,
-       ShaderMaterialCreateFromSnippetAsync: () => Yb.f,
-       ShaderMaterialParse: () => Yb.k,
-       ShaderMaterialParseFromFileAsync: () => Yb.h,
-       ShaderMaterialParseFromSnippetAsync: () => Yb.j
-     });
-     var Yb = Qb(44663);
-     (0, Yb.e)()
-   },
-   41345: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Vb
-     });
- ... (1 more removed lines; see GitHub link above)
+   41681: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => fP
+     });
+     var AP = RP(41688);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L24` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/306.js#L12) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/306.js#L24)

```diff
-         for (let Qb = 0; Qb < 6; Qb++) Lb.push(new Yb.e(0, 0, 0, 0));
+         for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L61-L65` → after: `L49-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/306.js#L49-L53) · [Before (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/306.js#L61-L65)

```diff
-   41349: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Vb
-     });
-     var Yb = Qb(40628);
+   41688: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => fP
+     });
+     var AP = RP(40968);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L68-L70` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/306.js#L56-L58) · [Before (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/306.js#L68-L70)

```diff
-         this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
-       }
-       hrb() {
+         this.normal = new AP.s(PP, JP, RP), this.d = fP
+       }
+       sGP() {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L117` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/306.js#L105) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/306.js#L117)

```diff
-         return Xb = 0 !== wb ? 1 / wb : 0, this.normal.x = mb * Xb, this.normal.y = Ab * Xb, this.normal.z = Fb * Xb, this.d = -(this.normal.x * bb.x + this.normal.y * bb.y + this.normal.z * bb.z), this
+         return vP = 0 !== jP ? 1 / jP : 0, this.normal.x = wP * vP, this.normal.y = IP * vP, this.normal.z = gP * vP, this.d = -(this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z), this
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L120` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/306.js#L108) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/306.js#L120)

```diff
-         return Yb.l.Dot(this.normal, bb) <= Lb
+         return AP.s.Dot(this.normal, PP) <= JP
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L123` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/306.js#L111) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/306.js#L123)

```diff
-         return Yb.l.Dot(bb, this.normal) + this.d
+         return AP.s.Dot(PP, this.normal) + this.d
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L137` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/306.js#L125) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/306.js#L137)

```diff
-         return Qb.normal.qD(Lb), Qb.normal.normalize(), Qb.d = -bb.dot(Qb.normal), Qb
+         return RP.normal.Wk(JP), RP.normal.normalize(), RP.d = -PP.dot(RP.normal), RP
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L141-L150` → after: `L129-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L129-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/306.js#L129-L138) · [Before (L141-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/306.js#L141-L150)

```diff
-         return Yb.l.Dot(Qb, Lb) + Vb
-       }
-     }
-     Vb._TmpMatrix = Yb.c.Identity()
-   },
-   42357: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Hb
-     });
-     var Yb = Qb(42366);
+         return AP.s.Dot(RP, JP) + fP
+       }
+     }
+     fP._TmpMatrix = AP.d.Identity()
+   },
+   42694: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => sP
+     });
+     var AP = RP(42702);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L183` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/306.js#L171) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/306.js#L183)

```diff
-             Yb.d.Warn(fb.message)
+             AP.e.Warn(lP.message)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L189` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/306.js#L177) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/306.js#L189)

```diff
-   41507: (bb, Lb, Qb) => {
+   41835: (PP, JP, RP) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L193` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/306.js#L181) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/306.js#L193)

```diff
-         return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
+         return ("x" === PP ? JP : 3 & JP | 8).toString(16)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L197` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/306.js#L185) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/306.js#L197)

```diff
-       b: () => Yb
+       e: () => AP
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L200-L202` → after: `L188-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/306.js#L188-L190) · [Before (L200-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/306.js#L200-L202)

```diff
-   42366: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Yb
+   42702: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L223` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/306.js#L211) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/306.js#L223)

```diff
-         const Lb = bb => bb < 10 ? "0" + bb : "" + bb,
+         const JP = PP => PP < 10 ? "0" + PP : "" + PP,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L238` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/306.js#L226) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/306.js#L238)

```diff
-         const fb = `<div style='color:${Sb.color}'>${Hb}</div><br>`;
+         const lP = `<div style='color:${SP.color}'>${sP}</div><br>`;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/307.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/307.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710)

#### 1. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/307.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/307.js#L2)

```diff
- export const ids = [307];
+ export const ids = [306, 307];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L4-L22` → after: `L4-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L4-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L195) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L22)

```diff
-   44956: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Sb,
-       h: () => Hb
-     });
-     var Yb = Qb(2737),
-       Vb = Qb(760);
- 
-     function Hb(bb, Lb) {
-       return null !== bb.gameSource && (0, Yb.n)(Lb, bb.gameSource)
-     }
- 
-     function Sb(bb, Lb) {
-       if (null === bb.gameSource || "" === bb.gameSource || null === Lb) return !0;
-       const Qb = (0, Vb.l)(Lb) ? (0, Vb.s)(Lb) : null;
-       return null !== Qb && Hb(bb, Qb)
- ... (3 more removed lines; see GitHub link above)
+   68234: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       RegisterShaderMaterial: () => AP.c,
+       ShaderMaterial: () => AP.s,
+       ShaderMaterialCreateFromSnippetAsync: () => AP.f,
+       ShaderMaterialParse: () => AP.q,
+       ShaderMaterialParseFromFileAsync: () => AP.i,
+       ShaderMaterialParseFromSnippetAsync: () => AP.m
+     });
+     var AP = RP(45017);
+     (0, AP.c)()
+   },
+   41681: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => fP
+     });
+ ... (176 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L25-L173` → after: `L198-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L198-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/307.js#L198-L253) · [Before (L25-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/307.js#L25-L173)

```diff
-     });
-     var Yb = Qb(734),
-       Vb = Qb(44938),
-       Hb = Qb(39557);
-     async function Sb(bb) {
-       const Lb = await (0, Vb.h)({
-         Helmet: Qb(41555),
-         Chestplate: Qb(41560),
-         Gauntlets: Qb(41576),
-         Leggings: Qb(41563),
-         Boots: Qb(41568)
-       } [Yb.b[bb]]);
-       try {
-         return (0, Hb.q)(Lb)
-       } finally {
-         Lb.close()
- ... (133 more removed lines; see GitHub link above)
+     })
+   },
+   42702: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP
+     });
+     class AP {
+       static _CheckLimit(PP, JP) {
+         let RP = AP._LogLimitOutputs[PP];
+         return RP ? RP.current++ : (RP = {
+           limit: JP,
+           current: 1
+         }, AP._LogLimitOutputs[PP] = RP), RP.current <= RP.limit
+       }
+       static _GenerateLimitMessage(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L175-L888` → after: `L255-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L255-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/307.js#L255-L269) · [Before (L175-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/307.js#L175-L888)

```diff
-           of this.loading.values()) Vb.kind === Ab.Glb && Vb.word === bb && Yb.push(Vb);
-         for (let Vb = this.ready.length - 1; Vb >= 0; Vb--) {
-           const {
-             key: Lb,
-             id: Qb
-           } = this.ready[Vb];
-           Lb.kind === Ab.Glb && Lb.word === bb && (this.ready.splice(Vb, 1), null !== Qb && (this.answered.delete(Qb), this.release(Qb)), Yb.push(Lb))
-         }
-         this.loadAgain(Yb)
-       }
-       onEvent(bb) {
-         if (this.lG) return;
-         const Lb = new DataView(bb.buffer, bb.byteOffset, bb.byteLength);
-         for (let Qb = 0; Qb + 8 <= bb.byteLength; Qb += 8) {
-           const bb = Lb.getUint8(Qb),
-             Yb = Lb.getUint32(Qb + 4, !0);
- ... (698 more removed lines; see GitHub link above)
+       }
+     }
+     AP.NoneLogLevel = 0, AP.MessageLogLevel = 1, AP.WarningLogLevel = 2, AP.ErrorLogLevel = 4, AP.AllLogLevel = 7, AP.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", AP._LogCache = "", AP._LogLimitOutputs = {}, AP._Levels =  … [truncated]
+       color: "white",
+       logFunc: console.log,
+       name: "Log"
+     }, {
+       color: "orange",
+       logFunc: console.warn,
+       name: "Warn"
+     }, {}, {
+       color: "red",
+       logFunc: console.error,
+       name: "Error"
+     }], AP.errorsCount = 0, AP.Log = AP._LogEnabled.bind(AP, AP.MessageLogLevel), AP.Warn = AP._LogEnabled.bind(AP, AP.WarningLogLevel), AP.Error = AP._LogEnabled.bind(AP, AP.ErrorLogLevel)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L4)

```diff
-   42140: (bb, Lb, Qb) => {
+   45343: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L7-L12` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L7) · [Before (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L7-L12)

```diff
-       f: () => Sb,
-       h: () => rb,
-       j: () => mb,
-       n: () => Fb,
-       p: () => wb,
-       r: () => Ab
+       g: () => sP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L14-L16` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L9-L10) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L14-L16)

```diff
-     const Yb = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       Vb = [0, 1, 2, 0, 2, 3],
-       Hb = [4, 5];
+     var AP = RP(2780),
+       fP = RP(779);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L18-L19` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L12-L13) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L18-L19)

```diff
-     function Sb(bb, Lb, Qb, Yb, Vb) {
-       for (let Sb = 0; Sb < 6; Sb++) Hb.includes(Sb) === Vb && Xb(bb, Lb, Qb, Yb, Sb)
+     function sP(PP, JP) {
+       return null !== PP.gameSource && (0, AP.l)(JP, PP.gameSource)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L22-L23` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L16-L19) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L22-L23)

```diff
-     function rb(bb, Lb, Qb, Yb) {
-       for (let Vb = 0; Vb < 6; Vb++) Xb(bb, Lb, Qb, Yb, Vb)
+     function SP(PP, JP) {
+       if (null === PP.gameSource || "" === PP.gameSource || null === JP) return !0;
+       const RP = (0, fP.o)(JP) ? (0, fP.u)(JP) : null;
+       return null !== RP && sP(PP, RP)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L25-L35` → after: `L21-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L21-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L21-L40) · [Before (L25-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L25-L35)

```diff
- 
-     function fb(bb, Lb, Qb, Yb, Vb) {
-       for (let Hb = 0; Hb < 3; Hb++) {
-         const [Sb, fb] = [(Hb + 1) % 3, (Hb + 2) % 3];
-         for (const mb of [-1, 1])
-           for (const Ab of [-1, 1]) {
-             const Fb = [Qb[0], Qb[1], Qb[2]];
-             Fb[Sb] += mb * Yb[Sb] / 2, Fb[fb] += Ab * Yb[fb] / 2;
-             const wb = [Vb, Vb, Vb];
-             wb[Hb] = Yb[Hb] + Vb, rb(bb, Lb, Fb, wb)
-           }
+   },
+   45314: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => GP
+     });
+     var AP = RP(759),
+       fP = RP(45323),
+       sP = RP(39828);
+     async function SP(PP) {
+       const JP = await (0, fP.j)({
+         Helmet: RP(41903),
+         Chestplate: RP(41908),
+         Gauntlets: RP(41919),
+         Leggings: RP(41910),
+         Boots: RP(41916)
+       } [AP.c[PP]]);
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L38-L54` → after: `L43-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L43-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L43-L80) · [Before (L38-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L38-L54)

```diff
- 
-     function mb(bb, Lb, Qb, Hb, Sb) {
-       for (let rb = 0; rb < 6; rb++)
-         for (const fb of [0, 1]) {
-           const [mb, Ab, Fb] = [fb + 2, fb + 1, (fb + 3) % 4], wb = bb.length / 3;
-           for (const [Lb, Vb] of [
-               [fb, Ab],
-               [mb, Ab],
-               [mb, Fb],
-               [fb, Fb]
-             ])
-             for (let fb = 0; fb < 3; fb++) {
-               const mb = Yb[3 * (4 * rb + Lb) + fb],
-                 Ab = Yb[3 * (4 * rb + Vb) + fb];
-               bb.push((mb + (Ab - mb) * Sb) * Hb / 2 + Qb[fb])
-             }
- ... (1 more removed lines; see GitHub link above)
+     const GP = new class {
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP,
+           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fP.o;
+         this.decode = PP, this.register = JP, this.decoded = new Map
+       }
+       warm() {
+         for (let PP = 0; PP < AP.c.length; PP++) this.part(PP).catch((JP => {
+           console.warn(`The grayscale armour ${AP.c[PP]} image didn't decode ahead of use`, JP)
+         }))
+       }
+       async load(PP, JP) {
+         const {
+           width: RP,
+           height: sP,
+           pixels: SP
+ ... (22 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L72` → after: `L83-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L83-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L83-L92) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L72)

```diff
-       return Hb
+       part(PP) {
+         const JP = this.decoded.get(PP);
+         if (void 0 !== JP) return JP;
+         const RP = this.decode(PP).catch((JP => {
+           throw this.decoded.delete(PP), JP instanceof fP.c ? JP : new fP.c("decode", `grayscale armour ${AP.c[PP]}`, {
+             cause: JP
+           })
+         }));
+         return this.decoded.set(PP, RP), RP
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L75-L83` → after: `L129-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L129-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L129-L145) · [Before (L75-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L75-L83)

```diff
-     function Fb(bb, Lb, Qb) {
-       const Yb = Lb[0][0],
-         Vb = [],
-         Hb = [];
-       for (const [Sb, fb] of Lb) rb(Vb, Hb, [Sb[0] - Yb[0], Sb[1] - Yb[1], Sb[2] - Yb[2]], fb);
-       return bb.createGameMesh({
-         positions: Vb,
-         indices: Hb
-       }, Qb, Yb)
+     function zP(PP) {
+       const JP = (0, AP.n)();
+       JP.catch((() => {}));
+       let fP = null;
+       return {
+         glbUrl: PP,
+         lifeformAtlasUrl: async PP => (await JP).lifeformAtlasUrl(PP),
+         armourAtlasUrl: async () => (await RP.e(263).then((() => RP(37343)))).armourAtlasUrl,
+         capeUrl: async PP => (await JP).capeUrl(PP),
+         attachmentImageUrl: async PP => (await JP).attachmentImageUrl(PP),
+         blockImageUrl: async PP => (await JP).blockImageUrl(PP),
+         groupAtlasUrl: async PP => (await JP).groupAtlasUrl(PP),
+         particleTextureUrl: async PP => (await JP).particleTextureUrl(PP),
+         particleItemUrl: async PP => (fP ??= RP.e(49).then((() => RP(58681))).catch((PP => {
+           throw fP = null, PP
+         })), (await fP).particleItemUrl(PP))
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L85-L93` → after: `L147-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L147-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L147-L301) · [Before (L85-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L85-L93)

```diff
- 
-     function wb(bb, Lb, Qb, Yb) {
-       const Vb = [],
-         Hb = [];
-       for (const [Sb, fb, mb, Ab, Fb, wb] of Lb) rb(Vb, Hb, [Ab + .5, Fb + .5, wb + .5], [Sb, fb, mb]);
-       return bb.createGameMesh({
-         positions: Vb,
-         indices: Hb
-       }, Qb, Yb)
+     class pP {
+       constructor(PP, JP) {
+         var RP, SP, GP, lP;
+         let wP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.sources = PP, this.onFailure = JP, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
+           (0, sP.r)(this, PP)
+         }, this.fetchFile = null !== (GP = wP.fetchFile) && void 0 !== GP ? GP : PP => (0, AP.i)(PP), this.greyscaleArmour = null !== (lP = wP.greyscaleArmour) && void 0 !== lP ? lP : fP.d
+       }
+       get waiting() {
+         return this.ready.length
+       }
+       get inFlight() {
+         return this.loading.size
+       }
+       glbWritten(PP, JP) {
+         this.glbWrittenImages.set(PP, TP(JP))
+ ... (139 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L96-L100` → after: `L304-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L304-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L304-L310) · [Before (L96-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L96-L100)

```diff
-     function Xb(bb, Lb, Qb, Hb, Sb) {
-       let [rb, fb, mb] = Qb, [Ab, Fb, wb] = Hb;
-       const Xb = bb.length / 3;
-       for (let Vb = 4 * Sb; Vb < 4 * Sb + 4; Vb++) bb.push(Yb[3 * Vb] * Ab / 2 + rb, Yb[3 * Vb + 1] * Fb / 2 + fb, Yb[3 * Vb + 2] * wb / 2 + mb);
-       for (const Yb of Vb) Lb.push(Xb + Yb)
+     function xP(PP) {
+       let {
+         kind: JP,
+         index: RP,
+         word: AP
+       } = PP;
+       return `${JP}:${RP}:${AP}`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L568` → after: `L313-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L313-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L313-L316) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L568)

```diff
-     function rb() {
+     function LP(PP, JP) {
+       if (null === PP) throw new sP.c("fetch", `no URL for image ${xP(JP)}`, {
+         cause: null
+       });
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L572-L584` → after: `L320-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L320-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L320-L324) · [Before (L572-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L572-L584)

```diff
-     function fb(bb) {
-       Sb = bb
-     }
-     const mb = {
-       11: "uraniumLine",
-       12: "centrifuge",
-       13: "reactorOnline",
-       14: "cryoCoolant",
-       15: "moreLasers"
-     };
- 
-     function Ab() {
-       return Sb ? Vb.length : Hb
+     function HP(PP, JP, RP) {
+       var AP, fP, sP;
+       const SP = new Uint8Array(16),
+         GP = new DataView(SP.buffer);
+       return GP.setUint8(0, PP.kind), GP.setUint8(1, PP.index), GP.setUint8(2, JP), GP.setUint32(4, PP.word, !0), GP.setUint32(8, null !== (AP = null === RP || void 0 === RP ? void 0 : RP.id) && void 0 !== AP ? AP : 0, !0), GP.setUint16(12, Math.min(null !== (fP = null === RP ||  … [truncated]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L588-L589` → after: `L331-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L331-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L331-L351) · [Before (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L588-L589)

```diff
-       var Lb, Qb;
-       return null !== (Lb = null === (Qb = Vb[bb - 1]) || void 0 === Qb ? void 0 : Qb.reactorTier) && void 0 !== Lb ? Lb : 0
+       var JP;
+       const RP = new DataView(PP.buffer, PP.byteOffset, PP.byteLength);
+       if (PP.byteLength < 20 || RP.getUint32(0, !0) !== ZP || RP.getUint32(16, !0) !== nP) return [];
+       let AP, fP = 20 + RP.getUint32(12, !0);
+       try {
+         AP = JSON.parse((new TextDecoder).decode(PP.subarray(20, fP)))
+       } catch {
+         return []
+       }
+       for (; fP + 8 <= PP.byteLength && RP.getUint32(fP + 4, !0) !== DP;) fP += 8 + RP.getUint32(fP, !0);
+       const sP = null !== (JP = AP.images) && void 0 !== JP ? JP : [];
+       if (0 === sP.length || fP + 8 > PP.byteLength) return sP.map((() => null));
+       const SP = PP.subarray(fP + 8, Math.min(PP.byteLength, fP + 8 + RP.getUint32(fP, !0)));
+       return sP.map((PP => {
+         var JP, RP, fP;
+         const sP = void 0 === PP.bufferView || null === (JP = AP.bufferViews) || void 0 === JP ? void 0 : JP[PP.bufferView];
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L592-L594` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L361-L362) · [Before (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L592-L594)

```diff
-     function wb(bb, Lb) {
-       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fb(bb) > 0;
-       return Qb && !Sb ? "hidden" : bb <= Lb ? "open" : Qb ? Lb < 5 ? "hidden" : Lb < Hb ? "teaser" : "locked" : "locked"
+     function sP() {
+       (0, fP.d)() && (0, AP.l)()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L604-L607` → after: `L434-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L434-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L434-L448) · [Before (L604-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L604-L607)

```diff
-         key: Lb[Yb],
-         params: {
-           [Yb]: Qb ? String(Vb) : Vb
-         }
+         ...PP,
+         armourAtlasUrl: () => {
+           var RP, AP;
+           return null !== (RP = null === (AP = JP()) || void 0 === AP ? void 0 : AP.armourAtlasUrl()) && void 0 !== RP ? RP : PP.armourAtlasUrl()
+         },
+         lifeformAtlasUrl: RP => lP(JP(), (PP => PP.LIFEFORM_ATLAS_PATHS[RP]), (() => PP.lifeformAtlasUrl(RP))),
+         groupAtlasUrl: RP => lP(JP(), (PP => PP.GROUP_ATLAS_PATHS[RP]), (() => PP.groupAtlasUrl(RP))),
+         particleItemUrl: AP => wP(JP(), (async () => {
+           const PP = await RP.e(49).then((() => RP(58681))).catch((() => null));
+           return (null === PP || void 0 === PP ? void 0 : PP.particleItemSprite(AP)) || null
+         }), (() => PP.particleItemUrl(AP))),
+         blockImageUrl: RP => wP(JP(), (async () => {
+           var PP, JP;
+           return null !== (PP = null === (JP = await GP()) || void 0 === JP ? void 0 : JP.blockImageName(RP)) && void 0 !== PP ? PP : null
+         }), (() => PP.blockImageUrl(RP)))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L616-L617` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L452-L453) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L616-L617)

```diff
-     function Tb(bb, Lb) {
-       return Fb(bb) > 0 && Lb < Hb
+     function GP() {
+       return (0, fP.n)().catch((() => null))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L620-L637` → after: `L456-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L456-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L456-L469) · [Before (L620-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L620-L637)

```diff
-     function kb(bb) {
-       const Lb = Fb(bb);
-       if (Lb > 0) return {
-         kind: "atomic",
-         n: Lb,
-         short: `A${Lb}`
-       };
-       const Qb = function(bb) {
-         return bb >= 6 && bb <= 10 ? bb - 6 + 1 : 0
-       }(bb);
-       return Qb > 0 ? {
-         kind: "stage",
-         n: Qb,
-         short: `S${Qb}`
-       } : {
-         kind: "tier",
- ... (2 more removed lines; see GitHub link above)
+     function lP(PP, JP, RP) {
+       return wP(PP, (async () => {
+         var PP;
+         const RP = await GP(),
+           AP = null === RP ? null : JP(RP),
+           fP = null !== (PP = null === AP || void 0 === AP ? void 0 : AP.slice(AP.lastIndexOf("/") + 1)) && void 0 !== PP ? PP : null;
+         return "Player_Atlas" === fP ? null : fP
+       }), RP)
+     }
+     async function wP(PP, JP, RP) {
+       if (null !== PP) {
+         const RP = await JP(),
+           AP = null === RP ? null : PP.textureUrl(RP);
+         if (null !== AP) return AP
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L642` → after: `L476-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L476-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L476-L486) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L642)

```diff
-       return Vb[Math.max(1, Math.min(bb, Vb.length)) - 1]
+       const JP = [AP.k.ArmourAtlas, AP.k.LifeformAtlas, AP.k.GroupAtlas, AP.k.BlockImage, AP.k.Particle];
+       PP.reload(JP, (PP => {
+         switch (PP.kind) {
+           case AP.k.Particle:
+             return PP.index === AP.o.Item;
+           case AP.k.LifeformAtlas:
+             return PP.word !== IP;
+           default:
+             return !0
+         }
+       }))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L645-L649` → after: `L498-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L498-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L498-L501) · [Before (L645-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L645-L649)

```diff
-     function ab(bb, Lb) {
-       return bb < Lb ? function(bb) {
-         var Lb;
-         return null !== (Lb = Vb[bb]) && void 0 !== Lb ? Lb : null
-       }(bb) : null
+     function fP() {
+       lP((() => {
+         window.location.reload()
+       }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L653-L655` → after: `L504-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L504-L505) · [Before (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L653-L655)

```diff
-     function Nb(bb) {
-       var Lb;
-       return null !== (Lb = bb.baf2CoreOpen) && void 0 !== Lb ? Lb : Hb
+     function sP() {
+       return new Promise((() => {}))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L660` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L509-L511) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L660)

```diff
-       return sb.includes(bb)
+       lP((() => {
+         window.location.replace(PP(window.location.href))
+       }))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L667-L668` → after: `L515-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L515-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L515-L522) · [Before (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L667-L668)

```diff
-       var Lb;
-       return null !== (Lb = Pb[bb]) && void 0 !== Lb ? Lb : ["Workbench"]
+       Promise.resolve().then((() => RP(127))).then((JP => {
+         let {
+           currentUrl: RP
+         } = JP;
+         SP((() => RP.mergeSearchParamsInto(PP)))
+       }), (() => {
+         SP((() => PP))
+       }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L672` → after: `L526-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L526-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L526-L538) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L672)

```diff
-       return gb(bb)[0]
+       null !== window.onbeforeunload ? Promise.resolve().then((() => RP(2160))).then((JP => {
+         let {
+           prepareForUnloadWithoutConfirmation: RP
+         } = JP;
+         try {
+           RP()
+         } catch (AP) {
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", AP), window.onbeforeunload = null
+         }
+         PP()
+       }), (() => {
+         window.onbeforeunload = null, PP()
+       })) : PP()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L674-L679` → after: `L540-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L540-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L540-L559) · [Before (L674-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L674-L679)

```diff
-     Vb.slice(1).map(((bb, Lb) => `Core Tier ${Lb+2}`));
-     var eb = Qb(11506);
-     const Kb = ["on", "hud", "off"];
- 
-     function pb(bb) {
-       return "on" === bb
+   },
+   45222: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => wP,
+       f: () => IP
+     });
+     var AP = RP(39445),
+       fP = RP(45207),
+       sP = RP(5993),
+       SP = RP(1020),
+       GP = RP(39691),
+       lP = RP(45226);
+     async function wP(PP, JP) {
+       return await Promise.all([(0, sP.j)(void 0, !0), (0, SP.m)()]), (0, lP.e)(), (0, AP.l)(PP, fP.g, {
+         ...JP,
+         memoryMaximumBytes: (0, GP.l)()
+ ... (4 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L681` → after: `L561-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L561-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L561-L579) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L681)

```diff
-     const Mb = "baf2RxRequest";
+   },
+   45251: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => DP,
+       g: () => jP,
+       h: () => HP,
+       l: () => nP,
+       o: () => ZP,
+       s: () => TP
+     });
+     var AP = RP(878),
+       fP = RP(16),
+       sP = RP(23),
+       SP = RP(5123),
+       GP = RP(1554),
+       lP = RP(37009),
+ ... (3 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L683-L689` → after: `L581-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L581-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L581-L591) · [Before (L683-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L683-L689)

```diff
-     function ob(bb, Lb) {
-       for (var Qb = arguments.length, Yb = new Array(Qb > 2 ? Qb - 2 : 0), Vb = 2; Vb < Qb; Vb++) Yb[Vb - 2] = arguments[Vb];
-       return {
-         baf2RxAt: [bb[0], bb[1], bb[2]],
-         baf2RxVerb: Lb,
-         baf2RxArgs: Yb
-       }
+     function jP() {
+       var PP;
+       const JP = (0, SP.M)(),
+         RP = function(PP, JP) {
+           return {
+             sampleCount: PP.antiAliasing ? 4 : 1,
+             n: (0, SP.A)(PP.pixelScale, JP),
+             pixelated: (0, SP.x)(PP.pixelSmoothing)
+           }
+         }(fP.e.get("clientEscMenuOptions"), JP);
+       return RP.sampleCount > 1 && (0, lP.b)() && (RP.sampleCount = 1), RP.n = null !== (PP = (0, lP.p)()) && void 0 !== PP ? PP : RP.n, AP.m.includes((0, IP.getSoftwareRenderer)()) && (RP.sampleCount = 1, RP.n = Math.max(RP.n, (0, SP.A)(gP.q.pixelScale, JP))), RP
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L691-L720` → after: `L593-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L593-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L593-L596) · [Before (L691-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L691-L720)

```diff
-     const jb = 2,
-       Ib = 4,
-       Eb = 8,
-       Ob = 16,
-       Bb = 32,
-       hb = 64,
-       tb = 128,
-       Cb = 256,
-       qb = 512;
-     var ub = Qb(445);
-     const cb = "Mob Farm",
-       yb = {
-         Pig: 1,
-         Cow: 1,
-         Sheep: 1,
-         Deer: 1,
- ... (14 more removed lines; see GitHub link above)
+     let vP = null,
+       yP = null;
+     const zP = new Set;
+     let pP = null;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L722-L723` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L598-L599) · [Before (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L722-L723)

```diff
-     function nb(bb) {
-       return `lifeform:${(0,ub.xe)(bb)}`
+     function xP() {
+       for (const PP of zP) PP()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L726-L734` → after: `L602-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L602-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L602-L605) · [Before (L726-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L726-L734)

```diff
-     function vb(bb) {
-       if (!bb) return null;
-       if (bb.startsWith(Ub)) {
-         const Lb = bb.slice(6);
-         return Wb.includes(Lb) ? Lb : null
-       }
-       if (bb.endsWith(Zb)) {
-         const Lb = bb.slice(0, -14);
-         return void 0 !== yb[Lb] ? Lb : null
+     function LP() {
+       if (null === vP) {
+         const PP = document.createElement("div");
+         PP.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", PP.setAttribute("aria-hidden", "true"), document.body.append(PP), yP = PP, vP = new SP.c(PP, xP)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L736` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L607) · [Before (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L736)

```diff
-       return null
+       return vP
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L740-L744` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L611-L613) · [Before (L740-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L740-L744)

```diff
-       return !0 === bb.mobFarm
-     }
- 
-     function db(bb, Lb) {
-       return Db[yb[Lb]] * bb.opMs / 1e3
+       const JP = (0, SP.n)(),
+         [RP, AP] = LP().size(JP);
+       return (0, SP.g)(RP, AP, JP, PP.n)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L751-L752` → after: `L617-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L617-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L617-L622) · [Before (L751-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L751-L752)

```diff
-       const Lb = Vb.findIndex((Lb => Lb.unlocks.includes(bb)));
-       return Lb < 0 ? 1 : Lb + 1
+       var JP, RP, AP, fP;
+       const sP = (0, SP.n)(),
+         [lP, wP] = LP().size(sP);
+       if (lP <= 0 || wP <= 0) return null;
+       const IP = (0, SP.g)(lP, wP, sP, jP().n);
+       return (0, SP.f)(PP, IP), PP.style.left = `${null!==(JP=null===(RP=pP)||void 0===RP?void 0:RP.rect.left)&&void 0!==JP?JP:0}px`, PP.style.top = `${null!==(AP=null===(fP=pP)||void 0===fP?void 0:fP.rect.top)&&void 0!==AP?AP:0}px`, (0, GP.bb)(PP.style, pP), IP
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L756` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L626) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L756)

```diff
-       return Math.floor(bb).toLocaleString("en-US")
+       pP = PP, LP(), (0, GP.W)(yP.style, PP, ""), xP()
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L762-L763` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L630) · [Before (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L762-L763)

```diff
-       const Qb = "number" === typeof bb ? bb : "one" === bb ? 1 : "stack" === bb ? 99 : Lb;
-       return Math.min(Lb, Qb)
+       PP.style.imageRendering = (0, SP.N)(JP.pixelated)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L767-L16430` → after: `L633-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L633-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L633-L640) · [Before (L767-L16430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L767-L16430)

```diff
-     function mL(bb) {
-       return [0, 1, 2, 3].map((Lb => 0 !== (bb & 1 << Lb)))
-     }
- 
-     function AL(bb) {
-       const Lb = [];
-       for (let Qb = 8; Qb + 2 < bb.length; Qb += 3) Lb.push([bb[Qb], bb[Qb + 1], bb[Qb + 2]]);
-       return {
-         focus: [bb[0], bb[1], bb[2]],
-         lasers: mL(bb[3]),
-         open: mL(bb[4]),
-         live: mL(bb[5]),
-         on: 1 === bb[6],
-         state: fL[bb[7]],
-         blockers: Lb
-       }
- ... (15648 more removed lines; see GitHub link above)
+     function TP(PP, JP) {
+       const RP = (0, sP.o)("appManagerUpdated|clientEscMenuOptions", (() => {
+           DP(PP, jP()), JP()
+         })),
+         AP = (0, lP.z)(JP),
+         fP = (0, wP.l)(JP);
+       return LP(), zP.add(JP), () => {
+         RP(), AP(), fP(), zP.delete(JP)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16433-L16446` → after: `L643-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L643-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L643-L654) · [Before (L16433-L16446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16433-L16446)

```diff
-     class mi {
-       constructor() {
-         this.presses = new fi, this.predicted = null
-       }
-       tap(bb, Lb) {
-         const Qb = this.presses.isNewPress(Lb);
-         return Qb && (this.predicted = {
-           station: bb,
-           at: Lb
-         }), Qb
-       }
-       consumeServerOpen(bb, Lb) {
-         const Qb = this.predicted;
-         return !(null === Qb || Qb.station !== bb || Lb - Qb.at > 2e3) && (this.predicted = null, !0)
+   },
+   45335: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => sP
+     });
+     var AP = RP(45343),
+       fP = RP(45331);
+     const sP = new class {
+       constructor(PP) {
+         this.pack = PP, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, PP.onWanted((() => {
+           this.release()
+         }))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16448-L16451` → after: `L656-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L656-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L656-L661) · [Before (L16448-L16451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16448-L16451)

```diff
-     }
-     class Ai {
-       constructor() {
-         this.thrustAt = -1 / 0
+       setGame(PP) {
+         if (void 0 === PP && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const JP = this.inGame();
+         if (this.game = PP, this.update(), this.inGame() !== JP)
+           for (const RP of this.gameListeners) RP()
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16453-L16454` → after: `L663-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L663-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L663-L664) · [Before (L16453-L16454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16453-L16454)

```diff
-       lit(bb, Lb) {
-         return bb && (this.thrustAt = Lb), Lb - this.thrustAt < 200
+       inGame() {
+         return void 0 !== this.game
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16456-L16484` → after: `L666-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L666-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L666-L669) · [Before (L16456-L16484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16456-L16484)

```diff
-     }
-     const Fi = [.1, .05, .1],
-       wi = {
-         texture: "effect_5",
-         capacity: Math.ceil(48),
-         minLifeTime: .35,
-         maxLifeTime: .8,
-         minEmitPower: 1,
-         maxEmitPower: 2,
-         minSize: .2,
-         maxSize: .45,
-         emitRate: 0,
-         gravity: [0, -2, 0],
-         dir1: [-.15, -1, -.15],
-         dir2: [.15, -1, .15],
-         colorGradients: [{
- ... (13 more removed lines; see GitHub link above)
+       onGameChange(PP) {
+         return this.gameListeners.add(PP), () => {
+           this.gameListeners.delete(PP)
+         }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16486-L16487` → after: `L671-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L671-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L671-L674) · [Before (L16486-L16487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16486-L16487)

```diff
-       ck(bb, Lb) {
-         for (const [Qb, Yb] of Lb.baf2JetFlames) bb.isLocalPlayer(Qb) || (Yb ? this.lit.add(Qb) : this.lit.delete(Qb))
+       unwantedLeave(PP) {
+         PP && void 0 !== this.game ? this.hold = {
+           game: this.game
+         } : this.release()
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16489-L16494` → after: `L676-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L676-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L676-L677) · [Before (L16489-L16494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16489-L16494)

```diff
-       onAfterRender(bb, Lb) {
-         const Qb = performance.now(),
-           Yb = this.hold.lit(this.selfThrusting(bb, Lb), Qb);
-         for (const [Vb, Hb] of this.flames)(Vb === Lb ? Yb : this.lit.has(Vb)) || this.setEmitting(Hb, !1), Vb === Lb || bb.getPositionView(Vb) ? !Hb.emitting && Qb - Hb.offAt >= 1300 && (Hb.particles.stop(), this.flames.delete(Vb)) : (Hb.particles.dispose(), this.flames.delete(V … [truncated]
-         Yb && this.draw(bb, Lb, Lb);
-         for (const Vb of this.lit) this.draw(bb, Lb, Vb)
+       rejoinHold() {
+         return this.hold
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16496-L16498` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L679-L680) · [Before (L16496-L16498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16496-L16498)

```diff
-       dispose() {
-         for (const bb of this.flames.values()) bb.particles.dispose();
-         this.flames.clear(), this.lit.clear()
+       releaseHold(PP) {
+         null !== PP && PP === this.hold && this.release()
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16500-L16509` → after: `L682-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L682-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L682-L685) · [Before (L16500-L16509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16500-L16509)

```diff
-       selfThrusting(bb, Lb) {
-         var Qb;
-         const Yb = bb.getLocalPlayerMovement();
-         return !!Yb && (null !== (Vb = {
-           option: null !== (Qb = bb.getClientOption(Lb, "jumpHoldThrust")) && void 0 !== Qb ? Qb : null,
-           jumping: Yb.jumpHeld,
-           onGround: Yb.onGround,
-           alive: bb.isAlive(Lb)
-         }).option && Vb.option.maxUpSpeed >= 0 && Vb.jumping && !Vb.onGround && Vb.alive);
-         var Vb
+       release() {
+         if (null === this.hold) return;
+         const PP = this.endedWhileHeld;
+         this.hold = null, this.endedWhileHeld = !1, PP && this.setGame(void 0)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16511-L16523` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L687-L688) · [Before (L16511-L16523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16511-L16523)

```diff
-       draw(bb, Lb, Qb) {
-         var Yb, Vb;
-         const Hb = this.pos;
-         if (!bb.readDrawnPosition(Qb, Hb)) return;
-         const Sb = bb.readDrawnPosition(Lb, this.camera) ? this.camera : Hb;
-         if (!((Hb[0] - Sb[0]) ** 2 + (Hb[1] - Sb[1]) ** 2 + (Hb[2] - Sb[2]) ** 2 < 1600) || !bb.particlesEnabled()) {
-           const bb = this.flames.get(Qb);
-           return void(bb && this.setEmitting(bb, !1))
-         }
-         const rb = null !== (Yb = this.flames.get(Qb)) && void 0 !== Yb ? Yb : this.create(bb, Qb, Hb),
-           fb = null !== (Vb = bb.getDrawnHeading(Qb)) && void 0 !== Vb ? Vb : 0,
-           mb = this.at;
-         mb[0] = Hb[0] - .35 * Math.sin(fb), mb[1] = Hb[1] + 1.05, mb[2] = Hb[2] - .35 * Math.cos(fb), rb.particles.moveTo(mb), this.setEmitting(rb, !0)
+       setSettled(PP) {
+         this.settle = PP, this.update()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16525-L16526` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L690-L691) · [Before (L16525-L16526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16525-L16526)

```diff
-       setEmitting(bb, Lb) {
-         bb.emitting !== Lb && (bb.emitting = Lb, Lb || (bb.offAt = performance.now()), bb.particles.setEmitRate(Lb ? 60 : 0))
+       update() {
+         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, AP.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16528-L16537` → after: `L693-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L693-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L693-L711) · [Before (L16528-L16537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16528-L16537)

```diff
-       create(bb, Lb, Qb) {
-         const Yb = {
-           particles: bb.createParticles(wi, {
-             pos: Qb,
-             half: Fi
-           }),
-           emitting: !1,
-           offAt: performance.now()
-         };
-         return this.flames.set(Lb, Yb), Yb
+     }(fP.d)
+   },
+   45323: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => GP,
+       g: () => LP,
+       j: () => lP,
+       k: () => TP,
+       o: () => DP,
+       r: () => aP,
+       s: () => YP
+     });
+     var AP = RP(3042);
+     const fP = 8388608,
+       sP = 1e3,
+       SP = 3e4;
+ ... (3 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16540-L16546` → after: `L714-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L714-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L714-L717) · [Before (L16540-L16546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16540-L16546)

```diff
- 
-     function Gi(bb) {
-       return "Reactor Frame" === DQ("reactor", bb)
-     }
- 
-     function Ti(bb) {
-       return eQ("reactor", bb) && !Gi(bb) && (bb.startsWith("Reactor Glass") || bb.startsWith("Reactor Port"))
+     async function lP(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AP.G,
+         RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return IP(await wP(PP, JP), "string" === typeof PP ? PP : null, RP)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16548-L16589` → after: `L719-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L719-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L719-L726) · [Before (L16548-L16589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16548-L16589)

```diff
-     const ki = "baf2Goal";
-     class ii {
-       constructor() {
-         this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [iV.i.subscribe("setDirectionArrow", (bb => {
-           let {
-             id: Lb,
-             position: Qb
-           } = bb;
-           Lb === ki && (this.goal = Qb, this.checkedAt = -1 / 0)
-         })), iV.i.subscribe("clearDirectionArrow", (bb => {
-           let {
-             id: Lb
-           } = bb;
-           null !== Lb && Lb !== ki || (this.goal = null, this.open = null)
-         }))]
-       }
- ... (26 more removed lines; see GitHub link above)
+     async function wP(PP, JP) {
+       if ("string" !== typeof PP) return PP;
+       try {
+         return await JP(PP)
+       } catch (RP) {
+         throw new GP("fetch", PP, {
+           cause: RP
+         })
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16592-L16773` → after: `L729-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L729-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L729-L742) · [Before (L16592-L16773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16592-L16773)

```diff
-     class ai {
-       constructor() {
-         this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), th … [truncated]
-           this.boxStale = !0
-         }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.xJ = () => {
-           this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
-         }, this.sizes = new ResizeObserver((bb => {
-           for (const Lb of bb) Lb.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(Lb.target, Lb.borderBoxSize[0].inlineSize / 2)
-         })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
-           this.queued = !1, this.lG || this.clear()
-         }, window.addEventListener("resize", this.xJ)
-       }
-       onAfterRender(bb, Lb) {
-         var Qb;
-         this.api = bb, this.project = null !== (Qb = null === Lb || void 0 === Lb ? void 0 : Lb.projectWorldPosToScreenPos) && void 0 !== Qb ? Qb : null, this.queued || this.lG || (this.queued = !0, queueMicrotask(this.run))
-       }
- ... (166 more removed lines; see GitHub link above)
+     async function IP(PP, JP, RP) {
+       try {
+         const JP = new Blob([PP.slice()], {
+           type: "image/png"
+         });
+         return await createImageBitmap(JP, {
+           premultiplyAlpha: "none",
+           colorSpaceConversion: "none",
+           imageOrientation: RP
+         })
+       } catch (AP) {
+         throw new GP("decode", null !== JP && void 0 !== JP ? JP : `${PP.byteLength} bytes`, {
+           cause: AP
+         })
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16776-L16809` → after: `L745-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L745-L751) · [Before (L16776-L16809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16776-L16809)

```diff
-     const li = "Baf2ArrowText";
- 
-     function Ni(bb, Lb) {
-       const Qb = bb.rows.find((bb => bb.current));
-       return pb(bb.tutorial) && null !== Qb && void 0 !== Qb && Qb.item && KV(Qb) && gb(Qb.item).includes(Lb) ? Qb.item : null
-     }
-     const si = new class {
-       constructor(bb) {
-         this.select = bb, this.picks = new Map
-       }
-       open(bb, Lb, Qb) {
-         const Yb = Ni(Lb, bb);
-         null !== Yb && this.wX(bb, Yb, Qb)
-       }
-       follow(bb, Lb) {
-         if (rb())
- ... (18 more removed lines; see GitHub link above)
+     let gP = null;
+     const jP = new Map;
+     let vP = 1;
+     const yP = new Map,
+       zP = new Map,
+       pP = new Map;
+     let xP = null;
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16812-L16815` → after: `L754-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L754-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L754-L758) · [Before (L16812-L16815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16812-L16815)

```diff
-       return Lb => {
-         let Qb = 0;
-         for (const Yb of bb.getInventoryItems())(null === Yb || void 0 === Yb ? void 0 : Yb.name) === Lb && (Qb += null === Yb.amount ? 1 : Math.max(Yb.amount, 0));
-         return Qb
+       var JP;
+       if (gP = PP, null !== PP) {
+         null === (JP = PP.lGP) || void 0 === JP || JP.call(PP, nP);
+         for (const [JP, RP] of jP) HP(PP, JP, RP);
+         jP.clear()
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16819-L16838` → after: `L762-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L762-L763) · [Before (L16819-L16838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16819-L16838)

```diff
-     function zi(bb, Lb, Qb, Yb) {
-       bb.getClientOption(Lb, "canCraft") && "inventory" !== VV.c.get("openInGameMenuName") && (si.open(Qb, Yb.get(), xi(bb)), iV.i.YF("toggleMenu", `inventory|${Qb}`))
-     }
-     let Pi = null,
-       gi = !1;
- 
-     function Ji(bb) {
-       const Lb = (0, VH.c)();
-       bb === Pi && Lb === gi || (Pi = bb, gi = Lb, (0, aV.w)(function(bb, Lb) {
-         const Qb = new Map;
-         for (let Yb = bb + 1; Yb <= Vb.length; Yb++) {
-           const Vb = PH(Yb, bb, Lb);
-           if (Vb)
-             for (const Lb of ib(Yb).unlocks) Qb.set(Lb, {
-               ...Vb,
-               stepsAway: Yb - bb
- ... (4 more removed lines; see GitHub link above)
+     function HP(PP, JP, RP) {
+       yP.has(JP) && void 0 !== PP.gGP ? PP.gGP(JP, RP) : PP.wGP(JP, RP)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16841-L16844` → after: `L766-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L766-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L766-L767) · [Before (L16841-L16844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16841-L16844)

```diff
-     function ei() {
-       return (0, aV.B)(zH(Object.keys(Pb), aH)), () => {
-         (0, aV.B)([])
-       }
+     function ZP(PP, JP) {
+       gP ? HP(gP, PP, JP) : jP.set(PP, JP)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16847-L16907` → after: `L770-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L770-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L770-L778) · [Before (L16847-L16907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16847-L16907)

```diff
-     function Ki(bb, Lb, Qb) {
-       var Yb, Vb;
-       const Hb = bb.getTargetedBlock();
-       if (!Hb || ! function(bb, Lb, Qb) {
-           if ("Chest" !== Lb) return !1;
-           const Yb = bb.split("|")[0];
-           if (!dL(Yb) || 0 === zL[Yb].outputSlots.length) return !1;
-           const Vb = DT(bb);
-           return Qb[0] === Vb[0] && Qb[1] === Vb[1] && Qb[2] === Vb[2]
-         }(Qb, null === (Yb = bb.UHb(Lb)) || void 0 === Yb ? void 0 : Yb.name, Hb.normal)) return !1;
-       const [Sb, rb, fb] = Hb.fk, mb = bb.getBlockId(Sb, rb, fb);
-       return 0 === mb || !0 === (null === (Vb = eb.f[mb]) || void 0 === Vb ? void 0 : Vb.canBePlacedOver)
-     }
-     var Mi = Qb(39763);
-     const oi = new Set(HQ.d);
-     class ji {
- ... (45 more removed lines; see GitHub link above)
+     function nP(PP) {
+       const JP = yP.get(PP);
+       void 0 === JP || JP.decoding || (JP.decoding = !0, IP(JP.bytes, JP.url, JP.orientation).then((RP => {
+         JP.decoding = !1, yP.get(PP) === JP ? (JP.failures = 0, ZP(PP, RP)) : RP.close()
+       }), (RP => {
+         JP.decoding = !1, JP.failures++, 1 === JP.failures && console.warn(`shellImages: decoding image ${PP} again failed; trying again until it decodes`, RP), setTimeout((() => {
+           nP(PP)
+         }), Math.min(sP * 2 ** (JP.failures - 1), SP))
+       })))
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16911-L16933` → after: `L781-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L781-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L781-L783) · [Before (L16911-L16933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16911-L16933)

```diff
-     function Oi(bb, Lb) {
-       const Qb = [...bb.baf2CoreBankPaused];
-       for (const [Vb] of bb.baf2CoreBanked) Qb.push(Vb);
-       for (const Sb of Vb) {
-         for (const {
-             item: bb
-           }
-           of Sb.cost) Qb.push(bb);
-         for (const bb of Sb.newDeposits) Qb.push(bb.block);
-         for (const bb of Sb.unlocks) Qb.push(bb, Jb(bb));
-         Sb.reward && Qb.push(Sb.reward);
-         for (const {
-             item: bb
-           }
-           of null !== (Yb = null === (Hb = Sb.charge) || void 0 === Hb ? void 0 : Hb.items) && void 0 !== Yb ? Yb : []) {
-           var Yb, Hb;
- ... (7 more removed lines; see GitHub link above)
+     function DP(PP) {
+       const JP = vP++;
+       return ZP(JP, PP), JP
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16935-L16966` → after: `L785-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L785-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L785-L796) · [Before (L16935-L16966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16935-L16966)

```diff
-     const Bi = "baf2MultiblockGuide";
-     const ti = new Map;
-     const Ci = function(bb, Lb, Qb, Vb) {
-       let {
-         localPlayerId: Hb
-       } = Vb;
-       const Sb = new yS,
-         rb = new Mw,
-         mb = new hw,
-         Ab = new Ow(mb),
-         Fb = (bb, Lb) => {
-           Lb ? Ab.observe(bb) : Ab.unobserve(bb)
-         },
-         wb = new Ew,
-         Xb = new Cw(Fb),
-         Gb = bb => Xb.covers(bb),
- ... (16 more removed lines; see GitHub link above)
+     async function TP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AP.G,
+         fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
+         sP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (sP && "string" === typeof JP && function() {
+           if (null === xP) {
+             if ("undefined" === typeof window) return !1;
+             let PP = new URLSearchParams(window.location.search).get("labAtlasReuse");
+             if (null === PP) try {
+               PP = window.localStorage.getItem("labAtlasReuse")
+             } catch {}
+             xP = "off" !== PP
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16969-L17082` → after: `L799-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L799-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L799-L840) · [Before (L16969-L17082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L16969-L17082)

```diff
-         }(kb, Hb, bb),
-         zb = new zV(ab),
-         Pb = new aX((() => VV.c.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
-         gb = new bA(ib, zb, Pb),
-         Jb = new zX,
-         Kb = new ji(Pb),
-         pb = new Ii((bb => {
-           Pb.show(bb, bb.baf2ToastMs)
-         })),
-         jb = new jX(Fb),
-         Ib = new Qk(jb),
-         Eb = new VS,
-         Ob = new Pk,
-         Bb = new KS,
-         hb = new CX({
-           read: () => !1 !== Ei.j.getItem(Bi),
- ... (98 more removed lines; see GitHub link above)
+         }()) {
+         const AP = function(PP, JP, RP, AP) {
+           const fP = `${RP} ${PP}`,
+             sP = zP.get(fP);
+           if (void 0 === sP) {
+             const sP = {
+               key: fP,
+               holders: new Set([AP]),
+               loaded: hP(PP, JP, RP, !0)
+             };
+             return zP.set(fP, sP), sP.loaded.then((PP => {
+               pP.set(PP.id, sP)
+             }), (() => {
+               zP.get(fP) === sP && zP.delete(fP)
+             })), sP.loaded
+           }
+ ... (26 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L17085-L17515` → after: `L844-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L844-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L844-L846) · [Before (L17085-L17515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L17085-L17515)

```diff
-       function eL() {
-         (0, YV.m)(), JL(null)
-       }
-       let KL = new Set,
-         pL = !1;
-       const ML = {
-         onCreate: bb => {
-           kb = bb, kb.setGroundArrowStyle({
-             width: .6,
-             alpha: .5,
-             endAtSolidFace: !0
-           });
-           for (const Lb of iL) {
-             const bb = zL[Lb].inputSlots ? Sr(Sb) : Yr(Lb, Sb, Eb, ib);
-             gL.push((0, LV.f)(Lb, bb))
-           }
- ... (415 more removed lines; see GitHub link above)
+     function aP(PP, JP) {
+       const RP = pP.get(JP);
+       void 0 !== RP && (!RP.holders.delete(PP) || RP.holders.size > 0) || iP(JP)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L17528-L17529` → after: `L850-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L850-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L850-L851) · [Before (L17528-L17529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L17528-L17529)

```diff
-       const Lb = (0, Hb.c)(bb);
-       return (0, Yb.ec)(bb, void 0 === Lb ? void 0 : (0, Vb.displayNameOf)(Lb))
+       const JP = pP.get(PP);
+       void 0 !== JP && JP.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${PP} is shared: releaseHeldImage releases it once its last holder does`) : iP(PP)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L17532-L17533` → after: `L854-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L854-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L854-L860) · [Before (L17532-L17533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L17532-L17533)

```diff
-     function rb(bb, Lb) {
-       return bb(Sb(Lb))
+     function iP(PP) {
+       var JP;
+       const RP = pP.get(PP);
+       void 0 !== RP && (pP.delete(PP), zP.get(RP.key) === RP && zP.delete(RP.key)), yP.delete(PP);
+       const AP = jP.get(PP);
+       if (AP) return AP.close(), void jP.delete(PP);
+       null === (JP = gP) || void 0 === JP || JP.vGP(PP)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L17536-L17573` → after: `L863-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L863-L864) · [Before (L17536-L17573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L17536-L17573)

```diff
-   42131: (bb, Lb, Qb) => {
-     function Yb(bb, Lb, Qb) {
-       const Yb = new Set,
-         Vb = new ResizeObserver(Qb),
-         Hb = () => {
-           const Lb = new Set(document.querySelectorAll(bb));
-           let Hb = !1;
-           for (const bb of Yb) Lb.has(bb) || (Vb.unobserve(bb), Yb.delete(bb), Hb = !0);
-           for (const bb of Lb) Yb.has(bb) || (Vb.observe(bb), Sb.observe(bb, {
-             attributes: !0,
-             attributeFilter: ["class", "style"]
-           }), Yb.add(bb));
-           Hb && Qb()
-         },
-         Sb = new MutationObserver((Lb => {
-           Lb.some((bb => "attributes" === bb.type)) && Qb(), Lb.some((Lb => function(bb, Lb, Qb) {
- ... (22 more removed lines; see GitHub link above)
+   45220: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/bloxd_wasm_models_bg.3cb758873c31b932d200.wasm"
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L17575-L17595` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L866-L867) · [Before (L17575-L17595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L17575-L17595)

```diff
-   42105: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => rb
-     });
-     var Yb = Qb(42103);
-     const Vb = 5,
-       Hb = [0, 0, 0],
-       Sb = {
-         x: 0,
-         y: 0,
-         distSq: 0
-       };
- 
-     function rb(bb, Lb, Qb, rb, fb, mb) {
-       let [Ab, Fb, wb] = rb;
-       const Xb = (Ab + .5 - Qb[0]) ** 2 + (Fb - Qb[1]) ** 2 + (wb + .5 - Qb[2]) ** 2;
- ... (5 more removed lines; see GitHub link above)
+   45214: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/bloxd_wasm_workers_bg.43e55b79d3057763a48c.wasm"
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L17597-L17616` → after: `L869-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L869-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L869-L882) · [Before (L17597-L17616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L17597-L17616)

```diff
-   42097: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Hb,
-       d: () => rb,
-       f: () => Sb
-     });
-     var Yb = Qb(1243);
-     const Vb = "(max-height: 420px), (max-width: 650px)";
- 
-     function Hb() {
-       return (0, Yb.c)(Vb)
-     }
- 
-     function Sb(bb) {
-       return (0, Yb.h)(Vb, bb)
-     }
- ... (4 more removed lines; see GitHub link above)
+   41916: PP => {
+     PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
+   },
+   41908: PP => {
+     PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
+   },
+   41919: PP => {
+     PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
+   },
+   41903: PP => {
+     PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
+   },
+   41910: PP => {
+     PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L17618` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L884) · [Before (L17618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L17618)

```diff
-   42103: (bb, Lb, Qb) => {
+   45207: (PP, JP, RP) => {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L17620-L17621` → after: `L886-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L886-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L886-L887) · [Before (L17620-L17621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L17620-L17621)

```diff
-       d: () => Sb,
-       h: () => Hb
+       c: () => fP,
+       g: () => AP
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L17623-L17641` → after: `L889-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L889-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/308.js#L889-L899) · [Before (L17623-L17641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/308.js#L17623-L17641)

```diff
-     const Yb = new WeakMap;
- 
-     function Vb(bb) {
-       let Lb = Yb.get(bb);
-       return Lb || (Lb = {
-         hidden: bb.hidden,
-         x: NaN,
-         y: NaN
-       }, Yb.set(bb, Lb)), Lb
-     }
- 
-     function Hb(bb, Lb) {
-       const Qb = Vb(bb);
-       Qb.hidden !== Lb && (Qb.hidden = Lb, bb.hidden = Lb)
-     }
- 
- ... (3 more removed lines; see GitHub link above)
+     const AP = {
+       name: "bloxd_wasm_workers",
+       url: function() {
+         return new RP.U(RP(45214))
+       }
+     };
+     const fP = {
+       name: "bloxd_wasm_models",
+       url: function() {
+         return new RP.U(RP(45220))
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/309.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/309.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L4-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/309.js#L4-L103) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/309.js#L4)

```diff
-   56751: (bb, Lb, Qb) => {
+   42461: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => lP,
+       f: () => SP,
+       i: () => GP,
+       k: () => wP,
+       m: () => gP,
+       o: () => jP,
+       r: () => IP
+     });
+     const AP = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       fP = [0, 1, 2, 0, 2, 3],
+       sP = [4, 5];
+ 
+     function SP(PP, JP, RP, AP, fP) {
+       for (let SP = 0; SP < 6; SP++) sP.includes(SP) === fP && vP(PP, JP, RP, AP, SP)
+ ... (84 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L6` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/309.js#L105) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/309.js#L6)

```diff
-       PostMatchWinners: () => Gb
+       default: () => qx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L8-L17` → after: `L107-L15761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L107-L15761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/309.js#L107-L15761) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/309.js#L8-L17)

```diff
-     var Yb = Qb(73),
-       Vb = Qb(1385),
-       Hb = Qb.n(Vb),
-       Sb = Qb(36881),
-       rb = Qb(56758),
-       fb = Qb(56767),
-       mb = Qb(2476),
-       Ab = Qb(40178),
-       Fb = Qb(40183),
-       wb = Qb(1569);
+     var AP = RP(71);
+     const fP = [{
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
+ ... (15639 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L20` → after: `L15764-L16030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR15764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L15764-L16030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/309.js#L15764-L16030) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/309.js#L20)

```diff
-       return Sb.e.openMobLineup(bb)
+       return PP.endsWith(" Ore")
+     }
+     const op = {
+         mode: null,
+         detail: null,
+         next: null,
+         nextState: null
+       },
+       Np = [],
+       cp = {
+         info: null,
+         visible: !1,
+         tool: null,
+         live: null,
+         wrench: op,
+         plan: null,
+ ... (251 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L25` → after: `L16938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR16938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L16938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/309.js#L16938) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/309.js#L25)

```diff
-         view: Vb
+         localPlayerId: sP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L27-L45` → after: `L16940-L16945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR16940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L16940-L16945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/309.js#L16940-L16945) · [Before (L27-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/309.js#L27-L45)

```diff
-       const Sb = (0, mb.g)("players"),
-         Gb = (0, Yb.useRef)(null),
-         Tb = Vb.winners.slice(0, (0, Ab.m)(Vb)),
-         kb = Vb.winners.length - Tb.length,
-         ib = (0, Yb.useMemo)((() => Tb.map((bb => ({
-           cosmetics: (0, Ab.c)(bb, Sb.byId),
-           size: 1.15,
-           TE: null,
-           animation: rb.f
-         })))), [Vb.FF]),
-         ab = (0, Yb.useMemo)((() => ({
-           figures: ib,
-           shown: ib.map((() => !0))
-         })), [ib]);
-       return (0, fb.e)(Gb, Xb, ab), (0, wb.jsxs)("div", {
-         className: "PostMatchWinners",
- ... (3 more removed lines; see GitHub link above)
+       const SP = new tS,
+         GP = new Xj,
+         wP = new ej,
+         IP = new kj(wP),
+         gP = (PP, JP) => {
+           JP ? IP.observe(PP) : IP.unobserve(PP)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L47-L51` → after: `L16947-L17013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR16947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L16947-L17013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/309.js#L16947-L17013) · [Before (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/309.js#L47-L51)

```diff
-         children: [(0, wb.jsx)("div", {
-           className: "PostMatchWinnersStage",
-           children: (0, wb.jsx)("div", {
-             className: "PostMatchWinnersFigures MobPreview",
-             ref: Gb
+         jP = new Fj,
+         vP = new Kj(gP),
+         yP = PP => vP.covers(PP),
+         zP = new lv;
+       let pP;
+       const xP = new pS(((PP, JP) => {
+           pP.sendMessageToServer(PP, JP)
+         })),
+         LP = () => {
+           xP.send("baf2QuestBookRequest", null)
+         },
+         ZP = PP => {
+           xP.send(OP, PP)
+         },
+         nP = PP => function(PP, JP, RP) {
+           const AP = {};
+ ... (51 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L53-L78` → after: `L17015-L17059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR17015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L17015-L17059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/309.js#L17015-L17059) · [Before (L53-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/309.js#L53-L78)

```diff
-         }), (0, wb.jsx)("div", {
-           className: "PostMatchWinnersNames",
-           children: Tb.map((bb => (0, wb.jsxs)("div", {
-             className: Hb()("PostMatchWinnersName", {
-               IsLocal: bb.isLocal
-             }),
-             children: [(0, wb.jsx)("span", {
-               className: "PostMatchWinnersNameText SmallTextBold",
-               children: bb.name
-             }), (0, wb.jsx)(Fb.b, {
-               row: bb
-             })]
-           }, bb.index)))
-         }), kb > 0 && (0, wb.jsxs)("div", {
-           className: "PostMatchWinnersMore SmallTextBold",
-           children: ["+", kb]
- ... (10 more removed lines; see GitHub link above)
+         };
+       dP.onSizeNotTaken(MP), QP.onSizeNotTaken(MP);
+       const UP = new dy,
+         tP = new Zz(kP),
+         EP = new Dz,
+         uP = new oz(EP),
+         PJ = new Cz,
+         RJ = new fp,
+         AJ = new yp(RJ),
+         fJ = new hp(RJ),
+         GJ = RJ.lookSource(),
+         lJ = new ep({
+           handles: PP => GJ.handles(PP) || PP === BP,
+           line: (PP, JP) => PP === BP ? function(PP, JP, RP) {
+             var AP;
+             const fP = VP(null === (AP = JP.at(RP)) || void 0 === AP ? void 0 : AP.item);
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L80-L89` → after: `L17061-L17079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR17061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L17061-L17079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/309.js#L17061-L17079) · [Before (L80-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/309.js#L80-L89)

```diff
-     function Hb(bb, Lb, Qb) {
-       const Hb = (0, Yb.useRef)(null),
-         {
-           width: Sb,
-           height: rb
-         } = (0, Vb.c)(bb);
-       (0, Yb.useEffect)((() => {
-         const Qb = Lb(bb.current);
-         return Hb.current = Qb, () => {
-           Qb.close(), Hb.current = null
+       function YJ(PP) {
+         var JP, RP, AP, fP, sP, SP, lP;
+         "core" === (null === (JP = GP.get()) || void 0 === JP ? void 0 : JP.kind) && "core" !== (null === PP || void 0 === PP ? void 0 : PP.kind) && xP.send(HP, {
+           baf2CoreAction: "close"
+         }), "power" === (null === (RP = GP.get()) || void 0 === RP ? void 0 : RP.kind) && "power" !== (null === PP || void 0 === PP ? void 0 : PP.kind) && xP.send("baf2PowerClose", null), "water" === (null === (AP = GP.get()) || void 0 === AP ? void 0 : AP.kind) && "water" !== (n … [truncated]
+           baf2WaterAction: "close"
+         }), "terminal" === (null === (fP = GP.get()) || void 0 === fP ? void 0 : fP.kind) && "terminal" !== (null === PP || void 0 === PP ? void 0 : PP.kind) && xP.send(SJ, {
+           baf2TerminalAction: "close"
+         }), "islands" === (null === (sP = GP.get()) || void 0 === sP ? void 0 : sP.kind) && "islands" !== (null === PP || void 0 === PP ? void 0 : PP.kind) && hJ();
+         const wP = RJ.getStatus();
+         "collider" === (null === (SP = GP.get()) || void 0 === SP ? void 0 : SP.kind) && "collider" !== (null === PP || void 0 === PP ? void 0 : PP.kind) && wP && xP.send(gJ, {
+           baf2ColAt: wP.baf2ColAt,
+           baf2ColAction: "close"
+         });
+         const IP = PP => "reactor" === PP || "battery" === PP;
+         if (IP(null === (lP = GP.get()) || void 0 === lP ? void 0 : lP.kind) && !IP(null === PP || void 0 === PP ? void 0 : PP.kind)) {
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L91-L95` → after: `L17081-L17514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR17081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L17081-L17514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/309.js#L17081-L17514) · [Before (L91-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/309.js#L91-L95)

```diff
-       }), [bb, Lb]), (0, Yb.useEffect)((() => {
-         Sb <= 0 || rb <= 0 || Hb.current.resize(Sb, rb)
-       }), [Sb, rb]), (0, Yb.useEffect)((() => {
-         Hb.current.show(Qb)
-       }), [Qb])
+         "quests" === (null === PP || void 0 === PP ? void 0 : PP.kind) && LP(), GP.set(PP), null === PP && YP.release()
+       }
+ 
+       function iJ() {
+         (0, Af.q)(), YJ(null)
+       }
+       let WJ = new Set,
+         mJ = !1;
+       const OJ = {
+         onCreate: PP => {
+           pP = PP, pP.setGroundArrowStyle({
+             width: .6,
+             alpha: .5,
+             endAtSolidFace: !0
+           });
+           for (const JP of xJ) {
+ ... (418 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L98` → after: `L17517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR17517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L17517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/309.js#L17517) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/309.js#L98)

```diff
-   56758: (bb, Lb, Qb) => {
+   42423: (PP, JP, RP) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L104-L105` → after: `L17522-L17524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR17522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L17522-L17524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/309.js#L17522-L17524) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/309.js#L104-L105)

```diff
-     var Yb = Qb(40692),
-       Vb = Qb(42316);
+     var AP = RP(457),
+       fP = RP(37124),
+       sP = RP(5441);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L107-L115` → after: `L17526-L17528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR17526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L17526-L17528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/309.js#L17526-L17528) · [Before (L107-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/309.js#L107-L115)

```diff
-     function Hb(bb, Lb) {
-       let [Qb, Yb, Vb] = bb;
-       return [0, .5, 1].map((bb => ({
-         timeFraction: bb,
-         rotation: {
-           AV: "catmull-rom-spline",
-           point: [Qb, Yb, Vb + (.5 === bb ? Lb : 0)]
-         }
-       })))
+     function SP(PP) {
+       const JP = (0, sP.b)(PP);
+       return (0, AP.gc)(PP, void 0 === JP ? void 0 : (0, fP.displayNameOf)(JP))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L119-L147` → after: `L17537-L17567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR17537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L17537-L17567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/309.js#L17537-L17567) · [Before (L119-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/309.js#L119-L147)

```diff
-       return {
-         HV: 3200,
-         loop: !0,
-         rV: {
-           Root: {
-             timeline: [0, .5, 1].map((bb => ({
-               timeFraction: bb,
-               position: {
-                 AV: "catmull-rom-spline",
-                 point: [0, .5 === bb ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((bb => ({
-               timeFraction: bb,
- ... (13 more removed lines; see GitHub link above)
+       const AP = new Set,
+         fP = new ResizeObserver(RP),
+         sP = () => {
+           const JP = new Set(document.querySelectorAll(PP));
+           let sP = !1;
+           for (const PP of AP) JP.has(PP) || (fP.unobserve(PP), AP.delete(PP), sP = !0);
+           for (const PP of JP) AP.has(PP) || (fP.observe(PP), SP.observe(PP, {
+             attributes: !0,
+             attributeFilter: ["class", "style"]
+           }), AP.add(PP));
+           sP && RP()
+         },
+         SP = new MutationObserver((JP => {
+           JP.some((PP => "attributes" === PP.type)) && RP(), JP.some((JP => function(PP, JP, RP) {
+             if ("childList" !== PP.type) return !1;
+             for (const AP of PP.addedNodes)
+ ... (15 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L150-L155` → after: `L17570-L17594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR17570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L17570-L17594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/309.js#L17570-L17594) · [Before (L150-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/309.js#L150-L155)

```diff
-     const rb = Sb([0, 0, 0], [0, 0, 0], .07),
-       fb = (0, Vb.d)((0, Yb.g)(rb), "mobIdle"),
-       mb = Sb([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       Ab = Sb([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       Fb = (0, Vb.d)((0, Yb.g)(mb), "gunReady"),
-       wb = (0, Vb.d)((0, Yb.g)(Ab), "gunAimed")
+     RP.d(JP, {
+       d: () => AP
+     })
+   },
+   42439: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => GP
+     });
+     var AP = RP(42437);
+     const fP = 5,
+       sP = [0, 0, 0],
+       SP = {
+         x: 0,
+         y: 0,
+         distSq: 0
+       };
+ ... (9 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L157` → after: `L17596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR17596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L17596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/309.js#L17596) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/309.js#L157)

```diff
-   42316: (bb, Lb, Qb) => {
+   42428: (PP, JP, RP) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L165` → after: `L17634-L17635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR17634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L17634-L17635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/309.js#L17634-L17635) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/309.js#L165)

```diff
-       return Yb.set(bb, Lb), bb
+       const RP = fP(PP);
+       RP.hidden !== JP && (RP.hidden = JP, PP.hidden = JP)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L168-L170` → after: `L17638-L17640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR17638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L17638-L17640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/309.js#L17638-L17640) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/309.js#L168-L170)

```diff
-     function Hb(bb) {
-       var Lb;
-       return null !== (Lb = Yb.get(bb)) && void 0 !== Lb ? Lb : null
+     function SP(PP, JP, RP) {
+       const AP = fP(PP);
+       AP.x === JP && AP.y === RP || (AP.x = JP, AP.y = RP, PP.style.translate = `${JP}vw ${RP}vh`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L59` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L6) · [Before (L4-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L59)

```diff
-   57234: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Hb
-     });
-     var Yb = Qb(44306),
-       Vb = Qb(57241);
-     class Hb {
-       constructor(bb, Lb) {
-         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = Qb, this.pAb = [], this._maxBlockCapacity = Lb || 64, this._selectionContent = new Yb.e(1024), this._creationFunc = bb
-       }
-       update(bb, Lb, Qb) {
-         Vb.d._CreateBlocks(bb, Lb, Qb, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
-       }
-       Mrb(bb) {
-         for (let Lb = 0; Lb < this.blocks.length; Lb++) {
- ... (40 more removed lines; see GitHub link above)
+   57199: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       PostMatchWinners: () => yP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L61-L146` → after: `L8-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/310.js#L8-L71) · [Before (L61-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/310.js#L61-L146)

```diff
-     var Yb = Qb(40628),
-       Vb = Qb(44500);
-     class Hb {
-       constructor(bb, Lb, Qb, Yb, Vb, Hb) {
-         this.entries = [], this.MAb = new Array, this._capacity = Qb, this._depth = Yb, this._maxDepth = Vb, this._creationFunc = Hb, this._minPoint = bb, this._maxPoint = Lb, this.MAb.push(bb.clone()), this.MAb.push(Lb.clone()), this.MAb.push(bb.clone()), this.MAb[2].x = Lb.x, t … [truncated]
-       }
-       get capacity() {
-         return this._capacity
-       }
-       get xAb() {
-         return this._minPoint
-       }
-       get sAb() {
-         return this._maxPoint
-       }
-       addEntry(bb) {
- ... (70 more removed lines; see GitHub link above)
+     var AP = RP(71),
+       fP = RP(1337),
+       sP = RP.n(fP),
+       SP = RP(37184),
+       GP = RP(57206),
+       lP = RP(57209),
+       wP = RP(2460),
+       IP = RP(40488),
+       gP = RP(40495),
+       jP = RP(1536);
+ 
+     function vP(PP) {
+       return SP.i.openMobLineup(PP)
+     }
+     const yP = (0, AP.memo)((function(PP) {
+       var JP, RP;
+ ... (48 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L148` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/310.js#L73) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/310.js#L148)

```diff
-   57249: (bb, Lb, Qb) => {
+   57209: (PP, JP, RP) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L150` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/310.js#L75) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/310.js#L150)

```diff
-       b: () => Ab
+       e: () => sP
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L152-L198` → after: `L77-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L77-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/310.js#L77-L95) · [Before (L152-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/310.js#L152-L198)

```diff
-     var Yb = Qb(44283),
-       Vb = Qb(40628),
-       Hb = Qb(44630),
-       Sb = Qb(57193),
-       rb = Qb(44373),
-       fb = Qb(40647),
-       mb = Qb(57234);
-     class Ab {
-       constructor(bb) {
-         this.name = rb.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Sb.A(Vb.l.Zero(), new Vb.l(1, 1, 1)), (bb = bb || fb.e.LastCreatedScene) && (this.hT = bb, this.hT.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.hT.getActiveSubMeshCandidat … [truncated]
-       }
-       register() {
-         this.hT.onMeshRemovedObservable.add((bb => {
-           const Lb = this.hT.selectionOctree;
-           if (void 0 !== Lb && null !== Lb) {
-             const Qb = Lb.pAb.indexOf(bb); - 1 !== Qb && Lb.pAb.splice(Qb, 1)
- ... (31 more removed lines; see GitHub link above)
+     var AP = RP(71),
+       fP = RP(4940);
+ 
+     function sP(PP, JP, RP) {
+       const sP = (0, AP.useRef)(null),
+         {
+           width: SP,
+           height: GP
+         } = (0, fP.b)(PP);
+       (0, AP.useEffect)((() => {
+         const RP = JP(PP.current);
+         return sP.current = RP, () => {
+           RP.close(), sP.current = null
+         }
+       }), [PP, JP]), (0, AP.useEffect)((() => {
+         SP <= 0 || GP <= 0 || sP.current.resize(SP, GP)
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L224` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/310.js#L98) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/310.js#L224)

```diff
-   57193: (bb, Lb, Qb) => {
+   57206: (PP, JP, RP) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L230-L235` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/310.js#L102) · [Before (L230-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/310.js#L230-L235)

```diff
-       j: () => Xb,
-       l: () => eb,
-       o: () => Jb,
-       s: () => zb,
-       t: () => gb,
-       w: () => Pb
+       l: () => lP
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L237-L486` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/310.js#L104-L105) · [Before (L237-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/310.js#L237-L486)

```diff
-     var Yb = Qb(40630),
-       Vb = Qb(40628),
-       Hb = Qb(40638),
-       Sb = Qb(44487),
-       rb = Qb(44333),
-       fb = Qb(40647),
-       mb = Qb(44393);
-     const Ab = {
-       internalPickerForMesh: void 0
-     };
-     class Fb {
-       constructor(bb, Lb) {
-         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
-           Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Yb.b;
-         this.origin = bb, this.direction = Lb, this.length = Qb, this.epsilon = Vb
-       }
- ... (234 more removed lines; see GitHub link above)
+     var AP = RP(41034),
+       fP = RP(42643);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L489` → after: `L108-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L108-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/310.js#L108-L115) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/310.js#L489)

```diff
-       return "InstancedLinesMesh" === bb || "LinesMesh" === bb ? Lb.intersectionThreshold : 0
+       let [RP, AP, fP] = PP;
+       return [0, .5, 1].map((PP => ({
+         timeFraction: PP,
+         rotation: {
+           aP: "catmull-rom-spline",
+           point: [RP, AP, fP + (.5 === PP ? JP : 0)]
+         }
+       })))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L492-L498` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/310.js#L118) · [Before (L492-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/310.js#L492-L498)

```diff
-     function lb(bb) {
-       const Lb = bb.getClassName();
-       if ("GreasedLineMesh" === Lb) return {
-         rawBoundingInfo: null,
-         intersectionThreshold: 0
-       };
-       const Qb = bb.rawBoundingInfo;
+     function SP(PP, JP, RP) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L500-L541` → after: `L120-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L120-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/310.js#L120-L128) · [Before (L500-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/310.js#L500-L541)

```diff
-         rawBoundingInfo: Qb,
-         intersectionThreshold: Qb ? ab(Lb, bb) : 0
-       }
-     }
- 
-     function Nb(bb, Lb, Qb, Yb, Vb) {
-       const Hb = bb(Qb, Lb.enableDistantPicking);
-       return Hb.intersectsSphere(Yb.tAb, Vb) && Hb.intersectsBox(Yb.boundingBox, Vb) ? Hb : null
-     }
- 
-     function sb(bb, Lb, Qb, Yb, Hb, Sb) {
-       let fb = null;
-       const mb = !!(bb.activeCameras && bb.activeCameras.length > 1 && bb.cameraToUseForPointers !== bb.activeCamera),
-         Fb = bb.cameraToUseForPointers || bb.activeCamera,
-         wb = Ab.internalPickerForMesh || kb,
-         Xb = wb === kb;
- ... (26 more removed lines; see GitHub link above)
+         ZP: 3200,
+         loop: !0,
+         DP: {
+           Root: {
+             timeline: [0, .5, 1].map((PP => ({
+               timeFraction: PP,
+               position: {
+                 aP: "catmull-rom-spline",
+                 point: [0, .5 === PP ? .18 : 0, 0]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L543-L583` → after: `L130-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L130-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/310.js#L130-L137) · [Before (L543-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/310.js#L543-L583)

```diff
-             }
-           }
-         } else {
-           const bb = wb(fb, Lb, Ab, Tb, Yb, Hb, Sb);
-           if (bb && (fb = bb, Yb)) return fb
-         }
-       }
-       return fb || new rb.d
-     }
- 
-     function xb(bb, Lb, Qb, Yb) {
-       if (!rb.d) return null;
-       const Hb = [],
-         Sb = !!(bb.activeCameras && bb.activeCameras.length > 1 && bb.cameraToUseForPointers !== bb.activeCamera),
-         fb = bb.cameraToUseForPointers || bb.activeCamera,
-         mb = Ab.internalPickerForMesh || kb,
- ... (25 more removed lines; see GitHub link above)
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((PP => ({
+               timeFraction: PP,
+               rotation: {
+                 aP: "catmull-rom-spline",
+                 point: [0, .25 === PP ? .12 : .75 === PP ? -.12 : 0, 0]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L585` → after: `L139-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L139-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/310.js#L139-L145) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/310.js#L585)

```diff
-             }
+             })))
+           },
+           ArmLeftMesh: {
+             timeline: sP(PP, RP)
+           },
+           ArmRightMesh: {
+             timeline: sP(JP, -RP)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L610-L904` → after: `L150-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L150-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/310.js#L150-L155) · [Before (L610-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/310.js#L610-L904)

```diff
- 
-     function Jb(bb, Lb, Qb, Yb, Vb, Hb) {
-       return xb(bb, (Yb => wb(bb, Lb, Qb, Yb, Vb || null)), Yb, Hb)
-     }
- 
-     function eb(bb, Lb, Qb, Yb) {
-       return xb(bb, (Qb => (bb._pickWithRayInverseMatrix || (bb._pickWithRayInverseMatrix = Vb.c.Identity()), Qb.invertToRef(bb._pickWithRayInverseMatrix), bb._cachedRayForTransform || (bb._cachedRayForTransform = Fb.Zero()), Fb.TransformToRef(Lb, bb._pickWithRayInverseMatrix, bb … [truncated]
-     }
- 
-     function Kb(bb, Lb) {
-       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
-         Yb = arguments.length > 3 ? arguments[3] : void 0,
-         Hb = arguments.length > 4 ? arguments[4] : void 0;
-       Yb || (Yb = bb.getWorldMatrix()), Lb.length = Qb, Hb ? Lb.origin.qD(Hb) : Lb.origin.qD(bb.position);
-       const Sb = Vb.h.jG[2];
-       Sb.set(0, 0, bb._scene.useRightHandedSystem ? -1 : 1);
- ... (279 more removed lines; see GitHub link above)
+     const GP = SP([0, 0, 0], [0, 0, 0], .07),
+       lP = (0, fP.d)((0, AP.g)(GP), "mobIdle"),
+       wP = SP([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       IP = SP([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       gP = (0, fP.d)((0, AP.g)(wP), "gunReady"),
+       jP = (0, fP.d)((0, AP.g)(IP), "gunAimed")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L906` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/310.js#L157) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/310.js#L906)

```diff
-   42390: (bb, Lb, Qb) => {
+   42643: (PP, JP, RP) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L910-L1003` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/310.js#L160) · [Before (L910-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/310.js#L910-L1003)

```diff
-       f: () => Sb,
-       j: () => rb
-     });
-     var Yb = Qb(40749);
-     class Vb {
-       constructor(bb, Lb, Qb) {
-         this.gradient = bb, this.color1 = Lb, this.color2 = Qb
-       }
-       getColorToRef(bb) {
-         this.color2 ? Yb.e.LerpToRef(this.color1, this.color2, Math.random(), bb) : bb.qD(this.color1)
-       }
-     }
-     class Hb {
-       constructor(bb, Lb) {
-         this.gradient = bb, this.color = Lb
-       }
- ... (78 more removed lines; see GitHub link above)
+       e: () => sP
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1005-L1092` → after: `L162-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L162-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/310.js#L162-L165) · [Before (L1005-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/310.js#L1005-L1092)

```diff
-     var Yb = Qb(40628),
-       Vb = Qb(40659),
-       Hb = Qb(42357);
-     class Sb {
-       constructor() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.radius = bb, this.height = Lb, this.radiusRange = Qb, this.directionRandomizer = Vb, this._tempVector = Yb.l.Zero()
-       }
-       startDirectionFunction(bb, Lb, Qb, Hb, Sb) {
-         Qb.position.subtractToRef(bb.getTranslation(), this._tempVector), this._tempVector.normalize(), Yb.l.TransformNormalToRef(this._tempVector, Sb, this._tempVector);
-         const rb = (0, Vb.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
-         let fb = Math.atan2(this._tempVector.x, this._tempVector.z);
-         fb += (0, Vb.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = rb, this._tempVector.x = Math.sin(fb), this._tempVector.z = Math.cos(fb), this._tempVector.normalize(), Hb ? Lb.qD(this._tempVector) : Yb.l.TransformNormalFromFloatsToRef … [truncated]
- ... (72 more removed lines; see GitHub link above)
+     const AP = new WeakMap;
+ 
+     function fP(PP, JP) {
+       return AP.set(PP, JP), PP
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1094-L1145` → after: `L167-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/310.js#L167-L170) · [Before (L1094-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/310.js#L1094-L1145)

```diff
-   },
-   57211: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => WL
-     });
-     var Yb = Qb(42390),
-       Vb = Qb(40655),
-       Hb = Qb(40628),
-       Sb = Qb(44337),
-       rb = Qb(57213),
-       fb = Qb(40647),
-       mb = Qb(44465),
-       Ab = Qb(40749),
-       Fb = Qb(42392),
-       wb = Qb(42357),
-       Xb = Qb(40659);
- ... (36 more removed lines; see GitHub link above)
+ 
+     function sP(PP) {
+       var JP;
+       return null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L4)

```diff
-   45192: (bb, Lb, Qb) => {
+   57662: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L6-L8)

```diff
-       e: () => Sb,
-       f: () => Ab,
-       j: () => mb
+       c: () => sP
```
