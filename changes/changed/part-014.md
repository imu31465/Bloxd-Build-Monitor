# Changed — Bundle Modifications Report (Part 014 / 073)

- **Updated at**: `2026-12-01T00:58 JST`
- **Part**: `14 / 73` (**263** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (rsoc6a.fa9d956b → u1vbvt.471173eb · continued)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (282 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 21. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L504-L509` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L195) · [Before (L504-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L504-L509)

```diff
-         Object.defineProperty(XX, fX, {
-           value: CX,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
-         })
+         return this.mr._getDefaultSubMeshCandidates(CC)
```

#### 22. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L511` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L197-L198) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L511)

```diff
-       return XX
+       rebuild() {}
+       dispose() {}
```

#### 23. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L513-L533` → after: `L200-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L200-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L200-L271) · [Before (L513-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L513-L533)

```diff
-     Date, Date;
-     const oa = 3e5;
-     var ia = class {
-       record(XX) {
-         if ("too-large" === XX.kind) return;
-         if ("retry-later" !== XX.kind) return void this.reset();
-         if (!XX.retryAfterMs) return;
-         const RX = this.isOpen(),
-           CX = Date.now(),
-           fX = Math.min(XX.retryAfterMs, oa);
-         if (!RX) return this._installedAt = CX, void(this._until = CX + fX);
-         this._until = Math.max(this._until, Math.min(CX + fX, this._installedAt + oa))
-       }
-       remainingMs() {
-         const XX = Date.now();
-         if (this._installedAt - 5e3 > XX) return this.reset(), 0;
- ... (5 more removed lines; see GitHub link above)
+     let cC = !1;
+     cC || (cC = !0, oC.e.prototype.createOrUpdateSelectionOctree = function() {
+       let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
+         DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
+         lC = this._getComponent(KC.d.NAME_OCTREE);
+       lC || (lC = new bC(this), this.saC(lC)), this.gKC || (this.gKC = new vC.d(vC.d.CreationFuncForMeshes, CC, DC));
+       const oC = this.getWorldExtends();
+       return this.gKC.update(oC.min, oC.max, this.meshes), this.gKC
+     }, Object.defineProperty(oC.e.prototype, "selectionOctree", {
+       get: function() {
+         return this.gKC
+       },
+       enumerable: !0,
+       configurable: !0
+     }), PC.c.prototype.createOrUpdateSubmeshesOctree = function() {
+       let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
+ ... (56 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L535-L536` → after: `L273-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L273-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L273-L316) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L535-L536)

```diff
-       reset() {
-         this._until = 0, this._installedAt = 0
+       intersectsBox(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this.intersectsBoxMinMax(CC.minimum, CC.maximum, DC)
+       }
+       intersectsSphere(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const lC = CC.center.x - this.origin.x,
+           oC = CC.center.y - this.origin.y,
+           aC = CC.center.z - this.origin.z,
+           PC = lC * lC + oC * oC + aC * aC,
+           AC = CC.radius + DC,
+           KC = AC * AC;
+         if (PC <= KC) return !0;
+         const LC = lC * this.direction.x + oC * this.direction.y + aC * this.direction.z;
+         if (LC < 0) return !1;
+         return PC - LC * LC <= KC
+ ... (28 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L538-L539` → after: `L318-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L318-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L318-L419) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L538-L539)

```diff
-       constructor() {
-         this._until = 0, this._installedAt = 0
+       intersectsAxis(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         switch (CC) {
+           case "y": {
+             const CC = (this.origin.y - DC) / this.direction.y;
+             return CC > 0 ? null : new aC.k(this.origin.x + this.direction.x * -CC, DC, this.origin.z + this.direction.z * -CC)
+           }
+           case "x": {
+             const CC = (this.origin.x - DC) / this.direction.x;
+             return CC > 0 ? null : new aC.k(DC, this.origin.y + this.direction.y * -CC, this.origin.z + this.direction.z * -CC)
+           }
+           case "z": {
+             const CC = (this.origin.z - DC) / this.direction.z;
+             return CC > 0 ? null : new aC.k(this.origin.x + this.direction.x * -CC, this.origin.y + this.direction.y * -CC, DC)
+           }
+           default:
+ ... (86 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L541-L570` → after: `L421-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L421-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L421-L430) · [Before (L541-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L541-L570)

```diff
-     };
-     const La = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
- 
-     function ca(XX, RX) {
-       return "string" == typeof(CX = XX) && La.test(CX) ? XX : RX();
-       var CX
-     }
- 
-     function da(XX, RX) {
-       const CX = new Error(RX);
-       try {
-         Object.defineProperty(CX, "name", {
-           value: XX,
-           writable: !0,
-           enumerable: !0,
-           configurable: !0
- ... (14 more removed lines; see GitHub link above)
+       unprojectRayToRef(CC, DC, lC, oC, PC, AC, KC) {
+         const vC = aC.g.Matrix[0];
+         PC.multiplyToRef(AC, vC), vC.multiplyToRef(KC, vC), vC.invert();
+         const bC = LC.b.LastCreatedEngine,
+           cC = aC.g.tQ[0];
+         cC.x = CC / lC * 2 - 1, cC.y = -(DC / oC * 2 - 1), cC.z = bC?.FaC ? 1 : bC?.isNDCHalfZRange ? 0 : -1;
+         const hC = aC.g.tQ[1].ZDC(cC.x, cC.y, 1 - 1e-8),
+           kC = aC.g.tQ[2],
+           QC = aC.g.tQ[3];
+         aC.k.TransformCoordinatesToRef(cC, vC, kC), aC.k.TransformCoordinatesToRef(hC, vC, QC), this.origin.mF(kC), QC.subtractToRef(kC, this.direction), this.direction.normalize()
```

#### 27. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L574-L576` → after: `L434-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L434-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L434-L454) · [Before (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L574-L576)

```diff
-     function Ga(XX, RX) {
-       const CX = setTimeout(XX, RX);
-       return null != CX && CX.unref && (null == CX || CX.unref()), CX
+     function hC(CC, DC, lC, oC, aC) {
+       let PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const AC = cC.Zero();
+       return kC(CC, DC, lC, oC, AC, aC, PC), AC
+     }
+ 
+     function kC(CC, DC, lC, oC, PC, AC) {
+       let KC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         LC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       const vC = CC.eQ();
+       if (!AC && !(AC = CC.activeCamera) && !(AC = CC.cameraToUseForPointers)) return CC;
+       const bC = AC.viewport,
+         cC = vC.getRenderHeight(),
+         {
+           x: hC,
+           y: kC,
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L579-L580` → after: `L457-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L457-L459) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L579-L580)

```diff
-     function Na(XX, RX, CX) {
-       return ea.apply(this, arguments)
+     function QC(CC, DC, lC, oC) {
+       const aC = cC.Zero();
+       return rC(CC, DC, lC, aC, oC), aC
```

#### 29. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L583-L599` → after: `L462-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L462-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L462-L476) · [Before (L583-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L583-L599)

```diff
-     function ea() {
-       return (ea = DC((function*(XX, RX, CX) {
-         let fX;
-         try {
-           return yield Promise.race([XX, new Promise(((XX, aX) => {
-             fX = Ga((() => {
-               try {
-                 null == CX || CX(), XX()
-               } catch (XX) {
-                 aX(XX)
-               }
-             }), RX)
-           }))])
-         } finally {
-           clearTimeout(fX)
-         }
- ... (1 more removed lines; see GitHub link above)
+     function rC(CC, DC, lC, oC, PC) {
+       if (!KC.d) return CC;
+       const AC = CC.eQ();
+       if (!PC && !(PC = CC.activeCamera) && !(PC = CC.cameraToUseForPointers)) throw new Error("Active camera not set");
+       const LC = PC.viewport,
+         vC = AC.getRenderHeight(),
+         {
+           x: bC,
+           y: cC,
+           width: hC,
+           height: kC
+         } = LC.toGlobal(AC.getRenderWidth(), vC),
+         QC = aC.d.Identity(),
+         rC = 1 / AC.getHardwareScalingLevel();
+       return DC = DC * rC - bC, lC = lC * rC - (vC - cC - kC), oC.update(DC, lC, hC, kC, QC, QC, PC.getProjectionMatrix()), CC
```

#### 30. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L602-L607` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L479-L480) · [Before (L602-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L602-L607)

```diff
-     function ba(XX) {
-       return ba = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
-         return typeof XX
-       } : function(XX) {
-         return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
-       }, ba(XX)
+     function yC(CC, DC, lC, oC, aC, PC, AC, KC) {
+       return iC(CC, lC, oC, DC(oC, lC.enableDistantPicking), aC, PC, AC, KC)
```

#### 31. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L610-L628` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L483-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L483-L485) · [Before (L610-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L610-L628)

```diff
-     function Qa(XX, RX, CX) {
-       return (RX = function(XX) {
-         var RX = function(XX) {
-           if ("object" != ba(XX) || !XX) return XX;
-           var RX = XX[Symbol.toPrimitive];
-           if (void 0 !== RX) {
-             var CX = RX.call(XX, "string");
-             if ("object" != ba(CX)) return CX;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(XX)
-         }(XX);
-         return "symbol" == ba(RX) ? RX : RX + ""
-       }(RX)) in XX ? Object.defineProperty(XX, RX, {
-         value: CX,
-         enumerable: !0,
- ... (3 more removed lines; see GitHub link above)
+     function iC(CC, DC, lC, oC, aC, PC, AC, KC) {
+       const LC = DC.intersects(oC, aC, AC, PC, lC, KC);
+       return LC && LC.hit ? !aC && null != CC && LC.distance >= CC.distance ? null : LC : null
```

#### 32. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L632-L639` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L489) · [Before (L632-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L632-L639)

```diff
-       var CX = Object.keys(XX);
-       if (Object.getOwnPropertySymbols) {
-         var fX = Object.getOwnPropertySymbols(XX);
-         RX && (fX = fX.filter((function(RX) {
-           return Object.getOwnPropertyDescriptor(XX, RX).enumerable
-         }))), CX.push.apply(CX, fX)
-       }
-       return CX
+       return "InstancedLinesMesh" === CC || "LinesMesh" === CC ? DC.intersectionThreshold : 0
```

#### 33. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L643-L649` → after: `L493-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L493-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L493-L501) · [Before (L643-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L643-L649)

```diff
-       for (var RX = 1; arguments.length > RX; RX++) {
-         var CX = null != arguments[RX] ? arguments[RX] : {};
-         RX % 2 ? Ta(Object(CX), !0).forEach((function(RX) {
-           Qa(XX, RX, CX[RX])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : Ta(Object(CX)).forEach((function(RX) {
-           Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
-         }))
+       const DC = CC.getClassName();
+       if ("GreasedLineMesh" === DC) return {
+         rawBoundingInfo: null,
+         intersectionThreshold: 0
+       };
+       const lC = CC.rawBoundingInfo;
+       return {
+         rawBoundingInfo: lC,
+         intersectionThreshold: lC ? XC(DC, CC) : 0
```

#### 34. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L655-L668` → after: `L505-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L505-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L505-L524) · [Before (L655-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L655-L668)

```diff
-     function Za(XX) {
-       var RX;
-       const CX = globalThis._posthogChunkIds,
-         fX = globalThis._debugIds;
-       if (!CX && !fX) return;
-       const aX = CX ? Object.keys(CX) : [],
-         nX = fX ? Object.keys(fX) : [];
-       if (Wa && Ja(CX, aX, Sa) && Ja(fX, nX, za)) return Wa;
-       Sa = CX ? ua({}, CX) : void 0, za = fX ? ua({}, fX) : void 0, Wa = {}, null !== (RX = ja) && void 0 !== RX || (ja = {});
-       const AX = (RX, CX) => {
-         for (const aX of RX) {
-           const RX = CX[aX];
-           if (!RX) continue;
-           const nX = null == ja ? void 0 : ja[aX];
+     function EC(CC, DC, lC, oC, aC) {
+       const PC = CC(lC, DC.enableDistantPicking);
+       return PC.intersectsSphere(oC.YKC, aC) && PC.intersectsBox(oC.boundingBox, aC) ? PC : null
+     }
+ 
+     function xC(CC, DC, lC, oC, PC, AC) {
+       let LC = null;
+       const vC = !!(CC.activeCameras && CC.activeCameras.length > 1 && CC.cameraToUseForPointers !== CC.activeCamera),
+         cC = CC.cameraToUseForPointers || CC.activeCamera,
+         hC = bC.internalPickerForMesh || yC,
+         kC = hC === yC;
+       for (let KC = 0; KC < CC.meshes.length; KC++) {
+         const bC = CC.meshes[KC];
+         if (lC) {
+           if (!lC(bC, -1)) continue
+         } else if (!bC.isEnabled() || !bC.isVisible || !bC.zr) continue;
+ ... (4 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L670-L676` → after: `L526-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L526-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L526-L530) · [Before (L670-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L670-L676)

```diff
-             Wa[nX] = RX;
-             continue
-           }
-           const AX = XX(aX);
-           for (let XX = AX.length - 1; XX >= 0; XX--) {
-             var fX;
-             const CX = null === (fX = AX[XX]) || void 0 === fX ? void 0 : fX.filename;
+             if (PC) return CC;
+             const {
+               rawBoundingInfo: KC,
+               intersectionThreshold: vC
+             } = RC(bC), cC = bC._thinInstanceDataStorage.matrixData;
```

#### 36. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L678-L679` → after: `L532-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L532-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L532-L542) · [Before (L678-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L678-L679)

```diff
-               Wa[CX] = RX, ja[aX] = CX;
-               break
+               const CC = aC.g.Matrix[0],
+                 QC = aC.g.Matrix[1],
+                 yC = Math.min(bC.ADC, cC.length >> 4);
+               for (let XC = 0; XC < yC; XC++) {
+                 if (lC && !lC(bC, XC)) continue;
+                 aC.d.FromArrayToRef(cC, XC << 4, CC), CC.multiplyToRef(rC, QC);
+                 const yC = kC && KC ? EC(DC, bC, QC, KC, vC) : null;
+                 if (kC && KC && !yC) continue;
+                 const RC = kC && yC ? iC(LC, bC, QC, yC, oC, PC, AC, !0) : hC(LC, DC, bC, QC, oC, PC, AC, !0);
+                 if (RC && (LC = RC, LC.thinInstanceIndex = XC, oC)) return LC
+               }
```

#### 37. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L683-L684` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L549-L550) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L683-L684)

```diff
-       };
-       return fX && AX(nX, fX), CX && AX(aX, CX), Wa
+       }
+       return LC || new KC.d
```

#### 38. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L687-L858` → after: `L553-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L553-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L553-L583) · [Before (L687-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L687-L858)

```diff
-     function Ja(XX, RX, CX) {
-       return XX && CX ? RX.length === Object.keys(CX).length && RX.every((RX => XX[RX] === CX[RX])) : XX === CX
-     }
-     var pa = class {
-       constructor(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = XX, this.stackParser = RX, this.modifiers = CX
-       }
-       buildFromUnknown(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const CX = RX && RX.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           fX = this.buildCoercingContext(CX, RX, 0).apply(XX),
-           aX = this.buildParsingContext(RX),
- ... (156 more removed lines; see GitHub link above)
+     function nC(CC, DC, lC, oC) {
+       if (!KC.d) return null;
+       const PC = [],
+         AC = !!(CC.activeCameras && CC.activeCameras.length > 1 && CC.cameraToUseForPointers !== CC.activeCamera),
+         LC = CC.cameraToUseForPointers || CC.activeCamera,
+         vC = bC.internalPickerForMesh || yC,
+         cC = vC === yC;
+       for (let KC = 0; KC < CC.meshes.length; KC++) {
+         const bC = CC.meshes[KC];
+         if (lC) {
+           if (!lC(bC, -1)) continue
+         } else if (!bC.isEnabled() || !bC.isVisible || !bC.zr) continue;
+         const hC = AC && bC.isWorldMatrixCameraDependent(),
+           kC = bC.computeWorldMatrix(hC, LC);
+         if (bC.hasThinInstances && bC.boC) {
+           if (vC(null, DC, bC, kC, !0, !0, oC)) {
+ ... (15 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L885` → after: `L587-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L587-L590) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L885)

```diff
-         })
+         } else {
+           const CC = vC(null, DC, bC, kC, !1, !1, oC);
+           CC && PC.push(CC)
+         }
```

#### 40. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L887-L889` → after: `L592-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L592-L593) · [Before (L887-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L887-L889)

```diff
-     };
-     const Ba = /^([a-z][a-z0-9.+-]+):/i,
-       Va = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
+       return PC
+     }
```

#### 41. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L891-L894` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L595-L598) · [Before (L891-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L891-L894)

```diff
-     function Ma(XX) {
-       if (!XX || "<anonymous>" === XX) return !1;
-       const RX = Ba.exec(XX);
-       return !RX || Va.includes(RX[1].toLowerCase())
+     function wC(CC, DC, lC, oC, PC, AC) {
+       if (!KC.d) return null;
+       const LC = xC(CC, (oC => (CC._tempPickingRay || (CC._tempPickingRay = cC.Zero()), kC(CC, DC, lC, oC, CC._tempPickingRay, AC || null), CC._tempPickingRay)), oC, PC, !0);
+       return LC && (LC.ray = hC(CC, DC, lC, aC.d.Identity(), AC || null)), LC
```

#### 42. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L897-L904` → after: `L601-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L601-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L601-L603) · [Before (L897-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L897-L904)

```diff
-     function Ua(XX, RX, CX, fX, aX) {
-       const nX = {
-         platform: XX,
-         filename: RX,
-         function: "<anonymous>" === CX ? "?" : CX,
-         in_app: Ma(RX)
-       };
-       return zC(fX) || (nX.lineno = fX), zC(aX) || (nX.colno = aX), nX
+     function uC(CC, DC, lC, oC, PC, AC, KC) {
+       const LC = xC(CC, ((oC, aC) => (CC._tempPickingRay || (CC._tempPickingRay = cC.Zero()), kC(CC, DC, lC, oC, CC._tempPickingRay, AC || null, !1, aC), CC._tempPickingRay)), oC, PC, !1, KC);
+       return LC && (LC.ray = hC(CC, DC, lC, aC.d.Identity(), AC || null)), LC
```

#### 43. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L946-L947` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L606-L608) · [Before (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L946-L947)

```diff
-     function Ya(XX, RX) {
-       return XX.filename === RX.filename && XX.function === RX.function && XX.module === RX.module && XX.lineno === RX.lineno && XX.colno === RX.colno
+     function jC(CC, DC, lC, oC, PC) {
+       const AC = xC(CC, (lC => (CC._pickWithRayInverseMatrix || (CC._pickWithRayInverseMatrix = aC.d.Identity()), lC.invertToRef(CC._pickWithRayInverseMatrix), CC._cachedRayForTransform || (CC._cachedRayForTransform = cC.Zero()), cC.TransformToRef(DC, CC._pickWithRayInverseMatrix … [truncated]
+       return AC && (AC.ray = DC), AC
```

#### 44. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L950-L966` → after: `L611-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L611-L612) · [Before (L950-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L950-L966)

```diff
-     function Da(XX) {
-       for (let RX = 1; 10 >= RX; RX++) {
-         const CX = XX.length - 2 * RX;
-         if (0 > CX) break;
-         let fX = !0;
-         for (let aX = 0; RX > aX; aX++)
-           if (!Ya(XX[CX + aX], XX[CX + RX + aX])) {
-             fX = !1;
-             break
-           } if (fX) {
-           for (let fX = 0; RX > fX; fX++) XX[CX + fX] = XX[CX + RX + fX];
-           return XX.length = CX + RX, {
-             start: CX,
-             length: RX
-           }
-         }
- ... (1 more removed lines; see GitHub link above)
+     function SC(CC, DC, lC, oC, aC, PC) {
+       return nC(CC, (oC => hC(CC, DC, lC, oC, aC || null)), oC, PC)
```

#### 45. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L969-L978` → after: `L615-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L615-L616) · [Before (L969-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L969-L978)

```diff
-     function Ia(XX, RX) {
-       const CX = RX.start + RX.length,
-         fX = Ha(XX, RX);
-       fX && XX.splice(CX + fX === XX.length ? CX : RX.start, fX)
-     }
- 
-     function wa(XX, RX) {
-       let CX = RX.start;
-       for (; CX > 0 && Ya(XX[CX - 1], XX[CX - 1 + RX.length]);) CX--;
-       return RX.start - CX
+     function BC(CC, DC, lC, oC) {
+       return nC(CC, (lC => (CC._pickWithRayInverseMatrix || (CC._pickWithRayInverseMatrix = aC.d.Identity()), lC.invertToRef(CC._pickWithRayInverseMatrix), CC._cachedRayForTransform || (CC._cachedRayForTransform = cC.Zero()), cC.TransformToRef(DC, CC._pickWithRayInverseMatrix, CC … [truncated]
```

#### 46. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L982-L985` → after: `L620-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L620-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L620-L627) · [Before (L982-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L982-L985)

```diff
-       const CX = RX.start + RX.length;
-       let fX = CX;
-       for (; XX.length > fX && Ya(XX[fX], XX[fX - RX.length]);) fX++;
-       return fX - CX
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
+         oC = arguments.length > 3 ? arguments[3] : void 0,
+         PC = arguments.length > 4 ? arguments[4] : void 0;
+       oC || (oC = CC.getWorldMatrix()), DC.length = lC, PC ? DC.origin.mF(PC) : DC.origin.mF(CC.position);
+       const AC = aC.g.tQ[2];
+       AC.set(0, 0, CC._scene.useRightHandedSystem ? -1 : 1);
+       const KC = aC.g.tQ[3];
+       return aC.k.TransformNormalToRef(AC, oC, KC), aC.k.NormalizeToRef(KC, DC.direction), DC
```

#### 47. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L989-L1001` → after: `L631-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L631-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L631-L640) · [Before (L989-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L989-L1001)

```diff
-       const CX = RX[0];
-       let fX = XX.length - (CX ? wa(XX, CX) : 0);
-       for (const aX of RX) fX -= Ha(XX, aX);
-       return fX
-     }
- 
-     function Oa(XX, RX, CX) {
-       for (let fX = 0; XX.length > fX; fX++) {
-         const aX = XX[(RX + fX) % XX.length],
-           nX = XX[(CX + fX) % XX.length];
-         if (aX !== nX) return nX > aX
-       }
-       return !1
+       DC && (DC.prototype.getForwardRay = function() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
+           DC = arguments.length > 1 ? arguments[1] : void 0,
+           lC = arguments.length > 2 ? arguments[2] : void 0;
+         return sC(this, new cC(aC.k.Zero(), aC.k.Zero(), CC), CC, DC, lC)
+       }, DC.prototype.getForwardRayToRef = function(CC) {
+         return sC(this, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
+       }), CC && (vC.e._IsPickingAvailable = !0, CC.prototype.createPickingRay = function(CC, DC, lC, oC) {
+         return hC(this, CC, DC, lC, oC, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
+       })
```

#### 48. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1003-L1014` → after: `L642-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L642-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L642-L702) · [Before (L1003-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1003-L1014)

```diff
-     var ga = class {
-         match(XX) {
-           return this.isDOMException(XX) || this.isDOMError(XX)
-         }
-         coerce(XX, RX) {
-           const CX = WC(XX.stack);
-           return {
-             type: this.getType(XX),
-             value: this.getValue(XX),
-             stack: CX ? XX.stack : void 0,
-             cause: XX.cause ? RX.next(XX.cause) : void 0,
-             synthetic: !1
+     cC._TmpVector3 = (0, PC.d)(6, aC.k.Zero), cC._RayDistant = cC.Zero(), cC._Smallnum = 1e-8, cC._Rayl = 1e9
+   },
+   54399: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC.x
+     });
+     var oC = lC(42644),
+       aC = lC(42756),
+       PC = lC(54407);
+     let AC = !1;
+     AC || (AC = !0, (0, PC.d)(oC.e, aC.d), oC.e.prototype.createPickingRayToRef = function(CC, DC, lC, oC, aC) {
+       let AC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         KC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+       return (0, PC.i)(this, CC, DC, lC, oC, aC, AC, KC)
+     }, oC.e.prototype.createPickingRayInCameraSpace = function(CC, DC, lC) {
+       return (0, PC.h)(this, CC, DC, lC)
+ ... (45 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1016-L1045` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L704-L705) · [Before (L1016-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1016-L1045)

```diff
-         }
-         getType(XX) {
-           return this.isDOMError(XX) ? "DOMError" : "DOMException"
-         }
-         getValue(XX) {
-           const RX = XX.name || (this.isDOMError(XX) ? "DOMError" : "DOMException");
-           return XX.message ? `${RX}: ${XX.message}` : RX
-         }
-         isDOMException(XX) {
-           return yC(XX, "DOMException")
-         }
-         isDOMError(XX) {
-           return yC(XX, "DOMError")
-         }
-       },
-       Ea = class {
- ... (14 more removed lines; see GitHub link above)
+           set shadowFrustumSize(CC) {
+             this._shadowFrustumSize = CC, this.forceProjectionMatrixCompute()
```

#### 50. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1047-L1062` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L707-L708) · [Before (L1047-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1047-L1062)

```diff
-         }
-         getType(XX) {
-           return XX.name || XX.constructor.name
-         }
-         getMessage(XX, RX) {
-           const CX = XX.message;
-           return String(CX.error && "string" == typeof CX.error.message ? CX.error.message : CX)
-         }
-         getStack(XX) {
-           try {
-             const RX = XX.stacktrace;
-             if ("string" == typeof RX && RX.length > 0) return RX;
-             const CX = XX.stack;
-             return "string" == typeof CX && CX.length > 0 ? CX : void 0
-           } catch (XX) {
-             return
+           get shadowOrthoScale() {
+             return this._shadowOrthoScale
```

#### 51. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1064-L1136` → after: `L710-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L710-L711) · [Before (L1064-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1064-L1136)

```diff
-         }
-       },
-       ta = class {
-         match(XX) {
-           return !!yC(XX, "ErrorEvent") && (null != XX.error || this._hasUsableMessage(XX))
-         }
-         coerce(XX, RX) {
-           var CX;
-           if (null != XX.error) return RX.apply(XX.error);
-           const fX = RX.apply(XX.message);
-           return ua(ua({}, fX), {}, {
-             stack: null !== (CX = this._buildLocationStack(XX)) && void 0 !== CX ? CX : fX.stack,
-             synthetic: !0
-           })
-         }
-         _hasUsableMessage(XX) {
- ... (57 more removed lines; see GitHub link above)
+           set shadowOrthoScale(CC) {
+             this._shadowOrthoScale = CC, this.forceProjectionMatrixCompute()
```

#### 52. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1138-L1147` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L713-L714) · [Before (L1138-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1138-L1147)

```diff
-         }
-         getType(XX) {
-           if (mC(XX)) return XX.constructor.name;
-           const RX = "name" in XX ? XX.name : void 0;
-           return WC(RX) && !ZC(RX) ? RX : "Error"
-         }
-         getValue(XX) {
-           if ("name" in XX && "string" == typeof XX.name) {
-             let RX = `'${XX.name}' captured as exception`;
-             return "message" in XX && "string" == typeof XX.message && (RX += ` with message: '${XX.message}'`), RX
+           get orthoLeft() {
+             return this._orthoLeft
```

#### 53. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1149-L1160` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L716-L717) · [Before (L1149-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1149-L1160)

```diff
-           if ("message" in XX && "string" == typeof XX.message) return XX.message;
-           const RX = this.getObjectClassName(XX);
-           return `${RX&&"Object"!==RX?`'${RX}'`:"Object"} captured as exception with keys: ${Cn(XX)}`
-         }
-         isSeverityLevel(XX) {
-           return WC(XX) && !ZC(XX) && Rn.indexOf(XX) >= 0
-         }
-         getStack(XX) {
-           try {
-             return WC(XX.stacktrace) && XX.stacktrace.length > 0 ? XX.stacktrace : WC(XX.stack) && XX.stack.length > 0 ? XX.stack : void 0
-           } catch (XX) {
-             return
+           set orthoLeft(CC) {
+             this._orthoLeft = CC
```

#### 54. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1162-L1175` → after: `L719-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L719-L720) · [Before (L1162-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1162-L1175)

```diff
-         }
-         getErrorPropertyFromObject(XX) {
-           for (const RX in XX)
-             if ({}.hasOwnProperty.call(XX, RX)) {
-               const CX = XX[RX];
-               if (kC(CX)) return CX
-             }
-         }
-         getObjectClassName(XX) {
-           try {
-             const RX = Object.getPrototypeOf(XX);
-             return RX ? RX.constructor.name : void 0
-           } catch (XX) {
-             return
+           get orthoRight() {
+             return this._orthoRight
```

#### 55. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1177-L1190` → after: `L722-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L722-L723) · [Before (L1177-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1177-L1190)

```diff
-         }
-       },
-       an = class {
-         match(XX) {
-           return mC(XX)
-         }
-         coerce(XX, RX) {
-           var CX;
-           const fX = XX.constructor.name;
-           return {
-             type: fX,
-             value: `${fX} captured as exception with keys: ${Cn(XX)}`,
-             stack: null === (CX = RX.syntheticException) || void 0 === CX ? void 0 : CX.stack,
-             synthetic: !0
+           set orthoRight(CC) {
+             this._orthoRight = CC
```

#### 56. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1192-L1204` → after: `L725-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L725-L726) · [Before (L1192-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1192-L1204)

```diff
-         }
-       },
-       nn = class {
-         match(XX) {
-           return xC(XX)
-         }
-         coerce(XX, RX) {
-           var CX;
-           return {
-             type: "Error",
-             value: `Primitive value captured as exception: ${String(XX)}`,
-             stack: null === (CX = RX.syntheticException) || void 0 === CX ? void 0 : CX.stack,
-             synthetic: !0
+           get orthoTop() {
+             return this._orthoTop
```

#### 57. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1206-L1218` → after: `L728-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L728-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L728-L729) · [Before (L1206-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1206-L1218)

```diff
-         }
-       },
-       An = class {
-         match(XX) {
-           return yC(XX, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(XX)
-         }
-         isCustomEventWrappingRejection(XX) {
-           if (!mC(XX)) return !1;
-           try {
-             const RX = XX.detail;
-             return null != RX && "object" == typeof RX && "reason" in RX
-           } catch (XX) {
-             return !1
+           set orthoTop(CC) {
+             this._orthoTop = CC
```

#### 58. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1220-L1267` → after: `L731-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L731-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L731-L732) · [Before (L1220-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1220-L1267)

```diff
-         }
-         coerce(XX, RX) {
-           var CX;
-           const fX = this.getUnhandledRejectionReason(XX);
-           return xC(fX) ? {
-             type: "UnhandledRejection",
-             value: `Non-Error promise rejection captured with value: ${String(fX)}`,
-             stack: null === (CX = RX.syntheticException) || void 0 === CX ? void 0 : CX.stack,
-             synthetic: !0
-           } : RX.apply(fX)
-         }
-         getUnhandledRejectionReason(XX) {
-           try {
-             if ("reason" in XX) return XX.reason;
-             if ("detail" in XX && null != XX.detail && "object" == typeof XX.detail && "reason" in XX.detail) return XX.detail.reason
-           } catch (XX) {}
- ... (32 more removed lines; see GitHub link above)
+           get orthoBottom() {
+             return this._orthoBottom
```

#### 59. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1269-L1282` → after: `L734-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L734-L735) · [Before (L1269-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1269-L1282)

```diff
-           try {
-             const XX = JSON.parse(RX);
-             if (!jC(XX)) return;
-             const CX = XX,
-               fX = CX[Ln],
-               aX = CX[cn];
-             if (!WC(fX) || 0 === fX.trim().length) return;
-             if (!WC(aX) && !BC(aX)) return;
-             return {
-               step: CX,
-               json: RX
-             }
-           } catch (XX) {
-             return
+           set orthoBottom(CC) {
+             this._orthoBottom = CC
```

#### 60. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1284-L1311` → after: `L737-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L737-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L737-L919) · [Before (L1284-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1284-L1311)

```diff
-         }(XX);
-         if (!RX) return;
-         const CX = function(XX) {
-           if ("u" > typeof TextEncoder) return (new TextEncoder).encode(XX).length;
-           const RX = encodeURIComponent(XX);
-           let CX = 0;
-           for (let fX = 0; RX.length > fX; fX++) "%" === RX[fX] ? (CX += 1, fX += 2) : CX += 1;
-           return CX
-         }(RX.json);
-         CX > this._config.max_bytes || (this._entries.push({
-           step: RX.step,
-           bytes: CX
-         }), this._totalBytes += CX, this._trimToMaxBytes())
-       }
-       getAttachable() {
-         return this._entries.map((XX => XX.step))
- ... (12 more removed lines; see GitHub link above)
+           constructor(CC, DC, lC, aC) {
+             super(CC, lC, aC), this._shadowFrustumSize = ((0, oC.k)(this, rC), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, oC.k)(this, yC, !0), this.autoCalcShadowZBounds = ((0, oC.k)(this, iC), (0, oC.k)(this, XC, !1)), this._orthoLeft = ((0, oC.k)(this, RC), ( … [truncated]
+           }
+           getClassName() {
+             return "DirectionalLight"
+           }
+           getTypeID() {
+             return AC.e.LIGHTTYPEID_DIRECTIONALLIGHT
+           }
+           _setDefaultShadowProjectionMatrix(CC, DC, lC) {
+             this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(CC) : this._setDefaultAutoExtendShadowProjectionMatrix(CC, DC, lC)
+           }
+           _setDefaultFixedFrustumShadowProjectionMatrix(CC) {
+             const DC = this.YV().activeCamera;
+             PC.d.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : DC ? DC.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : DC ? DC.maxZ : 1e4, CC, this.YV().eQ().isNDCHalfZRange)
+           }
+ ... (167 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1320-L1325` → after: `L922-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L922-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L922-L924) · [Before (L1320-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1320-L1325)

```diff
-     const en = XX => {
-       if ("string" != typeof XX) return XX;
-       try {
-         return JSON.parse(XX)
-       } catch (aX) {
-         return XX
+     class PC {
+       constructor(CC, DC) {
+         this.gradient = CC, this.color = DC
```

#### 62. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1332-L1334` → after: `L927-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L927-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L927-L933) · [Before (L1332-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1332-L1334)

```diff
- 
-     function Qn(XX) {
-       return "string" == typeof XX ? XX : void 0
+     class AC {
+       constructor(CC, DC, lC) {
+         this.gradient = CC, this.factor1 = DC, this.factor2 = lC
+       }
+       getFactor() {
+         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
+       }
```

#### 63. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1336-L1393` → after: `L935-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L935-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L935-L943) · [Before (L1336-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1336-L1393)

```diff
-     const Tn = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
-       un = "NativeGzipValidationError",
-       jn = XX => XX.length >= 2 && 31 === XX[0] && 139 === XX[1],
-       Sn = (XX, RX) => XX === LC.GZipJS || RX === LC.GZipJS || "gzip" === RX,
-       zn = XX => !(!XX || "object" != typeof XX) && "NotReadableError" === ("name" in XX ? String(XX.name) : "");
-     let Wn;
-     const Zn = XX => {
-         throw da(un, `Native gzip produced invalid output: ${XX}`)
-       },
-       Jn = (pn = DC((function*(XX, RX) {
-         18 > XX.size && Zn("too-short");
-         const CX = new Uint8Array(yield XX.slice(0, 10).arrayBuffer());
-         jn(CX) && 8 === CX[2] || Zn("invalid-header");
-         const fX = new DataView(yield XX.slice(XX.size - 8).arrayBuffer());
-         fX.getUint32(0, !0) !== (XX => {
-           const RX = (() => {
- ... (42 more removed lines; see GitHub link above)
+     class KC {
+       static GetCurrentGradient(CC, DC, lC) {
+         if (DC[0].gradient > CC) return void lC(DC[0], DC[0], 1);
+         for (let aC = 0; aC < DC.length - 1; aC++) {
+           const oC = DC[aC],
+             PC = DC[aC + 1];
+           if (CC >= oC.gradient && CC <= PC.gradient) {
+             return void lC(oC, PC, (CC - oC.gradient) / (PC.gradient - oC.gradient))
+           }
```

#### 64. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1395-L1396` → after: `L945-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L945-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L945-L947) · [Before (L1395-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1395-L1396)

```diff
-         var fX
-       })), Bn.apply(this, arguments)
+         const oC = DC.length - 1;
+         lC(DC[oC], DC[oC], 1)
+       }
```

#### 65. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1398-L1412` → after: `L949-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L949-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L949-L996) · [Before (L1398-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1398-L1412)

```diff
- 
-     function Vn(XX, RX) {
-       if (null == XX) return {};
-       var CX, fX, aX = function(XX, RX) {
-         if (null == XX) return {};
-         var CX = {};
-         for (var fX in XX)
-           if ({}.hasOwnProperty.call(XX, fX)) {
-             if (RX.includes(fX)) continue;
-             CX[fX] = XX[fX]
-           } return CX
-       }(XX, RX);
-       if (Object.getOwnPropertySymbols) {
-         var nX = Object.getOwnPropertySymbols(XX);
-         for (fX = 0; nX.length > fX; fX++) RX.includes(CX = nX[fX]) || {}.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
+   },
+   40851: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => AC
+     });
+     var oC = lC(39144),
+       aC = lC(39177),
+       PC = lC(40806);
+     class AC {
+       constructor() {
+         this.direction1 = new oC.k(0, 1, 0), this.direction2 = new oC.k(0, 1, 0), this.minEmitBox = new oC.k(-.5, -.5, -.5), this.maxEmitBox = new oC.k(.5, .5, .5)
+       }
+       startDirectionFunction(CC, DC, lC, PC) {
+         const AC = (0, aC.RandomRange)(this.direction1.x, this.direction2.x),
+           KC = (0, aC.RandomRange)(this.direction1.y, this.direction2.y),
+           LC = (0, aC.RandomRange)(this.direction1.z, this.direction2.z);
+ ... (32 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1416-L1445` → after: `L999-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L999-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L999-L1053) · [Before (L1416-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1416-L1445)

```diff
-     const Mn = "[redacted]",
-       Un = /^[A-Za-z0-9+/\n\r]+=*$/,
-       Fn = /^[A-Za-z0-9_-]+={0,2}$/,
-       xn = /[-_]/,
-       yn = /^data:[^,\s]*;base64,/i,
-       kn = /^[A-Za-z0-9+/_-]+={0,2}$/,
-       mn = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
-       vn = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
-       Kn = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
-       qn = /[\s<>"]/,
-       Yn = new RegExp(Kn.source, "i"),
-       Dn = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
-       In = new RegExp(`^${Dn.source}`, "i"),
-       wn = new RegExp(Dn.source, "gi"),
-       Hn = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
-       sn = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
- ... (14 more removed lines; see GitHub link above)
+   },
+   40797: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => KC,
+       e: () => AC
+     });
+     var oC = lC(39144),
+       aC = lC(39177),
+       PC = lC(40806);
+     class AC {
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.radius = CC, this.height = DC, this.radiusRange = lC, this.directionRandomizer = aC, this._tempVector = oC.k.Zero()
+ ... (39 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1447-L1449` → after: `L1055-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1055-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1055-L1092) · [Before (L1447-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1447-L1449)

```diff
- 
-     function nA(XX) {
-       return XX.split("&", 129).length > 128
+     class KC extends AC {
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new oC.k(0, 1, 0),
+           PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new oC.k(0, 1, 0);
+         super(CC, DC, lC), this.direction1 = aC, this.direction2 = PC
+       }
+       startDirectionFunction(CC, DC, lC, PC) {
+         const AC = (0, aC.RandomRange)(this.direction1.x, this.direction2.x),
+           KC = (0, aC.RandomRange)(this.direction1.y, this.direction2.y),
+           LC = (0, aC.RandomRange)(this.direction1.z, this.direction2.z);
+         PC ? DC.ZDC(AC, KC, LC) : oC.k.TransformNormalFromFloatsToRef(AC, KC, LC, CC, DC)
+       }
+       clone() {
+ ... (22 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1451-L1458` → after: `L1094-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1094-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1094-L1145) · [Before (L1451-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1451-L1458)

```diff
- 
-     function AA(XX, RX, CX) {
-       return aA(XX) || RX.includes(";") && function(XX) {
-         return XX.split(";").some((XX => aA(XX.split("=", 1)[0])))
-       }(RX) ? Mn : Yn.test(RX) ? CX ? hA(RX, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : Mn : RX
+   },
+   54426: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => mD
+     });
+     var oC = lC(40844),
+       aC = lC(39174),
+       PC = lC(39144),
+       AC = lC(42704),
+       KC = lC(54429),
+       LC = lC(39165),
+       vC = lC(42828),
+       bC = lC(39268),
+       cC = lC(40851),
+       hC = lC(40806),
+       kC = lC(39177);
+ ... (36 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1460-L1470` → after: `L1147-L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1147-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1147-L1189) · [Before (L1460-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1460-L1470)

```diff
- 
-     function oA(XX, RX) {
-       const CX = new URLSearchParams;
-       let fX = !1,
-         aX = !1;
-       for (const [nX, AX] of new URLSearchParams(XX)) {
-         const XX = PA(nX),
-           oX = PA(AX);
-         fX || (fX = XX !== nX || oX !== AX);
-         const iX = AA(XX, oX, RX);
-         fX || (fX = iX !== oX), aX = aA(XX) || iX !== oX, CX.append(XX, iX)
+     class rC {
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.radius = CC, this.radiusRange = DC, this.directionRandomizer = lC
+       }
+       startDirectionFunction(CC, DC, lC, oC) {
+         const aC = lC.position.subtract(CC.getTranslation()).normalize(),
+           AC = (0, kC.RandomRange)(0, this.directionRandomizer),
+           KC = (0, kC.RandomRange)(0, this.directionRandomizer),
+           LC = (0, kC.RandomRange)(0, this.directionRandomizer);
+         aC.x += AC, aC.y += KC, aC.z += LC, aC.normalize(), oC ? DC.mF(aC) : PC.k.TransformNormalFromFloatsToRef(aC.x, aC.y, aC.z, CC, DC)
+       }
+       startPositionFunction(CC, DC, lC, oC) {
+         const aC = this.radius - (0, kC.RandomRange)(0, this.radius * this.radiusRange),
+ ... (27 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1472-L1475` → after: `L1191-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1191-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1191-L1192) · [Before (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1472-L1475)

```diff
-       return {
-         changed: fX,
-         lastFieldSensitive: aX,
-         serialized: CX.toString()
+       parse(CC) {
+         this.radius = CC.radius, this.radiusRange = CC.radiusRange, this.directionRandomizer = CC.directionRandomizer
```

#### 71. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1478-L1487` → after: `L1195-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1195-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1195-L1240) · [Before (L1478-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1478-L1487)

```diff
- 
-     function iA(XX, RX) {
-       if (!XX.includes("=")) return {
-         value: LA(XX, RX),
-         lastFieldSensitive: !1
-       };
-       const CX = oA(XX, RX);
-       return {
-         value: CX.changed ? CX.serialized : XX,
-         lastFieldSensitive: CX.lastFieldSensitive
+     class yC {
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.radius = CC, this.radiusRange = DC, this.directionRandomizer = lC
+       }
+       startDirectionFunction(CC, DC, lC, oC) {
+         const aC = lC.position.subtract(CC.getTranslation()).normalize(),
+           AC = (0, kC.RandomRange)(0, this.directionRandomizer),
+           KC = (0, kC.RandomRange)(0, this.directionRandomizer),
+           LC = (0, kC.RandomRange)(0, this.directionRandomizer);
+         aC.x += AC, aC.y += KC, aC.z += LC, aC.normalize(), oC ? DC.mF(aC) : PC.k.TransformNormalFromFloatsToRef(aC.x, aC.y, aC.z, CC, DC)
+       }
+       startPositionFunction(CC, DC, lC, oC) {
+         const aC = this.radius - (0, kC.RandomRange)(0, this.radius * this.radiusRange),
+ ... (30 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1490-L1495` → after: `L1243-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1243-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1243-L1278) · [Before (L1490-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1490-L1495)

```diff
- 
-     function LA(XX, RX) {
-       return RX ? hA(XX, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : Yn.test(XX) ? Mn : XX
+     class iC extends yC {
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new PC.k(0, 1, 0),
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new PC.k(0, 1, 0);
+         super(CC), this.direction1 = DC, this.direction2 = lC
+       }
+       startDirectionFunction(CC, DC, lC, oC) {
+         const aC = (0, kC.RandomRange)(this.direction1.x, this.direction2.x),
+           AC = (0, kC.RandomRange)(this.direction1.y, this.direction2.y),
+           KC = (0, kC.RandomRange)(this.direction1.z, this.direction2.z);
+         oC ? DC.ZDC(aC, AC, KC) : PC.k.TransformNormalFromFloatsToRef(aC, AC, KC, CC, DC)
+       }
+       clone() {
+         const CC = new iC(this.radius, this.direction1, this.direction2);
+         return hC.c.DeepCopy(this, CC), CC
+ ... (20 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1497-L1499` → after: `L1280-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1280-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1280-L1345) · [Before (L1497-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1497-L1499)

```diff
- 
-     function cA(XX, RX, CX) {
-       return "#" === XX ? !RX.fragment && (RX.fragment = !0) : "?" === XX && (RX.fragment ? "=" !== CX && !RX.fragmentQuery && (RX.fragmentQuery = !0) : !RX.query && (RX.query = !0))
+     var XC = lC(40797);
+     class RC {
+       get radius() {
+         return this._radius
+       }
+       set radius(CC) {
+         this._radius = CC, this._buildHeight()
+       }
+       get angle() {
+         return this._angle
+       }
+       set angle(CC) {
+         this._angle = CC, this._buildHeight()
+       }
+       _buildHeight() {
+         0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
+ ... (50 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1501-L1619` → after: `L1347-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1347-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1347-L1383) · [Before (L1501-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1501-L1619)

```diff
- 
-     function dA(XX, RX) {
-       var CX;
-       if (XX.length > 8192 && In.test(XX)) return Mn;
-       const {
-         address: fX,
-         suffix: aX
-       } = RX.stripPunctuation ? function(XX) {
-         let RX = XX.length;
-         for (; RX > 0 && ".,;:!?)]}'".includes(XX[RX - 1]);) RX--;
-         return {
-           address: XX.slice(0, RX),
-           suffix: XX.slice(RX)
-         }
-       }(XX) : {
-         address: XX,
- ... (103 more removed lines; see GitHub link above)
+     class EC extends RC {
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new PC.k(0, 1, 0),
+           oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new PC.k(0, 1, 0);
+         super(CC, DC), this.direction1 = lC, this.direction2 = oC
+       }
+       startDirectionFunction(CC, DC, lC, oC) {
+         const aC = (0, kC.RandomRange)(this.direction1.x, this.direction2.x),
+           AC = (0, kC.RandomRange)(this.direction1.y, this.direction2.y),
+           KC = (0, kC.RandomRange)(this.direction1.z, this.direction2.z);
+         oC ? DC.ZDC(aC, AC, KC) : PC.k.TransformNormalFromFloatsToRef(aC, AC, KC, CC, DC)
+       }
+       clone() {
+         const CC = new EC(this.radius, this.angle, this.direction1, this.direction2);
+ ... (21 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1621-L1630` → after: `L1385-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1385-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1385-L1439) · [Before (L1621-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1621-L1630)

```diff
-     const eA = {}.propertyIsEnumerable;
- 
-     function bA(XX, RX) {
-       try {
-         return uA(XX, RX, {
-           ancestors: new WeakSet,
-           remainingNodes: 1e4
-         }, 0)
-       } catch (XX) {
-         return []
+     class xC {
+       get mesh() {
+         return this._mesh
+       }
+       set mesh(CC) {
+         this._mesh !== CC && (this._mesh = CC, CC ? (this._indices = CC.VaC(), this._positions = CC.getVerticesData(AC.l.PositionKind), this._normals = CC.getVerticesData(AC.l.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
+       }
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         this._indices = null, this._positions = null, this._normals = null, this._storedNormal = PC.k.Zero(), this._mesh = null, this.direction1 = new PC.k(0, 1, 0), this.direction2 = new PC.k(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = CC
+       }
+       startDirectionFunction(CC, DC, lC, oC) {
+         if (this.useMeshNormalsForDirection && this._normals) return void PC.k.TransformNormalToRef(this._storedNormal, CC, DC);
+         const aC = (0, kC.RandomRange)(this.direction1.x, this.direction2.x),
+           AC = (0, kC.RandomRange)(this.direction1.y, this.direction2.y),
+           KC = (0, kC.RandomRange)(this.direction1.z, this.direction2.z);
+ ... (39 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1633-L1670` → after: `L1442-L1444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1442-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1442-L1444) · [Before (L1633-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1633-L1670)

```diff
- 
-     function QA(XX, RX, CX, fX) {
-       if (0 >= CX.remainingNodes) return {
-         stringValue: fa
-       };
-       if (CX.remainingNodes--, MC(XX)) return {
-         boolValue: XX
-       };
-       if ("bigint" == typeof XX) return function(XX, RX) {
-         const CX = XX.toString(),
-           fX = BigInt("9223372036854775808");
-         return XX >= fX || -fX > XX ? (null == RX || RX.debug(`Attribute ${CX} is outside the int64 range; encoding it as a string`), {
-           stringValue: CX
-         }) : {
-           intValue: CX
-         }
- ... (22 more removed lines; see GitHub link above)
+     class nC {
+       get targetStopDuration() {
+         return this._targetStopDuration
```

#### 77. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1672-L1711` → after: `L1446-L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1446-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1446-L1508) · [Before (L1672-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1672-L1711)

```diff
-       if ("string" == typeof XX) return {
-         stringValue: na(XX)
-       };
-       if ("function" == typeof XX) return {
-         stringValue: "[Function]"
-       };
-       if ("symbol" == typeof XX) return {
-         stringValue: String(XX)
-       };
-       if ("object" == typeof XX && null !== XX) {
-         if (CX.ancestors.has(XX)) return {
-           stringValue: "[Circular]"
-         };
-         if (fX >= 20) return {
-           stringValue: fa
-         };
- ... (24 more removed lines; see GitHub link above)
+       set targetStopDuration(CC) {
+         this._targetStopDuration !== CC && (this._targetStopDuration = CC)
+       }
+       get isNodeGenerated() {
+         return !1
+       }
+       get noiseTexture() {
+         return this._noiseTexture
+       }
+       set noiseTexture(CC) {
+         this._noiseTexture !== CC && (this._noiseTexture = CC, this._reset())
+       }
+       get attractors() {
+         return this._attractors.slice(0)
+       }
+       addAttractor(CC) {
+ ... (47 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1714-L1715` → after: `L1512-L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1512-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1512-L1513) · [Before (L1714-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1714-L1715)

```diff
-       return {
-         stringValue: na(String(XX))
+       getDragGradients() {
+         return this._dragGradients
```

#### 79. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1717-L1730` → after: `L1515-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1515-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1515-L1516) · [Before (L1717-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1717-L1730)

```diff
-     }
- 
-     function TA(XX, RX, CX, fX) {
-       const aX = [],
-         nX = Math.min(XX.length, 1e3);
-       let AX = 0;
-       for (; nX > AX && CX.remainingNodes > 0; AX++) try {
-         const nX = AX in XX ? XX[AX] : void 0;
-         if (pC(nX)) continue;
-         aX.push(QA(nX, RX, CX, fX))
-       } catch (XX) {
-         aX.push({
-           stringValue: aa
-         })
+       getLimitVelocityGradients() {
+         return this._limitVelocityGradients
```

#### 80. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1732-L1746` → after: `L1518-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1518-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1518-L1606) · [Before (L1732-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1732-L1746)

```diff
-       return XX.length > AX && aX.push({
-         stringValue: fa
-       }), aX
-     }
- 
-     function uA(XX, RX, CX, fX) {
-       const aX = [];
-       for (const nX in XX)
-         if (eA.call(XX, nX)) {
-           if (!nX) {
-             null == RX || RX.debug("Dropping an attribute with an empty key");
-             continue
-           }
-           if (aX.length >= 1e3 || 0 >= CX.remainingNodes) {
-             null == RX || RX.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+       getColorGradients() {
+         return this._colorGradients
+       }
+       getSizeGradients() {
+         return this._sizeGradients
+       }
+       getColorRemapGradients() {
+         return this._colorRemapGradients
+       }
+       getAlphaRemapGradients() {
+         return this._alphaRemapGradients
+       }
+       getLifeTimeGradients() {
+         return this._lifeTimeGradients
+       }
+       getAngularSpeedGradients() {
+ ... (73 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1749-L1824` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1609) · [Before (L1749-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1749-L1824)

```diff
-           try {
-             const AX = XX[nX];
-             if (JC(AX) || zC(AX)) continue;
-             aX.push({
-               key: na(nX),
-               value: QA(AX, RX, CX, fX)
-             })
-           } catch (XX) {
-             aX.push({
-               key: na(nX),
-               value: {
-                 stringValue: aa
-               }
-             })
-           }
-         } return aX
- ... (60 more removed lines; see GitHub link above)
+           lC++
```

#### 82. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1835-L1857` → after: `L1612-L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1612-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1612-L1614) · [Before (L1835-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1835-L1857)

```diff
-     }
- 
-     function BA(XX, RX, CX, fX) {
-       const aX = XX.level || "info",
-         {
-           text: nX,
-           number: AX
-         } = ZA[aX] || JA,
-         oX = function() {
-           let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-           return String(XX) + "000000"
-         }(BC(fX) ? fX : void 0),
-         iX = {};
-       RX.distinctId && (iX.posthogDistinctId = RX.distinctId), RX.sessionId && (iX.sessionId = RX.sessionId), RX.windowId && (iX["window.id"] = RX.windowId), pC(RX.sessionStartTimestamp) || (iX.sessionStartTimestamp = String(RX.sessionStartTimestamp)), pC(RX.lastActivityTimestamp … [truncated]
-       const LX = ua({}, iX),
-         cX = XX.attributes;
- ... (7 more removed lines; see GitHub link above)
+       _removeGradientAndTexture(CC, DC, lC) {
+         if (!DC) return this;
+         let oC = 0;
```

#### 83. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1859-L1863` → after: `L1616-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1616-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1616-L1618) · [Before (L1859-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1859-L1863)

```diff
-           let XX;
-           try {
-             XX = cX[CX]
-           } catch (RX) {
-             XX = aa
+           if (aC.gradient === CC) {
+             DC.splice(oC, 1);
+             break
```

#### 84. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1865-L1870` → after: `L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1620) · [Before (L1865-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1865-L1870)

```diff
-           Object.defineProperty(LX, CX, {
-             value: XX,
-             enumerable: !0,
-             writable: !0,
-             configurable: !0
-           })
+           oC++
```

#### 85. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1908` → after: `L1625-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1625-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1625-L1632) · [Before (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1908)

```diff
-         this._onFire = XX, this._firesAt = 0
+         this.animations = [], this.renderingGroupId = 0, this.emitter = PC.k.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, t … [truncated]
+       }
+       createPointEmitter(CC, DC) {
+         const lC = function(CC, DC) {
+           const lC = new QC;
+           return lC.direction1 = CC, lC.direction2 = DC, lC
+         }(CC, DC);
+         return this.particleEmitterType = lC, lC
```

#### 86. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1910-L1911` → after: `L1634-L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1634-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1634-L1638) · [Before (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1910-L1911)

```diff
-       get pending() {
-         return !!this._timer
+       createHemisphericEmitter() {
+         const CC = function() {
+           return new rC(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
+         }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
+         return this.particleEmitterType = CC, CC
```

#### 87. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1913-L1916` → after: `L1640-L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1640-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1640-L1644) · [Before (L1913-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1913-L1916)

```diff
-       arm(XX) {
-         this.clear(), this._firesAt = Date.now() + XX, this._timer = Ga((() => {
-           this._timer = void 0, this._onFire()
-         }), XX)
+       createSphereEmitter() {
+         const CC = function() {
+           return new yC(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
+         }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
+         return this.particleEmitterType = CC, CC
```

#### 88. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1918-L1919` → after: `L1646-L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1646-L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1646-L1682) · [Before (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1918-L1919)

```diff
-       armNoEarlierThan(XX) {
-         this._timer && Date.now() + XX <= this._firesAt || this.arm(XX)
+       createDirectedSphereEmitter() {
+         const CC = function() {
+           let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+             DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new PC.k(0, 1, 0),
+             lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new PC.k(0, 1, 0);
+           return new iC(CC, DC, lC)
+         }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new PC.k(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new PC.k(0, 1, 0));
+         return this.particleEmitterType = CC, CC
+       }
+       createCylinderEmitter() {
+         const CC = function() {
+           let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+             DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+             lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+             oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+           return new XC.e(CC, DC, lC, oC)
+ ... (21 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1921-L1922` → after: `L1684-L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1684-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1684-L1702) · [Before (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1921-L1922)

```diff
-       clear() {
-         this._timer && (clearTimeout(this._timer), this._timer = void 0)
+       createDirectedConeEmitter() {
+         const CC = function() {
+           let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+             DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
+             lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new PC.k(0, 1, 0),
+             oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new PC.k(0, 1, 0);
+           return new EC(CC, DC, lC, oC)
+         }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new PC.k(0, 1, 0), arguments.length > 3 && void 0 !== argum … [truncated]
+         return this.particleEmitterType = CC, CC
+       }
+       createBoxEmitter(CC, DC, lC, oC) {
+         const aC = new cC.b;
+         return this.particleEmitterType = aC, this.direction1 = CC, this.direction2 = DC, this.minEmitBox = lC, this.maxEmitBox = oC, aC
+       }
+       createMeshEmitter() {
+         const CC = function() {
+ ... (3 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1929-L1943` → after: `L1705-L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1705-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1705-L1708) · [Before (L1929-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1929-L1943)

```diff
- 
-     function xA(XX, RX, CX, fX) {
-       const aX = Math.min(Math.max(0, RX - 1), 6),
-         nX = XX * Math.pow(2, aX);
-       return Math.round((void 0 === fX ? nX : Math.min(nX, Math.max(fX, XX))) * CX)
-     }
-     var yA = class {
-       constructor(XX, RX, CX, fX, aX) {
-         let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
-           AX = arguments.length > 6 ? arguments[6] : void 0;
-         var oX;
-         this._instance = XX, this._config = RX, this._logger = CX, this._getContext = fX, this._onReady = aX, this._waitForStoragePersist = nX, this._scopeName = AX, this._flushTimer = new UA((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
-       }
-       clearQueue() {
-         this._queueGeneration++, this._instance.setPersistedProperty(iC.LogsQueue, [])
+     nC.BLENDMODE_ONEONE = 0, nC.BLENDMODE_STANDARD = 1, nC.BLENDMODE_ADD = 2, nC.BLENDMODE_MULTIPLY = 3, nC.BLENDMODE_MULTIPLYADD = 4, nC.BLENDMODE_SUBTRACT = -1;
+     class wC {
+       constructor() {
+         this.attachedSubEmitters = null, this.currentColor1 = new bC.f(0, 0, 0, 0), this.currentColor2 = new bC.f(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVeloci … [truncated]
```

#### 91. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1946` → after: `L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1711) · [Before (L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1946)

```diff
-         this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
+         this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoor … [truncated]
```

#### 92. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1948-L1949` → after: `L1713-L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1713-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1713-L1716) · [Before (L1948-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1948-L1949)

```diff
-       onReconnect() {
-         this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
+     }
+     class uC {
+       constructor(CC) {
+         this.particleSystem = CC, this.position = PC.k.Zero(), this.direction = PC.k.Zero(), this.color = new bC.f(0, 0, 0, 0), this.colorStep = new bC.f(0, 0, 0, 0), this.initialColor = new bC.f(0, 0, 0, 0), this.colorDead = new bC.f(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, … [truncated]
```

#### 93. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1951-L1977` → after: `L1718-L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1718-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1718-L1719) · [Before (L1951-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1951-L1977)

```diff
-       captureLog(XX, RX) {
-         var CX;
-         if (this._instance.isDisabled) return;
-         if (this._instance.optedOut) return;
-         if (!(null == XX ? void 0 : XX.body)) return;
-         const fX = this._runBeforeSend(XX);
-         if (null === fX) return;
-         if (!fX.body) return void this._logger.info("Log was rejected in beforeSend function");
-         if (!this._checkRateLimit()) return;
-         const aX = {
-           record: BA(fX, null !== (CX = null == RX ? void 0 : RX.context) && void 0 !== CX ? CX : this._getContext(), this._logger, null == RX ? void 0 : RX.occurredAtMs)
-         };
-         this._onReady((() => this._enqueue(aX)))
-       }
-       _runBeforeSend(XX) {
-         const RX = this._config.beforeSend;
- ... (11 more removed lines; see GitHub link above)
+       _updateCellInfoFromSystem() {
+         this.cellIndex = this.particleSystem.startSpriteCellID
```

#### 94. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1979-L2015` → after: `L1721-L1734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1721-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1721-L1734) · [Before (L1979-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L1979-L2015)

```diff
-       _checkRateLimit() {
-         if (void 0 === this._maxLogsPerInterval) return !0;
-         const XX = Date.now(),
-           RX = XX - this._intervalWindowStart;
-         return this._rateCapWindowMs > RX && RX >= 0 || (this._intervalWindowStart = XX, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`capture … [truncated]
-       }
-       flush() {
-         var XX = this;
-         return DC((function*() {
-           if (!XX._instance.isDisabled) return XX._flushPromise || (XX._flushPromise = XX._flushInner().finally((() => {
-             XX._flushPromise = null
-           }))), XX._flushPromise
-         }))()
-       }
-       _flushInner() {
-         var XX = this;
- ... (21 more removed lines; see GitHub link above)
+       updateCellIndex() {
+         let CC = this.age,
+           DC = this.particleSystem.spriteCellChangeSpeed;
+         this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === DC ? (DC = 1, CC = this._properties.randomCellOffset) : CC += this._properties.randomCellOffset);
+         const lC = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
+         let oC;
+         oC = this._properties.initialSpriteCellLoop ? (0, kC.Clamp)(CC * DC % this.lifeTime / this.lifeTime) : (0, kC.Clamp)(CC * DC / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + oC * lC | 0
+       }
+       _inheritParticleInfoToSubEmitter(CC) {
+         if (CC.particleSystem.emitter.position) {
+           const DC = CC.particleSystem.emitter;
+           if (DC.position.mF(this.position), CC.inheritDirection) {
+             const CC = PC.g.tQ[0];
+             this.direction.normalizeToRef(CC), DC.setDirection(CC, 0, Math.PI / 2)
```

#### 95. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2017` → after: `L1736-L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1736-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1736-L1739) · [Before (L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2017)

```diff
-         }))()
+         } else {
+           CC.particleSystem.emitter.mF(this.position)
+         }
+         this.direction.scaleToRef(CC.inheritedVelocityAmount / 2, PC.g.tQ[0]), CC.particleSystem._inheritedVelocityOffset.mF(PC.g.tQ[0])
```

#### 96. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2019-L2026` → after: `L1741-L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1741-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1741-L1743) · [Before (L2019-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2019-L2026)

```diff
-       _persistQueueAdvance(XX) {
-         var RX = this;
-         return DC((function*() {
-           var CX;
-           const fX = Math.max(0, XX - RX._evictedSinceAdvance),
-             aX = null !== (CX = RX._instance.getPersistedProperty(iC.LogsQueue)) && void 0 !== CX ? CX : [];
-           RX._instance.setPersistedProperty(iC.LogsQueue, aX.slice(fX)), yield RX._waitForStoragePersist()
-         }))()
+       _inheritParticleInfoToSubEmitters() {
+         if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
+           for (const CC of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(CC)
```

#### 97. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2028-L2029` → after: `L1745-L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1745-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1745-L1746) · [Before (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2028-L2029)

```diff
-       _buildResourceAttributes() {
-         return VA(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
+       _reset() {
+         this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = uC._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
```

#### 98. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2031-L2071` → after: `L1748-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1748-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1748-L1749) · [Before (L2031-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2031-L2071)

```diff
-       _enqueue(XX) {
-         var RX;
-         if (this._instance.optedOut) return;
-         const CX = null !== (RX = this._instance.getPersistedProperty(iC.LogsQueue)) && void 0 !== RX ? RX : [];
-         this._maxQueueSize > CX.length || (CX.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), CX.push(XX), this._instance.setPersistedProperty(iC.LogsQueue, CX), this._maxBufferSize > CX.length || this._retryAfter.isOpen()  … [truncated]
-       }
-       _armFlushTimer() {
-         this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
-       }
-       _nextFlushDelay() {
-         return Math.max(xA(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
-       }
-       _hasQueuedRecords() {
-         const XX = this._instance.getPersistedProperty(iC.LogsQueue);
-         return !!XX && XX.length > 0
-       }
- ... (25 more removed lines; see GitHub link above)
+       copyTo(CC) {
+         CC.position.mF(this.position), this._properties.initialDirection ? CC._properties.initialDirection ? CC._properties.initialDirection.mF(this._properties.initialDirection) : CC._properties.initialDirection = this._properties.initialDirection.clone() : CC._properties.initia … [truncated]
```

#### 99. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2084-L2088` → after: `L1752-L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1752-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1752-L1756) · [Before (L2084-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2084-L2088)

```diff
-     var KA = class {
-       constructor(XX, RX, CX) {
-         this._instance = XX, this._config = RX, this._logger = CX, this._series = new Map, this._flushTimer = new UA((() => this.flush().catch((XX => {
-           this._logger.error("Metrics flush failed:", XX)
-         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new ia, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
+     uC._Count = 0;
+     var jC = lC(43433);
+     class SC {
+       get currentFrame() {
+         return this._currentFrame
```

#### 100. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2090-L2099` → after: `L1758-L1759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1758-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1758-L1759) · [Before (L2090-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2090-L2099)

```diff
-       count(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           CX = arguments.length > 2 ? arguments[2] : void 0;
-         this._capture({
-           name: XX,
-           type: "count",
-           value: RX,
-           unit: null == CX ? void 0 : CX.unit,
-           attributes: null == CX ? void 0 : CX.attributes
-         })
+       get _evaluatedFrom() {
+         return this._playbackFrom
```

#### 101. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2101-L2108` → after: `L1761-L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1761-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1761-L1762) · [Before (L2101-L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2101-L2108)

```diff
-       gauge(XX, RX, CX) {
-         this._capture({
-           name: XX,
-           type: "gauge",
-           value: RX,
-           unit: null == CX ? void 0 : CX.unit,
-           attributes: null == CX ? void 0 : CX.attributes
-         })
+       get _evaluatedTo() {
+         return this._playbackTo
```

#### 102. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2110-L2117` → after: `L1764-L1765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1764-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1764-L1765) · [Before (L2110-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2110-L2117)

```diff
-       histogram(XX, RX, CX) {
-         this._capture({
-           name: XX,
-           type: "histogram",
-           value: RX,
-           unit: null == CX ? void 0 : CX.unit,
-           attributes: null == CX ? void 0 : CX.attributes
-         })
+       get _evaluatedProgress() {
+         return this._playbackProgress
```

#### 103. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2119-L2132` → after: `L1767-L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1767-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1767-L1768) · [Before (L2119-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2119-L2132)

```diff
-       flush() {
-         var XX = this;
-         const RX = this._flushPromise,
-           CX = function() {
-             var CX = DC((function*() {
-               RX && (yield RX.catch((() => {}))), yield XX._doFlush()
-             }));
-             return function() {
-               return CX.apply(this, arguments)
-             }
-           }()().finally((() => {
-             this._flushPromise === CX && (this._flushPromise = null)
-           }));
-         return this._flushPromise = CX, CX
+       get _evaluatedSyncRoot() {
+         return this._playbackSyncRoot
```

#### 104. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2134-L2137` → after: `L1770-L1771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1770-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1770-L1771) · [Before (L2134-L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2134-L2137)

```diff
-       drainWindow() {
-         if (0 === this._series.size) return null;
-         const XX = this._series;
-         return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(XX)
+       get _evaluatedJump() {
+         return this._playbackJumped
```

#### 105. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2139-L2167` → after: `L1773-L1774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1773-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1773-L1774) · [Before (L2139-L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2139-L2167)

```diff
-       reset() {
-         this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Se … [truncated]
-       }
-       _capture(XX) {
-         if (this._instance.isDisabled || this._instance.optedOut) return;
-         const RX = this._runBeforeSend(XX);
-         if (null === RX) return;
-         if (!RX.name || "string" != typeof RX.name) return void this._logger.warn("Dropping metric with empty name");
-         if ("number" != typeof RX.value || !Number.isFinite(RX.value)) return void this._logger.warn(`Dropping metric '${RX.name}': value must be a finite number`);
-         if ("count" === RX.type && 0 > RX.value) return void this._logger.warn(`Dropping count '${RX.name}': counters are monotonic, value must be >= 0`);
-         let CX, fX;
-         try {
-           CX = RX.attributes ? ua({}, RX.attributes) : void 0, fX = vA(RX.type, RX.name, RX.unit, CX)
-         } catch (XX) {
-           return void this._logger.warn(`Dropping metric '${RX.name}': attributes could not be serialized`, XX)
-         }
- ... (13 more removed lines; see GitHub link above)
+       get weight() {
+         return this._weight
```

#### 106. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2169-L2170` → after: `L1776-L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1776-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1776-L1777) · [Before (L2169-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2169-L2170)

```diff
-       _admitNewSeries() {
-         return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribut … [truncated]
+       get currentValue() {
+         return this._currentValue
```

#### 107. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2172-L2197` → after: `L1779-L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1779-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1779-L1783) · [Before (L2172-L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2172-L2197)

```diff
-       _fold(XX, RX) {
-         switch (XX.type) {
-           case "count":
-             var CX;
-             XX.total = (null !== (CX = XX.total) && void 0 !== CX ? CX : 0) + RX;
-             break;
-           case "gauge":
-             XX.last = RX;
-             break;
-           case "histogram": {
-             XX.hist || (XX.hist = {
-               count: 0,
-               sum: 0,
-               min: RX,
-               max: RX,
-               bucketCounts: new Array(kA.length + 1).fill(0)
- ... (10 more removed lines; see GitHub link above)
+       get targetPath() {
+         return this._targetPath
+       }
+       get target() {
+         return this._currentActiveTarget
```

#### 108. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2199-L2209` → after: `L1785-L1798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1785-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1785-L1798) · [Before (L2199-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2199-L2209)

```diff
-       _runBeforeSend(XX) {
-         const RX = this._config.beforeSend;
-         if (!RX) return XX;
-         const CX = TC(RX) ? RX : [RX];
-         let fX = XX;
-         for (const aX of CX) try {
-           const XX = aX(fX);
-           if (!XX) return this._logger.info("Metric was rejected in beforeSend function"), null;
-           fX = XX
-         } catch (XX) {
-           return this._logger.error("Error in beforeSend function for metric:", XX), null
+       get isAdditive() {
+         return this._host && this._host.isAdditive
+       }
+       constructor(CC, DC, lC, oC) {
+         if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget  … [truncated]
+             key: 0,
+             repeatCount: 0,
+             EP: this._getCorrectLoopMode()
+           }, this._animation.dataType === jC.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = PC.d.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
+           const CC = {
+             frame: 0,
+             value: this._keys[0].value
+           };
+           this._keys.splice(0, 0, CC)
```

#### 109. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2211` → after: `L1800-L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1800-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1800-L1836) · [Before (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2211)

```diff
-         return fX
+         if (this.Sc instanceof Array) {
+           let CC = 0;
+           for (const DC of this.Sc) this._preparePath(DC, CC), this._getOriginalValues(CC), CC++;
+           this._targetIsArray = !0
+         } else this._preparePath(this.Sc), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
+         const aC = DC.getEvents();
+         if (aC && aC.length > 0)
+           for (const PC of aC) this._events.push(PC._clone());
+         this._enableBlending = CC && CC.animationPropertiesOverride ? CC.animationPropertiesOverride.enableBlending : this._animation.enableBlending
+       }
+       _preparePath(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const lC = this._animation.targetPropertyPath;
+         if (lC.length > 1) {
+           let oC = CC;
+           for (let CC = 0; CC < lC.length - 1; CC++) {
+ ... (21 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2213-L2235` → after: `L1838-L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1838-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1838-L1861) · [Before (L2213-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2213-L2235)

```diff
-       _armFlushTimer() {
-         this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
-       }
-       _nextFlushDelay() {
-         return Math.max(xA(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
-       }
-       _doFlush() {
-         var XX = this;
-         return DC((function*() {
-           if (XX._flushTimer.clear(), 0 === XX._series.size) return;
-           const RX = XX._series;
-           XX._series = new Map, XX._seriesCapWarned = !1, XX._typeByName = new Map, XX._typeCollisionWarned = new Set;
-           const CX = XX._generation,
-             fX = yield XX._instance._sendMetricsBatch(XX._buildPayload(RX));
-           if (CX === XX._generation) switch (XX._retryAfter.record(fX), "retry-later" === fX.kind ? (XX._consecutiveFlushFailures++, XX._flushJitter = FA()) : (XX._consecutiveFlushFailures = 0, XX._flushJitter = 1), XX._flushTimer.pending && XX._flushTimer.arm(XX._nextFlushDelay( … [truncated]
-             case "ok":
- ... (7 more removed lines; see GitHub link above)
+       dispose() {
+         const CC = this._animation.runtimeAnimations.indexOf(this);
+         CC > -1 && this._animation.runtimeAnimations.splice(CC, 1)
+       }
+       setValue(CC, DC) {
+         if (this._targetIsArray)
+           for (let lC = 0; lC < this.Sc.length; lC++) {
+             const oC = this.Sc[lC];
+             this._setValue(oC, this._activeTargets[lC], CC, DC, lC)
+           } else this._setValue(this.Sc, this._directTarget, CC, DC, 0)
+       }
+       _getOriginalValues() {
+         let CC, DC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         const lC = this._activeTargets[DC];
+         if (jC.c.InheritOriginalValueFromActiveAnimations) {
+           const CC = this._scene._activeAnimatables;
+ ... (8 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2310-L2318` → after: `L1864-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1864-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1864-L1967) · [Before (L2310-L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2310-L2318)

```diff
-         return Array.from(CX.values())
-       }
-       _mergeWindowBack(XX) {
-         for (const [fX, aX] of XX) {
-           const XX = this._series.get(fX);
-           if (XX) switch (XX.windowStartMs = Math.min(XX.windowStartMs, aX.windowStartMs), XX.type) {
-             case "count":
-               var RX, CX;
-               XX.total = (null !== (RX = XX.total) && void 0 !== RX ? RX : 0) + (null !== (CX = aX.total) && void 0 !== CX ? CX : 0);
+         CC = lC.getLocalMatrix && "_matrix" === this._targetPath ? lC.getLocalMatrix() : lC[this._targetPath], CC && CC.clone ? this._originalValue[DC] = CC.clone() : this._originalValue[DC] = CC
+       }
+       _registerTargetForLateAnimationBinding(CC, DC) {
+         const lC = CC.target;
+         this._scene._registeredForLateAnimationBindings.pushNoDuplicate(lC), lC._lateAnimationHolders || (lC._lateAnimationHolders = {}), lC._lateAnimationHolders[CC.targetPath] || (lC._lateAnimationHolders[CC.targetPath] = {
+           totalWeight: 0,
+           totalAdditiveWeight: 0,
+           animations: [],
+           additiveAnimations: [],
+           originalValue: DC
+         }), CC.isAdditive ? (lC._lateAnimationHolders[CC.targetPath].additiveAnimations.push(CC), lC._lateAnimationHolders[CC.targetPath].totalAdditiveWeight += CC.weight) : (lC._lateAnimationHolders[CC.targetPath].animations.push(CC), lC._lateAnimationHolders[CC.targetPath].tota … [truncated]
+       }
+       _setValue(CC, DC, lC, oC, aC) {
+         const AC = this._scene._animationWrites,
+           KC = this._scene._animationWriteCount++;
+         let LC = AC[KC];
+ ... (88 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2320` → after: `L1969-L1970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1969-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1969-L1970) · [Before (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2320)

```diff
-             case "gauge":
+             case jC.c.ANIMATIONTYPE_QUATERNION:
+               PC = jC.m;
```

#### 113. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2322-L2408` → after: `L1972-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1972-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L1972-L2014) · [Before (L2322-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2322-L2408)

```diff
-             case "histogram":
-               if (aX.hist)
-                 if (XX.hist) {
-                   XX.hist.count += aX.hist.count, XX.hist.sum += aX.hist.sum, XX.hist.min = Math.min(XX.hist.min, aX.hist.min), XX.hist.max = Math.max(XX.hist.max, aX.hist.max);
-                   for (let RX = 0; XX.hist.bucketCounts.length > RX; RX++) XX.hist.bucketCounts[RX] += aX.hist.bucketCounts[RX]
-                 } else XX.hist = aX.hist
-           } else this._admitNewSeries() && this._series.set(fX, aX)
-         }
-       }
-     };
-     const qA = function(XX) {
-         let {
-           debugEnabled: RX
-         } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const CX = {
-           _log(CX) {
- ... (71 more removed lines; see GitHub link above)
+             case jC.c.ANIMATIONTYPE_VECTOR3:
+               PC = jC.s;
+               break;
+             case jC.c.ANIMATIONTYPE_VECTOR2:
+               PC = jC.r;
+               break;
+             case jC.c.ANIMATIONTYPE_SIZE:
+               PC = jC.p;
+               break;
+             case jC.c.ANIMATIONTYPE_COLOR3:
+               PC = jC.j;
+               break;
+             case jC.c.ANIMATIONTYPE_COLOR4:
+               PC = jC.k
+           }
+           const rC = this._host ? this._host.syncRoot : null;
+ ... (27 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2411-L2449` → after: `L2018-L2025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2018-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2018-L2025) · [Before (L2411-L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2411-L2449)

```diff
-       },
-       OA = function(XX) {
-         const RX = {};
-         return IA(XX, (function(XX, CX) {
-           (WC(XX) && XX.length > 0 || BC(XX)) && (RX[CX] = XX)
-         })), RX
-       };
- 
-     function gA(XX) {
-       const RX = ua({}, XX);
-       for (const CX of ["name", "message", "stack", "cause", "errors"]) try {
-         CX in XX && (RX[CX] = XX[CX])
-       } catch (XX) {}
-       return RX
-     }
-     const EA = ["herokuapp.com", "vercel.app", "netlify.app"];
- ... (23 more removed lines; see GitHub link above)
+         const hC = AC._interpolate(LC, this._animationState);
+         if (this.setValue(hC, PC), bC.length)
+           for (let kC = 0; kC < bC.length; kC++)
+             if (cC >= 0 && LC >= bC[kC].frame && bC[kC].frame >= DC || cC < 0 && LC <= bC[kC].frame && bC[kC].frame <= DC) {
+               const CC = bC[kC];
+               CC.isDone || (CC.onlyOnce && (bC.splice(kC, 1), kC--), CC.isDone = !0, CC.action(LC))
+             } return vC || (this._stopped = !0), vC
+       }
```

#### 115. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2451-L2463` → after: `L2027-L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2027-L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2027-L2030) · [Before (L2451-L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2451-L2463)

```diff
-     const Ro = XX => {
-       if (rR) {
-         try {
-           const RX = XX + "=",
-             CX = rR.cookie.split(";").filter((XX => XX.length));
-           for (let XX = 0; CX.length > XX; XX++) {
-             let fX = CX[XX];
-             for (;
-               " " == fX.charAt(0);) fX = fX.substring(1, fX.length);
-             if (0 === fX.indexOf(RX)) return decodeURIComponent(fX.substring(RX.length, fX.length))
-           }
-         } catch (XX) {}
-         return null
+     var BC = lC(42430);
+     class sC {
+       get syncRoot() {
+         return this._syncRoot
```

#### 116. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2465-L2490` → after: `L2032-L2046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2032-L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2032-L2046) · [Before (L2465-L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2465-L2490)

```diff
-     };
-     Math.trunc || (Math.trunc = function(XX) {
-       return 0 > XX ? Math.ceil(XX) : Math.floor(XX)
-     }), Number.isInteger || (Number.isInteger = function(XX) {
-       return BC(XX) && isFinite(XX) && Math.floor(XX) === XX
-     });
-     var Co = class XX {
-         constructor(XX) {
-           if (this.bytes = XX, 16 !== XX.length) throw new TypeError("not 128-bit length")
-         }
-         static fromFieldsV7(RX, CX, fX, aX) {
-           if (!Number.isInteger(RX) || !Number.isInteger(CX) || !Number.isInteger(fX) || !Number.isInteger(aX) || 0 > RX || 0 > CX || 0 > fX || 0 > aX || RX > 0xffffffffffff || CX > 4095 || fX > 1073741823 || aX > 4294967295) throw new RangeError("invalid field value");
-           const nX = new Uint8Array(16);
-           return nX[0] = RX / Math.pow(2, 40), nX[1] = RX / Math.pow(2, 32), nX[2] = RX / Math.pow(2, 24), nX[3] = RX / Math.pow(2, 16), nX[4] = RX / 256, nX[5] = RX, nX[6] = 112 | CX >>> 8, nX[7] = CX, nX[8] = 128 | fX >>> 24, nX[9] = fX >>> 16, nX[10] = fX >>> 8, nX[11] = fX, n … [truncated]
-         }
-         toString() {
- ... (10 more removed lines; see GitHub link above)
+       get masterFrame() {
+         return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
+       }
+       get weight() {
+         return this._weight
+       }
+       set weight(CC) {
+         this._weight = -1 !== CC ? Math.min(Math.max(CC, 0), 1) : -1
+       }
+       get speedRatio() {
+         return this._speedRatio
+       }
+       set speedRatio(CC) {
+         for (let DC = 0; DC < this._runtimeAnimations.length; DC++) {
+           this._runtimeAnimations[DC]._prepareForSpeedRatioChange(CC)
```

#### 117. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2492-L2497` → after: `L2048-L2081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2048-L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2048-L2081) · [Before (L2492-L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2492-L2497)

```diff
-         compareTo(XX) {
-           for (let RX = 0; 16 > RX; RX++) {
-             const CX = this.bytes[RX] - XX.bytes[RX];
-             if (0 !== CX) return Math.sign(CX)
-           }
-           return 0
+         this._speedRatio = CC, null !== this._goToFrame && this.goToFrame(this._goToFrame)
+       }
+       get elapsedTime() {
+         return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
+       }
+       constructor(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
+           PC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
+           KC = arguments.length > 6 ? arguments[6] : void 0,
+           LC = arguments.length > 7 ? arguments[7] : void 0,
+           vC = arguments.length > 8 ? arguments[8] : void 0,
+           bC = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
+           cC = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
+         this.target = DC, this.fromFrame = lC, this.toFrame = oC, this.loopAnimation = PC, this.onAnimationEnd = KC, this.onAnimationLoop = vC, this.isAdditive = bC, this.playOrder = cC, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._ … [truncated]
+ ... (18 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2499-L2508` → after: `L2083-L2144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2083-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2083-L2144) · [Before (L2499-L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2499-L2508)

```diff
-       },
-       fo = class {
-         generate() {
-           const XX = this.generateOrAbort();
-           if (!zC(XX)) return XX;
-           {
-             this._timestamp = 0;
-             const XX = this.generateOrAbort();
-             if (zC(XX)) throw new Error("Could not generate UUID after timestamp reset");
-             return XX
+       }
+       getAnimationByTargetProperty(CC) {
+         const DC = this._runtimeAnimations;
+         for (let lC = 0; lC < DC.length; lC++)
+           if (DC[lC].animation.targetProperty === CC) return DC[lC].animation;
+         return null
+       }
+       getRuntimeAnimationByTargetProperty(CC) {
+         const DC = this._runtimeAnimations;
+         for (let lC = 0; lC < DC.length; lC++)
+           if (DC[lC].animation.targetProperty === CC) return DC[lC];
+         return null
+       }
+       reset() {
+         const CC = this._runtimeAnimations;
+         for (let DC = 0; DC < CC.length; DC++) CC[DC].reset(!0);
+ ... (46 more added lines; see GitHub link above)
```

#### 119. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2510-L2519` → after: `L2146-L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2146-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2146-L2152) · [Before (L2510-L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2510-L2519)

```diff
-         }
-         generateOrAbort() {
-           const XX = (() => {
-             const XX = Date.now();
-             return BC(XX) && isFinite(XX) ? Math.min(Math.max(Math.floor(XX), 0), 0xffffffffffff) : 0
-           })();
-           if (XX > this._timestamp) this._timestamp = XX, this._resetCounter();
-           else {
-             if (this._timestamp >= XX + 1e4) return;
-             this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
+         } else {
+           const CC = this._scene._activeAnimatables.indexOf(this);
+           if (CC > -1) {
+             lC || this._scene._activeAnimatables.splice(CC, 1);
+             const DC = this._runtimeAnimations;
+             for (let CC = 0; CC < DC.length; CC++) DC[CC].dispose();
+             this._runtimeAnimations.length = 0, oC || this._raiseOnAnimationEnd()
```

#### 120. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2540-L2541` → after: `L2156-L2161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2156-L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2156-L2161) · [Before (L2540-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2540-L2541)

```diff
-       constructor() {
-         this._buffer = new Uint32Array(8), this._cursor = 1 / 0
+       async waitAsync() {
+         return await new Promise((CC => {
+           this.onAnimationEndObservable.add((() => {
+             CC(this)
+           }), void 0, void 0, this, !0)
+         }))
```

#### 121. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2543-L2565` → after: `L2163-L2168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2163-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2163-L2168) · [Before (L2543-L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2543-L2565)

```diff
-     };
-     let Ao;
-     const oo = () => io().toString(),
-       io = () => (Ao || (Ao = new fo)).generate();
-     let Lo = "";
-     const co = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
-     let ho = null;
-     const Po = {
-       _is_supported() {
-         if (!JC(ho)) return ho;
-         if (ho = !1, rR) try {
-           const XX = `__ph_cookie_support_${oo()}`;
-           Po._set(XX, "xyz"), ho = '"xyz"' === Ro(XX), Po._remove(XX)
-         } catch (fX) {
-           ho = !1
-         }
- ... (7 more removed lines; see GitHub link above)
+       _animate(CC) {
+         if (this.uc) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = CC), !0;
+         if (null === this._localDelayOffset ? (this._localDelayOffset = CC, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += CC - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.sp … [truncated]
+         this._previousWeight = this._weight;
+         let DC = !1;
+         const lC = this._runtimeAnimations;
```

#### 122. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2567-L2613` → after: `L2170-L2172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2170-L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2170-L2172) · [Before (L2567-L2613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2567-L2613)

```diff
-         try {
-           RX = JSON.parse(Po._get(XX)) || {}
-         } catch (XX) {}
-         return RX
-       },
-       _set(XX, RX, CX, fX, aX) {
-         if (!rR) return !1;
-         try {
-           let nX = "",
-             AX = "";
-           const oX = function(XX, RX) {
-             if (RX) {
-               let RX = function(XX) {
-                 let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rR;
-                 if (Lo) return Lo;
-                 if (!RX) return "";
- ... (31 more removed lines; see GitHub link above)
+         for (oC = 0; oC < lC.length; oC++) {
+           const aC = lC[oC].animate(CC - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
+           DC = DC || aC
```

#### 123. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2615-L2620` → after: `L2174-L2177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2174-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2174-L2177) · [Before (L2615-L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2615-L2620)

```diff
-       },
-       _remove(XX, RX) {
-         if ((null == rR ? void 0 : rR.cookie) && (!RX || !JC(Ro(XX)))) try {
-           Po._set(XX, "", -1, RX)
-         } catch (XX) {
-           return
+         if (this.animationStarted = DC, !DC) {
+           if (this.disposeOnEnd)
+             for (oC = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(oC, 1), oC = 0; oC < lC.length; oC++) lC[oC].dispose();
+           this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
```

#### 124. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2623-L2668` → after: `L2181-L2241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2181-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2181-L2241) · [Before (L2623-L2668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2623-L2668)

```diff
-     };
-     let Go = null;
-     const No = {
-         _is_supported() {
-           if (!JC(Go)) return Go;
-           let XX = !0;
-           if (zC(gR)) XX = !1;
-           else try {
-             const RX = "__mplssupport__";
-             No._set(RX, "xyz"), '"xyz"' !== No._get(RX) && (XX = !1), No._remove(RX)
-           } catch (aX) {
-             XX = !1
-           }
-           return XX || lA.error("localStorage unsupported; falling back to cookie store"), Go = XX, XX
-         },
-         _error(XX) {
- ... (30 more removed lines; see GitHub link above)
+     }
+ 
+     function ZC(CC) {
+       if (0 === CC.totalWeight && 0 === CC.totalAdditiveWeight) return CC.originalValue;
+       let DC = 1;
+       const lC = PC.g.tQ[0],
+         oC = PC.g.tQ[1],
+         aC = PC.g.Quaternion[0];
+       let AC = 0;
+       const KC = CC.animations[0],
+         LC = CC.originalValue;
+       let vC, bC = !1;
+       if (CC.totalWeight < 1) vC = 1 - CC.totalWeight, LC.decompose(oC, aC, lC);
+       else {
+         if (AC = 1, DC = CC.totalWeight, vC = KC.weight / DC, 1 == vC) {
+           if (!CC.totalAdditiveWeight) return KC.currentValue;
+ ... (45 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2670-L2695` → after: `L2243-L2245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2243-L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2243-L2245) · [Before (L2670-L2695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2670-L2695)

```diff
-       },
-       eo = [NX, oX, PX, iX, QX, dX, cX, LX, eX],
-       bo = [WX, zX, tX, rX, WR, zR, VX, QR],
-       Qo = XX => XX + "_cpm",
-       To = ["__proto__", "constructor", "prototype"],
-       uo = XX => {
-         if (!jC(XX)) return {};
-         const RX = {};
-         return Object.keys(XX).forEach((CX => {
-           -1 === To.indexOf(CX) && (RX[CX] = XX[CX])
-         })), RX
-       },
-       jo = function(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         const CX = {};
-         return [...bo, ...RX].forEach((RX => {
- ... (10 more removed lines; see GitHub link above)
+         for (let DC = 0; DC < CC.animations.length; DC++) {
+           const oC = CC.animations[DC];
+           lC.push(oC.currentValue), AC.push(oC.weight / KC)
```

#### 126. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2697-L2719` → after: `L2247-L2286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2247-L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2247-L2286) · [Before (L2697-L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2697-L2719)

```diff
-         return XX.length.toString(36) + "." + (RX >>> 0).toString(36) + "." + (CX >>> 0).toString(36)
-       },
-       zo = (XX, RX) => ({
-         p: RX,
-         f: So(JSON.stringify(XX))
-       }),
-       Wo = (XX, RX) => {
-         if (!RX) return {
-           properties: [],
-           isValid: !1
-         };
-         try {
-           const CX = Po._parse(Qo(XX)),
-             fX = (null == CX ? void 0 : CX.f) === So(RX) && TC(CX.p);
-           return {
-             properties: fX ? CX.p : [],
- ... (7 more removed lines; see GitHub link above)
+         let LC = 0;
+         for (let CC = 0; CC < lC.length;) CC ? (LC += AC[CC], PC.e.SlerpToRef(aC, lC[CC], AC[CC] / LC, aC), CC++) : (PC.e.SlerpToRef(lC[CC], lC[CC + 1], AC[CC + 1] / (AC[CC] + AC[CC + 1]), DC), aC = DC, LC = AC[CC] + AC[CC + 1], CC += 2)
+       }
+       for (let AC = 0; AC < CC.additiveAnimations.length; AC++) {
+         const DC = CC.additiveAnimations[AC];
+         0 !== DC.weight && (aC.multiplyToRef(DC.currentValue, PC.g.Quaternion[0]), PC.e.SlerpToRef(aC, PC.g.Quaternion[0], DC.weight, aC))
+       }
+       return aC
+     }
+ 
+     function TC(CC, DC) {
+       DC && (DC.prototype.copyAnimationRange = function(CC, DC, lC) {
+         let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+         0 === this.animations.length && (this.animations.push(new jC.c(this.name, "_matrix", CC.animations[0].framePerSecond, jC.c.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
+         const PC = CC.animations[0].getRange(DC);
+ ... (24 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2721-L2733` → after: `L2288-L2290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2288-L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2288-L2290) · [Before (L2721-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2721-L2733)

```diff
-       },
-       Zo = (XX, RX) => RX + "|" + (Po._get(Qo(XX)) || ""),
-       Jo = {},
-       po = {
-         _is_supported: () => !0,
-         _error(XX) {
-           lA.error("memoryStorage error: " + XX)
-         },
-         _get: XX => XX in Jo ? Jo[XX] : null,
-         _parse: XX => XX in Jo ? Jo[XX] : null,
-         _set: (XX, RX) => (Jo[XX] = RX, !0),
-         _remove(XX) {
-           delete Jo[XX]
+         for (let PC = oC; PC < lC; PC++) {
+           const CC = DC[PC];
+           CC.runtimeAnimation = null, CC.target = null
```

#### 128. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2735-L2745` → after: `L2292-L2296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2292-L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2292-L2296) · [Before (L2735-L2745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2735-L2745)

```diff
-       };
-     let Bo = null;
-     const Vo = {
-       _is_supported() {
-         if (!JC(Bo)) return Bo;
-         if (Bo = !0, zC(gR)) Bo = !1;
-         else try {
-           const XX = "__support__";
-           Vo._set(XX, "xyz"), '"xyz"' !== Vo._get(XX) && (Bo = !1), Vo._remove(XX)
-         } catch (fX) {
-           Bo = !1
+         if (this._animationWriteCount = oC, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
+         const aC = BC.c.Now;
+         if (!this._animationTimeLast) {
+           if (this._pendingData.length > 0) return;
+           this._animationTimeLast = aC
```

#### 129. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2748-L2756` → after: `L2392-L2396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2392-L2396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2392-L2396) · [Before (L2748-L2756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2748-L2756)

```diff
-       },
-       _error(XX) {
-         lA.error("sessionStorage error: ", XX)
-       },
-       _get(XX) {
-         try {
-           return null == gR ? void 0 : gR.sessionStorage.getItem(XX)
-         } catch (XX) {
-           Vo._error(XX)
+       }, CC.prototype.beginDirectAnimation = function(CC, DC, lC, oC, aC) {
+         let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
+         if (PC < 0) {
+           const CC = lC;
+           lC = oC, oC = CC, PC = -PC
```

#### 130. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2759-L2779` → after: `L2411-L2432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2411-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2411-L2432) · [Before (L2759-L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2759-L2779)

```diff
-       },
-       _parse(XX) {
-         try {
-           return JSON.parse(Vo._get(XX)) || null
-         } catch (XX) {}
-         return null
-       },
-       _set(XX, RX) {
-         try {
-           return null == gR || gR.sessionStorage.setItem(XX, JSON.stringify(RX)), !0
-         } catch (XX) {
-           Vo._error(XX)
-         }
-         return !1
-       },
-       _remove(XX) {
- ... (5 more removed lines; see GitHub link above)
+       }, CC.prototype.getAllAnimatablesByTarget = function(CC) {
+         const DC = [];
+         for (let lC = 0; lC < this._activeAnimatables.length; lC++) this._activeAnimatables[lC].target === CC && DC.push(this._activeAnimatables[lC]);
+         return DC
+       }, CC.prototype.stopAnimation = function(CC, DC, lC) {
+         const oC = this.getAllAnimatablesByTarget(CC);
+         for (const aC of oC) aC.stop(DC, lC)
+       }, CC.prototype.stopAllAnimations = function() {
+         if (this._activeAnimatables) {
+           for (let CC = 0; CC < this._activeAnimatables.length; CC++) this._activeAnimatables[CC].stop(void 0, void 0, !0);
+           this._activeAnimatables.length = 0
+         }
+         for (const CC of this.animationGroups) CC.stop()
+       })
+     }
+     sC.ProcessPausedAnimatables = !1;
+ ... (6 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2781-L2784` → after: `L2434-L2435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2434-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2434-L2435) · [Before (L2781-L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2781-L2784)

```diff
-     };
-     var Mo = class {
-       constructor(XX) {
-         this._instance = XX
+       set _matrix(CC) {
+         (CC.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.mF(CC), this._markAsDirtyAndDecompose())
```

#### 132. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2786-L2787` → after: `L2437-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2437-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2437-L2443) · [Before (L2786-L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2786-L2787)

```diff
-       get _config() {
-         return this._instance.config
+       constructor(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+           KC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
+         super(CC, DC.YV(), !1), this.name = CC, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTr … [truncated]
```

#### 133. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2789-L2790` → after: `L2445-L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2445-L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2445-L2446) · [Before (L2789-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2789-L2790)

```diff
-       get consent() {
-         return this._getDnt() ? 0 : this._storedConsent
+       getClassName() {
+         return "Bone"
```

#### 134. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2792-L2793` → after: `L2448-L2449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2448-L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2448-L2449) · [Before (L2792-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2792-L2793)

```diff
-       isOptedOut() {
-         return "always" === this._config.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this._config.cookieless_mode
+       getSkeleton() {
+         return this._skeleton
```

#### 135. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2795-L2796` → after: `L2451-L2452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2451-L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2451-L2452) · [Before (L2795-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2795-L2796)

```diff
-       isOptedIn() {
-         return !this.isOptedOut()
+       get parent() {
+         return this._parentNode
```

#### 136. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2798-L2799` → after: `L2454-L2455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2454-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2454-L2455) · [Before (L2798-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2798-L2799)

```diff
-       isExplicitlyOptedOut() {
-         return 0 === this.consent
+       getParent() {
+         return this.parent
```

#### 137. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2801-L2802` → after: `L2457-L2458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2457-L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2457-L2458) · [Before (L2801-L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2801-L2802)

```diff
-       isRejected() {
-         return 0 === this.consent || -1 === this.consent && this._config.opt_out_capturing_by_default
+       getChildren() {
+         return this.children
```

#### 138. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2804-L2805` → after: `L2460-L2461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2460-L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2460-L2461) · [Before (L2804-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2804-L2805)

```diff
-       optInOut(XX) {
-         this.xN._set(this._storageKey, XX ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
+       getIndex() {
+         return null === this._index ? this.getSkeleton().bones.indexOf(this) : this._index
```

#### 139. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2807-L2808` → after: `L2463-L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2463-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2463-L2464) · [Before (L2807-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2807-L2808)

```diff
-       reset() {
-         this.xN._remove(this._storageKey, this._config.cross_subdomain_cookie)
+       set parent(CC) {
+         this.setParent(CC)
```

#### 140. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2810-L2816` → after: `L2466-L2473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2466-L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2466-L2473) · [Before (L2810-L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2810-L2816)

```diff
-       get _storageKey() {
-         const {
-           token: XX,
-           opt_out_capturing_cookie_prefix: RX,
-           consent_persistence_name: CX
-         } = this._instance.config;
-         return CX || (RX ? RX + XX : "__ph_opt_in_out_" + XX)
+       setParent(CC) {
+         let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (this.parent !== CC) {
+           if (this.parent) {
+             const CC = this.parent.children.indexOf(this); - 1 !== CC && this.parent.children.splice(CC, 1)
+           }
+           this._parentNode = CC, this.parent && this.parent.children.push(this), DC && this._updateAbsoluteBindMatrices(), this.RoC()
+         }
```

#### 141. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2818-L2820` → after: `L2475-L2476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2475-L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2475-L2476) · [Before (L2818-L2820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2818-L2820)

```diff
-       get _storedConsent() {
-         const XX = this.xN._get(this._storageKey);
-         return qC(XX) ? 1 : hC(lC, XX) ? 0 : -1
+       getLocalMatrix() {
+         return this._compose(), this._localMatrix
```

#### 142. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2822-L2831` → after: `L2478-L2479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2478-L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2478-L2479) · [Before (L2822-L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2822-L2831)

```diff
-       get xN() {
-         const XX = this._config.opt_out_capturing_persistence_type,
-           RX = "localStorage" === XX ? No : Po,
-           CX = RX._is_supported() ? RX : po;
-         if (!this._persistentStore || this._persistentStore !== CX) {
-           this._persistentStore = CX;
-           const RX = "localStorage" === XX ? Po : No;
-           RX._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(qC(RX._get(this._storageKey))), RX._remove(this._storageKey, this._config.cross_subdomain_cookie))
-         }
-         return this._persistentStore
+       getBindMatrix() {
+         return this._bindMatrix
```

#### 143. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2833-L2834` → after: `L2481-L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2481-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2481-L2482) · [Before (L2833-L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2833-L2834)

```diff
-       _getDnt() {
-         return !!this._config.respect_dnt && [null == tR ? void 0 : tR.doNotTrack, null == tR ? void 0 : tR.msDoNotTrack, oC.doNotTrack, null == tR ? void 0 : tR.globalPrivacyControl].some((XX => qC(XX)))
+       getBaseMatrix() {
+         return this.getBindMatrix()
```

#### 144. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2836-L2846` → after: `L2484-L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2484-L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2484-L2485) · [Before (L2836-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2836-L2846)

```diff
-     };
- 
-     function Uo(XX, RX) {
-       var CX;
-       const fX = null == XX || null === (CX = XX.config) || void 0 === CX ? void 0 : CX.get_current_url;
-       if (!uC(fX)) return RX;
-       try {
-         const XX = fX(RX);
-         return WC(XX) && XX ? XX : RX
-       } catch (XX) {
-         return lA.error("Error in get_current_url, falling back to window.location.href", XX), RX
+       getRestMatrix() {
+         return this._restMatrix
```

#### 145. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2848-L2894` → after: `L2487-L2488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2487-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2487-L2488) · [Before (L2848-L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2848-L2894)

```diff
-     }
- 
-     function Fo(XX) {
-       var RX;
-       return XX instanceof Element && ("__POSTHOG_TOOLBAR__" === XX.id || !!(null === (RX = XX.closest) || void 0 === RX ? void 0 : RX.call(XX, ".toolbar-global-fade-container")))
-     }
- 
-     function xo(XX) {
-       return !!XX && 1 === XX.nodeType
-     }
- 
-     function yo(XX, RX) {
-       return !!XX && !!XX.tagName && XX.tagName.toLowerCase() === RX.toLowerCase()
-     }
- 
-     function ko(XX) {
- ... (31 more removed lines; see GitHub link above)
+       getRestPose() {
+         return this.getRestMatrix()
```

#### 146. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2896-L2922` → after: `L2490-L2491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2490-L2491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2490-L2491) · [Before (L2896-L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2896-L2922)

```diff
-       return vo(RX)
-     }
- 
-     function Yo(XX) {
-       return pC(XX) ? null : PC(XX).split(/(\s+)/).filter((XX => ui(XX))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
-     }
- 
-     function Do(XX) {
-       let RX = "";
-       return ci(XX) && !di(XX) && XX.childNodes && XX.childNodes.length && IA(XX.childNodes, (function(XX) {
-         var CX;
-         ko(XX) && XX.textContent && (RX += null !== (CX = Yo(XX.textContent)) && void 0 !== CX ? CX : "")
-       })), PC(RX)
-     }
- 
-     function Io(XX) {
- ... (11 more removed lines; see GitHub link above)
+       setRestMatrix(CC) {
+         this._restMatrix.mF(CC)
```

#### 147. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2924-L2957` → after: `L2493-L2494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2493-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2493-L2494) · [Before (L2924-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2924-L2957)

```diff
-     }
- 
-     function so(XX, RX) {
-       if (zC(RX)) return !0;
-       for (const CX of XX)
-         if (RX.some((XX => Ho(CX, XX)))) return !0;
-       return !1
-     }
- 
-     function Oo(XX) {
-       const RX = XX.parentNode;
-       return !(!RX || !xo(RX)) && RX
-     }
-     const go = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
-       Eo = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
-       to = [...Eo, "+", "-", "\u2212", "\u2013"],
- ... (18 more removed lines; see GitHub link above)
+       setRestPose(CC) {
+         this.setRestMatrix(CC)
```

#### 148. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2959-L2984` → after: `L2496-L2595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2496-L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2496-L2595) · [Before (L2959-L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2959-L2984)

```diff
-     }
-     const ni = [".ph-no-rageclick", ".ph-no-capture"],
-       Ai = ["", "text", "search", "email", "password", "url", "tel", "number"];
- 
-     function oi(XX, RX) {
-       if (!gR || ii(XX)) return !1;
-       let CX, fX, aX;
-       var nX, AX;
-       if (MC(RX) ? (CX = !!RX && ni, fX = void 0, aX = !1) : (CX = null !== (nX = null == RX ? void 0 : RX.css_selector_ignorelist) && void 0 !== nX ? nX : ni, fX = null == RX ? void 0 : RX.content_ignorelist, aX = null !== (AX = null == RX ? void 0 : RX.ignore_text_selection) && … [truncated]
-       if (aX && function(XX) {
-           return !(!XX || !xo(XX)) && (!!yo(XX, "textarea") || (yo(XX, "input") ? hC(Ai, (XX.getAttribute("type") || "").toLowerCase()) : function(XX) {
-             var RX;
-             if (XX.isContentEditable) return !0;
-             const CX = null === (RX = XX.getAttribute) || void 0 === RX ? void 0 : RX.call(XX, "contenteditable");
-             return "true" === CX || "" === CX
-           }(XX)))
- ... (10 more removed lines; see GitHub link above)
+       getBindPose() {
+         return this.getBindMatrix()
+       }
+       setBindMatrix(CC) {
+         this.QDC(CC)
+       }
+       setBindPose(CC) {
+         this.setBindMatrix(CC)
+       }
+       getFinalMatrix() {
+         return this._finalMatrix
+       }
+       getWorldMatrix() {
+         return this.getFinalMatrix()
+       }
+       returnToRest() {
+ ... (84 more added lines; see GitHub link above)
```

#### 149. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2986-L2988` → after: `L2597-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2597-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2597-L2599) · [Before (L2986-L2988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2986-L2988)

```diff
-           if (!TC(XX)) return !1;
-           if (XX.length > ro) return lA.error(`[PostHog] content_ignorelist array cannot exceed ${ro} items. Use css_selector_ignorelist for more complex matching.`), !1;
-           CX = XX.map((XX => XX.toLowerCase()))
+           const DC = qC._TmpMats[0],
+             AC = qC._TmpVecs[0];
+           this.parent ? (DC.mF(this.parent.getAbsoluteMatrix()), lC && DC.multiplyToRef(lC.getWorldMatrix(), DC)) : PC.d.IdentityToRef(DC), oC && DC.setTranslationFromFloats(0, 0, 0), DC.invert(), PC.k.TransformCoordinatesToRef(CC, DC, AC), oC ? (aC.addAtIndex(12, AC.x), aC.addAt … [truncated]
```

#### 150. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2990-L3001` → after: `L2601-L2623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2601-L2623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2601-L2623) · [Before (L2990-L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L2990-L3001)

```diff
-         return CX.some((XX => Ci(fX, XX) || Ci(aX, XX)))
-       }(fX, function(XX, RX) {
-         for (const CX of RX)
-           if (fi(CX)) return ai(CX);
-         for (const CX of RX) {
-           try {
-             if ("pointer" !== (null == gR ? void 0 : gR.getComputedStyle(CX).getPropertyValue("cursor"))) break
-           } catch (XX) {
-             break
-           }
-           const RX = ai(CX);
-           if (RX.safeText || RX.ariaLabel) return RX
+         this._markAsDirtyAndDecompose()
+       }
+       translate(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           lC = arguments.length > 2 ? arguments[2] : void 0;
+         this._updatePosition(CC, DC, lC, !0)
+       }
+       setPosition(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           lC = arguments.length > 2 ? arguments[2] : void 0;
+         this._updatePosition(CC, DC, lC, !1)
+       }
+       setAbsolutePosition(CC, DC) {
+         this.setPosition(CC, 1, DC)
+       }
+       scale(CC, DC, lC) {
+ ... (7 more added lines; see GitHub link above)
```

#### 151. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3003-L3027` → after: `L2625-L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2625-L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2625-L2642) · [Before (L3003-L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3003-L3027)

```diff
-         return ai(XX)
-       }(XX, oX)) || so(oX, CX))
-     }
-     const ii = XX => !XX || yo(XX, "html") || !xo(XX),
-       Li = (XX, RX) => {
-         if (!gR || ii(XX)) return {
-           parentIsUsefulElement: !1,
-           targetElementList: []
-         };
-         let CX = !1;
-         const fX = [XX];
-         let aX = XX;
-         for (; aX.parentNode && !yo(aX, "body");) {
-           if (mo(aX.parentNode)) {
-             fX.push(aX.parentNode.host), aX = aX.parentNode.host;
-             continue
- ... (9 more removed lines; see GitHub link above)
+         if (this._markAsDirtyAndDecompose(), oC)
+           for (const PC of this.children) PC.scale(CC, DC, lC, oC)
+       }
+       setScale(CC) {
+         this._decompose(), this._localScaling.mF(CC), this._markAsDirtyAndCompose()
+       }
+       getScale() {
+         return this._decompose(), this._localScaling
+       }
+       getScaleToRef(CC) {
+         this._decompose(), CC.mF(this._localScaling)
+       }
+       setYawPitchRoll(CC, DC, lC) {
+         let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           aC = arguments.length > 4 ? arguments[4] : void 0;
+         if (0 === oC) {
+ ... (2 more added lines; see GitHub link above)
```

#### 152. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3029-L3031` → after: `L2644-L2801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2644-L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2644-L2801) · [Before (L3029-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3029-L3031)

```diff
-         return {
-           parentIsUsefulElement: CX,
-           targetElementList: fX
+         const AC = qC._TmpMats[0];
+         if (!this._getAbsoluteInverseMatrixUnscaledToRef(AC, aC)) return;
+         const KC = qC._TmpMats[1];
+         PC.d.RotationYawPitchRollToRef(CC, DC, lC, KC), AC.multiplyToRef(KC, KC), this._rotateWithMatrix(KC, oC, aC)
+       }
+       rotate(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           oC = arguments.length > 3 ? arguments[3] : void 0;
+         const aC = qC._TmpMats[0];
+         aC.setTranslationFromFloats(0, 0, 0), PC.d.RotationAxisToRef(CC, DC, aC), this._rotateWithMatrix(aC, lC, oC)
+       }
+       setAxisAngle(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           oC = arguments.length > 3 ? arguments[3] : void 0;
+         if (0 === lC) {
+           const aC = qC._TmpQuat;
+ ... (142 more added lines; see GitHub link above)
```

#### 153. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3051-L3052` → after: `L2804-L2837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2804-L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2804-L2837) · [Before (L3051-L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3051-L3052)

```diff
-       const aX = XX.name || XX.id || "";
-       return !WC(aX) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(aX.replace(/[^a-zA-Z0-9]/g, ""))
+       getAbsolutePositionFromLocal(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         const lC = PC.k.Zero();
+         return this.getAbsolutePositionFromLocalToRef(CC, DC, lC), lC
+       }
+       getAbsolutePositionFromLocalToRef(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           lC = arguments.length > 2 ? arguments[2] : void 0;
+         const oC = qC._TmpMats[0].mF(this.getAbsoluteMatrix());
+         DC && oC.multiplyToRef(DC.getWorldMatrix(), oC), PC.k.TransformCoordinatesToRef(CC, oC, lC)
+       }
+       getLocalPositionFromAbsolute(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         const lC = PC.k.Zero();
+         return this.getLocalPositionFromAbsoluteToRef(CC, DC, lC), lC
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 154. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3055-L3056` → after: `L2848-L2850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2848-L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2848-L2850) · [Before (L3055-L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3055-L3056)

```diff
-     function di(XX) {
-       return !!(yo(XX, "input") && !["button", "checkbox", "submit", "reset"].includes(XX.type) || yo(XX, "select") || yo(XX, "textarea") || "true" === XX.getAttribute("contenteditable"))
+     function mC(CC, DC) {
+       const lC = (0, kC.RandomRange)(0, 1);
+       bC.f.LerpToRef(DC.color1, DC.color2, lC, CC.color)
```

#### 155. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3065-L3072` → after: `L2853-L2854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2853-L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2853-L2854) · [Before (L3065-L3072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3065-L3072)

```diff
-     function Ti(XX) {
-       let RX = 0,
-         CX = !1;
-       for (let fX = XX.length - 1; fX >= 0; fX--) {
-         let aX = XX.charCodeAt(fX) - 48;
-         CX && (aX *= 2, aX > 9 && (aX -= 9)), RX += aX, CX = !CX
-       }
-       return RX % 10 == 0
+     function fC(CC, DC) {
+       DC.colorDead.subtractToRef(CC.color, DC._colorDiff), DC._colorDiff.scaleToRef(1 / CC.lifeTime, CC.colorStep)
```

#### 156. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3075-L3106` → after: `L2857-L2858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2857-L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2857-L2858) · [Before (L3075-L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3075-L3106)

```diff
-     function ui(XX) {
-       let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (pC(XX)) return !1;
-       if (WC(XX)) {
-         if (XX = PC(XX), RX ? Pi.test((XX || "").replace(/[- ]/g, "")) : function(XX) {
-             let RX;
-             for (Gi.lastIndex = 0; RX = Gi.exec(XX);) {
-               const XX = RX[2];
-               if (!XX) continue;
-               const CX = XX.replace(/[- ]/g, "");
-               for (let RX = 0; CX.length > RX; RX++)
-                 for (const XX of Ni) {
-                   const fX = RX + XX;
-                   if (CX.length >= fX) {
-                     const XX = CX.slice(RX, fX);
-                     if (Pi.test(XX) && Ti(XX)) return !0
- ... (16 more removed lines; see GitHub link above)
+     function GC(CC, DC) {
+       CC._properties.currentColorGradient = DC._colorGradients[0], CC._properties.currentColorGradient.getColorToRef(CC.color), CC._properties.currentColor1.mF(CC.color), DC._colorGradients.length > 1 ? DC._colorGradients[1].getColorToRef(CC._properties.currentColor2) : CC._prope … [truncated]
```

#### 157. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3109-L3111` → after: `L2861-L2865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2861-L2865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2861-L2865) · [Before (L3109-L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3109-L3111)

```diff
-     function ji(XX) {
-       let RX = Do(XX);
-       return RX = `${RX} ${Si(XX)}`.trim(), ui(RX) ? RX : ""
+     function gC(CC, DC) {
+       const lC = DC._colorGradients;
+       oC.n.GetCurrentGradient(DC._ratio, lC, ((DC, lC, oC) => {
+         DC !== CC._properties.currentColorGradient && (CC._properties.currentColor1.mF(CC._properties.currentColor2), lC.getColorToRef(CC._properties.currentColor2), CC._properties.currentColorGradient = DC), bC.f.LerpToRef(CC._properties.currentColor1, CC._properties.currentColo … [truncated]
+       }))
```

#### 158. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3114-L3124` → after: `L2868-L2869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2868-L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2868-L2869) · [Before (L3114-L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3114-L3124)

```diff
-     function Si(XX) {
-       let RX = "";
-       return XX && XX.childNodes && XX.childNodes.length && IA(XX.childNodes, (function(XX) {
-         var CX;
-         if (XX && "span" === (null === (CX = XX.tagName) || void 0 === CX ? void 0 : CX.toLowerCase())) try {
-           const CX = Do(XX);
-           RX = `${RX} ${CX}`.trim(), XX.childNodes && XX.childNodes.length && (RX = `${RX} ${Si(XX)}`.trim())
-         } catch (XX) {
-           lA.error("[AutoCapture]", XX)
-         }
-       })), RX
+     function zC(CC, DC) {
+       CC.colorStep.scaleToRef(DC._scaledUpdateSpeed, DC._scaledColorStep), CC.color.addInPlace(DC._scaledColorStep), CC.color.a < 0 && (CC.color.a = 0)
```

#### 159. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3127-L3128` → after: `L2872-L2875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2872-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2872-L2875) · [Before (L3127-L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3127-L3128)

```diff
-     function zi(XX) {
-       return XX.replace(/"|\\"/g, '\\"')
+     function YC(CC, DC) {
+       oC.n.GetCurrentGradient(DC._ratio, DC._angularSpeedGradients, ((DC, lC, oC) => {
+         DC !== CC._properties.currentAngularSpeedGradient && (CC._properties.currentAngularSpeed1 = CC._properties.currentAngularSpeed2, CC._properties.currentAngularSpeed2 = lC.getFactor(), CC._properties.currentAngularSpeedGradient = DC), CC.angularSpeed = (0, kC.Lerp)(CC._prop … [truncated]
+       }))
```

#### 160. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3131-L3133` → after: `L2878-L2879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2878-L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2878-L2879) · [Before (L3131-L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3131-L3133)

```diff
-     function Wi(XX) {
-       const RX = XX.attr__class;
-       if (RX) return TC(RX) ? RX : vo(RX)
+     function NC(CC, DC) {
+       CC.angle += CC.angularSpeed * DC._scaledUpdateSpeed
```

#### 161. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3184-L3252` → after: `L2883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2883) · [Before (L3184-L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3184-L3252)

```diff
-       let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-       const fX = XX.config.segment;
-       if (!fX) return RX();
-       const {
-         analytics: aX,
-         filterProperties: nX
-       } = (XX => uC(XX.register))(AX = fX) ? {
-         analytics: AX
-       } : AX;
-       var AX;
-       ! function(XX, RX, CX, fX) {
-         const aX = RX => {
-             const aX = () => RX.anonymousId() || oo();
-             XX.config.get_device_id = aX, fX && RX.id() && (XX.register({
-               distinct_id: RX.id(),
-               $device_id: aX()
- ... (53 more removed lines; see GitHub link above)
+       DC.particleEmitterType.startDirectionFunction(DC._emitterWorldMatrix, CC.direction, CC, DC.isLocal, DC._emitterInverseWorldMatrix)
```

#### 162. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3256-L3294` → after: `L2886-L2887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2886-L2887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2886-L2887) · [Before (L3256-L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3256-L3294)

```diff
-     function xi(XX) {
-       let {
-         organization: RX,
-         projectId: CX,
-         prefix: fX,
-         severityAllowList: aX = ["error"],
-         sendExceptionsToPostHog: nX = !0
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       return AX => {
-         var oX, iX, LX, cX, dX;
-         if ("*" !== aX && !aX.includes(AX.level) || !XX.__loaded) return AX;
-         AX.tags || (AX.tags = {});
-         const hX = XX.requestRouter.endpointFor("ui", `/project/${XX.config.token}/person/${XX.get_distinct_id()}`);
-         AX.tags["PostHog Person URL"] = hX, XX.sessionRecordingStarted() && (AX.tags["PostHog Recording URL"] = XX.get_session_replay_url({
-           withTimestamp: !0
-         }));
- ... (23 more removed lines; see GitHub link above)
+     function CD(CC, DC) {
+       DC.startDirectionFunction(DC._emitterWorldMatrix, CC.direction, CC, DC.isLocal)
```

#### 163. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3650-L3655` → after: `L2890-L2895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2890-L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2890-L2895) · [Before (L3650-L3655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3650-L3655)

```diff
-     function li() {
-       try {
-         return Intl.DateTimeFormat().resolvedOptions().timeZone
-       } catch (fX) {
-         return
-       }
+     function DD(CC, DC) {
+       CC._properties.currentVelocityGradient = DC._velocityGradients[0], CC._properties.currentVelocity1 = CC._properties.currentVelocityGradient.getFactor(), DC._velocityGradients.length > 1 ? CC._properties.currentVelocity2 = DC._velocityGradients[1].getFactor() : CC._propertie … [truncated]
+     }
+ 
+     function lD(CC, DC) {
+       CC._properties.currentLimitVelocityGradient = DC._limitVelocityGradients[0], CC._properties.currentLimitVelocity1 = CC._properties.currentLimitVelocityGradient.getFactor(), DC._limitVelocityGradients.length > 1 ? CC._properties.currentLimitVelocity2 = DC._limitVelocityGradi … [truncated]
```

#### 164. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3736-L3747` → after: `L2898-L2901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2898-L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2898-L2901) · [Before (L3736-L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3736-L3747)

```diff
-     function RL(XX, RX, CX) {
-       if (!rR) return {};
-       const fX = RX ? [...Ei, ...CX || []] : [],
-         aX = CL(Oi(rR.URL, fX, ri), XX),
-         nX = function() {
-           const XX = {};
-           return IA(XL, (function(RX) {
-             const CX = Ro(RX);
-             XX[RX] = CX || null
-           })), XX
-         }();
-       return wA(nX, aX)
+     function oD(CC, DC) {
+       oC.n.GetCurrentGradient(DC._ratio, DC._velocityGradients, ((DC, lC, oC) => {
+         DC !== CC._properties.currentVelocityGradient && (CC._properties.currentVelocity1 = CC._properties.currentVelocity2, CC._properties.currentVelocity2 = lC.getFactor(), CC._properties.currentVelocityGradient = DC), CC._properties.directionScale *= (0, kC.Lerp)(CC._propertie … [truncated]
+       }))
```

#### 165. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3751-L3756` → after: `L2905-L2909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2905-L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2905-L2909) · [Before (L3751-L3756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3751-L3756)

```diff
-       const CX = ti.concat(RX || []),
-         fX = {};
-       return IA(CX, (function(RX) {
-         const CX = si(XX, RX);
-         fX[RX] = CX || null
-       })), fX
+       oC.n.GetCurrentGradient(DC._ratio, DC._limitVelocityGradients, ((lC, oC, aC) => {
+         lC !== CC._properties.currentLimitVelocityGradient && (CC._properties.currentLimitVelocity1 = CC._properties.currentLimitVelocity2, CC._properties.currentLimitVelocity2 = oC.getFactor(), CC._properties.currentLimitVelocityGradient = lC);
+         const PC = (0, kC.Lerp)(CC._properties.currentLimitVelocity1, CC._properties.currentLimitVelocity2, aC);
+         CC.direction.length() > PC && CC.direction.scaleInPlace(DC.limitVelocityDamping)
+       }))
```

#### 166. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3760-L3770` → after: `L2913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2913) · [Before (L3760-L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3760-L3770)

```diff
-       const RX = function(XX) {
-           return XX ? 0 === XX.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === XX.search("https?://(.*)bing.com") ? "bing" : 0 === XX.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === XX.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
-         }(XX),
-         CX = "yahoo" != RX ? "q" : "p",
-         fX = {};
-       if (!JC(RX)) {
-         fX.$search_engine = RX;
-         const XX = rR ? si(rR.referrer, CX) : "";
-         XX.length && (fX.ph_keyword = XX)
-       }
-       return fX
+       CC.direction.scaleToRef(CC._properties.directionScale, CC._properties.scaledDirection)
```

#### 167. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3773-L3774` → after: `L2916-L2917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2916-L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2916-L2917) · [Before (L3773-L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3773-L3774)

```diff
-     function aL() {
-       return navigator.language || navigator.userLanguage
+     function AD(CC, DC) {
+       DC.particleEmitterType.startPositionFunction(DC._emitterWorldMatrix, CC.position, CC, DC.isLocal)
```

#### 168. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3777-L3779` → after: `L2920-L2921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2920-L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2920-L2921) · [Before (L3777-L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3777-L3779)

```diff
-     function nL() {
-       const XX = aL();
-       return "string" == typeof XX ? XX.split("-")[0] : void 0
+     function KD(CC, DC) {
+       DC.startPositionFunction(DC._emitterWorldMatrix, CC.position, CC, DC.isLocal)
```

#### 169. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3783-L3784` → after: `L2924-L2925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2924-L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2924-L2925) · [Before (L3783-L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3783-L3784)

```diff
-     function oL() {
-       return (null == rR ? void 0 : rR.referrer) || AL
+     function LD(CC, DC) {
+       CC._properties.localPosition ? CC._properties.localPosition.mF(CC.position) : CC._properties.localPosition = CC.position.clone(), PC.k.TransformCoordinatesToRef(CC._properties.localPosition, DC._emitterWorldMatrix, CC.position)
```

#### 170. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3788-L3795` → after: `L2929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2929) · [Before (L3788-L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3788-L3795)

```diff
-       let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const fX = XX ? [...Ei, ...RX || []] : [],
-         aX = CX ? ha(null == XC ? void 0 : XC.href) : null == XC ? void 0 : XC.href,
-         nX = null == aX ? void 0 : aX.substring(0, 1e3);
-       return {
-         r: oL().substring(0, 1e3),
-         u: nX ? Oi(nX, fX, ri) : void 0
-       }
+       DC.isLocal && CC._properties.localPosition ? (CC._properties.localPosition.addInPlace(CC._properties.scaledDirection), PC.k.TransformCoordinatesToRef(CC._properties.localPosition, DC._emitterWorldMatrix, CC.position)) : CC.position.addInPlace(CC._properties.scaledDirection)
```

#### 171. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3798-L3819` → after: `L2932-L2933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2932-L2933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2932-L2933) · [Before (L3798-L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3798-L3819)

```diff
-     function LL(XX) {
-       let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       var CX;
-       const {
-         r: fX,
-         u: aX
-       } = XX, nX = RX ? ha(aX) : aX, AX = {
-         $referrer: fX,
-         $referring_domain: null == fX ? void 0 : fX == AL ? AL : null === (CX = Hi(fX)) || void 0 === CX ? void 0 : CX.host
-       };
-       if (nX) {
-         AX.$current_url = nX;
-         const XX = Hi(nX);
-         AX.$host = null == XX ? void 0 : XX.host, AX.$pathname = null == XX ? void 0 : XX.pathname;
-         const RX = CL(nX);
-         wA(AX, RX)
- ... (6 more removed lines; see GitHub link above)
+     function bD(CC, DC) {
+       CC._properties.currentDragGradient = DC._dragGradients[0], CC._properties.currentDrag1 = CC._properties.currentDragGradient.getFactor(), DC._dragGradients.length > 1 ? CC._properties.currentDrag2 = DC._dragGradients[1].getFactor() : CC._properties.currentDrag2 = CC._propert … [truncated]
```

#### 172. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3822-L3827` → after: `L2936-L2941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2936-L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2936-L2941) · [Before (L3822-L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3822-L3827)

```diff
-     function cL() {
-       try {
-         return (new Date).getTimezoneOffset()
-       } catch (fX) {
-         return
-       }
+     function cD(CC, DC) {
+       oC.n.GetCurrentGradient(DC._ratio, DC._dragGradients, ((DC, lC, oC) => {
+         DC !== CC._properties.currentDragGradient && (CC._properties.currentDrag1 = CC._properties.currentDrag2, CC._properties.currentDrag2 = lC.getFactor(), CC._properties.currentDragGradient = DC);
+         const aC = (0, kC.Lerp)(CC._properties.currentDrag1, CC._properties.currentDrag2, oC);
+         CC._properties.scaledDirection.scaleInPlace(1 - aC)
+       }))
```

#### 173. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3829-L3906` → after: `L2943-L2957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2943-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2943-L2957) · [Before (L3829-L3906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3829-L3906)

```diff
-     const dL = {
-         flags: cX,
-         surveys: oR
-       },
-       hL = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
-       PL = XX => `${XX}_cookie_identity_change_pending`,
-       GL = XX => {
-         let RX = "",
-           CX = 0;
-         for (const fX of XX) {
-           const XX = encodeURIComponent(JSON.stringify(fX).slice(1, -1)).length;
-           if (CX + XX > 1e3) break;
-           RX += fX, CX += XX
-         }
-         return RX
-       },
- ... (62 more removed lines; see GitHub link above)
+ 
+     function hD(CC, DC) {
+       CC._properties.randomNoiseCoordinates1 && CC._properties.randomNoiseCoordinates2 ? (CC._properties.randomNoiseCoordinates1.ZDC(Math.random(), Math.random(), Math.random()), CC._properties.randomNoiseCoordinates2.ZDC(Math.random(), Math.random(), Math.random())) : (CC._prope … [truncated]
+     }
+ 
+     function kD(CC, DC) {
+       const lC = DC._noiseTextureData,
+         oC = DC._noiseTextureSize;
+       if (lC && oC && CC._properties.randomNoiseCoordinates1 && CC._properties.randomNoiseCoordinates2) {
+         const aC = DC._fetchR(CC._properties.randomNoiseCoordinates1.x, CC._properties.randomNoiseCoordinates1.y, oC.width, oC.height, lC),
+           AC = DC._fetchR(CC._properties.randomNoiseCoordinates1.z, CC._properties.randomNoiseCoordinates2.x, oC.width, oC.height, lC),
+           KC = DC._fetchR(CC._properties.randomNoiseCoordinates2.y, CC._properties.randomNoiseCoordinates2.z, oC.width, oC.height, lC),
+           LC = PC.g.tQ[0],
+           vC = PC.g.tQ[1];
+         LC.ZDC((2 * aC - 1) * DC.noiseStrength.x, (2 * AC - 1) * DC.noiseStrength.y, (2 * KC - 1) * DC.noiseStrength.z), LC.scaleToRef(DC._tempScaledUpdateSpeed, vC), CC.direction.addInPlace(vC)
```

#### 174. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3908-L3937` → after: `L2959-L3050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2959-L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L2959-L3050) · [Before (L3908-L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3908-L3937)

```diff
-       _syncCrossTabFeatureFlagProperties(XX, RX) {
-         let CX, fX, aX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         if (this._disabled) return !1;
-         try {
-           if (fX = No._get(XX), JC(fX)) {
-             const XX = this._slotWriteState(RX);
-             return XX.storageValue = null, RX !== NL && (XX.persisted = !1), !1
-           }
-           CX = jL(fX)
-         } catch (XX) {
-           return !1
-         }
-         const nX = RX === NL ? CX : No._parse(this._name);
-         if (nX && this._hasCrossTabFeatureFlagIdentityMismatch(nX)) return !1;
-         const AX = this._mergeCrossTabFeatureFlagProperties(CX, RX, aX);
-         return RX === NL && this._splitStorage && !uL(this._partitionProps().main, CX) || this._rememberCrossTabStorageFingerprint(CX, RX, !0, fX), AX
- ... (14 more removed lines; see GitHub link above)
+     }
+ 
+     function QD(CC, DC) {
+       DC.gravity.scaleToRef(DC._tempScaledUpdateSpeed, DC._scaledGravity), CC.direction.addInPlace(DC._scaledGravity)
+     }
+ 
+     function rD(CC, DC) {
+       CC.size = (0, kC.RandomRange)(DC.minSize, DC.maxSize), CC.scale.ZDC((0, kC.RandomRange)(DC.minScaleX, DC.maxScaleX), (0, kC.RandomRange)(DC.minScaleY, DC.maxScaleY))
+     }
+ 
+     function yD(CC, DC) {
+       CC._properties.currentSizeGradient = DC._sizeGradients[0], CC._properties.currentSize1 = CC._properties.currentSizeGradient.getFactor(), CC.size = CC._properties.currentSize1, DC._sizeGradients.length > 1 ? CC._properties.currentSize2 = DC._sizeGradients[1].getFactor() : CC … [truncated]
+     }
+ 
+     function iD(CC, DC) {
+       const lC = DC._actualFrame / DC.targetStopDuration;
+ ... (76 more added lines; see GitHub link above)
```

#### 175. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3939-L3978` → after: `L3052-L3154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3052-L3154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3052-L3154) · [Before (L3939-L3978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3939-L3978)

```diff
-       _mergeCrossTabFeatureFlagProperties(XX, RX, CX) {
-         let fX = !1;
-         return eL.forEach((CX => {
-           var aX;
-           const nX = null === (aX = qi(CX)) || void 0 === aX ? void 0 : aX.storageGroup;
-           if (RX === NL && this._splitStorage && nX || RX !== NL && nX !== RX) return;
-           const AX = CX in XX,
-             oX = this._mergePendingCrossTabFeatureFlagChanges(CX, AX ? XX[CX] : void 0),
-             iX = this._pendingCrossTabFeatureFlagChanges.has(CX) ? CX in this.props : AX;
-           iX === CX in this.props && uL(oX, this.props[CX]) || (iX ? this._setProp(CX, oX, !1) : this._deleteProp(CX, !1), fX = !0)
-         })), fX && CX && this._crossTabFeatureFlagHandlers.forEach((XX => XX())), fX
-       }
-       _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
-         if (!this._splitStorageEligible) return !1;
-         try {
-           this._crossTabFeatureFlagIdentityMismatch = !1;
- ... (24 more removed lines; see GitHub link above)
+       set startDirectionFunction(CC) {
+         this._startDirectionFunction !== CC && (this._startDirectionFunction = CC, this._directionCreation.process = CC ? CD : pC)
+       }
+       get startPositionFunction() {
+         return this._startPositionFunction
+       }
+       set startPositionFunction(CC) {
+         this._startPositionFunction !== CC && (this._startPositionFunction = CC, this._positionCreation.process = CC ? KD : AD)
+       }
+       set onDispose(CC) {
+         this._onDisposeObserver && this.DH.remove(this._onDisposeObserver), this._onDisposeObserver = this.DH.add(CC)
+       }
+       get jT() {
+         return this._isDisposed
+       }
+       get useRampGradients() {
+ ... (87 more added lines; see GitHub link above)
```

#### 176. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3981-L3999` → after: `L3157-L3234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3157-L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3157-L3234) · [Before (L3981-L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L3981-L3999)

```diff
-       _setCrossTabFeatureFlagChangesPending(XX, RX) {
-         this._pendingCrossTabFeatureFlagChanges.set(XX, RX);
-         const CX = qi(XX);
-         (null == CX ? void 0 : CX.volatile) || (this._slotWriteState((this._splitStorage ? null == CX ? void 0 : CX.storageGroup : void 0) || NL).fingerprint = void 0, this._markGroupDirty(XX))
-       }
-       _markAllCrossTabFeatureFlagChangesPending() {
-         eL.forEach((XX => this._pendingCrossTabFeatureFlagChanges.set(XX, !0)))
-       }
-       _markLoadedCrossTabFeatureFlagChangesPending() {
-         if (this._splitStorageEligible) try {
-           const XX = No._get(this._name),
-             RX = jL(XX);
-           this._slotWriteState(NL).storageValue = XX, eL.forEach((XX => {
-             var CX;
-             const fX = this._splitStorage ? null === (CX = qi(XX)) || void 0 === CX ? void 0 : CX.storageGroup : void 0,
-               aX = fX ? No._get(this._groupEntryName(fX)) : null;
- ... (3 more removed lines; see GitHub link above)
+       constructor(CC, DC, lC) {
+         let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           AC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           KC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
+           vC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         FC || (FC = !0, TC(tC.e, qC)), (0, JC.e)(), super(CC), this._emitterInverseWorldMatrix = PC.d.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new PC.k, this.DH = new aC.c, this.onStoppedObservable = new  … [truncated]
+           const DC = this._particles.pop();
+           DC !== CC && DC.copyTo(CC), DC.metadata = null, this._stockParticles.push(DC)
+         }, this._createParticle = () => {
+           let CC;
+           return 0 !== this._stockParticles.length ? (CC = this._stockParticles.pop(), CC._reset()) : CC = new uC(this), this._prepareParticle(CC), CC
+         }, this.paused = !1, this._shadersLoaded = !1, this._capacity = DC, this._epsilon = KC, lC && "Scene" !== lC.getClassName() ? (this._engine = lC, this.defaultProjectionMatrix = PC.d.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = lC || LC. … [truncated]
+           process: nD,
+           previousItem: null,
+           nextItem: null
+         }, this._positionCreation = {
+ ... (62 more added lines; see GitHub link above)
```

#### 177. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4001-L4041` → after: `L3236-L3364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3236-L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3236-L3364) · [Before (L4001-L4041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4001-L4041)

```diff
-             const nX = fX && !JC(aX) ? jL(aX) : RX;
-             XX in this.props ? this._markPendingCrossTabFeatureFlagChanges(XX, nX[XX], this.props[XX]) : XX in nX && this._setCrossTabFeatureFlagChangesPending(XX, !0)
-           }))
-         } catch (fX) {}
-       }
-       _mergePendingCrossTabFeatureFlagChanges(XX, RX) {
-         const CX = this._pendingCrossTabFeatureFlagChanges.get(XX);
-         if (!CX) return RX;
-         if (!0 === CX) return this.props[XX];
-         if ("$active_feature_flags" === XX) {
-           const fX = new Set(TC(RX) ? RX : []),
-             aX = new Set(TC(this.props[XX]) ? this.props[XX] : []);
-           return CX.forEach((XX => aX.has(XX) ? fX.add(XX) : fX.delete(XX))), Array.from(fX)
-         }
-         const fX = jC(RX) ? ua({}, RX) : {},
-           aX = jC(this.props[XX]) ? this.props[XX] : {};
- ... (25 more removed lines; see GitHub link above)
+             this._ratio = oC.age / oC.lifeTime, oC._properties.directionScale = this._tempScaledUpdateSpeed;
+             let PC = this._updateQueueStart;
+             for (; PC;) PC.process(oC, this), PC = PC.nextItem;
+             if (this._isAnimationSheetEnabled && !vC && oC.updateCellIndex(), oC._inheritParticleInfoToSubEmitters(), oC.age >= oC.lifeTime) {
+               if (this._emitFromParticle(oC), oC._properties.attachedSubEmitters) {
+                 for (const CC of oC._properties.attachedSubEmitters) CC.particleSystem.disposeOnStop = !0, CC.particleSystem.stop();
+                 oC._properties.attachedSubEmitters = null
+               }
+               this.recycleParticle(oC), DC && lC--
+             } else;
+           }
+         }
+       }
+       serialize(CC) {
+         throw new Error("Method not implemented.")
+       }
+ ... (113 more added lines; see GitHub link above)
```

#### 178. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4056-L4130` → after: `L3367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3367) · [Before (L4056-L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4056-L4130)

```diff
-         AX.size ? this._setCrossTabFeatureFlagChangesPending(XX, AX) : this._pendingCrossTabFeatureFlagChanges.delete(XX)
-       }
-       _saveDebounceMs() {
-         var XX;
-         const RX = null === (XX = this._config) || void 0 === XX ? void 0 : XX.persistence_save_debounce_ms;
-         return BC(RX) && RX > 0 ? RX : 0
-       }
-       _rememberCurrentCookieProperties(XX) {
-         if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
-           if (XX) try {
-             const RX = jo(XX, this._config.cookie_persisted_properties || []),
-               CX = zo(RX, this._config.cookie_persisted_properties || []),
-               fX = JSON.stringify(RX) + "|" + JSON.stringify(CX),
-               aX = Po._get(this._name) || void 0;
-             aX && Zo(this._name, aX) === fX && (this._lastSeenCookiePropertiesFingerprint = fX, this._lastSeenMainCookieValue = aX)
-           } catch (XX) {} else try {
- ... (59 more removed lines; see GitHub link above)
+         this._rampGradientsTexture = KC.b.CreateRGBATexture(CC, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
```

#### 179. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4132-L4138` → after: `L3369-L3370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3369-L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3369-L3370) · [Before (L4132-L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4132-L4138)

```diff
-       _endCookieSyncSuppression() {
-         let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         if (this._cookieSyncSuppressed) try {
-           XX ? this._publishSuppressedCookieSnapshot() : zC(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
-         } finally {
-           this._cookieSyncSuppressed = !1
-         }
+       getRampGradients() {
+         return this._rampGradients
```

#### 180. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4140-L4141` → after: `L3372-L3373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3372-L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3372-L3373) · [Before (L4140-L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4140-L4141)

```diff
-       isDisabled() {
-         return !!this._disabled
+       forceRefreshGradients() {
+         this._syncRampGradientTexture()
```

#### 181. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4143-L4218` → after: `L3375-L3376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3375-L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3375-L3376) · [Before (L4143-L4218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4143-L4218)

```diff
-       _buildStorage(XX) {
-         -1 === hL.indexOf(XX.persistence.toLowerCase()) && (lA.critical("Unknown persistence type " + XX.persistence + "; falling back to localStorage+cookie"), XX.persistence = "localStorage+cookie");
-         const RX = function() {
-           let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
-             RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
-           const fX = [...bo, ...XX];
-           return ua(ua({}, No), {}, {
-             _parse(XX) {
-               try {
-                 let nX, AX = {};
-                 try {
-                   nX = Po._get(XX) || void 0, AX = nX ? uo(JSON.parse(nX)) : {}
-                 } catch (XX) {}
-                 const oX = JSON.parse(No._get(XX) || "{}");
-                 let iX;
- ... (60 more removed lines; see GitHub link above)
+       _syncRampGradientTexture() {
+         this._rampGradients && (this._rampGradients.sort(((CC, DC) => CC.gradient < DC.gradient ? -1 : CC.gradient > DC.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
```

#### 182. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4220-L4221` → after: `L3378-L3381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3378-L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3378-L3381) · [Before (L4220-L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4220-L4221)

```diff
-       _groupEntryName(XX) {
-         return `${this._name}__${XX}`
+       addRampGradient(CC, DC) {
+         this._rampGradients || (this._rampGradients = []);
+         const lC = new oC.f(CC, DC);
+         return this._rampGradients.push(lC), this._syncRampGradientTexture(), this
```

#### 183. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4223-L4224` → after: `L3383-L3384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3383-L3384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3383-L3384) · [Before (L4223-L4224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4223-L4224)

```diff
-       _resolveSplitStorage(XX) {
-         return this._splitStorageEligible && !!XX.split_storage
+       removeRampGradient(CC) {
+         return this._removeGradientAndTexture(CC, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
```

#### 184. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4226-L4235` → after: `L3386-L3389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3386-L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3386-L3389) · [Before (L4226-L4235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4226-L4235)

```diff
-       properties() {
-         const XX = {};
-         return IA(this.props, ((RX, CX) => {
-           const fX = qi(CX);
-           if (!fX || "event" === fX.exposure) {
-             var aX;
-             if (null == fX || null === (aX = fX.shouldSkipFromEventProperties) || void 0 === aX ? void 0 : aX.call(fX, RX)) return;
-             XX[CX] = RX
-           }
-         })), XX
+       addColorGradient(CC, DC, lC) {
+         this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = GC, this._colorProcessing.process = gC);
+         const aC = new oC.e(CC, DC, lC);
+         return this._colorGradients.push(aC), this._colorGradients.sort(((CC, DC) => CC.gradient < DC.gradient ? -1 : CC.gradient > DC.gradient ? 1 : 0)), this
```

#### 185. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4237-L4274` → after: `L3391-L3397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3391-L3397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3391-L3397) · [Before (L4237-L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4237-L4274)

```diff
-       load() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this._disabled && !XX) return;
-         const RX = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
-           CX = RX ? No._parse(this._name) : null;
-         let fX = {};
-         if (RX) try {
-           fX = uo(Po._parse(this._name)), IA(fX, ((XX, RX) => {
-             (zC(XX) || JC(XX) || "" === XX) && delete fX[RX]
-           }))
-         } catch (XX) {}
-         const aX = this.xN._parse(this._name);
-         if (aX && (this.props = wA({}, aX)), this._splitStorage && this._loadGroupEntries(), RX && aX) {
-           var nX, AX;
-           const XX = null == CX ? void 0 : CX[zX],
-             RX = null !== (nX = null == CX ? void 0 : CX.$user_state) && void 0 !== nX ? nX : lR,
- ... (22 more removed lines; see GitHub link above)
+       removeColorGradient(CC) {
+         if (!this._colorGradients) return this;
+         let DC = 0;
+         for (const lC of this._colorGradients) {
+           if (lC.gradient === CC) {
+             this._colorGradients.splice(DC, 1);
+             break
```

#### 186. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4277` → after: `L3401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3401) · [Before (L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4277)

```diff
-         Vo._get(PL(this._name)) && (this._cookieIdentityChangePending = !0)
+         return 0 === this._colorGradients.length && (this._colorCreation.process = mC, this._colorProcessing.process = zC), this
```

#### 187. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4279-L4285` → after: `L3403-L3408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3403-L3408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3403-L3408) · [Before (L4279-L4285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4279-L4285)

```diff
-       _loadGroupEntries() {
-         for (const XX of mi) {
-           const RX = No._parse(this._groupEntryName(XX));
-           if (RX && !SC(RX)) {
-             const CX = this._slotWriteState(XX);
-             CX.persisted = !0, this._mainCarriesGroupKey(XX) || (CX.fingerprint = this._entryFingerprint(RX, XX)), this._groupEntryIsStale(XX, RX) || wA(this.props, RX)
-           }
+       resetDrawCache() {
+         if (this._drawWrappers) {
+           for (const CC of this._drawWrappers)
+             if (CC)
+               for (const DC of CC) DC?.dispose();
+           this._drawWrappers = []
```

#### 188. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4288-L4314` → after: `L3411-L3412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3411-L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3411-L3412) · [Before (L4288-L4314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4288-L4314)

```diff
-       _mainCarriesGroupKey(XX) {
-         return Object.keys(this.props).some((RX => {
-           var CX;
-           return (null === (CX = qi(RX)) || void 0 === CX ? void 0 : CX.storageGroup) === XX
-         }))
-       }
-       _groupEntryIsStale(XX, RX) {
-         const CX = dL[XX];
-         if (!CX) return !1;
-         const fX = RX[CX],
-           aX = this.props[CX];
-         return BC(fX) && BC(aX) && aX > fX
-       }
-       refreshKey(XX) {
-         var RX;
-         if (this._disabled) return;
- ... (11 more removed lines; see GitHub link above)
+       _fetchR(CC, DC, lC, oC, aC) {
+         return aC[4 * (((CC = .5 * Math.abs(CC) + .5) * lC % lC | 0) + ((DC = .5 * Math.abs(DC) + .5) * oC % oC | 0) * lC)] / 255
```

#### 189. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4316-L4321` → after: `L3414-L3415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3414-L3415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3414-L3415) · [Before (L4316-L4321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4316-L4321)

```diff
-       save() {
-         if (this._disabled) return;
-         const XX = this._saveDebounceMs();
-         XX > 0 ? zC(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
-           this._pendingSaveTimer = void 0, this._writeNow()
-         }), XX)) : this._writeNow()
+       _reset() {
+         this._resetEffect()
```

#### 190. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4323-L4324` → after: `L3417-L3418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3417-L3418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3417-L3418) · [Before (L4323-L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4323-L4324)

```diff
-       flush() {
-         zC(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
+       _resetEffect() {
+         this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayO … [truncated]
```

#### 191. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4326-L4361` → after: `L3420-L3485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3420-L3485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3420-L3485) · [Before (L4326-L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4326-L4361)

```diff
-       _writeNow() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this._disabled || this._cookieSyncSuppressed && !XX) return;
-         XX || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || QL.forEach((XX => this.refreshKey(XX))));
-         const RX = !XX && !this._storageMigrationInProgress;
-         RX || (this._crossTabFeatureFlagIdentityMismatch = !1);
-         const CX = !!RX && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
-         if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && lA.warn("skipping persistence write because storage belongs to a different distinct ID"));
-         if (this._splitStorage) return this._writeNowSplit(), void(CX && this._crossTabFeatureFlagHandlers.forEach((XX => XX())));
-         const fX = this._writeEntry(this.xN, this._name, this.props, NL);
-         "written" === fX && this._rememberCurrentCookieProperties(this.props), "failed" !== fX && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), CX && this._crossTabFeatureFlagHandlers.forEach(( … [truncated]
-       }
-       _writeNowSplit() {
-         const {
-           main: XX,
-           groups: RX
- ... (20 more removed lines; see GitHub link above)
+       _createVertexBuffers() {
+         this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertex … [truncated]
+         const CC = this._engine,
+           DC = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
+         this._vertexData = new Float32Array(this._capacity * DC), this._vertexBuffer = new AC.b(CC, this._vertexData, !0, DC);
+         let lC = 0;
+         const oC = this._vertexBuffer.createVertexBuffer(AC.l.PositionKind, lC, 3, this._vertexBufferSize, this._useInstancing);
+         this._vertexBuffers[AC.l.PositionKind] = oC, lC += 3;
+         const aC = this._vertexBuffer.createVertexBuffer(AC.l.ColorKind, lC, 4, this._vertexBufferSize, this._useInstancing);
+         this._vertexBuffers[AC.l.ColorKind] = aC, lC += 4;
+         const PC = this._vertexBuffer.createVertexBuffer("angle", lC, 1, this._vertexBufferSize, this._useInstancing);
+         this._vertexBuffers.angle = PC, lC += 1;
+         const KC = this._vertexBuffer.createVertexBuffer("size", lC, 2, this._vertexBufferSize, this._useInstancing);
+         if (this._vertexBuffers.size = KC, lC += 2, this._isAnimationSheetEnabled) {
+           const CC = this._vertexBuffer.createVertexBuffer("cellIndex", lC, 1, this._vertexBufferSize, this._useInstancing);
+           this._vertexBuffers.cellIndex = CC, lC += 1
+ ... (50 more added lines; see GitHub link above)
```

#### 192. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4364-L4376` → after: `L3489-L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3489-L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3489-L3506) · [Before (L4364-L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4364-L4376)

```diff
-       _partitionProps() {
-         const XX = {},
-           RX = {
-             flags: {},
-             surveys: {}
-           };
-         return IA(this.props, ((CX, fX) => {
-           var aX;
-           const nX = null === (aX = qi(fX)) || void 0 === aX ? void 0 : aX.storageGroup;
-           nX ? RX[nX][fX] = CX : XX[fX] = CX
-         })), {
-           main: XX,
-           groups: RX
+       stop() {
+         let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(CC))
+       }
+       _postStop(CC) {}
+       reset() {
+         this._stockParticles.length = 0, this._particles.length = 0
+       }
+       _appendParticleVertex(CC, DC, lC, oC) {
+         let aC = CC * this._vertexBufferSize;
+         const AC = PC.g.tQ[0].mF(this._scene?.floatingOriginOffset || PC.k.ZeroReadOnly);
+         if (this._vertexData[aC++] = DC.position.x + this.worldOffset.x - AC.x, this._vertexData[aC++] = DC.position.y + this.worldOffset.y - AC.y, this._vertexData[aC++] = DC.position.z + this.worldOffset.z - AC.z, this._vertexData[aC++] = DC.color.r, this._vertexData[aC++] = DC … [truncated]
+         else if (DC._properties.initialDirection) {
+           let CC = DC._properties.initialDirection;
+           this.isLocal && (PC.k.TransformNormalToRef(CC, this._emitterWorldMatrix, PC.g.tQ[0]), CC = PC.g.tQ[0]), 0 === CC.x && 0 === CC.z && (CC.x = .001), this._vertexData[aC++] = CC.x, this._vertexData[aC++] = CC.y, this._vertexData[aC++] = CC.z
+         } else {
+ ... (2 more added lines; see GitHub link above)
```

#### 193. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4379-L4389` → after: `L3510-L3511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3510-L3511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3510-L3511) · [Before (L4379-L4389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4379-L4389)

```diff
-       _entryFingerprint(XX, RX) {
-         if (RX === NL) return JSON.stringify(XX) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
-         const CX = {};
-         return IA(XX, ((XX, RX) => {
-           var fX;
-           CX[RX] = (null === (fX = qi(RX)) || void 0 === fX ? void 0 : fX.volatile) ? "__volatile__" : XX
-         })), JSON.stringify(CX)
-       }
-       _writeEntry(XX, RX, CX, fX) {
-         const aX = this._slotWriteState(fX);
-         if (fX !== NL && !aX.fN && !zC(aX.fingerprint)) return "skipped";
+       _prepareParticle(CC) {}
+       _createNewOnes(CC) {
```

#### 194. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4391-L4394` → after: `L3513-L3517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3513-L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3513-L3517) · [Before (L4391-L4394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4391-L4394)

```diff
-         try {
-           if (nX = this._entryFingerprint(CX, fX), nX === aX.fingerprint) return aX.fN = !1, "skipped"
-         } catch (XX) {
-           nX = void 0
+         for (let lC = 0; lC < CC && this._particles.length !== this._capacity; lC++) {
+           DC = this._createParticle(), this._particles.push(DC);
+           let CC = this._createQueueStart;
+           for (; CC;) CC.process(DC, this), CC = CC.nextItem;
+           DC._inheritParticleInfoToSubEmitters()
```

#### 195. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4396-L4415` → after: `L3519-L3526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3519-L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3519-L3526) · [Before (L4396-L4415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4396-L4415)

```diff
-         return XX._set(RX, CX, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (aX.fN = !1, fX !== NL && (aX.persisted = !0), zC(nX) || (aX.fingerprint = nX), this._splitStorageEligible && (aX.storageValue = No._get(RX)), "written") : (this._config.d … [truncated]
-       }
-       remove() {
-         let {
-           keepGroupEntries: XX = !1
-         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         if (this._markAllCrossTabFeatureFlagChangesPending(), zC(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.xN._remove(this._name, !1), this.xN._remove(this._name, !0), !XX && this._ownsSplitStorage)
-           for (const RX of mi) No._remove(this._groupEntryName(RX));
-         XX ? delete this._slotState[NL] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
-       }
-       clear() {
-         this.remove(), this.props = {}
-       }
-       register_once(XX, RX, CX) {
-         if (jC(XX)) {
-           this.syncCookieProperties(), zC(RX) && (RX = "None"), this._expire_days = zC(CX) ? this._default_expiry : CX;
- ... (4 more removed lines; see GitHub link above)
+       }
+       _update(CC) {
+         if (this._alive = this._particles.length > 0, this.emitter.position) {
+           const CC = this.emitter;
+           this._emitterWorldMatrix = CC.getWorldMatrix()
+         } else {
+           const CC = this.emitter;
+           this._emitterWorldMatrix = PC.d.Translation(CC.x, CC.y, CC.z)
```

#### 196. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4417` → after: `L3528-L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3528-L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3528-L3542) · [Before (L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4417)

```diff
-         return !1
+         this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(CC)
+       }
+       static _GetAttributeNamesOrOptions() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const oC = [AC.l.PositionKind, AC.l.ColorKind, "angle", "offset", "size"];
+         return CC && oC.push("cellIndex"), DC || oC.push("direction"), lC && oC.push("remapData"), oC
+       }
+       static _GetEffectCreationOptions() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const oC = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
+         return (0, VC.b)(oC), CC && oC.push("particlesInfos"), DC && oC.push("logarithmicDepthConstant"), lC && (oC.push("vFogInfos"), oC.push("vFogColor")), oC
```

#### 197. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4419-L4425` → after: `L3544-L3555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3544-L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3544-L3555) · [Before (L4419-L4425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4419-L4425)

```diff
-       register(XX, RX) {
-         if (jC(XX)) {
-           this.syncCookieProperties(), this._expire_days = zC(RX) ? this._default_expiry : RX;
-           let CX = !1;
-           if (IA(XX, ((RX, fX) => {
-               XX.hasOwnProperty(fX) && (this.props[fX] !== RX || jC(RX) || TC(RX)) && (this._setProp(fX, RX), CX = !0)
-             })), CX) return this.save(), !0
+       fillDefines(CC, DC) {
+         let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         if (this._scene && ((0, VC.f)(this, this._scene, CC), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && CC.push("#define FOG")), this._isAnimationSheetEnabled && CC.push("#define ANIMATESHEET"), this.useLogarithmicDepth && CC.push("#define LOGARITHMI … [truncated]
+           case 2:
+             CC.push("#define BILLBOARDY");
+             break;
+           case 8:
+           case 9:
+             CC.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && CC.push("#define BILLBOARDSTRETCHED_LOCAL");
+             break;
+           case 7:
+             CC.push("#define BILLBOARDMODE_ALL")
```

#### 198. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4427` → after: `L3557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3557) · [Before (L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4427)

```diff
-         return !1
+         lC && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), CC.push(this._imageProcessingConfigurationDefines.toString()))
```

#### 199. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4429-L4449` → after: `L3559-L3562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3559-L3562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3559-L3562) · [Before (L4429-L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4429-L4449)

```diff
-       unregister(XX) {
-         this.syncCookieProperties();
-         const RX = "string" == typeof XX ? [XX] : XX;
-         let CX = !1;
-         for (const fX of RX) fX in this.props && (this._deleteProp(fX), CX = !0);
-         CX && this.save()
-       }
-       update_campaign_params() {
-         const XX = null == rR ? void 0 : rR.URL;
-         if (XX === this._campaign_params_url) return;
-         const RX = RL(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
-           CX = !SC(OA(RX));
-         return CX && this.register(RX), this._campaign_params_url = XX, CX ? RX : void 0
-       }
-       update_search_keyword() {
-         this.register(function() {
- ... (5 more removed lines; see GitHub link above)
+       fillUniformsAttributesAndSamplerNames(CC, DC, lC) {
+         DC.push(...TD._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), CC.push(...TD._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDep … [truncated]
+       }
+       _getWrapper(CC) {
```

#### 200. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4451-L4471` → after: `L3564-L3654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3564-L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3564-L3654) · [Before (L4451-L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4451-L4471)

```diff
-         this.register_once({
-           $referrer: oL(),
-           $referring_domain: (null == rR ? void 0 : rR.referrer) && (null === (XX = Hi(rR.referrer)) || void 0 === XX ? void 0 : XX.host) || AL
-         }, void 0)
-       }
-       set_initial_person_info() {
-         if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
-         const XX = iL(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
-         this.register_once({
-           [zR]: this._storesIdentityInCookie ? {
-             r: GL(XX.r),
-             u: XX.u ? GL(XX.u) : void 0
-           } : XX
-         }, void 0)
-       }
-       get_initial_props() {
- ... (5 more removed lines; see GitHub link above)
+         const lC = this._getCustomDrawWrapper(CC);
+         if (lC?.effect) return lC;
+         const oC = [];
+         this.fillDefines(oC, CC);
+         const PC = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
+           AC = UD.d._PrepareStringDefines(PC, oC),
+           KC = AC ? UD.d.GetConfiguration(PC) : void 0;
+         let LC = this._drawWrappers[PC];
+         LC || (LC = this._drawWrappers[PC] = [], 0 === PC || this._renderPassObserver || (this._renderPassObserver = ((DC = this._engine)._onReleaseRenderPassObservable ?? (DC._onReleaseRenderPassObservable = new aC.c)).add((CC => {
+           const DC = this._drawWrappers[CC];
+           if (DC) {
+             for (const CC of DC) CC?.dispose();
+             delete this._drawWrappers[CC]
+           }
+         }))));
+         let vC = LC[CC];
+ ... (75 more added lines; see GitHub link above)
```

#### 201. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4487-L4512` → after: `L3659-L3698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3659-L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3659-L3698) · [Before (L4487-L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4487-L4512)

```diff
-       safe_merge(XX) {
-         return IA(this.props, (function(RX, CX) {
-           CX in XX || (XX[CX] = RX)
-         })), XX
-       }
-       update_config(XX, RX, CX) {
-         const fX = XX.persistence !== RX.persistence,
-           aX = !((XX, RX) => {
-             if (XX.length !== RX.length) return !1;
-             const CX = [...XX].sort(),
-               fX = [...RX].sort();
-             return CX.every(((XX, RX) => XX === fX[RX]))
-           })(XX.cookie_persisted_properties || [], RX.cookie_persisted_properties || []),
-           nX = fX || aX,
-           AX = XX.cookieWinsOnConflict !== RX.cookieWinsOnConflict,
-           oX = XX.disable_persistence || !!CX,
- ... (10 more removed lines; see GitHub link above)
+       _appendParticleVertices(CC, DC) {
+         this._appendParticleVertex(CC++, DC, 0, 0), this._useInstancing || (this._appendParticleVertex(CC++, DC, 1, 0), this._appendParticleVertex(CC++, DC, 1, 1), this._appendParticleVertex(CC, DC, 0, 1))
+       }
+       rebuild() {
+         this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
+       }
+       async _initShaderSourceAsync() {
+         this._engine.isWebGPU && !TD.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([lC.e(670).then((() => lC(65096))), lC.e(664).then((() => lC(65102)))])) : await Promise.all([lC.e(653).then((() => lC(65108))), Promise.all([lC.e(646), lC.e(679)]).then((() => lC(65113) … [truncated]
+       }
+       isReady() {
+         if (!this._shadersLoaded) return !1;
+         if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
+         if (this.blendMode !== nC.BLENDMODE_MULTIPLYADD) {
+           if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
+         } else {
+           if (!this._getWrapper(nC.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
+ ... (24 more added lines; see GitHub link above)
```

#### 202. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4514-L4517` → after: `L3700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3700) · [Before (L4514-L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4514-L4517)

```diff
-           if (this._default_expiry = this._expire_days = XX.cookie_expiration, this.set_disabled(oX), this.set_cross_subdomain(XX.cross_subdomain_cookie), this.set_secure(XX.secure_cookie), dX) {
-             const XX = this.props;
-             this.clear(), this.xN = LX, this._splitStorage = cX, this.props = XX, this.save()
-           } else AX && (this.xN = LX, oX || (delete this._slotState[NL], this._writeNow()))
+           UD.d._BindAttachmentsForEffect(oC, lC) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(lC), this._useInstancing ? this._scene?.forceWireframe ? oC.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._cap … [truncated]
```

#### 203. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4519` → after: `L3702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3702) · [Before (L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4519)

```diff
-           this._storageMigrationInProgress = !1, hX && this._endCookieSyncSuppression()
+           UD.d._RestoreAttachments(oC)
```

#### 204. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4522-L4530` → after: `L3706-L3710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3706-L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3706-L3710) · [Before (L4522-L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4522-L4530)

```diff
-       _truncateExistingPersonInfoForCookie() {
-         const XX = this.props[zR];
-         if (!this._storesIdentityInCookie || !jC(XX) || "string" != typeof XX.r) return;
-         const RX = GL(XX.r),
-           CX = "string" == typeof XX.u ? GL(XX.u) : XX.u;
-         RX === XX.r && CX === XX.u || this._setProp(zR, ua(ua({}, XX), {}, {
-           r: RX,
-           u: CX
-         }))
+       render() {
+         if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
+         const CC = this._engine;
+         let DC;
+         return CC.setState && (CC.setState(!1), this.forceDepthWrite && CC.setDepthWrite(!0)), DC = this.blendMode === nC.BLENDMODE_MULTIPLYADD ? this._render(nC.BLENDMODE_MULTIPLY) + this._render(nC.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttrib … [truncated]
```

#### 205. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4532-L4533` → after: `L3712-L3721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3712-L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3712-L3721) · [Before (L4532-L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4532-L4533)

```diff
-       set_disabled(XX) {
-         this._disabled = XX, this._disabled ? this.remove() : this.save()
+       _onDispose() {}
+       dispose() {
+         let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), … [truncated]
+           const CC = this._scene.KU.indexOf(this);
+           CC > -1 && this._scene.KU.splice(CC, 1), this._scene._activeParticleSystems.dispose()
+         }
+         this.DH.notifyObservers(this), this.DH.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
```

#### 206. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4535-L4538` → after: `L3723-L3734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3723-L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3723-L3734) · [Before (L4535-L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4535-L4538)

```diff
-       set_cross_subdomain(XX) {
-         XX !== this._cross_subdomain && (this._cross_subdomain = XX, this.remove({
-           keepGroupEntries: !0
-         }), this.save())
+     }
+     TD.ForceGLSL = !1;
+     var dD, MD = lC(39182);
+     ! function(CC) {
+       CC[CC.ATTACHED = 0] = "ATTACHED", CC[CC.END = 1] = "END"
+     }(dD || (dD = {}));
+     class ID {
+       constructor(CC) {
+         if (this.particleSystem = CC, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !CC.emitter || !CC.emitter.dispose) {
+           const DC = (0, MD.e)("BABYLON.AbstractMesh");
+           CC.emitter = new DC("SubemitterSystemEmitter", CC.YV()), CC._disposeEmitterOnDispose = !0
+         }
```

#### 207. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4540-L4543` → after: `L3736-L3745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3736-L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3736-L3745) · [Before (L4540-L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4540-L4543)

```diff
-       set_secure(XX) {
-         XX !== this._secure && (this._secure = XX, this.remove({
-           keepGroupEntries: !0
-         }), this.save())
+       clone() {
+         let CC = this.particleSystem.emitter;
+         if (CC) {
+           if (CC instanceof PC.k) CC = CC.clone();
+           else if (-1 !== CC.getClassName().indexOf("Mesh")) {
+             CC = new((0, MD.e)("BABYLON.Mesh"))("", CC.YV()), CC.isVisible = !1
+           }
+         } else CC = new PC.k;
+         const DC = new ID(this.particleSystem.clone(this.particleSystem.name, CC));
+         return DC.particleSystem.name += "Clone", DC.type = this.type, DC.inheritDirection = this.inheritDirection, DC.inheritedVelocityAmount = this.inheritedVelocityAmount, DC.particleSystem._disposeEmitterOnDispose = !0, DC.particleSystem.disposeOnStop = !0, DC
```

#### 208. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4545-L4547` → after: `L3747-L3750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3747-L3750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3747-L3750) · [Before (L4545-L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4545-L4547)

```diff
-       set_event_timer(XX, RX) {
-         const CX = this.props.__timers || {};
-         CX[XX] = RX, this._setProp(FX, CX), this.save()
+       serialize() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const DC = {};
+         return DC.type = this.type, DC.inheritDirection = this.inheritDirection, DC.inheritedVelocityAmount = this.inheritedVelocityAmount, DC.particleSystem = this.particleSystem.serialize(CC), DC
```

#### 209. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4549-L4552` → after: `L3752-L3753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3752-L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3752-L3753) · [Before (L4549-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4549-L4552)

```diff
-       remove_event_timer(XX) {
-         const RX = this.props.__timers || {},
-           CX = RX[XX];
-         return zC(CX) || (delete RX[XX], this._setProp(FX, RX), this.save()), CX
+       static _ParseParticleSystem(CC, DC, lC) {
+         throw (0, eC.l)("ParseParticle")
```

#### 210. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4554-L4555` → after: `L3755-L3758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3755-L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3755-L3758) · [Before (L4554-L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4554-L4555)

```diff
-       get_property(XX) {
-         return this.props[XX]
+       static Parse(CC, DC, lC) {
+         const oC = CC.particleSystem,
+           aC = new ID(ID._ParseParticleSystem(oC, DC, lC, !0));
+         return aC.type = CC.type, aC.inheritDirection = CC.inheritDirection, aC.inheritedVelocityAmount = CC.inheritedVelocityAmount, aC.particleSystem._isSubEmitter = !0, aC
```

#### 211. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4557-L4558` → after: `L3760-L3761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3760-L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3760-L3761) · [Before (L4557-L4558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4557-L4558)

```diff
-       set_property(XX, RX) {
-         this._setProp(XX, RX), this.save()
+       dispose() {
+         this.particleSystem.dispose()
```

#### 212. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4560-L4564` → after: `L3763-L3787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3763-L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3763-L3787) · [Before (L4560-L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4560-L4564)

```diff
-       _setProp(XX, RX) {
-         let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         var fX;
-         const aX = this.props[XX];
-         this.props[XX] = RX, CX && ("distinct_id" !== XX && "$user_state" !== XX || aX === RX || (this._localIdentityChangePending = !0), TL(XX) && !uL(aX, RX) && this._metaIdentifierChangePending.add(XX), this._markPendingCrossTabFeatureFlagChanges(XX, aX, RX), (null === (fX = q … [truncated]
+     }
+     var eD = lC(42421),
+       qD = lC(42557);
+     const tD = () => {};
+     class FD {
+       constructor() {
+         this.particlePositionGenerator = tD, this.particleDestinationGenerator = tD, this.particleDirectionGenerator = tD
+       }
+       startDirectionFunction(CC, DC, lC, oC) {
+         const aC = PC.g.tQ[0];
+         if (this.particleDirectionGenerator && this.particleDirectionGenerator !== tD) this.particleDirectionGenerator(-1, lC, aC);
+         else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== tD) {
+           this.particleDestinationGenerator(-1, lC, aC);
+           const CC = PC.g.tQ[1];
+           aC.subtractToRef(lC.position, CC), CC.scaleToRef(1 / lC.lifeTime, aC)
+         } else aC.set(0, 0, 0);
+ ... (9 more added lines; see GitHub link above)
```

#### 213. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4566-L4568` → after: `L3789-L3792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3789-L3792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3789-L3792) · [Before (L4566-L4568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4566-L4568)

```diff
-       _deleteProp(XX) {
-         let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         delete this.props[XX], RX && (bL(XX) && this._setCrossTabFeatureFlagChangesPending(XX, !0), TL(XX) && this._metaIdentifierChangePending.add(XX), this._markGroupDirty(XX))
+       applyToShader(CC) {}
+       buildUniformLayout(CC) {}
+       getEffectDefines() {
+         return "#define CUSTOMEMITTER"
```

#### 214. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4570-L4573` → after: `L3794-L3795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3794-L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3794-L3795) · [Before (L4570-L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4570-L4573)

```diff
-       _markGroupDirty(XX) {
-         var RX;
-         const CX = null === (RX = qi(XX)) || void 0 === RX ? void 0 : RX.storageGroup;
-         CX && (this._slotWriteState(CX).fN = !0)
+       getClassName() {
+         return "CustomParticleEmitter"
```

#### 215. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4575-L4576` → after: `L3797-L3799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3797-L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3797-L3799) · [Before (L4575-L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4575-L4576)

```diff
-       _slotWriteState(XX) {
-         return this._slotState[XX] || (this._slotState[XX] = {})
+       serialize() {
+         const CC = {};
+         return CC.type = this.getClassName(), CC.particlePositionGenerator = this.particlePositionGenerator, CC.particleDestinationGenerator = this.particleDestinationGenerator, CC
```

#### 216. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4578-L4606` → after: `L3801-L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3801-L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3801-L3802) · [Before (L4578-L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4578-L4606)

```diff
-     };
-     const WL = {
-         GZipJS: "gzip-js",
-         Base64: "base64"
-       },
-       ZL = "events",
-       JL = "cancelEvents",
-       pL = "popover",
-       BL = "api",
-       VL = "widget",
-       ML = "survey shown",
-       UL = "survey dismissed",
-       FL = "survey sent",
-       xL = "$survey_id",
-       yL = "$survey_iteration",
-       kL = "$survey_last_seen_date",
- ... (13 more removed lines; see GitHub link above)
+       parse(CC) {
+         CC.particlePositionGenerator && (this.particlePositionGenerator = CC.particlePositionGenerator), CC.particleDestinationGenerator && (this.particleDestinationGenerator = CC.particleDestinationGenerator)
```

#### 217. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4609-L4630` → after: `L3805-L3810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3805-L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3805-L3810) · [Before (L4609-L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4609-L4630)

```diff
-     const qL = "product tour shown",
-       lL = "$product_tour_last_seen_date",
-       YL = "$product_tour_type",
-       DL = YA("[RateLimiter]");
-     var IL = class {
-       constructor(XX) {
-         this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = XX => {
-           const RX = XX.text;
-           if (RX && RX.length) try {
-             (JSON.parse(RX).quota_limited || []).forEach((XX => {
-               DL.info(`${XX||"events"} is quota limited.`), this.serverLimits[XX] = (new Date).getTime() + 6e4
-             }))
-           } catch (XX) {
-             return void DL.warn(`could not rate limit - continuing. Error: "${null==XX?void 0:XX.message}"`, {
-               text: RX
-             })
- ... (6 more removed lines; see GitHub link above)
+     const JD = PC.k.Zero(),
+       OD = PC.k.Zero(),
+       VD = PC.k.Zero();
+     class HD {
+       constructor() {
+         this.strength = 0, this.position = PC.k.Zero()
```

#### 218. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4632-L4634` → after: `L3812-L3815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3812-L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3812-L3815) · [Before (L4632-L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4632-L4634)

```diff
-       get captureEventsBurstLimit() {
-         var XX;
-         return Math.max((null === (XX = this.instance.config.rate_limiting) || void 0 === XX ? void 0 : XX.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
+       _processParticle(CC, DC) {
+         this.position.subtractToRef(CC.position, JD);
+         const lC = JD.lengthSquared() + 1;
+         JD.normalize().scaleToRef(this.strength / lC, OD), OD.scaleToRef(DC._tempScaledUpdateSpeed, VD), CC.direction.addInPlace(VD)
```

#### 219. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4636-L4650` → after: `L3817-L3820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3817-L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3817-L3820) · [Before (L4636-L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4636-L4650)

```diff
-       clientRateLimitContext() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         var RX, CX, fX;
-         const {
-           captureEventsBurstLimit: aX,
-           captureEventsPerSecond: nX
-         } = this, AX = (new Date).getTime(), oX = null !== (RX = null === (CX = this.instance.persistence) || void 0 === CX ? void 0 : CX.get_property("$capture_rate_limit")) && void 0 !== RX ? RX : {
-           tokens: aX,
-           last: AX
-         };
-         oX.tokens += (AX - oX.last) / 1e3 * nX, oX.last = AX, oX.tokens > aX && (oX.tokens = aX);
-         const iX = 1 > oX.tokens;
-         if (iX || XX || (oX.tokens = Math.max(0, oX.tokens - 1)), iX && !XX) {
-           const XX = (BC(oX.dropped) ? oX.dropped : 0) + 1;
-           oX.dropped = XX, !this.lastEventRateLimited && this._captureWarning(XX) && (oX.dropped = 0)
+       serialize() {
+         return {
+           position: this.position.OaC(),
+           strength: this.strength
```

#### 220. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4652-L4654` → after: `L3822-L3834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3822-L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3822-L3834) · [Before (L4652-L4654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4652-L4654)

```diff
-         return this.lastEventRateLimited = iX, null === (fX = this.instance.persistence) || void 0 === fX || fX.set_property("$capture_rate_limit", oX), {
-           isRateLimited: iX,
-           remainingTokens: oX.tokens
+       }
+     }
+     const WD = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationC … [truncated]
+     class mD extends TD {
+       constructor() {
+         super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metad … [truncated]
+           if (!this._subEmitters || 0 === this._subEmitters.length) return;
+           const DC = Math.floor(Math.random() * this._subEmitters.length);
+           for (const lC of this._subEmitters[DC])
+             if (1 === lC.type) {
+               const DC = lC.clone();
+               CC._inheritParticleInfoToSubEmitter(DC), DC.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(DC.particleSystem), DC.particleSystem.start()
+             }
```

#### 221. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4657-L4659` → after: `L3837-L3838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3837-L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3837-L3838) · [Before (L4657-L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4657-L4659)

```diff
-       _isPropertyAllowed(XX) {
-         const RX = this.instance.config.property_denylist;
-         return !TC(RX) || !RX.includes(XX)
+       get source() {
+         return this._source
```

#### 222. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4661-L4675` → after: `L3840-L3841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3840-L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3840-L3841) · [Before (L4661-L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4661-L4675)

```diff
-       _triggeringPage() {
-         var XX;
-         if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == XC ? void 0 : XC.pathname)) return `${null!==(XX=XC.origin)&&void 0!==XX?XX:""}${XC.pathname}`
-       }
-       _captureWarning(XX) {
-         var RX, CX;
-         const {
-           captureEventsBurstLimit: fX,
-           captureEventsPerSecond: aX
-         } = this, nX = this._triggeringPage(), AX = this._isPropertyAllowed("$session_id") ? null === (RX = (CX = this.instance).get_session_id) || void 0 === RX ? void 0 : RX.call(CX) : void 0, oX = [`${XX} event(s) dropped since the last warning`, nX ? `triggered on ${nX}` : vo … [truncated]
-         return !!this.instance.capture("$$client_ingestion_warning", {
-           $$client_ingestion_warning_message: `posthog-js client rate limited: ${oX}. Config is set to ${aX} events per second and ${fX} events burst limit.`
-         }, {
-           skip_client_rate_limiting: !0
-         })
+       get isNodeGenerated() {
+         return null !== this._source
```

#### 223. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4677-L4679` → after: `L3843-L3844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3843-L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3843-L3844) · [Before (L4677-L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4677-L4679)

```diff
-       isServerRateLimited(XX) {
-         const RX = this.serverLimits[XX || "events"] || !1;
-         return !1 !== RX && (new Date).getTime() < RX
+       get flowMap() {
+         return this._flowMap
```

#### 224. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4681-L4685` → after: `L3846-L3863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3846-L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3846-L3863) · [Before (L4681-L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4681-L4685)

```diff
-     };
-     const wL = YA("[RemoteConfig]");
-     var HL = class {
-       constructor(XX) {
-         this._instance = XX
+       set flowMap(CC) {
+         this._flowMap !== CC && (this._flowMap = CC, this._flowMapUpdate && (ZD(this._flowMapUpdate), this._flowMapUpdate = null), CC && (this._flowMapUpdate = {
+           process: CC => {
+             const DC = this.YV()?.getTransformMatrix();
+             this._flowMap._processParticle(CC, this.flowMapStrength * this._tempScaledUpdateSpeed, DC)
+           },
+           previousItem: null,
+           nextItem: null
+         }, sD(this._flowMapUpdate, this._directionProcessing)))
+       }
+       addAttractor(CC) {
+         super.addAttractor(CC), 1 === this._attractors.length && (this._attractorUpdate = {
+           process: CC => {
+             for (const DC of this._attractors) DC._processParticle(CC, this)
+           },
+           previousItem: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 225. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4687-L4689` → after: `L3865-L3866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3865-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3865-L3866) · [Before (L4687-L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4687-L4689)

```diff
-       get remoteConfig() {
-         var XX;
-         return null === (XX = oC._POSTHOG_REMOTE_CONFIG) || void 0 === XX || null === (XX = XX[this._instance.config.token]) || void 0 === XX ? void 0 : XX.config
+       removeAttractor(CC) {
+         super.removeAttractor(CC), 0 === this._attractors.length && this._attractorUpdate && ZD(this._attractorUpdate)
```

#### 226. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4691-L4693` → after: `L3868-L3870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3868-L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3868-L3870) · [Before (L4691-L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4691-L4693)

```diff
-       _loadRemoteConfigJs(XX) {
-         var RX, CX, fX;
-         (null === (RX = oC.__PosthogExtensions__) || void 0 === RX ? void 0 : RX.loadExternalDependency) ? null === (CX = oC.__PosthogExtensions__) || void 0 === CX || null === (fX = CX.loadExternalDependency) || void 0 === fX || fX.call(CX, this._instance, "remote-config", (() = … [truncated]
+       start() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
+         this.canStart() && super.start(CC)
```

#### 227. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4695-L4700` → after: `L3872-L3874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3872-L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3872-L3874) · [Before (L4695-L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4695-L4700)

```diff
-       _loadRemoteConfigJSON(XX) {
-         this._instance._send_request({
-           method: "GET",
-           url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
-           callback: XX
-         })
+       _prepareSubEmitterInternalArray() {
+         if (this._subEmitters = new Array, this.subEmitters)
+           for (const CC of this.subEmitters) CC instanceof mD ? this._subEmitters.push([new ID(CC)]) : CC instanceof ID ? this._subEmitters.push([CC]) : CC instanceof Array && this._subEmitters.push(CC)
```

#### 228. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4702-L4713` → after: `L3876-L3879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3876-L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3876-L3879) · [Before (L4702-L4713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4702-L4713)

```diff
-       load() {
-         try {
-           if (this.remoteConfig) return wL.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
-           if (this._instance._shouldDisableFlags()) return void wL.warn("Remote config is disabled. Falling back to local config.");
-           this._loadRemoteConfigJs((XX => {
-             if (!XX) return wL.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((XX => {
-               this._onRemoteConfig(XX.json, XX)
-             }));
-             this._onRemoteConfig(XX)
-           }))
-         } catch (fX) {
-           wL.error("Error loading remote config", fX), this._onRemoteConfig()
+       _stopSubEmitters() {
+         if (this.activeSubSystems) {
+           for (const CC of this.activeSubSystems) CC.stop(!0);
+           this.activeSubSystems = []
```

#### 229. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4716-L4733` → after: `L3882-L3884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3882-L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3882-L3884) · [Before (L4716-L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4716-L4733)

```diff
-       _onRemoteConfig(XX, RX) {
-         !XX && RX && (0 === RX.statusCode ? RX.error || wL.warn("Failed to fetch remote config from PostHog.") : wL.error("Failed to fetch remote config from PostHog."));
-         try {
-           this._instance._onRemoteConfig(XX ? {
-             ok: !0,
-             config: XX
-           } : {
-             ok: !1
-           })
-         } catch (XX) {
-           wL.error("Error applying remote config", XX)
-         }
-         if (!1 !== (null == XX ? void 0 : XX.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
-           var CX;
-           null === (CX = this._instance.featureFlags) || void 0 === CX || CX.ensureFlagsLoaded()
-         } catch (XX) {
- ... (2 more removed lines; see GitHub link above)
+       _removeFromRoot() {
+         if (!this._rootParticleSystem) return;
+         const CC = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== CC && this._rootParticleSystem.activeSubSystems.splice(CC, 1), this._rootParticleSystem = null
```

#### 230. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4735-L4805` → after: `L3886-L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3886-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3886-L3900) · [Before (L4735-L4805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4735-L4805)

```diff
-     };
-     var sL = Uint8Array,
-       OL = Uint16Array,
-       gL = Uint32Array,
-       EL = new sL([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
-       tL = new sL([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
-       rL = new sL([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
-       Xc = function(XX, RX) {
-         for (var CX = new OL(31), fX = 0; 31 > fX; ++fX) CX[fX] = RX += 1 << XX[fX - 1];
-         var aX = new gL(CX[30]);
-         for (fX = 1; 30 > fX; ++fX)
-           for (var nX = CX[fX]; CX[fX + 1] > nX; ++nX) aX[nX] = nX - CX[fX] << 5 | fX;
-         return [CX, aX]
-       },
-       Rc = Xc(EL, 2),
-       Cc = Rc[1];
- ... (55 more removed lines; see GitHub link above)
+       _preStart() {
+         this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
+       }
+       _postStop(CC) {
+         CC && this._stopSubEmitters()
+       }
+       _prepareParticle(CC) {
+         if (this._subEmitters && this._subEmitters.length > 0) {
+           const DC = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
+           CC._properties.attachedSubEmitters = [];
+           for (const lC of DC)
+             if (0 === lC.type) {
+               const DC = lC.clone();
+               CC._properties.attachedSubEmitters.push(DC), DC.particleSystem.start()
+             }
```

#### 231. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4807-L4853` → after: `L3902-L3970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3902-L3970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3902-L3970) · [Before (L4807-L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4807-L4853)

```diff
-         CX.sort((function(XX, RX) {
-           return XX.f - RX.f
-         })), CX.push({
-           s: -1,
-           f: 25001
-         });
-         var oX = CX[0],
-           iX = CX[1],
-           LX = 0,
-           cX = 1,
-           dX = 2;
-         for (CX[0] = {
-             s: -1,
-             f: oX.f + iX.f,
-             l: oX,
-             r: iX
- ... (31 more removed lines; see GitHub link above)
+       }
+       _onDispose() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), CC && this.particles)
+           for (const lC of this.particles)
+             if (lC._properties.attachedSubEmitters)
+               for (let CC = lC._properties.attachedSubEmitters.length - 1; CC >= 0; CC -= 1) lC._properties.attachedSubEmitters[CC].dispose();
+         if (DC && this.activeSubSystems)
+           for (let lC = this.activeSubSystems.length - 1; lC >= 0; lC -= 1) this.activeSubSystems[lC].dispose();
+         if (this._subEmitters && this._subEmitters.length) {
+           for (let CC = 0; CC < this._subEmitters.length; CC++)
+             for (const DC of this._subEmitters[CC]) DC.dispose();
+           this._subEmitters = [], this.subEmitters = []
+         }
+         this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
+ ... (53 more added lines; see GitHub link above)
```

#### 232. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4855-L4905` → after: `L3972-L4030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3972-L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L3972-L4030) · [Before (L4855-L4905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4855-L4905)

```diff
-         return [new sL(PX), GX]
-       },
-       bc = function(XX, RX, CX) {
-         return -1 == XX.s ? Math.max(bc(XX.l, RX, CX + 1), bc(XX.r, RX, CX + 1)) : RX[XX.s] = CX
-       },
-       Qc = function(XX) {
-         for (var RX = XX.length; RX && !XX[--RX];);
-         for (var CX = new OL(++RX), fX = 0, aX = XX[0], nX = 1, AX = function(XX) {
-             CX[fX++] = XX
-           }, oX = 1; RX >= oX; ++oX)
-           if (XX[oX] == aX && oX != RX) ++nX;
-           else {
-             if (!aX && nX > 2) {
-               for (; nX > 138; nX -= 138) AX(32754);
-               nX > 2 && (AX(nX > 10 ? nX - 11 << 5 | 28690 : nX - 3 << 5 | 12305), nX = 0)
-             } else if (nX > 3) {
- ... (35 more removed lines; see GitHub link above)
+         let KC;
+         if (CC.particleEmitterType) {
+           switch (CC.particleEmitterType.type) {
+             case "SphereParticleEmitter":
+               KC = new yC;
+               break;
+             case "SphereDirectedParticleEmitter":
+               KC = new iC;
+               break;
+             case "ConeEmitter":
+             case "ConeParticleEmitter":
+               KC = new RC;
+               break;
+             case "ConeDirectedParticleEmitter":
+               KC = new EC;
+               break;
+ ... (43 more added lines; see GitHub link above)
```

#### 233. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4923-L5061` → after: `L4033-L4036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4033-L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4033-L4036) · [Before (L4923-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4923-L5061)

```diff
-         return XX
-       }()),
-       Wc = function(XX, RX, CX) {
-         for (; CX; ++RX) XX[RX] = CX, CX >>>= 8
-       };
-     const Zc = !!CC || !!RC,
-       Jc = new WeakMap,
-       pc = "text/plain";
-     let Bc = 0,
-       Vc = !1;
-     const Mc = (XX, RX) => {
-         const [CX, fX] = XX.split("#"), [aX, nX] = CX.split("?");
-         if (!nX) return XX;
-         const AX = nX.split("&").filter((XX => XX.split("=")[0] !== RX)).join("&");
-         return `${aX}${AX?`?${AX}`:""}${fX?`#${fX}`:""}`
-       },
- ... (123 more removed lines; see GitHub link above)
+         if (CC.attractors)
+           for (const bC of CC.attractors) {
+             const CC = new HD;
+             CC.position = PC.k.FromArray(bC.position), CC.strength = bC.strength, hC.addAttractor(CC)
```

#### 234. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5063-L5072` → after: `L4038-L4048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4038-L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4038-L4048) · [Before (L5063-L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5063-L5072)

```diff
-         }
-         if (CX === WL.Base64) {
-           const XX = function(XX) {
-               return XX ? btoa(encodeURIComponent(XX).replace(/%([0-9A-F]{2})/g, ((XX, RX) => String.fromCharCode(parseInt(RX, 16))))) : XX
-             }(wi(RX)),
-             CX = (XX => "data=" + encodeURIComponent("string" == typeof XX ? XX : wi(XX)))(XX);
-           return {
-             contentType: "application/x-www-form-urlencoded",
-             body: CX,
-             estimatedSize: new Blob([CX]).size
+         return mD._Parse(CC, hC, DC, lC), CC.textureMask && (hC.textureMask = bC.f.FromArray(CC.textureMask)), CC.worldOffset && (hC.worldOffset = PC.k.FromArray(CC.worldOffset)), CC.preventAutoStart && (hC.preventAutoStart = CC.preventAutoStart), CC.metadata && (hC.metadata = CC … [truncated]
+       }
+       serialize() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const DC = {};
+         if (mD._Serialize(DC, this, CC), DC.textureMask = this.textureMask.OaC(), DC.customShader = this.customShader, DC.preventAutoStart = this.preventAutoStart, DC.worldOffset = this.worldOffset.OaC(), this.metadata && (DC.metadata = this.metadata), this.subEmitters) {
+           DC.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
+           for (const lC of this._subEmitters) {
+             const oC = [];
+             for (const DC of lC) DC.particleSystem.doNotSerialize || oC.push(DC.serialize(CC));
+             DC.subEmitters.push(oC)
```

#### 235. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5075-L5140` → after: `L4051-L4053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4051-L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4051-L4053) · [Before (L5075-L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5075-L5140)

```diff
-         const fX = wi(RX);
-         return {
-           contentType: "application/json",
-           body: fX,
-           estimatedSize: new Blob([fX]).size
-         }
-       },
-       xc = XX => {
-         const RX = () => "sendBeacon" === XX.transport ? {
-           url: Uc(XX.url, {
-             compression: WL.Base64
-           }),
-           encodedBody: Fc(ua(ua({}, XX), {}, {
-             compression: WL.Base64,
-             _encodedBody: void 0
-           }))
- ... (50 more removed lines; see GitHub link above)
+         if (this._attractors && this._attractors.length) {
+           DC.attractors = [];
+           for (const CC of this._attractors) DC.attractors.push(CC.serialize())
```

#### 236. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5142-L5163` → after: `L4055-L4063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4055-L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4055-L4063) · [Before (L5142-L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5142-L5163)

```diff
-       }(),
-       mc = /Failed to fetch|NetworkError|Load failed/i,
-       vc = XX => "TypeError" === (null == XX ? void 0 : XX.name) && mc.test((null == XX ? void 0 : XX.message) || ""),
-       Kc = XX => {
-         try {
-           const RX = function(XX) {
-             let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-             if ("string" != typeof XX || !XX) return;
-             const CX = XX.trim(),
-               fX = /^\d+\s*,/.test(CX) ? CX.slice(0, CX.indexOf(",")).trim() : CX;
-             if (/^\d+$/.test(fX)) {
-               const XX = 1e3 * Math.min(Number(fX), 300);
-               return XX > 0 ? XX : void 0
-             }
-             if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(fX)) return;
-             const aX = /^\w{3} \w{3} /.test(fX) ? fX + " GMT" : fX,
- ... (6 more removed lines; see GitHub link above)
+         return DC
+       }
+       static _Serialize(CC, DC, lC) {
+         if (CC.name = DC.name, CC.id = DC.id, CC.mc = DC.getCapacity(), CC.disposeOnStop = DC.disposeOnStop, CC.manualEmitCount = DC.manualEmitCount, DC.emitter.position) {
+           const lC = DC.emitter;
+           CC.emitterId = lC.id
+         } else {
+           const lC = DC.emitter;
+           CC.emitter = lC.OaC()
```

#### 237. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5165-L5184` → after: `L4065-L4077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4065-L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4065-L4077) · [Before (L5165-L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5165-L5184)

```diff
-       },
-       qc = XX => {
-         const RX = yc(XX);
-         if (!RX) return;
-         const CX = new CC;
-         Jc.set(CX, !0);
-         const {
-           url: fX,
-           encodedBody: aX
-         } = RX;
-         CX.open(XX.method || "GET", fX, !0);
-         const {
-           contentType: nX,
-           body: AX
-         } = null != aX ? aX : {};
-         IA(XX.headers, (function(XX, RX) {
- ... (4 more removed lines; see GitHub link above)
+         if (DC.particleEmitterType && (CC.particleEmitterType = DC.particleEmitterType.serialize()), DC.particleTexture)
+           if (lC) CC.texture = DC.particleTexture.serialize();
+           else {
+             const lC = DC.particleTexture;
+             CC.textureName = DC.particleTexture.name, CC.invertY = !!lC._invertY;
+             const oC = {};
+             for (const CC of WD) oC[CC] = lC[CC];
+             oC.samplingMode = lC.samplingMode, CC.textureSettings = oC
+           } CC.isLocal = DC.isLocal, qD.e.AppendSerializedAnimations(DC, CC), CC.beginAnimationOnStart = DC.beginAnimationOnStart, CC.beginAnimationFrom = DC.beginAnimationFrom, CC.beginAnimationTo = DC.beginAnimationTo, CC.beginAnimationLoop = DC.beginAnimationLoop, CC.startDela … [truncated]
+         const oC = DC.getColorGradients();
+         if (oC) {
+           CC.colorGradients = [];
+           for (const DC of oC) {
```

#### 238. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5186-L5187` → after: `L4079-L4080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4079-L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4079-L4080) · [Before (L5186-L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5186-L5187)

```diff
-               statusCode: CX.status,
-               text: CX.responseText
+               gradient: DC.gradient,
+               color1: DC.color1.OaC()
```

#### 239. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5189-L5192` → after: `L4082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4082) · [Before (L5189-L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5189-L5192)

```diff
-             if (200 === CX.status) try {
-               fX.json = JSON.parse(CX.responseText)
-             } catch (XX) {}
-             null === (RX = XX.callback) || void 0 === RX || RX.call(XX, fX, Kc((() => CX.getResponseHeader("Retry-After"))))
+             DC.color2 ? lC.color2 = DC.color2.OaC() : lC.color2 = DC.color1.OaC(), CC.colorGradients.push(lC)
```

#### 240. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5194-L5211` → after: `L4084-L4085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4084-L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4084-L4085) · [Before (L5194-L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5194-L5211)

```diff
-         }, CX.send(AX)
-       },
-       lc = XX => {
-         const RX = yc(XX);
-         if (!RX) return;
-         const {
-           url: CX,
-           encodedBody: fX
-         } = RX, {
-           contentType: aX,
-           body: nX,
-           estimatedSize: AX
-         } = null != fX ? fX : {}, oX = new Headers;
-         IA(XX.headers, (function(XX, RX) {
-           oX.append(RX, XX)
-         })), aX && oX.append("Content-Type", aX);
- ... (2 more removed lines; see GitHub link above)
+         }
+         const aC = DC.getRampGradients();
```

#### 241. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5213-L5224` → after: `L4087-L4093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4087-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4087-L4093) · [Before (L5213-L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5213-L5224)

```diff
-           const RX = new fC;
-           iX = {
-             signal: RX.signal,
-             timeout: setTimeout((() => {
-               LX = !0;
-               try {
-                 RX.abort(da("AbortError", "PostHog request timed out" + ((CX = XX.timeout) ? ` after ${CX}ms` : "")))
-               } catch (XX) {
-                 dX(XX)
-               }
-               var CX
-             }), XX.timeout)
+           CC.rampGradients = [];
+           for (const DC of aC) {
+             const lC = {
+               gradient: DC.gradient,
+               color: DC.color.OaC()
+             };
+             CC.rampGradients.push(lC)
```

#### 242. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5227-L5250` → after: `L4097-L4100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4097-L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4097-L4100) · [Before (L5227-L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5227-L5250)

```diff
-         let cX = !1;
-         const dX = RX => {
-           var CX;
-           cX || (cX = !0, LX && "AbortError" === (null == RX ? void 0 : RX.name) || vc(RX) ? lA.warn(RX) : lA.error(RX), null === (CX = XX.callback) || void 0 === CX || CX.call(XX, {
-             statusCode: 0,
-             error: RX
-           }))
-         };
-         let hX = 0;
-         const PX = () => {
-           Bc -= hX, hX = 0, iX && clearTimeout(iX.timeout)
-         };
-         try {
-           const RX = ua({
-               method: (null == XX ? void 0 : XX.method) || "GET",
-               headers: oX,
- ... (8 more removed lines; see GitHub link above)
+         const PC = DC.getColorRemapGradients();
+         if (PC) {
+           CC.colorRemapGradients = [];
+           for (const DC of PC) {
```

#### 243. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5252-L5253` → after: `L4102-L4103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4102-L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4102-L4103) · [Before (L5252-L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5252-L5253)

```diff
-               statusCode: RX.status,
-               text: CX
+               gradient: DC.gradient,
+               factor1: DC.factor1
```

#### 244. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5255-L5294` → after: `L4105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4105) · [Before (L5255-L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5255-L5294)

```diff
-             if (200 === RX.status) try {
-               aX.json = JSON.parse(CX)
-             } catch (XX) {
-               lA.error(XX)
-             }
-             cX = !0, PX(), null === (fX = XX.callback) || void 0 === fX || fX.call(XX, aX, Kc((() => RX.headers.get("Retry-After"))))
-           })))).catch((XX => {
-             PX(), dX(XX)
-           })).finally(PX)
-         } catch (XX) {
-           PX(), dX(XX)
-         }
-       },
-       Yc = XX => {
-         try {
-           var RX;
- ... (24 more removed lines; see GitHub link above)
+             void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.colorRemapGradients.push(lC)
```

#### 245. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5302-L5375` → after: `L4108-L4116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4108-L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4108-L4116) · [Before (L5302-L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5302-L5375)

```diff
-       },
-       Dc = (XX, RX, CX, fX) => {
-         const aX = "query" === fX ? "POST" === RX ? "sent_at" : "_" : void 0;
-         return Uc(CX === WL.GZipJS ? Mc(XX, "compression") : XX, ua(ua({}, aX ? {
-           [aX]: Date.now().toString()
-         } : {}), CX === WL.GZipJS ? {} : {
-           compression: CX
-         }))
-       },
-       Ic = (() => {
-         const XX = [];
-         return RC && XX.push({
-           transport: "fetch",
-           method: lc
-         }), CC && XX.push({
-           transport: "XHR",
- ... (58 more removed lines; see GitHub link above)
+         const AC = DC.getAlphaRemapGradients();
+         if (AC) {
+           CC.alphaRemapGradients = [];
+           for (const DC of AC) {
+             const lC = {
+               gradient: DC.gradient,
+               factor1: DC.factor1
+             };
+             void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.alphaRemapGradients.push(lC)
```

#### 246. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5466-L5473` → after: `L4119-L4127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4119-L4127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4119-L4127) · [Before (L5466-L5473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5466-L5473)

```diff
-         resume() {
-           if (!zC(gR) && "onLine" in gR.navigator) {
-             if (this._areWeOnline = gR.navigator.onLine, this._onlineListener) return;
-             this._onlineListener = () => {
-               this._areWeOnline = !0, this._flush()
-             }, this._offlineListener = () => {
-               this._areWeOnline = !1
-             }, rA(gR, "online", this._onlineListener), rA(gR, "offline", this._offlineListener)
+         const KC = DC.getSizeGradients();
+         if (KC) {
+           CC.sizeGradients = [];
+           for (const DC of KC) {
+             const lC = {
+               gradient: DC.gradient,
+               factor1: DC.factor1
+             };
+             void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.sizeGradients.push(lC)
```

#### 247. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5476-L5543` → after: `L4130-L4138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4130-L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4130-L4138) · [Before (L5476-L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5476-L5543)

```diff
-         get length() {
-           return this._queue.length
-         }
-         retriableRequest(XX, RX) {
-           let {
-             retriesPerformedSoFar: CX
-           } = XX, fX = Vn(XX, Oc);
-           VC(CX) && (fX.url = Uc(fX.url, {
-             retry_count: CX
-           })), Hc(this._instance, RX ? ua(ua({}, fX), {}, {
-             transport: RX
-           }) : fX, ((XX, RX) => {
-             var aX;
-             if (200 !== XX.statusCode && (400 > XX.statusCode || XX.statusCode >= 500)) {
-               if ((0 === XX.statusCode ? 3 : 10) > (null != CX ? CX : 0)) return void this._enqueue(ua({
-                 retriesPerformedSoFar: CX
- ... (52 more removed lines; see GitHub link above)
+         const LC = DC.getAngularSpeedGradients();
+         if (LC) {
+           CC.angularSpeedGradients = [];
+           for (const DC of LC) {
+             const lC = {
+               gradient: DC.gradient,
+               factor1: DC.factor1
+             };
+             void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.angularSpeedGradients.push(lC)
```

#### 248. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5547-L5558` → after: `L4141-L4149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4141-L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4141-L4149) · [Before (L5547-L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5547-L5558)

```diff
-       },
-       Ec = class {
-         constructor(XX) {
-           this._instance = XX, this._updateScrollData = () => {
-             var XX, RX, CX, fX;
-             this._context || (this._context = {});
-             const aX = this.scrollElement(),
-               nX = this.scrollY(),
-               AX = aX ? Math.max(0, aX.scrollHeight - aX.clientHeight) : 0,
-               oX = nX + ((null == aX ? void 0 : aX.clientHeight) || 0),
-               iX = (null == aX ? void 0 : aX.scrollHeight) || 0;
-             this._context.lastScrollY = Math.ceil(nX), this._context.maxScrollY = Math.max(nX, null !== (XX = this._context.maxScrollY) && void 0 !== XX ? XX : 0), this._context.maxScrollHeight = Math.max(AX, null !== (RX = this._context.maxScrollHeight) && void 0 !== RX ? RX : 0 … [truncated]
+         const vC = DC.getVelocityGradients();
+         if (vC) {
+           CC.velocityGradients = [];
+           for (const DC of vC) {
+             const lC = {
+               gradient: DC.gradient,
+               factor1: DC.factor1
+             };
+             void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.velocityGradients.push(lC)
```

#### 249. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5561-L5587` → after: `L4152-L4160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4152-L4160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4152-L4160) · [Before (L5561-L5587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5561-L5587)

```diff
-         get _scrollRoot() {
-           return this._instance.config.scroll_root_selector
-         }
-         getContext() {
-           return this._context
-         }
-         resetContext() {
-           const XX = this._context;
-           return this._context = void 0, setTimeout(this._updateScrollData, 0), XX
-         }
-         startMeasuringScrollPosition() {
-           rA(gR, "scroll", this._updateScrollData, {
-             capture: !0
-           }), rA(gR, "scrollend", this._updateScrollData, {
-             capture: !0
-           }), rA(gR, "resize", this._updateScrollData)
- ... (11 more removed lines; see GitHub link above)
+         const bC = DC.getDragGradients();
+         if (bC) {
+           CC.dragGradients = [];
+           for (const DC of bC) {
+             const lC = {
+               gradient: DC.gradient,
+               factor1: DC.factor1
+             };
+             void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.dragGradients.push(lC)
```

#### 250. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5590-L5595` → after: `L4163-L4171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4163-L4171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4163-L4171) · [Before (L5590-L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5590-L5595)

```diff
-         _scrollPosition(XX) {
-           var RX, CX;
-           const fX = "y" === XX ? "scrollTop" : "scrollLeft";
-           if (this._scrollRoot) {
-             const XX = this.scrollElement();
-             return XX && XX[fX] || 0
+         const cC = DC.getEmitRateGradients();
+         if (cC) {
+           CC.emitRateGradients = [];
+           for (const DC of cC) {
+             const lC = {
+               gradient: DC.gradient,
+               factor1: DC.factor1
+             };
+             void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.emitRateGradients.push(lC)
```

#### 251. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5605-L5611` → after: `L4174-L4177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4174-L4177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4174-L4177) · [Before (L5605-L5611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5605-L5611)

```diff
-       };
-     const tc = XX => iL(null == XX ? void 0 : XX.config.mask_personal_data_properties, null == XX ? void 0 : XX.config.custom_personal_data_properties, null == XX ? void 0 : XX.config.disable_capture_url_hashes);
-     var rc = class {
-         constructor(XX, RX, CX, fX) {
-           this._onSessionIdCallback = XX => {
-             const RX = this._getStored();
-             if (RX && RX.sessionId === XX) return;
+         const hC = DC.getStartSizeGradients();
+         if (hC) {
+           CC.startSizeGradients = [];
+           for (const DC of hC) {
```

#### 252. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5613-L5614` → after: `L4179-L4180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4179-L4180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4179-L4180) · [Before (L5613-L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5613-L5614)

```diff
-               sessionId: XX,
-               props: this._sessionSourceParamGenerator(this._instance)
+               gradient: DC.gradient,
+               factor1: DC.factor1
```

#### 253. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5616-L5647` → after: `L4182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4182) · [Before (L5616-L5647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5616-L5647)

```diff
-             this._persistence.register({
-               [TR]: CX
-             })
-           }, this._instance = XX, this._sessionIdManager = RX, this._persistence = CX, this._sessionSourceParamGenerator = fX || tc, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
-         }
-         _getStored() {
-           return this._persistence.props[TR]
-         }
-         getSetOnceProps() {
-           var XX;
-           const RX = null === (XX = this._getStored()) || void 0 === XX ? void 0 : XX.props;
-           return RX ? "r" in RX ? LL(RX, this._instance.config.disable_capture_url_hashes) : {
-             $referring_domain: RX.referringDomain,
-             $pathname: RX.initialPathName,
-             utm_source: RX.utm_source,
-             utm_campaign: RX.utm_campaign,
- ... (16 more removed lines; see GitHub link above)
+             void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.startSizeGradients.push(lC)
```

#### 254. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5650-L5683` → after: `L4185-L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4185-L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4185-L4194) · [Before (L5650-L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5650-L5683)

```diff
-         emit(XX, RX) {
-           for (const CX of this._events[XX] || []) CX(RX);
-           for (const CX of this._events["*"] || []) CX(XX, RX)
-         }
-         constructor() {
-           this._events = {}
-         }
-       };
-     const Rd = YA("[SessionId]"),
-       Cd = 864e5;
-     var fd = class {
-       on(XX, RX) {
-         return this._eventEmitter.on(XX, RX)
-       }
-       constructor(XX, RX, CX) {
-         var fX;
- ... (18 more removed lines; see GitHub link above)
+         const kC = DC.getLifeTimeGradients();
+         if (kC) {
+           CC.lifeTimeGradients = [];
+           for (const DC of kC) {
+             const lC = {
+               gradient: DC.gradient,
+               factor1: DC.factor1
+             };
+             void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.lifeTimeGradients.push(lC)
+           }
```

#### 255. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5685-L5750` → after: `L4196-L4204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4196-L4204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4196-L4204) · [Before (L5685-L5750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5685-L5750)

```diff
-       }
-       _canUseSessionStorage() {
-         return "memory" !== this._config.persistence && !this._persistence._disabled && Vo._is_supported()
-       }
-       _setWindowId(XX) {
-         XX !== this._windowId && (this._windowId = XX, this._canUseSessionStorage() && Vo._set(this._window_id_storage_key, XX))
-       }
-       _getWindowId() {
-         return this._windowId ? this._windowId : this._canUseSessionStorage() ? Vo._parse(this._window_id_storage_key) : null
-       }
-       _isActivityChangeBelowGranularity(XX) {
-         const RX = this._lastPersistedActivityTimestamp;
-         return !JC(RX) && !JC(XX) && 5e3 > Math.abs(XX - RX)
-       }
-       _setSessionId(XX, RX, CX) {
-         const fX = RX !== this._sessionActivityTimestamp,
- ... (50 more removed lines; see GitHub link above)
+         const QC = DC.getLimitVelocityGradients();
+         if (QC) {
+           CC.limitVelocityGradients = [];
+           for (const DC of QC) {
+             const lC = {
+               gradient: DC.gradient,
+               factor1: DC.factor1
+             };
+             void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.limitVelocityGradients.push(lC)
```

#### 256. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5752-L5780` → after: `L4206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4206) · [Before (L5752-L5780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5752-L5780)

```diff
-         }(XX);
-         return !zC(CX) && (RX ? this._pendingBootstrapSession = {
-           sessionId: XX,
-           sessionStartTimestamp: CX
-         } : this._setSessionId(XX, (new Date).getTime(), CX), !0)
-       }
-       destroy() {
-         this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && gR && (gR.removeEventListener(IR, this._beforeUnloadListener, {
-           capture: !1
-         }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
-       }
-       _listenToReloadWindow() {
-         this._beforeUnloadListener = () => {
-           this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Vo._remove(this._primary_window_exists_storage_key)
-         }, rA(gR, IR, this._beforeUnloadListener, {
-           capture: !1
- ... (13 more removed lines; see GitHub link above)
+           CC.limitVelocityDamping = DC.limitVelocityDamping
```

#### 257. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5782-L5815` → after: `L4208-L4211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4208-L4211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4208-L4211) · [Before (L5782-L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5782-L5815)

```diff
-         let [, oX, iX] = this._getSessionId();
-         const LX = !zC(aX) && oX !== aX,
-           cX = this._freshestActivityTimestamp();
-         let dX = this._getWindowId();
-         const hX = this._pendingBootstrapSession,
-           PX = !!hX && (hX.sessionStartTimestamp > fX + 6e4 || fX - hX.sessionStartTimestamp > Cd),
-           GX = hX ? PX : VC(iX) && Math.abs(fX - iX) > Cd;
-         let NX = !1,
-           eX = LX,
-           bX = !oX || !!hX;
-         const QX = oX;
-         let TX = !bX && !XX && this._sessionHasBeenIdleTooLong(fX, cX);
-         if (TX && (TX = this._isSessionIdleAfterCrossTabRefresh(fX), TX || Rd.info("cross-tab refresh kept the session alive", {
-             sessionId: oX
-           }), [, oX, iX] = this._getSessionId(), TX || (bX = !oX || !!hX)), bX || TX || GX) {
-           eX = !1;
- ... (18 more removed lines; see GitHub link above)
+         DC.noiseTexture && (CC.noiseTexture = DC.noiseTexture.serialize())
+       }
+       clone(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
```

#### 258. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5817-L5820` → after: `L4213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4213) · [Before (L5817-L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5817-L5820)

```diff
-           noSessionId: bX,
-           activityTimeout: TX,
-           sessionPastMaximumLength: GX,
-           crossTabAdoption: eX
+           ...this._customWrappers
```

#### 259. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5822-L5839` → after: `L4215-L4255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4215-L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4215-L4255) · [Before (L5822-L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5822-L5839)

```diff
-         return NX && this._sessionIdChangedHandlers.forEach((XX => XX(oX, dX, SX))), {
-           sessionId: oX,
-           windowId: dX,
-           sessionStartTimestamp: jX,
-           changeReason: NX ? SX : void 0,
-           lastActivityTimestamp: cX
-         }
-       }
-       _resetIdleTimer() {
-         this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
-           if (!this._destroyed)
-             if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
-               const XX = this._sessionId;
-               this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
-                 idleSessionId: XX
-               })
- ... (2 more removed lines; see GitHub link above)
+         let aC = null;
+         const PC = this._engine;
+         if ((0, eC.e)(PC.createEffectForParticles) && null != this.customShader) {
+           aC = this.customShader;
+           const CC = aC.shaderOptions.defines.length > 0 ? aC.shaderOptions.defines.join("\n") : "",
+             DC = PC.createEffectForParticles(aC.shaderPath.fragmentElement, aC.shaderOptions.uniforms, aC.shaderOptions.samplers, CC);
+           oC[0] ? oC[0].effect = DC : this.setCustomEffect(DC, 0)
+         }
+         const AC = this.serialize(lC),
+           KC = !1 === lC && this.particleTexture ? this.particleTexture.clone() : null;
+         KC && (AC.textureName = void 0);
+         const LC = mD.Parse(AC, this._scene || this._engine, this._rootUrl);
+         return LC.name = CC, LC.customShader = aC, LC._customWrappers = oC, KC && (LC.particleTexture = KC), void 0 === DC && (DC = this.emitter), this.noiseTexture && (LC.noiseTexture = this.noiseTexture.clone()), LC.emitter = DC, this.preventAutoStart || LC.start(), LC
+       }
+     }
+     mD.BILLBOARDMODE_Y = 2, mD.BILLBOARDMODE_ALL = 7, mD.BILLBOARDMODE_STRETCHED = 8, mD.BILLBOARDMODE_STRETCHED_LOCAL = 9;
+ ... (25 more added lines; see GitHub link above)
```

#### 260. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5871-L5872` → after: `L4260-L4267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4260-L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4260-L4267) · [Before (L5871-L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5871-L5872)

```diff
-       var RX;
-       return !!(null === (RX = XX.conditions) || void 0 === RX || null === (RX = RX.events) || void 0 === RX || null === (RX = RX.values) || void 0 === RX ? void 0 : RX.length)
+       switch (CC) {
+         case vC.b.TEXTURETYPE_HALF_FLOAT:
+           return 65504;
+         case vC.b.TEXTURETYPE_FLOAT:
+           return 3e38;
+         default:
+           return 1
+       }
```

#### 261. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5874-L5886` → after: `L4269-L4304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4269-L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4269-L4304) · [Before (L5874-L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5874-L5886)

```diff
-     const cd = (XX, RX) => {
-         if (!(XX => {
-             try {
-               new RegExp(XX)
-             } catch (XX) {
-               return !1
-             }
-             return !0
-           })(RX)) return !1;
-         try {
-           return new RegExp(RX).test(XX)
-         } catch (XX) {
-           return !1
+     let RC = (() => {
+       var CC;
+       let DC, KC, vC, hC, RC, EC, xC, nC, wC, uC, jC, SC, BC, sC, ZC, UC = LC.b,
+         TC = [],
+         dC = [],
+         MC = [],
+         IC = [],
+         eC = [],
+         qC = [],
+         tC = [],
+         FC = [],
+         JC = [],
+         OC = [],
+         VC = [],
+         HC = [],
+         WC = [],
+ ... (20 more added lines; see GitHub link above)
```

#### 262. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5888-L5964` → after: `L4306-L4307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4306-L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4306-L4307) · [Before (L5888-L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5888-L5964)

```diff
-       },
-       dd = XX => XX.toLowerCase(),
-       hd = {
-         exact: (XX, RX) => RX.some((RX => XX.some((XX => RX === XX)))),
-         is_not: (XX, RX) => RX.every((RX => XX.every((XX => RX !== XX)))),
-         regex: (XX, RX) => RX.some((RX => XX.some((XX => cd(RX, XX))))),
-         not_regex: (XX, RX) => RX.every((RX => XX.every((XX => !cd(RX, XX))))),
-         icontains: (XX, RX) => RX.map(dd).some((RX => XX.map(dd).some((XX => RX.includes(XX))))),
-         not_icontains: (XX, RX) => RX.map(dd).every((RX => XX.map(dd).every((XX => !RX.includes(XX))))),
-         gt: (XX, RX) => RX.some((RX => {
-           const CX = parseFloat(RX);
-           return !isNaN(CX) && XX.some((XX => CX > parseFloat(XX)))
-         })),
-         lt: (XX, RX) => RX.some((RX => {
-           const CX = parseFloat(RX);
-           return !isNaN(CX) && XX.some((XX => CX < parseFloat(XX)))
- ... (61 more removed lines; see GitHub link above)
+         needAlphaBlending() {
+           return this.alpha < 1
```

#### 263. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5966-L5976` → after: `L4309-L4310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4309-L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4309-L4310) · [Before (L5966-L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5966-L5976)

```diff
-         if (aX && "api" === XX && Qd.some((XX => 0 === RX.indexOf(XX)))) {
-           const XX = this._urlKey(fX);
-           if (XX) {
-             const RX = this.apiHost;
-             let CX = this._ingestionEndpoints;
-             (null == CX ? void 0 : CX.apiHost) === RX && CX.rewriteRequestPath === aX || (CX = {
-               apiHost: RX,
-               rewriteRequestPath: aX,
-               urls: new Set
-             }, this._ingestionEndpoints = CX), CX.urls.add(XX)
-           }
+         needAlphaTesting() {
+           return !1
```

#### 264. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5978-L5991` → after: `L4312-L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4312-L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4312-L4313) · [Before (L5978-L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5978-L5991)

```diff
-         return fX
-       }
-       isIngestionEndpoint(XX) {
-         const RX = this._ingestionEndpoints,
-           CX = this._urlKey(XX);
-         return (null == RX ? void 0 : RX.apiHost) === this.apiHost && RX.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!CX && RX.urls.has(CX)
-       }
-       endpointFor(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-         if (RX && (RX = "/" === RX[0] ? RX : `/${RX}`), "ui" === XX) return this._prepareEndpoint(XX, RX, this.uiHost + RX);
-         if ("flags" === XX) return this._prepareEndpoint(XX, RX, this.flagsApiHost + RX);
-         if ("assets" === XX) {
-           const CX = this._staticAssetHostOverride(RX);
-           if (CX) return this._prepareEndpoint(XX, RX, `${CX}${RX}`)
+         getAlphaTestTexture() {
+           return null
```

#### 265. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L5993-L6365` → after: `L4315-L4349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4315-L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4315-L4349) · [Before (L5993-L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L5993-L6365)

```diff
-         if (this.region === Nd) return this._prepareEndpoint(XX, RX, this.apiHost + RX);
-         const CX = ed + RX;
-         switch (XX) {
-           case "assets":
-             return this._prepareEndpoint(XX, RX, `https://${this.region}-assets.${CX}`);
-           case "api":
-             return this._prepareEndpoint(XX, RX, `https://${this.region}.${CX}`)
-         }
-       }
-     };
-     const ud = YA("[Surveys]"),
-       jd = XX => {
-         try {
-           const RX = (XX => ((XX, RX) => `seenSurvey_${function(XX){return XX.current_iteration&&XX.current_iteration>0?`${XX.id}_${XX.current_iteration}`:XX.id}(RX)}`)(0, XX))(XX);
-           if (localStorage.getItem(RX)) return;
-           localStorage.setItem(RX, "true")
- ... (357 more removed lines; see GitHub link above)
+         isReadyForSubMesh(DC, lC) {
+           const oC = lC._drawWrapper;
+           if (this.isFrozen && oC.effect && oC._wasPreviouslyReady) return !0;
+           lC.materialDefines || (lC.materialDefines = new iC);
+           const aC = lC.materialDefines,
+             PC = this.YV();
+           if (this._isReadyForSubMesh(lC)) return !0;
+           if ((0, yC.gb)(DC, PC, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, aC, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, yC.W)(DC, aC, !0, !1), aC.IMAGEPROCESSINGPOSTPROCESS !== PC.imageProcessingConfiguration.applyByPostProcess && aC.mar … [truncated]
+             aC.markAsProcessed(), PC.resetCachedMaterial();
+             const DC = new QC.b;
+             aC.FOG && DC.addFallback(1, "FOG"), aC.IMAGEPROCESSINGPOSTPROCESS = PC.imageProcessingConfiguration.applyByPostProcess, aC.DITHER = this.dithering, aC.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
+             const oC = [bC.d.PositionKind];
+             aC.VERTEXCOLOR && oC.push(bC.d.ColorKind);
+             const AC = "sky",
+               KC = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue … [truncated]
+             (0, rC.b)(KC);
+ ... (19 more added lines; see GitHub link above)
```

#### 266. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6367-L6417` → after: `L4351-L4400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4351-L4400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4351-L4400) · [Before (L6367-L6417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L6367-L6417)

```diff
-           const RX = this._extensions.indexOf(XX); - 1 !== RX && this._extensions.splice(RX, 1)
-         }
-         _replaceExtension(XX, RX) {
-           var CX;
-           return this._removeExtension(XX), this._extensions.push(RX), null === (CX = RX.initialize) || void 0 === CX || CX.call(RX), RX
-         }
-         _inCookielessMode() {
-           return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
-         }
-         _warnIfVolatileIdentityWithoutStableId() {
-           if (this._hasWarnedAboutVolatileIdentity) return;
-           if (this.config.reuseAnonymousId) return;
-           if (this.config.segment) return;
-           if (this._inCookielessMode()) return;
-           const XX = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
-           if (!XX && !this.config.disable_persistence) return;
- ... (35 more removed lines; see GitHub link above)
+           const PC = lC.effect;
+           if (!PC) return;
+           this._activeEffect = PC, this.bindOnlyWorldMatrix(CC), this._activeEffect.setMatrix("viewProjection", oC.getTransformMatrix()), this._mustRebind(oC, PC, lC) && ((0, rC.c)(PC, this, oC), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._ … [truncated]
+           const KC = oC.activeCamera;
+           if (KC) {
+             const CC = KC.getWorldMatrix();
+             this._cameraPosition.x = CC.m[12], this._cameraPosition.y = CC.m[13], this._cameraPosition.z = CC.m[14], this._activeEffect.setVector3("cameraPosition", AC.TmpVectors.tQ[0].mF(this._cameraPosition).fKC(oC.floatingOriginOffset))
+           }
+           if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbi … [truncated]
+             const CC = oC.eQ()._currentRenderTarget;
+             this._activeEffect.setFloat("maxColorValue", XC(CC?.texture?.type))
+           }
+           if (!this.useSunPosition) {
+             const CC = Math.PI * (this.inclination - .5),
+               DC = 2 * Math.PI * (this.azimuth - .5);
+             this.sunPosition.x = this.distance * Math.cos(DC) * Math.cos(CC), this.sunPosition.y = this.distance * Math.sin(-CC), this.sunPosition.z = this.distance * Math.sin(DC) * Math.cos(CC), AC.Quaternion.FromUnitVectorsToRef(AC.tQ.UpReadOnly, this.up, this._skyOrientation), … [truncated]
+ ... (34 more added lines; see GitHub link above)
```

#### 267. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6419-L6432` → after: `L4402-L4413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4402-L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4402-L4413) · [Before (L6419-L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L6419-L6432)

```diff
-           }(this, XX), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager … [truncated]
-           const CX = null !== (RX = XX.__defaultExtensionClasses) && void 0 !== RX ? RX : {};
-           this.featureFlags = CX.featureFlags && new CX.featureFlags(this), this.toolbar = CX.toolbar && new CX.toolbar(this), this.surveys = CX.surveys && new CX.surveys(this), this.conversations = CX.conversations && new CX.conversations(this), this.logs = CX.logs && new CX.log … [truncated]
-             set: (XX, RX, CX) => {
-               const fX = WC(XX) ? {
-                 [XX]: RX
-               } : XX;
-               this.setPersonProperties(fX), null == CX || CX({})
-             },
-             set_once: (XX, RX, CX) => {
-               const fX = WC(XX) ? {
-                 [XX]: RX
-               } : XX;
-               this.setPersonProperties(void 0, fX), null == CX || CX({})
+           },
+           metadata: lC
+         }, TC, dC), (0, oC.g)(null, null, KC, {
+           kind: "field",
+           name: "turbidity",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "turbidity" in CC,
+             get: CC => CC.turbidity,
+             set: (CC, DC) => {
+               CC.turbidity = DC
```

#### 268. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6434-L6503` → after: `L4415-L4426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4415-L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4415-L4426) · [Before (L6434-L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L6434-L6503)

```diff
-           }, this.on("eventCaptured", (XX => lA.info(`send "${null==XX?void 0:XX.event}"`, XX)))
-         }
-         init(RX, CX, fX) {
-           if (fX && fX !== Od) {
-             var aX;
-             const nX = null !== (aX = xd[fX]) && void 0 !== aX ? aX : new XX;
-             return nX._init(RX, CX, fX), xd[fX] = nX, xd[Od][fX] = nX, nX
-           }
-           return this._init(RX, CX, fX)
-         }
-         _init(XX) {
-           let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-             CX = arguments.length > 2 ? arguments[2] : void 0;
-           var fX, aX, AX;
-           const oX = WC(XX) ? XX.trim() : "";
-           if (!oX) return lA.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
- ... (54 more removed lines; see GitHub link above)
+           },
+           metadata: lC
+         }, MC, IC), (0, oC.g)(null, null, vC, {
+           kind: "field",
+           name: "rayleigh",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "rayleigh" in CC,
+             get: CC => CC.rayleigh,
+             set: (CC, DC) => {
+               CC.rayleigh = DC
```

#### 269. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6505-L6546` → after: `L4428-L4439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4428-L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4428-L4439) · [Before (L6505-L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L6505-L6546)

```diff
-           }
-           if (eX) this.register_once({
-             distinct_id: ZR,
-             $device_id: null
-           }, "");
-           else if (!this.get_distinct_id()) {
-             const XX = this.config.get_device_id(oo());
-             this.register_once({
-               distinct_id: XX,
-               $device_id: XX
-             }, ""), this.persistence.set_property(QR, lR)
-           }
-           return rA(gR, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
-             passive: !1
-           }), rA(gR, "pageshow", (() => {
-             var XX;
- ... (26 more removed lines; see GitHub link above)
+           },
+           metadata: lC
+         }, eC, qC), (0, oC.g)(null, null, hC, {
+           kind: "field",
+           name: "mieCoefficient",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "mieCoefficient" in CC,
+             get: CC => CC.mieCoefficient,
+             set: (CC, DC) => {
+               CC.mieCoefficient = DC
```

#### 270. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6548-L6601` → after: `L4441-L4452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4441-L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4441-L4452) · [Before (L6548-L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L6548-L6601)

```diff
-           }))) : this._extensions.push(XX)
-         }
-         _enrollFeatureFlags() {
-           var RX, CX, fX, aX = this;
-           const nX = null !== (RX = null === (CX = this.config.__extensionClasses) || void 0 === CX ? void 0 : CX.featureFlags) && void 0 !== RX ? RX : null === (fX = XX.__defaultExtensionClasses) || void 0 === fX ? void 0 : fX.featureFlags;
-           var AX, oX, iX;
-           if (nX)
-             if (this.featureFlags && this.featureFlags instanceof nX || (null === (AX = this._featureFlagsReloadingUnsubscribe) || void 0 === AX || AX.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new nX(this)), uC(this.featureFlags.onReloading) … [truncated]
-               if (!this._featureFlagsReloadingUnsubscribe) {
-                 this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
-                   this._internalEventEmitter.emit("featureFlagsReloading", !0)
-                 }));
-                 const XX = this.featureFlags;
-                 DC((function*() {
-                   try {
-                     yield XX.setup(aX._getBrowserClientAdapter())
- ... (38 more removed lines; see GitHub link above)
+           },
+           metadata: lC
+         }, tC, FC), (0, oC.g)(null, null, RC, {
+           kind: "field",
+           name: "mieDirectionalG",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "mieDirectionalG" in CC,
+             get: CC => CC.mieDirectionalG,
+             set: (CC, DC) => {
+               CC.mieDirectionalG = DC
```

#### 271. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6603-L6614` → after: `L4454-L4465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4454-L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4454-L4465) · [Before (L6603-L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L6603-L6614)

```diff
-           })), this._processInitTaskQueue(aX, CX)
-         }
-         _processInitTaskQueue(XX, RX) {
-           for (; XX.length > 0;) {
-             if (this.config.__preview_deferred_init_extensions && performance.now() - RX >= 30 && XX.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
-               this._extensionInitTimeout = void 0, this._processInitTaskQueue(XX, RX)
-             }), 0));
-             const CX = XX.shift();
-             if (CX) try {
-               CX()
-             } catch (XX) {
-               lA.error("Error initializing extension:", XX)
+           },
+           metadata: lC
+         }, JC, OC), (0, oC.g)(null, null, EC, {
+           kind: "field",
+           name: "distance",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "distance" in CC,
+             get: CC => CC.distance,
+             set: (CC, DC) => {
+               CC.distance = DC
```

#### 272. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6616-L6733` → after: `L4467-L4478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4467-L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4467-L4478) · [Before (L6616-L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L6616-L6733)

```diff
-           }
-           const CX = Math.round(performance.now() - RX);
-           this.register_for_session({
-             [pR]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
-             [BR]: CX
-           }), this.config.__preview_deferred_init_extensions && lA.info(`PostHog extensions initialized (${CX}ms)`)
-         }
-         _onRemoteConfig(XX) {
-           if (!rR || !rR.body) return lA.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
-             this._onRemoteConfig(XX)
-           }), 500);
-           if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = XX), this._lastRemoteConfig = XX, this.compression = void 0, XX.ok) {
-             var RX;
-             const CX = XX.config;
-             CX.supportedCompression && !this.config.disable_compression && (this.compression = hC(CX.supportedCompression, WL.GZipJS) ? WL.GZipJS : hC(CX.supportedCompression, WL.Base64) ? WL.Base64 : void 0), (null === (RX = CX.analytics) || void 0 === RX ? void 0 : RX.endpoint) … [truncated]
-           }
- ... (102 more removed lines; see GitHub link above)
+           },
+           metadata: lC
+         }, VC, HC), (0, oC.g)(null, null, xC, {
+           kind: "field",
+           name: "inclination",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "inclination" in CC,
+             get: CC => CC.inclination,
+             set: (CC, DC) => {
+               CC.inclination = DC
```

#### 273. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6735-L6754` → after: `L4480-L4491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4480-L4491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4480-L4491) · [Before (L6735-L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L6735-L6754)

```diff
-           }
-         }
-         get _facebookBrowserIdChannel() {
-           return {
-             property: MX,
-             persistenceKey: UX,
-             cookieName: "_fbp",
-             pattern: Hd,
-             register: (XX, RX) => {
-               var CX;
-               return null === (CX = this.persistence) || void 0 === CX ? void 0 : CX.register({
-                 [UX]: {
-                   value: XX,
-                   delivered: RX
-                 }
-               })
- ... (4 more removed lines; see GitHub link above)
+           },
+           metadata: lC
+         }, WC, mC), (0, oC.g)(null, null, nC, {
+           kind: "field",
+           name: "azimuth",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "azimuth" in CC,
+             get: CC => CC.azimuth,
+             set: (CC, DC) => {
+               CC.azimuth = DC
```

#### 274. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6756-L6874` → after: `L4493-L4504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4493-L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4493-L4504) · [Before (L6756-L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L6756-L6874)

```diff
-           }
-         }
-         _getPersistedMetaIdentifier(XX) {
-           var RX;
-           const CX = null === (RX = this.persistence) || void 0 === RX ? void 0 : RX.get_property(XX.persistenceKey);
-           return WC(CX) && XX.pattern.test(CX) ? {
-             value: CX,
-             delivered: !1
-           } : jC(CX) && WC(CX.value) && XX.pattern.test(CX.value) ? {
-             value: CX.value,
-             delivered: !0 === CX.delivered
-           } : void 0
-         }
-         _storeMetaIdentifier(XX, RX, CX) {
-           return RX === (null == CX ? void 0 : CX.value) ? {
-             value: RX,
- ... (103 more removed lines; see GitHub link above)
+           },
+           metadata: lC
+         }, fC, GC), (0, oC.g)(null, null, wC, {
+           kind: "field",
+           name: "sunPosition",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "sunPosition" in CC,
+             get: CC => CC.sunPosition,
+             set: (CC, DC) => {
+               CC.sunPosition = DC
```

#### 275. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6876-L7084` → after: `L4506-L4517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4506-L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4506-L4517) · [Before (L6876-L7084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L6876-L7084)

```diff
-             of TX) UX && !0 === dX.properties.$process_person_profile && UX.pending && !MX && !hX && (dX.$set = ua({
-             [BX.property]: UX.value
-           }, dX.$set));
-           const uX = null == CX ? void 0 : CX.$unset;
-           uX && (dX.$unset = uX);
-           const jX = hX ? void 0 : this._calculate_set_once_properties(null == CX ? void 0 : CX.$set_once, XX !== OR, XX === sR);
-           if (jX && (dX.$set_once = jX), (null == CX ? void 0 : CX._noTruncate) || (SX = this.config.properties_string_max_length, dX = function(XX, RX) {
-               const CX = new Set;
-               return function XX(fX, aX) {
-                 if (fX !== Object(fX)) return RX ? RX(fX) : fX;
-                 if (CX.has(fX)) return;
-                 let nX;
-                 if (CX.add(fX), TC(fX)) nX = [], DA(fX, (RX => {
-                   nX.push(XX(RX))
-                 }));
-                 else {
- ... (193 more removed lines; see GitHub link above)
+           },
+           metadata: lC
+         }, gC, zC), (0, oC.g)(null, null, uC, {
+           kind: "field",
+           name: "useSunPosition",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "useSunPosition" in CC,
+             get: CC => CC.useSunPosition,
+             set: (CC, DC) => {
+               CC.useSunPosition = DC
```

#### 276. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L7086-L7108` → after: `L4519-L4530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4519-L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4519-L4530) · [Before (L7086-L7108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L7086-L7108)

```diff
-             oX.$sdk_debug_retry_queue_size = null === (LX = this._retryQueue) || void 0 === LX ? void 0 : LX.length
-           } catch (XX) {
-             oX.$sdk_debug_error_capturing_properties = String(XX)
-           }
-           let cX;
-           if (this.requestRouter.region === Nd && (oX.$lib_custom_api_host = this.config.api_host), cX = "$pageview" !== XX || nX ? "$pageleave" !== XX || nX ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(CX) : this.pageViewManager.doPageView(CX, fX), oX = wA … [truncated]
-             const XX = CX.getTime() - AX;
-             oX.$duration = parseFloat((XX / 1e3).toFixed(3))
-           }
-           nC && this.config.opt_out_useragent_filter && (oX.$browser_type = this._is_bot() ? "bot" : "browser");
-           const dX = this.persistence.properties(),
-             hX = this.sessionPersistence.properties(),
-             PX = oX.$groups,
-             GX = dX.$groups;
-           jC(PX) && !SC(PX) && (oX.$groups = ua(ua({}, jC(GX) ? GX : {}), PX)), IA(["$referrer", "$referring_domain"], (XX => {
-             XX in dX && delete hX[XX]
- ... (7 more removed lines; see GitHub link above)
+           },
+           metadata: lC
+         }, YC, NC), (0, oC.g)(null, null, jC, {
+           kind: "field",
+           name: "cameraOffset",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "cameraOffset" in CC,
+             get: CC => CC.cameraOffset,
+             set: (CC, DC) => {
+               CC.cameraOffset = DC
```

#### 277. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L7110-L7431` → after: `L4532-L4543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4532-L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4532-L4543) · [Before (L7110-L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L7110-L7431)

```diff
-           oX = wA({}, iX, dX, hX, ua(ua({}, NX), oX)), oX.$is_identified = this._isIdentified(), TC(this.config.property_denylist) ? IA(this.config.property_denylist, (function(XX) {
-             delete oX[XX]
-           })) : lA.error(qd + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
-           const eX = this.config.sanitize_properties;
-           eX && (lA.error(Kd), oX = eX(oX, XX));
-           const bX = this._hasPersonProcessing();
-           return oX.$process_person_profile = bX, bX && !nX && this._requirePersonProcessing("_calculate_event_properties"), oX
-         }
-         _calculate_set_once_properties(XX) {
-           let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-             CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-           var fX;
-           if (!this.persistence || !this._hasPersonProcessing()) return XX;
-           if (this._personProcessingSetOncePropertiesSent && !CX) return XX;
-           const aX = this.persistence.get_initial_props(),
-             nX = null === (fX = this.sessionPropsManager) || void 0 === fX ? void 0 : fX.getSetOnceProps();
- ... (306 more removed lines; see GitHub link above)
+           },
+           metadata: lC
+         }, pC, CD), (0, oC.g)(null, null, SC, {
+           kind: "field",
+           name: "up",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "up" in CC,
+             get: CC => CC.up,
+             set: (CC, DC) => {
+               CC.up = DC
```

#### 278. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L7433-L7439` → after: `L4545-L4556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4545-L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4545-L4556) · [Before (L7433-L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L7433-L7439)

```diff
-             if (this.register({
-                 $last_posthog_reset: (new Date).toISOString()
-               }, 1), CX && (CX.distinctID && !this._inCookielessMode() && (null === (UX = this.persistence) || void 0 === UX || UX.set_property("$user_state", CX.isIdentifiedID ? "identified" : "anonymous"), this.register({
-                 distinct_id: CX.distinctID
-               })), null === (VX = this.featureFlags) || void 0 === VX || VX.initialize(), !pC(LX) && !(null === (MX = this.sessionManager) || void 0 === MX ? void 0 : MX.setBootstrapSessionId(LX, !0)))) {
-               const XX = ua({}, CX);
-               delete XX.sessionID, this.config.bootstrap = XX
+           },
+           metadata: lC
+         }, DD, lD), (0, oC.g)(null, null, BC, {
+           kind: "field",
+           name: "dithering",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "dithering" in CC,
+             get: CC => CC.dithering,
+             set: (CC, DC) => {
+               CC.dithering = DC
```

#### 279. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L7441-L7497` → after: `L4558-L4569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4558-L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4558-L4569) · [Before (L7441-L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L7441-L7497)

```diff
-             delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, eX = !0
-           } finally {
-             var FX, xX;
-             this._isConsentTransition = NX, GX && (null === (FX = this.persistence) || void 0 === FX || null === (xX = FX._endCookieSyncSuppression) || void 0 === xX || xX.call(FX, eX))
-           }
-           this.reloadFeatureFlags()
-         }
-         shutdown(XX) {
-           var RX = this;
-           return DC((function*() {
-             if (!RX.__loaded) return void lA.uninitializedWarning("posthog.shutdown");
-             RX._isShutdown = !0, clearTimeout(RX._extensionInitTimeout), RX._extensionInitTimeout = void 0;
-             const XX = RX._featureFlagsReloadingUnsubscribe;
-             RX._featureFlagsReloadingUnsubscribe = void 0;
-             for (const CX of [() => {
-                 var XX;
- ... (41 more removed lines; see GitHub link above)
+           },
+           metadata: lC
+         }, oD, aD), (0, oC.g)(null, null, sC, {
+           kind: "field",
+           name: "rawHdrOutput",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "rawHdrOutput" in CC,
+             get: CC => CC.rawHdrOutput,
+             set: (CC, DC) => {
+               CC.rawHdrOutput = DC
```

#### 280. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L7499-L7560` → after: `L4571-L4582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4571-L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4571-L4582) · [Before (L7499-L7560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L7499-L7560)

```diff
-           }))()
-         }
-         setIdentity(XX, RX) {
-           var CX;
-           delete this.config.identity_claims, this.config.identity_distinct_id = XX, this.config.identity_hash = RX, this.alias(XX), null === (CX = this.conversations) || void 0 === CX || CX._onIdentityChanged()
-         }
-         clearIdentity() {
-           var XX;
-           delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (XX = this.conversations) || void 0 === XX || XX._onIdentityCleared()
-         }
-         get_distinct_id() {
-           return this.get_property("distinct_id")
-         }
-         getGroups() {
-           return this.get_property("$groups") || {}
-         }
- ... (46 more removed lines; see GitHub link above)
+           },
+           metadata: lC
+         }, PD, AD), (0, oC.g)(null, null, ZC, {
+           kind: "field",
+           name: "cloudiness",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "cloudiness" in CC,
+             get: CC => CC.cloudiness,
+             set: (CC, DC) => {
+               CC.cloudiness = DC
```

#### 281. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8293-L8432` → after: `L4585-L4590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4585-L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4585-L4590) · [Before (L8293-L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L8293-L8432)

```diff
-           __posthog_layer__: {
-             enumerable: !1,
-             value: fX
-           }
-         })), XX[RX] = aX, () => {
-           if (XX[RX] === aX) return void(XX[RX] = fX.next);
-           let CX = XX[RX],
-             nX = dh(CX);
-           for (; nX;) {
-             if (nX.next === aX) return void(nX.next = fX.next);
-             CX = nX.next, nX = dh(CX)
-           }
-         }
-       } catch (XX) {
-         return ch
-       }
- ... (124 more removed lines; see GitHub link above)
+           metadata: lC
+         }, KD, LD), lC && Object.defineProperty(CC, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: lC
```

#### 282. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8434-L12783` → after: `L4592-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4592-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4592-L4594) · [Before (L8434-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L8434-L12783)

```diff
-       }
-       onSurveysLoaded(XX) {
-         return this._surveyCallbacks.push(XX), this._surveyManager && this._notifySurveyCallbacks({
-           isLoaded: !0
-         }), () => {
-           this._surveyCallbacks = this._surveyCallbacks.filter((RX => RX !== XX))
-         }
-       }
-       getSurveys(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         var CX;
-         const fX = null !== (CX = this._client) && void 0 !== CX ? CX : this._initialClientState;
-         if (!fX || this._disposed) return;
-         if (this._config.disableSurveys) return ud.info(Fh), XX([]);
-         const aX = fX.kv.get(AR);
-         if (aX && !RX) return XX(aX, {
- ... (4334 more removed lines; see GitHub link above)
+       })(), CC._ShaderLoader = new kC.d((() => [lC.e(654).then((() => lC(65117))), lC.e(647).then((() => lC(65125)))]), (() => [lC.e(671).then((() => lC(65128))), lC.e(665).then((() => lC(65135)))])), CC
+     })();
+     (0, hC.f)("BABYLON.SkyMaterial", RC)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/285.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/285.js#L4-L6)

```diff
-   41771: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       playDocsSound: () => iX
+   43431: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => AC,
+       d: () => bC,
+       g: () => vC
```
