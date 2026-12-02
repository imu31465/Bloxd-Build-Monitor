# Changed — Bundle Modifications Report (Part 016 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `16 / 83` (**294** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 36. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L431-L435` → after: `L716-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L716-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L716-L721) · [Before (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L431-L435)

```diff
-       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const tV = new fV.e(VV, PV);
-       XV.sideOrientation = fV.e._GetDefaultSideOrientation(XV.sideOrientation), tV._originalBuilderSideOrientation = XV.sideOrientation;
-       return gV(XV).applyToMesh(tV, XV.updatable), tV
+       const oU = [];
+       return (0 === UU.title.trim().length || UU.title.length > wU) && oU.push(`title must be 1-${wU} characters`), (0 === UU.description.trim().length || UU.description.length > KU) && oU.push(`description must be 1-${KU} characters`), void 0 !== UU.hint && (0 === UU.hint.trim() … [truncated]
+     }
+ 
+     function rU(UU, oU) {
+       return Number.isInteger(UU) && UU >= oU && UU <= lU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L458-L486` → after: `L725-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L725-L726) · [Before (L458-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L458-L486)

```diff
-       const XV = [],
-         PV = [],
-         tV = VV.lines,
-         pV = VV.colors,
-         IV = [];
-       let SV = 0;
-       for (let fV = 0; fV < tV.length; fV++) {
-         const VV = tV[fV];
-         for (let tV = 0; tV < VV.length; tV++) {
-           const {
-             x: gV,
-             y: jV,
-             z: ZV
-           } = VV[tV];
-           if (PV.push(gV, jV, ZV), pV) {
-             const VV = pV[fV],
- ... (13 more removed lines; see GitHub link above)
+       var oU;
+       return null !== (oU = UU.difficulty) && void 0 !== oU ? oU : "easy"
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L490-L507` → after: `L730-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L730-L731) · [Before (L490-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L490-L507)

```diff
-       const XV = VV.dashSize || 3,
-         PV = VV.gapSize || 1,
-         pV = VV.dashNb || 200,
-         IV = VV.points,
-         SV = [],
-         gV = [],
-         jV = tV.o.Zero();
-       let ZV, cV, bV, kV = 0,
-         LV = 0;
-       for (bV = 0; bV < IV.length - 1; bV++) IV[bV + 1].subtractToRef(IV[bV], jV), kV += jV.length();
-       const TV = kV / pV,
-         wV = XV * TV / (XV + PV);
-       for (bV = 0; bV < IV.length - 1; bV++) {
-         IV[bV + 1].subtractToRef(IV[bV], jV), ZV = Math.floor(jV.length() / TV), jV.normalize();
-         for (let VV = 0; VV < ZV; VV++) cV = TV * VV, SV.push(IV[bV].x + cV * jV.x, IV[bV].y + cV * jV.y, IV[bV].z + cV * jV.z), SV.push(IV[bV].x + (cV + wV) * jV.x, IV[bV].y + (cV + wV) * jV.y, IV[bV].z + (cV + wV) * jV.z), gV.push(LV, LV + 1), LV += 2
-       }
- ... (2 more removed lines; see GitHub link above)
+       var oU;
+       return null !== (oU = UU.xp) && void 0 !== oU ? oU : DU[aU(UU)]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L511-L525` → after: `L735-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L735-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L735-L740) · [Before (L511-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L511-L525)

```diff
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const tV = XV.instance,
-         pV = XV.lines,
-         fV = XV.colors;
-       if (tV) {
-         const VV = tV.getVerticesData(SV.k.PositionKind);
-         let XV, PV;
-         fV && (XV = tV.getVerticesData(SV.k.ColorKind));
-         let IV = 0,
-           gV = 0;
-         for (let tV = 0; tV < pV.length; tV++) {
-           const SV = pV[tV];
-           for (let pV = 0; pV < SV.length; pV++) VV[IV] = SV[pV].x, VV[IV + 1] = SV[pV].y, VV[IV + 2] = SV[pV].z, fV && XV && (PV = fV[tV], XV[gV] = PV[pV].r, XV[gV + 1] = PV[pV].g, XV[gV + 2] = PV[pV].b, XV[gV + 3] = PV[pV].a, gV += 4), IV += 3
-         }
-         return tV.updateVerticesData(SV.k.PositionKind, VV, !1, !1), fV && XV && tV.updateVerticesData(SV.k.ColorKind, XV, !1, !1), tV.refreshBoundingInfo(), tV
+       var yU;
+       if (!UU.reward || !Object.hasOwn(UU.achievements, oU)) return null;
+       const qU = UU.achievements[oU];
+       return {
+         currency: UU.reward.currency,
+         amount: null !== (yU = qU.reward) && void 0 !== yU ? yU : UU.reward.byDifficulty[aU(qU)]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L533-L542` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L745-L746) · [Before (L533-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L533-L542)

```diff
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const tV = XV.colors ? [XV.colors] : null;
-       return cV(VV, {
-         lines: [XV.points],
-         updatable: XV.updatable,
-         instance: XV.instance,
-         colors: tV,
-         useVertexAlpha: XV.useVertexAlpha,
-         material: XV.material
-       }, PV)
+       var yU;
+       return null !== (yU = UU.counters[oU].kind) && void 0 !== yU ? yU : "sum"
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L545-L568` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L749-L750) · [Before (L545-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L545-L568)

```diff
-     function kV(VV, XV) {
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const fV = XV.points,
-         SV = XV.instance,
-         jV = XV.gapSize || 1,
-         cV = XV.dashSize || 3;
-       if (SV) {
-         const VV = VV => {
-           const XV = tV.o.Zero(),
-             PV = VV.length / 6;
-           let pV, IV, gV, jV, ZV = 0,
-             cV = 0;
-           for (gV = 0; gV < fV.length - 1; gV++) fV[gV + 1].subtractToRef(fV[gV], XV), ZV += XV.length();
-           const bV = ZV / PV,
-             kV = SV._creationDataStorage.dashSize,
-             LV = kV * bV / (kV + SV._creationDataStorage.gapSize);
- ... (8 more removed lines; see GitHub link above)
+     function YU(UU) {
+       return Object.keys(UU.achievements).filter((oU => !UU.achievements[oU].retired))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L570-L691` → after: `L752-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L752-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L752-L757) · [Before (L570-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L570-L691)

```diff
-     let LV = !1;
-     LV || (LV = !0, fV.c.CreateLineSystem = jV, fV.c.CreateDashedLines = ZV, pV.e.CreateLines = function(VV, XV) {
-       return bV(VV, {
-         points: XV,
-         updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-         instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
-       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }, pV.e.CreateDashedLines = function(VV, XV, PV, tV, pV) {
-       return kV(VV, {
-         points: XV,
-         dashSize: PV,
-         gapSize: tV,
-         dashNb: pV,
-         updatable: arguments.length > 6 ? arguments[6] : void 0,
-         instance: arguments.length > 7 ? arguments[7] : void 0
-       }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
- ... (106 more removed lines; see GitHub link above)
+ 
+     function QU(UU, oU) {
+       return Object.keys(UU.achievements).filter((yU => {
+         var qU;
+         return (null === (qU = UU.achievements[yU].progress) || void 0 === qU ? void 0 : qU.counter) === oU
+       })).sort(((oU, yU) => UU.achievements[oU].progress.target - UU.achievements[yU].progress.target))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L693-L700` → after: `L759-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L759-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L759-L761) · [Before (L693-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L693-L700)

```diff
-     bV.ForceGLSL = !1;
-     class kV extends gV.c {
-       constructor(VV, XV) {
-         super(VV, XV), this.intersectionThreshold = XV.intersectionThreshold
-       }
-       getClassName() {
-         return "InstancedLinesMesh"
-       }
+ 
+     function AU(UU, oU) {
+       return QU(UU, oU).filter((oU => !UU.achievements[oU].retired))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L704-L747` → after: `L764-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L764-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L764-L771) · [Before (L704-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L704-L747)

```diff
-     function TV() {
-       LV || (LV = !0, SV.e._LinesMeshParser = (VV, XV) => bV.Parse(VV, XV))
-     }(tV = bV.prototype).enableEdgesRendering ?? (tV.enableEdgesRendering = (0, cV.j)("LinesMesh", "enableEdgesRendering")), (pV = kV.prototype).enableEdgesRendering ?? (pV.enableEdgesRendering = (0, cV.j)("InstancedLinesMesh", "enableEdgesRendering"))
-   },
-   41663: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => fV
-     });
-     var tV = PV(41666);
-     const pV = (VV, XV, PV) => VV ? VV.getClassName && "Mesh" === VV.getClassName() ? null : !VV.getClassName || "SubMesh" !== VV.getClassName() && "PhysicsBody" !== VV.getClassName() ? VV.clone ? VV.clone() : Array.isArray(VV) ? VV.slice() : PV && "object" === typeof VV ? {
-       ...VV
-     } : null : VV.clone(XV) : null;
-     class fV {
-       static DeepCopy(VV, XV, PV, fV) {
-         let IV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const SV = function(VV) {
- ... (28 more removed lines; see GitHub link above)
+     function HU(UU) {
+       const oU = [];
+       for (const yU in UU.counters) {
+         const qU = AU(UU, yU);
+         qU.length >= 2 && oU.push({
+           counter: yU,
+           ids: qU
+         })
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L751-L762` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L776) · [Before (L751-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L751-L762)

```diff
-   40790: (VV, XV, PV) => {
-     function tV() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (VV => {
-         const XV = 16 * Math.random() | 0;
-         return ("x" === VV ? XV : 3 & XV | 8).toString(16)
-       }))
-     }
-     PV.d(XV, {
-       b: () => tV
-     })
-   },
-   41666: (VV, XV, PV) => {
+   39160: (UU, oU, yU) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L766-L838` → after: `L780-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L780-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L780-L782) · [Before (L766-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L766-L838)

```diff
-     class tV {
-       static _CheckLimit(VV, XV) {
-         let PV = tV._LogLimitOutputs[VV];
-         return PV ? PV.current++ : (PV = {
-           limit: XV,
-           current: 1
-         }, tV._LogLimitOutputs[VV] = PV), PV.current <= PV.limit
-       }
-       static _GenerateLimitMessage(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const PV = tV._LogLimitOutputs[VV];
-         if (!PV || !tV.MessageLimitReached) return;
-         const pV = this._Levels[XV];
-         PV.current === PV.limit && tV[pV.name](tV.MessageLimitReached.replace(/%LIMIT%/g, "" + PV.limit).replace(/%TYPE%/g, pV.name ?? ""))
-       }
-       static _AddLogEntry(VV) {
- ... (57 more removed lines; see GitHub link above)
+     var qU = yU(39140),
+       RU = yU(39110);
+     const DU = ["create_party", "add_friend", "publish_game", "own_world", "youtube_visit", "discord_visit"].map((UU => (0, qU.f)(RU.cb, UU)))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 1. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/277.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/277.js#L2)

```diff
- export const ids = [277, 282];
+ export const ids = [277];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/277.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/277.js#L4)

```diff
-   55587: (VV, XV, PV) => {
+   39118: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/277.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/277.js#L6)

```diff
-       b: () => IV
+       e: () => ZU,
+       g: () => MU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L8-L10` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/277.js#L9-L12) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/277.js#L8-L10)

```diff
-     var tV = PV(55521),
-       pV = PV(43328);
-     let fV = !1;
+     var qU = yU(39110);
+     const RU = ".",
+       DU = "#000000",
+       VU = qU.i - 2;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L12-L14173` → after: `L14-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L14-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/277.js#L14-L26) · [Before (L12-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/277.js#L12-L14173)

```diff
-     function IV() {
-       fV || (fV = !0, pV.b.prototype._sphericalPolynomialTargetSize = 0, pV.b.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(pV.b.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = tV.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = VV, this._texture._sphericalPolynomialComputed = !0
-             }))), null
-           }
-           return null
-         },
-         set: function(VV) {
-           this._texture && (this._texture._sphericalPolynomial = VV)
-         },
- ... (14146 more removed lines; see GitHub link above)
+     function kU(UU, oU, yU) {
+       const RU = (oU, yU) => oU >= 0 && oU < qU.i && yU >= 0 && yU < qU.i && UU(oU * qU.i + yU);
+       return RU(oU - 1, yU) || RU(oU + 1, yU) || RU(oU, yU - 1) || RU(oU, yU + 1)
+     }
+ 
+     function MU(UU) {
+       if (UU.grid.length !== VU || UU.grid.some((UU => UU.length !== VU))) throw new Error(`Item-style achievement icons are ${VU}\xd7${VU}`);
+       const oU = [DU],
+         yU = new Map;
+       for (const qU in UU.palette) {
+         const RU = UU.palette[qU].toLowerCase();
+         if (RU === DU) throw new Error("Item art has no pure black fill; the outline is the only black");
+         yU.set(qU, oU.length), oU.push(RU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L14175-L14176` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/277.js#L28-L29) · [Before (L14175-L14176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/277.js#L14175-L14176)

```diff
-       static _ExportMotionData(VV, XV, PV, tV) {
-         let pV = "";
+       const MU = new Array(qU.i * qU.i).fill(-1);
+       for (let DU = 0; DU < VU; DU++)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L14178-L14179` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/277.js#L31-L35) · [Before (L14178-L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/277.js#L14178-L14179)

```diff
-           const XV = [];
-           this._CollectFrameValues(VV, fV + PV, XV, tV), pV += XV.map((VV => VV.toFixed(6))).join(" ") + "\n"
+           const VU = UU.grid[DU][oU];
+           if (VU === RU) continue;
+           const kU = yU.get(VU);
+           if (void 0 === kU) throw new Error(`Palette has no colour for "${VU}"`);
+           MU[(DU + 1) * qU.i + oU + 1] = kU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L14181-L14212` → after: `L37-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L37-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/277.js#L37-L46) · [Before (L14181-L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/277.js#L14181-L14212)

```diff
-         return pV
-       }
-       static _CollectFrameValues(VV, XV, PV, tV) {
-         for (const pV of VV)
-           if (!this._IsEndSite(pV)) {
-             if (pV.hasPositionChannels) {
-               const VV = this._GetPositionAtFrameIndex(pV.positionKeys, XV);
-               PV.push(VV.x, VV.y, VV.z)
-             }
-             if (pV.hasRotationChannels) {
-               const VV = this._GetRotationAtFrameIndex(pV.rotationKeys, XV),
-                 tV = this._QuaternionToEuler(VV);
-               PV.push(tV.z, tV.x, tV.y)
-             }
-             pV.children.length > 0 && this._CollectFrameValues(pV.children, XV, PV, tV)
-           }
- ... (16 more removed lines; see GitHub link above)
+       const ZU = UU => MU[UU] > 0;
+       let nU = "";
+       for (let DU = 0; DU < qU.i; DU++)
+         for (let UU = 0; UU < qU.i; UU++) {
+           const oU = MU[DU * qU.i + UU];
+           oU > 0 ? nU += oU.toString(36) : kU(ZU, DU, UU) ? nU += "0" : nU += RU
+         }
+       return {
+         palette: oU,
+         pixels: nU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L14217-L14223` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/277.js#L51-L53) · [Before (L14217-L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/277.js#L14217-L14223)

```diff
-       return "string" === typeof VV?.name
-     }
-     const aI = Symbol("__xml:meta$__"),
-       iI = Symbol("__xml:name$__");
- 
-     function zI(VV, XV) {
-       Object.prototype.hasOwnProperty.call(VV.metadata, aI) || (VV.metadata[aI] = []), VV.metadata[aI].push(XV)
+       const oU = [];
+       for (const yU of UU.pixels) oU.push(yU === RU ? null : UU.palette[parseInt(yU, 36)]);
+       return oU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L14227-L14236` → after: `L82-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L82-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/277.js#L82-L89) · [Before (L14227-L14236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/277.js#L14227-L14236)

```diff
-       return (XV, PV) => {
-         XV[iI] = VV
-       }
-     }
- 
-     function vI() {
-       return (VV, XV) => zI(XV, {
-         kind: "none",
-         prop: String(XV.name),
-         ignore: !0
+       return (0, qU.g)({
+         palette: {
+           L: UU.light,
+           M: UU.mid,
+           D: UU.dark,
+           b: "#3a3d41"
+         },
+         grid: ["LMLLML", "MDLLDM", "MDLLDM", ".DDDD.", "..DD..", ".bbbb."]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L14241-L14244` → after: `L94-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L94-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/277.js#L94-L101) · [Before (L14241-L14244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/277.js#L14241-L14244)

```diff
-       return (XV, PV) => zI(PV, {
-         kind: "attr",
-         prop: String(PV.name),
-         ...VV
+       return (0, qU.g)({
+         palette: {
+           L: UU.light,
+           M: UU.mid,
+           D: UU.dark,
+           ...kU
+         },
+         grid: ["....LM", "...LMD", "g.LMD.", ".gMD..", ".wg...", "w..g.."]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L14249-L14252` → after: `L106-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L106-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/277.js#L106-L112) · [Before (L14249-L14252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/277.js#L14249-L14252)

```diff
-       return (XV, PV) => zI(PV, {
-         kind: "elem",
-         prop: String(PV.name),
-         ...VV
+       return (0, qU.g)({
+         palette: {
+           L: UU.light,
+           M: UU.mid,
+           D: UU.dark
+         },
+         grid: ["..LM..", "LLLMMD", ".LLMD.", ".LMMD.", "LM..MD", "......"]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L14257-L14272` → after: `L117-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L117-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/277.js#L117-L124) · [Before (L14257-L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/277.js#L14257-L14272)

```diff
-       const XV = "function" === typeof VV ? VV : VV?.constructor,
-         PV = XV?.[Symbol.metadata];
-       if (!PV) return [];
-       const tV = [];
-       let pV = PV;
-       for (; pV;) Object.prototype.hasOwnProperty.call(pV, aI) && tV.push(...pV[aI]), pV = Object.getPrototypeOf(pV);
-       return tV
-     }
- 
-     function oI(VV) {
-       const XV = VV?.constructor?.[iI];
-       return XV || void 0
-     }
- 
-     function hI(VV) {
-       return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(VV)
+       return (0, qU.g)({
+         palette: {
+           L: UU.light,
+           M: UU.mid,
+           D: UU.dark
+         },
+         grid: [".DDDD.", "DLLMLD", "DLLMLD", "DLLMMD", "DLLLLD", ".DDDD."]
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L14276-L14299` → after: `L128-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L128-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/277.js#L128-L135) · [Before (L14276-L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/277.js#L14276-L14299)

```diff
-       if (dI(VV)) return VV;
-       const XV = (VV ?? "").trim();
-       if (!XV) return {
-         name: ""
-       };
-       const PV = XV.indexOf(":");
-       if (-1 === PV) return {
-         name: XV
-       };
-       if (-1 !== XV.indexOf(":", PV + 1)) return {
-         name: XV
-       };
-       const tV = XV.slice(0, PV),
-         pV = XV.slice(PV + 1);
-       return hI(tV) && hI(pV) ? {
-         ns: tV,
- ... (8 more removed lines; see GitHub link above)
+       return (0, qU.g)({
+         palette: {
+           L: UU.light,
+           M: UU.mid,
+           ...kU
+         },
+         grid: [".LLLL.", "....ML", "...g.M", "..w..M", ".g...M", "w....."]
+       })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L14301-L14306` → after: `L137-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L137-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/277.js#L137-L145) · [Before (L14301-L14306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/277.js#L14301-L14306)

```diff
-     const JI = Object.freeze({
-         eps: 1e-6,
-         maxDecimalsCap: 15,
-         trimTrailingZeros: !0,
-         allowScientific: !1,
-         snapNearZero: !0
+     const PU = {
+       welcome: (0, qU.g)({
+         palette: {
+           d: "#6b4a38",
+           Y: "#ffe27a",
+           D: "#a87a45",
+           g: "#6fa53c"
+         },
+         grid: [".dddd.", ".dYYDd", ".dYYDd", ".dYYDd", ".dYYDd", "gggggg"]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L14308-L16097` → after: `L147-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L147-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/277.js#L147-L197) · [Before (L14308-L16097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/277.js#L14308-L16097)

```diff
-       NI = Object.freeze({
-         number: JI
-       });
- 
-     function RI(VV) {
-       const XV = VV?.eps ?? JI.eps;
-       return {
-         eps: XV,
-         maxDecimalsCap: VV?.maxDecimalsCap ?? JI.maxDecimalsCap,
-         trimTrailingZeros: VV?.trimTrailingZeros ?? JI.trimTrailingZeros,
-         fixedDecimals: VV?.fixedDecimals,
-         allowScientific: VV?.allowScientific ?? JI.allowScientific,
-         snapNearZero: VV?.snapNearZero ?? JI.snapNearZero,
-         zeroThreshold: VV?.zeroThreshold ?? XV,
-         perAttributeEps: VV?.perAttributeEps
-       }
- ... (1774 more removed lines; see GitHub link above)
+       games_10: nU(RU),
+       games_100: nU(DU),
+       games_1000: nU(VU),
+       play_hour: TU(RU),
+       play_10_hours: TU(DU),
+       first_win: MU(RU),
+       wins_25: MU(DU),
+       wins_250: MU(VU),
+       try_again: (0, qU.g)({
+         palette: {
+           r: "#c9343a",
+           R: "#ff6b70",
+           p: "#f2d3a2",
+           P: "#d9a86c"
+         },
+         grid: [".rr.rr", "rRrrRr", "rppPpr", ".pPpp.", "..rr..", "......"]
+ ... (35 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L16100-L16197` → after: `L230-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L230-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/277.js#L230-L360) · [Before (L16100-L16197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/277.js#L16100-L16197)

```diff
-       }
-       toModel(VV) {
-         for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
-         PV = PV.filter((VV => VV instanceof jt.d || VV instanceof kV.c));
-         const pV = new mS,
-           fV = VV,
-           IV = new Map,
-           SV = this.options.exportInstances ? [] : null;
-         for (let gV = 0; gV < PV.length; gV++) {
-           const VV = PV[gV];
-           if (VV instanceof kV.c) {
-             SV?.push(VV);
-             continue
-           }
-           const XV = VV.name || `mesh${gV}`,
-             tV = VV.getWorldMatrix(),
- ... (82 more removed lines; see GitHub link above)
+       }({
+         light: "#a8f08a",
+         mid: "#4fc24a",
+         dark: "#2f8f3a"
+       }),
+       first_emote: (0, qU.g)({
+         palette: {
+           w: "#c9ced6",
+           W: "#f5f7fa",
+           k: "#3a3d41"
+         },
+         grid: [".wwww.", "wWWWWw", "WkWWkW", "WWkkWW", "wWWWWw", ".w...."]
+       }),
+       explorer: (0, qU.g)({
+         palette: {
+           b: "#7c5a37",
+ ... (115 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/278.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/278.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L4)

```diff
-   39991: (VV, XV, PV) => {
+   44350: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L6)

```diff
-       c: () => pV
+       c: () => MU,
+       e: () => kU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L8-L15` → after: `L9-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L9-L38) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L8-L15)

```diff
-     var tV = PV(39997);
-     class pV {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
+     var qU = yU(39110),
+       RU = yU(1440),
+       DU = yU(39149),
+       VU = yU(1548);
+ 
+     function kU(UU) {
+       return `AchievementDifficulty-${UU}`
+     }
+ 
+     function MU(UU) {
+       let {
+         difficulty: oU,
+         labelShown: yU = !0
+       } = UU;
+       const {
+         t: MU
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L19` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L41) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L19)

```diff
-   39985: (VV, XV, PV) => {
+   44363: (UU, oU, yU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L21` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L43) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L21)

```diff
-       c: () => tV
+       e: () => kU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L23-L32` → after: `L45-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L45-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L45-L160) · [Before (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L23-L32)

```diff
-     class tV {
-       static SetMatrixPrecision(VV) {
-         if (tV.MatrixTrackPrecisionChange = !1, VV && !tV.MatrixUse64Bits && tV.MatrixTrackedMatrices)
-           for (let XV = 0; XV < tV.MatrixTrackedMatrices.length; ++XV) {
-             const VV = tV.MatrixTrackedMatrices[XV],
-               PV = VV._m;
-             VV._m = new Array(16);
-             for (let XV = 0; XV < 16; ++XV) VV._m[XV] = PV[XV]
-           }
-         tV.MatrixUse64Bits = VV, tV.MatrixCurrentType = tV.MatrixUse64Bits ? Array : Float32Array, tV.MatrixTrackedMatrices = null
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(1440),
+       VU = yU(1548);
+ 
+     function kU(UU) {
+       let {
+         value: oU,
+         target: yU,
+         compact: qU = !1
+       } = UU;
+       const {
+         t: kU,
+         selectedLanguage: MU
+       } = (0, DU.J)(), ZU = kU("achievements:progress", {
+         value: oU.toLocaleString(MU.code),
+ ... (100 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L37` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L200) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L37)

```diff
-   40008: (VV, XV, PV) => {
+   44335: (UU, oU, yU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L41` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L204) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L41)

```diff
-       k: () => gV,
+       j: () => CU,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L43-L44` → after: `L206-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L206-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L206-L210) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L43-L44)

```diff
-       o: () => fV,
-       s: () => IV
+       n: () => wU,
+       r: () => pU,
+       s: () => eU,
+       t: () => KU,
+       v: () => rU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L46` → after: `L212-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L212-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L212-L218) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L46)

```diff
-     class tV {}
+     var qU = yU(236),
+       RU = yU(39110),
+       DU = yU(39140),
+       VU = yU(39131),
+       kU = yU(44297),
+       MU = yU(39184);
+     const ZU = new Map;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L49` → after: `L221-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L221-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L221-L238) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L49)

```diff
-       VV.updateFlag = tV._UpdateFlagSeed++
+       let oU = ZU.get(UU);
+       if (!oU) {
+         oU = new Map;
+         for (const yU of (0, RU.V)(UU)) yU.ids.forEach(((UU, qU) => {
+           oU.set(UU, {
+             index: qU + 1,
+             count: yU.ids.length
+           })
+         }));
+         ZU.set(UU, oU)
+       }
+       return oU
+     }
+ 
+     function TU(UU, oU) {
+       var yU;
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L53-L88` → after: `L242-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L242-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L242-L272) · [Before (L53-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L53-L88)

```diff
-       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       const pV = VV.lfV(),
-         fV = XV.lfV(),
-         IV = pV[0],
-         SV = pV[1],
-         gV = pV[2],
-         jV = pV[3],
-         ZV = pV[4],
-         cV = pV[5],
-         bV = pV[6],
-         kV = pV[7],
-         LV = pV[8],
-         TV = pV[9],
-         wV = pV[10],
-         nV = pV[11],
-         eV = pV[12],
- ... (20 more removed lines; see GitHub link above)
+       var kU, MU, ZU, hU;
+       const PU = oU.achievements[yU],
+         pU = (0, DU.f)(oU.scope, yU),
+         mU = Object.hasOwn(UU.unlocks, pU) ? UU.unlocks[pU] : null,
+         CU = null !== mU && !Object.hasOwn(UU.claims, pU),
+         wU = null !== (kU = null === (MU = PU.progress) || void 0 === MU ? void 0 : MU.target) && void 0 !== kU ? kU : 0,
+         KU = PU.progress && (0, DU.f)(oU.scope, PU.progress.counter),
+         FU = KU && Object.hasOwn(UU.counters, KU) ? UU.counters[KU] : 0,
+         eU = void 0 !== UU.otherPlayer,
+         lU = !eU && null === mU && void 0 !== PU.progress && wU > 1;
+       return {
+         key: pU,
+         scope: oU.scope,
+         id: yU,
+         definition: PU,
+         difficulty: (0, RU.I)(PU),
+ ... (15 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L92-L93` → after: `L276-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L276-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L276-L322) · [Before (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L92-L93)

```diff
-       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       fV(VV, XV, PV.lfV(), tV), pV(PV)
+       var RU, DU;
+       const ZU = (0, qU.i)();
+       for (const qU of oU.achUnlocked) ZU[qU] = 0;
+       return {
+         hasRecord: !0,
+         releasedScopes: yU,
+         shown: (0, kU.c)(VU.g, yU).shown,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: ZU,
+         claims: ZU,
+         counters: (0, qU.i)(),
+         xp: null !== (RU = UU.achXp) && void 0 !== RU ? RU : 0,
+         level: (0, MU.i)(null !== (DU = UU.achXp) && void 0 !== DU ? DU : 0),
+         unclaimed: [],
+         claimable: [],
+ ... (31 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L97-L99` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L326) · [Before (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L97-L99)

```diff
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const tV = VV.lfV();
-       XV[PV] = tV[0], XV[PV + 1] = tV[1], XV[PV + 2] = tV[2], XV[PV + 3] = tV[3], XV[PV + 4] = tV[4], XV[PV + 5] = tV[5], XV[PV + 6] = tV[6], XV[PV + 7] = tV[7], XV[PV + 8] = tV[8], XV[PV + 9] = tV[9], XV[PV + 10] = tV[10], XV[PV + 11] = tV[11], XV[PV + 12] = tV[12], XV[PV + 13]  … [truncated]
+       return Object.keys(oU.achievements).map((yU => hU(UU, oU, yU))).filter((UU => !UU.definition.retired || null !== UU.unlockedAt))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L103-L104` → after: `L330-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L330-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L330-L360) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L103-L104)

```diff
-       const PV = jV(VV, XV.lfV());
-       return PV && pV(XV), PV
+       let yU = 0,
+         qU = 0,
+         VU = 0;
+       const kU = (0, RU._)(oU);
+       for (const MU of kU) {
+         const kU = (0, RU.Z)(oU.achievements[MU]);
+         VU += kU;
+         const ZU = (0, DU.f)(oU.scope, MU);
+         Object.hasOwn(UU.unlocks, ZU) && (yU++, qU += Object.hasOwn(UU.claims, ZU) ? kU : 0)
+       }
+       return yU = Math.min(kU.length, yU + pU(UU, oU.scope)), {
+         scope: oU.scope,
+         unlocked: yU,
+         total: kU.length,
+         toClaim: UU.unclaimed.filter((UU => {
+           var yU;
+ ... (15 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L108-L162` → after: `L364-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L364-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L364-L379) · [Before (L108-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L108-L162)

```diff
-       const PV = VV.lfV(),
-         tV = PV[0],
-         pV = PV[1],
-         fV = PV[2],
-         IV = PV[3],
-         SV = PV[4],
-         gV = PV[5],
-         jV = PV[6],
-         ZV = PV[7],
-         cV = PV[8],
-         bV = PV[9],
-         kV = PV[10],
-         LV = PV[11],
-         TV = PV[12],
-         wV = PV[13],
-         nV = PV[14],
- ... (39 more removed lines; see GitHub link above)
+       return FU(oU) - FU(UU) || UU.xp - oU.xp
+     }
+     const sU = [
+       [10, "X"],
+       [9, "IX"],
+       [5, "V"],
+       [4, "IV"],
+       [1, "I"]
+     ];
+ 
+     function rU(UU) {
+       let oU = UU,
+         yU = "";
+       for (const [qU, RU] of sU)
+         for (; oU >= qU;) yU += RU, oU -= qU;
+       return yU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L166` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L382) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L166)

```diff
-   39969: (VV, XV, PV) => {
+   39166: (UU, oU, yU) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L168` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L384) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L168)

```diff
-       b: () => TV,
+       c: () => hU,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L170-L174` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L386) · [Before (L170-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L170-L174)

```diff
-       i: () => YV,
-       l: () => nV,
-       n: () => cV,
-       o: () => bV,
-       r: () => kV
+       g: () => PU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L176-L487` → after: `L388-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L388-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L388-L401) · [Before (L176-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L176-L487)

```diff
-     var tV = PV(39975),
-       pV = PV(39982),
-       fV = PV(39985),
-       IV = PV(39991),
-       SV = PV(40003),
-       gV = PV(40008),
-       jV = PV(40011);
-     const ZV = VV => parseInt(VV.toString().replace(/\W/g, ""));
-     class cV {
-       constructor() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this.x = VV, this.y = XV
-       }
-       toString() {
-         return `{X: ${this.x} Y: ${this.y}}`
- ... (296 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(1989),
+       DU = yU.n(RU),
+       VU = yU(1860),
+       kU = yU(1369);
+     const MU = new(DU())({
+         ttl: 6e4,
+         max: 100
+       }),
+       ZU = new Set;
+ 
+     function nU() {
+       MU.clear();
+       for (const UU of ZU) UU()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L489-L617` → after: `L403-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L403-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L403-L413) · [Before (L489-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L489-L617)

```diff
-     cV._V8PerformanceHack = new cV(.5, .5), cV._ZeroReadOnly = cV.Zero();
-     class bV {
-       get x() {
-         return this._x
-       }
-       set x(VV) {
-         this._x = VV, this._isDirty = !0
-       }
-       get y() {
-         return this._y
-       }
-       set y(VV) {
-         this._y = VV, this._isDirty = !0
-       }
-       get z() {
-         return this._z
- ... (113 more removed lines; see GitHub link above)
+ 
+     function TU(UU) {
+       var oU, yU, qU;
+       return `${null!==(oU=UU.playerUrlId)&&void 0!==oU?oU:""}|${null!==(yU=UU.playerLowerCaseName)&&void 0!==yU?yU:""}|${null!==(qU=UU.achScope)&&void 0!==qU?qU:""}|${!0===UU.achAll}`
+     }
+ 
+     function hU(UU) {
+       return UU.urlId ? {
+         playerUrlId: UU.urlId
+       } : {
+         playerLowerCaseName: UU.name.toLowerCase()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L619-L629` → after: `L415-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L415-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L415-L425) · [Before (L619-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L619-L629)

```diff
-       projectOnPlaneToRef(VV, XV, PV) {
-         const tV = VV.normal,
-           pV = VV.d,
-           fV = wV.hL[0];
-         this.subtractToRef(XV, fV), fV.normalize();
-         const IV = bV.Dot(fV, tV);
-         if (Math.abs(IV) < 1e-10) PV.KXV(1 / 0);
-         else {
-           const VV = -(bV.Dot(XV, tV) + pV) / IV,
-             SV = fV.scaleInPlace(VV);
-           XV.addToRef(SV, PV)
+     }
+ 
+     function PU(UU) {
+       const {
+         userContext: oU,
+         isUserContextUpdating: yU
+       } = (0, kU.c)(), RU = null === UU || void 0 === UU ? void 0 : UU.playerUrlId, DU = null === UU || void 0 === UU ? void 0 : UU.playerLowerCaseName, nU = null === UU || void 0 === UU ? void 0 : UU.achScope, hU = null === UU || void 0 === UU ? void 0 : UU.achAll, PU = UU && TU … [truncated]
+         key: null,
+         userContext: null,
+         state: {
+           status: "loading"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L631-L1412` → after: `L427-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L427-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L427-L489) · [Before (L631-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L631-L1412)

```diff
-         return PV
-       }
-       equals(VV) {
-         return VV && this._x === VV._x && this._y === VV._y && this._z === VV._z
-       }
-       equalsWithEpsilon(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tV.e;
-         return VV && (0, SV.WithinEpsilon)(this._x, VV._x, XV) && (0, SV.WithinEpsilon)(this._y, VV._y, XV) && (0, SV.WithinEpsilon)(this._z, VV._z, XV)
-       }
-       mgV(VV, XV, PV) {
-         return this._x === VV && this._y === XV && this._z === PV
-       }
-       multiplyInPlace(VV) {
-         return this._x *= VV._x, this._y *= VV._y, this._z *= VV._z, this._isDirty = !0, this
-       }
-       multiply(VV) {
- ... (766 more removed lines; see GitHub link above)
+       }), [CU, wU] = (0, qU.useState)(0);
+       return (0, qU.useEffect)((() => {
+         const UU = () => {
+           wU((UU => UU + 1))
+         };
+         return ZU.add(UU), () => {
+           ZU.delete(UU)
+         }
+       }), []), (0, qU.useEffect)((() => {
+         if (null === PU || yU) return;
+         let UU = !0;
+         return mU((UU => UU.key === PU && UU.userContext === oU && "loaded" === UU.state.status ? UU : {
+             key: PU,
+             userContext: oU,
+             state: {
+               status: "loading"
+ ... (47 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L2783` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L493) · [Before (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L2783)

```diff
-   39997: (VV, XV, PV) => {
+   39711: (UU, oU, yU) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L2785` → after: `L495-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L495-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L495-L497) · [Before (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L2785)

```diff
-       b: () => IV
+       d: () => RU,
+       h: () => qU,
+       j: () => kU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L2787-L2810` → after: `L499-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L499-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L499-L504) · [Before (L2787-L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L2787-L2810)

```diff
-     const tV = "undefined" !== typeof WeakRef;
-     class pV {
-       constructor(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           PV = arguments.length > 2 ? arguments[2] : void 0,
-           tV = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(VV, XV, PV, tV)
-       }
-       initialize(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           PV = arguments.length > 2 ? arguments[2] : void 0,
-           tV = arguments.length > 3 ? arguments[3] : void 0;
-         return this.mask = VV, this.skipNextObservers = XV, this.target = PV, this.currentTarget = tV, this
-       }
-     }
-     class fV {
- ... (8 more removed lines; see GitHub link above)
+     const qU = "Plugin|Achievements",
+       RU = 8,
+       DU = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+ 
+     function VU(UU) {
+       return "object" === typeof UU && null !== UU && !Array.isArray(UU)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L2812-L2916` → after: `L506-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L506-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L506-L508) · [Before (L2812-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L2812-L2916)

```diff
-     class IV {
-       static FromPromise(VV, XV) {
-         const PV = new IV;
-         return VV.then((VV => {
-           PV.notifyObservers(VV)
-         })).catch((VV => {
-           if (!XV) throw VV;
-           XV.notifyObservers(VV)
-         })), PV
-       }
-       get observers() {
-         return this._observers
-       }
-       constructor(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.notifyIfTriggered = XV, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new pV(0), VV && (this._onObserverAdded = VV)
- ... (89 more removed lines; see GitHub link above)
+ 
+     function kU(UU) {
+       return VU(UU) && DU.includes(UU.achKind) ? UU : (console.warn("Ignored a malformed achievements message"), null)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L2918` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/278.js#L510-L511) · [Before (L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/278.js#L2918)

```diff
-   }
+   },
+   44379: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/279.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/279.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/279.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/279.js#L4)

```diff
-   40089: (VV, XV, PV) => {
+   39218: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/279.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/279.js#L6-L9)

```diff
-       d: () => cV,
-       e: () => bV,
-       h: () => TV,
-       l: () => kV
+       showInterestPopup: () => MU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L11-L14` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/279.js#L8-L13) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/279.js#L11-L14)

```diff
-     var tV = PV(39982),
-       pV = PV(39975),
-       fV = PV(40003),
-       IV = PV(40011);
+     yU(6021);
+     var qU = yU(68),
+       RU = yU(1687),
+       DU = yU(6023),
+       VU = yU(5617),
+       kU = yU(1548);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L16-L17` → after: `L15-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L15-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/279.js#L15-L32) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/279.js#L16-L17)

```diff
-     function SV(VV) {
-       return Math.pow(VV, pV.l)
+     function MU() {
+       const UU = {
+         saved: !1
+       };
+       return RU.NotificationProvider.showCustomPopup({
+         body: oU => (0, kU.jsx)(ZU, {
+           onSave: yU => {
+             UU.saved = !0, (0, VU.o)(yU), oU()
+           },
+           onSkip: oU
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           UU.saved || (0, VU.p)("popup")
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L21-L800` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/279.js#L36-L46) · [Before (L21-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/279.js#L21-L800)

```diff
-       return VV <= .04045 ? .0773993808 * VV : Math.pow(.947867299 * (VV + .055), 2.4)
-     }
- 
-     function jV(VV) {
-       return Math.pow(VV, pV.h)
-     }
- 
-     function ZV(VV) {
-       return VV <= .0031308 ? 12.92 * VV : 1.055 * Math.pow(VV, .41666) - .055
-     }
-     class cV {
-       constructor() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.r = VV, this.g = XV, this.b = PV
- ... (764 more removed lines; see GitHub link above)
+       let {
+         onSave: oU,
+         onSkip: yU
+       } = UU;
+       return (0, qU.useEffect)((() => {
+         (0, VU.l)()
+       }), []), (0, kU.jsx)(DU.c, {
+         onSave: oU,
+         onSkip: yU,
+         padDefaultFocus: !0
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/280.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/280.js#L4)

```diff
-   39991: (VV, XV, PV) => {
+   39243: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L6-L21` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/280.js#L6-L14) · [Before (L6-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/280.js#L6-L21)

```diff
-       c: () => pV
-     });
-     var tV = PV(39997);
-     class pV {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     pV.Instances = [], pV.OnEnginesDisposedObservable = new tV.b, pV._LastCreatedScene = null, pV.UseFallbackTexture = !0, pV.FallbackTexture = ""
-   },
-   41663: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => fV
+       c: () => Mo,
+       e: () => Fo,
+       h: () => Po,
+       l: () => no,
+       p: () => po,
+       r: () => ho,
+       u: () => eo,
+       v: () => To,
+       w: () => Co
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L23-L56` → after: `L16-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L16-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/280.js#L16-L138) · [Before (L23-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/280.js#L23-L56)

```diff
-     var tV = PV(41666);
-     const pV = (VV, XV, PV) => VV ? VV.getClassName && "Mesh" === VV.getClassName() ? null : !VV.getClassName || "SubMesh" !== VV.getClassName() && "PhysicsBody" !== VV.getClassName() ? VV.clone ? VV.clone() : Array.isArray(VV) ? VV.slice() : PV && "object" === typeof VV ? {
-       ...VV
-     } : null : VV.clone(XV) : null;
-     class fV {
-       static DeepCopy(VV, XV, PV, fV) {
-         let IV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const SV = function(VV) {
-           const XV = [];
-           do {
-             const PV = Object.getOwnPropertyNames(VV);
-             for (const VV of PV) - 1 === XV.indexOf(VV) && XV.push(VV)
-           } while (VV = Object.getPrototypeOf(VV));
-           return XV
-         }(VV);
-         for (const jV of SV) {
- ... (18 more removed lines; see GitHub link above)
+     const qU = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       RU = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       DU = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       VU = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       kU = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
+       MU = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
+       ZU = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
+       nU = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
+       TU = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
+       hU = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
+       PU = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
+       pU = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
+       mU = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
+       CU = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
+       wU = JSON.parse('{"sounds":{"waterDive":{"src":["/sounds/generatedSounds/liquid/waterDive.e96062c1cb.ogg","/sounds/generatedSounds/liquid/waterDive.c1d5b0de6c.m4a"],"ms":1950.4761904761904},"waterEnter1":{"src":["/sounds/generatedSounds/liquid/waterEnter1.a1b530ff00.ogg","/ … [truncated]
+       KU = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
+ ... (107 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L58` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/280.js#L140) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/280.js#L58)

```diff
-         }
+         })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L61-L67` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/280.js#L152-L154) · [Before (L61-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/280.js#L61-L67)

```diff
-   },
-   40790: (VV, XV, PV) => {
-     function tV() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (VV => {
-         const XV = 16 * Math.random() | 0;
-         return ("x" === VV ? XV : 3 & XV | 8).toString(16)
-       }))
+ 
+     function no(UU) {
+       return Zo(UU).group
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L69-L128` → after: `L156-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L156-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/280.js#L156-L158) · [Before (L69-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/280.js#L69-L128)

```diff
-     PV.d(XV, {
-       b: () => tV
-     })
-   },
-   41666: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => tV
-     });
-     class tV {
-       static _CheckLimit(VV, XV) {
-         let PV = tV._LogLimitOutputs[VV];
-         return PV ? PV.current++ : (PV = {
-           limit: XV,
-           current: 1
-         }, tV._LogLimitOutputs[VV] = PV), PV.current <= PV.limit
-       }
- ... (44 more removed lines; see GitHub link above)
+ 
+     function To(UU) {
+       return Zo(UU).file
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L130-L161` → after: `L160-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L160-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/280.js#L160-L162) · [Before (L130-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/280.js#L130-L161)

```diff
-     tV.NoneLogLevel = 0, tV.MessageLogLevel = 1, tV.WarningLogLevel = 2, tV.ErrorLogLevel = 4, tV.AllLogLevel = 7, tV.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tV._LogCache = "", tV._LogLimitOutputs = {}, tV._Levels =  … [truncated]
-       color: "white",
-       logFunc: console.log,
-       name: "Log"
-     }, {
-       color: "orange",
-       logFunc: console.warn,
-       name: "Warn"
-     }, {}, {
-       color: "red",
-       logFunc: console.error,
-       name: "Error"
-     }], tV.errorsCount = 0, tV.Log = tV._LogEnabled.bind(tV, tV.MessageLogLevel), tV.Warn = tV._LogEnabled.bind(tV, tV.WarningLogLevel), tV.Error = tV._LogEnabled.bind(tV, tV.ErrorLogLevel)
-   },
-   39997: (VV, XV, PV) => {
-     PV.d(XV, {
- ... (16 more removed lines; see GitHub link above)
+ 
+     function ho(UU) {
+       return ko.has(UU)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L163-L171` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/280.js#L164-L166) · [Before (L163-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/280.js#L163-L171)

```diff
-     class fV {
-       constructor(VV, XV) {
-         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         this.callback = VV, this.mask = XV, this.scope = PV, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
-       }
-       remove() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._remove && this._remove(VV)
-       }
+ 
+     function Po(UU, oU) {
+       return po(UU).includes(oU)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L173-L277` → after: `L168-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L168-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/280.js#L168-L197) · [Before (L173-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/280.js#L173-L277)

```diff
-     class IV {
-       static FromPromise(VV, XV) {
-         const PV = new IV;
-         return VV.then((VV => {
-           PV.notifyObservers(VV)
-         })).catch((VV => {
-           if (!XV) throw VV;
-           XV.notifyObservers(VV)
-         })), PV
-       }
-       get observers() {
-         return this._observers
-       }
-       constructor(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.notifyIfTriggered = XV, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new pV(0), VV && (this._onObserverAdded = VV)
- ... (89 more removed lines; see GitHub link above)
+ 
+     function po(UU) {
+       if (!(UU in Vo)) throw new Error(`Invalid sound group ${UU}`);
+       return Object.keys(Vo[UU].sounds)
+     }
+     const mo = new Map;
+ 
+     function Co(UU) {
+       let oU = mo.get(UU);
+       return void 0 === oU && (oU = [...ko.keys()].filter((oU => oU.startsWith(UU))), mo.set(UU, oU)), oU
+     }
+     const wo = new Map,
+       Ko = new Map;
+ 
+     function Fo(UU) {
+       const oU = Co(UU),
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L280-L290` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/280.js#L200) · [Before (L280-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/280.js#L280-L290)

```diff
-   65846: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       AsyncLoop: () => tV.d,
-       RegisterTools: () => tV.h,
-       Tools: () => tV.i,
-       className: () => tV.l
-     });
-     var tV = PV(43439);
-     (0, tV.h)()
-   },
-   40011: (VV, XV, PV) => {
+   39252: (UU, oU, yU) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L292-L293` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/280.js#L202-L203) · [Before (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/280.js#L292-L293)

```diff
-       d: () => fV,
-       g: () => pV
+       b: () => qU,
+       c: () => DU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L295` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/280.js#L205-L206) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/280.js#L295)

```diff
-     const tV = {};
+     const qU = "__default",
+       RU = ["end", "stop", "playerror"];
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L298-L302` → after: `L209-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L209-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/280.js#L209-L218) · [Before (L298-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/280.js#L298-L302)

```diff
-       tV[VV] = XV
-     }
- 
-     function fV(VV) {
-       return tV[VV]
+       const yU = () => {
+         if (function(UU) {
+             return "loaded" === UU.state() && !UU.playing() && !UU._playLock
+           }(UU)) {
+           for (const oU of RU) UU.off(oU, yU);
+           UU.unload(), null === oU || void 0 === oU || oU()
+         }
+       };
+       for (const qU of RU) UU.on(qU, yU);
+       yU()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/281.js#L4)

```diff
-   40032: (VV, XV, PV) => {
+   39363: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/281.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/281.js#L6-L8)

```diff
-       b: () => SV,
-       d: () => IV,
-       h: () => pV
+       settleGuestBackupConflict: () => PU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L10-L31` → after: `L8-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L8-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/281.js#L8-L39) · [Before (L10-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/281.js#L10-L31)

```diff
-     const tV = 1024,
-       pV = 16,
-       fV = 36e4;
-     class IV {
-       constructor(VV) {
-         this.boneCount = VV, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * VV), this.position = new Float64Array(3 * VV), this.scale = new Float64Array(3 * VV).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let VV = 0; VV < this.boneCount; VV++)
-           if (0 !== this.touched[VV])
-             for (let XV = 3 * VV; XV < 3 * VV + 3; XV++) {
-               const VV = this.rotation[XV],
-                 PV = this.position[XV],
-                 IV = this.scale[XV];
-               VV >= -36e4 && VV <= fV || (this.rotation[XV] = gV(VV, fV)), PV >= -1024 && PV <= tV || (this.position[XV] = gV(PV, tV)), IV >= -pV && IV <= pV || (this.scale[XV] = gV(IV, pV, 1))
-             }
- ... (6 more removed lines; see GitHub link above)
+     var qU = yU(1429),
+       RU = yU(2276),
+       DU = yU(1573),
+       VU = yU(2217),
+       kU = yU(21),
+       MU = yU(2665),
+       ZU = yU(1449),
+       nU = yU(919),
+       TU = yU(1377),
+       hU = yU(2682);
+     async function PU() {
+       try {
+         await VU.b;
+         const oU = await TU.userContextManager.getCurrentUserContext(),
+           yU = nU.e.heldConflict();
+         if (null === yU) return;
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L33-L63` → after: `L41-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L41-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/281.js#L41-L56) · [Before (L33-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/281.js#L33-L63)

```diff
-       }
-     }
-     class SV {
-       constructor(VV) {
-         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * VV), this.position = new Float64Arra … [truncated]
-       }
-       touch(VV, XV, PV) {
-         0 === this.touched[VV] && (this.touched[VV] = 1, this.touchedBones[this.touchedCount++] = VV), this.boneWeight[VV] += XV, PV && (this.overrides[VV] = 1)
-       }
-       applyTo(VV, XV, PV) {
-         let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         for (let pV = 0; pV < this.touchedCount; pV++) {
-           const fV = this.touchedBones[pV],
-             IV = this.boneWeight[fV];
-           if (PV || 1 === this.overrides[fV]) {
-             const PV = XV * Math.min(1, IV);
- ... (15 more removed lines; see GitHub link above)
+           if (!pU(await TU.userContextManager.getCurrentUserContext(), UU)) return void mU("AZ", UU);
+           const {
+             backup: qU
+           } = UU;
+           mU("yielded", UU);
+           const {
+             gameAccountReleased: RU
+           } = oU, DU = await (0, hU.i)(qU, {
+             leftKeepsGameAccount: !RU,
+             gameAccountReleased: RU
+           });
+           if (DU !== qU.accountId) return void console.error(`The app's guest backup gave the device ${qU.accountId}, but it signed in as ${DU}`);
+           (0, MU.g)(await TU.userContextManager.getCurrentUserContext(), "welcomeBack")
+         }(yU, qU)
+       } catch (UU) {
+         console.error("Failed to settle the app's guest backup's conflict:", UU)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L68-L364` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/281.js#L61-L65) · [Before (L68-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/281.js#L68-L364)

```diff
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(VV) ? PV : Math.min(XV, Math.max(-XV, VV))
-     }
-   },
-   40026: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => gV,
-       h: () => SV
-     });
-     var tV = PV(40021),
-       pV = PV(411),
-       fV = PV(2263),
-       IV = PV(40032);
- 
-     function SV(VV) {
-       if ("Mf" in VV) return OV.createAnimationScript(VV);
- ... (281 more removed lines; see GitHub link above)
+       let {
+         whamm: yU,
+         type: DU
+       } = UU;
+       return yU === oU.pageAccountId && null !== DU && (DU === qU.e.ANONYMOUS || (0, RU.b)(DU)) && !(0, kU.h)(kU.e.get("gameState"))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L368` → after: `L69-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L69-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/281.js#L69-L79) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/281.js#L368)

```diff
-       return Math.abs(pV.e.computeShortestRotation(VV[0], XV[0])) + Math.abs(pV.e.computeShortestRotation(VV[1], XV[1])) + Math.abs(pV.e.computeShortestRotation(VV[2], XV[2]))
+       let {
+         unread: yU,
+         pageAccountId: qU,
+         backup: RU
+       } = oU;
+       (0, DU.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: UU,
+         unread: yU ? "1" : "0",
+         page: qU,
+         backup: RU.accountId
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4` → after: `L4-L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4-L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L2311) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/282.js#L4)

```diff
-   40082: (VV, XV, PV) => {
+   44431: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       LobbyManageView: () => Fo
+     });
+     var qU = yU(68),
+       RU = yU(1833),
+       DU = yU(39891),
+       VU = yU(3783),
+       kU = yU(3788),
+       MU = yU(3761),
+       ZU = yU(39500);
+ 
+     function nU() {
+       const [UU, oU] = (0, qU.useState)(new Map);
+       return {
+         get: oU => UU.get(oU),
+ ... (2292 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L6-L7` → after: `L2313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R2313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/282.js#L2313) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/282.js#L6-L7)

```diff
-       Color3: () => tV.d,
-       c: () => tV.e
+       d: () => DU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L9-L10` → after: `L2315-L2332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L2315-L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/282.js#L2315-L2332) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/282.js#L9-L10)

```diff
-     var tV = PV(40089);
-     (0, tV.h)()
+     var qU = yU(68),
+       RU = yU(3761);
+ 
+     function DU() {
+       const UU = (0, RU.g)("lobbyLeaderboardInfo");
+       return (0, qU.useMemo)((() => function(UU) {
+         if (null === UU) return null;
+         const oU = Object.entries(UU),
+           yU = oU.filter((UU => {
+             let [, oU] = UU;
+             return void 0 !== oU
+           }));
+         if (yU.length === oU.length) return UU;
+         const qU = Object.fromEntries(yU),
+           RU = Object.keys(UU).filter((UU => !Object.hasOwn(qU, UU)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${RU.join(", ")}`), qU
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L7)

```diff
-   65876: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       DEVTOOLS_SHADERS: () => fV,
-       registerDevtoolsShader: () => IV
+   39828: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => lU,
+       i: () => eU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L9-L10` → after: `L9-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L9-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/283.js#L9-L220) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/283.js#L9-L10)

```diff
-     var tV = PV(43189),
-       pV = PV(40098);
+     var qU = yU(3489),
+       RU = yU(1793),
+       DU = yU(68),
+       VU = yU(7938),
+       kU = yU(3366),
+       MU = yU(1560),
+       ZU = yU(2335),
+       nU = yU(2306),
+       TU = yU(1799),
+       hU = yU(1440),
+       PU = yU(39831),
+       pU = yU(1350),
+       mU = yU.n(pU),
+       CU = yU(1653),
+       wU = yU(1721),
+       KU = yU(1532),
+ ... (196 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L12` → after: `L222-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L222-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/283.js#L222-L266) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/283.js#L12)

```diff
-       devtoolsNormal: function(VV) {
+         kind: "specialAction",
+         action: "SpecialAction2"
+       },
+       QU = UU => {
+         let oU = null;
+         const yU = new OU.b,
+           qU = () => {
+             oU && (((UU, oU, yU) => {
+               switch (yU.kind) {
+                 case "reload":
+                   return void oU.specialActionUp("SpecialAction1");
+                 case "specialAction":
+                   return void oU.specialActionUp(yU.action);
+                 case "customButton":
+                   return void lU.gameBridge.send("pressCustomButton", {
+                     id: yU.id,
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L14-L16` → after: `L268-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L268-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/283.js#L268-L340) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/283.js#L14-L16)

```diff
-           vertex: `\n\t\t\t${(0,pV.f)(VV,"position","vec3")}\n\t\t\t${(0,pV.f)(VV,"normal","vec3")}\n\t\t\t${(0,pV.Bb)(VV,"worldViewProjection","mat4")}\n\t\t\t${(0,pV.Bb)(VV,"world","mat4")}\n\t\t\t${(0,pV.Jb)(VV,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,pV.Lb)(VV,`\n\t\t\t\t${ … [truncated]
-           fragment: `\n\t\t\t${(0,pV.Jb)(VV,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,pV.Q)(VV,`\n\t\t\t\t\n\t\t\t\t${(0,pV.C)(VV,"vec3","normalColor",`abs(${(0,pV.U)(VV,"vNormal")})`)}\n\t\t\t\t${(0,pV.K)(VV)} = ${(0,pV.n)(VV,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
-         }
+           update: (VU, kU, ZU, nU) => {
+             var hU;
+             const PU = (0, rU.j)(UU.contextActionInputs()),
+               pU = null !== (hU = PU[0]) && void 0 !== hU ? hU : YU;
+             (0, aU.d)((0, rU.f)(pU) ? pU : null);
+             const mU = (0, rU.e)(PU);
+             (0, aU.g)(mU);
+             const CU = (0, MU.k)("actionButton");
+             if (mU) {
+               const UU = yU.update(kU.wasPressed(CU), kU.isHeld(CU), ZU, nU);
+               "tap" === UU ? DU(VU, pU, [CU], ZU) : "hold" === UU && (TU.d.consumeButton(CU), RU.m.MT(eU.m, PU))
+             } else yU.release(), kU.wasPressed(CU) && DU(VU, pU, [CU], ZU);
+             oU && ZU - oU.atMs >= 40 && !oU.heldBy.some((UU => (0, sU.J)(kU.frame.values, UU))) && qU()
+           },
+           pressPicked: (UU, oU) => {
+             DU(UU, oU, [(0, MU.k)("menuConfirm"), (0, MU.k)("actionButton")], performance.now())
+ ... (57 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L18` → after: `L342-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L342-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/283.js#L342-L600) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/283.js#L18)

```diff
-       devtoolsWhite: function(VV) {
+       iU = UU => {
+         const oU = {
+           x: 0,
+           y: 0,
+           magnitude: 0,
+           headingOffset: 0,
+           jumpHeld: !1,
+           jumpPressed: !1,
+           running: !1,
+           sprintHeld: !1
+         };
+         let yU = cU;
+         const nU = new gU.e,
+           lU = RU.m.subscribe("appManagerUpdated|activeInputDevice", (oU => {
+             UU.deviceChanged(oU)
+           }));
+ ... (243 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L20-L21` → after: `L602-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/283.js#L602-L603) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/283.js#L20-L21)

```diff
-           vertex: `\n\t\t\t${(0,pV.f)(VV,"position","vec3")}\n\t\t\t${(0,pV.Bb)(VV,"worldViewProjection","mat4")}\n\n\t\t\t${(0,pV.Lb)(VV,`\n\t\t\t\t${(0,pV.m)(VV)} = ${(0,pV.Fb)(VV,"worldViewProjection")} * ${(0,pV.n)(VV,"vec4",(0,pV.Ob)(VV,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
-           fragment: `\n\t\t\t${(0,pV.Q)(VV,`\n\t\t\t\t${(0,pV.K)(VV)} = ${(0,pV.n)(VV,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
+           zB: UU.yawRadPerSec * yU,
+           kS: UU.pitchRadPerSec * yU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L24` → after: `L606-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L606-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/283.js#L606-L615) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/283.js#L24)

```diff
-       devtoolsDepth: function(VV) {
+       kU = (UU, oU) => oU ? {
+         move: UU.rightStick,
+         look: UU.leftStick
+       } : {
+         move: UU.leftStick,
+         look: UU.rightStick
+       },
+       MU = (UU, oU) => {
+         const yU = (0, qU.h)(UU, oU),
+           RU = Math.min(1, Math.hypot(yU.x, yU.y));
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L26-L28` → after: `L617-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L617-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/283.js#L617-L686) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/283.js#L26-L28)

```diff
-           vertex: `\n\t\t\t${(0,pV.f)(VV,"position","vec3")}\n\t\t\t${(0,pV.Bb)(VV,"worldViewProjection","mat4")}\n\t\t\t${(0,pV.Bb)(VV,"world","mat4")}\n\t\t\t${(0,pV.Bb)(VV,"cameraPosition","vec3")}\n\t\t\t${(0,pV.Jb)(VV,"vDepth","float","mediump")}\n\n\t\t\t${(0,pV.Lb)(VV,`\n\ … [truncated]
-           fragment: `\n\t\t\t${(0,pV.Jb)(VV,"vDepth","float","mediump")}\n\t\t\t${(0,pV.Bb)(VV,"maxDepth","float")}\n\t\t\t${(0,pV.Bb)(VV,"minDepth","float")}\n\n\t\t\t${(0,pV.Q)(VV,`\n\t\t\t\t\n\t\t\t\t${(0,pV.C)(VV,"float","normalizedDepth",`clamp((${(0,pV.U)(VV,"vDepth")} - ${ … [truncated]
-         }
+           magnitude: RU,
+           speed: Math.min(1, RU / .8),
+           headingOffset: 0 === RU ? 0 : Math.atan2(yU.x, -yU.y),
+           x: yU.x,
+           y: yU.y
+         }
+       },
+       ZU = (UU, oU) => {
+         let {
+           sprintPressed: yU,
+           magnitude: qU,
+           autoSprint: RU,
+           nowMs: DU
+         } = oU;
+         const VU = yU ? DU : UU.latchedAtMs,
+           kU = (UU => {
+ ... (54 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L31-L37` → after: `L689-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L689-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/283.js#L689-L704) · [Before (L31-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/283.js#L31-L37)

```diff
- 
-     function IV(VV, XV) {
-       const {
-         vertex: PV,
-         fragment: pV
-       } = fV[VV](XV), IV = tV.d.GetShadersStore(XV);
-       IV[`${VV}VertexShader`] = PV, IV[`${VV}FragmentShader`] = pV
+     class RU {
+       constructor() {
+         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
+       }
+       lostToPadScreen() {
+         this.regainPending = !0
+       }
+       filter(UU, oU) {
+         this.regainPending && (this.regainPending = !1, this.regainedAtMs = oU, this.graceEndsMs = oU + 500);
+         const yU = oU < this.graceEndsMs;
+         return yU && (UU.sneakPressed || UU.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, oU + 300))), UU.sneakHeld ? yU && UU.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
+           sneakHeld: UU.sneakHeld && !this.ignoringHeld,
+           sneakPressed: UU.sneakPressed && !this.ignoringHeld,
+           sneakTogglePressed: UU.sneakTogglePressed && !yU
+         }
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L40` → after: `L707-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/283.js#L707-L710) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/283.js#L40)

```diff
-   40098: (VV, XV, PV) => {
+   43916: (UU, oU, yU) => {
+     yU(10598)
+   },
+   43925: (UU, oU, yU) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L42-L78` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/283.js#L712) · [Before (L42-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/283.js#L42-L78)

```diff
-       $: () => BV,
-       Ab: () => jV,
-       B: () => cV,
-       Bb: () => nV,
-       C: () => ZV,
-       E: () => EV,
-       F: () => aV,
-       Fb: () => WV,
-       J: () => fV,
-       Jb: () => wV,
-       K: () => uV,
-       Lb: () => sV,
-       O: () => zV,
-       Ob: () => FV,
-       Q: () => YV,
-       Rb: () => KV,
- ... (21 more removed lines; see GitHub link above)
+       c: () => FU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L80-L280` → after: `L714-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L714-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/283.js#L714-L801) · [Before (L80-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/283.js#L80-L280)

```diff
-     const tV = {
-       GLSL: 0,
-       WGSL: 1
-     };
- 
-     function pV(VV) {
-       return VV === tV.WGSL
-     }
- 
-     function fV(VV, XV, PV) {
-       return pV(VV) ? PV : XV
-     }
-     const IV = new Map([
-       ["int", "i32"],
-       ["float", "f32"],
-       ["vec2", "vec2f"],
- ... (185 more removed lines; see GitHub link above)
+     var qU = yU(28),
+       RU = yU(10549),
+       DU = yU(10559),
+       VU = yU(9915),
+       kU = yU(9940),
+       MU = yU(9923),
+       ZU = yU(43931),
+       nU = yU(43934),
+       TU = yU(9958),
+       hU = yU(9902),
+       PU = yU(10466),
+       pU = yU(10566);
+     const mU = [{
+         isOpen: RU.f,
+         openButton: () => (0, VU.k)("emoteWheel"),
+         aim: UU => {
+ ... (72 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/284.js#L4-L75) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/284.js#L4)

```diff
-   44155: (VV, XV, PV) => {
+   43197: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       getBlockFaces: () => hU,
+       getIngameIconUrl: () => mU,
+       getItemIconUrl: () => pU,
+       getItemTextureUrl: () => PU,
+       getParticleTextureUrl: () => CU
+     });
+     var qU = yU(5835),
+       RU = yU(39906),
+       DU = yU(11117),
+       VU = yU(5004);
+     const kU = new Set,
+       MU = new Set;
+     let ZU = null;
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L6` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/284.js#L77) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/284.js#L6)

```diff
-       noaDevTools: () => cV
+       b: () => qU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8-L37` → after: `L79-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L79-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/284.js#L79-L178) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/284.js#L8-L37)

```diff
-     var tV = PV(40361),
-       pV = PV(40339),
-       fV = PV(2718),
-       IV = PV(2068),
-       SV = PV(44092);
- 
-     function gV(VV) {
-       const {
-         Fc: XV
-       } = VV, PV = XV.engine, tV = {
-         width: PV.getRenderWidth(),
-         height: PV.getRenderHeight()
-       };
-       return {
-         canvas: PV.getRenderingCanvas(),
-         maxTextureSize: PV.getCaps().maxTextureSize,
- ... (14 more removed lines; see GitHub link above)
+     const qU = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+ ... (84 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L2)

```diff
- export const ids = [285, 286];
+ export const ids = [285];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L4)

```diff
-   43573: (VV, XV, PV) => {
+   39979: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L6-L7)

```diff
-       e: () => ZV,
-       f: () => bV
+       b: () => DU,
+       d: () => qU,
+       h: () => RU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9-L96` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L10-L13) · [Before (L9-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L9-L96)

```diff
-     var tV = PV(43335),
-       pV = PV(43343),
-       fV = PV(39969),
-       IV = PV(40089),
-       SV = PV(43582),
-       gV = PV(43549),
-       jV = PV(40011);
-     let ZV = (() => {
-         var VV;
-         let XV, PV, gV = SV.e,
-           jV = [],
-           ZV = [],
-           cV = [],
-           bV = [];
-         return VV = class extends gV {
-           constructor(VV, XV, PV, pV) {
- ... (72 more removed lines; see GitHub link above)
+     const qU = 1 / 2.2,
+       RU = 2.2;
+     Math.sqrt(5);
+     let DU = .001
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L98-L140` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L15-L17) · [Before (L98-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L98-L140)

```diff
-   40643: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => pV
-     });
-     var tV = PV(40651);
-     class pV {
-       static GetPlanes(VV) {
-         const XV = [];
-         for (let PV = 0; PV < 6; PV++) XV.push(new tV.d(0, 0, 0, 0));
-         return pV.GetPlanesToRef(VV, XV), XV
-       }
-       static GetNearPlaneToRef(VV, XV) {
-         const PV = VV.m;
-         XV.normal.x = PV[3] + PV[2], XV.normal.y = PV[7] + PV[6], XV.normal.z = PV[11] + PV[10], XV.d = PV[15] + PV[14], XV.normalize()
-       }
-       static GetFarPlaneToRef(VV, XV) {
- ... (27 more removed lines; see GitHub link above)
+   40012: (UU, oU, yU) => {
+     function qU(UU) {
+       return parseInt(UU.toString().replace(/\W/g, ""))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L142-L224` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L19-L22) · [Before (L142-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L142-L224)

```diff
-   },
-   40651: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => pV
-     });
-     var tV = PV(39969);
-     class pV {
-       constructor(VV, XV, PV, pV) {
-         this.normal = new tV.o(VV, XV, PV), this.d = pV
-       }
-       lfV() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new pV(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
- ... (67 more removed lines; see GitHub link above)
+ 
+     function RU(UU, oU) {
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(UU - oU) <= yU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L226-L244` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L24-L27) · [Before (L226-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L226-L244)

```diff
-     pV._TmpMatrix = tV.b.Identity()
-   },
-   40991: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => tV
-     });
-     class tV {
-       constructor(VV, XV, PV, tV) {
-         this.x = VV, this.y = XV, this.width = PV, this.height = tV
-       }
-       toGlobal(VV, XV) {
-         return new tV(this.x * VV, this.y * XV, this.width * VV, this.height * XV)
-       }
-       toGlobalToRef(VV, XV, PV) {
-         return PV.x = this.x * VV, PV.y = this.y * XV, PV.width = this.width * VV, PV.height = this.height * XV, this
-       }
- ... (3 more removed lines; see GitHub link above)
+ 
+     function DU(UU, oU, yU) {
+       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return UU < oU - qU || UU > yU + qU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L246-L287` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L29-L31) · [Before (L246-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L246-L287)

```diff
-   },
-   41663: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => fV
-     });
-     var tV = PV(41666);
-     const pV = (VV, XV, PV) => VV ? VV.getClassName && "Mesh" === VV.getClassName() ? null : !VV.getClassName || "SubMesh" !== VV.getClassName() && "PhysicsBody" !== VV.getClassName() ? VV.clone ? VV.clone() : Array.isArray(VV) ? VV.slice() : PV && "object" === typeof VV ? {
-       ...VV
-     } : null : VV.clone(XV) : null;
-     class fV {
-       static DeepCopy(VV, XV, PV, fV) {
-         let IV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const SV = function(VV) {
-           const XV = [];
-           do {
-             const PV = Object.getOwnPropertyNames(VV);
- ... (26 more removed lines; see GitHub link above)
+ 
+     function VU(UU, oU) {
+       return UU === oU ? UU : Math.random() * (oU - UU) + UU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L289-L295` → after: `L33-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L33-L35) · [Before (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L289-L295)

```diff
-   },
-   40790: (VV, XV, PV) => {
-     function tV() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (VV => {
-         const XV = 16 * Math.random() | 0;
-         return ("x" === VV ? XV : 3 & XV | 8).toString(16)
-       }))
+ 
+     function kU(UU, oU, yU) {
+       return UU + (oU - UU) * yU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L297-L356` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L37-L40) · [Before (L297-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L297-L356)

```diff
-     PV.d(XV, {
-       b: () => tV
-     })
-   },
-   41666: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => tV
-     });
-     class tV {
-       static _CheckLimit(VV, XV) {
-         let PV = tV._LogLimitOutputs[VV];
-         return PV ? PV.current++ : (PV = {
-           limit: XV,
-           current: 1
-         }, tV._LogLimitOutputs[VV] = PV), PV.current <= PV.limit
-       }
- ... (44 more removed lines; see GitHub link above)
+ 
+     function MU(UU, oU, yU) {
+       let qU = CU(oU - UU, 360);
+       return qU > 180 && (qU -= 360), UU + qU * hU(yU)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L358-L417` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L42-L45) · [Before (L358-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L358-L417)

```diff
-     tV.NoneLogLevel = 0, tV.MessageLogLevel = 1, tV.WarningLogLevel = 2, tV.ErrorLogLevel = 4, tV.AllLogLevel = 7, tV.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tV._LogCache = "", tV._LogLimitOutputs = {}, tV._Levels =  … [truncated]
-       color: "white",
-       logFunc: console.log,
-       name: "Log"
-     }, {
-       color: "orange",
-       logFunc: console.warn,
-       name: "Warn"
-     }, {}, {
-       color: "red",
-       logFunc: console.error,
-       name: "Error"
-     }], tV.errorsCount = 0, tV.Log = tV._LogEnabled.bind(tV, tV.MessageLogLevel), tV.Warn = tV._LogEnabled.bind(tV, tV.WarningLogLevel), tV.Error = tV._LogEnabled.bind(tV, tV.ErrorLogLevel)
-   },
-   65853: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
- ... (44 more removed lines; see GitHub link above)
+ 
+     function ZU(UU, oU, yU) {
+       let qU;
+       return qU = UU != oU ? hU((yU - UU) / (oU - UU)) : 0, qU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L419-L449` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L47-L51) · [Before (L419-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L419-L449)

```diff
-     ZV.VertexUrl = "fxaa", ZV.FragmentUrl = "fxaa", ZV.Uniforms = ["texelSize"];
-     class cV extends fV.b {
-       getClassName() {
-         return "FxaaPostProcess"
-       }
-       constructor(VV, XV) {
-         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           pV = arguments.length > 3 ? arguments[3] : void 0,
-           fV = arguments.length > 4 ? arguments[4] : void 0,
-           IV = arguments.length > 5 ? arguments[5] : void 0,
-           SV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         const gV = {
-           uniforms: ZV.Uniforms,
-           size: "number" === typeof XV ? XV : void 0,
-           camera: PV,
-           samplingMode: pV || tV.g.BILINEAR_SAMPLINGMODE,
- ... (15 more removed lines; see GitHub link above)
+ 
+     function nU(UU, oU, yU, qU, RU) {
+       const DU = RU * RU,
+         VU = RU * DU;
+       return UU * (2 * VU - 3 * DU + 1) + yU * (-2 * VU + 3 * DU) + oU * (VU - 2 * DU + RU) + qU * (VU - DU)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L451-L476` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L53-L56) · [Before (L451-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L451-L476)

```diff
-     var bV = PV(41666),
-       kV = PV(43439),
-       LV = PV(55584),
-       TV = PV(55567),
-       wV = PV(43232);
-     const nV = 0;
-     class eV {
-       constructor(VV, XV, PV) {
-         this.name = VV, this._parentTask = XV, this._context = PV, this.disabled = !1
-       }
-       setInitializeFunc(VV) {
-         this._initFunc = VV
-       }
-       setExecuteFunc(VV) {
-         this._executeFunc = VV
-       }
- ... (10 more removed lines; see GitHub link above)
+ 
+     function TU(UU, oU, yU, qU, RU) {
+       const DU = RU * RU;
+       return 6 * (DU - RU) * UU + (3 * DU - 4 * RU + 1) * oU + 6 * (-DU + RU) * yU + (3 * DU - 2 * RU) * qU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L478-L494` → after: `L58-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L58-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L58-L62) · [Before (L478-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L478-L494)

```diff
-     class sV extends eV {
-       static IsObjectListPass(VV) {
-         return void 0 !== VV.setObjectList
-       }
-       get objectList() {
-         return this._objectList
-       }
-       setObjectList(VV) {
-         this._objectList = VV
-       }
-       constructor(VV, XV, PV, tV) {
-         super(VV, XV, PV), this._engine = tV
-       }
-       _isValid() {
-         const VV = super._isValid();
-         return VV || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
- ... (1 more removed lines; see GitHub link above)
+ 
+     function hU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       return Math.min(yU, Math.max(oU, UU))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L496-L550` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L64-L66) · [Before (L496-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L496-L550)

```diff
-     class YV extends eV {
-       static IsRenderPass(VV) {
-         return void 0 !== VV.setRenderTarget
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
-       constructor(VV, XV, PV, tV) {
-         super(VV, XV, PV), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = tV
-       }
- ... (39 more removed lines; see GitHub link above)
+ 
+     function PU(UU) {
+       return UU -= 2 * Math.PI * Math.floor((UU + Math.PI) / (2 * Math.PI))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L552-L659` → after: `L68-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L68-L71) · [Before (L552-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L552-L659)

```diff
-     var UV = PV(39997);
-     class CV {
-       get name() {
-         return this._name
-       }
-       set name(VV) {
-         this._name = VV
-       }
-       get disabled() {
-         return this._disabled
-       }
-       set disabled(VV) {
-         this._disabled = VV
-       }
-       get passes() {
-         return this._passes
- ... (92 more removed lines; see GitHub link above)
+ 
+     function pU(UU) {
+       const oU = UU.toString(16);
+       return UU <= 15 ? ("0" + oU).toUpperCase() : oU.toUpperCase()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L661-L707` → after: `L73-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L73-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L73-L84) · [Before (L661-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L661-L707)

```diff
-     class lV extends CV {
-       get alphaMode() {
-         return this.postProcess.alphaMode
-       }
-       set alphaMode(VV) {
-         this.postProcess.alphaMode = VV
-       }
-       get drawWrapper() {
-         return this._postProcessDrawWrapper
-       }
-       constructor(VV, XV, PV) {
-         super(VV, XV), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = PV, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
-       }
-       isReady() {
-         return this.postProcess.isReady()
-       }
- ... (31 more removed lines; see GitHub link above)
+ 
+     function mU(UU) {
+       if (Math.log2) return Math.floor(Math.log2(UU));
+       if (UU < 0) return NaN;
+       if (0 === UU) return -1 / 0;
+       let oU = 0;
+       if (UU < 1) {
+         for (; UU < 1;) oU++, UU *= 2;
+         oU = -oU
+       } else if (UU > 1)
+         for (; UU > 1;) oU++, UU = Math.floor(UU / 2);
+       return oU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L709-L722` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L86-L88) · [Before (L709-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L709-L722)

```diff
-     class EV extends lV {
-       constructor(VV, XV, PV) {
-         super(VV, XV, PV || new ZV(VV, XV.engine))
-       }
-       getClassName() {
-         return "FrameGraphFXAATask"
-       }
-       record() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           XV = arguments.length > 1 ? arguments[1] : void 0,
-           PV = arguments.length > 2 ? arguments[2] : void 0;
-         const tV = super.record(VV, XV, PV);
-         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, tV
-       }
+ 
+     function CU(UU, oU) {
+       return UU - Math.floor(UU / oU) * oU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L724-L731` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L90-L92) · [Before (L724-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L724-L731)

```diff
-     var OV = PV(55578);
-     class FV extends lV {
-       constructor(VV, XV, PV) {
-         super(VV, XV, PV || new OV.f(VV, XV.engine))
-       }
-       getClassName() {
-         return "FrameGraphPassTask"
-       }
+ 
+     function wU(UU, oU, yU) {
+       return (UU - oU) / (yU - oU)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L733-L820` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L94-L96) · [Before (L733-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L733-L820)

```diff
-     var KV = PV(43431),
-       rV = PV(43506),
-       WV = PV(43476),
-       dV = PV(43573),
-       aV = PV(40089);
-     class iV {
-       getRenderCamera(VV) {
-         if (this._renderCamera) return this._renderCamera;
-         {
-           let XV;
-           return XV = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, VV && XV && XV.isRigCamera ? XV.rigParent : XV
-         }
-       }
-       setRenderCamera(VV) {
-         this._renderCamera = VV
-       }
- ... (72 more removed lines; see GitHub link above)
+ 
+     function KU(UU, oU, yU) {
+       return UU * (yU - oU) + oU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L847-L886` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L99-L101) · [Before (L847-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L847-L886)

```diff
-     function vV(VV, XV, PV, tV) {
-       let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         IV = arguments.length > 6 ? arguments[6] : void 0,
-         SV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         gV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-       const {
-         height: jV,
-         width: ZV
-       } = qV(VV, XV, PV);
-       if (!jV || !ZV) return void bV.d.Error("Invalid 'size' parameter !");
-       const cV = XV.xJ();
-       let LV = cV.activeCamera !== XV;
-       if (cV.frameGraph) {
-         const VV = zV.FindMainObjectRenderer(cV.frameGraph);
-         VV && (LV = VV.camera !== XV)
- ... (24 more removed lines; see GitHub link above)
+     function FU(UU, oU) {
+       let yU = CU(oU - UU, 360);
+       return yU > 180 && (yU -= 360), yU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L888-L898` → after: `L103-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L103-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L103-L106) · [Before (L888-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L888-L898)

```diff
-     async function DV(VV, XV, PV) {
-       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         pV = arguments.length > 4 ? arguments[4] : void 0,
-         fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         SV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       return await new Promise(((gV, jV) => {
-         vV(VV, XV, PV, (VV => {
-           "undefined" !== typeof VV ? gV(VV) : jV(new Error("Data is undefined"))
-         }), tV, SV, pV, fV, IV)
-       }))
+ 
+     function eU(UU, oU) {
+       const yU = CU(UU, 2 * oU);
+       return oU - Math.abs(yU - oU)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L900-L911` → after: `L108-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L108-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L108-L111) · [Before (L900-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L900-L911)

```diff
-     async function BV(VV, XV, PV, tV) {
-       let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         fV = arguments.length > 5 ? arguments[5] : void 0,
-         IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-       return await new Promise((SV => {
-         vV(VV, XV, {
-           width: PV,
-           height: tV
-         }, (() => {
-           SV()
-         }), pV, !0, fV, IV)
-       }))
+ 
+     function lU(UU, oU, yU) {
+       let qU = hU(yU);
+       return qU = -2 * qU * qU * qU + 3 * qU * qU, oU * qU + UU * (1 - qU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L914-L986` → after: `L114-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L114-L116) · [Before (L914-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L914-L986)

```diff
-     function QV(VV, XV, fV, IV) {
-       let SV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         gV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
-         jV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         ZV = arguments.length > 7 ? arguments[7] : void 0,
-         kV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         nV = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         eV = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
-         sV = arguments.length > 11 ? arguments[11] : void 0,
-         YV = arguments.length > 12 ? arguments[12] : void 0,
-         UV = arguments.length > 13 ? arguments[13] : void 0,
-         CV = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
-         lV = arguments.length > 15 ? arguments[15] : void 0;
-       const EV = XV.xJ();
-       if (EV.frameGraph) return void hV(EV.frameGraph, XV, fV, SV, gV, jV, ZV, sV, UV, !IV).then((VV => {
-         IV && IV(VV)
- ... (57 more removed lines; see GitHub link above)
+     function sU(UU, oU, yU) {
+       let qU;
+       return qU = Math.abs(oU - UU) <= yU ? oU : UU + Math.sign(oU - UU) * yU, qU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L988-L1003` → after: `L118-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L118-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L118-L122) · [Before (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L988-L1003)

```diff
-     async function oV(VV, XV, PV) {
-       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         IV = arguments.length > 6 ? arguments[6] : void 0,
-         SV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         gV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         jV = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
-         ZV = arguments.length > 10 ? arguments[10] : void 0,
-         cV = arguments.length > 11 ? arguments[11] : void 0,
-         bV = arguments.length > 12 ? arguments[12] : void 0;
-       return await new Promise(((kV, LV) => {
-         QV(VV, XV, PV, (VV => {
-           "undefined" !== typeof VV ? kV(VV) : LV(new Error("Data is undefined"))
-         }), tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV)
-       }))
+ 
+     function rU(UU, oU, yU) {
+       const qU = FU(UU, oU);
+       let RU;
+       return RU = -yU < qU && qU < yU ? oU : sU(UU, oU = UU + qU, yU), RU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1005-L1092` → after: `L124-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L124-L126) · [Before (L1005-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L1005-L1092)

```diff
-     async function hV(VV, XV, PV) {
-       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         IV = arguments.length > 6 ? arguments[6] : void 0,
-         SV = arguments.length > 7 ? arguments[7] : void 0,
-         gV = arguments.length > 8 ? arguments[8] : void 0,
-         jV = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         ZV = arguments.length > 10 ? arguments[10] : void 0;
-       const cV = VV.engine,
-         bV = VV.textureManager,
-         {
-           height: kV,
-           width: TV,
-           finalWidth: wV,
-           finalHeight: eV
- ... (72 more removed lines; see GitHub link above)
+ 
+     function aU(UU, oU, yU) {
+       return (UU - oU) / (yU - oU)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1096-L1108` → after: `L130-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L130-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L130-L211) · [Before (L1096-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L1096-L1108)

```diff
-       let tV = 0,
-         pV = 0,
-         fV = 0,
-         IV = 0;
-       if ("object" === typeof PV) {
-         const SV = PV.precision ? Math.abs(PV.precision) : 1;
-         PV.width && PV.height ? (tV = PV.height * SV, pV = PV.width * SV) : PV.width && !PV.height ? (pV = PV.width * SV, tV = Math.round(pV / VV.getAspectRatio(XV))) : PV.height && !PV.width ? (tV = PV.height * SV, pV = Math.round(tV * VV.getAspectRatio(XV))) : (pV = Math.round( … [truncated]
-       } else isNaN(PV) || (tV = PV, pV = PV, fV = PV, IV = PV);
-       return pV && (pV = Math.floor(pV)), tV && (tV = Math.floor(tV)), fV && (fV = Math.floor(fV)), IV && (IV = Math.floor(IV)), {
-         height: 0 | tV,
-         width: 0 | pV,
-         finalWidth: 0 | fV,
-         finalHeight: 0 | IV
+       return (yU - oU) * UU + oU
+     }
+ 
+     function JU(UU, oU) {
+       const yU = UU % oU;
+       return 0 === yU ? oU : JU(oU, yU)
+     }
+     yU.r(oU), yU.d(oU, {
+       Clamp: () => hU,
+       DeltaAngle: () => FU,
+       Denormalize: () => KU,
+       ExtractAsInt: () => qU,
+       Hermite: () => nU,
+       Hermite1stDerivative: () => TU,
+       HighestCommonFactor: () => JU,
+       ILog2: () => mU,
+ ... (66 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1111-L1119` → after: `L214-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L214-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L214-L224) · [Before (L1111-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L1111-L1119)

```diff
-     const GV = {
-       CreateScreenshot: vV,
-       CreateScreenshotAsync: DV,
-       CreateScreenshotWithResizeAsync: BV,
-       CreateScreenshotUsingRenderTarget: QV,
-       CreateScreenshotUsingRenderTargetAsync: oV,
-       CreateScreenshotForFrameGraphAsync: hV
-     };
-     let JV = !1;
+   },
+   40021: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => DU,
+       e: () => RU
+     });
+     const qU = {};
+ 
+     function RU(UU, oU) {
+       qU[UU] = oU
+     }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1121-L1124` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/285.js#L226-L227) · [Before (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/285.js#L1121-L1124)

```diff
-     function NV() {
-       if (JV) return;
-       JV = !0;
-       kV.i.CreateScreenshot = vV, kV.i.CreateScreenshotAsync = DV, kV.i.CreateScreenshotUsingRenderTarget = QV, kV.i.CreateScreenshotUsingRenderTargetAsync = oV
+     function DU(UU) {
+       return qU[UU]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L2)

```diff
- export const ids = [286];
+ export const ids = [286, 293];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L5-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L5-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L5-L1635) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L4)

```diff
-   40643: (VV, XV, PV) => {
+   41221: UU => {
+     UU.exports = function(UU) {
+       return null != UU && null != UU.constructor && "function" === typeof UU.constructor.isBuffer && UU.constructor.isBuffer(UU)
+     }
+   },
+   41204: (UU, oU, yU) => {
+     var qU = yU(41211),
+       RU = yU(41217),
+       DU = yU(41221);
+     yU.g.__TYPEDARRAY_POOL || (yU.g.__TYPEDARRAY_POOL = {
+       UINT8: RU([32, 0]),
+       UINT16: RU([32, 0]),
+       UINT32: RU([32, 0]),
+       INT8: RU([32, 0]),
+       INT16: RU([32, 0]),
+       INT32: RU([32, 0]),
+ ... (1615 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L8` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L1639) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L8)

```diff
-     var tV = PV(40651);
+     var qU = yU(40662);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L12` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L1643) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L12)

```diff
-         for (let PV = 0; PV < 6; PV++) XV.push(new tV.d(0, 0, 0, 0));
+         for (let yU = 0; yU < 6; yU++) oU.push(new qU.b(0, 0, 0, 0));
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L49` → after: `L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L1680) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L49)

```diff
-   40651: (VV, XV, PV) => {
+   40662: (UU, oU, yU) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L51` → after: `L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L1682) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L51)

```diff
-       d: () => pV
+       b: () => RU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L53` → after: `L1684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L1684) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L53)

```diff
-     var tV = PV(39969);
+     var qU = yU(39975);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L56` → after: `L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L1687) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L56)

```diff
-         this.normal = new tV.o(VV, XV, PV), this.d = pV
+         this.normal = new qU.q(UU, oU, yU), this.d = RU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L58` → after: `L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L1689) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L58)

```diff
-       lfV() {
+       LVU() {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L105` → after: `L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L1736) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L105)

```diff
-         return kV = 0 !== bV ? 1 / bV : 0, this.normal.x = jV * kV, this.normal.y = ZV * kV, this.normal.z = cV * kV, this.d = -(this.normal.x * VV.x + this.normal.y * VV.y + this.normal.z * VV.z), this
+         return PU = 0 !== hU ? 1 / hU : 0, this.normal.x = ZU * PU, this.normal.y = nU * PU, this.normal.z = TU * PU, this.d = -(this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z), this
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L108` → after: `L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L1739) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L108)

```diff
-         return tV.o.Dot(this.normal, VV) <= XV
+         return qU.q.Dot(this.normal, UU) <= oU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L111` → after: `L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L1742) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L111)

```diff
-         return tV.o.Dot(VV, this.normal) + this.d
+         return qU.q.Dot(UU, this.normal) + this.d
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L125` → after: `L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L1756) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L125)

```diff
-         return PV.normal.oB(XV), PV.normal.normalize(), PV.d = -VV.dot(PV.normal), PV
+         return yU.normal.Av(oU), yU.normal.normalize(), yU.d = -UU.dot(yU.normal), yU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L129` → after: `L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L1760) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L129)

```diff
-         return tV.o.Dot(PV, XV) + pV
+         return qU.q.Dot(yU, oU) + RU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L132` → after: `L1763-L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1763-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L1763-L1776) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L132)

```diff
-     pV._TmpMatrix = tV.b.Identity()
+     RU._TmpMatrix = qU.e.Identity()
+   },
+   39972: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       Matrix: () => qU.e,
+       Quaternion: () => qU.h,
+       RegisterMathVector: () => qU.i,
+       TmpVectors: () => qU.l,
+       Vector2: () => qU.p,
+       cp: () => qU.q,
+       Vector4: () => qU.u
+     });
+     var qU = yU(39975);
+     (0, qU.i)()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L134` → after: `L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L1778) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L134)

```diff
-   41663: (VV, XV, PV) => {
+   41034: (UU, oU, yU) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L136` → after: `L1780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L1780) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L136)

```diff
-       d: () => fV
+       b: () => qU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L143-L173` → after: `L1783-L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1783-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L1783-L1793) · [Before (L143-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L143-L173)

```diff
-       static DeepCopy(VV, XV, PV, fV) {
-         let IV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const SV = function(VV) {
-           const XV = [];
-           do {
-             const PV = Object.getOwnPropertyNames(VV);
-             for (const VV of PV) - 1 === XV.indexOf(VV) && XV.push(VV)
-           } while (VV = Object.getPrototypeOf(VV));
-           return XV
-         }(VV);
-         for (const jV of SV) {
-           if ("_" === jV[0] && (!fV || -1 === fV.indexOf(jV))) continue;
-           if (jV.endsWith("Observable")) continue;
-           if (PV && -1 !== PV.indexOf(jV)) continue;
-           const SV = VV[jV],
-             ZV = typeof SV;
- ... (15 more removed lines; see GitHub link above)
+       constructor(UU, oU, yU, qU) {
+         this.x = UU, this.y = oU, this.width = yU, this.height = qU
+       }
+       toGlobal(UU, oU) {
+         return new qU(this.x * UU, this.y * oU, this.width * UU, this.height * oU)
+       }
+       toGlobalToRef(UU, oU, yU) {
+         return yU.x = this.x * UU, yU.y = this.y * oU, yU.width = this.width * UU, yU.height = this.height * oU, this
+       }
+       clone() {
+         return new qU(this.x, this.y, this.width, this.height)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L177` → after: `L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L1797) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L177)

```diff
-   40790: (VV, XV, PV) => {
+   40832: (UU, oU, yU) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L181` → after: `L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L1801) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L181)

```diff
-         return ("x" === VV ? XV : 3 & XV | 8).toString(16)
+         return ("x" === UU ? oU : 3 & oU | 8).toString(16)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L185` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/286.js#L1805) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/286.js#L185)

```diff
-       b: () => tV
+       c: () => qU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L2)

```diff
- export const ids = [286, 287];
+ export const ids = [287, 293, 297];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L4-L11` → after: `L4-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L98) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L11)

```diff
-   65858: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       RegisterShaderMaterial: () => tV.c,
-       ShaderMaterial: () => tV.m,
-       ShaderMaterialCreateFromSnippetAsync: () => tV.d,
-       ShaderMaterialParse: () => tV.i,
-       ShaderMaterialParseFromFileAsync: () => tV.g,
-       ShaderMaterialParseFromSnippetAsync: () => tV.h
+   43621: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU,
+       d: () => kU
+     });
+     var qU = yU(41680),
+       RU = yU(43411),
+       DU = yU(43587),
+       VU = {};
+     class kU {
+       constructor(UU) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = UU, this.checkInputs = () => {}
+       }
+       add(UU) {
+         const oU = UU.getSimpleName();
+         this.attached[oU] ? qU.d.Warn("camera input of type " + oU + " already exists on camera") : (this.attached[oU] = UU, UU.camera = this.camera, UU.checkInputs && (this.checkInputs = this._addCheckInputs(UU.checkInputs.bind(UU))), this.attachedToElement && UU.attachControl(t … [truncated]
+ ... (79 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L13-L14` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L100-L101) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L13-L14)

```diff
-     var tV = PV(43787);
-     (0, tV.c)()
+     var qU = yU(43625);
+     (0, qU.g)()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L16` → after: `L103-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L103-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L103-L205) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L16)

```diff
-   40643: (VV, XV, PV) => {
+   43625: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => nU,
+       g: () => hU
+     });
+     var qU = yU(43384),
+       RU = yU(43388),
+       DU = yU(39975),
+       VU = yU(40088),
+       kU = yU(43633),
+       MU = yU(43595),
+       ZU = yU(40021);
+     let nU = (() => {
+         var UU;
+         let oU, yU, MU = kU.c,
+           ZU = [],
+ ... (87 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L20` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L209) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L20)

```diff
-     var tV = PV(40651);
+     var qU = yU(40662);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L24` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L213) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L24)

```diff
-         for (let PV = 0; PV < 6; PV++) XV.push(new tV.d(0, 0, 0, 0));
+         for (let yU = 0; yU < 6; yU++) oU.push(new qU.b(0, 0, 0, 0));
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L61` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L250) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L61)

```diff
-   40651: (VV, XV, PV) => {
+   40662: (UU, oU, yU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L63` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L252) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L63)

```diff
-       d: () => pV
+       b: () => RU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L65` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L254) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L65)

```diff
-     var tV = PV(39969);
+     var qU = yU(39975);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L68` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L257) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L68)

```diff
-         this.normal = new tV.o(VV, XV, PV), this.d = pV
+         this.normal = new qU.q(UU, oU, yU), this.d = RU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L70` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L259) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L70)

```diff
-       lfV() {
+       LVU() {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L117` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L306) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L117)

```diff
-         return kV = 0 !== bV ? 1 / bV : 0, this.normal.x = jV * kV, this.normal.y = ZV * kV, this.normal.z = cV * kV, this.d = -(this.normal.x * VV.x + this.normal.y * VV.y + this.normal.z * VV.z), this
+         return PU = 0 !== hU ? 1 / hU : 0, this.normal.x = ZU * PU, this.normal.y = nU * PU, this.normal.z = TU * PU, this.d = -(this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z), this
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L120` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L309) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L120)

```diff
-         return tV.o.Dot(this.normal, VV) <= XV
+         return qU.q.Dot(this.normal, UU) <= oU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L123` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L312) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L123)

```diff
-         return tV.o.Dot(VV, this.normal) + this.d
+         return qU.q.Dot(UU, this.normal) + this.d
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L137` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L326) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L137)

```diff
-         return PV.normal.oB(XV), PV.normal.normalize(), PV.d = -VV.dot(PV.normal), PV
+         return yU.normal.Av(oU), yU.normal.normalize(), yU.d = -UU.dot(yU.normal), yU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L141` → after: `L330-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L330-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L330-L363) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L141)

```diff
-         return tV.o.Dot(PV, XV) + pV
+         return qU.q.Dot(yU, oU) + RU
+       }
+     }
+     RU._TmpMatrix = qU.e.Identity()
+   },
+   39972: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       Matrix: () => qU.e,
+       Quaternion: () => qU.h,
+       RegisterMathVector: () => qU.i,
+       TmpVectors: () => qU.l,
+       Vector2: () => qU.p,
+       cp: () => qU.q,
+       Vector4: () => qU.u
+     });
+     var qU = yU(39975);
+ ... (18 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L146` → after: `L367-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L367-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L367-L446) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L146)

```diff
-   41663: (VV, XV, PV) => {
+   43776: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => ZU
+     });
+     var qU = yU(39975),
+       RU = yU(40088),
+       DU = yU(43778),
+       VU = yU(43790),
+       kU = yU(43807);
+ 
+     function MU(UU) {
+       let oU = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
+       const yU = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
+         DU = [],
+         MU = UU.width || UU.size || 1,
+         ZU = UU.height || UU.size || 1,
+ ... (64 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L150` → after: `L450-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L450-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L450-L712) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L150)

```diff
-     var tV = PV(41666);
+     var qU = yU(39975),
+       RU = yU(43778),
+       DU = yU(43790),
+       VU = yU(43837),
+       kU = yU(43520),
+       MU = yU(41680);
+ 
+     function ZU(UU) {
+       const oU = [],
+         yU = [],
+         qU = UU.lines,
+         RU = UU.colors,
+         VU = [];
+       let kU = 0;
+       for (let DU = 0; DU < qU.length; DU++) {
+         const UU = qU[DU];
+ ... (247 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L189` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L751) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L189)

```diff
-   40790: (VV, XV, PV) => {
+   40832: (UU, oU, yU) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L193` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L755) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L193)

```diff
-         return ("x" === VV ? XV : 3 & XV | 8).toString(16)
+         return ("x" === UU ? oU : 3 & oU | 8).toString(16)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L197` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L759) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L197)

```diff
-       b: () => tV
+       c: () => qU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L200` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L762) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L200)

```diff
-   41666: (VV, XV, PV) => {
+   41680: (UU, oU, yU) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L223` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L785) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L223)

```diff
-         const XV = VV => VV < 10 ? "0" + VV : "" + VV,
+         const oU = UU => UU < 10 ? "0" + UU : "" + UU,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L238` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/287.js#L800) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/287.js#L238)

```diff
-         const gV = `<div style='color:${IV.color}'>${fV}</div><br>`;
+         const MU = `<div style='color:${VU.color}'>${DU}</div><br>`;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (405 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L2)

```diff
- export const ids = [288];
+ export const ids = [288, 293];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L4)

```diff
-   41450: (VV, XV, PV) => {
+   56276: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8-L9` → after: `L8-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L8-L45) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L8-L9)

```diff
-     var tV = PV(41454);
-     const pV = [0, 0, 0];
+     var qU = yU(56214),
+       RU = yU(43375);
+     let DU = !1;
+ 
+     function VU() {
+       DU || (DU = !0, RU.c.prototype._sphericalPolynomialTargetSize = 0, RU.c.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(RU.c.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = qU.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+               this._texture._sphericalPolynomial = UU, this._texture._sphericalPolynomialComputed = !0
+             }))), null
+           }
+           return null
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L11-L13` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L47-L50) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L11-L13)

```diff
-       constructor(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pV;
-         this.pool = VV, this.origin = XV, this.count = 0, this.free = []
+       static GetPlanes(UU) {
+         const oU = [];
+         for (let yU = 0; yU < 6; yU++) oU.push(new qU.b(0, 0, 0, 0));
+         return RU.GetPlanesToRef(UU, oU), oU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15-L18` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L52-L54) · [Before (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15-L18)

```diff
-       take() {
-         var VV;
-         const XV = null !== (VV = this.free.pop()) && void 0 !== VV ? VV : this.count++;
-         return XV >= this.pool.yc && this.pool.grow(Math.max(2 * this.pool.yc, XV + 1)), this.hide(XV), XV
+       static GetNearPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] + yU[2], oU.normal.y = yU[7] + yU[6], oU.normal.z = yU[11] + yU[10], oU.d = yU[15] + yU[14], oU.normalize()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L20-L21` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L56-L58) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L20-L21)

```diff
-       release(VV) {
-         this.hide(VV), this.free.push(VV)
+       static GetFarPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] - yU[2], oU.normal.y = yU[7] - yU[6], oU.normal.z = yU[11] - yU[10], oU.d = yU[15] - yU[14], oU.normalize()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L23-L29` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L60-L62) · [Before (L23-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L23-L29)

```diff
-       write(VV, XV, PV, pV) {
-         const {
-           records: fV
-         } = this.pool, {
-           origin: IV
-         } = this, SV = VV * tV.e;
-         fV[SV] = XV - IV[0], fV[SV + 1] = PV - IV[1], fV[SV + 2] = pV - IV[2], fV[SV + tV.i] = 0, this.pool.markDirty(VV)
+       static GetLeftPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] + yU[0], oU.normal.y = yU[7] + yU[4], oU.normal.z = yU[11] + yU[8], oU.d = yU[15] + yU[12], oU.normalize()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L31-L32` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L64-L66) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L31-L32)

```diff
-       hide(VV) {
-         this.pool.records[VV * tV.e + tV.i] = 1, this.pool.markDirty(VV)
+       static GetRightPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] - yU[0], oU.normal.y = yU[7] - yU[4], oU.normal.z = yU[11] - yU[8], oU.d = yU[15] - yU[12], oU.normalize()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L34-L35` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L68-L70) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L34-L35)

```diff
-       commit() {
-         this.pool.commit(this.count)
+       static GetTopPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] - yU[1], oU.normal.y = yU[7] - yU[5], oU.normal.z = yU[11] - yU[9], oU.d = yU[15] - yU[13], oU.normalize()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L37-L38` → after: `L72-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L72-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L72-L82) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L37-L38)

```diff
-       dispose() {
-         this.pool.dispose()
+       static GetBottomPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] + yU[1], oU.normal.y = yU[7] + yU[5], oU.normal.z = yU[11] + yU[9], oU.d = yU[15] + yU[13], oU.normalize()
+       }
+       static GetPlanesToRef(UU, oU) {
+         RU.GetNearPlaneToRef(UU, oU[0]), RU.GetFarPlaneToRef(UU, oU[1]), RU.GetLeftPlaneToRef(UU, oU[2]), RU.GetRightPlaneToRef(UU, oU[3]), RU.GetTopPlaneToRef(UU, oU[4]), RU.GetBottomPlaneToRef(UU, oU[5])
+       }
+       static IsPointInFrustum(UU, oU) {
+         for (let yU = 0; yU < 6; yU++)
+           if (oU[yU].dotCoordinate(UU) < 0) return !1;
+         return !0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L42-L43` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L92-L93) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L42-L43)

```diff
-       constructor(VV, XV, PV) {
-         this.api = VV, this.model = XV, this.initialCapacity = PV, this.kinds = new Map, this.origin = [0, 0, 0]
+       constructor(UU, oU, yU, RU) {
+         this.normal = new qU.q(UU, oU, yU), this.d = RU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L45-L54` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L95-L96) · [Before (L45-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L45-L54)

```diff
-       kindOf(VV) {
-         let XV = this.kinds.get(VV);
-         if (void 0 === XV) {
-           const PV = this.api.createInstancePool({
-             ...this.model,
-             item: VV
-           }, this.initialCapacity);
-           null === PV || void 0 === PV || PV.setOrigin(this.origin[0], this.origin[1], this.origin[2]), XV = PV && new fV(PV, this.origin), this.kinds.set(VV, XV)
-         }
-         return XV
+       LVU() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L56-L63` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L98-L99) · [Before (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L56-L63)

```diff
-       follow(VV) {
-         const {
-           origin: XV
-         } = this;
-         if (Math.abs(VV[0] - XV[0]) <= 512 && Math.abs(VV[1] - XV[1]) <= 512 && Math.abs(VV[2] - XV[2]) <= 512) return !1;
-         XV[0] = Math.floor(VV[0]), XV[1] = Math.floor(VV[1]), XV[2] = Math.floor(VV[2]);
-         for (const PV of this.kinds.values()) null === PV || void 0 === PV || PV.pool.setOrigin(XV[0], XV[1], XV[2]);
-         return !0
+       clone() {
+         return new RU(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L65-L66` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L101-L102) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L65-L66)

```diff
-       commit() {
-         for (const VV of this.kinds.values()) null === VV || void 0 === VV || VV.commit()
+       getClassName() {
+         return "Plane"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L68-L70` → after: `L104-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L104-L106) · [Before (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L68-L70)

```diff
-       dispose() {
-         for (const VV of this.kinds.values()) null === VV || void 0 === VV || VV.dispose();
-         this.kinds.clear()
+       getHashCode() {
+         let UU = this.normal.getHashCode();
+         return UU = 397 * UU ^ this.d, UU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L72` → after: `L108-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L108-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L108-L182) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L72)

```diff
-     }
+       normalize() {
+         const UU = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+         let oU = 0;
+         return 0 !== UU && (oU = 1 / UU), this.normal.x *= oU, this.normal.y *= oU, this.normal.z *= oU, this.d *= oU, this
+       }
+       transform(UU) {
+         const oU = RU._TmpMatrix;
+         UU.invertToRef(oU);
+         const yU = oU.m,
+           qU = this.normal.x,
+           DU = this.normal.y,
+           VU = this.normal.z,
+           kU = this.d,
+           MU = qU * yU[0] + DU * yU[1] + VU * yU[2] + kU * yU[3],
+           ZU = qU * yU[4] + DU * yU[5] + VU * yU[6] + kU * yU[7],
+           nU = qU * yU[8] + DU * yU[9] + VU * yU[10] + kU * yU[11],
+ ... (59 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L74` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L184) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L74)

```diff
-   41461: (VV, XV, PV) => {
+   41034: (UU, oU, yU) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L76-L78` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L186) · [Before (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L76-L78)

```diff
-       c: () => IV,
-       g: () => SV,
-       h: () => gV
+       b: () => qU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L80-L85` → after: `L188-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L188-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L188-L200) · [Before (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L80-L85)

```diff
-     const tV = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       pV = [0, 1, 2, 0, 2, 3],
-       fV = [4, 5];
- 
-     function IV(VV, XV, PV, tV, pV) {
-       for (let IV = 0; IV < 6; IV++) fV.includes(IV) === pV && jV(VV, XV, PV, tV, IV)
+     class qU {
+       constructor(UU, oU, yU, qU) {
+         this.x = UU, this.y = oU, this.width = yU, this.height = qU
+       }
+       toGlobal(UU, oU) {
+         return new qU(this.x * UU, this.y * oU, this.width * UU, this.height * oU)
+       }
+       toGlobalToRef(UU, oU, yU) {
+         return yU.x = this.x * UU, yU.y = this.y * oU, yU.width = this.width * UU, yU.height = this.height * oU, this
+       }
+       clone() {
+         return new qU(this.x, this.y, this.width, this.height)
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L87-L89` → after: `L202-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L202-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L202-L215) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L87-L89)

```diff
- 
-     function SV(VV, XV, PV, tV) {
-       for (let pV = 0; pV < 6; pV++) jV(VV, XV, PV, tV, pV)
+   },
+   56214: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => ZU
+     });
+     var qU = yU(39975),
+       RU = yU(40012),
+       DU = yU(43371),
+       VU = yU(39979),
+       kU = yU(40088);
+     class MU {
+       constructor(UU, oU, yU, qU) {
+         this.name = UU, this.worldAxisForNormal = oU, this.worldAxisForFileX = yU, this.worldAxisForFileY = qU
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L91-L105` → after: `L217-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L217-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L217-L282) · [Before (L91-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L91-L105)

```diff
- 
-     function gV(VV, XV, PV, fV, IV) {
-       for (let SV = 0; SV < 6; SV++)
-         for (const gV of [0, 1]) {
-           const [jV, ZV, cV] = [gV + 2, gV + 1, (gV + 3) % 4], bV = VV.length / 3;
-           for (const [XV, pV] of [
-               [gV, ZV],
-               [jV, ZV],
-               [jV, cV],
-               [gV, cV]
-             ])
-             for (let gV = 0; gV < 3; gV++) {
-               const jV = tV[3 * (4 * SV + XV) + gV],
-                 ZV = tV[3 * (4 * SV + pV) + gV];
-               VV.push((jV + (ZV - jV) * IV) * fV / 2 + PV[gV])
+     class ZU {
+       static _NearestPow2Floor(UU) {
+         return UU <= 1 ? 1 : 1 << Math.floor(Math.log2(UU))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(UU) {
+         if (!UU.isCube) return null;
+         UU.iW()?.Ep().flushFramebuffer();
+         const oU = UU.getSize().width,
+           yU = UU._sphericalPolynomialTargetSize,
+           qU = yU > 0 ? this._NearestPow2Floor(yU) : 0,
+           RU = !UU.noMipmap && !0 === UU._texture?.generateMipMaps,
+           DU = qU > 0 && qU < oU && RU,
+           VU = DU ? Math.max(0, Math.round(Math.log2(oU / qU))) : 0,
+           kU = DU ? Math.max(1, Math.floor(oU / Math.pow(2, VU))) : oU,
+           MU = UU.readPixels(0, VU, void 0, !1),
+           ZU = UU.readPixels(1, VU, void 0, !1);
+ ... (50 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L107` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L284) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L107)

```diff
-           for (const VV of pV) XV.push(bV + VV)
+           }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L110-L116` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L344) · [Before (L110-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L110-L116)

```diff
- 
-     function jV(VV, XV, PV, fV, IV) {
-       let [SV, gV, jV] = PV, [ZV, cV, bV] = fV;
-       const kV = VV.length / 3;
-       for (let pV = 4 * IV; pV < 4 * IV + 4; pV++) VV.push(tV[3 * pV] * ZV / 2 + SV, tV[3 * pV + 1] * cV / 2 + gV, tV[3 * pV + 2] * bV / 2 + jV);
-       for (const tV of pV) XV.push(kV + tV)
-     }
+     ZU._FileFaces = [new MU("right", new qU.q(1, 0, 0), new qU.q(0, 0, -1), new qU.q(0, -1, 0)), new MU("left", new qU.q(-1, 0, 0), new qU.q(0, 0, 1), new qU.q(0, -1, 0)), new MU("up", new qU.q(0, 1, 0), new qU.q(1, 0, 0), new qU.q(0, 0, 1)), new MU("down", new qU.q(0, -1, 0), ne … [truncated]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L118-L120` → after: `L346-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L346-L349) · [Before (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L118-L120)

```diff
-   41416: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       default: () => Rn
+   56075: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => qU.h,
+       f: () => qU.q
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L122-L582` → after: `L351-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L351-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L351-L354) · [Before (L122-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L122-L582)

```diff
-     var tV = PV(70);
-     const pV = [{
-         nameKey: "tierBurner",
-         cost: [],
-         islandRadius: 11.5,
-         machineAllowance: 16,
-         beltAllowance: 64,
-         newDeposits: [],
-         unlocks: [],
-         reward: null
-       }, {
-         nameKey: "tierCurrent",
-         cost: [{
-           item: "Iron Bar",
-           amount: 40
-         }, {
- ... (445 more removed lines; see GitHub link above)
+     var qU = yU(43432);
+     (0, qU.x)()
+   },
+   40832: (UU, oU, yU) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L584` → after: `L356-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L356-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L356-L359) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L584)

```diff
-       return IV
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
+         const oU = 16 * Math.random() | 0;
+         return ("x" === UU ? oU : 3 & oU | 8).toString(16)
+       }))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L586-L588` → after: `L361-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L361-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L361-L407) · [Before (L586-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L586-L588)

```diff
- 
-     function gV(VV) {
-       IV = VV
+     yU.d(oU, {
+       c: () => qU
+     })
+   },
+   56249: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => DU
+     });
+     var qU = yU(56240),
+       RU = yU(56252);
+     class DU {
+       static ExpandRGBDTexture(UU) {
+         const oU = UU._texture;
+         if (!oU || !UU.isRGBD) return;
+         const RU = oU.Ep(),
+           DU = RU.getCaps(),
+ ... (31 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L590-L599` → after: `L409-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L409-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L409-L452) · [Before (L590-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L590-L599)

```diff
-     const jV = {
-       11: "uraniumLine",
-       12: "centrifuge",
-       13: "reactorOnline",
-       14: "cryoCoolant",
-       15: "moreLasers"
-     };
- 
-     function ZV() {
-       return IV ? pV.length : fV
+   },
+   66761: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       AsyncLoop: () => qU.e,
+       RegisterTools: () => qU.i,
+       Tools: () => qU.m,
+       className: () => qU.p
+     });
+     var qU = yU(43483);
+     (0, qU.i)()
+   },
+   56294: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => RU
+     });
+     class qU {
+ ... (28 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L601-L604` → after: `L454-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L454-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L454-L480) · [Before (L601-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L601-L604)

```diff
- 
-     function cV(VV) {
-       var XV, PV;
-       return null !== (XV = null === (PV = pV[VV - 1]) || void 0 === PV ? void 0 : PV.reactorTier) && void 0 !== XV ? XV : 0
+     class RU extends qU {
+       constructor(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RU.DefaultOptions;
+         super([]), this._maxWorkers = UU, this._createWorkerAsync = oU, this._options = yU
+       }
+       push(UU) {
+         if (!this._executeOnIdleWorker(UU))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const oU = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(oU), this._execute(oU, UU)
+           } else this._pendingActions.push(UU)
+       }
+       _execute(UU, oU) {
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L606-L609` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L482-L483) · [Before (L606-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L606-L609)

```diff
- 
-     function bV(VV, XV) {
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cV(VV) > 0;
-       return PV && !IV ? "hidden" : VV <= XV ? "open" : PV ? XV < 5 ? "hidden" : XV < fV ? "teaser" : "locked" : "locked"
+     RU.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L611-L621` → after: `L485-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L485-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L485-L669) · [Before (L611-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L611-L621)

```diff
- 
-     function kV(VV, XV) {
-       let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const {
-         kind: tV,
-         n: pV
-       } = wV(VV);
-       return {
-         key: XV[tV],
-         params: {
-           [tV]: PV ? String(pV) : pV
+   },
+   66783: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       AbstractThreeMfSerializer: () => Ek,
+       BVHExporter: () => GV,
+       ContentTypeFileName: () => Ck,
+       DefaultXmlSerializerFormatOptions: () => jV,
+       DefaultXmlSerializerNumberOptions: () => BV,
+       EXT_lights_area: () => KR,
+       EXT_mesh_gpu_instancing: () => Lq,
+       EXT_texture_avif: () => VV,
+       EXT_texture_webp: () => yV,
+       GLTF2Export: () => vq,
+       GLTFData: () => ZU,
+       GetXmlFieldMeta: () => vV,
+       GetXmlName: () => tV,
+ ... (169 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L625-L632` → after: `L682-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L682-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L682-L699) · [Before (L625-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L625-L632)

```diff
-     const LV = {
-       tier: "coreTierName",
-       stage: "coreStageName",
-       atomic: "coreAtomicName"
-     };
- 
-     function TV(VV, XV) {
-       return cV(VV) > 0 && XV < fV
+     var kU = 0,
+       MU = yU(56075);
+     class ZU {
+       constructor() {
+         this.files = {}
+       }
+       get glTFFiles() {
+         return this.files
+       }
+       downloadFiles() {
+         for (const UU in this.files) {
+           const oU = this.files[UU],
+             yU = new Blob([oU], {
+               type: (0, MU.b)(UU)
+             });
+           RU.Tools.Download(yU, UU)
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L634-L640` → after: `L701-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L701-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L701-L715) · [Before (L634-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L634-L640)

```diff
- 
-     function wV(VV) {
-       const XV = cV(VV);
-       if (XV > 0) return {
-         kind: "atomic",
-         n: XV,
-         short: `A${XV}`
+     var nU = yU(44525),
+       TU = yU(44469),
+       hU = yU(56068),
+       PU = yU(44479),
+       pU = yU(43215),
+       mU = yU(39996),
+       CU = yU(40080),
+       wU = yU(40012);
+     const KU = wU.HighestCommonFactor,
+       FU = {
+         ...wU,
+         TwoPi: 2 * Math.PI,
+         Sign: Math.sign,
+         Log2: Math.log2,
+         HCF: KU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L642-L652` → after: `L717-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L717-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L717-L762) · [Before (L642-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L642-L652)

```diff
-       const PV = function(VV) {
-         return VV >= 6 && VV <= 10 ? VV - 6 + 1 : 0
-       }(VV);
-       return PV > 0 ? {
-         kind: "stage",
-         n: PV,
-         short: `S${PV}`
-       } : {
-         kind: "tier",
-         n: VV,
-         short: String(VV)
+     var eU = yU(56252),
+       lU = yU(44497),
+       sU = yU(56029),
+       rU = yU(56038),
+       aU = yU(56269);
+     (0, aU.RegisterDumpTools)();
+     var OU = yU(43384),
+       JU = yU(43388),
+       GU = yU(41680),
+       YU = yU(43497),
+       QU = yU(43857),
+       AU = yU(56249);
+     let HU = 0;
+     const bU = (UU, oU, yU, qU) => {
+         if (!UU[yU]) {
+           const RU = UU.useDelayedTextureLoading;
+ ... (30 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L655-L846` → after: `L765-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L765-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L765-L788) · [Before (L655-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L655-L846)

```diff
- 
-     function nV(VV) {
-       return pV[Math.max(1, Math.min(VV, pV.length)) - 1]
-     }
- 
-     function eV(VV, XV) {
-       return VV < XV ? function(VV) {
-         var XV;
-         return null !== (XV = pV[VV]) && void 0 !== XV ? XV : null
-       }(VV) : null
-     }
-     const sV = "baf2CoreRequest";
- 
-     function YV(VV) {
-       var XV;
-       return null !== (XV = VV.baf2CoreOpen) && void 0 !== XV ? XV : fV
- ... (176 more removed lines; see GitHub link above)
+     let jU = (() => {
+       var UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU;
+       let nU, TU, hU, PU, pU, mU, CU, wU, KU, FU = IU.c,
+         eU = [],
+         lU = [],
+         sU = [],
+         rU = [],
+         aU = [],
+         GU = [],
+         YU = [],
+         QU = [],
+         AU = [],
+         HU = [],
+         bU = [],
+         xU = [],
+         NU = [],
+ ... (8 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L848-L852` → after: `L790-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L790-L791) · [Before (L848-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L848-L852)

```diff
-       },
-       UX = function(VV, XV) {
-         return {
-           ...YX(VV, XV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
-           nuclear: !0
+         set useEnergyConservation(UU) {
+           (0, OU.c)(this, oU, UU, "f")
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L854-L1095` → after: `L793-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L793-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L793-L994) · [Before (L854-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L854-L1095)

```diff
-       },
-       CX = eX.map((VV => UX(VV, "Biomass", 2))),
-       lX = {
-         "Burner Drill": {
-           kind: "Burner Drill",
-           opMs: 4e3,
-           inputSlot: null,
-           fuelSlot: 0,
-           outputSlots: [1, 2, 3],
-           recipes: []
-         },
-         Crusher: {
-           kind: "Crusher",
-           opMs: 4e3,
-           inputSlot: 0,
-           fuelSlot: 1,
- ... (226 more removed lines; see GitHub link above)
+         get useSmithVisibilityHeightCorrelated() {
+           return (0, OU.b)(this, yU, "f")
+         }
+         set useSmithVisibilityHeightCorrelated(UU) {
+           (0, OU.c)(this, yU, UU, "f")
+         }
+         get useSphericalHarmonics() {
+           return (0, OU.b)(this, qU, "f")
+         }
+         set useSphericalHarmonics(UU) {
+           (0, OU.c)(this, qU, UU, "f")
+         }
+         get useSpecularGlossinessInputEnergyConservation() {
+           return (0, OU.b)(this, RU, "f")
+         }
+         set useSpecularGlossinessInputEnergyConservation(UU) {
+ ... (186 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1115-L1123` → after: `L997-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L997-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L997-L1100) · [Before (L1115-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L1115-L1123)

```diff
-     const DX = (VV, XV, PV, tV) => ({
-         output: VV,
-         outputAmount: XV,
-         tier: PV,
-         inputs: tV.map((VV => {
-           let [XV, PV] = VV;
-           return {
-             item: XV,
-             amount: PV
+     let Uo = (() => {
+       var UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU;
+       let nU, TU, hU, PU, pU, mU, CU, wU, KU, FU, eU, lU, sU, rU, aU = IU.c,
+         GU = [],
+         YU = [],
+         QU = [],
+         AU = [],
+         HU = [],
+         bU = [],
+         xU = [],
+         NU = [],
+         zU = [],
+         vU = [],
+         tU = [],
+         gU = [],
+         LU = [],
+ ... (88 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1125-L1245` → after: `L1102-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1102-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L1102-L1120) · [Before (L1125-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L1125-L1245)

```diff
-         }))
-       }),
-       BX = Object.fromEntries([DX("Conveyor Belt", 4, 1, [
-         ["Iron Bar", 2]
-       ]), DX("Motor", 1, 2, [
-         ["Iron Plate", 2],
-         ["Copper Wire", 6],
-         ["Iron Bar", 1]
-       ]), DX("Splitter", 2, 2, [
-         ["Conveyor Belt", 2],
-         ["Iron Plate", 1]
-       ]), DX("Logic Board", 1, 3, [
-         ["Gold Plate", 1],
-         ["Copper Wire", 6],
-         ["Glass", 1]
-       ]), DX("Machine Hull", 1, 3, [
- ... (105 more removed lines; see GitHub link above)
+           return !0
+         }
+         prepareDefinesBeforeAttributes(oU, yU) {
+           this._isEnabled ? (oU.CLEARCOAT = !0, oU.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, oU.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, oU._areTexturesDirty && yU.texturesEnabled && (this._texture && WU.d.ClearCoatTextureEnabled ?  … [truncated]
+         }
+         bindForSubMesh(UU, oU, yU, qU) {
+           if (!this._isEnabled) return;
+           const RU = qU.materialDefines,
+             DU = this._material.isFrozen,
+             VU = this._material._disableBumpMap,
+             kU = this._material._invertNormalMapX,
+             MU = this._material._invertNormalMapY;
+           if (!UU.useUbo || !DU || !UU.isSync) {
+             (this._texture || this._textureRoughness) && WU.d.ClearCoatTextureEnabled && (UU.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._ … [truncated]
+             const qU = 1 - this._indexOfRefraction,
+               DU = 1 + this._indexOfRefraction,
+ ... (3 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1247-L1339` → after: `L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L1122) · [Before (L1247-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L1247-L1339)

```diff
-           return PV
-         }(PV)), PV.synth) return uX(PV, XV.taught);
-       if (XV.coupled && PV.couplable) return aX(PV, XV.level);
-       const tV = PV.inputSlots && null !== XV.taught ? BX[XV.taught] : void 0;
-       if (!tV) return PV;
-       const pV = `${VV}|${tV.output}`;
-       let fV = QX.get(pV);
-       return fV || (fV = {
-         ...PV,
-         bench: tV
-       }, QX.set(pV, fV)), fV
-     }
-     const hX = ["Diamond", "Moonstone"];
- 
-     function qX(VV) {
-       return new Set(VV.flatMap((VV => VV.bonus ? [VV.output, VV.bonus.item] : [VV.output])).filter((VV => !hX.includes(VV))))
- ... (77 more removed lines; see GitHub link above)
+           oU.texturesEnabled && (this._texture && WU.d.ClearCoatTextureEnabled && UU.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !RU.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && WU.d.ClearCoatTextureEnabled && UU.setTexture("clearCoatRoughnessSampler", … [truncated]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1341-L1578` → after: `L1124-L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1124-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L1124-L1392) · [Before (L1341-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L1341-L1578)

```diff
-       },
-       kP = "Reactor Frame",
-       LP = "Reactor Glass",
-       TP = {
-         edge: [kP],
-         cap: [LP, SP],
-         wall: [LP, SP],
-         inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
-         ctrl: [IP]
-       },
-       wP = {
-         edge: [gP],
-         cap: [gP],
-         wall: [gP],
-         inside: [gP],
-         ctrl: [gP]
- ... (222 more removed lines; see GitHub link above)
+         hasTexture(UU) {
+           return this._texture === UU || (this._textureRoughness === UU || (this._bumpTexture === UU || this._tintTexture === UU))
+         }
+         getActiveTextures(UU) {
+           this._texture && UU.push(this._texture), this._textureRoughness && UU.push(this._textureRoughness), this._bumpTexture && UU.push(this._bumpTexture), this._tintTexture && UU.push(this._tintTexture)
+         }
+         getAnimatables(UU) {
+           this._texture && this._texture.animations && this._texture.animations.length > 0 && UU.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && UU.push(this._textureRoughness), this._bumpTexture  … [truncated]
+         }
+         dispose(UU) {
+           UU && (this._texture?.dispose(), this._textureRoughness?.dispose(), this._bumpTexture?.dispose(), this._tintTexture?.dispose())
+         }
+         getClassName() {
+           return "PBRClearCoatConfiguration"
+         }
+         addFallbacks(UU, oU, yU) {
+ ... (253 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1581-L1592` → after: `L1395-L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1395-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L1395-L1445) · [Before (L1581-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L1581-L1592)

```diff
- 
-     function gt(VV, XV, PV) {
-       const tV = XV => Math.abs(VV[0] - XV[0]) <= 1 && Math.abs(VV[1] - XV[1]) <= 1;
-       return tV(XV) || tV(PV)
-     }
- 
-     function jt(VV, XV) {
-       return function(VV, XV, PV, tV) {
-         return [0, 1, 2, 3].map((pV => {
-           for (let fV = 1; fV <= yP.LASER_D; fV++) {
-             const IV = It(VV, pV, fV);
-             if (gt([IV[0], IV[2]], XV, PV) || !tV(IV)) return !1
+     let yo = (() => {
+       var UU, oU, yU, qU;
+       let RU, DU, VU, kU, MU, ZU, nU, TU = IU.c,
+         hU = [],
+         PU = [],
+         pU = [],
+         mU = [],
+         CU = [],
+         wU = [],
+         KU = [],
+         FU = [],
+         eU = [],
+         lU = [],
+         sU = [],
+         rU = [],
+         aU = [],
+ ... (35 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1884-L1955` → after: `L1605-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1605-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L1605-L1720) · [Before (L1884-L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L1884-L1955)

```diff
-     var bp = PV(1338),
-       kp = PV(1596),
-       Lp = PV(2288),
-       Tp = PV(2271),
-       wp = PV(1675),
-       np = PV(39687),
-       ep = PV(32),
-       sp = PV(39682),
-       Yp = PV(41418);
-     const Up = "baf2QuestView",
-       Cp = "baf2PlayerY",
-       lp = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
-     class Ep {
-       constructor() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
-         this.requestBook = VV, this.view = {
- ... (56 more removed lines; see GitHub link above)
+     let Ro = (() => {
+       var UU, oU, yU, qU;
+       let RU, DU, VU, kU, MU, ZU = IU.c,
+         nU = [],
+         TU = [],
+         hU = [],
+         PU = [],
+         pU = [],
+         mU = [],
+         CU = [],
+         wU = [],
+         KU = [],
+         FU = [];
+       return UU = class extends ZU {
+         get isEnabled() {
+           return (0, OU.b)(this, oU, "f")
+ ... (100 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1957-L2070` → after: `L1722-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1722-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L1722-L1785) · [Before (L1957-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L1957-L2070)

```diff
-           sideCameUpAt: CV ? Date.now() : this.view.sideCameUpAt,
-           tier: VV.baf2QuestTier,
-           core: VV.baf2QuestCore,
-           chapters: this.view.chapters,
-           also: null !== (SV = VV.baf2QuestAlso) && void 0 !== SV ? SV : [],
-           depth: null !== (gV = VV.baf2QuestDepth) && void 0 !== gV ? gV : null,
-           tutorial: null !== (jV = this.pickedTutorial) && void 0 !== jV ? jV : this.serverTutorial,
-           tutorialKnown: !0
-         }, this.mZ(), TV && this.scheduleClear(), lV && this.requestBook()
-       }
-       setTutorial(VV) {
-         return this.endPick(), this.pickedTutorial = VV, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
-           this.pickTimer = null, this.pickedTutorial = null, this.view = {
-             ...this.view,
-             tutorial: this.serverTutorial
-           }, this.mZ()
- ... (98 more removed lines; see GitHub link above)
+           metadata: oU
+         }, nU, TU), (0, OU.g)(UU, null, kU, {
+           kind: "accessor",
+           name: "texture",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "texture" in UU,
+             get: UU => UU.texture,
+             set: (UU, oU) => {
+               UU.texture = oU
+             }
+           },
+           metadata: oU
+         }, CU, wU), (0, OU.g)(UU, null, MU, {
+           kind: "accessor",
+ ... (48 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L2073-L2252` → after: `L1788-L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1788-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L1788-L2054) · [Before (L2073-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L2073-L2252)

```diff
-     const zp = "baf2QuestItems",
-       vp = new Set;
-     let Dp = new Set,
-       Bp = null;
- 
-     function Qp(VV) {
-       const XV = WV(VV.tutorial),
-         PV = XV ? dp(VV, !0) : vp;
-       "inventory" === fp.b.get("openInGameMenuName") ? (Bp = null, (0, sp.x)(PV)) : Bp = PV;
-       const tV = XV ? dp(VV, !1) : vp;
-       (0, np.b)(tV, Dp) || (Dp = tV, ep.j.mZ(zp, Dp))
-     }
- 
-     function op() {
-       return (0, wp.e)(zp, (() => Dp))
-     }
- ... (164 more removed lines; see GitHub link above)
+     let Vo = (() => {
+       var UU, oU, yU, qU, RU, DU, VU, kU;
+       let MU, ZU, nU, TU, hU, PU, pU, mU, CU, wU = IU.c,
+         KU = [],
+         FU = [],
+         eU = [],
+         lU = [],
+         sU = [],
+         rU = [],
+         aU = [],
+         GU = [],
+         YU = [],
+         QU = [],
+         AU = [],
+         HU = [],
+         bU = [],
+ ... (251 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L2269-L2548` → after: `L2057-L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2057-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L2057-L2122) · [Before (L2269-L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L2269-L2548)

```diff
- 
-     function xp(VV, XV) {
-       const PV = Mp(VV);
-       return XV ? PV.filter((VV => XV(VV.item))) : PV
-     }
- 
-     function Hp(VV) {
-       return VV.reduce(((VV, XV) => VV + XV.weight), 0)
-     }
- 
-     function mp(VV, XV) {
-       const PV = xp(VV, XV),
-         tV = Hp(PV);
-       return PV.map((VV => ({
-         find: VV,
-         chance: VV.weight / tV
- ... (264 more removed lines; see GitHub link above)
+     let Mo = (() => {
+       var UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU, hU, PU, pU, mU, CU;
+       let wU, KU, FU, eU, lU, sU, rU, aU, GU, YU, QU, AU, HU, bU, xU, NU, zU, vU, gU, LU, BU, jU, SU, uU, XU, EU, cU, fU, Uo, oo, yo = IU.c,
+         qo = [],
+         Ro = [],
+         Do = [],
+         Vo = [],
+         Mo = [],
+         Zo = [],
+         no = [],
+         To = [],
+         ho = [],
+         Po = [],
+         po = [],
+         mo = [],
+         Co = [],
+ ... (50 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L2550-L2963` → after: `L2124-L2125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2124-L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L2124-L2125) · [Before (L2550-L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L2550-L2963)

```diff
-       }
-     }
- 
-     function rf(VV) {
-       return !yp(VV)
-     }
- 
-     function Wf(VV) {
-       let {
-         seconds: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, bp.F)();
-       return (0, Sf.jsx)(wf, {
-         title: PV("buildAFactory2Game:recipesCuts", {
- ... (398 more removed lines; see GitHub link above)
+         set isRefractionEnabled(UU) {
+           (0, OU.c)(this, oU, UU, "f")
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L2965-L3247` → after: `L2127-L2845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2127-L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L2127-L2845) · [Before (L2965-L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L2965-L3247)

```diff
-         return [...XV.values()]
-       }(Ef(XV, tV).filter(VP)), (VV => Uf(VV.output))).filter((VV => Of(Uf(VV.output), tV, lf(VV.output))));
-       return (0, Sf.jsx)(wf, {
-         title: fV("buildAFactory2Game:recipesEach", {
-           seconds: pV
-         }),
-         count: SV.length,
-         children: SV.map((VV => {
-           const XV = null !== PV && VV.inputs.includes(PV),
-             pV = VV.inputs.length > 3 ? [XV ? PV : VV.inputs[0]] : VV.inputs,
-             SV = Uf(VV.output) > tV ? Uf(VV.output) : null,
-             gV = null === SV && IV.has(VV.output);
-           return (0, Sf.jsxs)("li", {
-             className: gp()("Baf2Recipe", {
-               InUse: XV,
-               Locked: null !== SV,
- ... (267 more removed lines; see GitHub link above)
+         get isTranslucencyEnabled() {
+           return (0, OU.b)(this, yU, "f")
+         }
+         set isTranslucencyEnabled(UU) {
+           (0, OU.c)(this, yU, UU, "f")
+         }
+         get isDispersionEnabled() {
+           return (0, OU.b)(this, qU, "f")
+         }
+         set isDispersionEnabled(UU) {
+           (0, OU.c)(this, qU, UU, "f")
+         }
+         get isScatteringEnabled() {
+           return (0, OU.b)(this, RU, "f")
+         }
+         set isScatteringEnabled(UU) {
+ ... (703 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L3249-L3253` → after: `L2847-L3423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2847-L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L2847-L3423) · [Before (L3249-L3253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L3249-L3253)

```diff
-     var fI = PV(5843),
-       II = PV(1736);
-     class SI {
-       constructor() {
-         this.message = null, this.listeners = new Set
+     class so extends((0, Co.c)(EU.b)) {}
+     let ro = (() => {
+       var UU, oU;
+       let qU, RU = so,
+         VU = [],
+         kU = [];
+       return UU = class extends RU {
+         get realTimeFiltering() {
+           return this._realTimeFiltering
+         }
+         set realTimeFiltering(UU) {
+           this._realTimeFiltering = UU, this.VDU(1)
+         }
+         get realTimeFilteringQuality() {
+           return this._realTimeFilteringQuality
+         }
+ ... (561 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L3255-L3257` → after: `L3425-L3426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R3425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L3425-L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L3425-L3426) · [Before (L3255-L3257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L3255-L3257)

```diff
-       set(VV) {
-         this.message = VV;
-         for (const XV of this.listeners) XV()
+       _createInternalTextures() {
+         this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L3259-L3260` → after: `L3428-L3430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R3428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L3428-L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L3428-L3430) · [Before (L3259-L3260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L3259-L3260)

```diff
-       get() {
-         return this.message
+       _releaseTextures() {
+         if (this._textures)
+           for (let UU = 0; UU < this._textures.length; UU++) this._textures[UU]._texture = null, this._textures[UU].dispose()
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L3262-L3264` → after: `L3432-L3437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R3432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L3432-L3437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L3432-L3437) · [Before (L3262-L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L3262-L3264)

```diff
-       subscribe(VV) {
-         return this.listeners.add(VV), () => {
-           this.listeners.delete(VV)
+       _createTextures(UU) {
+         const oU = this._renderTarget.textures;
+         this._textures = [];
+         for (let yU = 0; yU < oU.length; yU++) {
+           const qU = new QU.f(null, this.iW());
+           UU?.[yU] && (qU.name = UU[yU]), qU._texture = oU[yU], qU._texture && (qU._noMipmap = !qU._texture.useMipMaps, qU._useSRGBBuffer = qU._texture._useSRGBBuffer), this._textures.push(qU)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L3267-L3288` → after: `L3440-L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L3440-L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L3440-L3445) · [Before (L3267-L3288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L3267-L3288)

```diff
-     }
-     class gI extends SI {}
- 
-     function jI(VV, XV) {
-       const PV = () => {
-           const PV = VV.get();
-           if (!PV || !XV) return PV;
-           const [tV, pV, fV] = PV.baf2PowerAt;
-           return tV === XV[0] && pV === XV[1] && fV === XV[2] ? PV : null
-         },
-         [pV, fV] = (0, tV.useState)(PV);
-       return (0, tV.useEffect)((() => (fV(PV()), VV.subscribe((() => {
-         fV(PV())
-       })))), [VV, ...null !== XV && void 0 !== XV ? XV : []]), pV
-     }
- 
- ... (6 more removed lines; see GitHub link above)
+       setInternalTexture(UU, oU) {
+         let yU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         if (this.renderTarget && (0 === oU && (this._texture = UU), this.renderTarget.setTexture(UU, oU, yU), this.textures[oU] || (this.textures[oU] = new QU.f(null, this.iW()), this.textures[oU].name = this._textureNames?.[oU] ?? this.textures[oU].name), this.textures[oU]._text … [truncated]
+           let yU;
+           yU = UU.is2DArray ? 35866 : UU.isCube ? 34067 : UU.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[oU] = yU
+         }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L3290-L3301` → after: `L3447-L4595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R3447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L3447-L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L3447-L4595) · [Before (L3290-L3301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L3290-L3301)

```diff
-     }
- 
-     function cI(VV) {
-       let {
-         stored: XV,
-         cap: PV
-       } = VV;
-       return (0, Sf.jsx)("div", {
-         className: "Baf2PowerBar",
-         children: (0, Sf.jsx)("div", {
-           style: {
-             width: `${Math.min(100,100*XV/Math.max(1,PV))}%`
+       setLayerAndFaceIndex(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
+         this.textures[UU] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[UU] = oU), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[UU] = yU), this.renderTarget.setLayerAndFace … [truncated]
+       }
+       setLayerAndFaceIndices(UU, oU) {
+         this.renderTarget && (this._multiRenderTargetOptions.layerIndex = UU, this._multiRenderTargetOptions.faceIndex = oU, this.renderTarget.setLayerAndFaceIndices(UU, oU))
+       }
+       get samples() {
+         return this._samples
+       }
+       set samples(UU) {
+         this._renderTarget ? this._samples = this._renderTarget.setSamples(UU) : this._samples = UU
+       }
+       resize(UU) {
+         this._processSizeParameter(UU), this._rebuild(!1, void 0, this._textureNames)
+ ... (1133 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L3303-L3733` → after: `L4597-L4598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4597-L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L4597-L4598) · [Before (L3303-L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L3303-L3733)

```diff
-         })
-       })
-     }
- 
-     function bI(VV) {
-       let {
-         figures: XV,
-         labelled: PV = !1
-       } = VV;
-       const {
-         t: tV
-       } = (0, bp.F)(), pV = XV.madePerS - XV.usedPerS, {
-         text: fV,
-         draining: IV
-       } = function(VV, XV) {
-         let {
- ... (415 more removed lines; see GitHub link above)
+           set geometryTangent(UU) {
+             (0, OU.c)(this, Qo, UU, "f")
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L3735-L3955` → after: `L4600-L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4600-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L4600-L5030) · [Before (L3735-L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L3735-L3955)

```diff
-           return {
-             item: OX,
-             emptyKey: "buildAFactory2Game:upgradeEmpty"
-           }
-         }(XV, PV),
-         ZV = IV(tV ? FI[pV - 1] : jV.emptyKey),
-         cV = null !== PV ? function(VV, XV, PV, tV) {
-           if (!SV() || !PV || "Crusher" === VV || XV < 10) return null;
-           const pV = tX(KX);
-           if (tV < 3 && pV > 1 && (2 === tV || XV >= pV)) return {
-             tier: pV,
-             lockedKey: "buildAFactory2Game:upgradeNovaLocked",
-             nextKey: "buildAFactory2Game:upgradeNovaNext"
-           };
-           const fV = tX(FX);
-           if (1 === tV && fV > 1) return {
- ... (205 more removed lines; see GitHub link above)
+           get geometryTangentAngle() {
+             return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
+           }
+           set geometryTangentAngle(UU) {
+             this.geometryTangent = new tU.p(Math.cos(UU), Math.sin(UU))
+           }
+           get geometryTangentTexture() {
+             return (0, OU.b)(this, Ao, "f")
+           }
+           set geometryTangentTexture(UU) {
+             (0, OU.c)(this, Ao, UU, "f")
+           }
+           get geometryCoatNormalTexture() {
+             return (0, OU.b)(this, Ho, "f")
+           }
+           set geometryCoatNormalTexture(UU) {
+ ... (415 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L3957-L3970` → after: `L5032-L5076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R5032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L5032-L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L5032-L5076) · [Before (L3957-L3970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L3957-L3970)

```diff
-           case "condenser": {
-             var tV;
-             const [pV, fV] = null !== (tV = XV.baf2WaterThisRates) && void 0 !== tV ? tV : [(0, fX.A)(PV, PV.cryoMade), (0, fX.A)(PV, PV.powerPerOp)];
-             return !0 === XV.baf2WaterDriven ? {
-               text: VV("buildAFactory2Game:cryoThisMixerDriven", {
-                 rate: zI(pV)
-               }),
-               bad: !1
-             } : {
-               text: VV("buildAFactory2Game:cryoThisMixer", {
-                 rate: zI(pV),
-                 power: zI(fV)
-               }),
-               bad: !1
+             this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
+             (() => {
+               if (this._breakShaderLoadedCheck) return;
+               const yU = new io({
+                   ...this._eventInfo.defineNames || {},
+                   ...this._samplerDefines || {}
+                 }),
+                 RU = this._prepareEffect(UU, UU, yU, void 0, void 0, qU.useInstances, qU.clipPlane);
+               this._onEffectCreatedObservable && (jo.effect = RU, jo.subMesh = null, this._onEffectCreatedObservable.notifyObservers(jo)), RU.isReady() ? oU && oU(this) : RU.onCompileObservable.add((() => {
+                 oU && oU(this)
+               }))
+             })()
+           }
+           isReadyForSubMesh(oU, yU, qU) {
+             this._uniformBufferLayoutBuilt || this.buildUniformLayout();
+             const RU = yU._drawWrapper;
+ ... (29 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L3973-L3975` → after: `L5094-L5107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R5094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L5094-L5107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L5094-L5107) · [Before (L3973-L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L3973-L3975)

```diff
-           default:
-             return {
-               text: VV("buildAFactory2Game:cryoThisUser"), bad: !1
+           buildUniformLayout() {
+             const UU = this._uniformBuffer;
+             UU.addUniform("vTangentSpaceParams", 2), UU.addUniform("vLightingIntensity", 4), UU.addUniform("pointSize", 1), UU.addUniform("vDebugMode", 2), UU.addUniform("renderTargetSize", 2), UU.addUniform("cameraInfo", 4), UU.addUniform("vTextureRepetitionHexTilingParams", 4), … [truncated]
+               UU.addUniform(oU.name, oU.numComponents)
+             })), Object.values(this._samplersList).forEach((oU => {
+               UU.addUniform(oU.samplerInfoName, 2), UU.addUniform(oU.samplerMatrixName, 16)
+             })), super.buildUniformLayout()
+           }
+           bindPropertiesForSubMesh(UU, oU, yU, qU) {
+             if (0 === this.geometryThickness) UU.updateFloat("vGeometryThickness", 0);
+             else {
+               qU.getRenderingMesh().getWorldMatrix().decompose(tU.l.cp[0]);
+               const oU = Math.max(Math.abs(tU.l.cp[0].x), Math.abs(tU.l.cp[0].y), Math.abs(tU.l.cp[0].z));
+               UU.updateFloat("vGeometryThickness", this.geometryThickness * oU)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4020-L4023` → after: `L5110-L5158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R5110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L5110-L5158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L5110-L5158) · [Before (L4020-L4023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L4020-L4023)

```diff
-         }
-         default:
-           return {
-             text: VV("buildAFactory2Game:waterThisUser"), bad: !1
+           bindForSubMesh(oU, yU, qU) {
+             const RU = this.iW(),
+               DU = qU.materialDefines;
+             if (!DU) return;
+             const VU = qU.effect;
+             if (!VU) return;
+             this._activeEffect = VU, yU.getMeshUniformBuffer().bindToEffect(VU, "Mesh"), yU.transferToEffect(oU);
+             const kU = RU.Ep();
+             this._uniformBuffer.bindToEffect(VU, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, RU, yU, oU, this.isFrozen), Po.b.Bind(kU.currentRenderPassId, this._activeEffect, yU, oU, this);
+             const MU = RU.activeCamera;
+             MU ? this._uniformBuffer.updateFloat4("cameraInfo", MU.minZ, MU.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
+             const ZU = this.textureRepetitionHexTilingParams;
+             this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", ZU[0], ZU[1], ZU[2], ZU[3]), this._eventInfo.subMesh = qU, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), DU.OBJECTSPACE_NORMALMAP && (oU.toNormalMatrix(this._normalMatrix), this.bind … [truncated]
+             const nU = this._mustRebind(RU, VU, qU, yU.visibility),
+               TU = kU._features.needToAlwaysBindUniformBuffers;
+             (0, iU.f)(yU, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, To.b)(this._activeEffect, this._vertexPullingMetadata);
+ ... (33 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4025-L4372` → after: `L5160-L5166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R5160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L5160-L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L5160-L5166) · [Before (L4025-L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L4025-L4372)

```diff
-       }
-     }
- 
-     function qI(VV, XV) {
-       const PV = XV.baf2WaterMakers.some((VV => !0 === VV[5]));
-       if (!0 === XV.baf2WaterCryo) {
-         const tV = XV.baf2WaterUsedPerS - XV.baf2WaterMadePerS,
-           pV = PV || tV <= aI ? 0 : (0, fX.y)(tV);
-         return 0 === pV ? null : pV > 1 ? VV("buildAFactory2Game:cryoNextMixers", {
-           mixers: String(pV)
-         }) : VV("buildAFactory2Game:cryoNextOne")
-       }
-       const tV = PV ? null : function(VV, XV) {
-         const PV = XV - VV;
-         return PV <= aI ? null : Math.ceil(PV / dI)
-       }(XV.baf2WaterMadePerS, XV.baf2WaterUsedPerS);
- ... (332 more removed lines; see GitHub link above)
+           getAnimatables() {
+             const UU = super.getAnimatables();
+             for (const oU in this._samplersList) {
+               const yU = this._samplersList[oU];
+               yU.value && yU.value.animations && yU.value.animations.length > 0 && UU.push(yU.value)
+             }
+             return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && UU.push(this._radianceTexture), UU
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4374-L4514` → after: `L5168-L5278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R5168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L5168-L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L5168-L5278) · [Before (L4374-L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L4374-L4514)

```diff
-         }, pV)
-       })
-     }
- 
-     function pS(VV, XV, PV) {
-       let [tV, pV] = PV;
-       const fV = 1 !== tV ? cp(XV) : null;
-       return {
-         amount: tV,
-         have: pV,
-         item: VV(fV || (0, hp.c)(XV))
-       }
-     }
- 
-     function fS(VV) {
-       return JX(VV) ? "buildAFactory2Game:machineBarMining" : NX(VV) ? "buildAFactory2Game:machineBarCutting" : void 0 !== VV.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
- ... (125 more removed lines; see GitHub link above)
+           getActiveTextures() {
+             const UU = super.getActiveTextures();
+             for (const oU in this._samplersList) {
+               const yU = this._samplersList[oU];
+               yU.value && UU.push(yU.value)
+             }
+             return this._radianceTexture && UU.push(this._radianceTexture), UU
+           }
+           hasTexture(UU) {
+             if (super.hasTexture(UU)) return !0;
+             for (const oU in this._samplersList) {
+               if (this._samplersList[oU].value === UU) return !0
+             }
+             return this._radianceTexture === UU
+           }
+           setPrePassRenderer() {
+ ... (95 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4516-L4814` → after: `L5280-L5485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L5280-L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L5280-L5485) · [Before (L4516-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L4516-L4814)

```diff
-               })
-             })]
-           }), NV && null !== AV && (0, Sf.jsxs)("div", {
-             className: "Baf2FuelLine SmallTextLight",
-             children: [(0, Sf.jsx)(kp.e, {
-               name: "arrows-rotate"
-             }), OV(NX(dV) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
-               amount: String(AV)
-             })]
-           }), (GV || JV) && (0, Sf.jsxs)("div", {
-             className: "Baf2FuelLine SmallTextLight",
-             children: [(0, Sf.jsx)(kp.e, {
-               name: "fire"
-             }), OV(GV ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
-           }), KV.couplable && (0, Sf.jsx)(KI, {
-             kind: YV,
- ... (283 more removed lines; see GitHub link above)
+                 const UU = this._getRadianceTexture(),
+                   oU = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || ZU.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
+                 if ((0, iU.V)(MU, UU, qU, this.realTimeFiltering, this.realTimeFilteringQuality, !oU), this._baseMetalnessTexture && (qU.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), qU.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, qU.SPE … [truncated]
+                   qU.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && WU.d.RefractionTextureEnabled, qU.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, qU.REFRACTED_LIGHTS = !0;
+                   const UU = this._getRadianceTexture();
+                   UU ? (qU.REFRACTED_ENVIRONMENT = WU.d.RefractionTextureEnabled, qU.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.iW().useRightHandedSystem ? !UU.invertZ : UU.invertZ, qU.REFRACTED_ENVIRONMENT_LOCAL_CUBE = UU.isCube && UU.boundingBoxSize) : qU.REFRACTED_ENVIRONMENT = !1
+                 } else qU.REFRACTED_BACKGROUND = !1, qU.REFRACTED_LIGHTS = !1, qU.REFRACTED_ENVIRONMENT = !1;
+                 this._shouldUseAlphaFromBaseColorTexture() ? qU.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : qU.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
+               }
+               this._lightFalloff === DU.d.LIGHTFALLOFF_STANDARD ? (qU.USEPHYSICALLIGHTFALLOFF = !1, qU.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === DU.d.LIGHTFALLOFF_GLTF ? (qU.USEPHYSICALLIGHTFALLOFF = !1, qU.USEGLTFLIGHTFALLOFF = !0) : (qU.USEPHYSICALLIGHTFALLOFF = !0, qU … [truncated]
+             }(qU._areTexturesDirty || qU._areMiscDirty) && (qU.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, qU.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, qU.ALPHABLEND = this.needAlphaBlendingForMesh(oU)), qU._areTexturesDirty && … [truncated]
+             if (qU.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, qU.TRANSMISSION_SLAB = this.transmissionWeight > 0, qU.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, qU.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !qU.PREPASS && ( … [truncated]
+               let UU = !1;
+               if (!this.sssIrradianceTexture && MU.geometryBufferRenderer) {
+                 const oU = MU.geometryBufferRenderer.getTextureIndex(Io.IRRADIANCE_TEXTURE_TYPE);
+                 this.sssIrradianceTexture = MU.geometryBufferRenderer.getGBuffer().textures[oU], UU = !0
+ ... (190 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4816-L4861` → after: `L5487-L5498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R5487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L5487-L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L5487-L5498) · [Before (L4816-L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L4816-L4861)

```diff
-               IV[fV] = LS * (1 + TS * Math.min(XV, wS)), ZV += IV[fV]
-             } else if (2 === kV) gV++;
-             else if (3 === kV) {
-               jV++;
-               KS.some((XV => {
-                 let [PV, pV, fV] = XV;
-                 return 1 === bV(tV + PV, wV + pV, VV + fV)
-               })) && (cV += nS)
-             }
-           }
-       const kV = WS(PV + 2, tV + 2, pV + 2),
-         LV = Math.min(ZV, cV, kV),
-         TV = SV > 0 ? ZV * sS / SV : 0;
-       return {
-         rods: SV,
-         graphite: gV,
- ... (30 more removed lines; see GitHub link above)
+             },
+             metadata: oU
+           }, MD, ZD), (0, OU.g)(UU, null, uy, {
+             kind: "accessor",
+             name: "specularRoughnessAnisotropy",
+             static: !1,
+             private: !1,
+             access: {
+               has: UU => "specularRoughnessAnisotropy" in UU,
+               get: UU => UU.specularRoughnessAnisotropy,
+               set: (UU, oU) => {
+                 UU.specularRoughnessAnisotropy = oU
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4863-L5100` → after: `L5500-L6688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R5500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L5500-L6688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L5500-L6688) · [Before (L4863-L5100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L4863-L5100)

```diff
-               fV[gV] = zS + Math.min(XV, wS)
-             } else if (3 === jV) {
-               const XV = KS.some((XV => {
-                 let [PV, pV, fV] = XV;
-                 return 1 === IV(tV + PV, SV + pV, VV + fV)
-               }));
-               fV[gV] = XV ? uS : vS
-             } else 2 === jV && (fV[gV] = DS)
-           }
-       return fV
-     }
- 
-     function QS(VV) {
-       return VV.fuelHeat <= VV.cooling && VV.fuelHeat <= VV.size ? "fuel" : VV.cooling <= VV.size ? "cooling" : "size"
-     }
-     const oS = lS;
- ... (222 more removed lines; see GitHub link above)
+             },
+             metadata: oU
+           }, nD, TD), (0, OU.g)(UU, null, Xy, {
+             kind: "accessor",
+             name: "specularRoughnessAnisotropyTexture",
+             static: !1,
+             private: !1,
+             access: {
+               has: UU => "specularRoughnessAnisotropyTexture" in UU,
+               get: UU => UU.specularRoughnessAnisotropyTexture,
+               set: (UU, oU) => {
+                 UU.specularRoughnessAnisotropyTexture = oU
+               }
+             },
+             metadata: oU
+           }, hD, PD), (0, OU.g)(UU, null, Ey, {
+ ... (1173 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5125-L5133` → after: `L6694-L6769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6694-L6769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L6694-L6769) · [Before (L5125-L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5125-L5133)

```diff
- 
-     function wg(VV, XV, PV) {
-       if (Pt(XV) >= 0) {
-         const XV = function(VV, XV) {
-           return VV.find((VV => {
-             let {
-               focus: PV
-             } = VV;
-             return PV[0] === XV[0] && PV[2] === XV[2] && (XV[1] === PV[1] || XV[1] === PV[1] - 1)
+     var Ry = yU(43693);
+     let Dy = (() => {
+       var UU;
+       let oU, qU, RU, VU, kU, MU = QU.f,
+         ZU = [],
+         nU = [],
+         TU = [],
+         hU = [],
+         PU = [],
+         pU = [],
+         CU = [],
+         wU = [],
+         KU = [];
+       return UU = class extends MU {
+         get shaderLanguage() {
+           return this._shaderLanguage
+ ... (60 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5182-L5191` → after: `L6772-L6790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6772-L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L6772-L6790) · [Before (L5182-L5191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5182-L5191)

```diff
-       }
-       var tV;
-       if (!tt(XV)) return null;
-       const pV = function(VV, XV) {
-         for (const PV of VV) {
-           const VV = St(PV.focus, [XV[0], XV[1], XV[2]]);
-           if (VV && VV.FI === yP.LASER_D && PV.lasers[VV.dir]) return {
-             entry: PV,
-             dir: VV.dir
-           }
+         isReady() {
+           const UU = this._fullEngine;
+           if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
+           if (!this._fragment) return !1;
+           if (this._fallbackTextureUsed) return !0;
+           if (!this._texture) return !1;
+           const oU = this._getDefines();
+           if (this._drawWrapper.effect && oU === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
+           const qU = {
+             vertex: "procedural",
+             fragmentElement: this._fragment.fragmentElement,
+             fragmentSource: this._fragment.fragmentSource,
+             fragment: "string" === typeof this._fragment ? this._fragment : void 0
+           };
+           return this._cachedDefines !== oU && (this._cachedDefines = oU, this._drawWrapper.effect = UU.createEffect(qU, [gU.n.PositionKind], this._uniforms, this._samplers, oU, void 0, void 0, (() => {
+             this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
+ ... (3 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5193-L5252` → after: `L6792-L6793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6792-L6793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L6792-L6793) · [Before (L5193-L5252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5193-L5252)

```diff
-         return null
-       }(VV, PV);
-       if (!pV) return {
-         key: `${bg}lookLaserNoCollider`
-       };
-       const {
-         entry: fV,
-         dir: IV
-       } = pV;
-       return fV.open[IV] ? fV.live[IV] ? {
-         key: fV.on ? `${bg}lookLaserFiring` : `${bg}lookLaserReady`
-       } : {
-         key: `${bg}lookLaserBlocked`
-       } : {
-         key: `${bg}lookLaserClosed`
-       }
- ... (44 more removed lines; see GitHub link above)
+         resetRefreshCounter() {
+           this._currentRefreshId = -1
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5254-L5283` → after: `L6795-L6796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6795-L6796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L6795-L6796) · [Before (L5254-L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5254-L5283)

```diff
-       }))
-     }
- 
-     function Yg(VV) {
-       var XV;
-       return "noPower" === VV.baf2ColState && VV.baf2ColRxState ? yS({
-         baf2RxState: VV.baf2ColRxState,
-         baf2RxFlags: 0,
-         baf2RxHeat: null !== (XV = VV.baf2ColRxHeat) && void 0 !== XV ? XV : 0
-       }) : null
-     }
- 
-     function Ug(VV) {
-       const XV = jX(VV.baf2ColSpots).filter(Boolean).length,
-         PV = jX(VV.baf2ColLive);
-       let tV = 0,
- ... (14 more removed lines; see GitHub link above)
+         setFragment(UU) {
+           this._fragment = UU
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5285-L5288` → after: `L6798-L6799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6798-L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L6798-L6799) · [Before (L5285-L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5285-L5288)

```diff
-       } : {
-         key: `${bg}colSub`,
-         params: {
-           lasers: String(tV)
+         get refreshRate() {
+           return this._refreshRate
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5290-L5301` → after: `L6801-L6802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6801-L6802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L6801-L6802) · [Before (L5290-L5301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5290-L5301)

```diff
-       }
-     }
- 
-     function Cg(VV) {
-       const XV = Yg(VV);
-       if ("idle" === VV.baf2ColRxState && XV) return {
-         key: `${bg}colState_noPowerIdle`
-       };
-       if (XV) return {
-         key: `${bg}colState_noPowerReactor`,
-         keys: {
-           state: XV.label
+         set refreshRate(UU) {
+           this._refreshRate = UU, this.resetRefreshCounter()
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5303-L5323` → after: `L6804-L6805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6804-L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L6804-L6805) · [Before (L5303-L5323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5303-L5323)

```diff
-       };
-       if ("noInput" !== VV.baf2ColState) return {
-         key: `${bg}colState_${VV.baf2ColState}`
-       };
-       const PV = String(Math.max(0, yP.NOVA_SA - VV.baf2ColSa)),
-         tV = String(Math.max(0, yP.NOVA_GD - VV.baf2ColGd));
-       return "0" !== PV && "0" !== tV ? {
-         key: `${bg}colState_noInput`,
-         params: {
-           sa: PV,
-           gd: tV
-         }
-       } : "0" !== PV ? {
-         key: `${bg}colState_noStarAlloy`,
-         params: {
-           sa: PV
- ... (5 more removed lines; see GitHub link above)
+         _shouldRender() {
+           return this.isEnabled && this.isReady() && this._texture ? !this._fallbackTextureUsed && (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, this._frameId++, !0) : (this._currentRefreshId++, !1)) : (this._texture  … [truncated]
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5325-L5367` → after: `L6807-L6808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6807-L6808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L6807-L6808) · [Before (L5325-L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5325-L5367)

```diff
-       } : {
-         key: `${bg}colState_running`
-       }
-     }
- 
-     function lg(VV) {
-       return VV.baf2ColP < 0 ? `${bg}colNext` : function(VV) {
-         const XV = VV.baf2ColState;
-         return VV.baf2ColP >= 0 && ("blocked" === XV || "noLasers" === XV || "noPower" === XV)
-       }(VV) ? `${bg}colStalled` : null === Eg(VV) ? `${bg}colMaking` : `${bg}colNovaIn`
-     }
- 
-     function Eg(VV) {
-       if (VV.baf2ColP < 0 || VV.baf2ColWant <= 0) return null;
-       const XV = VV.baf2ColFocusPerS * Math.min(1, VV.baf2ColDraw / VV.baf2ColWant);
-       return XV > 0 ? Math.max(0, yP.NOVA_FOCUS - VV.baf2ColP) / XV : null
- ... (27 more removed lines; see GitHub link above)
+         getRenderSize() {
+           return this._size
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5369-L5400` → after: `L6810-L6815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6810-L6815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L6810-L6815) · [Before (L5369-L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5369-L5400)

```diff
-         PV.supports.push(...Og(fV, XV)), 0 === IV.length ? PV.free.push(fV) : (PV.blocked.push(fV), PV.gaps.push(...IV))
-       }
-       return PV
-     }
-     const Kg = yP.LASER_D - .25,
-       rg = 4,
-       Wg = 2,
-       dg = 16;
-     const ag = {
-         colours: [
-           [90, 255, 60],
-           [30, 200, 40]
-         ],
-         alpha: .9,
-         size: [.07, .14],
-         life: [.8, 1.4],
- ... (16 more removed lines; see GitHub link above)
+         resize(UU, oU) {
+           if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
+           const yU = this._texture.isCube;
+           this._rtWrapper.dispose();
+           const qU = this._createRtWrapper(yU, UU, oU, this._textureType);
+           this._texture = qU.texture, this._size = UU, this._generateMipMaps = oU
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5402-L5493` → after: `L6817-L6818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6817-L6818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L6817-L6818) · [Before (L5402-L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5402-L5493)

```diff
-       };
- 
-     function zg(VV, XV) {
-       const PV = {
-         ...XV.params
-       };
-       for (const [pV, fV] of Object.entries(null !== (tV = XV.keys) && void 0 !== tV ? tV : {})) {
-         var tV;
-         PV[pV] = VV(fV)
-       }
-       return PV
-     }
-     const ug = "buildAFactory2Game:",
-       vg = 2 * yP.LASER_D + 1,
-       Dg = yP.LASER_D;
- 
- ... (76 more removed lines; see GitHub link above)
+         _checkUniform(UU) {
+           -1 === this._uniforms.indexOf(UU) && this._uniforms.push(UU)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5495-L5567` → after: `L6820-L6862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6820-L6862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L6820-L6862) · [Before (L5495-L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5495-L5567)

```diff
-       }
-       for (const [kV, , LV] of null !== (ZV = null === PV || void 0 === PV ? void 0 : PV.blockers) && void 0 !== ZV ? ZV : []) {
-         var ZV, cV, bV;
-         const VV = kV - (null !== (cV = null === PV || void 0 === PV ? void 0 : PV.focus[0]) && void 0 !== cV ? cV : 0),
-           XV = LV - (null !== (bV = null === PV || void 0 === PV ? void 0 : PV.focus[2]) && void 0 !== bV ? bV : 0);
-         gV.push((0, Sf.jsx)("i", {
-           className: "Baf2ColDiagramBlocker",
-           style: hg(VV, XV)
-         }, `block${VV},${XV}`))
-       }
-       return (0, Sf.jsxs)("div", {
-         className: "Baf2ColDiagram",
-         "aria-hidden": "true",
-         children: [gV, (0, Sf.jsx)("i", {
-           className: "Baf2ColDiagramFocus"
-         })]
- ... (57 more removed lines; see GitHub link above)
+         setTexture(UU, oU) {
+           return -1 === this._samplers.indexOf(UU) && this._samplers.push(UU), this._textures[UU] = oU, this
+         }
+         setFloat(UU, oU) {
+           return this._checkUniform(UU), this._floats[UU] = oU, this
+         }
+         setInt(UU, oU) {
+           return this._checkUniform(UU), this._ints[UU] = oU, this
+         }
+         setFloats(UU, oU) {
+           return this._checkUniform(UU), this._floatsArrays[UU] = oU, this
+         }
+         setColor3(UU, oU) {
+           return this._checkUniform(UU), this._colors3[UU] = oU, this
+         }
+         setColor4(UU, oU) {
+ ... (27 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5569-L5656` → after: `L6864-L6882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6864-L6882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L6864-L6882) · [Before (L5569-L5656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5569-L5656)

```diff
-           })
-         }), PV > tV && (0, Sf.jsx)("span", {
-           className: "Baf2ColTileSoft",
-           children: fV(`${ug}colIntakeHeld`, {
-             amount: String(PV),
-             cap: String(pV)
-           })
-         })]
-       })
-     }
- 
-     function Ng(VV) {
-       let {
-         item: XV
-       } = VV;
-       const {
- ... (72 more removed lines; see GitHub link above)
+             for (const UU in this._vectors2) this._drawWrapper.effect.setVector2(UU, this._vectors2[UU]);
+             for (const UU in this._vectors3) this._drawWrapper.effect.setVector3(UU, this._vectors3[UU]);
+             for (const UU in this._vectors4) this._drawWrapper.effect.setVector4(UU, this._vectors4[UU]);
+             for (const UU in this._matrices) this._drawWrapper.effect.setMatrix(UU, this._matrices[UU])
+           }
+           if (!this._texture || !this._rtWrapper) return;
+           yU._enableGPUDebugMarkers && yU._debugPushGroup?.(`procedural texture generation for ${this.name}`);
+           const qU = yU.currentViewport;
+           if (this.isCube)
+             for (let RU = 0; RU < 6; RU++) yU.bindFramebuffer(this._rtWrapper, RU, void 0, void 0, !0), yU.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", RU), this.autoClear && yU.clear(oU.clearColor, !0, ! … [truncated]
+           else {
+             let UU = 1;
+             this._rtWrapper.is3D ? UU = this._rtWrapper.depth : this._rtWrapper.is2DArray && (UU = this._rtWrapper.layers);
+             for (let qU = 0; qU < UU; qU++) {
+               if (yU.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, qU), yU.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
+                 this._drawWrapper.effect?.setFloat("layer", 1 !== UU ? qU / (UU - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", qU);
+ ... (3 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5659-L5858` → after: `L6885-L6968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6885-L6968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L6885-L6968) · [Before (L5659-L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5659-L5858)

```diff
-           return "running" === VV.baf2ColState && XV && XV.draw > 0 ? {
-             ...XV,
-             beamsOn: !0
-           } : {
-             focus: 0,
-             draw: 0,
-             beamsOn: !1
-           }
-         }(jV, wV.current);
-       wV.current = YV.draw > 0 ? YV : null;
-       const UV = "slowed" === jV.baf2ColState || "noPower" === jV.baf2ColState,
-         CV = Eg(jV),
-         lV = null !== cV && void 0 !== cV ? cV : jV.baf2ColHold,
-         EV = function(VV) {
-           var XV, PV;
-           return "idle" === VV.baf2ColRxState ? null : null !== (XV = null === (PV = Yg(VV)) || void 0 === PV ? void 0 : PV.fix) && void 0 !== XV ? XV : null
- ... (184 more removed lines; see GitHub link above)
+           qU && yU.setViewport(qU), this.isCube && yU.generateMipMapsForCubemap(this._texture, !0), yU._enableGPUDebugMarkers && yU._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
+         }
+         clone() {
+           const oU = this.getSize(),
+             yU = new UU(this.name, oU.width, this._fragment, this.iW(), this._fallbackTexture, this._generateMipMaps);
+           return yU.hasAlpha = this.hasAlpha, yU.level = this.level, yU.coordinatesMode = this.coordinatesMode, yU
+         }
+         dispose() {
+           const UU = this.iW();
+           if (!UU) return;
+           const oU = UU.proceduralTextures.indexOf(this);
+           oU >= 0 && UU.proceduralTextures.splice(oU, 1);
+           const yU = this._vertexBuffers[gU.n.PositionKind];
+           yU && (yU.dispose(), this._vertexBuffers[gU.n.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
+         }
+       }, (() => {
+ ... (68 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5860-L5868` → after: `L6970-L6971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6970-L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L6970-L6971) · [Before (L5860-L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5860-L5868)

```diff
-       })
-     }
-     const Ag = "buildAFactory2Game:",
-       yg = 36e5,
-       xg = 864e5;
- 
-     function Hg(VV, XV, PV) {
-       return Math.max(0, Math.ceil((VV + XV - Math.max(PV, VV)) / 1e3))
-     }
+       })(), UU
+     })();
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5871` → after: `L6974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L6974) · [Before (L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5871)

```diff
-       return VV.trim().replace(/\s+/g, " ").slice(0, 24).trim()
+       return "texture" in UU
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5875` → after: `L6978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L6978) · [Before (L5875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5875)

```diff
-       return "Homestead" === VV
+       return "value" in UU
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5877-L5879` → after: `L6980-L6998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6980-L6998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L6980-L6998) · [Before (L5877-L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5877-L5879)

```diff
- 
-     function Xj(VV) {
-       return function(VV) {
+     async function My(UU, oU, qU) {
+       const RU = [oU.red, oU.green, oU.blue, oU.alpha],
+         DU = [],
+         VU = [];
+       for (let yU = 0; yU < 4; yU++) {
+         const UU = RU[yU];
+         if (UU)
+           if (Vy(UU)) {
+             if (UU.sourceChannel < 0 || UU.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
+             let oU = DU.indexOf(UU.texture); - 1 === oU && (oU = DU.length, DU.push(UU.texture)), VU[yU] = oU
+           } else {
+             if (!ky(UU)) throw new Error("Invalid channel input configuration");
+             if (UU.value < 0 || UU.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
+             VU[yU] = -1
+           }
+         else VU[yU] = -1
+ ... (3 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5882-L5883` → after: `L7001-L7045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7001-L7045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7001-L7045) · [Before (L5882-L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5882-L5883)

```diff
-           const VV = /^Island ([1-9]\d{0,5})$/.exec(PV);
-           VV && (XV = Math.max(XV, Number(VV[1])))
+           const yU = oU.getSize(),
+             qU = Math.max(yU.width, yU.height);
+           qU > UU && (UU = qU, kU = yU.width === yU.height ? UU : yU)
+         }
+       }
+       kU = kU || 512;
+       const MU = [],
+         ZU = new Set;
+       for (let yU = 0; yU < 4; yU++) {
+         const UU = RU[yU],
+           oU = ["RED", "GREEN", "BLUE", "ALPHA"][yU];
+         if (UU && Vy(UU)) {
+           MU.push(`${oU}_FROM_TEXTURE`);
+           const UU = VU[yU];
+           ZU.add(UU)
+         }
+ ... (29 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5885-L5886` → after: `L7047-L7056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7047-L7056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7047-L7056) · [Before (L5885-L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5885-L5886)

```diff
-         return `Island ${XV+1}`
-       }(VV.map((VV => VV.baf2IslandName)))
+       }
+       return await new Promise(((UU, oU) => {
+         TU.executeWhenReady((() => {
+           try {
+             TU.render(), UU(TU)
+           } catch (yU) {
+             oU(yU instanceof Error ? yU : new Error(String(yU)))
+           }
+         }))
+       }))
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5890-L5899` → after: `L7060-L7063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7060-L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7060-L7063) · [Before (L5890-L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5890-L5899)

```diff
-       return function(VV) {
-         return `${Ag}islandsBlocked${VV[0].toUpperCase()}${VV.slice(1)}`
-       }("degraded" === VV && 0 === XV ? "stuck" : VV)
-     }
- 
-     function tj(VV) {
-       return VV.filter((VV => {
-         var XV;
-         return !VV.baf2IslandActive && void 0 === VV.baf2IslandUnreadable && void 0 === (null === (XV = VV.baf2IslandCoop) || void 0 === XV ? void 0 : XV.baf2CoopState)
-       })).length
+       return {
+         texture: UU,
+         sourceChannel: oU
+       }
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5903` → after: `L7067-L7069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7067-L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7067-L7069) · [Before (L5903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5903)

```diff
-       return "coopMoving" === VV || "coopUnreachable" === VV
+       return {
+         value: UU
+       }
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5906-L5907` → after: `L7072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7072) · [Before (L5906-L5907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5906-L5907)

```diff
-     function fj(VV, XV) {
-       const PV = XV > 0;
+     function Ty(UU, oU, yU, qU) {
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5909-L5911` → after: `L7074-L7077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7074-L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7074-L7077) · [Before (L5909-L5911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5909-L5911)

```diff
-         change: null === VV && !PV,
-         switch: (null === VV || "degraded" === VV || pj(VV)) && !PV,
-         rename: "loading" !== VV && "degraded" !== VV && "stuck" !== VV
+         red: UU,
+         green: oU,
+         blue: yU,
+         alpha: qU
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5914-L5916` → after: `L7080-L7088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7080-L7088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7080-L7088) · [Before (L5914-L5916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5914-L5916)

```diff
- 
-     function Ij(VV, XV) {
-       return void 0 === VV || "corrupt" === VV && XV
+     var hy = yU(43219),
+       Py = yU(43312),
+       py = yU(39994),
+       my = yU(43366),
+       Cy = yU(43297);
+     class wy {
+       constructor() {
+         this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
+       }
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5918-L5923` → after: `L7090-L7236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7090-L7236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7090-L7236) · [Before (L5918-L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5918-L5923)

```diff
-     const Sj = Yp.b + 15e3;
- 
-     function gj(VV, XV, PV) {
-       if (null !== VV && void 0 !== VV && VV.untilGone) {
-         var tV;
-         return !("dismiss" === VV.untilGone && void 0 === (null === (tV = XV.baf2IslandCoop) || void 0 === tV ? void 0 : tV.baf2CoopState)) && PV - VV.atMs < Sj
+     class Ky extends hy.e {
+       isDeterministicLockStep() {
+         return this._options.deterministicLockstep
+       }
+       getLockstepMaxSteps() {
+         return this._options.lockstepMaxSteps
+       }
+       getHardwareScalingLevel() {
+         return 1
+       }
+       get supportsUniformBuffers() {
+         return !!this._options?.enableMultiview || this.Om > 1 && !this.disableUniformBuffers
+       }
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new wy;
+         super(null), void 0 === UU.deterministicLockstep && (UU.deterministicLockstep = !1), void 0 !== UU.timeStep && (this._timeStep = UU.timeStep), void 0 === UU.lockstepMaxSteps && (UU.lockstepMaxSteps = 4), this._options = UU, py.d.SetMatrixPrecision(!!UU.useHighPrecisionMat … [truncated]
+ ... (131 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5925` → after: `L7238-L7450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7238-L7450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7238-L7450) · [Before (L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5925)

```diff
-       return void 0 !== VV && PV - VV.atMs < Yp.b && XV.baf2IslandName === VV.from
+       enableEffect(UU) {
+         UU = null !== UU && (0, Cy.b)(UU) ? UU.effect : UU, this._currentEffect = UU, UU && (UU.onBind && UU.onBind(UU), UU._onBindObservable && UU._onBindObservable.notifyObservers(UU))
+       }
+       setStateCullFaceType(UU, oU) {}
+       setState(UU) {}
+       setIntArray(UU, oU) {
+         return !0
+       }
+       setIntArray2(UU, oU) {
+         return !0
+       }
+       setIntArray3(UU, oU) {
+         return !0
+       }
+       setIntArray4(UU, oU) {
+         return !0
+ ... (197 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5929` → after: `L7459-L7476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7459-L7476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7459-L7476) · [Before (L5929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5929)

```diff
-       return "core" === (null === VV || void 0 === VV ? void 0 : VV.kind) ? VV.core : "islands" === (null === VV || void 0 === VV ? void 0 : VV.kind) ? VV.backToCore : void 0
+       switch (UU) {
+         case "image/jpeg":
+         case "image/png":
+         case "image/webp":
+         case "image/avif":
+         case "image/ktx2":
+           return !0;
+         default:
+           return !1
+       }
+     }
+ 
+     function Jy(UU, oU, yU) {
+       if (oU < ly.r) return 0;
+       const qU = ly.r,
+         RU = UU * yU / (1 - ly.r) + oU - 2 * ly.r,
+ ... (2 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5933` → after: `L7480-L7495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7480-L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7480-L7495) · [Before (L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5933)

```diff
-       return `\0${VV}\0`
+       const oU = UU.diffuseColor.toLinearSpace(UU.iW().Ep().useExactSrgbConversions).scale(.5),
+         yU = UU.alpha,
+         qU = function(UU) {
+           let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new tU.p(0, 1),
+             yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new tU.p(0, .1),
+             qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new tU.p(0, .1),
+             RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new tU.p(1300, .1);
+           return function(UU, oU, yU, qU, RU) {
+             return (1 - UU) * (1 - UU) * (1 - UU) * oU + 3 * (1 - UU) * (1 - UU) * UU * yU + 3 * (1 - UU) * UU * UU * qU + UU * UU * UU * RU
+           }(Math.pow(UU / RU.x, .333333), oU.y, yU.y, qU.y, RU.y)
+         }(FU.Clamp(UU.specularPower, 0, sy));
+       return {
+         baseColorFactor: [oU.r, oU.g, oU.b, yU],
+         metallicFactor: 0,
+         roughnessFactor: qU
+       }
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5937-L5944` → after: `L7499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7499) · [Before (L5937-L5944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5937-L5944)

```diff
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const tV = {
-         ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
-       };
-       for (const fV of Object.keys(PV)) tV[fV] = Zj(fV);
-       let pV = Object.keys(tV).length > 0 ? VV(XV, tV) : VV(XV);
-       for (const [fV, IV] of Object.entries(PV)) pV = pV.split(Zj(fV)).join(IV);
-       return pV
+       oU.needAlphaBlending() ? UU.alphaMode = "BLEND" : oU.needAlphaTesting() && (UU.alphaMode = "MASK", UU.alphaCutoff = oU.alphaCutOff)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5947-L5948` → after: `L7502-L7505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7502-L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7502-L7505) · [Before (L5947-L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5947-L5948)

```diff
-     function bj(VV, XV) {
-       return VV ? XV ? "enabled" : "disabled" : "hidden"
+     function Qy(UU, oU, yU) {
+       const qU = new Uint8Array(UU * oU * 4);
+       for (let RU = 0; RU < qU.length; RU += 4) qU[RU] = qU[RU + 1] = qU[RU + 2] = qU[RU + 3] = 255;
+       return sU.b.CreateRGBATexture(qU, UU, oU, yU)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5958-L5959` → after: `L7509-L7516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7509-L7516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7509-L7516) · [Before (L5958-L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5958-L5959)

```diff
-       var XV;
-       return "member" !== (null === (XV = VV.baf2IslandCoop) || void 0 === XV ? void 0 : XV.baf2CoopRole) && "newer" !== VV.baf2IslandUnreadable
+       if (UU instanceof Uint8Array) {
+         const oU = UU.length,
+           yU = new Float32Array(UU.length);
+         for (let qU = 0; qU < oU; ++qU) yU[qU] = UU[qU] / 255;
+         return yU
+       }
+       if (UU instanceof Float32Array) return UU;
+       throw new Error("Unsupported pixel format!")
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L5961-L6028` → after: `L7518-L7646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7518-L7646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7518-L7646) · [Before (L5961-L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L5961-L6028)

```diff
- 
-     function Tj(VV, XV, PV, tV, pV, fV) {
-       const IV = VV.baf2IslandActive,
-         SV = VV.baf2IslandUnreadable,
-         gV = VV.baf2IslandCoop,
-         jV = function(VV, XV, PV) {
-           return {
-             switch: VV.switch && void 0 === XV,
-             delete: VV.change && Ij(XV, PV)
-           }
-         }(XV, SV, tV),
-         ZV = IV && void 0 !== gV && void 0 === gV.baf2CoopState && "coopUnreachable" === fV,
-         cV = {
-           switch: bj((!IV || ZV) && void 0 === SV, ZV || jV.switch),
-           switchLabel: ZV ? "tryAgain" : "switch",
-           rename: bj(!0, XV.rename),
- ... (52 more removed lines; see GitHub link above)
+     class Hy {
+       constructor(UU) {
+         this._exporter = UU, this._textureMap = new Map, this._internalTextureToImage = {}
+       }
+       getTextureInfo(UU) {
+         return UU ? this._textureMap.get(UU.uniqueId) ?? null : null
+       }
+       async exportStandardMaterialAsync(UU, oU) {
+         const yU = Gy(UU),
+           qU = {
+             name: UU.name
+           };
+         if (null == UU.backFaceCulling || UU.backFaceCulling || (UU.twoSidedLighting || RU.Tools.Warn(UU.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), qU.doubleSided = !0), oU) {
+           const oU = [],
+             RU = UU.diffuseTexture;
+           RU && oU.push(this.exportTextureAsync(RU).then((UU => {
+ ... (113 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6031-L6058` → after: `L7649-L7650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7649-L7650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7649-L7650) · [Before (L6031-L6058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6031-L6058)

```diff
-       if ("member" === gV.baf2CoopRole) return {
-         ...cV,
-         rename: "hidden",
-         delete: "hidden",
-         deleteWaits: !1,
-         people: "hidden",
-         leave: bj(!0, IV ? XV.switch : XV.rename)
-       };
-       const wV = gV.baf2CoopManageHere;
-       let nV = null;
-       var eV;
-       wV || IV ? bV && LV ? nV = {
-         key: `${Ag}islandsCoopDeleteMembers`
-       } : bV && PV && (nV = {
-         key: `${Ag}islandsCoopKeepOwn`
-       }) : nV = {
- ... (12 more removed lines; see GitHub link above)
+       _getPerceivedBrightness(UU) {
+         return Math.sqrt(.299 * UU.r * UU.r + .587 * UU.g * UU.g + .114 * UU.b * UU.b)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6060-L6070` → after: `L7652-L7653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7652-L7653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7652-L7653) · [Before (L6060-L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6060-L6070)

```diff
-     }
- 
-     function wj(VV) {
-       var XV;
-       const PV = VV.baf2IslandCoop;
-       if ("owner" !== (null === PV || void 0 === PV ? void 0 : PV.baf2CoopRole) || void 0 !== PV.baf2CoopState || null === (XV = PV.baf2CoopLeft) || void 0 === XV || !XV.length) return null;
-       const tV = VV.baf2IslandActive && PV.baf2CoopManageHere;
-       return {
-         left: PV.baf2CoopLeft,
-         claim: tV,
-         goThere: !tV && PV.baf2CoopManageHere
+       _getMaxComponent(UU) {
+         return Math.max(UU.r, Math.max(UU.g, UU.b))
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6072-L6086` → after: `L7655-L7737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7655-L7737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7655-L7737) · [Before (L6072-L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6072-L6086)

```diff
-     }
- 
-     function nj(VV) {
-       return VV.baf2CoopMembers.length >= VV.baf2CoopMax
-     }
- 
-     function ej(VV, XV, PV) {
-       return void 0 !== VV && XV < VV.answer && PV - VV.atMs < Yp.b
-     }
-     const sj = "buildAFactory2Game:";
- 
-     function Yj(VV, XV) {
-       return {
-         onKeyDown: PV => {
-           PV.stopPropagation(), PV.nativeEvent.isComposing || 229 === PV.nativeEvent.keyCode || ("Enter" === PV.key ? (PV.preventDefault(), VV()) : "Escape" === PV.key && (PV.preventDefault(), XV()))
+       async _convertMetalRoughFactorsToMetallicRoughnessAsync(UU, oU, yU, qU, RU, DU, VU, kU, MU) {
+         const ZU = [],
+           nU = {
+             baseColor: UU,
+             metallic: oU,
+             roughness: yU
+           };
+         if (MU)
+           if (VU instanceof Uy) {
+             if (VU.geometryOpacityTexture) {
+               const UU = qU && qU.getInternalTexture() ? qU.getInternalTexture().uniqueId : 0,
+                 oU = VU.geometryOpacityTexture && VU.geometryOpacityTexture.getInternalTexture() ? VU.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
+                 yU = Number(`${UU}${oU}`),
+                 RU = this._textureMap.get(yU);
+               RU ? kU.baseColorTexture = RU : ZU.push(My("baseColorOpacityTexture", Ty(qU ? Zy(qU, 0) : ny(1), qU ? Zy(qU, 1) : ny(1), qU ? Zy(qU, 2) : ny(1), Zy(VU.geometryOpacityTexture, 0)), VU.iW()).then((async UU => {
+                 const oU = await this.exportTextureAsync(UU, yU);
+ ... (67 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6089-L6094` → after: `L7741-L7750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7741-L7750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7741-L7750) · [Before (L6089-L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6089-L6094)

```diff
-     }
- 
-     function Uj(VV) {
-       return {
-         onKeyDown: XV => {
-           "Escape" !== XV.key || XV.nativeEvent.isComposing || (XV.preventDefault(), XV.stopPropagation(), VV())
+       _getGLTFTextureWrapMode(UU) {
+         switch (UU) {
+           case lU.c.WRAP_ADDRESSMODE:
+             return 10497;
+           case lU.c.CLAMP_ADDRESSMODE:
+             return 33071;
+           case lU.c.MIRROR_ADDRESSMODE:
+             return 33648;
+           default:
+             return RU.Tools.Error(`Unsupported Texture Wrap Mode ${UU}!`), 10497
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6097-L6128` → after: `L7753-L7895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7753-L7895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7753-L7895) · [Before (L6097-L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6097-L6128)

```diff
-     }
- 
-     function Cj(VV) {
-       VV.currentTarget.select()
-     }
- 
-     function lj(VV, XV) {
-       (0, tV.useEffect)((() => {
-         var PV;
-         VV && (null === (PV = XV.current) || void 0 === PV || PV.scrollIntoView({
-           block: "nearest"
-         }))
-       }), [VV, XV])
-     }
- 
-     function Ej(VV) {
- ... (16 more removed lines; see GitHub link above)
+       async _convertSpecGlossFactorsToMetallicRoughnessAsync(UU, oU, yU) {
+         const qU = {
+             diffuseColor: UU._albedoColor,
+             specularColor: UU._reflectivityColor,
+             glossiness: UU._microSurface
+           },
+           RU = UU._albedoTexture,
+           DU = UU._reflectivityTexture,
+           VU = UU._useMicroSurfaceFromReflectivityMapAlpha;
+         if (DU && !VU) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
+         if ((RU || DU) && yU) {
+           this._exporter._materialNeedsUVsSet.add(UU);
+           const yU = this._exportTextureSampler(RU || DU),
+             VU = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(RU, DU, qU),
+             kU = this._exporter._textures;
+           if (VU.baseColorTextureData) {
+ ... (127 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6130-L6131` → after: `L7897-L7913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7897-L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7897-L7913) · [Before (L6130-L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6130-L6131)

```diff
-             }(VV, pV, window.innerHeight, IV);
-           PV((VV => (null === VV || void 0 === VV ? void 0 : VV.marginTop) === (null === SV || void 0 === SV ? void 0 : SV.marginTop) && (null === VV || void 0 === VV ? void 0 : VV.maxHeight) === (null === SV || void 0 === SV ? void 0 : SV.maxHeight) ? VV : SV))
+             }(oU.type);
+           let kU = DU + VU;
+           yU.some((UU => UU.uri === kU)) && (kU = `${DU}_${RU.Tools.RandomId()}${VU}`), qU = {
+             name: UU,
+             uri: kU
+           }, this._exporter._imageData[kU] = oU
+         }
+         return yU.push(qU), yU.length - 1
+       }
+       _exportTextureInfo(UU, oU, yU) {
+         const qU = this._exporter._textures;
+         let RU = qU.findIndex((yU => yU.sampler == oU && yU.source === UU)); - 1 === RU && (RU = qU.length, qU.push({
+           source: UU,
+           sampler: oU
+         }));
+         const DU = {
+ ... (1 more added lines; see GitHub link above)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6133-L6138` → after: `L7915-L7922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7915-L7922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7915-L7922) · [Before (L6133-L6138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6133-L6138)

```diff
-         pV();
-         const fV = new ResizeObserver(pV);
-         return fV.observe(XV), window.addEventListener("resize", pV), () => {
-           fV.disconnect(), window.removeEventListener("resize", pV)
-         }
-       }), [VV]), XV
+         return yU && (DU.texCoord = yU), DU
+       }
+       _exportTextureSampler(UU) {
+         const oU = this._getTextureSampler(UU),
+           yU = this._exporter._samplers,
+           qU = yU.findIndex((UU => UU.minFilter === oU.minFilter && UU.magFilter === oU.magFilter && UU.wrapS === oU.wrapS && UU.wrapT === oU.wrapT));
+         return -1 !== qU ? qU : (yU.push(oU), yU.length - 1)
+       }
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6141-L6144` → after: `L7930-L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7930-L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7930-L7937) · [Before (L6141-L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6141-L6144)

```diff
-     function Oj() {
-       (0, tV.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
-         document.documentElement.classList.remove("Baf2IslandsOverlayShown")
-       })), [])
+     function vy(UU, oU) {
+       if (!(UU instanceof TU.d)) return !1;
+       if (oU) {
+         if (!UU.getWorldMatrix().equalsWithEpsilon(qU.Matrix.IdentityReadOnly, Ny.b)) return !1
+       } else {
+         if (!UU.getWorldMatrix().multiplyToRef(zy, qU.TmpVectors.Matrix[0]).equalsWithEpsilon(qU.Matrix.IdentityReadOnly, Ny.b)) return !1
+       }
+       return !(UU instanceof hU.b && UU.geometry)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6147-L6151` → after: `L7944-L7960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7944-L7960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7944-L7960) · [Before (L6147-L6151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6147-L6151)

```diff
-     function Fj(VV) {
-       (0, tV.useEffect)((() => {
-         var XV;
-         null === (XV = VV.current) || void 0 === XV || XV.focus()
-       }), [VV])
+     function By(UU, oU) {
+       const {
+         byteOffset: yU,
+         byteStride: qU,
+         type: RU,
+         normalized: DU
+       } = UU, VU = UU.getSize(), kU = oU.reduce(((UU, oU) => oU.getTotalVertices() > UU ? oU.getTotalVertices() : UU), -Number.MAX_VALUE);
+       return {
+         byteOffset: yU,
+         byteStride: qU,
+         componentCount: VU,
+         type: RU,
+         count: kU * VU,
+         normalized: DU,
+         totalVertices: kU,
+         kind: UU.getKind()
+ ... (1 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6155-L6163` → after: `L7964-L7978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7964-L7978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7964-L7978) · [Before (L6155-L6163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6155-L6163)

```diff
-       const [XV, PV] = (0, tV.useState)(Date.now);
-       return (0, tV.useEffect)((() => {
-         const XV = window.setInterval((() => {
-           PV(Date.now())
-         }), VV);
-         return () => {
-           window.clearInterval(XV)
-         }
-       }), [VV]), XV
+       switch (UU) {
+         case "MAT2":
+         case "VEC4":
+           return 4;
+         case "MAT3":
+           return 9;
+         case "MAT4":
+           return 16;
+         case "SCALAR":
+           return 1;
+         case "VEC2":
+           return 2;
+         case "VEC3":
+           return 3
+       }
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6167-L6187` → after: `L7982-L7999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7982-L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L7982-L7999) · [Before (L6167-L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6167-L6187)

```diff
-       let {
-         tier: XV,
-         t: PV
-       } = VV;
-       const {
-         kind: tV,
-         short: pV
-       } = wV(XV), fV = kV(XV, LV), IV = PV(`${sj}${fV.key}`, {
-         ...fV.params,
-         name: PV(`${sj}${nV(XV).nameKey}`)
-       });
-       return (0, Sf.jsxs)("span", {
-         className: "Baf2IslandTier",
-         children: [(0, Sf.jsx)("span", {
-           className: gp()("Baf2IslandTierPip", {
-             Stage: "tier" !== tV
- ... (5 more removed lines; see GitHub link above)
+       switch (UU) {
+         case nU.d.PositionKind:
+         case nU.d.NormalKind:
+         case nU.d.TangentKind:
+         case nU.d.ColorKind:
+         case nU.d.MatricesIndicesKind:
+         case nU.d.MatricesIndicesExtraKind:
+         case nU.d.MatricesWeightsKind:
+         case nU.d.MatricesWeightsExtraKind:
+         case nU.d.UVKind:
+         case nU.d.UV2Kind:
+         case nU.d.UV3Kind:
+         case nU.d.UV4Kind:
+         case nU.d.UV5Kind:
+         case nU.d.UV6Kind:
+           return !0
+ ... (2 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6191-L6199` → after: `L8003-L8004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8003-L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L8003-L8004) · [Before (L6191-L6199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6191-L6199)

```diff
-       let {
-         note: XV,
-         className: PV,
-         t: tV
-       } = VV;
-       return (0, Sf.jsx)("p", {
-         className: gp()("Baf2IslandNote", PV),
-         children: cj(tV, XV.key, XV.names, XV.params)
-       })
+       const oU = Math.sqrt(UU.x * UU.x + UU.y * UU.y + UU.z * UU.z);
+       oU > 0 && (UU.x /= oU, UU.y /= oU, UU.z /= oU)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6204-L6296` → after: `L8008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L8008) · [Before (L6204-L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6204-L6296)

```diff
-       let {
-         message: XV,
-         arrivedAtMs: PV,
-         close: pV,
-         leave: fV
-       } = VV;
-       const IV = eI(),
-         {
-           t: SV
-         } = (0, bp.F)(),
-         gV = Kj(1e3),
-         jV = (0, tV.useRef)(null);
-       Oj(), (0, tV.useEffect)((() => {
-         var VV;
-         null === (VV = jV.current) || void 0 === VV || VV.focus()
-       }), []);
- ... (77 more removed lines; see GitHub link above)
+       return UU.x *= -1, UU
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6300-L6309` → after: `L8012-L8031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8012-L8031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L8012-L8031) · [Before (L6300-L6309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6300-L6309)

```diff
-       const XV = {};
-       for (const [PV, tV] of Object.entries(null !== VV && void 0 !== VV ? VV : {})) XV[PV] = tV < 0 ? pf(tV) : tV.toLocaleString("en-US");
-       return XV
-     }
- 
-     function hj(VV, XV) {
-       const PV = XV ? "touch" : "mouse";
-       return {
-         use: VV(`${Dj}lookUse_${PV}`),
-         Use: VV(`${Dj}lookUseStart_${PV}`)
+       if (UU.x * UU.x + UU.y * UU.y > .5) {
+         const oU = Math.abs(UU.x),
+           yU = Math.abs(UU.y);
+         if (oU > yU) {
+           const yU = Math.sign(UU.x);
+           UU.x = oU, UU.y *= -yU, UU.z *= -yU, UU.w *= yU
+         } else {
+           const oU = Math.sign(UU.y);
+           UU.x *= -oU, UU.y = yU, UU.z *= oU, UU.w *= -oU
+         }
+       } else {
+         const oU = Math.abs(UU.z),
+           yU = Math.abs(UU.w);
+         if (oU > yU) {
+           const yU = Math.sign(UU.z);
+           UU.x *= -yU, UU.y *= yU, UU.z = oU, UU.w *= -yU
+ ... (4 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6327-L6351` → after: `L8037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L8037) · [Before (L6327-L6351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6327-L6351)

```diff
-       let {
-         label: XV,
-         percent: PV,
-         progress: tV
-       } = VV;
-       return (0, Sf.jsxs)("span", {
-         className: "Baf2QuestStepBar",
-         children: [(0, Sf.jsx)("span", {
-           className: "Baf2QuestProgressBar",
-           role: "progressbar",
-           "aria-label": `${XV}: ${tV}`,
-           "aria-valuemin": 0,
-           "aria-valuemax": 100,
-           "aria-valuenow": PV,
-           children: (0, Sf.jsx)("span", {
-             className: "Baf2QuestProgressBarFill",
- ... (9 more removed lines; see GitHub link above)
+       UU.KqU(-UU.z, UU.w, UU.x, -UU.y)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6354-L6375` → after: `L8040-L8047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8040-L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L8040-L8047) · [Before (L6354-L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6354-L6375)

```diff
-     function Jj(VV) {
-       let {
-         chips: XV
-       } = VV;
-       return (0, Sf.jsx)("span", {
-         className: "Baf2QuestChips",
-         children: XV.map((VV => {
-           let [XV, PV, tV] = VV;
-           const pV = PV >= tV;
-           return (0, Sf.jsxs)("span", {
-             className: gp()("Baf2QuestChip", {
-               Met: pV
-             }),
-             children: [(0, Sf.jsx)(qj, {
-               item: XV
-             }), (0, Sf.jsx)("span", {
- ... (6 more removed lines; see GitHub link above)
+     function Wy(UU, oU) {
+       const yU = qU.cp.FromArrayToRef(oU.translation || [0, 0, 0], 0, qU.TmpVectors.cp[0]),
+         RU = qU.Quaternion.FromArrayToRef(oU.rotation || [0, 0, 0, 1], 0, qU.TmpVectors.Quaternion[0]),
+         DU = qU.Matrix.ComposeToRef(Ly, RU, yU, qU.TmpVectors.Matrix[0]),
+         VU = qU.cp.FromArrayToRef(UU.translation || [0, 0, 0], 0, qU.TmpVectors.cp[2]),
+         kU = qU.Quaternion.FromArrayToRef(UU.rotation || [0, 0, 0, 1], 0, qU.TmpVectors.Quaternion[1]),
+         MU = qU.Matrix.ComposeToRef(Ly, kU, VU, qU.TmpVectors.Matrix[1]);
+       DU.multiplyToRef(MU, MU), MU.decompose(void 0, RU, yU), yU.equalsWithEpsilon(ty, Ny.b) ? delete oU.translation : oU.translation = yU.LVU(), RU.equalsWithEpsilon(gy, Ny.b) ? delete oU.rotation : oU.rotation = RU.LVU(), oU.scale && delete oU.scale
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6379-L6390` → after: `L8051-L8055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8051-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L8051-L8055) · [Before (L6379-L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6379-L6390)

```diff
-       const {
-         key: PV,
-         params: tV
-       } = kV(XV, {
-         tier: "questChapter",
-         stage: "questChapterStage",
-         atomic: "questChapterAtomic"
-       });
-       return VV(`${Dj}${PV}`, {
-         ...tV,
-         name: VV(`${Dj}${nV(XV).nameKey}`)
-       })
+       if (!(oU instanceof TU.d)) return !1;
+       if (!(1 === oU.getChildren().length && 0 === UU.getChildren().length && UU.parent === oU)) return !1;
+       const yU = UU.iW(),
+         qU = UU instanceof xy.f && !yU.useRightHandedSystem ? Iy : Ly;
+       return !!oU.AT.equalsWithEpsilon(qU, Ny.b) || (GU.d.Warn(`Cannot collapse node ${UU.name} into parent node ${oU.name} with modified scaling.`), !1)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6394-L6423` → after: `L8059-L8063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8059-L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L8059-L8063) · [Before (L6394-L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6394-L6423)

```diff
-       let {
-         core: XV,
-         t: PV
-       } = VV;
-       const [tV, pV] = XV, fV = pV > 0 ? Math.floor(100 * tV / pV) : 100;
-       return (0, Sf.jsxs)("span", {
-         className: "Baf2QuestCore",
-         role: "progressbar",
-         "aria-label": PV(`${Dj}questCoreLabel`, {
-           have: String(tV),
-           need: String(pV)
-         }),
-         "aria-valuemin": 0,
-         "aria-valuemax": 100,
-         "aria-valuenow": fV,
-         children: [(0, Sf.jsx)("span", {
- ... (14 more removed lines; see GitHub link above)
+       if (UU instanceof Array) {
+         const oU = new Float32Array(UU);
+         return new Uint8Array(oU.buffer, oU.byteOffset, oU.byteLength)
+       }
+       return ArrayBuffer.isView(UU) ? new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength) : new Uint8Array(UU)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6426-L6448` → after: `L8066-L8071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8066-L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L8066-L8071) · [Before (L6426-L6448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6426-L6448)

```diff
-     function Mj(VV) {
-       let {
-         rows: XV,
-         t: PV
-       } = VV;
-       const tV = XV.filter((VV => VV.done)).length;
-       return (0, Sf.jsx)("span", {
-         className: "Baf2QuestSegments",
-         role: "progressbar",
-         "aria-label": PV(`${Dj}questStepsProgress`, {
-           done: String(tV),
-           total: String(XV.length)
-         }),
-         "aria-valuemin": 0,
-         "aria-valuemax": XV.length,
-         "aria-valuenow": tV,
- ... (7 more removed lines; see GitHub link above)
+     function fy(UU, oU) {
+       for (const [yU, qU] of Object.entries(UU)) {
+         const RU = oU[yU];
+         (Array.isArray(qU) && Array.isArray(RU) && Uq(qU, RU) || qU === RU) && delete UU[yU]
+       }
+       return UU
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6453-L6454` → after: `L8075-L8133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8075-L8133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L8075-L8133) · [Before (L6453-L6454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6453-L6454)

```diff
-       const PV = PV => VV.view.itemNames[PV] === XV.view.itemNames[PV];
-       return VV.t === XV.t && VV.extra === XV.extra && (null === VV.row.item || PV(VV.row.item)) && VV.row.madeFor.every(PV) && VV.row.also.every(PV) && uj()(VV.row, XV.row)
+       return UU.length === oU.length && UU.every(((UU, yU) => UU === oU[yU]))
+     }
+     const oq = new Map([
+       [Int8Array, (UU, oU, yU) => UU.setInt8(oU, yU)],
+       [Uint8Array, (UU, oU, yU) => UU.setUint8(oU, yU)],
+       [Uint8ClampedArray, (UU, oU, yU) => UU.setUint8(oU, yU)],
+       [Int16Array, (UU, oU, yU) => UU.setInt16(oU, yU, !0)],
+       [Uint16Array, (UU, oU, yU) => UU.setUint16(oU, yU, !0)],
+       [Int32Array, (UU, oU, yU) => UU.setInt32(oU, yU, !0)],
+       [Uint32Array, (UU, oU, yU) => UU.setUint32(oU, yU, !0)],
+       [Float32Array, (UU, oU, yU) => UU.setFloat32(oU, yU, !0)],
+       [Float64Array, (UU, oU, yU) => UU.setFloat64(oU, yU, !0)]
+     ]);
+     class yq {
+       writeTypedArray(UU) {
+         this._checkGrowBuffer(UU.byteLength);
+ ... (43 more added lines; see GitHub link above)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6458-L6515` → after: `L8137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L8137) · [Before (L6458-L6515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6458-L6515)

```diff
-       let {
-         row: XV,
-         view: PV,
-         t: tV,
-         extra: pV
-       } = VV;
-       const {
-         isTouchScreen: fV
-       } = (0, fp.k)(["isTouchScreen"]), IV = XV.item ? function(VV, XV, PV) {
-         return 1 !== PV && vj.has(VV) ? cp(XV) : null
-       }(XV.key, XV.item, XV.total) : null, SV = IV ? tV(IV) : XV.item ? Qj(tV, PV.itemNames[XV.item], XV.item) : "", gV = XV.also.map((VV => Qj(tV, PV.itemNames[VV], VV))), jV = gV.join(", "), ZV = function(VV, XV) {
-         var PV;
-         return XV.length < 2 ? null !== (PV = XV[0]) && void 0 !== PV ? PV : "" : VV(`${Dj}listAnd`, {
-           rest: XV.slice(0, -1).join(VV(`${Dj}listComma`)),
-           last: XV[XV.length - 1]
-         })
- ... (42 more removed lines; see GitHub link above)
+       return UU % 4 === 0 ? 4 : UU % 2 === 0 ? 2 : 1
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6534-L6535` → after: `L8140-L8141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8140-L8141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L8140-L8141) · [Before (L6534-L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6534-L6535)

```diff
-       constructor(VV, XV, PV) {
-         this.requests = VV, this.quests = XV, this.toasts = PV
+       constructor() {
+         this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6537-L6551` → after: `L8143-L8204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8143-L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L8143-L8204) · [Before (L6537-L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6537-L6551)

```diff
-       next() {
-         const VV = function(VV) {
-             return rV[(rV.indexOf(VV) + 1) % rV.length]
-           }(this.quests.get().tutorial),
-           XV = this.quests.setTutorial(VV);
-         this.requests.send("baf2Tutorial", {
-           baf2TutorialMode: VV,
-           baf2TutorialSeq: XV
-         }), this.toasts.show({
-           baf2ToastText: [(0, qV.qe)({
-             translationKey: XZ[VV]
-           }, qV.L.whiteUiText)],
-           baf2ToastMs: 3e3,
-           baf2ToastStyle: "baf2ToastInfo"
-         })
+       generateBinary(UU) {
+         let oU = 0;
+         this._bufferViewToData.forEach((UU => {
+           oU += UU.byteLength
+         }));
+         const yU = new yq(oU),
+           qU = Array.from(this._bufferViewToData.keys()).sort(((UU, oU) => qq(oU.byteLength) - qq(UU.byteLength)));
+         for (const RU of qU) {
+           RU.byteOffset = yU.byteOffset, UU.push(RU);
+           const oU = UU.length - 1,
+             qU = this.getPropertiesWithBufferView(RU);
+           for (const UU of qU) UU.bufferView = oU;
+           yU.writeTypedArray(this._bufferViewToData.get(RU)), this._bufferViewToData.delete(RU)
+         }
+         return yU.getOutputData()
+       }
+ ... (46 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6554-L6557` → after: `L8207-L8738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8207-L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L8207-L8738) · [Before (L6554-L6557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6554-L6557)

```diff
- 
-     function tZ(VV, XV) {
-       let [PV, tV] = XV;
-       return VV(`${Dj}${PV}`, oj(tV))
+     var Dq = yU(43587);
+     (0, Dq.g)();
+     var Vq = yU(43821);
+     (0, Vq.d)();
+     var kq = yU(43636),
+       Mq = yU(44460);
+     (0, Mq.h)();
+     let Zq = (() => {
+       var UU;
+       let oU, yU, qU = [],
+         RU = [],
+         DU = [],
+         VU = [];
+       return UU = class {
+         get influence() {
+           return this._influence
+ ... (516 more added lines; see GitHub link above)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6560-L6562` → after: `L8741-L8828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8741-L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L8741-L8828) · [Before (L6560-L6562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6560-L6562)

```diff
-     function pZ(VV) {
-       let [XV, PV] = VV;
-       return XV + JSON.stringify(PV)
+     function pq(UU, oU, yU, DU, VU, kU) {
+       const MU = {
+           attributes: {},
+           influence: UU.influence,
+           name: UU.name
+         },
+         ZU = oU.geometry;
+       if (!ZU) return RU.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), MU;
+       const TU = kU ? -1 : 1,
+         hU = qU.cp.Zero();
+       let PU, pU;
+       if (UU.hasPositions) {
+         const DU = UU.getPositions(),
+           kU = ZU.getVerticesData(nU.d.PositionKind);
+         if (kU) {
+           const UU = new Float32Array(kU.length),
+ ... (72 more added lines; see GitHub link above)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6564-L6573` → after: `L8830-L8863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8830-L8863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L8830-L8863) · [Before (L6564-L6573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6564-L6573)

```diff
- 
-     function fZ(VV) {
-       let {
-         goal: XV,
-         t: PV
-       } = VV;
-       return XV ? (0, Sf.jsx)("span", {
-         className: "Baf2BookGoal",
-         children: PV(`${Dj}${XV}`)
-       }) : null
+     var mq = yU(56015);
+     class Cq {}
+     Cq.DEFAULT_COLOR = dU.d.White(), Cq.DEFAULT_WIDTH_ATTENUATED = 1, Cq.DEFAULT_WIDTH = .1;
+     var wq = yU(44455);
+     class Kq {
+       constructor(UU) {
+         this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = UU
+       }
+       moveTo(UU, oU) {
+         this._currentPath = new wq.g(UU, oU), this._tempPaths.push(this._currentPath)
+       }
+       lineTo(UU, oU) {
+         this._currentPath.addLineTo(UU, oU)
+       }
+       quadraticCurveTo(UU, oU, yU, qU) {
+         this._currentPath.addQuadraticCurveTo(UU, oU, yU, qU, this._resolution)
+ ... (18 more added lines; see GitHub link above)
```
