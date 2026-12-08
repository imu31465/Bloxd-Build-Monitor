# Changed — Bundle Modifications Report (Part 022 / 085)

- **Updated at**: `2026-12-09T00:35 JST`
- **Part**: `22 / 85` (**267** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (c6caxy.bad429cd → i61msn.7a9e44af · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 3. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L10-L28` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L8-L9) · [Before (L10-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L10-L28)

```diff
-     var Yb, Vb = Qb(40659),
-       Hb = Qb(40628);
-     ! function(bb) {
-       bb[bb.CW = 0] = "CW", bb[bb.CCW = 1] = "CCW"
-     }(Yb || (Yb = {}));
-     class Sb {
-       static Interpolate(bb, Lb, Qb, Yb, Vb) {
-         if (0 === bb) return 0;
-         const Hb = 1 - 3 * Yb + 3 * Lb,
-           Sb = 3 * Yb - 6 * Lb,
-           rb = 3 * Lb;
-         let fb = bb;
-         for (let mb = 0; mb < 5; mb++) {
-           const Lb = fb * fb;
-           fb -= (Hb * (Lb * fb) + Sb * Lb + rb * fb - bb) * (1 / (3 * Hb * Lb + 2 * Sb * fb + rb)), fb = Math.min(1, Math.max(0, fb))
-         }
- ... (3 more removed lines; see GitHub link above)
+     var AP = RP(44662),
+       fP = RP(57666);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L30-L31` → after: `L11-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L11-L13) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L30-L31)

```diff
-       constructor(bb) {
-         this._radians = bb, this._radians < 0 && (this._radians += 2 * Math.PI)
+       constructor(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.maxDepth = RP, this.gIP = [], this._maxBlockCapacity = JP || 64, this._selectionContent = new AP.e(1024), this._creationFunc = PP
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L33-L34` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L15-L16) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L33-L34)

```diff
-       degrees() {
-         return 180 * this._radians / Math.PI
+       update(PP, JP, RP) {
+         fP.d._CreateBlocks(PP, JP, RP, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L36-L37` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L18-L21) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L36-L37)

