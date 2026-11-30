# Changed — Bundle Modifications Report (Part 013 / 073)

- **Updated at**: `2026-12-01T00:58 JST`
- **Part**: `13 / 73` (**310** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (rsoc6a.fa9d956b → u1vbvt.471173eb · continued)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 36. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L638` → after: `L519-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L519-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L519-L522) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L638)

```diff
-       h: () => AX
+       f: () => LC,
+       i: () => bC,
+       k: () => vC,
+       m: () => QC
```

#### 37. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L640-L688` → after: `L524-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L524-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L524-L531) · [Before (L640-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L640-L688)

```diff
-     var fX = CX(38547),
-       aX = CX(38584),
-       nX = CX(40274);
-     class AX {
-       constructor() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.radius = XX, this.height = RX, this.radiusRange = CX, this.directionRandomizer = aX, this._tempVector = fX.r.Zero()
-       }
-       startDirectionFunction(XX, RX, CX, nX, AX) {
-         CX.position.subtractToRef(XX.getTranslation(), this._tempVector), this._tempVector.normalize(), fX.r.TransformNormalToRef(this._tempVector, AX, this._tempVector);
-         const oX = (0, aX.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
-         let iX = Math.atan2(this._tempVector.x, this._tempVector.z);
-         iX += (0, aX.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = oX, this._tempVector.x = Math.sin(iX), this._tempVector.z = Math.cos(iX), this._tempVector.normalize(), nX ? RX.YV(this._tempVector) : fX.r.TransformNormalFromFloatsToRef … [truncated]
- ... (33 more removed lines; see GitHub link above)
+     var oC = lC(39537);
+     const aC = 1 / 16,
+       PC = 1 / 64,
+       AC = 2048;
+     oC.i;
+ 
+     function KC(CC, DC, lC) {
+       return Math.min(Math.abs(CC[0] * DC), Math.abs(CC[5] * lC)) / 2
```

#### 38. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L690-L727` → after: `L533-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L533-L535) · [Before (L690-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L690-L727)

```diff
-     class oX extends AX {
-       constructor() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new fX.r(0, 1, 0),
-           nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new fX.r(0, 1, 0);
-         super(XX, RX, CX), this.direction1 = aX, this.direction2 = nX
-       }
-       startDirectionFunction(XX, RX, CX, nX) {
-         const AX = (0, aX.RandomRange)(this.direction1.x, this.direction2.x),
-           oX = (0, aX.RandomRange)(this.direction1.y, this.direction2.y),
-           iX = (0, aX.RandomRange)(this.direction1.z, this.direction2.z);
-         nX ? RX.LXX(AX, oX, iX) : fX.r.TransformNormalFromFloatsToRef(AX, oX, iX, XX, RX)
-       }
-       clone() {
- ... (22 more removed lines; see GitHub link above)
+ 
+     function LC(CC, DC) {
+       return aC + PC * CC * CC / DC
```

#### 39. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L729-L776` → after: `L537-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L537-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L537-L557) · [Before (L729-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L729-L776)

```diff
-   },
-   40400: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => dX
-     });
-     const fX = .5 * (Math.sqrt(3) - 1),
-       aX = (3 - Math.sqrt(3)) / 6,
-       nX = 1 / 3,
-       AX = 1 / 6,
-       oX = (Math.sqrt(5) - 1) / 4,
-       iX = (5 - Math.sqrt(5)) / 20,
-       LX = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
-       cX = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0,  … [truncated]
-     const dX = class {
-       constructor() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
- ... (32 more removed lines; see GitHub link above)
+ 
+     function vC(CC, DC, lC, aC, PC) {
+       const AC = oC.k;
+       return bC(CC[AC], CC[AC + 1], CC[AC + 2], CC[AC + 3], CC[AC + 4], CC[AC + 5], DC, lC, aC, PC)
+     }
+ 
+     function bC(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC) {
+       return (AC <= CC - vC ? 0 : 1) | (AC >= DC + vC ? 0 : 2) | (KC <= lC - vC ? 0 : 4) | (KC >= oC + vC ? 0 : 8) | (LC <= aC - vC ? 0 : 16) | (LC >= PC + vC ? 0 : 32)
+     }
+     const cC = (() => {
+         const CC = [];
+         for (let DC = 0; DC < oC.l.length; DC++) {
+           let lC = 0;
+           for (let aC = DC + 1; aC <= oC.l.length; aC++) {
+             const PC = 1 << oC.l[aC - 1];
+             if (lC & PC) break;
+ ... (5 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L857-L952` → after: `L560-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L560-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L560-L603) · [Before (L857-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L857-L952)

```diff
-         let lX = .6 - VX * VX - MX * MX - UX * UX;
-         if (lX < 0) cX = 0;
-         else {
-           const XX = 3 * fX[kX + zX + aX[mX + WX + aX[vX + ZX]]];
-           lX *= lX, cX = lX * lX * (LX[XX] * VX + LX[XX + 1] * MX + LX[XX + 2] * UX)
-         }
-         let YX = .6 - FX * FX - xX * xX - yX * yX;
-         if (YX < 0) dX = 0;
-         else {
-           const XX = 3 * fX[kX + 1 + aX[mX + 1 + aX[vX + 1]]];
-           YX *= YX, dX = YX * YX * (LX[XX] * FX + LX[XX + 1] * xX + LX[XX + 2] * yX)
-         }
-         return 32 * (oX + iX + cX + dX)
-       }
-       noise4D(XX, RX, CX, fX) {
-         const aX = this.perm;
- ... (80 more removed lines; see GitHub link above)
+         return CC
+       })(),
+       hC = [];
+ 
+     function kC(CC, DC) {
+       const lC = oC.g[DC];
+       return CC[lC + 1] - CC[lC]
+     }
+ 
+     function QC(CC, DC, lC) {
+       let aC = 0;
+       for (let AC = 0; AC < oC.i; AC++) kC(CC, AC) > 0 && (aC |= 1 << AC);
+       if (0 === (DC &= aC)) return 0;
+       if (DC === aC) return lC[0] = 0, lC[1] = CC[oC.e], 1;
+       let PC = null,
+         KC = 1 / 0;
+ ... (28 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (93 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 1. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L2)

```diff
- export const ids = [278];
+ export const ids = [278, 279];
```

#### 2. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L4)

```diff
-   53989: (XX, RX, CX) => {
+   42796: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L6` → after: `L6-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L6-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L6-L100) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L6)

```diff
-       d: () => nX
+       d: () => bC,
+       h: () => hC
+     });
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(39144),
+       AC = lC(39268),
+       KC = lC(42801),
+       LC = lC(42763),
+       vC = lC(39182);
+     let bC = (() => {
+         var CC;
+         let DC, lC, LC = KC.e,
+           vC = [],
+           bC = [],
+           cC = [],
+ ... (79 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L8-L9` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L102) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L8-L9)

```diff
-     var fX = CX(42074),
-       aX = CX(53998);
+     var oC = lC(39854);
```

#### 5. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L11-L13` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L104-L107) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L11-L13)

```diff
-       constructor(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = CX, this.PaX = [], this._maxBlockCapacity = RX || 64, this._selectionContent = new fX.d(1024), this._creationFunc = XX
+       static GetPlanes(CC) {
+         const DC = [];
+         for (let lC = 0; lC < 6; lC++) DC.push(new oC.c(0, 0, 0, 0));
+         return aC.GetPlanesToRef(CC, DC), DC
```

#### 6. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L15-L16` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L109-L111) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L15-L16)

```diff
-       update(XX, RX, CX) {
-         aX.b._CreateBlocks(XX, RX, CX, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
+       static GetNearPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] + lC[2], DC.normal.y = lC[7] + lC[6], DC.normal.z = lC[11] + lC[10], DC.d = lC[15] + lC[14], DC.normalize()
```

#### 7. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L18-L21` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L113-L115) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L18-L21)

```diff
-       AaX(XX) {
-         for (let RX = 0; RX < this.blocks.length; RX++) {
-           this.blocks[RX].addEntry(XX)
-         }
+       static GetFarPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[2], DC.normal.y = lC[7] - lC[6], DC.normal.z = lC[11] - lC[10], DC.d = lC[15] - lC[14], DC.normalize()
```

#### 8. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L23-L26` → after: `L117-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L117-L119) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L23-L26)

```diff
-       Qy(XX) {
-         for (let RX = 0; RX < this.blocks.length; RX++) {
-           this.blocks[RX].removeEntry(XX)
-         }
+       static GetLeftPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] + lC[0], DC.normal.y = lC[7] + lC[4], DC.normal.z = lC[11] + lC[8], DC.d = lC[15] + lC[12], DC.normalize()
```

#### 9. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L28-L33` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L121-L123) · [Before (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L28-L33)

```diff
-       select(XX, RX) {
-         this._selectionContent.reset();
-         for (let CX = 0; CX < this.blocks.length; CX++) {
-           this.blocks[CX].select(XX, this._selectionContent, RX)
-         }
-         return RX ? this._selectionContent.concat(this.PaX) : this._selectionContent.concatWithNoDuplicate(this.PaX), this._selectionContent
+       static GetRightPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[0], DC.normal.y = lC[7] - lC[4], DC.normal.z = lC[11] - lC[8], DC.d = lC[15] - lC[12], DC.normalize()
```

#### 10. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L35-L40` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L125-L127) · [Before (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L35-L40)

```diff
-       intersects(XX, RX, CX) {
-         this._selectionContent.reset();
-         for (let fX = 0; fX < this.blocks.length; fX++) {
-           this.blocks[fX].intersects(XX, RX, this._selectionContent, CX)
-         }
-         return CX ? this._selectionContent.concat(this.PaX) : this._selectionContent.concatWithNoDuplicate(this.PaX), this._selectionContent
+       static GetTopPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[1], DC.normal.y = lC[7] - lC[5], DC.normal.z = lC[11] - lC[9], DC.d = lC[15] - lC[13], DC.normalize()
```

#### 11. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L42-L47` → after: `L129-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L129-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L129-L139) · [Before (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L42-L47)

```diff
-       intersectsRay(XX) {
-         this._selectionContent.reset();
-         for (let RX = 0; RX < this.blocks.length; RX++) {
-           this.blocks[RX].intersectsRay(XX, this._selectionContent)
-         }
-         return this._selectionContent.concatWithNoDuplicate(this.PaX), this._selectionContent
+       static GetBottomPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] + lC[1], DC.normal.y = lC[7] + lC[5], DC.normal.z = lC[11] + lC[9], DC.d = lC[15] + lC[13], DC.normalize()
+       }
+       static GetPlanesToRef(CC, DC) {
+         aC.GetNearPlaneToRef(CC, DC[0]), aC.GetFarPlaneToRef(CC, DC[1]), aC.GetLeftPlaneToRef(CC, DC[2]), aC.GetRightPlaneToRef(CC, DC[3]), aC.GetTopPlaneToRef(CC, DC[4]), aC.GetBottomPlaneToRef(CC, DC[5])
+       }
+       static IsPointInFrustum(CC, DC) {
+         for (let lC = 0; lC < 6; lC++)
+           if (DC[lC].dotCoordinate(CC) < 0) return !1;
+         return !0
```

#### 12. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L57` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L143) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L57)

```diff
-   53998: (XX, RX, CX) => {
+   39854: (CC, DC, lC) => {
```

#### 13. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L59` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L145) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L59)

```diff
-       b: () => nX
+       c: () => aC
```

#### 14. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L61-L62` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L147) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L61-L62)

```diff
-     var fX = CX(38547),
-       aX = CX(42282);
+     var oC = lC(39144);
```

#### 15. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L64-L65` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L149-L150) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L64-L65)

```diff
-       constructor(XX, RX, CX, fX, aX, nX) {
-         this.entries = [], this.GaX = new Array, this._capacity = CX, this._depth = fX, this._maxDepth = aX, this._creationFunc = nX, this._minPoint = XX, this._maxPoint = RX, this.GaX.push(XX.clone()), this.GaX.push(RX.clone()), this.GaX.push(XX.clone()), this.GaX[2].x = RX.x, t … [truncated]
+       constructor(CC, DC, lC, aC) {
+         this.normal = new oC.k(CC, DC, lC), this.d = aC
```

#### 16. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L67-L68` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L152-L153) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L67-L68)

```diff
-       get dh() {
-         return this._capacity
+       OaC() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 17. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L70-L71` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L155-L156) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L70-L71)

```diff
-       get naX() {
-         return this._minPoint
+       clone() {
+         return new aC(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 18. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L73-L74` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L158-L159) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L73-L74)

```diff
-       get aaX() {
-         return this._maxPoint
+       getClassName() {
+         return "Plane"
```

#### 19. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L76-L80` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L161-L163) · [Before (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L76-L80)

```diff
-       addEntry(XX) {
-         if (this.blocks)
-           for (let RX = 0; RX < this.blocks.length; RX++) {
-             this.blocks[RX].addEntry(XX)
-           } else this._creationFunc(XX, this), this.entries.length > this.dh && this._depth < this._maxDepth && this.createInnerBlocks()
+       getHashCode() {
+         let CC = this.normal.getHashCode();
+         return CC = 397 * CC ^ this.d, CC
```

#### 20. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L82-L90` → after: `L165-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L165-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L165-L199) · [Before (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L82-L90)

```diff
-       removeEntry(XX) {
-         if (this.blocks) {
-           for (let RX = 0; RX < this.blocks.length; RX++) {
-             this.blocks[RX].removeEntry(XX)
-           }
-           return
-         }
-         const RX = this.entries.indexOf(XX);
-         RX > -1 && this.entries.splice(RX, 1)
+       normalize() {
+         const CC = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+         let DC = 0;
+         return 0 !== CC && (DC = 1 / CC), this.normal.x *= DC, this.normal.y *= DC, this.normal.z *= DC, this.d *= DC, this
+       }
+       transform(CC) {
+         const DC = aC._TmpMatrix;
+         CC.invertToRef(DC);
+         const lC = DC.m,
+           oC = this.normal.x,
+           PC = this.normal.y,
+           AC = this.normal.z,
+           KC = this.d,
+           LC = oC * lC[0] + PC * lC[1] + AC * lC[2] + KC * lC[3],
+           vC = oC * lC[4] + PC * lC[5] + AC * lC[6] + KC * lC[7],
+           bC = oC * lC[8] + PC * lC[9] + AC * lC[10] + KC * lC[11],
+ ... (19 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L92-L96` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L201-L202) · [Before (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L92-L96)

```diff
-       addEntries(XX) {
-         for (let RX = 0; RX < XX.length; RX++) {
-           const CX = XX[RX];
-           this.addEntry(CX)
-         }
+       isFrontFacingTo(CC, DC) {
+         return oC.k.Dot(this.normal, CC) <= DC
```

#### 22. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L98-L107` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L204-L205) · [Before (L98-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L98-L107)

```diff
-       select(XX, RX, CX) {
-         if (aX.e.IsInFrustum(this.GaX, XX)) {
-           if (this.blocks) {
-             for (let fX = 0; fX < this.blocks.length; fX++) {
-               this.blocks[fX].select(XX, RX, CX)
-             }
-             return
-           }
-           CX ? RX.concat(this.entries) : RX.concatWithNoDuplicate(this.entries)
-         }
+       signedDistanceTo(CC) {
+         return oC.k.Dot(CC, this.normal) + this.d
```

#### 23. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L109-L118` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L207-L208) · [Before (L109-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L109-L118)

```diff
-       intersects(XX, RX, CX, fX) {
-         if (aX.e.IntersectsSphere(this._minPoint, this._maxPoint, XX, RX)) {
-           if (this.blocks) {
-             for (let aX = 0; aX < this.blocks.length; aX++) {
-               this.blocks[aX].intersects(XX, RX, CX, fX)
-             }
-             return
-           }
-           fX ? CX.concat(this.entries) : CX.concatWithNoDuplicate(this.entries)
-         }
+       static FromArray(CC) {
+         return new aC(CC[0], CC[1], CC[2], CC[3])
```

#### 24. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L120-L129` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L210-L212) · [Before (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L120-L129)

```diff
-       intersectsRay(XX, RX) {
-         if (XX.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
-           if (this.blocks) {
-             for (let CX = 0; CX < this.blocks.length; CX++) {
-               this.blocks[CX].intersectsRay(XX, RX)
-             }
-             return
-           }
-           RX.concatWithNoDuplicate(this.entries)
-         }
+       static FromPoints(CC, DC, lC) {
+         const oC = new aC(0, 0, 0, 0);
+         return oC.copyFromPoints(CC, DC, lC), oC
```

#### 25. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L131-L132` → after: `L214-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L214-L216) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L131-L132)

```diff
-       createInnerBlocks() {
-         nX._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
+       static FromPositionAndNormal(CC, DC) {
+         const lC = new aC(0, 0, 0, 0);
+         return this.FromPositionAndNormalToRef(CC, DC, lC)
```

#### 26. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L134-L144` → after: `L218-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L218-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L218-L223) · [Before (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L134-L144)

```diff
-       static _CreateBlocks(XX, RX, CX, aX, AX, oX, iX, LX) {
-         iX.blocks = new Array;
-         const cX = new fX.r((RX.x - XX.x) / 2, (RX.y - XX.y) / 2, (RX.z - XX.z) / 2);
-         for (let fX = 0; fX < 2; fX++)
-           for (let RX = 0; RX < 2; RX++)
-             for (let dX = 0; dX < 2; dX++) {
-               const hX = XX.add(cX.multiplyByFloats(fX, RX, dX)),
-                 PX = XX.add(cX.multiplyByFloats(fX + 1, RX + 1, dX + 1)),
-                 GX = new nX(hX, PX, aX, AX + 1, oX, LX);
-               GX.addEntries(CX), iX.blocks.push(GX)
-             }
+       static FromPositionAndNormalToRef(CC, DC, lC) {
+         return lC.normal.mF(DC), lC.normal.normalize(), lC.d = -CC.dot(lC.normal), lC
+       }
+       static SignedDistanceToPlaneFromPositionAndNormal(CC, DC, lC) {
+         const aC = -(DC.x * CC.x + DC.y * CC.y + DC.z * CC.z);
+         return oC.k.Dot(lC, DC) + aC
```

#### 27. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L148` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L228) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L148)

```diff
-   54004: (XX, RX, CX) => {
+   40182: (CC, DC, lC) => {
```

#### 28. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L150` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L230) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L150)

```diff
-       e: () => cX
+       d: () => oC
```

#### 29. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L160-L172` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L233-L234) · [Before (L160-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L160-L172)

```diff
-       constructor(XX) {
-         this.name = oX.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new AX.B(aX.r.Zero(), new aX.r(1, 1, 1)), (XX = XX || iX.b.LastCreatedScene) && (this.fe = XX, this.fe.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.fe.getActiveSubMeshCandidat … [truncated]
-       }
-       register() {
-         this.fe.onMeshRemovedObservable.add((XX => {
-           const RX = this.fe.selectionOctree;
-           if (void 0 !== RX && null !== RX) {
-             const CX = RX.PaX.indexOf(XX); - 1 !== CX && RX.PaX.splice(CX, 1)
-           }
-         })), this.fe.onMeshImportedObservable.add((XX => {
-           const RX = this.fe.selectionOctree;
-           void 0 !== RX && null !== RX && RX.AaX(XX)
-         }))
+       constructor(CC, DC, lC, oC) {
+         this.x = CC, this.y = DC, this.width = lC, this.height = oC
```

#### 30. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L174-L175` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L236-L237) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L174-L175)

```diff
-       getActiveMeshCandidates() {
-         return this.fe.uaX?.select(this.fe.frustumPlanes) || this.fe._getDefaultMeshCandidates()
+       toGlobal(CC, DC) {
+         return new oC(this.x * CC, this.y * DC, this.width * CC, this.height * DC)
```

#### 31. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L177-L181` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L239-L240) · [Before (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L177-L181)

```diff
-       getActiveSubMeshCandidates(XX) {
-         if (XX._submeshesOctree && XX.useOctreeForRenderingSelection) {
-           return XX._submeshesOctree.select(this.fe.frustumPlanes)
-         }
-         return this.fe._getDefaultSubMeshCandidates(XX)
+       toGlobalToRef(CC, DC, lC) {
+         return lC.x = this.x * CC, lC.y = this.y * DC, lC.width = this.width * CC, lC.height = this.height * DC, this
```

#### 32. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L183-L188` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L242-L243) · [Before (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L183-L188)

```diff
-       getIntersectingSubMeshCandidates(XX, RX) {
-         if (XX._submeshesOctree && XX.useOctreeForPicking) {
-           AX.B.TransformToRef(RX, XX.getWorldMatrix(), this._tempRay);
-           return XX._submeshesOctree.intersectsRay(this._tempRay)
-         }
-         return this.fe._getDefaultSubMeshCandidates(XX)
+       clone() {
+         return new oC(this.x, this.y, this.width, this.height)
```

#### 33. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L190-L193` → after: `L245-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L245-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L245-L285) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L190-L193)

```diff
-       getCollidingSubMeshCandidates(XX, RX) {
-         if (XX._submeshesOctree && XX.useOctreeForCollisions) {
-           const CX = RX._velocityWorldLength + Math.max(RX._radius.x, RX._radius.y, RX._radius.z);
-           return XX._submeshesOctree.intersects(RX._basePointWorld, CX)
+     }
+   },
+   40806: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC
+     });
+     var oC = lC(40814);
+     const aC = (CC, DC, lC) => CC ? CC.getClassName && "Mesh" === CC.getClassName() ? null : !CC.getClassName || "SubMesh" !== CC.getClassName() && "PhysicsBody" !== CC.getClassName() ? CC.clone ? CC.clone() : Array.isArray(CC) ? CC.slice() : lC && "object" === typeof CC ? {
+       ...CC
+     } : null : CC.clone(DC) : null;
+     class PC {
+       static DeepCopy(CC, DC, lC, PC) {
+         let AC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const KC = function(CC) {
+           const DC = [];
+           do {
+ ... (25 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L200-L221` → after: `L289-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L289-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L289-L298) · [Before (L200-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L200-L221)

```diff
-     let dX = !1;
-     dX || (dX = !0, fX.g.prototype.createOrUpdateSelectionOctree = function() {
-       let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
-         RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
-         CX = this._getComponent(oX.b.NAME_OCTREE);
-       CX || (CX = new cX(this), this.ifX(CX)), this.uaX || (this.uaX = new LX.d(LX.d.CreationFuncForMeshes, XX, RX));
-       const fX = this.getWorldExtends();
-       return this.uaX.update(fX.min, fX.max, this.meshes), this.uaX
-     }, Object.defineProperty(fX.g.prototype, "selectionOctree", {
-       get: function() {
-         return this.uaX
-       },
-       enumerable: !0,
-       configurable: !0
-     }), nX.e.prototype.createOrUpdateSubmeshesOctree = function() {
-       let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
- ... (6 more removed lines; see GitHub link above)
+   },
+   40003: (CC, DC, lC) => {
+     function oC() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (CC => {
+         const DC = 16 * Math.random() | 0;
+         return ("x" === CC ? DC : 3 & DC | 8).toString(16)
+       }))
+     }
+     lC.d(DC, {
+       e: () => oC
```

#### 35. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L224` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L301) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L224)

```diff
-   53943: (XX, RX, CX) => {
+   40814: (CC, DC, lC) => {
```

#### 36. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L226-L235` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L303) · [Before (L226-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L226-L235)

```diff
-       A: () => WX,
-       B: () => dX,
-       b: () => VX,
-       e: () => NX,
-       h: () => GX,
-       l: () => PX,
-       p: () => pX,
-       s: () => JX,
-       u: () => zX,
-       w: () => ZX
+       c: () => oC
```

#### 37. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L249-L251` → after: `L425-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L425-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L425-L445) · [Before (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L249-L251)

```diff
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
-           aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fX.b;
-         this.origin = XX, this.direction = RX, this.length = CX, this.epsilon = aX
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           aC = arguments.length > 3 ? arguments[3] : void 0,
+           PC = arguments.length > 4 ? arguments[4] : void 0,
+           AC = arguments.length > 5 ? arguments[5] : void 0,
+           KC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
+         const LC = {
+           uniforms: bC.Uniforms,
+           size: "number" === typeof DC ? DC : void 0,
+           camera: lC,
+           samplingMode: aC || oC.c.BILINEAR_SAMPLINGMODE,
+           engine: PC,
+           reusable: AC,
+           textureType: KC,
+           ...DC
+         };
+         super(CC, bC.FragmentUrl, {
+ ... (5 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L253-L254` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L447-L448) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L253-L254)

```diff
-       clone() {
-         return new dX(this.origin.clone(), this.direction.clone(), this.length)
+       static _Parse(CC, DC, lC, oC) {
+         return AC.e.Parse((() => new cC(CC.name, CC.options, DC, CC.renderTargetSamplingMode, lC.eQ(), CC.reusable)), CC, lC, oC)
```

#### 39. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L256-L271` → after: `L450-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L450-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L450-L459) · [Before (L256-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L256-L271)

```diff
-       intersectsBoxMinMax(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const fX = dX._TmpVector3[0].LXX(XX.x - CX, XX.y - CX, XX.z - CX),
-           aX = dX._TmpVector3[1].LXX(RX.x + CX, RX.y + CX, RX.z + CX);
-         let nX, AX, oX, iX, LX = 0,
-           cX = Number.MAX_VALUE;
-         if (Math.abs(this.direction.x) < 1e-7) {
-           if (this.origin.x < fX.x || this.origin.x > aX.x) return !1
-         } else if (nX = 1 / this.direction.x, AX = (fX.x - this.origin.x) * nX, oX = (aX.x - this.origin.x) * nX, oX === -1 / 0 && (oX = 1 / 0), AX > oX && (iX = AX, AX = oX, oX = iX), LX = Math.max(AX, LX), cX = Math.min(oX, cX), LX > cX) return !1;
-         if (Math.abs(this.direction.y) < 1e-7) {
-           if (this.origin.y < fX.y || this.origin.y > aX.y) return !1
-         } else if (nX = 1 / this.direction.y, AX = (fX.y - this.origin.y) * nX, oX = (aX.y - this.origin.y) * nX, oX === -1 / 0 && (oX = 1 / 0), AX > oX && (iX = AX, AX = oX, oX = iX), LX = Math.max(AX, LX), cX = Math.min(oX, cX), LX > cX) return !1;
-         if (Math.abs(this.direction.z) < 1e-7) {
-           if (this.origin.z < fX.z || this.origin.z > aX.z) return !1
-         } else if (nX = 1 / this.direction.z, AX = (fX.z - this.origin.z) * nX, oX = (aX.z - this.origin.z) * nX, oX === -1 / 0 && (oX = 1 / 0), AX > oX && (iX = AX, AX = oX, oX = iX), LX = Math.max(AX, LX), cX = Math.min(oX, cX), LX > cX) return !1;
-         return !0
+     }
+     var hC = lC(40814),
+       kC = lC(42651),
+       QC = lC(54708),
+       rC = lC(54691),
+       yC = lC(42417);
+     const iC = 0;
+     class XC {
+       constructor(CC, DC, lC) {
+         this.name = CC, this._parentTask = DC, this._context = lC, this.disabled = !1
```

