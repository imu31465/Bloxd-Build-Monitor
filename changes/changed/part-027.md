# Changed — Bundle Modifications Report (Part 027 / 085)

- **Updated at**: `2026-12-09T00:35 JST`
- **Part**: `27 / 85` (**279** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 026](part-026.md) · [Part 028 →](part-028.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/333.js` (c6caxy.bad429cd → i61msn.7a9e44af · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/333.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a)

#### 16. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1093-L1144` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L61-L62) · [Before (L1093-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1093-L1144)

```diff
-         return GL.has(Yb) ? gL(Lb, Qb) ? Lb : null : "_csstext" === Yb ? ML(Lb, Qb) : lL.test(Lb) ? pL(Lb, Qb) : Lb
-       }
-       if (Array.isArray(Lb)) return Lb.map((bb => oL("", bb, Qb)));
-       if (null !== Lb && "object" === typeof Lb) {
-         const Yb = "style" === bb.toLowerCase(),
-           Vb = {};
-         for (const [bb, Sb] of Object.entries(Lb)) Vb[bb] = oL(Yb ? "" : bb, Sb, Qb);
-         const {
-           id: Hb
-         } = Vb;
-         if ("number" === typeof Hb && Qb.styleTextIds.has(Hb))
-           for (const bb of ["textContent", "value"]) {
-             const Lb = Vb[bb];
-             "string" === typeof Lb && (Vb[bb] = ML(Lb, Qb))
-           }
-         return Vb
- ... (36 more removed lines; see GitHub link above)
+         getDepthScale() {
+           return 50
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1146-L1160` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L64-L65) · [Before (L1146-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1146-L1160)

```diff
-         of Qb) "number" === typeof Hb && Lb.has(Hb) && Yb.add(Vb);
-       return Yb
-     }
-     const EL = {
-         coarse: {
-           pointer: "coarse",
-           "any-pointer": "coarse",
-           hover: "none",
-           "any-hover": "none"
-         },
-         fine: {
-           pointer: "fine",
-           "any-pointer": "fine",
-           hover: "hover",
-           "any-hover": "hover"
+         getShadowDirection(PP) {
+           return this.transformedDirection ? this.transformedDirection : this.direction
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1162-L1422` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L67-L68) · [Before (L1162-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1162-L1422)

```diff
-       },
-       OL = {
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
-       },
-       BL = "(min-width: 0px)",
-       hL = "(not (min-width: 0px))",
-       tL = /@media\b[^{;]*/gi,
-       CL = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
-       qL = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
-       uL = new Set(["_cssText", "rule", "replace", "replaceSync"]);
- 
-     function cL(bb) {
-       const Lb = bb.attributes,
- ... (245 more removed lines; see GitHub link above)
+         getAbsolutePosition() {
+           return this.transformedPosition ? this.transformedPosition : this.position
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1424-L1522` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L70-L71) · [Before (L1424-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1424-L1522)

```diff
-       })()))), Yb.slice(0, Vb)
-     }
- 
-     function LQ(bb) {
-       const Lb = [];
-       let Qb = 0;
-       for (const Ab of bb) Lb.push(Qb), Qb += Ab.byteLength;
-       let Yb = 0;
-       const Vb = Qb => {
-           for (; Lb[Yb] > Qb;) Yb--;
-           for (; Yb + 1 < Lb.length && Lb[Yb + 1] <= Qb;) Yb++;
-           return bb[Yb][Qb - Lb[Yb]]
-         },
-         Hb = bb => Vb(bb) * 2 ** 24 + 65536 * Vb(bb + 1) + 256 * Vb(bb + 2) + Vb(bb + 3);
-       let Sb = 0,
-         rb = !1,
- ... (83 more removed lines; see GitHub link above)
+         setDirectionToTarget(PP) {
+           return this.direction = sP.s.Normalize(PP.subtract(this.position)), this.direction
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1524-L1559` → after: `L73-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L73-L77) · [Before (L1524-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1524-L1559)

```diff
-       }
-       return null
-     }
- 
-     function rQ(bb, Lb) {
-       return (Lb - bb.startMs) / 1e3
-     }
- 
-     function fQ(bb) {
-       return Math.max(.4, .1 * bb)
-     }
- 
-     function mQ(bb) {
-       return Math.max(.0625, Math.min(16, bb))
-     }
-     class AQ {
- ... (20 more removed lines; see GitHub link above)
+         getRotation() {
+           this.direction.normalize();
+           const PP = sP.s.Cross(this.direction, GP.c.Y),
+             JP = sP.s.Cross(PP, this.direction);
+           return sP.s.RotationFromAxis(PP, JP, this.direction)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1561-L1589` → after: `L79-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L79-L80) · [Before (L1561-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1561-L1589)

```diff
-       }
-       failedAt(bb) {
-         const Lb = SQ(this.segments, bb);
-         return null !== Lb && this.failed.has(Lb.sequence)
-       }
-       replaceSegments(bb, Lb) {
-         for (const Qb of this.slots.values()) this.release(Qb);
-         this.slots.clear(), this.failed.clear(), this.segments = HQ(bb), this.segmentUrls.reset(this.segments), this.still = Lb
-       }
-       update(bb) {
-         var Lb, Qb;
-         this.segmentUrls.update(this.segments, bb, this.clock.speed);
-         const Yb = SQ(this.segments, bb),
-           Vb = function(bb, Lb) {
-             const Qb = bb.find((bb => bb.startMs > Lb));
-             return void 0 === Qb ? null : Qb.startMs - Lb <= ("parts" in Qb ? 15e3 : 8e3) ? Qb : null
- ... (13 more removed lines; see GitHub link above)
+         needCube() {
+           return !1
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1591-L1605` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L82-L83) · [Before (L1591-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1591-L1605)

```diff
-       }
-       getSyncStats() {
-         const {
-           frames: bb,
-           sumAbsDriftMs: Lb,
-           maxAbsDriftMs: Qb,
-           withinOneFrame: Yb,
-           seeks: Vb
-         } = this.stats;
-         return {
-           frames: bb,
-           meanAbsDriftMs: 0 === bb ? 0 : Lb / bb,
-           maxAbsDriftMs: Qb,
-           withinOneFrame: 0 === bb ? 1 : Yb / bb,
-           seeks: Vb
+         needProjectionMatrixCompute() {
+           return this._needProjectionMatrixCompute
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1607-L1614` → after: `L85-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L85-L86) · [Before (L1607-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1607-L1614)

```diff
-       }
-       resetSyncStats() {
-         this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
+         forceProjectionMatrixCompute() {
+           this._needProjectionMatrixCompute = !0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1617-L1618` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L187-L188) · [Before (L1617-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1617-L1618)

```diff
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
+       update(PP) {
+         this.updateMipLevel(PP, 0)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1620-L1622` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L190-L191) · [Before (L1620-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1620-L1622)

```diff
-       destroy() {
-         for (const bb of this.slots.values()) this.release(bb);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
+       updateMipLevel(PP, JP) {
+         this._getEngine().updateRawTexture(this._texture, PP, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, JP), this._waitingForData = !1
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1624-L1674` → after: `L193-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L193-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L193-L196) · [Before (L1624-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1624-L1674)

```diff
-       sync(bb, Lb) {
-         const {
-           video: Qb
-         } = bb;
-         if (Qb.seeking) return;
-         const {
-           playing: Yb,
-           speed: Vb
-         } = this.clock, Hb = Yb && Vb < 16, Sb = function(bb) {
-           let {
-             targetS: Lb,
-             currentS: Qb,
-             playing: Yb,
-             speed: Vb,
-             frameDurationS: Hb
-           } = bb;
- ... (35 more removed lines; see GitHub link above)
+       clone() {
+         if (!this._texture) return super.clone();
+         const PP = new fP(null, this.getSize().width, this.getSize().height, this.format, this.YM(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
+         return PP._texture = this._texture, this._texture.incrementReferences(), PP
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1676-L1701` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L198-L199) · [Before (L1676-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1676-L1701)

```diff
-       getSlot(bb) {
-         const Lb = this.slots.get(bb.sequence);
-         if (void 0 !== Lb) return Lb;
-         const Qb = "parts" in bb ? this.blobs.get(bb.sequence, bb.parts) : null,
-           Yb = null === Qb ? this.segmentUrls.get(bb.sequence) : null;
-         if ("pending" === Yb) return null;
-         if ("failed" === Yb) return this.failed.has(bb.sequence) || (console.error(`Replay video segment ${bb.sequence} has no URLs to load.`), this.markFailed(bb)), null;
-         const Vb = document.createElement("video");
-         Vb.className = "brv-video", Vb.muted = !0, Vb.playsInline = !0, Vb.preload = "auto", Vb.disablePictureInPicture = !0;
-         const Hb = {
-           segment: bb,
-           video: Vb,
-           seekStartedWallMs: null,
-           objectUrl: null,
-           abort: new AbortController
-         };
- ... (10 more removed lines; see GitHub link above)
+       isReady() {
+         return super.isReady() && !this._waitingForData
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1703-L1708` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L201-L202) · [Before (L1703-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1703-L1708)

```diff
-       loadParts(bb, Lb) {
-         this.blobs.load(bb.segment.sequence, Lb, bb.abort.signal).then((Lb => {
-           if (this.slots.get(bb.segment.sequence) === bb) return null === Lb ? (console.error(`Replay video segment ${bb.segment.sequence} has no playable parts.`), void this.markFailed(bb.segment)) : void this.playBlob(bb, Lb)
-         }), (Lb => {
-           this.slots.get(bb.segment.sequence) === bb && (console.error(`Replay video segment ${bb.segment.sequence} failed to load.`, Lb), this.markFailed(bb.segment))
-         }))
+       static CreateLuminanceTexture(PP, JP, RP, AP) {
+         return new fP(PP, JP, RP, 1, AP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1710-L1711` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L204-L205) · [Before (L1710-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1710-L1711)

```diff
-       playBlob(bb, Lb) {
-         bb.objectUrl = URL.createObjectURL(Lb), bb.video.src = bb.objectUrl
+       static CreateLuminanceAlphaTexture(PP, JP, RP, AP) {
+         return new fP(PP, JP, RP, 2, AP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1713-L1714` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L207-L208) · [Before (L1713-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1713-L1714)

```diff
-       markFailed(bb) {
-         this.failed.add(bb.sequence), this.onLoadFailed()
+       static CreateAlphaTexture(PP, JP, RP, AP) {
+         return new fP(PP, JP, RP, 0, AP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1716-L1720` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L210-L211) · [Before (L1716-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1716-L1720)

```diff
-       showStill(bb) {
-         const Lb = null !== bb && bb.url !== this.failedStillUrl ? bb : null;
-         null !== Lb && this.stillImage.getAttribute("src") !== Lb.url && (this.stillImage.src = Lb.url);
-         const Qb = null !== Lb && this.stillImage.complete && this.stillImage.naturalWidth > 0;
-         Qb !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", Qb), this.stillShown = Qb)
+       static CreateRGBTexture(PP, JP, RP, AP) {
+         return new fP(PP, JP, RP, 4, AP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1722-L1724` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L213-L214) · [Before (L1722-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1722-L1724)

```diff
-       show(bb) {
-         var Lb;
-         this.shown !== bb && (null === (Lb = this.shown) || void 0 === Lb || Lb.video.classList.remove("brv-video-shown"), null === bb || void 0 === bb || bb.video.classList.add("brv-video-shown"), this.shown = bb)
+       static CreateRGBATexture(PP, JP, RP, AP) {
+         return new fP(PP, JP, RP, 5, AP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1726-L1727` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L216-L217) · [Before (L1726-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1726-L1727)

```diff
-       evictExcept(bb) {
-         for (const [Lb, Qb] of this.slots) bb.includes(Qb.segment) || (this.release(Qb), this.slots.delete(Lb))
+       static CreateRGBAStorageTexture(PP, JP, RP, AP) {
+         return new fP(PP, JP, RP, 5, AP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1729-L1730` → after: `L219-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L219-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L219-L223) · [Before (L1729-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1729-L1730)

```diff
-       release(bb) {
-         this.shown === bb && (this.shown = null), bb.abort.abort(), bb.video.pause(), bb.video.removeAttribute("src"), bb.video.load(), bb.video.remove(), null !== bb.objectUrl && URL.revokeObjectURL(bb.objectUrl)
+       static CreateRTexture(PP, JP, RP, sP) {
+         let SP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           GP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           lP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : AP.h.TRILINEAR_SAMPLINGMODE;
+         return new fP(PP, JP, RP, 6, sP, SP, GP, lP, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1732-L1756` → after: `L225-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L225-L229) · [Before (L1732-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1732-L1756)

```diff
-       watchFrames(bb) {
-         const {
-           video: Lb
-         } = bb;
-         if ("function" !== typeof Lb.requestVideoFrameCallback) return;
-         const Qb = (Yb, Vb) => {
-           if (!this.slots.has(bb.segment.sequence)) return;
-           const Hb = Lb.ownerDocument.defaultView,
-             Sb = null === Hb ? 0 : Hb.performance.timeOrigin - performance.timeOrigin,
-             rb = rQ(bb.segment, this.clock.timeAtWall(Vb.expectedDisplayTime + Sb)),
-             fb = this.lastPresented,
-             mb = this.wallNowMs() - this.lastSeekWallMs > 1e3;
-           if (null !== fb && fb.slot === bb && mb && this.clock.playing && Vb.mediaTime > fb.mediaTimeS) {
-             const bb = Math.abs(function(bb, Lb, Qb) {
-               return Qb < bb ? 1e3 * (Qb - bb) : 1e3 * Math.max(0, Qb - Lb)
-             }(fb.mediaTimeS, Vb.mediaTime, fb.clockMediaTimeS));
- ... (9 more removed lines; see GitHub link above)
+       static CreateRStorageTexture(PP, JP, RP, sP) {
+         let SP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           GP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           lP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : AP.h.TRILINEAR_SAMPLINGMODE;
+         return new fP(PP, JP, RP, 6, sP, SP, GP, lP, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1759-L1815` → after: `L232-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L232-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L232-L261) · [Before (L1759-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1759-L1815)

```diff
-     const FQ = 1 / 30,
-       wQ = ["#noa-canvas", "#noa-container"];
-     class XQ {
-       constructor(bb, Lb) {
-         var Qb, Yb, Vb, Hb, Sb, rb, fb, mb;
-         let Ab = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
-           this.frame = requestAnimationFrame(this.pF);
-           const bb = performance.now();
-           this.applySkips();
-           const Lb = this.clock.timeMs();
-           this.annotations.update(Lb, this.clock.speed), this.videoLayer.update(Lb), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(Lb)) : this.domLayer.update(Lb, this.clock.playing, bb);
-           const Qb = this.getState();
-           (null === this.lastState || function(bb, Lb) {
-             return Object.keys(bb).some((Qb => "positionMs" === Qb ? Math.floor(bb.positionMs / 1e3) !== Math.floor(Lb.positionMs / 1e3) : bb[Qb] !== Lb[Qb]))
-           }(Qb, this.lastState)) && this.emitState(Qb)
- ... (41 more removed lines; see GitHub link above)
+   },
+   57682: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP.d
+     });
+     var AP = RP(44991);
+     (0, AP.f)()
+   },
+   57628: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => AP.b
+     });
+     var AP = RP(45010);
+     (0, AP.c)()
+   },
+   45010: (PP, JP, RP) => {
+ ... (14 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1817-L1827` → after: `L263-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L263-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L263-L283) · [Before (L1817-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1817-L1827)

```diff
-       getState() {
-         const bb = this.clock.timeMs();
-         return {
-           positionMs: this.timeline.toPosition(bb),
-           durationMs: this.timeline.durationMs,
-           playing: this.clock.playing,
-           speed: this.clock.speed,
-           skipInactive: this.skipInactive,
-           ended: this.ended,
-           notice: this.getNotice(bb),
-           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+       constructor(PP) {
+         let JP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           AP = arguments.length > 5 ? arguments[5] : void 0,
+           fP = arguments.length > 6 ? arguments[6] : void 0,
+           GP = arguments.length > 7 ? arguments[7] : void 0;
+         super(PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, JP, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = AP, this.useVertexAlpha = fP, this.color = new  … [truncated]
+         const lP = {
+           attributes: [SP.k.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+           defines: [],
+           useClipPlane: null,
+           shaderLanguage: 0
+         };
+         if (this.useVertexAlpha ? lP.defines.push("#define VERTEXALPHA") : lP.needAlphaBlending = !1, this.useVertexColor ? (lP.defines.push("#define VERTEXCOLOR"), lP.attributes.push(SP.k.ColorKind)) : (lP.uniforms.push("color"), this._color4 = new sP.g), GP) this.material = GP;
+         else {
+ ... (5 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1830-L1840` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L286-L287) · [Before (L1830-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1830-L1840)

```diff
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
-       }
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
-       }
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
-       }
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
+       getClassName() {
+         return "LinesMesh"
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1842-L1843` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L289-L290) · [Before (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1842-L1843)

```diff
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1845-L1846` → after: `L292-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L292-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L292-L296) · [Before (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1845-L1846)

```diff
-       togglePlay() {
-         this.clock.playing ? this.pause() : this.play()
+       set material(PP) {
+         const JP = this.material;
+         if (JP === PP) return;
+         const RP = JP && this._ownsMaterial;
+         this._ownsMaterial = !1, this._setInternalMaterial(PP), RP && JP?.dispose()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1848-L1849` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L298-L299) · [Before (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1848-L1849)

```diff
-       seekToPosition(bb) {
-         this.seekToTime(this.timeline.toTime(bb))
+       _setInternalMaterial(PP) {
+         this._setMaterial(PP), this.material && (this.material.fillMode = wP.c.LineListDrawMode, this.material.disableLighting = !0)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1851-L1871` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L301-L302) · [Before (L1851-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1851-L1871)

```diff
-       seekBy(bb) {
-         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + bb)
-       }
-       stepFrame(bb) {
-         this.clock.pause(), this.seekBy(bb * FQ * 1e3)
-       }
-       setSpeed(bb) {
-         var Lb;
-         this.clock.setSpeed(bb), null === (Lb = this.domLayer) || void 0 === Lb || Lb.setSpeed(bb), this.emit()
-       }
-       setSkipInactive(bb) {
-         this.skipInactive = bb, this.emit()
-       }
-       goToChapter(bb) {
-         const Lb = this.clock.timeMs(),
-           Qb = 1 === bb ? this.chapters.find((bb => bb.startMs > Lb + 500)) : this.chapters.findLast((bb => bb.startMs < Lb - 2e3));
- ... (5 more removed lines; see GitHub link above)
+       get checkCollisions() {
+         return !1
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1873-L1874` → after: `L304-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L304-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L304-L316) · [Before (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1873-L1874)

```diff
-       getNotice(bb) {
-         return this.annotations.isHiddenAt(bb) ? "tabHidden" : this.videoLayer.failedAt(bb) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(bb) ? "videoGap" : null : "nothingToShow"
+       set checkCollisions(PP) {}
+       _bind(PP, JP) {
+         if (!this._geometry) return this;
+         const RP = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
+         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(JP, RP) : this._geometry._bind(JP, RP, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
+           const {
+             r: PP,
+             g: JP,
+             b: RP
+           } = this.color;
+           this._color4.set(PP, JP, RP, this.alpha), this.material.setColor4("color", this._color4)
+         }
+         return this
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1876-L1884` → after: `L318-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L318-L321) · [Before (L1876-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1876-L1884)

```diff
-       applySkips() {
-         var bb;
-         if (!this.clock.playing) return;
-         const Lb = this.clock.timeMs(),
-           Qb = this.timeline.nextPlayableTime(Lb);
-         if (null === Qb) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
-         const Yb = this.skipInactive ? this.annotations.inactiveRanges.find((bb => Qb >= bb.startMs && Qb < bb.endMs - 500)) : void 0,
-           Vb = null !== (bb = null === Yb || void 0 === Yb ? void 0 : Yb.endMs) && void 0 !== bb ? bb : Qb;
-         Vb !== Lb && this.seekToTime(Vb)
+       _draw(PP, JP, RP) {
+         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
+         const AP = this.YM().Ky();
+         return this._unIndexed ? AP.drawArraysType(wP.c.LineListDrawMode, PP.verticesStart, PP.verticesCount, RP) : AP.drawElementsType(wP.c.LineListDrawMode, PP.indexStart, PP.indexCount, RP), this
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1886-L1887` → after: `L323-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L323-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L323-L334) · [Before (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1886-L1887)

```diff
-       seekToTime(bb) {
-         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, bb))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
+       dispose(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || JP) && this.material?.dispose(!1, !1, !0), super.dispose(PP)
+       }
+       clone(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           RP = arguments.length > 2 ? arguments[2] : void 0;
+         if (JP && void 0 === JP._addToSceneRootNodes) {
+           const RP = JP;
+           return RP.source = this, new jP(PP, this.YM(), RP.parent, RP.source, RP.doNotCloneChildren)
+         }
+         return new jP(PP, this.YM(), JP, this, RP)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1889-L1891` → after: `L336-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L336-L342) · [Before (L1889-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1889-L1891)

```diff
-       syncDom() {
-         var bb;
-         null === (bb = this.domLayer) || void 0 === bb || bb.sync(this.clock.timeMs(), this.clock.playing)
+       createInstance(PP) {
+         const JP = new vP(PP, this);
+         if (this.sE) {
+           JP.sE = {};
+           for (const PP in this.sE) JP.sE[PP] = this.sE[PP]
+         }
+         return JP
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1893-L1894` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L344-L345) · [Before (L1893-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1893-L1894)

```diff
-       emit() {
-         this.emitState(this.getState())
+       serialize(PP) {
+         super.serialize(PP), PP.color = this.color.sGP(), PP.alpha = this.alpha
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1896-L1898` → after: `L347-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L347-L349) · [Before (L1896-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1896-L1898)

```diff
-       emitState(bb) {
-         this.lastState = bb;
-         for (const Lb of this.listeners) Lb(bb)
+       static Parse(PP, JP) {
+         const RP = new jP(PP.name, JP);
+         return RP.color = sP.c.FromArray(PP.color), RP.alpha = PP.alpha, RP
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1901-L2605` → after: `L352-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L352-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L352-L355) · [Before (L1901-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1901-L2605)

```diff
-     const GQ = 2500,
-       TQ = 5;
- 
-     function kQ(bb) {
-       let {
-         label: Lb,
-         zA: Qb,
-         wide: Yb = !1
-       } = bb;
-       return (0, kb.jsx)("span", {
-         className: `brv-key${Qb?" brv-key-held":""}${Yb?" brv-key-wide":""}`,
-         children: Lb
-       })
-     }
-     const iQ = [{
-       action: "primary",
- ... (689 more removed lines; see GitHub link above)
+     jP.ForceGLSL = !1;
+     class vP extends lP.e {
+       constructor(PP, JP) {
+         super(PP, JP), this.intersectionThreshold = JP.intersectionThreshold
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2607-L2612` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L357-L358) · [Before (L2607-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L2607-L2612)

```diff
- 
-       function Ib(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         ib !== ab && (ob.current = ib), Ab((Qb => {
-           (0, gb.g)(Qb, MQ, ib), (0, gb.g)(Qb, oQ, (0, pb.h)(bb)), Lb && (0, gb.g)(Qb, jQ, null)
-         }))
+       getClassName() {
+         return "InstancedLinesMesh"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/334.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/334.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L5)

```diff
-   44687: (bb, Lb, Qb) => {
+   45017: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L9-L11) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10)

```diff
-       m: () => rf
+       m: () => ZP,
+       q: () => LP,
+       s: () => xP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L12-L26` → after: `L13-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L13-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L13-L25) · [Before (L12-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L12-L26)

```diff
-     var Yb, Vb = Object.defineProperty,
-       Hb = (bb, Lb, Qb) => ((bb, Lb, Qb) => Lb in bb ? Vb(bb, Lb, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Qb
-       }) : bb[Lb] = Qb)(bb, "symbol" !== typeof Lb ? Lb + "" : Lb, Qb),
-       Sb = Object.defineProperty,
-       rb = (bb, Lb, Qb) => ((bb, Lb, Qb) => Lb in bb ? Sb(bb, Lb, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Qb
-       }) : bb[Lb] = Qb)(bb, "symbol" !== typeof Lb ? Lb + "" : Lb, Qb),
-       fb = (bb => (bb[bb.Document = 0] = "Document", bb[bb.DocumentType = 1] = "DocumentType", bb[bb.Element = 2] = "Element", bb[bb.Text = 3] = "Text", bb[bb.CDATA = 4] = "CDATA", bb[bb.Comment = 5] = "Comment", bb))(fb || {});
+     var AP = RP(44574),
+       fP = RP(44646),
+       sP = RP(40968),
+       SP = RP(44680),
+       GP = RP(45023),
+       lP = RP(44902),
+       wP = RP(44597),
+       IP = RP(44897),
+       gP = RP(40988),
+       jP = RP(44884),
+       vP = RP(44875),
+       yP = RP(44919),
+       zP = RP(41014);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L28-L9390` → after: `L27-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L27-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L27-L45) · [Before (L28-L9390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L28-L9390)

```diff
-         Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
-         ShadowRoot: ["host", "styleSheets"],
-         Element: ["shadowRoot", "querySelector", "querySelectorAll"],
-         MutationObserver: []
-       },
-       Ab = {
-         Node: ["contains", "getRootNode"],
-         ShadowRoot: ["getSelection"],
-         Element: [],
-         MutationObserver: ["constructor"]
-       },
-       Fb = {},
-       wb = {};
- 
-     function Xb(bb) {
-       if (Fb[bb]) return Fb[bb];
- ... (9347 more removed lines; see GitHub link above)
+       effect: null,
+       subMesh: null
+     };
+     class xP extends IP.c {
+       constructor(PP, JP, RP) {
+         let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+         super(PP, JP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this. … [truncated]
+           needAlphaBlending: !1,
+           needAlphaTesting: !1,
+           attributes: ["position", "normal", "uv"],
+           uniforms: ["worldViewProjection"],
+           uniformBuffers: [],
+           samplers: [],
+           externalTextures: [],
+           samplerObjects: [],
+           storageBuffers: [],
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L9400-L9401` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L48-L49) · [Before (L9400-L9401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L9400-L9401)

```diff
-       isActive() {
-         return null !== this.raf
+       get shaderPath() {
+         return this._shaderPath
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L9403-L9414` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L51-L52) · [Before (L9403-L9414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L9403-L9414)

```diff
-       findActionIndex(bb) {
-         let Lb = 0,
-           Qb = this.actions.length - 1;
-         for (; Lb <= Qb;) {
-           const Yb = Math.floor((Lb + Qb) / 2);
-           if (this.actions[Yb].delay < bb.delay) Lb = Yb + 1;
-           else {
-             if (!(this.actions[Yb].delay > bb.delay)) return Yb + 1;
-             Qb = Yb - 1
-           }
-         }
-         return Lb
+       set shaderPath(PP) {
+         this._shaderPath = PP
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L9416-L9422` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L54-L55) · [Before (L9416-L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L9416-L9422)

```diff
-     }
- 
-     function Mr(bb, Lb) {
-       if (bb.type === eS.IncrementalSnapshot && bb.data.source === KS.MouseMove && bb.data.positions && bb.data.positions.length) {
-         const Qb = bb.data.positions[0].timeOffset,
-           Yb = bb.timestamp + Qb;
-         return bb.delay = Yb - Lb, Yb - Lb
+       get options() {
+         return this._options
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L9424-L9444` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L57-L58) · [Before (L9424-L9444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L9424-L9444)

```diff
-       return bb.delay = bb.timestamp - Lb, bb.delay
-     }
- 
-     function or(bb, Lb) {
-       var Qb = "function" == typeof Symbol && bb[Symbol.iterator];
-       if (!Qb) return bb;
-       var Yb, Vb, Hb = Qb.call(bb),
-         Sb = [];
-       try {
-         for (;
-           (void 0 === Lb || Lb-- > 0) && !(Yb = Hb.next()).done;) Sb.push(Yb.value)
-       } catch (rb) {
-         Vb = {
-           error: rb
-         }
-       } finally {
- ... (5 more removed lines; see GitHub link above)
+       get isMultiview() {
+         return this._multiview
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L9446-L9461` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L60-L61) · [Before (L9446-L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L9446-L9461)

```diff
-       return Sb
-     }
-     var jr, Ir;
-     (Ir = jr || (jr = {}))[Ir.NotStarted = 0] = "NotStarted", Ir[Ir.Running = 1] = "Running", Ir[Ir.Stopped = 2] = "Stopped";
-     var Er = {
-       type: "xstate.init"
-     };
- 
-     function Or(bb) {
-       return void 0 === bb ? [] : [].concat(bb)
-     }
- 
-     function Br(bb) {
-       return {
-         type: "xstate.assign",
-         assignment: bb
+       getClassName() {
+         return "ShaderMaterial"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L9463-L9476` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L63-L64) · [Before (L9463-L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L9463-L9476)

```diff
-     }
- 
-     function hr(bb, Lb) {
-       return "string" == typeof(bb = "string" == typeof bb && Lb && Lb[bb] ? Lb[bb] : bb) ? {
-         type: bb
-       } : "function" == typeof bb ? {
-         type: bb.name,
-         exec: bb
-       } : bb
-     }
- 
-     function tr(bb) {
-       return function(Lb) {
-         return bb === Lb
+       needAlphaBlending() {
+         return this.alpha < 1 || this._options.needAlphaBlending
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L9478-L9492` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L66-L67) · [Before (L9478-L9492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L9478-L9492)

```diff
-     }
- 
-     function Cr(bb) {
-       return "string" == typeof bb ? {
-         type: bb
-       } : bb
-     }
- 
-     function qr(bb, Lb) {
-       return {
-         value: bb,
-         context: Lb,
-         actions: [],
-         changed: !1,
-         matches: tr(bb)
+       needAlphaTesting() {
+         return this._options.needAlphaTesting
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L9494-L9872` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L69-L70) · [Before (L9494-L9872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L9494-L9872)

```diff
-     }
- 
-     function ur(bb, Lb, Qb) {
-       var Yb = Lb,
-         Vb = !1;
-       return [bb.filter((function(bb) {
-         if ("xstate.assign" === bb.type) {
-           Vb = !0;
-           var Lb = Object.assign({}, Yb);
-           return "function" == typeof bb.assignment ? Lb = bb.assignment(Yb, Qb) : Object.keys(bb.assignment).forEach((function(Vb) {
-             Lb[Vb] = "function" == typeof bb.assignment[Vb] ? bb.assignment[Vb](Yb, Qb) : bb.assignment[Vb]
-           })), Yb = Lb, !1
-         }
-         return !0
-       })), Yb, Vb]
-     }
- ... (363 more removed lines; see GitHub link above)
+       _checkUniform(PP) {
+         -1 === this._options.uniforms.indexOf(PP) && this._options.uniforms.push(PP)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L9874-L9906` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L72-L73) · [Before (L9874-L9906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L9874-L9906)

```diff
-     }
-     const vr = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
-     async function Rr(bb) {
-       let {
-         mutation: Lb,
-         target: Qb,
-         type: Yb,
-         imageMap: Vb,
-         errorHandler: Hb
-       } = bb;
-       try {
-         const bb = function(bb, Lb) {
-           try {
-             return Lb === oS.WebGL ? bb.getContext("webgl") || bb.getContext("experimental-webgl") : bb.getContext("webgl2")
-           } catch (Qb) {
-             return null
- ... (17 more removed lines; see GitHub link above)
+       setTexture(PP, JP) {
+         return -1 === this._options.samplers.indexOf(PP) && this._options.samplers.push(PP), this._textures[PP] = JP, this
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L9908-L9963` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L75-L76) · [Before (L9908-L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L9908-L9963)

```diff
-     }
-     async function dr(bb) {
-       let {
-         event: Lb,
-         mutation: Qb,
-         target: Yb,
-         imageMap: Vb,
-         canvasEventMap: Hb,
-         errorHandler: Sb
-       } = bb;
-       try {
-         const bb = Hb.get(Lb) || Qb,
-           rb = "commands" in bb ? bb.commands : [bb];
-         if ([oS.WebGL, oS.WebGL2].includes(Qb.type)) {
-           for (let bb = 0; bb < rb.length; bb++) {
-             const Lb = rb[bb];
- ... (40 more removed lines; see GitHub link above)
+       setInternalTexture(PP, JP) {
+         return -1 === this._options.samplers.indexOf(PP) && this._options.samplers.push(PP), this._internalTextures[PP] = JP, this
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L9965-L9970` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L78-L79) · [Before (L9965-L9970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L9965-L9970)

```diff
-     }
-     class bf {
-       constructor(bb) {
-         Hb(this, "mediaMap", new Map), Hb(this, "warn"), Hb(this, "service"), Hb(this, "speedService"), Hb(this, "emitter"), Hb(this, "getCurrentTime"), Hb(this, "metadataCallbackMap", new Map), this.warn = bb.warn, this.service = bb.service, this.speedService = bb.speedService,  … [truncated]
-           this.syncAllMediaElements()
-         }))
+       removeTexture(PP) {
+         delete this._textures[PP]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L9972-L9978` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L81-L82) · [Before (L9972-L9978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L9972-L9978)

```diff
-       syncAllMediaElements() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           pause: !1
-         };
-         this.mediaMap.forEach(((Lb, Qb) => {
-           this.syncTargetWithState(Qb), bb.pause && Qb.pause()
-         }))
+       setTextureArray(PP, JP) {
+         return -1 === this._options.samplers.indexOf(PP) && this._options.samplers.push(PP), this._checkUniform(PP), this._textureArrays[PP] = JP, this
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L9980-L9981` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L84-L85) · [Before (L9980-L9981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L9980-L9981)

```diff
-       start() {
-         this.syncAllMediaElements()
+       setExternalTexture(PP, JP) {
+         return -1 === this._options.externalTextures.indexOf(PP) && this._options.externalTextures.push(PP), this._externalTextures[PP] = JP, this
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L9983-L9986` → after: `L87-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L87-L88) · [Before (L9983-L9986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L9983-L9986)

```diff
-       pause() {
-         this.syncAllMediaElements({
-           pause: !0
-         })
+       setFloat(PP, JP) {
+         return this._checkUniform(PP), this._floats[PP] = JP, this
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L9988-L10000` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L90-L91) · [Before (L9988-L10000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L9988-L10000)

```diff
-       seekTo(bb) {
-         let {
-           time: Lb,
-           target: Qb,
-           mediaState: Yb
-         } = bb;
-         if (Yb.isPlaying) {
-           const bb = (Lb - Yb.lastInteractionTimeOffset) / 1e3 * Yb.playbackRate,
-             Vb = "duration" in Qb && Qb.duration;
-           if (Number.isNaN(Vb)) return void this.waitForMetadata(Qb);
-           let Hb = Yb.currentTimeAtLastInteraction + bb;
-           Qb.loop && !1 !== Vb && (Hb %= Vb), Qb.currentTime = Hb
-         } else Qb.pause(), Qb.currentTime = Yb.currentTimeAtLastInteraction
+       setInt(PP, JP) {
+         return this._checkUniform(PP), this._ints[PP] = JP, this
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10002-L10016` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L93-L94) · [Before (L10002-L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10002-L10016)

```diff
-       waitForMetadata(bb) {
-         if (this.metadataCallbackMap.has(bb)) return;
-         if (!("addEventListener" in bb)) return;
-         const Lb = () => {
-           this.metadataCallbackMap.delete(bb);
-           const Lb = this.mediaMap.get(bb);
-           Lb && this.seekTo({
-             time: this.getCurrentTime(),
-             target: bb,
-             mediaState: Lb
-           })
-         };
-         this.metadataCallbackMap.set(bb, Lb), bb.addEventListener("loadedmetadata", Lb, {
-           once: !0
-         })
+       setUInt(PP, JP) {
+         return this._checkUniform(PP), this._uints[PP] = JP, this
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10018-L10041` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L96-L97) · [Before (L10018-L10041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10018-L10041)

```diff
-       getMediaStateFromMutation(bb) {
-         let {
-           target: Lb,
-           timeOffset: Qb,
-           mutation: Yb
-         } = bb;
-         const Vb = this.mediaMap.get(Lb),
-           {
-             type: Hb,
-             playbackRate: Sb,
-             currentTime: rb,
-             muted: fb,
-             volume: mb,
-             loop: Ab
-           } = Yb;
-         return {
- ... (8 more removed lines; see GitHub link above)
+       setFloats(PP, JP) {
+         return this._checkUniform(PP), this._floatsArrays[PP] = JP, this
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10043-L10060` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L99-L100) · [Before (L10043-L10060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10043-L10060)

```diff
-       syncTargetWithState(bb) {
-         const Lb = this.mediaMap.get(bb);
-         if (!Lb) return;
-         const {
-           muted: Qb,
-           loop: Yb,
-           volume: Vb,
-           isPlaying: Hb
-         } = Lb, Sb = this.service.state.matches("paused"), rb = Lb.playbackRate * this.speedService.state.context.timer.speed;
-         try {
-           this.seekTo({
-             time: this.getCurrentTime(),
-             target: bb,
-             mediaState: Lb
-           }), bb.volume !== Vb && (bb.volume = Vb), bb.muted = Qb, bb.loop = Yb, bb.playbackRate !== rb && (bb.playbackRate = rb), Hb && !Sb ? bb.play() : bb.pause()
-         } catch (fb) {
- ... (2 more removed lines; see GitHub link above)
+       setColor3(PP, JP) {
+         return this._checkUniform(PP), this._colors3[PP] = JP, this
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10062-L10088` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L102-L103) · [Before (L10062-L10088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10062-L10088)

```diff
-       addMediaElements(bb, Lb, Qb) {
-         if (!["AUDIO", "VIDEO"].includes(bb.nodeName)) return;
-         const Yb = bb,
-           Vb = Qb.getMeta(Yb);
-         if (!Vb || !("attributes" in Vb)) return;
-         const Hb = this.service.state.matches("paused"),
-           Sb = Vb.attributes;
-         let rb = !1;
-         rb = Sb.rr_mediaState ? "played" === Sb.rr_mediaState : null !== Yb.getAttribute("autoplay"), rb && Hb && Yb.pause();
-         let fb = 1;
-         "number" === typeof Sb.rr_mediaPlaybackRate && (fb = Sb.rr_mediaPlaybackRate);
-         let mb = !1;
-         mb = "boolean" === typeof Sb.rr_mediaMuted ? Sb.rr_mediaMuted : null !== Yb.getAttribute("muted");
-         let Ab = !1;
-         Ab = "boolean" === typeof Sb.rr_mediaLoop ? Sb.rr_mediaLoop : null !== Yb.getAttribute("loop");
-         let Fb = 1;
- ... (11 more removed lines; see GitHub link above)
+       setColor3Array(PP, JP) {
+         return this._checkUniform(PP), this._colors3Arrays[PP] = JP.reduce(((PP, JP) => (PP.push(JP.r, JP.g, JP.b), PP)), []), this
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10090-L10100` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L105-L106) · [Before (L10090-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10090-L10100)

```diff
-       mediaMutation(bb) {
-         let {
-           target: Lb,
-           timeOffset: Qb,
-           mutation: Yb
-         } = bb;
-         this.mediaMap.set(Lb, this.getMediaStateFromMutation({
-           target: Lb,
-           timeOffset: Qb,
-           mutation: Yb
-         })), this.syncTargetWithState(Lb)
+       setColor4(PP, JP) {
+         return this._checkUniform(PP), this._colors4[PP] = JP, this
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10102-L10103` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L108-L109) · [Before (L10102-L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10102-L10103)

```diff
-       isSupportedMediaElement(bb) {
-         return ["AUDIO", "VIDEO"].includes(bb.nodeName)
+       setColor4Array(PP, JP) {
+         return this._checkUniform(PP), this._colors4Arrays[PP] = JP.reduce(((PP, JP) => (PP.push(JP.r, JP.g, JP.b, JP.a), PP)), []), this
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10105-L10106` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L111-L112) · [Before (L10105-L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10105-L10106)

```diff
-       reset() {
-         this.mediaMap.clear()
+       setVector2(PP, JP) {
+         return this._checkUniform(PP), this._vectors2[PP] = JP, this
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10108-L10411` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L114-L115) · [Before (L10108-L10411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10108-L10411)

```diff
-     }
- 
-     function Lf(bb, Lb) {
-       if ("DIALOG" !== bb.nodeName || bb instanceof bH) return;
-       const Qb = bb,
-         Yb = Qb.open,
-         Vb = Yb && Qb.matches("dialog:modal"),
-         Hb = Qb.getAttribute("rr_open_mode"),
-         Sb = "string" === typeof(null == Lb ? void 0 : Lb.attributes.open) || "string" === typeof Qb.getAttribute("open"),
-         rb = "modal" === Hb;
-       Yb && !(Vb && "non-modal" === Hb || !Vb && rb) || (Qb.isConnected ? (Yb && Qb.close(), Sb && (rb ? Qb.showModal() : Qb.show())) : console.warn("dialog is not attached to the dom", Qb))
-     }
- 
-     function Qf(bb, Lb) {
-       if ("DIALOG" !== bb.nodeName || bb instanceof bH) return;
-       const Qb = bb;
- ... (288 more removed lines; see GitHub link above)
+       setVector3(PP, JP) {
+         return this._checkUniform(PP), this._vectors3[PP] = JP, this
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10413-L10414` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L117-L118) · [Before (L10413-L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10413-L10414)

```diff
-       get timer() {
-         return this.service.state.context.timer
+       setVector4(PP, JP) {
+         return this._checkUniform(PP), this._vectors4[PP] = JP, this
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10416-L10417` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L120-L121) · [Before (L10416-L10417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10416-L10417)

```diff
-       on(bb, Lb) {
-         return this.emitter.on(bb, Lb), this
+       setQuaternion(PP, JP) {
+         return this._checkUniform(PP), this._quaternions[PP] = JP, this
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10419-L10420` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L123-L124) · [Before (L10419-L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10419-L10420)

```diff
-       off(bb, Lb) {
-         return this.emitter.off(bb, Lb), this
+       setQuaternionArray(PP, JP) {
+         return this._checkUniform(PP), this._quaternionsArrays[PP] = JP.reduce(((PP, JP) => (JP.toArray(PP, PP.length), PP)), []), this
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10422-L10430` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L126-L127) · [Before (L10422-L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10422-L10430)

```diff
-       setConfig(bb) {
-         Object.keys(bb).forEach((Lb => {
-           bb[Lb], this.config[Lb] = bb[Lb]
-         })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof bb.speed && this.speedService.send({
-           type: "SET_SPEED",
-           payload: {
-             speed: bb.speed
-           }
-         }), "undefined" !== typeof bb.mouseTail && (!1 === bb.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail … [truncated]
+       setMatrix(PP, JP) {
+         return this._checkUniform(PP), this._matrices[PP] = JP, this
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10432-L10438` → after: `L129-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L129-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L129-L133) · [Before (L10432-L10438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10432-L10438)

```diff
-       getMetaData() {
-         const bb = this.service.state.context.events[0],
-           Lb = this.service.state.context.events[this.service.state.context.events.length - 1];
-         return {
-           startTime: bb.timestamp,
-           endTime: Lb.timestamp,
-           totalTime: Lb.timestamp - bb.timestamp
+       setMatrices(PP, JP) {
+         this._checkUniform(PP);
+         const RP = new Float32Array(16 * JP.length);
+         for (let AP = 0; AP < JP.length; AP++) {
+           JP[AP].copyToArray(RP, 16 * AP)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10441-L10442` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L137-L138) · [Before (L10441-L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10441-L10442)

```diff
-       getCurrentTime() {
-         return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
+       setMatrix3x3(PP, JP) {
+         return this._checkUniform(PP), this._matrices3x3[PP] = JP, this
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10444-L10449` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L140-L141) · [Before (L10444-L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10444-L10449)

```diff
-       getTimeOffset() {
-         const {
-           baselineTime: bb,
-           events: Lb
-         } = this.service.state.context;
-         return bb - Lb[0].timestamp
+       setMatrix2x2(PP, JP) {
+         return this._checkUniform(PP), this._matrices2x2[PP] = JP, this
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10451-L10487` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L143-L144) · [Before (L10451-L10487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10451-L10487)

```diff
-       getMirror() {
-         return this.mirror
-       }
-       play() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         var Lb, Qb;
-         this.service.state.matches("paused") || this.service.send({
-           type: "PAUSE"
-         }), this.service.send({
-           type: "PLAY",
-           payload: {
-             timeOffset: bb
-           }
-         }), null == (Qb = null == (Lb = this.iframe.contentDocument) ? void 0 : Lb.getElementsByTagName("html")[0]) || Qb.classList.remove("rrweb-paused"), this.emitter.emit(IS.Start)
-       }
-       pause(bb) {
- ... (21 more removed lines; see GitHub link above)
+       setArray2(PP, JP) {
+         return this._checkUniform(PP), this._vectors2Arrays[PP] = JP, this
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10489-L10496` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L146-L147) · [Before (L10489-L10496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10489-L10496)

```diff
-       addEvent(bb) {
-         const Lb = this.config.unpackFn ? this.config.unpackFn(bb) : bb;
-         Sf(Lb) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
-           type: "ADD_EVENT",
-           payload: {
-             event: Lb
-           }
-         })))
+       setArray3(PP, JP) {
+         return this._checkUniform(PP), this._vectors3Arrays[PP] = JP, this
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10498-L10499` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L149-L150) · [Before (L10498-L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10498-L10499)

```diff
-       enableInteract() {
-         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
+       setArray4(PP, JP) {
+         return this._checkUniform(PP), this._vectors4Arrays[PP] = JP, this
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10501-L10502` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L152-L153) · [Before (L10501-L10502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10501-L10502)

```diff
-       disableInteract() {
-         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
+       setUniformBuffer(PP, JP) {
+         return -1 === this._options.uniformBuffers.indexOf(PP) && this._options.uniformBuffers.push(PP), this._uniformBuffers[PP] = JP, this
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10504-L10505` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L155-L156) · [Before (L10504-L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10504-L10505)

```diff
-       resetCache() {
-         this.cache = vQ()
+       setTextureSampler(PP, JP) {
+         return -1 === this._options.samplerObjects.indexOf(PP) && this._options.samplerObjects.push(PP), this._textureSamplers[PP] = JP, this
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10507-L10519` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L158-L159) · [Before (L10507-L10519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10507-L10519)

```diff
-       setupDom() {
-         this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== t … [truncated]
-           var Lb;
-           if (!bb.root.isConnected) throw new Error(RQ);
-           const Qb = bb.root.ownerDocument.createElement("iframe");
-           for (const [Vb, Hb] of Object.entries(bb.iframeAttributes || {})) "sandbox" !== Vb && Qb.setAttribute(Vb, Hb);
-           Qb.setAttribute("sandbox", "allow-same-origin"), bb.root.appendChild(Qb);
-           const Yb = Qb.contentDocument;
-           if (!Yb || !Qb.contentWindow) throw null == (Lb = Qb.parentNode) || Lb.removeChild(Qb), new Error(RQ);
-           return dQ.add(Yb), Qb
-         }({
-           root: this.wrapper
-         }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Kr(this.iframe.contentWindow, this.iframe.contentDocument), wS(this.iframe.contentWindow))
+       setStorageBuffer(PP, JP) {
+         return -1 === this._options.storageBuffers.indexOf(PP) && this._options.storageBuffers.push(PP), this._storageBuffers[PP] = JP, this
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10521-L10555` → after: `L161-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L161-L164) · [Before (L10521-L10555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10521-L10555)

```diff
-       rebuildFullSnapshot(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
-         Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
-         const Qb = [],
-           Yb = new Set,
-           Vb = (Lb, Vb) => {
-             if ("DIALOG" === Lb.nodeName && Yb.add(Lb), this.collectIframeAndAttachDocument(Qb, Lb), this.mediaManager.isSupportedMediaElement(Lb)) {
-               const {
-                 events: Qb
-               } = this.service.state.context;
-               this.mediaManager.addMediaElements(Lb, bb.timestamp - Qb[0].timestamp, this.mirror)
-             }
-             for (const bb of this.config.plugins || []) bb.onBuild && bb.onBuild(Lb, {
-               id: Vb,
-               replayer: this
- ... (19 more removed lines; see GitHub link above)
+       setDefine(PP, JP) {
+         const RP = PP.trimEnd() + " ",
+           AP = this.options.defines.findIndex((JP => JP === PP || JP.startsWith(RP)));
+         return AP >= 0 && this.options.defines.splice(AP, 1), ("boolean" !== typeof JP || JP) && this.options.defines.push(RP + JP), this
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10557-L10575` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L166-L167) · [Before (L10557-L10575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10557-L10575)

```diff
-       insertStyleRules(bb, Lb) {
-         var Qb;
-         const Yb = (Vb = this.config.blockClass, [`.${Vb} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
-         var Vb;
-         if (this.config.pauseAnimation && Yb.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), Yb.length)
-           if (this.usingVirtualDom) {
-             const Qb = this.virtualDom.createElement("style");
-             this.virtualDom.mirror.add(Qb, BH(Qb, this.virtualDom.unserializedId)), bb.insertBefore(Qb, Lb), Qb.rules.push({
-               source: KS.StyleSheetRule,
-               adds: Yb.map(((bb, Lb) => ({
-                 rule: bb,
-                 index: Lb
-               })))
-             })
-           } else {
-             const Vb = document.createElement("style");
- ... (3 more removed lines; see GitHub link above)
+       isReadyForSubMesh(PP, JP, RP) {
+         return this.isReady(PP, RP, JP)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10577-L10578` → after: `L169-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L169-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L169-L176) · [Before (L10577-L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10577-L10578)

```diff
-       attachDocumentToIframe(bb, Lb) {
-         const Qb = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
+       isReady(PP, JP, RP) {
+         const AP = RP && this._storeEffectOnSubMeshes;
+         if (this.isFrozen) {
+           const PP = AP ? RP._drawWrapper : this._drawWrapper;
+           if (PP.effect && PP._wasPreviouslyReady && PP._wasPreviouslyUsingInstances === JP) return !0
+         }
+         const sP = this.YM(),
+           GP = sP.Ky(),
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10580-L10618` → after: `L178-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L178-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L178-L187) · [Before (L10580-L10618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10580-L10618)

```diff
-           Vb = new Set,
-           Hb = (bb, Hb) => {
-             "DIALOG" === bb.nodeName && Vb.add(bb), this.collectIframeAndAttachDocument(Yb, bb);
-             const Sb = Qb.getMeta(bb);
-             if ((null == Sb ? void 0 : Sb.type) === ES.Element && "HTML" === (null == Sb ? void 0 : Sb.tagName.toUpperCase())) {
-               const {
-                 documentElement: bb,
-                 head: Qb
-               } = Lb.contentDocument;
-               this.insertStyleRules(bb, Qb)
-             }
-             if (!this.usingVirtualDom)
-               for (const Lb of this.config.plugins || []) Lb.onBuild && Lb.onBuild(bb, {
-                 id: Hb,
-                 replayer: this
-               })
- ... (23 more removed lines; see GitHub link above)
+           IP = [];
+         let gP = null,
+           zP = this._shaderPath,
+           xP = this._options.uniforms,
+           LP = this._options.uniformBuffers,
+           HP = this._options.samplers;
+         GP.getCaps().multiview && sP.activeCamera && sP.activeCamera.outputRenderTarget && sP.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, wP.push("#define MULTIVIEW"), -1 !== xP.indexOf("viewProjection") && -1 === xP.indexOf("viewProjectionR") &&  … [truncated]
+         for (let fP = 0; fP < this._options.defines.length; fP++) {
+           const PP = 0 === this._options.defines[fP].indexOf("#define") ? this._options.defines[fP] : `#define ${this._options.defines[fP]}`;
+           wP.push(PP)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10620-L10623` → after: `L189-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L189-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L189-L196) · [Before (L10620-L10623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10620-L10623)

```diff
-       }
-       waitForStylesheetLoad() {
-         var bb;
-         const Lb = null == (bb = this.iframe.contentDocument) ? void 0 : bb.head;
+         for (let fP = 0; fP < this._options.attributes.length; fP++) IP.push(this._options.attributes[fP]);
+         if (PP && PP.isVerticesDataPresent(SP.k.ColorKind) && (-1 === IP.indexOf(SP.k.ColorKind) && IP.push(SP.k.ColorKind), wP.push("#define VERTEXCOLOR")), JP && (wP.push("#define INSTANCES"), (0, vP.ib)(IP, this._materialHelperNeedsPreviousMatrices), PP?.hasThinInstances && (w … [truncated]
+           IP.push(SP.k.MatricesIndicesKind), IP.push(SP.k.MatricesWeightsKind), PP.numBoneInfluencers > 4 && (IP.push(SP.k.MatricesIndicesExtraKind), IP.push(SP.k.MatricesWeightsExtraKind));
+           const JP = PP.skeleton;
+           wP.push("#define NUM_BONE_INFLUENCERS " + PP.numBoneInfluencers), gP = new lP.c, gP.addCPUSkinningFallback(0, PP), JP.isUsingTextureForMatrices ? (wP.push("#define BONETEXTURE"), -1 === xP.indexOf("boneTextureInfo") && xP.push("boneTextureInfo"), -1 === this._options.sa … [truncated]
+         } else wP.push("#define NUM_BONE_INFLUENCERS 0");
+         let ZP = 0;
+         const nP = PP ? PP.morphTargetManager : null;
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10625-L10653` → after: `L198-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L198-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L198-L243) · [Before (L10625-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10625-L10653)

```diff
-           const bb = new Set;
-           let Qb, Yb = this.service.state;
-           const Vb = () => {
-             Yb = this.service.state
-           };
-           this.emitter.on(IS.Start, Vb), this.emitter.on(IS.Pause, Vb);
-           const Hb = () => {
-             this.emitter.off(IS.Start, Vb), this.emitter.off(IS.Pause, Vb)
-           };
-           Lb.querySelectorAll('link[rel="stylesheet"]').forEach((Lb => {
-             Lb.sheet || (bb.add(Lb), Lb.addEventListener("load", (() => {
-               bb.delete(Lb), 0 === bb.size && -1 !== Qb && (Yb.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(IS.LoadStylesheetEnd), Qb && clearTimeout(Qb), Hb())
-             })))
-           })), bb.size > 0 && (this.service.send({
-             type: "PAUSE"
-           }), this.emitter.emit(IS.LoadStylesheetStart), Qb = setTimeout((() => {
- ... (13 more removed lines; see GitHub link above)
+           const JP = -1 !== wP.indexOf("#define UV1"),
+             RP = -1 !== wP.indexOf("#define UV2"),
+             AP = -1 !== wP.indexOf("#define TANGENT"),
+             fP = -1 !== wP.indexOf("#define NORMAL"),
+             sP = -1 !== wP.indexOf("#define VERTEXCOLOR");
+           ZP = (0, vP.L)(nP, wP, IP, PP, !0, fP, AP, JP, RP, sP), nP.isUsingTextureForTargets && (-1 === xP.indexOf("morphTargetTextureIndices") && xP.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTar … [truncated]
+         } else wP.push("#define NUM_MORPH_INFLUENCERS 0");
+         if (PP) {
+           const RP = PP.bakedVertexAnimationManager;
+           RP && RP.isEnabled && (wP.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === xP.indexOf("bakedVertexAnimationSettings") && xP.push("bakedVertexAnimationSettings"), -1 === xP.indexOf("bakedVertexAnimationTextureSizeInverted") && xP.push("bakedVertexAnimationTextureSi … [truncated]
+         }
+         for (const fP in this._textures)
+           if (!this._textures[fP].isReady()) return !1;
+         for (const fP in this._internalTextures)
+           if (!this._internalTextures[fP].isReady) return !1;
+         PP && this.needAlphaTestingForMesh(PP) && wP.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, jP.e)(xP), (0, jP.m)(this, sP, wP)), sP.fogEnabled && PP?.applyFog && sP.fogMode !== fP.f.FOGMODE_NONE && (wP.push("#define FOG"), -1 === xP.indexOf("view") & … [truncated]
+ ... (30 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10655-L10661` → after: `L245-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L245-L249) · [Before (L10655-L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10655-L10661)

```diff
-       preloadImages(bb, Lb) {
-         if ("drawImage" === bb.property && "string" === typeof bb.args[0] && !this.imageMap.has(Lb)) {
-           const bb = document.createElement("canvas"),
-             Lb = bb.getContext("2d"),
-             Qb = null == Lb ? void 0 : Lb.createImageData(bb.width, bb.height);
-           null == Lb || Lb.putImageData(Qb, 0, 0)
-         }
+       bindOnlyWorldMatrix(PP, JP) {
+         const RP = JP ?? this.getEffect();
+         if (!RP) return;
+         const AP = this._options.uniforms; - 1 !== AP.indexOf("world") && RP.setMatrix("world", PP);
+         const fP = this.YM(); - 1 !== AP.indexOf("worldView") && (PP.multiplyToRef(fP.getViewMatrix(), this._cachedWorldViewMatrix), RP.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== AP.indexOf("worldViewProjection") && (PP.multiplyToRef(fP.getTransformMatrix(), thi … [truncated]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10663-L10687` → after: `L251-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L251-L252) · [Before (L10663-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10663-L10687)

```diff
-       async deserializeAndPreloadCanvasEvents(bb, Lb) {
-         if (!this.canvasEventMap.has(Lb)) {
-           const Qb = {
-             isUnchanged: !0
-           };
-           if ("commands" in bb) {
-             const Yb = await Promise.all(bb.commands.map((async bb => {
-               const Lb = await Promise.all(bb.args.map(nr(this.imageMap, null, Qb)));
-               return {
-                 ...bb,
-                 args: Lb
-               }
-             })));
-             !1 === Qb.isUnchanged && this.canvasEventMap.set(Lb, {
-               ...bb,
-               commands: Yb
- ... (9 more removed lines; see GitHub link above)
+       bindForSubMesh(PP, JP, RP) {
+         this.bind(PP, JP, RP._drawWrapperOverride?.effect, RP)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10689-L10760` → after: `L254-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L254-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L254-L266) · [Before (L10689-L10760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10689-L10760)

```diff
-       applyIncremental(bb, Lb) {
-         var Qb, Yb, Vb;
-         const {
-           data: Hb
-         } = bb;
-         switch (Hb.source) {
-           case KS.Mutation:
-             try {
-               this.applyMutation(Hb, Lb)
-             } catch (Sb) {
-               this.warn(`Exception in mutation ${Sb.message||Sb}`, Hb)
-             }
-             break;
-           case KS.Drag:
-           case KS.TouchMove:
-           case KS.MouseMove:
- ... (56 more removed lines; see GitHub link above)
+       bind(PP, JP, RP, AP) {
+         const fP = AP && this._storeEffectOnSubMeshes,
+           sP = RP ?? (fP ? AP.effect : this.getEffect());
+         if (!sP) return;
+         const SP = this.YM();
+         this._activeEffect = sP, this.bindOnlyWorldMatrix(PP, RP);
+         const GP = this._options.uniformBuffers;
+         let lP = !1;
+         if (sP && GP && GP.length > 0 && SP.Ky().supportsUniformBuffers)
+           for (let IP = 0; IP < GP.length; ++IP) {
+             switch (GP[IP]) {
+               case "Mesh":
+                 JP && (JP.getMeshUniformBuffer().bindToEffect(sP, "Mesh"), JP.transferToEffect(PP));
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10762-L10789` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L268-L269) · [Before (L10762-L10789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10762-L10789)

```diff
-               default:
-                 Qb.dispatchEvent(bb)
-             }
-             break
-           }
-           case KS.Scroll:
-             if (-1 === Hb.id) break;
-             if (this.usingVirtualDom) {
-               const bb = this.virtualDom.mirror.RSb(Hb.id);
-               if (!bb) return this.debugNodeNotFound(Hb, Hb.id);
-               bb.scrollData = Hb;
-               break
-             }
-             this.applyScroll(Hb, Lb);
-             break;
-           case KS.ViewportResize:
- ... (12 more removed lines; see GitHub link above)
+               case "Scene":
+                 (0, vP.u)(sP, SP.getSceneUniformBuffer()), SP.finalizeSceneUbo(), lP = !0
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10807-L10849` → after: `L272-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L272-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L272-L314) · [Before (L10807-L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10807-L10849)

```diff
-           case KS.StyleSheetRule:
-           case KS.StyleDeclaration:
-             this.usingVirtualDom ? Hb.styleId ? this.constructedStyleMutations.push(Hb) : Hb.id && (null == (Yb = this.virtualDom.mirror.RSb(Hb.id)) || Yb.rules.push(Hb)) : this.applyStyleSheetMutation(Hb);
-             break;
-           case KS.CanvasMutation:
-             if (!this.config.UNSAFE_replayCanvas) return;
-             if (this.usingVirtualDom) {
-               const Lb = this.virtualDom.mirror.RSb(Hb.id);
-               if (!Lb) return this.debugNodeNotFound(Hb, Hb.id);
-               Lb.canvasMutations.push({
-                 event: bb,
-                 mutation: Hb
-               })
-             } else {
-               const Lb = this.mirror.RSb(Hb.id);
-               if (!Lb) return this.debugNodeNotFound(Hb, Hb.id);
- ... (27 more removed lines; see GitHub link above)
+         const wP = JP && fP ? this._mustRebind(SP, sP, AP, JP.visibility) : SP.getCachedMaterial() !== this;
+         if (sP && wP) {
+           let PP;
+           for (PP in lP || -1 === this._options.uniforms.indexOf("view") || sP.setMatrix("view", SP.getViewMatrix()), lP || -1 === this._options.uniforms.indexOf("projection") || sP.setMatrix("projection", SP.getProjectionMatrix()), lP || -1 === this._options.uniforms.indexOf("vi … [truncated]
+           for (PP in this._internalTextures) sP._bindTexture(PP, this._internalTextures[PP]);
+           for (PP in this._textureArrays) sP.setTextureArray(PP, this._textureArrays[PP]);
+           for (PP in this._ints) sP.setInt(PP, this._ints[PP]);
+           for (PP in this._uints) sP.setUInt(PP, this._uints[PP]);
+           for (PP in this._floats) sP.setFloat(PP, this._floats[PP]);
+           for (PP in this._floatsArrays) sP.setArray(PP, this._floatsArrays[PP]);
+           for (PP in this._colors3) sP.setColor3(PP, this._colors3[PP]);
+           for (PP in this._colors3Arrays) sP.setArray3(PP, this._colors3Arrays[PP]);
+           for (PP in this._colors4) {
+             const JP = this._colors4[PP];
+             sP.setFloat4(PP, JP.r, JP.g, JP.b, JP.a)
+           }
+ ... (27 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10851-L10947` → after: `L316-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L316-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L316-L321) · [Before (L10851-L10947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10851-L10947)

```diff
-       }
-       applyMutation(bb, Lb) {
-         if (this.config.useVirtualDom && !this.usingVirtualDom && Lb && (this.usingVirtualDom = !0, EH(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
-           for (const fb in this.legacy_missingNodeRetryMap) try {
-             const bb = this.legacy_missingNodeRetryMap[fb],
-               Lb = IH(bb.node, this.virtualDom, this.mirror);
-             Lb && (bb.node = Lb)
-           } catch (rb) {
-             this.warn(rb)
-           }
-         const Qb = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
-         bb.removes = bb.removes.filter((Lb => !!Qb.RSb(Lb.id) || (this.warnNodeNotFound(bb, Lb.id), !1))), bb.removes.forEach((Lb => {
-           var Yb;
-           const Vb = Qb.RSb(Lb.id);
-           if (!Vb) return;
-           let Hb = Qb.RSb(Lb.parentId);
- ... (81 more removed lines; see GitHub link above)
+         if (sP && JP && (wP || !this.isFrozen)) {
+           (0, vP.t)(JP, sP), JP.morphTargetManager && JP.morphTargetManager.isUsingTextureForTargets && JP.morphTargetManager._bind(sP);
+           const PP = JP.bakedVertexAnimationManager;
+           if (PP && PP.isEnabled) {
+             const PP = fP ? AP._drawWrapper : this._drawWrapper;
+             JP.bakedVertexAnimationManager?.bind(sP, !!PP._wasPreviouslyUsingInstances)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10950-L11078` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L324) · [Before (L10950-L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L10950-L11078)

```diff
-         Object.keys(Yb).length && Object.assign(this.legacy_missingNodeRetryMap, Yb), sS(bb.texts).forEach((Lb => {
-           var Yb;
-           const Vb = Qb.RSb(Lb.id);
-           if (!Vb) {
-             if (bb.removes.find((bb => bb.id === Lb.id))) return;
-             return this.warnNodeNotFound(bb, Lb.id)
-           }
-           const Hb = Vb.parentElement;
-           if (Lb.value && Hb && "STYLE" === Hb.tagName ? Vb.textContent = nQ(Lb.value, this.cache) : Vb.textContent = Lb.value, this.usingVirtualDom) {
-             const bb = Vb.parentNode;
-             (null == (Yb = null == bb ? void 0 : bb.rules) ? void 0 : Yb.length) > 0 && (bb.rules = [])
-           }
-         })), bb.attributes.forEach((Lb => {
-           var Yb;
-           const Vb = Qb.RSb(Lb.id);
-           if (!Vb) {
- ... (113 more removed lines; see GitHub link above)
+         this._afterBind(JP, sP, AP)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L11080-L11127` → after: `L326-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L326-L331) · [Before (L11080-L11127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L11080-L11127)

```diff
-       applyStyleSheetMutation(bb) {
-         var Lb;
-         let Qb = null;
-         bb.styleId ? Qb = this.styleMirror.getStyle(bb.styleId) : bb.id && (Qb = (null == (Lb = this.mirror.RSb(bb.id)) ? void 0 : Lb.sheet) || null), Qb && (bb.source === KS.StyleSheetRule ? this.applyStyleSheetRule(bb, Qb) : bb.source === KS.StyleDeclaration && this.applyStyleD … [truncated]
-       }
-       applyStyleSheetRule(bb, Lb) {
-         var Qb, Yb, Vb, Hb;
-         if (null == (Qb = bb.adds) || Qb.forEach((bb => {
-             let {
-               rule: Qb,
-               index: Yb
-             } = bb;
-             try {
-               if (Array.isArray(Yb)) {
-                 const {
-                   positions: bb,
- ... (32 more removed lines; see GitHub link above)
+       getActiveTextures() {
+         const PP = super.getActiveTextures();
+         for (const JP in this._textures) PP.push(this._textures[JP]);
+         for (const JP in this._textureArrays) {
+           const RP = this._textureArrays[JP];
+           for (let JP = 0; JP < RP.length; JP++) PP.push(RP[JP])
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L11129-L11131` → after: `L333-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L333-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L333-L345) · [Before (L11129-L11131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L11129-L11131)

```diff
-         if (bb.remove) {
-           const Qb = lS(Lb.rules, bb.index);
-           (null == Qb ? void 0 : Qb.style) && Qb.style.removeProperty(bb.remove.property)
+         return PP
+       }
+       hasTexture(PP) {
+         if (super.hasTexture(PP)) return !0;
+         for (const RP in this._textures)
+           if (this._textures[RP] === PP) return !0;
+         const JP = PP.getInternalTexture();
+         for (const RP in this._internalTextures)
+           if (this._internalTextures[RP] === JP) return !0;
+         for (const RP in this._textureArrays) {
+           const JP = this._textureArrays[RP];
+           for (let RP = 0; RP < JP.length; RP++)
+             if (JP[RP] === PP) return !0
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L11134-L11152` → after: `L349-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L349-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L349-L354) · [Before (L11134-L11152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L11134-L11152)

```diff
-       applyAdoptedStyleSheet(bb) {
-         var Lb;
-         const Qb = this.mirror.RSb(bb.id);
-         if (!Qb) return;
-         null == (Lb = bb.styles) || Lb.forEach((bb => {
-           var Lb;
-           let Yb = null,
-             Vb = null;
-           if (aS(Qb) ? Vb = (null == (Lb = Qb.ownerDocument) ? void 0 : Lb.defaultView) || null : "#document" === Qb.nodeName && (Vb = Qb.defaultView), Vb) try {
-             Yb = new Vb.CSSStyleSheet, this.styleMirror.add(Yb, bb.styleId), this.applyStyleSheetRule({
-               source: KS.StyleSheetRule,
-               adds: bb.rules
-             }, Yb)
-           } catch (Hb) {}
-         }));
-         let Yb = 0;
- ... (3 more removed lines; see GitHub link above)
+       clone(PP) {
+         const JP = AP.d.Clone((() => new xP(PP, this.YM(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
+         JP.name = PP, JP.id = PP, "object" === typeof JP._shaderPath && (JP._shaderPath = {
+           ...JP._shaderPath
+         }), this._options = {
+           ...this._options
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L11154` → after: `L356-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L356-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L356-L389) · [Before (L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L11154)

```diff
-         Vb(Qb, bb.styleIds)
+         const RP = Object.keys(this._options);
+         for (const AP of RP) {
+           const PP = this._options[AP];
+           Array.isArray(PP) && (this._options[AP] = PP.slice(0))
+         }
+         this.stencil.copyTo(JP.stencil);
+         for (const AP in this._textures) JP.setTexture(AP, this._textures[AP]);
+         for (const AP in this._internalTextures) JP.setInternalTexture(AP, this._internalTextures[AP]);
+         for (const AP in this._textureArrays) JP.setTextureArray(AP, this._textureArrays[AP]);
+         for (const AP in this._externalTextures) JP.setExternalTexture(AP, this._externalTextures[AP]);
+         for (const AP in this._ints) JP.setInt(AP, this._ints[AP]);
+         for (const AP in this._uints) JP.setUInt(AP, this._uints[AP]);
+         for (const AP in this._floats) JP.setFloat(AP, this._floats[AP]);
+         for (const AP in this._floatsArrays) JP.setFloats(AP, this._floatsArrays[AP]);
+         for (const AP in this._colors3) JP.setColor3(AP, this._colors3[AP]);
+         for (const AP in this._colors3Arrays) JP._colors3Arrays[AP] = this._colors3Arrays[AP];
+ ... (18 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L11156-L11167` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L391) · [Before (L11156-L11167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L11156-L11167)

```diff
-       legacy_resolveMissingNode(bb, Lb, Qb, Yb) {
-         const {
-           previousId: Vb,
-           nextId: Hb
-         } = Yb, Sb = Vb && bb[Vb], rb = Hb && bb[Hb];
-         if (Sb) {
-           const {
-             node: Yb,
-             mutation: Vb
-           } = Sb;
-           Lb.insertBefore(Yb, Qb), delete bb[Vb.node.id], delete this.legacy_missingNodeRetryMap[Vb.node.id], (Vb.previousId || Vb.nextId) && this.legacy_resolveMissingNode(bb, Lb, Yb, Vb)
-         }
+       dispose(PP, JP, RP) {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L11169-L11173` → after: `L393-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L393-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L393-L399) · [Before (L11169-L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L11169-L11173)

```diff
-           const {
-             node: Yb,
-             mutation: Vb
-           } = rb;
-           Lb.insertBefore(Yb, Qb.nextSibling), delete bb[Vb.node.id], delete this.legacy_missingNodeRetryMap[Vb.node.id], (Vb.previousId || Vb.nextId) && this.legacy_resolveMissingNode(bb, Lb, Yb, Vb)
+           let PP;
+           for (PP in this._textures) this._textures[PP].dispose();
+           for (PP in this._internalTextures) this._internalTextures[PP].dispose();
+           for (PP in this._textureArrays) {
+             const JP = this._textureArrays[PP];
+             for (let PP = 0; PP < JP.length; PP++) JP[PP].dispose()
+           }
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L11176-L11212` → after: `L403-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L403-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L403-L447) · [Before (L11176-L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L11176-L11212)

```diff
-       moveAndHover(bb, Lb, Qb, Yb, Vb) {
-         const Hb = this.mirror.RSb(Qb);
-         if (!Hb) return this.debugNodeNotFound(Vb, Qb);
-         const Sb = iS(Hb, this.iframe),
-           rb = bb * Sb.absoluteScale + Sb.x,
-           fb = Lb * Sb.absoluteScale + Sb.y;
-         this.mouse.style.left = `${rb}px`, this.mouse.style.top = `${fb}px`, Yb || this.drawMouseTail({
-           x: rb,
-           y: fb
-         }), this.hoverElements(Hb)
-       }
-       drawMouseTail(bb) {
-         if (!this.mouseTail) return;
-         const {
-           lineCap: Lb,
-           lineWidth: Qb,
- ... (21 more removed lines; see GitHub link above)
+       serialize() {
+         const PP = AP.d.Serialize(this);
+         let JP;
+         for (JP in PP.customType = "BABYLON.ShaderMaterial", PP.uniqueId = this.uniqueId, PP.options = this._options, PP.shaderPath = this._shaderPath, PP.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, PP.stencil = this.stencil.serialize(), PP.textures = {}, this._texture … [truncated]
+         for (JP in PP.textureArrays = {}, this._textureArrays) {
+           PP.textureArrays[JP] = [];
+           const RP = this._textureArrays[JP];
+           for (let AP = 0; AP < RP.length; AP++) PP.textureArrays[JP].push(RP[AP].serialize())
+         }
+         for (JP in PP.ints = {}, this._ints) PP.ints[JP] = this._ints[JP];
+         for (JP in PP.uints = {}, this._uints) PP.uints[JP] = this._uints[JP];
+         for (JP in PP.floats = {}, this._floats) PP.floats[JP] = this._floats[JP];
+         for (JP in PP.floatsArrays = {}, this._floatsArrays) PP.floatsArrays[JP] = this._floatsArrays[JP];
+         for (JP in PP.colors3 = {}, this._colors3) {
+           const RP = this._colors3[JP];
+           PP.colors3[JP] = [RP.r, RP.g, RP.b]
+ ... (29 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L11214-L11219` → after: `L449-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L449-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L449-L471) · [Before (L11214-L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L11214-L11219)

```diff
-       backToNormal() {
-         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
-           type: "BACK_TO_NORMAL"
-         }), this.emitter.emit(IS.SkipEnd, {
-           speed: this.speedService.state.context.normalSpeed
-         }))
+     }
+ 
+     function LP(PP, JP, RP) {
+       const fP = AP.d.Parse((() => new xP(PP.name, JP, PP.shaderPath, PP.options, PP.storeEffectOnSubMeshes)), PP, JP, RP);
+       let SP;
+       for (SP in PP.stencil && fP.stencil.parse(PP.stencil, JP, RP), PP.textures) fP.setTexture(SP, GP.h.Parse(PP.textures[SP], JP, RP));
+       for (SP in PP.textureArrays) {
+         const AP = PP.textureArrays[SP],
+           sP = [];
+         for (let PP = 0; PP < AP.length; PP++) sP.push(GP.h.Parse(AP[PP], JP, RP));
+         fP.setTextureArray(SP, sP)
+       }
+       for (SP in PP.ints) fP.setInt(SP, PP.ints[SP]);
+       for (SP in PP.uints) fP.setUInt(SP, PP.uints[SP]);
+       for (SP in PP.floats) fP.setFloat(SP, PP.floats[SP]);
+       for (SP in PP.floatsArrays) fP.setFloats(SP, PP.floatsArrays[SP]);
+ ... (7 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L11221-L11222` → after: `L473-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L473-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L473-L488) · [Before (L11221-L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L11221-L11222)

```diff
-       warnNodeNotFound(bb, Lb) {
-         this.warn(`Node with id '${Lb}' not found. `, bb)
+       for (SP in PP.colors3Arrays) {
+         const JP = PP.colors3Arrays[SP].reduce(((PP, JP, RP) => (RP % 3 === 0 ? PP.push([JP]) : PP[PP.length - 1].push(JP), PP)), []).map((PP => ({
+           r: PP[0],
+           g: PP[1],
+           b: PP[2]
+         })));
+         fP.setColor3Array(SP, JP)
+       }
+       for (SP in PP.colors4) {
+         const JP = PP.colors4[SP];
+         fP.setColor4(SP, {
+           r: JP[0],
+           g: JP[1],
+           b: JP[2],
+           a: JP[3]
+         })
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L11224-L11225` → after: `L490-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L490-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L490-L497) · [Before (L11224-L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L11224-L11225)

```diff
-       warnCanvasMutationFailed(bb, Lb) {
-         this.warn("Has error on canvas update", Lb, "canvas mutation:", bb)
+       for (SP in PP.colors4Arrays) {
+         const JP = PP.colors4Arrays[SP].reduce(((PP, JP, RP) => (RP % 4 === 0 ? PP.push([JP]) : PP[PP.length - 1].push(JP), PP)), []).map((PP => ({
+           r: PP[0],
+           g: PP[1],
+           b: PP[2],
+           a: PP[3]
+         })));
+         fP.setColor4Array(SP, JP)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L11227-L11228` → after: `L499-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L499-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L499-L504) · [Before (L11227-L11228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L11227-L11228)

```diff
-       debugNodeNotFound(bb, Lb) {
-         this.debug(`Node with id '${Lb}' not found. `, bb)
+       for (SP in PP.vectors2) {
+         const JP = PP.vectors2[SP];
+         fP.setVector2(SP, {
+           x: JP[0],
+           y: JP[1]
+         })
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L11230-L11234` → after: `L506-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L506-L512) · [Before (L11230-L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L11230-L11234)

```diff
-       warn() {
-         if (this.config.showWarning) {
-           for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
-           this.config.logger.warn(Vf, ...Lb)
-         }
+       for (SP in PP.vectors3) {
+         const JP = PP.vectors3[SP];
+         fP.setVector3(SP, {
+           x: JP[0],
+           y: JP[1],
+           z: JP[2]
+         })
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L11236-L11240` → after: `L514-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L514-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/334.js#L514-L521) · [Before (L11236-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/334.js#L11236-L11240)

```diff
-       debug() {
-         if (this.config.showDebug) {
-           for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
-           this.config.logger.log(Vf, ...Lb)
-         }
+       for (SP in PP.vectors4) {
+         const JP = PP.vectors4[SP];
+         fP.setVector4(SP, {
+           x: JP[0],
+           y: JP[1],
+           z: JP[2],
+           w: JP[3]
+         })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/335.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/335.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/335.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/335.js#L4-L7)

```diff
-   44689: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => wb,
-       installListedShaderPack: () => Fb
+   45032: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => FR
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9-L21` → after: `L8-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L8-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/335.js#L8-L423) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/335.js#L9-L21)

```diff
-     var Yb = Qb(8572),
-       Vb = Qb(4877),
-       Hb = Qb(1484),
-       Sb = Qb(8637),
-       rb = Qb(4869),
-       fb = Qb(4862),
-       mb = Qb(8682),
-       Ab = Qb(8671);
-     async function Fb(bb) {
-       const Lb = await (0, Sb.loadPageShaderPackCompiler)();
-       if (null === Lb) return {
-         kind: "failed",
-         reason: "compiler"
+     var AP = RP(71),
+       fP = RP(1337),
+       sP = RP.n(fP);
+     const SP = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       GP = 3e3;
+ 
+     function lP(PP) {
+       return PP.down && PP.inPlay && !PP.bound
+     }
+ 
+     function wP(PP, JP) {
+       let RP = 0,
+         AP = PP.length;
+       for (; RP < AP;) {
+         const fP = RP + AP >> 1;
+         PP[fP].atMs <= JP ? RP = fP + 1 : AP = fP
+ ... (400 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L23-L26` → after: `L425-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L425-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/335.js#L425-L432) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/335.js#L23-L26)

```diff
-       const Qb = await wb(bb, Lb);
-       return "failed" === Qb.kind ? Qb : await (0, mb.saveShaderPack)(Qb.stored, Lb) ? ((0, fb.f)(), Qb) : {
-         kind: "failed",
-         reason: "save"
+       for (const sP of [...PP.videoSegments, ...PP.telemetryChunks]) fP(sP.startMs), fP(sP.endMs);
+       for (const sP of PP.domEvents) fP(JP.toEpoch(sP.timestamp));
+       return RP < AP ? {
+         startMs: RP,
+         endMs: AP
+       } : {
+         startMs: 0,
+         endMs: 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L29-L30` → after: `L435-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L435-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/335.js#L435-L854) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/335.js#L29-L30)

```diff
-     async function wb(bb, Lb) {
-       const Qb = await async function(bb) {
+     class qP {
+       constructor(PP, JP) {
+         this.wallNowMs = JP, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = PP, this.anchorWallMs = JP()
+       }
+       get playing() {
+         return this.playingState
+       }
+       get speed() {
+         return this.speedState
+       }
+       timeMs() {
+         return this.timeAtWall(this.wallNowMs())
+       }
+       timeAtWall(PP) {
+         return this.playingState ? this.anchorTimeMs + (PP - this.anchorWallMs) * this.speedState : this.anchorTimeMs
+       }
+ ... (404 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L32-L33` → after: `L856-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/335.js#L856-L857) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/335.js#L32-L33)

```diff
-           packId: Lb,
-           sourceHash: Qb
+           sequence: JP,
+           url: RP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L35-L45` → after: `L859-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L859-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/335.js#L859-L1004) · [Before (L35-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/335.js#L35-L45)

```diff
-         try {
-           const bb = await fetch(`${Hb.clientSideServerUrls.s3Url}/${(0,Yb.U)(Lb,Qb)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!bb.ok) return console.error(`Failed to download shader pack ${Lb} (${bb.status})`), null;
-           const Vb = await bb.json();
-           return "object" !== typeof Vb || null === Vb ? (console.error(`Shader pack ${Lb}'s source isn't an object`), null) : Vb
-         } catch (Vb) {
-           return console.error(`Failed to download shader pack ${Lb}`, Vb), null
+         return void 0 === JP || void 0 === RP ? [] : [{
+           sequence: JP,
+           url: RP
+         }]
+       }))
+     }
+ 
+     function IJ(PP, JP) {
+       return PP < JP.startMs ? JP.startMs - PP : PP > JP.endMs ? 2 * (PP - JP.endMs) : 0
+     }
+     class gJ {
+       constructor(PP, JP, RP, AP) {
+         this.data = PP, this.domClock = JP, this.timeline = RP, this.options = AP, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new sJ(PP.telemetryChunks, AP.loadTelemetryChunk, (() => … [truncated]
+           this.rebuild()
+         }), AP.onTelemetryFailed, AP.telemetryUrls), this.rebuild()
+       }
+ ... (130 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L48-L50` → after: `L1072-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1072-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/335.js#L1072-L1118) · [Before (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/335.js#L48-L50)

```diff
-       if (null === Qb) return {
-         kind: "failed",
-         reason: "download"
+       return YJ(AP, JP) !== AP || iJ(AP) ? "" : RP
+     }
+ 
+     function OJ(PP, JP) {
+       const RP = HJ.test(PP) ? mJ(PP, JP) : PP;
+       return RP.split("/* rr_split */").every((PP => "between" === WJ(PP))) ? RP : ""
+     }
+ 
+     function rJ(PP, JP, RP) {
+       if ("string" === typeof JP) {
+         const AP = PP.toLowerCase();
+         if (xJ.has(AP)) return null;
+         if (zJ.has(AP)) return function(PP, JP) {
+           return PP.split(",").every((PP => {
+             const RP = PP.trim().split(/\s+/)[0];
+             return void 0 === RP || "" === RP || aJ(RP, JP)
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L53-L54` → after: `L1987-L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1987-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/335.js#L1987-L2076) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/335.js#L53-L54)

```diff
-         apiVersion: Sb,
-         keepCircleShadows: fb
+         bits: AP,
+         presses: fP
+       } = LR(JP), sP = PP => function(PP, JP) {
+         return 0 !== (PP & 1 << SP.indexOf(JP))
+       }(AP, PP);
+       return (0, pP.jsxs)("div", {
+         className: "brv-input",
+         "aria-hidden": !0,
+         children: [(0, pP.jsx)("div", {
+           className: "brv-input-slot",
+           children: fP.map((PP => {
+             const JP = vP(PP.code);
+             return (0, pP.jsx)("span", {
+               className: PP.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
+               children: PP.unbound ? RP.unboundKey(JP) : JP
+             }, IP(PP))
+ ... (74 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L56-L63` → after: `L2078-L2133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2078-L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/335.js#L2078-L2133) · [Before (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/335.js#L56-L63)

```diff
-       if (!(0, rb.h)(Sb)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const Fb = (0, Vb.o)(Qb.files);
-       if ("string" === typeof Fb) return console.error(`A listed shader pack breaks the pack rules: ${Fb}`), {
-         kind: "failed",
-         reason: "invalid"
+       return (0, pP.jsx)("svg", {
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: (0, pP.jsx)("path", {
+           d: JP
+         })
+       })
+     }
+     const DR = {
+       play: "M7 4v16l13-8z",
+       pause: "M6 4h4v16H6zm8 0h4v16h-4z",
+       fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
+     };
+ 
+     function TR(PP) {
+       let {
+ ... (40 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L65-L68` → after: `L2135-L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2135-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/335.js#L2135-L2502) · [Before (L65-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/335.js#L65-L68)

```diff
-       const wb = await (0, Ab.g)(Lb, Fb, !1);
-       if (!1 === (null === wb || void 0 === wb ? void 0 : wb.ok)) return {
-         kind: "failed",
-         reason: "errors"
+       (0, AP.useEffect)((() => {
+         var PP;
+         ! function(PP) {
+           if (null !== PP.getElementById(MJ)) return;
+           const JP = PP.createElement("style");
+           JP.id = MJ, JP.textContent = tJ, PP.head.appendChild(JP)
+         }(document);
+         const RP = new vR(lP.current, JP, IP.current),
+           AP = RP.subscribe(xP);
+         return yP(RP), null === (PP = jP.current) || void 0 === PP || PP.call(jP, RP), gP.current && RP.play(), wP.current.focus({
+           preventScroll: !0
+         }), () => {
+           var PP;
+           AP(), RP.destroy(), null === (PP = jP.current) || void 0 === PP || PP.call(jP, null)
+         }
+       }), [JP]);
+ ... (352 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L70-L73` → after: `L2504-L2517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2504-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/335.js#L2504-L2517) · [Before (L70-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/335.js#L70-L73)

```diff
-       const Xb = {
-         manifest: (0, Yb.n)(bb, {
-           apiVersion: Sb,
-           keepCircleShadows: fb
+ 
+     function cR(PP) {
+       let {
+         item: JP,
+         selected: RP,
+         onSelect: AP
+       } = PP;
+       const {
+         t: fP
+       } = (0, hP.A)(), SP = (0, mP.l)(JP);
+       return (0, pP.jsxs)("button", {
+         type: "button",
+         className: sP()("StudioReplayListItem", {
+           StudioReplayListItemSelected: RP
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L75-L82` → after: `L2519-L2605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2519-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/335.js#L2519-L2605) · [Before (L75-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/335.js#L75-L82)

```diff
-         files: Fb
-       };
-       return {
-         kind: "loaded",
-         stored: (0, mb.toStoredShaderPack)(Xb, wb, {
-           packId: bb.packId,
-           sourceHash: bb.sourceHash
-         })
+         onClick: AP,
+         children: [(0, pP.jsxs)("div", {
+           className: "StudioReplayListItemTop",
+           children: [(0, pP.jsx)("span", {
+             children: (0, mP.j)(JP.startedAtMs)
+           }), (0, pP.jsx)("span", {
+             className: "StudioReplayListItemDuration",
+             children: LP(JP.inGameDurationMs)
+           })]
+         }), SP.length > 0 && (0, pP.jsx)("div", {
+           className: "StudioReplayListItemTags",
+           children: SP.map((PP => (0, pP.jsx)("span", {
+             className: sP()("StudioReplayTag", `StudioReplayTag-${PP}`),
+             children: fP(NR[PP])
+           }, PP)))
+         })]
+ ... (71 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/336.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/336.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/336.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/336.js#L1)

```diff
- /*! For license information please see c6caxy.336.f38e7f7d.chunk.js.LICENSE.txt */
+ /*! For license information please see i61msn.336.29801ab0.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L5-L24` → after: `L5-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/336.js#L5-L10) · [Before (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/336.js#L5-L24)

```diff
-   44693: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       FirebaseError: () => Yb.b,
-       SDK_VERSION: () => Yb.d,
-       _DEFAULT_ENTRY_NAME: () => Yb.f,
-       Hrb: () => Yb.i,
-       _addOrOverwriteComponent: () => Yb.k,
-       _apps: () => Yb.l,
-       _clearComponents: () => Yb.o,
-       _components: () => Yb.s,
-       _getProvider: () => Yb.w,
-       _registerComponent: () => Yb.A,
-       _removeServiceInstance: () => Yb.D,
-       deleteApp: () => Yb.F,
-       getApp: () => Yb.J,
-       getApps: () => Yb.I,
- ... (4 more removed lines; see GitHub link above)
+   45034: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => rS,
+       g: () => XS,
+       i: () => oS,
+       m: () => gl
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L26-L27` → after: `L12-L11249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L12-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/336.js#L12-L11249) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/336.js#L26-L27)

```diff
-     var Yb = Qb(44695);
-     (0, Yb.U)("firebase", "9.23.0", "app")
+     var AP, fP = Object.defineProperty,
+       sP = (PP, JP, RP) => ((PP, JP, RP) => JP in PP ? fP(PP, JP, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: RP
+       }) : PP[JP] = RP)(PP, "symbol" !== typeof JP ? JP + "" : JP, RP),
+       SP = Object.defineProperty,
+       GP = (PP, JP, RP) => ((PP, JP, RP) => JP in PP ? SP(PP, JP, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: RP
+       }) : PP[JP] = RP)(PP, "symbol" !== typeof JP ? JP + "" : JP, RP),
+       lP = (PP => (PP[PP.Document = 0] = "Document", PP[PP.DocumentType = 1] = "DocumentType", PP[PP.Element = 2] = "Element", PP[PP.Text = 3] = "Text", PP[PP.CDATA = 4] = "CDATA", PP[PP.Comment = 5] = "Comment", PP))(lP || {});
+     const wP = {
+ ... (11222 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/337.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/337.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/337.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/337.js#L5)

```diff
-   44707: (bb, Lb, Qb) => {
+   45042: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L7-L30` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/337.js#L6-L7) · [Before (L7-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/337.js#L7-L30)

```diff
-       $: () => ib,
-       B: () => Fb,
-       D: () => Ab,
-       F: () => wb,
-       H: () => Cb,
-       L: () => Gb,
-       P: () => kb,
-       T: () => gb,
-       X: () => ab,
-       Y: () => lb,
-       Z: () => Tb,
-       bb: () => pb,
-       cb: () => Kb,
-       db: () => Nb,
-       e: () => Xb,
-       h: () => zb,
- ... (8 more removed lines; see GitHub link above)
+       d: () => jP,
+       installListedShaderPack: () => gP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L32-L127` → after: `L9-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/337.js#L9-L21) · [Before (L32-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/337.js#L32-L127)

```diff
-     const Yb = function(bb) {
-         const Lb = [];
-         let Qb = 0;
-         for (let Yb = 0; Yb < bb.length; Yb++) {
-           let Vb = bb.charCodeAt(Yb);
-           Vb < 128 ? Lb[Qb++] = Vb : Vb < 2048 ? (Lb[Qb++] = Vb >> 6 | 192, Lb[Qb++] = 63 & Vb | 128) : 55296 === (64512 & Vb) && Yb + 1 < bb.length && 56320 === (64512 & bb.charCodeAt(Yb + 1)) ? (Vb = 65536 + ((1023 & Vb) << 10) + (1023 & bb.charCodeAt(++Yb)), Lb[Qb++] = Vb >> 1 … [truncated]
-         }
-         return Lb
-       },
-       Vb = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (80 more removed lines; see GitHub link above)
+     var AP = RP(8653),
+       fP = RP(5006),
+       sP = RP(1453),
+       SP = RP(8718),
+       GP = RP(5002),
+       lP = RP(4997),
+       wP = RP(8754),
+       IP = RP(8746);
+     async function gP(PP) {
+       const JP = await (0, SP.loadPageShaderPackCompiler)();
+       if (null === JP) return {
+         kind: "failed",
+         reason: "compiler"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L129-L131` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/337.js#L23-L26) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/337.js#L129-L131)

```diff
-     class Hb extends Error {
-       constructor() {
-         super(...arguments), this.name = "DecodeBase64StringError"
+       const RP = await jP(PP, JP);
+       return "failed" === RP.kind ? RP : await (0, wP.saveShaderPack)(RP.stored, JP) ? ((0, lP.d)(), RP) : {
+         kind: "failed",
+         reason: "save"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L134-L154` → after: `L29-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/337.js#L29-L34) · [Before (L134-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/337.js#L134-L154)

```diff
-     const Sb = function(bb) {
-         return function(bb) {
-           const Lb = Yb(bb);
-           return Vb.encodeByteArray(Lb, !0)
-         }(bb).replace(/\./g, "")
-       },
-       rb = function(bb) {
-         try {
-           return Vb.decodeString(bb, !0)
-         } catch (Lb) {
-           console.error("base64Decode failed: ", Lb)
-         }
-         return null
-       };
-     const fb = () => function() {
-         if ("undefined" !== typeof self) return self;
- ... (5 more removed lines; see GitHub link above)
+     async function jP(PP, JP) {
+       const RP = await async function(PP) {
+         let {
+           packId: JP,
+           sourceHash: RP
+         } = PP;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L156-L164` → after: `L36-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/337.js#L36-L38) · [Before (L156-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/337.js#L156-L164)

```diff
-           return fb() || (() => {
-             if ("undefined" === typeof process) return
-           })() || (() => {
-             if ("undefined" === typeof document) return;
-             let bb;
-             try {
-               bb = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)
-             } catch (Qb) {
-               return
+           const PP = await fetch(`${sP.clientSideServerUrls.s3Url}/${(0,AP.U)(JP,RP)}`, {
+             headers: {
+               Accept: "application/json"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L166-L241` → after: `L40-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/337.js#L40-L43) · [Before (L166-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/337.js#L166-L241)

```diff
-             const Lb = bb && rb(bb[1]);
-             return Lb && JSON.parse(Lb)
-           })()
-         } catch (bb) {
-           return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${bb}`)
-         }
-       },
-       Ab = bb => {
-         var Lb, Qb;
-         return null === (Qb = null === (Lb = mb()) || void 0 === Lb ? void 0 : Lb.emulatorHosts) || void 0 === Qb ? void 0 : Qb[bb]
-       },
-       Fb = () => {
-         var bb;
-         return null === (bb = mb()) || void 0 === bb ? void 0 : bb.config
-       },
-       wb = bb => {
- ... (60 more removed lines; see GitHub link above)
+           });
+           if (!PP.ok) return console.error(`Failed to download shader pack ${JP} (${PP.status})`), null;
+           const fP = await PP.json();
+           return "object" !== typeof fP || null === fP ? (console.error(`Shader pack ${JP}'s source isn't an object`), null) : fP
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L243-L450` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/337.js#L45) · [Before (L243-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/337.js#L243-L450)

```diff
-           Lb(Qb)
-         }
-       }))
-     }
- 
-     function sb() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class xb extends Error {
-       constructor(bb, Lb, Qb) {
-         super(Lb), this.code = bb, this.customData = Qb, this.name = "FirebaseError", Object.setPrototypeOf(this, xb.prototype), Error.captureStackTrace && Error.captureStackTrace(this, zb.prototype.create)
-       }
-     }
-     class zb {
-       constructor(bb, Lb, Qb) {
-         this.service = bb, this.serviceName = Lb, this.errors = Qb
- ... (192 more removed lines; see GitHub link above)
+           return console.error(`Failed to download shader pack ${JP}`, fP), null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L510-L530` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/337.js#L48-L50) · [Before (L510-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/337.js#L510-L530)

```diff
-       if (Fb.has(bb)) return Fb.get(bb);
-       const Lb = Tb(bb);
-       return Lb !== bb && (Fb.set(bb, Lb), wb.set(Lb, bb)), Lb
-     }
-     const ib = bb => wb.get(bb);
-     const ab = ["get", "getKey", "getAll", "getAllKeys", "count"],
-       lb = ["put", "add", "delete", "clear"],
-       Nb = new Map;
- 
-     function sb(bb, Lb) {
-       if (!(bb instanceof IDBDatabase) || Lb in bb || "string" !== typeof Lb) return;
-       if (Nb.get(Lb)) return Nb.get(Lb);
-       const Qb = Lb.replace(/FromIndex$/, ""),
-         Yb = Lb !== Qb,
-         Vb = lb.includes(Qb);
-       if (!(Qb in (Yb ? IDBIndex : IDBObjectStore).prototype) || !Vb && !ab.includes(Qb)) return;
- ... (5 more removed lines; see GitHub link above)
+       if (null === RP) return {
+         kind: "failed",
+         reason: "download"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L532-L1152` → after: `L52-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/337.js#L52-L58) · [Before (L532-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/337.js#L532-L1152)

```diff
-       return Nb.set(Lb, Hb), Hb
-     }
-     Xb = (bb => ({
-       ...bb,
-       get: (Lb, Qb, Yb) => sb(Lb, Qb) || bb.get(Lb, Qb, Yb),
-       has: (Lb, Qb) => !!sb(Lb, Qb) || bb.has(Lb, Qb)
-     }))(Xb);
-     class xb {
-       constructor(bb) {
-         this.container = bb
-       }
-       getPlatformInfoString() {
-         return this.container.getProviders().map((bb => {
-           if (function(bb) {
-               const Lb = bb.getComponent();
-               return "VERSION" === (null === Lb || void 0 === Lb ? void 0 : Lb.type)
- ... (605 more removed lines; see GitHub link above)
+       const {
+         apiVersion: SP,
+         keepCircleShadows: lP
+       } = RP;
+       if (!(0, GP.h)(SP)) return {
+         kind: "failed",
+         reason: "apiVersion"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1154-L1231` → after: `L60-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L60-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/337.js#L60-L82) · [Before (L1154-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/337.js#L1154-L1231)

```diff
-     class mb {
-       constructor(bb) {
-         this.name = bb, this._logLevel = Sb, this._logHandler = fb, this._userLogHandler = null, Yb.push(this)
-       }
-       get logLevel() {
-         return this._logLevel
-       }
-       set logLevel(bb) {
-         if (!(bb in Vb)) throw new TypeError(`Invalid value "${bb}" assigned to \`logLevel\``);
-         this._logLevel = bb
-       }
-       setLogLevel(bb) {
-         this._logLevel = "string" === typeof bb ? Hb[bb] : bb
-       }
-       get logHandler() {
-         return this._logHandler
- ... (62 more removed lines; see GitHub link above)
+       const gP = (0, fP.u)(RP.files);
+       if ("string" === typeof gP) return console.error(`A listed shader pack breaks the pack rules: ${gP}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const jP = await (0, IP.f)(JP, gP, !1);
+       if (!1 === (null === jP || void 0 === jP ? void 0 : jP.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const vP = {
+         manifest: (0, AP.o)(PP, {
+           apiVersion: SP,
+           keepCircleShadows: lP
+         }),
+         files: gP
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/338.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/338.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/338.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/338.js#L1)

```diff
- /*! For license information please see c6caxy.338.73c749bf.chunk.js.LICENSE.txt */
+ /*! For license information please see i61msn.338.edfb9588.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/338.js#L5) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/338.js#L5)

```diff
-   44720: (bb, Lb, Qb) => {
+   45046: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L7-L18` → after: `L7-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L7-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/338.js#L7-L24) · [Before (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/338.js#L7-L18)

```diff
-       getAnalytics: () => DL,
-       getGoogleAnalyticsClientId: () => vL,
-       initializeAnalytics: () => UL,
-       isSupported: () => ZL,
-       logEvent: () => QQ,
-       setAnalyticsCollectionEnabled: () => bQ,
-       setConsent: () => YQ,
-       setCurrentScreen: () => nL,
-       setDefaultEventParameters: () => LQ,
-       setUserId: () => RL,
-       setUserProperties: () => dL,
-       settings: () => yL
+       FirebaseError: () => AP.c,
+       SDK_VERSION: () => AP.g,
+       _DEFAULT_ENTRY_NAME: () => AP.i,
+       mSP: () => AP.m,
+       _addOrOverwriteComponent: () => AP.n,
+       _apps: () => AP.o,
+       _clearComponents: () => AP.s,
+       _components: () => AP.t,
+       _getProvider: () => AP.u,
+       _registerComponent: () => AP.w,
+       _removeServiceInstance: () => AP.z,
+       deleteApp: () => AP.D,
+       getApp: () => AP.I,
+       getApps: () => AP.E,
+       initializeApp: () => AP.J,
+       onLog: () => AP.M,
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L20-L1039` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/338.js#L26-L27) · [Before (L20-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/338.js#L20-L1039)

```diff
-     var Yb = Qb(44695),
-       Vb = Qb(44713),
-       Hb = Qb(44707),
-       Sb = Qb(44702);
-     let rb, fb;
-     const mb = new WeakMap,
-       Ab = new WeakMap,
-       Fb = new WeakMap,
-       wb = new WeakMap,
-       Xb = new WeakMap;
-     let Gb = {
-       get(bb, Lb, Qb) {
-         if (bb instanceof IDBTransaction) {
-           if ("done" === Lb) return Ab.get(bb);
-           if ("objectStoreNames" === Lb) return bb.objectStoreNames || Fb.get(bb);
-           if ("store" === Lb) return Qb.objectStoreNames[1] ? void 0 : Qb.objectStore(Qb.objectStoreNames[0])
- ... (1004 more removed lines; see GitHub link above)
+     var AP = RP(45053);
+     (0, AP.Q)("firebase", "9.23.0", "app")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/339.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/339.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L1)

```diff
- /*! For license information please see c6caxy.339.96bcce12.chunk.js.LICENSE.txt */
+ /*! For license information please see i61msn.339.9312901d.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L5-L3059` → after: `L5-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L5-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L5-L93) · [Before (L5-L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L5-L3059)

```diff
-     44728: (bb, Lb, Qb) => {
-         Qb.r(Lb), Qb.d(Lb, {
-           ActionCodeOperation: () => wb,
-           ActionCodeURL: () => vL,
-           AuthCredential: () => hL,
-           AuthErrorCodes: () => ib,
-           EmailAuthCredential: () => WL,
-           EmailAuthProvider: () => dL,
-           FacebookAuthProvider: () => YQ,
-           FactorId: () => fb,
-           GithubAuthProvider: () => HQ,
-           GoogleAuthProvider: () => VQ,
-           OAuthCredential: () => UL,
-           OAuthProvider: () => QQ,
-           OperationType: () => Fb,
-           PhoneAuthCredential: () => nL,
- ... (3039 more removed lines; see GitHub link above)
+   45064: (PP, JP, RP) => {
+     RP.d(JP, {
+       $: () => zP,
+       A: () => gP,
+       D: () => IP,
+       H: () => jP,
+       L: () => eP,
+       M: () => yP,
+       O: () => pP,
+       Q: () => aP,
+       T: () => LP,
+       X: () => HP,
+       ab: () => xP,
+       bb: () => mP,
+       c: () => vP,
+       cb: () => WP,
+ ... (73 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3147-L3173` → after: `L96-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L96-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L96-L116) · [Before (L3147-L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3147-L3173)

```diff
-           }
-           async _set(bb, Lb) {
-             return this._withPendingWrite((async () => (await this._withRetries((Qb => IY(Qb, bb, Lb))), this.localCache[bb] = Lb, this.notifyServiceWorker(bb))))
-           }
-           async _get(bb) {
-             const Lb = await this._withRetries((Lb => async function(bb, Lb) {
-               const Qb = oY(bb, !1).get(Lb),
-                 Yb = await new MY(Qb).toPromise();
-               return void 0 === Yb ? null : Yb.value
-             }(Lb, bb)));
-             return this.localCache[bb] = Lb, Lb
-           }
-           async _remove(bb) {
-             return this._withPendingWrite((async () => (await this._withRetries((Lb => EY(Lb, bb))), delete this.localCache[bb], this.notifyServiceWorker(bb))))
-           }
-           async _poll() {
- ... (11 more removed lines; see GitHub link above)
+             return JP.join("")
+           }(this.decodeStringToByteArray(PP, JP))
+         },
+         decodeStringToByteArray(PP, JP) {
+           this.init_();
+           const RP = JP ? this.charToByteMapWebSafe_ : this.charToByteMap_,
+             AP = [];
+           for (let fP = 0; fP < PP.length;) {
+             const JP = RP[PP.charAt(fP++)],
+               SP = fP < PP.length ? RP[PP.charAt(fP)] : 0;
+             ++fP;
+             const GP = fP < PP.length ? RP[PP.charAt(fP)] : 64;
+             ++fP;
+             const lP = fP < PP.length ? RP[PP.charAt(fP)] : 64;
+             if (++fP, null == JP || null == SP || null == GP || null == lP) throw new sP;
+             const wP = JP << 2 | SP >> 4;
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3175-L3335` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L118) · [Before (L3175-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3175-L3335)

```diff
-               of bb) Qb.add(Yb), JSON.stringify(this.localCache[Yb]) !== JSON.stringify(Vb) && (this.notifyListeners(Yb, Vb), Lb.push(Yb));
-             for (const Yb of Object.keys(this.localCache)) this.localCache[Yb] && !Qb.has(Yb) && (this.notifyListeners(Yb, null), Lb.push(Yb));
-             return Lb
-           }
-           notifyListeners(bb, Lb) {
-             this.localCache[bb] = Lb;
-             const Qb = this.listeners[bb];
-             if (Qb)
-               for (const Yb of Array.from(Qb)) Yb(Lb)
-           }
-           startPolling() {
-             this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
-           }
-           stopPolling() {
-             this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
-           }
- ... (145 more removed lines; see GitHub link above)
+             }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3337` → after: `L120-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L120-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L120-L160) · [Before (L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3337)

```diff
-           render() {
+           return AP
+         },
+         init_() {
+           if (!this.byteToCharMap_) {
+             this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
+             for (let PP = 0; PP < this.ENCODED_VALS.length; PP++) this.byteToCharMap_[PP] = this.ENCODED_VALS.charAt(PP), this.charToByteMap_[this.byteToCharMap_[PP]] = PP, this.byteToCharMapWebSafe_[PP] = this.ENCODED_VALS_WEBSAFE.charAt(PP), this.charToByteMapWebSafe_[this.byte … [truncated]
+           }
+         }
+       };
+     class sP extends Error {
+       constructor() {
+         super(...arguments), this.name = "DecodeBase64StringError"
+       }
+     }
+     const SP = function(PP) {
+         return function(PP) {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3339` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L162) · [Before (L3339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3339)

```diff
-               this.assertNotDestroyed()
+               PP = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3341` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L164) · [Before (L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3341)

```diff
-               return Promise.reject(bb)
+               return
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3343-L3352` → after: `L166-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L166-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L166-L267) · [Before (L3343-L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3343-L3352)

```diff
-             return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((bb => {
-               throw this.renderPromise = null, bb
-             }))), this.renderPromise
-           }
-           _reset() {
-             this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
-           }
-           clear() {
-             this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((bb => {
-               this.container.removeChild(bb)
+             const JP = PP && GP(PP[1]);
+             return JP && JSON.parse(JP)
+           })()
+         } catch (PP) {
+           return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${PP}`)
+         }
+       },
+       IP = PP => {
+         var JP, RP;
+         return null === (RP = null === (JP = wP()) || void 0 === JP ? void 0 : JP.emulatorHosts) || void 0 === RP ? void 0 : RP[PP]
+       },
+       gP = () => {
+         var PP;
+         return null === (PP = wP()) || void 0 === PP ? void 0 : PP.config
+       },
+       jP = PP => {
+ ... (86 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3354-L3427` → after: `L269-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L269-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L269-L369) · [Before (L3354-L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3354-L3427)

```diff
-           }
-           validateStartingState() {
-             gb(!this.parameters.sitekey, this.auth, "argument-error"), gb(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), gb("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
-           }
-           makeTokenCallback(bb) {
-             return Lb => {
-               if (this.tokenChangeListeners.forEach((bb => bb(Lb))), "function" === typeof bb) bb(Lb);
-               else if ("string" === typeof bb) {
-                 const Qb = gY()[bb];
-                 "function" === typeof Qb && Qb(Lb)
-               }
-             }
-           }
-           assertNotDestroyed() {
-             gb(!this.destroyed, this.auth, "internal-error")
-           }
- ... (58 more removed lines; see GitHub link above)
+           }(AP, JP) : "Error",
+           sP = `${this.serviceName}: ${fP} (${RP}).`;
+         return new DP(RP, sP, JP)
+       }
+     }
+     const hP = /\{\$([^}]+)}/g;
+ 
+     function aP(PP) {
+       for (const JP in PP)
+         if (Object.prototype.hasOwnProperty.call(PP, JP)) return !1;
+       return !0
+     }
+ 
+     function YP(PP, JP) {
+       if (PP === JP) return !0;
+       const RP = Object.keys(PP),
+ ... (85 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3429-L3536` → after: `L371-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L371-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L371-L483) · [Before (L3429-L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3429-L3536)

```diff
-             let Hb;
-             if (gb("string" === typeof Vb, bb, "argument-error"), gb(Qb.type === WY, bb, "argument-error"), Hb = "string" === typeof Lb ? {
-                 phoneNumber: Lb
-               } : Lb, "session" in Hb) {
-               const Lb = Hb.session;
-               if ("phoneNumber" in Hb) {
-                 gb("enroll" === Lb.type, bb, "internal-error");
-                 const Qb = await
-                 function(bb, Lb) {
-                   return hb(bb, "POST", "/v2/accounts/mfaEnrollment:start", Bb(bb, Lb))
-                 }(bb, {
-                   idToken: Lb.credential,
-                   phoneEnrollmentInfo: {
-                     phoneNumber: Hb.phoneNumber,
-                     recaptchaToken: Vb
-                   }
- ... (92 more removed lines; see GitHub link above)
+             this.finalError ? AP.error(this.finalError) : AP.complete()
+           } catch (PP) {}
+         })), this.observers.push(AP), fP
+       }
+       unsubscribeOne(PP) {
+         void 0 !== this.observers && void 0 !== this.observers[PP] && (delete this.observers[PP], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
+       }
+       forEachObserver(PP) {
+         if (!this.finalized)
+           for (let JP = 0; JP < this.observers.length; JP++) this.sendOne(JP, PP)
+       }
+       sendOne(PP, JP) {
+         this.task.then((() => {
+           if (void 0 !== this.observers && void 0 !== this.observers[PP]) try {
+             JP(this.observers[PP])
+           } catch (RP) {
+ ... (97 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3538-L3595` → after: `L485-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L485-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L485-L502) · [Before (L3538-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3538-L3595)

```diff
-             return bb && (Lb.idToken = bb), Lb
-           }
-         }
- 
-         function VV(bb) {
-           return NQ(bb.auth, new YV(bb), bb.bypassAuthState)
-         }
- 
-         function HV(bb) {
-           const {
-             auth: Lb,
-             user: Qb
-           } = bb;
-           return gb(Qb, Lb, "internal-error"), lQ(Qb, new YV(bb), bb.bypassAuthState)
-         }
-         async function SV(bb) {
- ... (42 more removed lines; see GitHub link above)
+           PP.addEventListener("complete", fP), PP.addEventListener("error", sP), PP.addEventListener("abort", sP)
+         }));
+         wP.set(PP, JP)
+       }(PP), JP = PP, (SP || (SP = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((PP => JP instanceof PP)) ? new Proxy(PP, vP) : PP);
+       var JP
+     }
+ 
+     function pP(PP) {
+       if (PP instanceof IDBRequest) return function(PP) {
+         const JP = new Promise(((JP, RP) => {
+           const AP = () => {
+               PP.removeEventListener("success", fP), PP.removeEventListener("error", sP)
+             },
+             fP = () => {
+               JP(pP(PP.result)), AP()
+             },
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3597-L3600` → after: `L504-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L504-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L504-L860) · [Before (L3597-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3597-L3600)

```diff
-             try {
-               this.resolve(await this.getIdpTask(Sb)(rb))
-             } catch (fb) {
-               this.reject(fb)
+           PP.addEventListener("success", fP), PP.addEventListener("error", sP)
+         }));
+         return JP.then((JP => {
+           JP instanceof IDBCursor && lP.set(JP, PP)
+         })).catch((() => {})), jP.set(JP, PP), JP
+       }(PP);
+       if (gP.has(PP)) return gP.get(PP);
+       const JP = zP(PP);
+       return JP !== PP && (gP.set(PP, JP), jP.set(JP, PP)), JP
+     }
+     const xP = PP => jP.get(PP);
+     const LP = ["get", "getKey", "getAll", "getAllKeys", "count"],
+       HP = ["put", "add", "delete", "clear"],
+       ZP = new Map;
+ 
+     function nP(PP, JP) {
+ ... (341 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3602-L3618` → after: `L862-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L862-L864) · [Before (L3602-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3602-L3618)

```diff
-           }
-           onError(bb) {
-             this.reject(bb)
-           }
-           getIdpTask(bb) {
-             switch (bb) {
-               case "signInViaPopup":
-               case "signInViaRedirect":
-                 return VV;
-               case "linkViaPopup":
-               case "linkViaRedirect":
-                 return SV;
-               case "reauthViaPopup":
-               case "reauthViaRedirect":
-                 return HV;
-               default:
- ... (1 more removed lines; see GitHub link above)
+             return {
+               heartbeatsToSend: RP,
+               unsentEntries: AP
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3620-L3707` → after: `L866-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L866-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L866-L897) · [Before (L3620-L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3620-L3707)

```diff
-           }
-           resolve(bb) {
-             eb(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(bb), this.unregisterAndCleanUp()
-           }
-           reject(bb) {
-             eb(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(bb), this.unregisterAndCleanUp()
-           }
-           unregisterAndCleanUp() {
-             this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
-           }
-         }
-         const fV = new ob(2e3, 1e4);
-         async function mV(bb, Lb, Qb) {
-           const Yb = oL(bb);
-           zb(bb, Lb, bQ);
-           const Vb = QV(Yb, Qb);
- ... (72 more removed lines; see GitHub link above)
+           }(this._heartbeatsCache.heartbeats),
+           AP = (0, sP.s)(JSON.stringify({
+             version: 2,
+             heartbeats: JP
+           }));
+         return this._heartbeatsCache.lastSentHeartbeatDate = PP, RP.length > 0 ? (this._heartbeatsCache.heartbeats = RP, await this.Oz.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.Oz.overwrite(this._heartbeatsCache)), AP
+       }
+     }
+ 
+     function aJ() {
+       return (new Date).toISOString().substring(0, 10)
+     }
+     class YJ {
+       constructor(PP) {
+         this.app = PP, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3711` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L900-L901) · [Before (L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3711)

```diff
-             return this.bypassAuthState || GV.set(this.auth._key(), (() => Promise.resolve(null))), bb()
+           }(this.app) || {
+             heartbeats: []
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3775-L3831` → after: `L904-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L904-L905) · [Before (L3775-L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3775-L3831)

```diff
-         async function PV(bb, Lb) {
-           let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-           const Yb = oL(bb),
-             Vb = QV(Yb, Lb),
-             Hb = new TV(Yb, Vb, Qb),
-             Sb = await Hb.execute();
-           return Sb && !Qb && (delete Sb.user._redirectEventId, await Yb._persistUserIfCurrent(Sb.user), await Yb._setRedirectUser(null, Lb)), Sb
-         }
-         async function gV(bb) {
-           const Lb = zY(`${bb.uid}:::`);
-           return bb._redirectEventId = Lb, await bb.auth._setRedirectUser(bb), await bb.auth._persistUserIfCurrent(bb), Lb
-         }
-         class JV {
-           constructor(bb) {
-             this.auth = bb, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
-           }
- ... (41 more removed lines; see GitHub link above)
+         return {
+           heartbeats: []
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3833-L3835` → after: `L907-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L907-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L907-L915) · [Before (L3833-L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3833-L3835)

```diff
- 
-         function eV(bb) {
-           return [bb.type, bb.eventId, bb.sessionId, bb.tenantId].filter((bb => bb)).join("-")
+       }
+       async overwrite(PP) {
+         var JP;
+         if (await this._canUseIndexedDBPromise) {
+           const RP = await this.read();
+           return DJ(this.app, {
+             lastSentHeartbeatDate: null !== (JP = PP.lastSentHeartbeatDate) && void 0 !== JP ? JP : RP.lastSentHeartbeatDate,
+             heartbeats: PP.heartbeats
+           })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3837-L3843` → after: `L917-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L917-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L917-L925) · [Before (L3837-L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3837-L3843)

```diff
- 
-         function KV(bb) {
-           let {
-             type: Lb,
-             error: Qb
-           } = bb;
-           return "unknown" === Lb && "auth/no-auth-event" === (null === Qb || void 0 === Qb ? void 0 : Qb.code)
+       }
+       async add(PP) {
+         var JP;
+         if (await this._canUseIndexedDBPromise) {
+           const RP = await this.read();
+           return DJ(this.app, {
+             lastSentHeartbeatDate: null !== (JP = PP.lastSentHeartbeatDate) && void 0 !== JP ? JP : RP.lastSentHeartbeatDate,
+             heartbeats: [...RP.heartbeats, ...PP.heartbeats]
+           })
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3845-L3855` → after: `L927-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L927-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L927-L975) · [Before (L3845-L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3845-L3855)

```diff
-         const pV = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
-           MV = /^https?/;
-         async function oV(bb) {
-           if (bb.config.emulator) return;
-           const {
-             authorizedDomains: Lb
-           } = await async function(bb) {
-             return hb(bb, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
-           }(bb);
-           for (const Yb of Lb) try {
-             if (jV(Yb)) return
+       }
+     }
+ 
+     function iJ(PP) {
+       return (0, sP.s)(JSON.stringify({
+         version: 2,
+         heartbeats: PP
+       })).length
+     }
+     var WJ;
+     WJ = "", fJ(new AP.h("platform-logger", (PP => new DP(PP)), "PRIVATE")), fJ(new AP.h("heartbeat", (PP => new hJ(PP)), "PRIVATE")), pJ(TP, hP, WJ), pJ(TP, hP, "esm2017"), pJ("fire-js", "")
+   },
+   45062: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => GP,
+       h: () => fP
+ ... (33 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3917-L3960` → after: `L978-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L978-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L978-L1017) · [Before (L3917-L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3917-L3960)

```diff
-         const hV = new ob(5e3, 15e3),
-           tV = {
-             style: {
-               position: "absolute",
-               top: "-100px",
-               width: "1px",
-               height: "1px"
-             },
-             "aria-hidden": "true",
-             tabindex: "-1"
-           },
-           CV = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
-             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
-           ]);
- ... (28 more removed lines; see GitHub link above)
+         return this.instancesDeferred.get(JP).promise
+       }
+       getImmediate(PP) {
+         var JP;
+         const RP = this.normalizeInstanceIdentifier(null === PP || void 0 === PP ? void 0 : PP.identifier),
+           AP = null !== (JP = null === PP || void 0 === PP ? void 0 : PP.optional) && void 0 !== JP && JP;
+         if (!this.isInitialized(RP) && !this.shouldAutoInitialize()) {
+           if (AP) return null;
+           throw Error(`Service ${this.name} is not available`)
+         }
+         try {
+           return this.getOrInitializeService({
+             instanceIdentifier: RP
+           })
+         } catch (fP) {
+           if (AP) return null;
+ ... (24 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3964-L3995` → after: `L1021-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1021-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L1021-L1071) · [Before (L3964-L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3964-L3995)

```diff
- 
-         function yV(bb, Lb, Qb) {
-           let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const Sb = Math.max((window.screen.availHeight - Hb) / 2, 0).toString(),
-             rb = Math.max((window.screen.availWidth - Vb) / 2, 0).toString();
-           let fb = "";
-           const mb = Object.assign(Object.assign({}, uV), {
-               width: Vb.toString(),
-               height: Hb.toString(),
-               top: Sb,
-               left: rb
-             }),
-             Ab = (0, Yb.L)().toLowerCase();
-           Qb && (fb = XL(Ab) ? "_blank" : Qb), FL(Ab) && (Lb = Lb || "http://localhost", mb.scrollbars = "yes");
-           const Fb = Object.entries(mb).reduce(((bb, Lb) => {
- ... (16 more removed lines; see GitHub link above)
+       }
+       clearInstance() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sP;
+         this.instancesDeferred.delete(PP), this.instancesOptions.delete(PP), this.instances.delete(PP)
+       }
+       async delete() {
+         const PP = Array.from(this.instances.values());
+         await Promise.all([...PP.filter((PP => "INTERNAL" in PP)).map((PP => PP.INTERNAL.delete())), ...PP.filter((PP => "_delete" in PP)).map((PP => PP._delete()))])
+       }
+       isComponentSet() {
+         return null != this.component
+       }
+       isInitialized() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sP;
+         return this.instances.has(PP)
+       }
+ ... (35 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L3997-L4018` → after: `L1073-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1073-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L1073-L1222) · [Before (L3997-L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L3997-L4018)

```diff
-           return new cV(wb)
-         }
-         const WV = "__/auth/handler",
-           DV = "emulator/auth/handler",
-           UV = encodeURIComponent("fac");
-         async function ZV(bb, Lb, Qb, Hb, Sb, rb) {
-             gb(bb.config.authDomain, bb, "auth-domain-config-required"), gb(bb.config.apiKey, bb, "invalid-api-key");
-             const fb = {
-               apiKey: bb.config.apiKey,
-               appName: bb.name,
-               authType: Qb,
-               redirectUrl: Hb,
-               v: Vb.d,
-               eventId: Sb
-             };
-             if (Lb instanceof bQ) {
- ... (6 more removed lines; see GitHub link above)
+       }
+       getOrInitializeService(PP) {
+         let {
+           instanceIdentifier: JP,
+           options: RP = {}
+         } = PP, AP = this.instances.get(JP);
+         if (!AP && this.component && (AP = this.component.instanceFactory(this.container, {
+             instanceIdentifier: (fP = JP, fP === sP ? void 0 : fP),
+             options: RP
+           }), this.instances.set(JP, AP), this.instancesOptions.set(JP, RP), this.invokeOnInitCallbacks(AP, JP), this.component.onInstanceCreated)) try {
+           this.component.onInstanceCreated(this.container, JP, AP)
+         } catch (SP) {}
+         var fP;
+         return AP || null
+       }
+       normalizeInstanceIdentifier() {
+ ... (134 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L4020-L4026` → after: `L1224-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1224-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/339.js#L1224-L1237) · [Before (L4020-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/339.js#L4020-L4026)

```diff
-             bb.tenantId && (fb.tid = bb.tenantId);
-             const mb = fb;
-             for (const Yb of Object.keys(mb)) void 0 === mb[Yb] && delete mb[Yb];
-             const Ab = await bb._getAppCheckToken(),
-               Fb = Ab ? `#${UV}=${encodeURIComponent(Ab)}` : "";
-             return `${function(bb){let{config:Lb}=bb;if(!Lb.emulator)return`
-             https: //${Lb.authDomain}/${WV}`;return jb(Lb,DV)}(bb)}?${(0,Yb.cb)(mb).slice(1)}${Fb}`}const nV="webStorageSupport";const vV=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=sY,this._completeRedirect … [truncated]
+           })).filter((PP => PP)).join(" ");
+           RP >= (null !== AP && void 0 !== AP ? AP : JP.logLevel) && PP({
+             level: fP[RP].toLowerCase(),
+             message: lP,
+             args: SP,
+             type: JP.name
+           })
+         }
+       }
+     }
+   }
+ };
+ Object.freeze(modules);
+ for (const PP in modules) Object.freeze(modules[PP]);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4-L143` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L5-L18) · [Before (L4-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L4-L143)

```diff
-   44771: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       $b: () => Rb,
-       $d: () => CL,
-       A: () => DL,
-       Ab: () => QQ,
-       Af: () => pQ,
-       Bb: () => LQ,
-       Bc: () => AL,
-       Be: () => sQ,
-       Bf: () => eQ,
-       Cc: () => mb,
-       Cg: () => GQ,
-       D: () => wb,
-       Dd: () => Ib,
-       E: () => VL,
- ... (124 more removed lines; see GitHub link above)
+   45075: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       getAnalytics: () => MJ,
+       getGoogleAnalyticsClientId: () => VJ,
+       initializeAnalytics: () => UJ,
+       isSupported: () => tJ,
+       logEvent: () => RR,
+       setAnalyticsCollectionEnabled: () => PR,
+       setConsent: () => AR,
+       setCurrentScreen: () => bJ,
+       setDefaultEventParameters: () => JR,
+       setUserId: () => EJ,
+       setUserProperties: () => uJ,
+       settings: () => QJ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L145-L800` → after: `L20-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L20-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L20-L41) · [Before (L145-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L145-L800)

```diff
-     const Yb = -2147483648,
-       Vb = 12,
-       Hb = 12,
-       Sb = 4095,
-       rb = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       fb = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (640 more removed lines; see GitHub link above)
+     var AP = RP(45053),
+       fP = RP(45071),
+       sP = RP(45064),
+       SP = RP(45062);
+     let GP, lP;
+     const wP = new WeakMap,
+       IP = new WeakMap,
+       gP = new WeakMap,
+       jP = new WeakMap,
+       vP = new WeakMap;
+     let yP = {
+       get(PP, JP, RP) {
+         if (PP instanceof IDBTransaction) {
+           if ("done" === JP) return IP.get(PP);
+           if ("objectStoreNames" === JP) return PP.objectStoreNames || gP.get(PP);
+           if ("store" === JP) return RP.objectStoreNames[1] ? void 0 : RP.objectStore(RP.objectStoreNames[0])
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L802-L856` → after: `L43-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L43-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L43-L53) · [Before (L802-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L802-L856)

```diff
-     function fQ(bb, Lb, Qb, Yb, Vb) {
-       var Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb, Jb, eb, Kb, pb;
-       switch (bb) {
-         case 32:
-           return 4 === Yb && (null === (Hb = Vb.tickEnd) || void 0 === Hb || Hb.call(Vb, iL.pF(Lb, Qb)), !0);
-         case 33:
-           return 12 === Yb && (null === (Sb = Vb.entitySpawned) || void 0 === Sb || Sb.call(Vb, aL.serverId(Lb, Qb), aL.index(Lb, Qb), aL.kind(Lb, Qb)), !0);
-         case 34:
-           return 12 === Yb && (null === (rb = Vb.entityDespawned) || void 0 === rb || rb.call(Vb, aL.serverId(Lb, Qb), aL.index(Lb, Qb), aL.kind(Lb, Qb)), !0);
-         case 39:
-           return !(Yb < 20) && (null === (fb = Vb.changeBlockFail) || void 0 === fb || fb.call(Vb, lL.pos(Lb, Qb, 0), lL.pos(Lb, Qb, 1), lL.pos(Lb, Qb, 2), lL.actual(Lb, Qb), lL.dataLen(Lb, Qb), Qb + 20, Yb - 20), !0);
-         case 46:
-           return 0 === Yb && (null === (mb = Vb.changeBlockFailEnd) || void 0 === mb || mb.call(Vb), !0);
-         case 48:
-           return 20 === Yb && (null === (Ab = Vb.inventoryEvent) || void 0 === Ab || Ab.call(Vb, NL.what(Lb, Qb), NL.value(Lb, Qb), NL.pos(Lb, Qb, 0), NL.pos(Lb, Qb, 1), NL.pos(Lb, Qb, 2), NL.block(Lb, Qb)), !0);
-         case 49:
- ... (39 more removed lines; see GitHub link above)
+     function zP(PP) {
+       return PP !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (lP || (lP = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(PP) ? function() {
+         for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
+         return PP.apply(LP(this), RP), xP(wP.get(this))
+       } : function() {
+         for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
+         return xP(PP.apply(LP(this), RP))
+       } : function(JP) {
+         for (var RP = arguments.length, AP = new Array(RP > 1 ? RP - 1 : 0), fP = 1; fP < RP; fP++) AP[fP - 1] = arguments[fP];
+         const sP = PP.call(LP(this), JP, ...AP);
+         return gP.set(sP, JP.sort ? JP.sort() : [JP]), xP(sP)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L916` → after: `L58-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L58-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L58-L74) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L916)

```diff
-       return AQ.buffer !== bb.buffer && (AQ = new Uint8Array(bb.buffer)), AQ
+       return "function" === typeof PP ? zP(PP) : (PP instanceof IDBTransaction && function(PP) {
+         if (IP.has(PP)) return;
+         const JP = new Promise(((JP, RP) => {
+           const AP = () => {
+               PP.removeEventListener("complete", fP), PP.removeEventListener("error", sP), PP.removeEventListener("abort", sP)
+             },
+             fP = () => {
+               JP(), AP()
+             },
+             sP = () => {
+               RP(PP.error || new DOMException("AbortError", "AbortError")), AP()
+             };
+           PP.addEventListener("complete", fP), PP.addEventListener("error", sP), PP.addEventListener("abort", sP)
+         }));
+         IP.set(PP, JP)
+       }(PP), JP = PP, (GP || (GP = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((PP => JP instanceof PP)) ? new Proxy(PP, yP) : PP);
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L919-L922` → after: `L77-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L77-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L77-L97) · [Before (L919-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L919-L922)

```diff
-     function wQ(bb, Lb, Qb) {
-       const Yb = bb.NF(66, Lb, 4);
-       if (Yb < 0) return !1;
-       return bb.view.setUint8(Yb + 0, Qb), !0
+     function xP(PP) {
+       if (PP instanceof IDBRequest) return function(PP) {
+         const JP = new Promise(((JP, RP) => {
+           const AP = () => {
+               PP.removeEventListener("success", fP), PP.removeEventListener("error", sP)
+             },
+             fP = () => {
+               JP(xP(PP.result)), AP()
+             },
+             sP = () => {
+               RP(PP.error), AP()
+             };
+           PP.addEventListener("success", fP), PP.addEventListener("error", sP)
+         }));
+         return JP.then((JP => {
+           JP instanceof IDBCursor && wP.set(JP, PP)
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L925-L928` → after: `L104-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L104-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L104-L117) · [Before (L925-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L925-L928)

```diff
-     function XQ(bb, Lb, Qb) {
-       const Yb = bb.NF(67, Lb, 4);
-       if (Yb < 0) return !1;
-       return bb.view.setUint32(Yb + 0, Qb, !0), !0
+     function DP(PP, JP) {
+       if (!(PP instanceof IDBDatabase) || JP in PP || "string" !== typeof JP) return;
+       if (nP.get(JP)) return nP.get(JP);
+       const RP = JP.replace(/FromIndex$/, ""),
+         AP = JP !== RP,
+         fP = ZP.includes(RP);
+       if (!(RP in (AP ? IDBIndex : IDBObjectStore).prototype) || !fP && !HP.includes(RP)) return;
+       const sP = async function(PP) {
+         const JP = this.transaction(PP, fP ? "readwrite" : "readonly");
+         let sP = JP.store;
+         for (var SP = arguments.length, GP = new Array(SP > 1 ? SP - 1 : 0), lP = 1; lP < SP; lP++) GP[lP - 1] = arguments[lP];
+         return AP && (sP = sP.index(GP.shift())), (await Promise.all([sP[RP](...GP), fP && JP.done]))[0]
+       };
+       return nP.set(JP, sP), sP
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L931-L934` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L140-L141) · [Before (L931-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L931-L934)

```diff
-     function GQ(bb, Lb, Qb) {
-       const Yb = bb.NF(68, Lb, 4);
-       if (Yb < 0) return !1;
-       return bb.view.setUint8(Yb + 0, Qb), !0
+     function rP(PP) {
+       return PP instanceof sP.j && PP.code.includes("request-failed")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L937-L941` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L144-L148) · [Before (L937-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L937-L941)

```diff
-     function TQ(bb, Lb, Qb, Yb) {
-       const Vb = bb.NF(69, Lb, 4 + Yb.length);
-       if (Vb < 0) return !1;
-       const Hb = bb.view;
-       return Hb.setUint8(Vb + 0, Qb), FQ(Hb).set(Yb, Hb.byteOffset + Vb + 4), !0
+     function XP(PP) {
+       let {
+         projectId: JP
+       } = PP;
+       return `https://firebaseinstallations.googleapis.com/v1/projects/${JP}/installations`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L944-L948` → after: `L151-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L151-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L151-L158) · [Before (L944-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L944-L948)

```diff
-     function kQ(bb, Lb, Qb, Yb, Vb) {
-       const Hb = bb.NF(128, Lb, 4 + Vb.length);
-       if (Hb < 0) return !1;
-       const Sb = bb.view;
-       return Sb.setUint8(Hb + 0, Qb), Sb.setUint16(Hb + 2, Yb, !0), FQ(Sb).set(Vb, Sb.byteOffset + Hb + 4), !0
+     function oP(PP) {
+       return {
+         token: PP.token,
+         requestStatus: 2,
+         expiresIn: (JP = PP.expiresIn, Number(JP.replace("s", "000"))),
+         creationTime: Date.now()
+       };
+       var JP
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L950-L954` → after: `L160-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L160-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L160-L167) · [Before (L950-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L950-L954)

```diff
- 
-     function iQ(bb, Lb, Qb) {
-       const Yb = bb.NF(131, Lb, 4);
-       if (Yb < 0) return !1;
-       return bb.view.setInt32(Yb + 0, Qb, !0), !0
+     async function NP(PP, JP) {
+       const RP = (await JP.json()).error;
+       return OP.create("request-failed", {
+         requestName: PP,
+         serverCode: RP.code,
+         serverMessage: RP.message,
+         serverStatus: RP.status
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L957-L960` → after: `L170-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L170-L178) · [Before (L957-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L957-L960)

```diff
-     function aQ(bb, Lb, Qb) {
-       const Yb = bb.NF(132, Lb, 4);
-       if (Yb < 0) return !1;
-       return bb.view.setUint32(Yb + 0, Qb, !0), !0
+     function cP(PP) {
+       let {
+         apiKey: JP
+       } = PP;
+       return new Headers({
+         "Content-Type": "application/json",
+         Accept: "application/json",
+         "x-goog-api-key": JP
+       })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L963-L966` → after: `L181-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L181-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L181-L188) · [Before (L963-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L963-L966)

```diff
-     function lQ(bb, Lb, Qb) {
-       const Yb = bb.NF(133, Lb, 4);
-       if (Yb < 0) return !1;
-       return bb.view.setUint32(Yb + 0, Qb, !0), !0
+     function FP(PP, JP) {
+       let {
+         refreshToken: RP
+       } = JP;
+       const AP = cP(PP);
+       return AP.append("Authorization", function(PP) {
+         return `${iP} ${PP}`
+       }(RP)), AP
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L968-L972` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L190-L192) · [Before (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L968-L972)

```diff
- 
-     function NQ(bb, Lb, Qb) {
-       const Yb = bb.NF(144, Lb, 4);
-       if (Yb < 0) return !1;
-       return bb.view.setUint8(Yb + 0, Qb), !0
+     async function kP(PP) {
+       const JP = await PP();
+       return JP.status >= 500 && JP.status < 600 ? PP() : JP
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L975-L979` → after: `L195-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L195-L198) · [Before (L975-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L975-L979)

```diff
-     function sQ(bb, Lb, Qb, Yb, Vb) {
-       const Hb = bb.NF(145, Lb, 12);
-       if (Hb < 0) return !1;
-       const Sb = bb.view;
-       return Sb.setInt32(Hb + 0, Qb, !0), Sb.setInt32(Hb + 4, Yb, !0), Sb.setInt32(Hb + 8, Vb, !0), !0
+     function qP(PP) {
+       return new Promise((JP => {
+         setTimeout(JP, PP)
+       }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L982-L986` → after: `L202-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L202-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L202-L214) · [Before (L982-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L982-L986)

```diff
-     function xQ(bb, Lb, Qb, Yb) {
-       const Vb = bb.NF(256, Lb, 4 + Yb.length);
-       if (Vb < 0) return !1;
-       const Hb = bb.view;
-       return Hb.setUint16(Vb + 0, Qb, !0), FQ(Hb).set(Yb, Hb.byteOffset + Vb + 4), !0
+     function dP() {
+       try {
+         const PP = new Uint8Array(17);
+         (self.crypto || self.msCrypto).getRandomValues(PP), PP[0] = 112 + PP[0] % 16;
+         const JP = function(PP) {
+           const JP = (RP = PP, btoa(String.fromCharCode(...RP)).replace(/\+/g, "-").replace(/\//g, "_"));
+           var RP;
+           return JP.substr(0, 22)
+         }(PP);
+         return eP.test(JP) ? JP : ""
+       } catch (PP) {
+         return ""
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L989-L992` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L217-L218) · [Before (L989-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L989-L992)

```diff
-     function zQ(bb, Lb, Qb) {
-       const Yb = bb.NF(258, Lb, 4);
-       if (Yb < 0) return !1;
-       return bb.view.setUint8(Yb + 0, Qb), !0
+     function KP(PP) {
+       return `${PP.appName}!${PP.appId}`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L995-L1002` → after: `L222-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L222-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L222-L232) · [Before (L995-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L995-L1002)

```diff
-     function PQ(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
-       const mb = bb.NF(320, Lb, 48 + fb.length);
-       if (mb < 0) return !1;
-       const Ab = bb.view;
-       Ab.setUint32(mb + 0, Qb, !0), Ab.setUint16(mb + 4, Yb, !0), Ab.setUint16(mb + 6, Vb, !0), Ab.setUint32(mb + 8, Hb, !0);
-       for (let Fb = 0; Fb < 3; Fb++) Ab.setFloat64(mb + 12 + 8 * Fb, Sb[Fb], !0);
-       for (let Fb = 0; Fb < 3; Fb++) Ab.setFloat32(mb + 36 + 4 * Fb, rb[Fb], !0);
-       return FQ(Ab).set(fb, Ab.byteOffset + mb + 48), !0
+     function QP(PP, JP) {
+       const RP = KP(PP);
+       CP(RP, JP),
+         function(PP, JP) {
+           const RP = UP();
+           RP && RP.postMessage({
+             key: PP,
+             fid: JP
+           });
+           tP()
+         }(RP, JP)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1005-L1012` → after: `L235-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L235-L238) · [Before (L1005-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1005-L1012)

```diff
-     function gQ(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
-       const mb = bb.NF(321, Lb, 48 + fb.length);
-       if (mb < 0) return !1;
-       const Ab = bb.view;
-       Ab.setUint32(mb + 0, Qb, !0), Ab.setInt32(mb + 4, Yb, !0), Ab.setUint16(mb + 8, Vb, !0), Ab.setUint16(mb + 10, Hb, !0);
-       for (let Fb = 0; Fb < 3; Fb++) Ab.setFloat64(mb + 12 + 8 * Fb, Sb[Fb], !0);
-       for (let Fb = 0; Fb < 3; Fb++) Ab.setFloat32(mb + 36 + 4 * Fb, rb[Fb], !0);
-       return FQ(Ab).set(fb, Ab.byteOffset + mb + 48), !0
+     function CP(PP, JP) {
+       const RP = BP.get(PP);
+       if (RP)
+         for (const AP of RP) AP(JP)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1015-L1022` → after: `L242-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L242-L245) · [Before (L1015-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1015-L1022)

```diff
-     function JQ(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
-       const rb = bb.NF(322, Lb, 44 + Sb.length);
-       if (rb < 0) return !1;
-       const fb = bb.view;
-       fb.setUint32(rb + 0, Qb, !0), fb.setUint32(rb + 4, Yb, !0);
-       for (let mb = 0; mb < 3; mb++) fb.setFloat64(rb + 8 + 8 * mb, Vb[mb], !0);
-       for (let mb = 0; mb < 3; mb++) fb.setFloat32(rb + 32 + 4 * mb, Hb[mb], !0);
-       return FQ(fb).set(Sb, fb.byteOffset + rb + 44), !0
+     function UP() {
+       return !MP && "BroadcastChannel" in self && (MP = new BroadcastChannel("[Firebase] FID Change"), MP.onmessage = PP => {
+         CP(PP.data.key, PP.data.fid)
+       }), MP
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1025-L1028` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L248-L249) · [Before (L1025-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1025-L1028)

```diff
-     function eQ(bb, Lb, Qb) {
-       const Yb = bb.NF(323, Lb, 4);
-       if (Yb < 0) return !1;
-       return bb.view.setUint32(Yb + 0, Qb, !0), !0
+     function tP() {
+       0 === BP.size && MP && (MP.close(), MP = null)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1031-L1037` → after: `L254-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L254-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L254-L273) · [Before (L1031-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1031-L1037)

```diff
-     function KQ(bb, Lb, Qb, Yb, Vb, Hb) {
-       const Sb = bb.NF(324, Lb, 32 + Hb.length);
-       if (Sb < 0) return !1;
-       const rb = bb.view;
-       rb.setUint32(Sb + 0, Qb, !0), rb.setUint32(Sb + 4, Yb, !0);
-       for (let fb = 0; fb < 3; fb++) rb.setFloat64(Sb + 8 + 8 * fb, Vb[fb], !0);
-       return FQ(rb).set(Hb, rb.byteOffset + Sb + 32), !0
+     function EP() {
+       return VP || (VP = function(PP, JP) {
+         let {
+           blocked: RP,
+           upgrade: AP,
+           blocking: fP,
+           terminated: sP
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const SP = indexedDB.open(PP, JP),
+           GP = xP(SP);
+         return AP && SP.addEventListener("upgradeneeded", (PP => {
+           AP(xP(SP.result), PP.oldVersion, PP.newVersion, xP(SP.transaction))
+         })), RP && SP.addEventListener("blocked", (() => RP())), GP.then((PP => {
+           sP && PP.addEventListener("close", (() => sP())), fP && PP.addEventListener("versionchange", (() => fP()))
+         })).catch((() => {})), GP
+       }("firebase-installations-database", 1, {
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1039-L1041` → after: `L275-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L275-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L275-L280) · [Before (L1039-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1039-L1041)

```diff
- 
-     function pQ(bb, Lb) {
-       return !(bb.NF(325, Lb, 0) < 0)
+     async function uP(PP, JP) {
+       const RP = KP(PP),
+         AP = (await EP()).transaction(bP, "readwrite"),
+         fP = AP.objectStore(bP),
+         sP = await fP.get(RP);
+       return await fP.put(JP, RP), await AP.done, sP && sP.fid === JP.fid || QP(PP, JP.fid), JP
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1043-L1048` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L282-L285) · [Before (L1043-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1043-L1048)

```diff
- 
-     function MQ(bb, Lb, Qb, Yb, Vb, Hb) {
-       const Sb = bb.NF(384, Lb, 16);
-       if (Sb < 0) return !1;
-       const rb = bb.view;
-       return rb.setUint32(Sb + 0, Qb, !0), rb.setUint32(Sb + 4, Yb, !0), rb.setFloat32(Sb + 8, Vb, !0), rb.setFloat32(Sb + 12, Hb, !0), !0
+     async function PJ(PP) {
+       const JP = KP(PP),
+         RP = (await EP()).transaction(bP, "readwrite");
+       await RP.objectStore(bP).delete(JP), await RP.done
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1050-L1057` → after: `L287-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L287-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L287-L293) · [Before (L1050-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1050-L1057)

```diff
- 
-     function oQ(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
-       const rb = bb.NF(385, Lb, 36 + Sb.length);
-       if (rb < 0) return !1;
-       const fb = bb.view;
-       fb.setUint32(rb + 0, Qb, !0), fb.setUint32(rb + 4, Yb, !0);
-       for (let mb = 0; mb < 3; mb++) fb.setFloat64(rb + 8 + 8 * mb, Vb[mb], !0);
-       return fb.setUint32(rb + 32, Hb, !0), FQ(fb).set(Sb, fb.byteOffset + rb + 36), !0
+     async function JJ(PP, JP) {
+       const RP = KP(PP),
+         AP = (await EP()).transaction(bP, "readwrite"),
+         fP = AP.objectStore(bP),
+         sP = await fP.get(RP),
+         SP = JP(sP);
+       return void 0 === SP ? await fP.delete(RP) : await fP.put(SP, RP), await AP.done, !SP || sP && sP.fid === SP.fid || QP(PP, SP.fid), SP
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1059-L1067` → after: `L295-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L295-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L295-L386) · [Before (L1059-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1059-L1067)

```diff
- 
-     function jQ(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
-       const mb = bb.NF(386, Lb, 56 + fb.length);
-       if (mb < 0) return !1;
-       const Ab = bb.view;
-       Ab.setUint32(mb + 0, Qb, !0), Ab.setUint8(mb + 4, Yb);
-       for (let Fb = 0; Fb < 4; Fb++) Ab.setFloat32(mb + 8 + 4 * Fb, Vb[Fb], !0);
-       for (let Fb = 0; Fb < 3; Fb++) Ab.setFloat64(mb + 24 + 8 * Fb, Hb[Fb], !0);
-       return Ab.setUint32(mb + 48, Sb, !0), Ab.setUint32(mb + 52, rb, !0), FQ(Ab).set(fb, Ab.byteOffset + mb + 56), !0
+     async function RJ(PP) {
+       let JP;
+       const RP = await JJ(PP.appConfig, (RP => {
+         const AP = function(PP) {
+             const JP = PP || {
+               fid: dP(),
+               registrationStatus: 0
+             };
+             return sJ(JP)
+           }(RP),
+           fP = function(PP, JP) {
+             if (0 === JP.registrationStatus) {
+               if (!navigator.onLine) {
+                 return {
+                   installationEntry: JP,
+                   registrationPromise: Promise.reject(OP.create("app-offline"))
+ ... (76 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1069-L1079` → after: `L388-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L388-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L388-L398) · [Before (L1069-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1069-L1079)

```diff
- 
-     function IQ(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
-       const mb = bb.NF(387, Lb, 56);
-       if (mb < 0) return !1;
-       const Ab = bb.view;
-       Ab.setUint32(mb + 0, Qb, !0), Ab.setUint16(mb + 4, Yb, !0), Ab.setUint8(mb + 6, Vb);
-       for (let Fb = 0; Fb < 3; Fb++) Ab.setFloat64(mb + 8 + 8 * Fb, Hb[Fb], !0);
-       for (let Fb = 0; Fb < 2; Fb++) Ab.setFloat32(mb + 32 + 4 * Fb, Sb[Fb], !0);
-       Ab.setFloat32(mb + 40, rb, !0);
-       for (let Fb = 0; Fb < 3; Fb++) Ab.setFloat32(mb + 44 + 4 * Fb, fb[Fb], !0);
-       return !0
+     async function AJ(PP) {
+       let JP = await fJ(PP.appConfig);
+       for (; 1 === JP.registrationStatus;) await qP(100), JP = await fJ(PP.appConfig);
+       if (0 === JP.registrationStatus) {
+         const {
+           installationEntry: JP,
+           registrationPromise: RP
+         } = await RJ(PP);
+         return RP || JP
+       }
+       return JP
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1082-L1085` → after: `L401-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L401-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L401-L405) · [Before (L1082-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1082-L1085)

```diff
-     function EQ(bb, Lb, Qb) {
-       const Yb = bb.NF(388, Lb, 4);
-       if (Yb < 0) return !1;
-       return bb.view.setUint32(Yb + 0, Qb, !0), !0
+     function fJ(PP) {
+       return JJ(PP, (PP => {
+         if (!PP) throw OP.create("installation-not-found");
+         return sJ(PP)
+       }))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1088-L1092` → after: `L408-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L408-L413) · [Before (L1088-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1088-L1092)

```diff
-     function OQ(bb, Lb, Qb, Yb) {
-       const Vb = bb.NF(389, Lb, 8);
-       if (Vb < 0) return !1;
-       const Hb = bb.view;
-       return Hb.setInt32(Vb + 0, Qb, !0), Hb.setFloat32(Vb + 4, Yb, !0), !0
+     function sJ(PP) {
+       return 1 === (JP = PP).registrationStatus && JP.registrationTime + aP < Date.now() ? {
+         fid: PP.fid,
+         registrationStatus: 0
+       } : PP;
+       var JP
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1094-L1099` → after: `L415-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L415-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L415-L449) · [Before (L1094-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1094-L1099)

```diff
- 
-     function BQ(bb, Lb, Qb, Yb) {
-       const Vb = bb.NF(390, Lb, 8);
-       if (Vb < 0) return !1;
-       const Hb = bb.view;
-       return Hb.setInt32(Vb + 0, Qb, !0), Hb.setFloat32(Vb + 4, Yb, !0), !0
+     async function SJ(PP, JP) {
+       let {
+         appConfig: RP,
+         heartbeatServiceProvider: AP
+       } = PP;
+       const fP = function(PP, JP) {
+           let {
+             fid: RP
+           } = JP;
+           return `${XP(PP)}/${RP}/authTokens:generate`
+         }(RP, JP),
+         sP = FP(RP, JP),
+         SP = AP.getImmediate({
+           optional: !0
+         });
+       if (SP) {
+ ... (19 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1101-L1106` → after: `L451-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L451-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L451-L500) · [Before (L1101-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1101-L1106)

```diff
- 
-     function hQ(bb, Lb, Qb, Yb, Vb, Hb) {
-       const Sb = bb.NF(391, Lb, 12);
-       if (Sb < 0) return !1;
-       const rb = bb.view;
-       return rb.setFloat32(Sb + 0, Qb, !0), rb.setFloat32(Sb + 4, Yb, !0), rb.setUint8(Sb + 8, Vb), rb.setUint8(Sb + 9, Hb), !0
+     async function GJ(PP) {
+       let JP, RP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const AP = await JJ(PP.appConfig, (AP => {
+         if (!wJ(AP)) throw OP.create("not-registered");
+         const fP = AP.authToken;
+         if (!RP && function(PP) {
+             return 2 === PP.requestStatus && ! function(PP) {
+               const JP = Date.now();
+               return JP < PP.creationTime || PP.creationTime + PP.expiresIn < JP + WP
+             }(PP)
+           }(fP)) return AP;
+         if (1 === fP.requestStatus) return JP = async function(PP, JP) {
+           let RP = await lJ(PP.appConfig);
+           for (; 1 === RP.authToken.requestStatus;) await qP(100), RP = await lJ(PP.appConfig);
+           const AP = RP.authToken;
+           return 0 === AP.requestStatus ? GJ(PP, JP) : AP
+ ... (34 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1109-L1112` → after: `L503-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L503-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L503-L513) · [Before (L1109-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1109-L1112)

```diff
-     function tQ(bb, Lb, Qb) {
-       const Yb = bb.NF(392, Lb, 4);
-       if (Yb < 0) return !1;
-       return bb.view.setUint32(Yb + 0, Qb, !0), !0
+     function lJ(PP) {
+       return JJ(PP, (PP => {
+         if (!wJ(PP)) throw OP.create("not-registered");
+         const JP = PP.authToken;
+         return 1 === (RP = JP).requestStatus && RP.requestTime + aP < Date.now() ? Object.assign(Object.assign({}, PP), {
+           authToken: {
+             requestStatus: 0
+           }
+         }) : PP;
+         var RP
+       }))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1115-L1119` → after: `L516-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L516-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L516-L528) · [Before (L1115-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1115-L1119)

```diff
-     function CQ(bb, Lb, Qb, Yb, Vb) {
-       const Hb = bb.NF(393, Lb, 12);
-       if (Hb < 0) return !1;
-       const Sb = bb.view;
-       return Sb.setUint32(Hb + 0, Qb, !0), Sb.setUint16(Hb + 4, Yb, !0), Sb.setFloat32(Hb + 8, Vb, !0), !0
+     function wJ(PP) {
+       return void 0 !== PP && 2 === PP.registrationStatus
+     }
+     async function IJ(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const RP = PP;
+       await async function(PP) {
+         const {
+           registrationPromise: JP
+         } = await RJ(PP);
+         JP && await JP
+       }(RP);
+       return (await GJ(RP, JP)).token
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1122-L1130` → after: `L531-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L531-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L531-L534) · [Before (L1122-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1122-L1130)

```diff
-     function qQ(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb) {
-       const wb = bb.NF(394, Lb, 56 + Fb.length);
-       if (wb < 0) return !1;
-       const Xb = bb.view;
-       Xb.setUint32(wb + 0, Qb, !0), Xb.setUint16(wb + 4, Yb, !0), Xb.setUint8(wb + 6, Vb), Xb.setUint8(wb + 7, Hb);
-       for (let Gb = 0; Gb < 3; Gb++) Xb.setFloat64(wb + 8 + 8 * Gb, Sb[Gb], !0);
-       Xb.setFloat32(wb + 32, rb, !0), Xb.setInt32(wb + 36, fb, !0);
-       for (let Gb = 0; Gb < 3; Gb++) Xb.setFloat32(wb + 40 + 4 * Gb, mb[Gb], !0);
-       return Xb.setFloat32(wb + 52, Ab, !0), FQ(Xb).set(Fb, Xb.byteOffset + wb + 56), !0
+     function gJ(PP) {
+       return OP.create("missing-app-config-values", {
+         valueName: PP
+       })
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1133-L1136` → after: `L594-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L594-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L594-L601) · [Before (L1133-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1133-L1136)

```diff
-     function uQ(bb, Lb, Qb) {
-       const Yb = bb.NF(398, Lb, 4);
-       if (Yb < 0) return !1;
-       return bb.view.setUint32(Yb + 0, Qb, !0), !0
+     function ZJ(PP) {
+       if (!PP.startsWith(pJ)) {
+         const JP = HJ.create("invalid-gtag-resource", {
+           gtagURL: PP
+         });
+         return xJ.warn(JP.message), ""
+       }
+       return PP
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1139-L1143` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L604-L605) · [Before (L1139-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1139-L1143)

```diff
-     function cQ(bb, Lb, Qb, Yb, Vb) {
-       const Hb = bb.NF(399, Lb, 12);
-       if (Hb < 0) return !1;
-       const Sb = bb.view;
-       return Sb.setUint32(Hb + 0, Qb, !0), Sb.setUint32(Hb + 4, Yb, !0), Sb.setFloat32(Hb + 8, Vb, !0), !0
+     function nJ(PP) {
+       return Promise.all(PP.map((PP => PP.catch((PP => PP)))))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1146-L1149` → after: `L608-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L608-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L608-L617) · [Before (L1146-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1146-L1149)

```diff
-     function yQ(bb, Lb, Qb) {
-       const Yb = bb.NF(448, Lb, 4);
-       if (Yb < 0) return !1;
-       return bb.view.setFloat32(Yb + 0, Qb, !0), !0
+     function DJ(PP, JP) {
+       const RP = function(PP, JP) {
+           let RP;
+           return window.trustedTypes && (RP = window.trustedTypes.createPolicy(PP, JP)), RP
+         }("firebase-js-sdk-policy", {
+           createScriptURL: ZJ
+         }),
+         AP = document.createElement("script"),
+         fP = `${pJ}?l=${PP}&id=${JP}`;
+       AP.src = RP ? null === RP || void 0 === RP ? void 0 : RP.createScriptURL(fP) : fP, AP.async = !0, document.head.appendChild(AP)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1153-L1157` → after: `L621-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L621-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L621-L676) · [Before (L1153-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1153-L1157)

```diff
-       const Vb = bb.NF(450, Lb, 12);
-       if (Vb < 0) return !1;
-       const Hb = bb.view;
-       for (let Sb = 0; Sb < 2; Sb++) Hb.setFloat32(Vb + 0 + 4 * Sb, Qb[Sb], !0);
-       return Hb.setUint8(Vb + 8, Yb), !0
+       return async function(fP) {
+         try {
+           for (var sP = arguments.length, SP = new Array(sP > 1 ? sP - 1 : 0), GP = 1; GP < sP; GP++) SP[GP - 1] = arguments[GP];
+           if ("event" === fP) {
+             const [AP, fP] = SP;
+             await async function(PP, JP, RP, AP, fP) {
+               try {
+                 let sP = [];
+                 if (fP && fP.send_to) {
+                   let PP = fP.send_to;
+                   Array.isArray(PP) || (PP = [PP]);
+                   const AP = await nJ(RP);
+                   for (const RP of PP) {
+                     const PP = AP.find((PP => PP.measurementId === RP)),
+                       fP = PP && JP[PP.appId];
+                     if (!fP) {
+ ... (40 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1160-L1164` → after: `L695-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L695-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L695-L699) · [Before (L1160-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1160-L1164)

```diff
-     function DQ(bb, Lb, Qb, Yb) {
-       const Vb = bb.NF(452, Lb, 8);
-       if (Vb < 0) return !1;
-       const Hb = bb.view;
-       return Hb.setFloat32(Vb + 0, Qb, !0), Hb.setUint8(Vb + 4, Yb), !0
+     function aJ(PP) {
+       return new Headers({
+         Accept: "application/json",
+         "x-goog-api-key": PP
+       })
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1167-L1171` → after: `L818-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L818-L819) · [Before (L1167-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1167-L1171)

```diff
-     function UQ(bb, Lb, Qb, Yb, Vb) {
-       const Hb = bb.NF(454, Lb, 4);
-       if (Hb < 0) return !1;
-       const Sb = bb.view;
-       return Sb.setUint8(Hb + 0, Qb), Sb.setUint8(Hb + 1, Yb), Sb.setUint8(Hb + 2, Vb), !0
+     function rJ(PP) {
+       OJ = PP
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1174-L1179` → after: `L822-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L822-L823) · [Before (L1174-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1174-L1179)

```diff
-     function ZQ(bb, Lb, Qb, Yb) {
-       const Vb = bb.NF(455, Lb, 40);
-       if (Vb < 0) return !1;
-       const Hb = bb.view;
-       for (let Sb = 0; Sb < 9; Sb++) Hb.setInt32(Vb + 0 + 4 * Sb, Qb[Sb], !0);
-       return Hb.setUint32(Vb + 36, Yb, !0), !0
+     function XJ(PP) {
+       mJ = PP
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1182-L1186` → after: `L868-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L868-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L868-L870) · [Before (L1182-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1182-L1186)

```diff
-     function nQ(bb, Lb, Qb, Yb) {
-       const Vb = bb.NF(456, Lb, 8);
-       if (Vb < 0) return !1;
-       const Hb = bb.view;
-       return Hb.setFloat32(Vb + 0, Qb, !0), Hb.setUint8(Vb + 4, Yb), !0
+     function QJ(PP) {
+       if (BJ) throw HJ.create("already-initialized");
+       PP.dataLayerName && (dJ = PP.dataLayerName), PP.gtagName && (KJ = PP.gtagName)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1189-L1195` → after: `L873-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L873-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L873-L914) · [Before (L1189-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1189-L1195)

```diff
-     function vQ(bb, Lb, Qb, Yb, Vb) {
-       const Hb = bb.NF(457, Lb, 16);
-       if (Hb < 0) return !1;
-       const Sb = bb.view;
-       for (let rb = 0; rb < 3; rb++) Sb.setInt32(Hb + 0 + 4 * rb, Qb[rb], !0);
-       for (let rb = 0; rb < 3; rb++) Sb.setInt8(Hb + 12 + 1 * rb, Yb[rb]);
-       return Sb.setUint8(Hb + 15, Vb), !0
+     function CJ(PP, JP, RP) {
+       ! function() {
+         const PP = [];
+         if ((0, sP.O)() && PP.push("This is a browser extension environment."), (0, sP.n)() || PP.push("Cookies are not available."), PP.length > 0) {
+           const JP = PP.map(((PP, JP) => `(${JP+1}) ${PP}`)).join(" "),
+             RP = HJ.create("invalid-analytics-context", {
+               errorInfo: JP
+             });
+           xJ.warn(RP.message)
+         }
+       }();
+       const AP = PP.options.appId;
+       if (!AP) throw HJ.create("no-app-id");
+       if (!PP.options.apiKey) {
+         if (!PP.options.measurementId) throw HJ.create("no-api-key");
+         xJ.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${PP.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
+ ... (26 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1198-L1203` → after: `L917-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L917-L921) · [Before (L1198-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1198-L1203)

```diff
-     function RQ(bb, Lb, Qb, Yb) {
-       const Vb = bb.NF(458, Lb, 16);
-       if (Vb < 0) return !1;
-       const Hb = bb.view;
-       for (let Sb = 0; Sb < 3; Sb++) Hb.setFloat32(Vb + 0 + 4 * Sb, Qb[Sb], !0);
-       return Hb.setFloat32(Vb + 12, Yb, !0), !0
+     function MJ() {
+       let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AP.I)();
+       PP = (0, sP.L)(PP);
+       const JP = (0, AP.u)(PP, zJ);
+       return JP.isInitialized() ? JP.getImmediate() : UJ(PP)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1206-L1210` → after: `L924-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L924-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L924-L944) · [Before (L1206-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1206-L1210)

```diff
-     function dQ(bb, Lb, Qb, Yb) {
-       const Vb = bb.NF(530, Lb, 4 + Yb.length);
-       if (Vb < 0) return !1;
-       const Hb = bb.view;
-       return Hb.setUint8(Vb + 0, Qb), FQ(Hb).set(Yb, Hb.byteOffset + Vb + 4), !0
+     function UJ(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const RP = (0, AP.u)(PP, zJ);
+       if (RP.isInitialized()) {
+         const PP = RP.getImmediate();
+         if ((0, sP.y)(JP, RP.getOptions())) return PP;
+         throw HJ.create("already-initialized")
+       }
+       return RP.initialize({
+         options: JP
+       })
+     }
+     async function tJ() {
+       if ((0, sP.O)()) return !1;
+       if (!(0, sP.n)()) return !1;
+       if (!(0, sP.X)()) return !1;
+ ... (5 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1213-L1217` → after: `L947-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L947-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L947-L966) · [Before (L1213-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1213-L1217)

```diff
-     function bY(bb, Lb, Qb, Yb, Vb, Hb) {
-       const Sb = bb.NF(531, Lb, 12 + Hb.length);
-       if (Sb < 0) return !1;
-       const rb = bb.view;
-       return rb.setFloat32(Sb + 0, Qb, !0), rb.setFloat32(Sb + 4, Yb, !0), rb.setUint32(Sb + 8, Vb, !0), FQ(rb).set(Hb, rb.byteOffset + Sb + 12), !0
+     function bJ(PP, JP, RP) {
+       PP = (0, sP.L)(PP), async function(PP, JP, RP, AP) {
+         if (AP && AP.global) return PP("set", {
+           screen_name: RP
+         }), Promise.resolve();
+         PP("config", await JP, {
+           update: !0,
+           screen_name: RP
+         })
+       }(eJ, cJ[PP.app.options.appId], JP, RP).catch((PP => xJ.error(PP)))
+     }
+     async function VJ(PP) {
+       return PP = (0, sP.L)(PP), async function(PP, JP) {
+         const RP = await JP;
+         return new Promise(((JP, AP) => {
+           PP("get", RP, "client_id", (PP => {
+ ... (4 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1220-L1224` → after: `L969-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L969-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L969-L978) · [Before (L1220-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1220-L1224)

```diff
-     function LY(bb, Lb, Qb, Yb, Vb, Hb) {
-       const Sb = bb.NF(532, Lb, 12 + Hb.length);
-       if (Sb < 0) return !1;
-       const rb = bb.view;
-       return rb.setInt32(Sb + 0, Qb, !0), rb.setInt32(Sb + 4, Yb, !0), rb.setUint32(Sb + 8, Vb, !0), FQ(rb).set(Hb, rb.byteOffset + Sb + 12), !0
+     function EJ(PP, JP, RP) {
+       PP = (0, sP.L)(PP), async function(PP, JP, RP, AP) {
+         if (AP && AP.global) return PP("set", {
+           user_id: RP
+         }), Promise.resolve();
+         PP("config", await JP, {
+           update: !0,
+           user_id: RP
+         })
+       }(eJ, cJ[PP.app.options.appId], JP, RP).catch((PP => xJ.error(PP)))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1227-L1231` → after: `L981-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L981-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L981-L992) · [Before (L1227-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1227-L1231)

```diff
-     function QY(bb, Lb, Qb, Yb, Vb) {
-       const Hb = bb.NF(533, Lb, 8 + Vb.length);
-       if (Hb < 0) return !1;
-       const Sb = bb.view;
-       return Sb.setInt32(Hb + 0, Qb, !0), Sb.setInt32(Hb + 4, Yb, !0), FQ(Sb).set(Vb, Sb.byteOffset + Hb + 8), !0
+     function uJ(PP, JP, RP) {
+       PP = (0, sP.L)(PP), async function(PP, JP, RP, AP) {
+         if (AP && AP.global) {
+           const JP = {};
+           for (const PP of Object.keys(RP)) JP[`user_properties.${PP}`] = RP[PP];
+           return PP("set", JP), Promise.resolve()
+         }
+         PP("config", await JP, {
+           update: !0,
+           user_properties: RP
+         })
+       }(eJ, cJ[PP.app.options.appId], JP, RP).catch((PP => xJ.error(PP)))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1235` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L996-L999) · [Before (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1235)

```diff
-       return !(bb.NF(576, Lb, 0) < 0)
+       PP = (0, sP.L)(PP), async function(PP, JP) {
+         const RP = await PP;
+         window[`ga-disable-${RP}`] = !JP
+       }(cJ[PP.app.options.appId], JP).catch((PP => xJ.error(PP)))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1238-L1245` → after: `L1002-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L1002-L1003) · [Before (L1238-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1238-L1245)

```diff
-     function VY(bb, Lb, Qb, Yb, Vb, Hb) {
-       const Sb = bb.NF(577, Lb, 36 + Hb.length);
-       if (Sb < 0) return !1;
-       const rb = bb.view;
-       rb.setUint8(Sb + 0, Qb);
-       for (let fb = 0; fb < 16; fb++) rb.setUint8(Sb + 4 + 1 * fb, Yb[fb]);
-       for (let fb = 0; fb < 16; fb++) rb.setUint8(Sb + 20 + 1 * fb, Vb[fb]);
-       return FQ(rb).set(Hb, rb.byteOffset + Sb + 36), !0
+     function JR(PP) {
+       eJ ? eJ("set", PP) : XJ(PP)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1249-L1252` → after: `L1007-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1007-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L1007-L1015) · [Before (L1249-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1249-L1252)

```diff
-       const Vb = bb.NF(578, Lb, 4 + Yb.length);
-       if (Vb < 0) return !1;
-       const Hb = bb.view;
-       return Hb.setUint8(Vb + 0, Qb), FQ(Hb).set(Yb, Hb.byteOffset + Vb + 4), !0
+       PP = (0, sP.L)(PP), async function(PP, JP, RP, AP, fP) {
+         if (fP && fP.global) PP("event", RP, AP);
+         else {
+           const fP = await JP;
+           PP("event", RP, Object.assign(Object.assign({}, AP), {
+             send_to: fP
+           }))
+         }
+       }(eJ, cJ[PP.app.options.appId], JP, RP, AP).catch((PP => xJ.error(PP)))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1255-L1259` → after: `L1018-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L1018-L1019) · [Before (L1255-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1255-L1259)

```diff
-     function SY(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
-       const fb = bb.NF(579, Lb, 36);
-       if (fb < 0) return !1;
-       const mb = bb.view;
-       return mb.setFloat64(fb + 0, Qb, !0), mb.setFloat64(fb + 8, Yb, !0), mb.setFloat64(fb + 16, Vb, !0), mb.setFloat64(fb + 24, Hb, !0), mb.setUint16(fb + 32, Sb, !0), mb.setUint8(fb + 34, rb), !0
+     function AR(PP) {
+       eJ ? eJ("consent", "update", PP) : rJ(PP)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1261-L1267` → after: `L1021-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1021-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L1021-L1037) · [Before (L1261-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1261-L1267)

```diff
-     class rY {
-       constructor(bb, Lb) {
-         this.core = bb, this.afterCall = Lb
-       }
-       canModify(bb, Lb, Qb) {
-         const Yb = this.core.Qfb(bb, Lb, Qb);
-         return this.afterCall(), Yb
+     const fR = "@firebase/analytics",
+       sR = "0.10.0";
+     (0, AP.w)(new SP.h(zJ, ((PP, JP) => {
+       let {
+         options: RP
+       } = JP;
+       return CJ(PP.getProvider("app").getImmediate(), PP.getProvider("installations-internal").getImmediate(), RP)
+     }), "PUBLIC")), (0, AP.w)(new SP.h("analytics-internal", (function(PP) {
+       try {
+         const JP = PP.getProvider(zJ).getImmediate();
+         return {
+           logEvent: (PP, RP, AP) => RR(JP, PP, RP, AP)
+         }
+       } catch (JP) {
+         throw HJ.create("interop-component-reg-failed", {
+           reason: JP
+ ... (1 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1269-L1409` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/340.js#L1039) · [Before (L1269-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/340.js#L1269-L1409)

```diff
-       terrainBlocked(bb, Lb, Qb, Yb, Vb) {
-         const Hb = this.core.xmb(bb, Lb, Qb, Yb, Vb);
-         return this.afterCall(), Hb
-       }
-       Dk(bb, Lb, Qb, Yb) {
-         const Vb = this.core.iX(bb, Lb, Qb, Yb);
-         return this.afterCall(), Vb
-       }
-       blockData(bb, Lb, Qb) {
-         const Yb = this.core.mrb(bb, Lb, Qb);
-         return this.afterCall(), Yb
-       }
-       cameraSweep(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
-         const rb = this.core.Lfb(bb, Lb, Qb, Yb, Vb, Hb, Sb);
-         return this.afterCall(), rb
-       }
- ... (125 more removed lines; see GitHub link above)
+     }), "PRIVATE")), (0, AP.Q)(fR, sR), (0, AP.Q)(fR, sR, "esm2017")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L4-L211` → after: `L5-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L5-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L5-L98) · [Before (L4-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L4-L211)

```diff
-   44801: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => fb,
-       g: () => rb,
-       j: () => Sb
-     });
-     var Yb = Qb(44803),
-       Vb = Qb(6814),
-       Hb = Qb(44805);
- 
-     function Sb(bb) {
-       return bb.payloadKind === Vb.lc.Msgpack ? (0, Yb.b)(bb.payload) : void 0
-     }
- 
-     function rb(bb, Lb) {
-       if (Lb.payloadKind === Vb.lc.Bytes || Lb.payloadKind === Vb.lc.MsgpackBin) return (0, Hb.b)(bb, Lb.payload)
- ... (192 more removed lines; see GitHub link above)
+     45080: (PP, JP, RP) => {
+         RP.r(JP), RP.d(JP, {
+           ActionCodeOperation: () => jP,
+           ActionCodeURL: () => VJ,
+           AuthCredential: () => kJ,
+           AuthErrorCodes: () => xP,
+           EmailAuthCredential: () => CJ,
+           EmailAuthProvider: () => uJ,
+           FacebookAuthProvider: () => AR,
+           FactorId: () => lP,
+           GithubAuthProvider: () => sR,
+           GoogleAuthProvider: () => fR,
+           OAuthCredential: () => UJ,
+           OAuthProvider: () => RR,
+           OperationType: () => gP,
+           PhoneAuthCredential: () => bJ,
+ ... (78 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L215-L387` → after: `L102-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L102-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L102-L144) · [Before (L215-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L215-L387)

```diff
-         return Yb.decode(Qb.subarray(Lb, Lb + bb))
-       }
-       bin(bb) {
-         const Lb = this.take(bb);
-         return this.bytes.subarray(Lb, Lb + bb)
-       }
-       enter() {
-         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
-       }
-       array(bb) {
-         this.enter();
-         const Lb = [];
-         for (let Qb = 0; Qb < bb; Qb++) Lb.push(this.value());
-         return this.depth--, Lb
-       }
-       map(bb) {
- ... (157 more removed lines; see GitHub link above)
+         Object.create;
+         Object.create;
+         "function" === typeof SuppressedError && SuppressedError;
+         var SP = RP(45071),
+           GP = RP(45062);
+         const lP = {
+             PHONE: "phone",
+             TOTP: "totp"
+           },
+           wP = {
+             FACEBOOK: "facebook.com",
+             GITHUB: "github.com",
+             GOOGLE: "google.com",
+             PASSWORD: "password",
+             PHONE: "phone",
+             TWITTER: "twitter.com"
+ ... (27 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L391-L515` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L147) · [Before (L391-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L391-L515)

```diff
-         return Vb.decode(this.buf.subarray(Lb, Qb))
-       }
-       bytes() {
-         return this.fixed(this.size())
-       }
-       fixed(bb) {
-         const Lb = this.take(bb);
-         return this.buf.slice(Lb, Lb + bb)
-       }
-       index(bb) {
-         const Lb = this.long();
-         if (!(Lb >= 0 && Lb < bb)) throw new RangeError(`avro: index ${Lb} of ${bb}`);
-         return Lb
-       }
-       mF(bb) {
-         const Lb = [];
- ... (109 more removed lines; see GitHub link above)
+         const yP = function() {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L517-L519` → after: `L149-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L149-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L149-L253) · [Before (L517-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L517-L519)

```diff
-               qY: Zb(bb),
-               uY: bb.float(),
-               cY: bb.long()
+               "admin-restricted-operation": "This operation is restricted to administrators only.",
+               "argument-error": "",
+               "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.",
+               "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.",
+               "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.",
+               "code-expired": "The SMS code has expired. Please re-send the verification code to try again.",
+               "cordova-not-ready": "Cordova framework is not ready.",
+               "cors-unsupported": "This browser is not supported.",
+               "credential-already-in-use": "This credential is already associated with a different user account.",
+               "custom-token-mismatch": "The custom token corresponds to a different audience.",
+               "requires-recent-login": "This operation is sensitive and requires recent authentication. Log in again before retrying this request.",
+               "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.",
+               "dynamic-link-not-activated": "Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.",
+               "email-change-needs-verification": "Multi-factor users must always have a verified email.",
+               "email-already-in-use": "The email address is already in use by another account.",
+               "emulator-config-failed": 'Auth instance has already been used to make a network call. Auth can no longer be configured to use the emulator. Try calling "connectAuthEmulator()" sooner.',
+ ... (89 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L521-L526` → after: `L255-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L255-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L255-L557) · [Before (L521-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L521-L526)

```diff
-           }(Lb);
-         case Vb:
-           return function(bb) {
-             return {
-               pH: Ib(bb),
-               oH: Ib(bb)
+           },
+           zP = vP,
+           pP = new AP.f("auth", "Firebase", {
+             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
+           }),
+           xP = {
+             ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
+             ARGUMENT_ERROR: "auth/argument-error",
+             APP_NOT_AUTHORIZED: "auth/app-not-authorized",
+             APP_NOT_INSTALLED: "auth/app-not-installed",
+             CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
+             CODE_EXPIRED: "auth/code-expired",
+             CORDOVA_NOT_READY: "auth/cordova-not-ready",
+             CORS_UNSUPPORTED: "auth/cors-unsupported",
+             CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
+             CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
+ ... (287 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L528-L533` → after: `L559-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L559-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L559-L673) · [Before (L528-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L528-L533)

```diff
-           }(Lb);
-         case Hb:
-           return function(bb) {
-             return {
-               OH: bb.bool(),
-               BH: Ib(bb)
+           } catch (sP) {
+             if (sP instanceof AP.j) throw sP;
+             ZP(PP, "network-request-failed", {
+               message: String(sP)
+             })
+           }
+         }
+         async function eP(PP, JP, RP, AP) {
+           let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+           const sP = await kP(PP, JP, RP, AP, fP);
+           return "mfaPendingCredential" in sP && ZP(PP, "multi-factor-auth-required", {
+             _serverResponse: sP
+           }), sP
+         }
+ 
+         function dP(PP, JP, RP, AP) {
+ ... (99 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L535-L542` → after: `L675-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L675-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L675-L688) · [Before (L535-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L535-L542)

```diff
-           }(Lb);
-         case Sb:
-           return Lb.str();
-         case rb:
-           return function(bb) {
-             return {
-               id: bb.long(),
-               dL: SL(bb)
+           }
+           schedule() {
+             let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+             if (!this.isRunning) return;
+             const JP = this.getInterval(PP);
+             this.timerId = setTimeout((async () => {
+               await this.iteration()
+             }), JP)
+           }
+           async iteration() {
+             try {
+               await this.user.getIdToken(!0)
+             } catch (PP) {
+               return void("auth/network-request-failed" === (null === PP || void 0 === PP ? void 0 : PP.code) && this.schedule(!0))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L544-L546` → after: `L690-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L690-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L690-L703) · [Before (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L544-L546)

```diff
-           }(Lb);
-         case fb:
-           return function(bb) {
+             this.schedule()
+           }
+         }
+         class EP {
+           constructor(PP, JP) {
+             this.createdAt = PP, this.lastLoginAt = JP, this._initializeTime()
+           }
+           _initializeTime() {
+             this.lastSignInTime = QP(this.lastLoginAt), this.creationTime = QP(this.createdAt)
+           }
+           _copy(PP) {
+             this.createdAt = PP.createdAt, this.lastLoginAt = PP.lastLoginAt, this._initializeTime()
+           }
+           toJSON() {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L548-L549` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L705-L706) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L548-L549)

```diff
-               jH: Ib(bb),
-               IH: fL(bb)
+               createdAt: this.createdAt,
+               lastLoginAt: this.lastLoginAt
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L551-L558` → after: `L708-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L708-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L708-L725) · [Before (L551-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L551-L558)

```diff
-           }(Lb);
-         case mb:
-           return Lb.str();
-         case Ab:
-         case Fb:
-           return Lb.long();
-         case wb:
-           return function(bb) {
+           }
+         }
+         async function uP(PP) {
+           var JP;
+           const RP = PP.auth,
+             AP = await PP.getIdToken(),
+             fP = await bP(PP, async function(PP, JP) {
+               return kP(PP, "POST", "/v1/accounts:lookup", JP)
+             }(RP, {
+               idToken: AP
+             }));
+           aP(null === fP || void 0 === fP ? void 0 : fP.users.length, RP, "internal-error");
+           const SP = fP.users[0];
+           PP._notifyReloadListener(SP);
+           const GP = (null === (JP = SP.providerUserInfo) || void 0 === JP ? void 0 : JP.length) ? SP.providerUserInfo.map((PP => {
+             var {
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L560-L562` → after: `L727-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L727-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L727-L732) · [Before (L560-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L560-L562)

```diff
-               xV: bb.long(),
-               zV: bb.bool(),
-               PV: bb.float()
+               providerId: JP,
+               uid: RP.rawId || "",
+               displayName: RP.displayName || null,
+               email: RP.email || null,
+               phoneNumber: RP.phoneNumber || null,
+               photoURL: RP.photoUrl || null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L564-L568` → after: `L734-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L734-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L734-L828) · [Before (L564-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L564-L568)

```diff
-           }(Lb);
-         case Xb:
-           return Lb.long();
-         case Gb:
-           return function(bb) {
+           })) : [];
+           const lP = (wP = PP.providerData, IP = GP, [...wP.filter((PP => !IP.some((JP => JP.providerId === PP.providerId)))), ...IP]);
+           var wP, IP;
+           const gP = PP.isAnonymous,
+             jP = !(PP.email && SP.passwordHash) && !(null === lP || void 0 === lP ? void 0 : lP.length),
+             vP = !!gP && jP,
+             yP = {
+               uid: SP.localId,
+               displayName: SP.displayName || null,
+               photoURL: SP.photoUrl || null,
+               email: SP.email || null,
+               emailVerified: SP.emailVerified || !1,
+               phoneNumber: SP.phoneNumber || null,
+               tenantId: SP.tenantId || null,
+               providerData: lP,
+               metadata: new EP(SP.createdAt, SP.lastLoginAt),
+ ... (79 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L570-L571` → after: `L830-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L830-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L830-L832) · [Before (L570-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L570-L571)

```diff
-               wL: bb.bool(),
-               jb: FL(bb)
+               refreshToken: this.refreshToken,
+               accessToken: this.accessToken,
+               expirationTime: this.expirationTime
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L573-L581` → after: `L834-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L834-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L834-L1198) · [Before (L573-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L573-L581)

```diff
-           }(Lb);
-         case Tb:
-           return function(bb) {
-             return {
-               id: bb.str(),
-               position: AL(bb),
-               cb: wL(bb),
-               style: Cb(bb),
-               Ub: bb.bool()
+           }
+           _assign(PP) {
+             this.accessToken = PP.accessToken, this.refreshToken = PP.refreshToken, this.expirationTime = PP.expirationTime
+           }
+           _clone() {
+             return Object.assign(new JJ, this.toJSON())
+           }
+           _performRefresh() {
+             return YP("not implemented")
+           }
+         }
+ 
+         function RJ(PP, JP) {
+           aP("string" === typeof PP || "undefined" === typeof PP, "internal-error", {
+             appName: JP
+           })
+ ... (349 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L583-L587` → after: `L1200-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1200-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L1200-L1271) · [Before (L583-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L583-L587)

```diff
-           }(Lb);
-         case kb:
-           return function(bb) {
-             return {
-               id: Ib(bb)
+             return new Promise(((PP, AP) => {
+               (async function(PP) {
+                 if (!JP) {
+                   if (null == PP.tenantId && null != PP._agentRecaptchaConfig) return PP._agentRecaptchaConfig.siteKey;
+                   if (null != PP.tenantId && void 0 !== PP._tenantRecaptchaConfigs[PP.tenantId]) return PP._tenantRecaptchaConfigs[PP.tenantId].siteKey
+                 }
+                 return new Promise((async (JP, RP) => {
+                   nJ(PP, {
+                     clientType: "CLIENT_TYPE_WEB",
+                     version: "RECAPTCHA_ENTERPRISE"
+                   }).then((AP => {
+                     if (void 0 !== AP.recaptchaKey) {
+                       const RP = new hJ(AP);
+                       return null == PP.tenantId ? PP._agentRecaptchaConfig = RP : PP._tenantRecaptchaConfigs[PP.tenantId] = RP, JP(RP.siteKey)
+                     }
+                     RP(new Error("recaptcha Enterprise site key undefined"))
+ ... (56 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L589-L606` → after: `L1273-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1273-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L1273-L1286) · [Before (L589-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L589-L606)

```diff
-           }(Lb);
-         case ib:
-           return function(bb) {
-             return {
-               XL: bb.long(),
-               GL: bb.str(),
-               TL: VL(bb),
-               kL: VL(bb),
-               iL: Ib(bb),
-               aL: Ib(bb),
-               lL: Ib(bb),
-               NL: Ib(bb),
-               sL: Ib(bb),
-               xL: VL(bb),
-               zL: VL(bb),
-               PL: Ib(bb),
- ... (2 more removed lines; see GitHub link above)
+           }
+           async runMiddleware(PP) {
+             if (this.auth.currentUser === PP) return;
+             const JP = [];
+             try {
+               for (const RP of this.queue) await RP(PP), RP.onAbort && JP.push(RP.onAbort)
+             } catch (RP) {
+               JP.reverse();
+               for (const PP of JP) try {
+                 PP()
+               } catch (AP) {}
+               throw this.auth._errorFactory.create("login-blocked", {
+                 originalMessage: null === RP || void 0 === RP ? void 0 : RP.message
+               })
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L608-L618` → after: `L1288-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1288-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L1288-L1322) · [Before (L608-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L608-L618)

```diff
-           }(Lb);
-         case ab:
-           return Lb.str();
-         case lb:
-           return Lb.long();
-         case Nb:
-           return function(bb) {
-             return {
-               pQ: bb.long(),
-               MQ: bb.str(),
-               oQ: bb.float()
+           }
+         }
+         class OJ {
+           constructor(PP, JP, RP, AP) {
+             this.app = PP, this.heartbeatServiceProvider = JP, this.appCheckServiceProvider = RP, this.config = AP, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new XJ(this), this.idTokenSubscription = new  … [truncated]
+               appVerificationDisabledForTesting: !1
+             }, this.frameworks = [], this.name = PP.name, this.clientVersion = AP.sdkClientVersion
+           }
+           _initializeWithPersistence(PP, JP) {
+             return JP && (this._popupRedirectResolver = sJ(JP)), this._initializationPromise = this.queue((async () => {
+               var RP, AP;
+               if (!this._deleted && (this.persistenceManager = await wJ.create(this, PP), !this._deleted)) {
+                 if (null === (RP = this._popupRedirectResolver) || void 0 === RP ? void 0 : RP._shouldInitProactively) try {
+                   await this._popupRedirectResolver._initialize(this)
+                 } catch (fP) {}
+                 await this.initializeCurrentUser(JP), this.lastNotifiedUid = (null === (AP = this.currentUser) || void 0 === AP ? void 0 : AP.uid) || null, this._deleted || (this._isInitialized = !0)
+ ... (19 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L620-L631` → after: `L1324-L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1324-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L1324-L1331) · [Before (L620-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L620-L631)

```diff
-           }(Lb);
-         case sb:
-           return function(bb) {
-             return {
-               Rb: bb.bool(),
-               bL: Ib(bb),
-               LL: bb.str(),
-               QL: GL(bb),
-               YL: GL(bb),
-               VL: bb.bool(),
-               HL: bb.long(),
-               rL: TL(bb)
+             if (!AP) return this.directlySetCurrentUser(null);
+             if (!AP._redirectEventId) {
+               if (fP) try {
+                 await this.beforeStateQueue.runMiddleware(AP)
+               } catch (sP) {
+                 AP = RP, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(sP)))
+               }
+               return AP ? this.reloadAndSetCurrentUserOrClear(AP) : this.directlySetCurrentUser(null)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L633-L637` → after: `L1333-L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1333-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L1333-L1340) · [Before (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L633-L637)

```diff
-           }(Lb);
-         case xb:
-           return function(bb) {
-             return {
-               MV: Ib(bb)
+             return aP(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === AP._redirectEventId ? this.directlySetCurrentUser(AP) : this.reloadAndSetCurrentUserOrClear(AP … [truncated]
+           }
+           async tryRedirectSignIn(PP) {
+             let JP = null;
+             try {
+               JP = await this._popupRedirectResolver._completeRedirectFn(this, PP, !0)
+             } catch (RP) {
+               await this._setRedirectUser(null)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L639-L648` → after: `L1342-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1342-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L1342-L1348) · [Before (L639-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L639-L648)

```diff
-           }(Lb);
-         case zb:
-           return function(bb) {
-             return {
-               OL: bb.str(),
-               BL: bb.str(),
-               hL: kL(bb),
-               WV: bb.str(),
-               DV: Rb(bb),
-               ZV: bb.float()
+             return JP
+           }
+           async reloadAndSetCurrentUserOrClear(PP) {
+             try {
+               await uP(PP)
+             } catch (JP) {
+               if ("auth/network-request-failed" !== (null === JP || void 0 === JP ? void 0 : JP.code)) return this.directlySetCurrentUser(null)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L650-L656` → after: `L1350-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1350-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L1350-L1387) · [Before (L650-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L650-L656)

```diff
-           }(Lb);
-         case Pb:
-           return function(bb) {
-             return {
-               OL: bb.str(),
-               BL: bb.str(),
-               hL: kL(bb)
+             return this.directlySetCurrentUser(PP)
+           }
+           useDeviceLanguage() {
+             this.languageCode = function() {
+               if ("undefined" === typeof navigator) return null;
+               const PP = navigator;
+               return PP.languages && PP.languages[0] || PP.language || null
+             }()
+           }
+           async _delete() {
+             this._deleted = !0
+           }
+           async updateCurrentUser(PP) {
+             const JP = PP ? (0, AP.L)(PP) : null;
+             return JP && aP(JP.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(JP && JP._clone(this))
+           }
+ ... (22 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L658-L664` → after: `L1389-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1389-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L1389-L1409) · [Before (L658-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L658-L664)

```diff
-           }(Lb);
-         case gb:
-           return function(bb) {
-             return bb.mF(iL)
-           }(Lb);
-         case Jb:
-           return function(bb) {
+           }
+           _getRecaptchaConfig() {
+             return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
+           }
+           _getPersistence() {
+             return this.assertedPersistence.persistence.type
+           }
+           _updateErrorMap(PP) {
+             this._errorFactory = new AP.f("auth", "Firebase", PP())
+           }
+           onAuthStateChanged(PP, JP, RP) {
+             return this.registerStateListener(this.authStateSubscription, PP, JP, RP)
+           }
+           beforeAuthStateChanged(PP, JP) {
+             return this.beforeStateQueue.pushCallback(PP, JP)
+           }
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L666-L667` → after: `L1411-L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1411-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L1411-L1414) · [Before (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L666-L667)

```diff
-               zH: lL(bb),
-               KH: cb(bb)
+               apiKey: this.config.apiKey,
+               authDomain: this.config.authDomain,
+               appName: this.name,
+               currentUser: null === (PP = this._currentUser) || void 0 === PP ? void 0 : PP.toJSON()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L669-L676` → after: `L1416-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1416-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L1416-L1424) · [Before (L669-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L669-L676)

```diff
-           }(Lb);
-         case eb:
-           return function(bb) {
-             return {
-               EQ: bb.bool(),
-               OQ: Ib(bb),
-               BQ: sL(bb),
-               tQ: BL(bb)
+           }
+           async _setRedirectUser(PP, JP) {
+             const RP = await this.getOrInitRedirectPersistenceManager(JP);
+             return null === PP ? RP.removeCurrentUser() : RP.setCurrentUser(PP)
+           }
+           async getOrInitRedirectPersistenceManager(PP) {
+             if (!this.redirectPersistenceManager) {
+               const JP = PP && sJ(PP) || this._popupRedirectResolver;
+               aP(JP, this, "argument-error"), this.redirectPersistenceManager = await wJ.create(this, [sJ(JP._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L678-L1126` → after: `L1426-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1426-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/341.js#L1426-L4026) · [Before (L678-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/341.js#L678-L1126)

```diff
-           }(Lb);
-         default:
-           throw new Error(`no reader for to-client message ${bb}`)
-       }
-     }
- 
-     function pb(bb) {
-       return {
-         entityName: bb.str()
-       }
-     }
- 
-     function Mb(bb) {
-       const Lb = bb.index(4);
-       return 0 === Lb ? bb.str() : 1 === Lb ? bb.long() : 2 === Lb ? bb.bool() : pb(bb)
-     }
- ... (433 more removed lines; see GitHub link above)
+             return this.redirectPersistenceManager
+           }
+           async _redirectUserForId(PP) {
+             var JP, RP;
+             return this._isInitialized && await this.queue((async () => {})), (null === (JP = this._currentUser) || void 0 === JP ? void 0 : JP._redirectEventId) === PP ? this._currentUser : (null === (RP = this.redirectUser) || void 0 === RP ? void 0 : RP._redirectEventId) === P … [truncated]
+           }
+           async _persistUserIfCurrent(PP) {
+             if (PP === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(PP)))
+           }
+           _notifyListenersIfCurrent(PP) {
+             PP === this.currentUser && this.notifyAuthListeners()
+           }
+           _key() {
+             return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`
+           }
+           _startProactiveRefresh() {
+ ... (2585 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/342.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/342.js#L4)

```diff
-   44916: (bb, Lb, Qb) => {
+   45122: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6-L7` → after: `L6-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L6-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/342.js#L6-L143) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/342.js#L6-L7)

```diff
-       b: () => Vb,
-       e: () => Hb
+       $f: () => zR,
+       Ac: () => UJ,
+       Ad: () => NP,
+       Ae: () => vR,
+       Af: () => JA,
+       B: () => MJ,
+       Be: () => UR,
+       C: () => jP,
+       Db: () => fP,
+       De: () => CR,
+       Ec: () => AJ,
+       Ed: () => yJ,
+       Ef: () => AA,
+       F: () => fJ,
+       Gb: () => xP,
+       Gc: () => gJ,
+ ... (122 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L9` → after: `L145-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L145-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/342.js#L145-L801) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/342.js#L9)

```diff
-     let Yb = Number.NEGATIVE_INFINITY;
+     const AP = -2147483648,
+       fP = 12,
+       sP = 12,
+       SP = 4095,
+       GP = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       lP = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (641 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L11-L16` → after: `L803-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L803-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/342.js#L803-L858) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/342.js#L11-L16)

```diff
-     function Vb() {
-       Yb = performance.now()
-     }
- 
-     function Hb(bb, Lb) {
-       return Lb - Yb <= bb
+     function lR(PP, JP, RP, AP, fP) {
+       var sP, SP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP, xP, LP, HP, ZP, nP, DP, TP, hP, aP, YP, iP, WP, mP;
+       switch (PP) {
+         case 32:
+           return 4 === AP && (null === (sP = fP.tickEnd) || void 0 === sP || sP.call(fP, xJ.cg(JP, RP)), !0);
+         case 33:
+           return 12 === AP && (null === (SP = fP.entitySpawned) || void 0 === SP || SP.call(fP, LJ.serverId(JP, RP), LJ.index(JP, RP), LJ.kind(JP, RP)), !0);
+         case 34:
+           return 12 === AP && (null === (GP = fP.entityDespawned) || void 0 === GP || GP.call(fP, LJ.serverId(JP, RP), LJ.index(JP, RP), LJ.kind(JP, RP)), !0);
+         case 39:
+           return !(AP < 20) && (null === (lP = fP.changeBlockFail) || void 0 === lP || lP.call(fP, HJ.pos(JP, RP, 0), HJ.pos(JP, RP, 1), HJ.pos(JP, RP, 2), HJ.actual(JP, RP), HJ.dataLen(JP, RP), RP + 20, AP - 20), !0);
+         case 46:
+           return 0 === AP && (null === (wP = fP.changeBlockFailEnd) || void 0 === wP || wP.call(fP), !0);
+         case 48:
+           return 20 === AP && (null === (IP = fP.inventoryEvent) || void 0 === IP || IP.call(fP, ZJ.what(JP, RP), ZJ.value(JP, RP), ZJ.pos(JP, RP, 0), ZJ.pos(JP, RP, 1), ZJ.pos(JP, RP, 2), ZJ.block(JP, RP)), !0);
+         case 49:
+ ... (40 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L24-L45` → after: `L861-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L861-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/342.js#L861-L914) · [Before (L24-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/342.js#L24-L45)

```diff
-       stop: () => Yb,
-       fade: () => Yb,
-       rate: () => Yb,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => Yb,
-       setPannerAttr: () => Yb,
-       setPosition: () => Yb,
-       setMuffle: () => Yb
-     }
-   },
-   44921: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Ab,
-       c: () => mb,
-       g: () => fb
- ... (6 more removed lines; see GitHub link above)
+       SetChunkAddDistance: 2,
+       WatchEntityInfo: 66,
+       EventResync: 67,
+       WatchPromptPick: 68,
+       SetLocalDbId: 69,
+       SetAltVeto: 128,
+       EnchantOfferRequest: 130,
+       ClearPickupDelay: 131,
+       SyncOpMarker: 132,
+       SetHooks: 133,
+       SetPublicLobby: 144,
+       ClickCodeBlock: 145,
+       Send: 256,
+       Leave: 257,
+       SetPaused: 258,
+       ParticleBurst: 320,
+ ... (38 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L48-L53` → after: `L917-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L917-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/342.js#L917-L1038) · [Before (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/342.js#L48-L53)

```diff
-       Sb = !0;
-       try {
-         bb()
-       } finally {
-         Sb = !1
-       }
+       return IR.buffer !== PP.buffer && (IR = new Uint8Array(PP.buffer)), IR
+     }
+ 
+     function jR(PP, JP, RP) {
+       const AP = PP.Yg(66, JP, 4);
+       if (AP < 0) return !1;
+       return PP.view.setUint8(AP + 0, RP), !0
+     }
+ 
+     function vR(PP, JP, RP) {
+       const AP = PP.Yg(67, JP, 4);
+       if (AP < 0) return !1;
+       return PP.view.setUint32(AP + 0, RP, !0), !0
+     }
+ 
+     function yR(PP, JP, RP) {
+ ... (106 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L57-L71` → after: `L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/342.js#L1042) · [Before (L57-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/342.js#L57-L71)

```diff
-       if (Sb) return !1;
-       switch (bb) {
-         case Yb.J.MouseDown:
-         case Yb.J.MouseUp:
-         case Yb.J.TouchStart:
-         case Yb.J.TouchEnd:
-         case Yb.J.TouchCancel:
-         case Yb.J.TouchButton:
-           return !0;
-         case Yb.J.KeyDown:
-         case Yb.J.KeyUp:
-           return 0 === (Lb & Vb.d.Repeat) && !(0, Hb.e)(document.activeElement);
-         default:
-           return !1
-       }
+       return !(PP.Yg(325, JP, 0) < 0)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L74-L77` → after: `L1045-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1045-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/342.js#L1045-L1049) · [Before (L74-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/342.js#L74-L77)

```diff
-     function Ab(bb) {
-       rb || (rb = !0, queueMicrotask((() => {
-         rb = !1, bb()
-       })))
+     function OR(PP, JP, RP, AP, fP, sP) {
+       const SP = PP.Yg(384, JP, 16);
+       if (SP < 0) return !1;
+       const GP = PP.view;
+       return GP.setUint32(SP + 0, RP, !0), GP.setUint32(SP + 4, AP, !0), GP.setFloat32(SP + 8, fP, !0), GP.setFloat32(SP + 12, sP, !0), !0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L94-L95` → after: `L1052-L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1052-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/342.js#L1052-L1058) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/342.js#L94-L95)

```diff
-     function Vb(bb) {
-       Yb = bb
+     function rR(PP, JP, RP, AP, fP, sP, SP) {
+       const GP = PP.Yg(385, JP, 36 + SP.length);
+       if (GP < 0) return !1;
+       const lP = PP.view;
+       lP.setUint32(GP + 0, RP, !0), lP.setUint32(GP + 4, AP, !0);
+       for (let wP = 0; wP < 3; wP++) lP.setFloat64(GP + 8 + 8 * wP, fP[wP], !0);
+       return lP.setUint32(GP + 32, sP, !0), gR(lP).set(SP, lP.byteOffset + GP + 36), !0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L98-L99` → after: `L1061-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1061-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/342.js#L1061-L1131) · [Before (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/342.js#L98-L99)

```diff
-     function Hb(bb) {
-       Yb === bb && (Yb = null)
+     function XR(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
+       const wP = PP.Yg(386, JP, 56 + lP.length);
+       if (wP < 0) return !1;
+       const IP = PP.view;
+       IP.setUint32(wP + 0, RP, !0), IP.setUint8(wP + 4, AP);
+       for (let gP = 0; gP < 4; gP++) IP.setFloat32(wP + 8 + 4 * gP, fP[gP], !0);
+       for (let gP = 0; gP < 3; gP++) IP.setFloat64(wP + 24 + 8 * gP, sP[gP], !0);
+       return IP.setUint32(wP + 48, SP, !0), IP.setUint32(wP + 52, GP, !0), gR(IP).set(lP, IP.byteOffset + wP + 56), !0
+     }
+ 
+     function oR(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
+       const wP = PP.Yg(387, JP, 56);
+       if (wP < 0) return !1;
+       const IP = PP.view;
+       IP.setUint32(wP + 0, RP, !0), IP.setUint16(wP + 4, AP, !0), IP.setUint8(wP + 6, fP);
+       for (let gP = 0; gP < 3; gP++) IP.setFloat64(wP + 8 + 8 * gP, sP[gP], !0);
+ ... (55 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L102-L104` → after: `L1134-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1134-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/342.js#L1134-L1137) · [Before (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/342.js#L102-L104)

```diff
-     function Sb() {
-       var bb;
-       null === (bb = Yb) || void 0 === bb || bb()
+     function KR(PP, JP, RP) {
+       const AP = PP.Yg(398, JP, 4);
+       if (AP < 0) return !1;
+       return PP.view.setUint32(AP + 0, RP, !0), !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L106-L107` → after: `L1139-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1139-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/342.js#L1139-L1234) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/342.js#L106-L107)

```diff
-   },
-   44896: (bb, Lb, Qb) => {
+ 
+     function BR(PP, JP, RP, AP, fP) {
+       const sP = PP.Yg(399, JP, 12);
+       if (sP < 0) return !1;
+       const SP = PP.view;
+       return SP.setUint32(sP + 0, RP, !0), SP.setUint32(sP + 4, AP, !0), SP.setFloat32(sP + 8, fP, !0), !0
+     }
+ 
+     function QR(PP, JP, RP) {
+       const AP = PP.Yg(448, JP, 4);
+       if (AP < 0) return !1;
+       return PP.view.setFloat32(AP + 0, RP, !0), !0
+     }
+ 
+     function CR(PP, JP, RP, AP) {
+       const fP = PP.Yg(450, JP, 12);
+ ... (80 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L109-L110` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/342.js#L1236) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/342.js#L109-L110)

```diff
-       if (!Object.prototype.hasOwnProperty.call(bb, Lb)) throw new TypeError("attempted to use private field on non-instance");
-       return bb
+       return !(PP.Yg(576, JP, 0) < 0)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L122-L123` → after: `L1239-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1239-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/342.js#L1239-L1409) · [Before (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/342.js#L122-L123)

```diff
-     function Vb(bb) {
-       return "__private_" + Yb++ + "_" + bb
+     function fA(PP, JP, RP, AP, fP, sP) {
+       const SP = PP.Yg(577, JP, 36 + sP.length);
+       if (SP < 0) return !1;
+       const GP = PP.view;
+       GP.setUint8(SP + 0, RP);
+       for (let lP = 0; lP < 16; lP++) GP.setUint8(SP + 4 + 1 * lP, AP[lP]);
+       for (let lP = 0; lP < 16; lP++) GP.setUint8(SP + 20 + 1 * lP, fP[lP]);
+       return gR(GP).set(sP, GP.byteOffset + SP + 36), !0
+     }
+ 
+     function sA(PP, JP, RP, AP) {
+       const fP = PP.Yg(578, JP, 4 + AP.length);
+       if (fP < 0) return !1;
+       const sP = PP.view;
+       return sP.setUint8(fP + 0, RP), gR(sP).set(AP, sP.byteOffset + fP + 4), !0
+     }
+ ... (155 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/343.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/343.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392)

#### 1. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L181-L196` → after: `L349-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L349-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/343.js#L349-L1121) · [Before (L181-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/343.js#L181-L196)

```diff
-     const Yb = 5e3;
-     let Vb = null;
- 
-     function Hb(bb) {
-       Vb = {
-         key: bb,
-         atMs: performance.now()
-       }
-     }
- 
-     function Sb() {
-       return Vb && performance.now() - Vb.atMs < Yb ? Vb.key : null
-     }
- 
-     function rb() {
-       Vb = null
+     var AP = RP(45149);
+     const fP = new TextDecoder("utf-8", {
+       ignoreBOM: !0
+     });
+     class sP {
+       constructor(PP) {
+         this.buf = PP, this.at = 0, this.view = null
+       }
+       bool() {
+         return 0 !== this.u8()
+       }
+       long() {
+         let PP = this.u8(),
+           JP = 127 & PP,
+           RP = 128;
+         for (; 128 & PP;) {
+ ... (757 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/344.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/344.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14)

#### 1. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/344.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/344.js#L4)

```diff
-   45034: (bb, Lb, Qb) => {
+   45283: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L7-L8` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/344.js#L39) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/344.js#L7-L8)

```diff
-       f: () => Sb,
-       g: () => Vb
+       d: () => lP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L10` → after: `L41-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/344.js#L41-L45) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/344.js#L10)

```diff
-     var Yb = Qb(39705);
+     var AP = RP(6854),
+       fP = RP(3827),
+       sP = RP(6872);
+     let SP = !1,
+       GP = !1;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L13-L47` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/344.js#L48-L52) · [Before (L13-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/344.js#L13-L47)

```diff
-       const Lb = new Map;
-       for (const Yb of bb) {
-         var Qb;
-         if (Yb) Lb.set(Yb.currency, (null !== (Qb = Lb.get(Yb.currency)) && void 0 !== Qb ? Qb : 0) + Yb.amount)
-       }
-       return [...Lb].map((bb => {
-         let [Lb, Qb] = bb;
-         return {
-           currency: Lb,
-           amount: Qb
-         }
-       }))
-     }
- 
-     function Hb(bb) {
-       let Lb = 0;
- ... (19 more removed lines; see GitHub link above)
+       SP = !0;
+       try {
+         PP()
+       } finally {
+         SP = !1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L52-L592` → after: `L57-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L57-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/344.js#L57-L70) · [Before (L52-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/344.js#L52-L592)

```diff
-       const Qb = [bb.newLevel, Lb.newLevel].filter((bb => null !== bb));
-       return {
-         keys: [...bb.keys, ...Lb.keys],
-         xp: bb.xp + Lb.xp,
-         rewards: Vb([...bb.rewards, ...Lb.rewards]),
-         newLevel: 0 === Qb.length ? null : Math.max(...Qb)
-       }
-     }
-   },
-   45042: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Gb
-     });
-     var Yb = Qb(39660),
-       Vb = Qb(39650),
-       Hb = Qb(39652),
- ... (525 more removed lines; see GitHub link above)
+       if (SP) return !1;
+       switch (PP) {
+         case AP.N.MouseDown:
+         case AP.N.MouseUp:
+         case AP.N.TouchStart:
+         case AP.N.TouchEnd:
+         case AP.N.TouchCancel:
+         case AP.N.TouchButton:
+           return !0;
+         case AP.N.KeyDown:
+         case AP.N.KeyUp:
+           return 0 === (JP & fP.e.Repeat) && !(0, sP.c)(document.activeElement);
+         default:
+           return !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L597-L599` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/344.js#L75-L77) · [Before (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/344.js#L597-L599)

```diff
-       const Lb = (0, Yb.j)();
-       for (const Qb in bb) Lb[Qb] = bb[Qb];
-       return Lb
+       GP || (GP = !0, queueMicrotask((() => {
+         GP = !1, PP()
+       })))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L638-L672` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/344.js#L80) · [Before (L638-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/344.js#L638-L672)

```diff
-   45054: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Ab,
-       f: () => fb,
-       g: () => mb
-     });
-     var Yb = Qb(39667),
-       Vb = Qb(4e3),
-       Hb = Qb(39660),
-       Sb = Qb(39650);
- 
-     function rb(bb) {
-       return (0, Vb.f)() || Yb.g.includes(bb)
-     }
- 
-     function fb(bb, Lb) {
- ... (19 more removed lines; see GitHub link above)
+   45365: (PP, JP, RP) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L676-L680` → after: `L84-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L84-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/344.js#L84-L92) · [Before (L676-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/344.js#L676-L680)

```diff
-     var Yb = Qb(134),
-       Vb = Qb(45054),
-       Hb = Qb(39660),
-       Sb = Qb(39652),
-       rb = Qb(39650);
+     const AP = 2e3
+   },
+   45374: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP,
+       h: () => sP,
+       k: () => fP
+     });
+     let AP = null;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L683` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/344.js#L95) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/344.js#L683)

```diff
-       return (0, rb.ab)(bb, Number.POSITIVE_INFINITY)
+       AP = PP
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L687` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/344.js#L99) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/344.js#L687)

```diff
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fb(bb)).reduce(((Lb, Qb) => Lb + (0, rb._)(bb.achievements[Qb])), 0)
+       AP === PP && (AP = null)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L690-L694` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/344.js#L102-L104) · [Before (L690-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/344.js#L690-L694)

```diff
-     function Ab(bb, Lb, Qb) {
-       return fb(bb).filter((Yb => {
-         const Vb = bb.achievements[Yb].progress;
-         return (null === Vb || void 0 === Vb ? void 0 : Vb.counter) === Lb && Vb.target > Qb
-       }))
+     function SP() {
+       var PP;
+       null === (PP = AP) || void 0 === PP || PP()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L698-L789` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/344.js#L123) · [Before (L698-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/344.js#L698-L789)

```diff
-       const Lb = Lb => (0, Vb.f)(bb.scope, Lb),
-         Qb = Lb => (0, Vb.f)(bb.scope, Lb, "counter");
-       return Object.keys(bb.achievements).every(Lb) && Object.keys(bb.counters).every(Qb) ? bb : {
-         ...bb,
-         achievements: (0, Yb.l)(bb.achievements, Lb),
-         counters: (0, Yb.l)(bb.counters, Qb)
-       }
-     }
-     class wb {
-       constructor(bb, Lb) {
-         this.shown = void 0, this.scopes = void 0, this.isScopeShown = bb => (0, Hb.j)(bb) || null !== this.shown.getAchievementSet(bb), this.isKeyShown = bb => {
-           var Lb;
-           const Qb = null === (Lb = (0, Hb.n)(bb)) || void 0 === Lb ? void 0 : Lb.scope;
-           return void 0 !== Qb && ((0, Hb.j)(Qb) || null !== this.shown.getDefinition(bb))
-         }, this.isCounterShown = bb => {
-           const Lb = (0, Hb.n)(bb);
- ... (76 more removed lines; see GitHub link above)
+       return "__private_" + AP++ + "_" + PP
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/345.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/345.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L4-L6)

```diff
-   45068: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => xL
+   45430: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       AchievementsMenuBody: () => aP,
+       AchievementsTabLabel: () => HP,
+       AchievementsTabShown: () => TP,
+       default: () => nP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L8-L18` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L11-L27) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L8-L18)

```diff
-     var Yb = Qb(73),
-       Vb = Qb(1385),
-       Hb = Qb.n(Vb),
-       Sb = Qb(39673),
-       rb = Qb(1477),
-       fb = Qb(1729),
-       mb = Qb(6157),
-       Ab = Qb(45074),
-       Fb = Qb(39645),
-       wb = Qb(39669),
-       Xb = Qb(1569);
+     RP(39906);
+     var AP = RP(71),
+       fP = RP(445),
+       sP = RP(16),
+       SP = RP(1442),
+       GP = RP(1826),
+       lP = RP(45433),
+       wP = RP(45476),
+       IP = RP(45480),
+       gP = RP(45495),
+       jP = RP(45547),
+       vP = RP(45510),
+       yP = RP(45553),
+       zP = RP(39941),
+       pP = RP(45563),
+       xP = RP(1536);
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L20-L100` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L29-L30) · [Before (L20-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L20-L100)

```diff
-     function Gb(bb) {
-       let {
-         badge: Lb,
-         rarities: Qb,
-         picked: Yb,
-         onPick: Vb,
-         dragProps: Sb,
-         endsIn: fb = null,
-         caption: mb = null
-       } = bb;
-       const {
-         t: Gb,
-         selectedLanguage: Tb
-       } = (0, rb.F)(), {
-         face: kb
-       } = Lb, ib = Lb.tiers.length > 1, ab = Qb.get(kb.key), lb = (0, Ab.g)(Lb), Nb = null !== lb, sb = [(0, wb.B)(Gb, kb), ...ab ? [(0, wb.s)(Gb, Tb.code, ab)] : [], ...Nb ? [Gb("achievements:toClaimTag")] : [], ...fb ? [(0, wb.p)(Gb, Tb.code, fb)] : [], ...null !== mb ? [mb] :  … [truncated]
- ... (65 more removed lines; see GitHub link above)
+     function HP() {
+       var PP, JP;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L104-L141` → after: `L34-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L34-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L34-L44) · [Before (L104-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L104-L141)

```diff
-       } = (0, rb.F)(), {
-         userContext: Ab
-       } = (0, gb.e)(), [Fb, wb] = (0, Yb.useState)(null), [Gb, Tb] = (0, Yb.useState)(null), kb = (0, Yb.useRef)(!0);
-       (0, Yb.useEffect)((() => (kb.current = !0, () => {
-         kb.current = !1
-       })), []);
-       const ib = function(bb, Lb, Qb) {
-         const Yb = (0, Nb.b)(bb.achHeld, Lb);
-         if (!Yb) return null;
-         const Vb = Yb.achNamed.map((Lb => bb.achFriends[Lb]));
-         null !== Yb.achWith && (Vb.push(bb.achFriends[Yb.achWith]), Vb.sort(((bb, Lb) => bb.achName.localeCompare(Lb.achName))));
-         const Hb = bb => xb(bb, Qb),
-           Sb = Vb.some(Hb),
-           rb = Sb ? Yb.achCount - 1 : Yb.achCount;
-         return 0 === rb ? null : {
-           count: rb,
- ... (22 more removed lines; see GitHub link above)
+       } = (0, SP.A)(), {
+         claimable: fP
+       } = (0, wP.d)(), GP = (0, wP.g)(), {
+         openEverythingMenuName: lP
+       } = (0, sP.q)(["openEverythingMenuName"]), IP = (0, zP.f)(GP || null === lP ? null : yP.e), gP = (0, yP.h)("loaded" === IP.status ? IP.response : null, null), jP = GP ? fP.length : null !== (PP = null === (JP = gP.snapshot) || void 0 === JP ? void 0 : JP.claimable.length) & … [truncated]
+       return (0, xP.jsxs)(xP.Fragment, {
+         children: [RP("achievements:tab"), jP > 0 && (0, xP.jsx)("span", {
+           className: "AchievementsTabCount",
+           role: "img",
+           "aria-label": RP("achievements:toClaim", {
+             count: jP.toLocaleString(vP)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L143-L168` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L46) · [Before (L143-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L143-L168)

```diff
-           children: [zb.map((bb => (0, Xb.jsx)(Mb, {
-             friend: bb
-           }, bb.achName))), Pb > 0 && (0, Xb.jsx)("button", {
-             type: "button",
-             className: "AchievementFriendsLineMore",
-             disabled: Gb === Qb,
-             onClick: () => {
-               if (Gb === Qb) return;
-               const bb = Qb;
-               Tb(bb), (0, eb.d)(Ab, bb).then((Lb => {
-                 kb.current && Lb && Lb.length > 0 && wb({
-                   key: bb,
-                   friends: Lb
-                 })
-               })).catch((bb => {
-                 console.error("Failed to load an achievement's friends", bb), kb.current && Jb.h.showMessage({
- ... (10 more removed lines; see GitHub link above)
+           children: jP > LP ? `${LP.toLocaleString(vP)}+` : jP.toLocaleString(vP)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L172-L216` → after: `L50-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L50-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L50-L57) · [Before (L172-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L172-L216)

```diff
- 
-     function pb(bb, Lb, Qb, Yb) {
-       return Yb ? Qb ? bb("achievements:otherFriendsHaveOne") : bb("achievements:otherFriendsHaveMany", {
-         count: Lb
-       }) : Qb ? bb("achievements:friendsHaveOne") : bb("achievements:friendsHaveMany", {
-         count: Lb
-       })
-     }
- 
-     function Mb(bb) {
-       let {
-         friend: Lb
-       } = bb;
-       const Qb = (0, Yb.useRef)(null);
-       return (0, Yb.useEffect)((() => () => {
-         Pb.b.release(Qb)
- ... (29 more removed lines; see GitHub link above)
+     const ZP = {
+       claim: async PP => {
+         if (!lP.achievementClientState.claim(PP)) throw new Error("The claim request wasn't sent");
+         (0, zP.d)()
+       },
+       claimAll: async () => {
+         if (!lP.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
+         (0, zP.d)()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L218-L358` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L59) · [Before (L218-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L218-L358)

```diff
-     }
-     var jb = Qb(45099),
-       Ib = Qb(45107),
-       Eb = Qb(45109),
-       Ob = Qb(45114);
- 
-     function Bb(bb) {
-       let {
-         badge: Lb,
-         snapshot: Qb,
-         context: Vb,
-         shownKey: Sb,
-         onShowTier: Gb,
-         onClose: kb,
-         nowMs: lb
-       } = bb;
- ... (125 more removed lines; see GitHub link above)
+     };
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L360-L431` → after: `L61-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L61-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L61-L81) · [Before (L360-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L360-L431)

```diff
-     function tb(bb) {
-       let {
-         view: Lb,
-         next: Qb,
-         onPick: Yb
-       } = bb;
-       const {
-         t: Vb,
-         selectedLanguage: Sb
-       } = (0, rb.F)(), fb = null === Lb.unlockedAt, mb = fb ? (0, wb.M)(Vb, Sb.code, Lb.xp) : Lb.undated ? Vb("achievements:earned") : (0, wb.d)(Sb.code, Lb.unlockedAt);
-       return (0, Xb.jsxs)("button", {
-         type: "button",
-         className: Hb()("AchievementCabinetTier", (0, ab.h)(Lb.difficulty), {
-           Locked: fb,
-           Next: Qb
-         }),
- ... (56 more removed lines; see GitHub link above)
+     function nP() {
+       const PP = (0, wP.d)(),
+         JP = (0, wP.g)(),
+         RP = (0, vP.h)(),
+         [fP] = (0, AP.useState)(pP.e);
+       (0, AP.useEffect)((() => {
+         (0, GP.reportAnalyticsClick)({
+           id: "achievements.open_menu"
+         }), (0, pP.d)()
+       }), []);
+       const sP = (0, zP.f)(JP ? null : yP.e),
+         SP = (0, yP.h)("loaded" === sP.status ? sP.response : null, yP.d);
+       return JP || null !== SP.snapshot ? (0, xP.jsx)(aP, {
+         snapshot: JP ? PP : SP.snapshot,
+         canChange: JP,
+         saveShowcase: JP ? hP : SP.saveShowcase,
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L437-L439` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L87) · [Before (L437-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L437-L439)

```diff
-         badge: Lb,
-         snapshot: Qb,
-         save: Vb
+         failed: JP
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L443-L488` → after: `L91-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L91-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L91-L101) · [Before (L443-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L443-L488)

```diff
-       } = (0, rb.F)(), [mb, Fb] = (0, Yb.useState)(!1), wb = (0, Ib.d)(), [Gb, ib] = (0, Yb.useState)(null), ab = bb => (0, Ab.d)(Lb, bb), lb = Qb.showcase.some(ab), Nb = !lb && Qb.showcase.length >= Sb.f;
-       return (0, Xb.jsxs)(Xb.Fragment, {
-         children: [(0, Xb.jsx)(kb.d, {
-           tooltipInner: Hb("achievements:showcaseFull"),
-           hideTooltip: !Nb,
-           children: (0, Xb.jsxs)(Tb.ab, {
-             className: "AchievementCabinetDetailAction",
-             active: lb,
-             disabled: Nb || mb || wb,
-             onClick: () => {
-               const bb = Lb.face.key;
-               Fb(!0), ib(null), Vb(lb ? Qb.showcase.filter((bb => !ab(bb))) : [...Qb.showcase, bb]).catch((Lb => {
-                 console.warn("Couldn't save the achievement showcase", Lb), ib(bb)
-               })).finally((() => {
-                 Fb(!1)
-               }))
- ... (30 more removed lines; see GitHub link above)
+       } = (0, SP.A)();
+       return (0, xP.jsx)("div", {
+         className: "AchievementsMenu",
+         children: (0, xP.jsx)("div", {
+           className: "AchievementsMenuInner",
+           children: (0, xP.jsx)("div", {
+             className: "AchievementsMenuHeader",
+             children: JP && (0, xP.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: RP("achievements:loadFailed")
+             })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L591-L592` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L109) · [Before (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L591-L592)

```diff
-         direction: Lb,
-         onClick: Qb
+         children: JP
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L595-L606` → after: `L112-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L112-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L112-L118) · [Before (L595-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L595-L606)

```diff
-         t: Yb
-       } = (0, rb.F)();
-       return (0, Xb.jsx)("button", {
-         type: "button",
-         className: Hb()("AchievementSetPickerArrow", Lb < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
-         "aria-label": Yb(Lb < 0 ? "achievements:setsBack" : "achievements:setsMore"),
-         "data-pad-ignore": !0,
-         onClick: bb => {
-           Qb(Lb, bb.currentTarget)
-         },
-         children: (0, Xb.jsx)(fb.b, {
-           name: Lb < 0 ? "caret-left" : "caret-right"
+         hidden: RP
+       } = (0, wP.d)(), {
+         openEverythingMenuName: SP
+       } = (0, sP.q)(["openEverythingMenuName"]), GP = !0 === RP && SP === fP.B;
+       return (0, AP.useEffect)((() => {
+         GP && sP.e.set({
+           openEverythingMenuName: fP.r.SETTINGS
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L610-L1117` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L124-L125) · [Before (L610-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L610-L1117)

```diff
- 
-     function Zb(bb) {
-       let {
-         name: Lb,
-         count: Qb,
-         toClaim: Yb = 0,
-         mastered: Vb,
-         onClick: Sb
-       } = bb;
-       const {
-         t: fb,
-         selectedLanguage: mb
-       } = (0, rb.F)(), Ab = fb("achievements:toClaim", {
-         count: Yb.toLocaleString(mb.code)
-       });
-       return (0, Xb.jsxs)("div", {
- ... (492 more removed lines; see GitHub link above)
+     async function hP(PP) {
+       if (!lP.achievementClientState.setShowcase(PP)) throw new Error("The showcase request wasn't sent")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L1123` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L131-L134) · [Before (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L1123)

```diff
-         context: Qb,
+         canChange: RP,
+         saveShowcase: AP = (RP ? hP : null),
+         claims: fP = (RP ? ZP : null),
+         friends: sP,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L1127-L1281` → after: `L138-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L138-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L138-L148) · [Before (L1127-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L1127-L1281)

```diff
-         t: Tb,
-         selectedLanguage: kb
-       } = (0, rb.F)(), [ib, ab] = (0, Yb.useState)(null), lb = (0, Yb.useRef)(new Map), Nb = (0, Yb.useRef)(null), sb = (0, Yb.useRef)(null), xb = (0, Yb.useRef)(null), zb = (0, Yb.useRef)(null), Pb = (0, Yb.useRef)(null), gb = (0, jb.p)(Lb.shown.sets), Jb = (0, Yb.useMemo)((() = … [truncated]
-         const [Qb, Vb] = (0, Yb.useState)(null), Hb = Lb && !1 !== Qb, {
-           cabinet: Sb,
-           column: rb,
-           showcase: fb,
-           shelves: mb
-         } = bb;
-         (0, Yb.useLayoutEffect)((() => {
-           const bb = Sb.current,
-             Lb = rb.current,
-             Qb = fb.current;
-           if (null === bb || null === Lb || null === Qb) return;
-           const Yb = () => {
-             const Yb = window.matchMedia(aL).matches ? bb.clientHeight * lL : 0;
- ... (139 more removed lines; see GitHub link above)
+         t: lP
+       } = (0, SP.A)(), vP = {
+         claims: fP,
+         saveShowcase: AP,
+         rarities: (0, wP.c)(),
+         friends: sP
+       };
+       return (0, xP.jsx)("div", {
+         className: "AchievementsMenu",
+         children: (0, xP.jsxs)("div", {
+           className: "AchievementsMenuInner",
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L1283-L1350` → after: `L150-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L150-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L150-L164) · [Before (L1283-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L1283-L1350)

```diff
-             ...hb.off(),
-             ref: xb,
-             className: "AchievementCabinetShelvesColumn",
-             children: [pb && QL, (0, Xb.jsxs)("div", {
-               ref: sb,
-               className: Hb()("AchievementCabinetShelves", {
-                 MoreBelow: ob
-               }),
-               children: [!pb && QL, tb.map((bb => {
-                 let {
-                   set: Yb,
-                   badges: Vb,
-                   mastered: Hb,
-                   retiresAtMs: Sb
-                 } = bb;
-                 const rb = (0, yb.n)(Lb, Yb.scope),
- ... (52 more removed lines; see GitHub link above)
+             className: "AchievementsMenuHeader",
+             children: [(0, xP.jsx)(jP.d, {
+               level: JP.level,
+               wide: !0
+             }), fP && (0, xP.jsx)(gP.e, {
+               snapshot: JP,
+               claims: fP,
+               className: "AchievementsMenuClaimAll",
+               failedClassName: "AchievementsMenuNotice"
+             }), !JP.hasRecord && (0, xP.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: lP("achievements:noRecordYet")
+             }), !RP && 0 === JP.claimable.length && JP.unclaimed.length > 0 && (0, xP.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: lP("achievements:readOnly")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L1352-L1353` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L166) · [Before (L1352-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L1352-L1353)

```diff
-           }), bL && (0, Xb.jsx)(Bb, {
-             badge: bL,
+           }), (0, xP.jsx)(IP.b, {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L1356-L1427` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L169-L170) · [Before (L1356-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L1356-L1427)

```diff
-             shownKey: (null === Wb || void 0 === Wb ? void 0 : Wb.badgeKey) === bL.key ? Wb.tierKey : null,
-             onShowTier: bb => {
-               Ub({
-                 badgeKey: bL.key,
-                 tierKey: bb
-               })
-             },
-             onClose: () => {
-               nb(!1)
-             },
-             nowMs: gb
-           }, bL.key)]
-         })]
-       })
-     }
-   },
- ... (56 more removed lines; see GitHub link above)
+             openOnKey: GP
+           })]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L1464` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L175) · [Before (L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L1464)

```diff
-   45116: (bb, Lb, Qb) => {
+   45563: (PP, JP, RP) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L1467-L1588` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/345.js#L179) · [Before (L1467-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/345.js#L1467-L1588)

```diff
-       g: () => Fb
-     });
-     Qb(45118);
-     var Yb = Qb(1385),
-       Vb = Qb.n(Yb),
-       Hb = Qb(1477),
-       Sb = Qb(39645),
-       rb = Qb(45109),
-       fb = Qb(39669),
-       mb = Qb(45126),
-       Ab = Qb(1569);
- 
-     function Fb() {
-       const {
-         t: bb
-       } = (0, Hb.F)();
- ... (106 more removed lines; see GitHub link above)
+       f: () => sP
```