```diff
-       radians() {
-         return this._radians
+       JGP(PP) {
+         for (let JP = 0; JP < this.blocks.length; JP++) {
+           this.blocks[JP].addEntry(PP)
+         }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L39-L42` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L23-L26) · [Before (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L39-L42)

```diff
-       static BetweenTwoPoints(bb, Lb) {
-         const Qb = Lb.subtract(bb),
-           Yb = Math.atan2(Qb.y, Qb.x);
-         return new rb(Yb)
+       GV(PP) {
+         for (let JP = 0; JP < this.blocks.length; JP++) {
+           this.blocks[JP].removeEntry(PP)
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L44-L51` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L28-L33) · [Before (L44-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L44-L51)

```diff
-       static BetweenTwoVectors(bb, Lb) {
-         let Qb = bb.lengthSquared() * Lb.lengthSquared();
-         if (0 === Qb) return new rb(Math.PI / 2);
-         Qb = Math.sqrt(Qb);
-         let Yb = bb.dot(Lb) / Qb;
-         Yb = (0, Vb.Clamp)(Yb, -1, 1);
-         const Hb = Math.acos(Yb);
-         return new rb(Hb)
+       select(PP, JP) {
+         this._selectionContent.reset();
+         for (let RP = 0; RP < this.blocks.length; RP++) {
+           this.blocks[RP].select(PP, this._selectionContent, JP)
+         }
+         return JP ? this._selectionContent.concat(this.gIP) : this._selectionContent.concatWithNoDuplicate(this.gIP), this._selectionContent
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L53-L54` → after: `L35-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L35-L40) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L53-L54)

```diff
-       static FromRadians(bb) {
-         return new rb(bb)
+       intersects(PP, JP, RP) {
+         this._selectionContent.reset();
+         for (let AP = 0; AP < this.blocks.length; AP++) {
+           this.blocks[AP].intersects(PP, JP, this._selectionContent, RP)
+         }
+         return RP ? this._selectionContent.concat(this.gIP) : this._selectionContent.concatWithNoDuplicate(this.gIP), this._selectionContent
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L56-L57` → after: `L42-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L42-L47) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L56-L57)

```diff
-       static FromDegrees(bb) {
-         return new rb(bb * Math.PI / 180)
+       intersectsRay(PP) {
+         this._selectionContent.reset();
+         for (let JP = 0; JP < this.blocks.length; JP++) {
+           this.blocks[JP].intersectsRay(PP, this._selectionContent)
+         }
+         return this._selectionContent.concatWithNoDuplicate(this.gIP), this._selectionContent
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L60-L72` → after: `L50-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L50-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L50-L54) · [Before (L60-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L60-L72)

```diff
-     class fb {
-       constructor(bb, Lb, Qb) {
-         this.startPoint = bb, this.midPoint = Lb, this.endPoint = Qb;
-         const Yb = Math.pow(Lb.x, 2) + Math.pow(Lb.y, 2),
-           Vb = (Math.pow(bb.x, 2) + Math.pow(bb.y, 2) - Yb) / 2,
-           Sb = (Yb - Math.pow(Qb.x, 2) - Math.pow(Qb.y, 2)) / 2,
-           fb = (bb.x - Lb.x) * (Lb.y - Qb.y) - (Lb.x - Qb.x) * (bb.y - Lb.y);
-         this.centerPoint = new Hb.i((Vb * (Lb.y - Qb.y) - Sb * (bb.y - Lb.y)) / fb, ((bb.x - Lb.x) * Sb - (Lb.x - Qb.x) * Vb) / fb), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = rb.BetweenTwoPoints(this.centerPoint, this.startPoint);
-         const mb = this.startAngle.degrees();
-         let Ab = rb.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
-           Fb = rb.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
-         Ab - mb > 180 && (Ab -= 360), Ab - mb < -180 && (Ab += 360), Fb - Ab > 180 && (Fb -= 360), Fb - Ab < -180 && (Fb += 360), this.orientation = Ab - mb < 0 ? 0 : 1, this.angle = rb.FromDegrees(0 === this.orientation ? mb - Fb : Fb - mb)
-       }
+     sP.CreationFuncForMeshes = (PP, JP) => {
+       const RP = PP.yE();
+       !PP.isBlocked && RP.boundingBox.intersectsMinMax(JP.RIP, JP.JIP) && JP.entries.push(PP)
+     }, sP.CreationFuncForSubMeshes = (PP, JP) => {
+       PP.yE().boundingBox.intersectsMinMax(JP.RIP, JP.JIP) && JP.entries.push(PP)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L75-L99` → after: `L64-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L64-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L64-L74) · [Before (L75-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L75-L99)

```diff
-       constructor(bb, Lb) {
-         this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new Hb.i(bb, Lb))
-       }
-       addLineTo(bb, Lb) {
-         if (this.closed) return this;
-         const Qb = new Hb.i(bb, Lb),
-           Yb = this._points[this._points.length - 1];
-         return this._points.push(Qb), this._length += Qb.subtract(Yb).length(), this
-       }
-       addArcTo(bb, Lb, Qb, Yb) {
-         let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
-         if (this.closed) return this;
-         const Sb = this._points[this._points.length - 1],
-           rb = new Hb.i(bb, Lb),
-           mb = new Hb.i(Qb, Yb),
-           Ab = new fb(Sb, rb, mb);
- ... (9 more removed lines; see GitHub link above)
+       constructor(PP, JP, RP, AP, fP, sP) {
+         this.entries = [], this.yIP = new Array, this._capacity = RP, this._depth = AP, this._maxDepth = fP, this._creationFunc = sP, this._minPoint = PP, this._maxPoint = JP, this.yIP.push(PP.clone()), this.yIP.push(JP.clone()), this.yIP.push(PP.clone()), this.yIP[2].x = JP.x, t … [truncated]
+       }
+       get capacity() {
+         return this._capacity
+       }
+       get RIP() {
+         return this._minPoint
+       }
+       get JIP() {
+         return this._maxPoint
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L101-L110` → after: `L76-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L76-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L76-L87) · [Before (L101-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L101-L110)

```diff
-       addQuadraticCurveTo(bb, Lb, Qb, Yb) {
-         let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
-         if (this.closed) return this;
-         const Hb = (bb, Lb, Qb, Yb) => (1 - bb) * (1 - bb) * Lb + 2 * bb * (1 - bb) * Qb + bb * bb * Yb,
-           Sb = this._points[this._points.length - 1];
-         for (let rb = 0; rb <= Vb; rb++) {
-           const fb = rb / Vb,
-             mb = Hb(fb, Sb.x, bb, Qb),
-             Ab = Hb(fb, Sb.y, Lb, Yb);
-           this.addLineTo(mb, Ab)
+       addEntry(PP) {
+         if (this.blocks)
+           for (let JP = 0; JP < this.blocks.length; JP++) {
+             this.blocks[JP].addEntry(PP)
+           } else this._creationFunc(PP, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
+       }
+       removeEntry(PP) {
+         if (this.blocks) {
+           for (let JP = 0; JP < this.blocks.length; JP++) {
+             this.blocks[JP].removeEntry(PP)
+           }
+           return
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L112` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L89-L90) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L112)

```diff
-         return this
+         const JP = this.entries.indexOf(PP);
+         JP > -1 && this.entries.splice(JP, 1)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L114-L123` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L92-L95) · [Before (L114-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L114-L123)

```diff
-       addBezierCurveTo(bb, Lb, Qb, Yb, Vb, Hb) {
-         let Sb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
-         if (this.closed) return this;
-         const rb = (bb, Lb, Qb, Yb, Vb) => (1 - bb) * (1 - bb) * (1 - bb) * Lb + 3 * bb * (1 - bb) * (1 - bb) * Qb + 3 * bb * bb * (1 - bb) * Yb + bb * bb * bb * Vb,
-           fb = this._points[this._points.length - 1];
-         for (let mb = 0; mb <= Sb; mb++) {
-           const Ab = mb / Sb,
-             Fb = rb(Ab, fb.x, bb, Qb, Vb),
-             wb = rb(Ab, fb.y, Lb, Yb, Hb);
-           this.addLineTo(Fb, wb)
+       addEntries(PP) {
+         for (let JP = 0; JP < PP.length; JP++) {
+           const RP = PP[JP];
+           this.addEntry(RP)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L127-L142` → after: `L98-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L98-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L98-L102) · [Before (L127-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L127-L142)

```diff
-       isPointInside(bb) {
-         let Lb = !1;
-         const Qb = this._points.length;
-         for (let Yb = Qb - 1, Vb = 0; Vb < Qb; Yb = Vb++) {
-           let Qb = this._points[Yb],
-             Hb = this._points[Vb],
-             Sb = Hb.x - Qb.x,
-             rb = Hb.y - Qb.y;
-           if (Math.abs(rb) > Number.EPSILON) {
-             if (rb < 0 && (Qb = this._points[Vb], Sb = -Sb, Hb = this._points[Yb], rb = -rb), bb.y < Qb.y || bb.y > Hb.y) continue;
-             if (bb.y === Qb.y && bb.x === Qb.x) return !0;
-             {
-               const Yb = rb * (bb.x - Qb.x) - Sb * (bb.y - Qb.y);
-               if (0 === Yb) return !0;
-               if (Yb < 0) continue;
-               Lb = !Lb
+       select(PP, JP, RP) {
+         if (fP.d.IsInFrustum(this.yIP, PP)) {
+           if (this.blocks) {
+             for (let AP = 0; AP < this.blocks.length; AP++) {
+               this.blocks[AP].select(PP, JP, RP)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L144-L146` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L104) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L144-L146)

```diff
-           } else {
-             if (bb.y !== Qb.y) continue;
-             if (Hb.x <= bb.x && bb.x <= Qb.x || Qb.x <= bb.x && bb.x <= Hb.x) return !0
+             return
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L151-L152` → after: `L109-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L109-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L109-L118) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L151-L152)

```diff
-       close() {
-         return this.closed = !0, this
+       intersects(PP, JP, RP, AP) {
+         if (fP.d.IntersectsSphere(this._minPoint, this._maxPoint, PP, JP)) {
+           if (this.blocks) {
+             for (let fP = 0; fP < this.blocks.length; fP++) {
+               this.blocks[fP].intersects(PP, JP, RP, AP)
+             }
+             return
+           }
+           AP ? RP.concat(this.entries) : RP.concatWithNoDuplicate(this.entries)
+         }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L154-L158` → after: `L120-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L120-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L120-L128) · [Before (L154-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L154-L158)

```diff
-       length() {
-         let bb = this._length;
-         if (this.closed) {
-           const Lb = this._points[this._points.length - 1];
-           bb += this._points[0].subtract(Lb).length()
+       intersectsRay(PP, JP) {
+         if (PP.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
+           if (this.blocks) {
+             for (let RP = 0; RP < this.blocks.length; RP++) {
+               this.blocks[RP].intersectsRay(PP, JP)
+             }
+             return
+           }
+           JP.concatWithNoDuplicate(this.entries)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L162-L166` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L131-L132) · [Before (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L162-L166)

```diff
-       area() {
-         const bb = this._points.length;
-         let Lb = 0;
-         for (let Qb = bb - 1, Yb = 0; Yb < bb; Qb = Yb++) Lb += this._points[Qb].x * this._points[Yb].y - this._points[Yb].x * this._points[Qb].y;
-         return .5 * Lb
+       createInnerBlocks() {
+         sP._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L168-L169` → after: `L134-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L134-L144) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L168-L169)

```diff
-       getPoints() {
-         return this._points
+       static _CreateBlocks(PP, JP, RP, fP, SP, GP, lP, wP) {
+         lP.blocks = new Array;
+         const IP = new AP.s((JP.x - PP.x) / 2, (JP.y - PP.y) / 2, (JP.z - PP.z) / 2);
+         for (let AP = 0; AP < 2; AP++)
+           for (let JP = 0; JP < 2; JP++)
+             for (let gP = 0; gP < 2; gP++) {
+               const jP = PP.add(IP.multiplyByFloats(AP, JP, gP)),
+                 vP = PP.add(IP.multiplyByFloats(AP + 1, JP + 1, gP + 1)),
+                 yP = new sP(jP, vP, fP, SP + 1, GP, wP);
+               yP.addEntries(RP), lP.blocks.push(yP)
+             }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L171-L183` → after: `L146-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L146-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L146-L167) · [Before (L171-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L171-L183)

```diff
-       getPointAtLengthPosition(bb) {
-         if (bb < 0 || bb > 1) return Hb.i.Zero();
-         const Lb = bb * this.length();
-         let Qb = 0;
-         for (let Yb = 0; Yb < this._points.length; Yb++) {
-           const bb = (Yb + 1) % this._points.length,
-             Vb = this._points[Yb],
-             Sb = this._points[bb].subtract(Vb),
-             rb = Sb.length() + Qb;
-           if (Lb >= Qb && Lb <= rb) {
-             const bb = Sb.normalize(),
-               Yb = Lb - Qb;
-             return new Hb.i(Vb.x + bb.x * Yb, Vb.y + bb.y * Yb)
+     }
+   },
+   57673: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => IP
+     });
+     var AP = RP(44646),
+       fP = RP(40968),
+       sP = RP(44991),
+       SP = RP(57609),
+       GP = RP(44713),
+       lP = RP(40988),
+       wP = RP(57662);
+     class IP {
+       constructor(PP) {
+         this.name = GP.d.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new SP.z(fP.s.Zero(), new fP.s(1, 1, 1)), (PP = PP || lP.b.LastCreatedScene) && (this.Rp = PP, this.Rp.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.Rp.getActiveSubMeshCandidat … [truncated]
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L185` → after: `L169-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L169-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L169-L186) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L185)

```diff
-           Qb = rb
+         })), this.Rp.onMeshImportedObservable.add((PP => {
+           const JP = this.Rp.selectionOctree;
+           void 0 !== JP && null !== JP && JP.JGP(PP)
+         }))
+       }
+       getActiveMeshCandidates() {
+         return this.Rp.aIP?.select(this.Rp.frustumPlanes) || this.Rp._getDefaultMeshCandidates()
+       }
+       getActiveSubMeshCandidates(PP) {
+         if (PP._submeshesOctree && PP.useOctreeForRenderingSelection) {
+           return PP._submeshesOctree.select(this.Rp.frustumPlanes)
+         }
+         return this.Rp._getDefaultSubMeshCandidates(PP)
+       }
+       getIntersectingSubMeshCandidates(PP, JP) {
+         if (PP._submeshesOctree && PP.useOctreeForPicking) {
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L187` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L188) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L187)

```diff
-         return Hb.i.Zero()
+         return this.Rp._getDefaultSubMeshCandidates(PP)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L189-L190` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L190-L195) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L189-L190)

```diff
-       static StartingAt(bb, Lb) {
-         return new mb(bb, Lb)
+       getCollidingSubMeshCandidates(PP, JP) {
+         if (PP._submeshesOctree && PP.useOctreeForCollisions) {
+           const RP = JP._velocityWorldLength + Math.max(JP._radius.x, JP._radius.y, JP._radius.z);
+           return PP._submeshesOctree.intersects(JP._basePointWorld, RP)
+         }
+         return this.Rp._getDefaultSubMeshCandidates(PP)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L194-L199` → after: `L248-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L248-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L248-L251) · [Before (L194-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L194-L199)

```diff
-       static CreateQuadraticBezier(bb, Lb, Qb, Yb) {
-         Yb = Yb > 2 ? Yb : 3;
-         const Vb = [],
-           Sb = (bb, Lb, Qb, Yb) => (1 - bb) * (1 - bb) * Lb + 2 * bb * (1 - bb) * Qb + bb * bb * Yb;
-         for (let rb = 0; rb <= Yb; rb++) Vb.push(new Hb.l(Sb(rb / Yb, bb.x, Lb.x, Qb.x), Sb(rb / Yb, bb.y, Lb.y, Qb.y), Sb(rb / Yb, bb.z, Lb.z, Qb.z)));
-         return new Ab(Vb)
+       constructor(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
+           fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : AP.e;
+         this.origin = PP, this.direction = JP, this.length = RP, this.epsilon = fP
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L201-L206` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L253-L254) · [Before (L201-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L201-L206)

```diff
-       static CreateCubicBezier(bb, Lb, Qb, Yb, Vb) {
-         Vb = Vb > 3 ? Vb : 4;
-         const Sb = [],
-           rb = (bb, Lb, Qb, Yb, Vb) => (1 - bb) * (1 - bb) * (1 - bb) * Lb + 3 * bb * (1 - bb) * (1 - bb) * Qb + 3 * bb * bb * (1 - bb) * Yb + bb * bb * bb * Vb;
-         for (let fb = 0; fb <= Vb; fb++) Sb.push(new Hb.l(rb(fb / Vb, bb.x, Lb.x, Qb.x, Yb.x), rb(fb / Vb, bb.y, Lb.y, Qb.y, Yb.y), rb(fb / Vb, bb.z, Lb.z, Qb.z, Yb.z)));
-         return new Ab(Sb)
+       clone() {
+         return new gP(this.origin.clone(), this.direction.clone(), this.length)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L208-L212` → after: `L256-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L256-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L256-L271) · [Before (L208-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L208-L212)

```diff
-       static CreateHermiteSpline(bb, Lb, Qb, Yb, Vb) {
-         const Sb = [],
-           rb = 1 / Vb;
-         for (let fb = 0; fb <= Vb; fb++) Sb.push(Hb.l.Hermite(bb, Lb, Qb, Yb, fb * rb));
-         return new Ab(Sb)
+       intersectsBoxMinMax(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const AP = gP._TmpVector3[0].nAP(PP.x - RP, PP.y - RP, PP.z - RP),
+           fP = gP._TmpVector3[1].nAP(JP.x + RP, JP.y + RP, JP.z + RP);
+         let sP, SP, GP, lP, wP = 0,
+           IP = Number.MAX_VALUE;
+         if (Math.abs(this.direction.x) < 1e-7) {
+           if (this.origin.x < AP.x || this.origin.x > fP.x) return !1
+         } else if (sP = 1 / this.direction.x, SP = (AP.x - this.origin.x) * sP, GP = (fP.x - this.origin.x) * sP, GP === -1 / 0 && (GP = 1 / 0), SP > GP && (lP = SP, SP = GP, GP = lP), wP = Math.max(SP, wP), IP = Math.min(GP, IP), wP > IP) return !1;
+         if (Math.abs(this.direction.y) < 1e-7) {
+           if (this.origin.y < AP.y || this.origin.y > fP.y) return !1
+         } else if (sP = 1 / this.direction.y, SP = (AP.y - this.origin.y) * sP, GP = (fP.y - this.origin.y) * sP, GP === -1 / 0 && (GP = 1 / 0), SP > GP && (lP = SP, SP = GP, GP = lP), wP = Math.max(SP, wP), IP = Math.min(GP, IP), wP > IP) return !1;
+         if (Math.abs(this.direction.z) < 1e-7) {
+           if (this.origin.z < AP.z || this.origin.z > fP.z) return !1
+         } else if (sP = 1 / this.direction.z, SP = (AP.z - this.origin.z) * sP, GP = (fP.z - this.origin.z) * sP, GP === -1 / 0 && (GP = 1 / 0), SP > GP && (lP = SP, SP = GP, GP = lP), wP = Math.max(SP, wP), IP = Math.min(GP, IP), wP > IP) return !1;
+         return !0
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L214-L222` → after: `L273-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L273-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L273-L323) · [Before (L214-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L214-L222)

```diff
-       static CreateCatmullRomSpline(bb, Lb, Qb) {
-         const Yb = [],
-           Vb = 1 / Lb;
-         let Sb = 0;
-         if (Qb) {
-           const Qb = bb.length;
-           for (let rb = 0; rb < Qb; rb++) {
-             Sb = 0;
-             for (let fb = 0; fb < Lb; fb++) Yb.push(Hb.l.CatmullRom(bb[rb % Qb], bb[(rb + 1) % Qb], bb[(rb + 2) % Qb], bb[(rb + 3) % Qb], Sb)), Sb += Vb
+       intersectsBox(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this.intersectsBoxMinMax(PP.minimum, PP.maximum, JP)
+       }
+       intersectsSphere(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const RP = PP.center.x - this.origin.x,
+           AP = PP.center.y - this.origin.y,
+           fP = PP.center.z - this.origin.z,
+           sP = RP * RP + AP * AP + fP * fP,
+           SP = PP.radius + JP,
+           GP = SP * SP;
+         if (sP <= GP) return !0;
+         const lP = RP * this.direction.x + AP * this.direction.y + fP * this.direction.z;
+         if (lP < 0) return !1;
+         return sP - lP * lP <= GP
+ ... (35 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L224-L231` → after: `L325-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L325-L327) · [Before (L224-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L224-L231)

```diff
-           Yb.push(Yb[0])
-         } else {
-           const Qb = [];
-           Qb.push(bb[0].clone()), Qb.push(...bb), Qb.push(bb[bb.length - 1].clone());
-           let rb = 0;
-           for (; rb < Qb.length - 3; rb++) {
-             Sb = 0;
-             for (let bb = 0; bb < Lb; bb++) Yb.push(Hb.l.CatmullRom(Qb[rb], Qb[rb + 1], Qb[rb + 2], Qb[rb + 3], Sb)), Sb += Vb
+           case "x": {
+             const PP = (this.origin.x - JP) / this.direction.x;
+             return PP > 0 ? null : new fP.s(JP, this.origin.y + this.direction.y * -PP, this.origin.z + this.direction.z * -PP)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L233` → after: `L329-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L329-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L329-L334) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L233)

```diff
-           rb--, Yb.push(Hb.l.CatmullRom(Qb[rb], Qb[rb + 1], Qb[rb + 2], Qb[rb + 3], Sb))
+           case "z": {
+             const PP = (this.origin.z - JP) / this.direction.z;
+             return PP > 0 ? null : new fP.s(this.origin.x + this.direction.x * -PP, this.origin.y + this.direction.y * -PP, JP)
+           }
+           default:
+             return null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L237-L239` → after: `L337-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L337-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L337-L339) · [Before (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L237-L239)

```diff
-       static ArcThru3Points(bb, Lb, Qb) {
-         let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
-           Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+       CIP(PP, JP, RP) {
+         let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           sP = arguments.length > 4 ? arguments[4] : void 0,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L241-L269` → after: `L341-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L341-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L341-L348) · [Before (L241-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L241-L269)

```diff
-         const rb = [],
-           fb = Lb.subtract(bb),
-           mb = Qb.subtract(Lb),
-           Fb = bb.subtract(Qb),
-           wb = Hb.l.Cross(fb, mb),
-           Xb = wb.length();
-         if (Xb < Math.pow(10, -8)) return new Ab(rb);
-         const Gb = fb.lengthSquared(),
-           Tb = mb.lengthSquared(),
-           kb = Fb.lengthSquared(),
-           ib = wb.lengthSquared(),
-           ab = .5 * fb.length() * mb.length() * Fb.length() / Xb,
-           lb = -.5 * Tb * Hb.l.Dot(fb, Fb) / ib,
-           Nb = -.5 * kb * Hb.l.Dot(fb, mb) / ib,
-           sb = -.5 * Gb * Hb.l.Dot(mb, Fb) / ib,
-           xb = bb.scale(lb).add(Lb.scale(Nb)).add(Qb.scale(sb)),
- ... (13 more removed lines; see GitHub link above)
+         const GP = fP.m.Matrix[0];
+         return PP.getWorldMatrix().invertToRef(GP), this._tmpRay ? gP.TransformToRef(this, GP, this._tmpRay) : this._tmpRay = gP.Transform(this, GP), PP.intersects(this._tmpRay, JP, RP, AP, sP, SP)
+       }
+       intersectsMeshes(PP, JP, RP) {
+         RP ? RP.length = 0 : RP = [];
+         for (let AP = 0; AP < PP.length; AP++) {
+           const fP = this.CIP(PP[AP], JP);
+           fP.hit && RP.push(fP)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L271` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L350) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L271)

```diff
-         return new Ab(rb)
+         return RP.sort(this._comparePickingInfo), RP
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L273-L274` → after: `L352-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L352-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L352-L379) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L273-L274)

```diff
-       constructor(bb) {
-         this._length = 0, this._points = bb, this._length = this._computeLength(bb)
+       _comparePickingInfo(PP, JP) {
+         return PP.distance < JP.distance ? -1 : PP.distance > JP.distance ? 1 : 0
+       }
+       intersectionSegment(PP, JP, RP) {
+         const AP = this.origin,
+           sP = fP.m.Cy[0],
+           SP = fP.m.Cy[1],
+           GP = fP.m.Cy[2],
+           lP = fP.m.Cy[3];
+         JP.subtractToRef(PP, sP), this.direction.scaleToRef(gP._Rayl, GP), AP.addToRef(GP, SP), PP.subtractToRef(AP, lP);
+         const wP = fP.s.Dot(sP, sP),
+           IP = fP.s.Dot(sP, GP),
+           jP = fP.s.Dot(GP, GP),
+           vP = fP.s.Dot(sP, lP),
+           yP = fP.s.Dot(GP, lP),
+           zP = wP * jP - IP * IP;
+ ... (12 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L276-L277` → after: `L381-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L381-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L381-L387) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L276-L277)

```diff
-       getPoints() {
-         return this._points
+       update(PP, JP, RP, AP, sP, SP, GP) {
+         if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
+           gP._RayDistant || (gP._RayDistant = gP.Zero()), gP._RayDistant.unprojectRayToRef(PP, JP, RP, AP, fP.d.IdentityReadOnly, SP, GP);
+           const lP = fP.m.Matrix[0];
+           sP.invertToRef(lP), gP.TransformToRef(gP._RayDistant, lP, this)
+         } else this.unprojectRayToRef(PP, JP, RP, AP, sP, SP, GP);
+         return this
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L279-L280` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L389-L390) · [Before (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L279-L280)

```diff
-       length() {
-         return this._length
+       static Zero() {
+         return new gP(fP.s.Zero(), fP.s.Zero())
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L282-L287` → after: `L392-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L392-L393) · [Before (L282-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L282-L287)

```diff
-       continue (bb) {
-         const Lb = this._points[this._points.length - 1],
-           Qb = this._points.slice(),
-           Yb = bb.getPoints();
-         for (let Vb = 1; Vb < Yb.length; Vb++) Qb.push(Yb[Vb].subtract(Yb[0]).add(Lb));
-         return new Ab(Qb)
+       static CreateNew(PP, JP, RP, AP, fP, sP, SP) {
+         return gP.Zero().update(PP, JP, RP, AP, fP, sP, SP)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L289-L291` → after: `L395-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L395-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L395-L418) · [Before (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L289-L291)

```diff
-       _computeLength(bb) {
-         let Lb = 0;
-         for (let Qb = 1; Qb < bb.length; Qb++) Lb += bb[Qb].subtract(bb[Qb - 1]).length();
+       static CreateNewFromTo(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fP.d.IdentityReadOnly;
+         const AP = new gP(new fP.s(0, 0, 0), new fP.s(0, 0, 0));
+         return gP.CreateFromToToRef(PP, JP, AP, RP)
+       }
+       static CreateFromToToRef(PP, JP, RP) {
+         let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fP.d.IdentityReadOnly;
+         RP.origin.Wk(PP);
+         const sP = JP.subtractToRef(PP, RP.direction),
+           SP = Math.sqrt(sP.x * sP.x + sP.y * sP.y + sP.z * sP.z);
+         return RP.length = SP, RP.direction.normalize(), gP.TransformToRef(RP, AP, RP)
+       }
+       static Transform(PP, JP) {
+         const RP = new gP(new fP.s(0, 0, 0), new fP.s(0, 0, 0));
+         return gP.TransformToRef(PP, JP, RP), RP
+       }
+ ... (8 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L296` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L673) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L296)

```diff
-   42357: (bb, Lb, Qb) => {
+   57617: (PP, JP, RP) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L300-L303` → after: `L677-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L677-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L677-L913) · [Before (L300-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L300-L303)

```diff
-     var Yb = Qb(42366);
-     const Vb = (bb, Lb, Qb) => bb ? bb.getClassName && "Mesh" === bb.getClassName() ? null : !bb.getClassName || "SubMesh" !== bb.getClassName() && "PhysicsBody" !== bb.getClassName() ? bb.clone ? bb.clone() : Array.isArray(bb) ? bb.slice() : Qb && "object" === typeof bb ? {
-       ...bb
-     } : null : bb.clone(Lb) : null;
+     var AP = RP(44547),
+       fP = RP(44553),
+       sP = RP(40968),
+       SP = RP(44813),
+       GP = RP(57625),
+       lP = RP(44769),
+       wP = RP(41014);
+     let IP = (() => {
+         var PP;
+         let JP, RP, lP, wP, IP, gP, jP, vP, yP = GP.d,
+           zP = [],
+           pP = [],
+           xP = [],
+           LP = [],
+           HP = [],
+           ZP = [],
+ ... (221 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L305-L318` → after: `L915-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L915-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L915-L938) · [Before (L305-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L305-L318)

```diff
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
-           if ("_" === mb[0] && (!Hb || -1 === Hb.indexOf(mb))) continue;
-           if (mb.endsWith("Observable")) continue;
-           if (Qb && -1 !== Qb.indexOf(mb)) continue;
+       constructor(PP, JP, RP) {
+         this.gradient = PP, this.color1 = JP, this.color2 = RP
+       }
+       getColorToRef(PP) {
+         this.color2 ? AP.g.LerpToRef(this.color1, this.color2, Math.random(), PP) : PP.Wk(this.color1)
+       }
+     }
+     class sP {
+       constructor(PP, JP) {
+         this.gradient = PP, this.color = JP
+       }
+     }
+     class SP {
+       constructor(PP, JP, RP) {
+         this.gradient = PP, this.factor1 = JP, this.factor2 = RP
+       }
+ ... (8 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L320-L333` → after: `L940-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L940-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L940-L942) · [Before (L320-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L320-L333)

```diff
-             Ab = typeof rb;
-           if ("function" !== Ab) try {
-             if ("object" === Ab)
-               if (rb instanceof Uint8Array) Lb[mb] = Uint8Array.from(rb);
-               else if (rb instanceof Array) {
-               if (Lb[mb] = [], rb.length > 0)
-                 if ("object" == typeof rb[0])
-                   for (let bb = 0; bb < rb.length; bb++) {
-                     const Qb = Vb(rb[bb], Lb, Sb); - 1 === Lb[mb].indexOf(Qb) && Lb[mb].push(Qb)
-                   } else Lb[mb] = rb.slice(0)
-             } else Lb[mb] = Vb(rb, Lb, Sb);
-             else Lb[mb] = rb
-           } catch (fb) {
-             Yb.d.Warn(fb.message)
+             sP = JP[fP + 1];
+           if (PP >= AP.gradient && PP <= sP.gradient) {
+             return void RP(AP, sP, (PP - AP.gradient) / (sP.gradient - AP.gradient))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L339` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L950) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L339)

```diff
-   42366: (bb, Lb, Qb) => {
+   42752: (PP, JP, RP) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L341` → after: `L952-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L952-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L952-L1003) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L341)

```diff
-       d: () => Yb
+       b: () => SP
+     });
+     var AP = RP(40968),
+       fP = RP(41003),
+       sP = RP(42694);
+     class SP {
+       constructor() {
+         this.direction1 = new AP.s(0, 1, 0), this.direction2 = new AP.s(0, 1, 0), this.minEmitBox = new AP.s(-.5, -.5, -.5), this.maxEmitBox = new AP.s(.5, .5, .5)
+       }
+       startDirectionFunction(PP, JP, RP, sP) {
+         const SP = (0, fP.RandomRange)(this.direction1.x, this.direction2.x),
+           GP = (0, fP.RandomRange)(this.direction1.y, this.direction2.y),
+           lP = (0, fP.RandomRange)(this.direction1.z, this.direction2.z);
+         if (sP) return JP.x = SP, JP.y = GP, void(JP.z = lP);
+         AP.s.TransformNormalFromFloatsToRef(SP, GP, lP, PP, JP)
+       }
+ ... (36 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L344-L367` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L1009) · [Before (L344-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L344-L367)

```diff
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
-         Yb._LogCache = bb + Yb._LogCache, Yb.OnNewCacheEntry && Yb.OnNewCacheEntry(bb)
- ... (8 more removed lines; see GitHub link above)
+       constructor() {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L369-L408` → after: `L1011-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L1011-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/311.js#L1011-L4594) · [Before (L369-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/311.js#L369-L408)

```diff
-           Lb = arguments.length > 1 ? arguments[1] : void 0,
-           Qb = arguments.length > 2 ? arguments[2] : void 0;
-         const Vb = Array.isArray(Lb) ? Lb[0] : Lb;
-         if (void 0 !== Qb && !Yb._CheckLimit(Vb, Qb)) return;
-         const Hb = Yb._FormatMessage(Vb),
-           Sb = this._Levels[bb],
-           rb = Array.isArray(Lb) ? Lb.slice(1) : [];
-         Sb.logFunc && Sb.logFunc("BJS - " + Hb, ...rb);
-         const fb = `<div style='color:${Sb.color}'>${Hb}</div><br>`;
-         Yb._AddLogEntry(fb), Yb._GenerateLimitMessage(Vb, bb)
-       }
-       static get LogCache() {
-         return Yb._LogCache
-       }
-       static ClearLogCache() {
-         Yb._LogCache = "", Yb._LogLimitOutputs = {}, Yb.errorsCount = 0
- ... (24 more removed lines; see GitHub link above)
+           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.radius = PP, this.height = JP, this.radiusRange = RP, this.directionRandomizer = fP, this._tempVector = AP.s.Zero()
+       }
+       startDirectionFunction(PP, JP, RP, sP, SP) {
+         RP.position.subtractToRef(PP.getTranslation(), this._tempVector), this._tempVector.normalize(), AP.s.TransformNormalToRef(this._tempVector, SP, this._tempVector);
+         const GP = (0, fP.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
+         let lP = Math.atan2(this._tempVector.x, this._tempVector.z);
+         lP += (0, fP.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = GP, this._tempVector.x = Math.sin(lP), this._tempVector.z = Math.cos(lP), this._tempVector.normalize(), sP ? JP.Wk(this._tempVector) : AP.s.TransformNormalFromFloatsToRef … [truncated]
+       }
+       startPositionFunction(PP, JP, RP, sP) {
+         const SP = (0, fP.RandomRange)(-this.height / 2, this.height / 2),
+           GP = (0, fP.RandomRange)(0, 2 * Math.PI),
+           lP = (0, fP.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
+           wP = Math.sqrt(lP) * this.radius,
+ ... (3568 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L67` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L4) · [Before (L4-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L4-L67)

```diff
-   42485: (bb, Lb, Qb) => {
-     var Yb = {
-       "./cape_cow_cream.png": 30143,
-       "./cape_cow_normal.png": 30148,
-       "./cape_creator_level1.png": 30154,
-       "./cape_creator_level2.png": 30156,
-       "./cape_creator_level3.png": 30162,
-       "./cape_gift.png": 30169,
-       "./cape_none.png": 30171,
-       "./cape_pig.png": 30180,
-       "./cape_sheep.png": 30185,
-       "./cape_super.png": 30190,
-       "./cape_super_inverted.png": 30199,
-       "./cape_youtuber.png": 30202
-     };
- 
- ... (48 more removed lines; see GitHub link above)
+   45603: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L72-L224` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L10-L24) · [Before (L72-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L72-L224)

```diff
-     const Yb = 130,
-       Vb = {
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
- ... (137 more removed lines; see GitHub link above)
+     var AP, fP = RP(41003),
+       sP = RP(40968);
+     ! function(PP) {
+       PP[PP.CW = 0] = "CW", PP[PP.CCW = 1] = "CCW"
+     }(AP || (AP = {}));
+     class SP {
+       static Interpolate(PP, JP, RP, AP, fP) {
+         if (0 === PP) return 0;
+         const sP = 1 - 3 * AP + 3 * JP,
+           SP = 3 * AP - 6 * JP,
+           GP = 3 * JP;
+         let lP = PP;
+         for (let wP = 0; wP < 5; wP++) {
+           const JP = lP * lP;
+           lP -= (sP * (JP * lP) + SP * JP + GP * lP - PP) * (1 / (3 * sP * JP + 2 * SP * lP + GP)), lP = Math.min(1, Math.max(0, lP))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L227-L238` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L28) · [Before (L227-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L227-L238)

```diff
-   },
-   42837: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => rb,
-       e: () => mb,
-       h: () => fb,
-       l: () => Fb
-     });
-     var Yb = Qb(134),
-       Vb = Qb(2891),
-       Hb = Qb(42845);
-     const Sb = ["hat", "head"];
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L240-L249` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L30-L31) · [Before (L240-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L240-L249)

```diff
-       constructor() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
-         this.random = bb, this.pose = {
-           pos: [0, 0, 0],
-           yaw: 0,
-           mode: "flying",
-           seated: !1,
-           moving: !1,
-           clip: void 0
-         }, this.Xk = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
+       constructor(PP) {
+         this._radians = PP, this._radians < 0 && (this._radians += 2 * Math.PI)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L251-L284` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L33-L34) · [Before (L251-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L251-L284)

```diff
-       step(bb) {
-         var Lb;
-         const {
-           feet: Qb,
-           heading: Yb,
-           tuning: Vb
-         } = bb, Hb = Math.min(Math.max(bb.dt, 0), .1), {
-           pose: Sb,
-           Xk: rb,
-           target: mb
-         } = this;
-         if (this.started && Hb > 0) {
-           const bb = Math.hypot(Qb[0] - this.lastFeet[0], Qb[1] - this.lastFeet[1], Qb[2] - this.lastFeet[2]);
-           this.speed += (bb / Hb - this.speed) * Math.min(Hb / .15, 1)
-         }
-         this.lastFeet[0] = Qb[0], this.lastFeet[1] = Qb[1], this.lastFeet[2] = Qb[2];
- ... (18 more removed lines; see GitHub link above)
+       degrees() {
+         return 180 * this._radians / Math.PI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L286-L287` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L36-L37) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L286-L287)

```diff
-       reset() {
-         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
+       radians() {
+         return this._radians
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L289-L290` → after: `L39-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L39-L42) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L289-L290)

```diff
-       tricking(bb) {
-         return void 0 !== bb.trick && this.trickS < bb.trick.lengthS
+       static BetweenTwoPoints(PP, JP) {
+         const RP = JP.subtract(PP),
+           AP = Math.atan2(RP.y, RP.x);
+         return new GP(AP)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L292-L298` → after: `L44-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L44-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L44-L51) · [Before (L292-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L292-L298)

```diff
-       stepTrick(bb, Lb, Qb) {
-         var Yb;
-         this.trickS += Qb;
-         const {
-           trick: Vb
-         } = bb;
-         Vb && void 0 !== (null === (Yb = bb.clips) || void 0 === Yb ? void 0 : Yb.trick) && Lb && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Vb)), this.untilTrickS -= Qb, this.untilTrickS <= 0 && !this.tricking(bb) && (this.trickS = 0, this.untilTrickS = … [truncated]
+       static BetweenTwoVectors(PP, JP) {
+         let RP = PP.lengthSquared() * JP.lengthSquared();
+         if (0 === RP) return new GP(Math.PI / 2);
+         RP = Math.sqrt(RP);
+         let AP = PP.dot(JP) / RP;
+         AP = (0, fP.Clamp)(AP, -1, 1);
+         const sP = Math.acos(AP);
+         return new GP(sP)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L300-L305` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L53-L54) · [Before (L300-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L300-L305)

```diff
-       trickGap(bb) {
-         let {
-           minGapS: Lb,
-           maxGapS: Qb
-         } = bb;
-         return Lb + (Qb - Lb) * this.random()
+       static FromRadians(PP) {
+         return new GP(PP)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L307-L308` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L56-L57) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L307-L308)

```diff
-       QV(bb, Lb) {
-         return "perched" === bb ? this.perchLocked ? "perch" : "land" : this.tricking(Lb) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
+       static FromDegrees(PP) {
+         return new GP(PP * Math.PI / 180)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L311-L322` → after: `L60-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L60-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L60-L71) · [Before (L311-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L311-L322)

```diff
- 
-     function fb(bb, Lb) {
-       return bb.bobAmplitude * Math.sin(2 * Math.PI * bb.bobHz * Lb)
-     }
- 
-     function mb(bb, Lb) {
-       let Qb = Hb.g;
-       for (const rb of Sb) {
-         const Sb = bb[rb];
-         if (void 0 === Sb) continue;
-         const fb = (0, Yb.b)(Hb.d[rb], Sb);
-         void 0 !== fb && fb > Qb && !Ab((0, Yb.b)(Vb.e[rb], Sb), Lb) && (Qb = fb)
+     class lP {
+       constructor(PP, JP, RP) {
+         this.startPoint = PP, this.midPoint = JP, this.endPoint = RP;
+         const AP = Math.pow(JP.x, 2) + Math.pow(JP.y, 2),
+           fP = (Math.pow(PP.x, 2) + Math.pow(PP.y, 2) - AP) / 2,
+           SP = (AP - Math.pow(RP.x, 2) - Math.pow(RP.y, 2)) / 2,
+           lP = (PP.x - JP.x) * (JP.y - RP.y) - (JP.x - RP.x) * (PP.y - JP.y);
+         this.centerPoint = new sP.o((fP * (JP.y - RP.y) - SP * (PP.y - JP.y)) / lP, ((PP.x - JP.x) * SP - (JP.x - RP.x) * fP) / lP), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = GP.BetweenTwoPoints(this.centerPoint, this.startPoint);
+         const wP = this.startAngle.degrees();
+         let IP = GP.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
+           gP = GP.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
+         IP - wP > 180 && (IP -= 360), IP - wP < -180 && (IP += 360), gP - IP > 180 && (gP -= 360), gP - IP < -180 && (gP += 360), this.orientation = IP - wP < 0 ? 0 : 1, this.angle = GP.FromDegrees(0 === this.orientation ? wP - gP : gP - wP)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L326-L453` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L74-L76) · [Before (L326-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L326-L453)

```diff
- 
-     function Ab(bb, Lb) {
-       var Qb;
-       const Yb = null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.attachments) && void 0 !== Qb ? Qb : [];
-       return Yb.length > 0 && Yb.every((bb => {
-         var Qb, Yb;
-         return null !== (Qb = null === (Yb = bb.hideOnArmourPartsEquip) || void 0 === Yb ? void 0 : Yb.some(Lb)) && void 0 !== Qb && Qb
-       }))
-     }
- 
-     function Fb(bb, Lb, Qb, Yb, Vb) {
-       const [Hb, Sb, rb] = Qb;
-       bb[0] = Lb[0] + Hb * Vb + rb * Yb, bb[1] = Lb[1] + Sb, bb[2] = Lb[2] - Hb * Yb + rb * Vb
-     }
-   },
-   42545: (bb, Lb, Qb) => {
- ... (112 more removed lines; see GitHub link above)
+     class wP {
+       constructor(PP, JP) {
+         this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new sP.o(PP, JP))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L455-L659` → after: `L78-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L78-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L78-L97) · [Before (L455-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L455-L659)

```diff
-     }
- 
-     function sb() {
-       return Promise.all([Qb.e(322), Qb.e(323), Qb.e(320), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(332), Qb.e(348), Qb.e(331), Qb.e(325), Qb.e(326), Qb.e(310), Qb.e(0)]).then((() => Qb(57184)))
-     }
-     async function xb() {
-       return (await sb()).createSceneParticleSystem
-     }
-     async function zb() {
-       Promise.all([Qb.e(322), Qb.e(664)]).then((() => Qb(57264))).then((bb => {
-         bb.installImageBitmapTextureLoader()
-       })).catch((() => {}));
-       const [bb, Lb] = await Promise.all([sb(), Promise.all([Qb.e(322), Qb.e(323), Qb.e(320), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(332), Qb.e(348), Qb.e(331), Qb.e(325), Qb.e(326), Qb.e(310), Qb.e(0)]).then((() => Qb(57271))), Promise.all([Qb.e(322), Qb.e(3 … [truncated]
-       return (0, rb.d)(Lb.SkyMaterial), bb.default
-     }
- 
- ... (189 more removed lines; see GitHub link above)
+       addLineTo(PP, JP) {
+         if (this.closed) return this;
+         const RP = new sP.o(PP, JP),
+           AP = this._points[this._points.length - 1];
+         return this._points.push(RP), this._length += RP.subtract(AP).length(), this
+       }
+       addArcTo(PP, JP, RP, AP) {
+         let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
+         if (this.closed) return this;
+         const SP = this._points[this._points.length - 1],
+           GP = new sP.o(PP, JP),
+           wP = new sP.o(RP, AP),
+           IP = new lP(SP, GP, wP);
+         let gP = IP.angle.radians() / fP;
+         0 === IP.orientation && (gP *= -1);
+         let jP = IP.startAngle.radians() + gP;
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L661-L692` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L99-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L99-L110) · [Before (L661-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L661-L692)

```diff
-       },
-       wb = {
-         name: "Cape",
-         className: "CapeMaterialPlugin",
-         priority: 200,
-         defines: (bb, Lb) => ({
-           ...(0, Yb.d)("CAPE"),
-           BLOXD_CAPE_BONES: `${bb}`,
-           BLOXD_CAPE_MAX_Y: (0, Vb.zb)(Lb)
-         }),
-         getUniforms(bb) {
-           return (0, Hb.b)(function(bb) {
-             const Lb = [];
-             for (let Qb = 0; Qb < bb; Qb++) Lb.push({
-               name: `skele${Qb}`,
-               type: "highp vec3"
- ... (16 more removed lines; see GitHub link above)
+         return this
+       }
+       addQuadraticCurveTo(PP, JP, RP, AP) {
+         let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
+         if (this.closed) return this;
+         const sP = (PP, JP, RP, AP) => (1 - PP) * (1 - PP) * JP + 2 * PP * (1 - PP) * RP + PP * PP * AP,
+           SP = this._points[this._points.length - 1];
+         for (let GP = 0; GP <= fP; GP++) {
+           const lP = GP / fP,
+             wP = sP(lP, SP.x, PP, RP),
+             IP = sP(lP, SP.y, JP, AP);
+           this.addLineTo(wP, IP)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L694-L735` → after: `L112-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L112-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L112-L123) · [Before (L694-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L694-L735)

```diff
-       };
-     (0, Sb.n)(wb)
-   },
-   42371: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Ab,
-       f: () => Fb
-     });
-     var Yb = Qb(40758),
-       Vb = Qb(40848),
-       Hb = Qb(40765),
-       Sb = Qb(40775);
-     const rb = "bloxdTextLodBias",
-       fb = [{
-         name: rb,
-         type: "float"
- ... (26 more removed lines; see GitHub link above)
+         return this
+       }
+       addBezierCurveTo(PP, JP, RP, AP, fP, sP) {
+         let SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
+         if (this.closed) return this;
+         const GP = (PP, JP, RP, AP, fP) => (1 - PP) * (1 - PP) * (1 - PP) * JP + 3 * PP * (1 - PP) * (1 - PP) * RP + 3 * PP * PP * (1 - PP) * AP + PP * PP * PP * fP,
+           lP = this._points[this._points.length - 1];
+         for (let wP = 0; wP <= SP; wP++) {
+           const IP = wP / SP,
+             gP = GP(IP, lP.x, PP, RP, fP),
+             jP = GP(IP, lP.y, JP, AP, sP);
+           this.addLineTo(gP, jP)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L737-L872` → after: `L125-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L125-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L125-L146) · [Before (L737-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L737-L872)

```diff
-       };
-     (0, Sb.n)(Fb)
-   },
-   42411: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => mb,
-       d: () => rb,
-       h: () => fb
-     });
-     var Yb = Qb(40886),
-       Vb = Qb(40792);
-     const Hb = new Set;
-     let Sb = null;
- 
-     function rb(bb) {
-       Sb = bb
- ... (120 more removed lines; see GitHub link above)
+         return this
+       }
+       isPointInside(PP) {
+         let JP = !1;
+         const RP = this._points.length;
+         for (let AP = RP - 1, fP = 0; fP < RP; AP = fP++) {
+           let RP = this._points[AP],
+             sP = this._points[fP],
+             SP = sP.x - RP.x,
+             GP = sP.y - RP.y;
+           if (Math.abs(GP) > Number.EPSILON) {
+             if (GP < 0 && (RP = this._points[fP], SP = -SP, sP = this._points[AP], GP = -GP), PP.y < RP.y || PP.y > sP.y) continue;
+             if (PP.y === RP.y && PP.x === RP.x) return !0;
+             {
+               const AP = GP * (PP.x - RP.x) - SP * (PP.y - RP.y);
+               if (0 === AP) return !0;
+ ... (6 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L875-L905` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L149) · [Before (L875-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L875-L905)

```diff
-         let rb;
-         return rb = "string" !== typeof bb && "str" in bb ? bb : {
-             str: bb
-           }, null !== (Qb = rb.style) && void 0 !== Qb && Qb.fontSize ? rb.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : rb.style ? rb.style.fontSize = `${Lb}px` : rb.style = {
-             fontSize: `${Lb}px`
-           },
-           function(bb) {
-             if ("object" !== typeof bb.str || !("translationKey" in bb.str)) return [bb];
-             const Lb = Vb.f.get().getCurrentLanguageCode(),
-               Qb = (0, Yb.t)(bb.str.params, gb.c.shown),
-               Hb = (0, Yb.z)(Lb, bb.str.translationKey, Qb);
-             if (Hb.every((bb => "string" === typeof bb))) return [bb];
-             return Hb.map((Lb => "string" === typeof Lb ? {
-               str: Lb,
-               style: bb.style
-             } : {
- ... (15 more removed lines; see GitHub link above)
+         return JP
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L907-L943` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L151-L152) · [Before (L907-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L907-L943)

```diff
-     }
- 
-     function Db(bb) {
-       return bb && void 0 !== bb.str
-     }
- 
-     function Ub(bb) {
-       return bb && "object" === typeof bb && "icon" in bb && !("mainRGB" in bb)
-     }
- 
-     function Zb(bb) {
-       return bb && "object" === typeof bb && "mainRGB" in bb
-     }
- 
-     function nb(bb) {
-       var Lb, Qb;
- ... (21 more removed lines; see GitHub link above)
+       close() {
+         return this.closed = !0, this
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L945-L957` → after: `L154-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L154-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L154-L160) · [Before (L945-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L945-L957)

```diff
-       return "entityName" in bb.str ? (0, Pb.g)(bb.str.entityName, gb.c.shown) : ""
-     }
- 
-     function bL(bb, Lb) {
-       if ((0, zb.I)(bb) || 0 === bb.length) return {
-         width: 0,
-         height: 0,
-         sizeCache: []
-       };
-       let Qb = 0;
-       for (const Sb of bb) {
-         const bb = FL(Sb);
-         Qb = Math.max(Qb, bb)
+       length() {
+         let PP = this._length;
+         if (this.closed) {
+           const JP = this._points[this._points.length - 1];
+           PP += this._points[0].subtract(JP).length()
+         }
+         return PP
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L959-L969` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L162-L166) · [Before (L959-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L959-L969)

```diff
-       const Yb = Qb + qb.VERTICAL_PADDING,
-         Vb = [];
-       let Hb = 0;
-       Hb += YL(void 0, bb[0]);
-       for (let Sb = 0; Sb < bb.length; Sb++) {
-         const Qb = bb[Sb],
-           Yb = {
-             x: Hb,
-             width: 0
-           };
-         Hb += LL(Qb, Lb), Hb += YL(Qb, bb[Sb + 1]), Yb.width = Hb - Yb.x, Vb.push(Yb)
+       area() {
+         const PP = this._points.length;
+         let JP = 0;
+         for (let RP = PP - 1, AP = 0; AP < PP; RP = AP++) JP += this._points[RP].x * this._points[AP].y - this._points[AP].x * this._points[RP].y;
+         return .5 * JP
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L971-L974` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L168-L169) · [Before (L971-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L971-L974)

```diff
-       return {
-         width: Hb,
-         height: Yb,
-         sizeCache: Vb
+       getPoints() {
+         return this._points
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L976-L1014` → after: `L171-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L171-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L171-L190) · [Before (L976-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L976-L1014)

```diff
-     }
- 
-     function LL(bb, Lb) {
-       if (Ub(bb)) return FL(bb);
-       if (Zb(bb)) return bb.icon === Sb.m ? rb.d + qb.HORIZONTAL_PADDING : function(bb) {
-         const Lb = vb(bb);
-         if (!Lb) return cb;
-         const [Qb, Yb] = Lb.icon;
-         return cb * (Qb / Yb)
-       }(bb.icon) + qb.HORIZONTAL_PADDING;
-       const Qb = nb(bb);
-       return function(bb, Lb, Qb) {
-         return Qb.font = Lb, Qb.measureText(bb).width
-       }(db(bb), Qb, Lb)
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+       getPointAtLengthPosition(PP) {
+         if (PP < 0 || PP > 1) return sP.o.Zero();
+         const JP = PP * this.length();
+         let RP = 0;
+         for (let AP = 0; AP < this._points.length; AP++) {
+           const PP = (AP + 1) % this._points.length,
+             fP = this._points[AP],
+             SP = this._points[PP].subtract(fP),
+             GP = SP.length() + RP;
+           if (JP >= RP && JP <= GP) {
+             const PP = SP.normalize(),
+               AP = JP - RP;
+             return new sP.o(fP.x + PP.x * AP, fP.y + PP.y * AP)
+           }
+           RP = GP
+         }
+ ... (4 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1017-L1095` → after: `L193-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L193-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L193-L222) · [Before (L1017-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L1017-L1095)

```diff
- 
-     function fL(bb, Lb, Qb, Yb, Vb, fb) {
-       var Xb;
-       let Gb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : SL;
-       if (Ub(bb)) {
-         const Yb = FL(bb);
-         return function(bb, Lb, Qb, Yb, Vb) {
-           var Sb;
-           let rb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : SL;
-           const fb = (0, wb.h)(Vb);
-           Qb += qb.VERTICAL_PADDING / 2;
-           const Xb = rb(),
-             Gb = (0, Mb.k)(bb.icon),
-             Tb = (0, Bb.e)(bb.icon);
-           if (Tb) {
-             var kb;
- ... (63 more removed lines; see GitHub link above)
+     class IP {
+       static CreateQuadraticBezier(PP, JP, RP, AP) {
+         AP = AP > 2 ? AP : 3;
+         const fP = [],
+           SP = (PP, JP, RP, AP) => (1 - PP) * (1 - PP) * JP + 2 * PP * (1 - PP) * RP + PP * PP * AP;
+         for (let GP = 0; GP <= AP; GP++) fP.push(new sP.s(SP(GP / AP, PP.x, JP.x, RP.x), SP(GP / AP, PP.y, JP.y, RP.y), SP(GP / AP, PP.z, JP.z, RP.z)));
+         return new IP(fP)
+       }
+       static CreateCubicBezier(PP, JP, RP, AP, fP) {
+         fP = fP > 3 ? fP : 4;
+         const SP = [],
+           GP = (PP, JP, RP, AP, fP) => (1 - PP) * (1 - PP) * (1 - PP) * JP + 3 * PP * (1 - PP) * (1 - PP) * RP + 3 * PP * PP * (1 - PP) * AP + PP * PP * PP * fP;
+         for (let lP = 0; lP <= fP; lP++) SP.push(new sP.s(GP(lP / fP, PP.x, JP.x, RP.x, AP.x), GP(lP / fP, PP.y, JP.y, RP.y, AP.y), GP(lP / fP, PP.z, JP.z, RP.z, AP.z)));
+         return new IP(SP)
+       }
+       static CreateHermiteSpline(PP, JP, RP, AP, fP) {
+ ... (14 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1097-L1113` → after: `L224-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L224-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L224-L231) · [Before (L1097-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L1097-L1113)

```diff
-           if (!xb) return;
-           const zb = new Image;
-           Gb && (zb.crossOrigin = "anonymous");
-           if (zb.src = xb, sb) return void(zb.onload = () => {
-             const Lb = function(bb, Lb) {
-               let [Qb, Yb, Vb] = Lb;
-               const Hb = document.createElement("canvas");
-               Hb.width = bb.naturalWidth, Hb.height = bb.naturalHeight;
-               const Sb = Hb.getContext("2d", {
-                 willReadFrequently: !0
-               });
-               return Sb.drawImage(bb, 0, 0), Sb.globalCompositeOperation = "multiply", Sb.fillStyle = `rgb(${Qb}, ${Yb}, ${Vb})`, Sb.fillRect(0, 0, Hb.width, Hb.height), Sb.globalCompositeOperation = "destination-in", Sb.drawImage(bb, 0, 0), Hb
-             }(zb, sb);
-             Cb[bb.icon] = Lb, ib(Lb), (0, Nb.i)(Vb)
-           });
-           tb[bb.icon] = zb, zb.onload = () => {
- ... (1 more removed lines; see GitHub link above)
+           AP.push(AP[0])
+         } else {
+           const RP = [];
+           RP.push(PP[0].clone()), RP.push(...PP), RP.push(PP[PP.length - 1].clone());
+           let GP = 0;
+           for (; GP < RP.length - 3; GP++) {
+             SP = 0;
+             for (let PP = 0; PP < JP; PP++) AP.push(sP.s.CatmullRom(RP[GP], RP[GP + 1], RP[GP + 2], RP[GP + 3], SP)), SP += fP
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1115` → after: `L233-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L233-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L233-L235) · [Before (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L1115)

```diff
-         }(bb, Lb, Qb, Yb, Vb, Gb), Yb
+           GP--, AP.push(sP.s.CatmullRom(RP[GP], RP[GP + 1], RP[GP + 2], RP[GP + 3], SP))
+         }
+         return new IP(AP)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1117-L1140` → after: `L237-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L237-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L237-L271) · [Before (L1117-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L1117-L1140)

```diff
-       const Tb = (0, wb.h)(Vb);
-       if (Zb(bb)) {
-         const Vb = null !== fb && void 0 !== fb ? fb : LL(bb, Tb);
-         return function(bb, Lb, Qb, Yb, Vb, Hb) {
-           var fb, mb;
-           if (bb.icon === Sb.m) {
-             const bb = Hb;
-             return void(0, rb.f)(bb, Lb, Qb, Yb, Vb, ((Lb, Qb, Yb, Vb, Hb, Sb) => {
-               Eb(bb, Lb, Qb, Yb, Vb, Hb, Sb, qb.TEXT_SHADOW_WIDTH)
-             }))
-           }
-           Hb.fillStyle = bb.mainRGB, Hb.fillRect(Lb, Qb, Yb, Vb);
-           const Ab = vb(bb.icon);
-           if (!Ab) return;
-           const Fb = (null === (fb = bb.nameTag) || void 0 === fb ? void 0 : fb.iconRGB) || "white",
-             wb = (null === (mb = bb.nameTag) || void 0 === mb ? void 0 : mb.iconShadowRGB) || "black",
- ... (8 more removed lines; see GitHub link above)
+       static ArcThru3Points(PP, JP, RP) {
+         let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
+           fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           SP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         const GP = [],
+           lP = JP.subtract(PP),
+           wP = RP.subtract(JP),
+           gP = PP.subtract(RP),
+           jP = sP.s.Cross(lP, wP),
+           vP = jP.length();
+         if (vP < Math.pow(10, -8)) return new IP(GP);
+         const yP = lP.lengthSquared(),
+           zP = wP.lengthSquared(),
+           pP = gP.lengthSquared(),
+           xP = jP.lengthSquared(),
+           LP = .5 * lP.length() * wP.length() * gP.length() / vP,
+ ... (19 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1142-L1167` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L273-L274) · [Before (L1142-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L1142-L1167)

```diff
-       const kb = db(bb);
-       if (0 === kb.length) return 0;
-       const ib = nb(bb);
-       Tb.font = ib;
-       const ab = null !== fb && void 0 !== fb ? fb : LL(bb, Tb),
-         lb = Db(bb) && null !== (Xb = (0, Hb.fc)(bb.style)) && void 0 !== Xb ? Xb : "white";
-       let sb = Qb + Yb;
-       return sb -= qb.VERTICAL_PADDING, sb += Db(bb) ? 5 : 0,
-         function(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
-           let rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : qb.TEXT_SHADOW_WIDTH;
-           for (const fb of [-1, 1])
-             for (const Vb of [-1, 1]) mL(Sb, bb, Lb + rb * fb, Qb + rb * Vb, Yb, Hb);
-           mL(Sb, bb, Lb, Qb, Yb, Vb)
-         }(kb, Lb, sb, ib, lb, "black", Tb), ab
-     }
- 
- ... (10 more removed lines; see GitHub link above)
+       constructor(PP) {
+         this._length = 0, this._points = PP, this._length = this._computeLength(PP)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1169-L1219` → after: `L276-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L276-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L276-L292) · [Before (L1169-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L1169-L1219)

```diff
-       return qb.DEFAULT_FONT_SIZE
-     }
- 
-     function wL(bb, Lb, Qb) {
-       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-         Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       const Sb = bb.eF.N_(),
-         rb = (0, Nb.f)(bb, `${Qb}Tex`, Yb, Vb, {
-           mipped: Xb.k.nearestLinearMipLinear,
-           unmipped: Xb.k.nearestLinearMipNearest
-         }),
-         fb = (0, Gb.r)(bb.eF, Qb, (0, Tb.j)({
-           width: 1,
-           height: 1
-         }));
- ... (35 more removed lines; see GitHub link above)
+       getPoints() {
+         return this._points
+       }
+       length() {
+         return this._length
+       }
+       continue (PP) {
+         const JP = this._points[this._points.length - 1],
+           RP = this._points.slice(),
+           AP = PP.getPoints();
+         for (let fP = 1; fP < AP.length; fP++) RP.push(AP[fP].subtract(AP[0]).add(JP));
+         return new IP(RP)
+       }
+       _computeLength(PP) {
+         let JP = 0;
+         for (let RP = 1; RP < PP.length; RP++) JP += PP[RP].subtract(PP[RP - 1]).length();
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1230` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L296) · [Before (L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L1230)

```diff
-   42369: (bb, Lb, Qb) => {
+   42694: (PP, JP, RP) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1232-L1235` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L298) · [Before (L1232-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L1232-L1235)

```diff
-       d: () => mb,
-       f: () => Sb,
-       h: () => fb,
-       i: () => rb
+       b: () => sP
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1237-L1266` → after: `L300-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L300-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L300-L335) · [Before (L1237-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L1237-L1266)

```diff
-     var Yb = Qb(40822),
-       Vb = Qb(40792),
-       Hb = Qb(42371);
- 
-     function Sb(bb, Lb, Qb, Vb, Hb) {
-       const Sb = function(bb) {
-           return !bb.eF.engine.needPOTTextures
-         }(bb),
-         rb = Sb ? Hb.mipped : Hb.unmipped;
-       return (0, Yb.k)(bb.eF.N_(), Lb, {
-         width: Qb,
-         height: Vb,
-         mipmaps: Sb,
-         samplingMode: rb,
-         hasAlpha: !0
-       })
- ... (14 more removed lines; see GitHub link above)
+     var AP = RP(42702);
+     const fP = (PP, JP, RP) => PP ? PP.getClassName && "Mesh" === PP.getClassName() ? null : !PP.getClassName || "SubMesh" !== PP.getClassName() && "PhysicsBody" !== PP.getClassName() ? PP.clone ? PP.clone() : Array.isArray(PP) ? PP.slice() : RP && "object" === typeof PP ? {
+       ...PP
+     } : null : PP.clone(JP) : null;
+     class sP {
+       static DeepCopy(PP, JP, RP, sP) {
+         let SP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const GP = function(PP) {
+           const JP = [];
+           do {
+             const RP = Object.getOwnPropertyNames(PP);
+             for (const PP of RP) - 1 === JP.indexOf(PP) && JP.push(PP)
+           } while (PP = Object.getPrototypeOf(PP));
+           return JP
+         }(PP);
+         for (const wP of GP) {
+ ... (20 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1276-L1285` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L339) · [Before (L1276-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L1276-L1285)

```diff
-   42424: (bb, Lb, Qb) => {
-     function Yb(bb, Lb) {
-       return "object" === typeof bb && null !== bb ? Object.assign(bb, {
-         startStep: Lb
-       }) : bb
-     }
- 
-     function Vb(bb) {
-       return "object" === typeof bb && null !== bb && "startStep" in bb ? bb.startStep : null
-     }
+   42702: (PP, JP, RP) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1287-L1289` → after: `L341-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L341-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/312.js#L341-L408) · [Before (L1287-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/312.js#L1287-L1289)

```diff
-       c: () => Vb,
-       d: () => Yb
-     })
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
+         const RP = AP._LogLimitOutputs[PP];
+         if (!RP || !AP.MessageLimitReached) return;
+         const fP = this._Levels[JP];
+         RP.current === RP.limit && AP[fP.name](AP.MessageLimitReached.replace(/%LIMIT%/g, "" + RP.limit).replace(/%TYPE%/g, fP.name ?? ""))
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (77 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L36` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L18) · [Before (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L36)

```diff
-   43423: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       default: () => uQ
-     });
-     const Yb = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
-     var Vb = Qb(73),
-       Hb = Qb(3852),
-       Sb = Qb(1385),
-       rb = Qb.n(Sb),
-       fb = Qb(23),
-       mb = Qb(1744),
-       Ab = Qb(40),
-       Fb = Qb(1477),
-       wb = Qb(39963),
-       Xb = Qb(1804),
-       Gb = Qb(30);
- ... (17 more removed lines; see GitHub link above)
+   42851: (PP, JP, RP) => {
+     var AP = {
+       "./cape_cow_cream.png": 30397,
+       "./cape_cow_normal.png": 30401,
+       "./cape_creator_level1.png": 30408,
+       "./cape_creator_level2.png": 30415,
+       "./cape_creator_level3.png": 30424,
+       "./cape_gift.png": 30430,
+       "./cape_none.png": 30435,
+       "./cape_pig.png": 30442,
+       "./cape_sheep.png": 30451,
+       "./cape_super.png": 30459,
+       "./cape_super_inverted.png": 30464,
+       "./cape_youtuber.png": 30470
+     };
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L39-L40` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L21-L22) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L39-L40)

```diff
-       const Lb = 100 / 3;
-       return [bb % 3 * Lb, Math.floor(bb / 3) * Lb]
+       var JP = sP(PP);
+       return RP(JP)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L43-L159` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L25-L28) · [Before (L43-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L43-L159)

```diff
-     function Nb(bb, Lb, Qb) {
-       return function(bb, Lb, Qb, Yb, Vb) {
-         const Hb = Qb / 3,
-           Sb = bb => Math.min(2, Math.max(0, Math.floor(bb / Hb)));
-         return 3 * Sb(Vb - Lb) + 2 - Sb(Yb - bb)
-       }(bb.santaMarketMinX, bb.santaMarketMinZ, bb.santaMarketSize, Lb, Qb)
-     }
-     const sb = "secretSantaDistrictEntered",
-       xb = "data-here";
-     class zb {
-       constructor() {
-         this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
-       }
-       reset() {
-         this.here = -1, this.bannerAt = [], this.setBanner(null)
-       }
- ... (101 more removed lines; see GitHub link above)
+     function sP(PP) {
+       if (!RP.o(AP, PP)) {
+         var JP = new Error("Cannot find module '" + PP + "'");
+         throw JP.code = "MODULE_NOT_FOUND", JP
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L162-L181` → after: `L32-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L32-L38) · [Before (L162-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L162-L181)

```diff
-     class pb {
-       constructor(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this.at = bb, this.minSpanMs = Lb, this.element = null, this.animation = null
-       }
-       bind(bb, Lb, Qb) {
-         this.element = bb, this.run(Lb, Qb)
-       }
-       run(bb) {
-         var Lb;
-         let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
-         if (null === (Lb = this.animation) || void 0 === Lb || Lb.cancel(), this.animation = null, !this.element || null === bb) return;
-         const Yb = Math.max(1, Qb, this.minSpanMs),
-           Vb = Yb - Qb,
-           Hb = bb => Math.max(0, Math.min(1, bb / Yb));
-         this.animation = this.element.animate([this.at(Hb(Math.max(0, bb) + Vb)), this.at(Hb(Vb))], {
- ... (4 more removed lines; see GitHub link above)
+     fP.keys = function() {
+       return Object.keys(AP)
+     }, fP.resolve = sP, PP.exports = fP, fP.id = 42851
+   },
+   43232: (PP, JP, RP) => {
+     function AP(PP) {
+       return void 0 === PP ? void 0 : [PP[0], PP[1], PP[2]]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L184-L240` → after: `L41-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L41-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L41-L60) · [Before (L184-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L184-L240)

```diff
-     function Mb() {
-       return new pb((bb => ({
-         opacity: .5 + .5 * bb
-       })), 5e3)
-     }
-     class ob {
-       constructor() {
-         this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
-       }
-       press(bb, Lb, Qb) {
-         var Yb, Vb;
-         this.forgetOldRoundTrips(bb);
-         const Hb = bb - this.lastPressAt;
-         if (this.lastPressAt = bb, Hb < this.quietMs() || this.awaitingTimedOut(bb) || "idle" !== this.state || Qb || bb < this.cooldownUntil || null === Lb) return 0;
-         const Sb = Math.max(0, Lb.awaySpeed) * ((null !== (Yb = this.averageRoundTrip) && void 0 !== Yb ? Yb : 300) / 1e3);
-         return Lb.distance + Sb > 5 ? 0 : (this.state = "predicted", this.predictedAt = bb, 500 + (null !== (Vb = this.averageRoundTrip) && void 0 !== Vb ? Vb : 0))
- ... (41 more removed lines; see GitHub link above)
+     function fP(PP) {
+       const JP = PP.particles;
+       return {
+         opts: {
+           texture: JP.texture,
+           capacity: JP.capacity,
+           minLifeTime: JP.minLifeTime,
+           maxLifeTime: JP.maxLifeTime,
+           minSize: JP.minSize,
+           maxSize: JP.maxSize,
+           minEmitPower: JP.minEmitPower,
+           maxEmitPower: JP.maxEmitPower,
+           emitRate: JP.emitRate,
+           gravity: AP(JP.gravity),
+           dir1: AP(JP.dir1),
+           dir2: AP(JP.dir2),
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L243-L247` → after: `L63-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L63-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L63-L72) · [Before (L243-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L243-L247)

```diff
-     const jb = "secretSantaHudChanged",
-       Ib = "SecretSantaHudShown",
-       Eb = "SecretSantaMatchOrFinish",
-       Ob = "SecretSantaNaughtyLock",
-       Bb = ["Wrapping", "Naughty", "Cancelled"],
+     RP.d(JP, {
+       e: () => fP
+     })
+   },
+   43223: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => fP,
+       h: () => AP
+     });
+     const AP = 130,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L249-L283` → after: `L74-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L74-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L74-L224) · [Before (L249-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L249-L283)

```diff
-         shown: !1,
-         market: null,
-         hint: null,
-         status: null,
-         endsAt: 0,
-         naughtyEndsAt: 0,
-         treeLitAt: 0,
-         nextHintAt: 0,
-         pulse: 0,
-         bells: 0,
-         rush: !1,
-         rushBannerAt: 0
-       };
-     class tb {
-       constructor(bb) {
-         this.onWrapStart = bb, this.view = hb, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new pb((bb => ({
- ... (19 more removed lines; see GitHub link above)
+         hat: {
+           hat_0_0: 141,
+           hat_0_1: 141,
+           hat_0_2: 141,
+           hat_0_3: 141,
+           hat_0_4: 141,
+           hat_0_5: 141,
+           hat_0_6: 141,
+           hat_13_0: 148,
+           hat_13_1: 148,
+           hat_13_2: 148,
+           hat_13_3: 148,
+           hat_13_4: 148,
+           hat_13_5: 148,
+           hat_13_6: 148,
+           hat_14_0: 170,
+ ... (135 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L286-L363` → after: `L227-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L227-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L227-L252) · [Before (L286-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L286-L363)

```diff
-       getView() {
-         return this.view
-       }
-       receiveMarket(bb) {
-         this.district.reset(), this.tips.clear(), this.YF({
-           ...this.view,
-           market: bb,
-           bells: 0,
-           rush: !1,
-           rushBannerAt: 0
-         })
-       }
-       receiveBells(bb) {
-         bb !== this.view.bells && this.YF({
-           ...this.view,
-           bells: bb
- ... (62 more removed lines; see GitHub link above)
+   },
+   43220: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => GP,
+       g: () => wP,
+       h: () => lP,
+       i: () => gP
+     });
+     var AP = RP(151),
+       fP = RP(2951),
+       sP = RP(43223);
+     const SP = ["hat", "head"];
+     class GP {
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
+         this.random = PP, this.pose = {
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L365-L385` → after: `L254-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L254-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L254-L282) · [Before (L365-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L365-L385)

```diff
-           market: Qb,
-           hint: Yb
-         } = this.view;
-         if (!this.view.shown || !Qb || !Lb || !this.arrow || !this.map) return;
-         const [Vb, Hb] = ab(Qb, Lb[0], Lb[2]), Sb = Math.min(100, Math.max(0, Vb)), rb = Math.min(100, Math.max(0, Hb)), fb = Math.min(95, Math.max(5, Sb)), mb = Math.min(95, Math.max(5, rb)), Ab = Math.round(180 * function(bb) {
-           return bb - Tb.f
-         }(bb) / Math.PI), Fb = `${fb.toFixed(1)}% ${mb.toFixed(1)}% ${Ab}`;
-         Fb !== this.drawnArrow && (this.drawnArrow = Fb, this.arrow.style.left = `${fb.toFixed(1)}%`, this.arrow.style.top = `${mb.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Ab}deg)`), this.district.update(Qb, Sb, rb, Nb(Qb, Lb[0], Lb[2]), this.ma … [truncated]
-         const wb = "hunting" === (null === Yb || void 0 === Yb ? void 0 : Yb.santaHintState) ? Yb : null,
-           Xb = null !== wb && function(bb, Lb) {
-             let [Qb, , Yb] = Lb;
-             const {
-               santaHintCircleX: Vb,
-               santaHintCircleZ: Hb,
-               santaHintCircleR: Sb
-             } = bb;
- ... (5 more removed lines; see GitHub link above)
+           feet: RP,
+           heading: AP,
+           tuning: fP
+         } = PP, sP = Math.min(Math.max(PP.dt, 0), .1), {
+           pose: SP,
+           Yp: GP,
+           target: wP
+         } = this;
+         if (this.started && sP > 0) {
+           const PP = Math.hypot(RP[0] - this.lastFeet[0], RP[1] - this.lastFeet[1], RP[2] - this.lastFeet[2]);
+           this.speed += (PP / sP - this.speed) * Math.min(sP / .15, 1)
+         }
+         this.lastFeet[0] = RP[0], this.lastFeet[1] = RP[1], this.lastFeet[2] = RP[2];
+         const IP = this.speed > .3;
+         this.stillS = IP ? 0 : this.stillS + sP;
+         const jP = this.stillS >= .6 && !this.tricking(fP) ? "perched" : "flying";
+ ... (13 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L387-L390` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L284) · [Before (L387-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L387-L390)

```diff
-         null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Eb), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null ===  … [truncated]
-       }
-       YF(bb) {
-         this.view = bb, document.body.classList.toggle(Ib, bb.shown), document.body.classList.toggle(Ob, bb.shown && 0 !== bb.naughtyEndsAt), bb.shown && (this.clearFinishEnd(), document.body.classList.add(Eb)), Gb.i.YF(jb, bb, !0)
+         return this.started ? SP.yaw += ((LP = xP - SP.yaw) - 2 * Math.PI * Math.round(LP / (2 * Math.PI))) * Math.min(8 * sP, 1) : SP.yaw = xP, this.started = !0, SP.seated = "perched" === jP && this.perchLocked, SP.clip = null === (JP = fP.clips) || void 0 === JP ? void 0 : JP[ … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L392-L408` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L286-L287) · [Before (L392-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L392-L408)

```diff
-       scheduleEnd(bb) {
-         null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
-           this.endTimer = null, this.wrap.stop(), this.YF({
-             ...this.view,
-             shown: !1,
-             endsAt: 0,
-             naughtyEndsAt: 0,
-             treeLitAt: 0,
-             bells: 0,
-             rush: !1
-           }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
-             this.finishEndTimer = null, document.body.classList.remove(Eb)
-           }), 13e3)
-         }), bb)
-       }
-       clearFinishEnd() {
- ... (1 more removed lines; see GitHub link above)
+       reset() {
+         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L410-L411` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L289-L290) · [Before (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L410-L411)

```diff
-       targetFadeMs() {
-         return this.view.nextHintAt - this.targetFreshAt
+       tricking(PP) {
+         return void 0 !== PP.trick && this.trickS < PP.trick.lengthS
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L413` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L292) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L413)

```diff
-       hintMsLeft() {
+       stepTrick(PP, JP, RP) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L415-L419` → after: `L294-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L294-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L294-L298) · [Before (L415-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L415-L419)

```diff
-         return "hunting" === (null === (bb = this.view.hint) || void 0 === bb ? void 0 : bb.santaHintState) ? this.view.nextHintAt - performance.now() : null
-       }
-       restartCountdown() {
-         const bb = this.hintMsLeft();
-         this.countdown.run(bb), this.targetGlow.run(bb, this.targetFadeMs()), this.circleFade.run(bb, this.targetFadeMs())
+         this.trickS += RP;
+         const {
+           trick: fP
+         } = PP;
+         fP && void 0 !== (null === (AP = PP.clips) || void 0 === AP ? void 0 : AP.trick) && JP && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(fP)), this.untilTrickS -= RP, this.untilTrickS <= 0 && !this.tricking(PP) && (this.trickS = 0, this.untilTrickS = … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L421-L434` → after: `L300-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L300-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L300-L305) · [Before (L421-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L421-L434)

```diff
-       runRing(bb, Lb) {
-         if (this.stopRing(), !this.ring || !this.ringFill) return;
-         this.ring.classList.add(bb);
-         const [Qb, Yb] = "Wrapping" === bb ? [ib, 0] : [0, ib], Vb = [{
-           strokeDashoffset: Qb
-         }, {
-           strokeDashoffset: Yb
-         }], Hb = this.ringFill.animate(Vb, {
-           duration: Lb,
-           fill: "forwards"
-         });
-         this.ringAnimation = Hb, "Naughty" === bb && (Hb.onfinish = () => {
-           this.ringAnimation === Hb && this.stopRing()
-         })
+       trickGap(PP) {
+         let {
+           minGapS: JP,
+           maxGapS: RP
+         } = PP;
+         return JP + (RP - JP) * this.random()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L436-L437` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L307-L308) · [Before (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L436-L437)

```diff
-       startWrapRing(bb) {
-         this.runRing("Wrapping", bb), this.onWrapStart()
+       xP(PP, JP) {
+         return "perched" === PP ? this.perchLocked ? "perch" : "land" : this.tricking(JP) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L439-L441` → after: `L310-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L310-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L310-L330) · [Before (L439-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L439-L441)

```diff
-       endWrapRing(bb) {
-         const Lb = this.ring;
-         if (null === Lb || void 0 === Lb || !Lb.classList.contains("Wrapping")) return;
+     }
+ 
+     function lP(PP, JP) {
+       return PP.bobAmplitude * Math.sin(2 * Math.PI * PP.bobHz * JP)
+     }
+ 
+     function wP(PP, JP) {
+       let RP = sP.h;
+       for (const GP of SP) {
+         const SP = PP[GP];
+         if (void 0 === SP) continue;
+         const lP = (0, AP.b)(sP.e[GP], SP);
+         void 0 !== lP && lP > RP && !IP((0, AP.b)(fP.f[GP], SP), JP) && (RP = lP)
+       }
+       return (RP - sP.h) / 64
+     }
+ ... (5 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L443-L463` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L332-L333) · [Before (L443-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L443-L463)

```diff
-         bb ? null === (Qb = this.ringAnimation) || void 0 === Qb || Qb.finish() : null === (Yb = this.ringAnimation) || void 0 === Yb || Yb.pause();
-         Lb.classList.toggle("Cancelled", !bb);
-         const Vb = Lb.animate([{
-           opacity: 1,
-           scale: 1
-         }, {
-           opacity: 0,
-           scale: bb ? 1.6 : .8
-         }], {
-           duration: bb ? 350 : 300,
-           easing: bb ? "ease-out" : "ease-in",
-           fill: "forwards"
-         });
-         this.ringEndAnimation = Vb, Vb.onfinish = () => {
-           this.ringEndAnimation === Vb && this.stopRing()
-         }
- ... (5 more removed lines; see GitHub link above)
+         return null !== (RP = null === (AP = PP.hideOnArmourPartsEquip) || void 0 === AP ? void 0 : AP.some(JP)) && void 0 !== RP && RP
+       }))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L467` → after: `L362-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L362-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L362-L366) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L467)

```diff
-       return 0 === bb || Lb - bb > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Lb : Math.min(bb, Lb)
+       var RP;
+       PP.blendMode = JP.blendMode, PP.minLifeTime = JP.minLifeTime, PP.maxLifeTime = JP.maxLifeTime, PP.minSize = JP.minSize, PP.maxSize = JP.maxSize, PP.minEmitPower = JP.minEmitPower, PP.maxEmitPower = JP.maxEmitPower;
+       const sP = null !== (RP = JP.gravity) && void 0 !== RP ? RP : [0, 0, 0];
+       PP.gravity = new AP.Cy(sP[0], sP[1], sP[2]);
+       for (const AP of JP.colorGradients) PP.addColorGradient(AP.timeFraction, (0, fP.h)(AP.minColor), AP.maxColor ? (0, fP.h)(AP.maxColor) : void 0)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L469-L489` → after: `L368-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L368-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L368-L417) · [Before (L469-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L469-L489)

```diff
-     var qb = Qb(1569);
-     const ub = "secretSantaControlsShown",
-       cb = (0, Vb.memo)((function(bb) {
-         let {
-           controller: Lb
-         } = bb;
-         const {
-           isTouchScreen: Qb
-         } = (0, fb.m)(["isTouchScreen"]), Yb = (0, mb.v)(), {
-           t: Hb
-         } = (0, Fb.F)(), Sb = (0, Xb.h)(jb, Lb.getView()).shown, Gb = (0, wb.n)(), [Tb] = (0, Vb.useState)((() => {
-           var bb;
-           return null !== (bb = Ab.j.getItem(ub)) && void 0 !== bb ? bb : 0
-         })), [kb, ib] = (0, Vb.useState)(Tb >= 2), [ab, lb] = (0, Vb.useState)(!1), Nb = (0, Vb.useRef)(!1), sb = Qb && !Yb, xb = !kb && ab && Sb && !sb;
-         return (0, Vb.useEffect)((() => {
-           if (!Sb || ab || kb) return;
- ... (5 more removed lines; see GitHub link above)
+   },
+   42771: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => ZP,
+       h: () => TP,
+       k: () => DP,
+       l: () => aP,
+       o: () => YP,
+       q: () => HP
+     });
+     var AP = RP(445),
+       fP = RP(42790),
+       sP = RP(4968),
+       SP = RP(4977),
+       GP = RP(42776),
+       lP = RP(42782),
+ ... (34 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L491-L516` → after: `L419-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L419-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L419-L455) · [Before (L491-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L491-L516)

```diff
-         }), [Sb, ab, kb]), (0, Vb.useEffect)((() => {
-           !xb || Gb || Nb.current || (Nb.current = !0, Ab.j.setItem(ub, Tb + 1))
-         }), [xb, Gb, Tb]), (0, Vb.useEffect)((() => {
-           !kb && ab && Sb && sb && (Lb.tips.show("give"), Ab.j.setItem(ub, Tb + 1), ib(!0))
-         }), [kb, ab, Sb, sb, Lb, Tb]), (0, wb.o)(xb ? "secretSanta" : null, Gb, (() => {
-           ib(!0)
-         })), xb ? (0, qb.jsxs)("div", {
-           className: rb()("ControlsTutorialDiv", {
-             Covered: Gb
-           }),
-           children: [(0, qb.jsx)(wb.j, {}), (0, qb.jsx)(wb.c, {
-             header: "Jump",
-             noaAction: "jump"
-           }), (0, qb.jsx)(wb.c, {
-             header: Hb("secretSantaHud:givePresent"),
-             noaAction: "alt-fire"
- ... (10 more removed lines; see GitHub link above)
+           let IP = "load_failed";
+           try {
+             const {
+               create: RP
+             } = await (0, sP.n)(SP).load();
+             IP = "start_failed";
+             const AP = wP.e.antiAliasingOnWebGpuAdapter((0, vP.k)()),
+               fP = (0, lP.e)(PP),
+               GP = (0, lP.b)(fP, {
+                 size: PP => (0, gP.k)(fP, PP)
+               });
+             return await RP(PP, {
+               zC: AP,
+               sceneDepth: JP.sceneDepth,
+               sunShadow: JP.sunShadow,
+               bufferSize: GP
+ ... (21 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L519` → after: `L458-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L458-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L458-L468) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L519)

```diff
-       return document.querySelector(".TouchComponentsButtons")
+       return Promise.all([RP.e(324), RP.e(325), RP.e(322), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), RP.e(334), RP.e(350), RP.e(333), RP.e(327), RP.e(328), RP.e(311), RP.e(0)]).then((() => RP(57595)))
+     }
+     async function DP() {
+       return (await nP()).createSceneParticleSystem
+     }
+     async function TP() {
+       Promise.all([RP.e(324), RP.e(666)]).then((() => RP(57685))).then((PP => {
+         PP.installImageBitmapTextureLoader()
+       })).catch((() => {}));
+       const [PP, JP] = await Promise.all([nP(), Promise.all([RP.e(324), RP.e(325), RP.e(322), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), RP.e(334), RP.e(350), RP.e(333), RP.e(327), RP.e(328), RP.e(311), RP.e(0)]).then((() => RP(57694))), Promise.all([RP.e(324), RP.e(3 … [truncated]
+       return (0, GP.d)(JP.SkyMaterial), PP.default
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L541-L559` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L472) · [Before (L541-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L541-L559)

```diff
-       let {
-         aim: Lb,
-         slot: Qb
-       } = bb;
-       const {
-         t: Yb
-       } = (0, Fb.F)();
-       return (0, qb.jsx)(Db.d, {
-         ref: Lb.bindKey,
-         slot: Qb,
-         className: "SecretSantaGiveKey",
-         label: Yb("secretSantaHud:giveKey"),
-         ...(0, Db.i)((bb => {
-           bb && Lb.press()
-         })),
-         children: (0, qb.jsx)(Wb.b, {
- ... (3 more removed lines; see GitHub link above)
+       return "lite" === (0, SP.r)((0, SP.o)(PP, !1)).choice && (0, jP.getWebGpuSupported)() && !yP.h.getItem(xP.G)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L563-L575` → after: `L475-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L475-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L475-L478) · [Before (L563-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L563-L575)

```diff
-     function db(bb, Lb, Qb) {
-       const Yb = Qb[0] - bb[0],
-         Vb = Qb[2] - bb[2],
-         Hb = Math.hypot(Lb[0], Lb[2]);
-       let Sb = bb[1];
-       const rb = Hb > 0 ? (Yb * Lb[0] + Vb * Lb[2]) / Hb : 0;
-       rb > 0 && (Sb += Lb[1] / Hb * rb), Sb = Math.max(Qb[1], Math.min(Qb[1] + 1.8, Sb));
-       const fb = [Yb, Sb - bb[1], Vb],
-         mb = Math.hypot(fb[0], fb[1], fb[2]),
-         Ab = Math.hypot(Lb[0], Lb[1], Lb[2]);
-       if (0 === mb || 0 === Ab) return 0;
-       const Fb = (fb[0] * Lb[0] + fb[1] * Lb[1] + fb[2] * Lb[2]) / (mb * Ab);
-       return 180 * Math.acos(Math.max(-1, Math.min(1, Fb))) / Math.PI
+     function aP(PP) {
+       hP(PP) || TP().catch((PP => {
+         console.warn("Failed to prefetch noa's Babylon backend.", PP)
+       }))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L577-L681` → after: `L480-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L480-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L480-L486) · [Before (L577-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L577-L681)

```diff
-     const bL = [1, .82, .3],
-       LL = Rb.f.Xi * Rb.f.playerEyeToHeightRatio;
-     class QL {
-       constructor(bb, Lb) {
-         this.api = bb, this.give = Lb, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ri … [truncated]
-           this.key = bb, this.shownCheckedAt = -1 / 0, bb || (this.setShown(!1), this.setPicked(null))
-         }
-       }
-       frame(bb, Lb, Qb) {
-         this.refreshShown();
-         const Yb = this.shown && Lb && !Qb ? this.wX(bb, Lb) : null;
-         this.setPicked(Yb), null !== Yb && this.drawRing(Yb)
-       }
-       press() {
-         const bb = performance.now();
-         null === this.picked || bb - this.lastSentAt < 300 || (this.lastSentAt = bb, this.give(this.picked))
- ... (89 more removed lines; see GitHub link above)
+ 
+     function YP(PP) {
+       (0, pP.i)((() => {
+         hP(PP) ? (0, sP.l)().load().catch((PP => {
+           console.warn("Failed to prefetch the Lite renderer.", PP)
+         })) : aP(PP)
+       }))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L683-L717` → after: `L488-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L488-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L488-L496) · [Before (L683-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L683-L717)

```diff
-     var YL = Qb(40172),
-       VL = Qb(37009),
-       HL = Qb(1395),
-       SL = Qb(40198);
-     const rL = (0, Vb.memo)((function(bb) {
-       let {
-         controller: Lb,
-         naughtyEndsAt: Qb
-       } = bb;
-       return (0, qb.jsxs)("div", {
-         ref: Lb.bindRing,
-         className: "SecretSantaRing",
-         children: [(0, qb.jsxs)("svg", {
-           viewBox: "0 0 40 40",
-           "aria-hidden": "true",
-           children: [(0, qb.jsx)("circle", {
- ... (19 more removed lines; see GitHub link above)
+   },
+   42782: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => GP,
+       e: () => SP
+     });
+     var AP = RP(16),
+       fP = RP(37023),
+       sP = RP(5123);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L720-L739` → after: `L499-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L499-L500) · [Before (L720-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L720-L739)

```diff
-       let {
-         endsAt: Lb
-       } = bb;
-       const {
-         t: Qb
-       } = (0, Fb.F)(), Yb = (0, SL.h)(Lb);
-       return Yb <= 0 ? null : (0, qb.jsxs)("div", {
-         className: "SecretSantaNaughty SmallTextBold",
-         children: [(0, qb.jsxs)("span", {
-           className: "SecretSantaNaughtyTitle",
-           children: [(0, qb.jsx)(Wb.b, {
-             name: "ban",
-             "aria-hidden": "true"
-           }), " ", Qb("secretSantaHud:naughty")]
-         }), (0, qb.jsx)("span", {
-           children: Qb("secretSantaHud:naughtyWait", {
- ... (4 more removed lines; see GitHub link above)
+       var JP;
+       return null !== (JP = PP.parentElement) && void 0 !== JP ? JP : PP
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L741-L754` → after: `L502-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L502-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L502-L515) · [Before (L741-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L741-L754)

```diff
-     const mL = "user-magnifying-glass",
-       AL = "eyes",
-       FL = "tree-christmas",
-       wL = {
-         gingerbreadLane: "gingerbread-man",
-         toyRow: "teddy-bear",
-         iceRink: "ice-skate",
-         carousel: "horse-saddle",
-         greatTree: "tree-christmas",
-         cocoaCorner: "mug-hot",
-         lanternWalk: "lamp-street",
-         marketGate: "archway",
-         santasGrotto: "hat-santa"
-       };
+ 
+     function GP(PP, JP) {
+       if (PP.clientWidth <= 0 || PP.clientHeight <= 0 || fP.d.isHeld()) return null;
+       const RP = (0, sP.n)(),
+         [SP, GP] = JP.size(RP);
+       return (0, sP.t)(SP, GP, RP, AP.e.get("clientEscMenuOptions").pixelScale)
+     }
+   },
+   42928: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP,
+       h: () => fP
+     });
+     const AP = 2.2;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L757` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L518-L519) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L757)

```diff
-       return bb && wL[bb] || "snowflake"
+       let JP = 0;
+       return PP > 5 && (JP = .12 * Math.min(PP - 5, 15), PP > 20 && (JP += .01 * (PP - 20))), 1.4 + JP
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L759-L784` → after: `L521-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L521-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L521-L539) · [Before (L759-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L759-L784)

```diff
-     const GL = "SecretSantaDistrictBanner",
-       TL = {
-         animationDuration: "2200ms"
-       },
-       kL = (0, Vb.memo)((function(bb) {
-         let {
-           controller: Lb
-         } = bb;
-         const {
-           t: Qb
-         } = (0, Fb.F)(), Yb = (0, Xb.h)(sb, Lb.district.getBanner());
-         return Yb ? (0, qb.jsxs)("div", {
-           className: rb()(GL, `District-${Yb.key}`),
-           style: TL,
-           children: [(0, qb.jsx)("span", {
-             className: "SecretSantaDistrictBannerIcon",
- ... (10 more removed lines; see GitHub link above)
+   },
+   42908: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => GP,
+       c: () => lP,
+       d: () => SP,
+       h: () => pP,
+       j: () => yP,
+       k: () => wP,
+       l: () => gP,
+       o: () => IP,
+       s: () => zP
+     });
+     var AP = RP(40965),
+       fP = RP(41255),
+       sP = RP(42917);
+ ... (3 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L787-L799` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L542) · [Before (L787-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L787-L799)

```diff
-       let {
-         scarf: Lb,
-         className: Qb
-       } = bb;
-       const {
-         t: Yb
-       } = (0, Fb.F)();
-       return (0, qb.jsxs)("span", {
-         className: rb()("SecretSantaScarf", `Scarf-${Lb}`, Qb),
-         children: [(0, qb.jsx)("span", {
-           className: "SecretSantaScarfSwatch"
-         }), Yb(`secretSantaHud:scarfName_${Lb}`)]
-       })
+       return !1 !== PP && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L801-L806` → after: `L544-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L544-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L544-L553) · [Before (L801-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L801-L806)

```diff
-     const xL = {
-       santa: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA2OSURBVHic7Z1bbBzVGcf/55y57Xq943ucG5vENAbbQAiBkNL0SlNoUVSgfWh5KJXSQiUqtfBUtUKteIOXPvSlQuoTKq3UQtVWbR8IhXBJTANKIEmJUpLYuRhix85u1rtz5nb6sJes13udmd1ZE/8kP3jGO3P2 … [truncated]
-       elf: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAk8SURBVHic7Z1Nb9vIAYbf4YclU4zpRLFjbeKVYzh11zHQ7B6qukAXbQ7r+rC3bPsL+h/aX9D/sJcCBXrLPdhDN4cAXaTApls08TbobgI32cSxE9tSLIWSSE4PHiYkTUnUx3y41gsEgWjSM5qH83Jm+JoExpIqIr … [truncated]
-       bobble: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAhiSURBVHic7Z3NbyLnHce/z/AywOKOQX6RnY3Xa4fNhjarKk262kpppV62p16r/gu99FJVzanKIWqUW9VjLr30Rcqtp+6lVTdqV5us0qrakmbdOAY7JDEE+xlgYICZpwdmyDDGhoFhnsH7fC6rNQw8+n2Yhy/ … [truncated]
-       antlers: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA9mSURBVHic7Z1bbBzXecd/Z2b2Tu0sL6Luomj5EtuyIyuNaFu24zoJDAeIgxoOEgF5cF7aoA9N0YfAaVEkRRAU8EtbIH0o2qAFGtRI6xcngC+xYyduZIFB4kvDWKFki16JomiSu+Tscnd2dmfm9GFnyd3lrr … [truncated]
-     };
+ 
+     function IP(PP, JP) {
+       return null !== PP && void 0 !== PP ? PP : JP
+     }
+ 
+     function gP(PP, JP, RP) {
+       return JP && !RP ? Math.max(1, PP / lP) : 1
+     }
+     const jP = new WeakMap,
+       vP = [0, 0, 0];
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L809-L812` → after: `L556-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L556-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L556-L612) · [Before (L809-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L809-L812)

```diff
-       let {
-         hat: Lb,
-         className: Qb
-       } = bb;
+       const JP = PP.camera,
+         RP = Math.min(JP.ePP, JP.VPP),
+         AP = 0 !== RP ? JP.AJP() : PP.pY.FPP(JP.NPP).sJP,
+         fP = RP * PP.bloxd.GJP(PP.gM),
+         SP = JP.xJP();
+       for (let sP = 0; sP < 3; sP++) vP[sP] = AP[sP] - SP[sP] * fP;
+       return (0, sP.b)(JP, JP.heading, JP.pitch, 0 !== RP, PP.og.iJP().WJP, vP), vP
+     }
+ 
+     function zP(PP, JP, RP, fP) {
+       const sP = PP.pY.tfP(RP),
+         SP = sP.offset;
+       SP[0] = SP[1] = SP[2] = 0;
+       const GP = PP.pY.tfP(JP);
+       if (fP || !GP || !sP.mesh.isEnabled() || !sP.mesh.isVisible) return 1;
+       const lP = PP.pY.FPP(RP).sJP,
+ ... (41 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L814-L824` → after: `L614-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L614-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L614-L617) · [Before (L814-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L814-L824)

```diff
-         t: Yb
-       } = (0, Fb.F)();
-       return (0, qb.jsxs)("span", {
-         className: rb()("SecretSantaHat", `Hat-${Lb}`, Qb),
-         children: [(0, qb.jsx)("img", {
-           className: "SecretSantaHatIcon",
-           src: xL[Lb],
-           alt: "",
-           draggable: !1
-         }), Yb(`secretSantaHud:hatName_${Lb}`)]
-       })
+         mesh: RP,
+         offset: AP
+       } = PP.pY.tfP(JP), sP = PP.pY.FPP(JP).sJP, SP = sP[0] + AP[0], GP = sP[1] + AP[1], lP = sP[2] + AP[2];
+       (0, fP.t)(RP, SP, GP, lP)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L828-L844` → after: `L631-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L631-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L631-L648) · [Before (L828-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L828-L844)

```diff
-       let {
-         scarf: Lb,
-         hat: Qb
-       } = bb;
-       const {
-         t: Yb
-       } = (0, Fb.F)();
-       return (0, qb.jsx)(qb.Fragment, {
-         children: gL(Yb("secretSantaHud:lookName", {
-           scarf: lL,
-           hat: NL
-         }), (0, qb.jsx)(sL, {
-           scarf: Lb
-         }), (0, qb.jsx)(zL, {
-           hat: Qb
-         }))
- ... (1 more removed lines; see GitHub link above)
+       return `\n\t\t\t\t${(0,GP.z)(PP,"mat2","rotate",[{name:"ang",type:"float"}],`\
+       n\ t\ t\ t\ t\ t$ {
+         (0, GP.C)(PP, "float", "s", "sin(ang)")
+       }\
+       n\ t\ t\ t\ t\ t$ {
+         (0, GP.C)(PP, "float", "c", "cos(ang)")
+       }\
+       n\ t\ t\ t\ t\ treturn $ {
+         (0, GP.q)(PP, "mat2", "c", "s", "-s", "c")
+       };\
+       n\ t\ t\ t\ t`)}\n\t\t\t`
+     }
+ 
+     function wP(PP, JP) {
+       let RP = (0, GP.Nb)(PP, "skele" + (JP - 1));
+       for (let fP = JP - 2; fP >= 0; fP--) RP = (0, GP.Fb)(PP, `boneIdx == ${fP}`, (0, GP.Nb)(PP, `skele${fP}`), RP);
+ ... (2 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L848-L856` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L652) · [Before (L848-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L848-L856)

```diff
-       for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
-       const Hb = [];
-       return bb.split(lL).forEach(((bb, Lb) => {
-         Lb > 0 && Hb.push(Qb[0]), bb.split(NL).forEach(((bb, Lb) => {
-           Lb > 0 && Hb.push(Qb[1]), Hb.push(bb)
-         }))
-       })), Hb.map(((bb, Lb) => (0, qb.jsx)(Vb.Fragment, {
-         children: bb
-       }, Lb)))
+       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,GP.q)(PP,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L859-L861` → after: `L655-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L655-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L655-L682) · [Before (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L859-L861)

```diff
-         circle: {
-           icon: mL,
-           text: "secretSantaHud:circleNote"
+         x: 0,
+         y: 0,
+         z: 0,
+         gg(PP, JP) {
+           return this.x = PP[JP], this.y = PP[JP + 1], this.z = PP[JP + 2], this
+         }
+       },
+       jP = {
+         name: "Cape",
+         className: "CapeMaterialPlugin",
+         priority: 200,
+         defines: (PP, JP) => ({
+           ...(0, AP.e)("CAPE"),
+           BLOXD_CAPE_BONES: `${PP}`,
+           BLOXD_CAPE_MAX_Y: (0, fP.$)(JP)
+         }),
+ ... (12 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L863-L865` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L684-L685) · [Before (L863-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L863-L865)

```diff
-         catchUp: {
-           icon: mL,
-           text: "secretSantaHud:catchUpNote"
+         uniformsVersion() {
+           return this.bonesVersion
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L867-L869` → after: `L687-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L687-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L687-L692) · [Before (L867-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L867-L869)

```diff
-         lit: {
-           icon: FL,
-           text: "secretSantaHud:targetLit"
+         getCustomCode(PP, JP) {
+           return "vertex" !== PP ? null : {
+             CUSTOM_VERTEX_DEFINITIONS: lP(JP),
+             CUSTOM_VERTEX_UPDATE_POSITION: wP(JP, this.skeleLen),
+             CUSTOM_VERTEX_UPDATE_NORMAL: IP(JP)
+           }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L872-L978` → after: `L716-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L716-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L716-L735) · [Before (L872-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L872-L978)

```diff
-       eL = (0, Vb.memo)((function(bb) {
-         var Lb, Qb, Yb;
-         let {
-           controller: Hb,
-           market: Sb,
-           hint: fb,
-           nextHintAt: mb,
-           pulse: Ab,
-           rush: wb
-         } = bb;
-         const {
-           t: Xb
-         } = (0, Fb.F)(), Gb = (0, iL.g)("hiddenPlayerNames"), Tb = null !== (Lb = null === fb || void 0 === fb ? void 0 : fb.santaHintState) && void 0 !== Lb ? Lb : "none", kb = null !== (Qb = null === fb || void 0 === fb ? void 0 : fb.santaHintTargetName) && void 0 !== Qb ? Qb : … [truncated]
-           className: "SecretSantaTargetName",
-           children: (0, aL.g)(kb, Gb)
-         }), ab = "hunting" === Tb && null !== fb, lb = ab && !0 === fb.santaHintTreeLit, Nb = function(bb, Lb) {
- ... (91 more removed lines; see GitHub link above)
+       gP = {
+         name: "TextSampler",
+         className: "TextSamplerMaterialPlugin",
+         priority: 60,
+         defines: () => (0, AP.e)("TEXT_SAMPLER"),
+         getUniforms: PP => (0, fP.c)(lP, "fragment", PP),
+         bind(PP) {
+           PP.updateFloat(GP, this.lodBias)
+         },
+         uniformsVersion: () => 0,
+         getCustomCode(PP, JP) {
+           if ("fragment" !== PP) return null;
+           const RP = (0, sP.L)(JP, `vec4 ${wP}(sampler2D s, vec2 uv, float bias)`, `fn ${wP}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
+             AP = (0, sP.L)(JP, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
+             fP = `${(0,sP.X)(JP,"vDiffuseUV")} + uvOffset`,
+             SP = (0, sP.L)(JP, `${wP}(diffuseSampler, ${fP}, ${(0,sP.Nb)(JP,GP)})`, `${wP}(diffuseSampler, diffuseSamplerSampler, ${fP}, ${(0,sP.Nb)(JP,GP)})`);
+ ... (4 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L980-L1010` → after: `L737-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L737-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L737-L749) · [Before (L980-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L980-L1010)

```diff
-       }), [rb]);
-       return (0, qb.jsxs)(qb.Fragment, {
-         children: [(0, qb.jsx)("div", {
-           ref: fb,
-           className: "SecretSantaClueCountdown",
-           "aria-hidden": "true",
-           children: mb && mb.width > 8 && mb.height > 8 && (0, qb.jsx)("svg", {
-             viewBox: `0 0 ${mb.width} ${mb.height}`,
-             children: (0, qb.jsx)("path", {
-               ref: Lb.bindCountdown,
-               d: `M${mb.width/2} 2H${mb.width-2}V${mb.height-2}H2V2Z`,
-               pathLength: 1,
-               strokeWidth: 4,
-               style: {
-                 strokeDasharray: 1,
-                 strokeDashoffset: 1
- ... (15 more removed lines; see GitHub link above)
+       };
+     (0, SP.l)(gP)
+   },
+   42776: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => wP,
+       d: () => GP,
+       f: () => lP
+     });
+     var AP = RP(41252),
+       fP = RP(41131);
+     const sP = new Set;
+     let SP = null;
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1013-L1030` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L752) · [Before (L1013-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1013-L1030)

```diff
-       let {
-         scarf: Lb,
-         hat: Qb
-       } = bb;
-       return (0, qb.jsxs)(qb.Fragment, {
-         children: [(0, qb.jsx)(sL, {
-           scarf: Lb,
-           className: "SecretSantaClueChip"
-         }), null !== Qb && (0, qb.jsxs)(qb.Fragment, {
-           children: [(0, qb.jsx)("span", {
-             className: "SecretSantaClueJoin",
-             children: "+"
-           }), (0, qb.jsx)(zL, {
-             hat: Qb,
-             className: "SecretSantaClueChip"
-           })]
- ... (2 more removed lines; see GitHub link above)
+       SP = PP
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1034-L1051` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L756-L757) · [Before (L1034-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1034-L1051)

```diff
-       let {
-         kind: Lb
-       } = bb;
-       const {
-         t: Qb
-       } = (0, Fb.F)(), {
-         icon: Yb,
-         text: Vb
-       } = JL[Lb];
-       return (0, qb.jsxs)("div", {
-         className: rb()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Lb}`),
-         children: [(0, qb.jsx)("span", {
-           className: "SecretSantaClueNoteIcon",
-           children: (0, qb.jsx)(Wb.b, {
-             name: Yb
-           })
- ... (2 more removed lines; see GitHub link above)
+       if (!SP) throw new Error("No SkyMaterial: WebGL2's backend installs it");
+       return new SP("sky", PP)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1119-L1139` → after: `L760-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L760-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L760-L768) · [Before (L1119-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1119-L1139)

```diff
-     function BL(bb) {
-       let {
-         litAt: Lb,
-         hunters: Qb
-       } = bb;
-       const {
-         t: Yb
-       } = (0, Fb.F)(), Vb = (0, SL.h)(Lb);
-       return (0, qb.jsxs)("span", {
-         className: rb()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
-           Lit: Vb <= 0
-         }),
-         children: [(0, qb.jsx)("span", {
-           className: "SecretSantaTreeLightsIcon",
-           children: (0, qb.jsx)(Wb.b, {
-             name: FL
- ... (5 more removed lines; see GitHub link above)
+     function wP(PP, JP, RP) {
+       if (!(0, AP.f)(PP)) return void PP.material.forceCompilation(PP, JP);
+       const SP = () => {
+         if (PP.qm()) return void sP.delete(PP);
+         const AP = (0, fP.eb)(PP.material);
+         if (![null === AP || void 0 === AP ? void 0 : AP.diffuseTexture, null === AP || void 0 === AP ? void 0 : AP.opacityTexture, null === AP || void 0 === AP ? void 0 : AP.emissiveTexture, null === AP || void 0 === AP ? void 0 : AP.reflectionTexture].every((PP => !PP || RP.pre … [truncated]
+         sP.delete(PP), JP()
+       };
+       SP()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1142-L1151` → after: `L817-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L817-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L817-L820) · [Before (L1142-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1142-L1151)

```diff
-     function hL(bb) {
-       let {
-         on: Lb
-       } = bb;
-       return (0, qb.jsx)("span", {
-         className: rb()("SecretSantaTreeLightString", {
-           On: Lb
-         }),
-         "aria-hidden": "true"
-       })
+     function NP(PP, JP, RP, AP, fP, sP, SP, GP) {
+       for (const lP of [-1, 1])
+         for (const sP of [-1, 1]) cP(PP, JP, RP + GP * lP, AP + GP * sP, fP, SP);
+       cP(PP, JP, RP, AP, fP, sP)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1153-L1180` → after: `L822-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L822-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L822-L873) · [Before (L1153-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1153-L1180)

```diff
-     const tL = (0, Vb.memo)((function(bb) {
-       var Lb, Qb;
-       let {
-         controller: Vb,
-         market: Hb,
-         hint: Sb,
-         pulse: fb,
-         treeLightsOn: mb,
-         santaDistricts: Ab
-       } = bb;
-       const {
-         t: wb
-       } = (0, Fb.F)(), Xb = null !== (Lb = null === Sb || void 0 === Sb ? void 0 : Sb.santaHintState) && void 0 !== Lb ? Lb : "none", Gb = "hunting" === Xb && Sb ? Sb.santaHintDistrict : -1, Tb = null !== (Qb = null === Hb || void 0 === Hb ? void 0 : Hb.santaMarketDistricts) && v … [truncated]
-         const {
-           santaHintCircleX: Qb,
-           santaHintCircleZ: Yb,
- ... (12 more removed lines; see GitHub link above)
+ 
+     function cP(PP, JP, RP, AP, fP, sP) {
+       PP.save(), PP.translate(RP, AP), PP.scale(fP, fP), PP.fillStyle = sP, PP.fill(JP), PP.restore()
+     }
+     var FP = RP(39545),
+       kP = RP(39556);
+     const qP = Object.create(null),
+       eP = Object.create(null),
+       dP = {
+         DEFAULT_FONT_SIZE: 47,
+         DEFAULT_SUBTITLE_FONT_SIZE: 30,
+         HORIZONTAL_PADDING: 30,
+         VERTICAL_PADDING: 22,
+         TEXT_SHADOW_WIDTH: 2,
+         TEXT_PLANE_RATIO: .2 / 64,
+         LINE_SPACING: 8,
+ ... (36 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1182-L1288` → after: `L875-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L875-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L875-L899) · [Before (L1182-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1182-L1288)

```diff
-       }(Hb, Sb) : null;
-       return (0, qb.jsxs)("div", {
-         ref: Vb.bindMap,
-         className: rb()("SecretSantaMinimap", `State-${Xb}`, {
-           WithCircle: null !== kb
-         }),
-         children: [(0, qb.jsx)("img", {
-           className: "SecretSantaMinimapTerrain",
-           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAACAASURBVHic7V1pWBRX1n6h2ZqmEAJis8RBo7gjxDVuKBMXEBV1lKiAaMii0UkiLtmMJGYSY6JJZozESBRBTdSoqCiKhoi4oSKIOxpgDAIiyFI03c36/ei+RVV1VXU3Lvl+zPs8/VTXrbvfOveec8+5pyzy8o … [truncated]
-           alt: "",
-           draggable: !1
-         }), (0, qb.jsx)("div", {
-           className: "SecretSantaMinimapGrid",
-           children: Tb.map(((bb, Lb) => (0, qb.jsxs)("div", {
-             className: rb()("SecretSantaDistrict", `District-${bb}`, {
-               Target: Lb === Gb
- ... (91 more removed lines; see GitHub link above)
+         let GP;
+         return GP = "string" !== typeof PP && "str" in PP ? PP : {
+             str: PP
+           }, null !== (RP = GP.style) && void 0 !== RP && RP.fontSize ? GP.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : GP.style ? GP.style.fontSize = `${JP}px` : GP.style = {
+             fontSize: `${JP}px`
+           },
+           function(PP) {
+             if ("object" !== typeof PP.str || !("translationKey" in PP.str)) return [PP];
+             const JP = fP.g.get().getCurrentLanguageCode(),
+               RP = (0, AP.q)(PP.str.params, aP.b.shown),
+               sP = (0, AP.u)(JP, PP.str.translationKey, RP);
+             if (sP.every((PP => "string" === typeof PP))) return [PP];
+             return sP.map((JP => "string" === typeof JP ? {
+               str: JP,
+               style: PP.style
+             } : {
+ ... (9 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1291` → after: `L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L902) · [Before (L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1291)

```diff
-       const [Lb, Qb] = lb(bb);
+       const JP = Object.keys(PP).length;
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1293-L1294` → after: `L904-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L904-L905) · [Before (L1293-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1293-L1294)

```diff
-         left: `${Lb}%`,
-         top: `${Qb}%`
+         width: dP.EFFECT_ICON_SIZE * JP,
+         height: JP > 0 ? dP.EFFECT_ICON_SIZE : 0
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1299` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L910) · [Before (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1299)

```diff
-       return Math.min(91, Math.max(9, bb))
+       return PP && void 0 !== PP.str
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1303-L1312` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L914) · [Before (L1303-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1303-L1312)

```diff
-       let {
-         bells: Lb
-       } = bb;
-       return (0, qb.jsx)("div", {
-         className: rb()("SecretSantaFrost", `Bells-${Lb}`),
-         "aria-hidden": "true",
-         children: (0, qb.jsx)("div", {
-           className: "SecretSantaFrostPulse"
-         })
-       })
+       return PP && "object" === typeof PP && "icon" in PP && !("mainRGB" in PP)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1316-L1330` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L918) · [Before (L1316-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1316-L1330)

```diff
-       let {
-         bells: Lb
-       } = bb;
-       const {
-         t: Qb
-       } = (0, Fb.F)();
-       return (0, qb.jsxs)("span", {
-         className: rb()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${Lb}`),
-         children: [(0, qb.jsx)("span", {
-           className: "SecretSantaBell",
-           children: (0, qb.jsx)(Wb.b, {
-             name: "bell"
-           })
-         }), " ", Qb(2 === Lb ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
-       })
+       return PP && "object" === typeof PP && "mainRGB" in PP
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1337-L1379` → after: `L923-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L923-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L923-L924) · [Before (L1337-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1337-L1379)

```diff
-       let {
-         controller: Yb
-       } = bb;
-       const Vb = (0, Xb.h)(jb, Yb.getView());
-       return (0, qb.jsxs)(qb.Fragment, {
-         children: [Vb.shown && (0, qb.jsx)(uL, {
-           bells: Vb.bells
-         }), (0, qb.jsx)("div", {
-           ref: Yb.bindFlash,
-           className: "SecretSantaFlash",
-           "aria-hidden": "true"
-         }), (0, qb.jsx)(rL, {
-           controller: Yb,
-           naughtyEndsAt: Vb.naughtyEndsAt
-         }), Vb.shown && (0, qb.jsxs)(qb.Fragment, {
-           children: [(0, qb.jsx)(dL, {
- ... (27 more removed lines; see GitHub link above)
+       const AP = null !== (JP = MP(PP) ? null === (RP = PP.style) || void 0 === RP ? void 0 : RP.fontSize : void 0) && void 0 !== JP ? JP : `${dP.DEFAULT_FONT_SIZE}px`;
+       return KP.text(Number(AP.replace("px", "")))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1383-L1426` → after: `L928-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L928-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L928-L930) · [Before (L1383-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1383-L1426)

```diff
-       let {
-         controller: Lb,
-         market: Qb,
-         hint: Yb,
-         pulse: Hb,
-         treeLightsOn: Sb,
-         rush: fb,
-         santaDistricts: mb
-       } = bb;
-       const {
-         t: Ab
-       } = (0, Fb.F)(), [wb, Xb] = (0, Vb.useState)(null);
-       (0, Ub.r)(wb, ZL);
-       const Gb = fb ? mb : yL;
-       return (0, qb.jsx)("div", {
-         ref: Xb,
- ... (28 more removed lines; see GitHub link above)
+       var JP;
+       const RP = null !== (JP = Object.hasOwn(kP.b, PP) ? kP.b[PP] : null) && void 0 !== JP ? JP : (0, lP.b)(PP, (0, lP.j)(PP));
+       return RP || console.warn(`Unknown rank icon "${PP}" \u2014 not in the bundled Font Awesome subset.`), RP
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1430-L1435` → after: `L934-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L934-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L934-L952) · [Before (L1430-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1430-L1435)

```diff
-       const Lb = () => {
-         const Lb = bb.getBoundingClientRect();
-         let Qb = 0;
-         for (const bb of RL()) bb.left < Lb.right && bb.right > Lb.left && (Qb = Math.max(Qb, bb.bottom));
-         const Yb = (0, Ub.j)(Lb.left, Lb.right, Qb);
-         nL(bb, "--ss-map-top", Qb + 6), nL(bb, "--ss-map-bottom", null === Yb ? null : (0, Ub.h)(bb) - Yb + 6)
+       return tP(PP) ? "" : uP(PP)
+     }
+ 
+     function uP(PP) {
+       if (!MP(PP)) return "";
+       if ("string" === typeof PP.str) return PP.str;
+       if ("translationKey" in PP.str) {
+         const JP = fP.g.get().getCurrentLanguageCode(),
+           RP = (0, AP.q)(PP.str.params, aP.b.shown);
+         return (0, AP.x)(JP, PP.str.translationKey, RP)
+       }
+       return "entityName" in PP.str ? (0, hP.h)(PP.str.entityName, aP.b.shown) : ""
+     }
+ 
+     function PJ(PP, JP) {
+       if ((0, TP.J)(PP) || 0 === PP.length) return {
+ ... (3 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1437-L1438` → after: `L954-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L954-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L954-L970) · [Before (L1437-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1437-L1438)

```diff
-       Lb();
-       const Qb = vL(Lb);
+       let RP = 0;
+       for (const SP of PP) {
+         const PP = gJ(SP);
+         RP = Math.max(RP, PP)
+       }
+       const AP = RP + dP.VERTICAL_PADDING,
+         fP = [];
+       let sP = 0;
+       sP += AJ(void 0, PP[0]);
+       for (let SP = 0; SP < PP.length; SP++) {
+         const RP = PP[SP],
+           AP = {
+             x: sP,
+             width: 0
+           };
+         sP += JJ(RP, JP), sP += AJ(RP, PP[SP + 1]), AP.width = sP - AP.x, fP.push(AP)
+ ... (1 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1440-L1443` → after: `L972-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L972-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L972-L974) · [Before (L1440-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1440-L1443)

```diff
-         layout: Lb,
-         clear: () => {
-           Qb(), bb.style.removeProperty("--ss-map-top"), bb.style.removeProperty("--ss-map-bottom")
-         }
+         width: sP,
+         height: AP,
+         sizeCache: fP
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1447-L1449` → after: `L978-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L978-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L978-L989) · [Before (L1447-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1447-L1449)

```diff
-     function nL(bb, Lb, Qb) {
-       const Yb = null === Qb ? "" : `${Math.ceil(Qb)}px`;
-       bb.style.getPropertyValue(Lb) !== Yb && bb.style.setProperty(Lb, Yb)
+     function JJ(PP, JP) {
+       if (UP(PP)) return gJ(PP);
+       if (tP(PP)) return PP.icon === SP.j ? GP.e + dP.HORIZONTAL_PADDING : function(PP) {
+         const JP = VP(PP);
+         if (!JP) return BP;
+         const [RP, AP] = JP.icon;
+         return BP * (RP / AP)
+       }(PP.icon) + dP.HORIZONTAL_PADDING;
+       const RP = bP(PP);
+       return function(PP, JP, RP) {
+         return RP.font = JP, RP.measureText(PP).width
+       }(uP(PP), RP, JP)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1453-L1464` → after: `L993-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L993-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L993-L999) · [Before (L1453-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1453-L1464)

```diff
-       const Lb = document.querySelector(`.${VL.i}`),
-         Qb = new ResizeObserver(bb);
-       for (const Hb of [document.querySelector(`.${VL.h}`), Lb]) Hb && Qb.observe(Hb);
-       const Yb = new MutationObserver(bb),
-         Vb = null === Lb || void 0 === Lb ? void 0 : Lb.querySelector(".TopRightElementsRight");
-       return Vb && Yb.observe(Vb, {
-         childList: !0,
-         subtree: !0,
-         characterData: !0
-       }), () => {
-         Qb.disconnect(), Yb.disconnect()
-       }
+       return MP(PP) || UP(PP)
+     }
+ 
+     function AJ(PP, JP) {
+       const RP = RJ(PP),
+         AP = RJ(JP);
+       return void 0 === PP && !AP || !RP && void 0 === JP ? 0 : RP !== AP ? .5 * dP.HORIZONTAL_PADDING : 0
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1468-L1470` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L1004) · [Before (L1468-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1468-L1470)

```diff
-       const bb = `.${VL.i}`,
-         Lb = document.querySelectorAll(`.${VL.h}, ${bb} .TopRightIcon:not(.TopRightTray *), ${bb} .CondensedSocialBarInner`);
-       return Array.from(Lb, (bb => bb.getBoundingClientRect())).filter((bb => bb.width > 0 && bb.height > 0))
+       return fJ ??= document.createElement("canvas").getContext("2d"), fJ
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1472-L1514` → after: `L1006-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1006-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L1006-L1085) · [Before (L1472-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1472-L1514)

```diff
-     const dL = (0, Vb.memo)((function(bb) {
-       let {
-         controller: Lb,
-         status: Qb,
-         endsAt: Yb,
-         bells: Hb,
-         treeLitAt: Sb,
-         rush: rb,
-         rushBannerAt: fb
-       } = bb;
-       const {
-         t: mb
-       } = (0, Fb.F)(), [Ab, wb] = (0, Vb.useState)(null);
-       return function(bb) {
-         (0, Vb.useLayoutEffect)((() => {
-           if (!bb) return;
- ... (27 more removed lines; see GitHub link above)
+     const SJ = () => 0;
+ 
+     function GJ(PP, JP, RP, AP, fP) {
+       let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : SJ;
+       JP += AJ(void 0, PP[0]);
+       for (let SP = 0; SP < PP.length; SP++) {
+         const GP = PP[SP],
+           lP = lJ(GP, JP, RP, AP, fP, void 0, sP);
+         JP += 0 === lP ? 0 : lP + AJ(GP, PP[SP + 1])
+       }
+     }
+ 
+     function lJ(PP, JP, RP, AP, fP, lP) {
+       var vP;
+       let yP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : SJ;
+       if (UP(PP)) {
+ ... (64 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1516-L1536` → after: `L1087-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1087-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L1087-L1110) · [Before (L1516-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1516-L1536)

```diff
-               rb > 0 && (bb.style.top = `${bb.getBoundingClientRect().top+rb}px`);
-               const fb = Math.max(0, ...Sb.map((bb => bb.bottom - Hb.top)));
-               (0, HL.h)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (Qb = Math.max(Qb, Math.ceil(bb.getBoundingClientRect().top + fb)), Lb.style.setProperty("--ss-top-bar-bottom", `${Qb}px`))
-             },
-             Hb = () => {
-               window.innerWidth !== Yb && (Yb = window.innerWidth, Qb = 0), Vb()
-             };
-           Vb();
-           const Sb = new ResizeObserver(Vb);
-           Sb.observe(bb);
-           const rb = vL(Vb),
-             fb = new MutationObserver((bb => {
-               bb.some((bb => {
-                 const Lb = bb.target instanceof Element ? bb.target : bb.target.parentElement;
-                 return !(null !== Lb && void 0 !== Lb && Lb.closest(".SecretSantaClock"))
-               })) && Vb()
- ... (5 more removed lines; see GitHub link above)
+             }(PP.icon),
+             nP = HP.tint;
+           let DP = HP.url;
+           if ((0, XP.b)(null === (SP = gP.i.itemsClient[PP.icon]) || void 0 === SP ? void 0 : SP.type)) {
+             const JP = PP.icon;
+             if (!gP.i.itemsClient[JP].itemTexture) return void(0, rP.f)(JP, AP).then((PP => {
+               xP(PP), (0, ZP.k)(fP)
+             }), (() => {}));
+             DP = (0, oP.g)(JP)
+           }
+           if (!DP) return;
+           const TP = new Image;
+           yP && (TP.crossOrigin = "anonymous");
+           if (TP.src = DP, nP) return void(TP.onload = () => {
+             const JP = function(PP, JP) {
+               let [RP, AP, fP] = JP;
+ ... (8 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1538-L1547` → after: `L1112-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1112-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L1112-L1113) · [Before (L1538-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1538-L1547)

```diff
-           const mb = new MutationObserver((bb => {
-               bb.some((bb => bb.target instanceof Element && bb.target.classList.contains("Chat"))) && Vb()
-             })),
-             Ab = document.querySelector(".TopLeftElements");
-           return Ab && mb.observe(Ab, {
-             attributes: !0,
-             attributeFilter: ["class"],
-             subtree: !0
-           }), window.addEventListener("resize", Hb), () => {
-             Sb.disconnect(), rb(), fb.disconnect(), mb.disconnect(), window.removeEventListener("resize", Hb), Lb.style.removeProperty("--ss-top-bar-bottom")
+           qP[PP.icon] = TP, TP.onload = () => {
+             xP(TP), (0, ZP.k)(fP)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1549-L1591` → after: `L1115-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1115-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L1115-L1116) · [Before (L1549-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1549-L1591)

```diff
-         }), [bb])
-       }(Ab), (0, qb.jsxs)("div", {
-         ref: wb,
-         className: "SecretSantaTop",
-         children: [(0, qb.jsxs)("div", {
-           className: "SecretSantaTopBar",
-           children: [(0, qb.jsx)(bQ, {
-             endsAt: Yb,
-             rush: rb
-           }), Qb && (0, qb.jsxs)("span", {
-             className: "SecretSantaScore",
-             children: [(0, qb.jsxs)("span", {
-               className: "SecretSantaPoints",
-               children: [(0, qb.jsx)(Wb.b, {
-                 name: "star"
-               }), " ", Qb.santaStatusPoints]
- ... (27 more removed lines; see GitHub link above)
+         }(PP, JP, RP, AP, fP, yP), AP
+       }
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1593-L1640` → after: `L1118-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1118-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L1118-L1140) · [Before (L1593-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1593-L1640)

```diff
-       return 0 === Lb ? (0, qb.jsx)("span", {
-         className: "SecretSantaClock"
-       }) : (0, qb.jsxs)("span", {
-         className: rb()("SecretSantaClock", {
-           Rush: Qb,
-           Urgent: Yb <= 30
-         }),
-         children: [(0, qb.jsx)(Wb.b, {
-           name: "stopwatch",
-           className: "SecretSantaClockIcon",
-           "aria-hidden": "true"
-         }), (0, qb.jsx)("span", {
-           className: "SecretSantaClockBeat",
-           children: (0, SL.c)(Yb)
-         }, Qb ? Yb : void 0)]
-       })
- ... (32 more removed lines; see GitHub link above)
+       if (tP(PP)) {
+         const fP = null !== lP && void 0 !== lP ? lP : JJ(PP, zP);
+         return function(PP, JP, RP, AP, fP, sP) {
+           var lP, wP;
+           if (PP.icon === SP.j) {
+             const PP = sP;
+             return void(0, GP.g)(PP, JP, RP, AP, fP, ((JP, RP, AP, fP, sP, SP) => {
+               NP(PP, JP, RP, AP, fP, sP, SP, dP.TEXT_SHADOW_WIDTH)
+             }))
+           }
+           sP.fillStyle = PP.mainRGB, sP.fillRect(JP, RP, AP, fP);
+           const IP = VP(PP.icon);
+           if (!IP) return;
+           const gP = (null === (lP = PP.nameTag) || void 0 === lP ? void 0 : lP.iconRGB) || "white",
+             jP = (null === (wP = PP.nameTag) || void 0 === wP ? void 0 : wP.iconShadowRGB) || "black",
+             [vP, yP, , , zP] = IP.icon,
+ ... (7 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1642-L1678` → after: `L1142-L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1142-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L1142-L1155) · [Before (L1642-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1642-L1678)

```diff
-       let mb = null;
-       return 0 !== Yb ? mb = (0, qb.jsx)(BL, {
-         litAt: Yb,
-         hunters: Hb
-       }) : 0 !== Qb ? mb = (0, qb.jsx)(cL, {
-         bells: Qb
-       }) : Hb > 0 && (mb = (0, qb.jsxs)("span", {
-         className: "SecretSantaHuntedBanner",
-         children: [(0, qb.jsx)(Wb.b, {
-           name: "eyes",
-           "aria-hidden": "true"
-         }), " ", Vb(1 === Hb ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
-       })), (0, qb.jsxs)("div", {
-         className: "SecretSantaYouTab",
-         children: [mb, fb]
-       }, Hb)
- ... (21 more removed lines; see GitHub link above)
+       const pP = uP(PP);
+       if (0 === pP.length) return 0;
+       const xP = bP(PP);
+       zP.font = xP;
+       const LP = null !== lP && void 0 !== lP ? lP : JJ(PP, zP),
+         HP = MP(PP) && null !== (vP = (0, sP.ic)(PP.style)) && void 0 !== vP ? vP : "white";
+       let nP = RP + AP;
+       return nP -= dP.VERTICAL_PADDING, nP += MP(PP) ? 5 : 0,
+         function(PP, JP, RP, AP, fP, sP, SP) {
+           let GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : dP.TEXT_SHADOW_WIDTH;
+           for (const lP of [-1, 1])
+             for (const fP of [-1, 1]) wJ(SP, PP, JP + GP * lP, RP + GP * fP, AP, sP);
+           wJ(SP, PP, JP, RP, AP, fP)
+         }(pP, JP, nP, xP, HP, "black", zP), LP
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1681-L1686` → after: `L1158-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L1158-L1159) · [Before (L1681-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1681-L1686)

```diff
-     function FQ(bb, Lb, Qb) {
-       let [Yb, Vb, Hb] = bb;
-       return {
-         pos1: [Yb - Lb, Vb, Hb - Lb],
-         pos2: [Yb + Lb, Vb + Qb, Hb + Lb]
-       }
+     function wJ(PP, JP, RP, AP, fP, sP) {
+       PP.font = fP, PP.fillStyle = sP, PP.fillText(JP, RP, AP)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1690-L1791` → after: `L1164-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1164-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L1164-L1167) · [Before (L1690-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1690-L1791)

```diff
-       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       const Qb = .45 * Lb;
-       return [{
-         texture: "square_particle",
-         ...FQ(bb, Qb, 1.4 * Lb),
-         dir1: [-.7, .5, -.7],
-         dir2: [.7, 1.4, .7],
-         minEmitPower: .5,
-         maxEmitPower: 1,
-         minLifeTime: .8,
-         maxLifeTime: 1.4,
-         minSize: .18 * Lb,
-         maxSize: .34 * Lb,
-         manualEmitCount: Math.round(26 * Lb),
-         gravity: [0, .6, 0],
-         velocityGradients: [{
- ... (86 more removed lines; see GitHub link above)
+       if (MP(PP) || UP(PP)) {
+         var JP, RP;
+         const AP = null !== (JP = null === (RP = PP.style) || void 0 === RP ? void 0 : RP.fontSize) && void 0 !== JP ? JP : `${dP.DEFAULT_FONT_SIZE}px`;
+         return Number(AP.replace("px", "")) || dP.DEFAULT_FONT_SIZE
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1835-L1896` → after: `L1172-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1172-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L1172-L1183) · [Before (L1835-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1835-L1896)

```diff
-     function gQ(bb, Lb) {
-       return 1 === Lb ? bb : {
-         ...bb,
-         manualEmitCount: Math.max(1, Math.round(bb.manualEmitCount * Lb))
-       }
-     }
-     class JQ {
-       constructor(bb, Lb) {
-         this.api = bb, this.localPlayerId = Lb, this.layers = [{
-           sound: null,
-           volume: 0,
-           target: 0,
-           rate: 1
-         }, {
-           sound: null,
-           volume: 0,
- ... (46 more removed lines; see GitHub link above)
+     function jJ(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+         fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const SP = PP.og.YM(),
+         GP = (0, ZP.f)(PP, `${RP}Tex`, AP, fP, {
+           mipped: vP.d.nearestLinearMipLinear,
+           unmipped: vP.d.nearestLinearMipNearest
+         }),
+         lP = (0, yP.o)(PP.og, RP, (0, zP.h)({
+           width: 1,
+           height: 1
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1898-L1998` → after: `L1185-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1185-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L1185-L1219) · [Before (L1898-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L1898-L1998)

```diff
-         else {
-           const [bb, Lb, Qb] = this.ahead();
-           this.burst(wQ([bb, Lb - .6, Qb], .8))
-         }
-       }
-       frame(bb) {
-         const {
-           cameraPosition: Lb,
-           cameraDirection: Qb
-         } = bb;
-         this.camera[0] = Lb[0], this.camera[1] = Lb[1], this.camera[2] = Lb[2], this.look[0] = Qb[0], this.look[1] = Qb[1], this.look[2] = Qb[2];
-         const Yb = performance.now(),
-           Vb = Math.min(.1, (Yb - (this.lastFrameAt || Yb)) / 1e3);
-         this.lastFrameAt = Yb;
-         for (const Sb of this.layers) {
-           if (0 === Sb.volume && 0 === Sb.target && !Sb.sound) continue;
- ... (85 more removed lines; see GitHub link above)
+       lP.metadata = new PP.og.Sp, lP.metadata[pP.G] = !0, lP.billboardMode = xP.d.BILLBOARDMODE_ALL, lP.renderingGroupId = LP.b;
+       const wP = PP.pY.add([0, 0, 0], 1, 1, lP, [0, 0, 0]);
+       let IP;
+       PP.pY.oV(wP, PP.pY.names.eT, {
+         Hy: JP
+       });
+       const {
+         mirror: gP
+       } = (0, nP.d)({
+         name: `${RP}Mat`,
+         Rp: SP,
+         sets: {
+           specularColor: [0, 0, 0],
+           ambientColor: [1.3, 1.3, 1.3],
+           emissiveColor: [1, 1, 1],
+           ...(0, ZP.h)(GP)
+ ... (19 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2001-L2039` → after: `L1222-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1222-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L1222-L1227) · [Before (L2001-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L2001-L2039)

```diff
-     var KQ = Qb(42567),
-       pQ = Qb(1589);
-     class MQ {
-       constructor(bb) {
-         this.api = bb, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
-           this.FF()
-         }), 5e3), this.resized = () => {
-           null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
-             this.timer = null, this.FF()
-           }), 400)
-         }, window.addEventListener("resize", this.resized), this.FF()
-       }
-       resend() {
-         this.sent = null, this.FF()
-       }
-       dispose() {
- ... (23 more removed lines; see GitHub link above)
+ 
+     function vJ(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const fP = (0, LP.k)(JP, RP, AP);
+       return PP.renderingGroupId = fP ? LP.b : LP.d, fP
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2041-L2170` → after: `L1229-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1229-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L1229-L1252) · [Before (L2041-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L2041-L2170)

```diff
-     var oQ = Qb(43295),
-       jQ = Qb(43303),
-       IQ = Qb(40031);
-     const EQ = [{
-         icon: "user-secret",
-         title: "secretSantaHud:introHideTitle",
-         line: "secretSantaHud:introHide"
-       }, {
-         icon: "gift",
-         title: "secretSantaHud:introFindTitle",
-         line: "secretSantaHud:introFind"
-       }, {
-         icon: "eyes",
-         title: "secretSantaHud:introWatchTitle",
-         line: "secretSantaHud:introWatch",
-         points: 100
- ... (114 more removed lines; see GitHub link above)
+   },
+   42711: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => wP,
+       f: () => SP,
+       h: () => lP,
+       k: () => GP
+     });
+     var AP = RP(41148),
+       fP = RP(41131),
+       sP = RP(42717);
+ 
+     function SP(PP, JP, RP, fP, sP) {
+       const SP = function(PP) {
+           return !PP.og.engine.needPOTTextures
+         }(PP),
+ ... (8 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2213` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L1256) · [Before (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L2213)

```diff
-       document.body.classList.toggle("SecretSantaPodium", bb)
+       (0, AP.M)(PP, !0, !PP.sampler.noMipmap)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2215-L2261` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L1258-L1259) · [Before (L2215-L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L2215-L2261)

```diff
-     const uQ = function(bb, Lb, Qb, Yb) {
-       let {
-         localPlayerId: Sb
-       } = Yb;
-       const rb = new tb((() => {
-           var bb;
-           null === (bb = wb) || void 0 === bb || bb.wrapStarted()
-         })),
-         fb = new hQ,
-         mb = [0, 0, 0];
-       let Ab = null,
-         Fb = null,
-         wb = null,
-         Xb = null,
-         Gb = null,
-         Tb = null,
- ... (31 more removed lines; see GitHub link above)
+ 
+     function lP(PP) {
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2263-L2334` → after: `L1261-L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1261-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L1261-L1266) · [Before (L2263-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L2263-L2334)

```diff
-         onCreate: bb => {
-           Ab = bb, document.body.classList.add(CQ), wb = new JQ(bb, Sb), Xb = new oQ.d(bb, jQ.f), Gb = new eQ(bb), Tb = new MQ(bb);
-           const Lb = new QL(bb, (Lb => {
-             const Qb = {
-               santaGiveTarget: Lb
-             };
-             bb.sendMessageToServer("secretSantaGive", Qb), ab(Lb)
-           }));
-           kb = Lb, Fb = (0, Hb.J)((0, Vb.createElement)(Vb.Fragment, null, (0, Vb.createElement)(DL, {
-             controller: rb
-           }), (0, Vb.createElement)(nb, {
-             controller: rb,
-             aim: Lb
-           }), (0, Vb.createElement)(cb, {
-             controller: rb
-           }), (0, Vb.createElement)(tQ, {
- ... (56 more removed lines; see GitHub link above)
+         diffuseTexture: PP,
+         useAlphaFromDiffuseTexture: !0,
+         transparencyMode: fP.q.alphaTestAndBlend,
+         alphaCutOff: .05,
+         alphaMode: fP.e.premultiplied,
+         forceDepthWrite: !0
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2347-L2348` → after: `L1271-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1271-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L1271-L1280) · [Before (L2347-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L2347-L2348)

```diff
-       const Qb = Math.max(bb, Lb);
-       return Qb < Yb ? Math.pow(Yb / Qb, Vb) : 1
+       PP.diffuseTexture.sampler.noMipmap || (0, fP.s)(PP, sP.i, {
+         lodBias: sP.e[JP]
+       })
+     }
+   },
+   42790: (PP, JP, RP) => {
+     function AP(PP, JP) {
+       return "object" === typeof PP && null !== PP ? Object.assign(PP, {
+         startStep: JP
+       }) : PP
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2352-L2355` → after: `L1283-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1283-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/313.js#L1283-L1284) · [Before (L2352-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/313.js#L2352-L2355)

```diff
-     function rb(bb, Lb, Qb, Yb, Vb, Hb) {
-       if (!(Vb > 0 && Vb < Hb && Lb > 0)) return bb;
-       const rb = 2 * Qb * Yb * (Vb / Hb);
-       return rb > 0 ? Math.min(bb, Sb * rb / Lb) : bb
+     function fP(PP) {
+       return "object" === typeof PP && null !== PP && "startStep" in PP ? PP.startStep : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L4-L7)

```diff
-   42797: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => rb,
-       f: () => Hb
+   43800: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => KR
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L9-L10` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L36) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L9-L10)

```diff
-     var Yb = Qb(3374);
-     let Vb = null;
+     const AP = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
+     var fP = RP(71),
+       sP = RP(3902),
+       SP = RP(1337),
+       GP = RP.n(SP),
+       lP = RP(16),
+       wP = RP(1725),
+       IP = RP(36),
+       gP = RP(1442),
+       jP = RP(40220),
+       vP = RP(1781),
+       yP = RP(23);
+     var zP = RP(42472),
+       pP = RP(42465);
+     const xP = 2 * Math.PI * 17;
+ 
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L13` → after: `L39-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L39-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L39-L181) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L13)

```diff
-       return null !== Vb && bb === Vb
+       const JP = 100 / 3;
+       return [PP % 3 * JP, Math.floor(PP / 3) * JP]
+     }
+ 
+     function ZP(PP, JP, RP) {
+       return function(PP, JP, RP, AP, fP) {
+         const sP = RP / 3,
+           SP = PP => Math.min(2, Math.max(0, Math.floor(PP / sP)));
+         return 3 * SP(fP - JP) + 2 - SP(AP - PP)
+       }(PP.santaMarketMinX, PP.santaMarketMinZ, PP.santaMarketSize, JP, RP)
+     }
+     const nP = "secretSantaDistrictEntered",
+       DP = "data-here";
+     class TP {
+       constructor() {
+         this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
+ ... (127 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L185-L187) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L17)

```diff
-       this.rLb = !1, this.stopPropagation = !1, this.fLb = !1, this.disabled = !1
+       return new mP((PP => ({
+         opacity: .5 + .5 * PP
+       })), 5e3)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L20-L36` → after: `L190-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L190-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L190-L239) · [Before (L20-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L20-L36)

```diff
-       constructor(bb, Lb) {
-         this.version = "0.7.0";
-         var Qb = Object.assign({}, new Sb, Lb || {});
-         this.element = bb || document, this.rLb = !!Qb.rLb, this.stopPropagation = !!Qb.stopPropagation, this.fLb = !!Qb.fLb, this.disabled = !!Qb.disabled, this.filterEvents = (bb, Lb) => !0, this.ignoreEvent = bb => !1, this.down = new Yb.EventEmitter, this.up = new Yb.EventEmi … [truncated]
-           dx: 0,
-           dy: 0,
-           rHb: 0,
-           fHb: 0,
-           mHb: 0
-         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
-           lastX: 0,
-           lastY: 0,
-           currID: null
-         }, "loading" !== document.readyState ? mb(this) : document.addEventListener("DOMContentLoaded", (bb => {
-           mb(this)
-         }), {
- ... (1 more removed lines; see GitHub link above)
+       constructor() {
+         this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
+       }
+       press(PP, JP, RP) {
+         var AP, fP;
+         this.forgetOldRoundTrips(PP);
+         const sP = PP - this.lastPressAt;
+         if (this.lastPressAt = PP, sP < this.quietMs() || this.awaitingTimedOut(PP) || "idle" !== this.state || RP || PP < this.cooldownUntil || null === JP) return 0;
+         const SP = Math.max(0, JP.awaySpeed) * ((null !== (AP = this.averageRoundTrip) && void 0 !== AP ? AP : 300) / 1e3);
+         return JP.distance + SP > 5 ? 0 : (this.state = "predicted", this.predictedAt = PP, 500 + (null !== (fP = this.averageRoundTrip) && void 0 !== fP ? fP : 0))
+       }
+       Xg(PP, JP, RP) {
+         const AP = JP > 0 || !RP,
+           fP = "predicted" === this.state;
+         return RP && (this.cooldownUntil = PP + 1e3), AP && fP ? this.learnRoundTrip(PP, PP - this.predictedAt) : AP && this.awaitingTimedOut(PP) && (this.timedOutPressAt = null), JP > 0 ? (this.state = "confirmed", fP ? null : {
+           kind: "start",
+ ... (34 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L39-L50` → after: `L242-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L242-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L242-L283) · [Before (L39-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L39-L50)

```diff
-       bind(bb) {
-         for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
-         Qb.forEach((Lb => {
-           var Qb = this._keyBindmap[Lb] || [];
-           Qb.includes(bb) || (Qb.push(bb), this._keyBindmap[Lb] = Qb)
-         })), this.state[bb] = !!this.state[bb], this.pressCount[bb] = this.pressCount[bb] || 0, this.releaseCount[bb] = this.releaseCount[bb] || 0
-       }
-       unbind(bb) {
-         for (var Lb in this._keyBindmap) {
-           var Qb = this._keyBindmap[Lb],
-             Yb = Qb.indexOf(bb);
-           Yb > -1 && Qb.splice(Yb, 1)
+     }
+     const XP = "secretSantaHudChanged",
+       oP = "SecretSantaHudShown",
+       NP = "SecretSantaMatchOrFinish",
+       cP = "SecretSantaNaughtyLock",
+       FP = ["Wrapping", "Naughty", "Cancelled"],
+       kP = {
+         shown: !1,
+         market: null,
+         hint: null,
+         status: null,
+         endsAt: 0,
+         naughtyEndsAt: 0,
+         treeLitAt: 0,
+         nextHintAt: 0,
+         pulse: 0,
+ ... (26 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L53-L58` → after: `L286-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L286-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L286-L457) · [Before (L53-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L53-L58)

```diff
-       getBindings() {
-         var bb = {};
-         for (var Lb in this._keyBindmap) {
-           this._keyBindmap[Lb].forEach((Qb => {
-             bb[Qb] = bb[Qb] || [], bb[Qb].push(Lb)
-           }))
+       getView() {
+         return this.view
+       }
+       receiveMarket(PP) {
+         this.district.reset(), this.tips.clear(), this.lg({
+           ...this.view,
+           market: PP,
+           bells: 0,
+           rush: !1,
+           rushBannerAt: 0
+         })
+       }
+       receiveBells(PP) {
+         PP !== this.view.bells && this.lg({
+           ...this.view,
+           bells: PP
+ ... (156 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L62-L63` → after: `L460-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L460-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L460-L462) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L62-L63)

```diff
-       pF() {
-         fb(this.mLb), fb(this.pressCount), fb(this.releaseCount)
+       stopRing() {
+         var PP, JP, RP;
+         null === (PP = this.ringAnimation) || void 0 === PP || PP.cancel(), null === (JP = this.ringEndAnimation) || void 0 === JP || JP.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (RP = this.ring) || void 0 === RP || RP.classList.remove(...FP)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L68` → after: `L541-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L541-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L541-L559) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L68)

```diff
-       for (var Lb in bb) bb[Lb] = 0
+       let {
+         aim: JP,
+         slot: RP
+       } = PP;
+       const {
+         t: AP
+       } = (0, gP.A)();
+       return (0, dP.jsx)(MP.e, {
+         ref: JP.bindKey,
+         slot: RP,
+         className: "SecretSantaGiveKey",
+         label: AP("secretSantaHud:giveKey"),
+         ...(0, MP.o)((PP => {
+           PP && JP.press()
+         })),
+         children: (0, dP.jsx)(CP.b, {
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L72-L74` → after: `L720-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L720-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L720-L753) · [Before (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L72-L74)

```diff
-       window.addEventListener("keydown", kb.bind(null, bb, !0), !1), window.addEventListener("keyup", kb.bind(null, bb, !1), !1);
-       var Lb = {
-         passive: !0
+       let {
+         endsAt: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, gP.A)(), AP = (0, SJ.g)(JP);
+       return AP <= 0 ? null : (0, dP.jsxs)("div", {
+         className: "SecretSantaNaughty SmallTextBold",
+         children: [(0, dP.jsxs)("span", {
+           className: "SecretSantaNaughtyTitle",
+           children: [(0, dP.jsx)(CP.b, {
+             name: "ban",
+             "aria-hidden": "true"
+           }), " ", RP("secretSantaHud:naughty")]
+         }), (0, dP.jsx)("span", {
+           children: RP("secretSantaHud:naughtyWait", {
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L76-L78` → after: `L755-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L755-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L755-L757) · [Before (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L76-L78)

```diff
-       bb.element.addEventListener("touchstart", Xb.bind(void 0, bb), {
-         passive: !1
-       }), bb.element.addEventListener("touchend", Tb.bind(void 0, bb), Lb), bb.element.addEventListener("mousedown", ib.bind(null, bb, !0), Lb), window.document.addEventListener("mouseup", ib.bind(null, bb, !1), Lb), bb.element.addEventListener("touchmove", ab.bind(null, bb), Lb) … [truncated]
+ 
+     function vJ(PP) {
+       return PP && jJ[PP] || "snowflake"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L80-L82` → after: `L759-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L759-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L759-L784) · [Before (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L80-L82)

```diff
-     var Ab = 0,
-       Fb = 0,
-       wb = null;
+     const yJ = "SecretSantaDistrictBanner",
+       zJ = {
+         animationDuration: "2200ms"
+       },
+       pJ = (0, fP.memo)((function(PP) {
+         let {
+           controller: JP
+         } = PP;
+         const {
+           t: RP
+         } = (0, gP.A)(), AP = (0, vP.l)(nP, JP.district.getBanner());
+         return AP ? (0, dP.jsxs)("div", {
+           className: GP()(yJ, `District-${AP.key}`),
+           style: zJ,
+           children: [(0, dP.jsx)("span", {
+             className: "SecretSantaDistrictBannerIcon",
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L84-L85` → after: `L786-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L786-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L786-L1151) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L84-L85)

```diff
-     function Xb(bb, Lb) {
-       Lb.preventDefault(), Gb(Lb)
+     function nJ(PP) {
+       let {
+         scarf: JP,
+         className: RP
+       } = PP;
+       const {
+         t: AP
+       } = (0, gP.A)();
+       return (0, dP.jsxs)("span", {
+         className: GP()("SecretSantaScarf", `Scarf-${JP}`, RP),
+         children: [(0, dP.jsx)("span", {
+           className: "SecretSantaScarfSwatch"
+         }), AP(`secretSantaHud:scarfName_${JP}`)]
+       })
+     }
+     const DJ = {
+ ... (350 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L89-L96` → after: `L1291-L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1291-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L1291-L1294) · [Before (L89-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L89-L96)

```diff
-       let Lb = !1;
-       for (let Qb = 0; Qb < bb.touches.length; ++Qb)
-         if (bb.touches[Qb].identifier === wb) {
-           Lb = !0;
-           break
-         } if (!Lb) {
-         const Lb = bb.changedTouches[0];
-         Ab = Lb.clientX, Fb = Lb.clientY, wb = Lb.identifier
+       const [JP, RP] = HP(PP);
+       return {
+         left: `${JP}%`,
+         top: `${RP}%`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L100-L101` → after: `L1298-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L1298-L1299) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L100-L101)

```diff
-     function Tb(bb, Lb) {
-       for (var Qb = Lb.changedTouches, Yb = 0; Yb < Qb.length; ++Yb) Qb[Yb].identifier === wb && (wb = null)
+     function dJ(PP) {
+       return Math.min(91, Math.max(9, PP))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L104-L108` → after: `L1302-L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1302-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L1302-L1443) · [Before (L104-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L104-L108)

```diff
-     function kb(bb, Lb, Qb) {
-       if (!bb.ignoreEvent(Qb)) try {
-         Pb(bb, Qb), Lb && Qb.isTrusted && !Qb.repeat && bb._keyStates[Qb.code] && eb(bb, Qb.code)
-       } finally {
-         Kb(Qb.code, Lb, bb, Qb)
+     function KJ(PP) {
+       let {
+         bells: JP
+       } = PP;
+       return (0, dP.jsx)("div", {
+         className: GP()("SecretSantaFrost", `Bells-${JP}`),
+         "aria-hidden": "true",
+         children: (0, dP.jsx)("div", {
+           className: "SecretSantaFrostPulse"
+         })
+       })
+     }
+ 
+     function BJ(PP) {
+       let {
+         bells: JP
+ ... (126 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L113-L126` → after: `L1448-L1463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1448-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L1448-L1463) · [Before (L113-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L113-L126)

```diff
-       if (!bb.ignoreEvent(Qb)) try {
-         Pb(bb, Qb), Jb(bb, Qb, Qb.button, Lb)
-       } finally {
-         ! function(bb, Lb, Qb) {
-           if ("pointerId" in Qb)
-             if (Lb) {
-               if (null !== bb._touches.currID) return;
-               bb._touches.currID = Qb.pointerId
-             } else {
-               if (bb._touches.currID !== Qb.pointerId) return;
-               bb._touches.currID = null
-             } var Yb = "button" in Qb ? Qb.button + 1 : 1;
-           Kb("Mouse" + Yb, Lb, bb, Qb)
-         }(bb, Lb, Qb)
+       const AP = null === RP ? "" : `${Math.ceil(RP)}px`;
+       PP.style.getPropertyValue(JP) !== AP && PP.style.setProperty(JP, AP)
+     }
+ 
+     function VJ(PP) {
+       const JP = document.querySelector(`.${fJ.l}`),
+         RP = new ResizeObserver(PP);
+       for (const sP of [document.querySelector(`.${fJ.h}`), JP]) sP && RP.observe(sP);
+       const AP = new MutationObserver(PP),
+         fP = null === JP || void 0 === JP ? void 0 : JP.querySelector(".TopRightElementsRight");
+       return fP && AP.observe(fP, {
+         childList: !0,
+         subtree: !0,
+         characterData: !0
+       }), () => {
+         RP.disconnect(), AP.disconnect()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L130-L145` → after: `L1467-L1608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1467-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L1467-L1608) · [Before (L130-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L130-L145)

```diff
-     function ab(bb, Lb) {
-       var Qb = Lb.movementX || Lb.mozMovementX || 0,
-         Yb = Lb.movementY || Lb.mozMovementY || 0;
-       if (Lb.touches && 0 === (Qb | Yb)) {
-         var Vb = function(bb) {
-           Gb(bb);
-           for (let Lb = 0; Lb < bb.changedTouches.length; ++Lb)
-             if (bb.changedTouches[Lb].identifier == wb) {
-               const Qb = bb.changedTouches[Lb],
-                 Yb = [Qb.clientX - Ab, Qb.clientY - Fb];
-               return Ab = Qb.clientX, Fb = Qb.clientY, Yb
-             } return console.error(`Did not find touch id ${wb}`), [0, 0]
-         }(Lb);
-         Qb = Vb[0], Yb = Vb[1]
-       }
-       bb.mLb.dx += Qb, bb.mLb.dy += Yb
+     function EJ() {
+       const PP = `.${fJ.l}`,
+         JP = document.querySelectorAll(`.${fJ.h}, ${PP} .TopRightIcon:not(.TopRightTray *), ${PP} .CondensedSocialBarInner`);
+       return Array.from(JP, (PP => PP.getBoundingClientRect())).filter((PP => PP.width > 0 && PP.height > 0))
+     }
+     const uJ = (0, fP.memo)((function(PP) {
+       let {
+         controller: JP,
+         status: RP,
+         endsAt: AP,
+         bells: sP,
+         treeLitAt: SP,
+         rush: GP,
+         rushBannerAt: lP
+       } = PP;
+       const {
+ ... (126 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L149-L159` → after: `L1669-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1669-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L1669-L1685) · [Before (L149-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L149-L159)

```diff
-       Pb(bb, Lb), Jb(bb, Lb, -1, !1);
-       var Qb = 1;
-       switch (Lb.deltaMode) {
-         case 0:
-           Qb = 1;
-           break;
-         case 1:
-           Qb = 12;
-           break;
-         case 2:
-           Qb = bb.element.clientHeight || window.innerHeight
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       return [{
+         timeFraction: 0,
+         minColor: [PP[0], PP[1], PP[2], RP],
+         maxColor: [JP[0], JP[1], JP[2], RP]
+       }, {
+         timeFraction: 1,
+         minColor: [PP[0], PP[1], PP[2], 0],
+         maxColor: [JP[0], JP[1], JP[2], 0]
+       }]
+     }
+ 
+     function gR(PP, JP, RP) {
+       let [AP, fP, sP] = PP;
+       return {
+         pos1: [AP - JP, fP, sP - JP],
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L164-L176` → after: `L1689-L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1689-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L1689-L1768) · [Before (L164-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L164-L176)

```diff
-     function Nb(bb, Lb) {
-       if (!bb.fLb) return Lb.preventDefault(), !1
-     }
-     var sb = {
-       AltLeft: "altKey",
-       AltRight: "altKey",
-       ControlLeft: "ctrlKey",
-       ControlRight: "ctrlKey",
-       ShiftLeft: "shiftKey",
-       ShiftRight: "shiftKey",
-       MetaLeft: "metaKey",
-       MetaRight: "metaKey"
-     };
+     function jR(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const RP = .45 * JP;
+       return [{
+         texture: "square_particle",
+         ...gR(PP, RP, 1.4 * JP),
+         dir1: [-.7, .5, -.7],
+         dir2: [.7, 1.4, .7],
+         minEmitPower: .5,
+         maxEmitPower: 1,
+         minLifeTime: .8,
+         maxLifeTime: 1.4,
+         minSize: .18 * JP,
+         maxSize: .34 * JP,
+         manualEmitCount: Math.round(26 * JP),
+         gravity: [0, .6, 0],
+ ... (64 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L179` → after: `L1771-L1792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1771-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L1771-L1792) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L179)

```diff
-       return !!bb[sb[Lb]] || ("AltRight" === Lb || "ControlLeft" === Lb) && "function" === typeof bb.getModifierState && !0 === bb.getModifierState("AltGraph")
+       return {
+         texture: "glint",
+         ...gR(PP, .9, 1.9),
+         dir1: [-.5, .6, -.5],
+         dir2: [.5, 1.6, .5],
+         minEmitPower: .6,
+         maxEmitPower: 1.2,
+         minLifeTime: .8,
+         maxLifeTime: 1.5,
+         minSize: .05,
+         maxSize: .13,
+         manualEmitCount: JP,
+         gravity: [0, .4, 0],
+         velocityGradients: [{
+           timeFraction: 0,
+           factor: 1,
+ ... (6 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L183-L188` → after: `L1836-L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1836-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L1836-L1900) · [Before (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L183-L188)

```diff
-       for (var Qb in bb._modifiersHeldThroughBlur = {}, sb) bb._keyStates[Qb] && (bb._modifiersHeldThroughBlur[Qb] = !0);
-       Lb && Lb.isTrusted && function() {
-         try {
-           return window.self !== window.top
-         } catch (bb) {
-           return !0
+       return 1 === JP ? PP : {
+         ...PP,
+         manualEmitCount: Math.max(1, Math.round(PP.manualEmitCount * JP))
+       }
+     }
+     class YR {
+       constructor(PP, JP) {
+         this.api = PP, this.localPlayerId = JP, this.layers = [{
+           sound: null,
+           volume: 0,
+           target: 0,
+           rate: 1
+         }, {
+           sound: null,
+           volume: 0,
+           target: 0,
+ ... (49 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L190-L193` → after: `L1902-L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1902-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L1902-L1954) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L190-L193)

```diff
-       }() && (clearTimeout(bb._blurRelease), bb._blurRelease = setTimeout((function() {
-         if (!document.hasFocus())
-           for (var Lb in bb._modifiersHeldThroughBlur = {}, bb._keyStates) bb._keyStates[Lb] && !/^Mouse\d/.test(Lb) && eb(bb, Lb)
-       }), 0))
+       }
+       frame(PP) {
+         const {
+           cameraPosition: JP,
+           cameraDirection: RP
+         } = PP;
+         this.camera[0] = JP[0], this.camera[1] = JP[1], this.camera[2] = JP[2], this.look[0] = RP[0], this.look[1] = RP[1], this.look[2] = RP[2];
+         const AP = performance.now(),
+           fP = Math.min(.1, (AP - (this.lastFrameAt || AP)) / 1e3);
+         this.lastFrameAt = AP;
+         for (const SP of this.layers) {
+           if (0 === SP.volume && 0 === SP.target && !SP.sound) continue;
+           SP.target > 0 && !SP.sound && (SP.sound = this.api.playSound(this.localPlayerId, nR, 0, SP.rate, void 0, !0));
+           const PP = (SP.target > SP.volume ? 3 : 1.2) * fP;
+           var sP;
+           if (SP.volume = SP.target > SP.volume ? Math.min(SP.target, SP.volume + PP) : Math.max(SP.target, SP.volume - PP), SP.volume <= 0 && 0 === SP.target) this.silence(SP);
+ ... (37 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L195-L199` → after: `L1956-L1999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1956-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L1956-L1999) · [Before (L195-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L195-L199)

```diff
- 
-     function Pb(bb, Lb) {
-       var Qb = bb._modifiersHeldThroughBlur;
-       if (Qb && Lb.isTrusted && document.hasFocus())
-         for (var Yb in Qb) delete Qb[Yb], bb._keyStates[Yb] && Yb !== Lb.code && (xb(Lb, Yb) || eb(bb, Yb))
+     class iR {
+       constructor(PP) {
+         this.api = PP, this.wait = null
+       }
+       Xg(PP) {
+         const JP = performance.now();
+         this.wait = {
+           min: PP.santaFlyoverMin,
+           max: PP.santaFlyoverMax,
+           start: PP.santaFlyoverStart,
+           until: JP + PP.santaFlyoverWaitMs,
+           loadedAt: null,
+           settledFrames: 0,
+           lastFrameAt: JP
+         }
+       }
+ ... (28 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L201-L203` → after: `L2001-L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L2001-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L2001-L2039) · [Before (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L201-L203)

```diff
- 
-     function gb(bb) {
-       return 1 === bb ? 4 : 2 === bb ? 2 : 1 << bb
+     var WR = RP(42932),
+       mR = RP(1554);
+     class OR {
+       constructor(PP) {
+         this.api = PP, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
+           this.xg()
+         }), 5e3), this.resized = () => {
+           null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
+             this.timer = null, this.xg()
+           }), 400)
+         }, window.addEventListener("resize", this.resized), this.xg()
+       }
+       resend() {
+         this.sent = null, this.xg()
+       }
+       dispose() {
+ ... (23 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L205-L212` → after: `L2041-L2130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR2041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L2041-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L2041-L2130) · [Before (L205-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L205-L212)

```diff
- 
-     function Jb(bb, Lb, Qb, Yb) {
-       var Vb = Lb.isTrusted && "number" === typeof Lb.buttons,
-         Hb = bb._maskedPresses || (bb._maskedPresses = {});
-       if (Yb && (Hb["Mouse" + (Qb + 1)] = Vb && 0 !== (Lb.buttons & gb(Qb))), Vb && (-1 === Qb && 0 !== Lb.buttons && (bb._wheelButtonsReported = !0), -1 !== Qb || bb._wheelButtonsReported))
-         for (var Sb = 0; Sb < 5; Sb++) {
-           var rb = "Mouse" + (Sb + 1);
-           Sb === Qb || !Hb[rb] || !bb._keyStates[rb] || Lb.buttons & gb(Sb) || (Hb[rb] = !1, eb(bb, rb))
+     var rR = RP(43668),
+       XR = RP(43673),
+       oR = RP(40312);
+     const NR = [{
+         icon: "user-secret",
+         title: "secretSantaHud:introHideTitle",
+         line: "secretSantaHud:introHide"
+       }, {
+         icon: "gift",
+         title: "secretSantaHud:introFindTitle",
+         line: "secretSantaHud:introFind"
+       }, {
+         icon: "eyes",
+         title: "secretSantaHud:introWatchTitle",
+         line: "secretSantaHud:introWatch",
+         points: 100
+ ... (74 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L216-L220` → after: `L2212-L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR2212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L2212-L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L2212-L2280) · [Before (L216-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L216-L220)

```diff
-     function eb(bb, Lb) {
-       const Qb = {
-           code: Lb,
-           preventDefault: () => {},
-           stopPropagation: () => {}
+     function dR(PP) {
+       document.body.classList.toggle("SecretSantaPodium", PP)
+     }
+     const KR = function(PP, JP, RP, AP) {
+       let {
+         localPlayerId: SP
+       } = AP;
+       const GP = new qP((() => {
+           var PP;
+           null === (PP = jP) || void 0 === PP || PP.wrapStarted()
+         })),
+         lP = new kR,
+         wP = [0, 0, 0];
+       let IP = null,
+         gP = null,
+         jP = null,
+ ... (53 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L222-L244` → after: `L2282-L2332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L2282-L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L2282-L2332) · [Before (L222-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L222-L244)

```diff
-         Yb = Vb;
-       Vb = Qb;
-       try {
-         Kb(Lb, !1, bb, Qb)
-       } finally {
-         Vb = Yb
-       }
-     }
- 
-     function Kb(bb, Lb, Qb, Yb) {
-       var Vb = Qb._keyBindmap[bb];
-       Vb && (pb(Qb._keyStates[bb], Lb) && (Qb._keyStates[bb] = Lb, Vb.forEach((bb => {
-         (!Qb.filterEvents || Qb.filterEvents(Yb, bb)) && function(bb, Lb, Qb, Yb) {
-           var Vb = Lb ? Qb.pressCount : Qb.releaseCount;
-           Vb[bb] = (Vb[bb] || 0) + 1;
-           var Hb = Qb._bindPressCount[bb] || 0;
- ... (7 more removed lines; see GitHub link above)
+         onClose: () => {
+           var PP, JP, RP, AP, fP;
+           document.body.classList.remove(eR), dR(!1), null === (PP = gP) || void 0 === PP || PP(), gP = null, GP.dispose(), null === (JP = jP) || void 0 === JP || JP.dispose(), jP = null, null === (RP = vP) || void 0 === RP || RP.dispose(), vP = null, yP = null, null === (AP = zP … [truncated]
+         },
+         onPlayerAltAction: (PP, JP, RP, AP, fP, sP) => {
+           LP(sP)
+         },
+         onPlayerAttackEntity: (PP, JP) => {
+           LP(JP)
+         },
+         onAfterRender: (PP, JP) => {
+           var RP, AP, fP, sP, gP;
+           const zP = null !== (RP = IP) && void 0 !== RP && RP.readDrawnPosition(SP, wP) ? wP : null;
+           xP && IP && ZP(IP, xP, zP), null === (AP = pP) || void 0 === AP || AP.frame(JP, zP, GP.getView().naughtyEndsAt > performance.now()), GP.frame(JP.cameraHeading, zP), null === (fP = jP) || void 0 === fP || fP.frame(JP), null === (sP = vP) || void 0 === sP || sP.onAfterRen … [truncated]
+         },
+         onReceivedMessageFromServer: (PP, JP) => {
+ ... (35 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L246-L247` → after: `L2334-L2335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR2334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L2334-L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L2334-L2335) · [Before (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L246-L247)

```diff
-         }(bb, Lb, Qb, Yb)
-       }))), "button" in Yb || (Qb.rLb && !Yb.defaultPrevented && Yb.preventDefault(), Qb.stopPropagation && Yb.stopPropagation()))
+         }
+       }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L251-L261` → after: `L2347-L2348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L2347-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L2347-L2348) · [Before (L251-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L251-L261)

```diff
-       return bb ? !Lb : Lb
-     }
-   },
-   42678: (bb, Lb, Qb) => {
-     function Yb(bb, Lb, Qb, Yb, Vb) {
-       var Hb = {};
-       return Object.keys(Yb).forEach((function(bb) {
-         Hb[bb] = Yb[bb]
-       })), Hb.enumerable = !!Hb.enumerable, Hb.configurable = !!Hb.configurable, ("value" in Hb || Hb.initializer) && (Hb.writable = !0), Hb = Qb.slice().reverse().reduce((function(Qb, Yb) {
-         return Yb(bb, Lb, Qb) || Qb
-       }), Hb), Vb && void 0 !== Hb.initializer && (Hb.value = Hb.initializer ? Hb.initializer.call(Vb) : void 0, Hb.initializer = void 0), void 0 === Hb.initializer && (Object.defineProperty(bb, Lb, Hb), Hb = null), Hb
+       const RP = Math.max(PP, JP);
+       return RP < AP ? Math.pow(AP / RP, fP) : 1
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L263-L274` → after: `L2350-L2355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR2350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L2350-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/314.js#L2350-L2355) · [Before (L263-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/314.js#L263-L274)

```diff
-     Qb.d(Lb, {
-       c: () => Yb
-     })
-   },
-   42673: (bb, Lb, Qb) => {
-     function Yb(bb, Lb, Qb, Yb) {
-       Qb && Object.defineProperty(bb, Lb, {
-         enumerable: Qb.enumerable,
-         configurable: Qb.configurable,
-         writable: Qb.writable,
-         value: Qb.initializer ? Qb.initializer.call(Yb) : void 0
-       })
+     const SP = .9;
+ 
+     function GP(PP, JP, RP, AP, fP, sP) {
+       if (!(fP > 0 && fP < sP && JP > 0)) return PP;
+       const GP = 2 * RP * AP * (fP / sP);
+       return GP > 0 ? Math.min(PP, SP * GP / JP) : PP
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L6)

```diff
-   43443: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       default: () => sL
+   43166: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => GP,
+       f: () => sP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L8-L22` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L9-L10) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L8-L22)

```diff
-     const Yb = 2.5,
-       Vb = 1500,
-       Hb = {
-         jingle: 3,
-         scatter: 2,
-         reindeer: 0,
-         mistletoe: 0
-       };
-     var Sb = Qb(73),
-       rb = Qb(3852),
-       fb = Qb(1385),
-       mb = Qb.n(fb),
-       Ab = Qb(40172),
-       Fb = Qb(1477),
-       wb = Qb(1804);
+     var AP = RP(3435);
+     let fP = null;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L24-L31` → after: `L12-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L12-L17) · [Before (L24-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L24-L31)

```diff
-     function Xb(bb, Lb) {
-       (0, Sb.useLayoutEffect)((() => {
-         if (!Lb) return;
-         const Qb = document.documentElement.classList;
-         return Qb.add(bb), () => {
-           Qb.remove(bb)
-         }
-       }), [bb, Lb])
+     function sP(PP) {
+       return null !== fP && PP === fP
+     }
+ 
+     function SP() {
+       this.IPP = !1, this.stopPropagation = !1, this.gPP = !1, this.disabled = !1
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L44-L114` → after: `L20-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L20-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L20-L37) · [Before (L44-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L44-L114)

```diff
-       constructor() {
-         this.round = {
-           wire: ["none"],
-           endsAt: 0
-         }, this.self = {
-           reloadEndsAt: 0,
-           reloadMs: 1,
-           frozenEndsAt: 0,
-           frozenMs: 1,
-           thawing: !1,
-           protectedEndsAt: 0,
-           frost: 0,
-           frostMax: 1
-         }, this.toasts = {
-           plate: null,
-           big: null,
- ... (55 more removed lines; see GitHub link above)
+       constructor(PP, JP) {
+         this.version = "0.7.0";
+         var RP = Object.assign({}, new SP, JP || {});
+         this.element = PP || document, this.IPP = !!RP.IPP, this.stopPropagation = !!RP.stopPropagation, this.gPP = !!RP.gPP, this.disabled = !!RP.disabled, this.filterEvents = (PP, JP) => !0, this.ignoreEvent = PP => !1, this.down = new AP.EventEmitter, this.up = new AP.EventEmi … [truncated]
+           dx: 0,
+           dy: 0,
+           qfP: 0,
+           efP: 0,
+           dfP: 0
+         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
+           lastX: 0,
+           lastY: 0,
+           currID: null
+         }, "loading" !== document.readyState ? wP(this) : document.addEventListener("DOMContentLoaded", (PP => {
+           wP(this)
+         }), {
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L116-L123` → after: `L39-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L39-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L39-L51) · [Before (L116-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L116-L123)

```diff
-       receiveItem(bb) {
-         let [Lb, Qb, Yb, Vb] = bb;
-         this.item = {
-           item: Lb,
-           charges: Qb,
-           endsAt: performance.now() + Yb,
-           ms: Math.max(1, Vb)
-         }, Tb.i.YF(xb, this.item, !0)
+       bind(PP) {
+         for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
+         RP.forEach((JP => {
+           var RP = this._keyBindmap[JP] || [];
+           RP.includes(PP) || (RP.push(PP), this._keyBindmap[JP] = RP)
+         })), this.state[PP] = !!this.state[PP], this.pressCount[PP] = this.pressCount[PP] || 0, this.releaseCount[PP] = this.releaseCount[PP] || 0
+       }
+       unbind(PP) {
+         for (var JP in this._keyBindmap) {
+           var RP = this._keyBindmap[JP],
+             AP = RP.indexOf(PP);
+           AP > -1 && RP.splice(AP, 1)
+         }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L125-L126` → after: `L53-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L53-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L53-L60) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L125-L126)

```diff
-       receiveBoard(bb) {
-         this.board = bb, Tb.i.YF(zb, this.board, !0)
+       getBindings() {
+         var PP = {};
+         for (var JP in this._keyBindmap) {
+           this._keyBindmap[JP].forEach((RP => {
+             PP[RP] = PP[RP] || [], PP[RP].push(JP)
+           }))
+         }
+         return PP
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L128-L129` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L62-L63) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L128-L129)

```diff
-       receiveFrozenBy(bb) {
-         this.frozenBy = bb, Tb.i.YF(sb, this.frozenBy, !0)
+       cg() {
+         lP(this.jPP), lP(this.pressCount), lP(this.releaseCount)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L135-L161` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L68) · [Before (L135-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L135-L161)

```diff
-       let {
-         className: Lb
-       } = bb;
-       return (0, gb.jsx)("svg", {
-         className: Lb,
-         viewBox: "-12 -12 24 24",
-         "aria-hidden": !0,
-         children: (0, gb.jsx)("g", {
-           stroke: "currentColor",
-           strokeWidth: "2.2",
-           strokeLinecap: "round",
-           fill: "none",
-           children: [0, 60, 120].map((bb => (0, gb.jsxs)("g", {
-             transform: `rotate(${bb})`,
-             children: [(0, gb.jsx)("line", {
-               x1: "0",
- ... (11 more removed lines; see GitHub link above)
+       for (var JP in PP) PP[JP] = 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L165-L208` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L72-L78) · [Before (L165-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L165-L208)

```diff
-       let {
-         className: Lb
-       } = bb;
-       return (0, gb.jsxs)("svg", {
-         className: Lb,
-         viewBox: "0 0 24 28",
-         "aria-hidden": !0,
-         children: [(0, gb.jsx)("circle", {
-           cx: "12",
-           cy: "19",
-           r: "7.5",
-           fill: "currentColor"
-         }), (0, gb.jsx)("circle", {
-           cx: "12",
-           cy: "8.5",
-           r: "5",
- ... (28 more removed lines; see GitHub link above)
+       window.addEventListener("keydown", pP.bind(null, PP, !0), !1), window.addEventListener("keyup", pP.bind(null, PP, !1), !1);
+       var JP = {
+         passive: !0
+       };
+       PP.element.addEventListener("touchstart", vP.bind(void 0, PP), {
+         passive: !1
+       }), PP.element.addEventListener("touchend", zP.bind(void 0, PP), JP), PP.element.addEventListener("mousedown", xP.bind(null, PP, !0), JP), window.document.addEventListener("mouseup", xP.bind(null, PP, !1), JP), PP.element.addEventListener("touchmove", LP.bind(null, PP), JP) … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L211-L241` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L84-L85) · [Before (L211-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L211-L241)

```diff
-     function Kb(bb) {
-       let {
-         className: Lb
-       } = bb;
-       return (0, gb.jsxs)("svg", {
-         className: Lb,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: [(0, gb.jsx)("rect", {
-           x: "3",
-           y: "9",
-           width: "18",
-           height: "13",
-           fill: "#d7263d"
-         }), (0, gb.jsx)("rect", {
-           x: "2",
- ... (15 more removed lines; see GitHub link above)
+     function vP(PP, JP) {
+       JP.preventDefault(), yP(JP)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L245-L537` → after: `L89-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L89-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L89-L96) · [Before (L245-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L245-L537)

```diff
-       let {
-         className: Lb
-       } = bb;
-       return (0, gb.jsx)("svg", {
-         className: Lb,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, gb.jsx)("path", {
-           d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
-           fill: "#ffd23f",
-           stroke: "#12202e",
-           strokeWidth: "1.4",
-           strokeLinejoin: "round"
-         })
-       })
-     }
- ... (277 more removed lines; see GitHub link above)
+       let JP = !1;
+       for (let RP = 0; RP < PP.touches.length; ++RP)
+         if (PP.touches[RP].identifier === jP) {
+           JP = !0;
+           break
+         } if (!JP) {
+         const JP = PP.changedTouches[0];
+         IP = JP.clientX, gP = JP.clientY, jP = JP.identifier
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L558-L580` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L100-L101) · [Before (L558-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L558-L580)

```diff
-     function Ib(bb) {
-       const [Lb, Qb] = (0, Sb.useState)(null);
-       return (0, Sb.useLayoutEffect)((() => {
-         if (!bb) return;
-         const Lb = [jb.h, jb.i].map((bb => document.querySelector(`.${bb}`))).filter((bb => null !== bb)),
-           Yb = () => {
-             const Yb = bb.getBoundingClientRect();
-             let Vb = null;
-             for (const bb of Lb) {
-               const Lb = bb.getBoundingClientRect();
-               var Hb;
-               if (Lb.width > 0 && Yb.left < Lb.right + jb.d && Yb.right > Lb.left - jb.d) Vb = Math.max(null !== (Hb = Vb) && void 0 !== Hb ? Hb : 0, Math.ceil(Lb.bottom) + jb.d / 2)
-             }
-             Qb(Vb)
-           };
-         Yb();
- ... (7 more removed lines; see GitHub link above)
+     function zP(PP, JP) {
+       for (var RP = JP.changedTouches, AP = 0; AP < RP.length; ++AP) RP[AP].identifier === jP && (jP = null)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L598-L653` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L104-L109) · [Before (L598-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L598-L653)

```diff
-     function Bb(bb) {
-       let {
-         toast: Lb,
-         team: Qb
-       } = bb;
-       const {
-         t: Yb
-       } = (0, Fb.F)(), Vb = function(bb) {
-         const [, Lb] = (0, Sb.useState)(0);
-         return (0, Sb.useEffect)((() => {
-           const Qb = bb ? bb.until - performance.now() : 0;
-           if (Qb <= 0) return;
-           const Yb = window.setTimeout((() => {
-             Lb((bb => bb + 1))
-           }), Qb);
-           return () => {
- ... (40 more removed lines; see GitHub link above)
+     function pP(PP, JP, RP) {
+       if (!PP.ignoreEvent(RP)) try {
+         hP(PP, RP), JP && RP.isTrusted && !RP.repeat && PP._keyStates[RP.code] && iP(PP, RP.code)
+       } finally {
+         WP(RP.code, JP, PP, RP)
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L656-L669` → after: `L112-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L112-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L112-L127) · [Before (L656-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L656-L669)

```diff
-     function hb(bb) {
-       let {
-         icon: Lb,
-         text: Qb
-       } = bb;
-       return (0, gb.jsxs)("div", {
-         className: "FortsStep",
-         children: [(0, gb.jsx)(ob, {
-           icon: Lb,
-           className: "FortsStepBadge"
-         }), (0, gb.jsx)("span", {
-           children: Qb
-         })]
-       })
+     function xP(PP, JP, RP) {
+       if (!PP.ignoreEvent(RP)) try {
+         hP(PP, RP), YP(PP, RP, RP.button, JP)
+       } finally {
+         ! function(PP, JP, RP) {
+           if ("pointerId" in RP)
+             if (JP) {
+               if (null !== PP._touches.currID) return;
+               PP._touches.currID = RP.pointerId
+             } else {
+               if (PP._touches.currID !== RP.pointerId) return;
+               PP._touches.currID = null
+             } var AP = "button" in RP ? RP.button + 1 : 1;
+           WP("Mouse" + AP, JP, PP, RP)
+         }(PP, JP, RP)
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L748-L783` → after: `L130-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L130-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L130-L145) · [Before (L748-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L748-L783)

```diff
-     function Cb(bb) {
-       let {
-         store: Lb
-       } = bb;
-       const {
-         t: Qb
-       } = (0, Fb.F)(), [Yb, Vb] = (0, wb.h)(zb, Lb.board);
-       return Yb || 0 !== Vb.length ? (0, gb.jsxs)("div", {
-         className: "FortsStarBoard",
-         children: [Yb && (0, gb.jsxs)("div", {
-           className: "FortsStarBoardNext",
-           children: [Qb("snowballFortsHud:nextMapLabel"), (0, gb.jsx)("b", {
-             children: Yb
-           })]
-         }), Vb.length > 0 && (0, gb.jsxs)("div", {
-           className: "FortsStarBoardTitle",
- ... (20 more removed lines; see GitHub link above)
+     function LP(PP, JP) {
+       var RP = JP.movementX || JP.mozMovementX || 0,
+         AP = JP.movementY || JP.mozMovementY || 0;
+       if (JP.touches && 0 === (RP | AP)) {
+         var fP = function(PP) {
+           yP(PP);
+           for (let JP = 0; JP < PP.changedTouches.length; ++JP)
+             if (PP.changedTouches[JP].identifier == jP) {
+               const RP = PP.changedTouches[JP],
+                 AP = [RP.clientX - IP, RP.clientY - gP];
+               return IP = RP.clientX, gP = RP.clientY, AP
+             } return console.error(`Did not find touch id ${jP}`), [0, 0]
+         }(JP);
+         RP = fP[0], AP = fP[1]
+       }
+       PP.jPP.dx += RP, PP.jPP.dy += AP
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L798-L839` → after: `L148-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L148-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L148-L161) · [Before (L798-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L798-L839)

```diff
-     function cb(bb) {
-       let {
-         store: Lb
-       } = bb;
-       const {
-         t: Qb
-       } = (0, Fb.F)(), Yb = (0, wb.h)(xb, Lb.item), Vb = (0, Gb.g)(Yb.endsAt);
-       if (!Yb.item || Vb <= 0) return null;
-       const Sb = Hb[Yb.item];
-       return (0, gb.jsxs)("div", {
-         className: mb()("FortsItemChip", `Item-${Yb.item}`),
-         children: [(0, gb.jsx)(ob, {
-           icon: Yb.item,
-           className: "FortsItemBadge"
-         }), (0, gb.jsxs)("div", {
-           className: "FortsItemBody",
- ... (26 more removed lines; see GitHub link above)
+     function HP(PP, JP) {
+       hP(PP, JP), YP(PP, JP, -1, !1);
+       var RP = 1;
+       switch (JP.deltaMode) {
+         case 0:
+           RP = 1;
+           break;
+         case 1:
+           RP = 12;
+           break;
+         case 2:
+           RP = PP.element.clientHeight || window.innerHeight
+       }
+       PP.jPP.qfP += (JP.deltaX || 0) * RP, PP.jPP.efP += (JP.deltaY || 0) * RP, PP.jPP.dfP += (JP.deltaZ || 0) * RP
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L870-L916` → after: `L164-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L164-L165) · [Before (L870-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L870-L916)

```diff
-     function Ub(bb) {
-       let {
-         store: Lb,
-         reticle: Qb,
-         markers: Yb
-       } = bb;
-       const Vb = (0, wb.h)(kb, Lb.round),
-         Hb = (0, wb.h)(ib, Lb.self),
-         Sb = (0, wb.h)(ab, Lb.toasts),
-         rb = (0, wb.h)(lb, Lb.markers),
-         fb = (0, wb.h)(sb, Lb.frozenBy),
-         mb = "roundEnd" === (0, wb.h)(Nb, Lb.roundEnd).wire[0],
-         Fb = "round" === Vb.wire[0] ? Vb.wire[1] : null;
-       return (0, gb.jsxs)(gb.Fragment, {
-         children: [(0, gb.jsx)(bL, {
-           wire: rb,
- ... (31 more removed lines; see GitHub link above)
+     function ZP(PP, JP) {
+       if (!PP.gPP) return JP.preventDefault(), !1
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L918-L980` → after: `L167-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L167-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L167-L176) · [Before (L918-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L918-L980)

```diff
-     const Zb = (0, Sb.memo)((function(bb) {
-       let {
-         round: Lb,
-         markers: Qb
-       } = bb;
-       const {
-         t: Yb
-       } = (0, Fb.F)(), [Vb, Hb] = (0, Sb.useState)(null), rb = Ib(Vb), fb = "round" === Lb.wire[0] ? Lb.wire[5] : null;
-       if ((0, Sb.useLayoutEffect)((() => {
-           if (!Vb) return;
-           const bb = Vb.querySelector(".FortsClock"),
-             Lb = () => {
-               Qb.setTopBarBottom((null !== bb && void 0 !== bb ? bb : Vb).getBoundingClientRect().bottom), Qb.refreshRootFont()
-             };
-           Lb();
-           const Yb = new ResizeObserver(Lb);
- ... (47 more removed lines; see GitHub link above)
+     var nP = {
+       AltLeft: "altKey",
+       AltRight: "altKey",
+       ControlLeft: "ctrlKey",
+       ControlRight: "ctrlKey",
+       ShiftLeft: "shiftKey",
+       ShiftRight: "shiftKey",
+       MetaLeft: "metaKey",
+       MetaRight: "metaKey"
+     };
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L982-L1006` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L178-L179) · [Before (L982-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L982-L1006)

```diff
-     function nb(bb) {
-       let {
-         round: Lb
-       } = bb;
-       const {
-         t: Qb
-       } = (0, Fb.F)(), Yb = Math.max(0, Math.ceil((0, Gb.g)(Lb.endsAt)));
-       if ("round" !== Lb.wire[0]) return null;
-       const Vb = Lb.wire[5],
-         Hb = "starting" === Vb ? Math.ceil(Lb.wire[4] / 1e3) : Yb;
-       return (0, gb.jsxs)("div", {
-         className: mb()("FortsClock", {
-           Urgent: "starting" !== Vb && Yb <= 10
-         }),
-         children: ["blizzard" === Vb && (0, gb.jsx)("span", {
-           className: "FortsClockTag",
- ... (9 more removed lines; see GitHub link above)
+     function DP(PP, JP) {
+       return !!PP[nP[JP]] || ("AltRight" === JP || "ControlLeft" === JP) && "function" === typeof PP.getModifierState && !0 === PP.getModifierState("AltGraph")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1042-L1069` → after: `L182-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L182-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L182-L193) · [Before (L1042-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L1042-L1069)

```diff
-     function Rb(bb) {
-       let {
-         self: Lb
-       } = bb;
-       const {
-         frost: Qb,
-         frostMax: Yb,
-         frozenEndsAt: Vb
-       } = Lb;
-       return Qb <= 0 || 0 !== Vb ? null : (0, gb.jsxs)(gb.Fragment, {
-         children: [(0, gb.jsx)("div", {
-           className: "FortsChill",
-           style: {
-             opacity: Qb / Yb
-           }
-         }), (0, gb.jsx)("div", {
- ... (12 more removed lines; see GitHub link above)
+     function TP(PP, JP) {
+       for (var RP in PP._modifiersHeldThroughBlur = {}, nP) PP._keyStates[RP] && (PP._modifiersHeldThroughBlur[RP] = !0);
+       JP && JP.isTrusted && function() {
+         try {
+           return window.self !== window.top
+         } catch (PP) {
+           return !0
+         }
+       }() && (clearTimeout(PP._blurRelease), PP._blurRelease = setTimeout((function() {
+         if (!document.hasFocus())
+           for (var JP in PP._modifiersHeldThroughBlur = {}, PP._keyStates) PP._keyStates[JP] && !/^Mouse\d/.test(JP) && iP(PP, JP)
+       }), 160))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1072-L1125` → after: `L196-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L196-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L196-L199) · [Before (L1072-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L1072-L1125)

```diff
-     function db(bb) {
-       let {
-         self: Lb,
-         frozenByName: Qb,
-         markers: Yb
-       } = bb;
-       const {
-         t: Vb
-       } = (0, Fb.F)(), Hb = (0, Gb.g)(Lb.frozenEndsAt), Sb = 0 !== Lb.frozenEndsAt && Hb > 0, rb = (0, Gb.g)(Lb.protectedEndsAt) > 0 && 0 !== Lb.protectedEndsAt;
-       return Xb("FortsStateFrozen", Sb), Sb ? (0, gb.jsxs)("div", {
-         className: mb()("FortsFrozen", {
-           Thawing: Lb.thawing
-         }),
-         children: [(0, gb.jsx)("div", {
-           className: "FortsFrost"
-         }), (0, gb.jsxs)("div", {
- ... (38 more removed lines; see GitHub link above)
+     function hP(PP, JP) {
+       var RP = PP._modifiersHeldThroughBlur;
+       if (RP && JP.isTrusted && document.hasFocus())
+         for (var AP in RP) delete RP[AP], PP._keyStates[AP] && AP !== JP.code && (DP(JP, AP) || iP(PP, AP))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1228-L1272` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L203) · [Before (L1228-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L1228-L1272)

```diff
-       let {
-         toast: Lb,
-         className: Qb
-       } = bb;
-       const Yb = function(bb) {
-         const [, Lb] = (0, Sb.useState)(0);
-         (0, Sb.useEffect)((() => {
-           if (!bb) return;
-           const Qb = [bb.until, bb.until + LL].map((bb => window.setTimeout((() => {
-             Lb((bb => bb + 1))
-           }), Math.max(0, bb - performance.now()))));
-           return () => {
-             for (const bb of Qb) window.clearTimeout(bb)
-           }
-         }), [bb]);
-         const Qb = performance.now();
- ... (29 more removed lines; see GitHub link above)
+       return 1 === PP ? 4 : 2 === PP ? 2 : 1 << PP
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1274-L1457` → after: `L205-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L205-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L205-L212) · [Before (L1274-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L1274-L1457)

```diff
-     var YL = Qb(42103),
-       VL = Qb(42185);
-     const HL = {
-       frozenFriend: 0,
-       crate: 1,
-       present: 2,
-       streak: 3
-     };
-     class SL {
-       constructor(bb, Lb, Qb) {
-         this.api = bb, this.localPlayerId = Lb, this.store = Qb, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1 … [truncated]
-           width: window.innerWidth,
-           height: window.innerHeight
-         }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = rL(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = bb => {
-           this.bar = bb ? {
-             root: bb,
- ... (168 more removed lines; see GitHub link above)
+ 
+     function YP(PP, JP, RP, AP) {
+       var fP = JP.isTrusted && "number" === typeof JP.buttons,
+         sP = PP._maskedPresses || (PP._maskedPresses = {});
+       if (AP && (sP["Mouse" + (RP + 1)] = fP && 0 !== (JP.buttons & aP(RP))), fP && (-1 === RP && 0 !== JP.buttons && (PP._wheelButtonsReported = !0), -1 !== RP || PP._wheelButtonsReported))
+         for (var SP = 0; SP < 5; SP++) {
+           var GP = "Mouse" + (SP + 1);
+           SP === RP || !sP[GP] || !PP._keyStates[GP] || JP.buttons & aP(SP) || (sP[GP] = !1, iP(PP, GP))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1470-L1526` → after: `L215-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L215-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L215-L227) · [Before (L1470-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L1470-L1526)

```diff
-     const rL = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
-       fL = bb => `${Math.max(0,(100-bb)/100*1.5).toFixed(1)}s`,
-       mL = "FortsHudActive";
-     class AL {
-       constructor(bb, Lb, Qb) {
-         this.api = bb, this.localPlayerId = Lb, this.store = Qb, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = bb => {
-           this.element = bb, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
-         }, this.bindFrost = bb => {
-           this.frostElement = bb
-         }, document.body.classList.add(mL)
-       }
-       frame() {
-         const bb = this.element;
-         if (!bb) return;
-         const Lb = performance.now(),
-           {
- ... (41 more removed lines; see GitHub link above)
+ 
+     function iP(PP, JP) {
+       const RP = {
+           code: JP,
+           preventDefault: () => {},
+           stopPropagation: () => {}
+         },
+         AP = fP;
+       fP = RP;
+       try {
+         WP(JP, !1, PP, RP)
+       } finally {
+         fP = AP
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1529-L1601` → after: `L230-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L230-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L230-L247) · [Before (L1529-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L1529-L1601)

```diff
-     var FL = Qb(3524),
-       wL = Qb(111);
-     const XL = [22, 7, 22],
-       GL = [6, 8],
-       TL = .35,
-       kL = 1 / .6,
-       iL = {
-         light: 30,
-         heavy: 120
-       },
-       aL = {
-         light: 12,
-         heavy: 50
-       };
-     class lL {
-       constructor(bb) {
- ... (57 more removed lines; see GitHub link above)
+ 
+     function WP(PP, JP, RP, AP) {
+       var fP = RP._keyBindmap[PP];
+       fP && (mP(RP._keyStates[PP], JP) && (RP._keyStates[PP] = JP, fP.forEach((PP => {
+         (!RP.filterEvents || RP.filterEvents(AP, PP)) && function(PP, JP, RP, AP) {
+           var fP = JP ? RP.pressCount : RP.releaseCount;
+           fP[PP] = (fP[PP] || 0) + 1;
+           var sP = RP._bindPressCount[PP] || 0;
+           (sP += JP ? 1 : -1) < 0 && (sP = 0);
+           RP._bindPressCount[PP] = sP;
+           var SP = RP.state[PP];
+           if (mP(SP, sP)) {
+             RP.state[PP] = sP > 0;
+             var GP = JP ? RP.down : RP.up;
+             RP.disabled || GP.emit(PP, AP)
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1603-L1639` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L249-L251) · [Before (L1603-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L1603-L1639)

```diff
-     class NL {
-       constructor(bb) {
-         this.api = bb, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
-       }
-       add(bb, Lb, Qb) {
-         const Yb = document.createElement("div");
-         Yb.className = Qb ? "FortsSplat Froze" : "FortsSplat", Yb.hidden = !0;
-         for (let Vb = 0; Vb < 8; Vb++) {
-           const bb = document.createElement("i");
-           bb.style.rotate = 45 * Vb + "deg", Yb.append(bb)
-         }
-         if (Qb) {
-           const bb = document.createElement("b");
-           bb.textContent = "FROZEN!", Yb.append(bb)
-         }
-         this.root.append(Yb), this.splats.push({
- ... (21 more removed lines; see GitHub link above)
+ 
+     function mP(PP, JP) {
+       return PP ? !JP : JP
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1641-L1705` → after: `L253-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L253-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/315.js#L253-L274) · [Before (L1641-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/315.js#L1641-L1705)

```diff
-     const sL = function(bb, Lb, Qb, Yb) {
-       let {
-         localPlayerId: Vb
-       } = Yb;
-       const Hb = new Pb;
-       let fb = null,
-         mb = null,
-         Ab = null;
-       const Fb = new lL(Hb);
-       let wb = null,
-         Xb = null;
-       return {
-         onCreate: bb => {
-           wb = bb, fb = new AL(bb, Vb, Hb), mb = new SL(bb, Vb, Hb), Ab = new NL(bb), Xb = (0, rb.J)((0, Sb.createElement)(Ub, {
-             store: Hb,
-             reticle: fb,
- ... (49 more removed lines; see GitHub link above)
+   },
+   43054: (PP, JP, RP) => {
+     function AP(PP, JP, RP, AP, fP) {
+       var sP = {};
+       return Object.keys(AP).forEach((function(PP) {
+         sP[PP] = AP[PP]
+       })), sP.enumerable = !!sP.enumerable, sP.configurable = !!sP.configurable, ("value" in sP || sP.initializer) && (sP.writable = !0), sP = RP.slice().reverse().reduce((function(RP, AP) {
+         return AP(PP, JP, RP) || RP
+       }), sP), fP && void 0 !== sP.initializer && (sP.value = sP.initializer ? sP.initializer.call(fP) : void 0, sP.initializer = void 0), void 0 === sP.initializer && (Object.defineProperty(PP, JP, sP), sP = null), sP
+     }
+     RP.d(JP, {
+       e: () => AP
+     })
+   },
+   43052: (PP, JP, RP) => {
+     function AP(PP, JP, RP, AP) {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L4-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L222) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/316.js#L4)

```diff
-   43670: (bb, Lb, Qb) => {
+   45387: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => vP,
+       i: () => wP,
+       m: () => gP
+     });
+     var AP = RP(43070),
+       fP = RP(2412),
+       sP = RP(1551),
+       SP = RP(45149),
+       GP = RP(45156),
+       lP = RP(45168);
+     const wP = new AP.e;
+     let IP = {};
+ 
+     function gP(PP) {
+ ... (203 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L43-L52` → after: `L228-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L228-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/316.js#L228-L249) · [Before (L43-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/316.js#L43-L52)

```diff
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
-       }
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
+         this.members = new Map
+       }
+       apply(PP) {
+         const JP = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const AP of PP.GP) {
+           let PP = this.members.get(AP.lP);
+           if (PP || (PP = {
+               name: null,
+               settings: {}
+             }, this.members.set(AP.lP, PP), JP.added.push(AP.lP)), null !== AP.wP && (PP.name = AP.wP), null !== AP.IP || AP.gP.length > 0) {
+             const RP = null === AP.IP ? {} : JSON.parse(AP.IP);
+             Object.assign(PP.settings, RP);
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L54-L65` → after: `L251-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L251-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/316.js#L251-L256) · [Before (L54-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/316.js#L54-L65)

```diff
-       }
-       putRecording(bb) {
-         this.write(["recordings"], (Lb => {
-           Lb.objectStore("recordings").put(bb)
-         }))
-       }
-       putVideoSequence(bb, Lb, Qb) {
-         this.write(["recordings", "videoSequences"], (Yb => {
-           Yb.objectStore("recordings").put(bb), Yb.objectStore("videoSequences").put({
-             recordingId: bb.recordingId,
-             segmentId: Lb,
-             sequence: Qb
+         for (const AP of PP.jP) {
+           const PP = this.members.get(AP);
+           var RP;
+           if (PP) this.members.delete(AP), JP.removed.push({
+             playerId: AP,
+             name: null !== (RP = PP.name) && void 0 !== RP ? RP : void 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L172-L388` → after: `L259-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L259-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/316.js#L259-L271) · [Before (L172-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/316.js#L172-L388)

```diff
-       }
-       async deleteRecording(bb) {
-         const Lb = (await this.open()).transaction([...Vb], "readwrite");
-         Lb.objectStore("recordings").delete(bb);
-         for (const Qb of Vb.slice(1)) Lb.objectStore(Qb).delete(rb(bb));
-         await Sb(Lb)
-       }
-       async forgetSent(bb, Lb) {
-         const Qb = (await this.open()).transaction([...Vb], "readwrite"),
-           {
-             recordingId: Yb
-           } = bb;
-         Qb.objectStore("recordings").put(bb);
-         for (const Vb of Lb.videoSegmentIds) Qb.objectStore("videoHeaders").delete([Yb, Vb]), Qb.objectStore("videoChunks").delete(fb(Yb, Vb)), Qb.objectStore("videoSequences").delete([Yb, Vb]), Qb.objectStore("videoProgress").delete([Yb, Vb]);
-         for (const Vb of Lb.telemetrySequences) Qb.objectStore("telemetry").delete([Yb, Vb]);
-         for (const Vb of Lb.domSequences) Qb.objectStore("dom").delete([Yb, Vb]);
- ... (201 more removed lines; see GitHub link above)
+         return JP
+       }
+       has(PP) {
+         return this.members.has(PP)
+       }
+       ids() {
+         return [...this.members.keys()]
+       }
+       getName(PP) {
+         var JP, RP;
+         return null !== (JP = null === (RP = this.members.get(PP)) || void 0 === RP ? void 0 : RP.name) && void 0 !== JP ? JP : void 0
+       }
+       getSettings(PP) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L390-L557` → after: `L273-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/316.js#L273-L275) · [Before (L390-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/316.js#L390-L557)

```diff
-         let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = bb, this.deadline = void 0, this.relay = void 0, this.deadline = Qb.deadline, this.relay = null !== (Lb = Qb.relay) && void 0 !== Lb ? Lb : null
-       }
-       requestPutUrl(bb) {
-         return this.presign(bb)
-       }
-       requestPostTargets(bb) {
-         return this.presign(bb)
-       }
-       async presign(bb) {
-         const Lb = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
-           },
-           body: JSON.stringify(bb),
- ... (152 more removed lines; see GitHub link above)
+         return null === (JP = this.members.get(PP)) || void 0 === JP ? void 0 : JP.settings
+       }
+       getSetting(PP, JP) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L559-L821` → after: `L277-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L277-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/316.js#L277-L282) · [Before (L559-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/316.js#L559-L821)

```diff
-         this.failure ??= bb, this.stopWatchdog(), null === (Lb = this.worker) || void 0 === Lb || Lb.terminate(), this.worker = null;
-         for (const {
-             reject: Qb
-           }
-           of this.waiting.values()) Qb(bb);
-         this.waiting.clear()
-       }
-     }
-   },
-   43557: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Vb
-     });
-     var Yb = Qb(43566);
- 
-     function Vb(bb) {
- ... (247 more removed lines; see GitHub link above)
+         return null === (RP = this.members.get(PP)) || void 0 === RP ? void 0 : RP.settings[JP]
+       }
+       clear() {
+         this.members.clear()
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L4-L7)

```diff
-   43697: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => im,
-       f: () => WX
+   43822: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => nJ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L8-L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L9)

```diff
-     const Yb = "0.9.4",
+     const AP = 2.5,
+       fP = 1500,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11-L14` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L11-L14) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L11-L14)

```diff
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: Yb
+         jingle: 3,
+         scatter: 2,
+         reindeer: 0,
+         mistletoe: 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L16-L131` → after: `L16-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L16-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L16-L22) · [Before (L16-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L16-L131)

```diff
-     var Hb = Vb;
-     const Sb = "$early_access_features",
-       rb = "$active_feature_flags",
-       fb = "$feature_flag_details",
-       mb = "$feature_flag_errors",
-       Ab = "$feature_flag_evaluated_at",
-       Fb = "$feature_flag_request_id",
-       wb = "$minimal_flag_called_events",
-       Xb = "$enabled_feature_flags",
-       Gb = "$stored_group_properties",
-       Tb = "$stored_person_properties",
-       kb = "$flag_call_reported",
-       ib = "$flag_call_reported_session_id",
-       ab = "$feature_flag_payloads",
-       lb = "$override_feature_flags",
-       Nb = "$override_feature_flag_payloads",
- ... (100 more removed lines; see GitHub link above)
+     var SP = RP(71),
+       GP = RP(3902),
+       lP = RP(1337),
+       wP = RP.n(lP),
+       IP = RP(40473),
+       gP = RP(1442),
+       jP = RP(1781);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L134-L188` → after: `L25-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L25-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L25-L132) · [Before (L134-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L134-L188)

```diff
-       return -1 !== bb.indexOf(Lb)
-     }
-     const XQ = function(bb) {
-         return bb.trim()
-       },
-       GQ = function(bb) {
-         return bb.replace(/^\$/, "")
-       };
- 
-     function TQ(bb) {
-       var Lb;
-       const Qb = [];
-       return null !== (Lb = JSON.stringify(bb, (function(bb, Lb) {
-         if ("bigint" == typeof Lb) return Lb.toString();
-         if ("function" != typeof Lb && "symbol" != typeof Lb) {
-           if (Lb instanceof Error) return {
- ... (39 more removed lines; see GitHub link above)
+       (0, SP.useLayoutEffect)((() => {
+         if (!JP) return;
+         const RP = document.documentElement.classList;
+         return RP.add(PP), () => {
+           RP.remove(PP)
+         }
+       }), [PP, JP])
+     }
+     var yP = RP(40511),
+       zP = RP(23);
+     const pP = "fortsRoundChanged",
+       xP = "fortsSelfChanged",
+       LP = "fortsToastChanged",
+       HP = "fortsMarkersChanged",
+       ZP = "fortsRoundEndChanged",
+       nP = "fortsFrozenByChanged",
+ ... (92 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L191-L195` → after: `L135-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L135-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L135-L161) · [Before (L191-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L191-L195)

```diff
-       return null === bb || "object" != typeof bb
-     }
- 
-     function EQ(bb, Lb) {
-       return {}.toString.call(bb) === `[object ${Lb}]`
+       let {
+         className: JP
+       } = PP;
+       return (0, aP.jsx)("svg", {
+         className: JP,
+         viewBox: "-12 -12 24 24",
+         "aria-hidden": !0,
+         children: (0, aP.jsx)("g", {
+           stroke: "currentColor",
+           strokeWidth: "2.2",
+           strokeLinecap: "round",
+           fill: "none",
+           children: [0, 60, 120].map((PP => (0, aP.jsxs)("g", {
+             transform: `rotate(${PP})`,
+             children: [(0, aP.jsx)("line", {
+               x1: "0",
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L199-L208` → after: `L165-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L165-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L165-L208) · [Before (L199-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L199-L208)

```diff
-       switch ({}.toString.call(bb)) {
-         case "[object Error]":
-         case "[object Exception]":
-         case "[object DOMException]":
-         case "[object DOMError]":
-         case "[object WebAssembly.Exception]":
-           return !0;
-         default:
-           return hQ(bb, Error)
-       }
+       let {
+         className: JP
+       } = PP;
+       return (0, aP.jsxs)("svg", {
+         className: JP,
+         viewBox: "0 0 24 28",
+         "aria-hidden": !0,
+         children: [(0, aP.jsx)("circle", {
+           cx: "12",
+           cy: "19",
+           r: "7.5",
+           fill: "currentColor"
+         }), (0, aP.jsx)("circle", {
+           cx: "12",
+           cy: "8.5",
+           r: "5",
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L212-L233` → after: `L212-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L212-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L212-L241) · [Before (L212-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L212-L233)

```diff
-       return "u" > typeof Event && hQ(bb, Event)
-     }
- 
-     function hQ(bb, Lb) {
-       try {
-         return bb instanceof Lb
-       } catch (bb) {
-         return !1
-       }
-     }
-     const tQ = [!0, "true", 1, "1", "yes"],
-       CQ = bb => wQ(tQ, bb),
-       qQ = [!1, "false", 0, "0", "no"];
- 
-     function uQ(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
-       try {
- ... (6 more removed lines; see GitHub link above)
+       let {
+         className: JP
+       } = PP;
+       return (0, aP.jsxs)("svg", {
+         className: JP,
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: [(0, aP.jsx)("rect", {
+           x: "3",
+           y: "9",
+           width: "18",
+           height: "13",
+           fill: "#d7263d"
+         }), (0, aP.jsx)("rect", {
+           x: "2",
+           y: "6",
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L237-L275` → after: `L245-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L245-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L245-L259) · [Before (L237-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L237-L275)

```diff
-       return function() {
-         var Lb = this,
-           Qb = arguments;
-         return new Promise((function(Yb, Vb) {
-           var Hb = bb.apply(Lb, Qb);
- 
-           function Sb(bb) {
-             uQ(Hb, Yb, Vb, Sb, rb, "next", bb)
-           }
- 
-           function rb(bb) {
-             uQ(Hb, Yb, Vb, Sb, rb, "throw", bb)
-           }
-           Sb(void 0)
-         }))
-       }
- ... (23 more removed lines; see GitHub link above)
+       let {
+         className: JP
+       } = PP;
+       return (0, aP.jsx)("svg", {
+         className: JP,
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: (0, aP.jsx)("path", {
+           d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
+           fill: "#ffd23f",
+           stroke: "#12202e",
+           strokeWidth: "1.4",
+           strokeLinejoin: "round"
+         })
+       })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L277-L357` → after: `L261-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L261-L264) · [Before (L277-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L277-L357)

```diff
-     var ZQ = class {
-       constructor(bb) {
-         this._buckets = {}, this._onBucketRateLimited = bb._onBucketRateLimited, this._bucketSize = UQ(bb.bucketSize, 0, 100, bb._logger), this._refillRate = UQ(bb.refillRate, 0, this._bucketSize, bb._logger), this._refillInterval = UQ(bb.refillInterval, 0, 864e5, bb._logger)
-       }
-       _applyRefill(bb, Lb) {
-         const Qb = Math.floor((Lb - bb.lastAccess) / this._refillInterval);
-         Qb > 0 && (bb.tokens = Math.min(bb.tokens + Qb * this._refillRate, this._bucketSize), bb.lastAccess = bb.lastAccess + Qb * this._refillInterval)
-       }
-       consumeRateLimit(bb) {
-         var Lb;
-         const Qb = Date.now(),
-           Yb = String(bb);
-         let Vb = this._buckets[Yb];
-         return Vb ? this._applyRefill(Vb, Qb) : (Vb = {
-           tokens: this._bucketSize,
-           lastAccess: Qb
- ... (65 more removed lines; see GitHub link above)
+     const OP = {
+       gift: {
+         Icon: WP,
+         fill: "Gold"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L359-L366` → after: `L266-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L266-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L266-L305) · [Before (L359-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L359-L366)

```diff
-       WY = function(bb, Lb, Qb, Yb) {
-         Lb = Lb || "";
-         const Vb = function(bb) {
-           return (null == bb ? void 0 : bb.brave) ? jY : null
-         }(Qb);
-         return Vb || ((null == Yb ? void 0 : Yb.detectGoogleSearchApp) && wQ(bb, "GSA/") ? BY : wQ(bb, " OPR/") && wQ(bb, "Mini") ? "Opera Mini" : wQ(bb, " OPR/") ? mY : cY.test(bb) ? YY : wQ(bb, "IEMobile") || wQ(bb, "WPDesktop") ? fY : wQ(bb, "OculusBrowser") ? gY : wQ(bb, "Sam … [truncated]
-           return wQ(bb, QY) && !wQ(bb, HY) && !wQ(bb, vQ)
-         }(bb))(bb, Lb) ? wQ(bb, nQ) ? iY : QY : wQ(bb, "PaleMoon/") ? MY : wQ(bb, "Waterfox/") ? oY : wQ(bb, FY) ? FY : wQ(bb, "MSIE") || wQ(bb, "Trident/") ? rY : wQ(bb, "Gecko") ? FY : "")
+       crate: {
+         Icon: function(PP) {
+           let {
+             className: JP
+           } = PP;
+           return (0, aP.jsxs)("svg", {
+             className: JP,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, aP.jsx)("rect", {
+               x: "3",
+               y: "4",
+               width: "18",
+               height: "16",
+               fill: "#c98a4b",
+               stroke: "#12202e",
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L368-L396` → after: `L307-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L307-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L307-L344) · [Before (L368-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L368-L396)

```diff
-       DY = {
-         [fY]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
-         [AY]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
-         [HY]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
-         [SY]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
-         "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
-         [QY]: [hY],
-         [iY]: [hY],
-         [mY]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
-         [FY]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
-         [wY]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
-         [PY]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
-         [YY]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), hY],
-         [kY]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
-         [VY]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
-         [gY]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
- ... (13 more removed lines; see GitHub link above)
+       jingle: {
+         Icon: function(PP) {
+           let {
+             className: JP
+           } = PP;
+           return (0, aP.jsxs)("svg", {
+             className: JP,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, aP.jsx)("path", {
+               d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
+               fill: "#ffcc4d",
+               stroke: "#12202e",
+               strokeWidth: "1.4",
+               strokeLinejoin: "round"
+             }), (0, aP.jsx)("path", {
+ ... (22 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L398-L406` → after: `L346-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L346-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L346-L376) · [Before (L398-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L398-L406)

```diff
-       UY = function(bb, Lb, Qb, Yb) {
-         const Vb = WY(bb, Lb, Qb, Yb),
-           Hb = DY[Vb];
-         if (zQ(Hb)) return null;
-         for (let Sb = 0; Hb.length > Sb; Sb++) {
-           const Lb = bb.match(Hb[Sb]);
-           if (Lb) return parseFloat(Lb[Lb.length - 2])
-         }
-         return null
+       scatter: {
+         Icon: function(PP) {
+           let {
+             className: JP
+           } = PP;
+           return (0, aP.jsxs)("svg", {
+             className: JP,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, aP.jsx)("path", {
+               d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
+               stroke: "#12202e",
+               strokeWidth: "5.6",
+               strokeLinecap: "round",
+               fill: "none"
+             }), (0, aP.jsx)("path", {
+ ... (15 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L408-L442` → after: `L378-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L378-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L378-L425) · [Before (L408-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L408-L442)

```diff
-       ZY = [
-         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), bb => [TY, bb && bb[1] || ""]],
-         [new RegExp(XY, "i"), [XY, ""]],
-         [new RegExp(GY, "i"), [GY, ""]],
-         [cY, [YY, ""]],
-         [new RegExp(aY, "i"), (bb, Lb) => {
-           if (/Phone/.test(Lb) || /WPDesktop/.test(Lb)) return [lY, ""];
-           if (new RegExp(nQ).test(Lb) && !/IEMobile\b/.test(Lb)) return ["Windows Mobile", ""];
-           const Qb = /Windows NT ([0-9.]+)/i.exec(Lb);
-           if (Qb && Qb[1]) {
-             let bb = yY[Qb[1]] || "";
-             return /arm/i.test(Lb) && (bb = "RT"), [aY, bb]
-           }
-           return [aY, ""]
-         }],
-         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, bb => bb && bb[3] ? ["iOS", [bb[3], bb[4], bb[5] || "0"].join(".")] : ["iOS", ""]],
- ... (19 more removed lines; see GitHub link above)
+       reindeer: {
+         Icon: function(PP) {
+           let {
+             className: JP
+           } = PP;
+           return (0, aP.jsxs)("svg", {
+             className: JP,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, aP.jsxs)("g", {
+               stroke: "#b9773e",
+               strokeWidth: "2.2",
+               strokeLinecap: "round",
+               fill: "none",
+               children: [(0, aP.jsx)("path", {
+                 d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
+ ... (32 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L444-L445` → after: `L427-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L427-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L427-L476) · [Before (L444-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L444-L445)

```diff
-       vY = function(bb) {
-         return uY.test(bb) ? XY : qY.test(bb) ? GY : CY.test(bb) ? TY : new RegExp(sY, "i").test(bb) ? sY : new RegExp("(Windows Phone|WPDesktop)", "i").test(bb) ? lY : /iPad/.test(bb) ? bY : /iPod/.test(bb) ? "iPod Touch" : /iPhone/.test(bb) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\ … [truncated]
+       mistletoe: {
+         Icon: function(PP) {
+           let {
+             className: JP
+           } = PP;
+           return (0, aP.jsxs)("svg", {
+             className: JP,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, aP.jsx)("path", {
+               d: "M12 2 L12 8",
+               stroke: "#c8102e",
+               strokeWidth: "2",
+               strokeLinecap: "round"
+             }), (0, aP.jsx)("path", {
+               d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
+ ... (34 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L447-L451` → after: `L478-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L478-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L478-L499) · [Before (L447-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L447-L451)

```diff
-       RY = function(bb, Lb) {
-         var Qb;
-         const Yb = vY(bb);
-         return Yb === bY || Yb === dQ || "Kobo" === Yb || "Kindle Fire" === Yb || Yb === zY ? RQ : Yb === XY || Yb === TY || Yb === GY || Yb === sY ? "Console" : Yb === LY ? "Wearable" : Yb ? nQ : "Android" === (null == Lb ? void 0 : Lb.userAgentDataPlatform) && (null !== (Qb = n … [truncated]
-         var Vb, Hb, Sb
+       warm: {
+         Icon: function(PP) {
+           let {
+             className: JP
+           } = PP;
+           return (0, aP.jsxs)("svg", {
+             className: JP,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, aP.jsx)("path", {
+               d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
+               fill: "#ff7a1a",
+               stroke: "#12202e",
+               strokeWidth: "1.4",
+               strokeLinejoin: "round"
+             }), (0, aP.jsx)("path", {
+ ... (6 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L453-L539` → after: `L501-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L501-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L501-L537) · [Before (L453-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L453-L539)

```diff
-       dY = /\bFBAV\/(\d+(?:\.\d+)*)/i,
-       bV = [
-         [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
-         [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
-         [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", dY],
-         [/\bFBAN\/EMA\b/i, "Facebook Lite", dY],
-         [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", dY],
-         [/\bLinkedInApp(?:\]?\/(\d+(?:\.\d+)*))?\b/i, "LinkedIn"],
-         [/\bTwitter(?:Android| for (?:iPhone|iPad|Android))(?:\/(\d+(?:\.\d+)*))?\b/i, "Twitter"],
-         [/\b(?:musical_ly|trill)(?:[_/](\d+\.\d+(?:\.\d+)*))?(?=\b|_)/i, "TikTok", /\bapp_version\/(\d+(?:\.\d+)*)/i],
-         [/\b(?:MicroMessenger|WeChat)\/(\d+(?:\.\d+)*)?/i, "WeChat"],
-         [/\bLine\/(\d+(?:\.\d+)*)?/i, "Line"],
-         [/\bGSA\/(\d+(?:\.\d+)*)?/i, "Google"],
-         [/\[Pinterest\/(?:iOS|Android)\b|\bPinterest(?: for (?:Android(?: Tablet)?|iOS))?\/(\d+(?:\.\d+)*)/i, "Pinterest"],
-         [/\b(?:WA4A|WAiOS)\/(\d+(?:\.\d+)*)?/i, "WhatsApp"],
-         [/\bSnapchat[ /](\d+(?:\.\d+)*)?/i, "Snapchat"],
- ... (71 more removed lines; see GitHub link above)
+       snowflake: {
+         Icon: YP,
+         fill: "Ice"
+       },
+       snowman: {
+         Icon: iP,
+         fill: "Ice"
+       },
+       star: {
+         Icon: mP,
+         fill: "Pine"
+       },
+       wall: {
+         Icon: function(PP) {
+           let {
+             className: JP
+ ... (21 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L544-L559` → after: `L541-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L541-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L541-L554) · [Before (L544-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L544-L559)

```diff
-     function fV(bb, Lb) {
-       return "string" == typeof(Qb = bb) && rV.test(Qb) ? bb : Lb();
-       var Qb
-     }
- 
-     function mV(bb, Lb) {
-       const Qb = new Error(Lb);
-       try {
-         Object.defineProperty(Qb, "name", {
-           value: bb,
-           writable: !0,
-           enumerable: !0,
-           configurable: !0
-         })
-       } catch (bb) {}
-       return Qb
+     function rP(PP) {
+       let {
+         icon: JP,
+         className: RP
+       } = PP;
+       if (!JP || !(JP in OP)) return null;
+       const {
+         Icon: AP,
+         fill: fP
+       } = OP[JP];
+       return (0, aP.jsx)("div", {
+         className: `FortsBadge Fill-${fP}${RP?` ${RP}`:""}`,
+         children: (0, aP.jsx)(AP, {})
+       })
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L563` → after: `L559-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L559-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L559-L580) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L563)

```diff
-       return bb ? bb.split("#")[0] : bb
+       const [JP, RP] = (0, SP.useState)(null);
+       return (0, SP.useLayoutEffect)((() => {
+         if (!PP) return;
+         const JP = [XP.h, XP.l].map((PP => document.querySelector(`.${PP}`))).filter((PP => null !== PP)),
+           AP = () => {
+             const AP = PP.getBoundingClientRect();
+             let fP = null;
+             for (const PP of JP) {
+               const JP = PP.getBoundingClientRect();
+               var sP;
+               if (JP.width > 0 && AP.left < JP.right + XP.e && AP.right > JP.left - XP.e) fP = Math.max(null !== (sP = fP) && void 0 !== sP ? sP : 0, Math.ceil(JP.bottom) + XP.e / 2)
+             }
+             RP(fP)
+           };
+         AP();
+         const fP = new ResizeObserver(AP);
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L567-L571` → after: `L599-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L599-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L599-L653) · [Before (L567-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L567-L571)

```diff
-       try {
-         return bb()
-       } catch (bb) {
-         return
-       }
+       let {
+         toast: JP,
+         team: RP
+       } = PP;
+       const {
+         t: AP
+       } = (0, gP.A)(), fP = function(PP) {
+         const [, JP] = (0, SP.useState)(0);
+         return (0, SP.useEffect)((() => {
+           const RP = PP ? PP.until - performance.now() : 0;
+           if (RP <= 0) return;
+           const AP = window.setTimeout((() => {
+             JP((PP => PP + 1))
+           }), RP);
+           return () => {
+             window.clearTimeout(AP)
+ ... (39 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L574-L576` → after: `L656-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L656-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L656-L669) · [Before (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L574-L576)

```diff
-     function wV(bb, Lb) {
-       const Qb = setTimeout(bb, Lb);
-       return null != Qb && Qb.unref && (null == Qb || Qb.unref()), Qb
+     function kP(PP) {
+       let {
+         icon: JP,
+         text: RP
+       } = PP;
+       return (0, aP.jsxs)("div", {
+         className: "FortsStep",
+         children: [(0, aP.jsx)(rP, {
+           icon: JP,
+           className: "FortsStepBadge"
+         }), (0, aP.jsx)("span", {
+           children: RP
+         })]
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L579-L580` → after: `L748-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L748-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L748-L783) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L579-L580)

```diff
-     function XV(bb, Lb, Qb) {
-       return GV.apply(this, arguments)
+     function eP(PP) {
+       let {
+         store: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, gP.A)(), [AP, fP] = (0, jP.l)(TP, JP.board);
+       return AP || 0 !== fP.length ? (0, aP.jsxs)("div", {
+         className: "FortsStarBoard",
+         children: [AP && (0, aP.jsxs)("div", {
+           className: "FortsStarBoardNext",
+           children: [RP("snowballFortsHud:nextMapLabel"), (0, aP.jsx)("b", {
+             children: AP
+           })]
+         }), fP.length > 0 && (0, aP.jsxs)("div", {
+           className: "FortsStarBoardTitle",
+ ... (20 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L583-L592` → after: `L798-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L798-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L798-L834) · [Before (L583-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L583-L592)

```diff
-     function GV() {
-       return (GV = cQ((function*(bb, Lb, Qb) {
-         let Yb;
-         try {
-           return yield Promise.race([bb, new Promise(((bb, Vb) => {
-             Yb = wV((() => {
-               try {
-                 null == Qb || Qb(), bb()
-               } catch (bb) {
-                 Vb(bb)
+     function BP(PP) {
+       let {
+         store: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, gP.A)(), AP = (0, jP.l)(DP, JP.item), fP = (0, yP.e)(AP.endsAt);
+       if (!AP.item || fP <= 0) return null;
+       const SP = sP[AP.item];
+       return (0, aP.jsxs)("div", {
+         className: wP()("FortsItemChip", `Item-${AP.item}`),
+         children: [(0, aP.jsx)(rP, {
+           icon: AP.item,
+           className: "FortsItemBadge"
+         }), (0, aP.jsxs)("div", {
+           className: "FortsItemBody",
+ ... (21 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L594-L599` → after: `L836-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L836-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L836-L839) · [Before (L594-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L594-L599)

```diff
-             }), Lb)
-           }))])
-         } finally {
-           clearTimeout(Yb)
-         }
-       }))).apply(this, arguments)
+             })
+           })]
+         })]
+       }, `${AP.item}${AP.endsAt}`)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L603-L607` → after: `L871-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L871-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L871-L916) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L603-L607)

```diff
-       return TV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(bb) {
-         return typeof bb
-       } : function(bb) {
-         return bb && "function" == typeof Symbol && bb.constructor === Symbol && bb !== Symbol.prototype ? "symbol" : typeof bb
-       }, TV(bb)
+       let {
+         store: JP,
+         reticle: RP,
+         markers: AP
+       } = PP;
+       const fP = (0, jP.l)(pP, JP.round),
+         sP = (0, jP.l)(xP, JP.self),
+         SP = (0, jP.l)(LP, JP.toasts),
+         GP = (0, jP.l)(HP, JP.markers),
+         lP = (0, jP.l)(nP, JP.frozenBy),
+         wP = "roundEnd" === (0, jP.l)(ZP, JP.roundEnd).wire[0],
+         gP = "round" === fP.wire[0] ? fP.wire[1] : null;
+       return (0, aP.jsxs)(aP.Fragment, {
+         children: [(0, aP.jsx)(PJ, {
+           wire: GP,
+           markers: AP
+ ... (30 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L610-L628` → after: `L982-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L982-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L982-L1006) · [Before (L610-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L610-L628)

```diff
-     function kV(bb, Lb, Qb) {
-       return (Lb = function(bb) {
-         var Lb = function(bb) {
-           if ("object" != TV(bb) || !bb) return bb;
-           var Lb = bb[Symbol.toPrimitive];
-           if (void 0 !== Lb) {
-             var Qb = Lb.call(bb, "string");
-             if ("object" != TV(Qb)) return Qb;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(bb)
-         }(bb);
-         return "symbol" == TV(Lb) ? Lb : Lb + ""
-       }(Lb)) in bb ? Object.defineProperty(bb, Lb, {
-         value: Qb,
-         enumerable: !0,
- ... (3 more removed lines; see GitHub link above)
+     function bP(PP) {
+       let {
+         round: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, gP.A)(), AP = Math.max(0, Math.ceil((0, yP.e)(JP.endsAt)));
+       if ("round" !== JP.wire[0]) return null;
+       const fP = JP.wire[5],
+         sP = "starting" === fP ? Math.ceil(JP.wire[4] / 1e3) : AP;
+       return (0, aP.jsxs)("div", {
+         className: wP()("FortsClock", {
+           Urgent: "starting" !== fP && AP <= 10
+         }),
+         children: ["blizzard" === fP && (0, aP.jsx)("span", {
+           className: "FortsClockTag",
+ ... (9 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L631-L639` → after: `L1042-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1042-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1042-L1069) · [Before (L631-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L631-L639)

```diff
-     function iV(bb, Lb) {
-       var Qb = Object.keys(bb);
-       if (Object.getOwnPropertySymbols) {
-         var Yb = Object.getOwnPropertySymbols(bb);
-         Lb && (Yb = Yb.filter((function(Lb) {
-           return Object.getOwnPropertyDescriptor(bb, Lb).enumerable
-         }))), Qb.push.apply(Qb, Yb)
-       }
-       return Qb
+     function EP(PP) {
+       let {
+         self: JP
+       } = PP;
+       const {
+         frost: RP,
+         frostMax: AP,
+         frozenEndsAt: fP
+       } = JP;
+       return RP <= 0 || 0 !== fP ? null : (0, aP.jsxs)(aP.Fragment, {
+         children: [(0, aP.jsx)("div", {
+           className: "FortsChill",
+           style: {
+             opacity: RP / AP
+           }
+         }), (0, aP.jsx)("div", {
+ ... (12 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L643-L653` → after: `L1073-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1073-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1073-L1225) · [Before (L643-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L643-L653)

```diff
-       for (var Lb = 1; arguments.length > Lb; Lb++) {
-         var Qb = null != arguments[Lb] ? arguments[Lb] : {};
-         Lb % 2 ? iV(Object(Qb), !0).forEach((function(Lb) {
-           kV(bb, Lb, Qb[Lb])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Qb)) : iV(Object(Qb)).forEach((function(Lb) {
-           Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Qb, Lb))
-         }))
-       }
-       return bb
-     }
-     let lV, NV, sV, xV;
+       let {
+         self: JP,
+         frozenByName: RP,
+         markers: AP
+       } = PP;
+       const {
+         t: fP
+       } = (0, gP.A)(), sP = (0, yP.e)(JP.frozenEndsAt), SP = 0 !== JP.frozenEndsAt && sP > 0, GP = (0, yP.e)(JP.protectedEndsAt) > 0 && 0 !== JP.protectedEndsAt;
+       return vP("FortsStateFrozen", SP), SP ? (0, aP.jsxs)("div", {
+         className: wP()("FortsFrozen", {
+           Thawing: JP.thawing
+         }),
+         children: [(0, aP.jsx)("div", {
+           className: "FortsFrost"
+         }), (0, aP.jsxs)("div", {
+           className: "FortsFrozenCard",
+ ... (137 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L656-L664` → after: `L1228-L1349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1228-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1228-L1349) · [Before (L656-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L656-L664)

```diff
-       var Lb;
-       const Qb = globalThis._posthogChunkIds,
-         Yb = globalThis._debugIds;
-       if (!Qb && !Yb) return;
-       const Vb = Qb ? Object.keys(Qb) : [],
-         Hb = Yb ? Object.keys(Yb) : [];
-       if (xV && PV(Qb, Vb, NV) && PV(Yb, Hb, sV)) return xV;
-       NV = Qb ? aV({}, Qb) : void 0, sV = Yb ? aV({}, Yb) : void 0, xV = {}, null !== (Lb = lV) && void 0 !== Lb || (lV = {});
-       const Sb = (Lb, Qb) => {
+       let {
+         toast: JP,
+         className: RP
+       } = PP;
+       const AP = function(PP) {
+         const [, JP] = (0, SP.useState)(0);
+         (0, SP.useEffect)((() => {
+           if (!PP) return;
+           const RP = [PP.until, PP.until + JJ].map((PP => window.setTimeout((() => {
+             JP((PP => PP + 1))
+           }), Math.max(0, PP - performance.now()))));
+           return () => {
+             for (const PP of RP) window.clearTimeout(PP)
+           }
+         }), [PP]);
+         const RP = performance.now();
+ ... (106 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L666` → after: `L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1351) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L666)

```diff
-           const Lb = Qb[Vb];
+           const [JP, wP, gP, jP, vP, yP] = this.store.markers[IP], zP = this.markers.get(IP);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L668-L671` → after: `L1353-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1353-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1353-L1365) · [Before (L668-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L668-L671)

```diff
-           const Hb = null == lV ? void 0 : lV[Vb];
-           if (Hb) {
-             xV[Hb] = Lb;
-             continue
+           this.target[0] = wP, this.target[1] = gP + 3.3, this.target[2] = jP;
+           const pP = PP.projectWorldPosToViewport(this.target),
+             xP = null !== pP && void 0 !== pP ? pP : PP.projectWorldPosToScreenPos(this.target),
+             LP = (0, fJ.b)({
+               x: xP.x,
+               y: xP.y,
+               text: pP
+             }, RP, this.viewport),
+             HP = !pP || LP.x !== xP.x || LP.y !== xP.y;
+           if (HP && this.touch && LP.y > 55 && (LP.x = Math.min(LP.x, 78)), HP) {
+             this.spreadOnEdge(LP);
+             const PP = Math.round(180 * Math.atan2((LP.y - 50) / 100 * this.viewport.height, (LP.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
+             this.shownEdgeDeg.get(IP) !== PP && (this.shownEdgeDeg.set(IP, PP), zP.marker.style.setProperty("--edgeDeg", 5 * PP + "deg"))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L673-L680` → after: `L1367-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1367-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1367-L1372) · [Before (L673-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L673-L680)

```diff
-           const Sb = bb(Vb);
-           for (let bb = Sb.length - 1; bb >= 0; bb--) {
-             var Yb;
-             const Qb = null === (Yb = Sb[bb]) || void 0 === Yb ? void 0 : Yb.filename;
-             if (Qb) {
-               xV[Qb] = Lb, lV[Vb] = Qb;
-               break
-             }
+           HP || this.spreadOnScreen(LP);
+           const ZP = !HP && Math.hypot((LP.x - 50) / 100 * this.viewport.width, (LP.y - 50) / 100 * this.viewport.height) < lP;
+           if (this.showFlags(IP, zP.marker, HP, ZP), (0, AJ.b)(zP.marker, Math.round(100 * LP.x) / 100, Math.round(100 * LP.y) / 100), "frozenFriend" === JP) {
+             const JP = fP && !SP ? Math.hypot(fP[0] - wP, fP[2] - jP) : 1 / 0,
+               RP = this.runThaw(IP, zP, JP <= AP, vP, yP, sP);
+             JP <= AP && (GP = Math.max(GP, RP)), this.drawRing(IP, PP, wP, gP, jP, JP)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L683-L693` → after: `L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1375) · [Before (L683-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L683-L693)

```diff
-       };
-       return Yb && Sb(Hb, Yb), Qb && Sb(Vb, Qb), xV
-     }
- 
-     function PV(bb, Lb, Qb) {
-       return bb && Qb ? Lb.length === Object.keys(Qb).length && Lb.every((Lb => bb[Lb] === Qb[Lb])) : bb === Qb
-     }
-     var gV = class {
-       constructor(bb, Lb) {
-         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = bb, this.stackParser = Lb, this.modifiers = Qb
+         this.showBar(GP), this.turnArrow(PP.cameraHeading)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L695-L707` → after: `L1377-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1377-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1377-L1393) · [Before (L695-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L695-L707)

```diff
-       buildFromUnknown(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const Qb = Lb && Lb.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           Yb = this.buildCoercingContext(Qb, Lb, 0).apply(bb),
-           Vb = this.buildParsingContext(Lb),
-           Hb = this.parseStacktrace(Yb, Vb);
-         return {
-           $exception_list: this.convertToExceptionList(Hb, Qb),
-           $exception_level: "error"
-         }
+       dispose() {
+         window.removeEventListener("resize", this.ZH), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this … [truncated]
+       }
+       runThaw(PP, JP, RP, AP, sP, SP) {
+         let GP = this.thaw.get(PP);
+         GP || (GP = {
+           shownPct: 0,
+           enteredAt: 0,
+           inRange: !1,
+           seconds: ""
+         }, this.thaw.set(PP, GP)), RP && !GP.inRange && (GP.enteredAt = SP);
+         let lP = 0;
+         var wP;
+         (sP && (lP = AP + (SP - this.store.markersAt) / fP * 100), RP && (lP = Math.max(lP, (SP - GP.enteredAt) / fP * 100)), lP = RP || sP ? Math.min(100, Math.max(lP, GP.shownPct)) : 0, RP !== GP.inRange && (GP.inRange = RP, JP.marker.classList.toggle("InRange", RP)), Math.roun … [truncated]
+         GP.shownPct = lP;
+         const IP = lJ(lP);
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L709-L714` → after: `L1395-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1395-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1395-L1397) · [Before (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L709-L714)

```diff
-       modifyFrames(bb) {
-         var Lb = this;
-         return cQ((function*() {
-           for (const Qb of bb) Qb.stacktrace && Qb.stacktrace.frames && lQ(Qb.stacktrace.frames) && (Qb.stacktrace.frames = yield Lb.applyModifiers(Qb.stacktrace.frames));
-           return bb
-         }))()
+       showFlags(PP, JP, RP, AP) {
+         const fP = (RP ? 1 : 0) | (AP ? 2 : 0);
+         this.shownFlags.get(PP) === fP && this.shownMarkerEls.get(PP) === JP || (this.shownFlags.set(PP, fP), this.shownMarkerEls.set(PP, JP), JP.classList.toggle("AtEdge", RP), JP.classList.toggle("NearCentre", AP))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L716-L722` → after: `L1399-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1399-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1399-L1408) · [Before (L716-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L716-L722)

```diff
-       coerceFallback(bb) {
-         var Lb;
-         return {
-           type: "Error",
-           value: "Unknown error",
-           stack: null === (Lb = bb.syntheticException) || void 0 === Lb ? void 0 : Lb.stack,
-           synthetic: !0
+       spreadOnScreen(PP) {
+         const {
+           width: JP,
+           height: RP
+         } = this.viewport;
+         for (let AP = 0; AP < 4; AP++) {
+           const AP = this.screenPlaced.find((AP => Math.hypot((AP.x - PP.x) / 100 * JP, (AP.y - PP.y) / 100 * RP) < 52));
+           if (!AP) break;
+           const fP = PP.x >= AP.x ? 1 : -1;
+           PP.x = Math.max(2, Math.min(98, AP.x + fP * (60 / JP) * 100))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L724-L734` → after: `L1410-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1410-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1410-L1412) · [Before (L724-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L724-L734)

```diff
-       }
-       parseStacktrace(bb, Lb) {
-         var Qb;
-         let Yb, Vb;
-         if (null != bb.cause && (Yb = this.parseStacktrace(bb.cause, Lb)), "" != bb.stack && null != bb.stack) try {
-           Vb = this.applyChunkIds(this.stackParser(bb.stack, bb.synthetic ? Lb.skipFirstLines : 0), Lb.chunkIdMap)
-         } catch (bb) {}
-         return aV(aV({}, bb), {}, {
-           cause: Yb,
-           stack: Vb,
-           errors: null === (Qb = bb.errors) || void 0 === Qb ? void 0 : Qb.map((bb => this.parseStacktrace(bb, Lb)))
+         this.screenPlaced.push({
+           x: PP.x,
+           y: PP.y
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L737-L743` → after: `L1415-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1415-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1415-L1427) · [Before (L737-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L737-L743)

```diff
-       applyChunkIds(bb, Lb) {
-         return bb.map((bb => (bb.filename && Lb && (bb.chunk_id = Lb[bb.filename]), bb)))
-       }
-       applyCoercers(bb, Lb) {
-         for (const Qb of this.coercers)
-           if (Qb.match(bb)) return Qb.coerce(bb, Lb);
-         return this.coerceFallback(Lb)
+       spreadOnEdge(PP) {
+         const {
+           width: JP,
+           height: RP
+         } = this.viewport, AP = Math.abs(PP.x - 50) / 100 >= Math.abs(PP.y - 50) / 100 - .001 && (PP.x < 10 || PP.x > 90);
+         for (let fP = 0; fP < 6; fP++) {
+           if (!this.edgePlaced.some((AP => Math.hypot((AP.x - PP.x) / 100 * JP, (AP.y - PP.y) / 100 * RP) < 48))) break;
+           AP ? PP.y = Math.min(90, PP.y + 48 / RP * 100) : PP.x = Math.min(90, PP.x + 48 / JP * 100)
+         }
+         this.edgePlaced.push({
+           x: PP.x,
+           y: PP.y
+         })
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L745-L751` → after: `L1429-L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1429-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1429-L1438) · [Before (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L745-L751)

```diff
-       applyModifiers(bb) {
-         var Lb = this;
-         return cQ((function*() {
-           let Qb = bb;
-           for (const bb of Lb.modifiers) Qb = yield bb(Qb);
-           return Qb
-         }))()
+       showBar(PP) {
+         var JP;
+         if (!this.bar) return;
+         const RP = Math.round(PP);
+         if (RP === this.barShownPct) return;
+         const AP = RP >= 0;
+         if (AP !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", AP), this.barShownPct = RP, RP < 0) return;
+         null === (JP = this.bar.fill) || void 0 === JP || JP.style.setProperty("transform", `scaleX(${RP/100})`);
+         const fP = lJ(PP);
+         this.bar.seconds && fP !== this.barSeconds && (this.barSeconds = fP, this.bar.seconds.textContent = fP)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L753-L785` → after: `L1440-L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1440-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1440-L1441) · [Before (L753-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L753-L785)

```diff
-       convertToExceptionList(bb, Lb) {
-         const Qb = [],
-           Yb = (bb, Vb, Hb) => {
-             var Sb;
-             const rb = Qb.length,
-               fb = void 0 === Vb ? aV(aV({
-                 type: "string" == typeof Lb.type && Lb.type.length > 0 ? Lb.type : "generic"
-               }, "boolean" == typeof Lb.handled ? {
-                 handled: Lb.handled
-               } : void 0 === Lb.handled ? {
-                 handled: !0
-               } : {}), {}, {
-                 synthetic: "boolean" == typeof Lb.synthetic ? Lb.synthetic : bb.synthetic,
-                 exception_id: rb
-               }) : {
-                 type: "chained",
- ... (17 more removed lines; see GitHub link above)
+       keepThawFor(PP) {
+         PP !== this.shownCount && (this.shownCount = PP, this.thaw.clear())
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L787` → after: `L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1443) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L787)

```diff
-       buildParsingContext(bb) {
+       drawRing(PP, JP, RP, fP, sP, SP) {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L789-L791` → after: `L1445-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1445-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1445-L1457) · [Before (L789-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L789-L791)

```diff
-         return {
-           chunkIdMap: zV(this.stackParser),
-           skipFirstLines: null !== (Lb = bb.skipFirstLines) && void 0 !== Lb ? Lb : 1
+         const lP = this.rings.get(PP);
+         if (!lP) return;
+         const wP = SP <= AP;
+         lP.group.classList.contains("InRange") !== wP && lP.group.classList.toggle("InRange", wP);
+         let IP = "";
+         if (SP <= 24) {
+           let PP = !1;
+           for (let SP = 0; SP <= 40; SP++) {
+             const GP = SP / 40 * Math.PI * 2;
+             this.target[0] = RP + Math.cos(GP) * AP, this.target[1] = fP + .06, this.target[2] = sP + Math.sin(GP) * AP;
+             const lP = JP.projectWorldPosToViewport(this.target);
+             lP ? (IP += `${PP?"L":"M"}${lP.x.toFixed(2)} ${lP.y.toFixed(2)}`, PP = !0) : PP = !1
+           }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L794-L808` → after: `L1462-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1462-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1462-L1467) · [Before (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L794-L808)

```diff
-       getAggregateErrors(bb) {
-         try {
-           if (OQ(bb)) {
-             let Qb = Object.getPrototypeOf(bb);
-             for (let Yb = 0; Qb && 100 > Yb; Yb++) {
-               var Lb;
-               const Yb = null === (Lb = Object.getOwnPropertyDescriptor(Qb, "constructor")) || void 0 === Lb ? void 0 : Lb.value;
-               if ("function" == typeof Yb && "AggregateError" === Yb.name) {
-                 const Lb = bb.errors;
-                 return lQ(Lb) ? Lb : void 0
-               }
-               Qb = Object.getPrototypeOf(Qb)
-             }
-           }
-         } catch (bb) {}
+       turnArrow(PP) {
+         const [JP, RP, AP] = this.store.frozenBy;
+         if (!this.arrow || !JP || !this.api.checkValid(this.localPlayerId)) return;
+         const fP = this.api.YH(this.localPlayerId),
+           sP = Math.round(180 * (Math.atan2(RP - fP[0], AP - fP[2]) - PP) / Math.PI);
+         sP !== this.shownArrowDeg && (this.shownArrowDeg = sP, this.arrow.style.transform = `rotate(${sP}deg)`)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1003-L1120` → after: `L1470-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1470-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1470-L1516) · [Before (L1003-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L1003-L1120)

```diff
-     var UV = class {
-         match(bb) {
-           return this.isDOMException(bb) || this.isDOMError(bb)
-         }
-         coerce(bb, Lb) {
-           const Qb = PQ(bb.stack);
-           return {
-             type: this.getType(bb),
-             value: this.getValue(bb),
-             stack: Qb ? bb.stack : void 0,
-             cause: bb.cause ? Lb.next(bb.cause) : void 0,
-             synthetic: !1
-           }
-         }
-         getType(bb) {
-           return this.isDOMError(bb) ? "DOMError" : "DOMException"
- ... (102 more removed lines; see GitHub link above)
+     const GJ = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
+       lJ = PP => `${Math.max(0,(100-PP)/100*1.5).toFixed(1)}s`,
+       wJ = "FortsHudActive";
+     class IJ {
+       constructor(PP, JP, RP) {
+         this.api = PP, this.localPlayerId = JP, this.store = RP, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = PP => {
+           this.element = PP, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
+         }, this.bindFrost = PP => {
+           this.frostElement = PP
+         }, document.body.classList.add(wJ)
+       }
+       frame() {
+         const PP = this.element;
+         if (!PP) return;
+         const JP = performance.now(),
+           {
+ ... (31 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1122-L1206` → after: `L1518-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1518-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1518-L1537) · [Before (L1122-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L1122-L1206)

```diff
-       return ""
-     }
-     var LH = class {
-         match(bb) {
-           return "object" == typeof bb && null !== bb
-         }
-         coerce(bb, Lb) {
-           var Qb, Yb;
-           const Vb = this.getErrorPropertyFromObject(bb);
-           return Vb ? Lb.apply(Vb) : {
-             type: this.getType(bb),
-             value: this.getValue(bb),
-             stack: null !== (Qb = this.getStack(bb)) && void 0 !== Qb ? Qb : null === (Yb = Lb.syntheticException) || void 0 === Yb ? void 0 : Yb.stack,
-             level: this.isSeverityLevel(bb.level) ? bb.level : "error",
-             synthetic: !0
-           }
- ... (69 more removed lines; see GitHub link above)
+       dispose() {
+         for (const PP of this.timers.values()) window.clearTimeout(PP);
+         document.body.classList.remove(wJ), this.element = null
+       }
+       flash(PP, JP) {
+         const RP = this.element;
+         RP && (RP.classList.remove(PP), RP.offsetWidth, RP.classList.add(PP), window.clearTimeout(this.timers.get(PP)), this.timers.set(PP, window.setTimeout((() => {
+           RP.classList.remove(PP)
+         }), JP)))
+       }
+     }
+     var gJ = RP(3587),
+       jJ = RP(115);
+     const vJ = [22, 7, 22],
+       yJ = [6, 8],
+       zJ = .35,
+ ... (4 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1243-L1244` → after: `L1540-L1541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1540-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1540-L1541) · [Before (L1243-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L1243-L1244)

```diff
-         enabled: !0,
-         max_bytes: 32768
+         light: 12,
+         heavy: 50
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1246-L1254` → after: `L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1543) · [Before (L1246-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L1246-L1254)

```diff
- 
-     function mH(bb) {
-       var Lb;
-       return bb ? {
-         enabled: null !== (Lb = bb.enabled) && void 0 !== Lb ? Lb : fH.enabled,
-         max_bytes: FH(bb.max_bytes, fH.max_bytes)
-       } : aV({}, fH)
-     }
-     var AH = class {
+     class HJ {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1256-L1299` → after: `L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/317.js#L1545) · [Before (L1256-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/317.js#L1256-L1299)

```diff
-         this._entries = [], this._totalBytes = 0, this._config = mH(bb)
-       }
-       setConfig(bb) {
-         this._config = mH(bb), this._trimToMaxBytes()
-       }
-       add(bb) {
-         const Lb = function(bb) {
-           let Lb;
-           try {
-             Lb = TQ(bb)
-           } catch (bb) {
-             return
-           }
-           try {
-             const bb = JSON.parse(Lb);
-             if (!sQ(bb)) return;
- ... (28 more removed lines; see GitHub link above)
+         this.store = PP, this.tier = (0, jJ.isMobile)() ? LJ : xJ, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
```