#### 40. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L273-L275` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L461-L462) · [Before (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L273-L275)

```diff
-       intersectsBox(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return this.intersectsBoxMinMax(XX.minimum, XX.maximum, RX)
+       setInitializeFunc(CC) {
+         this._initFunc = CC
```

#### 41. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L277-L288` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L464-L465) · [Before (L277-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L277-L288)

```diff
-       intersectsSphere(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const CX = XX.center.x - this.origin.x,
-           fX = XX.center.y - this.origin.y,
-           aX = XX.center.z - this.origin.z,
-           nX = CX * CX + fX * fX + aX * aX,
-           AX = XX.radius + RX,
-           oX = AX * AX;
-         if (nX <= oX) return !0;
-         const iX = CX * this.direction.x + fX * this.direction.y + aX * this.direction.z;
-         if (iX < 0) return !1;
-         return nX - iX * iX <= oX
+       setExecuteFunc(CC) {
+         this._executeFunc = CC
```

#### 42. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L290-L307` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L467-L468) · [Before (L290-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L290-L307)

```diff
-       intersectsTriangle(XX, RX, CX) {
-         const fX = dX._TmpVector3[0],
-           nX = dX._TmpVector3[1],
-           oX = dX._TmpVector3[2],
-           iX = dX._TmpVector3[3],
-           LX = dX._TmpVector3[4];
-         RX.subtractToRef(XX, fX), CX.subtractToRef(XX, nX), aX.r.CrossToRef(this.direction, nX, oX);
-         const cX = aX.r.Dot(fX, oX);
-         if (0 === cX) return null;
-         const hX = 1 / cX;
-         this.origin.subtractToRef(XX, iX);
-         const PX = aX.r.Dot(iX, oX) * hX;
-         if (PX < -this.epsilon || PX > 1 + this.epsilon) return null;
-         aX.r.CrossToRef(iX, fX, LX);
-         const GX = aX.r.Dot(this.direction, LX) * hX;
-         if (GX < -this.epsilon || PX + GX > 1 + this.epsilon) return null;
- ... (2 more removed lines; see GitHub link above)
+       _execute() {
+         this.disabled || this._executeFunc(this._context)
```

#### 43. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L309-L316` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L470-L471) · [Before (L309-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L309-L316)

```diff
-       intersectsPlane(XX) {
-         let RX;
-         const CX = aX.r.Dot(XX.normal, this.direction);
-         if (Math.abs(CX) < 9.99999997475243e-7) return null;
-         {
-           const fX = aX.r.Dot(XX.normal, this.origin);
-           return RX = (-XX.d - fX) / CX, RX < 0 ? RX < -9.99999997475243e-7 ? null : 0 : RX
-         }
+       _initialize() {
+         this._initFunc?.(this._context)
```

#### 44. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L318-L335` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L473-L474) · [Before (L318-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L318-L335)

```diff
-       intersectsAxis(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         switch (XX) {
-           case "y": {
-             const XX = (this.origin.y - RX) / this.direction.y;
-             return XX > 0 ? null : new aX.r(this.origin.x + this.direction.x * -XX, RX, this.origin.z + this.direction.z * -XX)
-           }
-           case "x": {
-             const XX = (this.origin.x - RX) / this.direction.x;
-             return XX > 0 ? null : new aX.r(RX, this.origin.y + this.direction.y * -XX, this.origin.z + this.direction.z * -XX)
-           }
-           case "z": {
-             const XX = (this.origin.z - RX) / this.direction.z;
-             return XX > 0 ? null : new aX.r(this.origin.x + this.direction.x * -XX, this.origin.y + this.direction.y * -XX, RX)
-           }
-           default:
- ... (2 more removed lines; see GitHub link above)
+       _isValid() {
+         return void 0 !== this._executeFunc ? null : "Execute function is not set (call setExecuteFunc to set it)"
```

#### 45. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L337-L342` → after: `L476-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L476-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L476-L480) · [Before (L337-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L337-L342)

```diff
-       vaX(XX, RX, CX) {
-         let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           nX = arguments.length > 4 ? arguments[4] : void 0,
-           AX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         const oX = aX.m.Matrix[0];
-         return XX.getWorldMatrix().invertToRef(oX), this._tmpRay ? dX.TransformToRef(this, oX, this._tmpRay) : this._tmpRay = dX.Transform(this, oX), XX.intersects(this._tmpRay, RX, CX, fX, nX, AX)
+       _dispose() {}
+     }
+     class RC extends XC {
+       static IsObjectListPass(CC) {
+         return void 0 !== CC.setObjectList
```

#### 46. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L344-L350` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L482-L483) · [Before (L344-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L344-L350)

```diff
-       intersectsMeshes(XX, RX, CX) {
-         CX ? CX.length = 0 : CX = [];
-         for (let fX = 0; fX < XX.length; fX++) {
-           const aX = this.vaX(XX[fX], RX);
-           aX.hit && CX.push(aX)
-         }
-         return CX.sort(this._comparePickingInfo), CX
+       get objectList() {
+         return this._objectList
```

#### 47. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L352-L353` → after: `L485-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L485-L486) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L352-L353)

```diff
-       _comparePickingInfo(XX, RX) {
-         return XX.distance < RX.distance ? -1 : XX.distance > RX.distance ? 1 : 0
+       setObjectList(CC) {
+         this._objectList = CC
```

#### 48. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L355-L379` → after: `L488-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L488-L489) · [Before (L355-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L355-L379)

```diff
-       intersectionSegment(XX, RX, CX) {
-         const fX = this.origin,
-           nX = aX.m.tG[0],
-           AX = aX.m.tG[1],
-           oX = aX.m.tG[2],
-           iX = aX.m.tG[3];
-         RX.subtractToRef(XX, nX), this.direction.scaleToRef(dX._Rayl, oX), fX.addToRef(oX, AX), XX.subtractToRef(fX, iX);
-         const LX = aX.r.Dot(nX, nX),
-           cX = aX.r.Dot(nX, oX),
-           hX = aX.r.Dot(oX, oX),
-           PX = aX.r.Dot(nX, iX),
-           GX = aX.r.Dot(oX, iX),
-           NX = LX * hX - cX * cX;
-         let eX, bX, QX = NX,
-           TX = NX;
-         NX < dX._Smallnum ? (eX = 0, QX = 1, bX = GX, TX = hX) : (eX = cX * GX - hX * PX, bX = LX * GX - cX * PX, eX < 0 ? (eX = 0, bX = GX, TX = hX) : eX > QX && (eX = QX, bX = GX + cX, TX = hX)), bX < 0 ? (bX = 0, -PX < 0 ? eX = 0 : -PX > LX ? eX = QX : (eX = -PX, QX = LX)) : b … [truncated]
- ... (9 more removed lines; see GitHub link above)
+       constructor(CC, DC, lC, oC) {
+         super(CC, DC, lC), this._engine = oC
```

#### 49. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L381-L387` → after: `L491-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L491-L493) · [Before (L381-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L381-L387)

```diff
-       update(XX, RX, CX, fX, nX, AX, oX) {
-         if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
-           dX._RayDistant || (dX._RayDistant = dX.Zero()), dX._RayDistant.unprojectRayToRef(XX, RX, CX, fX, aX.b.IdentityReadOnly, AX, oX);
-           const iX = aX.m.Matrix[0];
-           nX.invertToRef(iX), dX.TransformToRef(dX._RayDistant, iX, this)
-         } else this.unprojectRayToRef(XX, RX, CX, fX, nX, AX, oX);
-         return this
+       _isValid() {
+         const CC = super._isValid();
+         return CC || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
```

#### 50. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L389-L390` → after: `L495-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L495-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L495-L498) · [Before (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L389-L390)

```diff
-       static Zero() {
-         return new dX(aX.r.Zero(), aX.r.Zero())
+     }
+     class EC extends XC {
+       static IsRenderPass(CC) {
+         return void 0 !== CC.setRenderTarget
```

#### 51. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L392-L393` → after: `L500-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L500-L501) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L392-L393)

```diff
-       static CreateNew(XX, RX, CX, fX, aX, nX, AX) {
-         return dX.Zero().update(XX, RX, CX, fX, aX, nX, AX)
+       get renderTarget() {
+         return this._renderTarget
```

#### 52. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L395-L398` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L503-L504) · [Before (L395-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L395-L398)

```diff
-       static CreateNewFromTo(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aX.b.IdentityReadOnly;
-         const fX = new dX(new aX.r(0, 0, 0), new aX.r(0, 0, 0));
-         return dX.CreateFromToToRef(XX, RX, fX, CX)
+       get renderTargetDepth() {
+         return this._renderTargetDepth
```

#### 53. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L400-L405` → after: `L506-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L506-L507) · [Before (L400-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L400-L405)

```diff
-       static CreateFromToToRef(XX, RX, CX) {
-         let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aX.b.IdentityReadOnly;
-         CX.origin.YV(XX);
-         const nX = RX.subtractToRef(XX, CX.direction),
-           AX = Math.sqrt(nX.x * nX.x + nX.y * nX.y + nX.z * nX.z);
-         return CX.length = AX, CX.direction.normalize(), dX.TransformToRef(CX, fX, CX)
+       get frameGraphRenderTarget() {
+         return this._frameGraphRenderTarget
```

#### 54. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L407-L409` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L509-L510) · [Before (L407-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L407-L409)

```diff
-       static Transform(XX, RX) {
-         const CX = new dX(new aX.r(0, 0, 0), new aX.r(0, 0, 0));
-         return dX.TransformToRef(XX, RX, CX), CX
+       constructor(CC, DC, lC, oC) {
+         super(CC, DC, lC), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = oC
```

#### 55. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L411-L419` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L512-L513) · [Before (L411-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L411-L419)

```diff
-       static TransformToRef(XX, RX, CX) {
-         aX.r.TransformCoordinatesToRef(XX.origin, RX, CX.origin), aX.r.TransformNormalToRef(XX.direction, RX, CX.direction), CX.length = XX.length, CX.epsilon = XX.epsilon;
-         const fX = CX.direction,
-           nX = fX.length();
-         if (0 !== nX && 1 !== nX) {
-           const XX = 1 / nX;
-           fX.x *= XX, fX.y *= XX, fX.z *= XX, CX.length *= nX
-         }
-         return CX
+       setRenderTarget(CC) {
+         this._renderTarget = CC
```

#### 56. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L421-L430` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L515-L516) · [Before (L421-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L421-L430)

```diff
-       unprojectRayToRef(XX, RX, CX, fX, nX, AX, oX) {
-         const LX = aX.m.Matrix[0];
-         nX.multiplyToRef(AX, LX), LX.multiplyToRef(oX, LX), LX.invert();
-         const cX = iX.b.LastCreatedEngine,
-           dX = aX.m.tG[0];
-         dX.x = XX / CX * 2 - 1, dX.y = -(RX / fX * 2 - 1), dX.z = cX?.bfX ? 1 : cX?.isNDCHalfZRange ? 0 : -1;
-         const hX = aX.m.tG[1].LXX(dX.x, dX.y, 1 - 1e-8),
-           PX = aX.m.tG[2],
-           GX = aX.m.tG[3];
-         aX.r.TransformCoordinatesToRef(dX, LX, PX), aX.r.TransformCoordinatesToRef(hX, LX, GX), this.origin.YV(PX), GX.subtractToRef(PX, this.direction), this.direction.normalize()
+       setRenderTargetDepth(CC) {
+         this._renderTargetDepth = CC
```

#### 57. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L432-L501` → after: `L518-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L518-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L518-L549) · [Before (L432-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L432-L501)

