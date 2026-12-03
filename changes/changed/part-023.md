# Changed — Bundle Modifications Report (Part 023 / 090)

- **Updated at**: `2026-12-04T01:06 JST`
- **Part**: `23 / 90` (**293** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 3. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L71-L217` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L8-L20) · [Before (L71-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L71-L217)

```diff
-     const qU = 130,
-       RU = {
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
+     var tU = FU(43867),
+       aU = FU(56706);
+     class gU {
+       constructor(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.maxDepth = FU, this.adU = [], this._maxBlockCapacity = uU || 64, this._selectionContent = new tU.e(1024), this._creationFunc = UU
+       }
+       update(UU, uU, FU) {
+         aU.c._CreateBlocks(UU, uU, FU, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
+       }
+       npU(UU) {
+         for (let uU = 0; uU < this.blocks.length; uU++) {
+           this.blocks[uU].addEntry(UU)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L220-L237` → after: `L23-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L23-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L23-L48) · [Before (L220-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L220-L237)

```diff
-   },
-   42124: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => DU,
-       c: () => ZU,
-       g: () => MU,
-       j: () => VU
-     });
-     var qU = yU(236);
-     const RU = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2" … [truncated]
-       DU = "PetRoot";
-     let VU = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
-       kU = RU;
-     new Map, new Map;
- 
-     function MU(UU) {
- ... (2 more removed lines; see GitHub link above)
+       VY(UU) {
+         for (let uU = 0; uU < this.blocks.length; uU++) {
+           this.blocks[uU].removeEntry(UU)
+         }
+       }
+       select(UU, uU) {
+         this._selectionContent.reset();
+         for (let FU = 0; FU < this.blocks.length; FU++) {
+           this.blocks[FU].select(UU, this._selectionContent, uU)
+         }
+         return uU ? this._selectionContent.concat(this.adU) : this._selectionContent.concatWithNoDuplicate(this.adU), this._selectionContent
+       }
+       intersects(UU, uU, FU) {
+         this._selectionContent.reset();
+         for (let tU = 0; tU < this.blocks.length; tU++) {
+           this.blocks[tU].intersects(UU, uU, this._selectionContent, FU)
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L239-L242` → after: `L50-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L50-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L50-L54) · [Before (L239-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L239-L242)

```diff
- 
-     function ZU(UU) {
-       var oU;
-       return null !== (oU = (0, qU.e)(kU, UU)) && void 0 !== oU ? oU : null
+     gU.CreationFuncForMeshes = (UU, uU) => {
+       const FU = UU.nD();
+       !UU.isBlocked && FU.boundingBox.intersectsMinMax(uU.YNU, uU.wNU) && uU.entries.push(UU)
+     }, gU.CreationFuncForSubMeshes = (UU, uU) => {
+       UU.nD().boundingBox.intersectsMinMax(uU.YNU, uU.wNU) && uU.entries.push(UU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L245` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L57) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L245)

```diff
-   42153: (UU, oU, yU) => {
+   56706: (UU, uU, FU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L247-L250` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L59) · [Before (L247-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L247-L250)

```diff
-       c: () => kU,
-       e: () => ZU,
-       h: () => MU,
-       i: () => TU
+       c: () => gU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L252-L255` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L61-L62) · [Before (L252-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L252-L255)

```diff
-     var qU = yU(236),
-       RU = yU(3444),
-       DU = yU(42159);
-     const VU = ["hat", "head"];
+     var tU = FU(40401),
+       aU = FU(44081);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L257-L293` → after: `L64-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L64-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L64-L87) · [Before (L257-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L257-L293)

```diff
-       constructor() {
-         this.pose = {
-           pos: [0, 0, 0],
-           yaw: 0,
-           mode: "flying",
-           seated: !1,
-           clip: void 0
-         }, this.HC = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
-       }
-       step(UU) {
-         var oU;
-         const {
-           feet: yU,
-           heading: qU,
-           tuning: RU
-         } = UU, DU = Math.min(Math.max(UU.dt, 0), .1), {
- ... (21 more removed lines; see GitHub link above)
+       constructor(UU, uU, FU, tU, aU, gU) {
+         this.entries = [], this.gdU = new Array, this._capacity = FU, this._depth = tU, this._maxDepth = aU, this._creationFunc = gU, this._minPoint = UU, this._maxPoint = uU, this.gdU.push(UU.clone()), this.gdU.push(uU.clone()), this.gdU.push(UU.clone()), this.gdU[2].x = uU.x, t … [truncated]
+       }
+       get capacity() {
+         return this._capacity
+       }
+       get YNU() {
+         return this._minPoint
+       }
+       get wNU() {
+         return this._maxPoint
+       }
+       addEntry(UU) {
+         if (this.blocks)
+           for (let uU = 0; uU < this.blocks.length; uU++) {
+             this.blocks[uU].addEntry(UU)
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L295-L297` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L89-L90) · [Before (L295-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L295-L297)

```diff
-         const CU = qU + RU.yawOffset;
-         var wU;
-         return this.started ? VU.yaw += ((wU = CU - VU.yaw) - 2 * Math.PI * Math.round(wU / (2 * Math.PI))) * Math.min(8 * DU, 1) : VU.yaw = CU, this.started = !0, VU.seated = "perched" === nU && this.perchLocked, VU.clip = null === (oU = RU.clips) || void 0 === oU ? void 0 : oU[ … [truncated]
+         const uU = this.entries.indexOf(UU);
+         uU > -1 && this.entries.splice(uU, 1)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L299-L300` → after: `L92-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L92-L96) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L299-L300)

```diff
-       reset() {
-         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
+       addEntries(UU) {
+         for (let uU = 0; uU < UU.length; uU++) {
+           const FU = UU[uU];
+           this.addEntry(FU)
+         }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L302-L303` → after: `L98-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L98-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L98-L107) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L302-L303)

```diff
-       WU(UU) {
-         return "perched" === UU ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
+       select(UU, uU, FU) {
+         if (aU.b.IsInFrustum(this.gdU, UU)) {
+           if (this.blocks) {
+             for (let tU = 0; tU < this.blocks.length; tU++) {
+               this.blocks[tU].select(UU, uU, FU)
+             }
+             return
+           }
+           FU ? uU.concat(this.entries) : uU.concatWithNoDuplicate(this.entries)
+         }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L305-L317` → after: `L109-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L109-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L109-L144) · [Before (L305-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L305-L317)

```diff
-     }
- 
-     function MU(UU, oU) {
-       return UU.bobAmplitude * Math.sin(2 * Math.PI * UU.bobHz * oU)
-     }
- 
-     function ZU(UU, oU) {
-       let yU = DU.h;
-       for (const kU of VU) {
-         const VU = UU[kU];
-         if (void 0 === VU) continue;
-         const MU = (0, qU.e)(DU.d[kU], VU);
-         void 0 !== MU && MU > yU && !nU((0, qU.e)(RU.g[kU], VU), oU) && (yU = MU)
+       intersects(UU, uU, FU, tU) {
+         if (aU.b.IntersectsSphere(this._minPoint, this._maxPoint, UU, uU)) {
+           if (this.blocks) {
+             for (let aU = 0; aU < this.blocks.length; aU++) {
+               this.blocks[aU].intersects(UU, uU, FU, tU)
+             }
+             return
+           }
+           tU ? FU.concat(this.entries) : FU.concatWithNoDuplicate(this.entries)
+         }
+       }
+       intersectsRay(UU, uU) {
+         if (UU.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
+           if (this.blocks) {
+             for (let FU = 0; FU < this.blocks.length; FU++) {
+               this.blocks[FU].intersectsRay(UU, uU)
+ ... (20 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L336` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L148) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L336)

```diff
-   42131: (UU, oU, yU) => {
+   56708: (UU, uU, FU) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L338` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L150) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L338)

```diff
-       e: () => DU
+       c: () => AU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L340-L348` → after: `L152-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L152-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L152-L198) · [Before (L340-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L340-L348)

```diff
-     var qU = yU(39972),
-       RU = yU(40778);
- 
-     function DU(UU, oU) {
-       var yU;
-       UU.blendMode = oU.blendMode, UU.minLifeTime = oU.minLifeTime, UU.maxLifeTime = oU.maxLifeTime, UU.minSize = oU.minSize, UU.maxSize = oU.maxSize, UU.minEmitPower = oU.minEmitPower, UU.maxEmitPower = oU.maxEmitPower;
-       const DU = null !== (yU = oU.gravity) && void 0 !== yU ? yU : [0, 0, 0];
-       UU.gravity = new qU.cp(DU[0], DU[1], DU[2]);
-       for (const qU of oU.colorGradients) UU.addColorGradient(qU.timeFraction, (0, RU.h)(qU.minColor), qU.maxColor ? (0, RU.h)(qU.maxColor) : void 0)
+     var tU = FU(43850),
+       aU = FU(40401),
+       gU = FU(44211),
+       pU = FU(56651),
+       nU = FU(43929),
+       NU = FU(40425),
+       dU = FU(56697);
+     class AU {
+       constructor(UU) {
+         this.name = nU.e.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new pU.A(aU.p.Zero(), new aU.p(1, 1, 1)), (UU = UU || NU.e.LastCreatedScene) && (this.de = UU, this.de.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.de.getActiveSubMeshCandidat … [truncated]
+       }
+       register() {
+         this.de.onMeshRemovedObservable.add((UU => {
+           const uU = this.de.selectionOctree;
+           if (void 0 !== uU && null !== uU) {
+             const FU = uU.adU.indexOf(UU); - 1 !== FU && uU.adU.splice(FU, 1)
+ ... (31 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L351` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L224) · [Before (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L351)

```diff
-   41731: (UU, oU, yU) => {
+   56651: (UU, uU, FU) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L353-L354` → after: `L226-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L226-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L226-L228) · [Before (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L353-L354)

```diff
-       d: () => eU,
-       h: () => rU,
+       A: () => oU,
+       c: () => zU,
+       g: () => LU,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L358` → after: `L233-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L233-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L233-L235) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L358)

```diff
-       p: () => FU
+       r: () => GU,
+       t: () => hU,
+       x: () => PU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L360-L374` → after: `L237-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L237-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L237-L243) · [Before (L360-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L360-L374)

```diff
-     var qU = yU(390),
-       RU = yU(41749),
-       DU = yU(4427),
-       VU = yU(4434),
-       kU = yU(41733),
-       MU = yU(41740),
-       ZU = yU(21),
-       nU = yU(116),
-       TU = yU(4594),
-       hU = yU(99),
-       PU = yU(138),
-       pU = yU(38),
-       mU = yU(364),
-       CU = yU(5448),
-       wU = yU(128);
+     var tU = FU(40409),
+       aU = FU(40401),
+       gU = FU(40417),
+       pU = FU(44073),
+       nU = FU(43899),
+       NU = FU(40425),
+       dU = FU(43952);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L376-L377` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L245) · [Before (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L376-L377)

```diff
-       no_adapter: "start_no_adapter",
-       device: "device_failed"
+       internalPickerForMesh: void 0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L379-L435` → after: `L247-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L247-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L247-L430) · [Before (L379-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L379-L435)

```diff
- 
-     function FU(UU) {
-       var oU;
-       const yU = null !== (oU = nU.currentUrl.getSearchParam(UU)) && void 0 !== oU ? oU : pU.k.getItem(UU);
-       return null === yU || void 0 === yU || "" === yU ? null : "0" !== yU && "false" !== yU && !1 !== yU && 0 !== yU
-     }
-     async function eU(UU, oU) {
-       (0, DU.r)(null);
-       const yU = (0, VU.m)((0, VU.i)(oU.useWebGpu, !0));
-       (0, hU.setWebGpuRequested)("lite" === yU.requested && (0, hU.getWebGpuSupported)());
-       const kU = (0, VU.d)(yU.source);
-       null !== kU && console.info(`Renderer: ${yU.requested} from ${kU}`), null !== yU.fallbackReason && console.warn(`Renderer: ${yU.fallbackReason}`);
-       let nU = yU.fallbackReason;
-       if ("webgl2" !== yU.choice) {
-         const kU = await async function(UU, oU, yU, VU) {
-           const kU = await (0, hU.probeWebGpuAdapter)();
- ... (41 more removed lines; see GitHub link above)
+     class oU {
+       constructor(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
+           aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tU.d;
+         this.origin = UU, this.direction = uU, this.length = FU, this.epsilon = aU
+       }
+       clone() {
+         return new oU(this.origin.clone(), this.direction.clone(), this.length)
+       }
+       intersectsBoxMinMax(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const tU = oU._TmpVector3[0].lFU(UU.x - FU, UU.y - FU, UU.z - FU),
+           aU = oU._TmpVector3[1].lFU(uU.x + FU, uU.y + FU, uU.z + FU);
+         let gU, pU, nU, NU, dU = 0,
+           AU = Number.MAX_VALUE;
+         if (Math.abs(this.direction.x) < 1e-7) {
+ ... (168 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L439-L450` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L434-L437) · [Before (L439-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L439-L450)

```diff
-     function lU() {
-       return Promise.all([yU.e(315), yU.e(316), yU.e(313), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(325), yU.e(338), yU.e(324), yU.e(318), yU.e(319), yU.e(301), yU.e(0)]).then((() => yU(55991)))
-     }
-     async function sU() {
-       return (await lU()).createSceneParticleSystem
-     }
-     async function rU() {
-       Promise.all([yU.e(315), yU.e(654)]).then((() => yU(56073))).then((UU => {
-         UU.installImageBitmapTextureLoader()
-       })).catch((() => {}));
-       const [UU, oU] = await Promise.all([lU(), Promise.all([yU.e(315), yU.e(316), yU.e(313), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(325), yU.e(338), yU.e(324), yU.e(318), yU.e(319), yU.e(301), yU.e(0)]).then((() => yU(56077))), Promise.all([yU.e(315), yU.e(3 … [truncated]
-       return (0, kU.d)(oU.SkyMaterial), UU.default
+     function WU(UU, uU, FU, tU, aU) {
+       let gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const pU = oU.Zero();
+       return KU(UU, uU, FU, tU, pU, aU, gU), pU
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L453-L454` → after: `L440-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L440-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L440-L454) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L453-L454)

```diff
-     function aU(UU) {
-       return "lite" === (0, VU.m)((0, VU.i)(UU, !1)).choice && (0, hU.getWebGpuSupported)() && !pU.k.getItem(wU.H)
+     function KU(UU, uU, FU, tU, gU, pU) {
+       let nU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         NU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       const dU = UU.uL();
+       if (!pU && !(pU = UU.activeCamera) && !(pU = UU.cameraToUseForPointers)) return UU;
+       const AU = pU.viewport,
+         oU = dU.getRenderHeight(),
+         {
+           x: WU,
+           y: KU,
+           width: xU,
+           height: LU
+         } = AU.toGlobal(dU.getRenderWidth(), oU),
+         eU = 1 / dU.getHardwareScalingLevel();
+       return uU = uU * eU - WU, FU = FU * eU - (oU - KU - LU), gU.update(uU, FU, xU, LU, tU || aU.e.IdentityReadOnly, nU ? aU.e.IdentityReadOnly : pU.getViewMatrix(), pU.getProjectionMatrix(), NU), UU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L457-L460` → after: `L457-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L457-L459) · [Before (L457-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L457-L460)

```diff
-     function OU(UU) {
-       aU(UU) || rU().catch((UU => {
-         console.warn("Failed to prefetch noa's Babylon backend.", UU)
-       }))
+     function xU(UU, uU, FU, tU) {
+       const aU = oU.Zero();
+       return LU(UU, uU, FU, aU, tU), aU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L463-L468` → after: `L462-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L462-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L462-L476) · [Before (L463-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L463-L468)

```diff
-     function JU(UU) {
-       (0, CU.f)((() => {
-         aU(UU) ? (0, DU.h)().load().catch((UU => {
-           console.warn("Failed to prefetch the Lite renderer.", UU)
-         })) : OU(UU)
-       }))
+     function LU(UU, uU, FU, tU, gU) {
+       if (!nU.b) return UU;
+       const pU = UU.uL();
+       if (!gU && !(gU = UU.activeCamera) && !(gU = UU.cameraToUseForPointers)) throw new Error("Active camera not set");
+       const NU = gU.viewport,
+         dU = pU.getRenderHeight(),
+         {
+           x: AU,
+           y: oU,
+           width: WU,
+           height: KU
+         } = NU.toGlobal(pU.getRenderWidth(), dU),
+         xU = aU.e.Identity(),
+         LU = 1 / pU.getHardwareScalingLevel();
+       return uU = uU * LU - AU, FU = FU * LU - (dU - oU - KU), tU.update(uU, FU, WU, KU, xU, xU, gU.getProjectionMatrix()), UU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L480-L482` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L479-L480) · [Before (L480-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L480-L482)

```diff
-     function VU(UU) {
-       var oU;
-       return null !== (oU = UU.parentElement) && void 0 !== oU ? oU : UU
+     function eU(UU, uU, FU, tU, aU, gU, pU, nU) {
+       return bU(UU, FU, tU, uU(tU, FU.enableDistantPicking), aU, gU, pU, nU)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L485-L489` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L483-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L483-L485) · [Before (L485-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L485-L489)

```diff
-     function kU(UU, oU) {
-       if (UU.clientWidth <= 0 || UU.clientHeight <= 0 || RU.d.isHeld()) return null;
-       const yU = (0, DU.l)(),
-         [VU, kU] = oU.size(yU);
-       return (0, DU.n)(VU, kU, yU, qU.e.get("clientEscMenuOptions").pixelScale)
+     function bU(UU, uU, FU, tU, aU, gU, pU, nU) {
+       const NU = uU.intersects(tU, aU, pU, gU, FU, nU);
+       return NU && NU.hit ? !aU && null != UU && NU.distance >= UU.distance ? null : NU : null
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L499-L501` → after: `L488-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L488-L489) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L499-L501)

```diff
-     function RU(UU) {
-       let oU = 0;
-       return UU > 5 && (oU = .12 * Math.min(UU - 5, 15), UU > 20 && (oU += .01 * (UU - 20))), 1.4 + oU
+     function qU(UU, uU) {
+       return "InstancedLinesMesh" === UU || "LinesMesh" === UU ? uU.intersectionThreshold : 0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L522` → after: `L493-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L493-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L493-L502) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L522)

```diff
-       return !1 !== UU && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
+       const uU = UU.getClassName();
+       if ("GreasedLineMesh" === uU) return {
+         rawBoundingInfo: null,
+         intersectionThreshold: 0
+       };
+       const FU = UU.rawBoundingInfo;
+       return {
+         rawBoundingInfo: FU,
+         intersectionThreshold: FU ? qU(uU, UU) : 0
+       }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L525-L526` → after: `L505-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L505-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L505-L507) · [Before (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L525-L526)

```diff
-     function ZU(UU, oU) {
-       return null !== UU && void 0 !== UU ? UU : oU
+     function vU(UU, uU, FU, tU, aU) {
+       const gU = UU(FU, uU.enableDistantPicking);
+       return gU.intersectsSphere(tU.KdU, aU) && gU.intersectsBox(tU.boundingBox, aU) ? gU : null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L529-L530` → after: `L510-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L510-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L510-L550) · [Before (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L529-L530)

```diff
-     function nU(UU, oU, yU) {
-       return oU && !yU ? Math.max(1, UU / kU) : 1
+     function iU(UU, uU, FU, tU, gU, pU) {
+       let NU = null;
+       const dU = !!(UU.activeCameras && UU.activeCameras.length > 1 && UU.cameraToUseForPointers !== UU.activeCamera),
+         oU = UU.cameraToUseForPointers || UU.activeCamera,
+         WU = AU.internalPickerForMesh || eU,
+         KU = WU === eU;
+       for (let nU = 0; nU < UU.meshes.length; nU++) {
+         const AU = UU.meshes[nU];
+         if (FU) {
+           if (!FU(AU, -1)) continue
+         } else if (!AU.isEnabled() || !AU.isVisible || !AU.oe) continue;
+         const xU = dU && AU.isWorldMatrixCameraDependent(),
+           LU = AU.computeWorldMatrix(xU, oU);
+         if (AU.hasThinInstances && AU.saU) {
+           const UU = WU(NU, uU, AU, LU, !0, !0, pU);
+           if (UU) {
+ ... (25 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L535-L578` → after: `L554-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L554-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L554-L592) · [Before (L535-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L535-L578)

```diff
-       const DU = UU.YG.zRU(yU),
-         VU = DU.offset;
-       VU[0] = VU[1] = VU[2] = 0;
-       const kU = UU.YG.zRU(oU);
-       if (RU || !kU || !DU.mesh.isEnabled() || !DU.mesh.isVisible) return 1;
-       const MU = UU.YG.iUU(yU).poU,
-         ZU = UU.camera.moU(),
-         nU = UU.camera.aoU(),
-         hU = ZU[0] - MU[0],
-         PU = ZU[1] - MU[1],
-         pU = ZU[2] - MU[2];
-       if (-(nU[0] * hU + nU[1] * PU + nU[2] * pU) <= 0 || Math.hypot(hU, PU, pU) < .1) return 1;
-       const mU = UU.bT.iW().getFrameId();
-       let CU = TU.get(kU);
-       if (CU || (CU = {
-           frame: -1,
- ... (28 more removed lines; see GitHub link above)
+       if (!nU.b) return null;
+       const gU = [],
+         pU = !!(UU.activeCameras && UU.activeCameras.length > 1 && UU.cameraToUseForPointers !== UU.activeCamera),
+         NU = UU.cameraToUseForPointers || UU.activeCamera,
+         dU = AU.internalPickerForMesh || eU,
+         oU = dU === eU;
+       for (let nU = 0; nU < UU.meshes.length; nU++) {
+         const AU = UU.meshes[nU];
+         if (FU) {
+           if (!FU(AU, -1)) continue
+         } else if (!AU.isEnabled() || !AU.isVisible || !AU.oe) continue;
+         const WU = pU && AU.isWorldMatrixCameraDependent(),
+           KU = AU.computeWorldMatrix(WU, NU);
+         if (AU.hasThinInstances && AU.saU) {
+           if (dU(null, uU, AU, KU, !0, !0, tU)) {
+             const {
+ ... (23 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L581-L586` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L595-L598) · [Before (L581-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L581-L586)

```diff
-     function PU(UU, oU) {
-       const {
-         mesh: yU,
-         offset: qU
-       } = UU.YG.zRU(oU), DU = UU.YG.iUU(oU).poU, VU = DU[0] + qU[0], kU = DU[1] + qU[1], MU = DU[2] + qU[2];
-       (0, RU.q)(yU, VU, kU, MU)
+     function GU(UU, uU, FU, tU, gU, pU) {
+       if (!nU.b) return null;
+       const NU = iU(UU, (tU => (UU._tempPickingRay || (UU._tempPickingRay = oU.Zero()), KU(UU, uU, FU, tU, UU._tempPickingRay, pU || null), UU._tempPickingRay)), tU, gU, !0);
+       return NU && (NU.ray = WU(UU, uU, FU, aU.e.Identity(), pU || null)), NU
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L599-L610` → after: `L601-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L601-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L601-L603) · [Before (L599-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L599-L610)

```diff
-     function MU(UU) {
-       return `\n\t\t\t\t${(0,kU.C)(UU,"mat2","rotate",[{name:"ang",type:"float"}],`\
-       n\ t\ t\ t\ t\ t$ {
-         (0, kU.F)(UU, "float", "s", "sin(ang)")
-       }\
-       n\ t\ t\ t\ t\ t$ {
-         (0, kU.F)(UU, "float", "c", "cos(ang)")
-       }\
-       n\ t\ t\ t\ t\ treturn $ {
-         (0, kU.p)(UU, "mat2", "c", "s", "-s", "c")
-       };\
-       n\ t\ t\ t\ t`)}\n\t\t\t`
+     function PU(UU, uU, FU, tU, gU, pU, nU) {
+       const NU = iU(UU, ((tU, aU) => (UU._tempPickingRay || (UU._tempPickingRay = oU.Zero()), KU(UU, uU, FU, tU, UU._tempPickingRay, pU || null, !1, aU), UU._tempPickingRay)), tU, gU, !1, nU);
+       return NU && (NU.ray = WU(UU, uU, FU, aU.e.Identity(), pU || null)), NU
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L613-L617` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L606-L608) · [Before (L613-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L613-L617)

```diff
-     function ZU(UU, oU) {
-       let yU = (0, kU.Hb)(UU, "skele" + (oU - 1));
-       for (let RU = oU - 2; RU >= 0; RU--) yU = (0, kU.vb)(UU, `boneIdx == ${RU}`, (0, kU.Hb)(UU, `skele${RU}`), yU);
-       const qU = "bone.yz + rotate(bone.x) * pivot - pivot";
-       return `\n\t\t\t\t${(0,kU.F)(UU,"int","boneIdx",(0,kU.Cb)(UU,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,kU.F)(UU,"vec3","bone",yU)}\n\t\t\t\t${(0,kU.F)(UU,"vec2","pivot",(0,kU.p)(UU,"vec2","0.0",`${(0,kU.Ob)(UU,"position")}.z`))}\n\t\t\t\t${(0,kU.bb)(UU)?`posit … [truncated]
+     function hU(UU, uU, FU, tU, gU) {
+       const pU = iU(UU, (FU => (UU._pickWithRayInverseMatrix || (UU._pickWithRayInverseMatrix = aU.e.Identity()), FU.invertToRef(UU._pickWithRayInverseMatrix), UU._cachedRayForTransform || (UU._cachedRayForTransform = oU.Zero()), oU.TransformToRef(uU, UU._pickWithRayInverseMatrix … [truncated]
+       return pU && (pU.ray = uU), pU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L620-L621` → after: `L611-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L611-L612) · [Before (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L620-L621)

```diff
-     function nU(UU) {
-       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,kU.p)(UU,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
+     function EU(UU, uU, FU, tU, aU, gU) {
+       return sU(UU, (tU => WU(UU, uU, FU, tU, aU || null)), tU, gU)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L720-L721` → after: `L615-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L615-L616) · [Before (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L720-L721)

```diff
-     function kU(UU) {
-       VU = UU
+     function yU(UU, uU, FU, tU) {
+       return sU(UU, (FU => (UU._pickWithRayInverseMatrix || (UU._pickWithRayInverseMatrix = aU.e.Identity()), FU.invertToRef(UU._pickWithRayInverseMatrix), UU._cachedRayForTransform || (UU._cachedRayForTransform = oU.Zero()), oU.TransformToRef(uU, UU._pickWithRayInverseMatrix, UU … [truncated]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L724-L726` → after: `L619-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L619-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L619-L627) · [Before (L724-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L724-L726)

```diff
-     function MU(UU) {
-       if (!VU) throw new Error("No SkyMaterial: WebGL2's backend installs it");
-       return new VU("sky", UU)
+     function cU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
+         tU = arguments.length > 3 ? arguments[3] : void 0,
+         gU = arguments.length > 4 ? arguments[4] : void 0;
+       tU || (tU = UU.getWorldMatrix()), uU.length = FU, gU ? uU.origin.XM(gU) : uU.origin.XM(UU.position);
+       const pU = aU.m.tL[2];
+       pU.set(0, 0, UU._scene.useRightHandedSystem ? -1 : 1);
+       const nU = aU.m.tL[3];
+       return aU.p.TransformNormalToRef(pU, tU, nU), aU.p.NormalizeToRef(nU, uU.direction), uU
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L729-L737` → after: `L630-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L630-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L630-L640) · [Before (L729-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L729-L737)

```diff
-     function ZU(UU, oU, yU) {
-       if (!(0, qU.d)(UU)) return void UU.material.forceCompilation(UU, oU);
-       const VU = () => {
-         if (UU.FQ()) return void DU.delete(UU);
-         const qU = (0, RU.fb)(UU.material);
-         if (![null === qU || void 0 === qU ? void 0 : qU.diffuseTexture, null === qU || void 0 === qU ? void 0 : qU.opacityTexture, null === qU || void 0 === qU ? void 0 : qU.emissiveTexture, null === qU || void 0 === qU ? void 0 : qU.reflectionTexture].every((UU => !UU || yU.pre … [truncated]
-         DU.delete(UU), oU()
-       };
-       VU()
+     function zU(UU, uU) {
+       uU && (uU.prototype.getForwardRay = function() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
+           uU = arguments.length > 1 ? arguments[1] : void 0,
+           FU = arguments.length > 2 ? arguments[2] : void 0;
+         return cU(this, new oU(aU.p.Zero(), aU.p.Zero(), UU), UU, uU, FU)
+       }, uU.prototype.getForwardRayToRef = function(UU) {
+         return cU(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
+       }), UU && (dU.e._IsPickingAvailable = !0, UU.prototype.createPickingRay = function(UU, uU, FU, tU) {
+         return WU(this, UU, uU, FU, tU, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
+       })
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L740` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L644) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L740)

```diff
-   41855: (UU, oU, yU) => {
+   56645: (UU, uU, FU) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L742-L752` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L646) · [Before (L742-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L742-L752)

```diff
-       c: () => IU,
-       d: () => Uo,
-       h: () => dU,
-       j: () => ho,
-       m: () => Mo,
-       n: () => ko,
-       p: () => SU,
-       r: () => iU,
-       u: () => uU,
-       x: () => Do,
-       y: () => Po
+       d: () => gU.A
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L754-L817` → after: `L648-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L648-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L648-L684) · [Before (L754-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L754-L817)

```diff
-     var qU = yU(1440),
-       RU = yU(1510),
-       DU = yU(390),
-       VU = yU(718),
-       kU = yU(2516),
-       MU = yU(1727),
-       ZU = yU(5848),
-       nU = yU(5864),
-       TU = yU(2794),
-       hU = yU(40157),
-       PU = yU(40151),
-       pU = yU(40824),
-       mU = yU(40418),
-       CU = yU(40281),
-       wU = yU(40077),
-       KU = yU(41862),
- ... (48 more removed lines; see GitHub link above)
+     var tU = FU(43850),
+       aU = FU(43972),
+       gU = FU(56651);
+     let pU = !1;
+     pU || (pU = !0, (0, gU.c)(tU.g, aU.d), tU.g.prototype.createPickingRayToRef = function(UU, uU, FU, tU, aU) {
+       let pU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         nU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+       return (0, gU.l)(this, UU, uU, FU, tU, aU, pU, nU)
+     }, tU.g.prototype.createPickingRayInCameraSpace = function(UU, uU, FU) {
+       return (0, gU.j)(this, UU, uU, FU)
+     }, tU.g.prototype.createPickingRayInCameraSpaceToRef = function(UU, uU, FU, tU) {
+       return (0, gU.g)(this, UU, uU, FU, tU)
+     }, tU.g.prototype.pickWithBoundingInfo = function(UU, uU, FU, tU, aU) {
+       return (0, gU.r)(this, UU, uU, FU, tU, aU)
+     }, tU.g.prototype.hK = function(UU, uU, FU, tU, aU, pU) {
+       let nU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+ ... (21 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L819-L835` → after: `L686-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L686-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L686-L702) · [Before (L819-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L819-L835)

```diff
-         if ("object" === typeof UU && "chatTag" in UU) return [UU];
-         if (XU(UU)) return [UU];
-         if ((0, DU.Gb)(UU)) return [{
-           str: ""
-         }];
-         if ((0, DU.Db)(UU)) {
-           const yU = (0, AU.d)(UU.action);
-           if (yU) {
-             var VU;
-             const qU = UU.style;
-             return [{
-               icon: (0, AU.f)(yU),
-               style: {
-                 fontSize: null !== (VU = null === qU || void 0 === qU ? void 0 : qU.fontSize) && void 0 !== VU ? VU : `${oU}px`,
-                 opacity: null === qU || void 0 === qU ? void 0 : qU.opacity
-               }
- ... (1 more removed lines; see GitHub link above)
+         let uU, FU, NU, dU, AU, oU, WU, KU, xU = nU.e,
+           LU = [],
+           eU = [],
+           bU = [],
+           qU = [],
+           CU = [],
+           vU = [],
+           iU = [],
+           sU = [],
+           GU = [],
+           PU = [],
+           hU = [],
+           EU = [],
+           yU = [];
+         return UU = class extends xU {
+           get shadowFrustumSize() {
+ ... (1 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L837-L841` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L704-L705) · [Before (L837-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L837-L841)

```diff
-           const qU = (0, YU.o)(UU.action, QU.e.get("isTouchScreen")),
-             RU = (0, YU.m)(UU.action);
-           null === qU && null === RU && console.warn(`No key binding found for action: ${UU.action}`), UU = {
-             str: null !== qU && void 0 !== qU ? qU : (0, YU.l)(RU),
-             style: UU.style
+           set shadowFrustumSize(UU) {
+             this._shadowFrustumSize = UU, this.forceProjectionMatrixCompute()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L843-L874` → after: `L707-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L707-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L707-L919) · [Before (L843-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L843-L874)

```diff
-         }
-         let kU;
-         return kU = "string" !== typeof UU && "str" in UU ? UU : {
-             str: UU
-           }, null !== (yU = kU.style) && void 0 !== yU && yU.fontSize ? kU.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : kU.style ? kU.style.fontSize = `${oU}px` : kU.style = {
-             fontSize: `${oU}px`
-           },
-           function(UU) {
-             if ("object" !== typeof UU.str || !("translationKey" in UU.str)) return [UU];
-             const oU = RU.e.get().getCurrentLanguageCode(),
-               yU = (0, qU.q)(UU.str.params, OU.c.shown),
-               DU = (0, qU.y)(oU, UU.str.translationKey, yU);
-             if (DU.every((UU => "string" === typeof UU))) return [UU];
-             return DU.map((oU => "string" === typeof oU ? {
-               str: oU,
-               style: UU.style
- ... (16 more removed lines; see GitHub link above)
+           get shadowOrthoScale() {
+             return this._shadowOrthoScale
+           }
+           set shadowOrthoScale(UU) {
+             this._shadowOrthoScale = UU, this.forceProjectionMatrixCompute()
+           }
+           get orthoLeft() {
+             return this._orthoLeft
+           }
+           set orthoLeft(UU) {
+             this._orthoLeft = UU
+           }
+           get orthoRight() {
+             return this._orthoRight
+           }
+           set orthoRight(UU) {
+ ... (197 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L877-L899` → after: `L922-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L922-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L922-L925) · [Before (L877-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L877-L899)

```diff
- 
-     function uU(UU) {
-       return UU && void 0 !== UU.str
-     }
- 
-     function XU(UU) {
-       return UU && "object" === typeof UU && "icon" in UU && !("mainRGB" in UU)
-     }
- 
-     function EU(UU) {
-       return UU && "object" === typeof UU && "mainRGB" in UU
-     }
- 
-     function WU(UU) {
-       var oU, yU;
-       const qU = null !== (oU = uU(UU) ? null === (yU = UU.style) || void 0 === yU ? void 0 : yU.fontSize : void 0) && void 0 !== oU ? oU : `${IU.DEFAULT_FONT_SIZE}px`;
- ... (7 more removed lines; see GitHub link above)
+     class gU {
+       constructor(UU, uU) {
+         this.gradient = UU, this.color = uU
+       }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L901-L903` → after: `L927-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L927-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L927-L933) · [Before (L901-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L901-L903)

```diff
- 
-     function iU(UU) {
-       return EU(UU) ? "" : fU(UU)
+     class pU {
+       constructor(UU, uU, FU) {
+         this.gradient = UU, this.factor1 = uU, this.factor2 = FU
+       }
+       getFactor() {
+         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
+       }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L905-L912` → after: `L935-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L935-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L935-L946) · [Before (L905-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L905-L912)

```diff
- 
-     function fU(UU) {
-       if (!uU(UU)) return "";
-       if ("string" === typeof UU.str) return UU.str;
-       if ("translationKey" in UU.str) {
-         const oU = RU.e.get().getCurrentLanguageCode(),
-           yU = (0, qU.q)(UU.str.params, OU.c.shown);
-         return (0, qU.B)(oU, UU.str.translationKey, yU)
+     class nU {
+       static GetCurrentGradient(UU, uU, FU) {
+         if (uU[0].gradient > UU) return void FU(uU[0], uU[0], 1);
+         for (let aU = 0; aU < uU.length - 1; aU++) {
+           const tU = uU[aU],
+             gU = uU[aU + 1];
+           if (UU >= tU.gradient && UU <= gU.gradient) {
+             return void FU(tU, gU, (UU - tU.gradient) / (gU.gradient - tU.gradient))
+           }
+         }
+         const tU = uU.length - 1;
+         FU(uU[tU], uU[tU], 1)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L916-L926` → after: `L949-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L949-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L949-L959) · [Before (L916-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L916-L926)

```diff
- 
-     function Uo(UU, oU) {
-       if ((0, rU.P)(UU) || 0 === UU.length) return {
-         width: 0,
-         height: 0,
-         sizeCache: []
-       };
-       let yU = 0;
-       for (const VU of UU) {
-         const UU = To(VU);
-         yU = Math.max(yU, UU)
+   },
+   42088: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => pU
+     });
+     var tU = FU(40401),
+       aU = FU(40429),
+       gU = FU(42042);
+     class pU {
+       constructor() {
+         this.direction1 = new tU.p(0, 1, 0), this.direction2 = new tU.p(0, 1, 0), this.minEmitBox = new tU.p(-.5, -.5, -.5), this.maxEmitBox = new tU.p(.5, .5, .5)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L928-L938` → after: `L961-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L961-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L961-L966) · [Before (L928-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L928-L938)

```diff
-       const qU = yU + IU.VERTICAL_PADDING,
-         RU = [];
-       let DU = 0;
-       DU += qo(void 0, UU[0]);
-       for (let VU = 0; VU < UU.length; VU++) {
-         const yU = UU[VU],
-           qU = {
-             x: DU,
-             width: 0
-           };
-         DU += oo(yU, oU), DU += qo(yU, UU[VU + 1]), qU.width = DU - qU.x, RU.push(qU)
+       startDirectionFunction(UU, uU, FU, gU) {
+         const pU = (0, aU.RandomRange)(this.direction1.x, this.direction2.x),
+           nU = (0, aU.RandomRange)(this.direction1.y, this.direction2.y),
+           NU = (0, aU.RandomRange)(this.direction1.z, this.direction2.z);
+         if (gU) return uU.x = pU, uU.y = nU, void(uU.z = NU);
+         tU.p.TransformNormalFromFloatsToRef(pU, nU, NU, UU, uU)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L940-L943` → after: `L968-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L968-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L968-L973) · [Before (L940-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L940-L943)

```diff
-       return {
-         width: DU,
-         height: qU,
-         sizeCache: RU
+       startPositionFunction(UU, uU, FU, gU) {
+         const pU = (0, aU.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
+           nU = (0, aU.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
+           NU = (0, aU.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
+         if (gU) return uU.x = pU, uU.y = nU, void(uU.z = NU);
+         tU.p.TransformCoordinatesFromFloatsToRef(pU, nU, NU, UU, uU)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L945-L983` → after: `L975-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L975-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L975-L977) · [Before (L945-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L945-L983)

```diff
-     }
- 
-     function oo(UU, oU) {
-       if (XU(UU)) return To(UU);
-       if (EU(UU)) return UU.icon === VU.h ? kU.b + IU.HORIZONTAL_PADDING : function(UU) {
-         const oU = cU(UU);
-         if (!oU) return jU;
-         const [yU, qU] = oU.icon;
-         return jU * (yU / qU)
-       }(UU.icon) + IU.HORIZONTAL_PADDING;
-       const yU = WU(UU);
-       return function(UU, oU, yU) {
-         return yU.font = oU, yU.measureText(UU).width
-       }(fU(UU), yU, oU)
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+       clone() {
+         const UU = new pU;
+         return gU.e.DeepCopy(this, UU), UU
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L985-L1136` → after: `L979-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L979-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L979-L996) · [Before (L985-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L985-L1136)

```diff
-     }
- 
-     function Mo(UU, oU, yU, qU, RU, MU) {
-       var PU;
-       let pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Vo;
-       if (XU(UU)) {
-         const qU = To(UU);
-         return function(UU, oU, yU, qU, RU) {
-           var VU;
-           let kU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Vo;
-           const MU = (0, hU.j)(RU);
-           yU += IU.VERTICAL_PADDING / 2;
-           const PU = kU(),
-             pU = (0, AU.k)(UU.icon),
-             mU = (0, vU.e)(UU.icon);
-           if (mU) {
- ... (136 more removed lines; see GitHub link above)
+       applyToShader(UU) {
+         UU.setVector3("direction1", this.direction1), UU.setVector3("direction2", this.direction2), UU.setVector3("minEmitBox", this.minEmitBox), UU.setVector3("maxEmitBox", this.maxEmitBox)
+       }
+       buildUniformLayout(UU) {
+         UU.addUniform("direction1", 3), UU.addUniform("direction2", 3), UU.addUniform("minEmitBox", 3), UU.addUniform("maxEmitBox", 3)
+       }
+       getEffectDefines() {
+         return "#define BOXEMITTER"
+       }
+       getClassName() {
+         return "BoxParticleEmitter"
+       }
+       serialize() {
+         const UU = {};
+         return UU.type = this.getClassName(), UU.direction1 = this.direction1.opU(), UU.direction2 = this.direction2.opU(), UU.minEmitBox = this.minEmitBox.opU(), UU.maxEmitBox = this.maxEmitBox.opU(), UU
+       }
+ ... (2 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1140-L1188` → after: `L999-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L999-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L999-L1052) · [Before (L1140-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L1140-L1188)

```diff
- 
-     function ho(UU, oU, yU) {
-       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-         RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       const VU = UU.bT.iW(),
-         kU = (0, eU.e)(UU, `${yU}Tex`, qU, RU, {
-           mipped: PU.h.nearestLinearMipLinear,
-           unmipped: PU.h.nearestLinearMipNearest
-         }),
-         MU = (0, pU.m)(UU.bT, yU, (0, mU.g)({
-           width: 1,
-           height: 1
-         }));
-       MU.metadata = new UU.bT.nC, MU.metadata[CU.B] = !0, MU.billboardMode = wU.c.BILLBOARDMODE_ALL, MU.renderingGroupId = KU.b;
-       const ZU = UU.YG.add([0, 0, 0], 1, 1, MU, [0, 0, 0]);
- ... (33 more removed lines; see GitHub link above)
+   },
+   42036: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => nU,
+       e: () => pU
+     });
+     var tU = FU(40401),
+       aU = FU(40429),
+       gU = FU(42042);
+     class pU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.radius = UU, this.height = uU, this.radiusRange = FU, this.directionRandomizer = aU, this._tempVector = tU.p.Zero()
+ ... (38 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1191-L1196` → after: `L1055-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1055-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L1055-L1092) · [Before (L1191-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L1191-L1196)

```diff
- 
-     function Po(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const RU = (0, KU.n)(oU, yU, qU);
-       return UU.renderingGroupId = RU ? KU.b : KU.g, RU
+     class nU extends pU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new tU.p(0, 1, 0),
+           gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new tU.p(0, 1, 0);
+         super(UU, uU, FU), this.direction1 = aU, this.direction2 = gU
+       }
+       startDirectionFunction(UU, uU, FU, gU) {
+         const pU = (0, aU.RandomRange)(this.direction1.x, this.direction2.x),
+           nU = (0, aU.RandomRange)(this.direction1.y, this.direction2.y),
+           NU = (0, aU.RandomRange)(this.direction1.z, this.direction2.z);
+         gU ? uU.lFU(pU, nU, NU) : tU.p.TransformNormalFromFloatsToRef(pU, nU, NU, UU, uU)
+       }
+       clone() {
+ ... (22 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1199` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L1095) · [Before (L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L1199)

```diff
-   41684: (UU, oU, yU) => {
+   56673: (UU, uU, FU) => {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1201-L1204` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L1097) · [Before (L1201-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L1201-L1204)

```diff
-       d: () => ZU,
-       e: () => VU,
-       g: () => MU,
-       i: () => kU
+       c: () => Ou
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1206-L1221` → after: `L1099-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1099-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L1099-L1145) · [Before (L1206-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L1206-L1221)

```diff
-     var qU = yU(40157),
-       RU = yU(40134),
-       DU = yU(41689);
- 
-     function VU(UU, oU, yU, RU, DU) {
-       const VU = function(UU) {
-           return !UU.bT.engine.needPOTTextures
-         }(UU),
-         kU = VU ? DU.mipped : DU.unmipped;
-       return (0, qU.k)(UU.bT.iW(), oU, {
-         width: yU,
-         height: RU,
-         mipmaps: VU,
-         samplingMode: kU,
-         hasAlpha: !0
-       })
+     var tU = FU(42080),
+       aU = FU(40427),
+       gU = FU(40401),
+       pU = FU(43903),
+       nU = FU(56678),
+       NU = FU(40425),
+       dU = FU(44049),
+       AU = FU(40516),
+       oU = FU(42088),
+       WU = FU(42042),
+       KU = FU(40429);
+     class xU {
+       constructor() {
+         this.direction1 = new gU.p(0, 1, 0), this.direction2 = new gU.p(0, 1, 0)
+       }
+       startDirectionFunction(UU, uU, FU, tU) {
+ ... (31 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1223-L1225` → after: `L1147-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1147-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L1147-L1193) · [Before (L1223-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L1223-L1225)

```diff
- 
-     function kU(UU) {
-       (0, qU.U)(UU, !0, !UU.sampler.noMipmap)
+     class LU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.radius = UU, this.radiusRange = uU, this.directionRandomizer = FU
+       }
+       startDirectionFunction(UU, uU, FU, tU) {
+         const aU = FU.position.subtract(UU.getTranslation()).normalize(),
+           pU = (0, KU.RandomRange)(0, this.directionRandomizer),
+           nU = (0, KU.RandomRange)(0, this.directionRandomizer),
+           NU = (0, KU.RandomRange)(0, this.directionRandomizer);
+         aU.x += pU, aU.y += nU, aU.z += NU, aU.normalize(), tU ? uU.XM(aU) : gU.p.TransformNormalFromFloatsToRef(aU.x, aU.y, aU.z, UU, uU)
+       }
+       startPositionFunction(UU, uU, FU, tU) {
+         const aU = this.radius - (0, KU.RandomRange)(0, this.radius * this.radiusRange),
+ ... (31 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1227-L1235` → after: `L1195-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1195-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L1195-L1240) · [Before (L1227-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L1227-L1235)

```diff
- 
-     function MU(UU) {
-       return {
-         diffuseTexture: UU,
-         useAlphaFromDiffuseTexture: !0,
-         transparencyMode: RU.m.alphaTestAndBlend,
-         alphaCutOff: .05,
-         alphaMode: RU.b.premultiplied,
-         forceDepthWrite: !0
+     class eU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.radius = UU, this.radiusRange = uU, this.directionRandomizer = FU
+       }
+       startDirectionFunction(UU, uU, FU, tU) {
+         const aU = FU.position.subtract(UU.getTranslation()).normalize(),
+           pU = (0, KU.RandomRange)(0, this.directionRandomizer),
+           nU = (0, KU.RandomRange)(0, this.directionRandomizer),
+           NU = (0, KU.RandomRange)(0, this.directionRandomizer);
+         aU.x += pU, aU.y += nU, aU.z += NU, aU.normalize(), tU ? uU.XM(aU) : gU.p.TransformNormalFromFloatsToRef(aU.x, aU.y, aU.z, UU, uU)
+       }
+       startPositionFunction(UU, uU, FU, tU) {
+         const aU = this.radius - (0, KU.RandomRange)(0, this.radius * this.radiusRange),
+ ... (30 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1238-L1242` → after: `L1243-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1243-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L1243-L1278) · [Before (L1238-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L1238-L1242)

```diff
- 
-     function ZU(UU, oU) {
-       UU.diffuseTexture.sampler.noMipmap || (0, RU.o)(UU, DU.h, {
-         lodBias: DU.e[oU]
-       })
+     class bU extends eU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new gU.p(0, 1, 0),
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new gU.p(0, 1, 0);
+         super(UU), this.direction1 = uU, this.direction2 = FU
+       }
+       startDirectionFunction(UU, uU, FU, tU) {
+         const aU = (0, KU.RandomRange)(this.direction1.x, this.direction2.x),
+           pU = (0, KU.RandomRange)(this.direction1.y, this.direction2.y),
+           nU = (0, KU.RandomRange)(this.direction1.z, this.direction2.z);
+         tU ? uU.lFU(aU, pU, nU) : gU.p.TransformNormalFromFloatsToRef(aU, pU, nU, UU, uU)
+       }
+       clone() {
+         const UU = new bU(this.radius, this.direction1, this.direction2);
+         return WU.e.DeepCopy(this, UU), UU
+ ... (20 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1244-L1249` → after: `L1280-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1280-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L1280-L1345) · [Before (L1244-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L1244-L1249)

```diff
-   },
-   41749: (UU, oU, yU) => {
-     function qU(UU, oU) {
-       return "object" === typeof UU && null !== UU ? Object.assign(UU, {
-         startStep: oU
-       }) : UU
+     var qU = FU(42036);
+     class CU {
+       get radius() {
+         return this._radius
+       }
+       set radius(UU) {
+         this._radius = UU, this._buildHeight()
+       }
+       get angle() {
+         return this._angle
+       }
+       set angle(UU) {
+         this._angle = UU, this._buildHeight()
+       }
+       _buildHeight() {
+         0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
+ ... (50 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1251-L1253` → after: `L1347-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1347-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L1347-L1383) · [Before (L1251-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L1251-L1253)

```diff
- 
-     function RU(UU) {
-       return "object" === typeof UU && null !== UU && "startStep" in UU ? UU.startStep : null
+     class vU extends CU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new gU.p(0, 1, 0),
+           tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new gU.p(0, 1, 0);
+         super(UU, uU), this.direction1 = FU, this.direction2 = tU
+       }
+       startDirectionFunction(UU, uU, FU, tU) {
+         const aU = (0, KU.RandomRange)(this.direction1.x, this.direction2.x),
+           pU = (0, KU.RandomRange)(this.direction1.y, this.direction2.y),
+           nU = (0, KU.RandomRange)(this.direction1.z, this.direction2.z);
+         tU ? uU.lFU(aU, pU, nU) : gU.p.TransformNormalFromFloatsToRef(aU, pU, nU, UU, uU)
+       }
+       clone() {
+         const UU = new vU(this.radius, this.angle, this.direction1, this.direction2);
+ ... (21 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1255-L1258` → after: `L1385-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1385-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/303.js#L1385-L4594) · [Before (L1255-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/303.js#L1255-L1258)

```diff
-     yU.d(oU, {
-       c: () => RU,
-       e: () => qU
-     })
+     class iU {
+       get mesh() {
+         return this._mesh
+       }
+       set mesh(UU) {
+         this._mesh !== UU && (this._mesh = UU, UU ? (this._indices = UU.WpU(), this._positions = UU.getVerticesData(pU.n.PositionKind), this._normals = UU.getVerticesData(pU.n.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
+       }
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         this._indices = null, this._positions = null, this._normals = null, this._storedNormal = gU.p.Zero(), this._mesh = null, this.direction1 = new gU.p(0, 1, 0), this.direction2 = new gU.p(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = UU
+       }
+       startDirectionFunction(UU, uU, FU, tU) {
+         if (this.useMeshNormalsForDirection && this._normals) return void gU.p.TransformNormalToRef(this._storedNormal, UU, uU);
+         const aU = (0, KU.RandomRange)(this.direction1.x, this.direction2.x),
+           pU = (0, KU.RandomRange)(this.direction1.y, this.direction2.y),
+           nU = (0, KU.RandomRange)(this.direction1.z, this.direction2.z);
+ ... (3194 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/304.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/304.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L4-L6)

```diff
-   42715: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       default: () => Ly
+   44864: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => pU,
+       e: () => AU,
+       g: () => dU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L8-L47` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L10-L14) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L8-L47)

```diff
-     var qU = yU(224);
-     const RU = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
-     var DU = yU(68),
-       VU = yU(3796),
-       kU = yU(1350),
-       MU = yU.n(kU),
-       ZU = yU(21),
-       nU = yU(1744),
-       TU = yU(38),
-       hU = yU(1440),
-       PU = yU(39430),
-       pU = yU(1793),
-       mU = yU(28);
-     var CU = yU(41471),
-       wU = yU(41463);
-     const KU = 2 * Math.PI * 17;
- ... (24 more removed lines; see GitHub link above)
+     var tU, aU = FU(40429),
+       gU = FU(40401);
+     ! function(UU) {
+       UU[UU.CW = 0] = "CW", UU[UU.CCW = 1] = "CCW"
+     }(tU || (tU = {}));
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L49-L85` → after: `L16-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L16-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L16-L24) · [Before (L49-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L49-L85)

```diff
-       constructor() {
-         this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
-       }
-       reset() {
-         this.here = -1, this.bannerAt = [], this.setBanner(null)
-       }
-       unbind() {
-         this.drawnHere = -1, this.drawnCell = null
-       }
-       getBanner() {
-         return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
-       }
-       update(UU, oU, yU, qU, RU) {
-         const DU = performance.now(),
-           VU = 100 / UU.santaMarketSize,
-           kU = 4 + .008 * Math.min(1e3, DU - this.lastAt),
- ... (21 more removed lines; see GitHub link above)
+       static Interpolate(UU, uU, FU, tU, aU) {
+         if (0 === UU) return 0;
+         const gU = 1 - 3 * tU + 3 * uU,
+           pU = 3 * tU - 6 * uU,
+           nU = 3 * uU;
+         let NU = UU;
+         for (let dU = 0; dU < 5; dU++) {
+           const uU = NU * NU;
+           NU -= (gU * (uU * NU) + pU * uU + nU * NU - UU) * (1 / (3 * gU * uU + 2 * pU * NU + nU)), NU = Math.min(1, Math.max(0, NU))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L87-L149` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L26) · [Before (L87-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L87-L149)

```diff
-         var PU, pU;
-         this.here !== this.drawnHere && (null === (PU = this.drawnCell) || void 0 === PU || PU.removeAttribute(sU), this.drawnCell = RU.querySelector(`[data-district="${this.here}"]`), null === (pU = this.drawnCell) || void 0 === pU || pU.setAttribute(sU, ""), this.drawnHere = th … [truncated]
-       }
-       dispose() {
-         this.unbind(), this.reset()
-       }
-       setBanner(UU) {
-         null === UU && null === this.banner || (this.banner = UU, mU.m.MT(lU, UU))
-       }
-     }
-     const aU = {
-         blend: "person-walking",
-         clues: "magnifying-glass",
-         bells: "bells",
-         tree: "tree-christmas",
-         coal: "coins",
- ... (47 more removed lines; see GitHub link above)
+         return 3 * Math.pow(1 - NU, 2) * NU * FU + 3 * (1 - NU) * Math.pow(NU, 2) * aU + Math.pow(NU, 3)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L154-L155` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L31) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L154-L155)

```diff
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this.at = UU, this.minSpanMs = oU, this.element = null, this.animation = null
+         this._radians = UU, this._radians < 0 && (this._radians += 2 * Math.PI)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L157-L158` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L33-L34) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L157-L158)

```diff
-       bind(UU, oU, yU) {
-         this.element = UU, this.run(oU, yU)
+       degrees() {
+         return 180 * this._radians / Math.PI
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L160-L170` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L36-L37) · [Before (L160-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L160-L170)

```diff
-       run(UU) {
-         var oU;
-         let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
-         if (null === (oU = this.animation) || void 0 === oU || oU.cancel(), this.animation = null, !this.element || null === UU) return;
-         const qU = Math.max(1, yU, this.minSpanMs),
-           RU = qU - yU,
-           DU = UU => Math.max(0, Math.min(1, UU / qU));
-         this.animation = this.element.animate([this.at(DU(Math.max(0, UU) + RU)), this.at(DU(RU))], {
-           duration: Math.max(1, UU),
-           fill: "forwards"
-         })
+       radians() {
+         return this._radians
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L172-L208` → after: `L39-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L39-L42) · [Before (L172-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L172-L208)

```diff
-     }
- 
-     function AU() {
-       return new QU((UU => ({
-         opacity: .5 + .5 * UU
-       })), 5e3)
-     }
-     class HU {
-       constructor() {
-         this.state = "idle", this.ownRing = !1, this.faded = !1, this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
-       }
-       press(UU, oU, yU) {
-         var qU, RU;
-         this.forgetOldRoundTrips(UU);
-         const DU = UU - this.lastPressAt;
-         if (this.lastPressAt = UU, DU < this.quietMs() || this.awaitingTimedOut(UU) || "idle" !== this.state || yU || UU < this.cooldownUntil || null === oU) return 0;
- ... (21 more removed lines; see GitHub link above)
+       static BetweenTwoPoints(UU, uU) {
+         const FU = uU.subtract(UU),
+           tU = Math.atan2(FU.y, FU.x);
+         return new nU(tU)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L210-L212` → after: `L44-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L44-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L44-L51) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L210-L212)

```diff
-       expired(UU) {
-         var oU;
-         return !("predicted" !== this.state || UU - this.predictedAt < 1200 + (null !== (oU = this.averageRoundTrip) && void 0 !== oU ? oU : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(UU, UU - this.predictedAt), !this.faded)
+       static BetweenTwoVectors(UU, uU) {
+         let FU = UU.lengthSquared() * uU.lengthSquared();
+         if (0 === FU) return new nU(Math.PI / 2);
+         FU = Math.sqrt(FU);
+         let tU = UU.dot(uU) / FU;
+         tU = (0, aU.Clamp)(tU, -1, 1);
+         const gU = Math.acos(tU);
+         return new nU(gU)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L214-L215` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L53-L54) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L214-L215)

```diff
-       stop() {
-         this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
+       static FromRadians(UU) {
+         return new nU(UU)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L217-L238` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L56-L57) · [Before (L217-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L217-L238)

```diff
-       quietMs() {
-         var UU;
-         const oU = this.recentRoundTrips.reduce(((UU, oU) => {
-           let {
-             ms: yU
-           } = oU;
-           return Math.max(UU, yU)
-         }), null !== (UU = this.averageRoundTrip) && void 0 !== UU ? UU : 0);
-         return Math.max(300, oU > 0 ? 1.5 * oU + 300 : 1e3)
-       }
-       awaitingTimedOut(UU) {
-         return null !== this.timedOutPressAt && UU - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
-       }
-       forgetOldRoundTrips(UU) {
-         for (; this.recentRoundTrips.length > 0 && UU - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
-       }
- ... (6 more removed lines; see GitHub link above)
+       static FromDegrees(UU) {
+         return new nU(UU * Math.PI / 180)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L261-L464` → after: `L61-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L61-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L61-L71) · [Before (L261-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L261-L464)

```diff
-       constructor(UU) {
-         this.onWrapStart = UU, this.view = tU, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new QU((UU => ({
-           strokeDashoffset: 1 - UU
-         }))), this.targetGlow = AU(), this.circleFade = AU(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new HU, this.district = new rU, this.t … [truncated]
-           this.map = UU, this.drawnInCircle = !1, this.district.unbind()
-         }, this.bindArrow = UU => {
-           this.arrow = UU, this.drawnArrow = ""
-         }, this.bindCountdown = UU => {
-           this.countdown.bind(UU, this.hintMsLeft())
-         }, this.bindTargetGlow = UU => {
-           this.targetGlow.bind(UU, this.hintMsLeft(), this.targetFadeMs())
-         }, this.bindCircleFade = UU => {
-           this.circleFade.bind(UU, this.hintMsLeft(), this.targetFadeMs())
-         }, this.bindRing = UU => {
-           var oU;
-           this.stopRing(), this.ring = UU, this.ringFill = null !== (oU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".SecretSantaRingFill")) && void 0 !== oU ? oU : null;
- ... (188 more removed lines; see GitHub link above)
+       constructor(UU, uU, FU) {
+         this.startPoint = UU, this.midPoint = uU, this.endPoint = FU;
+         const tU = Math.pow(uU.x, 2) + Math.pow(uU.y, 2),
+           aU = (Math.pow(UU.x, 2) + Math.pow(UU.y, 2) - tU) / 2,
+           pU = (tU - Math.pow(FU.x, 2) - Math.pow(FU.y, 2)) / 2,
+           NU = (UU.x - uU.x) * (uU.y - FU.y) - (uU.x - FU.x) * (UU.y - uU.y);
+         this.centerPoint = new gU.n((aU * (uU.y - FU.y) - pU * (UU.y - uU.y)) / NU, ((UU.x - uU.x) * pU - (uU.x - FU.x) * aU) / NU), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = nU.BetweenTwoPoints(this.centerPoint, this.startPoint);
+         const dU = this.startAngle.degrees();
+         let AU = nU.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
+           oU = nU.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
+         AU - dU > 180 && (AU -= 360), AU - dU < -180 && (AU += 360), oU - AU > 180 && (oU -= 360), oU - AU < -180 && (oU += 360), this.orientation = AU - dU < 0 ? 0 : 1, this.angle = nU.FromDegrees(0 === this.orientation ? dU - oU : oU - dU)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L467-L693` → after: `L74-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L74-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L74-L97) · [Before (L467-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L467-L693)

```diff
- 
-     function LU(UU, oU) {
-       return 0 === UU || oU - UU > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? oU : Math.min(UU, oU)
-     }
-     var IU = yU(1548);
-     const BU = "secretSantaControlsShown",
-       jU = (0, DU.memo)((function(UU) {
-         let {
-           controller: oU
-         } = UU;
-         const {
-           isTouchScreen: yU
-         } = (0, ZU.q)(["isTouchScreen"]), qU = (0, nU.y)(), {
-           t: RU
-         } = (0, hU.J)(), VU = (0, pU.l)(bU, oU.getView()).shown, kU = (0, PU.m)(), [mU] = (0, DU.useState)((() => {
-           var UU;
- ... (211 more removed lines; see GitHub link above)
+     class dU {
+       constructor(UU, uU) {
+         this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new gU.n(UU, uU))
+       }
+       addLineTo(UU, uU) {
+         if (this.closed) return this;
+         const FU = new gU.n(UU, uU),
+           tU = this._points[this._points.length - 1];
+         return this._points.push(FU), this._length += FU.subtract(tU).length(), this
+       }
+       addArcTo(UU, uU, FU, tU) {
+         let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
+         if (this.closed) return this;
+         const pU = this._points[this._points.length - 1],
+           nU = new gU.n(UU, uU),
+           dU = new gU.n(FU, tU),
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L695-L802` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L99-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L99-L110) · [Before (L695-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L695-L802)

```diff
-       },
-       Co = (0, DU.memo)((function(UU) {
-         var oU, yU, qU;
-         let {
-           controller: RU,
-           market: VU,
-           hint: kU,
-           nextHintAt: ZU,
-           pulse: nU,
-           rush: TU
-         } = UU;
-         const {
-           t: PU
-         } = (0, hU.J)(), pU = (0, Vo.i)("hiddenPlayerNames"), mU = null !== (oU = null === kU || void 0 === kU ? void 0 : kU.santaHintState) && void 0 !== oU ? oU : "none", CU = null !== (yU = null === kU || void 0 === kU ? void 0 : kU.santaHintTargetName) && void 0 !== yU ? yU : … [truncated]
-           className: "SecretSantaTargetName",
-           children: (0, ko.h)(CU, pU)
- ... (92 more removed lines; see GitHub link above)
+         return this
+       }
+       addQuadraticCurveTo(UU, uU, FU, tU) {
+         let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
+         if (this.closed) return this;
+         const gU = (UU, uU, FU, tU) => (1 - UU) * (1 - UU) * uU + 2 * UU * (1 - UU) * FU + UU * UU * tU,
+           pU = this._points[this._points.length - 1];
+         for (let nU = 0; nU <= aU; nU++) {
+           const NU = nU / aU,
+             dU = gU(NU, pU.x, UU, FU),
+             AU = gU(NU, pU.y, uU, tU);
+           this.addLineTo(dU, AU)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L804-L1003` → after: `L112-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L112-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L112-L123) · [Before (L804-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L804-L1003)

```diff
-       }), [kU]);
-       return (0, IU.jsxs)(IU.Fragment, {
-         children: [(0, IU.jsx)("div", {
-           ref: MU,
-           className: "SecretSantaClueCountdown",
-           "aria-hidden": "true",
-           children: ZU && ZU.width > 8 && ZU.height > 8 && (0, IU.jsx)("svg", {
-             viewBox: `0 0 ${ZU.width} ${ZU.height}`,
-             children: (0, IU.jsx)("path", {
-               ref: oU.bindCountdown,
-               d: `M${ZU.width/2} 2H${ZU.width-2}V${ZU.height-2}H2V2Z`,
-               pathLength: 1,
-               strokeWidth: 4,
-               style: {
-                 strokeDasharray: 1,
-                 strokeDashoffset: 1
- ... (184 more removed lines; see GitHub link above)
+         return this
+       }
+       addBezierCurveTo(UU, uU, FU, tU, aU, gU) {
+         let pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
+         if (this.closed) return this;
+         const nU = (UU, uU, FU, tU, aU) => (1 - UU) * (1 - UU) * (1 - UU) * uU + 3 * UU * (1 - UU) * (1 - UU) * FU + 3 * UU * UU * (1 - UU) * tU + UU * UU * UU * aU,
+           NU = this._points[this._points.length - 1];
+         for (let dU = 0; dU <= pU; dU++) {
+           const AU = dU / pU,
+             oU = nU(AU, NU.x, UU, FU, aU),
+             WU = nU(AU, NU.y, uU, tU, gU);
+           this.addLineTo(oU, WU)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1005-L1056` → after: `L125-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L125-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L125-L142) · [Before (L1005-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L1005-L1056)

```diff
-       }(DU, VU) : null;
-       return (0, IU.jsxs)("div", {
-         ref: qU.bindMap,
-         className: MU()("SecretSantaMinimap", `State-${TU}`, {
-           WithCircle: null !== mU
-         }),
-         children: [(0, IU.jsx)("img", {
-           className: "SecretSantaMinimapTerrain",
-           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAACAASURBVHic7V1pWBRX1n6h2ZqmEAJis8RBo7gjxDVuKBMXEBV1lKiAaMii0UkiLtmMJGYSY6JJZozESBRBTdSoqCiKhoi4oSKIOxpgDAIiyFI03c36/ei+RVV1VXU3Lvl+zPs8/VTXrbvfOveec8+5pyzy8o … [truncated]
-           alt: "",
-           draggable: !1
-         }), (0, IU.jsx)("div", {
-           className: "SecretSantaMinimapGrid",
-           children: pU.map(((UU, oU) => (0, IU.jsxs)("div", {
-             className: MU()("SecretSantaDistrict", `District-${UU}`, {
-               Target: oU === PU
- ... (36 more removed lines; see GitHub link above)
+         return this
+       }
+       isPointInside(UU) {
+         let uU = !1;
+         const FU = this._points.length;
+         for (let tU = FU - 1, aU = 0; aU < FU; tU = aU++) {
+           let FU = this._points[tU],
+             gU = this._points[aU],
+             pU = gU.x - FU.x,
+             nU = gU.y - FU.y;
+           if (Math.abs(nU) > Number.EPSILON) {
+             if (nU < 0 && (FU = this._points[aU], pU = -pU, gU = this._points[tU], nU = -nU), UU.y < FU.y || UU.y > gU.y) continue;
+             if (UU.y === FU.y && UU.x === FU.x) return !0;
+             {
+               const tU = nU * (UU.x - FU.x) - pU * (UU.y - FU.y);
+               if (0 === tU) return !0;
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1058-L1326` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L144-L146) · [Before (L1058-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L1058-L1326)

```diff
-           }, mU.contract), (0, IU.jsx)("span", {
-             className: "SecretSantaCircleBadge",
-             style: {
-               left: `${mU.badgeLeft}%`,
-               top: `${mU.badgeTop}%`
-             },
-             children: (0, IU.jsx)(EU.c, {
-               name: fU
-             })
-           }, `badge-${mU.contract}`)]
-         }), (0, IU.jsx)("div", {
-           className: "SecretSantaMinimapArrowClip",
-           children: (0, IU.jsx)("div", {
-             ref: qU.bindArrow,
-             className: "SecretSantaMinimapArrow",
-             children: (0, IU.jsxs)("svg", {
- ... (253 more removed lines; see GitHub link above)
+           } else {
+             if (UU.y !== FU.y) continue;
+             if (gU.x <= UU.x && UU.x <= FU.x || FU.x <= UU.x && UU.x <= gU.x) return !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1652-L1680` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L151-L152) · [Before (L1652-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L1652-L1680)

```diff
-       wrapStarted() {
-         this.api.playSound(this.localPlayerId, Dy, .5, 1.2)
-       }
-       setBells(UU) {
-         this.bells = UU;
-         const oU = Ty[UU],
-           [yU, qU] = this.rush ? [1.25, 1.2] : [1, 1];
-         this.layers.forEach(((UU, RU) => {
-           var DU;
-           const [VU, kU] = null !== (DU = oU[RU]) && void 0 !== DU ? DU : [0, 1], MU = Math.min(1, VU * yU), ZU = kU * qU;
-           var nU;
-           (0 === MU && UU.target > 0 && UU.sound && this.stopLater(UU), UU.target = MU, MU > 0 && ZU !== UU.rate) && (UU.rate = ZU, null === (nU = UU.sound) || void 0 === nU || nU.rate(ZU))
-         }))
-       }
-       receiveFx(UU) {
-         let {
- ... (13 more removed lines; see GitHub link above)
+       close() {
+         return this.closed = !0, this
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1682-L1697` → after: `L154-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L154-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L154-L158) · [Before (L1682-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L1682-L1697)

```diff
-       frame(UU) {
-         const {
-           cameraPosition: oU,
-           cameraDirection: yU
-         } = UU;
-         this.camera[0] = oU[0], this.camera[1] = oU[1], this.camera[2] = oU[2], this.look[0] = yU[0], this.look[1] = yU[1], this.look[2] = yU[2];
-         const qU = performance.now(),
-           RU = Math.min(.1, (qU - (this.lastFrameAt || qU)) / 1e3);
-         this.lastFrameAt = qU;
-         for (const VU of this.layers) {
-           if (0 === VU.volume && 0 === VU.target && !VU.sound) continue;
-           VU.target > 0 && !VU.sound && (VU.sound = this.api.playSound(this.localPlayerId, ny, 0, VU.rate, void 0, !0));
-           const UU = (VU.target > VU.volume ? 3 : 1.2) * RU;
-           var DU;
-           if (VU.volume = VU.target > VU.volume ? Math.min(VU.target, VU.volume + UU) : Math.max(VU.target, VU.volume - UU), VU.volume <= 0 && 0 === VU.target) this.silence(VU);
-           else null === (DU = VU.sound) || void 0 === DU || DU.setRelativeVolume(VU.volume)
+       length() {
+         let UU = this._length;
+         if (this.closed) {
+           const uU = this._points[this._points.length - 1];
+           UU += this._points[0].subtract(uU).length()
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1700-L1732` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L162-L166) · [Before (L1700-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L1700-L1732)

```diff
-       dispose() {
-         for (const UU of this.timers) window.clearTimeout(UU);
-         this.timers.clear();
-         for (const UU of this.layers) UU.target = 0, this.silence(UU)
-       }
-       silence(UU) {
-         var oU;
-         null === (oU = UU.sound) || void 0 === oU || oU.stop(), UU.sound = null, UU.volume = 0
-       }
-       stopLater(UU) {
-         const oU = UU.sound,
-           yU = window.setTimeout((() => {
-             this.timers.delete(yU), UU.sound === oU && 0 === UU.target && this.silence(UU)
-           }), UU.volume / 1.2 * 1e3 + 150);
-         this.timers.add(yU)
-       }
- ... (17 more removed lines; see GitHub link above)
+       area() {
+         const UU = this._points.length;
+         let uU = 0;
+         for (let FU = UU - 1, tU = 0; tU < UU; FU = tU++) uU += this._points[FU].x * this._points[tU].y - this._points[tU].x * this._points[FU].y;
+         return .5 * uU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1734-L1737` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L168-L169) · [Before (L1734-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L1734-L1737)

```diff
-     }
-     class Cy {
-       constructor(UU) {
-         this.api = UU, this.wait = null
+       getPoints() {
+         return this._points
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1739-L1748` → after: `L171-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L171-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L171-L185) · [Before (L1739-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L1739-L1748)

```diff
-       HT(UU) {
-         const oU = performance.now();
-         this.wait = {
-           min: UU.santaFlyoverMin,
-           max: UU.santaFlyoverMax,
-           start: UU.santaFlyoverStart,
-           until: oU + UU.santaFlyoverWaitMs,
-           loadedAt: null,
-           settledFrames: 0,
-           lastFrameAt: oU
+       getPointAtLengthPosition(UU) {
+         if (UU < 0 || UU > 1) return gU.n.Zero();
+         const uU = UU * this.length();
+         let FU = 0;
+         for (let tU = 0; tU < this._points.length; tU++) {
+           const UU = (tU + 1) % this._points.length,
+             aU = this._points[tU],
+             pU = this._points[UU].subtract(aU),
+             nU = pU.length() + FU;
+           if (uU >= FU && uU <= nU) {
+             const UU = pU.normalize(),
+               tU = uU - FU;
+             return new gU.n(aU.x + UU.x * tU, aU.y + UU.y * tU)
+           }
+           FU = nU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1751-L1815` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L189-L190) · [Before (L1751-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L1751-L1815)

```diff
-       frame(UU) {
-         const oU = this.wait;
-         if (!oU) return;
-         const yU = performance.now(),
-           qU = yU - oU.lastFrameAt;
-         oU.lastFrameAt = yU, yU > oU.until ? this.wait = null : null !== oU.loadedAt ? (oU.settledFrames = qU <= 60 ? oU.settledFrames + 1 : 0, oU.settledFrames >= 6 && yU - oU.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : … [truncated]
-       }
-       isLoaded(UU, oU) {
-         let {
-           min: yU,
-           max: RU,
-           start: DU
-         } = UU;
-         if (oU[0] < yU[0] || oU[0] > RU[0] || oU[2] < yU[2] || oU[2] > RU[2]) return !1;
-         const VU = qU.f.rT,
-           kU = UU => UU.map((UU => Math.floor(UU / VU))),
- ... (49 more removed lines; see GitHub link above)
+       static StartingAt(UU, uU) {
+         return new dU(UU, uU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1836-L1859` → after: `L194-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L194-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L194-L216) · [Before (L1836-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L1836-L1859)

```diff
-       constructor(UU) {
-         this.api = UU, this.tier = (0, qy.isMobile)() ? Yy : Gy, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0
-       }
-       onAfterRender(UU) {
-         const oU = performance.now(),
-           yU = 0 === this.lastMs ? 0 : Math.min(oU - this.lastMs, 250) / 1e3;
-         if (this.lastMs = oU, !this.api.particlesEnabled()) return void this.dispose();
-         const qU = Math.hypot(UU[0] - this.last[0], UU[1] - this.last[1], UU[2] - this.last[2]) > 20;
-         if (this.last[0] = UU[0], this.last[1] = UU[1], this.last[2] = UU[2], qU && this.dispose(), (qU || oU >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = oU + 250, this.roofed = this.hasRoof(UU)), this.roofed) return void(this.budget = 0);
-         const RU = this.at;
-         let DU;
-         RU[0] = UU[0], RU[1] = UU[1] + 7, RU[2] = UU[2], this.system ? (this.budget = Math.min(this.budget + this.tier.perS * yU, this.tier.perS / 4), DU = Math.floor(this.budget), this.budget -= DU) : (this.system = this.api.createParticles(this.opts(), {
-           pos: RU,
-           half: ly
-         }), DU = Math.floor(this.tier.capacity / 2)), DU > 0 && (this.system.moveTo(RU, ly), this.system.emit(DU))
-       }
- ... (8 more removed lines; see GitHub link above)
+       static CreateQuadraticBezier(UU, uU, FU, tU) {
+         tU = tU > 2 ? tU : 3;
+         const aU = [],
+           pU = (UU, uU, FU, tU) => (1 - UU) * (1 - UU) * uU + 2 * UU * (1 - UU) * FU + UU * UU * tU;
+         for (let nU = 0; nU <= tU; nU++) aU.push(new gU.p(pU(nU / tU, UU.x, uU.x, FU.x), pU(nU / tU, UU.y, uU.y, FU.y), pU(nU / tU, UU.z, uU.z, FU.z)));
+         return new AU(aU)
+       }
+       static CreateCubicBezier(UU, uU, FU, tU, aU) {
+         aU = aU > 3 ? aU : 4;
+         const pU = [],
+           nU = (UU, uU, FU, tU, aU) => (1 - UU) * (1 - UU) * (1 - UU) * uU + 3 * UU * (1 - UU) * (1 - UU) * FU + 3 * UU * UU * (1 - UU) * tU + UU * UU * UU * aU;
+         for (let NU = 0; NU <= aU; NU++) pU.push(new gU.p(nU(NU / aU, UU.x, uU.x, FU.x, tU.x), nU(NU / aU, UU.y, uU.y, FU.y, tU.y), nU(NU / aU, UU.z, uU.z, FU.z, tU.z)));
+         return new AU(pU)
+       }
+       static CreateHermiteSpline(UU, uU, FU, tU, aU) {
+         const pU = [],
+ ... (7 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1861-L1980` → after: `L218-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L218-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L218-L233) · [Before (L1861-L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L1861-L1980)

```diff
-         for (let kU = Math.floor(yU) + 1; kU <= Math.floor(yU) + 16; kU++)
-           if (VU = this.api.isSolidToPlayerBlockId(this.api.getBlockId(RU, kU, DU)) ? VU + 1 : 0, VU >= 4) return !0;
-         return !1
-       }
-       opts() {
-         const [UU, oU, yU] = Jy;
-         return {
-           texture: Oy,
-           capacity: this.tier.capacity,
-           minLifeTime: sy[0] / ey.b,
-           maxLifeTime: sy[1] / ey.b,
-           minEmitPower: 1.1 * ey.b * .8,
-           maxEmitPower: 1.1 * ey.b * 1.2,
-           minSize: ay[0],
-           maxSize: ay[1],
-           emitRate: 0,
- ... (104 more removed lines; see GitHub link above)
+         if (FU) {
+           const FU = UU.length;
+           for (let nU = 0; nU < FU; nU++) {
+             pU = 0;
+             for (let NU = 0; NU < uU; NU++) tU.push(gU.p.CatmullRom(UU[nU % FU], UU[(nU + 1) % FU], UU[(nU + 2) % FU], UU[(nU + 3) % FU], pU)), pU += aU
+           }
+           tU.push(tU[0])
+         } else {
+           const FU = [];
+           FU.push(UU[0].clone()), FU.push(...UU), FU.push(UU[UU.length - 1].clone());
+           let nU = 0;
+           for (; nU < FU.length - 3; nU++) {
+             pU = 0;
+             for (let UU = 0; UU < uU; UU++) tU.push(gU.p.CatmullRom(FU[nU], FU[nU + 1], FU[nU + 2], FU[nU + 3], pU)), pU += aU
+           }
+           nU--, tU.push(gU.p.CatmullRom(FU[nU], FU[nU + 1], FU[nU + 2], FU[nU + 3], pU))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1982-L1984` → after: `L235-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L235-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L235-L269) · [Before (L1982-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L1982-L1984)

```diff
-         if ("intro" === this.stage) {
-           if (this.drawClosable(this.closable(oU)), this.snowCleared ||= yU <= 0, !(oU >= this.introUntil || this.snowCleared && yU > 0)) return void this.draw(qU);
-           this.fadeOut(oU, this.drawn)
+         return new AU(tU)
+       }
+       static ArcThru3Points(UU, uU, FU) {
+         let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
+           aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           pU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         const nU = [],
+           NU = uU.subtract(UU),
+           dU = FU.subtract(uU),
+           oU = UU.subtract(FU),
+           WU = gU.p.Cross(NU, dU),
+           KU = WU.length();
+         if (KU < Math.pow(10, -8)) return new AU(nU);
+         const xU = NU.lengthSquared(),
+           LU = dU.lengthSquared(),
+           eU = oU.lengthSquared(),
+ ... (19 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1986-L2000` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L271) · [Before (L1986-L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L1986-L2000)

```diff
-         const RU = this.outFrom * (1 - (oU - this.stageAt) / 200);
-         RU <= 0 && this.setStage("off", oU), this.draw(Math.max(0, RU))
-       }
-       closable(UU) {
-         return "intro" === this.stage && UU - this.stageAt >= 1e3
-       }
-       setStage(UU, oU) {
-         this.stage = UU, this.stageAt = oU, this.drawClosable(!1)
-       }
-       startIntro(UU, oU) {
-         const yU = this.introCount();
-         TU.k.setItem(xy, yU + 1), this.introUntil = UU + (yU < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", UU), this.stageAt = UU - 300 * oU
-       }
-       fadeOut(UU, oU) {
-         this.outFrom = Math.max(0, oU), this.setStage("out", UU)
+         return new AU(nU)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2002-L2004` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L273-L274) · [Before (L2002-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L2002-L2004)

```diff
-       introCount() {
-         var UU;
-         return null !== (UU = TU.k.getItem(xy)) && void 0 !== UU ? UU : 0
+       constructor(UU) {
+         this._length = 0, this._points = UU, this._length = this._computeLength(UU)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2006-L2012` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L276-L277) · [Before (L2006-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L2006-L2012)

```diff
-       snowAlpha(UU) {
-         var oU, yU, qU, RU;
-         (null === (oU = this.fade) || void 0 === oU || !oU.isConnected) && UU - this.fadeLookedAt >= 250 && (this.fadeLookedAt = UU, this.fade = document.querySelector(`[${Ay.b}]`));
-         const DU = null === (yU = this.fade) || void 0 === yU ? void 0 : yU.style;
-         if (!DU || "none" === DU.display) return 0;
-         const VU = null !== (qU = null === (RU = DU.backgroundColor.match(/\d+/g)) || void 0 === RU ? void 0 : RU.slice(0, 3).map(Number)) && void 0 !== qU ? qU : [];
-         return 3 === VU.length && VU.every((UU => UU >= 200)) && Number(DU.opacity) || 0
+       getPoints() {
+         return this._points
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2014-L2016` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L279-L280) · [Before (L2014-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L2014-L2016)

```diff
-       draw(UU) {
-         const oU = Math.round(100 * UU) / 100;
-         this.element && oU !== this.drawn && (this.drawn = oU, this.element.style.opacity = String(oU), this.element.style.display = oU > 0 ? "flex" : "none")
+       length() {
+         return this._length
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2018-L2019` → after: `L282-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L282-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L282-L287) · [Before (L2018-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L2018-L2019)

```diff
-       drawClosable(UU) {
-         this.element && UU !== this.drawnClosable && (this.drawnClosable = UU, this.element.classList.toggle("Closable", UU))
+       continue (UU) {
+         const uU = this._points[this._points.length - 1],
+           FU = this._points.slice(),
+           tU = UU.getPoints();
+         for (let aU = 1; aU < tU.length; aU++) FU.push(tU[aU].subtract(tU[0]).add(uU));
+         return new AU(FU)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2021-L2197` → after: `L289-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L289-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L289-L292) · [Before (L2021-L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L2021-L2197)

```diff
-     }
-     const zy = (0, DU.memo)((function(UU) {
-         let {
-           controller: oU
-         } = UU;
-         const {
-           t: yU
-         } = (0, hU.J)(), {
-           isTouchScreen: qU
-         } = (0, ZU.q)(["isTouchScreen"]), RU = (0, nU.y)();
-         return (0, DU.useEffect)((() => {
-           const UU = () => {
-             oU.close()
-           };
-           return window.addEventListener("pointerdown", UU, !0), () => {
-             window.removeEventListener("pointerdown", UU, !0)
- ... (161 more removed lines; see GitHub link above)
+       _computeLength(UU) {
+         let uU = 0;
+         for (let FU = 1; FU < UU.length; FU++) uU += UU[FU].subtract(UU[FU - 1]).length();
+         return uU
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2201` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L296) · [Before (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L2201)

```diff
-   42149: (UU, oU, yU) => {
+   42042: (UU, uU, FU) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2206-L2209` → after: `L300-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L300-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L300-L303) · [Before (L2206-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L2206-L2209)

```diff
-     const qU = 1 / .6,
-       RU = {
-         kind: "smokePuff"
-       };
+     var tU = FU(42047);
+     const aU = (UU, uU, FU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : FU && "object" === typeof UU ? {
+       ...UU
+     } : null : UU.clone(uU) : null;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2211-L2243` → after: `L305-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L305-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L305-L333) · [Before (L2211-L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L2211-L2243)

```diff
-       constructor(UU, oU, yU) {
-         this.style = UU, this.capacity = oU, this.half = yU, this.particles = null, this.lastFrame = -1
-       }
-       emit(UU, oU, yU) {
-         let DU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
-         return yU !== this.lastFrame && (this.lastFrame = yU, this.particles || (this.particles = UU.createParticles(function(UU, oU) {
-           const [
-             [yU, DU, VU],
-             [kU, MU, ZU]
-           ] = UU.colours;
-           return {
-             texture: UU.soft ? RU : "square_particle",
-             capacity: oU,
-             minLifeTime: UU.life[0] / qU,
-             maxLifeTime: UU.life[1] / qU,
-             minEmitPower: UU.power[0] * qU,
- ... (17 more removed lines; see GitHub link above)
+       static DeepCopy(UU, uU, FU, gU) {
+         let pU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const nU = function(UU) {
+           const uU = [];
+           do {
+             const FU = Object.getOwnPropertyNames(UU);
+             for (const UU of FU) - 1 === uU.indexOf(UU) && uU.push(UU)
+           } while (UU = Object.getPrototypeOf(UU));
+           return uU
+         }(UU);
+         for (const dU of nU) {
+           if ("_" === dU[0] && (!gU || -1 === gU.indexOf(dU))) continue;
+           if (dU.endsWith("Observable")) continue;
+           if (FU && -1 !== FU.indexOf(dU)) continue;
+           const nU = UU[dU],
+             AU = typeof nU;
+ ... (13 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2245-L2252` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L335) · [Before (L2245-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L2245-L2252)

```diff
-         }(this.style, this.capacity), {
-           pos: oU,
-           half: this.half
-         })), this.particles.moveTo(oU, this.half), this.particles.emit(DU), !0)
-       }
-       dispose() {
-         var UU;
-         null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null
+         }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2256` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L339) · [Before (L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L2256)

```diff
-   41875: (UU, oU, yU) => {
+   42047: (UU, uU, FU) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2260-L2264` → after: `L343-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L343-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/304.js#L343-L394) · [Before (L2260-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/304.js#L2260-L2264)

```diff
-     const qU = 1400,
-       RU = .45;
- 
-     function DU(UU) {
-       return UU < qU ? Math.pow(qU / UU, RU) : 1
+     class tU {
+       static _CheckLimit(UU, uU) {
+         let FU = tU._LogLimitOutputs[UU];
+         return FU ? FU.current++ : (FU = {
+           limit: uU,
+           current: 1
+         }, tU._LogLimitOutputs[UU] = FU), FU.current <= FU.limit
+       }
+       static _GenerateLimitMessage(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const FU = tU._LogLimitOutputs[UU];
+         if (!FU || !tU.MessageLimitReached) return;
+         const aU = this._Levels[uU];
+         FU.current === FU.limit && tU[aU.name](tU.MessageLimitReached.replace(/%LIMIT%/g, "" + FU.limit).replace(/%TYPE%/g, aU.name ?? ""))
+       }
+       static _AddLogEntry(UU) {
+ ... (36 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L4-L10` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L4-L17) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L4-L10)

```diff
-   44254: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => DU,
-       d: () => VU
-     });
-     var qU = yU(2351);
-     let RU = !1;
+   42179: (UU, uU, FU) => {
+     var tU = {
+       "./cape_cow_cream.png": 30166,
+       "./cape_cow_normal.png": 30174,
+       "./cape_creator_level1.png": 30177,
+       "./cape_creator_level2.png": 30184,
+       "./cape_creator_level3.png": 30193,
+       "./cape_none.png": 30202,
+       "./cape_pig.png": 30211,
+       "./cape_sheep.png": 30220,
+       "./cape_super.png": 30229,
+       "./cape_super_inverted.png": 30238,
+       "./cape_youtuber.png": 30247
+     };
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L12-L13` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L19-L21) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L12-L13)

```diff
-     function DU() {
-       RU = !0
+     function aU(UU) {
+       var uU = gU(UU);
+       return FU(uU)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L16-L17` → after: `L24-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L24-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L24-L37) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L16-L17)

```diff
-     function VU() {
-       RU && (RU = !1, (0, qU.e)())
+     function gU(UU) {
+       if (!FU.o(tU, UU)) {
+         var uU = new Error("Cannot find module '" + UU + "'");
+         throw uU.code = "MODULE_NOT_FOUND", uU
+       }
+       return tU[UU]
+     }
+     aU.keys = function() {
+       return Object.keys(tU)
+     }, aU.resolve = gU, UU.exports = aU, aU.id = 42179
+   },
+   42538: (UU, uU, FU) => {
+     function tU(UU) {
+       return void 0 === UU ? void 0 : [UU[0], UU[1], UU[2]]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L20` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L66) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L20)

```diff
-   44093: (UU, oU, yU) => {
+   42536: (UU, uU, FU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L33-L39` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L226) · [Before (L33-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L33-L39)

```diff
-       l: () => YU,
-       n: () => JU,
-       o: () => tU,
-       q: () => HU,
-       u: () => NU,
-       v: () => xU,
-       z: () => WU
+       k: () => pU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L41-L78` → after: `L228-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L228-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L228-L233) · [Before (L41-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L41-L78)

```diff
-     var qU = yU(1744),
-       RU = yU(28),
-       DU = yU(1560),
-       VU = yU(3725),
-       kU = yU(6316),
-       MU = yU(6282),
-       ZU = yU(5311);
-     let nU, TU = !1,
-       hU = !1,
-       PU = !1,
-       pU = !1;
-     const mU = 1300,
-       CU = 3e3;
-     let wU = 0,
-       KU = !1,
-       FU = !1,
- ... (22 more removed lines; see GitHub link above)
+     var tU = FU(229);
+     const aU = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2" … [truncated]
+       gU = "PetRoot";
+     let pU = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       nU = aU;
+     new Map, new Map;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L81-L86` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L236-L237) · [Before (L81-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L81-L86)

```diff
-       let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (UU !== rU) {
-         rU = UU;
-         for (const UU of [...OU]) UU(rU);
-         oU && jU()
-       }
+       var uU;
+       return null !== (uU = (0, tU.b)(pU, UU)) && void 0 !== uU ? uU : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L90-L92` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L241-L242) · [Before (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L90-L92)

```diff
-       return OU.add(UU), () => {
-         OU.delete(UU)
-       }
+       var uU;
+       return null !== (uU = (0, tU.b)(nU, UU)) && void 0 !== uU ? uU : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L94-L96` → after: `L244-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L244-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L244-L304) · [Before (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L94-L96)

```diff
- 
-     function bU() {
-       (0, kU.k)(VU.x.Menu, (0, DU.v)() ? 0 : VU.x.Menu)
+   },
+   42531: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => nU,
+       f: () => dU,
+       g: () => NU,
+       i: () => oU
+     });
+     var tU = FU(229),
+       aU = FU(3516),
+       gU = FU(42536);
+     const pU = ["hat", "head"];
+     class nU {
+       constructor() {
+         this.pose = {
+           pos: [0, 0, 0],
+ ... (45 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L99-L100` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L307-L308) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L99-L100)

```diff
-     function xU() {
-       FU = !1, eU = 0, bU(), jU()
+     function NU(UU, uU) {
+       return UU.bobAmplitude * Math.sin(2 * Math.PI * UU.bobHz * uU)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L103-L105` → after: `L311-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L311-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L311-L317) · [Before (L103-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L103-L105)

```diff
-     function NU(UU) {
-       return aU.add(UU), () => {
-         aU.delete(UU)
+     function dU(UU, uU) {
+       let FU = gU.g;
+       for (const nU of pU) {
+         const pU = UU[nU];
+         if (void 0 === pU) continue;
+         const NU = (0, tU.b)(gU.d[nU], pU);
+         void 0 !== NU && NU > FU && !AU((0, tU.b)(aU.g[nU], pU), uU) && (FU = NU)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L109-L110` → after: `L322-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L322-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L322-L328) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L109-L110)

```diff
-     function zU(UU) {
-       hU = !1, UU !== TU && (TU = UU, pU = !1, clearTimeout(nU), PU = !TU && sU, TU ? (KU = !1, FU = !1, eU = 0) : QU() && !sU && (FU = !0), sU = !1, TU && !QU() && EU(), cU(), PU && jU())
+     function AU(UU, uU) {
+       var FU;
+       const tU = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.attachments) && void 0 !== FU ? FU : [];
+       return tU.length > 0 && tU.every((UU => {
+         var FU, tU;
+         return null !== (FU = null === (tU = UU.hideOnArmourPartsEquip) || void 0 === tU ? void 0 : tU.some(uU)) && void 0 !== FU && FU
+       }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L113-L114` → after: `L331-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L331-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L331-L333) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L113-L114)

```diff
-     function vU(UU) {
-       UU !== KU && (KU = UU, UU || jU())
+     function oU(UU, uU, FU, tU, aU) {
+       const [gU, pU, nU] = FU;
+       UU[0] = uU[0] + gU * aU + nU * tU, UU[1] = uU[1] + pU, UU[2] = uU[2] - gU * tU + nU * aU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L117-L118` → after: `L344-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L344-L346) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L117-L118)

```diff
-     function tU() {
-       hU = !1, pU || !0 !== (0, ZU.g)() || (pU = !0, clearTimeout(nU), nU = setTimeout(LU, mU))
+     function pU(UU, uU, FU, tU, pU, nU) {
+       const NU = tU ? UU.cameraRotationOffset : aU().ZERO;
+       aU().set(gU, pU[0], pU[1], 0), aU().ce(gU, gU, aU().ZERO, UU.Go + UU.je[2] + NU[2]), aU().he(gU, gU, aU().ZERO, FU + UU.je[0] + NU[0]), aU().ye(gU, gU, aU().ZERO, uU + UU.je[1] + NU[1]), aU().add(nU, nU, gU)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L121-L122` → after: `L356-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L356-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L356-L361) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L121-L122)

```diff
-     function gU() {
-       return (!hU || performance.now() - wU > CU) && (hU = (0, MU.I)().lockPointer(), wU = performance.now()), hU
+     function gU(UU, uU) {
+       var FU;
+       UU.blendMode = uU.blendMode, UU.minLifeTime = uU.minLifeTime, UU.maxLifeTime = uU.maxLifeTime, UU.minSize = uU.minSize, UU.maxSize = uU.maxSize, UU.minEmitPower = uU.minEmitPower, UU.maxEmitPower = uU.maxEmitPower;
+       const gU = null !== (FU = uU.gravity) && void 0 !== FU ? FU : [0, 0, 0];
+       UU.gravity = new tU.tL(gU[0], gU[1], gU[2]);
+       for (const tU of uU.colorGradients) UU.addColorGradient(tU.timeFraction, (0, aU.j)(tU.minColor), tU.maxColor ? (0, aU.j)(tU.maxColor) : void 0)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L125-L126` → after: `L393-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L393-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L393-L396) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L125-L126)

```diff
-     function LU() {
-       IU() && BU() && gU()
+     function CU(UU) {
+       var uU;
+       const FU = null !== (uU = AU.currentUrl.getSearchParam(UU)) && void 0 !== uU ? uU : xU.g.getItem(UU);
+       return null === FU || void 0 === FU || "" === FU ? null : "0" !== FU && "false" !== FU && !1 !== FU && 0 !== FU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L128-L130` → after: `L398-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L398-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L398-L449) · [Before (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L128-L130)

```diff
- 
-     function IU() {
-       return QU() && !TU && !KU && !(0, qU.n)()
+     async function vU(UU, uU) {
+       (0, gU.z)(null);
+       const FU = (0, pU.n)((0, pU.m)(uU.useWebGpu, !0));
+       (0, WU.setWebGpuRequested)("lite" === FU.requested && (0, WU.getWebGpuSupported)());
+       const nU = (0, pU.e)(FU.source);
+       null !== nU && console.info(`Renderer: ${FU.requested} from ${nU}`), null !== FU.fallbackReason && console.warn(`Renderer: ${FU.fallbackReason}`);
+       let AU = FU.fallbackReason;
+       if ("webgl2" !== FU.choice) {
+         const nU = await async function(UU, uU, FU, pU) {
+           const nU = await (0, WU.probeWebGpuAdapter)();
+           if ("usable" !== nU) return (0, WU.setWebGpuFallbackReason)(nU), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
+           if (FU && !0 !== xU.g.getItem(tU.sc)) {
+             if (!0 === xU.g.getItem(bU.L)) return (0, WU.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), bU.e;
+             if (!uU.packForcesWebGpu && !0 === xU.g.getItem(bU.G)) return (0, WU.setWebGpuFallbackReason)(bU.b), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), bU.d;
+             if (await (0, LU.n)(), (0, LU.g)()) return (0, WU.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), LU.c
+           }
+ ... (36 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L134` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L453) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L134)

```diff
-       return PU && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, ZU.e)()
+       return Promise.all([FU.e(316), FU.e(317), FU.e(314), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(326), FU.e(341), FU.e(325), FU.e(319), FU.e(320), FU.e(303), FU.e(0)]).then((() => FU(56642)))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L136-L138` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L455-L456) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L136-L138)

```diff
- 
-     function jU() {
-       QU() ? IU() && !FU && BU() && gU() : TU && !sU && EU()
+     async function sU() {
+       return (await iU()).createSceneParticleSystem
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L140-L142` → after: `L458-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L458-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L458-L463) · [Before (L140-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L140-L142)

```diff
- 
-     function SU() {
-       FU ? (0, ZU.f)() ? XU() : eU = lU : jU()
+     async function GU() {
+       Promise.all([FU.e(316), FU.e(657)]).then((() => FU(56716))).then((UU => {
+         UU.installImageBitmapTextureLoader()
+       })).catch((() => {}));
+       const [UU, uU] = await Promise.all([iU(), Promise.all([FU.e(316), FU.e(317), FU.e(314), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(326), FU.e(341), FU.e(325), FU.e(319), FU.e(320), FU.e(303), FU.e(0)]).then((() => FU(56730))), Promise.all([FU.e(316), FU.e(3 … [truncated]
+       return (0, nU.e)(uU.SkyMaterial), UU.default
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L145-L146` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L466-L467) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L145-L146)

```diff
-     function dU() {
-       eU > 0 && 0 === --eU && XU()
+     function PU(UU) {
+       return "lite" === (0, pU.n)((0, pU.m)(UU, !1)).choice && (0, WU.getWebGpuSupported)() && !xU.g.getItem(bU.u)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L149-L150` → after: `L470-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L470-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L470-L473) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L149-L150)

```diff
-     function uU() {
-       eU = 0
+     function hU(UU) {
+       PU(UU) || GU().catch((UU => {
+         console.warn("Failed to prefetch noa's Babylon backend.", UU)
+       }))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L153-L154` → after: `L476-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L476-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L476-L481) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L153-L154)

```diff
-     function XU() {
-       IU() && !0 === (0, ZU.g)() && gU()
+     function EU(UU) {
+       (0, eU.g)((() => {
+         PU(UU) ? (0, gU.m)().load().catch((UU => {
+           console.warn("Failed to prefetch the Lite renderer.", UU)
+         })) : hU(UU)
+       }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L157-L158` → after: `L493-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L493-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L493-L495) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L157-L158)

```diff
-     function EU() {
-       sU = !0, (0, MU.I)().unlockPointer()
+     function pU(UU) {
+       var uU;
+       return null !== (uU = UU.parentElement) && void 0 !== uU ? uU : UU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L161-L164` → after: `L498-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L498-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L498-L502) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L161-L164)

```diff
-     function WU() {
-       hU = !1, PU = !1, pU = !1, clearTimeout(nU), KU = !1, FU = !1, eU = 0, sU = !1;
-       const UU = TU;
-       TU = !1, UU && cU()
+     function nU(UU, uU) {
+       if (UU.clientWidth <= 0 || UU.clientHeight <= 0 || aU.d.isHeld()) return null;
+       const FU = (0, gU.r)(),
+         [pU, nU] = uU.size(FU);
+       return (0, gU.v)(pU, nU, FU, tU.d.get("clientEscMenuOptions").pixelScale)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L167-L169` → after: `L512-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L512-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L512-L514) · [Before (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L167-L169)

```diff
-     function cU() {
-       for (const UU of [...aU]) UU(TU);
-       RU.m.MT("pointerLockUpdate", TU)
+     function aU(UU) {
+       let uU = 0;
+       return UU > 5 && (uU = .12 * Math.min(UU - 5, 15), UU > 20 && (uU += .01 * (UU - 20))), 1.4 + uU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L172` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L517) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L172)

```diff
-   44071: (UU, oU, yU) => {
+   42243: (UU, uU, FU) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L174-L177` → after: `L519-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L519-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L519-L523) · [Before (L174-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L174-L177)

```diff
-       d: () => hU,
-       e: () => kU,
-       i: () => TU,
-       m: () => ZU,
+       c: () => nU,
+       f: () => NU,
+       h: () => pU,
+       l: () => eU,
+       o: () => xU,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L179` → after: `L525-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L525-L526) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L179)

```diff
-       u: () => nU,
+       r: () => oU,
+       v: () => AU,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L182-L184` → after: `L529-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L529-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L529-L534) · [Before (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L182-L184)

```diff
-     let qU = null,
-       RU = null,
-       DU = null;
+     var tU = FU(40392),
+       aU = FU(40684),
+       gU = FU(42249);
+     const pU = 0,
+       nU = 1,
+       NU = 18;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L187` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L537) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L187)

```diff
-       qU = UU
+       return !1 !== UU && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L190-L195` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L540-L541) · [Before (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L190-L195)

```diff
-     function kU() {
-       return qU
-     }
- 
-     function MU(UU) {
-       RU = UU
+     function AU(UU, uU) {
+       return null !== UU && void 0 !== UU ? UU : uU
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L198-L199` → after: `L544-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L544-L545) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L198-L199)

```diff
-     function ZU() {
-       return RU
+     function oU(UU, uU, FU) {
+       return uU && !FU ? Math.max(1, UU / NU) : 1
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L203` → after: `L551-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L551-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L551-L557) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L203)

```diff
-       DU = UU
+       const uU = UU.camera,
+         FU = Math.min(uU.PUU, uU.jUU),
+         tU = 0 !== FU ? uU.MUU() : UU.Gy.sUU(uU.vUU).XUU,
+         aU = FU * UU.bloxd.fUU(UU.pY),
+         pU = uU.VUU();
+       for (let gU = 0; gU < 3; gU++) KU[gU] = tU[gU] - pU[gU] * aU;
+       return (0, gU.e)(uU, uU.heading, uU.pitch, 0 !== FU, UU.Io.puU().nuU, KU), KU
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L206-L207` → after: `L560-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L560-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L560-L604) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L206-L207)

```diff
-     function TU() {
-       return DU
+     function LU(UU, uU, FU, aU) {
+       const gU = UU.Gy.daU(FU),
+         pU = gU.offset;
+       pU[0] = pU[1] = pU[2] = 0;
+       const nU = UU.Gy.daU(uU);
+       if (aU || !nU || !gU.mesh.isEnabled() || !gU.mesh.isVisible) return 1;
+       const NU = UU.Gy.sUU(FU).XUU,
+         dU = xU(UU),
+         AU = UU.camera.VUU(),
+         oU = dU[0] - NU[0],
+         KU = dU[1] - NU[1],
+         LU = dU[2] - NU[2];
+       if (-(AU[0] * oU + AU[1] * KU + AU[2] * LU) <= 0 || Math.hypot(oU, KU, LU) < .1) return 1;
+       const eU = UU.Io.vY().getFrameId();
+       let bU = WU.get(nU);
+       if (bU || (bU = {
+ ... (29 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L210-L212` → after: `L607-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L607-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L607-L612) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L210-L212)

```diff
-     function hU() {
-       var UU, oU;
-       return !0 === (null === (UU = RU) || void 0 === UU || null === (oU = UU.currentViewer) || void 0 === oU ? void 0 : oU.inPlayback)
+     function eU(UU, uU) {
+       const {
+         mesh: FU,
+         offset: tU
+       } = UU.Gy.daU(uU), gU = UU.Gy.sUU(uU).XUU, pU = gU[0] + tU[0], nU = gU[1] + tU[1], NU = gU[2] + tU[2];
+       (0, aU.q)(FU, pU, nU, NU)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L215` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L615) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L215)

```diff
-   44251: (UU, oU, yU) => {
+   42171: (UU, uU, FU) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L217-L219` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L617) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L217-L219)

```diff
-       e: () => VU,
-       i: () => DU,
-       l: () => kU
+       e: () => WU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L221-L222` → after: `L619-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L619-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L619-L623) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L221-L222)

```diff
-     var qU = yU(43959),
-       RU = yU(38958);
+     var tU = FU(40523),
+       aU = FU(40642),
+       gU = FU(40632),
+       pU = FU(40546),
+       nU = FU(40530);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L225-L254` → after: `L626-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L626-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L626-L636) · [Before (L225-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L225-L254)

```diff
-       if (UU.queries.drawCensus() < qU.ub.BYTES) return null;
-       const oU = UU.memoryData(UU.scratch(), qU.ub.BYTES, 4, "the draw census");
-       return null === oU ? null : {
-         terrainOpaque: qU.ub.terrainOpaque(oU, 0),
-         terrainTransparent: qU.ub.terrainTransparent(oU, 0),
-         terrainPack: qU.ub.terrainPack(oU, 0),
-         earthSky: qU.ub.earthSky(oU, 0),
-         skyMeshes: qU.ub.skyMeshes(oU, 0),
-         regular: qU.ub.regular(oU, 0),
-         thin: qU.ub.thin(oU, 0),
-         line: qU.ub.line(oU, 0),
-         text: qU.ub.text(oU, 0),
-         particles: qU.ub.particles(oU, 0),
-         terrainParts: qU.ub.terrainParts(oU, 0),
-         terrainCompiling: qU.ub.terrainCompiling(oU, 0),
-         ringCopiesMax: qU.ub.ringCopiesMax(oU, 0),
- ... (14 more removed lines; see GitHub link above)
+       return `\n\t\t\t\t${(0,nU.w)(UU,"mat2","rotate",[{name:"ang",type:"float"}],`\
+       n\ t\ t\ t\ t\ t$ {
+         (0, nU.A)(UU, "float", "s", "sin(ang)")
+       }\
+       n\ t\ t\ t\ t\ t$ {
+         (0, nU.A)(UU, "float", "c", "cos(ang)")
+       }\
+       n\ t\ t\ t\ t\ treturn $ {
+         (0, nU.o)(UU, "mat2", "c", "s", "-s", "c")
+       };\
+       n\ t\ t\ t\ t`)}\n\t\t\t`
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L257-L269` → after: `L639-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L639-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L639-L643) · [Before (L257-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L257-L269)

```diff
-     function VU(UU) {
-       const {
-         terrainOpaque: oU,
-         terrainTransparent: yU,
-         earthSky: qU,
-         skyMeshes: RU,
-         regular: DU,
-         thin: VU,
-         line: kU,
-         text: MU,
-         particles: ZU
-       } = UU;
-       return oU + yU + qU + RU + DU + VU + kU + MU + ZU
+     function dU(UU, uU) {
+       let FU = (0, nU.zb)(UU, "skele" + (uU - 1));
+       for (let aU = uU - 2; aU >= 0; aU--) FU = (0, nU.rb)(UU, `boneIdx == ${aU}`, (0, nU.zb)(UU, `skele${aU}`), FU);
+       const tU = "bone.yz + rotate(bone.x) * pivot - pivot";
+       return `\n\t\t\t\t${(0,nU.A)(UU,"int","boneIdx",(0,nU.ub)(UU,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,nU.A)(UU,"vec3","bone",FU)}\n\t\t\t\t${(0,nU.A)(UU,"vec2","pivot",(0,nU.o)(UU,"vec2","0.0",`${(0,nU.Fb)(UU,"position")}.z`))}\n\t\t\t\t${(0,nU.$)(UU)?`positi … [truncated]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L272-L305` → after: `L646-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L646-L647) · [Before (L272-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L272-L305)

```diff
-     function kU() {
-       const UU = (0, RU.j)();
-       return !0 === (null === UU || void 0 === UU ? void 0 : UU.isCoreRunning) ? function(UU) {
-         const oU = DU(UU);
-         if (null === oU) return [];
-         const {
-           terrainOpaque: yU,
-           terrainTransparent: qU,
-           terrainPack: RU,
-           earthSky: kU,
-           skyMeshes: MU,
-           regular: ZU,
-           thin: nU,
-           line: TU,
-           text: hU,
-           particles: PU
- ... (18 more removed lines; see GitHub link above)
+     function AU(UU) {
+       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,nU.o)(UU,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L308` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L692) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L308)

```diff
-   44226: (UU, oU, yU) => {
+   42059: (UU, uU, FU) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L310` → after: `L694-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L694-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L694-L737) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L310)

```diff
-       b: () => pU,
+       e: () => AU,
+       i: () => oU
+     });
+     var tU = FU(40523),
+       aU = FU(40632),
+       gU = FU(40530),
+       pU = FU(40546);
+     const nU = "bloxdTextLodBias",
+       NU = [{
+         name: nU,
+         type: "float"
+       }],
+       dU = "bloxdTextSample",
+       AU = {
+         planes: -.5,
+         boards: -.5
+ ... (28 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L314-L321` → after: `L741-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L741-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L741-L744) · [Before (L314-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L314-L321)

```diff
-     var qU = yU(2354),
-       RU = yU(1567),
-       DU = yU(38958),
-       VU = yU(43980),
-       kU = yU(43989),
-       MU = yU(44010);
-     const ZU = new RU.c;
-     let nU = !1;
+     var tU = FU(40676),
+       aU = FU(40563);
+     const gU = new Set;
+     let pU = null;
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L324-L325` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L747) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L324-L325)

```diff
-       const oU = (0, DU.j)();
-       return null !== oU && +UU === oU.api.localId
+       pU = UU
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L328-L347` → after: `L750-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L750-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L750-L752) · [Before (L328-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L328-L347)

```diff
-     function hU() {
-       nU || (nU = !0, (0, MU.n)(VU.n, (UU => {
-         var oU, yU;
-         const qU = (0, kU.h)(VU.n, UU);
-         if (!(0, kU.d)(qU)) return;
-         const RU = qU;
-         TU(RU.Tq) && PU(RU.hq, {
-           icon: RU.mq,
-           level: RU.wq,
-           displayName: null !== (oU = RU.Pq) && void 0 !== oU ? oU : null,
-           durationMs: null !== (yU = RU.Cq) && void 0 !== yU ? yU : null
-         })
-       })), (0, MU.n)(VU.W, (UU => {
-         const oU = (0, kU.h)(VU.W, UU);
-         if (!(0, kU.d)(oU)) return;
-         const yU = oU;
- ... (4 more removed lines; see GitHub link above)
+     function NU(UU) {
+       if (!pU) throw new Error("No SkyMaterial: WebGL2's backend installs it");
+       return new pU("sky", UU)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L350-L358` → after: `L755-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L755-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L755-L763) · [Before (L350-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L350-L358)

```diff
-     function PU(UU, oU) {
-       qU.d.update(UU, oU), ZU.forEach((oU => {
-         oU(UU)
-       }))
-     }
-     const pU = {
-       localEffectUpdated: {
-         watch: UU => ZU.add(UU)
-       }
+     function dU(UU, uU, FU) {
+       if (!(0, tU.f)(UU)) return void UU.material.forceCompilation(UU, uU);
+       const pU = () => {
+         if (UU.uZ()) return void gU.delete(UU);
+         const tU = (0, aU.jb)(UU.material);
+         if (![null === tU || void 0 === tU ? void 0 : tU.diffuseTexture, null === tU || void 0 === tU ? void 0 : tU.opacityTexture, null === tU || void 0 === tU ? void 0 : tU.emissiveTexture, null === tU || void 0 === tU ? void 0 : tU.reflectionTexture].every((UU => !UU || FU.pre … [truncated]
+         gU.delete(UU), uU()
+       };
+       pU()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L361-L401` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L766) · [Before (L361-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L361-L401)

```diff
-   44235: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => nU
-     });
-     var qU = yU(6298),
-       RU = yU(6296),
-       DU = yU(43998),
-       VU = yU(44010);
-     const kU = new Set(qU.T),
-       MU = qU.T.map((UU => (new TextEncoder).encode(UU))),
-       ZU = new Map;
- 
-     function nU(UU, oU) {
-       var yU;
-       return null === (yU = ZU.get(UU)) || void 0 === yU ? void 0 : yU[oU]
-     }(0, VU.n)(qU.qc.NewOtherEntitySettings, (UU => {
- ... (25 more removed lines; see GitHub link above)
+   42235: (UU, uU, FU) => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L405` → after: `L770-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L770-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L770-L778) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L405)

```diff
-       g: () => TU
+       j: () => OU,
+       l: () => Wu,
+       o: () => Nu,
+       q: () => nu,
+       t: () => lU,
+       w: () => VU,
+       x: () => TU,
+       y: () => gu,
+       B: () => Ku
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L407-L414` → after: `L780-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L780-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L780-L810) · [Before (L407-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L407-L414)

```diff
-     var qU = yU(42001),
-       RU = yU(2343),
-       DU = yU(1567),
-       VU = yU(43980),
-       kU = yU(43989),
-       MU = yU(44010);
-     const ZU = new qU.e;
-     let nU = {};
+     var tU = FU(1424),
+       aU = FU(1498),
+       gU = FU(371),
+       pU = FU(703),
+       nU = FU(2565),
+       NU = FU(1717),
+       dU = FU(5989),
+       AU = FU(6011),
+       oU = FU(2841),
+       WU = FU(40584),
+       KU = FU(40577),
+       xU = FU(41226),
+       LU = FU(40841),
+       eU = FU(40713),
+       bU = FU(40504),
+       qU = FU(42243),
+ ... (15 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L416-L417` → after: `L812-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L812-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L812-L815) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L416-L417)

```diff
-     function TU(UU) {
-       return nU[UU]
+     function QU(UU, uU, FU, tU, aU, gU, pU, nU) {
+       for (const NU of [-1, 1])
+         for (const gU of [-1, 1]) rU(UU, uU, FU + nU * NU, tU + nU * gU, aU, pU);
+       rU(UU, uU, FU, tU, aU, gU)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L421-L422` → after: `L818-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L818-L819) · [Before (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L421-L422)

```diff
-     function PU(UU) {
-       return hU.add(UU)
+     function rU(UU, uU, FU, tU, aU, gU) {
+       UU.save(), UU.translate(FU, tU), UU.scale(aU, aU), UU.fillStyle = gU, UU.fill(uU), UU.restore()
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L425-L465` → after: `L842-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L842-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L842-L861) · [Before (L425-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L425-L465)

```diff
-     function pU(UU) {
-       hU.callEach(UU, "a roster listener")
-     }(0, MU.n)(VU.hb, (UU => {
-       const oU = (0, kU.h)(VU.hb, UU);
-       if (void 0 === oU) return;
-       const yU = oU.UU.some((UU => {
-           let {
-             oU: oU,
-             yU: yU
-           } = UU;
-           return null !== yU && ZU.has(oU) && ZU.getName(oU) !== yU
-         })),
-         {
-           added: qU,
-           removed: DU,
-           settingChanges: MU
- ... (25 more removed lines; see GitHub link above)
+     function lU(UU, uU) {
+       return UU.flatMap((UU => {
+         var FU;
+         if ("object" === typeof UU && "chatTag" in UU) return [UU];
+         if (HU(UU)) return [UU];
+         if ((0, gU.Jb)(UU)) return [{
+           str: ""
+         }];
+         if ((0, gU.Hb)(UU)) {
+           const FU = (0, JU.b)(UU.action);
+           if (FU) {
+             var pU;
+             const tU = UU.style;
+             return [{
+               icon: (0, JU.c)(FU),
+               style: {
+ ... (4 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L467-L503` → after: `L863-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L863-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L863-L894) · [Before (L467-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L467-L503)

```diff
-           of oU) nU[UU] = {
-           ...nU[UU],
-           [yU]: qU
-         };
-         pU({
-           kind: "cosmetics",
-           updates: oU
-         })
-       }
-     })), (0, MU.g)((() => {
-       ZU.clear(), nU = {}, RU.c.clear(), pU({
-         kind: "reset"
-       })
-     })), (0, MU.k)((() => {
-       ZU.clear(), pU({
-         kind: "reset"
- ... (21 more removed lines; see GitHub link above)
+           const tU = (0, cU.p)(UU.action, zU.d.get("isTouchScreen")),
+             aU = (0, cU.n)(UU.action);
+           null === tU && null === aU && console.warn(`No key binding found for action: ${UU.action}`), UU = {
+             str: null !== tU && void 0 !== tU ? tU : (0, cU.j)(aU),
+             style: UU.style
+           }
+         }
+         let nU;
+         return nU = "string" !== typeof UU && "str" in UU ? UU : {
+             str: UU
+           }, null !== (FU = nU.style) && void 0 !== FU && FU.fontSize ? nU.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : nU.style ? nU.style.fontSize = `${uU}px` : nU.style = {
+             fontSize: `${uU}px`
+           },
+           function(UU) {
+             if ("object" !== typeof UU.str || !("translationKey" in UU.str)) return [UU];
+             const uU = aU.h.get().getCurrentLanguageCode(),
+ ... (16 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L506-L512` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L897) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L506-L512)

```diff
-       let {
-         deadEId: oU,
-         killerEId: yU,
-         killerLifeformType: qU,
-         withItem: RU,
-         killstreak: DU
-       } = UU;
+       const uU = Object.keys(UU).length;
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L514-L522` → after: `L899-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L899-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L899-L900) · [Before (L514-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L514-L522)

```diff
-         killer: eU({
-           eId: yU,
-           lifeformType: qU
-         }),
-         victim: eU({
-           eId: oU
-         }),
-         withItem: RU,
-         killstreak: DU
+         width: XU.EFFECT_ICON_SIZE * uU,
+         height: uU > 0 ? XU.EFFECT_ICON_SIZE : 0
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L527-L537` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L905) · [Before (L527-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L527-L537)

```diff
-       let {
-         killer: oU,
-         victim: yU,
-         withItem: qU
-       } = UU;
-       return {
-         killer: eU(oU),
-         victim: eU(yU),
-         withItem: qU,
-         killstreak: 0
-       }
+       return UU && void 0 !== UU.str
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L541` → after: `L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L909) · [Before (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L541)

```diff
-       aU && JU((() => "killed" === UU.kind ? pU(UU.body) : mU(UU.body)))
+       return UU && "object" === typeof UU && "icon" in UU && !("mainRGB" in UU)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L546` → after: `L912-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L912-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L912-L922) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L546)

```diff
-     function FU(UU, oU) {
+     function mU(UU) {
+       return UU && "object" === typeof UU && "mainRGB" in UU
+     }
+ 
+     function wU(UU) {
+       var uU, FU;
+       const tU = null !== (uU = TU(UU) ? null === (FU = UU.style) || void 0 === FU ? void 0 : FU.fontSize : void 0) && void 0 !== uU ? uU : `${XU.DEFAULT_FONT_SIZE}px`;
+       return RU.text(Number(tU.replace("px", "")))
+     }
+ 
+     function YU(UU) {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L548` → after: `L924-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L924-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L924-L925) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L548)

```diff
-       return TU.f.has(UU) ? null === (yU = TU.f.getSettings(UU)) || void 0 === yU ? void 0 : yU[oU] : (0, nU.e)(UU, oU)
+       const FU = null !== (uU = Object.hasOwn(kU.e, UU) ? kU.e[UU] : null) && void 0 !== uU ? uU : (0, NU.d)(UU, (0, NU.m)(UU));
+       return FU || console.warn(`Unknown rank icon "${UU}" \u2014 not in the bundled Font Awesome subset.`), FU
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L552-L568` → after: `L929-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L929-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L929-L938) · [Before (L552-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L552-L568)

```diff
-       var oU, yU, VU, kU, nU;
-       let {
-         eId: hU,
-         name: PU,
-         colour: pU,
-         lifeformType: mU
-       } = UU;
-       if (void 0 === hU || null === hU || "" === hU) {
-         const UU = PU || null;
-         return {
-           id: null,
-           shownName: UU,
-           lifeformType: null === UU && null !== mU && void 0 !== mU ? mU : null,
-           colour: pU || null,
-           local: !1,
-           realName: null
- ... (1 more removed lines; see GitHub link above)
+       return mU(UU) ? "" : DU(UU)
+     }
+ 
+     function DU(UU) {
+       if (!TU(UU)) return "";
+       if ("string" === typeof UU.str) return UU.str;
+       if ("translationKey" in UU.str) {
+         const uU = aU.h.get().getCurrentLanguageCode(),
+           FU = (0, tU.r)(UU.str.params, hU.b.shown);
+         return (0, tU.x)(uU, UU.str.translationKey, FU)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L570-L579` → after: `L940-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L940-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L940-L964) · [Before (L570-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L570-L579)

```diff
-       const CU = String(hU),
-         eU = null === (oU = (0, ZU.j)()) || void 0 === oU ? void 0 : oU.api,
-         lU = void 0 !== eU && String(eU.localId) === CU,
-         sU = null !== (yU = TU.f.getName(CU)) && void 0 !== yU ? yU : null,
-         rU = null !== (VU = FU(CU, "hideNameSeed")) && void 0 !== VU ? VU : null;
-       let aU = null === sU ? null : (0, qU.e)(sU, !DU.featureFlags.canSeeRealPlayerNames, rU) || null,
-         OU = null;
-       if (null === aU && void 0 !== eU) {
-         const UU = eU.getEntityType(CU);
-         "Player" !== UU && (aU = (0, MU.j)(eU, +CU) || null), OU = RU.k.includes(UU) ? UU : null
+       return "entityName" in UU.str ? (0, PU.g)(UU.str.entityName, hU.b.shown) : ""
+     }
+ 
+     function Uu(UU, uU) {
+       if ((0, GU.Q)(UU) || 0 === UU.length) return {
+         width: 0,
+         height: 0,
+         sizeCache: []
+       };
+       let FU = 0;
+       for (const pU of UU) {
+         const UU = ou(pU);
+         FU = Math.max(FU, UU)
+       }
+       const tU = FU + XU.VERTICAL_PADDING,
+         aU = [];
+ ... (9 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L582-L587` → after: `L967-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L967-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L967-L969) · [Before (L582-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L582-L587)

```diff
-         id: CU,
-         shownName: aU,
-         lifeformType: null === aU && null !== (kU = null !== (nU = OU) && void 0 !== nU ? nU : mU) && void 0 !== kU ? kU : null,
-         colour: pU || FU(CU, "killfeedColour") || (lU ? wU : KU),
-         local: lU,
-         realName: sU
+         width: gU,
+         height: tU,
+         sizeCache: aU
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L590-L594` → after: `L972-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L972-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L972-L985) · [Before (L590-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L590-L594)

```diff
-     const lU = 32;
-     let sU = [],
-       rU = null,
-       aU = !1,
-       OU = !1;
+ 
+     function uu(UU, uU) {
+       if (HU(UU)) return ou(UU);
+       if (mU(UU)) return UU.icon === pU.r ? nU.c + XU.HORIZONTAL_PADDING : function(UU) {
+         const uU = YU(UU);
+         if (!uU) return fU;
+         const [FU, tU] = uU.icon;
+         return fU * (FU / tU)
+       }(UU.icon) + XU.HORIZONTAL_PADDING;
+       const FU = wU(UU);
+       return function(UU, uU, FU) {
+         return FU.font = uU, FU.measureText(UU).width
+       }(DU(UU), FU, uU)
+     }
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L597` → after: `L988-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L988-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L988-L994) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L597)

```diff
-       null === rU ? (sU.length === lU && sU.shift(), sU.push(UU)) : rU(UU())
+       return TU(UU) || HU(UU)
+     }
+ 
+     function tu(UU, uU) {
+       const FU = Fu(UU),
+         tU = Fu(uU);
+       return void 0 === UU && !tU || !FU && void 0 === uU ? 0 : FU !== tU ? .5 * XU.HORIZONTAL_PADDING : 0
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L601-L626` → after: `L999-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L999-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L999-L1080) · [Before (L601-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L601-L626)

```diff
-       OU || (OU = !0, (0, PU.n)(VU.qc.PlayerKilled, (UU => {
-         const oU = (0, hU.k)(UU);
-         (0, hU.d)(oU) && JU((() => pU(oU)))
-       })), (0, PU.n)(VU.qc.CustomKillfeed, (UU => {
-         const oU = (0, hU.k)(UU);
-         (0, hU.d)(oU) && (0, hU.d)(oU.killer) && (0, hU.d)(oU.victim) && JU((() => mU(oU)))
-       })), (0, PU.g)((() => {
-         sU = []
-       })))
-     }
-     const YU = Object.freeze([0, 0, 0]),
-       QU = [0, 0, 0],
-       AU = [0, 0, 0],
-       HU = {
-         kill: {
-           watch(UU) {
- ... (10 more removed lines; see GitHub link above)
+       return au ??= document.createElement("canvas").getContext("2d"), au
+     }
+     const pu = () => 0;
+ 
+     function nu(UU, uU, FU, tU, aU) {
+       let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pu;
+       uU += tu(void 0, UU[0]);
+       for (let pU = 0; pU < UU.length; pU++) {
+         const nU = UU[pU],
+           NU = Nu(nU, uU, FU, tU, aU, void 0, gU);
+         uU += 0 === NU ? 0 : NU + tu(nU, UU[pU + 1])
+       }
+     }
+ 
+     function Nu(UU, uU, FU, tU, aU, NU) {
+       var KU;
+ ... (66 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L628-L631` → after: `L1082-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1082-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L1082-L1090) · [Before (L628-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L628-L631)

```diff
-             }), 0);
-             return () => {
-               clearTimeout(oU), aU = !1, rU = null
-             }
+             }(UU.icon),
+             iU = CU.tint;
+           let sU = CU.url;
+           if ((0, ZU.b)(null === (pU = oU.k.itemsClient[UU.icon]) || void 0 === pU ? void 0 : pU.type)) {
+             const uU = UU.icon;
+             if (!oU.k.itemsClient[uU].itemTexture) return void(0, SU.g)(uU, tU).then((UU => {
+               bU(UU), (0, vU.o)(aU)
+             }), (() => {}));
+             sU = (0, jU.g)(uU)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L633-L677` → after: `L1092-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1092-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L1092-L1108) · [Before (L633-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L633-L677)

```diff
-         }
-       },
-       bU = {
-         localPos() {
-           const UU = (0, ZU.j)();
-           if (null === UU) return YU;
-           const oU = UU.api.apiView;
-           for (let yU = 0; yU < 3; yU++) QU[yU] = kU.y.localPos(oU, 0, yU);
-           return QU
-         },
-         targetedBlockPos() {
-           const UU = (0, ZU.j)();
-           if (null === UU || kU.y.targetBlockId(UU.api.apiView, 0) === kU.Uc) return null;
-           for (let oU = 0; oU < 3; oU++) AU[oU] = kU.y.targetBlock(UU.api.apiView, 0, oU);
-           return AU
-         }
- ... (29 more removed lines; see GitHub link above)
+           if (!sU) return;
+           const GU = new Image;
+           xU && (GU.crossOrigin = "anonymous");
+           if (GU.src = sU, iU) return void(GU.onload = () => {
+             const uU = function(UU, uU) {
+               let [FU, tU, aU] = uU;
+               const gU = document.createElement("canvas");
+               gU.width = UU.naturalWidth, gU.height = UU.naturalHeight;
+               const pU = gU.getContext("2d", {
+                 willReadFrequently: !0
+               });
+               return pU.drawImage(UU, 0, 0), pU.globalCompositeOperation = "multiply", pU.fillStyle = `rgb(${FU}, ${tU}, ${aU})`, pU.fillRect(0, 0, gU.width, gU.height), pU.globalCompositeOperation = "destination-in", pU.drawImage(UU, 0, 0), gU
+             }(GU, iU);
+             MU[UU.icon] = uU, bU(uU), (0, vU.o)(aU)
+           });
+           BU[UU.icon] = GU, GU.onload = () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L679-L691` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L1110) · [Before (L679-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L679-L691)

```diff
-         }
-         for (const qU of UU.DU) {
-           const UU = this.members.get(qU);
-           var yU;
-           if (UU) this.members.delete(qU), oU.removed.push({
-             playerId: qU,
-             name: null !== (yU = UU.name) && void 0 !== yU ? yU : void 0
-           })
-         }
-         return oU
-       }
-       has(UU) {
-         return this.members.has(UU)
+         }(UU, uU, FU, tU, aU, xU), tU
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L693-L694` → after: `L1112-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1112-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L1112-L1135) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L693-L694)

```diff
-       ids() {
-         return [...this.members.keys()]
+       const LU = (0, WU.f)(aU);
+       if (mU(UU)) {
+         const aU = null !== NU && void 0 !== NU ? NU : uu(UU, LU);
+         return function(UU, uU, FU, tU, aU, gU) {
+           var NU, dU;
+           if (UU.icon === pU.r) {
+             const UU = gU;
+             return void(0, nU.h)(UU, uU, FU, tU, aU, ((uU, FU, tU, aU, gU, pU) => {
+               QU(UU, uU, FU, tU, aU, gU, pU, XU.TEXT_SHADOW_WIDTH)
+             }))
+           }
+           gU.fillStyle = UU.mainRGB, gU.fillRect(uU, FU, tU, aU);
+           const AU = YU(UU.icon);
+           if (!AU) return;
+           const oU = (null === (NU = UU.nameTag) || void 0 === NU ? void 0 : NU.iconRGB) || "white",
+             WU = (null === (dU = UU.nameTag) || void 0 === dU ? void 0 : dU.iconShadowRGB) || "black",
+ ... (8 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L696` → after: `L1137-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1137-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L1137-L1159) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L696)

```diff
-       getName(UU) {
+       const eU = DU(UU);
+       if (0 === eU.length) return 0;
+       const bU = wU(UU);
+       LU.font = bU;
+       const qU = null !== NU && void 0 !== NU ? NU : uu(UU, LU),
+         CU = TU(UU) && null !== (KU = (0, gU.jc)(UU.style)) && void 0 !== KU ? KU : "white";
+       let iU = FU + tU;
+       return iU -= XU.VERTICAL_PADDING, iU += TU(UU) ? 5 : 0,
+         function(UU, uU, FU, tU, aU, gU, pU) {
+           let nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : XU.TEXT_SHADOW_WIDTH;
+           for (const NU of [-1, 1])
+             for (const aU of [-1, 1]) du(pU, UU, uU + nU * NU, FU + nU * aU, tU, gU);
+           du(pU, UU, uU, FU, tU, aU)
+         }(eU, uU, iU, bU, CU, "black", LU), qU
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L698-L702` → after: `L1161-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1161-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L1161-L1162) · [Before (L698-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L698-L702)

```diff
-         return null !== (oU = null === (yU = this.members.get(UU)) || void 0 === yU ? void 0 : yU.name) && void 0 !== oU ? oU : void 0
-       }
-       getSettings(UU) {
-         var oU;
-         return null === (oU = this.members.get(UU)) || void 0 === oU ? void 0 : oU.settings
+         const tU = null !== (uU = null === (FU = UU.style) || void 0 === FU ? void 0 : FU.fontSize) && void 0 !== uU ? uU : `${XU.DEFAULT_FONT_SIZE}px`;
+         return Number(tU.replace("px", "")) || XU.DEFAULT_FONT_SIZE
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L704-L706` → after: `L1164-L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1164-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L1164-L1214) · [Before (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L704-L706)

```diff
-       getSetting(UU, oU) {
-         var yU;
-         return null === (yU = this.members.get(UU)) || void 0 === yU ? void 0 : yU.settings[oU]
+       return XU.DEFAULT_FONT_SIZE
+     }
+ 
+     function Wu(UU, uU, FU) {
+       let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+         aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const pU = UU.Io.vY(),
+         nU = (0, vU.h)(UU, `${FU}Tex`, tU, aU, {
+           mipped: KU.j.nearestLinearMipLinear,
+           unmipped: KU.j.nearestLinearMipNearest
+         }),
+         NU = (0, xU.q)(UU.Io, FU, (0, LU.j)({
+           width: 1,
+           height: 1
+         }));
+ ... (35 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L708-L709` → after: `L1216-L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1216-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/305.js#L1216-L1261) · [Before (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/305.js#L708-L709)

```diff
-       clear() {
-         this.members.clear()
+     }
+ 
+     function Ku(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const aU = (0, qU.q)(uU, FU, tU);
+       return UU.renderingGroupId = aU ? qU.c : qU.h, aU
+     }
+   },
+   42051: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => dU,
+       h: () => pU,
+       k: () => NU,
+       o: () => nU
+     });
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (124 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L4-L6)

```diff
-   42283: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => RU
+   43114: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => YF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L8` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L8-L36) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L8)

```diff
-     const qU = 1e3;
+     const tU = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
+     var aU = FU(55),
+       gU = FU(3919),
+       pU = FU(1331),
+       nU = FU.n(pU),
+       NU = FU(22),
+       dU = FU(1727),
+       AU = FU(34),
+       oU = FU(1424),
+       WU = FU(39831),
+       KU = FU(1789),
+       xU = FU(25);
+     var LU = FU(41877),
+       eU = FU(41868);
+     const bU = 2 * Math.PI * 17;
+ 
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L10-L12` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L38-L40) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L10-L12)

```diff
-     function RU(UU, oU) {
-       const yU = performance.now() + UU;
-       return 0 !== oU && Math.abs(yU - oU) < qU ? oU : yU
+     function CU(UU) {
+       const uU = 100 / 3;
+       return [UU % 3 * uU, Math.floor(UU / 3) * uU]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L14-L21` → after: `L42-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L42-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L42-L51) · [Before (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L14-L21)

```diff
-   },
-   42275: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => DU,
-       e: () => VU
-     });
-     var qU = yU(28),
-       RU = yU(1747);
+ 
+     function vU(UU, uU, FU) {
+       return function(UU, uU, FU, tU, aU) {
+         const gU = FU / 3,
+           pU = UU => Math.min(2, Math.max(0, Math.floor(UU / gU)));
+         return 3 * pU(aU - uU) + 2 - pU(tU - UU)
+       }(UU.santaMarketMinX, UU.santaMarketMinZ, UU.santaMarketSize, uU, FU)
+     }
+     const iU = "secretSantaDistrictEntered",
+       sU = "data-here";
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L23-L24` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L53-L54) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L23-L24)

```diff
-       constructor(UU, oU) {
-         this.sliceEvent = UU, this.slices = oU, this.seq = 0
+       constructor() {
+         this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L26-L27` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L56-L57) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L26-L27)

```diff
-       get(UU) {
-         return this.slices[UU]
+       reset() {
+         this.here = -1, this.bannerAt = [], this.setBanner(null)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L29-L30` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L59-L60) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L29-L30)

```diff
-       set(UU, oU) {
-         this.slices[UU] = oU, qU.m.MT(this.sliceEvent(UU), oU, !0)
+       unbind() {
+         this.drawnHere = -1, this.drawnCell = null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L32-L36` → after: `L62-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L62-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L62-L88) · [Before (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L32-L36)

```diff
-       entry(UU) {
-         return {
-           seq: ++this.seq,
-           at: performance.now(),
-           wire: UU
+       getBanner() {
+         return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
+       }
+       update(UU, uU, FU, tU, aU) {
+         const gU = performance.now(),
+           pU = 100 / UU.santaMarketSize,
+           nU = 4 + .008 * Math.min(1e3, gU - this.lastAt),
+           NU = Math.hypot(uU - this.lastLeft, FU - this.lastTop) > nU * pU;
+         this.lastLeft = uU, this.lastTop = FU, this.lastAt = gU;
+         const dU = NU ? -1 : this.here,
+           AU = function(UU, uU, FU, tU, aU) {
+             if (UU >= 0) {
+               const uU = 100 / 3,
+                 [gU, pU] = CU(UU);
+               if (FU >= gU - aU && FU <= gU + uU + aU && tU >= pU - aU && tU <= pU + uU + aU) return UU
+             }
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L40-L42` → after: `L100-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L100-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L100-L160) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L40-L42)

```diff
- 
-     function VU(UU, oU) {
-       return (0, RU.d)(UU.sliceEvent(oU), (() => UU.get(oU)))
+     const PU = {
+         blend: "person-walking",
+         clues: "magnifying-glass",
+         bells: "bells",
+         tree: "tree-christmas",
+         coal: "coins",
+         caught: "eyes",
+         coaled: "user-secret",
+         give: "gift"
+       },
+       hU = ["blend", "clues", "bells", "tree", "coal"],
+       EU = "secretSantaGiftedTipNext";
+     const yU = "secretSantaTipChanged";
+     class cU {
+       constructor() {
+         this.shown = null, this.count = 0, this.pa = null, this.hideTimer = null
+ ... (45 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L44-L71` → after: `L162-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L162-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L162-L181) · [Before (L44-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L44-L71)

```diff
-   },
-   42717: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       default: () => So
-     });
-     var qU = yU(68);
-     const RU = "shootingLobby",
-       DU = {
-         Red: "#fc6464",
-         Blue: "#4f94f1"
-       };
-     var VU = yU(3796),
-       kU = yU(42549),
-       MU = yU(42543),
-       ZU = yU(42258),
-       nU = yU(1350),
- ... (12 more removed lines; see GitHub link above)
+     class zU {
+       constructor(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.at = UU, this.minSpanMs = uU, this.element = null, this.animation = null
+       }
+       bind(UU, uU, FU) {
+         this.element = UU, this.run(uU, FU)
+       }
+       run(UU) {
+         var uU;
+         let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
+         if (null === (uU = this.animation) || void 0 === uU || uU.cancel(), this.animation = null, !this.element || null === UU) return;
+         const tU = Math.max(1, FU, this.minSpanMs),
+           aU = tU - FU,
+           gU = UU => Math.max(0, Math.min(1, UU / tU));
+         this.animation = this.element.animate([this.at(gU(Math.max(0, UU) + aU)), this.at(gU(aU))], {
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L74-L76` → after: `L184-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L184-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L184-L240) · [Before (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L74-L76)

```diff
-     function eU(UU, oU) {
-       return {
-         "--team": FU(UU, oU)
+     function JU() {
+       return new zU((UU => ({
+         opacity: .5 + .5 * UU
+       })), 5e3)
+     }
+     class SU {
+       constructor() {
+         this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
+       }
+       press(UU, uU, FU) {
+         var tU, aU;
+         this.forgetOldRoundTrips(UU);
+         const gU = UU - this.lastPressAt;
+         if (this.lastPressAt = UU, gU < this.quietMs() || this.awaitingTimedOut(UU) || "idle" !== this.state || FU || UU < this.cooldownUntil || null === uU) return 0;
+         const pU = Math.max(0, uU.awaySpeed) * ((null !== (tU = this.averageRoundTrip) && void 0 !== tU ? tU : 300) / 1e3);
+         return uU.distance + pU > 5 ? 0 : (this.state = "predicted", this.predictedAt = UU, 500 + (null !== (aU = this.averageRoundTrip) && void 0 !== aU ? aU : 0))
+ ... (41 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L79-L82` → after: `L243-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L243-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L243-L247) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L79-L82)

```diff
-     const lU = {
-         Red: `${KU}teamRed`,
-         Blue: `${KU}teamBlue`
-       },
+     const ZU = "secretSantaHudChanged",
+       jU = "SecretSantaHudShown",
+       QU = "SecretSantaMatchOrFinish",
+       rU = "SecretSantaNaughtyLock",
+       IU = ["Wrapping", "Naughty", "Cancelled"],
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L84-L86` → after: `L249-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L249-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L249-L260) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L84-L86)

```diff
-         diamonds: `${KU}mutation_diamonds`,
-         explosives: `${KU}mutation_explosives`,
-         gungame: `${KU}mutation_gungame`
+         shown: !1,
+         market: null,
+         hint: null,
+         status: null,
+         endsAt: 0,
+         naughtyEndsAt: 0,
+         treeLitAt: 0,
+         nextHintAt: 0,
+         pulse: 0,
+         bells: 0,
+         rush: !1,
+         rushBannerAt: 0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L88-L90` → after: `L262-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L262-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L262-L463) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L88-L90)

```diff
- 
-     function rU(UU) {
-       return Object.hasOwn(DU, UU)
+     class BU {
+       constructor(UU) {
+         this.onWrapStart = UU, this.view = kU, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new zU((UU => ({
+           strokeDashoffset: 1 - UU
+         }))), this.targetGlow = JU(), this.circleFade = JU(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new SU, this.district = new GU, this.t … [truncated]
+           this.map = UU, this.drawnInCircle = !1, this.district.unbind()
+         }, this.bindArrow = UU => {
+           this.arrow = UU, this.drawnArrow = ""
+         }, this.bindCountdown = UU => {
+           this.countdown.bind(UU, this.hintMsLeft())
+         }, this.bindTargetGlow = UU => {
+           this.targetGlow.bind(UU, this.hintMsLeft(), this.targetFadeMs())
+         }, this.bindCircleFade = UU => {
+           this.circleFade.bind(UU, this.hintMsLeft(), this.targetFadeMs())
+         }, this.bindRing = UU => {
+           var uU;
+ ... (186 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L99-L100` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L466-L467) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L99-L100)

```diff
-     function OU(UU) {
-       return aU[UU]
+     function MU(UU, uU) {
+       return 0 === UU || uU - UU > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? uU : Math.min(UU, uU)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L102-L109` → after: `L469-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L469-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L469-L516) · [Before (L102-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L102-L109)

```diff
-     var JU = yU(42275),
-       GU = yU(1548);
-     const YU = ["Red", "Blue"],
-       QU = {
-         streak: `${KU}scoreIs_streak`,
-         diamonds: `${KU}scoreIs_diamonds`,
-         kills: `${KU}scoreIs_kills`
-       };
+     var XU = FU(1548);
+     const RU = "secretSantaControlsShown",
+       fU = (0, aU.memo)((function(UU) {
+         let {
+           controller: uU
+         } = UU;
+         const {
+           isTouchScreen: FU
+         } = (0, NU.m)(["isTouchScreen"]), tU = (0, dU.z)(), {
+           t: gU
+         } = (0, oU.C)(), pU = (0, KU.h)(ZU, uU.getView()).shown, xU = (0, WU.n)(), [LU] = (0, aU.useState)((() => {
+           var UU;
+           return null !== (UU = AU.g.getItem(RU)) && void 0 !== UU ? UU : 0
+         })), [eU, bU] = (0, aU.useState)(LU >= 2), [qU, CU] = (0, aU.useState)(!1), vU = (0, aU.useRef)(!1), iU = FU && !tU, sU = !eU && qU && pU && !iU;
+         return (0, aU.useEffect)((() => {
+           if (!pU || qU || eU) return;
+ ... (32 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L111-L112` → after: `L518-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L518-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L518-L521) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L111-L112)

```diff
-     function AU(UU) {
-       var oU;
+     function mU() {
+       return document.querySelector(".TouchComponentsButtons")
+     }
+     const wU = (0, aU.memo)((function(UU) {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L114-L115` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L523-L524) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L114-L115)

```diff
-         store: yU,
-         variation: qU
+         controller: uU,
+         aim: FU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L117-L158` → after: `L526-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L526-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L526-L538) · [Before (L117-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L117-L158)

```diff
-       const {
-         t: RU
-       } = (0, pU.J)(), DU = (0, JU.e)(yU, "leaderboard"), VU = (0, JU.e)(yU, "hud"), [, kU = "lobby", , MU = "normal", , , ZU = "", , , nU = null] = null !== (oU = VU.wire) && void 0 !== oU ? oU : [], wU = (0, PU.m)("match" === kU ? VU.endsAt : 0), FU = (0, CU.j)(), eU = "tdm" == … [truncated]
-       return (0, GU.jsxs)(mU.j, {
-         titleId: "shootingBoardTitle",
-         title: RU(eU ? `${KU}teamDeathmatch` : `${KU}freeForAll`),
-         className: TU()({
-           ShootingBoardFfa: !eU
-         }),
-         meta: (0, GU.jsxs)(GU.Fragment, {
-           children: [rU && (0, GU.jsx)("span", {
-             children: RU(rU)
-           }), "match" === kU && (0, GU.jsxs)("span", {
-             children: [(0, GU.jsx)(hU.c, {
-               name: "stopwatch"
-             }), " ", (0, PU.e)(wU)]
- ... (26 more removed lines; see GitHub link above)
+       const tU = (0, KU.h)(ZU, uU.getView()).shown,
+         {
+           clientEscMenuOptions: gU
+         } = (0, NU.m)(["clientEscMenuOptions"]),
+         pU = gU.touchActionButtons ? TU.e.Context : TU.e.Primary,
+         [nU, dU] = (0, aU.useState)(mU);
+       return (0, KU.d)(HU.d, (() => {
+         dU(mU())
+       })), tU && null !== nU && void 0 !== nU && nU.isConnected ? (0, lU.createPortal)((0, XU.jsx)(YU, {
+         aim: FU,
+         slot: pU
+       }, pU), nU) : null
+     }));
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L162-L165` → after: `L542-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L542-L543) · [Before (L162-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L162-L165)

```diff
-         title: oU,
-         team: yU,
-         rows: qU,
-         localId: RU
+         aim: uU,
+         slot: FU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L169-L192` → after: `L547-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L547-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L547-L557) · [Before (L169-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L169-L192)

```diff
-       } = (0, pU.J)(), VU = (0, CU.p)(), kU = [{
-         key: "name",
-         header: (0, GU.jsxs)("span", {
-           className: "MatchBoardTeam",
-           children: [(0, GU.jsxs)("span", {
-             children: [oU, (null === yU || void 0 === yU ? void 0 : yU.mine) && (0, GU.jsxs)("span", {
-               className: "MatchBoardYou",
-               children: [" \xb7 ", DU(`${KU}you`)]
-             })]
-           }), yU && (0, GU.jsx)("b", {
-             children: yU.score
-           })]
-         })
-       }, {
-         key: "kills",
-         header: (0, GU.jsx)("abbr", {
- ... (8 more removed lines; see GitHub link above)
+       } = (0, oU.C)();
+       return (0, XU.jsx)(TU.b, {
+         ref: uU.bindKey,
+         slot: FU,
+         className: "SecretSantaGiveKey",
+         label: tU("secretSantaHud:giveKey"),
+         ...(0, TU.j)((UU => {
+           UU && uU.press()
+         })),
+         children: (0, XU.jsx)(OU.c, {
+           name: "gift"
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L220-L246` → after: `L561-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L561-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L561-L583) · [Before (L220-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L220-L246)

```diff
-     var bU = yU(42283);
- 
-     function xU(UU) {
-       return `shooting:${UU}`
-     }
-     class NU extends JU.b {
-       constructor() {
-         super(xU, {
-           hud: {
-             wire: null,
-             endsAt: 0,
-             spawnProtectionEndsAt: 0
-           },
-           lobby: {
-             wire: ["none"],
-             startsAt: 0
- ... (11 more removed lines; see GitHub link above)
+     var VU = FU(221);
+ 
+     function DU(UU, uU, FU) {
+       const tU = FU[0] - UU[0],
+         aU = FU[2] - UU[2],
+         gU = Math.hypot(uU[0], uU[2]);
+       let pU = UU[1];
+       const nU = gU > 0 ? (tU * uU[0] + aU * uU[2]) / gU : 0;
+       nU > 0 && (pU += uU[1] / gU * nU), pU = Math.max(FU[1], Math.min(FU[1] + 1.8, pU));
+       const NU = [tU, pU - UU[1], aU],
+         dU = Math.hypot(NU[0], NU[1], NU[2]),
+         AU = Math.hypot(uU[0], uU[1], uU[2]);
+       if (0 === dU || 0 === AU) return 0;
+       const oU = (NU[0] * uU[0] + NU[1] * uU[1] + NU[2] * uU[2]) / (dU * AU);
+       return 180 * Math.acos(Math.max(-1, Math.min(1, oU))) / Math.PI
+     }
+ ... (7 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L248-L273` → after: `L585-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L585-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L585-L602) · [Before (L248-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L248-L273)

```diff
-       HT(UU, oU) {
-         switch (UU) {
-           case "shootingHud":
-             return this.receiveHud(oU), !0;
-           case RU: {
-             const UU = oU;
-             return this.set("lobby", {
-               wire: UU,
-               startsAt: "lobby" === UU[0] ? (0, bU.b)(UU[2], this.get("lobby").startsAt) : 0
-             }), !0
-           }
-           case "shootingRoundEnd": {
-             const UU = oU;
-             return this.set("roundEnd", {
-               wire: UU,
-               lobbyAt: "roundEnd" === UU[0] ? performance.now() + UU[17] : 0
- ... (10 more removed lines; see GitHub link above)
+       frame(UU, uU, FU) {
+         this.refreshShown();
+         const tU = this.shown && uU && !FU ? this.hK(UU, uU) : null;
+         this.setPicked(tU), null !== tU && this.drawRing(tU)
+       }
+       press() {
+         const UU = performance.now();
+         null === this.picked || UU - this.lastSentAt < 300 || (this.lastSentAt = UU, this.give(this.picked))
+       }
+       dispose() {
+         this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
+       }
+       refreshShown() {
+         const UU = performance.now();
+         if (UU - this.shownCheckedAt >= 250) {
+           this.shownCheckedAt = UU;
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L276-L284` → after: `L605-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L605-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L605-L634) · [Before (L276-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L276-L284)

```diff
-       receiveHud(UU) {
-         var oU;
-         const yU = this.get("hud"),
-           qU = (null === (oU = yU.wire) || void 0 === oU ? void 0 : oU[1]) === UU[1];
-         yU.wire && !qU && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
-           wire: UU,
-           endsAt: (0, bU.b)(UU[4], qU ? yU.endsAt : 0),
-           spawnProtectionEndsAt: 0 === UU[13] ? 0 : (0, bU.b)(UU[13], yU.spawnProtectionEndsAt)
-         })
+       setShown(UU) {
+         UU !== this.shown && (this.shown = UU, document.body.classList.toggle("SecretSantaGiveKeyOn", UU))
+       }
+       hK(UU, uU) {
+         const {
+           api: FU,
+           drawn: tU,
+           eye: aU
+         } = this;
+         return aU[0] = uU[0], aU[1] = uU[1] + uu, aU[2] = uU[2], this.candidates.length = 0, FU.forEachEntity((gU => {
+             if (FU.isLocalPlayer(gU) || !FU.isEntityInteractable(gU) || !FU.isEntityDrawn(gU) || !FU.readDrawnPosition(gU, tU)) return;
+             const pU = Math.hypot(tU[0] - uU[0], tU[1] - uU[1], tU[2] - uU[2]);
+             if (pU > 5 || DU(aU, UU.cameraDirection, tU) > 90) return;
+             const nU = this.feet[this.candidates.length] ??= [0, 0, 0];
+             nU[0] = tU[0], nU[1] = tU[1], nU[2] = tU[2], this.candidates.push({
+               id: gU,
+ ... (14 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L286-L295` → after: `L636-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L636-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L636-L642) · [Before (L286-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L286-L295)

```diff
-       receiveEvent(UU) {
-         switch (UU[0]) {
-           case "kill":
-             this.set("kill", this.entry(UU));
-             break;
-           case "tier":
-             this.set("tier", this.entry(UU));
-             break;
-           case "death":
-             this.set("death", this.entry(UU))
+       canSee(UU, uU) {
+         const {
+           api: FU
+         } = this, tU = uU[0] - UU[0], aU = uU[1] + 1.2 - UU[1], gU = uU[2] - UU[2], pU = Math.ceil(Math.hypot(tU, aU, gU) / .25);
+         for (let nU = 1; nU < pU; nU++) {
+           const uU = nU / pU;
+           if (FU.isSolidToPlayerBlockId(FU.getBlockId(Math.floor(UU[0] + tU * uU), Math.floor(UU[1] + aU * uU), Math.floor(UU[2] + gU * uU)))) return !1
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L298-L326` → after: `L646-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L646-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L646-L679) · [Before (L298-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L298-L326)

```diff
-     }
-     var zU = yU(42287),
-       vU = yU(42290),
-       tU = yU(42298);
- 
-     function gU(UU) {
-       var oU;
-       let {
-         store: yU,
-         votes: qU,
-         variation: RU
-       } = UU;
-       const {
-         t: DU
-       } = (0, pU.J)(), VU = (0, JU.e)(yU, "lobby");
-       if ("lobby" !== VU.wire[0]) return null;
- ... (13 more removed lines; see GitHub link above)
+       setPicked(UU) {
+         var uU, FU;
+         UU !== this.picked && (this.picked = UU, null === (uU = this.key) || void 0 === uU || null === (FU = uU.firstElementChild) || void 0 === FU || FU.classList.toggle("Lit", null !== UU), null === UU && 0 !== this.ring && this.api.setGameMesh(this.ring, {
+           visible: !1
+         }))
+       }
+       drawRing(UU) {
+         const {
+           anchor: uU
+         } = this;
+         if (!this.api.readDrawnPosition(UU, uU)) return;
+         uU[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
+           const UU = [],
+             uU = [];
+           for (let FU = 0; FU < 40; FU++) {
+             const tU = FU / 40 * Math.PI * 2,
+ ... (18 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L328` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L681) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L328)

```diff
-       })
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L332-L334` → after: `L689-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L689-L690) · [Before (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L332-L334)

```diff
-         wire: oU,
-         startsAt: yU,
-         variation: qU
+         controller: uU,
+         naughtyEndsAt: FU
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L336-L356` → after: `L692-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L692-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L692-L711) · [Before (L336-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L336-L356)

```diff
-       const {
-         t: RU
-       } = (0, pU.J)(), [, DU, , VU, kU, MU, ZU, nU, TU] = oU;
-       return (0, GU.jsxs)(vU.h, {
-         waiting: "waiting" === DU,
-         startsAt: yU,
-         children: ["tdm" === qU && (0, GU.jsxs)(GU.Fragment, {
-           children: [(0, GU.jsx)(vU.b, {
-             label: RU(lU.Blue),
-             count: ZU,
-             cap: nU,
-             mine: "Blue" === TU,
-             style: eU("Blue", "tdm")
-           }), (0, GU.jsx)(vU.j, {
-             onPad: "" !== TU
-           }), (0, GU.jsx)(vU.b, {
- ... (5 more removed lines; see GitHub link above)
+       return (0, XU.jsxs)("div", {
+         ref: uU.bindRing,
+         className: "SecretSantaRing",
+         children: [(0, XU.jsxs)("svg", {
+           viewBox: "0 0 40 40",
+           "aria-hidden": "true",
+           children: [(0, XU.jsx)("circle", {
+             className: "SecretSantaRingTrack",
+             cx: "20",
+             cy: "20",
+             r: 17
+           }), (0, XU.jsx)("circle", {
+             className: "SecretSantaRingFill",
+             cx: "20",
+             cy: "20",
+             r: 17,
+ ... (4 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L358-L360` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L713-L714) · [Before (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L358-L360)

```diff
-         }), "ffa" === qU && (0, GU.jsx)(vU.f, {
-           count: VU,
-           max: kU
+         }), FU > 0 && (0, XU.jsx)(Nu, {
+           endsAt: FU
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L364-L370` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L718-L719) · [Before (L364-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L364-L370)

```diff
-     var IU = yU(21),
-       BU = yU(1793),
-       jU = yU(39455),
-       SU = yU(36608),
-       dU = yU(2325),
-       uU = yU(42303);
-     const XU = (0, qU.memo)((function(UU) {
+ 
+     function Nu(UU) {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L372-L374` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L721) · [Before (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L372-L374)

```diff
-         wire: oU,
-         endsAt: yU,
-         leaderboard: RU
+         endsAt: uU
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L378-L477` → after: `L725-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L725-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L725-L737) · [Before (L378-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L378-L477)

```diff
-       } = (0, pU.J)(), {
-         isTouchScreen: VU
-       } = (0, IU.q)(["isTouchScreen"]), [kU, MU] = (0, qU.useState)(null), [ZU, nU] = (0, qU.useState)(null), TU = (0, SU.n)(ZU, kU, VU);
-       (0, uU.c)(kU, TU);
-       const [, , hU, PU, , mU, CU, wU, KU, FU, eU] = oU, lU = mU > 0 ? DU("cubeWarfareHud:firstTo", {
-         target: mU
-       }) : DU("cubeWarfareHud:timeLeft");
-       return (0, GU.jsxs)("div", {
-         ref: MU,
-         className: "CubeWarfareScoreBarContainer",
-         style: null === TU ? void 0 : {
-           top: TU
-         },
-         children: [(0, GU.jsxs)("div", {
-           ref: nU,
-           className: "CubeWarfareScoreBar",
- ... (84 more removed lines; see GitHub link above)
+       } = (0, oU.C)(), tU = (0, pu.j)(uU);
+       return tU <= 0 ? null : (0, XU.jsxs)("div", {
+         className: "SecretSantaNaughty SmallTextBold",
+         children: [(0, XU.jsxs)("span", {
+           className: "SecretSantaNaughtyTitle",
+           children: [(0, XU.jsx)(OU.c, {
+             name: "ban",
+             "aria-hidden": "true"
+           }), " ", FU("secretSantaHud:naughty")]
+         }), (0, XU.jsx)("span", {
+           children: FU("secretSantaHud:naughtyWait", {
+             seconds: tU
+           })
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L483-L535` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L757) · [Before (L483-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L483-L535)

```diff
-       const {
-         t: oU
-       } = (0, pU.J)(), yU = oU => UU.leaderboard.filter((UU => UU[2] === oU)), qU = {
-         team: "Red",
-         name: oU(lU.Red),
-         score: UU.redScore,
-         members: yU("Red")
-       }, RU = {
-         team: "Blue",
-         name: oU(lU.Blue),
-         score: UU.blueScore,
-         members: yU("Blue")
-       }, [DU, VU] = "Blue" === UU.myTeam ? [RU, qU] : [qU, RU], kU = (yU, qU) => (0, GU.jsxs)("div", {
-         className: TU()("CubeWarfareSide", qU, `Team-${yU.team}`, {
-           Mine: yU.team === UU.myTeam
-         }),
- ... (37 more removed lines; see GitHub link above)
+       return UU && Wu[UU] || "snowflake"
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L539` → after: `L787-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L787-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L787-L790) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L539)

```diff
-       var oU;
+       let {
+         scarf: uU,
+         className: FU
+       } = UU;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L542-L591` → after: `L793-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L793-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L793-L798) · [Before (L542-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L542-L591)

```diff
-       } = (0, pU.J)(), qU = (0, CU.p)(), RU = null !== (oU = UU.second) && void 0 !== oU ? oU : UU.spectating || UU.playerCount > 1 ? UU.leader : null;
-       return (0, GU.jsxs)(GU.Fragment, {
-         children: [!UU.spectating && (0, GU.jsxs)("div", {
-           className: TU()("CubeWarfareSide", "Left", "Mine", "Ffa"),
-           style: {
-             "--team": (0, wU.Jb)(UU.myTeam)
-           },
-           children: [(0, GU.jsx)("span", {
-             className: "CubeWarfareYouTag",
-             children: yU("shootingOverlays:you")
-           }), (0, GU.jsxs)("div", {
-             className: "CubeWarfareSideText",
-             children: [(0, GU.jsx)("div", {
-               className: "CubeWarfareSideName",
-               children: (0, GU.jsx)("span", {
-                 className: "CubeWarfareSideLabel",
- ... (34 more removed lines; see GitHub link above)
+       } = (0, oU.C)();
+       return (0, XU.jsxs)("span", {
+         className: nU()("SecretSantaScarf", `Scarf-${uU}`, FU),
+         children: [(0, XU.jsx)("span", {
+           className: "SecretSantaScarfSwatch"
+         }), tU(`secretSantaHud:scarfName_${uU}`)]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L597-L614` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L810-L811) · [Before (L597-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L597-L614)

```diff
-         score: oU,
-         target: yU
-       } = UU;
-       return (0, GU.jsx)("div", {
-         className: TU()("CubeWarfareStrip", {
-           Progress: yU > 0
-         }),
-         children: yU > 0 && (0, GU.jsx)("i", {
-           style: {
-             transform: `scaleX(${Math.min(1,oU/yU)})`
-           }
-         })
-       })
-     }
-     var fU = yU(39550);
-     const Uo = (0, qU.memo)((function(UU) {
- ... (2 more removed lines; see GitHub link above)
+         hat: uU,
+         className: FU
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L617-L629` → after: `L814-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L814-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L814-L823) · [Before (L617-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L617-L629)

```diff
-         isTouchScreen: yU
-       } = (0, IU.q)(["isTouchScreen"]);
-       return yU ? (0, GU.jsx)("div", {
-         className: "CubeWarfarePerkColumnTouch",
-         children: (0, GU.jsx)(oo, {
-           wire: oU,
-           touch: !0
-         })
-       }) : (0, GU.jsx)(fU.d, {
-         placement: "bottomLeft",
-         children: (0, GU.jsx)(oo, {
-           wire: oU
-         })
+         t: tU
+       } = (0, oU.C)();
+       return (0, XU.jsxs)("span", {
+         className: nU()("SecretSantaHat", `Hat-${uU}`, FU),
+         children: [(0, XU.jsx)("img", {
+           className: "SecretSantaHatIcon",
+           src: su[uU],
+           alt: "",
+           draggable: !1
+         }), tU(`secretSantaHud:hatName_${uU}`)]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L631` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L825) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L631)

```diff
-     }));
+     }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L635-L636` → after: `L829-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L829-L830) · [Before (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L635-L636)

```diff
-         wire: oU,
-         touch: yU = !1
+         scarf: uU,
+         hat: FU
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L640-L690` → after: `L834-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L834-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L834-L843) · [Before (L640-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L640-L690)

```diff
-       } = (0, pU.J)(), RU = oU[11], DU = oU[12], VU = DU.findIndex((UU => {
-         let [, oU] = UU;
-         return RU < oU
-       }));
-       return (0, GU.jsxs)("div", {
-         className: "CubeWarfarePerkColumn",
-         children: [(0, GU.jsxs)("div", {
-           className: "CubeWarfarePerkPoints SmallTextBold",
-           children: [(0, GU.jsx)(hU.c, {
-             name: "crosshairs"
-           }), RU]
-         }), DU.map(((UU, oU) => {
-           let [kU, MU, ZU, nU, PU] = UU;
-           const pU = RU >= MU,
-             mU = 0 === oU ? 0 : DU[oU - 1][1],
-             CU = pU ? 1 : oU === VU ? Math.max(0, (RU - mU) / (MU - mU)) : 0;
- ... (35 more removed lines; see GitHub link above)
+       } = (0, oU.C)();
+       return (0, XU.jsx)(XU.Fragment, {
+         children: hu(tU("secretSantaHud:lookName", {
+           scarf: Cu,
+           hat: vu
+         }), (0, XU.jsx)(iu, {
+           scarf: uU
+         }), (0, XU.jsx)(Gu, {
+           hat: FU
+         }))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L697-L707` → after: `L848-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L848-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L848-L856) · [Before (L697-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L697-L707)

```diff
-       let {
-         store: oU
-       } = UU;
-       const yU = Mo((0, JU.e)(oU, "kill"), 2500),
-         qU = (0, CU.p)();
-       return yU ? (0, GU.jsx)(Vo, {
-         victimName: qU(yU.wire[2]),
-         headshot: yU.wire[4],
-         killsThisLife: yU.wire[5],
-         gold: yU.wire[6]
-       }, yU.seq) : null
+       for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
+       const gU = [];
+       return UU.split(Cu).forEach(((UU, uU) => {
+         uU > 0 && gU.push(FU[0]), UU.split(vu).forEach(((UU, uU) => {
+           uU > 0 && gU.push(FU[1]), gU.push(UU)
+         }))
+       })), gU.map(((UU, uU) => (0, XU.jsx)(aU.Fragment, {
+         children: UU
+       }, uU)))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L712` → after: `L958-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L958-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L958-L960) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L712)

```diff
-         store: oU
+         controller: uU,
+         nextHintAt: FU,
+         note: tU
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L714-L719` → after: `L962-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L962-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L962-L1009) · [Before (L714-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L714-L719)

```diff
-       const yU = Mo((0, JU.e)(oU, "tier"), 3500);
-       return yU ? (0, GU.jsx)(ko, {
-         tier: yU.wire[1],
-         perk: yU.wire[2],
-         icon: yU.wire[3]
-       }, yU.seq) : null
+       const {
+         t: gU
+       } = (0, oU.C)(), pU = (0, pu.j)(FU), [nU, NU] = (0, aU.useState)(null), [dU, AU] = (0, aU.useState)(null);
+       (0, aU.useLayoutEffect)((() => {
+         if (!nU) return;
+         const UU = () => {
+           const UU = nU.offsetWidth,
+             uU = nU.offsetHeight;
+           AU((FU => FU && FU.width === UU && FU.height === uU ? FU : {
+             width: UU,
+             height: uU
+           }))
+         };
+         UU();
+         const uU = new ResizeObserver(UU);
+         return uU.observe(nU), () => {
+ ... (32 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L724-L727` → after: `L1014-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1014-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1014-L1015) · [Before (L724-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L724-L727)

```diff
-         victimName: oU,
-         headshot: yU,
-         killsThisLife: qU,
-         gold: RU
+         scarf: uU,
+         hat: FU
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L729-L738` → after: `L1017-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1017-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1017-L1021) · [Before (L729-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L729-L738)

```diff
-       const {
-         t: DU
-       } = (0, pU.J)(), VU = qo[Math.min(qU, qo.length - 1)];
-       return (0, GU.jsxs)("div", {
-         className: "CubeWarfareKillPop",
-         children: [VU && (0, GU.jsx)("div", {
-           className: "CubeWarfareMultiKill SmallTextBold",
-           children: DU(VU)
-         }), (0, GU.jsxs)("div", {
-           className: "CubeWarfareKillLine SmallTextBold",
+       return (0, XU.jsxs)(XU.Fragment, {
+         children: [(0, XU.jsx)(iu, {
+           scarf: uU,
+           className: "SecretSantaClueChip"
+         }), null !== FU && (0, XU.jsxs)(XU.Fragment, {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L740-L758` → after: `L1023-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1023-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1023-L1027) · [Before (L740-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L740-L758)

```diff
-             className: "CubeWarfareKillTag",
-             children: DU("cubeWarfareHud:eliminated")
-           }), (0, GU.jsx)("span", {
-             className: "CubeWarfareKillName",
-             children: oU
-           })]
-         }), (0, GU.jsxs)("div", {
-           className: "CubeWarfareKillRewards",
-           children: [RU > 0 && (0, GU.jsxs)("span", {
-             className: "CubeWarfareReward Gold SmallTextBold",
-             children: [`+${RU}`, (0, GU.jsx)(hU.c, {
-               name: "coins",
-               className: "CubeWarfareCoin"
-             })]
-           }), yU && (0, GU.jsxs)("span", {
-             className: "CubeWarfareReward Headshot SmallTextBold",
- ... (3 more removed lines; see GitHub link above)
+             className: "SecretSantaClueJoin",
+             children: "+"
+           }), (0, XU.jsx)(Gu, {
+             hat: FU,
+             className: "SecretSantaClueChip"
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L766-L768` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1035) · [Before (L766-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L766-L768)

```diff
-         tier: oU,
-         perk: yU,
-         icon: qU
+         kind: uU
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L772` → after: `L1039-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1039-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1039-L1042) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L772)

```diff
-       } = (0, pU.J)();
+       } = (0, oU.C)(), {
+         icon: tU,
+         text: aU
+       } = Eu[uU];
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L774-L776` → after: `L1044-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1044-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1044-L1046) · [Before (L774-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L774-L776)

```diff
-         className: "CubeWarfareTierBanner",
-         children: [(0, GU.jsx)("div", {
-           className: "CubeWarfareTierIcon",
+         className: nU()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${uU}`),
+         children: [(0, XU.jsx)("span", {
+           className: "SecretSantaClueNoteIcon",
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L778` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1048) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L778)

```diff
-             name: qU || "crosshairs"
+             name: tU
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L780-L818` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1050) · [Before (L780-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L780-L818)

```diff
-         }), (0, GU.jsxs)("div", {
-           children: [(0, GU.jsx)("div", {
-             className: "CubeWarfareTierTitle",
-             children: RU("cubeWarfareHud:tierReached", {
-               tier: oU
-             })
-           }), (0, GU.jsx)("div", {
-             className: "CubeWarfareTierPerk SmallTextBold",
-             children: yU ? RU("cubeWarfareHud:perkActive", {
-               perk: yU
-             }) : RU("cubeWarfareHud:noPerk")
-           })]
-         })]
-       })
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+         }), " ", FU(aU)]
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L824-L833` → after: `L1121-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1121-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1121-L1122) · [Before (L824-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L824-L833)

```diff
-         endsAt: oU
-       } = UU;
-       return 0 === oU ? null : (0, GU.jsx)(Po, {
-         endsAt: oU
-       }, oU)
-     }
- 
-     function ho(UU) {
-       let {
-         endsAt: oU
+         litAt: uU,
+         hunters: FU
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L835-L836` → after: `L1124-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1124-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1124-L1138) · [Before (L835-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L835-L836)

```diff
-       return (0, yo.c)(oU), oU <= performance.now() ? null : (0, GU.jsx)("div", {
-         className: "CubeWarfareProtectionEdge"
+       const {
+         t: tU
+       } = (0, oU.C)(), aU = (0, pu.j)(uU);
+       return (0, XU.jsxs)("span", {
+         className: nU()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
+           Lit: aU <= 0
+         }),
+         children: [(0, XU.jsx)("span", {
+           className: "SecretSantaTreeLightsIcon",
+           children: (0, XU.jsx)(OU.c, {
+             name: ou
+           })
+         }), " ", aU > 0 ? tU("secretSantaHud:treeLightsOn", {
+           seconds: aU
+         }) : tU(FU > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L842` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1144) · [Before (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L842)

```diff
-         endsAt: oU
+         on: uU
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L844-L862` → after: `L1146-L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1146-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1146-L1150) · [Before (L844-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L844-L862)

```diff
-       const {
-         t: yU
-       } = (0, pU.J)(), [RU] = (0, qU.useState)((() => Math.max(0, oU - performance.now())));
-       return (0, yo.c)(oU), oU <= performance.now() ? null : (0, GU.jsxs)("div", {
-         className: "CubeWarfareProtection",
-         children: [(0, GU.jsx)(hU.c, {
-           name: "shield-halved",
-           className: "CubeWarfareProtectionIcon"
-         }), (0, GU.jsxs)("div", {
-           className: "CubeWarfareProtectionText SmallTextBold",
-           children: [yU("cubeWarfareHud:spawnProtected"), (0, GU.jsx)("small", {
-             children: yU("cubeWarfareHud:spawnProtectedHint")
-           })]
-         }), (0, GU.jsx)("div", {
-           className: "CubeWarfareProtectionDrain",
-           style: {
- ... (3 more removed lines; see GitHub link above)
+       return (0, XU.jsx)("span", {
+         className: nU()("SecretSantaTreeLightString", {
+           On: uU
+         }),
+         "aria-hidden": "true"
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L865-L877` → after: `L1153-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1153-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1153-L1154) · [Before (L865-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L865-L877)

```diff
-     var po = yU(42305),
-       mo = yU(2390);
-     const Co = UU => {
-       var oU;
-       const yU = null === (oU = UU.attributes.customAttributes) || void 0 === oU ? void 0 : oU.shotsLeft;
-       return "number" === typeof yU && UU.clipSize ? (0, GU.jsx)(wo, {
-         item: UU,
-         shotsLeft: yU,
-         clipSize: UU.clipSize
-       }) : null
-     };
- 
-     function wo(UU) {
+     const Bu = (0, aU.memo)((function(UU) {
+       var uU, FU;
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L879-L881` → after: `L1156-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1156-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1156-L1161) · [Before (L879-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L879-L881)

```diff
-         item: oU,
-         shotsLeft: yU,
-         clipSize: RU
+         controller: aU,
+         market: gU,
+         hint: pU,
+         pulse: NU,
+         treeLightsOn: dU,
+         santaDistricts: AU
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L885-L919` → after: `L1165-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1165-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1165-L1199) · [Before (L885-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L885-L919)

```diff
-       } = (0, pU.J)(), VU = function(UU, oU, yU) {
-         const [RU, DU] = (0, qU.useState)(null), VU = (0, qU.useRef)(UU), kU = (0, qU.useRef)(0);
-         return (0, BU.i)("middleScreenBarInitiate", (UU => {
-           let {
-             duration: yU
-           } = UU;
-           yU >= 400 && VU.current < oU && DU({
-             key: ++kU.current,
-             ms: yU
-           })
-         })), (0, BU.i)("middleScreenBarRemove", (() => {
-           DU(null)
-         })), (0, qU.useEffect)((() => {
-           const oU = UU > VU.current;
-           VU.current = UU, oU && DU(null)
-         }), [UU]), (0, qU.useEffect)((() => {
- ... (19 more removed lines; see GitHub link above)
+       } = (0, oU.C)(), KU = null !== (uU = null === pU || void 0 === pU ? void 0 : pU.santaHintState) && void 0 !== uU ? uU : "none", xU = "hunting" === KU && pU ? pU.santaHintDistrict : -1, LU = null !== (FU = null === gU || void 0 === gU ? void 0 : gU.santaMarketDistricts) && v … [truncated]
+         const {
+           santaHintCircleX: FU,
+           santaHintCircleZ: tU,
+           santaHintCircleR: aU,
+           santaHintContract: gU
+         } = uU;
+         if (null === FU || null === tU || aU <= 0) return null;
+         const [pU, nU] = qU(UU, FU, tU), NU = 200 * aU / UU.santaMarketSize, dU = Xu(pU), AU = Math.sqrt(Math.max(0, (NU / 2) ** 2 - (dU - pU) ** 2)), oU = Xu(nU - AU >= 9 ? nU - AU : nU + AU);
+         return {
+           left: pU,
+           top: nU,
+           size: NU,
+           contract: gU,
+           badgeLeft: dU,
+           badgeTop: oU
+ ... (19 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L921-L922` → after: `L1201-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1201-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1201-L1204) · [Before (L921-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L921-L922)

```diff
-               className: "CubeWarfareAmmoMag SmallTextBold",
-               children: yU
+               className: "SecretSantaDistrictIcon",
+               children: (0, XU.jsx)(OU.c, {
+                 name: Ku(UU)
+               })
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L924-L925` → after: `L1206-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1206-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1206-L1209) · [Before (L924-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L924-L925)

```diff
-               className: "CubeWarfareAmmoClip SmallTextBold",
-               children: `/ ${RU}`
+               className: "SecretSantaDistrictLabel",
+               children: WU(`secretSantaHud:district_${UU}`)
+             }), "greatTree" === UU && (0, XU.jsx)(ku, {
+               on: dU
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L927-L940` → after: `L1211-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1211-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1211-L1280) · [Before (L927-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L927-L940)

```diff
-           }), null !== VU && (0, GU.jsxs)("span", {
-             className: "CubeWarfareAmmoReloading SmallTextBold",
-             children: [DU("cubeWarfareHud:reloading"), (0, GU.jsx)("i", {
-               className: "CubeWarfareAmmoReloadBar",
-               style: {
-                 "--cubeWarfareReloadMs": `${VU.ms}ms`
-               }
-             }, VU.key)]
-           }), (0, GU.jsx)("span", {
-             className: "CubeWarfareAmmoGun",
-             children: (0, GU.jsx)(dU.d, {
-               itemName: oU.name,
-               amount: 0,
-               gunTransform: "none"
+           }, UU)))
+         }), xU >= 0 && (0, XU.jsxs)("div", {
+           className: "SecretSantaTargetCell",
+           style: Mu(xU),
+           children: [(0, XU.jsx)("div", {
+             ref: aU.bindTargetGlow,
+             className: "SecretSantaTargetGlow"
+           }), (0, XU.jsx)("div", {
+             className: "SecretSantaDistrictPulse"
+           }, NU)]
+         }), AU.map((UU => (0, XU.jsx)("div", {
+           className: "SecretSantaSantaCell",
+           style: Mu(UU),
+           "aria-label": WU("secretSantaHud:santaArea"),
+           children: (0, XU.jsx)("span", {
+             className: "SecretSantaSantaBadge",
+ ... (54 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L942-L945` → after: `L1282-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1282-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1282-L1284) · [Before (L942-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L942-L945)

```diff
-           }), kU && null === VU && (0, GU.jsx)(mo.d, {
-             noaAction: "ReloadGun",
-             className: "CubeWarfareAmmoKey",
-             padHidesKey: !0
+           }), (0, XU.jsx)("span", {
+             className: "SmallTextBold",
+             children: WU("secretSantaHud:lost")
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L947` → after: `L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1286) · [Before (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L947)

```diff
-         })
+         })]
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L953` → after: `L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1304) · [Before (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L953)

```diff
-         store: oU
+         bells: uU
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L955-L999` → after: `L1306-L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1306-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1306-L1311) · [Before (L955-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L955-L999)

```diff
-       const yU = (0, JU.e)(oU, "hud"),
-         RU = (0, JU.e)(oU, "leaderboard"),
-         DU = (0, CU.l)();
-       ! function(UU) {
-         (0, qU.useEffect)((() => {
-           const oU = (0, jU.s)({
-               headshot: (oU, yU) => {
-                 var qU;
-                 const RU = performance.now(),
-                   DU = UU.get("killfeed").findLast((UU => {
-                     let {
-                       at: qU,
-                       wire: DU
-                     } = UU;
-                     return DU[0] === oU && DU[1] === yU && RU - qU < 3e3
-                   }));
- ... (29 more removed lines; see GitHub link above)
+       return (0, XU.jsx)("div", {
+         className: nU()("SecretSantaFrost", `Bells-${uU}`),
+         "aria-hidden": "true",
+         children: (0, XU.jsx)("div", {
+           className: "SecretSantaFrostPulse"
+         })
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1005-L1006` → after: `L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1317) · [Before (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1005-L1006)

```diff
-         store: oU,
-         protectionEndsAt: yU
+         bells: uU
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1009-L1021` → after: `L1320-L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1320-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1320-L1340) · [Before (L1009-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1009-L1021)

```diff
-         isTouchScreen: qU
-       } = (0, IU.q)(["isTouchScreen"]), RU = (0, BU.l)("aimingOverlay", "none"), DU = (0, GU.jsx)(To, {
-         endsAt: yU
-       }), VU = (0, GU.jsx)(Do, {
-         store: oU
-       }), kU = (0, GU.jsx)(Ro, {
-         store: oU
-       });
-       if (!qU) return (0, GU.jsxs)(po.e, {
-         place: "OverHotbar",
-         children: [DU, VU, kU]
-       });
-       const MU = "sniper" === RU;
+         t: FU
+       } = (0, oU.C)();
+       return (0, XU.jsxs)("span", {
+         className: nU()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${uU}`),
+         children: [(0, XU.jsx)("span", {
+           className: "SecretSantaBell",
+           children: (0, XU.jsx)(OU.c, {
+             name: "bell"
+           })
+         }), " ", FU(2 === uU ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
+       })
+     }
+     const lu = [],
+       Ou = [xu, ju, Su];
+ 
+     function Tu(UU) {
+ ... (5 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1023-L1030` → after: `L1342-L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1342-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1342-L1377) · [Before (L1023-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1023-L1030)

```diff
-         children: [(0, GU.jsxs)(po.e, {
-           place: "AboveCrosshair",
-           hidden: MU,
-           children: [DU, kU]
-         }), (0, GU.jsx)(po.e, {
-           place: "BelowCrosshair",
-           hidden: MU,
-           children: VU
+         children: [aU.shown && (0, XU.jsx)(Ru, {
+           bells: aU.bells
+         }), (0, XU.jsx)("div", {
+           ref: tU.bindFlash,
+           className: "SecretSantaFlash",
+           "aria-hidden": "true"
+         }), (0, XU.jsx)(nu, {
+           controller: tU,
+           naughtyEndsAt: aU.naughtyEndsAt
+         }), aU.shown && (0, XU.jsxs)(XU.Fragment, {
+           children: [(0, XU.jsx)(Du, {
+             controller: tU,
+             status: aU.status,
+             endsAt: aU.endsAt,
+             bells: aU.bells,
+             treeLitAt: aU.treeLitAt,
+ ... (20 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1043-L1045` → after: `L1384-L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1384-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1384-L1390) · [Before (L1043-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1043-L1045)

```diff
-         store: yU,
-         variation: qU,
-         state: RU
+         controller: uU,
+         market: FU,
+         hint: tU,
+         pulse: gU,
+         treeLightsOn: pU,
+         rush: NU,
+         santaDistricts: dU
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1049-L1059` → after: `L1394-L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1394-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1394-L1414) · [Before (L1049-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1049-L1059)

```diff
-       } = (0, pU.J)(), VU = (0, JU.e)(yU, "death"), kU = (0, JU.e)(yU, "leaderboard"), MU = (0, CU.p)(), ZU = (0, Oo.e)(VU, RU.alive), [, nU, TU, PU, mU, wU, eU, lU, sU] = null !== ZU && void 0 !== ZU ? ZU : [], rU = "player" === nU && "" !== TU, aU = null === (oU = kU.find((UU = … [truncated]
-       return (0, GU.jsxs)("div", {
-         className: "ShootingDeathCard MatchDeathCard",
-         style: {
-           "--team": rU && aU ? FU(aU, qU) : void 0
-         },
-         children: [(0, GU.jsx)(ao.e, {
-           killerId: rU && null !== TU && void 0 !== TU ? TU : null,
-           eyebrow: rU && DU(`${KU}killedBy`),
-           title: rU ? MU(null !== PU && void 0 !== PU ? PU : "") : DU(Go(nU)),
-           detail: mU && (0, GU.jsxs)(GU.Fragment, {
+       } = (0, oU.C)(), [WU, KU] = (0, aU.useState)(null);
+       (0, HU.n)(WU, mu);
+       const xU = NU ? dU : lu;
+       return (0, XU.jsx)("div", {
+         ref: KU,
+         className: nU()("SecretSantaMapPanel", {
+           WithLegendRoom: NU
+         }),
+         children: (0, XU.jsxs)("div", {
+           className: "SecretSantaMapStack",
+           children: [(0, XU.jsx)(Bu, {
+             controller: uU,
+             market: FU,
+             hint: tU,
+             pulse: gU,
+             treeLightsOn: pU,
+ ... (5 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1061-L1065` → after: `L1416-L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1416-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1416-L1419) · [Before (L1061-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1061-L1065)

```diff
-               className: "ShootingDeathGun",
-               children: (0, GU.jsx)(dU.d, {
-                 itemName: mU,
-                 amount: 0,
-                 gunTransform: "none"
+               className: "SecretSantaMapLegendSwatch",
+               "aria-hidden": "true",
+               children: (0, XU.jsx)(OU.c, {
+                 name: Au
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1068-L1073` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1422) · [Before (L1068-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1068-L1073)

```diff
-               children: mU
-             }), wU && (0, GU.jsxs)("span", {
-               className: "ShootingDeathHeadshot",
-               children: [(0, GU.jsx)(hU.c, {
-                 name: "crosshairs"
-               }), " ", DU(`${KU}headshot`)]
+               children: AU("secretSantaHud:santaArea")
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1117` → after: `L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1425) · [Before (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1117)

```diff
-         })]
+         })
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1122-L1128` → after: `L1430-L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1430-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1430-L1443) · [Before (L1122-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1122-L1128)

```diff
-       switch (UU) {
-         case "self":
-           return `${KU}diedSelf`;
-         case "void":
-           return `${KU}diedVoid`;
-         default:
-           return "respawnPage:youDied"
+       const uU = () => {
+         const uU = UU.getBoundingClientRect();
+         let FU = 0;
+         for (const UU of Vu()) UU.left < uU.right && UU.right > uU.left && (FU = Math.max(FU, UU.bottom));
+         const tU = (0, HU.g)(uU.left, uU.right, FU);
+         wu(UU, "--ss-map-top", FU + 6), wu(UU, "--ss-map-bottom", null === tU ? null : (0, HU.f)(UU) - tU + 6)
+       };
+       uU();
+       const FU = Yu(uU);
+       return {
+         layout: uU,
+         clear: () => {
+           FU(), UU.style.removeProperty("--ss-map-top"), UU.style.removeProperty("--ss-map-bottom")
+         }
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1131-L1144` → after: `L1446-L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1446-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1446-L1450) · [Before (L1131-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1131-L1144)

```diff
-     var Yo = yU(2385);
-     const Qo = [1, 0, 2],
-       Ao = [`${KU}place1`, `${KU}place2`, `${KU}place3`],
-       Ho = [`${KU}place1Short`, `${KU}place2Short`, `${KU}place3Short`],
-       bo = {
-         streak: `${KU}reasonTimeUp_streak`,
-         diamonds: `${KU}reasonTimeUp_diamonds`,
-         kills: `${KU}reasonTimeUp_kills`
-       },
-       xo = {
-         streak: null,
-         diamonds: `${KU}reasonTarget_diamonds`,
-         kills: `${KU}reasonTarget_kills`
-       };
+ 
+     function wu(UU, uU, FU) {
+       const tU = null === FU ? "" : `${Math.ceil(FU)}px`;
+       UU.style.getPropertyValue(uU) !== tU && UU.style.setProperty(uU, tU)
+     }
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1147-L1160` → after: `L1453-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1453-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1453-L1470) · [Before (L1147-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1147-L1160)

```diff
-       let {
-         store: oU
-       } = UU;
-       const yU = (0, JU.e)(oU, "roundEnd"),
-         qU = (0, JU.e)(oU, "hud").wire,
-         RU = (0, Yo.i)("localPlayerAlive"),
-         DU = (0, PU.m)(yU.lobbyAt),
-         VU = (0, CU.l)();
-       return "roundEnd" !== yU.wire[0] || !qU || !RU || DU <= 0 || VU ? null : (0, GU.jsx)(zo, {
-         wire: yU.wire,
-         hud: qU,
-         lobbyAt: yU.lobbyAt,
-         secondsLeft: DU
-       }, yU.lobbyAt)
+       const uU = document.querySelector(`.${au.f}`),
+         FU = new ResizeObserver(UU);
+       for (const gU of [document.querySelector(`.${au.e}`), uU]) gU && FU.observe(gU);
+       const tU = new MutationObserver(UU),
+         aU = null === uU || void 0 === uU ? void 0 : uU.querySelector(".TopRightElementsRight");
+       return aU && tU.observe(aU, {
+         childList: !0,
+         subtree: !0,
+         characterData: !0
+       }), () => {
+         FU.disconnect(), tU.disconnect()
+       }
+     }
+ 
+     function Vu() {
+       const UU = `.${au.f}`,
+ ... (2 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1164-L1167` → after: `L1474-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1474-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1474-L1480) · [Before (L1164-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1164-L1167)

```diff
-         wire: oU,
-         hud: yU,
-         lobbyAt: RU,
-         secondsLeft: DU
+         controller: uU,
+         status: FU,
+         endsAt: tU,
+         bells: gU,
+         treeLitAt: pU,
+         rush: nU,
+         rushBannerAt: NU
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1171-L1205` → after: `L1484-L1569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1484-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1484-L1569) · [Before (L1171-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1171-L1205)

```diff
-       } = (0, pU.J)(), [kU] = (0, qU.useState)((() => Math.max(0, RU - performance.now()))), MU = (0, CU.p)(), [, ZU, nU, PU, , mU, wU, FU, sU, rU, , aU, JU, YU, QU, AU, HU, bU] = oU, [, , xU, NU, , zU, vU, tU] = yU, gU = "tdm" === xU, LU = UU => UU === vU ? VU(`${KU}teamYours`,  … [truncated]
-         team: VU(lU[UU])
-       }) : VU(lU[UU]);
-       return (0, GU.jsxs)("div", {
-         className: TU()("ShootingResults", "win" === ZU ? "Won" : "Lost"),
-         style: {
-           "--lobbyMs": `${bU}ms`,
-           "--lobbyElapsedMs": `${Math.max(0,bU-kU)}ms`
-         },
-         children: [(0, GU.jsx)(CU.e, {
-           children: vo(VU, oU, gU, tU, MU)
-         }), (0, GU.jsxs)("div", {
-           className: "ShootingResultsScore FullyFancyText",
-           children: [gU && (0, GU.jsxs)(GU.Fragment, {
-             children: [(0, GU.jsx)("span", {
-               className: "ShootingResultsTeam",
- ... (19 more removed lines; see GitHub link above)
+       } = (0, oU.C)(), [AU, WU] = (0, aU.useState)(null);
+       return function(UU) {
+         (0, aU.useLayoutEffect)((() => {
+           if (!UU) return;
+           const uU = document.documentElement;
+           let FU = 0,
+             tU = window.innerWidth;
+           const aU = () => {
+               UU.style.removeProperty("top");
+               const tU = Vu(),
+                 aU = Array.from(UU.children).filter((UU => UU instanceof HTMLElement && !Ou.some((uU => UU.classList.contains(uU))))),
+                 gU = UU.getBoundingClientRect(),
+                 pU = aU.map((UU => {
+                   const uU = gU.left + UU.offsetLeft,
+                     FU = gU.top + UU.offsetTop;
+                   return {
+ ... (70 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1212-L1254` → after: `L1573-L1582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1573-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1573-L1582) · [Before (L1212-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1212-L1254)

```diff
-         }), (0, GU.jsx)("div", {
-           className: "ShootingResultsWhy SmallTextBold",
-           children: to(VU, wU, gU, OU(NU), zU)
-         }), aU.length > 0 && (0, GU.jsx)("div", {
-           className: "ShootingResultsPodium",
-           children: Qo.filter((UU => UU < aU.length)).map((UU => (0, GU.jsx)(go, {
-             entry: aU[UU],
-             place: UU,
-             mvp: aU[UU][0] === JU,
-             tdm: gU
-           }, UU)))
-         }), !tU && (0, GU.jsxs)("div", {
-           className: "ShootingResultsYou",
-           children: [(0, GU.jsx)(CU.f, {
-             value: String(YU),
-             label: VU(`${KU}kills`)
- ... (27 more removed lines; see GitHub link above)
+         }), FU && (0, XU.jsx)(uF, {
+           status: FU,
+           bells: gU,
+           treeLitAt: pU
+         }), (0, XU.jsx)(eu, {
+           controller: uU
+         }), (0, XU.jsx)(ru, {
+           shownAt: NU
+         }), (0, XU.jsx)(Zu, {
+           controller: uU
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1287-L1290` → after: `L1589-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1589-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1589-L1590) · [Before (L1287-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1287-L1290)

```diff
-         entry: oU,
-         place: yU,
-         mvp: qU,
-         tdm: RU
+         endsAt: uU,
+         rush: FU
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1292-L1299` → after: `L1592-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1592-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1592-L1598) · [Before (L1292-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1292-L1299)

```diff
-       const {
-         t: DU
-       } = (0, pU.J)(), VU = (0, CU.p)(), [kU, MU, ZU, nU, PU] = oU, mU = (0, CU.j)();
-       return (0, GU.jsxs)("div", {
-         className: TU()("ShootingPodiumCard", `Place${yU+1}`, {
-           Mvp: qU,
-           Mine: kU === mU,
-           Team: RU
+       const tU = (0, pu.j)(uU);
+       return 0 === uU ? (0, XU.jsx)("span", {
+         className: "SecretSantaClock"
+       }) : (0, XU.jsxs)("span", {
+         className: nU()("SecretSantaClock", {
+           Rush: FU,
+           Urgent: tU <= 30
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1301-L1324` → after: `L1600-L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1600-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1600-L1607) · [Before (L1301-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1301-L1324)

```diff
-         style: RU ? eU(ZU, "tdm") : void 0,
-         children: [qU && (0, GU.jsx)("span", {
-           className: "ShootingPodiumCrown",
-           children: (0, GU.jsx)(hU.c, {
-             name: "crown"
-           })
-         }), (0, GU.jsx)("div", {
-           className: "ShootingPodiumHead",
-           children: (0, GU.jsx)(CU.b, {
-             playerId: kU
-           })
-         }), (0, GU.jsxs)("div", {
-           className: "ShootingPodiumPlace SmallTextBold",
-           children: [DU(Ho[yU]), qU && ` \xb7 ${DU(`${KU}mvp`)}`]
-         }), (0, GU.jsx)("div", {
-           className: "ShootingPodiumName SmallTextBold",
- ... (8 more removed lines; see GitHub link above)
+         children: [(0, XU.jsx)(OU.c, {
+           name: "stopwatch",
+           className: "SecretSantaClockIcon",
+           "aria-hidden": "true"
+         }), (0, XU.jsx)("span", {
+           className: "SecretSantaClockBeat",
+           children: (0, pu.d)(tU)
+         }, FU ? tU : void 0)]
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1327-L1329` → after: `L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1610) · [Before (L1327-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1327-L1329)

```diff
- 
-     function Lo(UU) {
-       var oU, yU;
+     const uF = (0, aU.memo)((function(UU) {
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1331-L1332` → after: `L1612-L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1612-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1612-L1614) · [Before (L1331-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1331-L1332)

```diff
-         store: RU,
-         variation: DU
+         status: uU,
+         bells: FU,
+         treeLitAt: tU
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1334-L1341` → after: `L1616-L1686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1616-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1616-L1686) · [Before (L1334-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1334-L1341)

```diff
-       const kU = "lobby" !== (null !== (oU = null === (yU = (0, JU.e)(RU, "hud").wire) || void 0 === yU ? void 0 : yU[1]) && void 0 !== oU ? oU : "lobby");
-       return (0, eo.d)(kU), (0, qU.useEffect)((() => (0, VU.R)((UU => (0, GU.jsx)(Jo, {
-         store: RU,
-         variation: DU,
-         state: UU
-       })))), [RU, DU]), (0, GU.jsx)(No, {
-         store: RU
-       })
+       const {
+         t: aU
+       } = (0, oU.C)(), gU = Math.min(2, Math.max(0, uU.santaStatusHunters)), pU = uU.santaStatusScarf, nU = (0, XU.jsx)(Pu, {
+         scarf: pU,
+         hat: uU.santaStatusHat
+       });
+       let NU = (0, XU.jsx)("span", {
+         children: hu(aU("secretSantaHud:youWearLook", {
+           look: Cu
+         }), nU)
+       });
+       if (uU.santaStatusKnown) {
+         const UU = uU.santaStatusHatKnown ? hu(aU("secretSantaHud:spottedLook", {
+           look: Cu
+         }), nU) : hu(aU("secretSantaHud:spottedScarf", {
+           scarf: Cu
+ ... (55 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1345-L1353` → after: `L1690-L1767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1690-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1690-L1767) · [Before (L1345-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1345-L1353)

```diff
-       return (0, GU.jsxs)(GU.Fragment, {
-         children: [(0, GU.jsx)(Ko, {
-           ...UU
-         }), (0, GU.jsx)(Lo, {
-           ...UU
-         }), (0, GU.jsx)(gU, {
-           ...UU
-         })]
-       })
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const FU = .45 * uU;
+       return [{
+         texture: "square_particle",
+         ...oF(UU, FU, 1.4 * uU),
+         dir1: [-.7, .5, -.7],
+         dir2: [.7, 1.4, .7],
+         minEmitPower: .5,
+         maxEmitPower: 1,
+         minLifeTime: .8,
+         maxLifeTime: 1.4,
+         minSize: .18 * uU,
+         maxSize: .34 * uU,
+         manualEmitCount: Math.round(26 * uU),
+         gravity: [0, .6, 0],
+         velocityGradients: [{
+ ... (62 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1355-L1396` → after: `L1769-L1791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1769-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1769-L1791) · [Before (L1355-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1355-L1396)

```diff
-     const Bo = "CubeWarfareUi",
-       jo = "CubeWarfareFfa",
-       So = function(UU, oU, yU, DU) {
-         let {
-           localPlayerId: nU
-         } = DU;
-         const TU = new NU,
-           hU = "tdm" === yU ? "tdm" : "ffa";
-         let PU = null,
-           pU = null,
-           mU = null;
-         return {
-           onCreate: UU => {
-             document.body.classList.add(Bo), document.body.classList.toggle(jo, "ffa" === hU), pU = new MU.c(UU, nU), mU = (0, ZU.h)(UU), PU = (0, VU.T)((0, qU.createElement)(qU.Fragment, null, (0, qU.createElement)(kU.d, {
-               controller: pU
-             }), (0, qU.createElement)(Io, {
- ... (26 more removed lines; see GitHub link above)
+ 
+     function KF(UU, uU) {
+       return {
+         texture: "glint",
+         ...oF(UU, .9, 1.9),
+         dir1: [-.5, .6, -.5],
+         dir2: [.5, 1.6, .5],
+         minEmitPower: .6,
+         maxEmitPower: 1.2,
+         minLifeTime: .8,
+         maxLifeTime: 1.5,
+         minSize: .05,
+         maxSize: .13,
+         manualEmitCount: uU,
+         gravity: [0, .4, 0],
+         velocityGradients: [{
+ ... (7 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1398-L1406` → after: `L1793-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1793-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1793-L1833) · [Before (L1398-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1398-L1406)

```diff
-   },
-   42305: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => kU
-     });
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(39550),
-       VU = yU(1548);
+     }
+     var xF = FU(101);
+     const LF = "harp_pling",
+       eF = "cloth1",
+       bF = [
+         [0, .55, 1],
+         [110, .55, 1.5]
+       ],
+       qF = [
+         [0, .5, 1],
+         [85, .5, 1.26],
+         [170, .5, 1.5],
+         [255, .45, 2]
+       ],
+       CF = [
+         [0, .5, 1.5],
+ ... (25 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1408-L1427` → after: `L1835-L1839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1835-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1835-L1839) · [Before (L1408-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1408-L1427)

```diff
-     function kU(UU) {
-       let {
-         place: oU,
-         hidden: yU = !1,
-         children: qU
-       } = UU;
-       return "OverHotbar" !== oU ? (0, VU.jsx)("div", {
-         className: RU()("ClientGameCentreSlot", oU, {
-           Hidden: yU
-         }),
-         children: qU
-       }) : (0, VU.jsx)(DU.d, {
-         children: (0, VU.jsx)("div", {
-           className: "ClientGameOverHotbar",
-           children: (0, VU.jsx)("div", {
-             className: "ClientGameCentreSlot OverHotbar",
- ... (4 more removed lines; see GitHub link above)
+     function hF(UU, uU) {
+       return 1 === uU ? UU : {
+         ...UU,
+         manualEmitCount: Math.max(1, Math.round(UU.manualEmitCount * uU))
+       }
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1464-L1486` → after: `L1843-L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1843-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1843-L1853) · [Before (L1464-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1464-L1486)

```diff
-         let {
-           arcs: yU = !0,
-           edgeGlow: RU = !0,
-           lowHealthShade: DU = !0,
-           enabled: VU = !0
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.api = UU, this.localPlayerId = oU, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
-           frac: 0,
-           at: -1 / 0
-         }, this.maxHealth = null, this.Jq = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = UU => {
-           var oU, yU;
-           this.clearHits(), this.root = UU, this.lowLayer = null !== (oU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackLow")) && void 0 !== oU ? oU : null, this.arcLayer = null !== (yU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".Damag … [truncated]
-         }, this.parts = {
-           arcs: yU,
-           edgeGlow: RU,
-           lowHealthShade: DU
- ... (7 more removed lines; see GitHub link above)
+         this.api = UU, this.localPlayerId = uU, this.layers = [{
+           sound: null,
+           volume: 0,
+           target: 0,
+           rate: 1
+         }, {
+           sound: null,
+           volume: 0,
+           target: 0,
+           rate: 1
+         }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, xF.isMobile)() ? .6 : 1, UU.preloadSounds([LF, iF, eF])
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1488-L1489` → after: `L1855-L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1855-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1855-L1856) · [Before (L1488-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1488-L1489)

```diff
-       KJ(UU) {
-         UU !== this.enabled && (this.enabled = UU, this.showCustomDamage(), UU || this.clearHits(), this.showRoot())
+       reset() {
+         this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1491-L1493` → after: `L1858-L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1858-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1858-L1860) · [Before (L1491-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1491-L1493)

```diff
-       frame(UU) {
-         this.syncHealth(), this.cameraHeading = UU;
-         for (const oU of this.arcs) this.drawArcAngle(oU)
+       receiveHint(UU) {
+         const uU = this.hint;
+         this.hint = UU, "none" !== UU.santaHintState && (uU && uU.santaHintContract === UU.santaHintContract ? null === uU.santaHintScarf && null !== UU.santaHintScarf ? this.play(qF) : null === uU.santaHintHat && null !== UU.santaHintHat && this.play(CF) : this.play(bF))
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1495-L1519` → after: `L1862-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1862-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1862-L1868) · [Before (L1495-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1495-L1519)

```diff
-       dispose() {
-         qU.m.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(RU)
-       }
-       showCustomDamage() {
-         document.body.classList.toggle(RU, this.enabled && this.parts.arcs)
-       }
-       showRoot() {
-         this.root && (this.root.style.display = this.enabled ? "" : "none")
-       }
-       syncHealth() {
-         const UU = this.api.getClientOption(this.localPlayerId, "_health"),
-           oU = this.api.getClientOption(this.localPlayerId, "_shield"),
-           yU = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
-         if (Object.is(UU, this.readHealth) && Object.is(oU, this.readShield) && Object.is(yU, this.readMaxHealth)) return;
-         if (this.readHealth = UU, this.readShield = oU, this.readMaxHealth = yU, null === UU || void 0 === UU || !yU) return this.lastHealthPool = null, this.maxHealth = null, this.Jq = 1, this.dead = !1, void this.drawLow();
-         const qU = UU + (null !== oU && void 0 !== oU ? oU : 0);
- ... (9 more removed lines; see GitHub link above)
+       receiveStatus(UU) {
+         (UU.santaStatusKnown && !this.spotted || UU.santaStatusHatKnown && !this.hatSpotted) && this.play(vF), this.spotted = UU.santaStatusKnown, this.hatSpotted = UU.santaStatusHatKnown;
+         const uU = !0 === UU.santaStatusRush;
+         if (uU !== this.rush) {
+           if (this.rush = uU, uU) {
+             const [UU, uU] = GF;
+             this.api.playSound(this.localPlayerId, iF, UU, uU), this.play(PF)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1524-L1527` → after: `L1873-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1873-L1874) · [Before (L1524-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1524-L1527)

```diff
-       onHurt(UU, oU) {
-         if (this.syncHealth(), this.dead || !this.enabled) return;
-         const yU = Math.min(1, this.takeDamageFrac(oU) / .3);
-         null !== UU && this.parts.arcs && this.showArc(UU, yU), this.parts.edgeGlow && this.flashEdge(null === UU ? null : UU - this.cameraHeading, .4 + .6 * yU)
+       wrapStarted() {
+         this.api.playSound(this.localPlayerId, eF, .5, 1.2)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1529-L1597` → after: `L1876-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1876-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1876-L1885) · [Before (L1529-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1529-L1597)

```diff
-       takeDamageFrac(UU) {
-         if (void 0 !== UU && this.maxHealth) return UU / this.maxHealth;
-         if (performance.now() - this.lastDrop.at >= 300) return .12;
-         const {
-           frac: oU
-         } = this.lastDrop;
-         return this.lastDrop = {
-           frac: 0,
-           at: -1 / 0
-         }, oU
-       }
-       drawLow() {
-         if (!this.lowLayer || !this.parts.lowHealthShade) return;
-         const UU = ZU((DU - this.Jq) / .25),
-           oU = ZU((VU - this.Jq) / .15000000000000002),
-           yU = this.Jq < DU;
- ... (53 more removed lines; see GitHub link above)
+       setBells(UU) {
+         this.bells = UU;
+         const uU = sF[UU],
+           [FU, tU] = this.rush ? [1.25, 1.2] : [1, 1];
+         this.layers.forEach(((UU, aU) => {
+           var gU;
+           const [pU, nU] = null !== (gU = uU[aU]) && void 0 !== gU ? gU : [0, 1], NU = Math.min(1, pU * FU), dU = nU * tU;
+           var AU;
+           (0 === NU && UU.target > 0 && UU.sound && this.stopLater(UU), UU.target = NU, NU > 0 && dU !== UU.rate) && (UU.rate = dU, null === (AU = UU.sound) || void 0 === AU || AU.rate(dU))
+         }))
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1599-L1675` → after: `L1887-L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1887-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1887-L1900) · [Before (L1599-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1599-L1675)

```diff
-       flashEdge(UU, oU) {
-         var yU, qU, RU;
-         if (!this.root) return;
-         let DU = this.flashes.find((oU => null === oU.angle || null === UU ? oU.angle === UU : MU(oU.angle, UU) < .5));
-         if (!DU) {
-           const oU = document.createElement("div");
-           oU.className = "DamageFeedbackFlash";
-           const yU = oU.appendChild(document.createElement("div"));
-           yU.className = "DamageFeedbackFlashGlow", this.root.insertBefore(oU, this.arcLayer), DU = {
-             element: oU,
-             glow: yU,
-             angle: UU,
-             level: 0,
-             animation: null
-           }, this.flashes.push(DU)
-         }
- ... (61 more removed lines; see GitHub link above)
+       receiveFx(UU) {
+         let {
+           santaFxKind: uU,
+           santaFxAt: FU
+         } = UU;
+         if (this.api.particlesEnabled())
+           if ("caughtSanta" === uU) FU && this.burst(WF(FU));
+           else if ("toTunnel" === uU) this.later(300, (() => {
+           const [UU, uU, FU] = this.ahead();
+           this.burst([KF([UU, uU - 1, FU], 36)])
+         }));
+         else {
+           const [UU, uU, FU] = this.ahead();
+           this.burst(WF([UU, uU - .6, FU], .8))
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1678-L1684` → after: `L1903-L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1903-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1903-L1915) · [Before (L1678-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1678-L1684)

```diff
-       clearHits() {
-         for (const qU of this.arcs) {
-           var UU, oU;
-           null === (UU = qU.fade) || void 0 === UU || UU.cancel(), qU.fade = null, null === (oU = qU.pop) || void 0 === oU || oU.cancel(), qU.element.remove()
-         }
-         this.arcs.length = 0;
-         for (const qU of this.flashes) {
+       frame(UU) {
+         const {
+           cameraPosition: uU,
+           cameraDirection: FU
+         } = UU;
+         this.camera[0] = uU[0], this.camera[1] = uU[1], this.camera[2] = uU[2], this.look[0] = FU[0], this.look[1] = FU[1], this.look[2] = FU[2];
+         const tU = performance.now(),
+           aU = Math.min(.1, (tU - (this.lastFrameAt || tU)) / 1e3);
+         this.lastFrameAt = tU;
+         for (const pU of this.layers) {
+           if (0 === pU.volume && 0 === pU.target && !pU.sound) continue;
+           pU.target > 0 && !pU.sound && (pU.sound = this.api.playSound(this.localPlayerId, iF, 0, pU.rate, void 0, !0));
+           const UU = (pU.target > pU.volume ? 3 : 1.2) * aU;
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1686` → after: `L1917-L1918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1917-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1917-L1918) · [Before (L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1686)

```diff
-           null === (yU = qU.animation) || void 0 === yU || yU.cancel(), qU.element.remove()
+           if (pU.volume = pU.target > pU.volume ? Math.min(pU.target, pU.volume + UU) : Math.max(pU.target, pU.volume - UU), pU.volume <= 0 && 0 === pU.target) this.silence(pU);
+           else null === (gU = pU.sound) || void 0 === gU || gU.setRelativeVolume(pU.volume)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1688` → after: `L1920-L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1920-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1920-L1953) · [Before (L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1688)

```diff
-         this.flashes.length = 0
+       }
+       dispose() {
+         for (const UU of this.timers) window.clearTimeout(UU);
+         this.timers.clear();
+         for (const UU of this.layers) UU.target = 0, this.silence(UU)
+       }
+       silence(UU) {
+         var uU;
+         null === (uU = UU.sound) || void 0 === uU || uU.stop(), UU.sound = null, UU.volume = 0
+       }
+       stopLater(UU) {
+         const uU = UU.sound,
+           FU = window.setTimeout((() => {
+             this.timers.delete(FU), UU.sound === uU && 0 === UU.target && this.silence(UU)
+           }), UU.volume / 1.2 * 1e3 + 150);
+         this.timers.add(FU)
+ ... (18 more added lines; see GitHub link above)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1872-L1885` → after: `L1957-L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1957-L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1957-L1969) · [Before (L1872-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1872-L1885)

```diff
-       constructor(UU, oU) {
-         this.MT = UU, this.api = oU, this.view = {
-           hidden: !1,
-           pending: null
-         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = UU => {
-           this.unsent = !0, this.set({
-             ...this.view,
-             pending: UU
-           }), this.flush()
-         }, this.setHidden = UU => {
-           this.set({
-             ...this.view,
-             hidden: UU
-           })
+       constructor(UU) {
+         this.api = UU, this.wait = null
+       }
+       ro(UU) {
+         const uU = performance.now();
+         this.wait = {
+           min: UU.santaFlyoverMin,
+           max: UU.santaFlyoverMax,
+           start: UU.santaFlyoverStart,
+           until: uU + UU.santaFlyoverWaitMs,
+           loadedAt: null,
+           settledFrames: 0,
+           lastFrameAt: uU
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1888-L1889` → after: `L1972-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1972-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1972-L1977) · [Before (L1888-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1888-L1889)

```diff
-       getView() {
-         return this.view
+       frame(UU) {
+         const uU = this.wait;
+         if (!uU) return;
+         const FU = performance.now(),
+           tU = FU - uU.lastFrameAt;
+         uU.lastFrameAt = FU, FU > uU.until ? this.wait = null : null !== uU.loadedAt ? (uU.settledFrames = tU <= 60 ? uU.settledFrames + 1 : 0, uU.settledFrames >= 6 && FU - uU.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : … [truncated]
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1891-L1903` → after: `L1979-L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1979-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L1979-L1998) · [Before (L1891-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1891-L1903)

```diff
-       onCards(UU) {
-         const oU = UU.map((UU => UU[0])).join("\n");
-         if (oU !== this.cardsKey) return this.cardsKey = oU, this.unsent = !1, void this.set({
-           hidden: !1,
-           pending: null
-         });
-         const yU = this.view.pending;
-         if (null === yU) return;
-         const qU = UU.find((UU => UU[0] === yU));
-         (!qU || qU[6] && !this.unsent) && (this.unsent = !1, this.set({
-           ...this.view,
-           pending: null
-         }))
+       isLoaded(UU, uU) {
+         let {
+           min: FU,
+           max: tU,
+           start: aU
+         } = UU;
+         if (uU[0] < FU[0] || uU[0] > tU[0] || uU[2] < FU[2] || uU[2] > tU[2]) return !1;
+         const gU = VU.e.Eo,
+           pU = UU => UU.map((UU => Math.floor(UU / gU))),
+           nU = [pU(uU), pU(aU)],
+           [NU, dU] = [pU(FU), pU(tU)];
+         for (let AU = NU[0]; AU <= dU[0]; AU++)
+           for (let UU = NU[1]; UU <= dU[1]; UU++)
+             for (let uU = NU[2]; uU <= dU[2]; uU++) {
+               if (nU.some((FU => {
+                   let [tU, aU, gU] = FU;
+ ... (4 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1905-L1919` → after: `L2000-L2011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2000-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2000-L2011) · [Before (L1905-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1905-L1919)

```diff
-       dispose() {
-         this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
-       }
-       flush() {
-         const UU = this.view.pending;
-         this.unsent && null !== UU && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(qU.b, {
-           lobbyMapKey: UU
-         }), this.spacingTimer = setTimeout((() => {
-           this.spacingTimer = null, this.flush()
-         }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
-           this.pendingTimer = null, this.unsent || this.view.pending !== UU || this.set({
-             ...this.view,
-             pending: null
-           })
-         }), RU.b))
+     }
+     var cF = FU(42266),
+       zF = FU(1576);
+     class JF {
+       constructor(UU) {
+         this.api = UU, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
+           this.bo()
+         }), 5e3), this.resized = () => {
+           null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
+             this.timer = null, this.bo()
+           }), 400)
+         }, window.addEventListener("resize", this.resized), this.bo()
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1921-L1922` → after: `L2013-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2013-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2013-L2014) · [Before (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1921-L1922)

```diff
-       clearPendingTimer() {
-         null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
+       resend() {
+         this.sent = null, this.bo()
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1924-L1925` → after: `L2016-L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2016-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2016-L2017) · [Before (L1924-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1924-L1925)

```diff
-       set(UU) {
-         this.view = UU, this.MT(UU)
+       dispose() {
+         window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1927-L1994` → after: `L2019-L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2019-L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2019-L2030) · [Before (L1927-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1927-L1994)

```diff
-     }
- 
-     function MU(UU) {
-       return new kU((UU => {
-         DU.m.MT(VU, UU, !0)
-       }), UU)
-     }
-   },
-   42298: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => HU
-     });
-     var qU = yU(68),
-       RU = yU(1350),
-       DU = yU.n(RU),
-       VU = yU(42265),
- ... (52 more removed lines; see GitHub link above)
+       bo() {
+         var UU, uU, FU;
+         const tU = (0, zF.O)().gameRender(),
+           aU = null !== (UU = null === (uU = null !== (FU = null === tU || void 0 === tU ? void 0 : tU.backing) && void 0 !== FU ? FU : null === tU || void 0 === tU ? void 0 : tU.canvas) || void 0 === uU ? void 0 : uU.width) && void 0 !== UU ? UU : 0;
+         if (aU <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
+         const gU = window.innerWidth / window.innerHeight,
+           pU = (0, cF.d)(aU),
+           nU = this.sent;
+         if (nU && Math.abs(gU / nU.aspect - 1) < .02 && Math.abs(pU / nU.tagScale - 1) < .02) return;
+         this.sent = {
+           aspect: gU,
+           tagScale: pU
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1996-L2168` → after: `L2032-L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2032-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2032-L2037) · [Before (L1996-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L1996-L2168)

```diff
-         return window.addEventListener("pointerdown", UU, {
-           capture: !0
-         }), () => {
-           window.removeEventListener("pointerdown", UU, {
-             capture: !0
-           })
-         }
-       }), [EU, AU]), (0, qU.useEffect)((() => {
-         if (!LU.hidden && !IU) return document.body.classList.add(YU), () => {
-           document.body.classList.remove(YU)
-         }
-       }), [LU.hidden, IU]);
-       const WU = null !== (oU = null !== (yU = LU.pending) && void 0 !== yU ? yU : null === (RU = mU.find((UU => UU[6]))) || void 0 === RU ? void 0 : RU[0]) && void 0 !== oU ? oU : null,
-         cU = null !== (kU = null === (pU = mU.find((UU => UU[0] === WU))) || void 0 === pU ? void 0 : pU[1]) && void 0 !== kU ? kU : null;
-       return SU ? null : LU.hidden ? (0, GU.jsxs)("button", {
-         type: "button",
- ... (157 more removed lines; see GitHub link above)
+         const NU = {
+           santaViewAspect: gU,
+           santaTagScale: pU
+         };
+         this.api.sendMessageToServer("secretSantaView", NU)
+       }
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2170-L2185` → after: `L2039-L2116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2039-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2039-L2116) · [Before (L2170-L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L2170-L2185)

```diff
- 
-     function xU(UU) {
-       let {
-         voters: oU
-       } = UU;
-       const yU = (0, rU.i)("players");
-       return (0, GU.jsx)("span", {
-         className: "MapVoteCardHeads",
-         children: oU.slice(0, AU).map((UU => {
-           var oU;
-           const qU = null === (oU = yU.byId[UU]) || void 0 === oU ? void 0 : oU.cosmetics;
-           return qU && (0, GU.jsx)(mU.b, {
-             cosmetics: qU
-           }, UU)
-         }))
-       })
+     var SF = FU(42528);
+     const ZF = [20, 9, 20],
+       jF = [8, 12],
+       QF = .3,
+       rF = [.05, .13],
+       IF = {
+         kind: "smokePuff"
+       },
+       kF = [245, 250, 255],
+       BF = {
+         capacity: 900,
+         perS: 80
+       },
+       MF = {
+         capacity: 360,
+         perS: 34
+ ... (62 more added lines; see GitHub link above)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2187-L2235` → after: `L2118-L2172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2118-L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2118-L2172) · [Before (L2187-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L2187-L2235)

```diff
-   },
-   42269: (UU, oU, yU) => {
-     yU.d(oU, {
-       j: () => hU,
-       d: () => pU,
-       f: () => PU
-     });
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(1721),
-       VU = yU(1799),
-       kU = yU(5897),
-       MU = yU(6385),
-       ZU = yU(3796),
-       nU = yU(42272),
-       TU = yU(1548);
- ... (33 more removed lines; see GitHub link above)
+     var RF = FU(39912);
+     const fF = [{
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
+       }],
+       lF = (0, aU.memo)((function() {
+ ... (39 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2245-L2269` → after: `L2176-L2245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2176-L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2176-L2245) · [Before (L2245-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L2245-L2269)

```diff
-       })
-     }
- 
-     function PU(UU) {
-       let {
-         columns: oU,
-         teamStyle: yU,
-         rows: qU,
-         getRowKey: DU,
-         renderRow: VU,
-         className: kU
-       } = UU;
-       return (0, TU.jsx)("div", {
-         className: RU()("MatchBoardColumn", kU),
-         style: yU,
-         children: (0, TU.jsx)(MU.e, {
- ... (9 more removed lines; see GitHub link above)
+       })),
+       OF = "secretSantaIntroShown";
+     class TF {
+       constructor() {
+         this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = UU => {
+           this.element = UU, this.drawn = -1, this.drawnClosable = !1
+         }
+       }
+       isFirstMatches() {
+         return this.introCount() < 3
+       }
+       receiveFlyover(UU) {
+         this.armedUntil = performance.now() + UU + 3e3
+       }
+       close() {
+         const UU = performance.now();
+ ... (54 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2271-L2299` → after: `L2247-L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2247-L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2247-L2280) · [Before (L2271-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L2271-L2299)

```diff
- 
-     function pU(UU) {
-       let {
-         playerId: oU,
-         name: yU,
-         mine: qU,
-         dead: DU,
-         values: VU,
-         lead: kU,
-         note: MU,
-         style: ZU
-       } = UU;
-       return (0, TU.jsxs)("tr", {
-         className: RU()({
-           Mine: qU,
-           Dead: DU
- ... (13 more removed lines; see GitHub link above)
+     const HF = (0, aU.memo)((function(UU) {
+         let {
+           controller: uU
+         } = UU;
+         const {
+           t: FU
+         } = (0, oU.C)(), {
+           isTouchScreen: tU
+         } = (0, NU.m)(["isTouchScreen"]), gU = (0, dU.z)();
+         return (0, aU.useEffect)((() => {
+           const UU = () => {
+             uU.close()
+           };
+           return window.addEventListener("pointerdown", UU, !0), () => {
+             window.removeEventListener("pointerdown", UU, !0)
+           }
+ ... (18 more added lines; see GitHub link above)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2302-L2317` → after: `L2283-L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2283-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2283-L2285) · [Before (L2302-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L2302-L2317)

```diff
-         }), VU.map(((UU, oU) => (0, TU.jsx)("td", {
-           children: UU
-         }, oU)))]
-       })
-     }
-   },
-   42333: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => ZU
-     });
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(1721),
-       VU = yU(1548);
-     const kU = 19,
-       MU = 2 * Math.PI * kU;
+         })
+       })),
+       mF = "SecretSantaMode";
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2320-L2350` → after: `L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2288) · [Before (L2320-L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L2320-L2350)

```diff
-       let {
-         secondsLeft: oU,
-         totalSeconds: yU,
-         done: qU,
-         className: ZU
-       } = UU;
-       const nU = yU > 0 ? Math.min(1, oU / yU) : 0;
-       return (0, VU.jsxs)("div", {
-         className: RU()("MatchCountdownRing", ZU),
-         children: [(0, VU.jsxs)("svg", {
-           viewBox: "0 0 44 44",
-           children: [(0, VU.jsx)("circle", {
-             className: "MatchCountdownRingTrack",
-             cx: "22",
-             cy: "22",
-             r: kU
- ... (15 more removed lines; see GitHub link above)
+       document.body.classList.toggle("SecretSantaPodium", UU)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2352-L2362` → after: `L2290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2290) · [Before (L2352-L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L2352-L2362)

```diff
-   },
-   42324: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => kU
-     });
-     var qU = yU(1721),
-       RU = yU(42333),
-       DU = yU(42272),
-       VU = yU(1548);
- 
-     function kU(UU) {
+     const YF = function(UU, uU, FU, tU) {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2364-L2368` → after: `L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2292) · [Before (L2364-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L2364-L2368)

```diff
-         killerId: oU,
-         eyebrow: yU,
-         title: kU,
-         detail: MU,
-         state: ZU
+         localPlayerId: pU
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2370-L2380` → after: `L2294-L2312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2294-L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/306.js#L2294-L2312) · [Before (L2370-L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/306.js#L2370-L2380)

```diff
-       return (0, VU.jsxs)("div", {
-         className: "MatchDeathKiller",
-         children: [null !== oU && (0, VU.jsx)("div", {
-           className: "MatchDeathHead",
-           children: (0, VU.jsx)(DU.b, {
-             playerId: oU
-           })
-         }), null === oU && (0, VU.jsx)("div", {
-           className: "MatchDeathHead MatchDeathSkull",
-           children: (0, VU.jsx)(qU.c, {
-             name: "skull"
+       const nU = new BU((() => {
+           var UU;
+           null === (UU = WU) || void 0 === UU || UU.wrapStarted()
+         })),
+         NU = new TF,
+         dU = [0, 0, 0];
+       let AU = null,
+         oU = null,
+         WU = null,
+         KU = null,
+         xU = null,
+         LU = null,
+         eU = null,
+         bU = null;
+       const qU = UU => {
+           AU && null !== UU && UU !== pU && !bU && (bU = {
+ ... (3 more added lines; see GitHub link above)
```
