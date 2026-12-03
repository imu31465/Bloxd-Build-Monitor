# Changed — Bundle Modifications Report (Part 021 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `21 / 87` (**304** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (370 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 14. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L318-L335` → after: `L609-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L609-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L609-L637) · [Before (L318-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L318-L335)

```diff
-       intersectsAxis(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         switch (UU) {
-           case "y": {
-             const UU = (this.origin.y - oU) / this.direction.y;
-             return UU > 0 ? null : new RU.q(this.origin.x + this.direction.x * -UU, oU, this.origin.z + this.direction.z * -UU)
-           }
-           case "x": {
-             const UU = (this.origin.x - oU) / this.direction.x;
-             return UU > 0 ? null : new RU.q(oU, this.origin.y + this.direction.y * -UU, this.origin.z + this.direction.z * -UU)
-           }
-           case "z": {
-             const UU = (this.origin.z - oU) / this.direction.z;
-             return UU > 0 ? null : new RU.q(this.origin.x + this.direction.x * -UU, this.origin.y + this.direction.y * -UU, oU)
-           }
-           default:
- ... (2 more removed lines; see GitHub link above)
+     }
+     const xU = {
+       tier: "coreTierName",
+       stage: "coreStageName",
+       atomic: "coreAtomicName"
+     };
+ 
+     function LU(UU, uU) {
+       return oU(UU) > 0 && uU < gU
+     }
+ 
+     function eU(UU) {
+       const uU = oU(UU);
+       if (uU > 0) return {
+         kind: "atomic",
+         n: uU,
+ ... (13 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L337-L342` → after: `L639-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L639-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L639-L688) · [Before (L337-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L337-L342)

```diff
-       ynU(UU, oU, yU) {
-         let qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           DU = arguments.length > 4 ? arguments[4] : void 0,
-           VU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         const kU = RU.l.Matrix[0];
-         return UU.getWorldMatrix().invertToRef(kU), this._tmpRay ? TU.TransformToRef(this, kU, this._tmpRay) : this._tmpRay = TU.Transform(this, kU), UU.intersects(this._tmpRay, oU, yU, qU, DU, VU)
+     }
+ 
+     function bU(UU) {
+       return aU[Math.max(1, Math.min(UU, aU.length)) - 1]
+     }
+ 
+     function qU(UU, uU) {
+       return UU < uU ? function(UU) {
+         var uU;
+         return null !== (uU = aU[UU]) && void 0 !== uU ? uU : null
+       }(UU) : null
+     }
+     const CU = "baf2CoreRequest";
+ 
+     function vU(UU) {
+       var uU;
+ ... (34 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L344-L419` → after: `L690-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L690-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L690-L730) · [Before (L344-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L344-L419)

```diff
-       intersectsMeshes(UU, oU, yU) {
-         yU ? yU.length = 0 : yU = [];
-         for (let qU = 0; qU < UU.length; qU++) {
-           const RU = this.ynU(UU[qU], oU);
-           RU.hit && yU.push(RU)
-         }
-         return yU.sort(this._comparePickingInfo), yU
-       }
-       _comparePickingInfo(UU, oU) {
-         return UU.distance < oU.distance ? -1 : UU.distance > oU.distance ? 1 : 0
-       }
-       intersectionSegment(UU, oU, yU) {
-         const qU = this.origin,
-           DU = RU.l.cp[0],
-           VU = RU.l.cp[1],
-           kU = RU.l.cp[2],
- ... (60 more removed lines; see GitHub link above)
+     }
+     const ZU = 2,
+       jU = 4,
+       QU = 8,
+       rU = 16,
+       IU = 32,
+       kU = 64,
+       BU = 128,
+       MU = 256,
+       XU = 512;
+     var RU = FU(384);
+     const fU = "Mob Farm",
+       lU = {
+         Pig: 1,
+         Cow: 1,
+         Sheep: 1,
+ ... (25 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L421-L430` → after: `L732-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L732-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L732-L734) · [Before (L421-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L421-L430)

```diff
-       unprojectRayToRef(UU, oU, yU, qU, DU, VU, kU) {
-         const ZU = RU.l.Matrix[0];
-         DU.multiplyToRef(VU, ZU), ZU.multiplyToRef(kU, ZU), ZU.invert();
-         const nU = MU.c.LastCreatedEngine,
-           TU = RU.l.cp[0];
-         TU.x = UU / yU * 2 - 1, TU.y = -(oU / qU * 2 - 1), TU.z = nU?.tVU ? 1 : nU?.isNDCHalfZRange ? 0 : -1;
-         const hU = RU.l.cp[1].KqU(TU.x, TU.y, 1 - 1e-8),
-           PU = RU.l.cp[2],
-           pU = RU.l.cp[3];
-         RU.q.TransformCoordinatesToRef(TU, ZU, PU), RU.q.TransformCoordinatesToRef(hU, ZU, pU), this.origin.Av(PU), pU.subtractToRef(PU, this.direction), this.direction.normalize()
+       if (UU.endsWith(mU)) {
+         const uU = UU.slice(0, -14);
+         return void 0 !== lU[uU] ? uU : null
```

#### 18. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L434-L437` → after: `L739-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L739-L740) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L434-L437)

```diff
-     function hU(UU, oU, yU, qU, RU) {
-       let DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       const VU = TU.Zero();
-       return PU(UU, oU, yU, qU, VU, RU, DU), VU
+     function VU(UU) {
+       return !0 === UU.mobFarm
```

#### 19. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L440-L454` → after: `L743-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L743-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L743-L744) · [Before (L440-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L440-L454)

```diff
-     function PU(UU, oU, yU, qU, DU, VU) {
-       let kU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         MU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       const ZU = UU.Ep();
-       if (!VU && !(VU = UU.activeCamera) && !(VU = UU.cameraToUseForPointers)) return UU;
-       const nU = VU.viewport,
-         TU = ZU.getRenderHeight(),
-         {
-           x: hU,
-           y: PU,
-           width: pU,
-           height: mU
-         } = nU.toGlobal(ZU.getRenderWidth(), TU),
-         CU = 1 / ZU.getHardwareScalingLevel();
-       return oU = oU * CU - hU, yU = yU * CU - (TU - PU - mU), DU.update(oU, yU, pU, mU, qU || RU.e.IdentityReadOnly, kU ? RU.e.IdentityReadOnly : VU.getViewMatrix(), VU.getProjectionMatrix(), MU), UU
+     function DU(UU, uU) {
+       return TU[lU[uU]] * UU.opMs / 1e3
```

#### 20. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L457-L459` → after: `L750-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L750-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L750-L752) · [Before (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L457-L459)

```diff
-     function pU(UU, oU, yU, qU) {
-       const RU = TU.Zero();
-       return mU(UU, oU, yU, RU, qU), RU
+     function tu(UU) {
+       const uU = aU.findIndex((uU => uU.unlocks.includes(UU)));
+       return uU < 0 ? 1 : uU + 1
```

#### 21. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L462-L476` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L755-L756) · [Before (L462-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L462-L476)

```diff
-     function mU(UU, oU, yU, qU, DU) {
-       if (!kU.d) return UU;
-       const VU = UU.Ep();
-       if (!DU && !(DU = UU.activeCamera) && !(DU = UU.cameraToUseForPointers)) throw new Error("Active camera not set");
-       const MU = DU.viewport,
-         ZU = VU.getRenderHeight(),
-         {
-           x: nU,
-           y: TU,
-           width: hU,
-           height: PU
-         } = MU.toGlobal(VU.getRenderWidth(), ZU),
-         pU = RU.e.Identity(),
-         mU = 1 / VU.getHardwareScalingLevel();
-       return oU = oU * mU - nU, yU = yU * mU - (ZU - TU - PU), qU.update(oU, yU, hU, PU, pU, pU, DU.getProjectionMatrix()), UU
+     function au(UU) {
+       return Math.floor(UU).toLocaleString("en-US")
```

#### 22. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L479-L480` → after: `L761-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L761-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L761-L763) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L479-L480)

```diff
-     function CU(UU, oU, yU, qU, RU, DU, VU, kU) {
-       return wU(UU, yU, qU, oU(qU, yU.enableDistantPicking), RU, DU, VU, kU)
+     function nu(UU, uU) {
+       const FU = "number" === typeof UU ? UU : "one" === UU ? 1 : "stack" === UU ? 99 : uU;
+       return Math.min(uU, FU)
```

#### 23. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L483-L485` → after: `L767-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L767-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L767-L768) · [Before (L483-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L483-L485)

```diff
-     function wU(UU, oU, yU, qU, RU, DU, VU, kU) {
-       const MU = oU.intersects(qU, RU, VU, DU, yU, kU);
-       return MU && MU.hit ? !RU && null != UU && MU.distance >= UU.distance ? null : MU : null
+     function du(UU) {
+       return [0, 1, 2, 3].map((uU => 0 !== (UU & 1 << uU)))
```

#### 24. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L488-L489` → after: `L771-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L771-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L771-L782) · [Before (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L488-L489)

```diff
-     function KU(UU, oU) {
-       return "InstancedLinesMesh" === UU || "LinesMesh" === UU ? oU.intersectionThreshold : 0
+     function Au(UU) {
+       const uU = [];
+       for (let FU = 8; FU + 2 < UU.length; FU += 3) uU.push([UU[FU], UU[FU + 1], UU[FU + 2]]);
+       return {
+         focus: [UU[0], UU[1], UU[2]],
+         lasers: du(UU[3]),
+         open: du(UU[4]),
+         live: du(UU[5]),
+         on: 1 === UU[6],
+         state: Nu[UU[7]],
+         blockers: uU
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L500-L501` → after: `L816-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L816-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L816-L819) · [Before (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L500-L501)

```diff
-         rawBoundingInfo: yU,
-         intersectionThreshold: yU ? KU(oU, UU) : 0
+         input: xu,
+         inputAmount: 1,
+         output: UU,
+         outputAmount: 1
```

#### 26. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L505-L507` → after: `L1053-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1053-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L1053-L1055) · [Before (L505-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L505-L507)

```diff
-     function eU(UU, oU, yU, qU, RU) {
-       const DU = UU(yU, oU.enableDistantPicking);
-       return DU.intersectsSphere(qU.LZU, RU) && DU.intersectsBox(qU.boundingBox, RU) ? DU : null
+     function Ju(UU) {
+       var uU, FU;
+       return null !== (uU = null !== (FU = UU.fuelSlot) && void 0 !== FU ? FU : UU.couplerSlot) && void 0 !== uU ? uU : null
```

#### 27. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L510-L548` → after: `L1058-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1058-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L1058-L1080) · [Before (L510-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L510-L548)

```diff
-     function lU(UU, oU, yU, qU, DU, VU) {
-       let MU = null;
-       const ZU = !!(UU.activeCameras && UU.activeCameras.length > 1 && UU.cameraToUseForPointers !== UU.activeCamera),
-         TU = UU.cameraToUseForPointers || UU.activeCamera,
-         hU = nU.internalPickerForMesh || CU,
-         PU = hU === CU;
-       for (let kU = 0; kU < UU.meshes.length; kU++) {
-         const nU = UU.meshes[kU];
-         if (yU) {
-           if (!yU(nU, -1)) continue
-         } else if (!nU.isEnabled() || !nU.isVisible || !nU.ZC) continue;
-         const pU = ZU && nU.isWorldMatrixCameraDependent(),
-           mU = nU.computeWorldMatrix(pU, TU);
-         if (nU.hasThinInstances && nU.cRU) {
-           const UU = hU(MU, oU, nU, mU, !0, !0, VU);
-           if (UU) {
- ... (23 more removed lines; see GitHub link above)
+     function Su(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       if (!UU.couplable) throw new Error(`${UU.kind} takes no Power Coupler`);
+       let FU = zu.get(UU);
+       FU || (FU = [], zu.set(UU, FU));
+       let tU = FU[uU];
+       if (!tU) {
+         var aU;
+         const {
+           divisor: gU,
+           powerPerS: pU
+         } = cu[uU - 1], nU = UU.opMs / gU, NU = void 0 !== UU.fluidMade || void 0 !== UU.cryoMade ? UU.powerPerOp : pU * nU / 1e3;
+         tU = {
+           ...UU,
+           fuelSlot: null,
+           couplerSlot: null !== (aU = Ju(UU)) && void 0 !== aU ? aU : void 0,
+ ... (7 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L550` → after: `L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L1082) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L550)

```diff
-       return MU || new kU.d
+       return tU
```

#### 29. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L553-L585` → after: `L1087-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1087-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L1087-L1108) · [Before (L553-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L553-L585)

```diff
-     function sU(UU, oU, yU, qU) {
-       if (!kU.d) return null;
-       const DU = [],
-         VU = !!(UU.activeCameras && UU.activeCameras.length > 1 && UU.cameraToUseForPointers !== UU.activeCamera),
-         MU = UU.cameraToUseForPointers || UU.activeCamera,
-         ZU = nU.internalPickerForMesh || CU,
-         TU = ZU === CU;
-       for (let kU = 0; kU < UU.meshes.length; kU++) {
-         const nU = UU.meshes[kU];
-         if (yU) {
-           if (!yU(nU, -1)) continue
-         } else if (!nU.isEnabled() || !nU.isVisible || !nU.ZC) continue;
-         const hU = VU && nU.isWorldMatrixCameraDependent(),
-           PU = nU.computeWorldMatrix(hU, MU);
-         if (nU.hasThinInstances && nU.cRU) {
-           if (ZU(null, oU, nU, PU, !0, !0, qU)) {
- ... (17 more removed lines; see GitHub link above)
+     function Qu(UU, uU) {
+       if (null === uU || (FU = uU, !Lu.includes(FU))) return UU;
+       var FU;
+       let tU = ju.get(uU);
+       return tU || (tU = {
+         ...UU,
+         recipes: [eu(uU)]
+       }, ju.set(uU, tU)), tU
+     }
+ 
+     function ru(UU) {
+       return !0 === UU.synth
+     }
+     const Iu = (UU, uU, FU, tU) => ({
+         output: UU,
+         outputAmount: uU,
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L587-L592` → after: `L1110-L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1110-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L1110-L1242) · [Before (L587-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L587-L592)

```diff
-         } else {
-           const UU = ZU(null, oU, nU, PU, !1, !1, qU);
-           UU && DU.push(UU)
-         }
-       }
-       return DU
+         }))
+       }),
+       ku = Object.fromEntries([Iu("Conveyor Belt", 4, 1, [
+         ["Iron Bar", 2]
+       ]), Iu("Motor", 1, 2, [
+         ["Iron Plate", 2],
+         ["Copper Wire", 6],
+         ["Iron Bar", 1]
+       ]), Iu("Splitter", 2, 2, [
+         ["Conveyor Belt", 2],
+         ["Iron Plate", 1]
+       ]), Iu("Logic Board", 1, 3, [
+         ["Gold Plate", 1],
+         ["Copper Wire", 6],
+         ["Glass", 1]
+       ]), Iu("Machine Hull", 1, 3, [
+ ... (117 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L595-L598` → after: `L1246-L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1246-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L1246-L1247) · [Before (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L595-L598)

```diff
-     function rU(UU, oU, yU, qU, DU, VU) {
-       if (!kU.d) return null;
-       const MU = lU(UU, (qU => (UU._tempPickingRay || (UU._tempPickingRay = TU.Zero()), PU(UU, oU, yU, qU, UU._tempPickingRay, VU || null), UU._tempPickingRay)), qU, DU, !0);
-       return MU && (MU.ray = hU(UU, oU, yU, RU.e.Identity(), VU || null)), MU
+     function Ru(UU) {
+       return new Set(UU.flatMap((UU => UU.bonus ? [UU.output, UU.bonus.item] : [UU.output])).filter((UU => !Xu.includes(UU))))
```

#### 32. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L601-L603` → after: `L1252-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L1252-L1253) · [Before (L601-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L601-L603)

```diff
-     function aU(UU, oU, yU, qU, DU, VU, kU) {
-       const MU = lU(UU, ((qU, RU) => (UU._tempPickingRay || (UU._tempPickingRay = TU.Zero()), PU(UU, oU, yU, qU, UU._tempPickingRay, VU || null, !1, RU), UU._tempPickingRay)), qU, DU, !1, kU);
-       return MU && (MU.ray = hU(UU, oU, yU, RU.e.Identity(), VU || null)), MU
+     function lu(UU) {
+       return null === UU.inputSlot && void 0 === UU.inputSlots && void 0 === UU.powerMade && void 0 === UU.fluidMade && !UU.treeCutter && void 0 === UU.table
```

#### 33. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L606-L608` → after: `L1256-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1256-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L1256-L1257) · [Before (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L606-L608)

```diff
-     function OU(UU, oU, yU, qU, DU) {
-       const VU = lU(UU, (yU => (UU._pickWithRayInverseMatrix || (UU._pickWithRayInverseMatrix = RU.e.Identity()), yU.invertToRef(UU._pickWithRayInverseMatrix), UU._cachedRayForTransform || (UU._cachedRayForTransform = TU.Zero()), TU.TransformToRef(oU, UU._pickWithRayInverseMatrix … [truncated]
-       return VU && (VU.ray = oU), VU
+     function Ou(UU) {
+       return !0 === UU.treeCutter
```

#### 34. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L611-L612` → after: `L1261-L1263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1261-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L1261-L1263) · [Before (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L611-L612)

```diff
-     function JU(UU, oU, yU, qU, RU, DU) {
-       return sU(UU, (qU => hU(UU, oU, yU, qU, RU || null)), qU, DU)
+     function Hu(UU) {
+       var uU, FU;
+       return null !== (uU = null === (FU = UU.fuels) || void 0 === FU ? void 0 : FU.some((UU => Tu.includes(UU)))) && void 0 !== uU && uU
```

#### 35. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L615-L616` → after: `L1285-L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1285-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L1285-L1287) · [Before (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L615-L616)

```diff
-     function GU(UU, oU, yU, qU) {
-       return sU(UU, (yU => (UU._pickWithRayInverseMatrix || (UU._pickWithRayInverseMatrix = RU.e.Identity()), yU.invertToRef(UU._pickWithRayInverseMatrix), UU._cachedRayForTransform || (UU._cachedRayForTransform = TU.Zero()), TU.TransformToRef(oU, UU._pickWithRayInverseMatrix, UU … [truncated]
+     function Vu(UU) {
+       var uU;
+       return null !== (uU = Object.keys(wu).find((uU => wu[uU] === UU))) && void 0 !== uU ? uU : null
```

#### 36. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L619-L627` → after: `L1290-L1291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1290-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L1290-L1291) · [Before (L619-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L619-L627)

```diff
-     function YU(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
-         qU = arguments.length > 3 ? arguments[3] : void 0,
-         DU = arguments.length > 4 ? arguments[4] : void 0;
-       qU || (qU = UU.getWorldMatrix()), oU.length = yU, DU ? oU.origin.Av(DU) : oU.origin.Av(UU.position);
-       const VU = RU.l.cp[2];
-       VU.set(0, 0, UU._scene.useRightHandedSystem ? -1 : 1);
-       const kU = RU.l.cp[3];
-       return RU.q.TransformNormalToRef(VU, qU, kU), RU.q.NormalizeToRef(kU, oU.direction), oU
+     function Du(UU) {
+       return bu.includes(UU)
```

#### 37. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L630-L684` → after: `L1294-L6072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1294-L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L1294-L6072) · [Before (L630-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L630-L684)

```diff
-     function QU(UU, oU) {
-       oU && (oU.prototype.getForwardRay = function() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
-           oU = arguments.length > 1 ? arguments[1] : void 0,
-           yU = arguments.length > 2 ? arguments[2] : void 0;
-         return YU(this, new TU(RU.q.Zero(), RU.q.Zero(), UU), UU, oU, yU)
-       }, oU.prototype.getForwardRayToRef = function(UU) {
-         return YU(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
-       }), UU && (ZU.c._IsPickingAvailable = !0, UU.prototype.createPickingRay = function(UU, oU, yU, qU) {
-         return hU(this, UU, oU, yU, qU, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
-       })
-     }
-     TU._TmpVector3 = (0, DU.c)(6, RU.q.Zero), TU._RayDistant = TU.Zero(), TU._Smallnum = 1e-8, TU._Rayl = 1e9
-   },
-   55996: (UU, oU, yU) => {
-     yU.d(oU, {
- ... (39 more removed lines; see GitHub link above)
+     function UF(UU) {
+       return !0 !== UU.nuclear || nU()
+     }
+     var uF = FU(371);
+     var FF = FU(11397),
+       tF = FU(11324),
+       aF = FU(11404),
+       gF = FU(11390);
+     const pF = "Reactor Controller",
+       nF = "Reactor Port",
+       NF = "Battery Cell",
+       dF = ["fuel", "water", "waste"],
+       AF = {
+         fuel: nF,
+         water: "Reactor Port|meta|rot1|Water",
+         waste: "Reactor Port|meta|rot1|Waste"
+ ... (4763 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L686-L738` → after: `L6074-L7128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR6074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L6074-L7128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L6074-L7128) · [Before (L686-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L686-L738)

```diff
-         let oU, yU, MU, ZU, nU, TU, hU, PU, pU = kU.e,
-           mU = [],
-           CU = [],
-           wU = [],
-           KU = [],
-           FU = [],
-           eU = [],
-           lU = [],
-           sU = [],
-           rU = [],
-           aU = [],
-           OU = [],
-           JU = [],
-           GU = [];
-         return UU = class extends pU {
-           get shadowFrustumSize() {
- ... (37 more removed lines; see GitHub link above)
+         UU && (null === (FU = uU.current) || void 0 === FU || FU.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [UU, uU])
+     }
+ 
+     function Ed(UU) {
+       const [uU, FU] = (0, tU.useState)(null);
+       return (0, tU.useEffect)((() => {
+         const uU = document.querySelector(".UiRequests"),
+           tU = UU.current;
+         if (!uU || !tU || "undefined" === typeof ResizeObserver) return;
+         const aU = () => {
+           const UU = uU.getBoundingClientRect(),
+             aU = tU.getBoundingClientRect(),
+             gU = tU.parentElement,
+ ... (1039 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L740-L741` → after: `L7130-L8409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR7130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L7130-L8409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L7130-L8409) · [Before (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L740-L741)

```diff
-           getClassName() {
-             return "DirectionalLight"
+           return null !== (aU = gU) && void 0 !== aU ? aU : UU
+         }(uU, UU, Date.now(), va.d)))
+       };
+       (0, tU.useEffect)((() => {
+         gU()
+       }), [uU]), (0, tU.useEffect)((() => {
+         if (0 === FU.size) return;
+         const UU = Math.min(...[...FU.values()].map((UU => UU.atMs))),
+           uU = setTimeout(gU, Math.max(0, UU + va.d - Date.now()) + 1);
+         return () => {
+           clearTimeout(uU)
+         }
+       }), [FU, uU]);
+       return [FU, (uU, FU) => {
+         aU((tU => {
+           const aU = new Map(tU);
+ ... (1264 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L743-L744` → after: `L8411-L8882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR8411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L8411-L8882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L8411-L8882) · [Before (L743-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L743-L744)

```diff
-           getTypeID() {
-             return VU.c.LIGHTTYPEID_DIRECTIONALLIGHT
+         }(uU, aU),
+         PU = () => {
+           var UU;
+           bU(null), null === (UU = qU.current) || void 0 === UU || UU.focus()
+         };
+       return (0, pg.jsxs)("div", {
+         ref: qU,
+         tabIndex: -1,
+         className: "Baf2IslandForm Baf2IslandPeople",
+         ...Gd(null === iU ? NU : PU),
+         children: [vU && (0, pg.jsxs)(pg.Fragment, {
+           children: [(0, pg.jsx)("p", {
+             className: "Baf2IslandFormTitle",
+             children: AU(`${DA}islandsPlayersTitle`, {
+               count: String(vU.baf2CoopMembers.length),
+               max: String(vU.baf2CoopMax)
+ ... (456 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L746-L747` → after: `L8884-L9130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR8884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L8884-L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L8884-L9130) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L746-L747)

```diff
-           _setDefaultShadowProjectionMatrix(UU, oU, yU) {
-             this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(UU) : this._setDefaultAutoExtendShadowProjectionMatrix(UU, oU, yU)
+         }(uU, FU, aU, gU, 10),
+         eU = uU.baf2InviteIsland,
+         bU = uU.baf2InvitePlayers,
+         qU = () => {
+           var UU;
+           KU(!1), null === (UU = xU.current) || void 0 === UU || UU.focus()
+         },
+         CU = pU > 0 && null === LU.note ? oU(`${oo}islandsJoinIn`, {
+           time: ag(oU, pU)
+         }) : oU(`${oo}islandsJoin`);
+       return (0, pg.jsxs)("li", {
+         ref: xU,
+         tabIndex: -1,
+         className: "Baf2IslandCard Invite",
+         ...WU ? Gd(qU) : {},
+         children: [(0, pg.jsx)("div", {
+ ... (231 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L749-L751` → after: `L9132-L9142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR9132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L9132-L9142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L9132-L9142) · [Before (L749-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L749-L751)

```diff
-           _setDefaultFixedFrustumShadowProjectionMatrix(UU) {
-             const oU = this.iW().activeCamera;
-             DU.e.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : oU ? oU.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : oU ? oU.maxZ : 1e4, UU, this.iW().Ep().isNDCHalfZRange)
+           return aU.size === UU.size ? UU : aU
+         }(UU, aU.baf2IslandCards, Date.now(), aU.baf2IslandsAnswered)))
+       }), [aU]);
+       const GU = VN(gU, aU.baf2IslandsWaitMs, oU),
+         PU = aU.baf2IslandsBlocked,
+         hU = pd(PU, GU),
+         EU = function(UU, uU) {
+           const FU = pd(UU, 0);
+           return {
+             switch: FU.switch ? uU : 0,
+             change: FU.change ? uU : 0
```

#### 43. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L753-L766` → after: `L9144-L9163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR9144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L9144-L9163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L9144-L9163) · [Before (L753-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L753-L766)

```diff
-           _setDefaultAutoExtendShadowProjectionMatrix(UU, oU, yU) {
-             const qU = this.iW().activeCamera;
-             if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
-               const UU = DU.q.Zero();
-               this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
-               let qU = Number.MAX_VALUE,
-                 RU = -Number.MAX_VALUE;
-               for (let VU = 0; VU < yU.length; VU++) {
-                 const kU = yU[VU];
-                 if (!kU) continue;
-                 const MU = kU.n_().boundingBox;
-                 for (let yU = 0; yU < MU.vectorsWorld.length; yU++) DU.q.TransformCoordinatesToRef(MU.vectorsWorld[yU], oU, UU), UU.x < this._orthoLeft && (this._orthoLeft = UU.x), UU.y < this._orthoBottom && (this._orthoBottom = UU.y), UU.x > this._orthoRight && (this._orthoRigh … [truncated]
-               }
-               this.autoCalcShadowZBounds && (this._shadowMinZ = qU, this._shadowMaxZ = RU)
+         }(PU, GU),
+         yU = qU.length >= aU.baf2IslandsMax,
+         cU = qU.length > 0,
+         zU = function(UU, uU, FU) {
+           return UU + Math.max(0, FU - uU)
+         }(aU.baf2IslandsNowMs, gU, oU),
+         JU = null !== (uU = null === (FU = qU.find((UU => UU.baf2IslandActive))) || void 0 === FU ? void 0 : FU.baf2IslandName) && void 0 !== uU ? uU : "",
+         SU = function(UU) {
+           const uU = UU.filter(Ld).length;
+           return uU <= 1 && uU < UU.length
+         }(qU),
+         ZU = !0 === aU.baf2IslandsCoop,
+         jU = function(UU, uU) {
+           const FU = UU.find((UU => UU.baf2IslandActive)),
+             tU = null === FU || void 0 === FU ? void 0 : FU.baf2IslandCoop;
+           return FU && "member" === (null === tU || void 0 === tU ? void 0 : tU.baf2CoopRole) ? {
+ ... (4 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L768-L773` → after: `L9165-L9166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR9165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L9165-L9166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L9165-L9166) · [Before (L768-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L768-L773)

```diff
-             const RU = this._orthoRight - this._orthoLeft,
-               VU = this._orthoTop - this._orthoBottom,
-               kU = void 0 !== this.shadowMinZ ? this.shadowMinZ : qU?.minZ || 0,
-               MU = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : qU?.maxZ || 1e4,
-               ZU = this.iW().Ep().tVU;
-             DU.e.OrthoOffCenterLHToRef(this._orthoLeft - RU * this.shadowOrthoScale, this._orthoRight + RU * this.shadowOrthoScale, this._orthoBottom - VU * this.shadowOrthoScale, this._orthoTop + VU * this.shadowOrthoScale, ZU ? MU : kU, ZU ? kU : MU, UU, this.iW().Ep().isNDCHal … [truncated]
+           } : {
+             key: uU ? `${mN}islandsKeepOwn` : `${mN}islandsKeepOwnSolo`
```

#### 45. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L775-L779` → after: `L9168-L9382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR9168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L9168-L9382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L9168-L9382) · [Before (L775-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L775-L779)

```diff
-           _buildUniformLayout() {
-             this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformB … [truncated]
-           }
-           transferToEffect(UU, oU) {
-             return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, oU), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this. … [truncated]
+         }(qU, ZU),
+         [QU, rU] = (0, tU.useState)(null);
+       (0, tU.useEffect)((() => {
+         void 0 !== aU.baf2IslandsFocusInvite && rU(aU.baf2IslandsFocusInvite)
+       }), [aU]);
+       const IU = (0, tU.useCallback)((() => {
+           rU(null)
+         }), []),
+         kU = WU ? qU.find((UU => UU.baf2IslandId === WU.id)) : void 0,
+         BU = WU && kU && "hidden" !== ed(kU, hU, SU, yU, ZU, PU)[WU.mode] ? WU : null;
+       return (0, pg.jsx)(tp.c, {
+         close: pU,
+         togglePointerLock: !1,
+         className: "Baf2PanelOverlay Baf2IslandsOverlay",
+         children: (0, pg.jsxs)("section", {
+           ref: iU,
+ ... (199 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L781-L782` → after: `L9384-L9636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR9384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L9384-L9636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L9384-L9636) · [Before (L781-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L781-L782)

```diff
-           transferToNodeMaterialEffect(UU, oU) {
-             return this.computeTransformedInformation() ? (UU.setFloat3(oU, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (UU.setFloat3(oU, this.direction.x, this.direction.y, this.direction.z), this)
+         }), []), [UU, uU, aU]
+       }(), sU = (0, tU.useMemo)((() => new Map), [gU]), GU = UU => {
+         let uU = sU.get(UU);
+         return void 0 === uU && (uU = function(UU, uU) {
+           const FU = /^(.+) \((.+)\)$/.exec(UU);
+           return FU ? uU(FU[2], FU[1]) : UU
+         }((0, Ma.g)(gU, UU), ((UU, uU) => gU("buildAFactory2Game:terminalTileKind", {
+           kind: UU,
+           base: uU
+         }))), sU.set(UU, uU)), uU
+       }, PU = uU.isReadOnly(), hU = bU && !PU, EU = uU.recent(), yU = uU.items(), cU = KU.trim().toLowerCase(), zU = hU ? uU.heldItems(LU) : ("recent" === nU ? EU : yU).filter((UU => {
+         const uU = GU(UU);
+         return ("all" === nU || "recent" === nU || function(UU) {
+           return ma(UU) ? "farm" : io.test(UU) ? "nuclear" : Go.test(UU) ? "bars" : Po.test(UU) ? "farm" : so.test(UU) ? "SF" : vo.has(UU) ? "parts" : ho.test(UU) ? "farm" : "other"
+         }(UU) === nU) && ("" === cU || uU.toLowerCase().includes(cU)) && ("" === oU || uU.toUpperCase().startsWith(oU))
+       })), JU = new Set(yU.map((UU => GU(UU).charAt(0).toUpperCase()))), SU = UU => hU ? uU.heldAmount(UU) : uU.amount(UU), ZU = !hU && "recent" !== nU && EU.length > 0, jU = function(UU, uU) {
+ ... (237 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L784-L786` → after: `L9638-L9736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR9638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L9638-L9736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L9638-L9736) · [Before (L784-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L784-L786)

```diff
-           getDepthMinZ(UU) {
-             const oU = this._scene.Ep();
-             return !oU.tVU && oU.isNDCHalfZRange ? 0 : 1
+         })]
+       })
+     }
+ 
+     function zo(UU) {
+       let {
+         kind: uU,
+         step: FU,
+         short: tU,
+         planned: aU
+       } = UU;
+       return (0, pg.jsx)("i", {
+         className: Na()("NxPipe", uU, `Step${FU}`, {
+           Short: tU,
+           Planned: aU
+         }),
+ ... (83 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L788-L790` → after: `L9738-L10347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR9738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L9738-L10347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L9738-L10347) · [Before (L788-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L788-L790)

```diff
-           getDepthMaxZ(UU) {
-             const oU = this._scene.Ep();
-             return oU.tVU && oU.isNDCHalfZRange ? 0 : 1
+           nU(FU)
+         }), [nU, UU]);
+       return {
+         explained: uU,
+         hinting: aU,
+         explain: nU,
+         explainOnce: NU
+       }
+     }
+ 
+     function Zo(UU) {
+       let {
+         text: uU,
+         tone: FU,
+         explained: tU
+       } = UU;
+ ... (594 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L792-L793` → after: `L10349-L10391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR10349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L10349-L10391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L10349-L10391) · [Before (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L792-L793)

```diff
-           prepareLightSpecificDefines(UU, oU) {
-             UU["DIRLIGHT" + oU] = !0
+         }
+       }
+       return UU === Qn ? {
+         key: `${Yo}rxWhy_channel`,
+         params: {
+           amount: String(en)
+         }
+       } : UU === rn ? {
+         key: `${Yo}rxWhy_deadChannel`,
+         params: {}
+       } : UU === In ? {
+         key: `${Yo}rxWhy_graphite`,
+         params: {}
+       } : {
+         key: `${Yo}rxWhy_core`,
+         params: {}
+ ... (27 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L795-L827` → after: `L10393-L10430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR10393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L10393-L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L10393-L10430) · [Before (L795-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L795-L827)

```diff
-         }, (() => {
-           const DU = "function" === typeof Symbol && Symbol.metadata ? Object.create(pU[Symbol.metadata] ?? null) : void 0;
-           oU = [(0, RU.L)()], yU = [(0, RU.L)()], MU = [(0, RU.L)()], ZU = [(0, RU.L)()], nU = [(0, RU.L)("orthoLeft")], TU = [(0, RU.L)("orthoRight")], hU = [(0, RU.L)("orthoTop")], PU = [(0, RU.L)("orthoBottom")], (0, qU.g)(UU, null, oU, {
-             kind: "getter",
-             name: "shadowFrustumSize",
-             static: !1,
-             private: !1,
-             access: {
-               has: UU => "shadowFrustumSize" in UU,
-               get: UU => UU.shadowFrustumSize
-             },
-             metadata: DU
-           }, null, mU), (0, qU.g)(UU, null, yU, {
-             kind: "getter",
-             name: "shadowOrthoScale",
-             static: !1,
- ... (17 more removed lines; see GitHub link above)
+         }
+       }(tU), AU = null === (oU = tW(uU, 100).hotAbove) ? {
+         amber: 100,
+         red: 100
+       } : {
+         amber: Math.max(0, oU - 10),
+         red: oU
+       };
+       var oU;
+       return (0, pg.jsxs)("div", {
+         className: Na()("Baf2RxThrottle", {
+           Off: pU
+         }),
+         onClick: () => {
+           pU && aU(`${WW}rxWhy_startFirst`)
+         },
+ ... (22 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L829-L840` → after: `L10432-L10439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR10432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L10432-L10439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L10432-L10439) · [Before (L829-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L829-L840)

```diff
-             metadata: DU
-           }, CU, wU), (0, qU.g)(null, null, ZU, {
-             kind: "field",
-             name: "autoCalcShadowZBounds",
-             static: !1,
-             private: !1,
-             access: {
-               has: UU => "autoCalcShadowZBounds" in UU,
-               get: UU => UU.autoCalcShadowZBounds,
-               set: (UU, oU) => {
-                 UU.autoCalcShadowZBounds = oU
-               }
+             onKeyUp: dU.release,
+             onChange: UU => {
+               dU.drag(Number(UU.target.value))
+             }
+           }), (0, pg.jsx)("i", {
+             className: "Baf2RxZones",
+             style: {
+               background: `linear-gradient(90deg, #4cc46a 0 ${AU.amber}%, #ffb020 ${AU.amber}% ${AU.red}%, #ff3b30 ${AU.red}%)`
```

#### 52. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L842-L853` → after: `L10441-L10445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR10441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L10441-L10445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L10441-L10445) · [Before (L842-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L842-L853)

```diff
-             metadata: DU
-           }, KU, FU), (0, qU.g)(null, null, nU, {
-             kind: "field",
-             name: "_orthoLeft",
-             static: !1,
-             private: !1,
-             access: {
-               has: UU => "_orthoLeft" in UU,
-               get: UU => UU._orthoLeft,
-               set: (UU, oU) => {
-                 UU._orthoLeft = oU
-               }
+             "aria-hidden": "true"
+           }), (0, pg.jsx)("i", {
+             className: "Baf2RxRodTick",
+             style: {
+               left: `calc(${NU}% + ${8*(1-NU/50)}px)`
```

#### 53. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L855-L866` → after: `L10447-L10526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR10447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L10447-L10526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L10447-L10526) · [Before (L855-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L855-L866)

```diff
-             metadata: DU
-           }, eU, lU), (0, qU.g)(null, null, TU, {
-             kind: "field",
-             name: "_orthoRight",
-             static: !1,
-             private: !1,
-             access: {
-               has: UU => "_orthoRight" in UU,
-               get: UU => UU._orthoRight,
-               set: (UU, oU) => {
-                 UU._orthoRight = oU
-               }
+             "aria-hidden": "true"
+           })]
+         }), (0, pg.jsxs)("b", {
+           children: [`${nU}%`, (0, pg.jsx)("i", {
+             className: Na()("Baf2RxPendingDot", {
+               On: FU
+             }),
+             "aria-hidden": "true"
+           })]
+         })]
+       })
+     }
+ 
+     function LW(UU) {
+       let {
+         status: uU
+ ... (64 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L868-L879` → after: `L10528-L10946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR10528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L10528-L10946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L10528-L10946) · [Before (L868-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L868-L879)

```diff
-             metadata: DU
-           }, sU, rU), (0, qU.g)(null, null, hU, {
-             kind: "field",
-             name: "_orthoTop",
-             static: !1,
-             private: !1,
-             access: {
-               has: UU => "_orthoTop" in UU,
-               get: UU => UU._orthoTop,
-               set: (UU, oU) => {
-                 UU._orthoTop = oU
-               }
+             children: pU(uU.startGuard ? `${WW}rxStarting` : `${WW}rxStart`)
+           }) : (0, pg.jsx)("span", {
+             className: Na()("Baf2RxScram", {
+               Pulse: xU
+             }),
+             children: (0, pg.jsx)(ap.W, {
+               onClick: () => {
+                 FU.shutDown()
+               },
+               children: pU(`${WW}rxScram`)
+             })
+           })]
+         }), (0, pg.jsx)(LW, {
+           status: nU
+         }), NU && (0, pg.jsx)(Ro, {
+           id: "baf2RxOdTitle",
+ ... (403 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L881-L892` → after: `L10948-L10968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR10948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L10948-L10968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L10948-L10968) · [Before (L881-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L881-L892)

```diff
-             metadata: DU
-           }, aU, OU), (0, qU.g)(null, null, PU, {
-             kind: "field",
-             name: "_orthoBottom",
-             static: !1,
-             private: !1,
-             access: {
-               has: UU => "_orthoBottom" in UU,
-               get: UU => UU._orthoBottom,
-               set: (UU, oU) => {
-                 UU._orthoBottom = oU
-               }
+             children: "\u25bc"
+           }), (0, pg.jsxs)("span", {
+             children: [(0, pg.jsx)("span", {
+               className: "HideNarrow",
+               children: NU(`${iW}rxLayer`, {
+                 n: String(WU + 1),
+                 of: String(AU)
+               })
+             }), (0, pg.jsx)("span", {
+               className: "ShowNarrow",
+               children: NU(`${iW}rxLayerShort`, {
+                 n: String(WU + 1),
+                 of: String(AU)
+               })
+             })]
+           }), (0, pg.jsx)("button", {
+ ... (5 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L894-L899` → after: `L10970-L11013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR10970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L10970-L11013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L10970-L11013) · [Before (L894-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L894-L899)

```diff
-             metadata: DU
-           }, JU, GU), DU && Object.defineProperty(UU, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: DU
+             children: "\u25b2"
+           })]
+         })]
+       })
+     }
+     const hW = "buildAFactory2Game:",
+       EW = [{
+         upTo: 50,
+         kind: "cold"
+       }, {
+         upTo: Gn,
+         kind: "warm"
+       }, {
+         upTo: 100,
+         kind: "hot"
+       }, {
+ ... (28 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L901-L920` → after: `L11015-L11035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11015-L11035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11015-L11035) · [Before (L901-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L901-L920)

```diff
-         })(), UU
-       })(),
-       TU = !1;
-     TU || (TU = !0, MU.b.AddNodeConstructor("Light_Type_1", ((UU, oU) => () => new nU(UU, DU.q.Zero(), oU))), (0, ZU.e)("BABYLON.DirectionalLight", nU))
-   },
-   41710: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => RU,
-       e: () => DU,
-       h: () => VU,
-       i: () => kU
-     });
-     var qU = yU(40088);
-     class RU {
-       constructor(UU, oU, yU) {
-         this.gradient = UU, this.color1 = oU, this.color2 = yU
- ... (4 more removed lines; see GitHub link above)
+         }), (0, pg.jsx)("span", {
+           className: "Baf2RxMostBars",
+           children: pU.map((UU => {
+             let [uU, tU, pU] = UU;
+             return (0, pg.jsxs)("span", {
+               className: Na()("Baf2RxMostBar", uU, {
+                 Low: uU === aU
+               }),
+               children: [(0, pg.jsx)("small", {
+                 children: FU(tU)
+               }), (0, pg.jsx)("i", {
+                 children: (0, pg.jsx)("b", {
+                   style: {
+                     width: 100 * pU / gU + "%"
+                   }
+                 })
+ ... (5 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L922-L925` → after: `L11037-L11136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11037-L11136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11037-L11136) · [Before (L922-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L922-L925)

```diff
-     class DU {
-       constructor(UU, oU) {
-         this.gradient = UU, this.color = oU
-       }
+ 
+     function zW(UU) {
+       var uU;
+       let {
+         view: FU,
+         heat: aU,
+         settle: gU,
+         settleLine: pU,
+         settleBad: nU,
+         explain: NU
+       } = UU;
+       const {
+         t: dU
+       } = (0, Wa.C)(), {
+         status: AU
+       } = FU, oU = AU.baf2RxAt.join(","), [WU, KU] = (0, tU.useState)((() => AW(FU.inner)));
+ ... (84 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L927-L932` → after: `L11138-L11159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11138-L11159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11138-L11159) · [Before (L927-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L927-L932)

```diff
-     class VU {
-       constructor(UU, oU, yU) {
-         this.gradient = UU, this.factor1 = oU, this.factor2 = yU
-       }
-       getFactor() {
-         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
+ 
+     function JW(UU, uU) {
+       var FU;
+       if (!UU.baf2RxStore) return {
+         note: uU(`${hW}rxUpTo`, {
+           amount: dN(UU.baf2RxMaxNow)
+         }),
+         share: void 0
+       };
+       const [tU, aU] = UU.baf2RxStore, gU = aU > 0 ? tU / aU : 0, pU = String(Math.floor(100 * gU)), nU = null !== (FU = UU.baf2RxStoreNetPerS) && void 0 !== FU ? FU : 0, NU = function(UU) {
+         var uU, FU;
+         const [tU, aU] = null !== (uU = UU.baf2RxStore) && void 0 !== uU ? uU : [0, 0], gU = null !== (FU = UU.baf2RxStoreNetPerS) && void 0 !== FU ? FU : 0;
+         return aU > 0 && tU >= aU - 1 ? "running" === UU.baf2RxState ? `${Yo}rxStoreFull` : `${Yo}rxStoreFullOnly` : gU > .05 ? `${Yo}rxStoreLine` : gU < -.05 ? "running" === UU.baf2RxState ? `${Yo}rxStoreUsesMore` : `${Yo}rxStoreDraining` : `${Yo}rxStorePct`
+       }(UU);
+       return {
+         note: uU(NU, NU === `${hW}rxStoreLine` ? {
+ ... (6 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L935-L943` → after: `L11162-L11198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11162-L11198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11162-L11198) · [Before (L935-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L935-L943)

```diff
-     class kU {
-       static GetCurrentGradient(UU, oU, yU) {
-         if (oU[0].gradient > UU) return void yU(oU[0], oU[0], 1);
-         for (let RU = 0; RU < oU.length - 1; RU++) {
-           const qU = oU[RU],
-             DU = oU[RU + 1];
-           if (UU >= qU.gradient && UU <= DU.gradient) {
-             return void yU(qU, DU, (UU - qU.gradient) / (DU.gradient - qU.gradient))
-           }
+ 
+     function SW(UU) {
+       let {
+         view: uU,
+         explain: FU,
+         preview: tU
+       } = UU;
+       const {
+         t: aU
+       } = (0, Wa.C)(), {
+         status: gU
+       } = uU, pU = cn(Jn(...uU.dims)), nU = aW(gU), NU = Math.min(Math.round(gU.baf2RxFuel), pU.fuel), dU = "running" === gU.baf2RxState, AU = dU ? gW(gU.baf2RxOut, gU.baf2RxMaxNow) : 0, oU = function(UU, uU, FU) {
+         const tU = uW(UU),
+           aU = "cryo" === tU.ZK,
+           gU = FU ? FU.coolantSecs : tU.pct >= 100 && UU.baf2RxOut >= 1 ? tW(UU, UU.baf2RxThrottle).coolantSecs : null;
+         let pU, nU = !1;
+ ... (21 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L945-L997` → after: `L11200-L11299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11200-L11299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11200-L11299) · [Before (L945-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L945-L997)

```diff
-         const qU = oU.length - 1;
-         yU(oU[qU], oU[qU], 1)
-       }
-     }
-   },
-   41715: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => VU
-     });
-     var qU = yU(39975),
-       RU = yU(40012),
-       DU = yU(41678);
-     class VU {
-       constructor() {
-         this.direction1 = new qU.q(0, 1, 0), this.direction2 = new qU.q(0, 1, 0), this.minEmitBox = new qU.q(-.5, -.5, -.5), this.maxEmitBox = new qU.q(.5, .5, .5)
-       }
- ... (37 more removed lines; see GitHub link above)
+         return {
+           kind: aU ? "Cryo" : "Water",
+           label: uU(aU ? `${hW}rxCryo` : `${hW}rxWater`),
+           number: `${Ho(tU.usePerS)}/s`,
+           preview: FU ? `${Ho(FU.coolPerS)}/s` : null,
+           note: pU,
+           tone: "noWater" === UU.baf2RxState ? "danger" : nU ? "warn" : (NU = tU.pct, dU = gU, NU < 100 ? "danger" : null === dU ? null : dU < 300 ? "danger" : "warn"),
+           share: tU.pct / 100,
+           why: aU ? `${hW}rxWhy_cryo` : `${hW}rxWhy_water`,
+           short: tU.pct < 100
+         };
+         var NU, dU
+       }(gU, aU, tU), WU = tN(gU, pU.waste, nU), KU = JW(gU, aU), xU = tW(gU, gU.baf2RxTarget), LU = dU && Math.abs(xU.settle - gU.baf2RxHeat) >= 3, eU = tU ? tU.pelletsPerMin / 60 : null;
+       return (0, pg.jsxs)("div", {
+         className: "Baf2RxFlow",
+         children: [(0, pg.jsxs)("div", {
+ ... (84 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L999-L1053` → after: `L11301-L11391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11301-L11391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11301-L11391) · [Before (L999-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L999-L1053)

```diff
-   },
-   41669: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => kU,
-       e: () => VU
-     });
-     var qU = yU(39975),
-       RU = yU(40012),
-       DU = yU(41678);
-     class VU {
-       constructor() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.radius = UU, this.height = oU, this.radiusRange = yU, this.directionRandomizer = RU, this._tempVector = qU.q.Zero()
- ... (39 more removed lines; see GitHub link above)
+ 
+     function ZW(UU) {
+       let {
+         view: uU,
+         explain: FU
+       } = UU;
+       const {
+         t: tU
+       } = (0, Wa.C)(), aU = uU.plan;
+       if (!aU) return null;
+       const gU = aU.fuelHeat <= 0 ? null : aU.cooling > 0 ? Math.min(wn, 100 * aU.fuelHeat / aU.cooling) : wn,
+         pU = tU(`${hW}rxPlanAtFull`);
+       return (0, pg.jsxs)("div", {
+         className: "Baf2RxFlow Plan",
+         children: [(0, pg.jsxs)("div", {
+           className: "Baf2RxLanes",
+ ... (75 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1055-L1092` → after: `L11393-L11396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11393-L11396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11393-L11396) · [Before (L1055-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1055-L1092)

```diff
-     class kU extends VU {
-       constructor() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new qU.q(0, 1, 0),
-           DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new qU.q(0, 1, 0);
-         super(UU, oU, yU), this.direction1 = RU, this.direction2 = DU
-       }
-       startDirectionFunction(UU, oU, yU, DU) {
-         const VU = (0, RU.RandomRange)(this.direction1.x, this.direction2.x),
-           kU = (0, RU.RandomRange)(this.direction1.y, this.direction2.y),
-           MU = (0, RU.RandomRange)(this.direction1.z, this.direction2.z);
-         DU ? oU.KqU(VU, kU, MU) : qU.q.TransformNormalFromFloatsToRef(VU, kU, MU, UU, oU)
-       }
-       clone() {
- ... (22 more removed lines; see GitHub link above)
+     const jW = "buildAFactory2Game:";
+ 
+     function QW(UU, uU) {
+       return 0 !== (UU.baf2RxFlags & uU)
```

#### 64. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1094-L1145` → after: `L11398-L11590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11398-L11590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11398-L11590) · [Before (L1094-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1094-L1145)

```diff
-   },
-   56024: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => Xo
-     });
-     var qU = yU(41710),
-       RU = yU(40003),
-       DU = yU(39975),
-       VU = yU(43520),
-       kU = yU(56029),
-       MU = yU(39996),
-       ZU = yU(43653),
-       nU = yU(40088),
-       TU = yU(41715),
-       hU = yU(41678),
-       PU = yU(40012);
- ... (36 more removed lines; see GitHub link above)
+ 
+     function rW(UU) {
+       var uU, FU;
+       let {
+         store: aU,
+         close: gU
+       } = UU;
+       const {
+         t: pU
+       } = (0, Wa.C)(), nU = fo(aU), {
+         explained: NU,
+         hinting: dU,
+         explain: AU,
+         explainOnce: oU
+       } = So("baf2RxExplained"), WU = (0, tU.useCallback)(((UU, uU) => {
+         AU(pU(UU, uU))
+ ... (177 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1149-L1169` → after: `L11594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11594) · [Before (L1149-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1149-L1169)

```diff
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.radius = UU, this.radiusRange = oU, this.directionRandomizer = yU
-       }
-       startDirectionFunction(UU, oU, yU, qU) {
-         const RU = yU.position.subtract(UU.getTranslation()).normalize(),
-           VU = (0, PU.RandomRange)(0, this.directionRandomizer),
-           kU = (0, PU.RandomRange)(0, this.directionRandomizer),
-           MU = (0, PU.RandomRange)(0, this.directionRandomizer);
-         RU.x += VU, RU.y += kU, RU.z += MU, RU.normalize(), qU ? oU.Av(RU) : DU.q.TransformNormalFromFloatsToRef(RU.x, RU.y, RU.z, UU, oU)
-       }
-       startPositionFunction(UU, oU, yU, qU) {
-         const RU = this.radius - (0, PU.RandomRange)(0, this.radius * this.radiusRange),
-           VU = (0, PU.RandomRange)(0, 1),
-           kU = (0, PU.RandomRange)(0, 2 * Math.PI),
- ... (5 more removed lines; see GitHub link above)
+         this.view = null, this.listeners = new Set
```

#### 66. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1171-L1173` → after: `L11596-L11598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11596-L11598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11596-L11598) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1171-L1173)

```diff
-       clone() {
-         const UU = new mU(this.radius, this.directionRandomizer);
-         return hU.e.DeepCopy(this, UU), UU
+       set(UU) {
+         this.view = UU;
+         for (const uU of this.listeners) uU()
```

#### 67. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1175-L1176` → after: `L11600-L11601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11600-L11601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11600-L11601) · [Before (L1175-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1175-L1176)

```diff
-       applyToShader(UU) {
-         UU.setFloat("radius", this.radius), UU.setFloat("radiusRange", this.radiusRange), UU.setFloat("directionRandomizer", this.directionRandomizer)
+       get() {
+         return this.view
```

#### 68. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1178-L1189` → after: `L11603-L11606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11603-L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11603-L11606) · [Before (L1178-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1178-L1189)

```diff
-       buildUniformLayout(UU) {
-         UU.addUniform("radius", 1), UU.addUniform("radiusRange", 1), UU.addUniform("directionRandomizer", 1)
-       }
-       getEffectDefines() {
-         return "#define HEMISPHERICEMITTER"
-       }
-       getClassName() {
-         return "HemisphericParticleEmitter"
-       }
-       serialize() {
-         const UU = {};
-         return UU.type = this.getClassName(), UU.radius = this.radius, UU.radiusRange = this.radiusRange, UU.directionRandomizer = this.directionRandomizer, UU
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         }
```

#### 69. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1191-L1192` → after: `L11608-L11705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11608-L11705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11608-L11705) · [Before (L1191-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1191-L1192)

```diff
-       parse(UU) {
-         this.radius = UU.radius, this.radiusRange = UU.radiusRange, this.directionRandomizer = UU.directionRandomizer
+     }
+ 
+     function kW(UU) {
+       let {
+         requests: uU,
+         store: FU,
+         power: aU,
+         water: gU,
+         reactor: pU,
+         battery: nU,
+         collider: NU,
+         terminal: dU,
+         quests: AU,
+         tutorial: oU,
+         close: WU,
+         leave: KU,
+ ... (82 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1197-L1200` → after: `L11710-L11746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11710-L11746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11710-L11746) · [Before (L1197-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1197-L1200)

```diff
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.radius = UU, this.radiusRange = oU, this.directionRandomizer = yU
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         this.hud = UU, this.sizes = new WeakMap, this.observer = new ResizeObserver((UU => {
+           this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
+           for (const uU of UU) {
+             const UU = uU.borderBoxSize[0];
+             "dot" !== uU.target.dataset.crowded && 0 !== UU.inlineSize && 0 !== UU.blockSize && this.sizes.set(uU.target, {
+               width: UU.inlineSize,
+               height: UU.blockSize
+             })
+           }
+         })), this.remPx = 16, this.oo = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.eC = () => {
+           this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
+         }, window.addEventListener("resize", this.eC)
+       }
+       observe(UU) {
+         this.observer.observe(UU)
+ ... (21 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1202-L1207` → after: `L11748-L11755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11748-L11755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11748-L11755) · [Before (L1202-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1202-L1207)

```diff
-       startDirectionFunction(UU, oU, yU, qU) {
-         const RU = yU.position.subtract(UU.getTranslation()).normalize(),
-           VU = (0, PU.RandomRange)(0, this.directionRandomizer),
-           kU = (0, PU.RandomRange)(0, this.directionRandomizer),
-           MU = (0, PU.RandomRange)(0, this.directionRandomizer);
-         RU.x += VU, RU.y += kU, RU.z += MU, RU.normalize(), qU ? oU.Av(RU) : DU.q.TransformNormalFromFloatsToRef(RU.x, RU.y, RU.z, UU, oU)
+       fit(UU, uU, FU, tU) {
+         const aU = UU - FU / 2,
+           gU = UU + FU / 2,
+           pU = uU - tU,
+           nU = this.oo;
+         for (let NU = 0; NU < nU.length; NU += 4)
+           if (aU < nU[NU + 1] - 2 && gU > nU[NU] + 2 && pU < nU[NU + 3] - 2 && uU > nU[NU + 2] + 2) return !1;
+         return nU.push(aU, gU, pU, uU), !0
```

#### 72. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1209-L1217` → after: `L11757-L11758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11757-L11758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11757-L11758) · [Before (L1209-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1209-L1217)

```diff
-       startPositionFunction(UU, oU, yU, qU) {
-         const RU = this.radius - (0, PU.RandomRange)(0, this.radius * this.radiusRange),
-           VU = (0, PU.RandomRange)(0, 1),
-           kU = (0, PU.RandomRange)(0, 2 * Math.PI),
-           MU = Math.acos(2 * VU - 1),
-           ZU = RU * Math.cos(kU) * Math.sin(MU),
-           nU = RU * Math.cos(MU),
-           TU = RU * Math.sin(kU) * Math.sin(MU);
-         qU ? oU.KqU(ZU, nU, TU) : DU.q.TransformCoordinatesFromFloatsToRef(ZU, nU, TU, UU, oU)
+       dispose() {
+         this.observer.disconnect(), window.removeEventListener("resize", this.eC)
```

#### 73. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1219-L1221` → after: `L11760-L11775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11760-L11775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11760-L11775) · [Before (L1219-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1219-L1221)

```diff
-       clone() {
-         const UU = new CU(this.radius, this.directionRandomizer);
-         return hU.e.DeepCopy(this, UU), UU
+     }
+     const fW = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
+     class lW {
+       constructor() {
+         this.cards = fW.map((UU => document.getElementsByClassName(UU))), this.watched = fW.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
+           this.stale = !0
+         }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
+       }
+       boxes(UU) {
+         UU - this.refreshedAt > 1e3 && (this.refreshedAt = UU, this.stale = !0);
+         for (let FU = 0; FU < this.cards.length; FU++) {
+           var uU;
+           const UU = null !== (uU = this.cards[FU][0]) && void 0 !== uU ? uU : null;
+           UU !== this.watched[FU] && this.watch(FU, UU)
+         }
+         return this.stale && (this.stale = !1, this.measure()), this.list
```

#### 74. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1223-L1224` → after: `L11777-L11794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11777-L11794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11777-L11794) · [Before (L1223-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1223-L1224)

```diff
-       applyToShader(UU) {
-         UU.setFloat("radius", this.radius), UU.setFloat("radiusRange", this.radiusRange), UU.setFloat("directionRandomizer", this.directionRandomizer)
+       dispose() {
+         for (let UU = 0; UU < this.watched.length; UU++) this.watch(UU, null);
+         this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
+       }
+       measure() {
+         const UU = this.list;
+         UU.length = 0;
+         for (const uU of this.watched) {
+           if (!uU || uU.closest(".NoRoom")) continue;
+           const FU = uU.getBoundingClientRect();
+           let tU = FU.top,
+             aU = FU.bottom;
+           if (uU === this.watched[0] && this.hud) {
+             const UU = this.hud.getBoundingClientRect();
+             tU = Math.max(tU, UU.top), aU = Math.min(aU, UU.bottom)
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1226-L1227` → after: `L11796-L11804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11796-L11804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11796-L11804) · [Before (L1226-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1226-L1227)

```diff
-       buildUniformLayout(UU) {
-         UU.addUniform("radius", 1), UU.addUniform("radiusRange", 1), UU.addUniform("directionRandomizer", 1)
+       watch(UU, uU) {
+         const FU = this.watched[UU];
+         var tU, aU;
+         (FU && this.sizes.unobserve(FU), this.watched[UU] = uU, this.stale = !0, uU && this.sizes.observe(uU), 0 === UU) && (null === (tU = this.hud) || void 0 === tU || tU.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (aU = null == … [truncated]
+           passive: !0
+         }), this.hudStyle.observe(this.hud, {
+           attributes: !0,
+           attributeFilter: ["style", "class"]
+         })))
```

#### 76. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1229-L1230` → after: `L11806-L11810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11806-L11810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11806-L11810) · [Before (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1229-L1230)

```diff
-       getEffectDefines() {
-         return "#define SPHEREEMITTER"
+     }
+     var OW = FU(41829);
+     class TW {
+       constructor(UU) {
+         this.onElement = UU, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
```

#### 77. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1232-L1233` → after: `L11812-L11839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11812-L11839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11812-L11839) · [Before (L1232-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1232-L1233)

```diff
-       getClassName() {
-         return "SphereParticleEmitter"
+       set(UU) {
+         const uU = [];
+         for (let FU = 0; FU + 4 < UU.length; FU += 5) {
+           const tU = [UU[FU], UU[FU + 1], UU[FU + 2]];
+           uU.push({
+             key: tU.join(","),
+             pos: tU,
+             status: Ot[UU[FU + 3]],
+             kind: bu[UU[FU + 4]]
+           })
+         }
+         this.markers = uU, this.keys = new Set(uU.map((UU => {
+           let {
+             key: uU
+           } = UU;
+           return uU
+ ... (12 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1235-L1237` → after: `L11841-L11856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11841-L11856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11841-L11856) · [Before (L1235-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1235-L1237)

```diff
-       serialize() {
-         const UU = {};
-         return UU.type = this.getClassName(), UU.radius = this.radius, UU.radiusRange = this.radiusRange, UU.directionRandomizer = this.directionRandomizer, UU
+       bind(UU) {
+         let uU = this.refs.get(UU);
+         return uU || (uU = uU => {
+           const FU = this.elements.get(UU);
+           var tU, aU;
+           FU && (null === (tU = this.onElement) || void 0 === tU || tU.call(this, FU, !1));
+           uU ? (this.elements.set(UU, uU), null === (aU = this.onElement) || void 0 === aU || aU.call(this, uU, !0)) : (this.elements.delete(UU), this.refs.delete(UU))
+         }, this.refs.set(UU, uU)), uU
+       }
+       onAfterRender(UU, uU, FU) {
+         for (const tU of this.markers) {
+           const aU = this.elements.get(tU.key);
+           if (!aU) continue;
+           const gU = (0, OW.e)(aU, UU, uU, tU.pos, 1.05, 24);
+           gU && FU.add(gU, aU, .45, !0)
+         }
```

#### 79. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1239-L1240` → after: `L11858-L11859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11858-L11859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11858-L11859) · [Before (L1239-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1239-L1240)

```diff
-       parse(UU) {
-         this.radius = UU.radius, this.radiusRange = UU.radiusRange, this.directionRandomizer = UU.directionRandomizer
+       notify() {
+         for (const UU of this.listeners) UU()
```

#### 80. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1243` → after: `L11862-L11926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11862-L11926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11862-L11926) · [Before (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1243)

```diff
-     class wU extends CU {
+     const HW = {
+       noFuel: "Coal",
+       outputFull: "Chest",
+       noDeposit: "Iron Deposit",
+       noPower: "Generator",
+       noTree: "Maple Log",
+       noSky: "Sky Tap",
+       noCrops: "Wheat Seeds",
+       noWater: "Fluid Tank",
+       noOutlet: "Fluid Pipe"
+     };
+     const mW = (0, tU.memo)((function(UU) {
+         let {
+           status: uU,
+           kind: FU,
+           bindRef: tU
+ ... (49 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1245-L1254` → after: `L11928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11928) · [Before (L1245-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1245-L1254)

```diff
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new DU.q(0, 1, 0),
-           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new DU.q(0, 1, 0);
-         super(UU), this.direction1 = oU, this.direction2 = yU
-       }
-       startDirectionFunction(UU, oU, yU, qU) {
-         const RU = (0, PU.RandomRange)(this.direction1.x, this.direction2.x),
-           VU = (0, PU.RandomRange)(this.direction1.y, this.direction2.y),
-           kU = (0, PU.RandomRange)(this.direction1.z, this.direction2.z);
-         qU ? oU.KqU(RU, VU, kU) : DU.q.TransformNormalFromFloatsToRef(RU, VU, kU, UU, oU)
+         this.offset = null, this.sampledAt = 0
```

#### 82. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1256-L1258` → after: `L11930-L11932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11930-L11932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11930-L11932) · [Before (L1256-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1256-L1258)

```diff
-       clone() {
-         const UU = new wU(this.radius, this.direction1, this.direction2);
-         return hU.e.DeepCopy(this, UU), UU
+       sample(UU, uU) {
+         const FU = uU - UU;
+         null === this.offset || FU < this.offset ? this.offset = FU : this.offset = Math.min(FU, this.offset + .02 * (uU - this.sampledAt)), this.sampledAt = uU
```

#### 83. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1260-L1267` → after: `L11934-L11936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11934-L11936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11934-L11936) · [Before (L1260-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1260-L1267)

```diff
-       applyToShader(UU) {
-         UU.setFloat("radius", this.radius), UU.setFloat("radiusRange", this.radiusRange), UU.setVector3("direction1", this.direction1), UU.setVector3("direction2", this.direction2)
-       }
-       buildUniformLayout(UU) {
-         UU.addUniform("radius", 1), UU.addUniform("radiusRange", 1), UU.addUniform("direction1", 3), UU.addUniform("direction2", 3)
-       }
-       getEffectDefines() {
-         return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
+       toLocal(UU) {
+         var uU;
+         return UU + (null !== (uU = this.offset) && void 0 !== uU ? uU : 0) + YW
```

#### 84. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1269-L1270` → after: `L11938-L11958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11938-L11958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11938-L11958) · [Before (L1269-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1269-L1270)

```diff
-       getClassName() {
-         return "SphereDirectedParticleEmitter"
+     }
+     var DW = FU(41837);
+     const UK = 15 * Math.PI / 180,
+       uK = Math.SQRT2,
+       FK = [4, 2];
+ 
+     function tK(UU, uU) {
+       const FU = [1 / 0, 1 / 0, 1 / 0],
+         tU = [-1 / 0, -1 / 0, -1 / 0];
+       for (const NU of UU)
+         for (let UU = 0; UU < 3; UU++) FU[UU] = Math.min(FU[UU], NU[UU]), tU[UU] = Math.max(tU[UU], NU[UU]);
+       const aU = (FU[0] + tU[0]) / 2,
+         gU = (FU[1] + tU[1]) / 2,
+         pU = (FU[2] + tU[2]) / 2;
+       let nU = 0;
+       for (const NU of UU) nU = Math.max(nU, Math.hypot(NU[0] - aU, NU[1] - gU, NU[2] - pU));
+ ... (5 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1272-L1274` → after: `L11960-L11986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11960-L11986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11960-L11986) · [Before (L1272-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1272-L1274)

```diff
-       serialize() {
-         const UU = super.serialize();
-         return UU.direction1 = this.direction1.LVU(), UU.direction2 = this.direction2.LVU(), UU
+     }
+ 
+     function aK(UU, uU, FU) {
+       const tU = uU.x - UU.x,
+         aU = uU.y - UU.y,
+         gU = uU.z - UU.z,
+         pU = Math.sqrt(tU * tU + aU * aU + gU * gU);
+       if (pU <= uU.r + 8) return 1;
+       const nU = uU.r / pU,
+         NU = Math.sqrt(1 - nU * nU),
+         dU = NU < -UU.cosHalf,
+         AU = (tU * UU.dx + aU * UU.dy + gU * UU.dz) / pU;
+       if (!dU && AU < UU.cosHalf * NU - UU.sinHalf * nU) return 0;
+       const oU = FU * uK * UU.frameMs * UU.pxPerBlock / (pU - uU.r);
+       for (let WU = 0; WU < FK.length; WU++)
+         if (oU * FK[WU] <= 1) return FK[WU];
+ ... (11 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1276-L1277` → after: `L11988-L12018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11988-L12018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L11988-L12018) · [Before (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1276-L1277)

```diff
-       parse(UU) {
-         super.parse(UU), DU.q.FromArrayToRef(UU.direction1, 0, this.direction1), DU.q.FromArrayToRef(UU.direction2, 0, this.direction2)
+     }
+     const pK = [0, 0, 0];
+ 
+     function nK(UU, uU, FU) {
+       let [, tU, aU, gU, pU, nU] = uU;
+       const NU = gF.f * (null !== pU && void 0 !== pU ? pU : 1),
+         dU = [];
+       for (let KU = 0; KU < tU.length; KU += 3) dU.push([tU[KU] + .5, tU[KU + 1] + .65, tU[KU + 2] + .5]);
+       const AU = [];
+       for (let KU = 0; KU < dU.length - 1; KU++) {
+         const [UU, uU] = [dU[KU], dU[KU + 1]];
+         AU.push([(UU[0] + uU[0]) / 2, (UU[1] + uU[1]) / 2, (UU[2] + uU[2]) / 2])
+       }
+       const oU = dU.slice(1, -1),
+         WU = new Uint8Array(oU.length);
+       for (const KU of null !== nU && void 0 !== nU ? nU : []) WU[KU >> 1] |= 1 & KU ? 2 : 1;
+ ... (15 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1280` → after: `L12021-L12048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12021-L12048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12021-L12048) · [Before (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1280)

```diff
-     var KU = yU(41669);
+ 
+     function NK(UU, uU) {
+       const {
+         items: FU
+       } = UU;
+       if (0 === FU.length) return;
+       const tU = UU.length / UU.cellsPerMs,
+         aU = Math.floor((uU - FU[0].at) / tU) - 1;
+       if (aU > 0)
+         for (const gU of FU) gU.at += aU * tU
+     }
+ 
+     function dK(UU, uU) {
+       const FU = Math.min(Math.floor(uU), UU.length - 1),
+         tU = UU.hide[FU];
+       return 0 !== tU && 0 !== (tU & (uU - FU < .5 ? 1 : 2))
+ ... (12 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1282-L1283` → after: `L12050-L12064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12050-L12064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12050-L12064) · [Before (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1282-L1283)

```diff
-       get radius() {
-         return this._radius
+       constructor() {
+         this.lines = new Map, this.shown = [], this.clock = new VW, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
+           x: 0,
+           y: 0,
+           z: 0,
+           dx: 0,
+           dy: 0,
+           dz: 1,
+           cosHalf: -1,
+           sinHalf: 0,
+           pxPerBlock: 0,
+           frameMs: 0
+         }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.eC = () => {
+           this.width = window.innerWidth, this.height = window.innerHeight
+         }
```

#### 89. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1285-L1286` → after: `L12066-L12119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12066-L12119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12066-L12119) · [Before (L1285-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1285-L1286)

```diff
-       set radius(UU) {
-         this._radius = UU, this._buildHeight()
+       onLines(UU) {
+         const uU = performance.now();
+         this.clock.sample(UU.baf2BeltLinesAt, uU), this.queue(UU.baf2BeltLinesAt, UU, 0, null, null, 0), this.applyDue(uU)
+       }
+       onMoves(UU) {
+         const uU = performance.now(),
+           FU = UU.baf2BeltMovesAt;
+         this.clock.sample(FU, uU);
+         for (const [tU, aU, gU, pU] of UU.baf2BeltMoveList) null === aU ? this.queue(FU - gU, null, tU, null, null, null !== pU && void 0 !== pU ? pU : 0) : this.queue(FU - gU, null, tU, aU, null !== pU && void 0 !== pU ? pU : null, 0);
+         this.applyDue(uU)
+       }
+       start(UU) {
+         this.pool = new DW.c(UU, {
+           scale: .3,
+           yaw: oK
+         }, 64), this.eC(), window.addEventListener("resize", this.eC)
+ ... (38 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1288-L1289` → after: `L12121-L12154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12121-L12154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12121-L12154) · [Before (L1288-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1288-L1289)

```diff
-       get angle() {
-         return this._angle
+       dispose() {
+         var UU;
+         window.removeEventListener("resize", this.eC), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (UU = this.pool) || void 0 === UU || UU.dispose(), this.pool = null
+       }
+       setView(UU, uU) {
+         const {
+           cameraDir: FU,
+           lastDir: tU
+         } = this, aU = UU.cameraDirection;
+         for (let AU = 0; AU < 3; AU++) tU[AU] = FU[AU], FU[AU] = aU[AU];
+         const gU = FU[0] * tU[0] + FU[1] * tU[1] + FU[2] * tU[2],
+           pU = Number.isNaN(gU) ? 0 : Math.acos(Math.min(1, Math.max(-1, gU))),
+           {
+             width: nU,
+             height: NU
+           } = this,
+ ... (18 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1291-L1292` → after: `L12156-L12188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12156-L12188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12156-L12188) · [Before (L1291-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1291-L1292)

```diff
-       set angle(UU) {
-         this._angle = UU, this._buildHeight()
+       applyDue(UU) {
+         const {
+           pending: uU
+         } = this;
+         for (; this.pendingHead < uU.length && uU[this.pendingHead].at <= UU;) {
+           const UU = uU[this.pendingHead++];
+           if (UU.lines) this.applyLines(UU.lines, UU.at), UU.lines = null;
+           else {
+             const uU = this.lines.get(UU.line);
+             uU && this.applyMove(uU, UU, UU.at)
+           }
+         }
+         this.pendingHead === uU.length ? (uU.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > uU.length && (uU.splice(0, this.pendingHead), this.pendingHead = 0)
+       }
+       applyLines(UU, uU) {
+         this.clearIsland(UU.baf2BeltIsland);
+ ... (17 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1294-L1295` → after: `L12190-L12191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12190-L12191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12190-L12191) · [Before (L1294-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1294-L1295)

```diff
-       _buildHeight() {
-         0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
+       release(UU) {
+         null !== UU.kind && (UU.kind.release(UU.slot), UU.kind = null, UU.slot = -1, UU.hidden = !0, UU.drawn = NaN)
```

#### 93. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1298-L1366` → after: `L12539-L12540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12539-L12540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12539-L12540) · [Before (L1298-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1298-L1366)

```diff
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
-           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.directionRandomizer = yU, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = oU, this.radius = UU
-       }
-       startDirectionFunction(UU, oU, yU, qU) {
-         const RU = yU.position.subtract(UU.getTranslation()).normalize(),
-           VU = (0, PU.RandomRange)(0, this.directionRandomizer),
-           kU = (0, PU.RandomRange)(0, this.directionRandomizer),
-           MU = (0, PU.RandomRange)(0, this.directionRandomizer);
-         RU.x += VU, RU.y += kU, RU.z += MU, RU.normalize(), qU ? oU.Av(RU) : DU.q.TransformNormalFromFloatsToRef(RU.x, RU.y, RU.z, UU, oU)
-       }
-       startPositionFunction(UU, oU, yU, qU) {
-         const RU = (0, PU.RandomRange)(0, 2 * Math.PI);
-         let VU;
-         this.emitFromSpawnPointOnly ? VU = 1e-4 : (VU = (0, PU.RandomRange)(0, this.heightRange), VU = 1 - VU * VU);
- ... (53 more removed lines; see GitHub link above)
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
+         this.covered = UU, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
```

#### 94. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1368-L1369` → after: `L12542-L12543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12542-L12543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12542-L12543) · [Before (L1368-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1368-L1369)

```diff
-       buildUniformLayout(UU) {
-         super.buildUniformLayout(UU), UU.addUniform("direction1", 3), UU.addUniform("direction2", 3)
+       get() {
+         return this.view
```

#### 95. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1371-L1375` → after: `L12545-L12566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12545-L12566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12545-L12566) · [Before (L1371-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1371-L1375)

```diff
-       getEffectDefines() {
-         return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
-       }
-       getClassName() {
-         return "ConeDirectedParticleEmitter"
+       show(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if (this.covered()) return this.covering = {
+           message: UU,
+           holdMs: uU
+         }, void(this.coveredTimer ??= setInterval((() => {
+           if (this.covered()) return;
+           const UU = this.dropCovered();
+           UU && this.show(UU.message, UU.holdMs)
+         }), 250));
+         const FU = this.dropCovered();
+         null !== FU && (FU.holdMs > 0 || "baf2ToastCelebrate" === FU.message.baf2ToastStyle) && "baf2ToastCelebrate" !== UU.baf2ToastStyle && this.show(FU.message, FU.holdMs);
+         const tU = this.holdUntil - Date.now();
+         if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== UU.baf2ToastStyle && tU > 0) return this.pending = {
+           message: UU,
+           holdMs: uU
+ ... (6 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1377-L1379` → after: `L12568-L12600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12568-L12600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12568-L12600) · [Before (L1377-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1377-L1379)

```diff
-       serialize() {
-         const UU = super.serialize();
-         return UU.direction1 = this.direction1.LVU(), UU.direction2 = this.direction2.LVU(), UU
+       dispose() {
+         this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
+       }
+       present(UU, uU) {
+         this.clearTimers(), this.pending = null;
+         const FU = null !== this.view && !this.view.leaving;
+         this.view = {
+           id: this.nextId++,
+           text: UU.baf2ToastText,
+           style: UU.baf2ToastStyle,
+           swapped: FU,
+           leaving: !1
+         }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === UU.baf2ToastStyle ? 1500 : uU), this.ao();
+         const tU = Math.min(8e3, Math.max(1e3, UU.baf2ToastMs));
+         this.timer = setTimeout((() => {
+           this.leave()
+ ... (17 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1381-L1382` → after: `L12602-L12603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12602-L12603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12602-L12603) · [Before (L1381-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1381-L1382)

```diff
-       parse(UU) {
-         super.parse(UU), DU.q.FromArrayToRef(UU.direction1, 0, this.direction1), DU.q.FromArrayToRef(UU.direction2, 0, this.direction2)
+       ao() {
+         qa.h.ao(sK, this.view, !0)
```

#### 98. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1386-L1387` → after: `L12650-L12677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12650-L12677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12650-L12677) · [Before (L1386-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1386-L1387)

```diff
-       get mesh() {
-         return this._mesh
+       constructor() {
+         this.view = null, this.nextId = 1, this.timer = null, this.ld = null
+       }
+       get() {
+         return this.view
+       }
+       dropHeld() {
+         this.ld = null
+       }
+       arrive(UU, uU) {
+         uU && function(UU) {
+           return "home" === UU.baf2AreaPlace && void 0 !== UU.baf2AreaNameText
+         }(UU) ? this.ld = UU : this.show(UU)
+       }
+       release() {
+         const UU = this.ld;
+ ... (12 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1389-L1390` → after: `L12679-L12680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12679-L12680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12679-L12680) · [Before (L1389-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1389-L1390)

```diff
-       set mesh(UU) {
-         this._mesh !== UU && (this._mesh = UU, UU ? (this._indices = UU.IVU(), this._positions = UU.getVerticesData(VU.n.PositionKind), this._normals = UU.getVerticesData(VU.n.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
+       dispose() {
+         this.clearTimer(), this.ld = null, this.view = null
```

#### 100. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1392-L1439` → after: `L12682-L12686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12682-L12686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12682-L12686) · [Before (L1392-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1392-L1439)

```diff
-       constructor() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         this._indices = null, this._positions = null, this._normals = null, this._storedNormal = DU.q.Zero(), this._mesh = null, this.direction1 = new DU.q(0, 1, 0), this.direction2 = new DU.q(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = UU
-       }
-       startDirectionFunction(UU, oU, yU, qU) {
-         if (this.useMeshNormalsForDirection && this._normals) return void DU.q.TransformNormalToRef(this._storedNormal, UU, oU);
-         const RU = (0, PU.RandomRange)(this.direction1.x, this.direction2.x),
-           VU = (0, PU.RandomRange)(this.direction1.y, this.direction2.y),
-           kU = (0, PU.RandomRange)(this.direction1.z, this.direction2.z);
-         qU ? oU.KqU(RU, VU, kU) : DU.q.TransformNormalFromFloatsToRef(RU, VU, kU, UU, oU)
-       }
-       startPositionFunction(UU, oU, yU, qU) {
-         if (!this._indices || !this._positions) return;
-         const RU = 3 * (Math.random() * (this._indices.length / 3) | 0),
-           VU = Math.random(),
-           kU = Math.random() * (1 - VU),
- ... (32 more removed lines; see GitHub link above)
+       clearTimer() {
+         null !== this.timer && (clearTimeout(this.timer), this.timer = null)
+       }
+       ao() {
+         qa.h.ao(yK, this.view, !0)
```

#### 101. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1443-L1447` → after: `L12732-L12733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12732-L12733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12732-L12733) · [Before (L1443-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1443-L1447)

```diff
-       get targetStopDuration() {
-         return this._targetStopDuration
-       }
-       set targetStopDuration(UU) {
-         this._targetStopDuration !== UU && (this._targetStopDuration = UU)
+       constructor() {
+         this.view = null, this.lingerTimer = null
```

#### 102. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1449-L1450` → after: `L12735-L12736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12735-L12736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12735-L12736) · [Before (L1449-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1449-L1450)

```diff
-       get isNodeGenerated() {
-         return !1
+       get() {
+         return this.view
```

#### 103. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1452-L1453` → after: `L12738-L12753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12738-L12753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12738-L12753) · [Before (L1452-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1452-L1453)

```diff
-       get noiseTexture() {
-         return this._noiseTexture
+       ub(UU) {
+         var uU;
+         if (this.clearLinger(), null === UU.gearPowerKind) return void this.set(null);
+         const FU = "jetpack" === UU.gearPowerKind && (tU = UU.gearChargeState, aU = UU.gearCharge, "flying" === tU || "charging" === tU || "outOfCharge" === tU || "ceiling" === tU || "offPlot" === tU || "noPower" === tU && aU <= 0);
+         var tU, aU;
+         const gU = !0 === (null === (uU = this.view) || void 0 === uU ? void 0 : uU.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
+           pU = FU || "jetpack" === UU.gearPowerKind && gU;
+         this.set({
+           gauge: UU,
+           jetShown: pU
+         }), pU && !FU && (this.lingerTimer = setTimeout((() => {
+           this.lingerTimer = null, this.view && this.set({
+             ...this.view,
+             jetShown: !1
+           })
+         }), 1500))
```

#### 104. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1455-L1456` → after: `L12755-L12756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12755-L12756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12755-L12756) · [Before (L1455-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1455-L1456)

```diff
-       set noiseTexture(UU) {
-         this._noiseTexture !== UU && (this._noiseTexture = UU, this._reset())
+       dispose() {
+         this.clearLinger(), this.view = null
```

#### 105. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1458-L1459` → after: `L12758-L12759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12758-L12759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12758-L12759) · [Before (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1458-L1459)

```diff
-       get attractors() {
-         return this._attractors.slice(0)
+       set(UU) {
+         this.view = UU, qa.h.ao(JK, UU, !0)
```

#### 106. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1461-L1462` → after: `L12761-L12762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12761-L12762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12761-L12762) · [Before (L1461-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1461-L1462)

```diff
-       addAttractor(UU) {
-         this._attractors.push(UU)
+       clearLinger() {
+         null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
```

#### 107. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1464-L1465` → after: `L12764-L12872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12764-L12872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12764-L12872) · [Before (L1464-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1464-L1465)

```diff
-       removeAttractor(UU) {
-         const oU = this._attractors.indexOf(UU); - 1 !== oU && this._attractors.splice(oU, 1)
+     }
+     const ZK = {
+       charging: "buildAFactory2Game:gearJetCharging",
+       noPower: "buildAFactory2Game:gearJetNoPower",
+       offPlot: "buildAFactory2Game:gearJetOffPlotLine",
+       ceiling: "buildAFactory2Game:gearJetCeilingLine"
+     };
+ 
+     function jK(UU) {
+       let {
+         store: uU
+       } = UU;
+       const FU = (0, Qd.h)(JK, uU.get());
+       return FU ? "jetpack" === FU.gauge.gearPowerKind ? (0, pg.jsx)(QK, {
+         view: FU
+       }) : (0, pg.jsx)(rK, {
+ ... (93 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1467-L1468` → after: `L12874-L12890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12874-L12890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12874-L12890) · [Before (L1467-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1467-L1468)

```diff
-       get _isAnimationSheetEnabled() {
-         return this._animationSheetEnabled
+       ub(UU) {
+         let uU = UU.baf2LabelsReset || UU.baf2LabelsIsland !== this.island;
+         uU && (this.labels.clear(), this.island = UU.baf2LabelsIsland);
+         for (const [FU, tU, aU, gU, pU] of UU.baf2LabelsList) {
+           const UU = `${FU},${tU},${aU}`,
+             nU = this.labels.get(UU);
+           null === gU ? uU = this.labels.delete(UU) || uU : nU && nU.item === gU && (nU.count === pU || nU.count >= 0 && pU >= 0) ? nU.count !== pU && (nU.count = pU, this.writeCount(UU, pU)) : (this.labels.set(UU, {
+             key: UU,
+             pos: [FU, tU, aU],
+             item: gU,
+             count: pU
+           }), this.writeCount(UU, pU), uU = !0)
+         }
+         if (this.changes++, uU) {
+           this.snapshot = [...this.labels.values()];
+           for (const UU of this.listeners) UU()
+ ... (1 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1470-L1471` → after: `L12892-L12898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12892-L12898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12892-L12898) · [Before (L1470-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1470-L1471)

```diff
-       set _isAnimationSheetEnabled(UU) {
-         this._animationSheetEnabled !== UU && (this._animationSheetEnabled = UU)
+       bindCount(UU) {
+         const uU = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${UU}`;
+         let FU = this.countRefs.get(uU);
+         return FU || (FU = FU => {
+           var tU, aU;
+           FU ? (this.countElements.set(uU, FU), this.writeCount(UU, null !== (tU = null === (aU = this.labels.get(UU)) || void 0 === aU ? void 0 : aU.count) && void 0 !== tU ? tU : -1)) : (this.countElements.delete(uU), this.countRefs.delete(uU))
+         }, this.countRefs.set(uU, FU)), FU
```

#### 110. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1473-L1474` → after: `L12900-L12902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12900-L12902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12900-L12902) · [Before (L1473-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1473-L1474)

```diff
-       get isAnimationSheetEnabled() {
-         return this._isAnimationSheetEnabled
+       setCountWords(UU) {
+         this.countWords = UU;
+         for (const [uU, FU] of this.labels) this.writePart(`words|${uU}`, UU(FU.count), FU.count)
```

#### 111. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1476-L1477` → after: `L12904-L12905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12904-L12905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12904-L12905) · [Before (L1476-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1476-L1477)

```diff
-       set isAnimationSheetEnabled(UU) {
-         this._isAnimationSheetEnabled != UU && (this._isAnimationSheetEnabled = UU, this._reset())
+       writeCount(UU, uU) {
+         this.writePart(`bare|${UU}`, Fg(uU), uU), this.countElements.has(`words|${UU}`) && this.writePart(`words|${UU}`, this.countWords(uU), uU)
```

#### 112. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1479-L1480` → after: `L12907-L12911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12907-L12911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12907-L12911) · [Before (L1479-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1479-L1480)

```diff
-       get useLogarithmicDepth() {
-         return this._useLogarithmicDepth
+       writePart(UU, uU, FU) {
+         const tU = this.countElements.get(UU);
+         if (!tU || FU < 0) return;
+         const aU = tU.firstChild;
+         aU && 3 === aU.nodeType && !aU.nextSibling ? aU.nodeValue !== uU && (aU.nodeValue = uU) : tU.textContent !== uU && (tU.textContent = uU)
```

#### 113. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1482-L1483` → after: `L12913-L12914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12913-L12914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12913-L12914) · [Before (L1482-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1482-L1483)

```diff
-       set useLogarithmicDepth(UU) {
-         this._useLogarithmicDepth = UU && this.iW().Ep().getCaps().fragmentDepthSupported
+       list() {
+         return this.snapshot
```

#### 114. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1485-L1486` → after: `L12916-L12917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12916-L12917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12916-L12917) · [Before (L1485-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1485-L1486)

```diff
-       iW() {
-         return this._scene
+       at(UU) {
+         return this.labels.get(`${UU[0]},${UU[1]},${UU[2]}`)
```

#### 115. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1488-L1489` → after: `L12919-L12920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12919-L12920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12919-L12920) · [Before (L1488-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1488-L1489)

```diff
-       _hasTargetStopDurationDependantGradient() {
-         return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
+       version() {
+         return this.changes
```

#### 116. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1491-L1508` → after: `L12922-L12924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12922-L12924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12922-L12924) · [Before (L1491-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1491-L1508)

```diff
-       _setEngineBasedOnBlendMode(UU) {
-         switch (UU) {
-           case sU.BLENDMODE_MULTIPLYADD:
-             return;
-           case sU.BLENDMODE_ADD:
-             UU = 1;
-             break;
-           case sU.BLENDMODE_ONEONE:
-             UU = 6;
-             break;
-           case sU.BLENDMODE_STANDARD:
-             UU = 2;
-             break;
-           case sU.BLENDMODE_MULTIPLY:
-             UU = 4;
-             break;
- ... (2 more removed lines; see GitHub link above)
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
```

#### 117. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1515-L1525` → after: `L12927-L12946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12927-L12946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12927-L12946) · [Before (L1515-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1515-L1525)

```diff
-       getLimitVelocityGradients() {
-         return this._limitVelocityGradients
-       }
-       getColorGradients() {
-         return this._colorGradients
-       }
-       getSizeGradients() {
-         return this._sizeGradients
-       }
-       getColorRemapGradients() {
-         return this._colorRemapGradients
+       bind(UU) {
+         let uU = this.refs.get(UU);
+         return uU || (uU = uU => {
+           const FU = this.elements.get(UU);
+           var tU, aU;
+           FU && (null === (tU = this.onElement) || void 0 === tU || tU.call(this, FU, !1));
+           uU ? (this.elements.set(UU, uU), null === (aU = this.onElement) || void 0 === aU || aU.call(this, uU, !0)) : (this.elements.delete(UU), this.refs.delete(UU))
+         }, this.refs.set(UU, uU)), uU
+       }
+       onAfterRender(UU, uU, FU, tU) {
+         for (const aU of this.snapshot) {
+           const gU = this.elements.get(aU.key);
+           if (!gU) continue;
+           if (tU(aU.key)) {
+             (0, BW.i)(gU, !0);
+             continue
+ ... (4 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1527-L1528` → after: `L12948-L13027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12948-L13027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L12948-L13027) · [Before (L1527-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1527-L1528)

```diff
-       getAlphaRemapGradients() {
-         return this._alphaRemapGradients
+     }
+     const BK = (0, tU.memo)((function(UU) {
+         let {
+           item: uU
+         } = UU;
+         return (0, pg.jsx)("div", {
+           className: "Baf2IslandLabelIcon",
+           children: (0, pg.jsx)(xa.e, {
+             itemName: uU,
+             amount: 0
+           })
+         })
+       })),
+       MK = (0, tU.memo)((function(UU) {
+         let {
+           label: uU,
+ ... (64 more added lines; see GitHub link above)
```

#### 119. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1530-L1531` → after: `L13029-L13033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13029-L13033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13029-L13033) · [Before (L1530-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1530-L1531)

```diff
-       getLifeTimeGradients() {
-         return this._lifeTimeGradients
+     }
+     class OK {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : RK;
+         this.guideSetting = UU, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = UU.read()
```

#### 120. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1533-L1534` → after: `L13035-L13053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13035-L13053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13035-L13053) · [Before (L1533-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1533-L1534)

```diff
-       getAngularSpeedGradients() {
-         return this._angularSpeedGradients
+       ub(UU) {
+         var uU;
+         const FU = new Map;
+         for (const tU of UU.baf2RxPlanList) {
+           const UU = lK(tU);
+           FU.set(fK(UU.box.ctrl), UU)
+         }
+         this.plans = FU, this.layouts = new Map((null !== (uU = UU.baf2RxLayouts) && void 0 !== uU ? uU : []).map((UU => {
+           let [uU, FU, tU, aU] = UU;
+           return [fK([uU, FU, tU]), aU]
+         }))), this.predicted.clear(), UU.baf2RxFormedAt && (this.formed = {
+           ctrl: UU.baf2RxFormedAt,
+           receivedAt: performance.now()
+         });
+         for (const tU of [...this.startersOff]) {
+           const UU = FU.get(tU);
+ ... (3 more added lines; see GitHub link above)
```

#### 121. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1536-L1537` → after: `L13055-L13056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13055-L13056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13055-L13056) · [Before (L1536-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1536-L1537)

```diff
-       getVelocityGradients() {
-         return this._velocityGradients
+       all() {
+         return [...this.plans.keys()].map((UU => this.planByKey(UU)))
```

#### 122. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1539-L1540` → after: `L13058-L13059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13058-L13059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13058-L13059) · [Before (L1539-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1539-L1540)

```diff
-       getStartSizeGradients() {
-         return this._startSizeGradients
+       planAt(UU) {
+         return this.planByKey(fK(UU))
```

#### 123. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1542-L1543` → after: `L13061-L13062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13061-L13062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13061-L13062) · [Before (L1542-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1542-L1543)

```diff
-       getEmitRateGradients() {
-         return this._emitRateGradients
+       predictSize(UU, uU) {
+         this.predicted.set(fK(UU), uU), this.changed()
```

#### 124. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1545-L1546` → after: `L13064-L13065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13064-L13065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13064-L13065) · [Before (L1545-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1545-L1546)

```diff
-       addEmitRateGradient(UU, oU, yU) {
-         return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, UU, oU, yU), this
+       unpredict(UU) {
+         this.predicted.delete(fK(UU)) && this.changed()
```

#### 125. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1548-L1549` → after: `L13067-L13068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13067-L13068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13067-L13068) · [Before (L1548-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1548-L1549)

```diff
-       removeEmitRateGradient(UU) {
-         return this._removeFactorGradient(this._emitRateGradients, UU), this
+       lastFormed() {
+         return this.formed
```

#### 126. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1551-L1552` → after: `L13070-L13073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13070-L13073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13070-L13073) · [Before (L1551-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1551-L1552)

```diff
-       get direction1() {
-         return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : DU.q.Zero()
+       layoutOf(UU) {
+         var uU;
+         const FU = fK(UU);
+         return this.predicted.has(FU) ? null : null !== (uU = this.layouts.get(FU)) && void 0 !== uU ? uU : null
```

#### 127. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1554-L1555` → after: `L13075-L13076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13075-L13076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13075-L13076) · [Before (L1554-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1554-L1555)

```diff
-       set direction1(UU) {
-         this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = UU)
+       showsStarter(UU) {
+         return !this.startersOff.has(fK(UU))
```

#### 128. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1557-L1558` → after: `L13078-L13080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13078-L13080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13078-L13080) · [Before (L1557-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1557-L1558)

```diff
-       get direction2() {
-         return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : DU.q.Zero()
+       setStarter(UU, uU) {
+         const FU = fK(UU);
+         uU ? this.startersOff.delete(FU) : this.startersOff.add(FU), this.changed()
```

#### 129. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1560-L1561` → after: `L13082-L13083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13082-L13083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13082-L13083) · [Before (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1560-L1561)

```diff
-       set direction2(UU) {
-         this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = UU)
+       guideOn() {
+         return this.guide
```

#### 130. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1563-L1564` → after: `L13085-L13086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13085-L13086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13085-L13086) · [Before (L1563-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1563-L1564)

```diff
-       get minEmitBox() {
-         return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : DU.q.Zero()
+       setGuide(UU) {
+         this.guide = UU, this.guideSetting.write(UU), this.changed()
```

#### 131. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1566-L1567` → after: `L13088-L13089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13088-L13089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13088-L13089) · [Before (L1566-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1566-L1567)

```diff
-       set minEmitBox(UU) {
-         this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = UU)
+       getVersion() {
+         return this.version
```

#### 132. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1569-L1570` → after: `L13091-L13094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13091-L13094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13091-L13094) · [Before (L1569-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1569-L1570)

```diff
-       get maxEmitBox() {
-         return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : DU.q.Zero()
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         }
```

#### 133. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1572-L1573` → after: `L13096-L13097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13096-L13097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13096-L13097) · [Before (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1572-L1573)

```diff
-       set maxEmitBox(UU) {
-         this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = UU)
+       dispose() {
+         this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
```

#### 134. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1575-L1576` → after: `L13099-L13106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13099-L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13099-L13106) · [Before (L1575-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1575-L1576)

```diff
-       get billboardMode() {
-         return this._billboardMode
+       planByKey(UU) {
+         const uU = this.plans.get(UU);
+         if (!uU) return null;
+         const FU = this.predicted.get(UU);
+         return FU ? {
+           ...uU,
+           box: jF(uU.box, uU.kind, FU[0], FU[1], FU[2])
+         } : uU
```

#### 135. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1578-L1579` → after: `L13108-L13110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13108-L13110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13108-L13110) · [Before (L1578-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1578-L1579)

```diff
-       set billboardMode(UU) {
-         this._billboardMode !== UU && (this._billboardMode = UU, this._reset())
+       changed() {
+         this.version++;
+         for (const UU of this.listeners) UU()
```

#### 136. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1581-L1582` → after: `L13112-L13152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13112-L13152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13112-L13152) · [Before (L1581-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1581-L1582)

```diff
-       get isBillboardBased() {
-         return this._isBillboardBased
+     }
+     var TK = FU(221),
+       HK = FU(41856);
+ 
+     function mK(UU, uU) {
+       const FU = UU.w - 2,
+         tU = UU.d - 2;
+       return 1 === function(UU, uU, FU, tU) {
+         const [aU, gU, pU] = UU;
+         if (Number(aU <= 2) + Number(gU <= 2) + Number(pU <= 2) >= 2) return function(UU, uU, FU) {
+           return (UU + uU + FU) % 2 === 0 ? 1 : 3
+         }(uU, FU, tU);
+         const [nU, NU] = aU >= gU && aU >= pU ? [FU, tU] : gU >= pU ? [uU, tU] : [uU, FU];
+         return nU % 2 === 0 && NU % 2 === 0 ? 1 : 3
+       }([FU, UU.h - 2, tU], uU % FU, Math.floor(uU / (FU * tU)), Math.floor(uU / FU) % tU) ? "rod" : "channel"
+     }
+ ... (25 more added lines; see GitHub link above)
```

#### 137. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1584-L1585` → after: `L13154-L13176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13154-L13176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13154-L13176) · [Before (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1584-L1585)

```diff
-       set isBillboardBased(UU) {
-         this._isBillboardBased !== UU && (this._isBillboardBased = UU, this._reset())
+       if ("missing" !== NU) return null;
+       const AU = mF(UU.kind, nU);
+       return null === AU ? null : null !== (gU = gN(AU)) && void 0 !== gU ? gU : null
+     }
+     const VK = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 1, 0],
+       [0, -1, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
+ 
+     function DK(UU, uU, FU) {
+       const tU = FU => {
+         const tU = uU(XF(UU.box, FU));
+ ... (7 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1587-L1588` → after: `L13178-L13221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13178-L13221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13178-L13221) · [Before (L1587-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1587-L1588)

```diff
-       get imageProcessingConfiguration() {
-         return this._imageProcessingConfiguration
+       var aU;
+       const gU = IF(UU.box);
+       for (let pU = 0; pU < gU; pU++)
+         if (tU(pU)) return pU;
+       return -1
+     }
+ 
+     function Ux(UU, uU) {
+       return Math.floor(uU / (UU.w * UU.d))
+     }
+ 
+     function ux(UU, uU, FU) {
+       return FU >= 0 && Ux(UU, uU) > Ux(UU, FU)
+     }
+ 
+     function Fx(UU, uU) {
+ ... (28 more added lines; see GitHub link above)
```

#### 139. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1590-L1591` → after: `L13223-L13225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13223-L13225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13223-L13225) · [Before (L1590-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1590-L1591)

```diff
-       set imageProcessingConfiguration(UU) {
-         this._attachImageProcessingConfiguration(UU)
+       return {
+         box: gU,
+         fits: nU
```

#### 140. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1593-L1594` → after: `L13227-L13293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13227-L13293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13227-L13293) · [Before (L1593-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1593-L1594)

```diff
-       _attachImageProcessingConfiguration(UU) {
-         UU !== this._imageProcessingConfiguration && (!UU && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = UU)
+     }
+     const gx = aN,
+       px = "baf2Goal",
+       nx = [
+         [0, 0, 0],
+         [1, 0, 0],
+         [0, 0, 1],
+         [1, 0, 1],
+         [0, 1, 0],
+         [1, 1, 0],
+         [0, 1, 1],
+         [1, 1, 1]
+       ],
+       Nx = {
+         rgb: [1, .93, .45],
+         alpha: 1
+ ... (51 more added lines; see GitHub link above)
```

#### 141. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1596-L1599` → after: `L13295-L13338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13295-L13338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13295-L13338) · [Before (L1596-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1596-L1599)

```diff
-       _reset() {}
-       _addFactorGradient(UU, oU, yU, RU) {
-         const DU = new qU.h(oU, yU, RU);
-         UU.push(DU), UU.sort(((UU, oU) => UU.gradient < oU.gradient ? -1 : UU.gradient > oU.gradient ? 1 : 0))
+       onAfterRender(UU, uU) {
+         const FU = performance.now();
+         if (this.cues.length > 0) {
+           const uU = .55 + .45 * Math.sin(FU / 1100 * Math.PI * 2);
+           for (const FU of this.cues) UU.setGameMesh(FU, {
+             visibility: uU
+           })
+         }
+         if (FU - this.lastCheckMs < 150) return;
+         this.lastCheckMs = FU;
+         const tU = this.plans.all().filter((UU => {
+             const [FU, tU, aU] = UU.box.ctrl;
+             return (!UU.formed || null !== this.plans.layoutOf(UU.box.ctrl)) && (FU - uU[0]) ** 2 + (tU - uU[1]) ** 2 + (aU - uU[2]) ** 2 <= 2304
+           })),
+           aU = function(UU, uU) {
+             const FU = TK.e.Eo,
+ ... (28 more added lines; see GitHub link above)
```

#### 142. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1601-L1603` → after: `L13340-L13344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13340-L13344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13340-L13344) · [Before (L1601-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1601-L1603)

```diff
-       _removeFactorGradient(UU, oU) {
-         if (!UU) return;
-         let yU = 0;
+       redraw(UU, uU) {
+         const FU = uU => ox(UU, uU),
+           tU = new Map,
+           aU = [],
+           gU = this.plans.guideOn();
```

#### 143. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1605-L1607` → after: `L13346-L13366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13346-L13366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13346-L13366) · [Before (L1605-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1605-L1607)

```diff
-           if (qU.gradient === oU) {
-             UU.splice(yU, 1);
-             break
+           const UU = gU && wK(dU, this.plans.showsStarter(dU.box.ctrl), (UU => FU(XF(dU.box, UU)))),
+             uU = "reactor" === dU.kind ? this.plans.layoutOf(dU.box.ctrl) : null,
+             pU = gU && !dU.formed ? DK(dU, FU, this.goal) : -1;
+           pU >= 0 && aU.push([XF(dU.box, pU), Fx(dU.box, pU)]);
+           const nU = IF(dU.box);
+           for (let aU = 0; aU < nU; aU++) {
+             const nU = XF(dU.box, aU),
+               NU = FU(nU),
+               AU = null === NU ? null : YK(dU, aU, NU, UU, gU, uU);
+             if (null !== AU) {
+               const UU = "wrong" !== AU && ux(dU.box, aU, pU),
+                 uU = UU ? `${AU}Dim` : AU;
+               let FU = tU.get(uU);
+               FU || (FU = {
+                 draw: {
+                   ghost: AU,
+ ... (5 more added lines; see GitHub link above)
```

#### 144. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1611-L1618` → after: `L13369-L13396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13369-L13396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13369-L13396) · [Before (L1611-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1611-L1618)

```diff
-       }
-       _removeGradientAndTexture(UU, oU, yU) {
-         if (!oU) return this;
-         let qU = 0;
-         for (const RU of oU) {
-           if (RU.gradient === UU) {
-             oU.splice(qU, 1);
-             break
+         if (gU && this.startsBattery && this.goal) {
+           const [UU, uU, aU] = this.goal, gU = [];
+           for (const [tU, pU, nU] of nx) {
+             const NU = [UU + tU, uU + pU, aU + nU];
+             "Air" === FU(NU) && gU.push(NU)
+           }
+           if (gU.length > 0) {
+             var pU;
+             const UU = null !== (pU = tU.get("cell")) && void 0 !== pU ? pU : {
+               draw: {
+                 ghost: "cell",
+                 dim: !1
+               },
+               list: []
+             };
+             UU.list.push(...gU), tU.set("cell", UU)
+ ... (12 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1620` → after: `L13398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13398) · [Before (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1620)

```diff
-           qU++
+           for (const [uU, FU] of aU) this.cues.push((0, HK.m)(UU, Ax(uU, FU), Nx))
```

#### 146. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1625` → after: `L13429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13429) · [Before (L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1625)

```diff
-         this.animations = [], this.renderingGroupId = 0, this.emitter = DU.q.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, t … [truncated]
+         this.plans = UU, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
```

#### 147. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1627-L1705` → after: `L13431-L13557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13431-L13557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13431-L13557) · [Before (L1627-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1627-L1705)

```diff
-       createPointEmitter(UU, oU) {
-         const yU = function(UU, oU) {
-           const yU = new pU;
-           return yU.direction1 = UU, yU.direction2 = oU, yU
-         }(UU, oU);
-         return this.particleEmitterType = yU, yU
-       }
-       createHemisphericEmitter() {
-         const UU = function() {
-           return new mU(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
-         }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
-         return this.particleEmitterType = UU, UU
-       }
-       createSphereEmitter() {
-         const UU = function() {
-           return new CU(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
- ... (63 more removed lines; see GitHub link above)
+       onAfterRender(UU, uU, FU) {
+         var tU;
+         const aU = performance.now();
+         if (aU - this.lastCheckMs < 150) return;
+         this.lastCheckMs = aU;
+         const gU = uU => ox(UU, uU),
+           pU = null === (tU = UU.kaU(uU)) || void 0 === tU ? void 0 : tU.name,
+           nU = pU && "Reactor Frame" === vF(pU) ? UU.getTargetedBlock() : null,
+           NU = nU ? [nU.Qe[0], nU.Qe[1], nU.Qe[2]] : null,
+           dU = null !== NU && "Air" === gU(NU) && NU.every(((UU, uU) => Math.abs(UU + .5 - FU[uU]) <= 8)) ? ax(NU, FU, gU, (UU => this.inPlan(UU))) : null,
+           AU = dU ? `${dU.box.ctrl.join()}|${dU.box.rot}|${dU.fits}` : "";
+         AU !== this.shownKey && this.show(UU, AU, dU)
+       }
+       dispose(UU) {
+         this.clear(UU), this.shownKey = ""
+       }
+ ... (111 more added lines; see GitHub link above)
```

#### 148. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1708` → after: `L13560-L13561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13560-L13561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13560-L13561) · [Before (L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1708)

```diff
-         this.attachedSubEmitters = null, this.currentColor1 = new nU.e(0, 0, 0, 0), this.currentColor2 = new nU.e(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVeloci … [truncated]
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gx;
+         this.now = UU, this.sentAt = void 0, this.sentAt = UU()
```

#### 149. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1710-L1711` → after: `L13563-L13567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13563-L13567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13563-L13567) · [Before (L1710-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1710-L1711)

```diff
-       reset() {
-         this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoor … [truncated]
+       answered() {
+         return this.age() > va.d
+       }
+       age() {
+         return this.now() - this.sentAt
```

#### 150. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1715-L1739` → after: `L13571-L13572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13571-L13572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13571-L13572) · [Before (L1715-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1715-L1739)

```diff
-       constructor(UU) {
-         this.particleSystem = UU, this.position = DU.q.Zero(), this.direction = DU.q.Zero(), this.color = new nU.e(0, 0, 0, 0), this.colorStep = new nU.e(0, 0, 0, 0), this.initialColor = new nU.e(0, 0, 0, 0), this.colorDead = new nU.e(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, … [truncated]
-       }
-       _updateCellInfoFromSystem() {
-         this.cellIndex = this.particleSystem.startSpriteCellID
-       }
-       updateCellIndex() {
-         let UU = this.age,
-           oU = this.particleSystem.spriteCellChangeSpeed;
-         this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === oU ? (oU = 1, UU = this._properties.randomCellOffset) : UU += this._properties.randomCellOffset);
-         const yU = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
-         let qU;
-         qU = this._properties.initialSpriteCellLoop ? (0, PU.Clamp)(UU * oU % this.lifeTime / this.lifeTime) : (0, PU.Clamp)(UU * oU / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + qU * yU | 0
-       }
-       _inheritParticleInfoToSubEmitter(UU) {
-         if (UU.particleSystem.emitter.position) {
- ... (9 more removed lines; see GitHub link above)
+       constructor() {
+         this.echoes = []
```

#### 151. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1741-L1743` → after: `L13574-L13575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13574-L13575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13574-L13575) · [Before (L1741-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1741-L1743)

```diff
-       _inheritParticleInfoToSubEmitters() {
-         if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
-           for (const UU of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(UU)
+       add(UU) {
+         this.echoes = this.echoes.filter((UU => !UU.answered())), this.echoes.push(UU)
```

#### 152. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1745-L1746` → after: `L13577-L13579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13577-L13579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13577-L13579) · [Before (L1745-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1745-L1746)

```diff
-       _reset() {
-         this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = aU._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
+       answered() {
+         var UU, uU;
+         return null === (UU = null === (uU = this.echoes.at(-1)) || void 0 === uU ? void 0 : uU.answered()) || void 0 === UU || UU
```

#### 153. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1748-L1749` → after: `L13581-L13589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13581-L13589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13581-L13589) · [Before (L1748-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1748-L1749)

```diff
-       copyTo(UU) {
-         UU.position.Av(this.position), this._properties.initialDirection ? UU._properties.initialDirection ? UU._properties.initialDirection.Av(this._properties.initialDirection) : UU._properties.initialDirection = this._properties.initialDirection.clone() : UU._properties.initia … [truncated]
+       agreeCounts() {
+         return this.echoes.slice(0, -1).every((UU => UU.answered()))
+       }
+       age() {
+         var UU, uU;
+         return null !== (UU = null === (uU = this.echoes.at(-1)) || void 0 === uU ? void 0 : uU.age()) && void 0 !== UU ? UU : null
+       }
+       clear() {
+         this.echoes = []
```

#### 154. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1755-L1759` → after: `L13593-L13594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13593-L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13593-L13594) · [Before (L1755-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1755-L1759)

```diff
-       get currentFrame() {
-         return this._currentFrame
-       }
-       get _evaluatedFrom() {
-         return this._playbackFrom
+       constructor(UU) {
+         this.send = UU, this.value = null, this.sent = null, this.echoes = new hx, this.down = !1, this.timer = null
```

#### 155. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1761-L1762` → after: `L13596-L13597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13596-L13597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13596-L13597) · [Before (L1761-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1761-L1762)

```diff
-       get _evaluatedTo() {
-         return this._playbackTo
+       shown(UU) {
+         return null === this.value ? UU : this.down || this.value !== this.sent ? this.value : UU === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), UU) : this.value
```

#### 156. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1764-L1765` → after: `L13599-L13600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13599-L13600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13599-L13600) · [Before (L1764-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1764-L1765)

```diff
-       get _evaluatedProgress() {
-         return this._playbackProgress
+       pendingFor(UU) {
+         return null !== this.value && this.value === this.sent && UU !== this.value ? this.echoes.age() : null
```

#### 157. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1767-L1768` → after: `L13602-L13603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13602-L13603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13602-L13603) · [Before (L1767-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1767-L1768)

```diff
-       get _evaluatedSyncRoot() {
-         return this._playbackSyncRoot
+       assume(UU, uU) {
+         this.disarm(), this.down = !1, this.value = UU, this.sent = UU, this.echoes.clear(), this.echoes.add(uU)
```

#### 158. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1770-L1771` → after: `L13605-L13606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13605-L13606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13605-L13606) · [Before (L1770-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1770-L1771)

```diff
-       get _evaluatedJump() {
-         return this._playbackJumped
+       press() {
+         this.down = !0
```

#### 159. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1773-L1774` → after: `L13608-L13609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13608-L13609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13608-L13609) · [Before (L1773-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1773-L1774)

```diff
-       get weight() {
-         return this._weight
+       drag(UU) {
+         this.value = UU, this.arm(this.down ? 1e3 : 400)
```

#### 160. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1776-L1777` → after: `L13611-L13612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13611-L13612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13611-L13612) · [Before (L1776-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1776-L1777)

```diff
-       get currentValue() {
-         return this._currentValue
+       release() {
+         this.down = !1, this.flush()
```

#### 161. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1779-L1780` → after: `L13614-L13615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13614-L13615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13614-L13615) · [Before (L1779-L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1779-L1780)

```diff
-       get targetPath() {
-         return this._targetPath
+       flush() {
+         this.disarm(), null !== this.value && this.value !== this.sent && (this.sent = this.value, this.echoes.add(this.send(this.value)))
```

#### 162. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1782-L1783` → after: `L13617-L13618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13617-L13618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13617-L13618) · [Before (L1782-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1782-L1783)

```diff
-       get target() {
-         return this._currentActiveTarget
+       clear() {
+         this.disarm(), this.value = null, this.sent = null, this.echoes.clear(), this.down = !1
```

#### 163. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1785-L1786` → after: `L13620-L13623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13620-L13623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13620-L13623) · [Before (L1785-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1785-L1786)

```diff
-       get isAdditive() {
-         return this._host && this._host.isAdditive
+       arm(UU) {
+         this.disarm(), this.timer = setTimeout((() => {
+           this.timer = null, this.flush()
+         }), UU)
```

#### 164. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1788-L1821` → after: `L13625-L13626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13625-L13626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13625-L13626) · [Before (L1788-L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1788-L1821)

```diff
-       constructor(UU, oU, yU, qU) {
-         if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget  … [truncated]
-             key: 0,
-             repeatCount: 0,
-             Uo: this._getCorrectLoopMode()
-           }, this._animation.dataType === OU.d.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = DU.e.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
-           const UU = {
-             frame: 0,
-             value: this._keys[0].value
-           };
-           this._keys.splice(0, 0, UU)
-         }
-         if (this.zT instanceof Array) {
-           let UU = 0;
-           for (const oU of this.zT) this._preparePath(oU, UU), this._getOriginalValues(UU), UU++;
-           this._targetIsArray = !0
- ... (18 more removed lines; see GitHub link above)
+       disarm() {
+         null !== this.timer && (clearTimeout(this.timer), this.timer = null)
```

#### 165. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1823-L1824` → after: `L13628-L13631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13628-L13631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13628-L13631) · [Before (L1823-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1823-L1824)

```diff
-       get animation() {
-         return this._animation
+     }
+     class yx {
+       constructor() {
+         this.pending = new Map
```

#### 166. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1826-L1833` → after: `L13633-L13647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13633-L13647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13633-L13647) · [Before (L1826-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1826-L1833)

```diff
-       reset() {
-         if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
-           if (this.zT instanceof Array) {
-             let UU = 0;
-             for (const oU of this.zT) void 0 !== this._originalValue[UU] && this._setValue(oU, this._activeTargets[UU], this._originalValue[UU], -1, UU), UU++
-           } else void 0 !== this._originalValue[0] && this._setValue(this.zT, this._directTarget, this._originalValue[0], -1, 0);
-         this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
-         for (let UU = 0; UU < this._events.length; UU++) this._events[UU].isDone = !1
+       set(UU, uU, FU) {
+         var tU;
+         const aU = null !== (tU = this.pending.get(UU)) && void 0 !== tU ? tU : {
+           on: uU,
+           echoes: new hx
+         };
+         aU.on = uU, aU.echoes.add(FU), this.pending.set(UU, aU)
+       }
+       shown(UU) {
+         let uU = UU;
+         for (const [FU, {
+             on: tU,
+             echoes: aU
+           }] of this.pending) 0 !== (UU & FU) === tU && aU.agreeCounts() || aU.answered() ? this.pending.delete(FU) : uU = tU ? uU | FU : uU & ~FU;
+         return uU
```

#### 167. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1835-L1836` → after: `L13649-L13652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13649-L13652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13649-L13652) · [Before (L1835-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1835-L1836)

```diff
-       isStopped() {
-         return this._stopped
+       pendingMask() {
+         let UU = 0;
+         for (const uU of this.pending.keys()) UU |= uU;
+         return UU
```

#### 168. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1838-L2016` → after: `L13654-L13663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13654-L13663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13654-L13663) · [Before (L1838-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L1838-L2016)

```diff
-       dispose() {
-         const UU = this._animation.runtimeAnimations.indexOf(this);
-         UU > -1 && this._animation.runtimeAnimations.splice(UU, 1)
-       }
-       setValue(UU, oU) {
-         if (this._targetIsArray)
-           for (let yU = 0; yU < this.zT.length; yU++) {
-             const qU = this.zT[yU];
-             this._setValue(qU, this._activeTargets[yU], UU, oU, yU)
-           } else this._setValue(this.zT, this._directTarget, UU, oU, 0)
-       }
-       _getOriginalValues() {
-         let UU, oU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         const yU = this._activeTargets[oU];
-         if (OU.d.InheritOriginalValueFromActiveAnimations) {
-           const UU = this._scene._activeAnimatables;
- ... (163 more removed lines; see GitHub link above)
+       pendingFor(UU) {
+         let uU = null;
+         for (const [tU, {
+             on: aU,
+             echoes: gU
+           }] of this.pending) {
+           if (void 0 !== UU && 0 !== (UU & tU) === aU) continue;
+           const pU = gU.age();
+           var FU;
+           if (null !== pU) uU = Math.max(null !== (FU = uU) && void 0 !== FU ? FU : 0, pU)
```

#### 169. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2018-L2024` → after: `L13665-L13668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13665-L13668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13665-L13668) · [Before (L2018-L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2018-L2024)

```diff
-         const hU = VU._interpolate(MU, this._animationState);
-         if (this.setValue(hU, DU), nU.length)
-           for (let PU = 0; PU < nU.length; PU++)
-             if (TU >= 0 && MU >= nU[PU].frame && nU[PU].frame >= oU || TU < 0 && MU <= nU[PU].frame && nU[PU].frame <= oU) {
-               const UU = nU[PU];
-               UU.isDone || (UU.onlyOnce && (nU.splice(PU, 1), PU--), UU.isDone = !0, UU.action(MU))
-             } return ZU || (this._stopped = !0), ZU
+         return uU
+       }
+       clear() {
+         this.pending.clear()
```

#### 170. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2029-L2036` → after: `L13672-L13673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13672-L13673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13672-L13673) · [Before (L2029-L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2029-L2036)

```diff
-       get syncRoot() {
-         return this._syncRoot
-       }
-       get masterFrame() {
-         return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
-       }
-       get weight() {
-         return this._weight
+       constructor() {
+         this.dims = null, this.echoes = new hx, this.unmet = null
```

#### 171. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2038-L2039` → after: `L13675-L13677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13675-L13677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13675-L13677) · [Before (L2038-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2038-L2039)

```diff
-       set weight(UU) {
-         this._weight = -1 !== UU ? Math.min(Math.max(UU, 0), 1) : -1
+       shown(UU) {
+         var uU;
+         return this.dims && (zx(this.dims, UU) && this.echoes.agreeCounts() || this.echoes.answered()) && (zx(this.dims, UU) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (uU = this.dims) && void 0 !== uU ? uU : UU
```

#### 172. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2041-L2042` → after: `L13679-L13681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13679-L13681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13679-L13681) · [Before (L2041-L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2041-L2042)

```diff
-       get speedRatio() {
-         return this._speedRatio
+       takeUnmet() {
+         const UU = this.unmet;
+         return this.unmet = null, UU
```

#### 173. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2044-L2048` → after: `L13683-L13684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13683-L13684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13683-L13684) · [Before (L2044-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2044-L2048)

```diff
-       set speedRatio(UU) {
-         for (let oU = 0; oU < this._runtimeAnimations.length; oU++) {
-           this._runtimeAnimations[oU]._prepareForSpeedRatioChange(UU)
-         }
-         this._speedRatio = UU, null !== this._goToFrame && this.goToFrame(this._goToFrame)
+       set(UU, uU) {
+         this.dims = UU, this.echoes.add(uU)
```

#### 174. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2050-L2051` → after: `L13686-L13687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13686-L13687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13686-L13687) · [Before (L2050-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2050-L2051)

```diff
-       get elapsedTime() {
-         return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
+       pendingFor(UU) {
+         return null === this.dims || UU && zx(this.dims, UU) ? null : this.echoes.age()
```

#### 175. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2053-L2082` → after: `L13689-L13690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13689-L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13689-L13690) · [Before (L2053-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2053-L2082)

```diff
-       constructor(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
-           DU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           VU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
-           kU = arguments.length > 6 ? arguments[6] : void 0,
-           MU = arguments.length > 7 ? arguments[7] : void 0,
-           ZU = arguments.length > 8 ? arguments[8] : void 0,
-           nU = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-           TU = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
-         this.target = oU, this.fromFrame = yU, this.toFrame = qU, this.loopAnimation = DU, this.onAnimationEnd = kU, this.onAnimationLoop = ZU, this.isAdditive = nU, this.playOrder = TU, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._ … [truncated]
-       }
-       syncWith(UU) {
-         if (this._syncRoot = UU, UU) {
-           const UU = this._scene._activeAnimatables.indexOf(this);
-           UU > -1 && (this._scene._activeAnimatables.splice(UU, 1), this._scene._activeAnimatables.push(this))
- ... (14 more removed lines; see GitHub link above)
+       clear() {
+         this.dims = null, this.unmet = null, this.echoes.clear()
```

#### 176. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2084-L2088` → after: `L13692-L13700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13692-L13700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13692-L13700) · [Before (L2084-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2084-L2088)

```diff
-       getAnimationByTargetProperty(UU) {
-         const oU = this._runtimeAnimations;
-         for (let yU = 0; yU < oU.length; yU++)
-           if (oU[yU].animation.targetProperty === UU) return oU[yU].animation;
-         return null
+     }
+ 
+     function zx(UU, uU) {
+       return UU[0] === uU[0] && UU[1] === uU[1] && UU[2] === uU[2]
+     }
+     class Jx {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gx;
+         this.now = UU, this.taps = new Map
```

#### 177. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2090-L2094` → after: `L13702-L13706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13702-L13706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13702-L13706) · [Before (L2090-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2090-L2094)

```diff
-       getRuntimeAnimationByTargetProperty(UU) {
-         const oU = this._runtimeAnimations;
-         for (let yU = 0; yU < oU.length; yU++)
-           if (oU[yU].animation.targetProperty === UU) return oU[yU];
-         return null
+       tap(UU, uU, FU) {
+         return !this.busy(UU) && (this.taps.set(UU, {
+           at: this.now(),
+           done: uU
+         }), FU(), !0)
```

#### 178. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2096-L2154` → after: `L13708-L13709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13708-L13709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13708-L13709) · [Before (L2096-L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2096-L2154)

```diff
-       reset() {
-         const UU = this._runtimeAnimations;
-         for (let oU = 0; oU < UU.length; oU++) UU[oU].reset(!0);
-         this._localDelayOffset = null, this._pausedDelay = null
-       }
-       enableBlending(UU) {
-         const oU = this._runtimeAnimations;
-         for (let yU = 0; yU < oU.length; yU++) oU[yU].animation.enableBlending = !0, oU[yU].animation.blendingSpeed = UU
-       }
-       disableBlending() {
-         const UU = this._runtimeAnimations;
-         for (let oU = 0; oU < UU.length; oU++) UU[oU].animation.enableBlending = !1
-       }
-       goToFrame(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const yU = this._runtimeAnimations;
- ... (43 more removed lines; see GitHub link above)
+       settle(UU) {
+         for (const [uU, FU] of [...this.taps]) FU.done(UU) && this.taps.delete(uU)
```

#### 179. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2156-L2161` → after: `L13711-L13713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13711-L13713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13711-L13713) · [Before (L2156-L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2156-L2161)

```diff
-       async waitAsync() {
-         return await new Promise((UU => {
-           this.onAnimationEndObservable.add((() => {
-             UU(this)
-           }), void 0, void 0, this, !0)
-         }))
+       busy(UU) {
+         const uU = this.taps.get(UU);
+         return !!uU && (!(this.now() - uU.at >= va.d) || (this.taps.delete(UU), !1))
```

#### 180. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2163-L2178` → after: `L13715-L13717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13715-L13717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13715-L13717) · [Before (L2163-L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2163-L2178)

```diff
-       _animate(UU) {
-         if (this.xT) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = UU), !0;
-         if (null === this._localDelayOffset ? (this._localDelayOffset = UU, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += UU - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.sp … [truncated]
-         this._previousWeight = this._weight;
-         let oU = !1;
-         const yU = this._runtimeAnimations;
-         let qU;
-         for (qU = 0; qU < yU.length; qU++) {
-           const RU = yU[qU].animate(UU - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
-           oU = oU || RU
-         }
-         if (this.animationStarted = oU, !oU) {
-           if (this.disposeOnEnd)
-             for (qU = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(qU, 1), qU = 0; qU < yU.length; qU++) yU[qU].dispose();
-           this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
-         }
+       busyIds() {
+         const UU = new Set;
+         for (const uU of [...this.taps.keys()]) this.busy(uU) && UU.add(uU);
```

#### 181. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2184-L2223` → after: `L13730-L13734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13730-L13734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13730-L13734) · [Before (L2184-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2184-L2223)

```diff
-       if (0 === UU.totalWeight && 0 === UU.totalAdditiveWeight) return UU.originalValue;
-       let oU = 1;
-       const yU = DU.l.cp[0],
-         qU = DU.l.cp[1],
-         RU = DU.l.Quaternion[0];
-       let VU = 0;
-       const kU = UU.animations[0],
-         MU = UU.originalValue;
-       let ZU, nU = !1;
-       if (UU.totalWeight < 1) ZU = 1 - UU.totalWeight, MU.decompose(qU, RU, yU);
-       else {
-         if (VU = 1, oU = UU.totalWeight, ZU = kU.weight / oU, 1 == ZU) {
-           if (!UU.totalAdditiveWeight) return kU.currentValue;
-           nU = !0
-         }
-         kU.currentValue.decompose(qU, RU, yU)
- ... (24 more removed lines; see GitHub link above)
+       const uU = UU.baf2RxNeed.map((UU => {
+         let [uU, FU] = UU;
+         return [uU, FU]
+       }));
+       return JSON.stringify([UU.baf2RxFormed, uU, UU.baf2RxBad, UU.baf2RxCells])
```

#### 182. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2227-L2254` → after: `L13738-L13740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13738-L13740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13738-L13740) · [Before (L2227-L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2227-L2254)

```diff
-       if (0 === UU.totalWeight && 0 === UU.totalAdditiveWeight) return oU;
-       const yU = UU.animations[0],
-         qU = UU.originalValue;
-       let RU = oU;
-       if (0 === UU.totalWeight && UU.totalAdditiveWeight > 0) RU.Av(qU);
-       else if (1 === UU.animations.length) {
-         if (DU.h.SlerpToRef(qU, yU.currentValue, Math.min(1, UU.totalWeight), RU), 0 === UU.totalAdditiveWeight) return RU
-       } else if (UU.animations.length > 1) {
-         let yU, VU, kU = 1;
-         if (UU.totalWeight < 1) {
-           const oU = 1 - UU.totalWeight;
-           yU = [], VU = [], yU.push(qU), VU.push(oU)
-         } else {
-           if (2 === UU.animations.length && (DU.h.SlerpToRef(UU.animations[0].currentValue, UU.animations[1].currentValue, UU.animations[1].weight / UU.totalWeight, oU), 0 === UU.totalAdditiveWeight)) return oU;
-           yU = [], VU = [], kU = UU.totalWeight
-         }
- ... (12 more removed lines; see GitHub link above)
+       const FU = 0 !== (uU & ZU),
+         tU = 0 !== (UU.baf2RxFlags & ZU);
+       return !FU || tU || "running" !== UU.baf2RxState && "idle" !== UU.baf2RxState ? !FU && tU && "scram" === UU.baf2RxState && UU.baf2RxFuel > 0 ? "idle" : UU.baf2RxState : "scram"
```

#### 183. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2257-L2424` → after: `L13743-L13744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13743-L13744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13743-L13744) · [Before (L2257-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2257-L2424)

```diff
-     function HU(UU, oU) {
-       oU && (oU.prototype.copyAnimationRange = function(UU, oU, yU) {
-         let qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         0 === this.animations.length && (this.animations.push(new OU.d(this.name, "_matrix", UU.animations[0].framePerSecond, OU.d.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
-         const DU = UU.animations[0].getRange(oU);
-         if (!DU) return !1;
-         const VU = DU.from,
-           kU = DU.to,
-           MU = UU.animations[0].getKeys(),
-           ZU = UU.length,
-           nU = UU.getParent(),
-           TU = this.getParent(),
-           hU = qU && nU && ZU && this.length && ZU !== this.length,
-           PU = hU && TU && nU ? TU.length / nU.length : 1,
-           pU = qU && !TU && RU && (1 !== RU.x || 1 !== RU.y || 1 !== RU.z),
- ... (152 more removed lines; see GitHub link above)
+     function Qx(UU) {
+       return JSON.stringify([UU.baf2BatFormed, UU.baf2BatNeed, UU.baf2BatBad])
```

#### 184. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2426-L2446` → after: `L13746-L13752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13746-L13752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13746-L13752) · [Before (L2426-L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2426-L2446)

```diff
-     YU.ProcessPausedAnimatables = !1;
-     var bU, xU = yU(39985),
-       NU = yU(43595),
-       zU = yU(43262);
-     class vU extends NU.b {
-       get _matrix() {
-         return this._compose(), this._localMatrix
-       }
-       set _matrix(UU) {
-         (UU.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.Av(UU), this._markAsDirtyAndDecompose())
-       }
-       constructor(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           VU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
- ... (5 more removed lines; see GitHub link above)
+ 
+     function rx(UU) {
+       return UU.join(",")
+     }
+     class Ix {
+       constructor() {
+         this.listeners = new Set
```

#### 185. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2448-L2449` → after: `L13754-L13757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13754-L13757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13754-L13757) · [Before (L2448-L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2448-L2449)

```diff
-       getSkeleton() {
-         return this._skeleton
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         }
```

#### 186. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2451-L2452` → after: `L13759-L13760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13759-L13760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13759-L13760) · [Before (L2451-L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2451-L2452)

```diff
-       get parent() {
-         return this._parentNode
+       notify() {
+         for (const UU of this.listeners) UU()
```

#### 187. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2454-L2455` → after: `L13762-L13763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13762-L13763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13762-L13763) · [Before (L2454-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2454-L2455)

```diff
-       getParent() {
-         return this.parent
+       clear() {
+         this.listeners.clear()
```

#### 188. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2457-L2458` → after: `L13765-L13768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13765-L13768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13765-L13768) · [Before (L2457-L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2457-L2458)

```diff
-       getChildren() {
-         return this.children
+     }
+     class kx {
+       constructor() {
+         this.lastAt = -1 / 0, this.lastUntil = -1 / 0
```

#### 189. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2460-L2461` → after: `L13770-L13771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13770-L13771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13770-L13771) · [Before (L2460-L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2460-L2461)

```diff
-       getIndex() {
-         return null === this._index ? this.getSkeleton().bones.indexOf(this) : this._index
+       heard(UU, uU) {
+         this.lastAt = UU, this.lastUntil = UU + uU
```

#### 190. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2463-L2464` → after: `L13773-L13774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13773-L13774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13773-L13774) · [Before (L2463-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2463-L2464)

```diff
-       set parent(UU) {
-         this.setParent(UU)
+       answered(UU) {
+         return this.lastAt >= UU || UU < this.lastUntil
```

#### 191. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2466-L2472` → after: `L13776-L13790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13776-L13790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13776-L13790) · [Before (L2466-L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2466-L2472)

```diff
-       setParent(UU) {
-         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (this.parent !== UU) {
-           if (this.parent) {
-             const UU = this.parent.children.indexOf(this); - 1 !== UU && this.parent.children.splice(UU, 1)
-           }
-           this._parentNode = UU, this.parent && this.parent.children.push(this), oU && this._updateAbsoluteBindMatrices(), this.VDU()
+     }
+     class Bx {
+       constructor(UU, uU) {
+         this.send = UU, this.now = uU, this.hold = new cx, this.picked = null, this.notTaken = null
+       }
+       shown(UU) {
+         const uU = this.hold.shown(UU);
+         if (this.hold.takeUnmet() && this.picked) {
+           var FU;
+           const {
+             plans: uU,
+             ctrl: tU,
+             at: aU
+           } = this.picked;
+           this.picked = null, uU.unpredict(tU), null === (FU = this.notTaken) || void 0 === FU || FU.call(this, UU, aU)
```

#### 192. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2475-L2482` → after: `L13794-L13795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13794-L13795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13794-L13795) · [Before (L2475-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2475-L2482)

```diff
-       getLocalMatrix() {
-         return this._compose(), this._localMatrix
-       }
-       getBindMatrix() {
-         return this._bindMatrix
-       }
-       getBaseMatrix() {
-         return this.getBindMatrix()
+       pendingFor(UU) {
+         return this.hold.pendingFor(UU)
```

#### 193. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2484-L2485` → after: `L13797-L13802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13797-L13802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13797-L13802) · [Before (L2484-L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2484-L2485)

```diff
-       getRestMatrix() {
-         return this._restMatrix
+       hK(UU, uU, FU) {
+         UU.predictSize(uU, FU), this.picked = {
+           plans: UU,
+           ctrl: uU,
+           at: this.now()
+         }, this.send(SU(uU, "plan", ...FU)), this.hold.set(FU, new Px(this.now))
```

#### 194. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2487-L2488` → after: `L13804-L13805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13804-L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13804-L13805) · [Before (L2487-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2487-L2488)

```diff
-       getRestPose() {
-         return this.getRestMatrix()
+       clear() {
+         this.hold.clear(), this.picked = null
```

#### 195. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2490-L2491` → after: `L13807-L13811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13807-L13811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13807-L13811) · [Before (L2490-L2491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2490-L2491)

```diff
-       setRestMatrix(UU) {
-         this._restMatrix.Av(UU)
+     }
+     class Mx {
+       constructor(UU, uU, FU) {
+         let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Sx;
+         this.plans = UU, this.readInterior = uU, this.sendRequest = FU, this.now = tU, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new yx, this.throttle = void 0, this.oneShots = void 0, th … [truncated]
```

#### 196. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2493-L2494` → after: `L13813-L13814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13813-L13814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13813-L13814) · [Before (L2493-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2493-L2494)

```diff
-       setRestPose(UU) {
-         this.setRestMatrix(UU)
+       set(UU) {
+         !UU.baf2RxOpen && this.raw && rx(this.raw.baf2RxAt) === rx(UU.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(UU), this.ao(UU)
```

#### 197. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2496-L2497` → after: `L13816-L13817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13816-L13817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13816-L13817) · [Before (L2496-L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2496-L2497)

```diff
-       getBindPose() {
-         return this.getBindMatrix()
+       get() {
+         return this.view
```

#### 198. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2499-L2500` → after: `L13819-L13820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13819-L13820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13819-L13820) · [Before (L2499-L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2499-L2500)

```diff
-       setBindMatrix(UU) {
-         this.RqU(UU)
+       onSizeNotTaken(UU) {
+         this.size.notTaken = UU
```

#### 199. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2502-L2503` → after: `L13822-L13823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13822-L13823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13822-L13823) · [Before (L2502-L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2502-L2503)

```diff
-       setBindPose(UU) {
-         this.setBindMatrix(UU)
+       resize(UU) {
+         this.raw && (this.size.hK(this.plans, this.raw.baf2RxAt, UU), this.ao(this.raw))
```

#### 200. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2505-L2506` → after: `L13825-L13828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13825-L13828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13825-L13828) · [Before (L2505-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2505-L2506)

```diff
-       getFinalMatrix() {
-         return this._finalMatrix
+       toggleStarter() {
+         if (!this.raw) return;
+         const UU = this.raw.baf2RxAt;
+         this.plans.setStarter(UU, !this.plans.showsStarter(UU)), this.ao(this.raw)
```

#### 201. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2508-L2509` → after: `L13830-L13831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13830-L13831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13830-L13831) · [Before (L2508-L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2508-L2509)

```diff
-       getWorldMatrix() {
-         return this.getFinalMatrix()
+       toggleGuide() {
+         this.plans.setGuide(!this.plans.guideOn()), this.raw && this.ao(this.raw)
```

#### 202. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2511-L2517` → after: `L13833-L13834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13833-L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13833-L13834) · [Before (L2511-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2511-L2517)

```diff
-       returnToRest() {
-         if (this._linkedTransformNode) {
-           const UU = DU.l.cp[0],
-             oU = DU.l.Quaternion[0],
-             yU = DU.l.cp[1];
-           this.getRestMatrix().decompose(UU, oU, yU), this._linkedTransformNode.position.Av(yU), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? DU.h.Identity(), this._linkedTransformNode.rotationQuaternion.Av(oU), this._linkedTransf … [truncated]
-         } else this._matrix = this._restMatrix
+       confirmOverdrive() {
+         this.odConfirmed = !0, this.raw && this.ao(this.raw)
```

#### 203. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2519-L2520` → after: `L13836-L13840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13836-L13840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13836-L13840) · [Before (L2519-L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2519-L2520)

```diff
-       getAbsoluteInverseBindMatrix() {
-         return this._absoluteInverseBindMatrix
+       send(UU) {
+         if (this.raw) {
+           for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
+           this.sendRequest(SU(this.raw.baf2RxAt, UU, ...FU))
+         }
```

#### 204. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2522-L2523` → after: `L13842-L13848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13842-L13848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13842-L13848) · [Before (L2522-L2523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2522-L2523)

```diff
-       getInvertedAbsoluteTransform() {
-         return this.getAbsoluteInverseBindMatrix()
+       tap(UU, uU) {
+         this.raw && this.oneShots.tap(UU, function(UU, uU) {
+           if ("start" === UU) return UU => 0 === (UU.baf2RxFlags & ZU);
+           if ("odConfirm" === UU) return UU => 0 !== (UU.baf2RxFlags & jU);
+           const FU = Zx(uU);
+           return UU => Zx(UU) !== FU
+         }(UU, this.raw), uU) && ("start" === UU && (this.startedAt = this.now()), this.ao(this.raw))
```

#### 205. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2525-L2526` → after: `L13850-L13851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13850-L13851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13850-L13851) · [Before (L2525-L2526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2525-L2526)

```diff
-       getAbsoluteMatrix() {
-         return this._skeleton.computeAbsoluteMatrices(), this._absoluteMatrix
+       shutDown() {
+         this.startGuard() || this.setFlag(ZU, !0)
```

#### 206. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2528-L2529` → after: `L13853-L13854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13853-L13854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13853-L13854) · [Before (L2528-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2528-L2529)

```diff
-       getAbsoluteTransform() {
-         return this.getAbsoluteMatrix()
+       startGuard() {
+         return null !== this.startedAt && this.now() - this.startedAt < 400
```

#### 207. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2531-L2532` → after: `L13856-L13859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13856-L13859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13856-L13859) · [Before (L2531-L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2531-L2532)

```diff
-       linkTransformNode(UU) {
-         this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = UU, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
+       setFlag(UU, uU) {
+         if (!this.raw) return;
+         const FU = UU === ZU ? this.sendEchoed(uU ? "scram" : "start") : this.sendEchoed("od", uU ? 1 : 0);
+         this.flags.set(UU, uU, FU), uU && UU === ZU && this.throttle.assume(0, FU), this.ao(this.raw)
```

#### 208. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2534-L2535` → after: `L13861-L13862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13861-L13862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13861-L13862) · [Before (L2534-L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2534-L2535)

```diff
-       getTransformNode() {
-         return this._linkedTransformNode
+       throttlePress() {
+         this.throttle.press()
```

#### 209. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2537-L2538` → after: `L13864-L13865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13864-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13864-L13865) · [Before (L2537-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2537-L2538)

```diff
-       get position() {
-         return this._decompose(), this.FRU
+       throttleDrag(UU) {
+         this.throttle.drag(UU), this.raw && this.ao(this.raw)
```

#### 210. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2540-L2541` → after: `L13867-L13868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13867-L13868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13867-L13868) · [Before (L2540-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2540-L2541)

```diff
-       set position(UU) {
-         this._decompose(), this.FRU.Av(UU), this._markAsDirtyAndCompose()
+       throttleRelease() {
+         this.throttle.release(), this.raw && this.ao(this.raw)
```

#### 211. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2543-L2544` → after: `L13870-L13871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13870-L13871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13870-L13871) · [Before (L2543-L2544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2543-L2544)

```diff
-       get rotation() {
-         return this.getRotation()
+       subscribe(UU) {
+         return this.listeners.subscribe(UU)
```

#### 212. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2546-L2547` → after: `L13873-L13874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13873-L13874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13873-L13874) · [Before (L2546-L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2546-L2547)

```diff
-       set rotation(UU) {
-         this.setRotation(UU)
+       closed() {
+         this.throttle.release()
```

#### 213. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2549-L2550` → after: `L13876-L13877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13876-L13877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13876-L13877) · [Before (L2549-L2550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2549-L2550)

```diff
-       get rotationQuaternion() {
-         return this._decompose(), this._localRotation
+       dispose() {
+         this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
```

#### 214. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2552-L2553` → after: `L13879-L13881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13879-L13881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13879-L13881) · [Before (L2552-L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2552-L2553)

```diff
-       set rotationQuaternion(UU) {
-         this.setRotationQuaternion(UU)
+       sendEchoed(UU) {
+         for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
+         return this.sendRequest(SU(this.raw.baf2RxAt, UU, ...FU)), new Px(this.now)
```

#### 215. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2555-L2556` → after: `L13883-L13927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13883-L13927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13883-L13927) · [Before (L2555-L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2555-L2556)

```diff
-       get AT() {
-         return this.getScale()
+       ao(UU) {
+         var uU;
+         this.raw = UU;
+         const FU = this.flags.shown(UU.baf2RxFlags),
+           tU = {
+             ...UU,
+             baf2RxFlags: FU,
+             baf2RxTarget: this.throttle.shown(UU.baf2RxTarget),
+             baf2RxState: jx(UU, FU)
+           },
+           aU = this.size.shown(tU.baf2RxDims),
+           gU = this.throttle.pendingFor(),
+           pU = [this.throttle.pendingFor(UU.baf2RxTarget), this.flags.pendingFor(UU.baf2RxFlags), this.size.pendingFor(UU.baf2RxDims)].some((UU => null !== UU)),
+           nU = this.oneShots.busyIds(),
+           NU = tU.baf2RxAt;
+         let dU, AU, oU = null,
+ ... (29 more added lines; see GitHub link above)
```

#### 216. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2558-L2559` → after: `L13929-L13933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13929-L13933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13929-L13933) · [Before (L2558-L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2558-L2559)

```diff
-       set AT(UU) {
-         this.setScale(UU)
+     }
+     class Xx {
+       constructor(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sx;
+         this.plans = UU, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Ix, this.redraw = null, this.size = new Bx(uU, FU), this.oneShots = new Jx(FU)
```

#### 217. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2561-L2562` → after: `L13935-L13936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13935-L13936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13935-L13936) · [Before (L2561-L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2561-L2562)

```diff
-       get animationPropertiesOverride() {
-         return this._skeleton.animationPropertiesOverride
+       set(UU) {
+         !UU.baf2BatOpen && this.view && rx(this.view.status.baf2BatAt) === rx(UU.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(UU), this.ao(UU)
```

#### 218. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2564-L2565` → after: `L13938-L13941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13938-L13941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13938-L13941) · [Before (L2564-L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2564-L2565)

```diff
-       _decompose() {
-         this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = DU.q.Zero(), this._localRotation = DU.h.Zero(), this.FRU = DU.q.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.FRU))
+       tap(UU, uU) {
+         if (!this.view) return;
+         const FU = Qx(this.view.status);
+         this.oneShots.tap(UU, (UU => Qx(UU) !== FU), uU) && this.ao(this.view.status)
```

#### 219. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2567-L2568` → after: `L13943-L13944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13943-L13944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13943-L13944) · [Before (L2567-L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2567-L2568)

```diff
-       _compose() {
-         this._needToCompose && (this._localScaling ? (this._needToCompose = !1, DU.e.ComposeToRef(this._localScaling, this._localRotation, this.FRU, this._localMatrix)) : this._needToCompose = !1)
+       get() {
+         return this.view
```

#### 220. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2570-L2573` → after: `L13946-L13947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13946-L13947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13946-L13947) · [Before (L2570-L2573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2570-L2573)

```diff
-       RqU(UU) {
-         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           yU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         this._bindMatrix.Av(UU), oU && this._updateAbsoluteBindMatrices(), yU ? this._matrix = UU : this.VDU()
+       onSizeNotTaken(UU) {
+         this.size.notTaken = UU
```

#### 221. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2575-L2579` → after: `L13949-L13950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13949-L13950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13949-L13950) · [Before (L2575-L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2575-L2579)

```diff
-       _updateAbsoluteBindMatrices(UU) {
-         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (UU || (UU = this._bindMatrix), this.parent ? UU.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.Av(UU), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), oU)
-           for (let yU = 0; yU < this.children.length; yU++) this.children[yU]._updateAbsoluteBindMatrices();
-         this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
+       resize(UU) {
+         this.view && (this.size.hK(this.plans, this.view.status.baf2BatAt, UU), this.ao(this.view.status))
```

#### 222. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2581-L2582` → after: `L13952-L13953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13952-L13953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13952-L13953) · [Before (L2581-L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2581-L2582)

```diff
-       VDU() {
-         return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
+       toggleGuide() {
+         this.plans.setGuide(!this.plans.guideOn()), this.view && this.ao(this.view.status)
```

#### 223. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2584-L2585` → after: `L13955-L13956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13955-L13956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13955-L13956) · [Before (L2584-L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2584-L2585)

```diff
-       _markAsDirtyAndCompose() {
-         this.VDU(), this._needToCompose = !0
+       subscribe(UU) {
+         return this.listeners.subscribe(UU)
```

#### 224. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2587-L2588` → after: `L13958-L13959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13958-L13959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13958-L13959) · [Before (L2587-L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2587-L2588)

```diff
-       _markAsDirtyAndDecompose() {
-         this.VDU(), this._needToDecompose = !0
+       dispose() {
+         this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
```

#### 225. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2590-L2707` → after: `L13961-L13972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13961-L13972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13961-L13972) · [Before (L2590-L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2590-L2707)

```diff
-       _updatePosition(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           yU = arguments.length > 2 ? arguments[2] : void 0,
-           qU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         const RU = this.getLocalMatrix();
-         if (0 == oU) qU ? (RU.addAtIndex(12, UU.x), RU.addAtIndex(13, UU.y), RU.addAtIndex(14, UU.z)) : RU.setTranslationFromFloats(UU.x, UU.y, UU.z);
-         else {
-           const oU = vU._TmpMats[0],
-             VU = vU._TmpVecs[0];
-           this.parent ? (oU.Av(this.parent.getAbsoluteMatrix()), yU && oU.multiplyToRef(yU.getWorldMatrix(), oU)) : DU.e.IdentityToRef(oU), qU && oU.setTranslationFromFloats(0, 0, 0), oU.invert(), DU.q.TransformCoordinatesToRef(UU, oU, VU), qU ? (RU.addAtIndex(12, VU.x), RU.addAt … [truncated]
-         }
-         this._markAsDirtyAndDecompose()
-       }
-       translate(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           yU = arguments.length > 2 ? arguments[2] : void 0;
- ... (102 more removed lines; see GitHub link above)
+       ao(UU) {
+         const uU = this.size.shown(UU.baf2BatDims),
+           FU = this.oneShots.busyIds();
+         this.view = {
+           status: UU,
+           dims: uU,
+           capacity: UN(uU, UU.baf2BatDims) ? UU.baf2BatCapacity : Xn(...uU),
+           guide: this.plans.guideOn(),
+           busy: FU
+         }, this.listeners.notify(), FU.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
+           this.redraw = null, this.view && this.ao(this.view.status)
+         }), 250))
```

#### 226. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2709-L2723` → after: `L13974-L13988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13974-L13988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13974-L13988) · [Before (L2709-L2723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2709-L2723)

```diff
-       SF() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         const yU = DU.q.Zero();
-         return this.getPositionToRef(UU, oU, yU), yU
-       }
-       getPositionToRef() {
-         let UU = arguments.length > 1 ? arguments[1] : void 0,
-           oU = arguments.length > 2 ? arguments[2] : void 0;
-         if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
-           const UU = this.getLocalMatrix();
-           oU.x = UU.m[12], oU.y = UU.m[13], oU.z = UU.m[14]
-         } else {
-           const yU = vU._TmpMats[0].Av(this.getAbsoluteMatrix());
-           UU && yU.multiplyToRef(UU.getWorldMatrix(), yU), oU.x = yU.m[12], oU.y = yU.m[13], oU.z = yU.m[14]
+     }
+     const Rx = "buildAFactory2Game:";
+ 
+     function fx() {
+       var UU;
+       const uU = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
+       if (!uU) return null;
+       const FU = uU.querySelector(".ExitButton");
+       return function(UU, uU) {
+         const FU = uU ? uU.left - 8 : UU.right;
+         return {
+           left: UU.left,
+           top: UU.top,
+           width: Math.max(0, FU - UU.left),
+           height: UU.height
```

#### 227. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2725-L2739` → after: `L13990-L14013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR13990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L13990-L14013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L13990-L14013) · [Before (L2725-L2739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2725-L2739)

```diff
-       }
-       getAbsolutePosition() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         const oU = DU.q.Zero();
-         return this.getPositionToRef(1, UU, oU), oU
-       }
-       getAbsolutePositionToRef(UU, oU) {
-         this.getPositionToRef(1, UU, oU)
-       }
-       computeAbsoluteMatrices() {
-         if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
-         else {
-           this._absoluteMatrix.Av(this._localMatrix);
-           const UU = this._skeleton.getPoseMatrix();
-           UU && this._absoluteMatrix.multiplyToRef(UU, this._absoluteMatrix)
+       }(uU.getBoundingClientRect(), null !== (UU = null === FU || void 0 === FU ? void 0 : FU.getBoundingClientRect()) && void 0 !== UU ? UU : null)
+     }
+     const lx = (0, tU.memo)((function(UU) {
+       let {
+         store: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, Wa.C)(), [aU, gU] = (0, tU.useState)((() => uU.get())), [pU, nU] = (0, tU.useState)((() => performance.now()));
+       (0, tU.useEffect)((() => (gU(uU.get()), uU.subscribe((() => {
+         gU(uU.get()), nU(performance.now())
+       })))), [uU]);
+       const {
+         alarm: NU,
+         boomAt: dU
+       } = aU, AU = null !== NU && null !== NU.secs, [oU, WU] = (0, tU.useState)(null);
+ ... (8 more added lines; see GitHub link above)
```

#### 228. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2741-L2785` → after: `L14015-L14024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14015-L14024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14015-L14024) · [Before (L2741-L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2741-L2785)

```diff
-         const UU = this.children,
-           oU = UU.length;
-         for (let yU = 0; yU < oU; yU++) UU[yU].computeAbsoluteMatrices()
-       }
-       computeAbsoluteTransforms() {
-         this.computeAbsoluteMatrices()
-       }
-       roU(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         const yU = DU.q.Zero();
-         return this.getDirectionToRef(UU, oU, yU), yU
-       }
-       getDirectionToRef(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           yU = arguments.length > 2 ? arguments[2] : void 0;
-         const qU = vU._TmpMats[0].Av(this.getAbsoluteMatrix());
- ... (29 more removed lines; see GitHub link above)
+       }), [AU]);
+       const [KU, xU] = (0, tU.useState)(!1);
+       return (0, tU.useEffect)((() => {
+         if (dU === -1 / 0) return;
+         xU(!0);
+         const UU = setTimeout((() => {
+           xU(!1)
+         }), 1300);
+         return () => {
+           clearTimeout(UU)
```

#### 229. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2788-L2797` → after: `L14053-L14058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14053-L14058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14053-L14058) · [Before (L2788-L2797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2788-L2797)

```diff
-       getRotationMatrix() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           oU = arguments.length > 1 ? arguments[1] : void 0;
-         const yU = DU.e.Identity();
-         return this.getRotationMatrixToRef(UU, oU, yU), yU
-       }
-       getRotationMatrixToRef() {
-         let UU = arguments.length > 1 ? arguments[1] : void 0,
-           oU = arguments.length > 2 ? arguments[2] : void 0;
-         if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(oU);
+       ub(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         const FU = UU.baf2RxAlarmAt.join(",");
+         let tU = this.snapshot.boomAt;
+         if (UU.baf2RxAlarmBoom) this.byReactor.delete(FU), tU = uU;
+         else if (UU.baf2RxAlarmDamage <= 0) this.byReactor.delete(FU);
```

#### 230. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2799-L2801` → after: `L14060-L14066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14060-L14066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14060-L14066) · [Before (L2799-L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2799-L2801)

```diff
-           const yU = vU._TmpMats[0],
-             qU = this.getAbsoluteMatrix();
-           UU ? qU.multiplyToRef(UU.getWorldMatrix(), yU) : yU.Av(qU), yU.multiplyAtIndex(0, this._scalingDeterminant), yU.multiplyAtIndex(1, this._scalingDeterminant), yU.multiplyAtIndex(2, this._scalingDeterminant), yU.getRotationMatrixToRef(oU)
+           var aU;
+           this.byReactor.set(FU, {
+             damage: UU.baf2RxAlarmDamage,
+             secs: null !== (aU = UU.baf2RxAlarmSecs) && void 0 !== aU ? aU : null,
+             hot: !0 === UU.baf2RxAlarmHot,
+             receivedAt: uU
+           })
```

#### 231. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2804-L2813` → after: `L14070-L14073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14070-L14073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14070-L14073) · [Before (L2804-L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2804-L2813)

```diff
-       getAbsolutePositionFromLocal(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         const yU = DU.q.Zero();
-         return this.getAbsolutePositionFromLocalToRef(UU, oU, yU), yU
-       }
-       getAbsolutePositionFromLocalToRef(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           yU = arguments.length > 2 ? arguments[2] : void 0;
-         const qU = vU._TmpMats[0].Av(this.getAbsoluteMatrix());
-         oU && qU.multiplyToRef(oU.getWorldMatrix(), qU), DU.q.TransformCoordinatesToRef(UU, qU, yU)
+       retain(UU) {
+         let uU = !1;
+         for (const FU of [...this.byReactor.keys()]) UU.has(FU) || (this.byReactor.delete(FU), uU = !0);
+         uU && this.ao(this.snapshot.boomAt)
```

#### 232. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2815-L2818` → after: `L14075-L14076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14075-L14076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14075-L14076) · [Before (L2815-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2815-L2818)

```diff
-       getLocalPositionFromAbsolute(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         const yU = DU.q.Zero();
-         return this.getLocalPositionFromAbsoluteToRef(UU, oU, yU), yU
+       has(UU) {
+         return this.byReactor.has(UU)
```

#### 233. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2820-L2824` → after: `L14078-L14079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14078-L14079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14078-L14079) · [Before (L2820-L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2820-L2824)

```diff
-       getLocalPositionFromAbsoluteToRef(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           yU = arguments.length > 2 ? arguments[2] : void 0;
-         const qU = vU._TmpMats[0].Av(this.getAbsoluteMatrix());
-         oU && qU.multiplyToRef(oU.getWorldMatrix(), qU), qU.invert(), DU.q.TransformCoordinatesToRef(UU, qU, yU)
+       get() {
+         return this.snapshot
```

#### 234. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2826-L2827` → after: `L14081-L14084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14081-L14084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14081-L14084) · [Before (L2826-L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2826-L2827)

```diff
-       setCurrentPoseAsRest() {
-         this.setRestMatrix(this.getLocalMatrix())
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         }
```

#### 235. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2830-L2836` → after: `L14087-L14096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14087-L14096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14087-L14096) · [Before (L2830-L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2830-L2836)

```diff
-         this._linkedTransformNode = null;
-         const UU = this._skeleton.bones.indexOf(this);
-         if (-1 !== UU && this._skeleton.bones.splice(UU, 1), this._parentNode && this._parentNode.children) {
-           const UU = this._parentNode.children,
-             oU = UU.indexOf(this); - 1 !== oU && UU.splice(oU, 1)
-         }
-         super.dispose()
+         this.listeners.clear(), this.byReactor.clear()
+       }
+       ao(UU) {
+         let uU = null;
+         for (const FU of this.byReactor.values())(!uU || FU.damage > uU.damage) && (uU = FU);
+         this.snapshot = {
+           alarm: uU,
+           boomAt: UU
+         };
+         for (const FU of this.listeners) FU()
```

#### 236. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2839-L2880` → after: `L14099-L14110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14099-L14110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14099-L14110) · [Before (L2839-L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2839-L2880)

```diff
-     vU._TmpVecs = (0, xU.c)(2, DU.q.Zero), vU._TmpQuat = DU.h.Identity(), vU._TmpMats = (0, xU.c)(5, DU.e.Identity), (bU = vU.prototype).copyAnimationRange ?? (bU.copyAnimationRange = (0, zU.h)("Bone", "copyAnimationRange"));
-     var tU = yU(43476);
-     let gU = !1;
-     var LU = yU(43351),
-       IU = yU(43693),
-       BU = yU(43704),
-       jU = yU(43699),
-       SU = yU(43512);
- 
-     function dU(UU, oU) {
-       const yU = (0, PU.RandomRange)(0, 1);
-       nU.e.LerpToRef(oU.color1, oU.color2, yU, UU.color)
-     }
- 
-     function uU(UU, oU) {
-       oU.colorDead.subtractToRef(UU.color, oU._colorDiff), oU._colorDiff.scaleToRef(1 / UU.lifeTime, UU.colorStep)
- ... (26 more removed lines; see GitHub link above)
+     const Tx = {
+       formed: {
+         colour: [1, 1, .85],
+         ms: 1200,
+         thick: .18
+       },
+       on: {
+         colour: [.45, 1, .35],
+         ms: 900,
+         thick: .14
+       }
+     };
```

#### 237. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2882-L2883` → after: `L14112-L14113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14112-L14113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14112-L14113) · [Before (L2882-L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2882-L2883)

```diff
-     function fU(UU, oU) {
-       oU.particleEmitterType.startDirectionFunction(oU._emitterWorldMatrix, UU.direction, UU, oU.isLocal, oU._emitterInverseWorldMatrix)
+     function Hx(UU) {
+       return [UU[0], UU[1], UU[2]]
```

#### 238. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2886-L2887` → after: `L14116-L14117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14116-L14117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14116-L14117) · [Before (L2886-L2887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2886-L2887)

```diff
-     function Uo(UU, oU) {
-       oU.startDirectionFunction(oU._emitterWorldMatrix, UU.direction, UU, oU.isLocal)
+     function mx(UU) {
+       return `${UU[0]},${UU[1]},${UU[2]}`
```

#### 239. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2889-L2891` → after: `L14119-L14214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14119-L14214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14119-L14214) · [Before (L2889-L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2889-L2891)

```diff
- 
-     function oo(UU, oU) {
-       UU._properties.currentVelocityGradient = oU._velocityGradients[0], UU._properties.currentVelocity1 = UU._properties.currentVelocityGradient.getFactor(), oU._velocityGradients.length > 1 ? UU._properties.currentVelocity2 = oU._velocityGradients[1].getFactor() : UU._propertie … [truncated]
+     class wx {
+       constructor(UU) {
+         if (this.plans = UU, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
+             var UU;
+             return {
+               active: this.glows.flatMap((UU => {
+                 let {
+                   record: uU
+                 } = UU;
+                 return uU ? [uU] : []
+               })),
+               log: [...null !== (UU = this.devLog) && void 0 !== UU ? UU : []]
+             }
+           }, this.devLog && "undefined" !== typeof window) {
+           window.baf2Glows = this.devAccessor
+         }
+ ... (80 more added lines; see GitHub link above)
```

#### 240. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2894-L2895` → after: `L14238-L14250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14238-L14250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14238-L14250) · [Before (L2894-L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2894-L2895)

```diff
-     function yo(UU, oU) {
-       UU._properties.currentLimitVelocityGradient = oU._limitVelocityGradients[0], UU._properties.currentLimitVelocity1 = UU._properties.currentLimitVelocityGradient.getFactor(), oU._limitVelocityGradients.length > 1 ? UU._properties.currentLimitVelocity2 = oU._limitVelocityGradi … [truncated]
+     function UL(UU) {
+       return {
+         colours: [UU, UU],
+         alpha: 1,
+         size: [.05, .08],
+         life: [.4, .7],
+         power: [.8, 1.4],
+         lift: -3,
+         spread: .6,
+         count: 2,
+         blendMode: Wn.g.Add,
+         soft: !1
+       }
```

#### 241. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2898-L2901` → after: `L14256-L14258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14256-L14258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14256-L14258) · [Before (L2898-L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2898-L2901)

```diff
-     function qo(UU, oU) {
-       qU.i.GetCurrentGradient(oU._ratio, oU._velocityGradients, ((oU, yU, qU) => {
-         oU !== UU._properties.currentVelocityGradient && (UU._properties.currentVelocity1 = UU._properties.currentVelocity2, UU._properties.currentVelocity2 = yU.getFactor(), UU._properties.currentVelocityGradient = oU), UU._properties.directionScale *= (0, PU.Lerp)(UU._propertie … [truncated]
-       }))
+     function aL(UU) {
+       const uU = Gu[UU];
+       return null === uU.fuelSlot || Hu(uU) ? tL.includes(UU) ? FL : uL : Vx
```

#### 242. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2905-L2909` → after: `L14266-L14375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14266-L14375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14266-L14375) · [Before (L2905-L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2905-L2909)

```diff
-       qU.i.GetCurrentGradient(oU._ratio, oU._limitVelocityGradients, ((yU, qU, RU) => {
-         yU !== UU._properties.currentLimitVelocityGradient && (UU._properties.currentLimitVelocity1 = UU._properties.currentLimitVelocity2, UU._properties.currentLimitVelocity2 = qU.getFactor(), UU._properties.currentLimitVelocityGradient = yU);
-         const DU = (0, PU.Lerp)(UU._properties.currentLimitVelocity1, UU._properties.currentLimitVelocity2, RU);
-         UU.direction.length() > DU && UU.direction.scaleInPlace(oU.limitVelocityDamping)
-       }))
+       const [
+         [FU, tU, aU],
+         [gU, pU, nU]
+       ] = UU.colours;
+       return {
+         texture: UU.soft ? gL : "square_particle",
+         capacity: uU,
+         minLifeTime: UU.life[0] / Yx,
+         maxLifeTime: UU.life[1] / Yx,
+         minEmitPower: UU.power[0] * Yx,
+         maxEmitPower: UU.power[1] * Yx,
+         minSize: UU.size[0],
+         maxSize: UU.size[1],
+         emitRate: 0,
+         gravity: [0, UU.lift * Yx * Yx, 0],
+         dir1: [-UU.spread, 1, -UU.spread],
+ ... (94 more added lines; see GitHub link above)
```

#### 243. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2913` → after: `L14394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14394) · [Before (L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2913)

```diff
-       UU.direction.scaleToRef(UU._properties.directionScale, UU._properties.scaledDirection)
+       return 0 === UU.spots.length ? 0 : Math.min(1 * UU.level, 4)
```

#### 244. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2916-L2917` → after: `L14397-L14398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14397-L14398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14397-L14398) · [Before (L2916-L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2916-L2917)

```diff
-     function Vo(UU, oU) {
-       oU.particleEmitterType.startPositionFunction(oU._emitterWorldMatrix, UU.position, UU, oU.isLocal)
+     function KL(UU) {
+       return 0 === UU.glass.length ? 0 : Math.min(.75 * UU.level, 3)
```

#### 245. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2920-L2921` → after: `L14401-L14402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14401-L14402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14401-L14402) · [Before (L2920-L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2920-L2921)

```diff
-     function ko(UU, oU) {
-       oU.startPositionFunction(oU._emitterWorldMatrix, UU.position, UU, oU.isLocal)
+     function xL(UU) {
+       return `${UU.ctrl.join(",")}:${UU.rot}:${UU.cu},${UU.cv}:${UU.w},${UU.h},${UU.d}`
```

#### 246. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2925` → after: `L14406-L14423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14406-L14423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14406-L14423) · [Before (L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2925)

```diff
-       UU._properties.localPosition ? UU._properties.localPosition.Av(UU.position) : UU._properties.localPosition = UU.position.clone(), DU.q.TransformCoordinatesToRef(UU._properties.localPosition, oU._emitterWorldMatrix, UU.position)
+       const FU = uU.w - 2,
+         tU = uU.h - 2,
+         aU = uU.d - 2,
+         gU = [];
+       for (let pU = 0; pU < FU * tU * aU; pU++) {
+         const nU = pU % FU,
+           NU = Math.floor(pU / FU) % aU,
+           dU = Math.floor(pU / (FU * aU));
+         if (nU > 0 && nU < FU - 1 && NU > 0 && NU < aU - 1 && dU > 0 && dU < tU - 1) continue;
+         const AU = XF(uU, OF(uU, pU)),
+           oU = ox(UU, AU);
+         if (null !== oU && "Fuel Rod" === vF(oU))
+           for (const uU of oL) {
+             const FU = [AU[0] + uU[0], AU[1] + uU[1], AU[2] + uU[2]];
+             bL(UU, FU) && gU.push(qL(FU, uU))
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 247. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2929` → after: `L14427-L14441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14427-L14441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14427-L14441) · [Before (L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2929)

```diff
-       oU.isLocal && UU._properties.localPosition ? (UU._properties.localPosition.addInPlace(UU._properties.scaledDirection), DU.q.TransformCoordinatesToRef(UU._properties.localPosition, oU._emitterWorldMatrix, UU.position)) : UU.position.addInPlace(UU._properties.scaledDirection)
+       const {
+         lo: FU,
+         hi: tU
+       } = oN(uU), aU = [];
+       for (let gU = FU[0]; gU < tU[0]; gU++)
+         for (let uU = FU[1]; uU < tU[1]; uU++) {
+           const pU = gU === FU[0] || gU === tU[0] - 1 || uU === FU[1] || uU === tU[1] - 1 ? 1 : Math.max(1, tU[2] - 1 - FU[2]);
+           for (let nU = FU[2]; nU < tU[2]; nU += pU) {
+             const pU = [gU, uU, nU];
+             if (!bL(UU, pU)) continue;
+             const NU = gU === FU[0] ? oL[1] : gU === tU[0] - 1 ? oL[0] : nU === FU[2] ? oL[5] : nU === tU[2] - 1 ? oL[4] : uU === FU[1] ? oL[3] : oL[2];
+             aU.push(qL(pU, NU))
+           }
+         }
+       return aU
```

#### 248. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2933` → after: `L14445-L14446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14445-L14446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14445-L14446) · [Before (L2933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2933)

```diff
-       UU._properties.currentDragGradient = oU._dragGradients[0], UU._properties.currentDrag1 = UU._properties.currentDragGradient.getFactor(), oU._dragGradients.length > 1 ? UU._properties.currentDrag2 = oU._dragGradients[1].getFactor() : UU._properties.currentDrag2 = UU._propert … [truncated]
+       const FU = ox(UU, uU);
+       return null !== FU && "Reactor Glass" === vF(FU)
```

#### 249. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2937-L2941` → after: `L14450-L14453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14450-L14453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14450-L14453) · [Before (L2937-L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2937-L2941)

```diff
-       qU.i.GetCurrentGradient(oU._ratio, oU._dragGradients, ((oU, yU, qU) => {
-         oU !== UU._properties.currentDragGradient && (UU._properties.currentDrag1 = UU._properties.currentDrag2, UU._properties.currentDrag2 = yU.getFactor(), UU._properties.currentDragGradient = oU);
-         const RU = (0, PU.Lerp)(UU._properties.currentDrag1, UU._properties.currentDrag2, qU);
-         UU._properties.scaledDirection.scaleInPlace(1 - RU)
-       }))
+       return [
+         [UU[0] + .5 + .55 * uU[0], UU[1] + .5 + .55 * uU[1], UU[2] + .5 + .55 * uU[2]],
+         [0 === uU[0] ? .4 : .02, 0 === uU[1] ? .4 : .02, 0 === uU[2] ? .4 : .02]
+       ]
```

#### 250. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2943-L2945` → after: `L14455-L14520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14455-L14520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14455-L14520) · [Before (L2943-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2943-L2945)

```diff
- 
-     function ho(UU, oU) {
-       UU._properties.randomNoiseCoordinates1 && UU._properties.randomNoiseCoordinates2 ? (UU._properties.randomNoiseCoordinates1.KqU(Math.random(), Math.random(), Math.random()), UU._properties.randomNoiseCoordinates2.KqU(Math.random(), Math.random(), Math.random())) : (UU._prope … [truncated]
+     class CL {
+       constructor() {
+         this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
+       }
+       update(UU, uU, FU, tU) {
+         const aU = [],
+           gU = new Set;
+         for (const dU of uU) {
+           var pU, nU, NU;
+           const {
+             box: uU
+           } = dU;
+           if ("reactor" !== dU.kind || dU.level <= 0 || (uU.ctrl[0] - FU[0]) ** 2 + (uU.ctrl[1] - FU[1]) ** 2 + (uU.ctrl[2] - FU[2]) ** 2 > 576) continue;
+           const AU = xL(uU);
+           gU.add(AU);
+           let oU = this.spots.get(AU);
+ ... (50 more added lines; see GitHub link above)
```

#### 251. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2947-L2957` → after: `L14522-L14625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14522-L14625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14522-L14625) · [Before (L2947-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2947-L2957)

```diff
- 
-     function Po(UU, oU) {
-       const yU = oU._noiseTextureData,
-         qU = oU._noiseTextureSize;
-       if (yU && qU && UU._properties.randomNoiseCoordinates1 && UU._properties.randomNoiseCoordinates2) {
-         const RU = oU._fetchR(UU._properties.randomNoiseCoordinates1.x, UU._properties.randomNoiseCoordinates1.y, qU.width, qU.height, yU),
-           VU = oU._fetchR(UU._properties.randomNoiseCoordinates1.z, UU._properties.randomNoiseCoordinates2.x, qU.width, qU.height, yU),
-           kU = oU._fetchR(UU._properties.randomNoiseCoordinates2.y, UU._properties.randomNoiseCoordinates2.z, qU.width, qU.height, yU),
-           MU = DU.l.cp[0],
-           ZU = DU.l.cp[1];
-         MU.KqU((2 * RU - 1) * oU.noiseStrength.x, (2 * VU - 1) * oU.noiseStrength.y, (2 * kU - 1) * oU.noiseStrength.z), MU.scaleToRef(oU._tempScaledUpdateSpeed, ZU), UU.direction.addInPlace(ZU)
+     const vL = [2, 3.2],
+       iL = 1 / 3,
+       sL = 1 / .6,
+       GL = {
+         texture: gL,
+         capacity: Math.ceil(18 * vL[1]) + 4,
+         minLifeTime: vL[0] / sL,
+         maxLifeTime: vL[1] / sL,
+         minEmitPower: 1,
+         maxEmitPower: 1.8333333333333335,
+         minSize: .5,
+         maxSize: .9,
+         emitRate: 0,
+         gravity: [0, .6944444444444445, 0],
+         dir1: [-.2, 1, -.2],
+         dir2: [.2, 1, .2],
+ ... (88 more added lines; see GitHub link above)
```

#### 252. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2962` → after: `L14630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14630) · [Before (L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2962)

```diff
-       oU.gravity.scaleToRef(oU._tempScaledUpdateSpeed, oU._scaledGravity), UU.direction.addInPlace(oU._scaledGravity)
+       return (UU[0] - uU[0]) ** 2 + (UU[1] - uU[1]) ** 2 + (UU[2] - uU[2]) ** 2
```

#### 253. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2964-L2966` → after: `L14632-L14681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14632-L14681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14632-L14681) · [Before (L2964-L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2964-L2966)

```diff
- 
-     function mo(UU, oU) {
-       UU.size = (0, PU.RandomRange)(oU.minSize, oU.maxSize), UU.scale.KqU((0, PU.RandomRange)(oU.minScaleX, oU.maxScaleX), (0, PU.RandomRange)(oU.minScaleY, oU.maxScaleY))
+     class EL {
+       constructor() {
+         this.snapshot = {
+           fuse: null,
+           blast: null
+         }, this.listeners = new Set
+       }
+       ub(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
+         const tU = [UU.baf2BombAt[0], UU.baf2BombAt[1], UU.baf2BombAt[2]],
+           aU = UU.baf2BombR;
+         if (UU.baf2BombBoom) {
+           const UU = Math.hypot(uU[0] - tU[0], uU[1] - tU[1], uU[2] - tU[2]);
+           this.ao({
+             fuse: null,
+             blast: {
+ ... (34 more added lines; see GitHub link above)
```

#### 254. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2969-L2970` → after: `L14735-L14743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14735-L14743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14735-L14743) · [Before (L2969-L2970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2969-L2970)

```diff
-     function Co(UU, oU) {
-       UU._properties.currentSizeGradient = oU._sizeGradients[0], UU._properties.currentSize1 = UU._properties.currentSizeGradient.getFactor(), UU.size = UU._properties.currentSize1, oU._sizeGradients.length > 1 ? UU._properties.currentSize2 = oU._sizeGradients[1].getFactor() : UU … [truncated]
+     function cL(UU) {
+       const uU = Math.min(4, Math.max(1, UU / 32));
+       return {
+         capHeight: Math.min(160, Math.max(40, 5 * UU / 4)),
+         capSpread: Math.min(5 * UU / 8, 24 * uU),
+         capThick: 6 * uU,
+         stemHalfWidth: 3 * uU,
+         puffScale: uU
+       }
```

#### 255. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2972-L2979` → after: `L14745-L14754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14745-L14754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14745-L14754) · [Before (L2972-L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2972-L2979)

```diff
- 
-     function wo(UU, oU) {
-       const yU = oU._actualFrame / oU.targetStopDuration;
-       qU.i.GetCurrentGradient(yU, oU._startSizeGradients, ((yU, qU, RU) => {
-         yU !== oU._currentStartSizeGradient && (oU._currentStartSize1 = oU._currentStartSize2, oU._currentStartSize2 = qU.getFactor(), oU._currentStartSizeGradient = yU);
-         const DU = (0, PU.Lerp)(oU._currentStartSize1, oU._currentStartSize2, RU);
-         UU.scale.scaleInPlace(DU)
-       }))
+     class zL {
+       constructor() {
+         this.ld = !1
+       }
+       hold(UU) {
+         UU.getCameraFar() < 1e3 && (UU.setCameraFar(1e3), this.ld = !0)
+       }
+       release(UU) {
+         this.ld && (this.ld = !1, UU.setCameraFar(null))
+       }
```

#### 256. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2981-L2985` → after: `L14756-L14972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14756-L14972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14756-L14972) · [Before (L2981-L2985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2981-L2985)

```diff
- 
-     function Ko(UU, oU) {
-       qU.i.GetCurrentGradient(oU._ratio, oU._sizeGradients, ((oU, yU, qU) => {
-         oU !== UU._properties.currentSizeGradient && (UU._properties.currentSize1 = UU._properties.currentSize2, UU._properties.currentSize2 = yU.getFactor(), UU._properties.currentSizeGradient = oU), UU.size = (0, PU.Lerp)(UU._properties.currentSize1, UU._properties.currentSize2 … [truncated]
-       }))
+     const JL = 1 / .6,
+       SL = [.2, .1, .2],
+       ZL = [
+         ["cannonFire1", 1, .3],
+         ["cannonFire2", .8, .25]
+       ],
+       jL = {
+         count: 200,
+         fromMs: 0,
+         toMs: 2e4,
+         life: [8, 10],
+         size: [3, 5],
+         blend: Wn.g.Standard,
+         from: [
+           [255, 170, 60, .95],
+           [255, 120, 40, .9]
+ ... (201 more added lines; see GitHub link above)
```

#### 257. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2989` → after: `L14976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14976) · [Before (L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2989)

```diff
-       UU.remapData = new DU.u(0, 1, 0, 1)
+       return [(UU[0] + uU[0]) / 2, (UU[1] + uU[1]) / 2, (UU[2] + uU[2]) / 2, .75 * UU[3]]
```

#### 258. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2992-L3001` → after: `L14979-L14984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14979-L14984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14979-L14984) · [Before (L2992-L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L2992-L3001)

```diff
-     function eo(UU, oU) {
-       oU._colorRemapGradients && oU._colorRemapGradients.length > 0 && qU.i.GetCurrentGradient(oU._ratio, oU._colorRemapGradients, ((oU, yU, qU) => {
-         const RU = (0, PU.Lerp)(oU.factor1, yU.factor1, qU),
-           DU = (0, PU.Lerp)(oU.factor2, yU.factor2, qU);
-         UU.remapData.x = RU, UU.remapData.y = DU - RU
-       })), oU._alphaRemapGradients && oU._alphaRemapGradients.length > 0 && qU.i.GetCurrentGradient(oU._ratio, oU._alphaRemapGradients, ((oU, yU, qU) => {
-         const RU = (0, PU.Lerp)(oU.factor1, yU.factor1, qU),
-           DU = (0, PU.Lerp)(oU.factor2, yU.factor2, qU);
-         UU.remapData.z = RU, UU.remapData.w = DU - RU
-       }))
+     function ML(UU, uU, FU, tU, aU) {
+       try {
+         UU.playSound(uU, FU, tU, aU)
+       } catch (gU) {
+         console.error(gU)
+       }
```

#### 259. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3003-L3013` → after: `L14986-L15026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14986-L15026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14986-L15026) · [Before (L3003-L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3003-L3013)

```diff
- 
-     function so(UU, oU) {
-       const yU = (0, PU.Clamp)(oU._actualFrame / oU.targetStopDuration);
-       qU.i.GetCurrentGradient(yU, oU._lifeTimeGradients, ((oU, qU) => {
-         const RU = oU,
-           DU = qU,
-           VU = RU.getFactor(),
-           kU = DU.getFactor(),
-           MU = (yU - RU.gradient) / (DU.gradient - RU.gradient);
-         UU.lifeTime = (0, PU.Lerp)(VU, kU, MU)
-       })), oU._emitPower = (0, PU.RandomRange)(oU.minEmitPower, oU.maxEmitPower)
+     const XL = {
+         capacity: 720,
+         perS: 100
+       },
+       RL = {
+         capacity: 320,
+         perS: 44
+       };
+     class fL {
+       constructor() {
+         this.zone = null, this.endsAt = 0
+       }
+       start(UU, uU) {
+         this.zone = {
+           centre: [...UU.centre],
+           r: UU.r,
+ ... (25 more added lines; see GitHub link above)
```

#### 260. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3015-L3017` → after: `L15028-L15120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15028-L15120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15028-L15120) · [Before (L3015-L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3015-L3017)

```diff
- 
-     function ro(UU, oU) {
-       UU.lifeTime = (0, PU.RandomRange)(oU.minLifeTime, oU.maxLifeTime), oU._emitPower = (0, PU.RandomRange)(oU.minEmitPower, oU.maxEmitPower)
+     const lL = [5, 7],
+       OL = [24, 8, 24],
+       TL = .5,
+       HL = 1 / .6,
+       mL = [{
+         rgba: [150, 150, 140, .85],
+         share: .7
+       }, {
+         rgba: [120, 225, 90, .9],
+         share: .3
+       }];
+     class wL {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dn.isMobile)();
+         this.state = new fL, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(UU) {
+           return UU ? RL : XL
+ ... (77 more added lines; see GitHub link above)
```

#### 261. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3020-L3021` → after: `L15129-L15131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15129-L15131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15129-L15131) · [Before (L3020-L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3020-L3021)

```diff
-     function ao(UU, oU) {
-       0 === oU._emitPower ? (UU._properties.initialDirection ? UU._properties.initialDirection.Av(UU.direction) : UU._properties.initialDirection = UU.direction.clone(), UU.direction.set(0, 0, 0)) : (UU._properties.initialDirection = null, UU.direction.scaleInPlace(oU._emitPower) … [truncated]
+     function VL(UU) {
+       const uU = /\|rot(\d)/.exec(UU);
+       return YL[uU ? Number(uU[1]) : 1]
```

#### 262. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3024-L3025` → after: `L15137-L15140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15137-L15140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15137-L15140) · [Before (L3024-L3025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3024-L3025)

```diff
-     function Oo(UU, oU) {
-       UU.angularSpeed = (0, PU.RandomRange)(oU.minAngularSpeed, oU.maxAngularSpeed), UU.angle = (0, PU.RandomRange)(oU.minInitialRotation, oU.maxInitialRotation)
+     function Fe(UU) {
+       if (-2 !== UU.count) return null;
+       const uU = YU(UU.item);
+       return null !== uU && ue.has(uU) ? uU : null
```

#### 263. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3028-L3029` → after: `L15143-L15148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15143-L15148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15143-L15148) · [Before (L3028-L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3028-L3029)

```diff
-     function Jo(UU, oU) {
-       UU._properties.currentAngularSpeedGradient = oU._angularSpeedGradients[0], UU.angularSpeed = UU._properties.currentAngularSpeedGradient.getFactor(), UU._properties.currentAngularSpeed1 = UU.angularSpeed, oU._angularSpeedGradients.length > 1 ? UU._properties.currentAngularSp … [truncated]
+     function te(UU) {
+       const {
+         width: uU,
+         height: FU
+       } = (0, Ue.d)(UU).hitBoxDimensions;
+       return .55 / Math.max(uU, FU)
```

#### 264. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3032-L3033` → after: `L15151-L15156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15151-L15156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15151-L15156) · [Before (L3032-L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3032-L3033)

```diff
-     function Go(UU, oU) {
-       UU._properties.initialStartSpriteCellId = oU.startSpriteCellID, UU._properties.initialEndSpriteCellId = oU.endSpriteCellID, UU._properties.initialSpriteCellLoop = oU.spriteCellLoop
+     function ae(UU, uU, FU) {
+       if (!FU) return !1;
+       const tU = UU[0] + .5 - uU[0],
+         aU = UU[1] + .5 - uU[1],
+         gU = UU[2] + .5 - uU[2];
+       return tU * tU + aU * aU + gU * gU <= 576
```

#### 265. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3037` → after: `L15160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15160) · [Before (L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3037)

```diff
-       UU.previousItem = oU.previousItem, UU.nextItem = oU, oU.previousItem && (oU.previousItem.nextItem = UU), oU.previousItem = UU
+       return Math.atan2(UU[0], UU[2]) + Math.PI + uU
```

#### 266. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3041` → after: `L15164-L15165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15164-L15165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15164-L15165) · [Before (L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3041)

```diff
-       UU.previousItem = oU, UU.nextItem = oU.nextItem, oU.nextItem && (oU.nextItem.previousItem = UU), oU.nextItem = UU
+       const FU = 2 * Math.PI;
+       return (UU + FU * uU / 1e4) % FU
```

#### 267. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3043-L3045` → after: `L15167-L15219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15167-L15219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15167-L15219) · [Before (L3043-L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3043-L3045)

```diff
- 
-     function Ao(UU) {
-       UU.previousItem && (UU.previousItem.nextItem = UU.nextItem), UU.nextItem && (UU.nextItem.previousItem = UU.previousItem)
+     class ne {
+       constructor(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
+         this.labels = UU, this.now = uU, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = UU.subscribe((() => {
+           this.sync()
+         }))
+       }
+       onAfterRender(UU, uU) {
+         if (0 === this.farms.size) return;
+         const FU = this.now(),
+           tU = Number.isNaN(this.frameMs) ? 0 : Math.min(FU - this.frameMs, 100);
+         this.frameMs = FU, FU - this.checkedMs >= 1e3 && (this.checkedMs = FU, this.check(UU, uU));
+         for (const aU of this.farms.values()) aU.shown && aU.running && null !== aU.model && tU > 0 && (aU.spin = pe(aU.spin, tU), aU.model.setPose(aU.feet, ge(aU.front, aU.spin)))
+       }
+       dispose() {
+         this.unsubscribe();
+ ... (37 more added lines; see GitHub link above)
```

#### 268. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3047-L3050` → after: `L15221-L15246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15221-L15246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15221-L15246) · [Before (L3047-L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3047-L3050)

```diff
-     var Ho = yU(43750);
-     class bo extends sU {
-       get startDirectionFunction() {
-         return this._startDirectionFunction
+     class Ne {
+       constructor() {
+         this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
+       }
+       onBeams(UU) {
+         var uU;
+         this.island = UU.baf2ColIsland, this.islandSite = (uU = UU.baf2ColSite) && 8 === uU.length ? {
+           spawnXZ: [uU[0], uU[1]],
+           coreXZ: [uU[2], uU[3]],
+           minXZ: [uU[4], uU[5]],
+           maxXZ: [uU[6], uU[7]]
+         } : null, this.views = UU.baf2ColList.map((UU => ({
+           entry: Au(UU)
+         }))), this.beamsVersion++, this.emit()
+       }
+       onStatus(UU) {
+ ... (10 more added lines; see GitHub link above)
```

#### 269. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3052-L3053` → after: `L15248-L15249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15248-L15249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15248-L15249) · [Before (L3052-L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3052-L3053)

```diff
-       set startDirectionFunction(UU) {
-         this._startDirectionFunction !== UU && (this._startDirectionFunction = UU, this._directionCreation.process = UU ? Uo : fU)
+       colliders() {
+         return this.views
```

#### 270. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3055-L3056` → after: `L15251-L15252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15251-L15252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15251-L15252) · [Before (L3055-L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3055-L3056)

```diff
-       get startPositionFunction() {
-         return this._startPositionFunction
+       entries() {
+         return this.views.map((UU => UU.entry))
```

#### 271. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3058-L3059` → after: `L15254-L15264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15254-L15264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15254-L15264) · [Before (L3058-L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3058-L3059)

```diff
-       set startPositionFunction(UU) {
-         this._startPositionFunction !== UU && (this._startPositionFunction = UU, this._positionCreation.process = UU ? ko : Vo)
+       entryAtRoot(UU) {
+         var uU;
+         return null === (uU = this.views.find((uU => {
+           let {
+             entry: FU
+           } = uU;
+           return FU.focus[0] === UU[0] && FU.focus[1] === UU[1] + 1 && FU.focus[2] === UU[2]
+         }))) || void 0 === uU ? void 0 : uU.entry
+       }
+       getStatus() {
+         return this.status
```

#### 272. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3061-L3062` → after: `L15266-L15267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15266-L15267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15266-L15267) · [Before (L3061-L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3061-L3062)

```diff
-       set onDispose(UU) {
-         this._onDisposeObserver && this.fW.remove(this._onDisposeObserver), this._onDisposeObserver = this.fW.add(UU)
+       version() {
+         return this.beamsVersion
```

#### 273. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3064-L3065` → after: `L15269-L15277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15269-L15277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15269-L15277) · [Before (L3064-L3065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3064-L3065)

```diff
-       get FQ() {
-         return this._isDisposed
+       lookLine(UU, uU) {
+         return eN(this.entries(), UU, uU)
+       }
+       lookSource() {
+         return {
+           handles: UU => Ft(UU) >= 0 || tt(UU),
+           line: (UU, uU) => this.lookLine(UU, uU),
+           version: () => this.beamsVersion
+         }
```

#### 274. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3067-L3068` → after: `L15279-L15282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15279-L15282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15279-L15282) · [Before (L3067-L3068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3067-L3068)

```diff
-       get useRampGradients() {
-         return this._useRampGradients
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         }
```

#### 275. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3070-L3079` → after: `L15284-L15285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15284-L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15284-L15285) · [Before (L3070-L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3070-L3079)

```diff
-       set useRampGradients(UU) {
-         this._useRampGradients !== UU && (this._useRampGradients = UU, this._resetEffect(), UU ? (this._rampCreation = {
-           process: Fo,
-           previousItem: null,
-           nextItem: null
-         }, Qo(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
-           process: eo,
-           previousItem: null,
-           nextItem: null
-         }, Qo(this._remapGradientProcessing, this._gravityProcessing))) : (Ao(this._rampCreation), Ao(this._remapGradientProcessing)))
+       dispose() {
+         this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
```

#### 276. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3081-L3082` → after: `L15287-L15288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15287-L15288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15287-L15288) · [Before (L3081-L3082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3081-L3082)

```diff
-       get isLocal() {
-         return this._isLocal
+       emit() {
+         for (const UU of this.listeners) UU()
```

#### 277. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3084-L3089` → after: `L15290-L15321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15290-L15321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15290-L15321) · [Before (L3084-L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3084-L3089)

```diff
-       set isLocal(UU) {
-         this._isLocal !== UU && (this._isLocal = UU, UU ? (this._isLocalCreation = {
-           process: Mo,
-           previousItem: null,
-           nextItem: null
-         }, Qo(this._isLocalCreation, this._positionCreation)) : Ao(this._isLocalCreation))
+     }
+     const de = {
+       positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((UU => … [truncated]
+       indices: [0, 4, 8, 12, 16, 20].flatMap((UU => [UU, UU + 1, UU + 2, UU, UU + 2, UU + 3]))
+     };
+ 
+     function Ae(UU, uU, FU, tU, aU, gU, pU) {
+       let nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
+       const NU = Math.cos(nU),
+         dU = Math.sin(nU),
+         AU = UU.positions.length / 3,
+         {
+           positions: oU,
+           indices: WU
+         } = de;
+       for (let KU = 0; KU < oU.length; KU += 3) {
+ ... (16 more added lines; see GitHub link above)
```

#### 278. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3091-L3092` → after: `L15323-L15341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15323-L15341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15323-L15341) · [Before (L3091-L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3091-L3092)

```diff
-       get particles() {
-         return this._particles
+     }
+     class We {
+       constructor(UU, uU) {
+         this.style = UU, this.perSource = uU, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
+       }
+       setSources(UU) {
+         this.sources = UU, 0 === UU.length && (this.budget = 0)
+       }
+       Bo(UU, uU, FU) {
+         const tU = this.sources.length;
+         if (0 !== tU) {
+           var aU, gU;
+           this.budget = Math.min(this.budget + (aU = tU, gU = this.perSource, Math.min(aU * gU, JN) * uU), 2);
+           for (let uU = 0; uU < tU && this.budget >= 1; uU++) {
+             const uU = this.sources[this.cursor % tU];
+             this.cursor = (this.cursor + 1) % tU;
+ ... (3 more added lines; see GitHub link above)
```

#### 279. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3094-L3095` → after: `L15343-L15345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15343-L15345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15343-L15345) · [Before (L3094-L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3094-L3095)

```diff
-       get shaderLanguage() {
-         return this._shaderLanguage
+       dispose() {
+         var UU;
+         null === (UU = this.particles) || void 0 === UU || UU.dispose(), this.particles = null, this.sources = []
```

#### 280. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3097-L3098` → after: `L15347-L15369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15347-L15369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15347-L15369) · [Before (L3097-L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3097-L3098)

```diff
-       get _isAnimationSheetEnabled() {
-         return this._animationSheetEnabled
+       puff(UU, uU) {
+         let {
+           x: FU,
+           y: tU,
+           z: aU,
+           h: gU,
+           faces: pU
+         } = uU;
+         const nU = function(UU, uU, FU, tU, aU) {
+             const [gU, pU, nU] = aU[Math.floor(Math.random() * aU.length)], NU = .04, dU = (UU, uU, FU) => UU > 0 ? uU + FU + NU : UU < 0 ? uU - NU : uU + .1, AU = (UU, uU, FU) => UU > 0 ? uU + FU + NU : UU < 0 ? uU - NU : uU + FU - .1, oU = [dU(gU, UU, 1), dU(pU, uU, tU), dU(nU, … [truncated]
+             return {
+               pos: [(oU[0] + WU[0]) / 2, (oU[1] + WU[1]) / 2, (oU[2] + WU[2]) / 2],
+               half: [(WU[0] - oU[0]) / 2, (WU[1] - oU[1]) / 2, (WU[2] - oU[2]) / 2],
+               out: [gU, pU, nU]
+             }
+           }(FU, tU, aU, gU, pU),
+ ... (7 more added lines; see GitHub link above)
```

#### 281. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3100-L3105` → after: `L15371-L15381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15371-L15381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15371-L15381) · [Before (L3100-L3105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3100-L3105)

```diff
-       set _isAnimationSheetEnabled(UU) {
-         this._animationSheetEnabled !== UU && (this._animationSheetEnabled = UU, UU ? (this._sheetCreation = {
-           process: Go,
-           previousItem: null,
-           nextItem: null
-         }, Qo(this._sheetCreation, this._colorDeadCreation)) : Ao(this._sheetCreation), this._reset())
+     }
+     const Ke = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1],
+       [0, 1, 0]
+     ];
+     class xe {
+       constructor() {
+         this.green = new We(ZN.green, cN), this.pink = new We(ZN.pink, zN), this.colliders = [], this.lastMs = 0
```

#### 282. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3107-L3108` → after: `L15383-L15408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15383-L15408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15383-L15408) · [Before (L3107-L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3107-L3108)

```diff
-       getActiveCount() {
-         return this._particles.length
+       setSources(UU) {
+         this.colliders = UU;
+         const uU = [],
+           FU = [];
+         for (const tU of UU) {
+           const [UU, aU, gU] = tU.focus;
+           uU.push({
+             x: UU,
+             y: aU - 1,
+             z: gU,
+             h: 2,
+             faces: Ke
+           });
+           for (let uU = 0; uU < 4; uU++) {
+             if (!tU.live[uU]) continue;
+             const [UU, aU, gU] = nt(tU.focus, uU, wF.LASER_D), [pU, , nU] = pt[uU], NU = Ke.filter((UU => UU[0] !== pU || UU[2] !== nU || 0 !== UU[1]));
+ ... (10 more added lines; see GitHub link above)
```

#### 283. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3110-L3111` → after: `L15410-L15415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15410-L15415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15410-L15415) · [Before (L3110-L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3110-L3111)

```diff
-       getClassName() {
-         return "ParticleSystem"
+       onAfterRender(UU) {
+         const uU = performance.now(),
+           FU = 0 === this.lastMs ? 0 : Math.min(uU - this.lastMs, 250) / 1e3;
+         if (this.lastMs = uU, 0 === this.colliders.length || !UU.particlesEnabled()) return;
+         const tU = UU.getCameraPosition();
+         this.green.Bo(UU, FU, tU), this.pink.Bo(UU, FU, tU)
```

#### 284. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3113-L3114` → after: `L15417-L15418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15417-L15418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15417-L15418) · [Before (L3113-L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3113-L3114)

```diff
-       isStopping() {
-         return this._stopped && this.isAlive()
+       dispose() {
+         this.green.dispose(), this.pink.dispose(), this.colliders = []
```

#### 285. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3116-L3118` → after: `L15420-L15437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15420-L15437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15420-L15437) · [Before (L3116-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3116-L3118)

```diff
-       getCustomEffect() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return this._customWrappers[UU]?.effect ?? this._customWrappers[0].effect
+     }
+     const Le = 1.04,
+       ee = oe([1, 120 / 255, 220 / 255]),
+       be = oe([1, .25, .25], .35);
+     class qe {
+       constructor(UU) {
+         this.store = UU, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new xe
+       }
+       onAfterRender(UU) {
+         this.store.version() !== this.builtVersion && this.rebuild(UU);
+         const uU = performance.now();
+         for (const FU of this.beams) {
+           const tU = 1 + .35 * Math.sin(uU / 700 * Math.PI * 2 + FU.phase);
+           UU.setGameMesh(FU.mesh, {
+             scale: [FU.alongX ? 1 : tU, tU, FU.alongX ? tU : 1]
+           })
+ ... (2 more added lines; see GitHub link above)
```

#### 286. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3120-L3122` → after: `L15439-L15440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15439-L15440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15439-L15440) · [Before (L3120-L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3120-L3122)

```diff
-       _getCustomDrawWrapper() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return this._customWrappers[UU] ?? this._customWrappers[0]
+       dispose(UU) {
+         this.clear(UU), this.glow.dispose(), this.builtVersion = -1
```

#### 287. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3124-L3126` → after: `L15442-L15467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15442-L15467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15442-L15467) · [Before (L3124-L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3124-L3126)

```diff
-       setCustomEffect(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this._customWrappers[oU] = new IU.d(this._engine), this._customWrappers[oU].effect = UU, this._customWrappers[oU].drawContext && (this._customWrappers[oU].drawContext.useInstancing = this._useInstancing)
+       rebuild(UU) {
+         this.clear(UU), this.builtVersion = this.store.version();
+         const uU = [];
+         for (const {
+             entry: FU
+           }
+           of this.store.colliders()) FU.on && FU.live.some(Boolean) && (this.addBeams(UU, FU), uU.push(FU)), FU.blockers.length > 0 && this.addMarkers(UU, FU);
+         this.glow.setSources(uU)
+       }
+       addBeams(UU, uU) {
+         const [FU, tU, aU] = uU.focus, gU = yN - .25, pU = (.25 + yN) / 2;
+         for (let nU = 0; nU < 4; nU++) {
+           if (!uU.live[nU]) continue;
+           const [NU, , dU] = pt[nU], AU = 0 !== NU, oU = {
+             positions: [],
+             indices: []
+ ... (10 more added lines; see GitHub link above)
```

#### 288. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3128-L3129` → after: `L15469-L15476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15469-L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15469-L15476) · [Before (L3128-L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3128-L3129)

```diff
-       get onBeforeDrawParticlesObservable() {
-         return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new RU.e), this._onBeforeDrawParticlesObservable
+       addMarkers(UU, uU) {
+         const FU = uU.blockers[0],
+           tU = {
+             positions: [],
+             indices: []
+           };
+         for (const [aU, gU, pU] of uU.blockers) Ae(tU, aU - FU[0] + .5, gU - FU[1] + .5, pU - FU[2] + .5, Le, Le, Le);
+         this.meshes.push(UU.createGameMesh(tU, be, FU))
```

#### 289. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3131-L3132` → after: `L15478-L15480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15478-L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15478-L15480) · [Before (L3131-L3132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3131-L3132)

```diff
-       get vertexShaderName() {
-         return "particles"
+       clear(UU) {
+         for (const uU of this.meshes) UU.disposeGameMesh(uU);
+         this.meshes = [], this.beams = []
```

#### 290. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3134-L3135` → after: `L15482-L15527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15482-L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15482-L15527) · [Before (L3134-L3135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3134-L3135)

```diff
-       get vertexBuffers() {
-         return this._vertexBuffers
+     }
+     const Ce = [.56, .83, 1],
+       ve = [1, .73, .08],
+       ie = [1, .25, .25],
+       se = [.85, .85, .85],
+       Ge = [.3, .45, .6];
+ 
+     function Pe(UU, uU, FU, tU) {
+       let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
+         gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
+       const pU = aU / 2,
+         nU = aU + gU;
+       for (const NU of [-pU, pU])
+         for (const aU of [-pU, pU]) Ae(UU, uU, FU + NU, tU + aU, nU, gU, gU), Ae(UU, uU + NU, FU, tU + aU, gU, nU, gU), Ae(UU, uU + NU, FU + aU, tU, gU, gU, nU)
+     }
+ 
+ ... (30 more added lines; see GitHub link above)
```

#### 291. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3137-L3138` → after: `L15529-L15540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15529-L15540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15529-L15540) · [Before (L3137-L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3137-L3138)

```diff
-       get indexBuffer() {
-         return this._indexBuffer
+       onAfterRender(UU, uU, FU) {
+         var tU;
+         const aU = null === (tU = UU.kaU(uU)) || void 0 === tU ? void 0 : tU.name;
+         if (aU !== VF && aU !== YF) return void("" !== this.shownKey && this.show(UU, "", []));
+         const gU = performance.now();
+         if (gU - this.lastCheckMs >= 200 && (this.lastCheckMs = gU, aU === VF ? this.check(UU, FU) : this.preview(UU, FU)), this.pulses.length > 0) {
+           const uU = 1 + .12 * Math.sin(gU / 1e3 * 1.25 * Math.PI * 2),
+             FU = [uU, uU, uU];
+           for (const tU of this.pulses) UU.setGameMesh(tU, {
+             scale: FU
+           })
+         }
```

#### 292. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3140-L3141` → after: `L15542-L15543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15542-L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15542-L15543) · [Before (L3140-L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3140-L3141)

```diff
-       get noiseTexture() {
-         return this._noiseTexture
+       dispose(UU) {
+         this.clear(UU), this.shownKey = ""
```

#### 293. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3143-L3154` → after: `L15545-L15552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15545-L15552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15545-L15552) · [Before (L3143-L3154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3143-L3154)

```diff
-       set noiseTexture(UU) {
-         if (this.noiseTexture !== UU) {
-           if (this._noiseTexture = UU, !UU) return Ao(this._noiseCreation), void Ao(this._noiseProcessing);
-           this._noiseCreation = {
-             process: ho,
-             previousItem: null,
-             nextItem: null
-           }, Qo(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
-             process: Po,
-             previousItem: null,
-             nextItem: null
-           }, Qo(this._noiseProcessing, this._positionProcessing)
+       check(UU, uU) {
+         const FU = he(UU),
+           tU = [];
+         for (const {
+             entry: gU
+           }
+           of this.store.colliders()) {
+           gU.focus.every(((UU, FU) => Math.abs(UU + .5 - uU[FU]) <= wF.GHOST_REACH)) && tU.push(EN(gU, FU))
```

#### 294. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3156-L3234` → after: `L15554-L15577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15554-L15577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15554-L15577) · [Before (L3156-L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3156-L3234)

```diff
-       }
-       constructor(UU, oU, yU) {
-         let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           VU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           kU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
-           ZU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         gU || (gU = !0, HU(tU.i, vU)), (0, LU.c)(), super(UU), this._emitterInverseWorldMatrix = DU.e.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new DU.q, this.fW = new RU.e, this.onStoppedObservable = new  … [truncated]
-           const oU = this._particles.pop();
-           oU !== UU && oU.copyTo(UU), oU.metadata = null, this._stockParticles.push(oU)
-         }, this._createParticle = () => {
-           let UU;
-           return 0 !== this._stockParticles.length ? (UU = this._stockParticles.pop(), UU._reset()) : UU = new aU(this), this._prepareParticle(UU), UU
-         }, this.paused = !1, this._shadersLoaded = !1, this._capacity = oU, this._epsilon = kU, yU && "Scene" !== yU.getClassName() ? (this._engine = yU, this.defaultProjectionMatrix = DU.e.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = yU || MU. … [truncated]
-           process: ro,
-           previousItem: null,
-           nextItem: null
- ... (63 more removed lines; see GitHub link above)
+         const aU = Ee(tU);
+         aU !== this.shownKey && this.show(UU, aU, tU)
+       }
+       preview(UU, uU) {
+         const FU = UU.getTargetedBlock(),
+           tU = FU ? [FU.Qe[0], FU.Qe[1], FU.Qe[2]] : null,
+           aU = null !== tU && tU.every(((UU, FU) => Math.abs(UU + .5 - uU[FU]) <= 8)),
+           gU = this.store.site(),
+           pU = aU && gU ? function(UU, uU, FU) {
+             const tU = gt(UU);
+             if (!tU.every(uU)) return null;
+             const aU = At(UU, FU);
+             return {
+               column: tU,
+               spots: EN({
+                 focus: tU[1],
+ ... (8 more added lines; see GitHub link above)
```

#### 295. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3236-L3245` → after: `L15579-L15593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15579-L15593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15579-L15593) · [Before (L3236-L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3236-L3245)

```diff
-             this._ratio = qU.age / qU.lifeTime, qU._properties.directionScale = this._tempScaledUpdateSpeed;
-             let DU = this._updateQueueStart;
-             for (; DU;) DU.process(qU, this), DU = DU.nextItem;
-             if (this._isAnimationSheetEnabled && !ZU && qU.updateCellIndex(), qU._inheritParticleInfoToSubEmitters(), qU.age >= qU.lifeTime) {
-               if (this._emitFromParticle(qU), qU._properties.attachedSubEmitters) {
-                 for (const UU of qU._properties.attachedSubEmitters) UU.particleSystem.disposeOnStop = !0, UU.particleSystem.stop();
-                 qU._properties.attachedSubEmitters = null
-               }
-               this.recycleParticle(qU), oU && yU--
-             } else;
+           }(tU, he(UU), gU) : null,
+           nU = pU ? [pU.spots] : [],
+           NU = pU ? `preview ${tU.join(",")}|${pU.fits}|${Ee(nU)}` : "";
+         var dU, AU;
+         NU !== this.shownKey && this.show(UU, NU, nU, null !== (dU = null === pU || void 0 === pU ? void 0 : pU.column) && void 0 !== dU ? dU : [], null === (AU = null === pU || void 0 === pU ? void 0 : pU.fits) || void 0 === AU || AU)
+       }
+       show(UU, uU, FU) {
+         let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
+           aU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
+         this.clear(UU), this.shownKey = uU, tU.length > 0 && this.meshes.push(ye(UU, tU, oe(aU ? se : ie)));
+         for (const {
+             free: gU,
+             blocked: pU,
+             gaps: nU,
+             supports: NU
```

#### 296. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3249-L3381` → after: `L15608-L15610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15608-L15610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15608-L15610) · [Before (L3249-L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3249-L3381)

```diff
-       serialize(UU) {
-         throw new Error("Method not implemented.")
-       }
-       clone(UU, oU) {
-         throw new Error("Method not implemented.")
-       }
-       _syncLifeTimeCreation() {
-         this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = so : this._lifeTimeCreation.process = ro
-       }
-       _syncStartSizeCreation() {
-         this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
-           process: wo,
-           previousItem: null,
-           nextItem: null
-         }, Qo(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (Ao(this._startSizeCreation), this._startSizeCreation = null)
-       }
- ... (117 more removed lines; see GitHub link above)
+       clear(UU) {
+         for (const uU of this.meshes) UU.disposeGameMesh(uU);
+         this.meshes = [], this.pulses = []
```

#### 297. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3383-L3384` → after: `L15612-L15615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15612-L15615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15612-L15615) · [Before (L3383-L3384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3383-L3384)

```diff
-       removeRampGradient(UU) {
-         return this._removeGradientAndTexture(UU, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
+     }
+     class ze {
+       constructor() {
+         this.stored = new Map, this.ld = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
```

#### 298. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3386-L3389` → after: `L15617-L15643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15617-L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15617-L15643) · [Before (L3386-L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3386-L3389)

```diff
-       addColorGradient(UU, oU, yU) {
-         this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = XU, this._colorProcessing.process = EU);
-         const RU = new qU.b(UU, oU, yU);
-         return this._colorGradients.push(RU), this._colorGradients.sort(((UU, oU) => UU.gradient < oU.gradient ? -1 : UU.gradient > oU.gradient ? 1 : 0)), this
+       apply(UU) {
+         if (!UU.baf2TermOpen) return !1;
+         UU.baf2TermReset && (this.stored.clear(), this.pending = []);
+         for (const [uU, FU] of UU.baf2TermItems) FU > 0 ? this.stored.set(uU, FU) : this.stored.delete(uU);
+         if (UU.baf2TermHeld && (this.ld = new Map(UU.baf2TermHeld)), this.pending = this.pending.filter((uU => uU.seq > UU.baf2TermAcked)), this.silos = UU.baf2TermSilos, this.readOnly = UU.baf2TermReadOnly, this.pocket = !0 === UU.baf2TermPocket, UU.baf2TermReset) this.resort();
+         else {
+           const UU = new Set(this.order);
+           for (const uU of this.stored.keys()) UU.has(uU) || this.order.push(uU)
+         }
+         return this.changed(), !0
+       }
+       resort() {
+         this.order = [...this.stored.keys()].sort(((UU, uU) => this.amount(uU) - this.amount(UU) || UU.localeCompare(uU))), this.changed()
+       }
+       take(UU, uU) {
+         const FU = nu(UU, this.amount(uU));
+ ... (11 more added lines; see GitHub link above)
```

#### 299. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3391-L3399` → after: `L15645-L15655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15645-L15655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15645-L15655) · [Before (L3391-L3399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3391-L3399)

```diff
-       removeColorGradient(UU) {
-         if (!this._colorGradients) return this;
-         let oU = 0;
-         for (const yU of this._colorGradients) {
-           if (yU.gradient === UU) {
-             this._colorGradients.splice(oU, 1);
-             break
-           }
-           oU++
+       put(UU, uU) {
+         return this.seq++, this.pending.push({
+           seq: this.seq,
+           item: uU,
+           amount: nu(UU, this.heldAmount(uU)),
+           put: !0
+         }), this.changed(), {
+           baf2TerminalAction: "put",
+           baf2TerminalSeq: this.seq,
+           baf2TerminalTake: UU,
+           baf2TerminalItem: uU
```

#### 300. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3403-L3408` → after: `L15658-L15668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15658-L15668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15658-L15668) · [Before (L3403-L3408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3403-L3408)

```diff
-       resetDrawCache() {
-         if (this._drawWrappers) {
-           for (const UU of this._drawWrappers)
-             if (UU)
-               for (const oU of UU) oU?.dispose();
-           this._drawWrappers = []
+       putAll() {
+         this.seq++;
+         for (const UU of this.heldItems()) this.pending.push({
+           seq: this.seq,
+           item: UU,
+           amount: this.heldAmount(UU),
+           put: !0
+         });
+         return this.changed(), {
+           baf2TerminalAction: "putAll",
+           baf2TerminalSeq: this.seq
```

#### 301. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3411-L3412` → after: `L15671-L15675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15671-L15675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15671-L15675) · [Before (L3411-L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3411-L3412)

```diff
-       _fetchR(UU, oU, yU, qU, RU) {
-         return RU[4 * (((UU = .5 * Math.abs(UU) + .5) * yU % yU | 0) + ((oU = .5 * Math.abs(oU) + .5) * qU % qU | 0) * yU)] / 255
+       amount(UU) {
+         var uU;
+         let FU = null !== (uU = this.stored.get(UU)) && void 0 !== uU ? uU : 0;
+         for (const tU of this.pending) tU.item === UU && (FU += tU.put ? tU.amount : -tU.amount);
+         return Math.max(0, FU)
```

#### 302. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3414-L3415` → after: `L15677-L15681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15677-L15681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15677-L15681) · [Before (L3414-L3415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3414-L3415)

```diff
-       _reset() {
-         this._resetEffect()
+       heldAmount(UU) {
+         var uU;
+         let FU = null !== (uU = this.ld.get(UU)) && void 0 !== uU ? uU : 0;
+         for (const tU of this.pending) tU.put && tU.item === UU && (FU -= tU.amount);
+         return Math.max(0, FU)
```

#### 303. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3417-L3418` → after: `L15683-L15685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15683-L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15683-L15685) · [Before (L3417-L3418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3417-L3418)

```diff
-       _resetEffect() {
-         this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayO … [truncated]
+       heldItems() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         return this.order.filter((uU => uU === UU || this.heldAmount(uU) > 0))
```

#### 304. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3420-L3458` → after: `L15687-L15688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15687-L15688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15687-L15688) · [Before (L3420-L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3420-L3458)

```diff
-       _createVertexBuffers() {
-         this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertex … [truncated]
-         const UU = this._engine,
-           oU = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
-         this._vertexData = new Float32Array(this._capacity * oU), this._vertexBuffer = new VU.e(UU, this._vertexData, !0, oU);
-         let yU = 0;
-         const qU = this._vertexBuffer.createVertexBuffer(VU.n.PositionKind, yU, 3, this._vertexBufferSize, this._useInstancing);
-         this._vertexBuffers[VU.n.PositionKind] = qU, yU += 3;
-         const RU = this._vertexBuffer.createVertexBuffer(VU.n.ColorKind, yU, 4, this._vertexBufferSize, this._useInstancing);
-         this._vertexBuffers[VU.n.ColorKind] = RU, yU += 4;
-         const DU = this._vertexBuffer.createVertexBuffer("angle", yU, 1, this._vertexBufferSize, this._useInstancing);
-         this._vertexBuffers.angle = DU, yU += 1;
-         const kU = this._vertexBuffer.createVertexBuffer("size", yU, 2, this._vertexBufferSize, this._useInstancing);
-         if (this._vertexBuffers.size = kU, yU += 2, this._isAnimationSheetEnabled) {
-           const UU = this._vertexBuffer.createVertexBuffer("cellIndex", yU, 1, this._vertexBufferSize, this._useInstancing);
-           this._vertexBuffers.cellIndex = UU, yU += 1
- ... (23 more removed lines; see GitHub link above)
+       items() {
+         return this.order.filter((UU => this.amount(UU) > 0))
```

#### 305. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3460-L3461` → after: `L15690-L15691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15690-L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15690-L15691) · [Before (L3460-L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3460-L3461)

```diff
-       getCapacity() {
-         return this._capacity
+       recent() {
+         return this.recents.filter((UU => this.amount(UU) > 0))
```

#### 306. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3463-L3464` → after: `L15693-L15694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15693-L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15693-L15694) · [Before (L3463-L3464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3463-L3464)

```diff
-       isAlive() {
-         return this._alive
+       siloCount() {
+         return this.silos
```

#### 307. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3466-L3467` → after: `L15696-L15697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15696-L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15696-L15697) · [Before (L3466-L3467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3466-L3467)

```diff
-       isStarted() {
-         return this._started
+       isReadOnly() {
+         return this.readOnly
```

#### 308. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3469-L3487` → after: `L15699-L15700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15699-L15700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15699-L15700) · [Before (L3469-L3487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3469-L3487)

```diff
-       _preStart() {}
-       start() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
-         if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
-         if (UU) return this.startDelay = UU, void setTimeout((() => {
-           this.start(0)
-         }), UU);
-         if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFa … [truncated]
-           -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
-           const UU = this.noiseTexture;
-           if (UU && UU.onGeneratedObservable) UU.onGeneratedObservable.addOnce((() => {
-             setTimeout((() => {
-               for (let oU = 0; oU < this.preWarmCycles; oU++) this.animate(!0), UU.render()
-             }))
-           }));
-           else
- ... (3 more removed lines; see GitHub link above)
+       isPocket() {
+         return this.pocket
```

#### 309. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3489-L3506` → after: `L15702-L15704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15702-L15704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15702-L15704) · [Before (L3489-L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3489-L3506)

```diff
-       stop() {
-         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(UU))
-       }
-       _postStop(UU) {}
-       reset() {
-         this._stockParticles.length = 0, this._particles.length = 0
-       }
-       _appendParticleVertex(UU, oU, yU, qU) {
-         let RU = UU * this._vertexBufferSize;
-         const VU = DU.l.cp[0].Av(this._scene?.floatingOriginOffset || DU.q.ZeroReadOnly);
-         if (this._vertexData[RU++] = oU.position.x + this.worldOffset.x - VU.x, this._vertexData[RU++] = oU.position.y + this.worldOffset.y - VU.y, this._vertexData[RU++] = oU.position.z + this.worldOffset.z - VU.z, this._vertexData[RU++] = oU.color.r, this._vertexData[RU++] = oU … [truncated]
-         else if (oU._properties.initialDirection) {
-           let UU = oU._properties.initialDirection;
-           this.isLocal && (DU.q.TransformNormalToRef(UU, this._emitterWorldMatrix, DU.l.cp[0]), UU = DU.l.cp[0]), 0 === UU.x && 0 === UU.z && (UU.x = .001), this._vertexData[RU++] = UU.x, this._vertexData[RU++] = UU.y, this._vertexData[RU++] = UU.z
-         } else {
- ... (2 more removed lines; see GitHub link above)
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
```

#### 310. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3510-L3518` → after: `L15707-L15709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15707-L15709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15707-L15709) · [Before (L3510-L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3510-L3518)

```diff
-       _prepareParticle(UU) {}
-       _createNewOnes(UU) {
-         let oU;
-         for (let yU = 0; yU < UU && this._particles.length !== this._capacity; yU++) {
-           oU = this._createParticle(), this._particles.push(oU);
-           let UU = this._createQueueStart;
-           for (; UU;) UU.process(oU, this), UU = UU.nextItem;
-           oU._inheritParticleInfoToSubEmitters()
-         }
+       changed() {
+         this.version++;
+         for (const UU of this.listeners) UU()
```

#### 311. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3520-L3562` → after: `L15711-L15715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15711-L15715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15711-L15715) · [Before (L3520-L3562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3520-L3562)

```diff
-       _update(UU) {
-         if (this._alive = this._particles.length > 0, this.emitter.position) {
-           const UU = this.emitter;
-           this._emitterWorldMatrix = UU.getWorldMatrix()
-         } else {
-           const UU = this.emitter;
-           this._emitterWorldMatrix = DU.e.Translation(UU.x, UU.y, UU.z)
-         }
-         this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(UU)
-       }
-       static _GetAttributeNamesOrOptions() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const qU = [VU.n.PositionKind, VU.n.ColorKind, "angle", "offset", "size"];
-         return UU && qU.push("cellIndex"), oU || qU.push("direction"), yU && qU.push("remapData"), qU
- ... (27 more removed lines; see GitHub link above)
+     }
+     var Je = FU(41736);
+     const Se = {
+       isBlock: UU => void 0 !== yU.j[UU],
+       harvestType: UU => {
```

#### 312. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3564-L3598` → after: `L15717-L15741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15717-L15741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15717-L15741) · [Before (L3564-L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3564-L3598)

```diff
-         const yU = this._getCustomDrawWrapper(UU);
-         if (yU?.effect) return yU;
-         const qU = [];
-         this.fillDefines(qU, UU);
-         const DU = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
-           VU = Ho.b._PrepareStringDefines(DU, qU),
-           kU = VU ? Ho.b.GetConfiguration(DU) : void 0;
-         let MU = this._drawWrappers[DU];
-         MU || (MU = this._drawWrappers[DU] = [], 0 === DU || this._renderPassObserver || (this._renderPassObserver = ((oU = this._engine)._onReleaseRenderPassObservable ?? (oU._onReleaseRenderPassObservable = new RU.e)).add((UU => {
-           const oU = this._drawWrappers[UU];
-           if (oU) {
-             for (const UU of oU) UU?.dispose();
-             delete this._drawWrappers[UU]
-           }
-         }))));
-         let ZU = MU[UU];
- ... (19 more removed lines; see GitHub link above)
+         return null === (uU = yU.j[UU]) || void 0 === uU ? void 0 : uU.harvestType
+       },
+       harvestLevel: UU => {
+         var uU;
+         return null === (uU = yU.j[UU]) || void 0 === uU ? void 0 : uU.harvestLevel
+       },
+       dropsNothing: UU => {
+         var uU;
+         return null === (null === (uU = yU.j[UU]) || void 0 === uU ? void 0 : uU.drops)
+       },
+       displayName: UU => {
+         var uU;
+         return null === (uU = yp.o[UU]) || void 0 === uU ? void 0 : uU.displayName
+       },
+       description: UU => {
+         var uU;
+ ... (9 more added lines; see GitHub link above)
```

#### 313. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3600-L3623` → after: `L15743-L15768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15743-L15768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15743-L15768) · [Before (L3600-L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3600-L3623)

```diff
-       _bindGeometryRendering(UU) {
-         const oU = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
-           yU = Ho.b.GetConfiguration(oU);
-         if (!yU?._defines) return;
-         UU.setFloat("objectId", 0), UU.setInt("meshBlendTag", 0);
-         const qU = this._scene?.activeCamera;
-         if (UU.setFloat2("cameraInfo", qU?.minZ ?? 0, qU?.maxZ ?? 1), this.isLocal && void 0 !== yU.defines.PREPASS_LOCAL_POSITION_INDEX) {
-           UU.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
-           const oU = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || DU.q.ZeroReadOnly, DU.l.cp[0]);
-           UU.setVector3("geometryWorldOffset", oU)
-         }
-       }
-       animate() {
-         let UU, oU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this._started && !this.paused) {
-           if (!oU && this._scene) {
- ... (8 more removed lines; see GitHub link above)
+     };
+ 
+     function Ze(UU, uU, FU) {
+       return function(UU, uU, FU, tU) {
+         var aU, gU;
+         const pU = uU.split("|")[0],
+           nU = UU.isBlock(uU) ? uU : UU.isBlock(pU) ? pU : null;
+         if (null === nU || "rock" !== UU.harvestType(nU) || UU.dropsNothing(nU) && !Et.has(pU)) return null;
+         const NU = FU && "rock" === UU.harvests(FU) ? null !== (aU = UU.level(FU)) && void 0 !== aU ? aU : 0 : null,
+           dU = null !== (gU = null !== tU && void 0 !== tU ? tU : UU.harvestLevel(nU)) && void 0 !== gU ? gU : 0;
+         return (null !== NU ? dU <= NU : 0 === UU.harvestLevel(nU)) ? null : bt(UU, dU)
+       }(Se, UU, uU, FU)
+     }
+ 
+     function je(UU, uU) {
+       return function(UU, uU, FU) {
+ ... (10 more added lines; see GitHub link above)
```

#### 314. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3625-L3636` → after: `L15770-L15870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15770-L15870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15770-L15870) · [Before (L3625-L3636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3625-L3636)

```diff
-           if (this._newPartsExcess > 1 && (UU += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? UU = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopD … [truncated]
-             let UU = 0;
-             for (let oU = 0; oU < this._particles.length; oU++) {
-               const yU = this._particles[oU];
-               this._appendParticleVertices(UU, yU), UU += this._useInstancing ? 1 : 4
-             }
-             if (this._vertexBuffer)
-               if (this._useFixedCapacityForSnapshot) {
-                 const UU = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
-                   oU = this._particles.length;
-                 oU < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, oU * UU, this._fixedCapacityHighWaterMark * UU), this._fixedCapacityHighWaterMark = oU, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
-               } else this._vertexBuffer.updateDirectly(this._vertexData, 0, this._particles.length)
+         }, RU.I.whiteUiText), (0, RU.je)({
+           translationKey: `item:${(0,RU.Ee)(uU)}`
+         }, RU.I.yellowUiText)]
+       }(Se, UU, uU)
+     }
+     const Qe = "buildAFactory2Game:";
+     const re = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 1, 0],
+       [0, -1, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
+ 
+     function Ie(UU) {
+ ... (85 more added lines; see GitHub link above)
```

#### 315. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3638` → after: `L15872-L15927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15872-L15927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15872-L15927) · [Before (L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3638)

```diff
-           0 === this.manualEmitCount && this.disposeOnStop && this.stop()
+         }(dU.rootName, nU) : null;
+         this.targetsLive = !0 === (null === dU || void 0 === dU ? void 0 : dU.live) && null !== pU;
+         let qU = null;
+         this.targetsLive && dU && pU && this.live && (this.livePos[0] = pU[0], this.livePos[1] = pU[1], this.livePos[2] = pU[2], this.liveVersion = this.live.version(), qU = this.live.line(dU.rootName, pU));
+         const CU = null === eU ? ke : function(UU, uU, FU) {
+             const tU = function(UU, uU, FU) {
+               const tU = sF(UU);
+               if (null === tU) return null;
+               const aU = `${Qe}lookPortMode_${tU}`,
+                 gU = zt(uU);
+               if (gU && FU) return {
+                 mode: null,
+                 detail: aU,
+                 next: `${Qe}lookWrenchPickUp`,
+                 nextState: null
+               };
+ ... (40 more added lines; see GitHub link above)
```

#### 316. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3641-L3642` → after: `L15930-L15931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15930-L15931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15930-L15931) · [Before (L3641-L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3641-L3642)

```diff
-       _initFixedCapacitySnapshotData() {
-         return !this._useFixedCapacityForSnapshot && (this._useFixedCapacityForSnapshot = !0, this._vertexData.fill(0), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer?.updateDirectly(this._vertexData, 0, this._capacity), !0)
+       get() {
+         return this.snapshot
```

#### 317. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3644-L3647` → after: `L15933-L15936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15933-L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L15933-L15936) · [Before (L3644-L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L3644-L3647)

```diff
-       _clearFixedCapacitySnapshotData() {
-         if (!this._useFixedCapacityForSnapshot || !this._vertexBuffer || 0 === this._fixedCapacityHighWaterMark) return;
-         const UU = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
-         this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * UU), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         }
```
