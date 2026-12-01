# Changed — Bundle Modifications Report (Part 026 / 077)

- **Updated at**: `2026-12-02T00:22 JST`
- **Part**: `26 / 77` (**329** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/93.js` (u1vbvt.471173eb → pvr3rl.a3e107be · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/93.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d)

#### 16. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L12977-L12979` → after: `L246-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L246-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L246-L253) · [Before (L12977-L12979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L12977-L12979)

```diff
-       var DC;
-       return null !== (DC = PC[CC]) && void 0 !== DC ? DC : {
-         translationKey: ""
+       if (! function(FF) {
+           return "string" === typeof FF && FF.startsWith(ZF)
+         }(FF)) return null;
+       const jF = FF.slice(ZF.length).split("-").map((FF => oF.find((jF => jF.toLowerCase() === FF))));
+       return 3 !== jF.length || jF.includes(void 0) ? null : {
+         blade: jF[0],
+         guard: jF[1],
+         handle: jF[2]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L12982-L13037` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L256) · [Before (L12982-L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L12982-L13037)

```diff
-     const KC = {
-       "Wood Enchanting Table": [{
-         min: 1,
-         max: 2
-       }, {
-         min: 3,
-         max: 4
-       }, {
-         min: 5,
-         max: 6
-       }],
-       "Stone Enchanting Table": [{
-         min: 2,
-         max: 4
-       }, {
-         min: 5,
- ... (40 more removed lines; see GitHub link above)
+     const DF = new Map;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L13041` → after: `L260-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L260-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L260-L323) · [Before (L13041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L13041)

```diff
-       return !0 === (null === CC || void 0 === CC || null === (DC = CC.customAttributes) || void 0 === DC ? void 0 : DC.cannotEnchant)
+       let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF;
+       const HF = "string" === typeof FF ? RF(FF) : FF;
+       if (null === HF) return null;
+       const oF = JF(HF),
+         KF = pF === sF ? DF.get(oF) : void 0;
+       if (void 0 !== KF) return KF;
+       const ZF = function(FF, jF) {
+         var pF, HF, oF, KF, sF, ZF, yF, RF, DF;
+         const {
+           blade: hF,
+           guard: QF,
+           handle: mF
+         } = FF, IF = WF, MF = hF === QF && QF === mF, TF = OF((1 + IF[hF].bladeDamage) * (MF ? 1 + gF : 1)), LF = null !== (pF = jF.damageMultiplier) && void 0 !== pF ? pF : TF, xF = null !== (HF = jF.cooldownMultiplier) && void 0 !== HF ? HF : IF[mF].handleCooldown, fF = null != … [truncated]
+           const jF = {},
+             pF = {};
+           for (const tF of vF) {
+ ... (48 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L13045-L13048` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L327) · [Before (L13045-L13048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L13045-L13048)

```diff
-       const {
-         max: lC
-       } = KC[CC].at(-1);
-       return DC <= lC
+       return "Blade" === jF ? FF.blade : "Guard" === jF ? FF.guard : FF.handle
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L13052-L13078` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L331) · [Before (L13052-L13078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L13052-L13078)

```diff
-       const DC = Math.sin(CC / 80),
-         lC = CC => {
-           if (CC <= 0) return 0;
-           if (CC > 1) return 1;
-           let DC = 0;
-           const lC = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let oC = 0; oC < lC.length; oC++) {
-             DC += (oC % 2 === 0 ? 1 : -1) * lC[oC] * Math.pow(CC, 2 + oC) / (2 + oC)
-           }
-           return 72 * DC
-         },
-         oC = .3 - .78 * DC,
-         aC = .5 - .78 * DC,
-         PC = .6 - .7 * DC,
-         AC = .8 - .6 * DC;
-       let KC = lC(oC),
- ... (11 more removed lines; see GitHub link above)
+       return Math.round(100 * FF) / 100
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L13081-L13089` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L334-L335) · [Before (L13081-L13089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L13081-L13089)

```diff
-     function hC(CC, DC) {
-       const {
-         min: lC,
-         max: aC
-       } = KC[CC][DC], PC = oC.d.sampleUniformIntDistribution(lC, aC, "includeMax");
-       return {
-         ...cC(PC),
-         level: PC
-       }
+     function YF(FF) {
+       return `${Math.round(100*FF)}%`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/93.js` (Changed code · before: `L13127` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7dR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-024f8f6e830ce47d248d7e8d7903d09a439381ea55c14e2978e27859fbf2dd7d) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/93.js#L339) · [Before (L13127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/93.js#L13127)

```diff
-       return Math.ceil(CC / 16384 * 1e3)
+       return `${FF>=0?"+":""}${YF(FF)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/94.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/94.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L4` → after: `L4-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L4-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/94.js#L4-L902) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/94.js#L4)

```diff
-   5829: (CC, DC, lC) => {
+   39485: (FF, jF, pF) => {
+     var HF = {
+       "./67/67_Atlas.png": 28632,
+       "./67/67_Model.glb": 34958,
+       "./67/67_Reconstructed.glb": 34962,
+       "./67/variations/0_67_default.png": 28641,
+       "./Armour Collector/Armour Collector_Atlas.png": 28647,
+       "./Armour Collector/Armour Collector_Model.glb": 34966,
+       "./Armour Collector/Armour Collector_Reconstructed.glb": 34975,
+       "./Armour Collector/variations/0_armour collector_default.png": 28653,
+       "./Bear/BearSaddle_Atlas.png": 28657,
+       "./Bear/Bear_Atlas.png": 28662,
+       "./Bear/Bear_Model.glb": 34978,
+       "./Bear/variations/0_bear_default.png": 28666,
+       "./Bobino Musculino/Bobino Musculino_Atlas.png": 28671,
+       "./Bobino Musculino/Bobino Musculino_Model.glb": 34983,
+ ... (883 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L6` → after: `L904-L41176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L904-L41176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/94.js#L904-L41176) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/94.js#L6)

```diff
-       reportCarriedGlLossWait: () => aC
+       default: () => HF
+     })
+   },
+   40536: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => ZF,
+       h: () => DF,
+       j: () => iF
+     });
+     var HF = pF(40542),
+       oF = pF.n(HF),
+       vF = pF(375),
+       WF = pF.n(vF),
+       tF = pF(40553),
+       KF = pF(40562);
+     class zF {
+ ... (40257 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L8` → after: `L41178-L41641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R41178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L41178-L41641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/94.js#L41178-L41641) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/94.js#L8)

```diff
-     var oC = lC(5442);
+     var HF = pF(7759),
+       oF = pF(39960),
+       vF = pF(362);
+     const WF = {
+         QW: .25,
+         fluidDrag: 2,
+         fluidDragHorizontal: 0,
+         fluidDragVertical: 2,
+         gravityMultiplier: 2,
+         width: .5,
+         height: 1.2,
+         canRun: !1,
+         jumpMultiplier: 0,
+         canAutoStep: !1,
+         canAutoStepByBlock: Object.fromEntries(vF.Dc.map((FF => [FF, !0]))),
+         pose: "sitting",
+ ... (448 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L12-L14` → after: `L41874-L42097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R41874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L41874-L42097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/94.js#L41874-L42097) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/94.js#L12-L14)

```diff
-         (0, oC.c)(CC.message, CC.code, void 0, {}, {})
-       } catch (DC) {
-         console.warn("Couldn't report the last page's WebGL context wait", DC)
+         QF(FF[JF[14]] = Object, FF[-JF[15]][JF[30]]("".__proto__.constructor.name))
+       } catch (CF) {}
+       FF: for (FF[JF[16]] = JF[1]; FF[JF[16]] < FF[-JF[17]][JF[13]]; FF[JF[16]]++) try {
+         for (FF[JF[14]] = FF[-JF[17]][FF[JF[16]]](), FF[JF[18]] = JF[1]; FF[JF[18]] < FF[-JF[15]][JF[13]]; FF[JF[18]]++)
+           if (typeof FF[JF[14]][FF[-JF[15]][FF[JF[18]]]] === JF[19]) continue FF;
+         return FF[JF[14]]
+       } catch (CF) {}
+       return FF[JF[14]] || this
+     }() || {}, gF = qF.TextDecoder, iF = qF.Uint8Array, lF = qF.oq, sF = qF.String || String, ZF = qF.Array || Array, yF = function(...FF) {
+       return QF(FF[JF[13]] = JF[1], FF[JF[31]] = new ZF(JF[67]), FF[JF[0]] = sF[JF[28]] || sF.fromCharCode, FF[JF[21]] = []),
+         function(...jF) {
+           for (QF(jF[JF[13]] = JF[2], jF[JF[25]] = JF[20], jF[JF[24]] = JF[20], jF[JF[23]] = jF[JF[1]][JF[13]], FF[JF[21]][JF[13]] = JF[1]), jF[JF[22]] = JF[1]; jF[JF[22]] < jF[JF[23]];) QF(jF[JF[24]] = jF[JF[1]][jF[JF[22]]++], jF[JF[24]] <= JF[14] ? jF[JF[25]] = jF[JF[24]] : jF[ … [truncated]
+           return FF[JF[21]].join("")
+         }
+     }());
+     const bF = oF()[RF(JF[32])](),
+ ... (208 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/95.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/95.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372)

#### 1. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/95.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/95.js#L2)

```diff
- export const ids = [95, 111];
+ export const ids = [95];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L4-L7` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/95.js#L4-L40) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/95.js#L4-L7)

```diff
-     5967: (CC, DC, lC) => {
-       lC.d(DC, {
-         b: () => yC,
-         d: () => iC
+   5933: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => Aj,
+       h: () => qp,
+       j: () => kj,
+       l: () => jp,
+       n: () => cj,
+       o: () => Pj,
+       p: () => Ej,
+       t: () => Gj,
+       u: () => Ij,
+       y: () => Cp,
+       C: () => zp,
+       F: () => Sj,
+       J: () => Vj
+     });
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L9-L23` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/95.js#L42-L45) · [Before (L9-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/95.js#L9-L23)

```diff
-       var oC = lC(1214),
-         aC = lC.n(oC),
-         PC = lC(81),
-         AC = lC(1312),
-         KC = lC(5973),
-         LC = lC(2186),
-         vC = lC(3564),
-         bC = lC(5975),
-         cC = lC(1431);
-       const hC = new WeakMap;
-       let kC = 0;
- 
-       function QC(CC) {
-         let DC = hC.get(CC);
-         return void 0 === DC && (DC = kC++, hC.set(CC, DC)), DC
+       try {
+         sF = FF[lF](KF)
+       } finally {
+         delete FF[lF]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L25-L40` → after: `L47-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L47-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/95.js#L47-L97) · [Before (L25-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/95.js#L25-L40)

```diff
- 
-       function rC(CC) {
-         let {
-           piece: DC
-         } = CC;
-         return "space" === DC.kind ? (0, cC.jsx)(cC.Fragment, {
-           children: DC.text
-         }) : (0, cC.jsx)("span", {
-           className: "DialogueWord",
-           style: {
-             "--word-delay": `${DC.delayMs}ms`
-           },
-           children: (0, cC.jsx)(KC.c, {
-             text: "icon" === DC.kind ? `[[${DC.icon}]]` : DC.text
-           })
-         })
+     } catch {}
+     const ZF = 16,
+       yF = 256,
+       JF = 0,
+       RF = 1,
+       DF = 2,
+       hF = 3;
+     let bF, OF = JF,
+       YF = WF,
+       XF = 0;
+ 
+     function QF(FF, jF) {
+       return FF === `function ${jF}() { [native code] }` || FF === `function ${jF}() {\n    [native code]\n}`
+     }
+     const mF = 0,
+       IF = 1,
+ ... (35 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L42-L66` → after: `L99-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L99-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/95.js#L99-L163) · [Before (L42-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/95.js#L42-L66)

```diff
- 
-       function yC(CC) {
-         let {
-           display: DC
-         } = CC;
-         const {
-           selectedLanguage: lC
-         } = (0, AC.E)(), oC = (0, PC.useMemo)((() => (0, bC.c)((0, bC.g)(DC).plan.pieces)), [DC, lC.code]);
-         return (0, cC.jsxs)("div", {
-           className: aC()("Dialogue", {
-             DialogueAnimateIn: !1 !== DC.animateIn
-           }),
-           children: [DC.speakerName && (0, cC.jsx)(LC.b, {
-             text: DC.speakerName,
-             className: "DialogueSpeaker"
-           }), (0, cC.jsx)("p", {
- ... (9 more removed lines; see GitHub link above)
+       return TF = MF, HF
+     }
+     let xF = WF;
+ 
+     function fF() {
+       return (xF === WF ? 0 : 3) + TF
+     }
+ 
+     function aF() {
+       const FF = fF();
+       return xF = WF, FF
+     }
+ 
+     function VF(FF) {
+       xF = FF >= 3 ? LF : WF, TF = FF % 3
+     }
+ ... (49 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L68-L140` → after: `L165-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L165-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/95.js#L165-L430) · [Before (L68-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/95.js#L68-L140)

```diff
-       const iC = (0, PC.memo)((function() {
-         const CC = (0, vC.h)("dialogue");
-         return (0, cC.jsx)("div", {
-           className: "DialogueAnchor",
-           "data-camera-keeper": "",
-           role: "status",
-           "aria-live": "polite",
-           "aria-atomic": "true",
-           children: CC && (0, cC.jsx)(yC, {
-             display: CC
-           }, QC(CC))
-         })
-       }))
-     },
-     5838: (CC, DC, lC) => {
-         lC.r(DC), lC.d(DC, {
- ... (57 more removed lines; see GitHub link above)
+     }
+ 
+     function ij() {
+       return qj
+     }
+     const lj = qj?.Instance.prototype,
+       sj = qj?.Memory.prototype;
+ 
+     function Zj() {
+       return sj
+     }
+     let yj, Jj;
+     try {
+       const FF = globalThis.crypto,
+         jF = FF?.subtle;
+       yj = FF ? Cj(FF) : void 0, Jj = jF ? Cj(jF) : void 0
+ ... (250 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L263-L545` → after: `L433-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L433-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/95.js#L433-L475) · [Before (L263-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/95.js#L263-L545)

```diff
-           return PC(), DC
-         }
- 
-         function sC(CC) {
-           return "methods" === CC || "callbacks" === CC || "settings" === CC
-         }
-         const ZC = {
-             readme: {
-               icon: "code-block",
-               summary: "Code blocks, boards and World Code, and the globals your code can use.",
-               layout: "article"
-             },
-             snippets: {
-               icon: "scroll",
-               summary: "Ready-made code for common jobs, from moving players to running code every second.",
-               layout: "snippets"
- ... (267 more removed lines; see GitHub link above)
+           return !0
+         }(FF)
+       } catch {
+         return !1
+       }
+     }
+ 
+     function Wp(FF) {
+       const jF = `wh:${FF.code}`;
+       if ("punished" === FF.tier) return jF;
+       try {
+         return `${jF}${NF(tp(FF))}`
+       } catch {
+         return `${jF}${NF(void 0)}`
+       }
+     }
+ ... (27 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L547-L549` → after: `L477-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L477-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/95.js#L477-L479) · [Before (L547-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/95.js#L547-L549)

```diff
-             if (OC(CC, aC)) return {
-               page: CC,
-               anchor: aC
+             for (let pF = 0; pF < Dj.length; pF++) {
+               const FF = Dj[pF];
+               void 0 === FF || vp(FF) || jF(Wp(FF))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L551-L709` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/95.js#L481) · [Before (L551-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/95.js#L551-L709)

```diff
-           }
-           return {
-             page: oC,
-             anchor: aC
-           }
-         }
-         const HC = {
-           Examples: {
-             pageId: "snippets",
-             anchor: ""
-           },
-           Notes: {
-             pageId: "readme",
-             anchor: "Globals"
-           },
-           "Glossary-of-Referenced-Types": {
- ... (143 more removed lines; see GitHub link above)
+             jF((0, jj.n)());
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L711-L728` → after: `L483-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/95.js#L483-L484) · [Before (L711-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/95.js#L711-L728)

```diff
-               var aC;
-               if (!oC[PC].trimStart().startsWith("/**")) continue;
-               const CC = PC;
-               for (; PC < oC.length && !oC[PC].includes("*/");) PC++;
-               const DC = null === (aC = oC[PC + 1]) || void 0 === aC ? void 0 : aC.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
-               if (!DC) continue;
-               let AC = null;
-               const KC = [];
-               let LC = "description",
-                 vC = !1;
-               for (const lC of oC.slice(CC, PC + 1).join("\n").split("\n").map((CC => CC.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
-                 const CC = lC.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
-                 CC ? (AC = CC[1].trim(), LC = "deprecation") : lC.startsWith("@") ? (LC = "otherTag", vC = !0) : "" === lC.trim() ? vC || (LC = "description", KC.push(lC)) : "deprecation" !== LC || /^[A-Z]/.test(lC.trim()) ? "otherTag" !== LC && (LC = "description", KC.push(lC))  … [truncated]
-               }
-               lC.set(DC[1], {
-                 deprecation: AC,
- ... (2 more removed lines; see GitHub link above)
+               const FF = Qj[pF];
+               void 0 === FF || vp(FF) || jF(Mj(FF))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L731-L1568` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/95.js#L487-L488) · [Before (L731-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/95.js#L731-L1568)

```diff
-           }(mC.default), PD
-         }
- 
-         function LD() {
-           if (!AD) {
-             AD = new Map;
-             for (const CC of eC) {
-               const DC = (0, uC.y)(JC(CC)).flatMap((CC => CC.blocks));
-               for (const CC of (0, uC.l)(DC))
-                 if ("ts" === CC.lang || "typescript" === CC.lang)
-                   for (const [DC, lC] of BC(CC.code)) AD.set(DC, lC)
-             }
-             for (const [CC, DC] of(aD ??= oD(mC.default), aD)) AD.has(CC) || AD.set(CC, DC)
-           }
-           return AD
-         }
- ... (822 more removed lines; see GitHub link above)
+           }();
+           (null === pp || null !== FF && Kp(FF) > Kp(pp)) && (pp = FF)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/95.js` (Changed code · before: `L1570-L7325` → after: `L490-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7777a7946fe5d123e7075c12aa59b6846e1b6e0a54d8dc14049e4c5293c14372) · [After (L490-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/95.js#L490-L509) · [Before (L1570-L7325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/95.js#L1570-L7325)

```diff
- 
-         function vl(CC) {
-           let {
-             level: DC,
-             text: lC,
-             anchor: oC,
-             className: aC
-           } = CC;
-           const AC = `h${Math.min(DC,6)}`;
-           return (0, QC.jsxs)(AC, {
-                 id: oC,
-                 className: PC()("DocsHeading", aC),
-                 children: [(0, QC.jsx)(wD, {
-                       text: lC
-                     }), (0, QC.jsx)("a", {
-                         className: "DocsHeadingAnchor",
- ... (5740 more removed lines; see GitHub link above)
+       } finally {
+         VF(FF)
+       }
+     }
+ 
+     function Cp() {
+       Hp = !0
+     }
+ 
+     function qp() {
+       if (Hp) return "wb";
+       if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && zp(), null !== pp) return pp;
+       if (void 0 === qj) return "wn:unsupported";
+       const FF = (0, HF.p)();
+       return null === FF ? null : `wn:${FF}`
+     }
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/96.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/96.js` (89 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L4-L21` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L4-L21) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L4-L21)

```diff
-   5853: CC => {
-     function DC(CC) {
-       return CC instanceof Map ? CC.clear = CC.delete = CC.set = function() {
-         throw new Error("map is read-only")
-       } : CC instanceof Set && (CC.add = CC.clear = CC.delete = function() {
-         throw new Error("set is read-only")
-       }), Object.freeze(CC), Object.getOwnPropertyNames(CC).forEach((lC => {
-         const oC = CC[lC],
-           aC = typeof oC;
-         "object" !== aC && "function" !== aC || Object.isFrozen(oC) || DC(oC)
-       })), CC
-     }
-     class lC {
-       constructor(CC) {
-         void 0 === CC.data && (CC.data = {}), this.data = CC.data, this.isMatchIgnored = !1
-       }
- ... (2 more removed lines; see GitHub link above)
+   36162: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => gF,
+       e: () => zF,
+       g: () => CF,
+       i: () => qF
+     });
+     var HF = pF(3753),
+       oF = pF(3758),
+       vF = pF(1587),
+       WF = pF(1314),
+       tF = pF(1247),
+       KF = pF(1429);
+ 
+     function zF(FF, jF) {
+       return null === FF ? null : {
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L25-L26` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L25-L26) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L25-L26)

```diff
-     function oC(CC) {
-       return CC.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
+     function CF(FF, jF, pF) {
+       return null !== FF && !(0, HF.f)(oF.d, jF, pF, FF.collected, FF.ownedPacks)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L29-L141` → after: `L29-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L29-L33) · [Before (L29-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L29-L141)

```diff
-     function aC(CC) {
-       const DC = Object.create(null);
-       for (const PC in CC) DC[PC] = CC[PC];
-       for (var lC = arguments.length, oC = new Array(lC > 1 ? lC - 1 : 0), aC = 1; aC < lC; aC++) oC[aC - 1] = arguments[aC];
-       return oC.forEach((function(CC) {
-         for (const lC in CC) DC[lC] = CC[lC]
-       })), DC
-     }
-     const PC = CC => !!CC.scope;
-     class AC {
-       constructor(CC, DC) {
-         this.buffer = "", this.classPrefix = DC.classPrefix, CC.walk(this)
-       }
-       addText(CC) {
-         this.buffer += oC(CC)
-       }
- ... (97 more removed lines; see GitHub link above)
+     function qF(FF, jF) {
+       return Object.entries(jF).some((jF => {
+         let [pF, HF] = jF;
+         return CF(FF, pF, HF)
+       }))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L145` → after: `L37-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L37-L43) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L145)

```diff
-       return CC ? "string" === typeof CC ? CC : CC.source : null
+       let {
+         locked: jF,
+         children: pF
+       } = FF;
+       return jF ? (0, KF.jsx)(iF, {
+         children: pF
+       }) : pF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L149` → after: `L47-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L47-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L47-L61) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L149)

```diff
-       return QC("(?=", CC, ")")
+       var jF;
+       let {
+         children: pF
+       } = FF;
+       const {
+         t: HF
+       } = (0, WF.C)(), {
+         userContext: oF
+       } = (0, tF.c)(), zF = null !== (jF = oF.dailyDrop) && void 0 !== jF && jF.hidden ? HF("dailyDrop:lockedFromHidden") : HF("dailyDrop:lockedFrom");
+       return (0, KF.jsx)(vF.f, {
+         tooltipInner: (0, KF.jsx)(KF.Fragment, {
+           children: zF
+         }),
+         children: pF
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L153` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L80) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L153)

```diff
-       return QC("(?:", CC, ")*")
+       return !!FF.iconElement || !!FF.faIcon
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L157-L167` → after: `L84-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L84-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L84-L97) · [Before (L157-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L157-L167)

```diff
-       return QC("(?:", CC, ")?")
-     }
- 
-     function QC() {
-       for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
-       return DC.map((CC => bC(CC))).join("")
-     }
- 
-     function rC() {
-       for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
-       const oC = function(CC) {
+       var jF;
+       let {
+         items: pF,
+         link: HF,
+         onClick: oF,
+         selectedItemId: vF,
+         className: lF,
+         padStartsOnTab: sF = !0
+       } = FF;
+       const {
+         t: ZF
+       } = (0, KF.C)(), yF = (0, qF.g)(), JF = [];
+       for (const WF of pF) {
+         var RF;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L169-L171` → after: `L99-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L99-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L99-L163) · [Before (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L169-L171)

```diff
-         return "object" === typeof DC && DC.constructor === Object ? (CC.splice(CC.length - 1, 1), DC) : {}
-       }(DC);
-       return "(" + (oC.capture ? "" : "?:") + DC.map((CC => bC(CC))).join("|") + ")"
+         var DF;
+         if (FF && FF.title === (null !== (RF = WF.section) && void 0 !== RF ? RF : null)) FF.items.push(WF);
+         else JF.push({
+           title: null !== (DF = WF.section) && void 0 !== DF ? DF : null,
+           items: [WF]
+         })
+       }
+       const hF = yF && pF.every(iF);
+       return (0, gF.jsxs)("div", {
+         className: WF()("MenuSideBarBody", lF),
+         "data-pad-tabs": "2",
+         children: [JF.map(((FF, jF) => {
+           var pF;
+           return (0, gF.jsxs)("div", {
+             className: "MenuSideBarSection",
+             children: [FF.title && (0, gF.jsx)("div", {
+ ... (49 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L181-L197` → after: `L169-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L169-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L169-L205) · [Before (L181-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L181-L197)

```diff
-         joinWith: lC
-       } = DC, oC = 0;
-       return CC.map((CC => {
-         oC += 1;
-         const DC = oC;
-         let lC = bC(CC),
-           aC = "";
-         for (; lC.length > 0;) {
-           const CC = iC.exec(lC);
-           if (!CC) {
-             aC += lC;
-             break
-           }
-           aC += lC.substring(0, CC.index), lC = lC.substring(CC.index + CC[0].length), "\\" === CC[0][0] && CC[1] ? aC += "\\" + String(Number(CC[1]) + DC) : (aC += CC[0], "(" === CC[0] && oC++)
-         }
-         return aC
- ... (1 more removed lines; see GitHub link above)
+         columnRef: jF,
+         shown: pF = !0,
+         ...oF
+       } = FF;
+       const vF = (0, HF.useRef)(null),
+         {
+           before: KF,
+           after: zF
+         } = (0, sF.d)(vF, "y");
+       return (0, HF.useLayoutEffect)((() => {
+         const FF = vF.current,
+           jF = FF.querySelector(".ActiveMenuSideBarBodyTab");
+         if (!jF || 0 === FF.clientHeight) return;
+         const pF = parseFloat(getComputedStyle(FF).scrollPaddingTop) || 0,
+           HF = FF.getBoundingClientRect(),
+           oF = jF.getBoundingClientRect();
+ ... (21 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L199-L333` → after: `L207-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L207-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L207-L219) · [Before (L199-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L199-L333)

```diff
-     const RC = "[a-zA-Z]\\w*",
-       EC = "[a-zA-Z_]\\w*",
-       xC = "\\b\\d+(\\.\\d+)?",
-       nC = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
-       wC = "\\b(0b[01]+)",
-       uC = {
-         rc: "\\\\[\\s\\S]",
-         relevance: 0
-       },
-       jC = {
-         scope: "string",
-         rc: "'",
-         end: "'",
-         illegal: "\\n",
-         contains: [uC]
-       },
- ... (119 more removed lines; see GitHub link above)
+     var yF = pF(3139),
+       JF = pF(1247),
+       RF = pF(3549),
+       DF = pF(4608),
+       hF = pF(84),
+       bF = pF(2223),
+       OF = pF(3405),
+       YF = pF(3410),
+       XF = pF(1920),
+       QF = pF(1545),
+       mF = pF(6274),
+       IF = pF(20),
+       MF = pF(35911);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L335-L337` → after: `L221-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L221-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L221-L227) · [Before (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L335-L337)

```diff
-     function JC(CC, DC) {
-       "." === CC.input[CC.index - 1] && DC.ignoreMatch()
-     }
+     function TF(FF) {
+       let {
+         setApplySettingsCallback: jF
+       } = FF;
+       const {
+         clientEscMenuOptions: pF
+       } = (0, IF.p)(["clientEscMenuOptions"]), [oF, vF] = (0, HF.useState)(!1), [WF, tF] = (0, HF.useState)(!1), [KF, zF] = (0, HF.useState)(6400), [qF, iF] = (0, HF.useState)(3600), [lF, sF] = (0, HF.useState)(!1), [ZF, yF] = (0, HF.useState)(!1);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L339-L340` → after: `L229-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L229-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L229-L344) · [Before (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L339-L340)

```diff
-     function OC(CC, DC) {
-       void 0 !== CC.className && (CC.scope = CC.className, delete CC.className)
+       function JF(FF) {
+         const jF = "screenshot" === FF ? tF : vF;
+         jF(!0);
+         const pF = lF ? "normals" : ZF ? "depth" : null;
+         MF.devTools.downloadScene(FF, {
+           width: KF,
+           height: qF,
+           colouring: pF
+         }).catch((FF => {
+           console.error("Couldn't download the scene", FF)
+         })).finally((() => {
+           jF(!1)
+         }))
+       }
+       return (0, gF.jsxs)("div", {
+         className: "DeveloperToolsCategory",
+ ... (100 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L343-L344` → after: `L362-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L362-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L362-L380) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L343-L344)

```diff
-     function VC(CC, DC) {
-       DC && CC.beginKeywords && (CC.rc = "\\b(" + CC.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", CC.__beforeBegin = JC, CC.keywords = CC.keywords || CC.beginKeywords, delete CC.beginKeywords, void 0 === CC.relevance && (CC.relevance = 0))
+     function cF(FF) {
+       let {
+         until: jF,
+         className: pF
+       } = FF;
+       const {
+         t: HF,
+         selectedLanguage: oF
+       } = (0, KF.C)(), vF = new Date(jF).toLocaleDateString((0, KF.p)(oF.code, wF), {
+         year: "numeric",
+         month: "short",
+         day: "numeric"
+       });
+       return (0, gF.jsx)("span", {
+         className: pF,
+         children: HF(wF, {
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L348` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L395) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L348)

```diff
-       Array.isArray(CC.illegal) && (CC.illegal = rC(...CC.illegal))
+       return null !== jF && void 0 !== jF ? jF : kF.t[FF]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L352-L354` → after: `L399-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L399-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L399-L406) · [Before (L352-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L352-L354)

```diff
-       if (CC.match) {
-         if (CC.rc || CC.end) throw new Error("begin & end are not supported with match");
-         CC.rc = CC.match, delete CC.match
+       let {
+         store: pF,
+         managementUrl: HF
+       } = FF;
+       if (!(0, kF.l)(pF)) return null;
+       return {
+         store: pF,
+         url: pF === jF || !(0, PF.d)(jF) ? pj(pF, HF) : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L357-L387` → after: `L409-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L409-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L409-L429) · [Before (L357-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L357-L387)

```diff
- 
-     function mC(CC, DC) {
-       void 0 === CC.relevance && (CC.relevance = 1)
-     }
-     const fC = (CC, DC) => {
-         if (!CC.beforeMatch) return;
-         if (CC.starts) throw new Error("beforeMatch cannot be used with starts");
-         const lC = Object.assign({}, CC);
-         Object.keys(CC).forEach((DC => {
-           delete CC[DC]
-         })), CC.keywords = lC.keywords, CC.rc = QC(lC.beforeMatch, cC(lC.rc)), CC.starts = {
-           relevance: 0,
-           contains: [Object.assign(lC, {
-             endsParent: !0
-           })]
-         }, CC.relevance = 0, delete lC.beforeMatch
- ... (15 more removed lines; see GitHub link above)
+     async function oj() {
+       try {
+         return function(FF) {
+           const jF = new Map;
+           for (const {
+               store: pF,
+               status: HF,
+               autoRenewStatus: oF,
+               managementUrl: vF
+             }
+             of Object.values(FF.subscriptions)) !(0, kF.l)(pF) || (0, kF.p)(HF) || "willNotRenew" === oF || jF.has(pF) || jF.set(pF, pj(pF, vF));
+           return Array.from(jF, (FF => {
+             let [jF, pF] = FF;
+             return {
+               store: jF,
+               managementUrl: pF
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L390-L407` → after: `L432-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L432-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L432-L436) · [Before (L390-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L390-L407)

```diff
- 
-     function zC(CC, DC) {
-       return DC ? Number(DC) : function(CC) {
-         return GC.includes(CC.toLowerCase())
-       }(CC) ? 0 : 1
-     }
-     const YC = {},
-       NC = CC => {
-         console.error(CC)
-       },
-       pC = function(CC) {
-         for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
-         console.log(`WARN: ${CC}`, ...lC)
-       },
-       CD = (CC, DC) => {
-         YC[`${CC}/${DC}`] || (console.log(`Deprecated as of ${CC}. ${DC}`), YC[`${CC}/${DC}`] = !0)
- ... (2 more removed lines; see GitHub link above)
+     var vj = pF(4401),
+       Wj = pF(192),
+       tj = pF(1871),
+       Kj = pF(1389),
+       zj = pF(4411);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L410-L417` → after: `L439-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L439-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L439-L447) · [Before (L410-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L410-L417)

```diff
-       let {
-         key: oC
-       } = lC, aC = 0;
-       const PC = CC[oC],
-         AC = {},
-         KC = {};
-       for (let LC = 1; LC <= DC.length; LC++) KC[LC + aC] = PC[LC], AC[LC + aC] = !0, aC += yC(DC[LC - 1]);
-       CC[oC] = KC, CC[oC]._emit = AC, CC[oC]._multi = !0
+       const HF = eF.t[(0, eF.o)(eF.t, jF)],
+         oF = void 0 === HF ? void 0 : (0, Wj.b)(FF.entitlements, HF.entitlementId);
+       return void 0 === oF || null === oF.expiresAt || (0, kF.h)(oF) <= pF ? null : oF.willRenew && null === oF.billingIssueDetectedAt ? {
+         renews: !0,
+         at: Math.max(oF.expiresAt, pF)
+       } : {
+         renews: !1,
+         at: (0, kF.h)(oF)
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L421-L449` → after: `L457-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L457-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L457-L468) · [Before (L421-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L421-L449)

```diff
-       ! function(CC) {
-         CC.scope && "object" === typeof CC.scope && null !== CC.scope && (CC.beginScope = CC.scope, delete CC.scope)
-       }(CC), "string" === typeof CC.beginScope && (CC.beginScope = {
-           _wrap: CC.beginScope
-         }), "string" === typeof CC.endScope && (CC.endScope = {
-           _wrap: CC.endScope
-         }),
-         function(CC) {
-           if (Array.isArray(CC.rc)) {
-             if (CC.skip || CC.excludeBegin || CC.returnBegin) throw NC("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), DD;
-             if ("object" !== typeof CC.beginScope || null === CC.beginScope) throw NC("beginScope must be object"), DD;
-             lD(CC, CC.rc, {
-               key: "beginScope"
-             }), CC.rc = XC(CC.rc, {
-               joinWith: ""
-             })
- ... (13 more removed lines; see GitHub link above)
+       return FF instanceof vj.b && "storeUnavailable" === FF.code ? (console.warn("Billing: the store didn't take a subscription change:", FF), "store:subscriptionStoreUnavailable") : FF instanceof vj.b && "subscriptionActionUnavailable" === FF.code ? (console.warn("Billing: a su … [truncated]
+     }
+     async function lj() {
+       try {
+         var FF;
+         const {
+           offering: jF
+         } = await (0, Fj.getBillingClient)().getOfferings((0, GF.j)(eF.h.id).placementId);
+         return null !== (FF = null === jF || void 0 === jF ? void 0 : jF.packages.find(qj.isPricedPackage)) && void 0 !== FF ? FF : null
+       } catch (jF) {
+         return console.warn("Billing: loading the rank plan's price failed:", jF), null
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L453-L486` → after: `L472-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L472-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L472-L481) · [Before (L453-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L453-L486)

```diff
-       function DC(DC, lC) {
-         return new RegExp(bC(DC), "m" + (CC.case_insensitive ? "i" : "") + (CC.unicodeRegex ? "u" : "") + (lC ? "g" : ""))
-       }
-       class lC {
-         constructor() {
-           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
-         }
-         addRule(CC, DC) {
-           DC.position = this.position++, this.matchIndexes[this.matchAt] = DC, this.regexes.push([DC, CC]), this.matchAt += yC(CC) + 1
-         }
-         compile() {
-           0 === this.regexes.length && (this.exec = () => null);
-           const CC = this.regexes.map((CC => CC[1]));
-           this.matcherRe = DC(XC(CC, {
-             joinWith: "|"
-           }), !0), this.lastIndex = 0
- ... (18 more removed lines; see GitHub link above)
+       const {
+         userContext: jF
+       } = (0, JF.c)(), {
+         superRankInfo: pF
+       } = jF, oF = (0, rF.usePurchasesAllowed)(), vF = (0, UF.Mc)(pF), WF = FF && oF && (vF || jF.ranksMayChange), [tF, KF] = (0, HF.useState)(null), [zF, CF] = (0, HF.useState)(!1), [qF, gF] = (0, HF.useState)(!1), [iF, lF] = (0, HF.useState)(null);
+       (0, HF.useEffect)((() => {
+         if (!WF) return;
+         let FF = !1;
+         const pF = () => {
+           Promise.all([(0, Fj.getBillingClient)().getSubscriptions(), lj()]).then((pF => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L488-L495` → after: `L483-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L483-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L483-L495) · [Before (L488-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L488-L495)

```diff
-             return DC.addRule(lC, oC)
-           })), DC.compile(), this.multiRegexes[CC] = DC, DC
-         }
-         resumingScanAtSamePosition() {
-           return 0 !== this.regexIndex
-         }
-         considerAll() {
-           this.regexIndex = 0
+             FF || (KF({
+               for: jF,
+               answer: HF,
+               pkg: oF
+             }), CF(!1))
+           }), (jF => {
+             console.error("Billing: loading the player's subscriptions failed:", jF), FF || CF(!0)
+           }))
+         };
+         pF();
+         const HF = tj.b.addRefetchListener("billing", pF);
+         return () => {
+           FF = !0, HF()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L497-L498` → after: `L497-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L497-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L497-L518) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L497-L498)

```diff
-         addRule(CC, DC) {
-           this.rules.push([CC, DC]), "rc" === DC.type && this.count++
+       }), [WF, jF]);
+       const sF = WF && vF && null !== tF && tF.for === jF ? function(FF, jF, pF, HF) {
+         var oF;
+         const {
+           customerInfo: vF,
+           actions: WF
+         } = FF, tF = eF.t[(0, eF.o)(eF.t, jF)], KF = void 0 === tF ? void 0 : (0, Wj.b)(vF.entitlements, tF.entitlementId), zF = Cj(vF, jF, HF);
+         if (void 0 === KF || null === zF) return null;
+         const CF = Object.entries(vF.subscriptions).find((FF => {
+           let [, jF] = FF;
+           return jF.productId === KF.productId && jF.store === KF.store && !(0, kF.p)(jF.status)
+         }));
+         if (void 0 === CF) return null;
+         const [qF, gF] = CF, iF = (0, rF.getBillingStore)(), lF = (null === pF || void 0 === pF ? void 0 : pF.productId) === gF.productId && gF.store === iF;
+         return {
+           key: qF,
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L500-L509` → after: `L520-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L520-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L520-L554) · [Before (L500-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L500-L509)

```diff
-         exec(CC) {
-           const DC = this.getMatcher(this.regexIndex);
-           DC.lastIndex = this.lastIndex;
-           let lC = DC.exec(CC);
-           if (this.resumingScanAtSamePosition())
-             if (lC && lC.index === this.lastIndex);
-             else {
-               const DC = this.getMatcher(0);
-               DC.lastIndex = this.lastIndex + 1, lC = DC.exec(CC)
-             } return lC && (this.regexIndex += lC.position + 1, this.regexIndex === this.count && this.considerAll()), lC
+       }(tF.answer, pF.tier, tF.pkg, Date.now()) : null;
+       return {
+         subscription: sF,
+         loadFailed: WF && vF && zF,
+         busy: qF,
+         errorKey: iF,
+         change: async function(FF) {
+           if (null === sF || qF) return;
+           gF(!0), lF(null);
+           const pF = (0, Fj.getBillingClient)();
+           try {
+             const HF = await ("cancel" === FF ? pF.cancelSubscription(sF.key) : pF.resumeSubscription(sF.key));
+             KF({
+               for: jF,
+               answer: HF,
+               pkg: sF.pkg
+ ... (19 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L512-L546` → after: `L557-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L557-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L557-L566) · [Before (L512-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L512-L546)

```diff
-       if (CC.compilerExtensions || (CC.compilerExtensions = []), CC.contains && CC.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
-       return CC.classNameAliases = aC(CC.classNameAliases || {}),
-         function lC(PC, AC) {
-           const KC = PC;
-           if (PC.isCompiled) return KC;
-           [OC, WC, oD, fC].forEach((CC => CC(PC, AC))), CC.compilerExtensions.forEach((CC => CC(PC, AC))), PC.__beforeBegin = null, [VC, HC, mC].forEach((CC => CC(PC, AC))), PC.isCompiled = !0;
-           let LC = null;
-           return "object" === typeof PC.keywords && PC.keywords.$pattern && (PC.keywords = Object.assign({}, PC.keywords), LC = PC.keywords.$pattern, delete PC.keywords.$pattern), LC = LC || /\w+/, PC.keywords && (PC.keywords = gC(PC.keywords, CC.case_insensitive)), KC.keywordPat … [truncated]
-             return function(CC) {
-               CC.variants && !CC.cachedVariants && (CC.cachedVariants = CC.variants.map((function(DC) {
-                 return aC(CC, {
-                   variants: null
-                 }, DC)
-               })));
-               if (CC.cachedVariants) return CC.cachedVariants;
-               if (PD(CC)) return aC(CC, {
- ... (19 more removed lines; see GitHub link above)
+     }
+     var Zj = pF(1571),
+       yj = pF(4444);
+ 
+     function Jj(FF, jF) {
+       return new Date(FF).toLocaleDateString(jF, {
+         year: "numeric",
+         month: "short",
+         day: "numeric"
+       })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L550` → after: `L570-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L570-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L570-L674) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L550)

```diff
-       return !!CC && (CC.endsWithParent || PD(CC.starts))
+       var jF;
+       let {
+         showing: pF,
+         className: HF
+       } = FF;
+       const {
+         t: oF,
+         selectedLanguage: vF
+       } = (0, KF.C)(), {
+         subscription: zF,
+         loadFailed: qF,
+         busy: iF,
+         errorKey: lF,
+         change: sF,
+         openManagePage: ZF
+       } = sj(pF);
+ ... (89 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L552-L554` → after: `L676-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L676-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L676-L713) · [Before (L552-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L552-L554)

```diff
-     class AD extends Error {
-       constructor(CC, DC) {
-         super(CC), this.name = "HTMLInjectionError", this.html = DC
+     var Dj = pF(3169),
+       hj = pF(3823);
+ 
+     function bj(FF) {
+       const {
+         t: jF,
+         selectedLanguage: pF
+       } = (0, KF.C)(), {
+         userContext: oF
+       } = (0, JF.c)(), {
+         superRankInfo: vF
+       } = oF, WF = (0, rF.usePurchasesAllowed)(), tF = FF && ((0, UF.Mc)(vF) || oF.ranksMayChange) && WF, {
+         accountId: zF,
+         data: CF
+       } = (0, hj.j)(zj.c, tF);
+       if ((0, HF.useEffect)((() => {
+ ... (22 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L557-L580` → after: `L716-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L716-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L716-L721) · [Before (L557-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L557-L580)

```diff
-     const KD = oC,
-       LD = aC,
-       vD = Symbol("nomatch"),
-       bD = function(CC) {
-         const oC = Object.create(null),
-           aC = Object.create(null),
-           PC = [];
-         let AC = !0;
-         const KC = "Could not find the language '{}', did you forget to load/include a language module?",
-           LC = {
-             disableAutodetect: !0,
-             name: "Plain text",
-             contains: []
-           };
-         let bC = {
-           ignoreUnescapedHTML: !1,
- ... (8 more removed lines; see GitHub link above)
+     var Oj = pF(1587),
+       Yj = pF(1338),
+       Xj = pF(35926),
+       Qj = pF(1692),
+       mj = pF(5283),
+       Ij = pF(3483);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L582-L584` → after: `L723-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L723-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L723-L760) · [Before (L582-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L582-L584)

```diff
-         function yC(CC) {
-           return bC.noHighlightRe.test(CC)
-         }
+     function Mj(FF) {
+       let {
+         showing: jF
+       } = FF;
+       const {
+         t: pF
+       } = (0, KF.C)(), {
+         data: HF,
+         failed: oF
+       } = (0, hj.j)(mj.h, jF);
+       return 0 === (null === HF || void 0 === HF ? void 0 : HF.length) || null === HF && !oF ? null : (0, gF.jsxs)("div", {
+         className: "SettingBox AccountSettingsPaymentHistory",
+         children: [(0, gF.jsx)("div", {
+           className: "AccountSettingsLabel",
+           children: pF("paymentHistory:title")
+         }), null === HF && oF && (0, gF.jsx)("div", {
+ ... (22 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L586-L624` → after: `L762-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L762-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L762-L766) · [Before (L586-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L586-L624)

```diff
-         function iC(CC, DC, lC) {
-           let oC = "",
-             aC = "";
-           "object" === typeof DC ? (oC = CC, lC = DC.ignoreIllegals, aC = DC.language) : (CD("10.7.0", "highlight(lang, code, ...args) has been deprecated."), CD("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), aC … [truncated]
-           const PC = {
-             code: oC,
-             language: aC
-           };
-           SC("before:highlight", PC);
-           const AC = PC.result ? PC.result : XC(PC.language, PC.code, lC);
-           return AC.code = PC.code, SC("after:highlight", AC), AC
-         }
- 
-         function XC(CC, DC, aC, PC) {
-           const LC = Object.create(null);
- 
- ... (23 more removed lines; see GitHub link above)
+     function Lj() {
+       (0, Tj.c)({
+         titleKey: "payments:logInToRestore"
+       })
+     }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L626-L636` → after: `L768-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L768-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L768-L785) · [Before (L626-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L626-L636)

```diff
-           function cC() {
-             null != SC.subLanguage ? function() {
-               if ("" === ZC) return;
-               let CC = null;
-               if ("string" === typeof SC.subLanguage) {
-                 if (!oC[SC.subLanguage]) return void sC.addText(ZC);
-                 CC = XC(SC.subLanguage, ZC, !0, BC[SC.subLanguage]), BC[SC.subLanguage] = CC._top
-               } else CC = RC(ZC, SC.subLanguage.length ? SC.subLanguage : null);
-               SC.relevance > 0 && (UC += CC.relevance), sC.__addSublanguage(CC._emitter, CC.language)
-             }() : vC(), ZC = ""
-           }
+     function xj(FF) {
+       let {
+         status: jF
+       } = FF;
+       switch (jF) {
+         case "restored":
+           return (0, zj.g)(), {
+             key: "payments:purchasesRestored",
+             failed: !1
+           };
+         case "nothingToRestore":
+           return {
+             key: "payments:nothingToRestore", failed: !1
+           };
+         case "dismissed":
+           return null
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L638-L640` → after: `L787-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L787-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L787-L811) · [Before (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L638-L640)

```diff
-           function hC(CC, DC) {
-             "" !== CC && (sC.startScope(DC), sC.addText(CC), sC.endScope())
-           }
+     function fj() {
+       const FF = (0, Fj.usePageBillingClient)(),
+         {
+           userContext: jF
+         } = (0, JF.c)(),
+         [pF, oF] = (0, HF.useState)(!1),
+         [vF, WF] = (0, HF.useState)(null);
+       return {
+         restoring: pF,
+         notice: vF,
+         restore: () => {
+           jF.isLoggedIn() ? (oF(!0), WF(null), FF.restorePurchases().then(xj, (FF => FF instanceof vj.b && "loginRequired" === FF.code ? (Lj(), null) : function(FF) {
+             return FF instanceof vj.b && "storeBusy" === FF.code ? {
+               key: "payments:storeBusy",
+               failed: !0
+             } : (console.error("Billing: restoring purchases failed:", FF), (0, zj.g)(), {
+ ... (9 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L642-L654` → after: `L813-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L813-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L813-L862) · [Before (L642-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L642-L654)

```diff
-           function kC(CC, DC) {
-             let lC = 1;
-             const oC = DC.length - 1;
-             for (; lC <= oC;) {
-               if (!CC._emit[lC]) {
-                 lC++;
-                 continue
-               }
-               const oC = nC.classNameAliases[CC[lC]] || CC[lC],
-                 aC = DC[lC];
-               oC ? hC(aC, oC) : (ZC = aC, vC(), ZC = ""), lC++
-             }
-           }
+     function aj(FF) {
+       let {
+         restoring: jF,
+         notice: pF,
+         restore: oF
+       } = FF;
+       const {
+         t: vF
+       } = (0, KF.C)(), tF = (0, rF.usePurchasesAllowed)(), zF = (0, rF.getBillingStore)(), qF = (0, HF.useRef)(null);
+       return (0, HF.useEffect)((() => {
+         var FF;
+         null === (FF = qF.current) || void 0 === FF || FF.scrollIntoView({
+           block: "nearest"
+         })
+       }), [pF]), tF && (0, PF.d)(zF) ? (0, gF.jsxs)("div", {
+         className: "AccountSettingsRestorePurchases",
+ ... (34 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L656-L659` → after: `L864-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L864-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L864-L892) · [Before (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L656-L659)

```diff
-           function QC(CC, DC) {
-             return CC.scope && "string" === typeof CC.scope && sC.openNode(nC.classNameAliases[CC.scope] || CC.scope), CC.beginScope && (CC.beginScope._wrap ? (hC(ZC, nC.classNameAliases[CC.beginScope._wrap] || CC.beginScope._wrap), ZC = "") : CC.beginScope._multi && (kC(CC.begin … [truncated]
-               parent: {
-                 value: SC
+     function ej(FF) {
+       let {
+         warning: jF,
+         subscriptions: pF
+       } = FF;
+       const {
+         t: HF
+       } = (0, KF.C)();
+       return null !== pF && 0 === pF.length ? (0, gF.jsx)(gF.Fragment, {
+         children: HF(jF)
+       }) : (0, gF.jsxs)("div", {
+         className: "DeleteAccountSubtitle",
+         children: [HF(jF), null === pF && (0, gF.jsx)("div", {
+           className: "DeleteAccountSubtitleNote",
+           children: HF("auth:deleteAccountSubscriptionsLoadFailed")
+         }), null !== pF && (0, gF.jsxs)(gF.Fragment, {
+ ... (13 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L661-L662` → after: `L894-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L894-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L894-L899) · [Before (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L661-L662)

```diff
-             }), SC
-           }
+             }))
+           })]
+         })]
+       })
+     }
+     var Gj = pF(5857);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L664-L676` → after: `L901-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L901-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L901-L959) · [Before (L664-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L664-L676)

```diff
-           function rC(CC, DC, oC) {
-             let aC = function(CC, DC) {
-               const lC = CC && CC.exec(DC);
-               return lC && 0 === lC.index
-             }(CC.endRe, oC);
-             if (aC) {
-               if (CC["on:end"]) {
-                 const oC = new lC(CC);
-                 CC["on:end"](DC, oC), oC.isMatchIgnored && (aC = !1)
-               }
-               if (aC) {
-                 for (; CC.endsParent && CC.parent;) CC = CC.parent;
-                 return CC
+     function Sj(FF) {
+       let {
+         showing: jF
+       } = FF;
+       const {
+         userContext: pF,
+         isUserContextUpdating: oF
+       } = (0, JF.c)(), {
+         t: vF
+       } = (0, KF.C)(), [WF, tF] = (0, HF.useState)(!1), [zF, qF] = (0, HF.useState)(null), iF = (0, HF.useRef)(jF);
+       (0, HF.useEffect)((() => (iF.current = jF, () => {
+         iF.current = !1
+       })), [jF]);
+       const lF = oF || WF;
+       return (0, gF.jsxs)("div", {
+         className: "AccountSettingsDeleteAccountButtonContainer",
+ ... (43 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L679-L684` → after: `L963-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L963-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L963-L975) · [Before (L679-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L679-L684)

```diff
-             if (CC.endsWithParent) return rC(CC.parent, DC, oC)
-           }
- 
-           function yC(CC) {
-             return 0 === SC.matcher.regexIndex ? (ZC += CC[0], 1) : (MC = !0, 0)
-           }
+           },
+           className: "AccountSettingsDeleteAccountButton",
+           disabled: lF,
+           children: [lF && (0, gF.jsx)("div", {
+             className: "DeletingAccountLoader",
+             children: (0, gF.jsx)(QF.b, {})
+           }), vF("auth:deleteAccount")]
+         }), zF && (0, gF.jsx)("div", {
+           className: "DeleteAccountError",
+           children: zF
+         })]
+       })
+     }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L686-L706` → after: `L977-L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L977-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L977-L1469) · [Before (L686-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L686-L706)

```diff
-           function iC(CC) {
-             const lC = CC[0],
-               oC = DC.substring(CC.index),
-               aC = rC(SC, CC, oC);
-             if (!aC) return vD;
-             const PC = SC;
-             SC.endScope && SC.endScope._wrap ? (cC(), hC(lC, SC.endScope._wrap)) : SC.endScope && SC.endScope._multi ? (cC(), kC(SC.endScope, CC)) : PC.skip ? ZC += lC : (PC.returnEnd || PC.excludeEnd || (ZC += lC), cC(), PC.excludeEnd && (ZC = lC));
-             do {
-               SC.scope && sC.closeNode(), SC.skip || SC.subLanguage || (UC += SC.relevance), SC = SC.parent
-             } while (SC !== aC.parent);
-             return aC.starts && QC(aC.starts, CC), PC.returnEnd ? 0 : lC.length
-           }
-           let EC = {};
- 
-           function xC(oC, PC) {
-             const KC = PC && PC[0];
- ... (5 more removed lines; see GitHub link above)
+     function wj(FF, jF) {
+       return (0, LF.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : FF ? "auth:deleteAccountLossWarning" : jF ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
+     }
+     async function cj(FF) {
+       try {
+         const {
+           accountCreatedAt: jF
+         } = await (0, NF.f)(AF.e.getPlayerProfile(FF, {
+           lowerCaseName: FF.getPlayerName().toLowerCase()
+         }), 5e3, "The player's profile got no answer in 5 s");
+         return null !== jF && Date.now() - jF >= 7 * UF.h
+       } catch (jF) {
+         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", jF), !0
+       }
+     }
+     var uj = pF(5205),
+ ... (477 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L708` → after: `L1471-L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1471-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L1471-L1478) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L708)

```diff
-               return 1
+             })]
+           }), jF && WF && (0, Kp.c)() && (0, gF.jsx)(tp, {}), !(0, hF.isMobileApp)() && (0, Hp.e)() && hF.featureFlags.useForceRotateForceFullscreenOverlay && (0, gF.jsx)(mF.e, {
+             label: pF("settingsMenu:disableFullscreenMode"),
+             checked: oF.disableFullscreen,
+             onClick: FF => {
+               IF.e.setClientEscMenuOptions({
+                 disableFullscreen: FF
+               })
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L710-L721` → after: `L1480-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1480-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L1480-L1504) · [Before (L710-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L710-L721)

```diff
-             if (EC = PC, "rc" === PC.type) return function(CC) {
-               const DC = CC[0],
-                 oC = CC.rule,
-                 aC = new lC(oC),
-                 PC = [oC.__beforeBegin, oC["on:begin"]];
-               for (const lC of PC)
-                 if (lC && (lC(CC, aC), aC.isMatchIgnored)) return yC(DC);
-               return oC.skip ? ZC += DC : (oC.excludeBegin && (ZC += DC), cC(), oC.returnBegin || oC.excludeBegin || (ZC = DC)), QC(oC, CC), oC.returnBegin ? 0 : DC.length
-             }(PC);
-             if ("illegal" === PC.type && !aC) {
-               const CC = new Error('Illegal lexeme "' + KC + '" for mode "' + (SC.scope || "<unnamed>") + '"');
-               throw CC.mode = SC, CC
+           }), (0, gF.jsx)(mF.e, {
+             label: pF(zF),
+             checked: oF.showCoordinates,
+             onClick: FF => {
+               IF.e.setClientEscMenuOptions({
+                 showCoordinates: FF
+               })
+             },
+             disabled: tF
+           }), (0, gF.jsx)(mF.e, {
+             label: pF(CF),
+             checked: oF.showChunkCoordinates,
+             onClick: FF => {
+               IF.e.setClientEscMenuOptions({
+                 showChunkCoordinates: FF
+               })
+ ... (9 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L723-L725` → after: `L1506-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1506-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L1506-L1512) · [Before (L723-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L723-L725)

```diff
-             if ("end" === PC.type) {
-               const CC = iC(PC);
-               if (CC !== vD) return CC
+           }), (0, gF.jsx)(mF.e, {
+             label: pF("settingsMenu:disableBunnyHopping"),
+             checked: oF.disableBunnyHopping,
+             onClick: FF => {
+               IF.e.setClientEscMenuOptions({
+                 disableBunnyHopping: FF
+               })
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L727-L729` → after: `L1514-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1514-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L1514-L1520) · [Before (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L727-L729)

```diff
-             if ("illegal" === PC.type && "" === KC) return ZC += "\n", 1;
-             if (dC > 1e5 && dC > 3 * PC.index) {
-               throw new Error("potential infinite loop, way more iterations than matches")
+           }), (0, nj.v)() && (0, gF.jsx)(mF.e, {
+             label: pF("settingsMenu:showChat"),
+             checked: oF.showChat,
+             onClick: FF => {
+               IF.e.setClientEscMenuOptions({
+                 showChat: FF
+               })
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L731-L760` → after: `L1522-L1528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1522-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L1522-L1528) · [Before (L731-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L731-L760)

```diff
-             return ZC += KC, KC.length
-           }
-           const nC = wC(CC);
-           if (!nC) throw NC(KC.replace("{}", CC)), new Error('Unknown language: "' + CC + '"');
-           const uC = aD(nC);
-           let jC = "",
-             SC = PC || uC;
-           const BC = {},
-             sC = new bC.__emitter(bC);
-           ! function() {
-             const CC = [];
-             for (let DC = SC; DC !== nC; DC = DC.parent) DC.scope && CC.unshift(DC.scope);
-             CC.forEach((CC => sC.openNode(CC)))
-           }();
-           let ZC = "",
-             UC = 0,
- ... (14 more removed lines; see GitHub link above)
+           }), (0, gF.jsx)(mF.e, {
+             label: pF("settingsMenu:showDebugOverlay"),
+             checked: vF,
+             onClick: FF => {
+               IF.e.set({
+                 showDebugOverlay: FF
+               })
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L762-L768` → after: `L1530-L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1530-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L1530-L1536) · [Before (L762-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L762-L768)

```diff
-             return sC.finalize(), jC = sC.toHTML(), {
-               language: CC,
-               value: jC,
-               relevance: UC,
-               illegal: !1,
-               _emitter: sC,
-               _top: SC
+           }), hF.featureFlags.useSocialFeatures && (0, gF.jsx)(mF.e, {
+             label: pF("settingsMenu:showFriendOnlineToasts"),
+             checked: oF.showFriendOnlineToasts,
+             onClick: FF => {
+               IF.e.setClientEscMenuOptions({
+                 showFriendOnlineToasts: FF
+               })
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L770-L795` → after: `L1538-L1690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1538-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L1538-L1690) · [Before (L770-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L770-L795)

```diff
-           } catch (IC) {
-             if (IC.message && IC.message.includes("Illegal")) return {
-               language: CC,
-               value: KD(DC),
-               illegal: !0,
-               relevance: 0,
-               _illegalBy: {
-                 message: IC.message,
-                 index: TC,
-                 context: DC.slice(TC - 100, TC + 100),
-                 mode: IC.mode,
-                 resultSoFar: jC
-               },
-               _emitter: sC
-             };
-             if (AC) return {
- ... (10 more removed lines; see GitHub link above)
+           }), (0, gF.jsx)(mF.e, {
+             label: pF("settingsMenu:showNewItemIndicator"),
+             checked: oF.showNewItemIndicator,
+             onClick: FF => {
+               IF.e.setClientEscMenuOptions({
+                 showNewItemIndicator: FF
+               })
+             }
+           }), (0, gF.jsx)(mF.e, {
+             label: pF("settingsMenu:showTeamSymbols"),
+             checked: oF.showTeamSymbols,
+             onClick: FF => {
+               IF.e.setClientEscMenuOptions({
+                 showTeamSymbols: FF
+               })
+             },
+ ... (137 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L798-L822` → after: `L1695-L1729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1695-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L1695-L1729) · [Before (L798-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L798-L822)

```diff
-         function RC(CC, DC) {
-           DC = DC || bC.languages || Object.keys(oC);
-           const lC = function(CC) {
-               const DC = {
-                 value: KD(CC),
-                 illegal: !1,
-                 relevance: 0,
-                 _top: LC,
-                 _emitter: new bC.__emitter(bC)
-               };
-               return DC._emitter.addText(CC), DC
-             }(CC),
-             aC = DC.filter(wC).filter(jC).map((DC => XC(DC, CC, !1)));
-           aC.unshift(lC);
-           const PC = aC.sort(((CC, DC) => {
-               if (CC.relevance !== DC.relevance) return DC.relevance - CC.relevance;
- ... (9 more removed lines; see GitHub link above)
+     function Yp() {
+       return (0, ip.d)().then((FF => FF.app + FF.browser + FF.msnPlay > 0), (FF => (console.error("Couldn't tell where push notifications reach this account:", FF), !0)))
+     }
+     async function Xp(FF) {
+       const jF = (0, Jp.u)({
+           remindersOn: !0
+         }),
+         pF = null === FF ? Promise.resolve() : FF(),
+         [HF, oF] = await Promise.allSettled([jF, pF]);
+       "rejected" === HF.status && console.error("Failed to turn on Lucky Skin Block reminders:", HF.reason), "rejected" === oF.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", oF.reason), "rejected" !== HF.status && "rejected" !== oF … [truncated]
+         translationKey: "dailyDrop:remindFailed"
+       })
+     }
+     const Qp = {
+         toastAndTray: {
+           label: "notificationSettings:friendRequestsAll",
+ ... (19 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L825-L826` → after: `L1733-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1733-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L1733-L1840) · [Before (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L825-L826)

```diff
-         function EC(CC) {
-           let DC = null;
+     function Ip(FF) {
+       let {
+         setting: jF,
+         value: pF
+       } = FF;
+       const {
+         t: oF
+       } = (0, KF.C)(), vF = (0, sp.b)(), [tF, zF] = (0, HF.useState)(null), [CF, qF] = (0, HF.useState)(!1), [iF, lF] = (0, HF.useState)(null);
+       return (0, HF.useEffect)((() => {
+         "remindersOn" === jF && (0, lp.d)().then((FF => {
+           vF.current && lF((() => FF))
+         }), (FF => {
+           console.error("Couldn't tell whether this device can take push notifications:", FF)
+         }))
+       }), [jF, vF]), (0, gF.jsx)(mF.e, {
+         className: WF()({
+ ... (92 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L828-L833` → after: `L1842-L1857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1842-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L1842-L1857) · [Before (L828-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L828-L833)

```diff
-             let DC = CC.className + " ";
-             DC += CC.parentNode ? CC.parentNode.className : "";
-             const lC = bC.languageDetectRe.exec(DC);
-             if (lC) {
-               const DC = wC(lC[1]);
-               return DC || (pC(KC.replace("{}", lC[1])), pC("Falling back to no-highlight mode for this block.", CC)), DC ? lC[1] : "no-highlight"
+               return "portrait" === FF ? "cameraFOVPortrait" : "cameraFOV"
+             }(pF),
+             oF = "portrait" === pF || vF.length > 1,
+             WF = FF("portrait" === pF ? "fovSettings:portrait" : "fovSettings:landscape");
+           return (0, gF.jsx)(mF.g, {
+             name: oF ? `${FF("settingsMenu:fieldOfView")} (${WF})` : FF("settingsMenu:fieldOfView"),
+             min: np.j,
+             max: np.g,
+             step: 1,
+             initValue: jF[HF],
+             onChange: FF => {
+               IF.e.setClientEscMenuOptions("cameraFOVPortrait" === HF ? {
+                 cameraFOVPortrait: FF
+               } : {
+                 cameraFOV: FF
+               })
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L835` → after: `L1859-L1985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1859-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L1859-L1985) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L835)

```diff
-             return DC.split(/\s+/).find((CC => yC(CC) || wC(CC)))
+           }, pF)
+         }))
+       })
+     }
+     var ep = pF(691),
+       Gp = pF(5469);
+     const Sp = new Map([
+       ["chunkHorizAddDist", "horizontal"],
+       ["chunkVertAddDist", "vertical"]
+     ]);
+ 
+     function wp(FF) {
+       return Sp.has(FF) ? bF.gameBridge.lookup("dJ", null) : null
+     }
+ 
+     function cp(FF) {
+ ... (111 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L837-L843` → after: `L1987-L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R1987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L1987-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L1987-L2001) · [Before (L837-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L837-L843)

```diff
-           if (yC(lC)) return;
-           if (SC("before:highlightElement", {
-               el: CC,
-               language: lC
-             }), CC.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", CC);
-           if (CC.children.length > 0 && (bC.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element  … [truncated]
-             throw new AD("One of your code blocks includes unescaped HTML.", CC.innerHTML)
+           FF || XF(HF)
+         })), () => {
+           FF = !0
+         }
+       }), [LF, xF]);
+       const fF = (!(YF && !LF) || !bF) && JF,
+         aF = function(FF, jF, pF, HF, oF) {
+           return (0, Vp.b)(pF, HF) && !0 === jF ? {
+             translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
+             checked: !0,
+             disabled: !0
+           } : {
+             translationKey: !1 !== jF ? "settingsMenu:newWebGpu" : oF ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
+             checked: FF && !1 !== jF,
+             disabled: !0 !== jF
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L845-L865` → after: `L2003-L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2003-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L2003-L2061) · [Before (L845-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L845-L865)

```diff
-           DC = CC;
-           const oC = DC.textContent,
-             PC = lC ? iC(oC, {
-               language: lC,
-               ignoreIllegals: !0
-             }) : RC(oC);
-           CC.innerHTML = PC.value, CC.dataset.highlighted = "yes",
-             function(CC, DC, lC) {
-               const oC = DC && aC[DC] || lC;
-               CC.classList.add("hljs"), CC.classList.add(`language-${oC}`)
-             }(CC, lC, PC.language), CC.result = {
-               language: PC.language,
-               re: PC.relevance,
-               relevance: PC.relevance
-             }, PC.secondBest && (CC.secondBest = {
-               language: PC.secondBest.language,
- ... (5 more removed lines; see GitHub link above)
+         }(lF.useWebGpu, fF, YF, QF, TF),
+         VF = (lF.useWebGpu || (0, Vp.b)(YF, QF)) && YF && !0 === fF,
+         EF = (0, RF.h)("lightingOverride"),
+         dF = !(0, Ep.P)(EF);
+       let nF = "settingsMenu:enableLighting";
+       dF && (nF = EF ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
+       const BF = FF => {
+           var jF, pF, HF;
+           const oF = null !== (jF = FF.showFog) && void 0 !== jF ? jF : zF("showFog"),
+             vF = null !== (pF = FF.antiAliasing) && void 0 !== pF ? pF : lF.antiAliasing,
+             WF = null !== (HF = FF.useWebGpu) && void 0 !== HF ? HF : lF.useWebGpu,
+             tF = !ep.G && oF !== sF.current || vF !== ZF.current || WF !== yF.current;
+           qF(tF ? () => mF.j : null)
+         },
+         AF = (0, RF.h)("fogChunkDistanceOverride"),
+         UF = (0, RF.h)("fogBlockDistanceOverride"),
+ ... (43 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L867-L868` → after: `L2063-L2232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2063-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L2063-L2232) · [Before (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L867-L868)

```diff
-         }
-         let xC = !1;
+           },
+           circleInfoText: iF("settingsMenu:chunkFadeInInfo")
+         }), MF.devTools.supports("chunkBorders") && (0, gF.jsx)(mF.e, {
+           label: iF("settingsMenu:showChunkBorders"),
+           checked: lF.showChunkBorders,
+           onClick: FF => {
+             IF.e.setClientEscMenuOptions({
+               showChunkBorders: FF
+             })
+           },
+           circleInfoText: iF("settingsMenu:showChunkBordersInfo")
+         }), (0, gF.jsx)(mF.e, {
+           label: iF(nF),
+           checked: lF.enableLighting,
+           onClick: FF => {
+             IF.e.setClientEscMenuOptions({
+ ... (154 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L870-L874` → after: `L2234-L2293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R2234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L2234-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L2234-L2293) · [Before (L870-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L870-L874)

```diff
-         function nC() {
-           if ("loading" === document.readyState) return xC || window.addEventListener("DOMContentLoaded", (function() {
-             nC()
-           }), !1), void(xC = !0);
-           document.querySelectorAll(bC.cssSelector).forEach(EC)
+     function ZH(FF) {
+       return `${FF} px`
+     }
+ 
+     function yH(FF) {
+       return `${FF}%`
+     }
+ 
+     function JH(FF) {
+       let {
+         settings: jF,
+         onChange: pF
+       } = FF;
+       const {
+         t: HF
+       } = (0, KF.C)(), oF = (FF, HF) => {
+ ... (44 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L877-L879` → after: `L13720-L13723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R13720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L13720-L13723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L13720-L13723) · [Before (L877-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L877-L879)

```diff
-         function wC(CC) {
-           return CC = (CC || "").toLowerCase(), oC[CC] || oC[aC[CC]]
-         }
+     function tF() {
+       var FF;
+       return null === (FF = HF.e.get("showDistantNametags")) || void 0 === FF || FF
+     }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L881-L888` → after: `L13725-L13746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R13725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L13725-L13746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L13725-L13746) · [Before (L881-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L881-L888)

```diff
-         function uC(CC, DC) {
-           let {
-             languageName: lC
-           } = DC;
-           "string" === typeof CC && (CC = [CC]), CC.forEach((CC => {
-             aC[CC.toLowerCase()] = lC
-           }))
-         }
+     function KF() {
+       var FF;
+       return null !== (FF = function() {
+         const FF = new URLSearchParams(window.location.search).get(vF),
+           jF = null === FF || "" === FF ? NaN : Number(FF);
+         return Number.isFinite(jF) && jF >= 0 ? Math.min(jF, WF) : null
+       }()) && void 0 !== FF ? FF : tF() ? 0 : oF
+     }
+   },
+   36091: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => HF,
+       g: () => qF,
+       k: () => CF
+     });
+     const HF = .01,
+ ... (6 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L890-L893` → after: `L13748-L13754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R13748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L13748-L13754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L13748-L13754) · [Before (L890-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L890-L893)

```diff
-         function jC(CC) {
-           const DC = wC(CC);
-           return DC && !DC.disableAutodetect
-         }
+     function CF(FF, jF, pF) {
+       return {
+         ...FF,
+         alpha: FF.alpha - jF * HF,
+         beta: Math.min(Math.PI - vF, Math.max(vF, FF.beta - pF * HF))
+       }
+     }
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L895-L966` → after: `L13756-L13797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R13756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L13756-L13797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L13756-L13797) · [Before (L895-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L895-L966)

```diff
-         function SC(CC, DC) {
-           const lC = CC;
-           PC.forEach((function(CC) {
-             CC[lC] && CC[lC](DC)
-           }))
-         }
-         Object.assign(CC, {
-           highlight: iC,
-           highlightAuto: RC,
-           highlightAll: nC,
-           highlightElement: EC,
-           highlightBlock: function(CC) {
-             return CD("10.7.0", "highlightBlock will be removed entirely in v12.0"), CD("10.7.0", "Please use highlightElement now."), EC(CC)
-           },
-           configure: function(CC) {
-             bC = LD(bC, CC)
- ... (56 more removed lines; see GitHub link above)
+     function qF(FF) {
+       const {
+         canvas: jF
+       } = FF;
+       let pF = null;
+       const HF = FF => {
+           var HF;
+           pF = {
+             pointer: FF.pointerId,
+             x: FF.clientX,
+             y: FF.clientY
+           }, null === (HF = jF.setPointerCapture) || void 0 === HF || HF.call(jF, FF.pointerId)
+         },
+         vF = jF => {
+           var HF;
+           const oF = FF.orbit;
+ ... (26 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L968-L972` → after: `L13799-L13804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R13799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L13799-L13804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L13799-L13804) · [Before (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L968-L972)

```diff
-         for (const lC in FC) "object" === typeof FC[lC] && DC(FC[lC]);
-         return Object.assign(CC, FC), CC
-       },
-       cD = bD({});
-     cD.newInstance = () => bD({}), CC.exports = cD, cD.HighlightJS = cD, cD.default = cD
+       return jF.style.touchAction = "none", jF.addEventListener("pointerdown", HF), jF.addEventListener("pointermove", vF), jF.addEventListener("pointerup", qF), jF.addEventListener("pointercancel", qF), jF.addEventListener("wheel", gF, {
+         passive: !1
+       }), () => {
+         jF.removeEventListener("pointerdown", HF), jF.removeEventListener("pointermove", vF), jF.removeEventListener("pointerup", qF), jF.removeEventListener("pointercancel", qF), jF.removeEventListener("wheel", gF)
+       }
+     }
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L974` → after: `L13806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R13806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L13806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L13806) · [Before (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L974)

```diff
-   5845: (CC, DC, lC) => {
+   35980: (FF, jF, pF) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L976` → after: `L13808-L13810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R13808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L13808-L13810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L13808-L13810) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L976)

```diff
-       d: () => oC
+       e: () => zF,
+       i: () => qF,
+       j: () => CF
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L978` → after: `L13812-L13845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R13812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L13812-L13845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L13812-L13845) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L978)

```diff
-     const oC = lC(5853)
+     var HF = pF(264),
+       oF = pF(84),
+       vF = pF(117),
+       WF = pF(114),
+       tF = pF(678);
+     const KF = new Set(["mali_bifrost"]);
+ 
+     function zF() {
+       if (tF.d) return;
+       const FF = (0, oF.pageOperatingSystem)();
+       if ("android" !== FF && "windows" !== FF || (0, tF.b)("webgl_default")) return;
+       if ("windows" === FF) return FF => "qualcomm" === (0, oF.normaliseGpuVendor)((0, WF.d)(FF).vendor);
+       const jF = (0, vF.n)(),
+         pF = null === jF ? (0, HF.u)() : (0, HF.k)(jF.vendor, jF.renderer);
+       return null !== pF && KF.has(pF) ? FF => (0, HF.n)((0, WF.d)(FF).vendor, pF) : void 0
+     }
+ ... (18 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L980` → after: `L13847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R13847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L13847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L13847) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L980)

```diff
-   5862: (CC, DC, lC) => {
+   36088: (FF, jF, pF) => {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L982` → after: `L13849-L13850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R13849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L13849-L13850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L13849-L13850) · [Before (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L982)

```diff
-       d: () => cC
+       e: () => oF,
+       h: () => WF
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L984-L991` → after: `L13852-L14032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R13852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L13852-L14032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L13852-L14032) · [Before (L984-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L984-L991)

```diff
-     const oC = "[A-Za-z$_][0-9A-Za-z$_]*",
-       aC = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugge … [truncated]
-       PC = ["true", "false", "null", "undefined", "NaN", "Infinity"],
-       AC = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigU … [truncated]
-       KC = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
-       LC = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
-       vC = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
-       bC = [].concat(LC, AC, KC);
+     const HF = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+       suffix: "SQig"
+     }, {
+       threshold: 10n ** 168n,
+       suffix: "QiQig"
+     }, {
+ ... (165 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L994-L1017` → after: `L14035-L14108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14035-L14108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14035-L14108) · [Before (L994-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L994-L1017)

```diff
-       const DC = CC.regex,
-         lC = oC,
-         cC = "<>",
-         hC = "</>",
-         kC = {
-           rc: /<[A-Za-z0-9\\._:-]+/,
-           end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
-           isTrulyOpeningTag: (CC, DC) => {
-             const lC = CC[0].length + CC.index,
-               oC = CC.input[lC];
-             if ("<" === oC || "," === oC) return void DC.ignoreMatch();
-             let aC;
-             ">" === oC && (((CC, DC) => {
-               let {
-                 after: lC
-               } = DC;
- ... (8 more removed lines; see GitHub link above)
+       let jF, pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof FF) {
+         if (!Number.isFinite(FF)) return "0";
+         if (Math.abs(FF) < 100) {
+           const jF = FF < 0 ? "-" : "",
+             pF = Math.abs(FF);
+           return pF >= 10 ? `${jF}${pF.toFixed(1).replace(/\.0$/,"")}` : `${jF}${pF.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         jF = BigInt(Math.floor(FF))
+       } else jF = FF;
+       const oF = jF < 0n ? -jF : jF,
+         vF = jF < 0n ? "-" : "",
+         WF = oF.toString();
+       if (WF.length <= pF) return `${vF}${WF}`;
+       const tF = 3 * Math.floor((WF.length - 1) / 3);
+       if (tF < 3) return `${vF}${WF}`;
+ ... (58 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1019-L1046` → after: `L14110-L14111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14110-L14111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14110-L14111) · [Before (L1019-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1019-L1046)

```diff
-         QC = {
-           $pattern: oC,
-           keyword: aC,
-           literal: PC,
-           built_in: bC,
-           "variable.language": vC
-         },
-         rC = "[0-9](_?[0-9])*",
-         yC = `\\.(${rC})`,
-         iC = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
-         XC = {
-           className: "number",
-           variants: [{
-             rc: `(\\b(${iC})((${yC})|\\.)?|(${yC}))[eE][+-]?(${rC})\\b`
-           }, {
-             rc: `\\b(${iC})\\b((${yC})\\b|\\.)?|(${yC})\\b`
- ... (12 more removed lines; see GitHub link above)
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1048-L1053` → after: `L14113-L14114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14113-L14114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14113-L14114) · [Before (L1048-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1048-L1053)

```diff
-         RC = {
-           className: "subst",
-           rc: "\\$\\{",
-           end: "\\}",
-           keywords: QC,
-           contains: []
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1055-L1063` → after: `L14116-L14117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14116-L14117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14116-L14117) · [Before (L1055-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1055-L1063)

```diff
-         EC = {
-           rc: ".?html`",
-           end: "",
-           starts: {
-             end: "`",
-             returnEnd: !1,
-             contains: [CC.BACKSLASH_ESCAPE, RC],
-             subLanguage: "xml"
-           }
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1065-L1073` → after: `L14119-L14120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14119-L14120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14119-L14120) · [Before (L1065-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1065-L1073)

```diff
-         xC = {
-           rc: ".?css`",
-           end: "",
-           starts: {
-             end: "`",
-             returnEnd: !1,
-             contains: [CC.BACKSLASH_ESCAPE, RC],
-             subLanguage: "css"
-           }
+         Health: {
+           translationKey: "enchantments:healthDescription"
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1075-L1083` → after: `L14122-L14123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14122-L14123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14122-L14123) · [Before (L1075-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1075-L1083)

```diff
-         nC = {
-           rc: ".?gql`",
-           end: "",
-           starts: {
-             end: "`",
-             returnEnd: !1,
-             contains: [CC.BACKSLASH_ESCAPE, RC],
-             subLanguage: "graphql"
-           }
+         "Health Regen": {
+           translationKey: "enchantments:healthRegenDescription"
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1085-L1089` → after: `L14125-L14126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14125-L14126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14125-L14126) · [Before (L1085-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1085-L1089)

```diff
-         wC = {
-           className: "string",
-           rc: "`",
-           end: "`",
-           contains: [CC.BACKSLASH_ESCAPE, RC]
+         "Stomp Damage": {
+           translationKey: "enchantments:stompDamageDescription"
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1091-L1143` → after: `L14128-L14129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14128-L14129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14128-L14129) · [Before (L1091-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1091-L1143)

```diff
-         uC = {
-           className: "comment",
-           variants: [CC.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
-             relevance: 0,
-             contains: [{
-               rc: "(?=@[A-Za-z]+)",
-               relevance: 0,
-               contains: [{
-                 className: "doctag",
-                 rc: "@[A-Za-z]+"
-               }, {
-                 className: "type",
-                 rc: "\\{",
-                 end: "\\}",
-                 excludeEnd: !0,
-                 excludeBegin: !0,
- ... (37 more removed lines; see GitHub link above)
+         "Knockback Resist": {
+           translationKey: "enchantments:knockbackResistDescription"
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1145-L1160` → after: `L14131-L14132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14131-L14132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14131-L14132) · [Before (L1145-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1145-L1160)

```diff
-         ZC = {
-           variants: [{
-             match: [/class/, /\s+/, lC, /\s+/, /extends/, /\s+/, DC.concat(lC, "(", DC.concat(/\./, lC), ")*")],
-             scope: {
-               1: "keyword",
-               3: "title.class",
-               5: "keyword",
-               7: "title.class.inherited"
-             }
-           }, {
-             match: [/class/, /\s+/, lC],
-             scope: {
-               1: "keyword",
-               3: "title.class"
-             }
-           }]
+         "Arrow Speed": {
+           translationKey: "enchantments:arrowSpeedDescription"
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1162-L1168` → after: `L14134-L14135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14134-L14135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14134-L14135) · [Before (L1162-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1162-L1168)

```diff
-         UC = {
-           relevance: 0,
-           match: DC.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
-           className: "title.class",
-           keywords: {
-             _: [...AC, ...KC]
-           }
+         "Arrow Damage": {
+           translationKey: "enchantments:arrowDamageDescription"
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1170-L1196` → after: `L14137-L14138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14137-L14138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14137-L14138) · [Before (L1170-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1170-L1196)

```diff
-         TC = {
-           variants: [{
-             match: [/function/, /\s+/, lC, /(?=\s*\()/]
-           }, {
-             match: [/function/, /\s*(?=\()/]
-           }],
-           className: {
-             1: "keyword",
-             3: "title.function"
-           },
-           label: "func.def",
-           contains: [sC],
-           illegal: /%/
-         };
-       const dC = {
-         match: DC.concat(/\b/, (MC = [...LC, "super", "import"].map((CC => `${CC}\\s*\\(`)), DC.concat("(?!", MC.join("|"), ")")), lC, DC.lookahead(/\s*\(/)),
- ... (11 more removed lines; see GitHub link above)
+         "Quick Charge": {
+           translationKey: "enchantments:quickChargeDescription"
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1198-L1206` → after: `L14140-L14141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14140-L14141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14140-L14141) · [Before (L1198-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1198-L1206)

```diff
-         eC = {
-           match: [/get|set/, /\s+/, lC, /(?=\()/],
-           className: {
-             1: "keyword",
-             3: "title.function"
-           },
-           contains: [{
-             rc: /\(\)/
-           }, sC]
+         "Break Speed": {
+           translationKey: "enchantments:breakSpeedDescription"
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1208-L1363` → after: `L14143-L14144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14143-L14144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14143-L14144) · [Before (L1208-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1208-L1363)

```diff
-         qC = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + CC.UNDERSCORE_IDENT_RE + ")\\s*=>",
-         tC = {
-           match: [/const|var|let/, /\s+/, lC, /\s*/, /=\s*/, /(async\s*)?/, DC.lookahead(qC)],
-           keywords: "async",
-           className: {
-             1: "keyword",
-             3: "title.function"
-           },
-           contains: [sC]
-         };
-       return {
-         name: "JavaScript",
-         aliases: ["js", "jsx", "mjs", "cjs"],
-         keywords: QC,
-         exports: {
-           PARAMS_CONTAINS: BC,
- ... (140 more removed lines; see GitHub link above)
+         Momentum: {
+           translationKey: "enchantments:momentumDescription"
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1365-L1392` → after: `L14146-L14147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14146-L14147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14146-L14147) · [Before (L1365-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1365-L1392)

```diff
-         QC = {
-           $pattern: oC,
-           keyword: aC,
-           literal: PC,
-           built_in: bC,
-           "variable.language": vC
-         },
-         rC = "[0-9](_?[0-9])*",
-         yC = `\\.(${rC})`,
-         iC = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
-         XC = {
-           className: "number",
-           variants: [{
-             rc: `(\\b(${iC})((${yC})|\\.)?|(${yC}))[eE][+-]?(${rC})\\b`
-           }, {
-             rc: `\\b(${iC})\\b((${yC})\\b|\\.)?|(${yC})\\b`
- ... (12 more removed lines; see GitHub link above)
+         "Mining Yield": {
+           translationKey: "enchantments:miningYieldDescription"
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1394-L1399` → after: `L14149-L14150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14149-L14150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14149-L14150) · [Before (L1394-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1394-L1399)

```diff
-         RC = {
-           className: "subst",
-           rc: "\\$\\{",
-           end: "\\}",
-           keywords: QC,
-           contains: []
+         "Farming Yield": {
+           translationKey: "enchantments:farmingYieldDescription"
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1401-L1409` → after: `L14152-L14153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14152-L14153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14152-L14153) · [Before (L1401-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1401-L1409)

```diff
-         EC = {
-           rc: ".?html`",
-           end: "",
-           starts: {
-             end: "`",
-             returnEnd: !1,
-             contains: [CC.BACKSLASH_ESCAPE, RC],
-             subLanguage: "xml"
-           }
+         "Mining Aura": {
+           translationKey: "enchantments:miningAuraDescription"
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1411-L1419` → after: `L14155-L14156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14155-L14156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14155-L14156) · [Before (L1411-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1411-L1419)

```diff
-         xC = {
-           rc: ".?css`",
-           end: "",
-           starts: {
-             end: "`",
-             returnEnd: !1,
-             contains: [CC.BACKSLASH_ESCAPE, RC],
-             subLanguage: "css"
-           }
+         "Digging Aura": {
+           translationKey: "enchantments:diggingAuraDescription"
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1421-L1429` → after: `L14158-L14159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14158-L14159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14158-L14159) · [Before (L1421-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1421-L1429)

```diff
-         nC = {
-           rc: ".?gql`",
-           end: "",
-           starts: {
-             end: "`",
-             returnEnd: !1,
-             contains: [CC.BACKSLASH_ESCAPE, RC],
-             subLanguage: "graphql"
-           }
+         "Lumber Aura": {
+           translationKey: "enchantments:lumberAuraDescription"
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1431-L1435` → after: `L14161-L14162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14161-L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14161-L14162) · [Before (L1431-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1431-L1435)

```diff
-         wC = {
-           className: "string",
-           rc: "`",
-           end: "`",
-           contains: [CC.BACKSLASH_ESCAPE, RC]
+         "Farming Aura": {
+           translationKey: "enchantments:farmingAuraDescription"
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1437-L1489` → after: `L14164-L14165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14164-L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14164-L14165) · [Before (L1437-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1437-L1489)

```diff
-         uC = {
-           className: "comment",
-           variants: [CC.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
-             relevance: 0,
-             contains: [{
-               rc: "(?=@[A-Za-z]+)",
-               relevance: 0,
-               contains: [{
-                 className: "doctag",
-                 rc: "@[A-Za-z]+"
-               }, {
-                 className: "type",
-                 rc: "\\{",
-                 end: "\\}",
-                 excludeEnd: !0,
-                 excludeBegin: !0,
- ... (37 more removed lines; see GitHub link above)
+         "Horizontal Knockback": {
+           translationKey: "enchantments:horizontalKnockbackDescription"
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1491-L1506` → after: `L14167-L14168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14167-L14168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14167-L14168) · [Before (L1491-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1491-L1506)

```diff
-         ZC = {
-           variants: [{
-             match: [/class/, /\s+/, lC, /\s+/, /extends/, /\s+/, DC.concat(lC, "(", DC.concat(/\./, lC), ")*")],
-             scope: {
-               1: "keyword",
-               3: "title.class",
-               5: "keyword",
-               7: "title.class.inherited"
-             }
-           }, {
-             match: [/class/, /\s+/, lC],
-             scope: {
-               1: "keyword",
-               3: "title.class"
-             }
-           }]
+         "Vertical Knockback": {
+           translationKey: "enchantments:verticalKnockbackDescription"
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1508-L1514` → after: `L14170-L14171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14170-L14171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14170-L14171) · [Before (L1508-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1508-L1514)

```diff
-         UC = {
-           relevance: 0,
-           match: DC.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
-           className: "title.class",
-           keywords: {
-             _: [...AC, ...KC]
-           }
+         "Firecracker Cooldown": {
+           translationKey: "enchantments:firecrackerCooldownDescription"
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1516-L1533` → after: `L14173-L14178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14173-L14178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14173-L14178) · [Before (L1516-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1516-L1533)

```diff
-         TC = {
-           variants: [{
-             match: [/function/, /\s+/, lC, /(?=\s*\()/]
-           }, {
-             match: [/function/, /\s*(?=\()/]
-           }],
-           className: {
-             1: "keyword",
-             3: "title.function"
-           },
-           label: "func.def",
-           contains: [sC],
-           illegal: /%/
-         };
-       const dC = {
-         match: DC.concat(/\b/, (MC = [...LC, "super", "import"].map((CC => `${CC}\\s*\\(`)), DC.concat("(?!", MC.join("|"), ")")), lC, DC.lookahead(/\s*\(/)),
- ... (2 more removed lines; see GitHub link above)
+         "Firecracker Boost": {
+           translationKey: "enchantments:firecrackerBoostDescription"
+         },
+         "Gliding Speed": {
+           translationKey: "enchantments:glidingSpeedDescription"
+         }
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1536-L1668` → after: `L14183-L14184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14183-L14184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14183-L14184) · [Before (L1536-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1536-L1668)

```diff
-       const IC = {
-           rc: DC.concat(/\./, DC.lookahead(DC.concat(lC, /(?![0-9A-Za-z$_(])/))),
-           end: lC,
-           excludeBegin: !0,
-           keywords: "prototype",
-           className: "property",
-           relevance: 0
-         },
-         eC = {
-           match: [/get|set/, /\s+/, lC, /(?=\()/],
-           className: {
-             1: "keyword",
-             3: "title.function"
-           },
-           contains: [{
-             rc: /\(\)/
- ... (117 more removed lines; see GitHub link above)
+       return null !== (jF = vF[FF]) && void 0 !== jF ? jF : {
+         translationKey: ""
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1673-L1681` → after: `L14241-L14264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14241-L14264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14241-L14264) · [Before (L1673-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1673-L1681)

```diff
-       const DC = CC.regex,
-         lC = cC(CC),
-         AC = oC,
-         KC = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
-         LC = {
-           rc: [/namespace/, /\s+/, CC.IDENT_RE],
-           beginScope: {
-             1: "keyword",
-             3: "title.class"
+       return oF.includes(FF)
+     }
+ 
+     function zF(FF) {
+       var jF;
+       return !0 === (null === FF || void 0 === FF || null === (jF = FF.customAttributes) || void 0 === jF ? void 0 : jF.cannotEnchant)
+     }
+ 
+     function CF(FF, jF) {
+       const {
+         max: pF
+       } = tF[FF].at(-1);
+       return jF <= pF
+     }
+ 
+     function qF(FF) {
+ ... (8 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L1684-L1723` → after: `L14268-L14332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R14268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L14268-L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/96.js#L14268-L14332) · [Before (L1684-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/96.js#L1684-L1723)

```diff
-         hC = {
-           beginKeywords: "interface",
-           end: /\{/,
-           excludeEnd: !0,
-           keywords: {
-             keyword: "interface extends",
-             built_in: KC
-           },
-           contains: [lC.exports.CLASS_REFERENCE]
-         },
-         kC = {
-           $pattern: oC,
-           keyword: aC.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
-           literal: PC,
-           built_in: bC.concat(KC),
-           "variable.language": vC
- ... (24 more removed lines; see GitHub link above)
+         HF = .3 - .78 * jF,
+         oF = .5 - .78 * jF,
+         vF = .6 - .7 * jF,
+         WF = .8 - .6 * jF;
+       let tF = pF(HF),
+         KF = pF(oF) - tF,
+         zF = pF(vF) - KF - tF,
+         CF = pF(WF) - zF - KF - tF;
+       HF < .041 && (KF /= 1 - tF, zF /= 1 - tF, CF /= 1 - tF, tF = 0), oF < .041 && (tF /= 1 - KF, zF /= 1 - KF, CF /= 1 - KF, KF = 0), vF < .041 && (tF /= 1 - zF, KF /= 1 - zF, CF /= 1 - zF, zF = 0), WF < .041 && (tF /= 1 - CF, KF /= 1 - CF, zF /= 1 - CF, CF = 0);
+       return {
+         commonProb: tF,
+         uncommonProb: KF,
+         rareProb: zF,
+         epicProb: CF,
+         legendaryProb: 1 - (CF + zF + KF + tF)
+       }
+ ... (49 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/97.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/97.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L4)

```diff
-   5872: (CC, DC, lC) => {
+   5963: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L6-L10` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L6-L8) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L6-L10)

```diff
-       A: () => kC,
-       D: () => hC,
-       e: () => oC,
-       g: () => AC,
-       k: () => yC,
+       b: () => tF,
+       d: () => KF,
+       h: () => gF,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L13-L15` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L11) · [Before (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L13-L15)

```diff
-       r: () => aC,
-       v: () => PC,
-       y: () => QC
+       q: () => lF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L17` → after: `L13-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L13-L15) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L17)

```diff
-     const oC = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;
+     var HF = pF(1518),
+       oF = pF(5972);
+     const vF = "skyblock_hub";
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L19-L37` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L17-L20) · [Before (L19-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L19-L37)

```diff
-     function aC(CC) {
-       try {
-         return decodeURIComponent(CC.slice(1))
-       } catch {
-         return CC.slice(1)
-       }
-     }
- 
-     function PC(CC) {
-       return CC.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
-     }
-     const AC = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${oC.source}`, "g");
- 
-     function KC(CC, DC) {
-       return 2 === CC.length ? DC.replace(/^ (.*) $/, "$1") : DC
-     }
- ... (3 more removed lines; see GitHub link above)
+     function WF() {
+       var FF;
+       const jF = (0, HF.b)();
+       return jF.gameNameWithVariation !== vF || null === jF.websocketUrl ? null : `${jF.websocketUrl} ${null!==(FF=jF.lobbyName)&&void 0!==FF?FF:""}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L40-L43` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L35-L36) · [Before (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L40-L43)

```diff
-     function vC(CC) {
-       const DC = [];
-       for (const lC of CC.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) DC.length > 0 && DC[DC.length - 1].endsWith("\\") ? DC[DC.length - 1] += `|${lC}` : DC.push(lC);
-       return DC.map((CC => CC.trim().replaceAll("\\|", "|")))
+     function gF() {
+       zF.clear(), CF = null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L47-L181` → after: `L39-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L39-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L39-L48) · [Before (L47-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L47-L181)

```diff
-     function cC(CC) {
-       const DC = [],
-         lC = [{
-           indent: -1,
-           items: DC
-         }];
-       let oC = null;
-       for (const aC of CC) {
-         const CC = aC.match(bC);
-         if (!CC) {
-           oC && (oC.text += ` ${aC.trim()}`);
-           continue
-         }
-         const DC = CC[1].replace(/\t/g, "  ").length;
-         for (; DC <= lC[lC.length - 1].indent;) lC.pop();
-         oC = {
- ... (119 more removed lines; see GitHub link above)
+     function iF(FF, jF, pF, HF) {
+       var vF, gF;
+       const iF = WF();
+       if (null === iF) return;
+       iF !== CF && (zF.clear(), CF = iF);
+       const lF = (0, oF.k)(FF, {}),
+         sF = "string" === typeof lF.opts ? lF.opts : null,
+         ZF = "string" === typeof lF.top ? lF.top : null,
+         yF = JSON.stringify(null !== (vF = lF.around) && void 0 !== vF ? vF : null),
+         JF = function(FF) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L183-L192` → after: `L50-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L50-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L50-L70) · [Before (L183-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L183-L192)

```diff
-           CC.pop()
-         }
-       };
-       LC(aC);
-       for (const vC of PC) LC(vC.blocks);
-       return {
-         title: oC,
-         intro: aC,
-         sections: PC
-       }
+           const pF = null === (jF = (0, oF.k)(FF, null)) || void 0 === jF ? void 0 : jF.leaderboard;
+           return "string" === typeof pF ? pF : ""
+         }(sF),
+         RF = null !== (gF = tF.get(JF)) && void 0 !== gF ? gF : KF;
+       let DF = qF.get(RF);
+       void 0 === DF && (DF = {
+         rasters: 0,
+         first: 0,
+         same: 0,
+         top: 0,
+         around: 0,
+         opts: 0,
+         pixels: 0,
+         ms: 0
+       }, qF.set(RF, DF)), DF.rasters++, DF.pixels += jF * pF, DF.ms += HF;
+       const hF = zF.get(JF);
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L195-L202` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L73-L75) · [Before (L195-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L195-L202)

```diff
-     function QC(CC) {
-       return [{
-         heading: null,
-         blocks: CC.intro
-       }, ...CC.sections.map((CC => ({
-         heading: CC.heading,
-         blocks: CC.blocks
-       })))]
+     function lF() {
+       const FF = qF;
+       return qF = new Map, FF
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L205-L206` → after: `L87-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L87-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L87-L105) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L205-L206)

```diff
-     function rC(CC) {
-       return CC.flatMap((CC => "code" === CC.kind ? [CC] : "quote" === CC.kind ? rC(CC.blocks) : []))
+     function WF() {
+       return vF ??= pF.e(257).then((() => pF(38299))).then((FF => {
+         let {
+           ITEM_SPRITES: jF,
+           ITEM_SPRITES_WITHOUT_FILE: pF,
+           ITEM_FILES_WITHOUT_SPRITE: vF
+         } = FF;
+         oF = function(FF, jF, pF) {
+           const oF = new Set,
+             vF = (0, HF.y)(jF);
+           let WF = 0;
+           for (const [HF, tF] of FF.entries()) HF === vF[WF] ? WF++ : oF.add(tF);
+           if ("" !== pF)
+             for (const tF of pF.split(HF.s)) oF.add(tF);
+           return oF
+         }(jF.split(HF.s), pF, vF)
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L210-L226` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L109-L110) · [Before (L210-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L210-L226)

```diff
-       switch (CC.kind) {
-         case "heading":
-         case "paragraph":
-           return CC.text;
-         case "code":
-           return CC.code;
-         case "table":
-           return [CC.header, ...CC.rows].map((CC => CC.join(" "))).join(" ");
-         case "list": {
-           const DC = CC => CC.map((CC => `${CC.text} ${DC(CC.children)}`)).join(" ");
-           return DC(CC.items)
-         }
-         case "quote":
-           return CC.blocks.map(yC).join(" ");
-         case "rule":
-           return ""
- ... (1 more removed lines; see GitHub link above)
+       var jF, pF;
+       return null !== (jF = null === (pF = oF) || void 0 === pF ? void 0 : pF.has(FF)) && void 0 !== jF && jF
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L229` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L113) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L229)

```diff
-   7691: (CC, DC, lC) => {
+   38414: (FF, jF, pF) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L233` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L118) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L233)

```diff
-       l: () => KC
+       k: () => zF
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L235-L243` → after: `L120-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L120-L123) · [Before (L235-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L235-L243)

```diff
-     lC(7684);
-     var oC = lC(81),
-       aC = lC(5872),
-       PC = lC(1431);
-     const AC = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
- 
-     function KC(CC, DC) {
-       return CC === DC ? CC : `${CC} (${DC})`
-     }
+     var HF = pF(2233);
+     let oF = null,
+       vF = 0;
+     const WF = new Set;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L245-L259` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L125-L126) · [Before (L245-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L245-L259)

```diff
-     function LC(CC) {
-       const DC = [];
-       let lC = 0;
-       for (const oC of CC.matchAll(AC)) {
-         oC.index > lC && DC.push(CC.slice(lC, oC.index));
-         const [, aC, AC, LC, vC, bC, cC] = oC;
-         void 0 !== aC ? DC.push(KC(aC, AC)) : void 0 !== LC || void 0 !== vC ? DC.push((0, PC.jsx)("strong", {
-           children: null !== LC && void 0 !== LC ? LC : vC
-         }, oC.index)) : void 0 !== bC ? DC.push((0, PC.jsx)("em", {
-           children: bC
-         }, oC.index)) : DC.push((0, PC.jsx)("code", {
-           children: cC
-         }, oC.index)), lC = oC.index + oC[0].length
-       }
-       return lC < CC.length && DC.push(CC.slice(lC)), DC
+     function tF() {
+       return oF
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L262-L272` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L129-L130) · [Before (L262-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L262-L272)

```diff
-     function vC(CC, DC) {
-       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       const oC = CC.map(((CC, DC) => (0, PC.jsxs)("li", {
-         children: [LC(CC.text), CC.children.length > 0 && vC(CC.children, !1)]
-       }, DC)));
-       return DC ? (0, PC.jsx)("ol", {
-         start: lC,
-         children: oC
-       }) : (0, PC.jsx)("ul", {
-         children: oC
-       })
+     function KF() {
+       return vF
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L275-L319` → after: `L133-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L133-L135) · [Before (L275-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L275-L319)

```diff
-     function bC(CC, DC) {
-       switch (CC.kind) {
-         case "heading":
-           return CC.level <= 2 ? (0, PC.jsx)("h3", {
-             children: LC(CC.text)
-           }, DC) : (0, PC.jsx)("h4", {
-             children: LC(CC.text)
-           }, DC);
-         case "paragraph":
-           return (0, PC.jsx)("p", {
-             children: LC(CC.text)
-           }, DC);
-         case "list":
-           return (0, PC.jsx)(oC.Fragment, {
-             children: vC(CC.items, CC.ordered)
-           }, DC);
- ... (29 more removed lines; see GitHub link above)
+     function zF(FF) {
+       oF = FF, vF++, (0, HF.b)();
+       for (const jF of WF) jF()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L323-L335` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L139) · [Before (L323-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L323-L335)

```diff
-       let {
-         markdown: DC
-       } = CC, lC = 0;
-       return (0, PC.jsx)("div", {
-         className: "StudioAiAnswerText",
-         children: (0, aC.D)(DC).map(((CC, DC) => {
-           if ("list" !== CC.kind || !CC.ordered) return lC = 0, bC(CC, DC);
-           const aC = lC + 1;
-           return lC += CC.items.length, (0, PC.jsx)(oC.Fragment, {
-             children: vC(CC.items, !0, aC)
-           }, DC)
-         }))
-       })
+       WF.add(FF)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L338` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L142) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L338)

```diff
-   7682: (CC, DC, lC) => {
+   38416: (FF, jF, pF) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L340-L343` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L144-L145) · [Before (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L340-L343)

```diff
-       e: () => XC,
-       k: () => RC,
-       i: () => xC,
-       m: () => QC
+       d: () => WF,
+       h: () => tF
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L345-L348` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L147-L149) · [Before (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L345-L348)

```diff
-     var oC = lC(1331),
-       aC = lC(7647),
-       PC = lC(6006);
-     const AC = /\b(the prompt (says|asks|wants|tells)|the user (wants|asks|said)|my instructions(?! (?:below|above|here|in step))|the instructions (say|ask)|as instructed(?! (?:below|above|here|in step|by (?!the (?:prompt|user|system)\b))))\b/i;
+     var HF = pF(38424);
+     let oF = null,
+       vF = null;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L350-L351` → after: `L151-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L151-L154) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L350-L351)

```diff
-     function KC(CC) {
-       return (0, PC.e)(CC, AC, (DC => !/^my/i.test(DC[0]) || !/follow $/i.test(CC.slice(0, DC.index)))).length > 0
+     function WF() {
+       return oF ??= pF.e(78).then((() => pF(43801))).catch((FF => {
+         throw oF = null, FF
+       })), oF
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L357-L369` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L157-L159) · [Before (L357-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L357-L369)

```diff
-     function cC(CC) {
-       return function(CC) {
-         const DC = [];
-         let lC = !1;
-         for (const oC of CC.split("\n")) {
-           if (/^\s*(```|~~~)/.test(oC)) {
-             lC = !lC;
-             continue
-           }
-           if (lC || /^\s*>/.test(oC)) continue;
-           const CC = oC.replace(/`[^`]*`/g, "code").replace(/"[^"]*"|\u201c[^\u201d]*\u201d/g, '"quote"').trim();
-           DC.push(...(0, aC.r)(CC))
-         }
+     function tF() {
+       return vF ??= Promise.all([WF(), (0, HF.g)()]).then((FF => {
+         let [jF] = FF;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L371` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L161-L163) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L371)

```diff
-       }(CC).filter((CC => KC(CC) || vC.test(CC) && !LC.test(CC)))
+       }), (FF => {
+         throw vF = null, FF
+       })), vF
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L373` → after: `L165-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L165-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L165-L178) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L373)

```diff
-     const hC = "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions",
+   },
+   38327: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => hF
+     });
+     var HF = pF(5631),
+       oF = pF(1404),
+       vF = pF(632),
+       WF = pF(2299),
+       tF = pF(38329),
+       KF = pF(38320);
+     const zF = 10,
+       CF = 3,
+       qF = 3,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L375-L377` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L180-L181) · [Before (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L375-L377)

```diff
-         name: "Qwen3.6-27B",
-         temperature: .7,
-         reasoningEffort: "none"
+         healthFraction: .25,
+         colour: "#ff0000"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L379-L381` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L183-L184) · [Before (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L379-L381)

```diff
-         name: "Qwen3.5-397B-A17B",
-         temperature: .7,
-         reasoningEffort: "none"
+         healthFraction: .5,
+         colour: "#ffaa00"
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L383-L385` → after: `L186-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L186-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L186-L190) · [Before (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L383-L385)

```diff
-         name: "Mistral-Small-3.2-24B-Instruct-2506",
-         temperature: .15
-       }];
+         healthFraction: 1,
+         colour: "#00ff00"
+       }],
+       iF = 64,
+       lF = 69;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L388-L396` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L193) · [Before (L388-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L388-L396)

```diff
-       const DC = kC.findIndex((DC => DC.name === CC));
-       return -1 === DC ? kC.length : DC
-     }
-     const rC = 2500,
-       yC = 12e4;
-     class iC extends Error {
-       constructor(CC) {
-         super(`Studio AI chat ${CC}`), this.reason = CC
-       }
+       return "object" !== typeof FF || null === FF || Array.isArray(FF) ? void 0 : FF
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L400-L412` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L198) · [Before (L400-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L400-L412)

```diff
-       const lC = new AbortController,
-         oC = () => {
-           lC.abort()
-         },
-         aC = setTimeout(oC, CC);
-       return null !== DC && void 0 !== DC && DC.aborted && oC(), null === DC || void 0 === DC || DC.addEventListener("abort", oC, {
-         once: !0
-       }), {
-         signal: lC.signal,
-         clear: () => {
-           clearTimeout(aC), null === DC || void 0 === DC || DC.removeEventListener("abort", oC)
-         }
-       }
+       return "string" === typeof FF ? (0, KF.r)(FF, jF) : jF
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L415-L457` → after: `L201-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L201-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L201-L208) · [Before (L415-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L415-L457)

```diff
-     function RC(CC, DC, lC) {
-       return new Promise(((aC, PC) => {
-         const AC = new AbortController,
-           KC = () => {
-             AC.abort(), PC((0, oC.i)(lC))
-           };
-         if (null !== lC && void 0 !== lC && lC.aborted) return void KC();
-         null === lC || void 0 === lC || lC.addEventListener("abort", KC, {
-           once: !0
-         });
-         const LC = kC.map((() => !1));
-         let vC = null;
-         const bC = kC.map((() => !1)),
-           cC = kC.map((() => !1));
-         kC.forEach(((oC, hC) => {
-           const QC = XC(yC, AC.signal);
- ... (27 more removed lines; see GitHub link above)
+     function JF(FF) {
+       return yF(FF.width, CF)
+     }
+ 
+     function RF(FF, jF) {
+       var pF;
+       const HF = null !== (pF = FF.applyTo) && void 0 !== pF ? pF : "both";
+       return "both" === HF || HF === jF
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L461-L462` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L212-L213) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L461-L462)

```diff
-       var DC, lC;
-       return "length" === (null === CC || void 0 === CC || null === (DC = CC.choices) || void 0 === DC || null === (lC = DC[0]) || void 0 === lC ? void 0 : lC.finish_reason)
+       const jF = JF(FF);
+       return "glow" === FF.style ? jF * qF : Math.ceil(jF / 2) + 1
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L464-L474` → after: `L215-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L215-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L215-L245) · [Before (L464-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L464-L474)

```diff
-     async function xC(CC, DC, lC) {
-       const oC = kC.find((DC => DC.name === CC));
-       if (void 0 === oC) return "failed";
-       const aC = XC(yC, lC);
-       try {
-         const CC = await nC(oC, DC, aC.signal);
-         return null !== CC && "object" === typeof CC ? CC.isCutOff ? (console.warn(`Studio AI: ${oC.name}'s answer was cut off at the token limit`), null) : {
-           text: CC.text
-         } : CC
-       } finally {
-         aC.clear()
+ 
+     function hF(FF, jF, pF) {
+       var HF, CF;
+       const hF = null !== (HF = sF(FF.info)) && void 0 !== HF ? HF : {},
+         bF = "string" === typeof FF.name ? FF.name : "",
+         OF = hF.subtitle;
+       if (Array.isArray(hF.content) && 0 === hF.content.length && !(Array.isArray(OF) && OF.length > 0)) return null;
+       const YF = "number" === typeof FF.hideNameSeed ? FF.hideNameSeed : null,
+         XF = "" === bF || !0 === FF.mesh ? bF : (0, oF.b)(bF, !pF.canSeeRealPlayerNames, YF);
+       if (!XF && !hF.content) return null;
+       const QF = "string" === typeof FF.colour ? FF.colour : "default",
+         mF = Object.hasOwn(vF.w, QF) ? vF.w[QF] : void 0,
+         IF = hF.content ? (0, KF.h)(hF.content, KF.c.DEFAULT_FONT_SIZE, pF, mF) : [{
+           kind: "text",
+           text: XF,
+           size: KF.c.DEFAULT_FONT_SIZE,
+ ... (15 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L476-L492` → after: `L247-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L247-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L247-L256) · [Before (L476-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L476-L492)

```diff
-     }
-     async function nC(CC, DC, lC) {
-       const oC = await fetch(hC, {
-         method: "POST",
-         headers: {
-           "Content-Type": "application/json"
-         },
-         body: JSON.stringify({
-           model: CC.name,
-           messages: DC,
-           max_tokens: rC,
-           temperature: CC.temperature,
-           reasoning_effort: CC.reasoningEffort
-         }),
-         credentials: "omit",
-         referrerPolicy: "no-referrer",
- ... (1 more removed lines; see GitHub link above)
+       MF.push(...IF);
+       const xF = TF && "" !== bF ? pF.socialBadge(bF) : null;
+       null !== xF && MF.push({
+         kind: "rank",
+         rank: WF.i[xF]
+       }), "number" === typeof FF.gt && MF.push({
+         kind: "text",
+         text: ` ${FF.gt}m`,
+         size: KF.c.DEFAULT_FONT_SIZE,
+         colour: "#cef3ff"
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L494-L509` → after: `L258-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L258-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L258-L357) · [Before (L494-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L494-L509)

```diff
-       if (429 === oC.status) return "busy";
-       if (!oC.ok) return console.warn(`Studio AI: ${CC.name} answered ${oC.status}`), "failed";
-       const aC = await oC.json().catch((() => null)),
-         PC = function(CC) {
-           var DC, lC, oC;
-           const aC = null === CC || void 0 === CC || null === (DC = CC.choices) || void 0 === DC || null === (lC = DC[0]) || void 0 === lC || null === (oC = lC.message) || void 0 === oC ? void 0 : oC.content;
-           if ("string" !== typeof aC) return null;
-           const PC = aC.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
-           return "" === PC ? null : PC
-         }(aC);
-       return null !== PC && function(CC) {
-         const DC = cC(CC);
-         return DC.length >= bC || DC.some((CC => KC(CC)))
-       }(PC) ? (console.warn(`Studio AI: ${CC.name} thought out loud instead of answering`), "failed") : null === PC ? null : {
-         text: PC,
-         isCutOff: EC(aC)
+       const fF = OF ? (0, KF.h)(OF, KF.c.DEFAULT_SUBTITLE_FONT_SIZE, pF) : null,
+         aF = "string" === typeof hF.backgroundColor ? hF.backgroundColor : "#22283b",
+         VF = "string" === typeof hF.subtitleBackgroundColor ? hF.subtitleBackgroundColor : "#1a1e2d",
+         EF = sF(hF.healthbar),
+         dF = sF(hF.border),
+         nF = Array.isArray(FF.effects) ? FF.effects.filter((FF => "string" === typeof FF && ZF.has(FF))) : [],
+         BF = "number" === typeof FF.health ? Math.max(0, Math.min(1, FF.health)) : null,
+         AF = (0, KF.g)(MF, jF, pF),
+         UF = (0, KF.g)(null !== fF && void 0 !== fF ? fF : [], jF, pF),
+         eF = {
+           width: KF.c.EFFECT_ICON_SIZE * nF.length,
+           height: nF.length > 0 ? KF.c.EFFECT_ICON_SIZE : 0
+         },
+         GF = dF && RF(dF, "nametag") ? DF(dF) : 0,
+         SF = yF(null === EF || void 0 === EF ? void 0 : EF.height, zF),
+         wF = dF && RF(dF, "healthbar") ? DF(dF) : 0,
+ ... (84 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L513` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L361) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L513)

```diff
-   7647: (CC, DC, lC) => {
+   38320: (FF, jF, pF) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L527-L528` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L367-L368) · [Before (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L527-L528)

```diff
-       m: () => rC,
-       o: () => hC,
+       n: () => OF,
+       q: () => bF,
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L530-L531` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L370) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L530-L531)

```diff
-       t: () => PC,
-       x: () => aC
+       s: () => lF
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L533-L535` → after: `L372-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L372-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L372-L386) · [Before (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L533-L535)

```diff
-     var oC = lC(6006);
-     const aC = 2e3,
-       PC = 2e4;
+     var HF = pF(632),
+       oF = pF(344),
+       vF = pF(2303),
+       WF = pF(38323);
+     const tF = {
+         DEFAULT_FONT_SIZE: 47,
+         DEFAULT_SUBTITLE_FONT_SIZE: 30,
+         HORIZONTAL_PADDING: 30,
+         VERTICAL_PADDING: 22,
+         TEXT_SHADOW_WIDTH: 2,
+         LINE_SPACING: 8,
+         EFFECT_ICON_SIZE: 70
+       },
+       KF = 41,
+       zF = tF.DEFAULT_FONT_SIZE + tF.VERTICAL_PADDING / 2;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L538` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L389) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L538)

```diff
-       return CC.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
+       return `bolder ${FF}px 'Jetbrains Mono'`
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L542` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L393) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L542)

```diff
-       return CC.replace(/\$/g, "\\$")
+       return "object" === typeof FF && null !== FF
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L547-L549` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L397-L398) · [Before (L547-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L547-L549)

```diff
-       LC.lastIndex = DC;
-       const lC = LC.exec(CC);
-       return lC.index + lC[0].length
+       const pF = "number" === typeof FF ? FF : "string" === typeof FF ? Number(FF.replace("px", "")) : NaN;
+       return Number.isFinite(pF) && pF > 0 ? pF : jF
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L553` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L402) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L553)

```diff
-       return (0, oC.B)(CC, /\s+/g, (0, oC.v)(".!?")).flatMap((CC => CC.split("\n")))
+       return qF(FF) ? FF : void 0
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L556-L561` → after: `L405-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L405-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L405-L407) · [Before (L556-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L556-L561)

```diff
-     function cC(CC, DC) {
-       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DC;
-       const oC = [...CC.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((CC => CC.index)),
-         aC = oC.filter((CC => CC < DC)),
-         PC = oC.find((CC => CC >= lC));
-       return [0 === aC.length ? 0 : aC.at(-1) + 1, void 0 === PC ? CC.length : PC + 1]
+     function lF(FF) {
+       const jF = "number" === typeof FF ? HF.x[FF] : FF;
+       return "string" === typeof jF && Object.hasOwn(HF.k, jF) ? HF.k[jF] : void 0
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L565-L566` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L411) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L565-L566)

```diff
-       const lC = CC.charCodeAt(DC - 1);
-       return CC.slice(0, DC > 0 && DC < CC.length && lC >= 55296 && lC <= 56319 ? DC - 1 : DC)
+       return "string" === typeof FF ? FF : qF(FF) ? "string" === typeof FF.translationKey ? jF.translate(FF.translationKey, FF.params).map((FF => "string" === typeof FF ? FF : FF.icon)).join("") : "string" === typeof FF.entityName ? jF.shownPlayerName(FF.entityName) : "" : void 0 … [truncated]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L569-L570` → after: `L414-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L414-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L414-L472) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L569-L570)

```diff
-     function kC(CC, DC) {
-       return `${DC}${CC.replace(/\\/g,"\\\\").split(DC).join(`\\${DC}`)}${DC}`
+     function ZF(FF, jF, pF, HF) {
+       if (!Array.isArray(FF)) return [];
+       const vF = [];
+       for (const zF of FF) {
+         var WF, KF;
+         if (qF(zF) && "chatTag" in zF) {
+           vF.push({
+             kind: "rank",
+             rank: zF
+           });
+           continue
+         }
+         if (qF(zF) && "icon" in zF && !("mainRGB" in zF)) {
+           const FF = iF(zF.style);
+           vF.push({
+             kind: "icon",
+ ... (43 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L574` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L476) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L574)

```diff
-       return CC.charAt(0).toUpperCase() + CC.slice(1)
+       return void 0 !== FF && "rank" !== FF.kind
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L577-L578` → after: `L479-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L479-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L479-L482) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L577-L578)

```diff
-     function rC(CC) {
-       return Math.round(CC).toLocaleString("en-US")
+     function JF(FF, jF) {
+       const pF = yF(FF),
+         HF = yF(jF);
+       return void 0 === FF && !HF || !pF && void 0 === jF ? 0 : pF !== HF ? .5 * tF.HORIZONTAL_PADDING : 0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L582` → after: `L486-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L486-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L486-L572) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L582)

```diff
-       return CC.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((CC => "" !== CC))
+       return "rank" === FF.kind ? tF.DEFAULT_FONT_SIZE : FF.size
+     }
+ 
+     function DF(FF, jF, pF) {
+       return "icon" === FF.kind ? FF.size : "rank" === FF.kind ? FF.rank.icon === HF.q ? zF * vF.e : function(FF, jF) {
+         const pF = jF.rankIcon(FF.rank.icon);
+         return pF ? KF * (pF.width / pF.height) : KF
+       }(FF, pF) + tF.HORIZONTAL_PADDING : (pF.glyphsShown(FF.text), jF.font = CF(FF.size), jF.measureText(FF.text).width)
+     }
+ 
+     function hF(FF, jF, pF) {
+       if (0 === FF.length) return {
+         width: 0,
+         height: 0,
+         sizes: []
+       };
+ ... (71 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L587` → after: `L576-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L576-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L576-L582) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L587)

```diff
-       return yC(CC).filter((CC => CC.length >= iC && !/\d/.test(CC))).map((CC => `${CC} ${DC}`))
+       for (const {
+           image: pF,
+           x: HF,
+           y: oF,
+           size: vF
+         }
+         of FF) jF.imageSmoothingEnabled = !1, jF.drawImage(pF, HF, oF, vF, vF)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L590-L591` → after: `L585-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L585-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L585-L589) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L590-L591)

```diff
-     function RC(CC) {
-       return CC.split(/[\s:_]+/).filter((CC => "" !== CC)).map(AC).join("[`:_\\s]+")
+     function XF(FF, jF, pF, HF, oF, vF, WF) {
+       const KF = tF.TEXT_SHADOW_WIDTH;
+       for (const tF of [-1, 1])
+         for (const vF of [-1, 1]) QF(FF, jF, pF + KF * tF, HF + KF * vF, oF, WF);
+       QF(FF, jF, pF, HF, oF, vF)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L594-L595` → after: `L592-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L592-L593) · [Before (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L594-L595)

```diff
-     function EC(CC) {
-       return yC(CC.split(".").pop())
+     function QF(FF, jF, pF, HF, oF, vF) {
+       FF.save(), FF.translate(pF, HF), FF.scale(oF, oF), FF.fillStyle = vF, FF.fill(jF), FF.restore()
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L599` → after: `L650-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L650-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L650-L653) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L599)

```diff
-       return CC.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+       return FF.split(",").map((FF => {
+         const [jF, pF = jF] = FF.slice(2).split("-");
+         return [parseInt(jF, 16), parseInt(pF, 16)]
+       }))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L603-L608` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L662-L663) · [Before (L603-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L603-L608)

```diff
-       let DC = null;
-       return () => {
-         const lC = DC ??= CC();
-         return lC.catch((() => {
-           DC === lC && (DC = null)
-         })), lC
+       return jF => {
+         console.warn(`[bloxd-wasm-client] the text font's ${FF} file did not load`, jF)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L611-L612` → after: `L666-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L666-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L666-L683) · [Before (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L611-L612)

```diff
-   },
-   6006: (CC, DC, lC) => {
+     const VF = 397,
+       EF = 1,
+       dF = {
+         translate: FF => [FF],
+         keyBindingText: FF => FF,
+         socialBadge: () => null,
+         hiddenNames: {},
+         loadsFontRest: !1
+       };
+     let nF = null,
+       BF = 0,
+       AF = "none";
+ 
+     function UF() {
+       return BF
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L614-L615` → after: `L685-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L685-L686) · [Before (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L614-L615)

```diff
-       return {
-         notAfter: CC
+       return eF.add(FF), () => {
+         eF.delete(FF)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L618-L630` → after: `L689-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L689-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L689-L734) · [Before (L618-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L618-L630)

```diff
-     lC.d(DC, {
-       B: () => cC,
-       b: () => LC,
-       e: () => vC,
-       i: () => KC,
-       l: () => oC,
-       o: () => aC,
-       r: () => PC,
-       v: () => AC,
-       y: () => bC
-     });
-     const aC = oC("\\w$."),
-       PC = oC("\\w.,");
+ 
+     function SF() {
+       BF++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? AF = "all" : "none" === AF && (AF = "notBoards");
+       for (const FF of eF) FF()
+     }(0, gF.j)((() => {
+       SF(!1)
+     })), (0, KF.t)((() => {
+       (function() {
+         const FF = XF;
+         return XF = !1, FF
+       })() && SF(!1)
+     }));
+     const wF = new class {
+       constructor(FF) {
+         this.loaded = FF, this.latin = null, this.rest = null, this.restWanted = !1
+       }
+ ... (30 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L633` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L737) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L633)

```diff
-       return DC => LC(DC, CC)
+       Object.assign(dF, FF), dF.loadsFontRest && wF.loadRest(), SF(!1)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L637` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L741) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L637)

```diff
-       return DC => !CC.test(DC.input.slice(0, DC.index))
+       FF !== nF && (nF = FF, SF())
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L640-L641` → after: `L744-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L744-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L744-L746) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L640-L641)

```diff
-     function LC(CC, DC) {
-       return CC.index > 0 && new RegExp(`[${DC}]`).test(CC.input[CC.index - 1])
+     function rF(FF) {
+       if ("none" === AF || null === FF) return;
+       FF(VF, "all" === AF ? 0 : EF, new Uint8Array(0)) && (AF = "none")
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L645-L663` → after: `L752-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L752-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L752-L775) · [Before (L645-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L645-L663)

```diff
-       return function(CC) {
-         return void 0 !== CC && "function" !== typeof CC
-       }(lC) ? function(CC, DC, lC) {
-         const oC = DC.flags.replace(/[gy]/g, ""),
-           aC = new RegExp(`[^${lC}](?:${DC.source})`, `${oC}g`),
-           PC = [],
-           AC = lC => {
-             const oC = lC.index + lC[0].length;
-             return ("" === lC[0] ? hC(CC, DC, oC) : oC) - 1
-           },
-           KC = new RegExp(`(?:${DC.source})`, `${oC}y`).exec(CC);
-         if (KC) {
-           if (PC.push(KC), !DC.global) return PC;
-           aC.lastIndex = AC(KC)
-         }
-         for (let LC = aC.exec(CC); LC; LC = aC.exec(CC)) {
- ... (3 more removed lines; see GitHub link above)
+       var HF;
+       const oF = pF ? `${FF}#${pF.join(",")}` : FF,
+         vF = kF.get(oF);
+       if (vF) return vF.image;
+       const WF = {
+         image: null !== (HF = PF.get(oF)) && void 0 !== HF ? HF : null
+       };
+       return kF.set(oF, WF), jF().then((async FF => {
+         if (null === FF) return null;
+         const jF = new Image;
+         jF.crossOrigin = "anonymous", jF.src = FF, await jF.decode();
+         const HF = await createImageBitmap(jF);
+         if (!pF) return HF;
+         try {
+           return function(FF, jF) {
+             let [pF, HF, oF] = jF;
+ ... (8 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L666-L675` → after: `L812-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L812-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L812-L853) · [Before (L666-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L666-L675)

```diff
-       }(CC, DC, lC.notAfter) : function(CC, DC, lC) {
-         const oC = new RegExp(DC.source, `${DC.flags.replace(/[gy]/g,"")}g`),
-           aC = [];
-         for (let PC = oC.exec(CC); PC; PC = oC.exec(CC))
-           if (!lC || lC(PC)) {
-             if (aC.push(PC), !DC.global) break;
-             "" === PC[0] && (oC.lastIndex = hC(CC, DC, oC.lastIndex))
-           } else oC.lastIndex = hC(CC, DC, PC.index);
-         return aC
-       }(CC, DC, lC)
+       },
+       shownPlayerName: FF => (0, qF.e)(FF, dF.hiddenNames),
+       translate: (FF, jF) => {
+         const pF = "object" === typeof jF && null !== jF ? jF : void 0;
+         return dF.translate(FF, (0, qF.g)(pF, dF.hiddenNames))
+       },
+       keyBindingText: FF => dF.keyBindingText(FF),
+       socialBadge: FF => dF.socialBadge(FF, dF.hiddenNames),
+       iconImage: function(FF) {
+         if (Fj.has(FF)) return Hj(FF);
+         if ("unasked" === oj && (oj = "loading", (0, tF.e)().then((() => {
+             oj = "in", SF(!1)
+           }), (FF => {
+             oj = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", FF)
+           }))), "in" !== oj) return null;
+         const jF = (0, WF.e)(FF),
+ ... (26 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L678-L679` → after: `L870-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L870-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L870-L928) · [Before (L678-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L678-L679)

```diff
-     function bC(CC, DC, lC, oC) {
-       let aC = "",
+     function zF(FF, jF, pF) {
+       const HF = "object" === typeof FF && null !== FF ? FF : {},
+         oF = function(FF, jF, pF) {
+           if (!Array.isArray(FF) || 0 === FF.length) return [];
+           const HF = [{
+             width: 0,
+             height: 0,
+             y: 0,
+             items: []
+           }];
+           for (const vF of (0, KF.h)(FF, KF.c.DEFAULT_FONT_SIZE, pF)) {
+             if ("text" !== vF.kind) {
+               HF[HF.length - 1].items.push({
+                 content: vF,
+                 chars: 1,
+                 size: {
+ ... (43 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L681-L682` → after: `L930-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L930-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L930-L1045) · [Before (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L681-L682)

```diff
-       for (const AC of vC(CC, DC, lC)) aC += CC.slice(PC, AC.index) + oC(AC), PC = AC.index + AC[0].length;
-       return aC + CC.slice(PC)
+       for (const tF of oF) {
+         vF = Math.max(vF, tF.width + 2 * KF.c.HORIZONTAL_PADDING), WF += tF.height + KF.c.LINE_SPACING;
+         for (const FF of tF.items) zF += FF.chars
+       }
+       const CF = "string" === typeof HF.backgroundColor ? HF.backgroundColor : "#22283b";
+       return {
+         width: vF,
+         height: WF,
+         chars: zF,
+         draw: (FF, jF) => {
+           const HF = [];
+           if (FF.fillStyle = CF, FF.fillRect(0, 0, vF, WF), null === jF)
+             for (const vF of oF) vF.items.length > 0 && (0, KF.q)(vF.items.map((FF => FF.content)), 0, vF.y, vF.height, FF, pF, HF);
+           else {
+             let vF = 0;
+             for (const WF of oF)
+ ... (100 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L686-L689` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L1049) · [Before (L686-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L686-L689)

```diff
-       const oC = [];
-       let aC = 0;
-       for (const PC of vC(CC, DC, lC)) oC.push(CC.slice(aC, PC.index)), aC = PC.index + PC[0].length;
-       return [...oC, CC.slice(aC)]
+       FF.set(jF, pF), FF.size > DF && FF.delete(FF.keys().next().value)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L693-L694` → after: `L1053-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L1053-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L1053-L1129) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L693-L694)

```diff
-       var oC;
-       return lC + (DC.unicode && (null !== (oC = CC.codePointAt(lC)) && void 0 !== oC ? oC : 0) > 65535 ? 2 : 1)
+       if (FF === JF.Nametag) {
+         let FF = dF(mF, jF);
+         return void 0 === FF && (FF = (0, CF.b)(JSON.parse(jF), pF, XF), nF(mF, jF, FF)), FF
+       }
+       if (FF === JF.MultilineText) {
+         var oF;
+         const FF = JSON.parse(jF),
+           HF = JSON.stringify(null !== (oF = FF.box) && void 0 !== oF ? oF : null),
+           vF = "number" === typeof FF.shown ? FF.shown : null;
+         let WF = dF(IF, HF);
+         void 0 === WF && (WF = zF(FF.box, pF, XF), nF(IF, HF, WF));
+         const tF = null === vF ? null : Math.min(Math.max(0, Math.floor(vF)), WF.chars),
+           KF = WF;
+         return {
+           width: KF.width,
+           height: KF.height,
+ ... (61 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/97.js` (Changed code · before: `L696-L697` → after: `L1131-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-368163614ed0e74db044ec8d1d67e93724f1545dcc5683cbf90fbaf58e7054f1) · [After (L1131-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/97.js#L1131-L1190) · [Before (L696-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/97.js#L696-L697)

```diff
-   },
-   7684: () => {}
+ 
+     function AF(FF, jF) {
+       MF < hF && (MF++, console.warn(`[bloxd-wasm-client] ${FF}`, jF))
+     }
+     const UF = 2 ** Math.floor(Math.log2(RF));
+ 
+     function eF(FF, jF) {
+       let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       try {
+         if (FF.length < 2) return [0, 0];
+         const KF = (0, WF.e)(jF);
+         if (!KF) return [0, 0];
+         const zF = VF();
+         zF !== QF && (QF = zF, EF());
+         const [CF] = FF, qF = YF.decode(FF.subarray(1));
+ ... (44 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/98.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/98.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec)

#### 1. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/98.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/98.js#L4)

```diff
-   5878: (CC, DC, lC) => {
+   38391: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L8-L17` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/98.js#L8) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/98.js#L8-L17)

```diff
-     const oC = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
-       aC = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
-       PC = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
-       AC = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
-       KC = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
-       LC = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
-     var vC = lC(5883),
-       bC = lC(5888);
-     const cC = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
-       hC = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
+     var HF = pF(1348);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L20` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/98.js#L11-L12) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/98.js#L20)

```diff
-       return CC.split("\n").filter((CC => CC.startsWith("## "))).map((CC => CC.replace(/^## (.+)$/gm, "$1").trim()))
+       const jF = /(\d*\.?\d+)px/.exec(FF);
+       return jF ? Number(jF[1]) : null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L24` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/98.js#L16) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/98.js#L24)

```diff
-       return CC.split("\n").map(((CC, DC) => 0 === DC ? CC.trim() : CC.trim().replace(/^# ?/gm, " "))).join("\n\n")
+       return FF.split(/[\s,]+/).pop()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L27-L93` → after: `L477-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L477-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/98.js#L477-L480) · [Before (L27-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/98.js#L27-L93)

```diff
-       id: "readme",
-       title: "Getting started",
-       content: '# Getting started\n\nThere are three places to write JavaScript in Bloxd: code blocks, code boards and World Code. Code in any of them controls the game through `api`, in custom games and worlds. Only players who can edit code (the `canEditCode` client option) can … [truncated]
-     }, {
-       id: "snippets",
-       title: "Snippets",
-       content: hC,
-       subsections: kC(hC)
-     }, {
-       id: "changelog",
-       title: "Changelog",
-       content: '# Changelog\n\nHere you can discover the latest changes to the API.\n\n### 24th November 2026\n- A `"follow"` [`gameCamera`](#clientOptions-gameCamera) takes `anchor: "eye"`, to watch another player through their eyes: it sits at their eye and looks where they loo … [truncated]
-     }, {
-       id: "howTo",
-       title: "How-Tos",
-       content: cC,
- ... (51 more removed lines; see GitHub link above)
+       numLines: 7,
+       charsPerLine: 16,
+       uiFontSize: 3.3,
+       ingameFontSize: 25
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L95-L97` → after: `L482-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L482-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/98.js#L482-L485) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/98.js#L95-L97)

```diff
-       id: "icons",
-       title: "Icons",
-       content: '# Icons\n\nIcons can be used in `CustomTextStyling` arrays with the `StyledIcon` type:\n\n```js\napi.sendMessage(playerId, [{ icon: "fa-solid fa-heart" }, " You gained a life!"])\napi.sendMessage(playerId, [{ icon: "fa-solid fa-star", style: { color: "gold" } }, " … [truncated]
+       numLines: 5,
+       charsPerLine: 11,
+       uiFontSize: 4.6,
+       ingameFontSize: 36
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L99-L112` → after: `L487-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L487-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/98.js#L487-L583) · [Before (L99-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/98.js#L99-L112)

```diff
-       id: "skins",
-       title: "Skins & Poses",
-       content: '# Skins and Poses\n\nThis document lists all API-selectable skins and poses that can be used with the game API.\n\n## Usage\n\n### Changing Player Skin\n\nUse `api.changePlayerIntoSkin(playerId, part, skinName)` to change a player\'s skin:\n\n```js\napi.changePlay … [truncated]
-     }, {
-       id: "blockNames",
-       title: "Block Names",
-       content: QC(vC),
-       raw: vC
-     }, {
-       id: "itemNames",
-       title: "Item Names",
-       content: QC(bC),
-       raw: bC
-     }]
+       numLines: 3,
+       charsPerLine: 7,
+       uiFontSize: 7.5,
+       ingameFontSize: 58
+     }];
+ 
+     function vF(FF) {
+       return (0, HF.x)(FF.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
+     }
+ 
+     function WF(FF, jF) {
+       const {
+         numLines: pF,
+         charsPerLine: HF
+       } = oF[jF];
+       return hF(FF, pF, HF, !1)
+ ... (81 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/99.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/99.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52)

#### 1. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L4-L5` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/99.js#L4-L16) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/99.js#L4-L5)

```diff
-   5883: CC => {
-     CC.exports = '# Block Names (1535 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   5983: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       reportCarriedGlLossWait: () => oF
+     });
+     var HF = pF(5530);
+ 
+     function oF(FF) {
+       try {
+         (0, HF.c)(FF.message, FF.code, void 0, {}, {})
+       } catch (jF) {
+         console.warn("Couldn't report the last page's WebGL context wait", jF)
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (233 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L4)

```diff
-   43457: (CC, DC, lC) => {
+   43723: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L11-L21` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L11-L21) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L11-L21)

```diff
-     var oC = lC(43459),
-       aC = lC(40096);
-     class PC extends((0, oC.d)(aC.d)) {}(0, oC.g)(aC.d, PC);
-     var AC = lC(39378);
-     class KC extends((0, oC.d)(AC.f)) {}(0, oC.g)(AC.f, KC);
-     var LC = lC(39949);
-     class vC extends((0, oC.d)(LC.f)) {}(0, oC.g)(LC.f, vC);
-     var bC = lC(39408),
-       cC = lC(42810),
-       hC = lC(39401);
-     class kC extends((0, oC.d)(hC.d)) {
+     var HF = pF(43732),
+       oF = pF(40326);
+     class vF extends((0, HF.f)(oF.d)) {}(0, HF.j)(oF.d, vF);
+     var WF = pF(39619);
+     class tF extends((0, HF.f)(WF.f)) {}(0, HF.j)(WF.f, tF);
+     var KF = pF(40173);
+     class zF extends((0, HF.f)(KF.h)) {}(0, HF.j)(KF.h, zF);
+     var CF = pF(39642),
+       qF = pF(43050),
+       gF = pF(39638);
+     class iF extends((0, HF.f)(gF.e)) {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L23)

```diff
-         super(CC, DC, lC), (0, bC.l)(CC)
+         super(FF, jF, pF), (0, CF.e)(FF)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L26)

```diff
-         (0, bC.m)(this._material), super.dispose(CC)
+         (0, CF.h)(this._material), super.dispose(FF)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L28-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L28-L29) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L28-L29)

```diff
-     }(0, oC.g)(hC.d, kC), (0, hC.h)({
-       disableUnusedSpecularTerm: oC.c,
+     }(0, HF.j)(gF.e, iF), (0, gF.f)({
+       disableUnusedSpecularTerm: HF.d,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L32-L41` → after: `L32-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L32-L41) · [Before (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L32-L41)

```diff
-     var QC = lC(40823);
-     class rC extends((0, oC.d)(QC.g)) {}(0, oC.g)(QC.g, rC);
-     var yC = lC(40924),
-       iC = lC(39274),
-       XC = lC(40215),
-       RC = lC(39392);
-     class EC extends((0, oC.d)(yC.d)) {}(0, oC.g)(yC.d, EC);
-     class xC extends((0, oC.d)(iC.c)) {}(0, oC.g)(iC.c, xC);
-     class nC extends((0, oC.d)(XC.k)) {}(0, oC.g)(XC.k, nC);
-     class wC extends((0, oC.d)(RC.c)) {}(0, oC.g)(RC.c, wC)
+     var lF = pF(41103);
+     class sF extends((0, HF.f)(lF.h)) {}(0, HF.j)(lF.h, sF);
+     var ZF = pF(41210),
+       yF = pF(39518),
+       JF = pF(40451),
+       RF = pF(39633);
+     class DF extends((0, HF.f)(ZF.b)) {}(0, HF.j)(ZF.b, DF);
+     class hF extends((0, HF.f)(yF.d)) {}(0, HF.j)(yF.d, hF);
+     class bF extends((0, HF.f)(JF.n)) {}(0, HF.j)(JF.n, bF);
+     class OF extends((0, HF.f)(RF.e)) {}(0, HF.j)(RF.e, OF)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L43)

```diff
-   54396: (CC, DC, lC) => {
+   54953: (FF, jF, pF) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L49-L61` → after: `L49-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L49-L61) · [Before (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L49-L61)

```diff
-     var oC = lC(54399),
-       aC = (lC(42504), lC(43451), lC(43008), lC(54410)),
-       PC = lC(39266),
-       AC = lC(39136),
-       KC = lC(54419),
-       LC = lC(54426),
-       vC = lC(39327),
-       bC = (lC(43459), lC(54434)),
-       cC = lC(54429),
-       hC = lC(40854),
-       kC = lC(54436),
-       QC = lC(42376),
-       rC = lC(40840);
+     var HF = pF(54957),
+       oF = (pF(42792), pF(43720), pF(43255), pF(54967)),
+       vF = pF(39503),
+       WF = pF(39408),
+       tF = pF(54971),
+       KF = pF(54977),
+       zF = pF(39566),
+       CF = (pF(43732), pF(54988)),
+       qF = pF(54981),
+       gF = pF(41137),
+       iF = pF(54996),
+       lF = pF(42669),
+       sF = pF(41121);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L64)

```diff
-       XC = rC.v,
+       JF = sF.w,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L68-L73` → after: `L68-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L68-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L68-L73) · [Before (L68-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L68-L73)

```diff
-       }, ((aC, PC) => `(${((CC,DC,lC)=>0===DC?`${CC} < 1`:DC===lC-1?`${CC} >= ${DC}`:`${CC} == ${DC}`)(CC,PC,DC)} ? ${lC(PC)} : ${oC})`)).join("\n\t\t+ "),
-       xC = (CC, DC, lC) => `vec4 ${CC}(int i) {\n\treturn ${EC("i",lC,(CC=>`gpuParticleSystem[${DC+CC}]`),"vec4(0.0)")};\n}\n`,
-       nC = `\n${xC("colorPositionsAt",RC(XC.colorPositions),rC.e/4)}\n${xC("color1At",RC(XC.color1),rC.e)}\n${xC("color2At",RC(XC.color2),rC.e)}\n${xC("velocityAt",RC(XC.Zy),rC.e)}\n${xC("remapStopAt",RC(XC.remap),rC.e)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${EC("j",4,(C … [truncated]
-       wC = (CC, DC, lC, oC) => CC ? `${lC}(${oC})` : `gpuParticleSystem[${DC} + ${oC}]`,
-       uC = CC => `gpuParticleSystem[${CC>>2}].${"xyzw"[3&CC]}`,
-       jC = CC => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${rC.e}\n#define COLOR_POSITIONS ${RC(XC.colorPositions)}\n#define COLOR1 ${RC(XC.color1)}\n#define COLOR2 ${RC(XC.color2)}\n#define VELOCITY ${RC(XC.Zy)}\n#define R … [truncated]
+       }, ((oF, vF) => `(${((FF,jF,pF)=>0===jF?`${FF} < 1`:jF===pF-1?`${FF} >= ${jF}`:`${FF} == ${jF}`)(FF,vF,jF)} ? ${pF(vF)} : ${HF})`)).join("\n\t\t+ "),
+       hF = (FF, jF, pF) => `vec4 ${FF}(int i) {\n\treturn ${DF("i",pF,(FF=>`gpuParticleSystem[${jF+FF}]`),"vec4(0.0)")};\n}\n`,
+       bF = `\n${hF("colorPositionsAt",RF(JF.colorPositions),sF.b/4)}\n${hF("color1At",RF(JF.color1),sF.b)}\n${hF("color2At",RF(JF.color2),sF.b)}\n${hF("velocityAt",RF(JF.aZ),sF.b)}\n${hF("remapStopAt",RF(JF.remap),sF.b)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${DF("j",4,(F … [truncated]
+       OF = (FF, jF, pF, HF) => FF ? `${pF}(${HF})` : `gpuParticleSystem[${jF} + ${HF}]`,
+       YF = FF => `gpuParticleSystem[${FF>>2}].${"xyzw"[3&FF]}`,
+       XF = FF => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${sF.b}\n#define COLOR_POSITIONS ${RF(JF.colorPositions)}\n#define COLOR1 ${RF(JF.color1)}\n#define COLOR2 ${RF(JF.color2)}\n#define VELOCITY ${RF(JF.aZ)}\n#define R … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L75)

```diff
-     QC.d.ShadersStore[`${yC}VertexShader`] = jC(!1), QC.d.ShadersStore[`${yC}PixelShader`] = SC, QC.d.ShadersStore[`${iC}VertexShader`] = jC(!0), QC.d.ShadersStore[`${iC}PixelShader`] = SC;
+     lF.c.ShadersStore[`${ZF}VertexShader`] = XF(!1), lF.c.ShadersStore[`${ZF}PixelShader`] = QF, lF.c.ShadersStore[`${yF}VertexShader`] = XF(!0), lF.c.ShadersStore[`${yF}PixelShader`] = QF;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L78-L80` → after: `L78-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L78-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L78-L80) · [Before (L78-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L78-L80)

```diff
-     var ZC = lC(40832),
-       UC = lC(54445);
-     class TC extends ZC.b {
+     var MF = pF(41114),
+       TF = pF(55003);
+     class LF extends MF.e {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L82)

```diff
-         super(CC, DC, lC), this.renderer = lC, this.mr = oC, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(rC.p), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.ra … [truncated]
+         super(FF, jF, pF), this.renderer = pF, this.CZ = HF, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(sF.q), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.ra … [truncated]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L89-L91` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L89-L91) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L89-L91)

```diff
-             const CC = Math.floor(PC / rC.l),
-               lC = Math.min(DC, (CC + 1) * rC.l);
-             oC.texSubImage2D(oC.TEXTURE_2D, 0, PC % rC.l * 4, CC, 4 * (lC - PC), 1, oC.RGBA_INTEGER, oC.UNSIGNED_INT, aC, PC * rC.h), PC = lC
+             const FF = Math.floor(vF / sF.n),
+               pF = Math.min(jF, (FF + 1) * sF.n);
+             HF.texSubImage2D(HF.TEXTURE_2D, 0, vF % sF.n * 4, FF, 4 * (pF - vF), 1, HF.RGBA_INTEGER, HF.UNSIGNED_INT, oF, vF * sF.e), vF = pF
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L95)

```diff
-         const aC = oC.eQ();
+         const oF = HF.Gl();
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L98-L99` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L98-L99) · [Before (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L98-L99)

```diff
-           AC = Math.min(PC, rC.l);
-         this.records = aC.createRawTexture(null, 4 * AC, Math.ceil(PC / AC), bC.b.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, bC.b.TEXTURE_NEAREST_SAMPLINGMODE, null, bC.b.TEXTURETYPE_UNSIGNED_INTEGER)
+           WF = Math.min(vF, sF.n);
+         this.records = oF.createRawTexture(null, 4 * WF, Math.ceil(vF / WF), CF.c.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, CF.c.TEXTURE_NEAREST_SAMPLINGMODE, null, CF.c.TEXTURETYPE_UNSIGNED_INTEGER)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L102-L103` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L102-L103) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L102-L103)

```diff
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.mr.getAnimationRatio() || 1;
-         const DC = this.mr.getFrameId();
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.CZ.getAnimationRatio() || 1;
+         const jF = this.CZ.getFrameId();
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L119)

```diff
-         (0, UC.k)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (DC = this.ramp) || void 0 === DC || DC.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = cC.b.CreateRGBATexture(this.rampTexels.texels, rC.k, … [truncated]
+         (0, TF.k)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (jF = this.ramp) || void 0 === jF || jF.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = qF.b.CreateRGBATexture(this.rampTexels.texels, sF.j, … [truncated]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L129)

```diff
-         this.mr = CC, this.reportFailure = DC, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = yC, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32A … [truncated]
+         this.CZ = FF, this.reportFailure = jF, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = ZF, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32A … [truncated]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L132)

```diff
-         null === oC && null !== lC ? (console.warn(`GPU particles link their fallback here: ${lC}`), this.reportFailure(lC, !0)) : null !== oC && this.fail(oC === dC ? dC : null !== lC && void 0 !== lC ? lC : oC)
+         null === HF && null !== pF ? (console.warn(`GPU particles link their fallback here: ${pF}`), this.reportFailure(pF, !0)) : null !== HF && this.fail(HF === xF ? xF : null !== pF && void 0 !== pF ? pF : HF)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L135-L138` → after: `L135-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L135-L138) · [Before (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L135-L138)

```diff
-         const lC = rC.l * this.engine.getCaps().maxTextureSize;
-         DC > lC && this.warnOnce(`capacity:${CC}`, `particle system ${CC} holds ${lC} particles, not ${DC}: its records texture's limit`);
-         const oC = new TC(CC, Math.min(DC, lC), this, this.mr);
-         return this.mr.addParticleSystem(oC), oC
+         const pF = sF.n * this.engine.getCaps().maxTextureSize;
+         jF > pF && this.warnOnce(`capacity:${FF}`, `particle system ${FF} holds ${pF} particles, not ${jF}: its records texture's limit`);
+         const HF = new LF(FF, Math.min(jF, pF), this, this.CZ);
+         return this.CZ.addParticleSystem(HF), HF
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L143)

```diff
-         for (const oC of (0, hC.n)(CC.blendMode))
+         for (const HF of (0, gF.j)(FF.blendMode))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L148)

```diff
-         this.mr._toBeDisposed.push(CC)
+         this.CZ._toBeDisposed.push(FF)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L151)

```diff
-         this.mr.removeParticleSystem(CC), CC.releaseGl()
+         this.CZ.removeParticleSystem(FF), FF.releaseGl()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L158)

```diff
-           mr: oC,
+           CZ: HF,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L164)

```diff
-           KC = null !== (DC = CC.ramp) && void 0 !== DC ? DC : this.whiteRamp;
+           tF = null !== (jF = FF.ramp) && void 0 !== jF ? jF : this.whiteRamp;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L166)

```diff
-         for (const LC of (0, hC.n)(CC.blendMode)) {
+         for (const KF of (0, gF.j)(FF.blendMode)) {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L168)

```diff
-           lC.enableEffect(DC), DC.setTexture("gpuParticleTexture", CC.texture.mirror), DC.setTexture("gpuParticleRampTexture", KC), DC._bindTexture("gpuParticleRecords", CC.records), DC.setMatrix("gpuParticleView", oC.getViewMatrix()), DC.setMatrix("gpuParticleProjection", oC.get … [truncated]
+           pF.enableEffect(jF), jF.setTexture("gpuParticleTexture", FF.texture.mirror), jF.setTexture("gpuParticleRampTexture", tF), jF._bindTexture("gpuParticleRecords", FF.records), jF.setMatrix("gpuParticleView", HF.getViewMatrix()), jF.setMatrix("gpuParticleProjection", HF.get … [truncated]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L170)

```diff
-         return lC.setAlphaMode(bC.b.ALPHA_DISABLE), AC
+         return pF.setAlphaMode(CF.c.ALPHA_DISABLE), WF
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L190)

```diff
-             if (DC) return `${oC} ${DC}`
+             if (jF) return `${HF} ${jF}`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L199)

```diff
-         return CC === hC.d ? this.multiplyEffect : this.effect
+         return FF === gF.b ? this.multiplyEffect : this.effect
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L204)

```diff
-           CC === this.shader && this.programFailed(null !== (oC = this.gl()) && void 0 !== oC && oC.isContextLost() ? dC : function(CC) {
+           FF === this.shader && this.programFailed(null !== (HF = this.gl()) && void 0 !== HF && HF.isContextLost() ? xF : function(FF) {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L211) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L211)

```diff
-         this.linkingPair ? this.pairFailure ??= CC : this.fail(CC)
+         this.linkingPair ? this.pairFailure ??= FF : this.fail(FF)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L215-L216` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L215-L216) · [Before (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L215-L216)

```diff
-           this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${CC}`), this.reportFailure(CC, !1);
-           for (const CC of this.mr.KU.slice()) CC instanceof TC && CC.disposeOnStop && CC.dispose()
+           this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${FF}`), this.reportFailure(FF, !1);
+           for (const FF of this.CZ.bY.slice()) FF instanceof LF && FF.disposeOnStop && FF.dispose()
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L220-L221` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L220-L221) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L220-L221)

```diff
-     var IC = lC(42352);
-     class eC extends IC.b {
+     var aF = pF(42626);
+     class VF extends aF.d {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L234-L250` → after: `L234-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L234-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L234-L250) · [Before (L234-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L234-L250)

```diff
-     var FC = lC(42747),
-       JC = lC(43441),
-       OC = lC(42472),
-       VC = lC(42718),
-       HC = lC(42715),
-       WC = lC(42639),
-       mC = lC(43507),
-       fC = lC(39601),
-       GC = lC(54449),
-       gC = lC(54458),
-       zC = lC(54461),
-       YC = lC(42669),
-       NC = lC(4133),
-       pC = lC(39472),
-       CD = lC(42858),
-       DD = lC(39560),
- ... (1 more removed lines; see GitHub link above)
+     var nF = pF(43001),
+       BF = pF(43708),
+       AF = pF(42759),
+       UF = pF(42967),
+       eF = pF(42961),
+       GF = pF(42903),
+       SF = pF(43775),
+       wF = pF(39816),
+       cF = pF(55010),
+       uF = pF(55013),
+       rF = pF(55017),
+       kF = pF(42920),
+       PF = pF(4197),
+       NF = pF(39702),
+       Fj = pF(43101),
+       jj = pF(39774),
+ ... (1 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L253-L254) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L253-L254)

```diff
-       if (CC.visibility < 1 || !CC.isVisible || !CC.isEnabled() || CC.metadata[lD.f] || !CC.isReady()) return !0;
-       const DC = CC.PU;
+       if (FF.visibility < 1 || !FF.isVisible || !FF.isEnabled() || FF.metadata[pj.i] || !FF.isReady()) return !0;
+       const jF = FF.hY;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L258)

```diff
-           aC = oC.OQ();
+           oF = HF.rl();
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L265)

```diff
-         this.sh = CC, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, DC.onBeforeActiveMeshesEvaluationObservable.add((() => {
+         this.Lg = FF, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, jF.onBeforeActiveMeshesEvaluationObservable.add((() => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L275-L278` → after: `L275-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L275-L278) · [Before (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L275-L278)

```diff
-           sh: oC
-         } = this, aC = null === (DC = oC.sZ) || void 0 === DC ? void 0 : DC.visibility;
-         if (!aC || !CC || oC.wc.ar) return !1;
-         if (!(oC.Zc.IKC[0] >= DD.d)) return !1;
+           Lg: HF
+         } = this, oF = null === (jF = HF.vY) || void 0 === jF ? void 0 : jF.visibility;
+         if (!oF || !FF || HF.mq.Zs) return !1;
+         if (!(HF.fq.oKF[0] >= jj.i)) return !1;
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L281)

```diff
-         const AC = oC.fh,
+         const WF = HF.rg,
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L284` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L284) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L284)

```diff
-         return LC[0] = KC.x + AC[0], LC[1] = KC.y + AC[1], LC[2] = KC.z + AC[2], !!aC.eyeClear(LC[0], LC[1], LC[2], CC.minZ, PC, oC.Zc) && (this.vis = aC, this.passable.clear(), this.count = 0, !0)
+         return KF[0] = tF.x + WF[0], KF[1] = tF.y + WF[1], KF[2] = tF.z + WF[2], !!oF.eyeClear(KF[0], KF[1], KF[2], FF.minZ, vF, HF.fq) && (this.vis = oF, this.passable.clear(), this.count = 0, !0)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L305-L306` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L305-L306) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L305-L306)

```diff
-           Zc: KC
-         } = this.sh, [LC, vC] = KC.IKC, bC = null !== lC && lC.update(oC[0], oC[1], oC[2], KC.Qc, LC, vC, this.passable);
+           fq: tF
+         } = this.Lg, [KF, zF] = tF.oKF, CF = null !== pF && pF.update(HF[0], HF[1], HF[2], tF.Rq, KF, zF, this.passable);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L317)

```diff
-           YC.f.prototype.push.call(CC, oC)
+           kF.e.prototype.push.call(FF, HF)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L322-L327` → after: `L322-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L322-L327) · [Before (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L322-L327)

```diff
-     var PD = lC(39540),
-       AD = lC(39486),
-       KD = lC(42843),
-       LD = lC(54469),
-       vD = lC(42848),
-       bD = lC(42763);
+     var vj = pF(39757),
+       Wj = pF(39708),
+       tj = pF(43073),
+       Kj = pF(55021),
+       zj = pF(43078),
+       Cj = pF(43015);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L341)

```diff
-       if (!DC || !0 !== DC[pC.n]) return;
+       if (!jF || !0 !== jF[NF.m]) return;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L350)

```diff
-       const DC = CC.PU;
+       const jF = FF.hY;
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L352)

```diff
-         const CC = DC[lC].OQ();
+         const FF = jF[pF].rl();
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L356)

```diff
-         const CC = DC[lC].OQ();
+         const FF = jF[pF].rl();
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L366)

```diff
-       if ("function" !== typeof lC) throw new Error(`terrainDrawState: Babylon has no ${DC} to hook`);
+       if ("function" !== typeof pF) throw new Error(`terrainDrawState: Babylon has no ${jF} to hook`);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L371) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L371)

```diff
-       const PC = lC.Zc.Qc,
+       const vF = pF.fq.Rq,
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L375) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L375)

```diff
-         vC = new PD.d(PC, CC.eQ());
+         zF = new vj.c(vF, FF.Gl());
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L377)

```diff
-         if (XD.has(CC) || (XD.add(CC), CC.onContextLostObservable.add(QD), CC.IQ.add(QD)), iD) return;
+         if (Jj.has(FF) || (Jj.add(FF), FF.onContextLostObservable.add(lj), FF.el.add(lj)), yj) return;
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L386-L387` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L386-L387) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L386-L387)

```diff
-         const oC = RD(bD.c.prototype, "_syncParentEnabledState");
-         Object.assign(bD.c.prototype, {
+         const HF = Rj(Cj.d.prototype, "_syncParentEnabledState");
+         Object.assign(Cj.d.prototype, {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L392-L393` → after: `L392-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L392-L393) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L392-L393)

```diff
-         const aC = RD(vD.d.prototype, "resetDrawCache");
-         vD.d.prototype.resetDrawCache = function(CC, DC) {
+         const oF = Rj(zj.e.prototype, "resetDrawCache");
+         zj.e.prototype.resetDrawCache = function(FF, jF) {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L396)

```diff
-         const PC = KD.b.prototype,
+         const vF = tj.d.prototype,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L407)

```diff
-       }(CC.eQ());
+       }(FF.Gl());
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L422-L423` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L422-L423) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L422-L423)

```diff
-             lC = CC.VKC[0],
-             oC = CC.VKC[1];
+             pF = FF.gKF[0],
+             HF = FF.gKF[1];
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L439) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L439)

```diff
-             PC = LC.rc(CC.activeCamera),
+             vF = KF.Dq(FF.activeCamera),
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L442)

```diff
-             const DC = CC.eQ().currentRenderPassId;
+             const jF = FF.Gl().currentRenderPassId;
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L459` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L459) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L459)

```diff
-             if (!CD.e.IsInFrustum(DC.VKC, oC)) continue;
+             if (!Fj.d.IsInFrustum(jF.gKF, HF)) continue;
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L469)

```diff
-                 if (AC && oC[DC] === vC) kC && 1 === aC[DC] && oD(hC) && 0, LC.see(hC, 1 === aC[DC] ? cC : -1);
+                 if (WF && HF[jF] === zF) iF && 1 === oF[jF] && Hj(gF) && 0, KF.see(gF, 1 === oF[jF] ? qF : -1);
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L472) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L472)

```diff
-                   const CC = !0 === hC.metadata[AD.i];
+                   const FF = !0 === gF.metadata[Wj.h];
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L476)

```diff
-                 } else PC ? EC(hC, cC, !0 === hC.metadata[AD.i]) : YC.f.prototype.push.call(lC, hC)
+                 } else vF ? DF(gF, qF, !0 === gF.metadata[Wj.h]) : kF.e.prototype.push.call(pF, gF)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L483)

```diff
-         const PC = DC.OKC;
+         const vF = jF.qKF;
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L486` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L486) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L486)

```diff
-           DC.isEnabled() && YC.f.prototype.push.call(oC, DC)
+           jF.isEnabled() && kF.e.prototype.push.call(HF, jF)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L490-L491` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L490-L491) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L490-L491)

```diff
-         HKC: () => LC.culled,
-         taC: (CC, DC) => {
+         iKF: () => KF.culled,
+         ZvF: (FF, jF) => {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L495` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L495) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L495)

```diff
-             vC = `${aC}|${KC}|${LC}`;
+             zF = `${oF}|${tF}|${KF}`;
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L499-L501` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L499-L501) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L499-L501)

```diff
-             lC.glC([aC * PC - 1, KC * PC - 1, LC * PC - 1], null, CC), bC = Object.assign(oC(CC, PC + 2), {
-               WKC: vC,
-               mKC: 0,
+             pF.ZHF([oF * vF - 1, tF * vF - 1, KF * vF - 1], null, FF), CF = Object.assign(HF(FF, vF + 2), {
+               lKF: zF,
+               sKF: 0,
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L505)

```diff
-             }), RC(bC), kC[bC._noaSlot] = (0, NC.g)(aC, KC, LC), QC[3 * bC._noaSlot] = aC, QC[3 * bC._noaSlot + 1] = KC, QC[3 * bC._noaSlot + 2] = LC, AC.set(vC, bC)
+             }), RF(CF), iF[CF._noaSlot] = (0, PF.i)(oF, tF, KF), lF[3 * CF._noaSlot] = oF, lF[3 * CF._noaSlot + 1] = tF, lF[3 * CF._noaSlot + 2] = KF, WF.set(zF, CF)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L507)

```diff
-           bC.mKC++, CC.metadata[pC.v] = bC
+           CF.sKF++, FF.metadata[NF.v] = CF
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L509)

```diff
-         jH: CC => {
+         zB: FF => {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L511` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L511) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L511)

```diff
-           DC && (DC.mKC--, DC.mKC <= 0 && (AC.delete(DC.WKC), yC.push(DC._noaSlot)), CC.metadata[pC.v] = null)
+           jF && (jF.sKF--, jF.sKF <= 0 && (WF.delete(jF.lKF), ZF.push(jF._noaSlot)), FF.metadata[NF.v] = null)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L513` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L513) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L513)

```diff
-         JKC: (CC, DC) => {
+         CKF: (FF, jF) => {
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L529) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L529)

```diff
-         sDC: CC => {
+         NjF: FF => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L531-L532` → after: `L531-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L531-L532) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L531-L532)

```diff
-             DC.MKC.fKC(CC), DC.dKC.fKC(CC);
-             for (const lC of DC.VKC) lC.fKC(CC);
+             jF.HKF.ZKF(FF), jF.pKF.ZKF(FF);
+             for (const pF of jF.gKF) pF.ZKF(FF);
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L554` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L554) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L554)

```diff
-         if (!(CC * (CC >= 0 ? AC : oC) + DC * (DC >= 0 ? KC : aC) + bC * (bC >= 0 ? LC : PC) + lC[vC + 3] >= 0)) return !1
+         if (!(FF * (FF >= 0 ? WF : HF) + jF * (jF >= 0 ? tF : oF) + CF * (CF >= 0 ? KF : vF) + pF[zF + 3] >= 0)) return !1
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L558) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L558)

```diff
-     var wD = lC(39861);
+     var Oj = pF(40083);
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L561-L564` → after: `L561-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L561-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L561-L564) · [Before (L561-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L561-L564)

```diff
-         var lC = CC.mr;
-         lC.saC(new zC.d(lC));
-         var oC = new GC.d(LC);
-         lC.gKC = oC, oC.blocks = [];
+         var pF = FF.CZ;
+         pF.PoF(new rF.c(pF));
+         var HF = new cF.e(KF);
+         pF.JKF = HF, HF.blocks = [];
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L567-L569` → after: `L567-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L567-L569) · [Before (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L567-L569)

```diff
-         this.textPlanes = KC, this.HKC = () => aC.HKC(), this.sDC = CC => {
-           bC(oC, CC), aC.sDC(CC)
-         }, this.taC = (DC, lC, AC) => {
+         this.textPlanes = tF, this.iKF = () => oF.iKF(), this.NjF = FF => {
+           CF(HF, FF), oF.NjF(FF)
+         }, this.ZvF = (jF, pF, WF) => {
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L571)

```diff
-           if (!DC.metadata[pC.r] && !DC.metadata[pC.j]) {
+           if (!jF.metadata[NF.r] && !jF.metadata[NF.k]) {
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L573-L574` → after: `L573-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L573-L574) · [Before (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L573-L574)

```diff
-               var LC = oC.OKC;
-               if (DC.metadata[pC.y] && !DC.parent) {
+               var KF = HF.qKF;
+               if (jF.metadata[NF.z] && !jF.parent) {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L576-L577` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L576-L577) · [Before (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L576-L577)

```diff
-                 var bC = DC.cW().YKC;
-                 DC.metadata[pC.B] = bC.center.length() + bC.radius, DC.qQ = !0
+                 var CF = jF.KU().DKF;
+                 jF.metadata[NF.A] = CF.center.length() + CF.radius, jF.Sl = !0
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L579)

```diff
-               return LC.push(DC), DC.metadata[pC.h] = LC, void(DC.metadata[pC.j] = !0)
+               return KF.push(jF), jF.metadata[NF.h] = KF, void(jF.metadata[NF.k] = !0)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L589` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L589) · [Before (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L589)

```diff
-               CC.sh.glC(iC, null, XC), yC = cC(XC, vC), oC.blocks.push(yC), PC[rC] = yC, yC.WKC = rC
+               FF.Lg.ZHF(yF, null, JF), ZF = qF(JF, zF), HF.blocks.push(ZF), vF[sF] = ZF, ZF.lKF = sF
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L591` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L591) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L591)

```diff
-             aC.taC(DC, AC), aC.JKC(yC, DC), yC.mKC = (yC.mKC || 0) + 1, DC.metadata[pC.r] = yC, DC.metadata[pC.n] = !0, DC.qQ = !0
+             oF.ZvF(jF, WF), oF.CKF(ZF, jF), ZF.sKF = (ZF.sKF || 0) + 1, jF.metadata[NF.r] = ZF, jF.metadata[NF.m] = !0, jF.Sl = !0
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L593)

```diff
-         }, this.jH = CC => {
+         }, this.zB = FF => {
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L595)

```diff
-             CC.metadata[pC.j] && ((0, NC.l)(CC.metadata[pC.h], CC), CC.metadata[pC.j] = !1), CC.metadata[pC.h] === KC && (CC.qQ = !1), CC.metadata[pC.h] = void 0, CC.metadata[pC.B] = void 0;
+             FF.metadata[NF.k] && ((0, PF.p)(FF.metadata[NF.h], FF), FF.metadata[NF.k] = !1), FF.metadata[NF.h] === tF && (FF.Sl = !1), FF.metadata[NF.h] = void 0, FF.metadata[NF.A] = void 0;
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L597` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L597) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L597)

```diff
-             DC && DC.entries && (CC.metadata[pC.n] && aC.removeEntry(DC, CC), DC.mKC--, DC.mKC <= 0 && (delete PC[DC.WKC], (0, NC.l)(oC.blocks, DC))), aC.jH(CC), CC.metadata[pC.r] = null, CC.metadata[pC.n] = !1
+             jF && jF.entries && (FF.metadata[NF.m] && oF.removeEntry(jF, FF), jF.sKF--, jF.sKF <= 0 && (delete vF[jF.lKF], (0, PF.p)(HF.blocks, jF))), oF.zB(FF), FF.metadata[NF.r] = null, FF.metadata[NF.m] = !1
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L599) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L599)

```diff
-         }, this.vDC = function(CC) {
+         }, this.xjF = function(FF) {
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L602) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L602)

```diff
-             if (CC.metadata[pC.n] === DC) return;
+             if (FF.metadata[NF.m] === jF) return;
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L604` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L604) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L604)

```diff
-             lC && lC.entries && (DC ? aC.JKC(lC, CC) : aC.removeEntry(lC, CC)), CC.metadata[pC.n] = DC
+             pF && pF.entries && (jF ? oF.CKF(pF, FF) : oF.removeEntry(pF, FF)), FF.metadata[NF.m] = jF
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L606-L608` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L606-L608) · [Before (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L606-L608)

```diff
-             if (CC.metadata[pC.j] === DC) return;
-             var PC = CC.metadata[pC.h] || oC.OKC;
-             DC ? PC.push(CC) : (0, NC.l)(PC, CC), CC.metadata[pC.j] = DC
+             if (FF.metadata[NF.k] === jF) return;
+             var vF = FF.metadata[NF.h] || HF.qKF;
+             jF ? vF.push(FF) : (0, PF.p)(vF, FF), FF.metadata[NF.k] = jF
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L612` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L612) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L612)

```diff
-           vC = DC * CC.sh.Zc.Qc,
+           zF = jF * FF.Lg.fq.Rq,
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L615)

```diff
-               CC.MKC.fKC(DC), CC.dKC.fKC(DC), CC.VKC.forEach((CC => CC.fKC(DC))), CC.blocks && bC(CC, DC)
+               FF.HKF.ZKF(jF), FF.pKF.ZKF(jF), FF.gKF.forEach((FF => FF.ZKF(jF))), FF.blocks && CF(FF, jF)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L619-L620` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L619-L620) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L619-L620)

```diff
-             var lC = new AC.tQ(CC[0], CC[1], CC[2]),
-               oC = new AC.tQ(CC[0] + DC, CC[1] + DC, CC[2] + DC);
+             var pF = new WF.wl(FF[0], FF[1], FF[2]),
+               HF = new WF.wl(FF[0] + jF, FF[1] + jF, FF[2] + jF);
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L623` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L623) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L623)

```diff
-         aC = ED(lC, oC, CC.sh, cC, ((CC, DC) => {
+         oF = Dj(pF, HF, FF.Lg, qF, ((FF, jF) => {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L626` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L626) · [Before (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L626)

```diff
-             oC.isEnabled(!1) && ((0, wD.e)(oC, DC) && YC.f.prototype.push.call(CC, oC))
+             HF.isEnabled(!1) && ((0, Oj.b)(HF, jF) && kF.e.prototype.push.call(FF, HF))
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L636) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L636)

```diff
-         I9: oC,
+         gFF: HF,
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L640-L641` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L640-L641) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L640-L641)

```diff
-       } = CC.model.K9, KC = CC.PLC;
-       KC.position.ZDC(DC[0], DC[1], DC[2]), KC.rotation.ZDC(lC[0], lC[1], lC[2]);
+       } = FF.model.qFF, tF = FF.mKF;
+       tF.position.FpF(jF[0], jF[1], jF[2]), tF.rotation.FpF(pF[0], pF[1], pF[2]);
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L643) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L643)

```diff
-       LC.position.ZDC(oC[0], oC[1], oC[2]), LC.fov = aC, LC.minZ = PC, LC.maxZ = AC
+       KF.position.FpF(HF[0], HF[1], HF[2]), KF.fov = oF, KF.minZ = vF, KF.maxZ = WF
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L647` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L647) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L647)

```diff
-       const DC = CC.eQ(),
+       const jF = FF.Gl(),
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L650` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L650) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L650)

```diff
-       if (!oC || lC.hr < 2 || DC.FaC || oC.getParameter(oC.DEPTH_BITS) < 24) return !1;
+       if (!HF || pF.Ys < 2 || jF.yvF || HF.getParameter(HF.DEPTH_BITS) < 24) return !1;
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L654)

```diff
-         KC = VC.b.prototype.render;
+         tF = UF.d.prototype.render;
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L663)

```diff
-         CC ? KC.call(this, CC, lC, aC, AC, LC, vC, cC, hC, kC) : (DC.setAlphaMode(bC.b.ALPHA_DISABLE), KC.call(this, null, !1, !1, AC, LC, vC, cC, !1), PC._empty || (oC.depthRange(1, 1), KC.call(PC, null, lC, aC, AC, LC, vC, cC, hC, kC), oC.depthRange(0, 1)), KC.call(this, null,  … [truncated]
+         FF ? tF.call(this, FF, pF, oF, WF, KF, zF, qF, gF, iF) : (jF.setAlphaMode(CF.c.ALPHA_DISABLE), tF.call(this, null, !1, !1, WF, KF, zF, qF, !1), vF._empty || (HF.depthRange(1, 1), tF.call(vF, null, pF, oF, WF, KF, zF, qF, gF, iF), HF.depthRange(0, 1)), tF.call(this, null,  … [truncated]
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L669` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L669) · [Before (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L669)

```diff
-         const oC = new aC.d("light", AC.tQ.FromArray(DC), CC);
+         const HF = new oF.b("light", WF.wl.FromArray(jF), FF);
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L682)

```diff
-         this.heldTexture = CC, this.particleTexture = null !== (DC = null === CC || void 0 === CC ? void 0 : CC.mirror) && void 0 !== DC ? DC : null
+         this.heldTexture = FF, this.particleTexture = null !== (jF = null === FF || void 0 === FF ? void 0 : FF.mirror) && void 0 !== jF ? jF : null
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L691` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L691) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L691)

```diff
-         CC && (this.particleTexture = null, (0, vC.B)(this.heldTexture), this.heldTexture = null), super.dispose(CC, DC, lC)
+         FF && (this.particleTexture = null, (0, zF.C)(this.heldTexture), this.heldTexture = null), super.dispose(FF, jF, pF)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L696` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L696) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L696)

```diff
-       return DC && !DC.failed ? DC.gH(lC, oC) : new sD(lC, oC, CC)
+       return jF && !jF.failed ? jF.JA(pF, HF) : new Ij(pF, HF, FF)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L702-L704` → after: `L702-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L702-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L702-L704) · [Before (L702-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L702-L704)

```diff
-       let aC = null !== (oC = UD.get(CC)) && void 0 !== oC ? oC : null;
-       return !aC && CC.eQ().hr >= 2 && (aC = new MC(CC, (DC => {
-         console.error(`Particle programs failed in scene ${CC.uid}: ${DC}`)
+       let oF = null !== (HF = Tj.get(FF)) && void 0 !== HF ? HF : null;
+       return !oF && FF.Gl().Ys >= 2 && (oF = new fF(FF, (jF => {
+         console.error(`Particle programs failed in scene ${FF.uid}: ${jF}`)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L707)

```diff
-     const dD = oC.c.Zero();
+     const xj = HF.e.Zero();
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L709-L710` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L709-L710) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L709-L710)

```diff
-       oaC: function(CC, DC) {
-         return new eC(CC, DC.poC, {
+       XoF: function(FF, jF) {
+         return new VF(FF, jF.VV, {
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L717` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L717) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L717)

```diff
-       vLC: function(CC, DC) {
+       TKF: function(FF, jF) {
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L719-L723` → after: `L719-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L719-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L719-L723) · [Before (L719-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L719-L723)

```diff
-           const oC = new WC.e(CC.engine);
-           CC.mr = oC, oC.detachControl(), oC.autoClear = !1, HC.b.MIN_RENDERINGGROUPS = -1;
-           for (let PC = HC.b.MIN_RENDERINGGROUPS; PC <= 1; PC++) oC.setRenderingOrder(PC, VC.b.PainterSortCompare, VC.b.PainterSortCompare, VC.b.PainterSortCompare);
-           oC.setRenderingAutoClearDepthStencil(0, !1), OC.d.Enabled = !1, CC.lLC = new uD(CC, Math.round(DC.oLC)), CC.PLC = new JC.d("camHolder", oC), CC.camera = new FC.c("camera", new AC.tQ(0, 0, 0), oC), CC.camera.parent = CC.PLC, jD(CC), (0, fC.j)(CC, ((CC, DC, lC) => (0, mC. … [truncated]
-           const aC = lC(oC, DC.KLC);
+           const HF = new GF.d(FF.engine);
+           FF.CZ = HF, HF.detachControl(), HF.autoClear = !1, eF.b.MIN_RENDERINGGROUPS = -1;
+           for (let vF = eF.b.MIN_RENDERINGGROUPS; vF <= 1; vF++) HF.setRenderingOrder(vF, UF.d.PainterSortCompare, UF.d.PainterSortCompare, UF.d.PainterSortCompare);
+           HF.setRenderingAutoClearDepthStencil(0, !1), AF.c.Enabled = !1, FF.YKF = new Yj(FF, Math.round(jF.XKF)), FF.mKF = new BF.b("camHolder", HF), FF.camera = new nF.e("camera", new WF.wl(0, 0, 0), HF), FF.camera.parent = FF.mKF, Xj(FF), (0, wF.h)(FF, ((FF, jF, pF) => (0, SF. … [truncated]
+           const oF = pF(HF, jF.MKF);
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L725` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L725) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L725)

```diff
-             aC.some((DC => DC === CC)) || console.error(`Light "${CC.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
+             oF.some((jF => jF === FF)) || console.error(`Light "${FF.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L727` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L727) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L727)

```diff
-         }(CC, DC, BD), SD(CC.mr)
+         }(FF, jF, mj), Qj(FF.CZ)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L729) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L729)

```diff
-       aLC: jD,
+       QKF: Xj,
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L731) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L731)

```diff
-         const aC = CC.mr;
+         const oF = FF.CZ;
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L734-L735` → after: `L734-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L734-L735) · [Before (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L734-L735)

```diff
-       cLC: function(CC, DC, lC) {
-         return CC.engine.hr >= 2 && !CC.hLC && (CC.hLC = new MC(CC.mr, CC.kLC)), ZD(CC.mr, CC.hLC, DC, lC)
+       xKF: function(FF, jF, pF) {
+         return FF.engine.Ys >= 2 && !FF.fKF && (FF.fKF = new fF(FF.CZ, FF.aKF)), Mj(FF.CZ, FF.fKF, jF, pF)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L737-L739` → after: `L737-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L737-L739) · [Before (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L737-L739)

```diff
-       rLC: function(CC, DC) {
-         CC.mr.KU.forEach((lC => {
-           if (lC instanceof TC) return void lC.sDC(DC, CC.sh.fh);
+       EKF: function(FF, jF) {
+         FF.CZ.bY.forEach((pF => {
+           if (pF instanceof LF) return void pF.NjF(jF, FF.Lg.rg);
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L745)

```diff
-             oC.worldOffset.x = -CC.sh.fh[0], oC.worldOffset.y = -CC.sh.fh[1], oC.worldOffset.z = -CC.sh.fh[2]
+             HF.worldOffset.x = -FF.Lg.rg[0], HF.worldOffset.y = -FF.Lg.rg[1], HF.worldOffset.z = -FF.Lg.rg[2]
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L750-L751` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L750-L751) · [Before (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L750-L751)

```diff
-         const oC = new KC.e(DC, CC.mr, null, void 0, void 0, !1);
-         return (0, mC.i)(DC, lC, CC.mr, oC), oC
+         const HF = new tF.c(jF, FF.CZ, null, void 0, void 0, !1);
+         return (0, SF.h)(jF, pF, FF.CZ, HF), HF
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L753-L755` → after: `L753-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L753-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L753-L755) · [Before (L753-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L753-L755)

```diff
-       Gr: rD,
-       QLC: function(CC, DC) {
-         return dD.origin.mF(DC.origin), dD.direction.mF(DC.direction), dD.length = DC.length, dD.epsilon = DC.epsilon, dD.QLC(CC, !1, void 0, !1, void 0, !0).pickedPoint
+       qZ: sj,
+       VKF: function(FF, jF) {
+         return xj.origin.wT(jF.origin), xj.direction.wT(jF.direction), xj.length = jF.length, xj.epsilon = jF.epsilon, xj.VKF(FF, !1, void 0, !1, void 0, !0).pickedPoint
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L759) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L759)

```diff
-   43459: (CC, DC, lC) => {
+   43732: (FF, jF, pF) => {
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L763` → after: `L762-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L762-L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L763)

```diff
-       g: () => zC
+       f: () => RF,
+       j: () => rF
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L765-L779` → after: `L765-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L765-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L765-L779) · [Before (L765-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L765-L779)

```diff
-     var oC = lC(42810),
-       aC = lC(43464),
-       PC = lC(43512),
-       AC = lC(43471),
-       KC = lC(39924),
-       LC = lC(39933),
-       vC = lC(39937),
-       bC = lC(39942),
-       cC = lC(39359),
-       hC = lC(39324),
-       kC = lC(39327),
-       QC = lC(43476),
-       rC = lC(39297),
-       yC = lC(39313),
-       iC = lC(39279);
+     var HF = pF(43050),
+       oF = pF(43737),
+       vF = pF(43784),
+       WF = pF(43743),
+       tF = pF(40150),
+       KF = pF(40152),
+       zF = pF(40156),
+       CF = pF(40159),
+       qF = pF(39594),
+       gF = pF(39559),
+       iF = pF(39566),
+       lF = pF(43748),
+       sF = pF(39530),
+       ZF = pF(39551),
+       yF = pF(39526);
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L785) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L785)

```diff
-         oc: CC
+         Cq: FF
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L790` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L790) · [Before (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L790)

```diff
-       const DC = class extends QC.e {
+       const jF = class extends lF.b {
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L792-L793` → after: `L792-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L792-L793) · [Before (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L792-L793)

```diff
-             const oC = (0, yC.Y)(DC),
-               aC = oC && (0, yC.x)(oC, CC.name);
+             const HF = (0, ZF.Z)(jF),
+               oF = HF && (0, ZF.u)(HF, FF.name);
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L795` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L795) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L795)

```diff
-             super(DC, CC.name, CC.priority, aC ? aC.defines : CC.defines(...AC), !1), this.featureState = void 0, this.featureState = lC, this._pluginManager._addPlugin(this), this._enable(!0), (0, yC.A)(this._material, CC, this.featureState, this._pluginDefineNames)
+             super(jF, FF.name, FF.priority, oF ? oF.defines : FF.defines(...WF), !1), this.featureState = void 0, this.featureState = pF, this._pluginManager._addPlugin(this), this._enable(!0), (0, ZF.w)(this._material, FF, this.featureState, this._pluginDefineNames)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L801` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L801) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L801)

```diff
-             return CC === iC.d.GLSL || CC === iC.d.WGSL
+             return FF === yF.c.GLSL || FF === yF.c.WGSL
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L804` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L804) · [Before (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L804)

```diff
-         lC = (0, rC.h)(CC);
+         pF = (0, sF.j)(FF);
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L818-L821` → after: `L818-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L818-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L818-L821) · [Before (L818-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L818-L821)

```diff
-     class EC extends(RC(KC.e)) {}
-     var xC = lC(42352),
-       nC = lC(43485),
-       wC = lC(43488);
+     class DF extends(RF(tF.c)) {}
+     var hF = pF(42626),
+       bF = pF(43756),
+       OF = pF(43762);
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L832` → after: `L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L832) · [Before (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L832)

```diff
-             pixels: AC && AC.byteLength === oC * oC * PC * 4 ? AC : null !== (aC = jC.get(CC.getInternalTexture())) && void 0 !== aC ? aC : CC._readPixelsSync(),
+             pixels: WF && WF.byteLength === HF * HF * vF * 4 ? WF : null !== (oF = XF.get(FF.getInternalTexture())) && void 0 !== oF ? oF : FF._readPixelsSync(),
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L835` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L835) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L835)

```diff
-         })), PC = Math.min(lC.eQ().getCaps().texture2DArrayMaxLayerCount, 256), KC = (0, wC.c)(aC, oC, PC).map((CC => {
+         })), vF = Math.min(pF.Gl().getCaps().texture2DArrayMaxLayerCount, 256), tF = (0, OF.b)(oF, HF, vF).map((FF => {
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L841) · [Before (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L841)

```diff
-             atlas: new nC.d(DC, oC, oC, aC, xC.b.TEXTUREFORMAT_RGBA, lC, !0, !1, AC.d.NEAREST_NEAREST_MIPLINEAR),
+             atlas: new bF.e(jF, HF, HF, oF, hF.d.TEXTUREFORMAT_RGBA, pF, !0, !1, WF.c.NEAREST_NEAREST_MIPLINEAR),
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L848` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L848) · [Before (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L848)

```diff
-             const lC = DC.createRawTexture(new Uint8Array(4), 1, 1, xC.b.TEXTUREFORMAT_RGBA, !1, !1, AC.d.NEAREST_SAMPLINGMODE);
+             const pF = jF.createRawTexture(new Uint8Array(4), 1, 1, hF.d.TEXTUREFORMAT_RGBA, !1, !1, WF.c.NEAREST_SAMPLINGMODE);
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L850)

```diff
-           }(oC, lC.eQ()), jC.set(oC, aC[DC].pixels))
+           }(HF, pF.Gl()), XF.set(HF, oF[jF].pixels))
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L855-L856` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L855-L856) · [Before (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L855-L856)

```diff
-     var SC = lC(39947);
-     class BC extends(RC(LC.h)) {
+     var QF = pF(40165);
+     class mF extends(RF(KF.j)) {
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L861` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L861) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L861)

```diff
-               console.error(`Failed to build the texture arrays, at atlas ${DC}`, CC)
+               console.error(`Failed to build the texture arrays, at atlas ${jF}`, FF)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L864` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L864) · [Before (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L864)

```diff
-         })), (0, SC.k)(DC, CC.shaderLanguage)
+         })), (0, QF.n)(jF, FF.shaderLanguage)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L873` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L873) · [Before (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L873)

```diff
-         if (!lC.useWebGL2) return void(0, SC.d)(this._material, lC, DC, oC, Math.round(aC / oC), PC);
+         if (!pF.useWebGL2) return void(0, QF.i)(this._material, pF, jF, HF, Math.round(oF / HF), vF);
```