```diff
-     }
- 
-     function hX(XX, RX, CX, fX, aX) {
-       let nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       const AX = dX.Zero();
-       return PX(XX, RX, CX, fX, AX, aX, nX), AX
-     }
- 
-     function PX(XX, RX, CX, fX, nX, AX) {
-       let oX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         iX = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       const LX = XX.gG();
-       if (!AX && !(AX = XX.activeCamera) && !(AX = XX.cameraToUseForPointers)) return XX;
-       const cX = AX.viewport,
-         dX = LX.getRenderHeight(),
-         {
- ... (54 more removed lines; see GitHub link above)
+       addDependencies(CC) {
+         if (void 0 !== CC)
+           if (Array.isArray(CC))
+             for (const DC of CC) this._dependencies.add(DC);
+           else this._dependencies.add(CC)
+       }
+       collectDependencies(CC) {
+         const DC = this._dependencies.keys();
+         for (let lC = DC.next(); !0 !== lC.done; lC = DC.next()) CC.add(lC.value);
+         if (void 0 !== this._renderTarget)
+           if (Array.isArray(this._renderTarget))
+             for (const lC of this._renderTarget) void 0 !== lC && CC.add(lC);
+           else CC.add(this._renderTarget);
+         void 0 !== this._renderTargetDepth && CC.add(this._renderTargetDepth)
+       }
+       setOutputLayerAndFaceIndices(CC) {
+ ... (16 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L504-L547` → after: `L552-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L552-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L552-L640) · [Before (L504-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L504-L547)

```diff
- 
-     function uX(XX, RX, CX, fX, aX) {
-       const nX = XX(CX, RX.enableDistantPicking);
-       return nX.intersectsSphere(fX.SaX, aX) && nX.intersectsBox(fX.boundingBox, aX) ? nX : null
-     }
- 
-     function jX(XX, RX, CX, fX, nX, AX) {
-       let iX = null;
-       const LX = !!(XX.activeCameras && XX.activeCameras.length > 1 && XX.cameraToUseForPointers !== XX.activeCamera),
-         dX = XX.cameraToUseForPointers || XX.activeCamera,
-         hX = cX.internalPickerForMesh || eX,
-         PX = hX === eX;
-       for (let oX = 0; oX < XX.meshes.length; oX++) {
-         const cX = XX.meshes[oX];
-         if (CX) {
-           if (!CX(cX, -1)) continue
- ... (28 more removed lines; see GitHub link above)
+     var xC = lC(39174);
+     class nC {
+       get name() {
+         return this._name
+       }
+       set name(CC) {
+         this._name = CC
+       }
+       get disabled() {
+         return this._disabled
+       }
+       set disabled(CC) {
+         this._disabled = CC
+       }
+       get passes() {
+         return this._passes
+ ... (73 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L550-L589` → after: `L644-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L644-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L644-L650) · [Before (L550-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L550-L589)

```diff
-       return iX || new oX.e
-     }
- 
-     function SX(XX, RX, CX, fX) {
-       if (!oX.e) return null;
-       const nX = [],
-         AX = !!(XX.activeCameras && XX.activeCameras.length > 1 && XX.cameraToUseForPointers !== XX.activeCamera),
-         iX = XX.cameraToUseForPointers || XX.activeCamera,
-         LX = cX.internalPickerForMesh || eX,
-         dX = LX === eX;
-       for (let oX = 0; oX < XX.meshes.length; oX++) {
-         const cX = XX.meshes[oX];
-         if (CX) {
-           if (!CX(cX, -1)) continue
-         } else if (!cX.isEnabled() || !cX.isVisible || !cX.ne) continue;
-         const hX = AX && cX.isWorldMatrixCameraDependent(),
- ... (24 more removed lines; see GitHub link above)
+       _initializePasses() {
+         this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
+         try {
+           for (const CC of this._passes) CC._initialize();
+           for (const CC of this._passesDisabled) CC._initialize()
+         } finally {
+           this._frameGraph.engine._debugPopGroup?.()
```

#### 60. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L592-L612` → after: `L653-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L653-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L653-L659) · [Before (L592-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L592-L612)

```diff
-       return nX
-     }
- 
-     function zX(XX, RX, CX, fX, nX, AX) {
-       if (!oX.e) return null;
-       const iX = jX(XX, (fX => (XX._tempPickingRay || (XX._tempPickingRay = dX.Zero()), PX(XX, RX, CX, fX, XX._tempPickingRay, AX || null), XX._tempPickingRay)), fX, nX, !0);
-       return iX && (iX.ray = hX(XX, RX, CX, aX.b.Identity(), AX || null)), iX
-     }
- 
-     function WX(XX, RX, CX, fX, nX, AX, oX) {
-       const iX = jX(XX, ((fX, aX) => (XX._tempPickingRay || (XX._tempPickingRay = dX.Zero()), PX(XX, RX, CX, fX, XX._tempPickingRay, AX || null, !1, aX), XX._tempPickingRay)), fX, nX, !1, oX);
-       return iX && (iX.ray = hX(XX, RX, CX, aX.b.Identity(), AX || null)), iX
-     }
- 
-     function ZX(XX, RX, CX, fX, nX) {
-       const AX = jX(XX, (CX => (XX._pickWithRayInverseMatrix || (XX._pickWithRayInverseMatrix = aX.b.Identity()), CX.invertToRef(XX._pickWithRayInverseMatrix), XX._cachedRayForTransform || (XX._cachedRayForTransform = dX.Zero()), dX.TransformToRef(RX, XX._pickWithRayInverseMatrix … [truncated]
- ... (5 more removed lines; see GitHub link above)
+       _checkSameRenderTarget(CC, DC) {
+         if (null === CC || null === DC) return CC === DC;
+         if (CC.length !== DC.length) return !1;
+         for (let lC = 0; lC < CC.length; lC++)
+           if (CC[lC] !== DC[lC]) return !1;
+         return !0
+       }
```

#### 61. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L614-L3560` → after: `L661-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L661-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L661-L663) · [Before (L614-L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L614-L3560)

```diff
- 
-     function pX(XX, RX, CX, fX) {
-       return SX(XX, (CX => (XX._pickWithRayInverseMatrix || (XX._pickWithRayInverseMatrix = aX.b.Identity()), CX.invertToRef(XX._pickWithRayInverseMatrix), XX._cachedRayForTransform || (XX._cachedRayForTransform = dX.Zero()), dX.TransformToRef(RX, XX._pickWithRayInverseMatrix, XX … [truncated]
-     }
- 
-     function BX(XX, RX) {
-       let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
-         fX = arguments.length > 3 ? arguments[3] : void 0,
-         nX = arguments.length > 4 ? arguments[4] : void 0;
-       fX || (fX = XX.getWorldMatrix()), RX.length = CX, nX ? RX.origin.YV(nX) : RX.origin.YV(XX.position);
-       const AX = aX.m.tG[2];
-       AX.set(0, 0, XX._scene.useRightHandedSystem ? -1 : 1);
-       const oX = aX.m.tG[3];
-       return aX.r.TransformNormalToRef(AX, fX, oX), aX.r.NormalizeToRef(oX, RX.direction), RX
-     }
- 
- ... (2931 more removed lines; see GitHub link above)
+     class wC extends nC {
+       get alphaMode() {
+         return this.postProcess.alphaMode
```

#### 62. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3562-L3598` → after: `L665-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L665-L666) · [Before (L3562-L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3562-L3598)

```diff
-       _getWrapper(XX) {
-         var RX;
-         const CX = this._getCustomDrawWrapper(XX);
-         if (CX?.effect) return CX;
-         const fX = [];
-         this.fillDefines(fX, XX);
-         const nX = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
-           AX = MR.d._PrepareStringDefines(nX, fX),
-           oX = AX ? MR.d.GetConfiguration(nX) : void 0;
-         let iX = this._drawWrappers[nX];
-         iX || (iX = this._drawWrappers[nX] = [], 0 === nX || this._renderPassObserver || (this._renderPassObserver = ((RX = this._engine)._onReleaseRenderPassObservable ?? (RX._onReleaseRenderPassObservable = new aX.d)).add((XX => {
-           const RX = this._drawWrappers[XX];
-           if (RX) {
-             for (const XX of RX) XX?.dispose();
-             delete this._drawWrappers[XX]
-           }
- ... (21 more removed lines; see GitHub link above)
+       set alphaMode(CC) {
+         this.postProcess.alphaMode = CC
```

#### 63. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3600-L3610` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L668-L669) · [Before (L3600-L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3600-L3610)

```diff
-       _bindGeometryRendering(XX) {
-         const RX = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
-           CX = MR.d.GetConfiguration(RX);
-         if (!CX?._defines) return;
-         XX.setFloat("objectId", 0), XX.setInt("meshBlendTag", 0);
-         const fX = this._scene?.activeCamera;
-         if (XX.setFloat2("cameraInfo", fX?.minZ ?? 0, fX?.maxZ ?? 1), this.isLocal && void 0 !== CX.defines.PREPASS_LOCAL_POSITION_INDEX) {
-           XX.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
-           const RX = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || nX.r.ZeroReadOnly, nX.m.tG[0]);
-           XX.setVector3("geometryWorldOffset", RX)
-         }
+       get drawWrapper() {
+         return this._postProcessDrawWrapper
```

#### 64. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3612-L3639` → after: `L671-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L671-L672) · [Before (L3612-L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3612-L3639)

```diff
-       animate() {
-         let XX, RX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this._started && !this.paused) {
-           if (!RX && this._scene) {
-             if (!this.isReady()) return;
-             if (this._currentRenderId === this._scene.getFrameId()) return;
-             this._currentRenderId = this._scene.getFrameId()
-           }
-           if (this._scaledUpdateSpeed = this.updateSpeed * (RX ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) XX = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
-           else {
-             const RX = this._calculateEmitRate();
-             XX = RX * this._scaledUpdateSpeed | 0, this._newPartsExcess += RX * this._scaledUpdateSpeed - XX
-           }
-           if (this._newPartsExcess > 1 && (XX += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? XX = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopD … [truncated]
-             let XX = 0;
-             for (let RX = 0; RX < this._particles.length; RX++) {
- ... (12 more removed lines; see GitHub link above)
+       constructor(CC, DC, lC) {
+         super(CC, DC), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = lC, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
```

#### 65. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3641-L3642` → after: `L674-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L674-L675) · [Before (L3641-L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3641-L3642)

```diff
-       _initFixedCapacitySnapshotData() {
-         return !this._useFixedCapacityForSnapshot && (this._useFixedCapacityForSnapshot = !0, this._vertexData.fill(0), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer?.updateDirectly(this._vertexData, 0, this._capacity), !0)
+       isReady() {
+         return this.postProcess.isReady()
```

#### 66. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3644-L3647` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L677-L678) · [Before (L3644-L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3644-L3647)

```diff
-       _clearFixedCapacitySnapshotData() {
-         if (!this._useFixedCapacityForSnapshot || !this._vertexBuffer || 0 === this._fixedCapacityHighWaterMark) return;
-         const XX = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
-         this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * XX), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
+       getClassName() {
+         return "FrameGraphPostProcessTask"
```

#### 67. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3649-L3654` → after: `L680-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L680-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L680-L700) · [Before (L3649-L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3649-L3654)

```diff
-       _calculateEmitRate() {
-         let XX = this.emitRate;
-         if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
-           const RX = this._actualFrame / this.targetStopDuration;
-           fX.j.GetCurrentGradient(RX, this._emitRateGradients, ((RX, CX, fX) => {
-             RX !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = CX.getFactor(), this._currentEmitRateGradient = RX), XX = (0, PX.Lerp)(this._currentEmitRate1, this._currentEmitRate2, fX)
+       record() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           DC = arguments.length > 1 ? arguments[1] : void 0,
+           lC = arguments.length > 2 ? arguments[2] : void 0;
+         if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
+         const oC = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
+         if (oC && (oC.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, oC), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentText … [truncated]
+           const CC = this._frameGraph.textureManager.getTextureAbsoluteDimensions(oC);
+           this._sourceWidth = CC.width, this._sourceHeight = CC.height
+         }
+         const aC = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
+         this._outputWidth = aC.size.width, this._outputHeight = aC.size.height;
+         const PC = this._frameGraph.addRenderPass(this.name);
+         if (PC.depthReadOnly = this.depthReadOnly, PC.stencilReadOnly = this.stencilReadOnly, PC.addDependencies(this.sourceTexture), PC.setRenderTarget(this.outputTexture), PC.setRenderTargetDepth(this.depthAttachmentTexture), PC.setExecuteFunc((CC => {
+             CC.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && CC.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), DC?.(CC), this.viewport && CC.setViewport(this.viewport), CC.applyFullScreenEffect(this._postProcessDrawWra … [truncated]
+               void 0 !== this.sourceTexture && CC.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), lC?.(CC), this.postProcess.bind()
+ ... (5 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3714-L3721` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L706) · [Before (L3714-L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3714-L3721)

```diff
-         let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), … [truncated]
-           const XX = this._scene.mJ.indexOf(this);
-           XX > -1 && this._scene.mJ.splice(XX, 1), this._scene._activeParticleSystems.dispose()
-         }
-         this.vx.notifyObservers(this), this.vx.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
+         this.postProcess.dispose(), super.dispose()
```

#### 69. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3724-L3753` → after: `L709-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L709-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L709-L711) · [Before (L3724-L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3724-L3753)

```diff
-     UR.ForceGLSL = !1;
-     var FR, xR = CX(38593);
-     ! function(XX) {
-       XX[XX.ATTACHED = 0] = "ATTACHED", XX[XX.END = 1] = "END"
-     }(FR || (FR = {}));
-     class yR {
-       constructor(XX) {
-         if (this.particleSystem = XX, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !XX.emitter || !XX.emitter.dispose) {
-           const RX = (0, xR.e)("BABYLON.AbstractMesh");
-           XX.emitter = new RX("SubemitterSystemEmitter", XX.Bx()), XX._disposeEmitterOnDispose = !0
-         }
-       }
-       clone() {
-         let XX = this.particleSystem.emitter;
-         if (XX) {
-           if (XX instanceof nX.r) XX = XX.clone();
- ... (14 more removed lines; see GitHub link above)
+     class uC extends wC {
+       constructor(CC, DC, lC) {
+         super(CC, DC, lC || new bC(CC, DC.engine))
```

#### 70. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3755-L3758` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L713-L714) · [Before (L3755-L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3755-L3758)

```diff
-       static Parse(XX, RX, CX) {
-         const fX = XX.particleSystem,
-           aX = new yR(yR._ParseParticleSystem(fX, RX, CX, !0));
-         return aX.type = XX.type, aX.inheritDirection = XX.inheritDirection, aX.inheritedVelocityAmount = XX.inheritedVelocityAmount, aX.particleSystem._isSubEmitter = !0, aX
+       getClassName() {
+         return "FrameGraphFXAATask"
```

#### 71. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3760-L3761` → after: `L716-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L716-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L716-L721) · [Before (L3760-L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3760-L3761)

```diff
-       dispose() {
-         this.particleSystem.dispose()
+       record() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           DC = arguments.length > 1 ? arguments[1] : void 0,
+           lC = arguments.length > 2 ? arguments[2] : void 0;
+         const oC = super.record(CC, DC, lC);
+         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, oC
```

#### 72. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3764-L3792` → after: `L724-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L724-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L724-L727) · [Before (L3764-L3792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3764-L3792)

```diff
-     var kR = CX(41880),
-       mR = CX(41994);
-     const vR = () => {};
-     class KR {
-       constructor() {
-         this.particlePositionGenerator = vR, this.particleDestinationGenerator = vR, this.particleDirectionGenerator = vR
-       }
-       startDirectionFunction(XX, RX, CX, fX) {
-         const aX = nX.m.tG[0];
-         if (this.particleDirectionGenerator && this.particleDirectionGenerator !== vR) this.particleDirectionGenerator(-1, CX, aX);
-         else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== vR) {
-           this.particleDestinationGenerator(-1, CX, aX);
-           const XX = nX.m.tG[1];
-           aX.subtractToRef(CX.position, XX), XX.scaleToRef(1 / CX.lifeTime, aX)
-         } else aX.set(0, 0, 0);
-         fX ? RX.YV(aX) : nX.r.TransformNormalToRef(aX, XX, RX)
- ... (13 more removed lines; see GitHub link above)
+     var jC = lC(54699);
+     class SC extends wC {
+       constructor(CC, DC, lC) {
+         super(CC, DC, lC || new jC.f(CC, DC.engine))
```

#### 73. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3795-L3802` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L730) · [Before (L3795-L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3795-L3802)

```diff
-         return "CustomParticleEmitter"
-       }
-       serialize() {
-         const XX = {};
-         return XX.type = this.getClassName(), XX.particlePositionGenerator = this.particlePositionGenerator, XX.particleDestinationGenerator = this.particleDestinationGenerator, XX
-       }
-       parse(XX) {
-         XX.particlePositionGenerator && (this.particlePositionGenerator = XX.particlePositionGenerator), XX.particleDestinationGenerator && (this.particleDestinationGenerator = XX.particleDestinationGenerator)
+         return "FrameGraphPassTask"
```

#### 74. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3805-L3807` → after: `L733-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L733-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L733-L737) · [Before (L3805-L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3805-L3807)

```diff
-     const qR = nX.r.Zero(),
-       lR = nX.r.Zero(),
-       YR = nX.r.Zero();
+     var BC = lC(42644),
+       sC = lC(42724),
+       ZC = lC(42701),
+       UC = lC(42796),
+       TC = lC(39268);
```

#### 75. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3809-L3834` → after: `L739-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L739-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L739-L743) · [Before (L3809-L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3809-L3834)

```diff
-       constructor() {
-         this.strength = 0, this.position = nX.r.Zero()
-       }
-       _processParticle(XX, RX) {
-         this.position.subtractToRef(XX.position, qR);
-         const CX = qR.lengthSquared() + 1;
-         qR.normalize().scaleToRef(this.strength / CX, lR), lR.scaleToRef(RX._tempScaledUpdateSpeed, YR), XX.direction.addInPlace(YR)
-       }
-       serialize() {
-         return {
-           position: this.position.CaX(),
-           strength: this.strength
-         }
-       }
-     }
-     const IR = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationC … [truncated]
- ... (10 more removed lines; see GitHub link above)
+       getRenderCamera(CC) {
+         if (this._renderCamera) return this._renderCamera;
+         {
+           let DC;
+           return DC = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, CC && DC && DC.isRigCamera ? DC.rigParent : DC
```

#### 76. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3837-L3866` → after: `L746-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L746-L747) · [Before (L3837-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3837-L3866)

```diff
-       get source() {
-         return this._source
-       }
-       get isNodeGenerated() {
-         return null !== this._source
-       }
-       get flowMap() {
-         return this._flowMap
-       }
-       set flowMap(XX) {
-         this._flowMap !== XX && (this._flowMap = XX, this._flowMapUpdate && (VR(this._flowMapUpdate), this._flowMapUpdate = null), XX && (this._flowMapUpdate = {
-           process: XX => {
-             const RX = this.Bx()?.getTransformMatrix();
-             this._flowMap._processParticle(XX, this.flowMapStrength * this._tempScaledUpdateSpeed, RX)
-           },
-           previousItem: null,
- ... (14 more removed lines; see GitHub link above)
+       setRenderCamera(CC) {
+         this._renderCamera = CC
```

#### 77. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3868-L3870` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L749-L750) · [Before (L3868-L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3868-L3870)

```diff
-       start() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
-         this.canStart() && super.start(XX)
+       _getSharedGizmoLight() {
+         return this._sharedGizmoLight || (this._sharedGizmoLight = new UC.d("shared gizmo light", new vC.k(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = TC.e.Gray()), this._sharedGizmoLight
```

#### 78. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3872-L3874` → after: `L752-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L752-L753) · [Before (L3872-L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3872-L3874)

```diff
-       _prepareSubEmitterInternalArray() {
-         if (this._subEmitters = new Array, this.subEmitters)
-           for (const XX of this.subEmitters) XX instanceof wR ? this._subEmitters.push([new yR(XX)]) : XX instanceof yR ? this._subEmitters.push([XX]) : XX instanceof Array && this._subEmitters.push(XX)
+       static get DefaultUtilityLayer() {
+         return null == dC._DefaultUtilityLayer ? dC._CreateDefaultUtilityLayerFromScene(LC.b.LastCreatedScene) : dC._DefaultUtilityLayer
```

#### 79. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3876-L3880` → after: `L755-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L755-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L755-L758) · [Before (L3876-L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3876-L3880)

```diff
-       _stopSubEmitters() {
-         if (this.activeSubSystems) {
-           for (const XX of this.activeSubSystems) XX.stop(!0);
-           this.activeSubSystems = []
-         }
+       static _CreateDefaultUtilityLayerFromScene(CC) {
+         return dC._DefaultUtilityLayer = new dC(CC), dC._DefaultUtilityLayer.originalScene.DH.addOnce((() => {
+           dC._DefaultUtilityLayer = null
+         })), dC._DefaultUtilityLayer
```

#### 80. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3882-L3884` → after: `L760-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L760-L761) · [Before (L3882-L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3882-L3884)

```diff
-       _removeFromRoot() {
-         if (!this._rootParticleSystem) return;
-         const XX = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== XX && this._rootParticleSystem.activeSubSystems.splice(XX, 1), this._rootParticleSystem = null
+       static get DefaultKeepDepthUtilityLayer() {
+         return null == dC._DefaultKeepDepthUtilityLayer ? dC._CreateDefaultKeepUtilityLayerFromScene(LC.b.LastCreatedScene) : dC._DefaultKeepDepthUtilityLayer
```

#### 81. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3886-L3887` → after: `L763-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L763-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L763-L766) · [Before (L3886-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3886-L3887)

```diff
-       _preStart() {
-         this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
+       static _CreateDefaultKeepUtilityLayerFromScene(CC) {
+         return dC._DefaultKeepDepthUtilityLayer = new dC(CC), dC._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, dC._DefaultKeepDepthUtilityLayer.originalScene.DH.addOnce((() => {
+           dC._DefaultKeepDepthUtilityLayer = null
+         })), dC._DefaultKeepDepthUtilityLayer
```

#### 82. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3889-L3890` → after: `L768-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L768-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L768-L803) · [Before (L3889-L3890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3889-L3890)

```diff
-       _postStop(XX) {
-         XX && this._stopSubEmitters()
+       constructor(CC) {
+         let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this.originalScene = CC, this.handleEvents = DC, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.process … [truncated]
+           virtual: !0,
+           useFloatingOrigin: CC.floatingOriginMode
+         }), this.utilityLayerScene.useRightHandedSystem = CC.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), DC && (this._originalPointerObserver = CC.onPrePoi … [truncated]
+           if (!this.utilityLayerScene.activeCamera) return;
+           if (!this.pickingEnabled) return;
+           if (!this.processAllEvents && DC.type !== sC.c.POINTERMOVE && DC.type !== sC.c.POINTERUP && DC.type !== sC.c.POINTERDOWN && DC.type !== sC.c.POINTERDOUBLETAP) return;
+           this.utilityLayerScene.pointerX = CC.pointerX, this.utilityLayerScene.pointerY = CC.pointerY;
+           const lC = DC.event;
+           if (CC.isPointerCaptured(lC.pointerId)) return void(this._pointerCaptures[lC.pointerId] = !1);
+           const oC = lC => {
+               let oC;
+               if (DC.nearInteractionPickingInfo) oC = DC.nearInteractionPickingInfo.pickedMesh.YV() == lC ? DC.nearInteractionPickingInfo : new ZC.d;
+ ... (20 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3892-L3901` → after: `L805-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L805-L806) · [Before (L3892-L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3892-L3901)

```diff
-       _prepareParticle(XX) {
-         if (this._subEmitters && this._subEmitters.length > 0) {
-           const RX = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
-           XX._properties.attachedSubEmitters = [];
-           for (const CX of RX)
-             if (0 === CX.type) {
-               const RX = CX.clone();
-               XX._properties.attachedSubEmitters.push(RX), RX.particleSystem.start()
-             }
-         }
+       _notifyObservers(CC, DC, lC) {
+         CC.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new sC.i(CC.type, CC.event, DC), CC.type), this._lastPointerEvents[lC.pointerId] = !0)
```

#### 84. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3903-L3915` → after: `L808-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L808-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L808-L812) · [Before (L3903-L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3903-L3915)

```diff
-       _onDispose() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), XX && this.particles)
-           for (const CX of this.particles)
-             if (CX._properties.attachedSubEmitters)
-               for (let XX = CX._properties.attachedSubEmitters.length - 1; XX >= 0; XX -= 1) CX._properties.attachedSubEmitters[XX].dispose();
-         if (RX && this.activeSubSystems)
-           for (let CX = this.activeSubSystems.length - 1; CX >= 0; CX -= 1) this.activeSubSystems[CX].dispose();
-         if (this._subEmitters && this._subEmitters.length) {
-           for (let XX = 0; XX < this._subEmitters.length; XX++)
-             for (const RX of this._subEmitters[XX]) RX.dispose();
-           this._subEmitters = [], this.subEmitters = []
+       render() {
+         if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
+           const CC = this.utilityLayerScene.activeCamera.YV(),
+             DC = this.utilityLayerScene.activeCamera;
+           DC._scene = this.utilityLayerScene, DC.leftCamera && (DC.leftCamera._scene = this.utilityLayerScene), DC.rightCamera && (DC.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), DC._scene = CC, DC.leftCamera && (DC.leftCamera._scene = CC), DC. … [truncated]
```

#### 85. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L3919-L4011` → after: `L815-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L815-L816) · [Before (L3919-L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L3919-L4011)

```diff
-       static _Parse(XX, RX, CX, fX) {
-         let aX;
-         aX = CX instanceof kR.e ? null : CX;
-         const AX = (0, xR.e)("BABYLON.Texture");
-         if (AX && aX)
-           if (XX.texture) RX.particleTexture = AX.Parse(XX.texture, aX, fX);
-           else if (XX.textureName) {
-           const CX = XX.textureSettings;
-           if (RX.particleTexture = new AX(fX + XX.textureName, aX, !1, void 0 === XX.invertY || XX.invertY, CX ? CX.samplingMode : void 0), RX.particleTexture.name = XX.textureName, CX) {
-             const XX = RX.particleTexture;
-             for (const RX of IR) void 0 !== CX[RX] && (XX[RX] = CX[RX])
-           }
-         }
-         if (XX.emitterId || 0 === XX.emitterId || void 0 !== XX.emitter ? (XX.emitterId || 0 === XX.emitterId) && aX ? (RX.emitter = aX.getLastMeshById(XX.emitterId), RX.emitter || (RX.emitter = nX.r.Zero())) : RX.emitter = nX.r.FromArray(XX.emitter) : RX.emitter = nX.r.Zero(), R … [truncated]
-           for (let CX = 0; CX < XX.animations.length; CX++) {
-             const fX = XX.animations[CX],
- ... (77 more removed lines; see GitHub link above)
+       dispose() {
+         this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.DH.remove(this._sceneDisposeObserver), this._originalPointerObserver && t … [truncated]
```

#### 86. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4013-L4038` → after: `L818-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L818-L819) · [Before (L4013-L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L4013-L4038)

```diff
-       static Parse(XX, RX, CX) {
-         let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           aX = arguments.length > 4 ? arguments[4] : void 0;
-         const AX = XX.name;
-         let oX, iX, LX = null,
-           dX = null;
-         if (RX instanceof kR.e ? oX = RX : (iX = RX, oX = iX.gG()), XX.customShader && (0, kX.b)(oX.createEffectForParticles)) {
-           dX = XX.customShader;
-           const RX = dX.shaderOptions.defines.length > 0 ? dX.shaderOptions.defines.join("\n") : "";
-           LX = oX.createEffectForParticles(dX.shaderPath.fragmentElement, dX.shaderOptions.uniforms, dX.shaderOptions.samplers, RX)
-         }
-         const hX = new wR(AX, aX || XX.dh, RX, LX, XX.isAnimationSheetEnabled);
-         if (hX.customShader = dX, hX._rootUrl = CX, XX.id && (hX.id = XX.id), XX.subEmitters) {
-           hX.subEmitters = [];
-           for (const fX of XX.subEmitters) {
-             const XX = [];
- ... (10 more removed lines; see GitHub link above)
+       _updateCamera() {
+         this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
```

#### 87. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4040-L4055` → after: `L821-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L821-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L821-L842) · [Before (L4040-L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L4040-L4055)

```diff
-       serialize() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const RX = {};
-         if (wR._Serialize(RX, this, XX), RX.textureMask = this.textureMask.CaX(), RX.customShader = this.customShader, RX.preventAutoStart = this.preventAutoStart, RX.worldOffset = this.worldOffset.CaX(), this.metadata && (RX.metadata = this.metadata), this.subEmitters) {
-           RX.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
-           for (const CX of this._subEmitters) {
-             const fX = [];
-             for (const RX of CX) RX.particleSystem.doNotSerialize || fX.push(RX.serialize(XX));
-             RX.subEmitters.push(fX)
-           }
-         }
-         if (this._attractors && this._attractors.length) {
-           RX.attractors = [];
-           for (const XX of this._attractors) RX.attractors.push(XX.serialize())
-         }
-         return RX
+     }
+     dC._DefaultUtilityLayer = null, dC._DefaultKeepDepthUtilityLayer = null;
+     const MC = {
+       FindMainCamera: function(CC) {
+         return CC.findMainCamera()
+       },
+       FindMainObjectRenderer: function(CC) {
+         return CC.findMainObjectRenderer()
+       },
+       CreateUtilityLayerRenderer: function(CC) {
+         let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const lC = CC.mr,
+           oC = new dC(lC, DC, !0);
+         oC.utilityLayerScene.activeCamera = lC.activeCamera;
+         let aC = MC.FindMainCamera(lC.frameGraph);
+         !aC && lC.cameras.length > 0 && (aC = lC.cameras[0]), aC && (oC.setRenderCamera(aC), oC.utilityLayerScene.activeCamera = aC);
+ ... (6 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4057-L4196` → after: `L844-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L844-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L844-L864) · [Before (L4057-L4196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L4057-L4196)

```diff
-       static _Serialize(XX, RX, CX) {
-         if (XX.name = RX.name, XX.id = RX.id, XX.dh = RX.getCapacity(), XX.disposeOnStop = RX.disposeOnStop, XX.manualEmitCount = RX.manualEmitCount, RX.emitter.position) {
-           const CX = RX.emitter;
-           XX.emitterId = CX.id
-         } else {
-           const CX = RX.emitter;
-           XX.emitter = CX.CaX()
-         }
-         if (RX.particleEmitterType && (XX.particleEmitterType = RX.particleEmitterType.serialize()), RX.particleTexture)
-           if (CX) XX.texture = RX.particleTexture.serialize();
-           else {
-             const CX = RX.particleTexture;
-             XX.textureName = RX.particleTexture.name, XX.invertY = !!CX._invertY;
-             const fX = {};
-             for (const XX of IR) fX[XX] = CX[XX];
-             fX.samplingMode = CX.samplingMode, XX.textureSettings = fX
- ... (124 more removed lines; see GitHub link above)
+     };
+     let IC = null;
+ 
+     function eC(CC, DC, lC, oC) {
+       let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
+         PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         AC = arguments.length > 6 ? arguments[6] : void 0,
+         KC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         LC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
+       const {
+         height: vC,
+         width: bC
+       } = VC(CC, DC, lC);
+       if (!vC || !bC) return void hC.c.Error("Invalid 'size' parameter !");
+       const cC = DC.YV();
+       let QC = cC.activeCamera !== DC;
+ ... (5 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4198-L4213` → after: `L866-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L866-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L866-L977) · [Before (L4198-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L4198-L4213)

```diff
-           XX.limitVelocityGradients = [];
-           for (const RX of GX) {
-             const CX = {
-               gradient: RX.gradient,
-               factor1: RX.factor1
-             };
-             void 0 !== RX.factor2 ? CX.factor2 = RX.factor2 : CX.factor2 = RX.factor1, XX.limitVelocityGradients.push(CX)
-           }
-           XX.limitVelocityDamping = RX.limitVelocityDamping
-         }
-         RX.noiseTexture && (XX.noiseTexture = RX.noiseTexture.serialize())
-       }
-       clone(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const fX = {
-           ...this._customWrappers
+           const DC = new Blob([CC]);
+           kC.j.DownloadBlob(DC), oC && oC("")
+         } else oC && oC(CC)
+       }), aC, 1, CC.getCreationOptions().antialias, void 0, void 0, void 0, void 0, AC) : CC.onEndFrameObservable.addOnce((() => {
+         IC || (IC = document.createElement("canvas")), IC.width = bC, IC.height = vC;
+         const DC = IC.getContext("2d"),
+           lC = CC.getRenderingCanvas();
+         if (!DC || !lC) return void hC.c.Error("Failed to create screenshot. Rendering context or rendering canvas is not available.");
+         const QC = lC.width,
+           rC = lC.height,
+           yC = IC.width,
+           iC = IC.height,
+           XC = yC / QC,
+           RC = iC / rC,
+           EC = KC ? Math.max(XC, RC) : Math.min(XC, RC),
+           xC = QC * EC,
+ ... (96 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4215-L4228` → after: `L979-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L979-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L979-L1003) · [Before (L4215-L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L4215-L4228)

```diff
-         let aX = null;
-         const nX = this._engine;
-         if ((0, kX.b)(nX.createEffectForParticles) && null != this.customShader) {
-           aX = this.customShader;
-           const XX = aX.shaderOptions.defines.length > 0 ? aX.shaderOptions.defines.join("\n") : "",
-             RX = nX.createEffectForParticles(aX.shaderPath.fragmentElement, aX.shaderOptions.uniforms, aX.shaderOptions.samplers, XX);
-           fX[0] ? fX[0].effect = RX : this.setCustomEffect(RX, 0)
-         }
-         const AX = this.serialize(CX),
-           oX = !1 === CX && this.particleTexture ? this.particleTexture.clone() : null;
-         oX && (AX.textureName = void 0);
-         const iX = wR.Parse(AX, this._scene || this._engine, this._rootUrl);
-         return iX.name = XX, iX.customShader = aX, iX._customWrappers = fX, oX && (iX.particleTexture = oX), void 0 === RX && (RX = this.emitter), this.noiseTexture && (iX.noiseTexture = this.noiseTexture.clone()), iX.emitter = RX, this.preventAutoStart || iX.start(), iX
-       }
+       if (vC) {
+         const CC = new cC("antialiasing", 1, uC.activeCamera);
+         dC.addPostProcess(CC), CC.autoClear = !0, CC.onEffectCreatedObservable.addOnce((CC => {
+           CC.isReady() ? IC() : CC.onCompiled = () => {
+             IC()
+           }
+         }))
+       } else IC()
+     }
+     async function JC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
+         aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         AC = arguments.length > 6 ? arguments[6] : void 0,
+         KC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         LC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+ ... (9 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4230-L4255` → after: `L1005-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L1005-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L1005-L1077) · [Before (L4230-L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L4230-L4255)

```diff
-     wR.BILLBOARDMODE_Y = 2, wR.BILLBOARDMODE_ALL = 7, wR.BILLBOARDMODE_STRETCHED = 8, wR.BILLBOARDMODE_STRETCHED_LOCAL = 9;
-     let HR = !1;
-     HR || (HR = !0, yR._ParseParticleSystem = wR.Parse)
-   },
-   54028: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       SkyMaterial: () => TX,
-       _MaxColorValueForRenderTarget: () => QX
-     });
-     var fX = CX(41969),
-       aX = CX(41975),
-       nX = CX(41994),
-       AX = CX(38542),
-       oX = CX(42256),
-       iX = CX(42316),
-       LX = CX(53972),
- ... (10 more removed lines; see GitHub link above)
+     async function OC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
+         aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         AC = arguments.length > 6 ? arguments[6] : void 0,
+         KC = arguments.length > 7 ? arguments[7] : void 0,
+         LC = arguments.length > 8 ? arguments[8] : void 0,
+         vC = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
+         bC = arguments.length > 10 ? arguments[10] : void 0;
+       const cC = CC.engine,
+         hC = CC.textureManager,
+         {
+           height: kC,
+           width: rC,
+           finalWidth: yC,
+           finalHeight: XC
+ ... (57 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4259-L4266` → after: `L1095-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L1095-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L1095-L1108) · [Before (L4259-L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L4259-L4266)

```diff
-     function QX(XX) {
-       switch (XX) {
-         case LX.d.TEXTURETYPE_HALF_FLOAT:
-           return 65504;
-         case LX.d.TEXTURETYPE_FLOAT:
-           return 3e38;
-         default:
-           return 1
+     function VC(CC, DC, lC) {
+       let oC = 0,
+         aC = 0,
+         PC = 0,
+         AC = 0;
+       if ("object" === typeof lC) {
+         const KC = lC.precision ? Math.abs(lC.precision) : 1;
+         lC.width && lC.height ? (oC = lC.height * KC, aC = lC.width * KC) : lC.width && !lC.height ? (aC = lC.width * KC, oC = Math.round(aC / CC.getAspectRatio(DC))) : lC.height && !lC.width ? (oC = lC.height * KC, aC = Math.round(oC * CC.getAspectRatio(DC))) : (aC = Math.round( … [truncated]
+       } else isNaN(lC) || (oC = lC, aC = lC, PC = lC, AC = lC);
+       return aC && (aC = Math.floor(aC)), oC && (oC = Math.floor(oC)), PC && (PC = Math.floor(PC)), AC && (AC = Math.floor(AC)), {
+         height: 0 | oC,
+         width: 0 | aC,
+         finalWidth: 0 | PC,
+         finalHeight: 0 | AC
```

#### 93. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4269-L4594` → after: `L1111-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L1111-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/278.js#L1111-L1126) · [Before (L4269-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/278.js#L4269-L4594)

```diff
-     let TX = (() => {
-       var XX;
-       let RX, oX, LX, hX, TX, uX, jX, SX, zX, WX, ZX, JX, pX, BX, VX, MX = iX.d,
-         UX = [],
-         FX = [],
-         xX = [],
-         yX = [],
-         kX = [],
-         mX = [],
-         vX = [],
-         KX = [],
-         qX = [],
-         lX = [],
-         YX = [],
-         DX = [],
-         IX = [],
- ... (310 more removed lines; see GitHub link above)
+     const HC = {
+       CreateScreenshot: eC,
+       CreateScreenshotAsync: qC,
+       CreateScreenshotWithResizeAsync: tC,
+       CreateScreenshotUsingRenderTarget: FC,
+       CreateScreenshotUsingRenderTargetAsync: JC,
+       CreateScreenshotForFrameGraphAsync: OC
+     };
+     let WC = !1;
+ 
+     function mC() {
+       if (WC) return;
+       WC = !0;
+       kC.j.CreateScreenshot = eC, kC.j.CreateScreenshotAsync = qC, kC.j.CreateScreenshotUsingRenderTarget = FC, kC.j.CreateScreenshotUsingRenderTargetAsync = JC
+     }
+     mC()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L163` → after: `L4-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/279.js#L4-L72) · [Before (L4-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/279.js#L4-L163)

```diff
-   43105: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => AX,
-       d: () => cX,
-       f: () => LX
-     });
-     var fX, aX = CX(38584),
-       nX = CX(38547);
-     ! function(XX) {
-       XX[XX.CW = 0] = "CW", XX[XX.CCW = 1] = "CCW"
-     }(fX || (fX = {}));
-     class AX {
-       static Interpolate(XX, RX, CX, fX, aX) {
-         if (0 === XX) return 0;
-         const nX = 1 - 3 * fX + 3 * RX,
-           AX = 3 * fX - 6 * RX,
- ... (144 more removed lines; see GitHub link above)
+   39847: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => aC
+     });
+     var oC = lC(39854);
+     class aC {
+       static GetPlanes(CC) {
+         const DC = [];
+         for (let lC = 0; lC < 6; lC++) DC.push(new oC.c(0, 0, 0, 0));
+         return aC.GetPlanesToRef(CC, DC), DC
+       }
+       static GetNearPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] + lC[2], DC.normal.y = lC[7] + lC[6], DC.normal.z = lC[11] + lC[10], DC.d = lC[15] + lC[14], DC.normalize()
+       }
+       static GetFarPlaneToRef(CC, DC) {
+ ... (53 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L165-L300` → after: `L74-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L74-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/279.js#L74-L138) · [Before (L165-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/279.js#L165-L300)

```diff
-         for (let CX = XX - 1, fX = 0; fX < XX; CX = fX++) RX += this._points[CX].x * this._points[fX].y - this._points[fX].x * this._points[CX].y;
-         return .5 * RX
-       }
-       getPoints() {
-         return this._points
-       }
-       getPointAtLengthPosition(XX) {
-         if (XX < 0 || XX > 1) return nX.n.Zero();
-         const RX = XX * this.length();
-         let CX = 0;
-         for (let fX = 0; fX < this._points.length; fX++) {
-           const XX = (fX + 1) % this._points.length,
-             aX = this._points[fX],
-             AX = this._points[XX].subtract(aX),
-             oX = AX.length() + CX;
-           if (RX >= CX && RX <= oX) {
- ... (120 more removed lines; see GitHub link above)
+         return 0 !== CC && (DC = 1 / CC), this.normal.x *= DC, this.normal.y *= DC, this.normal.z *= DC, this.d *= DC, this
+       }
+       transform(CC) {
+         const DC = aC._TmpMatrix;
+         CC.invertToRef(DC);
+         const lC = DC.m,
+           oC = this.normal.x,
+           PC = this.normal.y,
+           AC = this.normal.z,
+           KC = this.d,
+           LC = oC * lC[0] + PC * lC[1] + AC * lC[2] + KC * lC[3],
+           vC = oC * lC[4] + PC * lC[5] + AC * lC[6] + KC * lC[7],
+           bC = oC * lC[8] + PC * lC[9] + AC * lC[10] + KC * lC[11],
+           cC = oC * lC[12] + PC * lC[13] + AC * lC[14] + KC * lC[15];
+         return new aC(LC, vC, bC, cC)
+       }
+ ... (49 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L333` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/279.js#L171) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/279.js#L333)

```diff
-             fX.e.Warn(iX.message)
+             oC.c.Warn(LC.message)
```

#### 4. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L339` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/279.js#L177-L183) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/279.js#L339)

```diff
-   40278: (XX, RX, CX) => {
+   40003: (CC, DC, lC) => {
+     function oC() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (CC => {
+         const DC = 16 * Math.random() | 0;
+         return ("x" === CC ? DC : 3 & DC | 8).toString(16)
+       }))
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L362` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/279.js#L211) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/279.js#L362)

```diff
-         const RX = XX => XX < 10 ? "0" + XX : "" + XX,
+         const DC = CC => CC < 10 ? "0" + CC : "" + CC,
```

#### 6. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L377` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/279.js#L226) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/279.js#L377)

```diff
-         const iX = `<div style='color:${AX.color}'>${nX}</div><br>`;
+         const LC = `<div style='color:${AC.color}'>${PC}</div><br>`;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L2)

```diff
- export const ids = [280];
+ export const ids = [279, 280];
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L40` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L4-L11) · [Before (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L4-L40)

```diff
-   40789: (XX, RX, CX) => {
-     function fX(XX) {
-       return void 0 === XX ? void 0 : [XX[0], XX[1], XX[2]]
-     }
- 
-     function aX(XX) {
-       const RX = XX.particles;
-       return {
-         opts: {
-           texture: RX.texture,
-           dh: RX.dh,
-           minLifeTime: RX.minLifeTime,
-           maxLifeTime: RX.maxLifeTime,
-           minSize: RX.minSize,
-           maxSize: RX.maxSize,
-           minEmitPower: RX.minEmitPower,
- ... (21 more removed lines; see GitHub link above)
+   65035: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       RegisterShaderMaterial: () => oC.b,
+       ShaderMaterial: () => oC.o,
+       ShaderMaterialCreateFromSnippetAsync: () => oC.d,
+       ShaderMaterialParse: () => oC.m,
+       ShaderMaterialParseFromFileAsync: () => oC.h,
+       ShaderMaterialParseFromSnippetAsync: () => oC.l
```

#### 3. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L42-L57` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L13-L14) · [Before (L42-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L42-L57)

```diff
-     var fX = CX(219);
-     const aX = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2" … [truncated]
-       nX = "PetRoot";
-     let AX = JSON.parse('{"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset … [truncated]
-       oX = aX;
-     new Map, new Map;
- 
-     function iX(XX) {
-       var RX;
-       return null !== (RX = (0, fX.d)(AX, XX)) && void 0 !== RX ? RX : null
-     }
- 
-     function LX(XX) {
-       var RX;
-       return null !== (RX = (0, fX.d)(oX, XX)) && void 0 !== RX ? RX : null
-     }
+     var oC = lC(43001);
+     (0, oC.b)()
```

#### 4. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L59` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L16) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L59)

```diff
-   40795: (XX, RX, CX) => {
+   39847: (CC, DC, lC) => {
```

#### 5. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L61-L63` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L18) · [Before (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L61-L63)

```diff
-       c: () => fX,
-       e: () => aX,
-       i: () => nX
+       c: () => aC
```

#### 6. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L66-L106` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L22-L25) · [Before (L66-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L66-L106)

```diff
-       constructor() {
-         this.pose = {
-           pos: [0, 0, 0],
-           yaw: 0,
-           mode: "flying",
-           seated: !1,
-           clip: void 0
-         }, this.Ue = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
-       }
-       step(XX) {
-         var RX;
-         const {
-           feet: CX,
-           heading: fX,
-           tuning: AX
-         } = XX, oX = Math.min(Math.max(XX.dt, 0), .1), {
- ... (25 more removed lines; see GitHub link above)
+       static GetPlanes(CC) {
+         const DC = [];
+         for (let lC = 0; lC < 6; lC++) DC.push(new oC.c(0, 0, 0, 0));
+         return aC.GetPlanesToRef(CC, DC), DC
```

#### 7. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L108-L109` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L27-L29) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L108-L109)

```diff
-       reset() {
-         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
+       static GetNearPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] + lC[2], DC.normal.y = lC[7] + lC[6], DC.normal.z = lC[11] + lC[10], DC.d = lC[15] + lC[14], DC.normalize()
```

#### 8. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L111-L112` → after: `L31-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L31-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L31-L57) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L111-L112)

```diff
-       NC(XX) {
-         return "perched" === XX ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
+       static GetFarPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[2], DC.normal.y = lC[7] - lC[6], DC.normal.z = lC[11] - lC[10], DC.d = lC[15] - lC[14], DC.normalize()
+       }
+       static GetLeftPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] + lC[0], DC.normal.y = lC[7] + lC[4], DC.normal.z = lC[11] + lC[8], DC.d = lC[15] + lC[12], DC.normalize()
+       }
+       static GetRightPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[0], DC.normal.y = lC[7] - lC[4], DC.normal.z = lC[11] - lC[8], DC.d = lC[15] - lC[12], DC.normalize()
+       }
+       static GetTopPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[1], DC.normal.y = lC[7] - lC[5], DC.normal.z = lC[11] - lC[9], DC.d = lC[15] - lC[13], DC.normalize()
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L125` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L61) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L125)

```diff
-   40763: (XX, RX, CX) => {
+   39854: (CC, DC, lC) => {
```

#### 10. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L129-L137` → after: `L65-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L65-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L65-L142) · [Before (L129-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L129-L137)

```diff
-     var fX = CX(38542),
-       aX = CX(39367);
- 
-     function nX(XX, RX) {
-       var CX;
-       XX.blendMode = RX.blendMode, XX.minLifeTime = RX.minLifeTime, XX.maxLifeTime = RX.maxLifeTime, XX.minSize = RX.minSize, XX.maxSize = RX.maxSize, XX.minEmitPower = RX.minEmitPower, XX.maxEmitPower = RX.maxEmitPower;
-       const nX = null !== (CX = RX.gravity) && void 0 !== CX ? CX : [0, 0, 0];
-       XX.gravity = new fX.tG(nX[0], nX[1], nX[2]);
-       for (const fX of RX.colorGradients) XX.addColorGradient(fX.timeFraction, (0, aX.m)(fX.minColor), fX.maxColor ? (0, aX.m)(fX.maxColor) : void 0)
+     var oC = lC(39144);
+     class aC {
+       constructor(CC, DC, lC, aC) {
+         this.normal = new oC.k(CC, DC, lC), this.d = aC
+       }
+       OaC() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new aC(this.normal.x, this.normal.y, this.normal.z, this.d)
+       }
+       getClassName() {
+         return "Plane"
+       }
+       getHashCode() {
+         let CC = this.normal.getHashCode();
+ ... (62 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L140` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L146) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L140)

```diff
-   40342: (XX, RX, CX) => {
+   40806: (CC, DC, lC) => {
```

#### 12. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L142-L147` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L148) · [Before (L142-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L142-L147)

```diff
-       b: () => uX,
-       c: () => zX,
-       g: () => SX,
-       k: () => ZX,
-       l: () => JX,
-       n: () => TX
+       c: () => PC
```

#### 13. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L149-L205` → after: `L150-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L150-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L150-L181) · [Before (L149-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L149-L205)

```diff
-     var fX = CX(381),
-       aX = CX(40362),
-       nX = CX(3905),
-       AX = CX(3913),
-       oX = CX(40345),
-       iX = CX(40353),
-       LX = CX(23),
-       cX = CX(115),
-       dX = CX(4025),
-       hX = CX(104),
-       PX = CX(139),
-       GX = CX(34),
-       NX = CX(355),
-       eX = CX(4814),
-       bX = CX(127);
-     const QX = {
- ... (41 more removed lines; see GitHub link above)
+     var oC = lC(40814);
+     const aC = (CC, DC, lC) => CC ? CC.getClassName && "Mesh" === CC.getClassName() ? null : !CC.getClassName || "SubMesh" !== CC.getClassName() && "PhysicsBody" !== CC.getClassName() ? CC.clone ? CC.clone() : Array.isArray(CC) ? CC.slice() : lC && "object" === typeof CC ? {
+       ...CC
+     } : null : CC.clone(DC) : null;
+     class PC {
+       static DeepCopy(CC, DC, lC, PC) {
+         let AC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const KC = function(CC) {
+           const DC = [];
+           do {
+             const lC = Object.getOwnPropertyNames(CC);
+             for (const CC of lC) - 1 === DC.indexOf(CC) && DC.push(CC)
+           } while (CC = Object.getPrototypeOf(CC));
+           return DC
+         }(CC);
+         for (const vC of KC) {
+ ... (16 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L207-L210` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L183) · [Before (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L207-L210)

```diff
-             const XX = (0, aX.b)(eX);
-             (0, hX.setWebGpuFallbackReason)(XX ? QX[XX] : cX);
-             const RX = null === eX || void 0 === eX ? void 0 : eX.fallbackReason;
-             return "string" === typeof RX ? (console.warn(`Lite could not start, falling back to WebGL: ${String(eX)}`), RX) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", eX), "it failed to start (see the console)")
+             oC.c.Warn(LC.message)
```

#### 15. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L212-L223` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L185) · [Before (L212-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L212-L223)

```diff
-         }(XX, RX, "setting" === CX.source, CX.choice);
-         if ("lite" === CX.choice && GX.k.setItem(bX.u, "string" === typeof oX), "string" !== typeof oX) return LX.d.followGameGpu((0, PX.n)()), (0, hX.setWebGpuFallbackReason)("none"), (0, AX.p)(CX), (0, nX.z)(oX), {
-           lite: oX
-         };
-         cX = (0, AX.c)(CX.choice, [oX]), XX.replaceWith(XX.cloneNode(!1))
-       } else "lite" === CX.requested ? (0, hX.setWebGpuFallbackReason)("load_failed") : "default" === CX.source && RX.webGpuDefaultOffReason ? (0, hX.setWebGpuFallbackReason)(RX.webGpuDefaultOffReason) : (0, hX.setWebGpuFallbackReason)("not_requested");
-       return (0, AX.p)({
-         ...CX,
-         choice: "webgl2",
-         fallbackReason: cX
-       }), LX.d.followGameGpu(null), {
-         lite: null
+         }
```

#### 16. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L226` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L188-L189) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L226)

```diff
- 
+   },
+   40003: (CC, DC, lC) => {
```

#### 17. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L228-L255` → after: `L191-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L191-L193) · [Before (L228-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L228-L255)

```diff
-       return Promise.all([CX.e(290), CX.e(291), CX.e(288), CX.e(298), CX.e(292), CX.e(297), CX.e(295), CX.e(287), CX.e(300), CX.e(312), CX.e(299), CX.e(293), CX.e(294), CX.e(278), CX.e(0)]).then((() => CX(53935)))
-     }
-     async function SX() {
-       return (await jX()).createSceneParticleSystem
-     }
-     async function zX() {
-       Promise.all([CX.e(290), CX.e(622)]).then((() => CX(54014))).then((XX => {
-         XX.installImageBitmapTextureLoader()
-       })).catch((() => {}));
-       const [XX, RX] = await Promise.all([jX(), Promise.all([CX.e(290), CX.e(291), CX.e(288), CX.e(298), CX.e(292), CX.e(297), CX.e(295), CX.e(287), CX.e(300), CX.e(312), CX.e(299), CX.e(293), CX.e(294), CX.e(278), CX.e(0)]).then((() => CX(54028))), Promise.all([CX.e(290), CX.e(2 … [truncated]
-       return (0, oX.g)(RX.SkyMaterial), XX.default
-     }
- 
-     function WX(XX) {
-       return "lite" === (0, AX.m)((0, AX.j)(XX, !1)).choice && (0, hX.getWebGpuSupported)() && !GX.k.getItem(bX.u)
-     }
- ... (12 more removed lines; see GitHub link above)
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (CC => {
+         const DC = 16 * Math.random() | 0;
+         return ("x" === CC ? DC : 3 & DC | 8).toString(16)
```

#### 18. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L261-L406` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L197-L198) · [Before (L261-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L261-L406)

```diff
-       c: () => oX,
-       g: () => AX
-     });
-     var fX = CX(23),
-       aX = CX(35438),
-       nX = CX(4025);
- 
-     function AX(XX) {
-       var RX;
-       return null !== (RX = XX.parentElement) && void 0 !== RX ? RX : XX
-     }
- 
-     function oX(XX, RX) {
-       if (XX.clientWidth <= 0 || XX.clientHeight <= 0 || aX.d.isHeld()) return null;
-       const CX = (0, nX.n)(),
-         [AX, oX] = RX.size(CX);
- ... (130 more removed lines; see GitHub link above)
+       e: () => oC
+     })
```

#### 19. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L408` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L200) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L408)

```diff
-   40459: (XX, RX, CX) => {
+   40814: (CC, DC, lC) => {
```

#### 20. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L410-L421` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L202) · [Before (L410-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L410-L421)

```diff
-       b: () => qX,
-       f: () => mX,
-       h: () => EX,
-       l: () => YX,
-       m: () => cR,
-       o: () => nR,
-       p: () => aR,
-       r: () => lX,
-       s: () => OX,
-       t: () => DX,
-       v: () => CR,
-       w: () => dR
+       c: () => oC
```

#### 21. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L423-L541` → after: `L204-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L204-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L204-L210) · [Before (L423-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L423-L541)

```diff
-     var fX = CX(1275),
-       aX = CX(1335),
-       nX = CX(381),
-       AX = CX(1492),
-       oX = CX(5161),
-       iX = CX(5188),
-       LX = CX(2458),
-       cX = CX(38724),
-       dX = CX(38717),
-       hX = CX(39419),
-       PX = CX(39019),
-       GX = CX(38880),
-       NX = CX(38655),
-       eX = CX(40465),
-       bX = CX(39452),
-       QX = CX(40280),
- ... (103 more removed lines; see GitHub link above)
+     class oC {
+       static _CheckLimit(CC, DC) {
+         let lC = oC._LogLimitOutputs[CC];
+         return lC ? lC.current++ : (lC = {
+           limit: DC,
+           current: 1
+         }, oC._LogLimitOutputs[CC] = lC), lC.current <= lC.limit
```

#### 22. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L543-L610` → after: `L212-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L212-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L212-L217) · [Before (L543-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L543-L610)

```diff
-     }
- 
-     function DX(XX) {
-       return XX && void 0 !== XX.str
-     }
- 
-     function IX(XX) {
-       return XX && "object" === typeof XX && "icon" in XX && !("mainRGB" in XX)
-     }
- 
-     function wX(XX) {
-       return XX && "object" === typeof XX && "mainRGB" in XX
-     }
- 
-     function HX(XX) {
-       var RX, CX;
- ... (52 more removed lines; see GitHub link above)
+       static _GenerateLimitMessage(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const lC = oC._LogLimitOutputs[CC];
+         if (!lC || !oC.MessageLimitReached) return;
+         const aC = this._Levels[DC];
+         lC.current === lC.limit && oC[aC.name](oC.MessageLimitReached.replace(/%LIMIT%/g, "" + lC.limit).replace(/%TYPE%/g, aC.name ?? ""))
```

#### 23. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L612-L650` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L219-L220) · [Before (L612-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L612-L650)

```diff
-     }
- 
-     function tX(XX, RX) {
-       if (IX(XX)) return LR(XX);
-       if (wX(XX)) return function(XX) {
-         const RX = sX(XX);
-         if (!RX) return KX;
-         const [CX, fX] = RX.icon;
-         return KX * (CX / fX)
-       }(XX.icon) + mX.HORIZONTAL_PADDING;
-       const CX = HX(XX);
-       return function(XX, RX, CX) {
-         return CX.font = RX, CX.measureText(XX).width
-       }(gX(XX), CX, RX)
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+       static _AddLogEntry(CC) {
+         oC._LogCache = CC + oC._LogCache, oC.OnNewCacheEntry && oC.OnNewCacheEntry(CC)
```

#### 24. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L652-L839` → after: `L222-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L222-L225) · [Before (L652-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L652-L839)

```diff
-     }
- 
-     function nR(XX, RX, CX, fX, aX, AX) {
-       var dX;
-       let hX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : fR;
-       if (IX(XX)) {
-         const fX = LR(XX);
-         return function(XX, RX, CX, fX, aX) {
-           var nX;
-           let AX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : fR;
-           const dX = (0, cX.k)(aX);
-           CX += mX.VERTICAL_PADDING / 2;
-           const hX = AX(),
-             PX = (0, VX.j)(XX.icon),
-             GX = XX => {
-               if (hX === AX())
- ... (172 more removed lines; see GitHub link above)
+       static _FormatMessage(CC) {
+         const DC = CC => CC < 10 ? "0" + CC : "" + CC,
+           lC = new Date;
+         return "[" + DC(lC.getHours()) + ":" + DC(lC.getMinutes()) + ":" + DC(lC.getSeconds()) + "]: " + CC
```

#### 25. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L841-L886` → after: `L227-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L227-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L227-L239) · [Before (L841-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L841-L886)

```diff
-     }
- 
-     function dR(XX, RX) {
-       let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const aX = (0, eX.q)(RX, CX, fX);
-       return XX.renderingGroupId = aX ? eX.d : eX.k, aX
-     }
-   },
-   40280: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => LX,
-       g: () => AX,
-       k: () => iX,
-       m: () => oX
-     });
- ... (30 more removed lines; see GitHub link above)
+       static _LogDisabled(CC, DC) {}
+       static _LogEnabled() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           DC = arguments.length > 1 ? arguments[1] : void 0,
+           lC = arguments.length > 2 ? arguments[2] : void 0;
+         const aC = Array.isArray(DC) ? DC[0] : DC;
+         if (void 0 !== lC && !oC._CheckLimit(aC, lC)) return;
+         const PC = oC._FormatMessage(aC),
+           AC = this._Levels[CC],
+           KC = Array.isArray(DC) ? DC.slice(1) : [];
+         AC.logFunc && AC.logFunc("BJS - " + PC, ...KC);
+         const LC = `<div style='color:${AC.color}'>${PC}</div><br>`;
+         oC._AddLogEntry(LC), oC._GenerateLimitMessage(aC, CC)
```

#### 26. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L888-L934` → after: `L241-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L241-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L241-L254) · [Before (L888-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L888-L934)

```diff
-     }
- 
-     function LX(XX, RX) {
-       XX.diffuseTexture.sampler.noMipmap || (0, aX.s)(XX, nX.g, {
-         lodBias: nX.c[RX]
-       })
-     }
-   },
-   40362: (XX, RX, CX) => {
-     function fX(XX, RX) {
-       return "object" === typeof XX && null !== XX ? Object.assign(XX, {
-         startStep: RX
-       }) : XX
-     }
- 
-     function aX(XX) {
- ... (31 more removed lines; see GitHub link above)
+       static get LogCache() {
+         return oC._LogCache
+       }
+       static ClearLogCache() {
+         oC._LogCache = "", oC._LogLimitOutputs = {}, oC.errorsCount = 0
+       }
+       static set LogLevels(CC) {
+         oC.Log = oC._LogDisabled, oC.Warn = oC._LogDisabled, oC.Error = oC._LogDisabled;
+         const DC = [oC.MessageLogLevel, oC.WarningLogLevel, oC.ErrorLogLevel];
+         for (const lC of DC)
+           if ((CC & lC) === lC) {
+             const CC = this._Levels[lC];
+             oC[CC.name] = oC._LogEnabled.bind(oC, lC)
+           }
```

#### 27. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L938-L940` → after: `L257-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L257-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/280.js#L257-L269) · [Before (L938-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/280.js#L938-L940)

```diff
-     aX.keys = function() {
-       return Object.keys(fX)
-     }, aX.resolve = nX, XX.exports = aX, aX.id = 40413
+     oC.NoneLogLevel = 0, oC.MessageLogLevel = 1, oC.WarningLogLevel = 2, oC.ErrorLogLevel = 4, oC.AllLogLevel = 7, oC.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", oC._LogCache = "", oC._LogLimitOutputs = {}, oC._Levels =  … [truncated]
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
+     }], oC.errorsCount = 0, oC.Log = oC._LogEnabled.bind(oC, oC.MessageLogLevel), oC.Warn = oC._LogEnabled.bind(oC, oC.WarningLogLevel), oC.Error = oC._LogEnabled.bind(oC, oC.ErrorLogLevel)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L4)

```diff
-   43047: (XX, RX, CX) => {
+   40582: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L6-L7)

```diff
-       e: () => nX,
-       f: () => AX
+       c: () => AC
```

#### 3. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L9-L13` → after: `L8-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L8-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L8-L39) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L9-L13)

```diff
-     var fX = CX(2150);
-     let aX = !1;
- 
-     function nX() {
-       aX = !0
+     var oC = lC(40585);
+     const aC = [0, 0, 0];
+     class PC {
+       constructor(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aC;
+         this.pool = CC, this.origin = DC, this.count = 0, this.free = []
+       }
+       take() {
+         var CC;
+         const DC = null !== (CC = this.free.pop()) && void 0 !== CC ? CC : this.count++;
+         return DC >= this.pool.mc && this.pool.grow(Math.max(2 * this.pool.mc, DC + 1)), this.hide(DC), DC
+       }
+       release(CC) {
+         this.hide(CC), this.free.push(CC)
+       }
+       write(CC, DC, lC, aC) {
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L15-L17` → after: `L41-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L41-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L41-L71) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L15-L17)

```diff
- 
-     function AX() {
-       aX && (aX = !1, (0, fX.e)())
+     class AC {
+       constructor(CC, DC, lC) {
+         this.api = CC, this.model = DC, this.initialCapacity = lC, this.kinds = new Map, this.origin = [0, 0, 0]
+       }
+       kindOf(CC) {
+         let DC = this.kinds.get(CC);
+         if (void 0 === DC) {
+           const lC = this.api.createInstancePool({
+             ...this.model,
+             item: CC
+           }, this.initialCapacity);
+           null === lC || void 0 === lC || lC.setOrigin(this.origin[0], this.origin[1], this.origin[2]), DC = lC && new PC(lC, this.origin), this.kinds.set(CC, DC)
+         }
+         return DC
+       }
+       follow(CC) {
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L20` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L74) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L20)

```diff
-   42897: (XX, RX, CX) => {
+   40598: (CC, DC, lC) => {
```

#### 6. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L34-L39` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L77-L78) · [Before (L34-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L34-L39)

```diff
-       h: () => JX,
-       j: () => HX,
-       n: () => pX,
-       r: () => ZX,
-       v: () => mX,
-       y: () => MX
+       g: () => KC,
+       k: () => LC
```

#### 7. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L41-L61` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L80-L82) · [Before (L41-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L41-L61)

```diff
-     var fX = CX(1539),
-       aX = CX(27),
-       nX = CX(1385),
-       AX = CX(3440),
-       oX = CX(5555),
-       iX = CX(5525);
-     let LX, cX = !1,
-       dX = !1,
-       hX = !1,
-       PX = !1;
-     const GX = 1300,
-       NX = 3e3;
-     let eX = 0,
-       bX = !1,
-       QX = !1,
-       TX = 0;
- ... (5 more removed lines; see GitHub link above)
+     const oC = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       aC = [0, 1, 2, 0, 2, 3],
+       PC = [4, 5];
```

#### 8. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L63-L64` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L84-L85) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L63-L64)

```diff
-     function ZX() {
-       return cX
+     function AC(CC, DC, lC, oC, aC) {
+       for (let AC = 0; AC < 6; AC++) PC.includes(AC) === aC && vC(CC, DC, lC, oC, AC)
```

#### 9. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L67-L68` → after: `L88-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L88-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L88-L115) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L67-L68)

```diff
-     function JX() {
-       return QX
+     function KC(CC, DC, lC, oC) {
+       for (let aC = 0; aC < 6; aC++) vC(CC, DC, lC, oC, aC)
+     }
+ 
+     function LC(CC, DC, lC, PC, AC) {
+       for (let KC = 0; KC < 6; KC++)
+         for (const LC of [0, 1]) {
+           const [vC, bC, cC] = [LC + 2, LC + 1, (LC + 3) % 4], hC = CC.length / 3;
+           for (const [DC, aC] of [
+               [LC, bC],
+               [vC, bC],
+               [vC, cC],
+               [LC, cC]
+             ])
+             for (let LC = 0; LC < 3; LC++) {
+               const vC = oC[3 * (4 * KC + DC) + LC],
+ ... (12 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L76` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L599) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L76)

```diff
-       return (0, nX.r)() && !SX
+       return AC ? aC.length : PC
```

#### 11. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L80-L84` → after: `L603-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L603-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L603-L622) · [Before (L80-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L80-L84)

```diff
-       let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (XX !== SX) {
-         SX = XX;
-         for (const XX of [...WX]) XX(SX);
-         RX && DX()
+       var DC, lC;
+       return null !== (DC = null === (lC = aC[CC - 1]) || void 0 === lC ? void 0 : lC.reactorTier) && void 0 !== DC ? DC : 0
+     }
+ 
+     function hC(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cC(CC) > 0;
+       return lC && !AC ? "hidden" : CC <= DC ? "open" : lC ? DC < 5 ? "hidden" : DC < PC ? "teaser" : "locked" : "locked"
+     }
+ 
+     function kC(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const {
+         kind: oC,
+         n: aC
+       } = yC(CC);
+       return {
+ ... (4 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L89-L90` → after: `L636-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L636-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L636-L652) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L89-L90)

```diff
-       return WX.add(XX), () => {
-         WX.delete(XX)
+       const DC = cC(CC);
+       if (DC > 0) return {
+         kind: "atomic",
+         n: DC,
+         short: `A${DC}`
+       };
+       const lC = function(CC) {
+         return CC >= 6 && CC <= 10 ? CC - 6 + 1 : 0
+       }(CC);
+       return lC > 0 ? {
+         kind: "stage",
+         n: lC,
+         short: `S${lC}`
+       } : {
+         kind: "tier",
+         n: CC,
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L94-L95` → after: `L656-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L656-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L656-L657) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L94-L95)

```diff
-     function UX() {
-       (0, oX.l)(AX.v.Menu, (0, nX.r)() ? 0 : AX.v.Menu)
+     function iC(CC) {
+       return aC[Math.max(1, Math.min(CC, aC.length)) - 1]
```

#### 14. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L98-L99` → after: `L660-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L660-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L660-L664) · [Before (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L98-L99)

```diff
-     function FX() {
-       QX = !1, TX = 0, UX(), DX()
+     function XC(CC, DC) {
+       return CC < DC ? function(CC) {
+         var DC;
+         return null !== (DC = aC[CC]) && void 0 !== DC ? DC : null
+       }(CC) : null
```

#### 15. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L103-L105` → after: `L672-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L672-L673) · [Before (L103-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L103-L105)

```diff
-       return zX.add(XX), () => {
-         zX.delete(XX)
-       }
+       var DC;
+       return null !== (DC = CC.baf2CoreOpen) && void 0 !== DC ? DC : PC
```

#### 16. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L109` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L678) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L109)

```diff
-       dX = !1, XX !== cX && (cX = XX, PX = !1, clearTimeout(LX), hX = !cX && jX, cX ? (bX = !1, QX = !1, TX = 0) : BX() && !jX && (QX = !0), jX = !1, cX && !BX() && OX(), EX(), hX && DX())
+       return uC.includes(CC)
```

#### 17. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L113` → after: `L685-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L685-L686) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L113)

```diff
-       XX !== bX && (bX = XX, XX || DX())
+       var DC;
+       return null !== (DC = BC[CC]) && void 0 !== DC ? DC : ["Workbench"]
```

#### 18. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L116-L117` → after: `L689-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L689-L690) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L116-L117)

```diff
-     function mX() {
-       dX = !1, PX || !0 !== lX() || (PX = !0, clearTimeout(LX), LX = setTimeout(KX, GX))
+     function ZC(CC) {
+       return sC(CC)[0]
```

#### 19. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L120-L121` → after: `L696-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L696-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L696-L697) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L120-L121)

```diff
-     function vX() {
-       return (!dX || performance.now() - eX > NX) && (dX = (0, iX.D)().lockPointer(), eX = performance.now()), dX
+     function dC(CC) {
+       return "on" === CC
```

#### 20. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L124-L125` → after: `L722-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L722-L723) · [Before (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L124-L125)

```diff
-     function KX() {
-       qX() && YX() && vX()
+     function VC(CC) {
+       return `lifeform:${(0,MC.we)(CC)}`
```

#### 21. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L128-L129` → after: `L726-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L726-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L726-L736) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L128-L129)

```diff
-     function qX() {
-       return BX() && !cX && !bX && !(0, fX.m)()
+     function HC(CC) {
+       if (!CC) return null;
+       if (CC.startsWith(JC)) {
+         const DC = CC.slice(6);
+         return qC.includes(DC) ? DC : null
+       }
+       if (CC.endsWith(OC)) {
+         const DC = CC.slice(0, -14);
+         return void 0 !== eC[DC] ? DC : null
+       }
+       return null
```

#### 22. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L132-L134` → after: `L739-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L739-L740) · [Before (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L132-L134)

```diff
-     function lX() {
-       var XX;
-       return "undefined" === typeof navigator || null === (XX = navigator.userActivation) || void 0 === XX ? void 0 : XX.isActive
+     function WC(CC) {
+       return !0 === CC.mobFarm
```

#### 23. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L137-L138` → after: `L743-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L743-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L743-L744) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L137-L138)

```diff
-     function YX() {
-       return hX && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || !1 !== lX()
+     function mC(CC, DC) {
+       return tC[eC[DC]] * CC.opMs / 1e3
```

#### 24. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L141-L142` → after: `L750-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L750-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L750-L752) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L141-L142)

```diff
-     function DX() {
-       BX() ? qX() && !QX && YX() && vX() : cX && !jX && OX()
+     function zC(CC) {
+       const DC = aC.findIndex((DC => DC.unlocks.includes(CC)));
+       return DC < 0 ? 1 : DC + 1
```

#### 25. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L145-L146` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L755-L756) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L145-L146)

```diff
-     function IX() {
-       QX ? navigator.vendor.startsWith("Apple") ? sX() : TX = uX : DX()
+     function YC(CC) {
+       return Math.floor(CC).toLocaleString("en-US")
```

#### 26. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L149-L150` → after: `L763-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L763-L764) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L149-L150)

```diff
-     function wX() {
-       TX > 0 && 0 === --TX && sX()
+     function lD(CC, DC, lC) {
+       return `${pC} ${CC} ${DC} ${lC}`
```

#### 27. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L153-L154` → after: `L767-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L767-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L767-L768) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L153-L154)

```diff
-     function HX() {
-       TX = 0
+     function oD(CC, DC, lC) {
+       return `${CD} ${CC} ${DC} ${lC}`
```

#### 28. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L157-L158` → after: `L771-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L771-L772) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L157-L158)

```diff
-     function sX() {
-       qX() && !0 === lX() && vX()
+     function aD(CC) {
+       return `${CD} ${CC}`
```

#### 29. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L161-L162` → after: `L779-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L779-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L779-L801) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L161-L162)

```diff
-     function OX() {
-       jX = !0, (0, iX.D)().unlockPointer()
+     function AD(CC) {
+       const DC = PD.find((DC => {
+         let [lC] = DC;
+         return CC.startsWith(lC)
+       }));
+       if (!DC) return null;
+       const [lC, oC] = DC, [aC, PC, ...AC] = CC.slice(lC.length).trim().split(" "), KC = Number(aC);
+       if (!Number.isSafeInteger(KC) || KC <= 0) return null;
+       if ("put" === oC && void 0 === PC) return {
+         kind: "putAll",
+         seq: KC
+       };
+       const LC = function(CC) {
+         if (DD.includes(CC)) return CC;
+         const DC = Number(CC);
+         return /^\d+$/.test(CC) && Number.isSafeInteger(DC) && DC > 0 ? DC : null
+ ... (7 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L165-L168` → after: `L804-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L804-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L804-L806) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L165-L168)

```diff
-     function gX() {
-       dX = !1, hX = !1, PX = !1, clearTimeout(LX), bX = !1, QX = !1, TX = 0, jX = !1;
-       const XX = cX;
-       cX = !1, XX && EX()
+     function KD(CC, DC) {
+       const lC = "number" === typeof CC ? CC : "one" === CC ? 1 : "stack" === CC ? 99 : DC;
+       return Math.min(DC, lC)
```

#### 31. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L171-L173` → after: `L809-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L809-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L809-L811) · [Before (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L171-L173)

```diff
-     function EX() {
-       for (const XX of [...zX]) XX(cX);
-       aX.j.ed("pointerLockUpdate", cX)
+     function LD(CC, DC) {
+       const lC = CC => "number" === typeof CC ? CC : "one" === CC ? 1 : 99;
+       return "fill" === CC || "fill" === DC ? "fill" : lC(CC) + lC(DC)
```

#### 32. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L190-L191` → after: `L814-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L814-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L814-L830) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L190-L191)

```diff
-     function AX(XX) {
-       fX = XX
+     function vD(CC, DC) {
+       const lC = AD(CC),
+         oC = AD(DC),
+         aC = lC && oC ? function(CC, DC) {
+           return "take" === CC.kind || "take" === DC.kind ? "take" === CC.kind && "take" === DC.kind && CC.item === DC.item ? {
+             ...DC,
+             mode: LD(CC.mode, DC.mode)
+           } : null : "putAll" === CC.kind || "putAll" === DC.kind ? {
+             kind: "putAll",
+             seq: DC.seq
+           } : CC.item === DC.item ? {
+             ...DC,
+             mode: LD(CC.mode, DC.mode)
+           } : null
+         }(lC, oC) : null;
+       return aC ? "putAll" === (PC = aC).kind ? aD(PC.seq) : "put" === PC.kind ? oD(PC.seq, PC.mode, PC.item) : lD(PC.seq, PC.mode, PC.item) : null;
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L194-L195` → after: `L834-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L834-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L834-L836) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L194-L195)

```diff
-     function oX() {
-       return fX
+     function cD(CC, DC) {
+       for (var lC = arguments.length, oC = new Array(lC > 2 ? lC - 2 : 0), aC = 2; aC < lC; aC++) oC[aC - 2] = arguments[aC];
+       return [bD, CC[0], CC[1], CC[2], DC, ...oC].join(" ")
```

#### 34. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L199-L203` → after: `L877-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L877-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L877-L882) · [Before (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L199-L203)

```diff
-       aX = XX
-     }
- 
-     function LX() {
-       return aX
+       return {
+         input: wD,
+         inputAmount: 1,
+         output: CC,
+         outputAmount: 1
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L207` → after: `L1117-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1117-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1117-L1118) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L207)

```diff
-       nX = XX
+       var DC, lC;
+       return null !== (DC = null !== (lC = CC.fuelSlot) && void 0 !== lC ? lC : CC.couplerSlot) && void 0 !== DC ? DC : null
```

#### 36. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L210` → after: `L1121-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1121-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1121-L1144) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L210)

```diff
-     function dX() {
+     function VD(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       if (!CC.couplable) throw new Error(`${CC.kind} takes no Power Coupler`);
+       let lC = JD.get(CC);
+       lC || (lC = [], JD.set(CC, lC));
+       let oC = lC[DC];
+       if (!oC) {
+         var aC;
+         const {
+           divisor: PC,
+           powerPerS: AC
+         } = FD[DC - 1], KC = CC.opMs / PC, LC = void 0 !== CC.fluidMade || void 0 !== CC.cryoMade ? CC.powerPerOp : AC * KC / 1e3;
+         oC = {
+           ...CC,
+           fuelSlot: null,
+           couplerSlot: null !== (aC = OD(CC)) && void 0 !== aC ? aC : void 0,
+ ... (8 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L214-L216` → after: `L1150-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1150-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1150-L1157) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L214-L216)

```diff
-     function hX() {
-       var XX, RX;
-       return !0 === (null === (XX = aX) || void 0 === XX || null === (RX = XX.currentViewer) || void 0 === RX ? void 0 : RX.inPlayback)
+     function mD(CC, DC) {
+       if (null === DC || (lC = DC, !uD.includes(lC))) return CC;
+       var lC;
+       let oC = WD.get(DC);
+       return oC || (oC = {
+         ...CC,
+         recipes: [jD(DC)]
+       }, WD.set(DC, oC)), oC
```

#### 38. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L218-L261` → after: `L1159-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1159-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1159-L1161) · [Before (L218-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L218-L261)

```diff
-   },
-   43041: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => AX,
-       c: () => nX,
-       d: () => oX
-     });
-     var fX = CX(42555),
-       aX = CX(42566);
- 
-     function nX(XX) {
-       if (XX.queries.drawCensus() < fX.Db.BYTES) return null;
-       const RX = XX.memoryData(XX.scratch(), fX.Db.BYTES, 4, "the draw census");
-       return null === RX ? null : {
-         terrainOpaque: fX.Db.terrainOpaque(RX, 0),
-         terrainTransparent: fX.Db.terrainTransparent(RX, 0),
- ... (28 more removed lines; see GitHub link above)
+ 
+     function fD(CC) {
+       return !0 === CC.synth
```

#### 39. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L264-L297` → after: `L1281-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1281-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1281-L1305) · [Before (L264-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L264-L297)

```diff
-     function oX() {
-       const XX = (0, aX.h)();
-       return !0 === (null === XX || void 0 === XX ? void 0 : XX.isCoreRunning) ? function(XX) {
-         const RX = nX(XX);
-         if (null === RX) return [];
-         const {
-           terrainOpaque: CX,
-           terrainTransparent: fX,
-           terrainPack: aX,
-           earthSky: oX,
-           skyMeshes: iX,
-           regular: LX,
-           thin: cX,
-           line: dX,
-           text: hX,
-           particles: PX
- ... (18 more removed lines; see GitHub link above)
+     function YD(CC, DC) {
+       let lC = MD[CC];
+       if (DC.atomic && (lC = function(CC) {
+           const DC = ID[CC.kind];
+           if (!DC) return CC;
+           let lC = HD.get(CC.kind);
+           if (!lC) {
+             const oC = new Set(DC.map((CC => CC.input))),
+               aC = CC.recipes.filter((CC => !oC.has(CC.input)));
+             lC = {
+               ...CC,
+               recipes: [...aC, ...DC]
+             }, HD.set(CC.kind, lC)
+           }
+           return lC
+         }(lC)), lC.synth) return mD(lC, DC.taught);
+ ... (9 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L299-L313` → after: `L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1307) · [Before (L299-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L299-L313)

```diff
-   },
-   43024: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => GX,
-       h: () => hX,
-       j: () => PX
-     });
-     var fX = CX(2152),
-       aX = CX(1393),
-       nX = CX(42566),
-       AX = CX(42596),
-       oX = CX(42601),
-       iX = CX(42611);
-     const LX = new aX.b;
-     let cX = !1;
+     const ND = ["Diamond", "Moonstone"];
```

#### 41. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L316-L317` → after: `L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1310) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L316-L317)

```diff
-       const RX = (0, nX.h)();
-       return null !== RX && +XX === RX.api.localId
+       return new Set(CC.flatMap((CC => CC.bonus ? [CC.output, CC.bonus.item] : [CC.output])).filter((CC => !ND.includes(CC))))
```

#### 42. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L320-L339` → after: `L1315-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1315-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1315-L1316) · [Before (L320-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L320-L339)

```diff
-     function hX() {
-       cX || (cX = !0, (0, iX.n)(AX.k, (XX => {
-         var RX, CX;
-         const fX = (0, oX.f)(AX.k, XX);
-         if (!(0, oX.b)(fX)) return;
-         const aX = fX;
-         dX(aX.nA) && PX(aX.AA, {
-           icon: aX.iA,
-           level: aX.cA,
-           displayName: null !== (RX = aX.oA) && void 0 !== RX ? RX : null,
-           durationMs: null !== (CX = aX.LA) && void 0 !== CX ? CX : null
-         })
-       })), (0, iX.n)(AX.O, (XX => {
-         const RX = (0, oX.f)(AX.O, XX);
-         if (!(0, oX.b)(RX)) return;
-         const CX = RX;
- ... (4 more removed lines; see GitHub link above)
+     function Dl(CC) {
+       return null === CC.inputSlot && void 0 === CC.inputSlots && void 0 === CC.powerMade && void 0 === CC.fluidMade && !CC.treeCutter && void 0 === CC.table
```

#### 43. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L342-L345` → after: `L1319-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1319-L1320) · [Before (L342-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L342-L345)

```diff
-     function PX(XX, RX) {
-       fX.b.update(XX, RX), LX.forEach((RX => {
-         RX(XX)
-       }))
+     function ll(CC) {
+       return !0 === CC.treeCutter
```

#### 44. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L347-L350` → after: `L1322-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1322-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1322-L1326) · [Before (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L347-L350)

```diff
-     const GX = {
-       localEffectUpdated: {
-         watch: XX => LX.add(XX)
-       }
+     const ol = ["Voltite Cell"];
+ 
+     function al(CC) {
+       var DC, lC;
+       return null !== (DC = null === (lC = CC.fuels) || void 0 === lC ? void 0 : lC.some((CC => ol.includes(CC)))) && void 0 !== DC && DC
```

#### 45. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L352-L363` → after: `L1328-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1328-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1328-L1346) · [Before (L352-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L352-L363)

```diff
-   },
-   43033: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => cX
-     });
-     var fX = CX(5538),
-       aX = CX(5536),
-       nX = CX(42603),
-       AX = CX(42611);
-     const oX = new Set(fX.Q),
-       iX = fX.Q.map((XX => (new TextEncoder).encode(XX))),
-       LX = new Map;
+     const Pl = {
+         Coal: 32e3,
+         Charcoal: 32e3,
+         ...Object.fromEntries(MC.dd.map((CC => [CC, 8e3]))),
+         ...Object.fromEntries(MC.Hd.map((CC => [CC, 2e3]))),
+         "Voltite Cell": 12e4
+       },
+       Al = {
+         "Coal Deposit": "Coal",
+         "Iron Deposit": "Raw Iron",
+         "Stone Deposit": "Messy Stone",
+         "Copper Deposit": "Raw Copper",
+         "Gold Deposit": "Raw Gold",
+         "Voltite Deposit": "Raw Voltite",
+         "Uranium Deposit": "Raw Uranium"
+       },
+ ... (3 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L365` → after: `L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1348) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L365)

```diff
-     function cX(XX, RX) {
+     function Ll(CC) {
```

#### 47. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L367-L374` → after: `L1350-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1350-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1350-L1387) · [Before (L367-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L367-L374)

```diff
-       return null === (CX = LX.get(XX)) || void 0 === CX ? void 0 : CX[RX]
-     }(0, AX.n)(fX.sc.NewOtherEntitySettings, (XX => {
-       XX.payloadKind === aX.fc.Msgpack && iX.some((RX => function(XX, RX) {
-         const CX = RX[0];
-         for (let fX = XX.indexOf(CX); - 1 !== fX && fX + RX.length <= XX.length; fX = XX.indexOf(CX, fX + 1)) {
-           let CX = 1;
-           for (; CX < RX.length && XX[fX + CX] === RX[CX];) CX++;
-           if (CX === RX.length) return !0
+       return null !== (DC = Object.keys(Al).find((DC => Al[DC] === CC))) && void 0 !== DC ? DC : null
+     }
+ 
+     function vl(CC) {
+       return BD.includes(CC)
+     }
+ 
+     function bl(CC) {
+       return !0 !== CC.nuclear || KC()
+     }
+     var cl = lC(368);
+     var hl = lC(10787),
+       kl = lC(10714),
+       Ql = lC(10796),
+       rl = lC(10778);
+     const yl = "Reactor Controller",
+ ... (22 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L376-L406` → after: `L1389-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1389-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1389-L1407) · [Before (L376-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L376-L406)

```diff
-         return !1
-       }(XX.payload, RX))) && function(XX) {
-         if (null === XX || "object" !== typeof XX || null === XX.settings || "object" !== typeof XX.settings) return;
-         const RX = String(XX.eId),
-           CX = XX.settings;
-         let fX = LX.get(RX);
-         for (const aX in CX) {
-           if (!oX.has(aX)) continue;
-           const XX = CX[aX];
-           null === XX || void 0 === XX ? fX && delete fX[aX] : (fX ??= {}, fX[aX] = XX)
-         }
-         fX && LX.set(RX, fX)
-       }((0, nX.e)(XX.payload))
-     })), (0, AX.h)((() => {
-       LX.clear()
-     }))
- ... (15 more removed lines; see GitHub link above)
+       },
+       wl = "Reactor Frame",
+       ul = "Reactor Glass",
+       jl = {
+         edge: [wl],
+         cap: [ul, il],
+         wall: [ul, il],
+         inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
+         ctrl: [yl]
+       },
+       Sl = {
+         edge: [Xl],
+         cap: [Xl],
+         wall: [Xl],
+         inside: [Xl],
+         ctrl: [Xl]
+ ... (3 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L409` → after: `L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1410) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L409)

```diff
-       return cX[XX]
+       return sl.includes(Ul(CC))
```

#### 50. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L414` → after: `L1414-L1415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1414-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1414-L1415) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L414)

```diff
-       return hX.add(XX)
+       const DC = CC.indexOf("|");
+       return DC < 0 ? CC : CC.slice(0, DC)
```

#### 51. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L418-L495` → after: `L1419-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1419-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1419-L1420) · [Before (L418-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L418-L495)

```diff
-       hX.callEach(XX, "a roster listener")
-     }(0, iX.n)(AX.cb, (XX => {
-       const RX = (0, oX.f)(AX.cb, XX);
-       if (void 0 === RX) return;
-       const CX = RX.za.some((XX => {
-           let {
-             Wa: RX,
-             Ja: CX
-           } = XX;
-           return null !== CX && LX.has(RX) && LX.getName(RX) !== CX
-         })),
-         {
-           added: fX,
-           removed: nX,
-           settingChanges: iX
-         } = LX.apply(RX),
- ... (62 more removed lines; see GitHub link above)
+       return Ul(CC) === yl ? "reactor" : null
+     }
```

#### 52. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L498-L504` → after: `L1423-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1423-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1423-L1465) · [Before (L498-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L498-L504)

```diff
-       let {
-         deadEId: RX,
-         killerEId: CX,
-         killerLifeformType: fX,
-         withItem: aX,
-         killstreak: nX
-       } = XX;
+       return Ul(CC) !== il ? null : CC.endsWith("|Water") ? "water" : CC.endsWith("|Waste") ? "waste" : "fuel"
+     }
+ 
+     function Ml(CC) {
+       const DC = dl(CC);
+       return null === DC ? null : ql(El[Rl[(Rl.indexOf(DC) + 1) % Rl.length]], function(CC) {
+         return CC.includes(Il)
+       }(CC))
+     }
+     const Il = "|meta|rot1|Formed",
+       el = new Set([wl, ul, il]);
+ 
+     function ql(CC, DC) {
+       var lC;
+       const oC = Ul(CC);
+       if (!el.has(oC)) return CC;
+ ... (27 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L506-L514` → after: `L1467-L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1467-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1467-L1473) · [Before (L506-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L506-L514)

```diff
-         killer: uX({
-           eId: CX,
-           lifeformType: fX
-         }),
-         victim: uX({
-           eId: RX
-         }),
-         withItem: aX,
-         killstreak: nX
+         ctrl: [CC[0], CC[1], CC[2]],
+         rot: xl[DC] ? DC : 1,
+         w: lC,
+         h: oC,
+         d: aC,
+         cu: PC[0],
+         cv: PC[1]
```

#### 54. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L519-L523` → after: `L1494-L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1494-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1494-L1623) · [Before (L519-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L519-L523)

```diff
-       let {
-         killer: RX,
-         victim: CX,
-         withItem: fX
-       } = XX;
+       return CC.w * CC.h * CC.d
+     }
+ 
+     function gl(CC) {
+       const DC = Ol(CC.rot);
+       return [CC.ctrl[0] - DC[0] * CC.cu, CC.ctrl[1] - CC.cv, CC.ctrl[2] - DC[2] * CC.cu]
+     }
+ 
+     function zl(CC) {
+       return CC.cv * CC.d * CC.w + CC.cu
+     }
+ 
+     function Yl(CC, DC) {
+       const lC = DC % CC.w,
+         oC = Math.floor(DC / CC.w) % CC.d;
+       return [lC, Math.floor(DC / (CC.w * CC.d)), oC]
+ ... (114 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L525-L528` → after: `L1625-L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1625-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1625-L1626) · [Before (L525-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L525-L528)

```diff
-         killer: uX(RX),
-         victim: uX(CX),
-         withItem: fX,
-         killstreak: 0
+         dir: oC < 0 ? 0 : lC > 0 ? 1 : oC > 0 ? 2 : 3,
+         rL: aC
```

#### 56. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L533` → after: `L1654-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1654-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1654-L1656) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L533)

```diff
-       WX && JX((() => "killed" === XX.kind ? GX(XX.body) : NX(XX.body)))
+       const DC = CC.split("|")[0];
+       return wo.includes(DC) ? "Solar Panel" : DC === Ql.c ? "Fluid Pipe" : ko(DC) >= 0 ? "Collider" : (lC = DC, xo.includes(lC) ? DC : null);
+       var lC
```

#### 57. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L535-L536` → after: `L1658-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1658-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1658-L1659) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L535-L536)

```diff
-     const bX = "#2727f1",
-       QX = "#912c2c";
+     const jo = "buildAFactory2Game:solarPanelDescription";
+     const So = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];
```

#### 58. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L540` → after: `L1663-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1663-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1663-L1666) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L540)

```diff
-       return dX.g.has(XX) ? null === (CX = dX.g.getSettings(XX)) || void 0 === CX ? void 0 : CX[RX] : (0, cX.e)(XX, RX)
+       return null !== (lC = So.find((lC => {
+         var oC;
+         return (null !== (oC = CC.level(lC)) && void 0 !== oC ? oC : 0) >= DC
+       }))) && void 0 !== lC ? lC : null
```

#### 59. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L543-L546` → after: `L1696-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1696-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1696-L1712) · [Before (L543-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L543-L546)

```diff
-     function uX(XX) {
-       var RX, CX, AX, oX, cX;
-       let {
-         eId: hX,
+     function eo(CC, DC) {
+       var lC, oC, aC;
+       let PC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DC;
+       if ("Solar Panel" === uo(DC)) return {
+         name: (0, MC.Ge)(CC.displayName("Solar Panel")),
+         detail: jo,
+         detailItem: null
+       };
+       const AC = DC.endsWith(" Ore"),
+         LC = (Zo ??= new Set([...Object.keys((0, kl.j)()), ...Object.keys((0, Ql.p)())].map((CC => CC.split("|")[0]))), Zo).has(DC),
+         vC = AC || LC ? null : function(CC) {
+           var DC;
+           return CC.endsWith(" Log") && !CC.startsWith("Barkless ") ? "lookLog" : CC.endsWith(" Sapling") ? "lookSapling" : CC.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (DC = Uo[CC]) && void 0 !== DC ? DC : null
+         }(DC);
+       if (!CC.isBlock(DC) || !AC && !LC && null === vC) return null;
+       const bC = null !== (lC = Io[DC]) && void 0 !== lC ? lC : (0, MC.ac)(DC, null !== (oC = CC.displayName(PC)) && void 0 !== oC ? oC : CC.displayName(DC));
+ ... (1 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L548-L571` → after: `L1714-L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1714-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1714-L1741) · [Before (L548-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L548-L571)

```diff
-         colour: GX,
-         lifeformType: NX
-       } = XX;
-       if (void 0 === hX || null === hX || "" === hX) {
-         const XX = PX || null;
-         return {
-           id: null,
-           shownName: XX,
-           lifeformType: null === XX && null !== NX && void 0 !== NX ? NX : null,
-           colour: GX || null,
-           local: !1,
-           realName: null
-         }
-       }
-       const eX = String(hX),
-         uX = null === (RX = (0, LX.h)()) || void 0 === RX ? void 0 : RX.api,
- ... (8 more removed lines; see GitHub link above)
+         detail: `${so}${vC}`,
+         detailItem: null
+       };
+       const cC = null !== (aC = To[DC]) && void 0 !== aC ? aC : KC() ? Mo[DC] : void 0;
+       if (LC && void 0 !== cC) return {
+         name: bC,
+         detail: `${so}${cC}`,
+         detailItem: null
+       };
+       const hC = Al[DC];
+       if (void 0 !== hC) return {
+         name: bC,
+         detail: `${so}lookDeposit`,
+         detailItem: (0, MC.ac)(hC, CC.displayName(hC))
+       };
+       const kC = CC.harvestLevel(DC);
+ ... (12 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L574-L579` → after: `L1744-L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1744-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1744-L1746) · [Before (L574-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L574-L579)

```diff
-         id: eX,
-         shownName: WX,
-         lifeformType: null === WX && null !== (oX = null !== (cX = ZX) && void 0 !== cX ? cX : NX) && void 0 !== oX ? oX : null,
-         colour: GX || TX(eX, "killfeedColour") || (jX ? bX : QX),
-         local: jX,
-         realName: SX
+         name: bC,
+         detail: (0, MC.Ge)(CC.description(DC)),
+         detailItem: null
```

#### 62. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L589` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1751) · [Before (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L589)

```diff
-       null === zX ? (SX.length === jX && SX.shift(), SX.push(XX)) : zX(XX())
+       return CC < hl.q - 24
```

#### 63. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L592-L601` → after: `L1757-L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1757-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1757-L1758) · [Before (L592-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L592-L601)

```diff
-     function pX() {
-       ZX || (ZX = !0, (0, PX.n)(AX.sc.PlayerKilled, (XX => {
-         const RX = (0, hX.i)(XX);
-         (0, hX.b)(RX) && JX((() => GX(RX)))
-       })), (0, PX.n)(AX.sc.CustomKillfeed, (XX => {
-         const RX = (0, hX.i)(XX);
-         (0, hX.b)(RX) && (0, hX.b)(RX.killer) && (0, hX.b)(RX.victim) && JX((() => NX(RX)))
-       })), (0, PX.h)((() => {
-         SX = []
-       })))
+     function Oo(CC) {
+       return CC === Fo || CC === Jo
```

#### 64. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L603-L605` → after: `L1760-L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1760-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1760-L1761) · [Before (L603-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L603-L605)

```diff
-     const BX = Object.freeze([0, 0, 0]),
-       VX = [0, 0, 0],
-       MX = [0, 0, 0],
+     const Vo = [...hl.N, "Belt Lift", "Belt Drop"];
+     const Ho = ["Belt Lift", "Belt Drop"],
```

#### 65. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L607-L624` → after: `L1763-L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1763-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1763-L1835) · [Before (L607-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L607-L624)

```diff
-         kill: {
-           watch(XX) {
-             if (WX = !0, 0 === SX.length) return zX = XX, () => {
-               WX = !1, zX = null
-             };
-             const RX = setTimeout((() => {
-               const RX = SX;
-               SX = [], zX = XX;
-               for (const fX of RX) try {
-                 XX(fX())
-               } catch (CX) {
-                 console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", CX)
-               }
-             }), 0);
-             return () => {
-               clearTimeout(RX), WX = !1, zX = null
- ... (2 more removed lines; see GitHub link above)
+         leftRight: "leftFront",
+         leftFront: "frontRight",
+         frontRight: null
+       };
+ 
+     function mo(CC) {
+       return CC.split("|")[0]
+     }
+ 
+     function fo(CC) {
+       const DC = /\|rot(\d)/.exec(CC);
+       return DC ? Number(DC[1]) : 1
+     }
+ 
+     function Go(CC) {
+       return CC % 4 + 1
+ ... (57 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L628-L640` → after: `L1889-L1920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1889-L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1889-L1920) · [Before (L628-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L628-L640)

```diff
-         localPos() {
-           const XX = (0, LX.h)();
-           if (null === XX) return BX;
-           const RX = XX.api.apiView;
-           for (let CX = 0; CX < 3; CX++) VX[CX] = oX.v.localPos(RX, 0, CX);
-           return VX
-         },
-         targetedBlockPos() {
-           const XX = (0, LX.h)();
-           if (null === XX || oX.v.targetBlockId(XX.api.apiView, 0) === oX.$c) return null;
-           for (let RX = 0; RX < 3; RX++) MX[RX] = oX.v.targetBlock(XX.api.apiView, 0, RX);
-           return MX
-         }
+         Helmet: "Nova Helmet",
+         Chestplate: "Nova Chestplate",
+         Gauntlets: "Nova Gauntlets",
+         Leggings: "Nova Leggings",
+         Boots: "Nova Boots"
+       },
+       ha = Object.values(ca);
+ 
+     function ka(CC, DC, lC) {
+       return Math.min(function(CC) {
+         return KC() && cC(CC) >= 5 ? 20 : 10
+       }(lC), Math.floor(function(CC, DC) {
+         return Math.max(0, CC) + (KC() ? Math.max(0, DC) : 0)
+       }(CC, DC) / 5))
+     }
+ 
+ ... (16 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L642-L646` → after: `L1922-L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1922-L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1922-L1961) · [Before (L642-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L642-L646)

```diff
-   },
-   40605: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => fX
-     });
+     }
+     const ra = {
+       6: "gearPerkStage1",
+       7: "gearPerkStage2",
+       8: "gearPerkStage3",
+       9: "gearPerkStage4",
+       10: "gearPerkStage5",
+       11: "gearPerkAtomic1",
+       12: "gearPerkAtomic2",
+       13: "gearPerkAtomic3",
+       14: "gearPerkAtomic4",
+       15: "gearPerkAtomic5"
+     };
+     var ya = lC(38883),
+       ia = lC(3603),
+       Xa = lC(3597),
+ ... (24 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L649` → after: `L1964-L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1964-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1964-L1981) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L649)

```diff
-         this.members = new Map
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
+         this.requestBook = CC, this.view = {
+           name: null,
+           rows: [],
+           reward: null,
+           goal: null,
+           pulse: 0,
+           itemNames: {},
+           side: null,
+           sideCameUpAt: 0,
+           tier: null,
+           core: null,
+           chapters: null,
+           also: [],
+           depth: null,
+           tutorial: "on",
+ ... (2 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L651-L677` → after: `L1983-L16288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1983-L16288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L1983-L16288) · [Before (L651-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L651-L677)

```diff
-       apply(XX) {
-         const RX = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const fX of XX.za) {
-           let XX = this.members.get(fX.Wa);
-           if (XX || (XX = {
-               name: null,
-               settings: {}
-             }, this.members.set(fX.Wa, XX), RX.added.push(fX.Wa)), null !== fX.Ja && (XX.name = fX.Ja), null !== fX.pa || fX.Ba.length > 0) {
-             const CX = null === fX.pa ? {} : JSON.parse(fX.pa);
-             Object.assign(XX.settings, CX);
-             for (const RX of fX.Ba) delete XX.settings[RX], CX[RX] = void 0;
-             RX.settingChanges.push({
- ... (11 more removed lines; see GitHub link above)
+       get() {
+         return this.view
+       }
+       set(CC, DC) {
+         var lC, oC, aC, PC, AC, KC, LC, vC;
+         const bC = JSON.stringify(CC.baf2QuestName) === JSON.stringify(this.view.name),
+           cC = new Set(this.view.rows.filter((CC => CC.done)).map((CC => CC.id))),
+           hC = new Set(this.view.rows.filter((CC => CC.justFinished)).map((CC => CC.id))),
+           kC = CC.baf2QuestSide,
+           QC = null !== kC && !0 === CC.baf2QuestSideFocus;
+         let rC = !1,
+           yC = 0;
+         const iC = CC.baf2QuestSteps.map((CC => {
+             const DC = fa(CC, qa.has(CC[0]) ? CC[0] : "" + yC++),
+               lC = bC && DC.done && !cC.has(DC.id);
+             return DC.justFinished = lC || bC && DC.done && hC.has(DC.id), rC ||= lC, DC
+ ... (14290 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L680` → after: `L16557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R16557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L16557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L16557) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L680)

```diff
-         return RX
+         this.draw(CC, bC, DC.bladeStruck)
```

#### 71. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L682-L683` → after: `L16559-L16850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R16559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L16559-L16850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L16559-L16850) · [Before (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L682-L683)

```diff
-       has(XX) {
-         return this.members.has(XX)
+       dispose() {
+         var CC;
+         null === (CC = this.particles) || void 0 === CC || CC.stop(), this.particles = null
+       }
+       draw(CC, DC, lC) {
+         if (!CC.particlesEnabled() || DC.length < 2) return;
+         const oC = performance.now();
+         this.budget = Math.min(ji, this.budget + (oC - this.lastMs) / 1e3 * ji), this.lastMs = oC;
+         const aC = [];
+         let PC = 0,
+           AC = DC[0];
+         for (const iC of DC.slice(1)) {
+           const CC = Math.min(48, Math.round(Math.hypot(iC[0] - AC[0], iC[1] - AC[1], iC[2] - AC[2]) * this.style.perBlock));
+           aC.push([AC, iC, CC]), PC += CC, AC = iC
+         }
+         const KC = lC.length;
+ ... (276 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L685-L686` → after: `L16852-L16898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R16852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L16852-L16898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L16852-L16898) · [Before (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L685-L686)

```diff
-       ids() {
-         return [...this.members.keys()]
+       trackerBox() {
+         var CC, DC;
+         const lC = null !== (CC = this.tracker) && void 0 !== CC && CC.isConnected ? this.tracker : null !== (DC = this.trackers[0]) && void 0 !== DC ? DC : null;
+         if (lC !== this.tracker && this.watch(lC), this.boxStale && lC) {
+           var oC, aC, PC;
+           this.boxStale = !1;
+           const CC = lC.closest(".NoRoom") ? null : lC.getBoundingClientRect(),
+             DC = CC && CC.width > 0 ? null === (oC = this.hud) || void 0 === oC ? void 0 : oC.getBoundingClientRect() : void 0,
+             AC = CC && DC ? Math.max(CC.top, DC.top) : null !== (aC = null === CC || void 0 === CC ? void 0 : CC.top) && void 0 !== aC ? aC : 0,
+             KC = CC && DC ? Math.min(CC.bottom, DC.bottom) : null !== (PC = null === CC || void 0 === CC ? void 0 : CC.bottom) && void 0 !== PC ? PC : 0;
+           this.box = CC && CC.width > 0 && KC > AC ? {
+             left: CC.left,
+             top: AC,
+             right: CC.right,
+             bottom: KC
+           } : null
+ ... (31 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L688` → after: `L16900-L16912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R16900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L16900-L16912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L16900-L16912) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L688)

```diff
-       getName(XX) {
+       liftAbove(CC, DC, lC) {
+         var oC;
+         const aC = this.anchorOf(CC);
+         if (!aC) return 0;
+         const PC = aC.x + lC + (null !== (oC = this.labelOffsets.get(CC)) && void 0 !== oC ? oC : 0),
+           {
+             halfWidth: AC,
+             labelled: KC
+           } = this.extentOf(CC),
+           LC = aC.y + this.em * (KC ? 6.2 : 3);
+         return LC < DC.top - 6 || PC + AC < DC.left - 6 || PC - AC > DC.right + 6 ? 0 : DC.top - 6 - LC
+       }
+       watch(CC) {
```

#### 74. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L690` → after: `L16914-L16931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R16914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L16914-L16931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L16914-L16931) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L690)

```diff
-         return null !== (RX = null === (CX = this.members.get(XX)) || void 0 === CX ? void 0 : CX.name) && void 0 !== RX ? RX : void 0
+         this.tracker && this.sizes.unobserve(this.tracker), null === (DC = this.hud) || void 0 === DC || DC.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = CC, this.hud = null !== (lC = null === CC || void 0 === CC ? void 0 : CC.closest(". … [truncated]
+           passive: !0
+         }), this.hudStyle.observe(this.hud, {
+           attributes: !0,
+           attributeFilter: ["style", "class"]
+         }))
+       }
+       shiftLeftOf(CC, DC) {
+         var lC;
+         const oC = this.anchorOf(CC);
+         if (!oC) return 0;
+         const {
+           y: aC
+         } = oC, PC = oC.x + (null !== (lC = this.labelOffsets.get(CC)) && void 0 !== lC ? lC : 0), AC = this.em, {
+           halfWidth: KC,
+           labelled: LC
+ ... (2 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L692` → after: `L16933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R16933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L16933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L16933) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L692)

```diff
-       getSettings(XX) {
+       shiftOnScreen(CC) {
```

#### 76. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L694` → after: `L16935-L16940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R16935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L16935-L16940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L16935-L16940) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L694)

```diff
-         return null === (RX = this.members.get(XX)) || void 0 === RX ? void 0 : RX.settings
+         const lC = this.anchorOf(CC);
+         if (!lC) return 0;
+         const {
+           halfWidth: oC
+         } = this.extentOf(CC), aC = lC.x + (null !== (DC = this.labelOffsets.get(CC)) && void 0 !== DC ? DC : 0), PC = aC + oC - (this.innerWidth - 6);
+         return PC > 0 ? -PC : Math.max(0, 6 - (aC - oC))
```

#### 77. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L696` → after: `L16942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R16942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L16942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L16942) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L696)

```diff
-       getSetting(XX, RX) {
+       runLabelAside(CC, DC) {
```

#### 78. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L698` → after: `L16944-L17012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R16944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L16944-L17012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L16944-L17012) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L698)

```diff
-         return null === (CX = this.members.get(XX)) || void 0 === CX ? void 0 : CX.settings[RX]
+         let oC = null;
+         for (let AC = 0; AC < CC.children.length; AC++) CC.children[AC].classList.contains("DirectionArrowLabel") && (oC = CC.children[AC]);
+         if (!oC) return 0;
+         const aC = CC.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(CC) : null,
+           PC = (aC && this.api ? this.side.sideOf(this.api, {
+             x: aC.x / this.innerWidth * 100,
+             y: aC.y / this.innerHeight * 100
+           }, DC, this.project) : 0) * this.halfWidthOf(oC);
+         return PC !== (null !== (lC = this.sideLabels.get(oC)) && void 0 !== lC ? lC : 0) && (oC.style.transform = 0 === PC ? "" : `translateX(-50%) translateX(${PC}px)`, 0 === PC ? this.sideLabels.delete(oC) : this.sideLabels.set(oC, PC)), PC
+       }
+       extentOf(CC) {
+         let DC = this.em,
+           lC = !1;
+         for (let oC = 0; oC < CC.children.length; oC++) {
+           const aC = CC.children[oC],
+             PC = aC.classList.contains("DirectionArrowLabel");
+ ... (53 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L701` → after: `L17015-L17765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R17015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L17015-L17765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/281.js#L17015-L17765) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/281.js#L701)

```diff
-         this.members.clear()
+         this.picks.clear()
+       }
+       yk(CC, DC, lC) {
+         this.picks.set(CC, {
+           item: DC,
+           had: lC(DC)
+         }), this.select(CC, DC)
+       }
+     }(Ma.p);
+ 
+     function Gi(CC) {
+       return DC => {
+         let lC = 0;
+         for (const oC of CC.getInventoryItems())(null === oC || void 0 === oC ? void 0 : oC.name) === DC && (lC += null === oC.amount ? 1 : Math.max(oC.amount, 0));
+         return lC
+       }
+ ... (735 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L15` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L4) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L4-L15)

```diff
-   41120: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => aX
-     });
-     const fX = 1e3;
- 
-     function aX(XX, RX) {
-       const CX = performance.now() + XX;
-       return 0 !== RX && Math.abs(CX - RX) < fX ? RX : CX
-     }
-   },
-   41312: (XX, RX, CX) => {
+   54173: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L17` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L6) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L17)

```diff
-       default: () => oC
+       PostMatchPodium: () => XC
```

#### 3. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L19-L34` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L8-L9) · [Before (L19-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L19-L34)

```diff
-     var fX = CX(58);
-     const aX = "shootingLobby",
-       nX = {
-         Red: "#fc6464",
-         Blue: "#4f94f1"
-       };
- 
-     function AX(XX, RX) {
-       const CX = XX.reduce(((XX, RX) => XX + RX[5]), 0);
-       return 0 === CX ? 0 === XX.length ? 0 : Math.round(100 / XX.length) : Math.round(XX[RX][5] / CX * 100)
-     }
-     var oX = CX(27),
-       iX = CX(3483),
-       LX = CX(41111),
-       cX = CX(41103),
-       dX = CX(1189),
+     var oC = lC(81),
+       aC = lC(1214),
```

#### 4. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L36-L235` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L11-L21) · [Before (L36-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L36-L235)

```diff
-       PX = CX(2188),
-       GX = CX(1482),
-       NX = CX(1590),
-       eX = CX(5233),
-       bX = CX(5647),
-       QX = CX(38142),
-       TX = CX(1275),
-       uX = CX(395),
-       jX = CX(3374),
-       SX = CX(1344),
-       zX = CX(1373);
-     const WX = "shootingOverlays:";
- 
-     function ZX(XX, RX) {
-       var CX;
-       return "tdm" === RX && VX(XX) ? nX[XX] : null !== (CX = (0, uX.Db)(XX)) && void 0 !== CX ? CX : "#ffffff"
- ... (184 more removed lines; see GitHub link above)
+       AC = lC(35897),
+       KC = lC(54180),
+       LC = lC(54183),
+       vC = lC(2256),
+       bC = lC(2186),
+       cC = lC(1312),
+       hC = lC(38764),
+       kC = lC(1431);
+     const QC = [1, 0, 2],
+       rC = [.26, .17, .1],
+       yC = [.78, .7, .7];
```

#### 5. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L238-L304` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L24) · [Before (L238-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L238-L304)

```diff
-       var RX;
-       let {
-         store: CX,
-         variation: fX
-       } = XX;
-       const {
-         t: aX
-       } = (0, TX.E)(), nX = qX(CX, "leaderboard"), AX = qX(CX, "hud"), [, oX = "lobby", , LX = "normal", , , cX = "", , , dX = null] = null !== (RX = AX.wire) && void 0 !== RX ? RX : [], bX = (0, QX.i)("match" === oX ? AX.endsAt : 0), uX = (0, PX.h)("players").localId, jX = "tdm" … [truncated]
-       return (0, zX.jsx)(eX.b, {
-         close: iX.i,
-         togglePointerLock: !1,
-         className: "ShootingBoardOverlay",
-         children: (0, zX.jsxs)("section", {
-           className: hX()("ShootingBoard", {
-             ShootingBoardFfa: !jX
-           }),
- ... (51 more removed lines; see GitHub link above)
+       return AC.i.openMobLineup(CC)
```

#### 6. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L306-L307` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L26) · [Before (L306-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L306-L307)

```diff
- 
-     function IX(XX) {
+     const XC = (0, oC.memo)((function(CC) {
```

#### 7. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L309-L312` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L28) · [Before (L309-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L309-L312)

```diff
-         title: RX,
-         team: CX,
-         rows: fX,
-         localId: aX
+         view: DC
```

#### 8. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L314-L384` → after: `L30-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L30-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L30-L40) · [Before (L314-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L314-L384)

```diff
-       const {
-         t: nX
-       } = (0, TX.E)(), AX = FX(), oX = [{
-         key: "name",
-         header: (0, zX.jsxs)("span", {
-           className: "ShootingBoardTeam",
-           children: [(0, zX.jsxs)("span", {
-             children: [RX, (null === CX || void 0 === CX ? void 0 : CX.mine) && (0, zX.jsxs)("span", {
-               className: "ShootingBoardYou",
-               children: [" \xb7 ", nX(`${WX}you`)]
-             })]
-           }), CX && (0, zX.jsx)("b", {
-             children: CX.score
-           })]
-         })
-       }, {
- ... (55 more removed lines; see GitHub link above)
+       const lC = (0, vC.g)("players"),
+         aC = (0, oC.useRef)(null),
+         PC = QC.filter((CC => CC < DC.podium.length)),
+         AC = (0, oC.useMemo)((() => PC.map((CC => {
+           const oC = DC.podium[CC];
+           return {
+             cosmetics: (0, hC.p)(oC, lC.byId),
+             size: yC[CC],
+             qB: null,
+             animation: KC.j,
+             lift: rC[CC]
```

#### 9. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L386-L588` → after: `L42-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L42-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L42-L54) · [Before (L386-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L386-L588)

```diff
-         })
-       })
-     }
-     var wX = CX(38128),
-       HX = CX(38196),
-       sX = CX(23),
-       OX = CX(5640),
-       gX = CX(2204),
-       EX = CX(5241),
-       tX = CX(3692),
-       rX = CX(1585),
-       XR = CX(1616),
-       RR = CX(40117);
-     const CR = "shooting:vote";
-     class fR {
-       constructor(XX, RX) {
- ... (187 more removed lines; see GitHub link above)
+         }))), [DC.Pc]),
+         bC = (0, oC.useMemo)((() => ({
+           figures: AC,
+           shown: AC.map((() => !0))
+         })), [AC]);
+       return (0, LC.c)(aC, iC, bC), (0, kC.jsxs)("div", {
+         className: "PostMatchPodium",
+         style: {
+           "--columns": PC.length
+         },
+         children: [(0, kC.jsx)("div", {
+           className: "PostMatchPodiumFigures MobPreview",
+           ref: aC
```

#### 10. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L590-L605` → after: `L56-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L56-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L56-L61) · [Before (L590-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L590-L605)

```diff
-           className: "ShootingMapCardBar",
-           children: (0, zX.jsx)("i", {
-             style: {
-               width: `${CX}%`
-             }
-           })
-         }), (0, zX.jsxs)("div", {
-           className: "ShootingMapCardFooter",
-           children: [AX && (0, zX.jsx)(oR, {
-             voters: eX
-           }), (0, zX.jsx)("span", {
-             className: "ShootingMapCardChance",
-             children: oX("shootingLobby:chance", {
-               percent: CX
-             })
-           })]
+           className: "PostMatchPodiumSteps",
+           children: PC.map((CC => (0, kC.jsx)(RC, {
+             view: DC,
+             row: DC.podium[CC],
+             place: CC
+           }, CC)))
```

#### 11. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L608-L624` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L64) · [Before (L608-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L608-L624)

```diff
-     }
- 
-     function oR(XX) {
-       let {
-         voters: RX
-       } = XX;
-       const CX = (0, PX.h)("players");
-       return (0, zX.jsx)("span", {
-         className: "ShootingMapCardHeads",
-         children: RX.slice(0, 8).map((XX => {
-           var RX;
-           return (null === (RX = CX.byId[XX]) || void 0 === RX ? void 0 : RX.cosmetics) && (0, zX.jsx)(xX, {
-             playerId: XX
-           }, XX)
-         }))
-       })
- ... (1 more removed lines; see GitHub link above)
+     }));
```

#### 12. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L628-L654` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L69-L71) · [Before (L628-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L628-L654)

```diff
-         store: RX,
-         votes: CX,
-         variation: fX
-       } = XX;
-       const aX = qX(RX, "lobby"),
-         nX = (0, PX.h)("localPlayerAlive"),
-         AX = (0, PX.g)("connectedGame", (XX => XX.replay));
-       if ("lobby" !== aX.wire[0] || AX) return null;
-       const oX = aX.wire;
-       return (0, zX.jsxs)(zX.Fragment, {
-         children: [(0, zX.jsx)(LR, {
-           wire: oX,
-           startsAt: aX.startsAt,
-           variation: fX
-         }), nX && oX[9].length > 0 && (0, zX.jsx)(wX.c, {
-           children: (0, zX.jsx)(nR, {
- ... (11 more removed lines; see GitHub link above)
+         view: lC,
+         row: oC,
+         place: aC
```

#### 13. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L658-L660` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L75) · [Before (L658-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L658-L660)

```diff
-       } = (0, TX.E)(), [AX, oX] = (0, fX.useState)(null), [iX, LX] = (0, fX.useState)(null), cX = (0, HX.p)(AX, iX), [, dX, , hX, PX, NX, eX, bX, QX] = RX, {
-         isTouchScreen: uX
-       } = (0, sX.n)(["isTouchScreen"]);
+       } = (0, cC.E)(), KC = (0, hC.k)(lC, oC);
```

#### 14. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L662-L665` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L77-L82) · [Before (L662-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L662-L665)

```diff
-         ref: LX,
-         className: "ShootingLobbyStatusContainer",
-         style: null === cX ? void 0 : {
-           top: cX
+         className: PC()("PostMatchPodiumStep", `Place-${aC+1}`, {
+           IsLocal: oC.isLocal
+         }),
+         style: {
+           "--stepHeight": .151 + rC[aC],
+           "--teamColour": null !== (DC = oC.colour) && void 0 !== DC ? DC : void 0
```

#### 15. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L668-L718` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L85) · [Before (L668-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L668-L718)

```diff
-           ref: oX,
-           className: "ShootingLobbyStatus",
-           children: [(0, zX.jsx)(cR, {
-             waiting: "waiting" === dX,
-             startsAt: CX
-           }), "tdm" === aX && (0, zX.jsxs)("div", {
-             className: "ShootingLobbyTeams",
-             children: [(0, zX.jsx)(dR, {
-               team: "Blue",
-               count: eX,
-               cap: bX,
-               mine: "Blue" === QX
-             }), (0, zX.jsx)("span", {
-               className: "ShootingLobbyTeamHint",
-               children: nX(uX ? "shootingLobby:teamHintTouch" : "" === QX ? "shootingLobby:teamHintPick" : "shootingLobby:teamHintSwitch")
-             }), (0, zX.jsx)(dR, {
- ... (35 more removed lines; see GitHub link above)
+           className: "PostMatchPodiumBlock",
```

#### 16. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L720-L721` → after: `L87-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L87-L88) · [Before (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L720-L721)

```diff
-             className: "ShootingLobbyCountdownLabel",
-             children: fX("shootingLobby:startingIn")
+             className: "PostMatchPodiumPlace FullyFancyText",
+             children: aC + 1
```

#### 17. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L723-L998` → after: `L90-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L90-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L90-L100) · [Before (L723-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L723-L998)

```diff
-             className: hX()("ShootingLobbyCountdownTime", {
-               Soon: aX < 10
-             }),
-             children: (0, QX.c)(aX)
-           })]
-         })]
-       })
-     }
- 
-     function dR(XX) {
-       let {
-         team: RX,
-         count: CX,
-         cap: fX,
-         mine: aX
-       } = XX;
- ... (260 more removed lines; see GitHub link above)
+             className: "PostMatchPodiumName SmallTextBold",
+             children: oC.name
+           }), (oC.isMvp || oC.isSvp) && (0, kC.jsx)("span", {
+             className: PC()("PostMatchTag", oC.isMvp ? "Tag-mvp" : "Tag-svp"),
+             children: AC(oC.isMvp ? "postMatch:mvp" : "postMatch:svp")
+           }), null !== KC && (0, kC.jsxs)("span", {
+             className: "PostMatchPodiumStat SmallTextBold",
+             children: [(0, kC.jsx)("b", {
+               children: KC.value
+             }), " ", (0, kC.jsx)(bC.b, {
+               text: KC.label
```

#### 18. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1024-L1107` → after: `L106-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L106-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L106-L119) · [Before (L1024-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L1024-L1107)

```diff
-     const jR = (0, fX.memo)((function(XX) {
-       let {
-         wire: RX
-       } = XX;
-       const {
-         isTouchScreen: CX
-       } = (0, sX.n)(["isTouchScreen"]);
-       return CX ? (0, zX.jsx)("div", {
-         className: "CubeWarfarePerkColumnTouch",
-         children: (0, zX.jsx)(SR, {
-           wire: RX,
-           touch: !0
-         })
-       }) : (0, zX.jsx)(wX.c, {
-         placement: "bottomLeft",
-         children: (0, zX.jsx)(SR, {
- ... (68 more removed lines; see GitHub link above)
+   },
+   54183: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC
+     });
+     var oC = lC(81),
+       aC = lC(4038);
+ 
+     function PC(CC, DC, lC) {
+       const PC = (0, oC.useRef)(null),
+         {
+           width: AC,
+           height: KC
+         } = (0, aC.e)(CC);
```

#### 19. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1109-L1113` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L121-L123) · [Before (L1109-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L1109-L1113)

```diff
-         const CX = XX - performance.now();
-         if (0 === XX || CX <= 0) return;
-         const fX = window.setTimeout(RX, CX);
-         return () => {
-           window.clearTimeout(fX)
+         const lC = DC(CC.current);
+         return PC.current = lC, () => {
+           lC.close(), PC.current = null
```

#### 20. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1117-L1217` → after: `L131-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L131-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L131-L139) · [Before (L1117-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L1117-L1217)

```diff
-     const WR = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];
- 
-     function ZR(XX) {
-       let {
-         store: RX
-       } = XX;
-       const CX = VR(qX(RX, "kill"), 2500),
-         fX = FX();
-       return CX ? (0, zX.jsx)(pR, {
-         victimName: fX(CX.wire[2]),
-         headshot: CX.wire[4],
-         killsThisLife: CX.wire[5],
-         gold: CX.wire[6]
-       }, CX.seq) : null
-     }
- 
- ... (85 more removed lines; see GitHub link above)
+   },
+   54180: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => hC,
+       g: () => cC,
+       j: () => LC
+     });
+     var oC = lC(39204),
+       aC = lC(40763);
```

#### 21. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1220-L1841` → after: `L142-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L142-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L142-L147) · [Before (L1220-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L1220-L1841)

```diff
-       return zR(XX ? XX.at + RX : 0), XX && performance.now() - XX.at < RX ? XX : null
-     }
-     var MR = CX(3460);
- 
-     function UR() {
-       var XX, RX;
-       const CX = null === (XX = (0, MR.k)("currencyAmounts")) || void 0 === XX || null === (RX = XX.gold) || void 0 === RX ? void 0 : RX.amount,
-         [aX, nX] = (0, fX.useState)(0),
-         AX = (0, fX.useRef)(CX);
-       return (0, fX.useEffect)((() => {
-         void 0 !== CX && void 0 !== AX.current && CX > AX.current && nX((XX => XX + 1)), AX.current = CX
-       }), [CX]), void 0 === CX ? null : (0, zX.jsx)(wX.c, {
-         placement: "statBars",
-         children: (0, zX.jsxs)("div", {
-           className: hX()("CubeWarfareWallet SmallTextBold", {
-             Bump: aX > 0
- ... (606 more removed lines; see GitHub link above)
+       let [lC, oC, aC] = CC;
+       return [0, .5, 1].map((CC => ({
+         timeFraction: CC,
+         rotation: {
+           uP: "catmull-rom-spline",
+           point: [lC, oC, aC + (.5 === CC ? DC : 0)]
```

#### 22. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1843-L1849` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L149) · [Before (L1843-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L1843-L1849)

```diff
-       }), [AX]), (0, fX.useEffect)((() => (0, iX.G)((XX => (0, zX.jsx)(DR, {
-         store: aX,
-         variation: nX,
-         state: XX
-       })))), [aX, nX]), (0, zX.jsx)(tR, {
-         store: aX
-       })
+       })))
```

#### 23. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1852-L1891` → after: `L152-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L152-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L152-L164) · [Before (L1852-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L1852-L1891)

```diff
-     function aC(XX) {
-       return (0, zX.jsxs)(zX.Fragment, {
-         children: [(0, zX.jsx)(KR, {
-           ...XX
-         }), (0, zX.jsx)(fC, {
-           ...XX
-         }), (0, zX.jsx)(iR, {
-           ...XX
-         })]
-       })
-     }
-     const nC = "CubeWarfareUi",
-       AC = "CubeWarfareFfa",
-       oC = function(XX, RX, CX, nX) {
-         let {
-           localPlayerId: AX
- ... (24 more removed lines; see GitHub link above)
+     function AC(CC, DC, lC) {
+       return {
+         RP: 3200,
+         loop: !0,
+         xP: {
+           Root: {
+             timeline: [0, .5, 1].map((CC => ({
+               timeFraction: CC,
+               position: {
+                 uP: "catmull-rom-spline",
+                 point: [0, .5 === CC ? .18 : 0, 0]
+               }
+             })))
```

#### 24. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1893-L1895` → after: `L166-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L166-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L166-L173) · [Before (L1893-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L1893-L1895)

```diff
-           onClose: () => {
-             var XX, RX, CX;
-             document.body.classList.remove(nC, AC), null === (XX = PX) || void 0 === XX || XX(), PX = null, null === (RX = GX) || void 0 === RX || RX.dispose(), GX = null, null === (CX = NX) || void 0 === CX || CX.dispose(), NX = null
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((CC => ({
+               timeFraction: CC,
+               rotation: {
+                 uP: "catmull-rom-spline",
+                 point: [0, .25 === CC ? .12 : .75 === CC ? -.12 : 0, 0]
+               }
+             })))
```

#### 25. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1897-L1899` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L175-L176) · [Before (L1897-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L1897-L1899)

```diff
-           onAfterRender: (XX, RX) => {
-             var CX;
-             null === (CX = GX) || void 0 === CX || CX.frame(RX.cameraHeading)
+           ArmLeftMesh: {
+             timeline: PC(CC, lC)
```

#### 26. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1901-L1903` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L178-L179) · [Before (L1901-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L1901-L1903)

```diff
-           onReceivedMessageFromServer: (XX, RX) => {
-             var CX;
-             (dX.ld(XX, RX), XX === aX) && (null === (CX = NX) || void 0 === CX || CX.onLobby(dX.get("lobby").wire))
+           ArmRightMesh: {
+             timeline: PC(DC, -lC)
```

#### 27. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1908-L1932` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L191) · [Before (L1908-L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L1908-L1932)

```diff
-   41111: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => nX
-     });
-     var fX = CX(58),
-       aX = CX(1373);
-     const nX = (0, fX.memo)((function(XX) {
-       let {
-         controller: RX
-       } = XX;
-       return (0, aX.jsxs)("div", {
-         className: "DamageFeedback",
-         ref: RX.bindElement,
-         children: [(0, aX.jsx)("div", {
-           className: "DamageFeedbackLow",
-           children: (0, aX.jsx)("div", {
- ... (9 more removed lines; see GitHub link above)
+   40763: (CC, DC, lC) => {
```

#### 28. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1936-L2168` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L196) · [Before (L1936-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L1936-L2168)

```diff
-     var fX = CX(27);
-     const aX = "DamageFeedbackArcsShown",
-       nX = .45,
-       AX = .2;
-     class oX {
-       constructor(XX, RX) {
-         let {
-           arcs: CX = !0,
-           edgeGlow: aX = !0,
-           lowHealthShade: nX = !0,
-           enabled: AX = !0
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.api = XX, this.localPlayerId = RX, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
-           frac: 0,
-           at: -1 / 0
-         }, this.maxHealth = null, this.va = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = XX => {
- ... (217 more removed lines; see GitHub link above)
+     const oC = new WeakMap;
```

#### 29. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L2171` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L199) · [Before (L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L2171)

```diff
-       return Math.abs(Math.atan2(Math.sin(XX - RX), Math.cos(XX - RX)))
+       return oC.set(CC, DC), CC
```

#### 30. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L2175-L2179` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/282.js#L203-L204) · [Before (L2175-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/282.js#L2175-L2179)

```diff
-       return Math.max(0, Math.min(1, XX))
-     }
- 
-     function cX(XX, RX) {
-       const CX = XX.indexOf(RX); - 1 !== CX && XX.splice(CX, 1)
+       var DC;
+       return null !== (DC = oC.get(CC)) && void 0 !== DC ? DC : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L4-L9)

```diff
-   41485: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => LX
-     });
-     var fX = CX(5393);
-     const aX = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];
+   41870: (CC, DC, lC) => {
+     CC.exports = aC;
+     var oC = lC(393);
```

#### 2. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L11-L18` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L8-L11) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L11-L18)

```diff
-     function nX(XX) {
-       return new Promise(((RX, CX) => {
-         XX.onsuccess = () => {
-           RX(XX.result)
-         }, XX.onerror = () => {
-           CX(XX.error)
-         }
-       }))
+     function aC(CC, DC) {
+       if (!(this instanceof aC)) return new aC(CC, DC);
+       var lC = oC.create();
+       oC.add(lC, CC, DC), this.base = oC.min(oC.create(), CC, lC), this.vec = oC.clone(DC), this.max = oC.max(oC.create(), CC, lC), this.mag = oC.length(this.vec)
```

#### 3. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L20-L29` → after: `L13-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L13-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L13-L67) · [Before (L20-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L20-L29)

```diff
- 
-     function AX(XX) {
-       return new Promise(((RX, CX) => {
-         XX.oncomplete = () => {
-           RX()
-         }, XX.onerror = () => {
-           CX(XX.error)
-         }, XX.onabort = () => {
-           var RX;
-           CX(null !== (RX = XX.error) && void 0 !== RX ? RX : new Error("IndexedDB transaction aborted"))
+     var PC = aC.prototype;
+     PC.width = function() {
+       return this.vec[0]
+     }, PC.height = function() {
+       return this.vec[1]
+     }, PC.depth = function() {
+       return this.vec[2]
+     }, PC.x0 = function() {
+       return this.base[0]
+     }, PC.y0 = function() {
+       return this.base[1]
+     }, PC.z0 = function() {
+       return this.base[2]
+     }, PC.x1 = function() {
+       return this.max[0]
+     }, PC.y1 = function() {
+ ... (39 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L31` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L69-L70) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L31)

```diff
-       }))
+         return LC && (LC[0] = DC + bC * aC, LC[1] = lC + bC * PC, LC[2] = oC + bC * AC), vC && (vC[0] = vC[1] = vC[2] = 0), 0
+       }(CC, AC, KC, LC, vC /= hC, bC /= hC, cC /= hC, oC = "undefined" === typeof oC ? 64 : +oC, aC, PC)
```

#### 5. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L35` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L82) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L35)

```diff
-       return IDBKeyRange.bound([XX], [XX, []])
+       return null !== aC && CC === aC
```

#### 6. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L38-L39` → after: `L85-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L85-L86) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L38-L39)

```diff
-     function iX(XX, RX) {
-       return IDBKeyRange.bound([XX, RX], [XX, RX, []])
+     function AC() {
+       this.ZN = !1, this.stopPropagation = !1, this.FN = !1, this.disabled = !1
```

#### 7. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L42-L52` → after: `L89-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L89-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L89-L119) · [Before (L42-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L42-L52)

```diff
-       constructor() {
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
+       constructor(CC, DC) {
+         this.version = "0.7.0";
+         var lC = Object.assign({}, new AC, DC || {});
+         this.element = CC || document, this.ZN = !!lC.ZN, this.stopPropagation = !!lC.stopPropagation, this.FN = !!lC.FN, this.disabled = !!lC.disabled, this.filterEvents = (CC, DC) => !0, this.ignoreEvent = CC => !1, this.down = new oC.EventEmitter, this.up = new oC.EventEmitter … [truncated]
+           dx: 0,
+           dy: 0,
+           OlC: 0,
+           VlC: 0,
+           HlC: 0
+         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
+           lastX: 0,
+           lastY: 0,
+           currID: null
+         }, "loading" !== document.readyState ? vC(this) : document.addEventListener("DOMContentLoaded", (CC => {
+           vC(this)
+         }), {
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L55-L157` → after: `L122-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L122-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L122-L126) · [Before (L55-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L55-L157)

```diff
-       putRecording(XX) {
-         this.write(["recordings"], (RX => {
-           RX.objectStore("recordings").put(XX)
-         }))
-       }
-       putVideoSequence(XX, RX, CX) {
-         this.write(["recordings", "videoSequences"], (fX => {
-           fX.objectStore("recordings").put(XX), fX.objectStore("videoSequences").put({
-             recordingId: XX.recordingId,
-             segmentId: RX,
-             sequence: CX
-           })
-         }))
-       }
-       appendVideo(XX, RX) {
-         this.write(["videoHeaders", "videoChunks"], (CX => {
- ... (87 more removed lines; see GitHub link above)
+       getBindings() {
+         var CC = {};
+         for (var DC in this._keyBindmap) {
+           this._keyBindmap[DC].forEach((lC => {
+             CC[lC] = CC[lC] || [], CC[lC].push(DC)
```

#### 9. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L161-L247` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L131-L132) · [Before (L161-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L161-L247)

```diff
-       async deleteRecording(XX) {
-         const RX = (await this.open()).transaction([...aX], "readwrite");
-         RX.objectStore("recordings").delete(XX);
-         for (const CX of aX.slice(1)) RX.objectStore(CX).delete(oX(XX));
-         await AX(RX)
-       }
-       async forgetSent(XX, RX) {
-         const CX = (await this.open()).transaction([...aX], "readwrite"),
-           {
-             recordingId: fX
-           } = XX;
-         CX.objectStore("recordings").put(XX);
-         for (const aX of RX.videoSegmentIds) CX.objectStore("videoHeaders").delete([fX, aX]), CX.objectStore("videoChunks").delete(iX(fX, aX)), CX.objectStore("videoSequences").delete([fX, aX]), CX.objectStore("videoProgress").delete([fX, aX]);
-         for (const aX of RX.telemetrySequences) CX.objectStore("telemetry").delete([fX, aX]);
-         for (const aX of RX.domSequences) CX.objectStore("dom").delete([fX, aX]);
-         for (const aX of RX.domTailChunks) CX.objectStore("domTail").delete(iX(fX, aX));
- ... (71 more removed lines; see GitHub link above)
+       jc() {
+         LC(this.mN), LC(this.pressCount), LC(this.releaseCount)
```

#### 10. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L260-L307` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L136-L137) · [Before (L260-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L260-L307)

```diff
-     function nX(XX, RX) {
-       return new Blob([aX.encode(`${JSON.stringify(XX)}\n`), RX], {
-         type: "text/plain"
-       })
-     }
-     class AX {
-       constructor(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = XX, this.relay = RX, this.nowMs = CX, this.refused = !1, this.skipUntilMs = 0
-       }
-       async send(XX, RX, CX, aX, AX) {
-         if (this.goesDirect(RX, CX)) return null;
-         const oX = nX({
-             token: this.token,
-             contentType: CX,
-             target: XX
- ... (32 more removed lines; see GitHub link above)
+     function LC(CC) {
+       for (var DC in CC) CC[DC] = 0
```

#### 11. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L311` → after: `L141-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L141-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L141-L147) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L311)

```diff
-       return void 0 === (null === XX || void 0 === XX ? void 0 : XX.relay) ? null : new AX(XX.token, XX.relay)
+       window.addEventListener("keydown", yC.bind(null, CC, !0), !1), window.addEventListener("keyup", yC.bind(null, CC, !1), !1);
+       var DC = {
+         passive: !0
+       };
+       CC.element.addEventListener("touchstart", kC.bind(void 0, CC), {
+         passive: !1
+       }), CC.element.addEventListener("touchend", rC.bind(void 0, CC), DC), CC.element.addEventListener("mousedown", iC.bind(null, CC, !0), DC), window.document.addEventListener("mouseup", iC.bind(null, CC, !1), DC), CC.element.addEventListener("touchmove", XC.bind(null, CC), DC) … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L313-L320` → after: `L149-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L149-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L149-L154) · [Before (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L313-L320)

```diff
-     class iX {
-       constructor() {
-         this.relays = new Map
-       }
-       for (XX) {
-         let RX = this.relays.get(XX.recordingId);
-         return void 0 === RX && (RX = oX(XX.partJoiner), this.relays.set(XX.recordingId, RX)), RX
-       }
+     var bC = 0,
+       cC = 0,
+       hC = null;
+ 
+     function kC(CC, DC) {
+       DC.preventDefault(), QC(DC)
```

#### 13. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L335` → after: `L158-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L158-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L158-L170) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L335)

```diff
-       return 6e4 + Math.ceil(XX / 16384 * 1e3)
+       let DC = !1;
+       for (let lC = 0; lC < CC.touches.length; ++lC)
+         if (CC.touches[lC].identifier === hC) {
+           DC = !0;
+           break
+         } if (!DC) {
+         const DC = CC.changedTouches[0];
+         bC = DC.clientX, cC = DC.clientY, hC = DC.identifier
+       }
+     }
+ 
+     function rC(CC, DC) {
+       for (var lC = DC.changedTouches, oC = 0; oC < lC.length; ++oC) lC[oC].identifier === hC && (hC = null)
```

#### 14. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L339-L346` → after: `L174-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L174-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L174-L177) · [Before (L339-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L339-L346)

```diff
-       const aX = new FormData;
-       let nX = RX.byteLength + AX;
-       for (const [AX, oX] of Object.entries(XX.fields)) aX.append(AX, oX), nX += (0, fX.g)(AX) + (0, fX.g)(oX);
-       return aX.append("file", new Blob([RX], {
-         type: CX
-       })), {
-         form: aX,
-         byteLength: nX
+       if (!CC.ignoreEvent(lC)) try {
+         uC(CC, lC), DC && lC.isTrusted && !lC.repeat && CC._keyStates[lC.code] && jC(CC, lC.code)
+       } finally {
+         SC(lC.code, DC, CC, lC)
```

#### 15. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L351` → after: `L182-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L182-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L182-L196) · [Before (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L351)

```diff
-       return new nX.e(`Segment ${XX} failed with ${RX}${null===CX?"":` (${CX})`}`, RX, CX)
+       if (!CC.ignoreEvent(lC)) try {
+         uC(CC, lC)
+       } finally {
+         ! function(CC, DC, lC) {
+           if ("pointerId" in lC)
+             if (DC) {
+               if (null !== CC._touches.currID) return;
+               CC._touches.currID = lC.pointerId
+             } else {
+               if (CC._touches.currID !== lC.pointerId) return;
+               CC._touches.currID = null
+             } var oC = "button" in lC ? lC.button + 1 : 1;
+           SC("Mouse" + oC, DC, CC, lC)
+         }(CC, DC, lC)
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L354-L355` → after: `L199-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L199-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L199-L214) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L354-L355)

```diff
-     function cX(XX) {
-       if (XX < 200 || XX > 299) throw LX("POST", XX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+     function XC(CC, DC) {
+       var lC = DC.movementX || DC.mozMovementX || 0,
+         oC = DC.movementY || DC.mozMovementY || 0;
+       if (DC.touches && 0 === (lC | oC)) {
+         var aC = function(CC) {
+           QC(CC);
+           for (let DC = 0; DC < CC.changedTouches.length; ++DC)
+             if (CC.changedTouches[DC].identifier == hC) {
+               const lC = CC.changedTouches[DC],
+                 oC = [lC.clientX - bC, lC.clientY - cC];
+               return bC = lC.clientX, cC = lC.clientY, oC
+             } return console.error(`Did not find touch id ${hC}`), [0, 0]
+         }(DC);
+         lC = aC[0], oC = aC[1]
+       }
+       CC.mN.dx += lC, CC.mN.dy += oC
```

#### 17. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L359` → after: `L218-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L218-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L218-L230) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L359)

```diff
-       if ((XX < 200 || XX > 299) && (!RX || 412 !== XX)) throw LX("PUT", XX, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+       uC(CC, DC);
+       var lC = 1;
+       switch (DC.deltaMode) {
+         case 0:
+           lC = 1;
+           break;
+         case 1:
+           lC = 12;
+           break;
+         case 2:
+           lC = CC.element.clientHeight || window.innerHeight
+       }
+       CC.mN.OlC += (DC.deltaX || 0) * lC, CC.mN.VlC += (DC.deltaY || 0) * lC, CC.mN.HlC += (DC.deltaZ || 0) * lC
```

#### 18. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L361-L370` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L232-L234) · [Before (L361-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L361-L370)

```diff
-     async function hX(XX) {
-       var RX, CX;
-       if (XX.ok) return null;
-       let fX;
-       try {
-         fX = await XX.text()
-       } catch (aX) {
-         return console.warn("Session replay couldn't read storage's error answer", aX), null
-       }
-       return null !== (RX = null === (CX = /<Code>([^<]+)<\/Code>/.exec(fX)) || void 0 === CX ? void 0 : CX[1]) && void 0 !== RX ? RX : null
+ 
+     function EC(CC, DC) {
+       if (!CC.FN) return DC.preventDefault(), !1
```

#### 19. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L372-L440` → after: `L236-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L236-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L236-L248) · [Before (L372-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L372-L440)

```diff
-     class PX {
-       constructor(XX) {
-         var RX;
-         let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = XX, this.deadline = void 0, this.relay = void 0, this.deadline = CX.deadline, this.relay = null !== (RX = CX.relay) && void 0 !== RX ? RX : null
-       }
-       requestPutUrl(XX) {
-         return this.presign(XX)
-       }
-       requestPostTargets(XX) {
-         return this.presign(XX)
-       }
-       async presign(XX) {
-         const RX = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
- ... (53 more removed lines; see GitHub link above)
+     var xC = {
+       AltLeft: "altKey",
+       AltRight: "altKey",
+       ControlLeft: "ctrlKey",
+       ControlRight: "ctrlKey",
+       ShiftLeft: "shiftKey",
+       ShiftRight: "shiftKey",
+       MetaLeft: "metaKey",
+       MetaRight: "metaKey"
+     };
+ 
+     function nC(CC, DC) {
+       return !!CC[xC[DC]] || ("AltRight" === DC || "ControlLeft" === DC) && "function" === typeof CC.getModifierState && !0 === CC.getModifierState("AltGraph")
```

#### 20. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L442-L457` → after: `L250-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L250-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L250-L257) · [Before (L442-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L442-L457)

```diff
-     class GX {
-       async requestPutUrl(XX) {
-         return {
-           uploadUrl: "",
-           ifNoneMatch: !1
-         }
-       }
-       async requestPostTargets(XX) {
-         return {
-           targets: Array.from({
-             length: XX.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
+ 
+     function wC(CC, DC) {
+       for (var lC in CC._modifiersHeldThroughBlur = {}, xC) CC._keyStates[lC] && (CC._modifiersHeldThroughBlur[lC] = !0);
+       DC && DC.isTrusted && function() {
+         try {
+           return window.self !== window.top
+         } catch (CC) {
+           return !0
```

#### 21. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L459-L464` → after: `L259-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L259-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L259-L282) · [Before (L459-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L459-L464)

```diff
-       }
-       put() {
-         return Promise.resolve()
-       }
-       post() {
-         return Promise.resolve()
+       }() && (clearTimeout(CC._blurRelease), CC._blurRelease = setTimeout((function() {
+         if (!document.hasFocus())
+           for (var DC in CC._modifiersHeldThroughBlur = {}, CC._keyStates) CC._keyStates[DC] && !/^Mouse\d/.test(DC) && jC(CC, DC)
+       }), 0))
+     }
+ 
+     function uC(CC, DC) {
+       var lC = CC._modifiersHeldThroughBlur;
+       if (lC && DC.isTrusted && document.hasFocus())
+         for (var oC in lC) delete lC[oC], CC._keyStates[oC] && oC !== DC.code && (nC(DC, oC) || jC(CC, oC))
+     }
+ 
+     function jC(CC, DC) {
+       const lC = {
+           code: DC,
+           preventDefault: () => {},
+ ... (8 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L468` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L309) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L468)

```diff
-   41431: (XX, RX, CX) => {
+   41850: (CC, DC, lC) => {
```

#### 23. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L470` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L311) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L470)

```diff
-       b: () => AX
+       c: () => oC
```

#### 24. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L480-L549` → after: `L315-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L315-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L315-L382) · [Before (L480-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L480-L549)

```diff
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = XX, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
-       }
-       pack(XX) {
-         return new Promise(((RX, CX) => {
-           var fX;
-           const aX = null !== (fX = this.worker) && void 0 !== fX ? fX : this.start();
-           if (null === aX) return void CX(this.failure);
-           const nX = this.nextId++;
-           this.waiting.set(nX, {
-             resolve: RX,
-             reject: CX
-           });
-           const AX = {
-             id: nX,
-             text: XX
- ... (54 more removed lines; see GitHub link above)
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
+         this.Tm = !1, this.qm = !1, this.Yy = 30, this.zW = 0, this.Jm = 100, this.ki = !1, this.fullscreen = !1, this.uE = function(CC) {}, this.Wm = function(CC, DC, lC) {}, this.sc = function() {}, this.aE = function() {}, this.lG = function() {}, this.onFullscreenChanged = fu … [truncated]
+           function(CC) {
+             if ("loading" === document.readyState) {
+               var DC = () => {
+                 document.removeEventListener("readystatechange", DC), CC()
+               };
+               document.addEventListener("readystatechange", DC)
+             } else setTimeout(CC, 0)
+           }((() => {
+             ! function(CC) {
+               var DC = CC._data,
+                 lC = DC.nowObject.now();
+               DC.lastTickStarted = lC, DC.lastFrameStarted = lC, DC.lastRenderStarted = lC, DC.frameCB = () => function(CC) {
+                 var DC = CC._data;
+ ... (52 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L552-L557` → after: `L385-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L385-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L385-L391) · [Before (L552-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L552-L557)

```diff
-   },
-   41417: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => aX
-     });
-     var fX = CX(41419);
+ 
+     function aC() {
+       let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
+       this.nowObject = performance || Date, this.pollTime = CC, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
+     }
+     var PC = 3,
+       AC = 20;
```

#### 26. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L560-L564` → after: `L394-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L394-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L394-L398) · [Before (L560-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L560-L564)

```diff
-       const RX = (new TextEncoder).encode(XX);
-       return {
-         bytes: (0, fX.c)(RX),
-         inflatedBytes: RX.byteLength
-       }
+       for (var DC = CC._data, lC = 1e3 / CC.Yy, oC = DC.nowObject.now() + AC, aC = 0; DC.nowObject.now() >= DC.lastTickStarted + lC && DC.nowObject.now() < oC && ++aC <= PC;) CC.uE(lC), DC.lastTickStarted += lC;
+       var KC = 5 * (lC + 5),
+         LC = DC.nowObject.now();
+       if (LC - DC.lastTickStarted > KC)
+         for (; LC >= DC.lastTickStarted + lC;) DC.lastTickStarted += lC
```

#### 27. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L567` → after: `L401-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L401-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L401-L409) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L567)

```diff
-   41463: (XX, RX, CX) => {
+   41104: (CC, DC, lC) => {
+     function oC(CC, DC, lC, oC, aC) {
+       var PC = {};
+       return Object.keys(oC).forEach((function(CC) {
+         PC[CC] = oC[CC]
+       })), PC.enumerable = !!PC.enumerable, PC.configurable = !!PC.configurable, ("value" in PC || PC.initializer) && (PC.writable = !0), PC = lC.slice().reverse().reduce((function(lC, oC) {
+         return oC(CC, DC, lC) || lC
+       }), PC), aC && void 0 !== PC.initializer && (PC.value = PC.initializer ? PC.initializer.call(aC) : void 0, PC.initializer = void 0), void 0 === PC.initializer && (Object.defineProperty(CC, DC, PC), PC = null), PC
+     }
```

#### 28. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L569-L577` → after: `L411-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L411-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L411-L421) · [Before (L569-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L569-L577)

```diff
-       c: () => nX
-     });
-     const fX = 20;
-     let aX = Date.now() - performance.now();
- 
-     function nX() {
-       const XX = performance.now(),
-         RX = Date.now();
-       return Math.abs(RX - (XX + aX)) > fX && (aX = RX - XX), XX + aX
+       d: () => oC
+     })
+   },
+   41098: (CC, DC, lC) => {
+     function oC(CC, DC, lC, oC) {
+       lC && Object.defineProperty(CC, DC, {
+         enumerable: lC.enumerable,
+         configurable: lC.configurable,
+         writable: lC.writable,
+         value: lC.initializer ? lC.initializer.call(oC) : void 0
+       })
```

#### 29. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L580` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L427) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L580)

```diff
-   41438: (XX, RX, CX) => {
+   40806: (CC, DC, lC) => {
```

#### 30. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L582` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L429) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L582)

```diff
-       e: () => nX
+       c: () => PC
```

#### 31. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L584-L590` → after: `L431-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L431-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L431-L466) · [Before (L584-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L584-L590)

```diff
-     var fX = CX(41445),
-       aX = CX(1288);
- 
-     function nX() {
-       return {
-         segmentUploadUrl: `${aX.clientSideServerUrls.indexUrl}${fX.l}`,
-         manifestUrl: `${aX.clientSideServerUrls.indexUrl}${fX.h}`
+     var oC = lC(40814);
+     const aC = (CC, DC, lC) => CC ? CC.getClassName && "Mesh" === CC.getClassName() ? null : !CC.getClassName || "SubMesh" !== CC.getClassName() && "PhysicsBody" !== CC.getClassName() ? CC.clone ? CC.clone() : Array.isArray(CC) ? CC.slice() : lC && "object" === typeof CC ? {
+       ...CC
+     } : null : CC.clone(DC) : null;
+     class PC {
+       static DeepCopy(CC, DC, lC, PC) {
+         let AC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const KC = function(CC) {
+           const DC = [];
+           do {
+             const lC = Object.getOwnPropertyNames(CC);
+             for (const CC of lC) - 1 === DC.indexOf(CC) && DC.push(CC)
+           } while (CC = Object.getPrototypeOf(CC));
+           return DC
+         }(CC);
+         for (const vC of KC) {
+ ... (20 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L594` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L470) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L594)

```diff
-   41448: (XX, RX, CX) => {
+   40844: (CC, DC, lC) => {
```

#### 33. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L596-L598` → after: `L472-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L472-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L472-L475) · [Before (L596-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L596-L598)

```diff
-       b: () => fX,
-       d: () => nX,
-       g: () => aX
+       e: () => aC,
+       f: () => PC,
+       j: () => AC,
+       n: () => KC
```

#### 34. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L600-L626` → after: `L477-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L477-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L477-L480) · [Before (L600-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L600-L626)

```diff
-     const fX = 32768;
- 
-     function aX(XX) {
-       return (new TextEncoder).encode(XX).byteLength
-     }
-     const nX = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(XX, RX, CX, fX) {
-         if (this.inFlightBytes + CX > 49152) return await fetch(XX, RX);
-         this.inFlightBytes += CX, this.countLabel(fX, 1);
-         const aX = () => {
-           this.inFlightBytes -= CX, this.countLabel(fX, -1)
-         };
-         let nX;
- ... (11 more removed lines; see GitHub link above)
+     var oC = lC(39268);
+     class aC {
+       constructor(CC, DC, lC) {
+         this.gradient = CC, this.color1 = DC, this.color2 = lC
```

#### 35. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L628-L630` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L482-L483) · [Before (L628-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L628-L630)

```diff
-       isInFlight(XX) {
-         var RX;
-         return (null !== (RX = this.inFlightLabels.get(XX)) && void 0 !== RX ? RX : 0) > 0
+       getColorToRef(CC) {
+         this.color2 ? oC.f.LerpToRef(this.color1, this.color2, Math.random(), CC) : CC.mF(this.color1)
```

#### 36. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L632-L636` → after: `L485-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L485-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L485-L488) · [Before (L632-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L632-L636)

```diff
-       sendBeacon(XX, RX) {
-         const CX = aX(RX);
-         return !(this.inFlightBytes + CX > 57344) && this.beaconSent(navigator.sendBeacon(XX, new Blob([RX], {
-           type: "text/plain"
-         })), CX)
+     }
+     class PC {
+       constructor(CC, DC) {
+         this.gradient = CC, this.color = DC
```

#### 37. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L638-L639` → after: `L490-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L490-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L490-L493) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L638-L639)

```diff
-       sendUploadBeacon(XX, RX, CX) {
-         return !(this.inFlightBytes + CX > 40960) && this.beaconSent(navigator.sendBeacon(XX, RX), CX)
+     }
+     class AC {
+       constructor(CC, DC, lC) {
+         this.gradient = CC, this.factor1 = DC, this.factor2 = lC
```

#### 38. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L641-L643` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L495-L496) · [Before (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L641-L643)

```diff
-       countLabel(XX, RX) {
-         var CX;
-         void 0 !== XX && this.inFlightLabels.set(XX, (null !== (CX = this.inFlightLabels.get(XX)) && void 0 !== CX ? CX : 0) + RX)
+       getFactor() {
+         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
```

#### 39. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L645-L648` → after: `L498-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L498-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L498-L510) · [Before (L645-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L645-L648)

```diff
-       beaconSent(XX, RX) {
-         return XX && (this.inFlightBytes += RX, setTimeout((() => {
-           this.inFlightBytes -= RX
-         }), 1e4)), XX
+     }
+     class KC {
+       static GetCurrentGradient(CC, DC, lC) {
+         if (DC[0].gradient > CC) return void lC(DC[0], DC[0], 1);
+         for (let aC = 0; aC < DC.length - 1; aC++) {
+           const oC = DC[aC],
+             PC = DC[aC + 1];
+           if (CC >= oC.gradient && CC <= PC.gradient) {
+             return void lC(oC, PC, (CC - oC.gradient) / (PC.gradient - oC.gradient))
+           }
+         }
+         const oC = DC.length - 1;
+         lC(DC[oC], DC[oC], 1)
```

#### 40. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L652` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L514) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L652)

```diff
-   41467: (XX, RX, CX) => {
+   40814: (CC, DC, lC) => {
```

#### 41. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L654` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L516) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L654)

```diff
-       e: () => AX
+       c: () => oC
```

#### 42. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L656-L676` → after: `L518-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L518-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L518-L568) · [Before (L656-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L656-L676)

```diff
-     var fX = CX(41448),
-       aX = CX(1298);
-     const nX = 6e4;
-     async function AX(XX, RX) {
-       const CX = JSON.stringify(RX);
-       try {
-         const RX = await fX.d.fetch(XX, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
-           },
-           body: CX,
-           signal: (0, aX.u)(nX)
-         }, (0, fX.g)(CX));
-         return await async function(XX) {
-           if (!XX.ok) return 413 === XX.status ? "refused" : "retryLater";
- ... (5 more removed lines; see GitHub link above)
+     class oC {
+       static _CheckLimit(CC, DC) {
+         let lC = oC._LogLimitOutputs[CC];
+         return lC ? lC.current++ : (lC = {
+           limit: DC,
+           current: 1
+         }, oC._LogLimitOutputs[CC] = lC), lC.current <= lC.limit
+       }
+       static _GenerateLimitMessage(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const lC = oC._LogLimitOutputs[CC];
+         if (!lC || !oC.MessageLimitReached) return;
+         const aC = this._Levels[DC];
+         lC.current === lC.limit && oC[aC.name](oC.MessageLimitReached.replace(/%LIMIT%/g, "" + lC.limit).replace(/%TYPE%/g, aC.name ?? ""))
+       }
+       static _AddLogEntry(CC) {
+ ... (35 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L680` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L585) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L680)

```diff
-   41469: (XX, RX, CX) => {
+   40851: (CC, DC, lC) => {
```

#### 44. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L682-L683` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L587) · [Before (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L682-L683)

```diff
-       e: () => oX,
-       i: () => iX
+       b: () => AC
```

#### 45. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L685-L721` → after: `L589-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L589-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L589-L631) · [Before (L685-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L685-L721)

```diff
-     var fX = CX(41448);
-     const aX = 16384,
-       nX = 100,
-       AX = (0, fX.g)(',"domSegments":[]');
- 
-     function oX(XX, RX) {
-       let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aX;
-       const {
-         domSegments: oX,
-         ...iX
-       } = XX.manifest, LX = () => ({
-         ...XX,
-         manifest: {
-           ...iX,
-           videoSegments: [],
-           telemetrySegments: [],
- ... (21 more removed lines; see GitHub link above)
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
+         if (PC) return DC.x = AC, DC.y = KC, void(DC.z = LC);
+         oC.k.TransformNormalFromFloatsToRef(AC, KC, LC, CC, DC)
+       }
+       startPositionFunction(CC, DC, lC, PC) {
+         const AC = (0, aC.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
+ ... (27 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L754` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L635) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L754)

```diff
-   41456: (XX, RX, CX) => {
+   40797: (CC, DC, lC) => {
```

#### 47. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L758-L761` → after: `L640-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L640-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L640-L726) · [Before (L758-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L758-L761)

```diff
-     class fX extends Error {
-       constructor(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(XX), this.status = RX, this.storageCode = CX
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
+       }
+       startDirectionFunction(CC, DC, lC, PC, AC) {
+         lC.position.subtractToRef(CC.getTranslation(), this._tempVector), this._tempVector.normalize(), oC.k.TransformNormalToRef(this._tempVector, AC, this._tempVector);
+         const KC = (0, aC.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
+         let LC = Math.atan2(this._tempVector.x, this._tempVector.z);
+         LC += (0, aC.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = KC, this._tempVector.x = Math.sin(LC), this._tempVector.z = Math.cos(LC), this._tempVector.normalize(), PC ? DC.mF(this._tempVector) : oC.k.TransformNormalFromFloatsToRef … [truncated]
+ ... (71 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L765` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L730) · [Before (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L765)

```diff
-   41445: (XX, RX, CX) => {
+   40921: (CC, DC, lC) => {
```

#### 49. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L767-L771` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L732) · [Before (L767-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L767-L771)

```diff
-       e: () => oX,
-       h: () => aX,
-       j: () => nX,
-       l: () => fX,
-       p: () => AX
+       d: () => cC
```

#### 50. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L773-L780` → after: `L734-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L734-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/283.js#L734-L951) · [Before (L773-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/283.js#L773-L780)

```diff
-     const fX = "/index/replay/segment-upload-url",
-       aX = "/index/replay/manifest";
-     const nX = 65536;
- 
-     function AX(XX) {
-       return {
-         count: Math.ceil(XX.segmentDurationMs / XX.partDurationMs) + 1,
-         maxBytes: Math.ceil(1.5 * XX.bitrate / 8 * (XX.partDurationMs / 1e3)) + 32768
+     const oC = .5 * (Math.sqrt(3) - 1),
+       aC = (3 - Math.sqrt(3)) / 6,
+       PC = 1 / 3,
+       AC = 1 / 6,
+       KC = (Math.sqrt(5) - 1) / 4,
+       LC = (5 - Math.sqrt(5)) / 20,
+       vC = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
+       bC = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0,  … [truncated]
+     const cC = class {
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
+         const DC = "function" == typeof CC ? CC : function(CC) {
+           let DC = 0,
+             lC = 0,
+             oC = 0,
+             aC = 1;
+ ... (202 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (282 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L4)

```diff
-   41503: (XX, RX, CX) => {
+   54449: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L6-L7)

```diff
-       b: () => WL,
-       e: () => rP
+       d: () => PC
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L9-L159` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L8-L20) · [Before (L9-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L9-L159)

```diff
-     const fX = "0.9.4",
-       aX = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: fX
-       };
-     var nX = aX;
-     const AX = "$early_access_features",
-       oX = "$active_feature_flags",
-       iX = "$feature_flag_details",
-       LX = "$feature_flag_errors",
-       cX = "$feature_flag_evaluated_at",
-       dX = "$feature_flag_request_id",
-       hX = "$minimal_flag_called_events",
-       PX = "$enabled_feature_flags",
- ... (135 more removed lines; see GitHub link above)
+     var oC = lC(42669),
+       aC = lC(54458);
+     class PC {
+       constructor(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.maxDepth = lC, this.OKC = [], this._maxBlockCapacity = DC || 64, this._selectionContent = new oC.c(1024), this._creationFunc = CC
+       }
+       update(CC, DC, lC) {
+         aC.b._CreateBlocks(CC, DC, lC, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
+       }
+       taC(CC) {
+         for (let DC = 0; DC < this.blocks.length; DC++) {
+           this.blocks[DC].addEntry(CC)
```

#### 4. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L161-L175` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L22-L25) · [Before (L161-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L161-L175)

```diff
-       }))) && void 0 !== RX ? RX : "null"
-     }
-     const eC = Object.prototype,
-       bC = eC.hasOwnProperty,
-       QC = eC.toString,
-       TC = Array.isArray || function(XX) {
-         return "[object Array]" === QC.call(XX)
-       },
-       uC = XX => "function" == typeof XX,
-       jC = XX => XX === Object(XX) && !TC(XX),
-       SC = XX => {
-         if (jC(XX)) {
-           for (const RX in XX)
-             if (bC.call(XX, RX)) return !1;
-           return !0
+       }
+       jH(CC) {
+         for (let DC = 0; DC < this.blocks.length; DC++) {
+           this.blocks[DC].removeEntry(CC)
```

#### 5. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L177-L207` → after: `L27-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L27-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L27-L47) · [Before (L177-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L177-L207)

```diff
-         return !1
-       },
-       zC = XX => void 0 === XX,
-       WC = XX => "[object String]" == QC.call(XX),
-       ZC = XX => WC(XX) && 0 === XX.trim().length,
-       JC = XX => null === XX,
-       pC = XX => zC(XX) || JC(XX),
-       BC = XX => "[object Number]" == QC.call(XX) && XX == XX,
-       VC = XX => BC(XX) && XX > 0,
-       MC = XX => "[object Boolean]" === QC.call(XX),
-       UC = XX => hC(cC, XX),
-       FC = XX => hC(dC, XX);
- 
-     function xC(XX) {
-       return null === XX || "object" != typeof XX
-     }
- ... (15 more removed lines; see GitHub link above)
+       }
+       select(CC, DC) {
+         this._selectionContent.reset();
+         for (let lC = 0; lC < this.blocks.length; lC++) {
+           this.blocks[lC].select(CC, this._selectionContent, DC)
+         }
+         return DC ? this._selectionContent.concat(this.OKC) : this._selectionContent.concatWithNoDuplicate(this.OKC), this._selectionContent
+       }
+       intersects(CC, DC, lC) {
+         this._selectionContent.reset();
+         for (let oC = 0; oC < this.blocks.length; oC++) {
+           this.blocks[oC].intersects(CC, DC, this._selectionContent, lC)
+         }
+         return lC ? this._selectionContent.concat(this.OKC) : this._selectionContent.concatWithNoDuplicate(this.OKC), this._selectionContent
+       }
+       intersectsRay(CC) {
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L210-L212` → after: `L50-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L50-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L50-L54) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L210-L212)

```diff
- 
-     function mC(XX) {
-       return "u" > typeof Event && vC(XX, Event)
+     PC.CreationFuncForMeshes = (CC, DC) => {
+       const lC = CC.cW();
+       !CC.isBlocked && lC.boundingBox.intersectsMinMax(DC.MKC, DC.dKC) && DC.entries.push(CC)
+     }, PC.CreationFuncForSubMeshes = (CC, DC) => {
+       CC.cW().boundingBox.intersectsMinMax(DC.MKC, DC.dKC) && DC.entries.push(CC)
```

#### 7. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L214-L219` → after: `L56-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L56-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L56-L65) · [Before (L214-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L214-L219)

```diff
- 
-     function vC(XX, RX) {
-       try {
-         return XX instanceof RX
-       } catch (XX) {
-         return !1
+   },
+   54458: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => PC
+     });
+     var oC = lC(39144),
+       aC = lC(42858);
+     class PC {
+       constructor(CC, DC, lC, oC, aC, PC) {
+         this.entries = [], this.VKC = new Array, this._capacity = lC, this._depth = oC, this._maxDepth = aC, this._creationFunc = PC, this._minPoint = CC, this._maxPoint = DC, this.VKC.push(CC.clone()), this.VKC.push(DC.clone()), this.VKC.push(CC.clone()), this.VKC[2].x = DC.x, t … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L221-L231` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L67-L68) · [Before (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L221-L231)

```diff
-     }
-     const KC = [!0, "true", 1, "1", "yes"],
-       qC = XX => hC(KC, XX),
-       lC = [!1, "false", 0, "0", "no"];
- 
-     function YC(XX, RX, CX, fX, aX, nX, AX) {
-       try {
-         var oX = XX[nX](AX),
-           iX = oX.value
-       } catch (XX) {
-         return void CX(XX)
+       get mc() {
+         return this._capacity
```

#### 9. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L233-L244` → after: `L70-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L70-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L70-L85) · [Before (L233-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L233-L244)

```diff
-       oX.done ? RX(iX) : Promise.resolve(iX).then(fX, aX)
-     }
- 
-     function DC(XX) {
-       return function() {
-         var RX = this,
-           CX = arguments;
-         return new Promise((function(fX, aX) {
-           var nX = XX.apply(RX, CX);
- 
-           function AX(XX) {
-             YC(nX, fX, aX, AX, oX, "next", XX)
+       get MKC() {
+         return this._minPoint
+       }
+       get dKC() {
+         return this._maxPoint
+       }
+       addEntry(CC) {
+         if (this.blocks)
+           for (let DC = 0; DC < this.blocks.length; DC++) {
+             this.blocks[DC].addEntry(CC)
+           } else this._creationFunc(CC, this), this.entries.length > this.mc && this._depth < this._maxDepth && this.createInnerBlocks()
+       }
+       removeEntry(CC) {
+         if (this.blocks) {
+           for (let DC = 0; DC < this.blocks.length; DC++) {
+             this.blocks[DC].removeEntry(CC)
```

#### 10. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L246-L248` → after: `L87-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L87-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L87-L104) · [Before (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L246-L248)

```diff
- 
-           function oX(XX) {
-             YC(nX, fX, aX, AX, oX, "throw", XX)
+           return
+         }
+         const DC = this.entries.indexOf(CC);
+         DC > -1 && this.entries.splice(DC, 1)
+       }
+       addEntries(CC) {
+         for (let DC = 0; DC < CC.length; DC++) {
+           const lC = CC[DC];
+           this.addEntry(lC)
+         }
+       }
+       select(CC, DC, lC) {
+         if (aC.e.IsInFrustum(this.VKC, CC)) {
+           if (this.blocks) {
+             for (let oC = 0; oC < this.blocks.length; oC++) {
+               this.blocks[oC].select(CC, DC, lC)
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L250-L251` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L106-L107) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L250-L251)

```diff
-           AX(void 0)
-         }))
+           lC ? DC.concat(this.entries) : DC.concatWithNoDuplicate(this.entries)
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L253-L263` → after: `L109-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L109-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L109-L113) · [Before (L253-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L253-L263)

```diff
-     }
-     const IC = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       wC = new Map,
-       HC = function(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!XX) return !1;
-         const CX = function(XX, RX) {
-             let CX = "";
-             for (let fX = 0; RX.length > fX; fX++) {
-               const XX = RX[fX];
-               CX += XX.length + ":" + XX
+       intersects(CC, DC, lC, oC) {
+         if (aC.e.IntersectsSphere(this._minPoint, this._maxPoint, CC, DC)) {
+           if (this.blocks) {
+             for (let aC = 0; aC < this.blocks.length; aC++) {
+               this.blocks[aC].intersects(CC, DC, lC, oC)
```

#### 13. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L265-L279` → after: `L115-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L115-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L115-L129) · [Before (L265-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L265-L279)

```diff
-             return XX.length + ":" + XX + "|" + RX.length + ":" + CX
-           }(XX, RX),
-           fX = wC.get(CX);
-         if (void 0 !== fX) return fX;
-         const aX = XX.toLowerCase(),
-           nX = IC.concat(RX).some((XX => -1 !== aX.indexOf(XX.toLowerCase())));
-         return 256 > wC.size || wC.clear(), wC.set(CX, nX), nX
-       };
- 
-     function sC(XX, RX, CX, fX, aX) {
-       return RX > CX && (fX.warn("min cannot be greater than max."), RX = CX), BC(XX) ? XX > CX ? (fX.warn(" cannot be  greater than max: " + CX + ". Using max value instead."), CX) : RX > XX ? (fX.warn(" cannot be less than min: " + RX + ". Using min value instead."), RX) : XX : … [truncated]
-     }
-     var OC = class {
-       constructor(XX) {
-         this._buckets = {}, this._onBucketRateLimited = XX._onBucketRateLimited, this._bucketSize = sC(XX.bucketSize, 0, 100, XX._logger), this._refillRate = sC(XX.refillRate, 0, this._bucketSize, XX._logger), this._refillInterval = sC(XX.refillInterval, 0, 864e5, XX._logger)
+             return
+           }
+           oC ? lC.concat(this.entries) : lC.concatWithNoDuplicate(this.entries)
+         }
+       }
+       intersectsRay(CC, DC) {
+         if (CC.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
+           if (this.blocks) {
+             for (let lC = 0; lC < this.blocks.length; lC++) {
+               this.blocks[lC].intersectsRay(CC, DC)
+             }
+             return
+           }
+           DC.concatWithNoDuplicate(this.entries)
+         }
```

#### 14. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L281-L283` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L131-L132) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L281-L283)

```diff
-       _applyRefill(XX, RX) {
-         const CX = Math.floor((RX - XX.lastAccess) / this._refillInterval);
-         CX > 0 && (XX.tokens = Math.min(XX.tokens + CX * this._refillRate, this._bucketSize), XX.lastAccess = XX.lastAccess + CX * this._refillInterval)
+       createInnerBlocks() {
+         PC._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
```

#### 15. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L285-L293` → after: `L134-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L134-L144) · [Before (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L285-L293)

```diff
-       consumeRateLimit(XX) {
-         var RX;
-         const CX = Date.now(),
-           fX = String(XX);
-         let aX = this._buckets[fX];
-         return aX ? this._applyRefill(aX, CX) : (aX = {
-           tokens: this._bucketSize,
-           lastAccess: CX
-         }, this._buckets[fX] = aX), 0 === aX.tokens || (aX.tokens--, 0 === aX.tokens && (null === (RX = this._onBucketRateLimited) || void 0 === RX || RX.call(this, XX)), 0 === aX.tokens)
+       static _CreateBlocks(CC, DC, lC, aC, AC, KC, LC, vC) {
+         LC.blocks = new Array;
+         const bC = new oC.k((DC.x - CC.x) / 2, (DC.y - CC.y) / 2, (DC.z - CC.z) / 2);
+         for (let oC = 0; oC < 2; oC++)
+           for (let DC = 0; DC < 2; DC++)
+             for (let cC = 0; cC < 2; cC++) {
+               const hC = CC.add(bC.multiplyByFloats(oC, DC, cC)),
+                 kC = CC.add(bC.multiplyByFloats(oC + 1, DC + 1, cC + 1)),
+                 QC = new PC(hC, kC, aC, AC + 1, KC, vC);
+               QC.addEntries(lC), LC.blocks.push(QC)
+             }
```

#### 16. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L295-L296` → after: `L146-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L146-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L146-L161) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L295-L296)

```diff
-       stop() {
-         this._buckets = {}
+     }
+   },
+   54461: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => bC
+     });
+     var oC = lC(42644),
+       aC = lC(39144),
+       PC = lC(42968),
+       AC = lC(54407),
+       KC = lC(42721),
+       LC = lC(39165),
+       vC = lC(54449);
+     class bC {
+       constructor(CC) {
+         this.name = KC.d.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new AC.x(aC.k.Zero(), new aC.k(1, 1, 1)), (CC = CC || LC.b.LastCreatedScene) && (this.mr = CC, this.mr.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.mr.getActiveSubMeshCandidat … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L298-L419` → after: `L163-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L163-L167) · [Before (L298-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L298-L419)

```diff
-     };
-     const gC = "Mobile",
-       EC = "Android",
-       tC = "Tablet",
-       rC = "Android Tablet",
-       Xf = "iPad",
-       Rf = "Apple Watch",
-       Cf = "Safari",
-       ff = "BlackBerry",
-       af = "Samsung Internet",
-       nf = "Chrome",
-       Af = "Chrome iOS",
-       of = "Internet Explorer",
-       Lf = "Internet Explorer Mobile",
-       df = "Opera",
-       hf = "Microsoft Edge",
- ... (106 more removed lines; see GitHub link above)
+       register() {
+         this.mr.onMeshRemovedObservable.add((CC => {
+           const DC = this.mr.selectionOctree;
+           if (void 0 !== DC && null !== DC) {
+             const lC = DC.OKC.indexOf(CC); - 1 !== lC && DC.OKC.splice(lC, 1)
```

#### 18. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L421-L440` → after: `L169-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L169-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L169-L179) · [Before (L421-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L421-L440)

```diff
-           return [uf, ""]
-         }],
-         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, XX => XX && XX[3] ? ["iOS", [XX[3], XX[4], XX[5] || "0"].join(".")] : ["iOS", ""]],
-         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, XX => {
-           let RX = "";
-           return XX && XX.length >= 3 && (RX = zC(XX[2]) ? XX[3] : XX[2]), ["watchOS", RX]
-         }],
-         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), XX => XX && XX[2] ? [EC, [XX[2], XX[3], XX[4] || "0"].join(".")] : [EC, ""]],
-         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, XX => {
-           const RX = ["Mac OS X", ""];
-           return XX && XX[1] && (RX[1] = [XX[1], XX[2], XX[3] || "0"].join(".")), RX
-         }],
-         [/Mac/i, ["Mac OS X", ""]],
-         [/CrOS/, ["Chrome OS", ""]],
-         [/Linux|debian/i, ["Linux", ""]]
-       ],
- ... (4 more removed lines; see GitHub link above)
+         })), this.mr.onMeshImportedObservable.add((CC => {
+           const DC = this.mr.selectionOctree;
+           void 0 !== DC && null !== DC && DC.taC(CC)
+         }))
+       }
+       getActiveMeshCandidates() {
+         return this.mr.gKC?.select(this.mr.frustumPlanes) || this.mr._getDefaultMeshCandidates()
+       }
+       getActiveSubMeshCandidates(CC) {
+         if (CC._submeshesOctree && CC.useOctreeForRenderingSelection) {
+           return CC._submeshesOctree.select(this.mr.frustumPlanes)
```

#### 19. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L442-L483` → after: `L181-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L181-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L181-L186) · [Before (L442-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L442-L483)

```diff
-         return ["", ""]
-       },
-       rf = function(XX) {
-         return If.test(XX) ? Nf : Df.test(XX) ? ef : Yf.test(XX) ? bf : new RegExp(zf, "i").test(XX) ? zf : new RegExp("(Windows Phone|WPDesktop)", "i").test(XX) ? jf : /iPad/.test(XX) ? Xf : /iPod/.test(XX) ? "iPod Touch" : /iPhone/.test(XX) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\ … [truncated]
-       },
-       Xa = function(XX, RX) {
-         var CX;
-         const fX = rf(XX);
-         return fX === Xf || fX === rC || "Kobo" === fX || "Kindle Fire" === fX || fX === Zf ? tC : fX === Nf || fX === bf || fX === ef || fX === zf ? "Console" : fX === Rf ? "Wearable" : fX ? gC : "Android" === (null == RX ? void 0 : RX.userAgentDataPlatform) && (null !== (CX = n … [truncated]
-         var aX, nX, AX
-       },
-       Ra = /\bFBAV\/(\d+(?:\.\d+)*)/i,
-       Ca = [
-         [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
-         [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
-         [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Ra],
- ... (26 more removed lines; see GitHub link above)
+         return this.mr._getDefaultSubMeshCandidates(CC)
+       }
+       getIntersectingSubMeshCandidates(CC, DC) {
+         if (CC._submeshesOctree && CC.useOctreeForPicking) {
+           AC.x.TransformToRef(DC, CC.getWorldMatrix(), this._tempRay);
+           return CC._submeshesOctree.intersectsRay(this._tempRay)
```

#### 20. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L486-L502` → after: `L190-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/284.js#L190-L193) · [Before (L486-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/284.js#L486-L502)

```diff
-       return RX
-     }
- 
-     function Aa(XX, RX) {
-       if (!RX) return XX;
-       let CX = [];
-       try {
-         CX = Object.keys(RX)
-       } catch (XX) {
-         CX = []
-       }
-       for (const fX of CX) {
-         let CX;
-         try {
-           CX = RX[fX]
-         } catch (XX) {
- ... (1 more removed lines; see GitHub link above)
+       getCollidingSubMeshCandidates(CC, DC) {
+         if (CC._submeshesOctree && CC.useOctreeForCollisions) {
+           const lC = DC._velocityWorldLength + Math.max(DC._radius.x, DC._radius.y, DC._radius.z);
+           return CC._submeshesOctree.intersects(DC._basePointWorld, lC)
```
